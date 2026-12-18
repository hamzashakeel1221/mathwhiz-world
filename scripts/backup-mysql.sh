#!/usr/bin/env bash
# Daily MySQL backup: consistent mysqldump -> gzip -> keep the last N days.
#
#   DATABASE_URL=mysql://user:pass@host:3306/db ./scripts/backup-mysql.sh
#
# Cron (every day at 02:30 server time), e.g. `crontab -e`:
#   30 2 * * * cd /srv/mathwhiz-world && set -a && . ./.env && set +a && ./scripts/backup-mysql.sh >> /var/log/mathwhiz-backup.log 2>&1
#
# Optional env: BACKUP_DIR (default ./backups), BACKUP_RETENTION_DAYS (default 14),
#   MYSQLDUMP_EXTRA_ARGS (extra mysqldump flags, e.g. "--column-statistics=0 --skip-routines" for TiDB).
# TLS is required when DATABASE_URL contains "ssl=" (hosted databases such as TiDB Cloud).
set -euo pipefail

: "${DATABASE_URL:?DATABASE_URL is required}"
BACKUP_DIR="${BACKUP_DIR:-./backups}"
RETENTION_DAYS="${BACKUP_RETENTION_DAYS:-14}"

# Parse mysql://user:pass@host:port/db (password may be URL-encoded).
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

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
out="$BACKUP_DIR/${DB_NAME}-${stamp}.sql.gz"

# Password goes through a temporary option file, not the command line (visible in `ps`).
cnf="$(mktemp)"
trap 'rm -f "$cnf"' EXIT
chmod 600 "$cnf"
printf '[client]\nuser=%s\npassword=%s\nhost=%s\nport=%s\n' "$DB_USER" "$DB_PASS" "$DB_HOST" "$DB_PORT" > "$cnf"

ssl_args=()
[[ "$DATABASE_URL" == *"ssl="* ]] && ssl_args=(--ssl-mode=REQUIRED)
read -r -a extra_args <<< "${MYSQLDUMP_EXTRA_ARGS:-}"

mysqldump --defaults-extra-file="$cnf" "${ssl_args[@]}" \
  --single-transaction --quick --routines --triggers --no-tablespaces \
  "${extra_args[@]}" "$DB_NAME" | gzip -9 > "$out"

# Verify the archive is readable and not empty.
gzip -t "$out"
if [[ ! -s "$out" ]]; then
  echo "Backup file is empty: $out" >&2
  exit 1
fi
chmod 600 "$out"

find "$BACKUP_DIR" -name "${DB_NAME}-*.sql.gz" -type f -mtime +"$RETENTION_DAYS" -delete
echo "$(date -u +%FT%TZ) backup ok: $out ($(du -h "$out" | cut -f1))"
