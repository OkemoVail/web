"""Native regression; fixture contains no real credentials."""
import importlib.util
import os
from pathlib import Path
import tempfile

spec = importlib.util.spec_from_file_location('auth', 'mote-code-source/scripts/mote-auth.py')
auth = importlib.util.module_from_spec(spec)
spec.loader.exec_module(auth)
os.environ['XDG_CONFIG_HOME'] = tempfile.mkdtemp()
auth.save({'key': 'fixture-only'})
assert auth.load() == {'key': 'fixture-only'}
auth.config_path().unlink()
print('Private credential save/load passed')
