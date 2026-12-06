#!/usr/bin/env bash
set -euo pipefail
VERSION=0.1.1
BASE=https://github.com/OkemoVail/web/releases/download/mote-code-0.1.1
fail() { printf 'Mote: %s\n' "$*" >&2; exit 1; }
case "$(uname -s):$(uname -m)" in
  Linux:x86_64) PLATFORM=linux-x86_64 ;;
  Darwin:arm64) PLATFORM=macos-arm64 ;;
  Darwin:x86_64) PLATFORM=macos-x86_64 ;;
  *) fail 'Use Linux x86-64 or macOS Apple Silicon/Intel; Windows uses install.ps1.' ;;
esac
ASSET="mote-code-$VERSION-$PLATFORM.tar.gz"
for tool in python3 curl tar; do
  command -v "$tool" >/dev/null || fail "Install $tool first."
done
if [[ "$PLATFORM" == linux-x86_64 ]]; then
GLIBC="$(getconf GNU_LIBC_VERSION 2>/dev/null)" || fail 'glibc 2.39 or newer is required.'
python3 - "$GLIBC" <<'PY' || fail 'glibc 2.39 or newer is required.'
import sys
try:
    name, version = sys.argv[1].split()
    assert name == 'glibc' and tuple(map(int, version.split('.'))) >= (2, 39)
except (ValueError, AssertionError):
    sys.exit(1)
PY
fi
DEST="$HOME/.local/share/mote-code/$VERSION"
BIN="$HOME/.local/bin/mote"
[[ ! -e "$DEST" && ! -L "$DEST" ]] || fail "Already installed at $DEST; refusing to overwrite."
[[ ! -e "$BIN" && ! -L "$BIN" ]] || fail "$BIN already exists; refusing to overwrite."
WORK="$(mktemp -d "${TMPDIR:-/tmp}/mote-install.XXXXXX")"
cleanup() { rm -f -- "$WORK/$ASSET" "$WORK/$ASSET.sha256"; rmdir -- "$WORK" 2>/dev/null || true; }
trap cleanup EXIT
curl --proto '=https' --tlsv1.2 -fsSL "$BASE/$ASSET" -o "$WORK/$ASSET"
curl --proto '=https' --tlsv1.2 -fsSL "$BASE/$ASSET.sha256" -o "$WORK/$ASSET.sha256"
python3 - "$WORK/$ASSET" <<'PY' || fail 'Download validation failed; nothing installed.'
import hashlib, pathlib, re, sys, tarfile
p = pathlib.Path(sys.argv[1])
expected = p.with_name(p.name + '.sha256').read_text().split()[0]
if not re.fullmatch(r'[0-9a-f]{64}', expected) or hashlib.sha256(p.read_bytes()).hexdigest() != expected:
    raise SystemExit('Checksum mismatch')
with tarfile.open(p) as archive:
    for member in archive:
        parts = pathlib.PurePosixPath(member.name).parts
        if not parts or parts[0] != 'mote-code' or '..' in parts or member.name.startswith('/') or not (member.isfile() or member.isdir()):
            raise SystemExit('Unsafe archive member')
PY
mkdir -p -- "$DEST" "$(dirname -- "$BIN")"
tar -xzf "$WORK/$ASSET" --strip-components=1 -C "$DEST"
ln -s -- "$DEST/bin/mote" "$BIN"
printf 'Mote Code %s installed.\nRun: export PATH="$HOME/.local/bin:$PATH"\nThen: cd your-project && mote\n' "$VERSION"
