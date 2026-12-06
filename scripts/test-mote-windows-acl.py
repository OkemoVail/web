"""Native regression; fixture contains no real credentials."""
import importlib.util
import os
from pathlib import Path
import subprocess
import tempfile

spec = importlib.util.spec_from_file_location('auth', 'mote-code-source/scripts/mote-auth.py')
auth = importlib.util.module_from_spec(spec)
spec.loader.exec_module(auth)
os.environ['XDG_CONFIG_HOME'] = tempfile.mkdtemp()
run = subprocess.run
def diagnostic(*args, **kwargs):
    kwargs['env'] = {key: value for key, value in kwargs['env'].items() if key.upper() != 'PSMODULEPATH'}
    result = run(*args, **kwargs)
    if result.returncode:
        print('[MOTE-ACL-REGRESSION]', result.stderr.decode(errors='replace'))
    return result
auth.subprocess.run = diagnostic
auth.save({'key': 'fixture-only'})
assert auth.load() == {'key': 'fixture-only'}
auth.config_path().unlink()
print('Private credential save/load passed')
