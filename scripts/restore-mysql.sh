#!/usr/bin/env bash
# Restore a backup made by backup-mysql.sh:
#   DATABASE_URL=mysql://user:pass@host:3306/db ./scripts/restore-mysql.sh backups/mathwhiz-20260101T023000Z.sql.gz
set -euo pipefail
: "${DATABASE_URL:?DATABASE_URL is required}"
file="${1:?usage: restore-mysql.sh <backup.sql.gz | backup.sql.gz.gpg>}"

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

ssl_args=()
[[ "$DATABASE_URL" == *"ssl="* ]] && ssl_args=(--ssl-mode=REQUIRED)

read -r -p "Restore $file into database '$DB_NAME' on $DB_HOST? This overwrites tables. [y/N] " ok
[[ "$ok" == "y" || "$ok" == "Y" ]] || exit 1
if [[ "$file" == *.gpg ]]; then
  # Encrypted backup from the GitHub Actions workflow: gpg asks for BACKUP_PASSPHRASE.
  gpg --decrypt "$file" | gunzip -c | mysql --defaults-extra-file="$cnf" "${ssl_args[@]}" "$DB_NAME"
else
  gunzip -c "$file" | mysql --defaults-extra-file="$cnf" "${ssl_args[@]}" "$DB_NAME"
fi
echo "Restored $file"
