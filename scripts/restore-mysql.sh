#!/usr/bin/env bash
# Restore a backup made by backup-mysql.sh:
#   DATABASE_URL=mysql://user:pass@host:3306/db ./scripts/restore-mysql.sh backups/mathwhiz-20260101T023000Z.sql.gz
set -euo pipefail
: "${DATABASE_URL:?DATABASE_URL is required}"
file="${1:?usage: restore-mysql.sh <backup.sql.gz>}"

proto_removed="${DATABASE_URL#mysql://}"
creds="${proto_removed%%@*}"
hostpart="${proto_removed#*@}"
DB_USER="${creds%%:*}"
DB_PASS_ENC="${creds#*:}"
DB_PASS="$(printf '%b' "${DB_PASS_ENC//%/\\x}")"
hostport="${hostpart%%/*}"
DB_HOST="${hostport%%:*}"
DB_PORT="${hostport##*:}"
[[ "$DB_PORT" == "$hostport" ]] && DB_PORT=3306
DB_NAME="${hostpart#*/}"
DB_NAME="${DB_NAME%%\?*}"

cnf="$(mktemp)"
trap 'rm -f "$cnf"' EXIT
chmod 600 "$cnf"
printf '[client]\nuser=%s\npassword=%s\nhost=%s\nport=%s\n' "$DB_USER" "$DB_PASS" "$DB_HOST" "$DB_PORT" > "$cnf"

read -r -p "Restore $file into database '$DB_NAME' on $DB_HOST? This overwrites tables. [y/N] " ok
[[ "$ok" == "y" || "$ok" == "Y" ]] || exit 1
gunzip -c "$file" | mysql --defaults-extra-file="$cnf" "$DB_NAME"
echo "Restored $file"
