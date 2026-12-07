# Mote release source

Mote is distributed from this website repository's GitHub Releases, not by
pushing to the upstream `ultraworkers/claw-code` repository.

## 0.1.2

`mote-0.1.2.patch` records every change from the published 0.1.1 general source
archive to the 0.1.2 source snapshot, including regression tests and release notes.
Apply it at the extracted `mote-code-source` root with `patch -p1`.
The Windows PowerShell module-path fix is included in the unified source.

- Base source SHA-256: `9a09db1ca9442b8bd5e923f63aeab8471570edb292d6810f239eeeefd3283d41`
- New source SHA-256: `e368939de1565c04f85743bca1f37bef260fe1956cf36efa39261a7449a06104`
- Release: <https://github.com/OkemoVail/web/releases/tag/mote-code-0.1.2>
- Source asset: `mote-code-0.1.2-source.tar.gz`

The native workflow verifies that exact source before building four platforms.
Existing assets are never silently overwritten. All four native builds and
launcher/private-credential smoke tests passed in run `47778485381`; packages
and checksums are published. Installer links now target 0.1.2.

Local release-snapshot checks: 253 serialized Rust CLI tests and 18 isolated
Python auth tests passed. See `RELEASE-0.1.2.md` for behavior and verification
limits. The upstream MIT license remains in each source and binary package.
