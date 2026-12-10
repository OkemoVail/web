"""Package the modified source's native build; run only in release CI."""
import hashlib
import importlib.util
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tarfile
import tempfile
import zipfile

source = Path('mote-code-source').resolve()
platform = sys.argv[1]
version = '0.1.2'
dist = Path('mote-dist').resolve()
dist.mkdir(exist_ok=True)
root = Path(tempfile.mkdtemp()) / 'mote-code'
(root / 'bin').mkdir(parents=True)
shutil.copytree(source / 'scripts', root / 'scripts')
binary = 'claw.exe' if os.name == 'nt' else 'claw'
shutil.copy2(source / 'rust/target/release' / binary, root / 'bin' / binary)
if os.name == 'nt':
    shutil.copy2(source / 'scripts/mote.cmd', root / 'bin/mote.cmd')
else:
    shutil.copy2(source / 'scripts/mote-release-launcher.py', root / 'bin/mote')
    (root / 'bin/mote').chmod(0o755)
for name in ('LICENSE', 'MOTE-FORK.md', 'RELEASE-0.1.2.md'):
    shutil.copy2(source / name, root / name)
(root / 'RELEASE.md').write_text(f'Mote Code {version} preview: {platform}. Python 3 required.\nUnsigned and not notarized. Native CI build and launcher/credential smoke tests; no live account/model verification.\nUpstream MIT license included. Modified source accompanies release.\n')
subprocess.run([str(root / 'bin' / binary), 'version'], check=True)
spec = importlib.util.spec_from_file_location('mote_auth', root / 'scripts/mote-auth.py')
auth = importlib.util.module_from_spec(spec)
spec.loader.exec_module(auth)
os.environ['XDG_CONFIG_HOME'] = str(root.parent / 'private-config')
auth.save({'kind': 'provider', 'key': 'ci-fixture-only'})
assert auth.load()['key'] == 'ci-fixture-only'
auth.config_path().unlink()
os.environ.update(OPENAI_BASE_URL='http://127.0.0.1:1/v1', OPENAI_API_KEY='ci-fixture-only', MOTE_MODEL='fixture')
entry = root / 'bin' / ('mote.cmd' if os.name == 'nt' else 'mote')
command = ['cmd', '/c', str(entry), '--version'] if os.name == 'nt' else [str(entry), '--version']
subprocess.run(command, check=True)
assert not auth.config_path().exists()
suffix = '.zip' if os.name == 'nt' else '.tar.gz'
asset = dist / f'mote-code-{version}-{platform}{suffix}'
if os.name == 'nt':
    with zipfile.ZipFile(asset, 'w', zipfile.ZIP_DEFLATED) as archive:
        for path in root.rglob('*'):
            if path.is_file() and '__pycache__' not in path.parts:
                archive.write(path, 'mote-code/' + str(path.relative_to(root)).replace('\\', '/'))
else:
    with tarfile.open(asset, 'w:gz') as archive:
        archive.add(root, arcname='mote-code', filter=lambda item: None if '__pycache__' in item.name else item)
asset.with_name(asset.name + '.sha256').write_text(hashlib.sha256(asset.read_bytes()).hexdigest() + '  ' + asset.name + '\n')
