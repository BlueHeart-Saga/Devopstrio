#!/usr/bin/env bash
# Azure's zip deployment adds new files but can leave old ones in place, which
# made the live site serve pages from several builds at once. This script moves
# only the old build folder (.next) out of the way so each deployment is
# complete. Nothing else in wwwroot is touched: data/ and public/uploads can
# hold files saved by the live app, so never use a full "clean" deployment.
#
# Usage: azure-build-folder.sh aside|restore|verify|tidy
# Needs: PUBLISH_PROFILE (publish profile XML) and RUN_ID
set -euo pipefail

BACKUP=".next-old-${RUN_ID:?}"

{ read -r HOST; read -r KUDU_USER; read -r KUDU_PASS; } < <(python3 - <<'PY'
import os, xml.etree.ElementTree as ET
root = ET.fromstring(os.environ["PUBLISH_PROFILE"])
p = next(x for x in root.iter("publishProfile") if x.get("publishMethod") in ("MSDeploy", "ZipDeploy"))
print(p.get("publishUrl").split(":")[0]); print(p.get("userName")); print(p.get("userPWD"))
PY
)
echo "::add-mask::$KUDU_PASS"

kudu() { curl -sS --fail-with-body --max-time 240 -K <(printf 'user = "%s:%s"\n' "$KUDU_USER" "$KUDU_PASS") "$@"; }

# Runs a command in wwwroot; fails if the command itself fails.
remote() {
  local body reply
  body=$(python3 -c 'import json,sys; print(json.dumps({"command": sys.argv[1], "dir": "site/wwwroot"}))' "$1")
  reply=$(kudu -H "Content-Type: application/json" -d "$body" "https://$HOST/api/command")
  python3 -c 'import json,sys; r=json.loads(sys.argv[1]); print((r.get("Output") or "").strip()); e=(r.get("Error") or "").strip(); e and print("stderr:", e); sys.exit(r.get("ExitCode") or 0)' "$reply"
}

live_build() { kudu "https://$HOST/api/vfs/site/wwwroot/.next/BUILD_ID" 2>/dev/null || true; }

case "${1:?}" in
  aside)
    echo "Build on the server before deployment: $(live_build)"
    remote "ls -a"
    remote "mv .next $BACKUP"
    echo "Moved the old build to $BACKUP"
    ;;
  restore)
    remote "ls -d $BACKUP" || { echo "No backup to restore"; exit 0; }
    if remote "ls -d .next"; then remote "mv .next .next-failed-$RUN_ID"; fi
    remote "mv $BACKUP .next"
    echo "Put the previous build back"
    ;;
  verify)
    expected=$(cat .next/BUILD_ID); actual=$(live_build)
    echo "Built: $expected  On server: $actual"
    [ "$expected" = "$actual" ]
    ;;
  tidy)
    # Keep this run's backup; remove ones left by earlier runs.
    remote "ls -a" | tr -d '\r' | { grep -E '^\.next-(old|failed)-[0-9-]+$' || true; } | while read -r old; do
      [ "$old" = "$BACKUP" ] || remote "rm -rf $old" < /dev/null
    done
    ;;
esac
