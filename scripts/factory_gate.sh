#!/usr/bin/env bash
set -euo pipefail

MODE="full"
STAGED_ONLY=false
CHECKS_ONLY=false

for arg in "$@"; do
  case "$arg" in
    --full) MODE="full" ;;
    --quick) MODE="quick" ;;
    --staged) STAGED_ONLY=true ;;
    --checks-only) CHECKS_ONLY=true ;;
    --help|-h)
      echo "Usage: ./scripts/factory_gate.sh [--full|--quick] [--staged] [--checks-only]"
      exit 0
      ;;
    *)
      echo "Unknown option: $arg" >&2
      exit 2
      ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WEB_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${WEB_ROOT}"

if [[ "${STAGED_ONLY}" == "true" ]]; then
  CHANGED_FILES="$(git diff --cached --name-only --diff-filter=ACMRTD || true)"
  SRC_DIFF="$(git diff --cached -U0 -- 'src/' 2>/dev/null || true)"
elif [[ -n "${GITHUB_ACTIONS:-}" ]]; then
  BASE_REF="HEAD~1"
  if [[ -n "${GITHUB_BASE_REF:-}" ]]; then
    git fetch --no-tags --depth=1 origin "${GITHUB_BASE_REF}" >/dev/null 2>&1 || true
    BASE_REF="origin/${GITHUB_BASE_REF}"
  fi
  CHANGED_FILES="$(git diff "${BASE_REF}" HEAD --name-only --diff-filter=ACMRTD 2>/dev/null || true)"
  SRC_DIFF="$(git diff "${BASE_REF}" HEAD -U0 -- 'src/' 2>/dev/null || true)"
else
  CHANGED_FILES="$( { git diff HEAD --name-only --diff-filter=ACMRTD 2>/dev/null || true; git ls-files --others --exclude-standard; } | sort -u )"
  SRC_DIFF="$(git diff HEAD -U0 -- 'src/' 2>/dev/null || true)"
fi

FAILURES=0

echo "==> [Gate 1/3] Secrets & Banned Product-Truth Claims"
SECRET_HITS="$(printf '%s\n' "${CHANGED_FILES}" | grep -E '(^|/)(\.env($|\.)|\.pfx$|\.p12$)' | grep -vE '\.env\.example$' || true)"
if [[ -n "${SECRET_HITS}" ]]; then
  echo "  FAIL: Sensitive/secret files in change set:" >&2
  printf '%s\n' "${SECRET_HITS}" | sed 's/^/    - /' >&2
  FAILURES=$((FAILURES + 1))
fi

BANNED_CLAIMS_REGEX='palena\.sii\.cl|auto-?fil(e|ing)[^.\n]*f29|declara(r|ción)[^.\n]*f29[^.\n]*autom[aá]t|clave[uú]nica[^.\n]*(guard|almacen|autom[aá]t)|scrap(e|ing)[^.\n]*sii|certificad[oa]s?[^.\n]*autom[aá]ticamente para todo'
if printf '%s\n' "${SRC_DIFF}" | grep -E '^\+[^+]' | grep -qiE "${BANNED_CLAIMS_REGEX}"; then
  echo "  FAIL: Added copy in src/ matches banned claims in PRODUCT_TRUTH.md." >&2
  FAILURES=$((FAILURES + 1))
fi

if [[ "${FAILURES}" -eq 0 ]]; then
  echo "  OK: Zero secrets or banned product-truth claims."
fi

echo "==> [Gate 2/3] Control-Plane Line Budgets"
for pair in ".factory/HANDOFF.md:55" ".factory/CURRENT_PLAN.md:65"; do
  file="${pair%%:*}"
  max_lines="${pair##*:}"
  if [[ -f "${file}" ]]; then
    lines="$(wc -l < "${file}" | tr -d ' ')"
    if [[ "${lines}" -gt "${max_lines}" ]]; then
      echo "  FAIL: ${file} has ${lines} lines (limit: ${max_lines})." >&2
      FAILURES=$((FAILURES + 1))
    else
      echo "  OK: ${file} (${lines}/${max_lines} lines)."
    fi
  fi
done

if [[ "${CHECKS_ONLY}" == "true" ]]; then
  echo "==> [Gate 3/3] Skipped lint/type-check/build (--checks-only)"
  [[ "${FAILURES}" -gt 0 ]] && exit 1
  echo "WEB FACTORY GATE PASSED (--checks-only)."
  exit 0
fi

echo "==> [Gate 3/3] Lint, Type-Check & Build (${MODE})"
if command -v yarn >/dev/null 2>&1; then
  PKG_RUN="yarn"
else
  PKG_RUN="npm run"
fi

if [[ "${MODE}" == "full" ]]; then
  ${PKG_RUN} type-check
  ${PKG_RUN} build
  if ! ${PKG_RUN} lint; then
    echo "  FAIL: lint failed." >&2
    FAILURES=$((FAILURES + 1))
  fi
else
  CHANGED_TS="$(printf '%s\n' "${CHANGED_FILES}" | grep -E '^src/.*\.(ts|tsx)$' || true)"
  if [[ -n "${CHANGED_TS}" ]]; then
    ${PKG_RUN} type-check
    # shellcheck disable=SC2086
    npx next lint --file ${CHANGED_TS}
  else
    echo "  -> No src/*.ts(x) changed; running type-check only"
    ${PKG_RUN} type-check
  fi
fi

if [[ "${FAILURES}" -gt 0 ]]; then
  echo "WEB FACTORY GATE FAILED (${FAILURES} failure(s))." >&2
  exit 1
fi
echo "WEB FACTORY GATE PASSED (${MODE})."
