import subprocess
import sys
import unittest
from importlib.metadata import version

from e2b import ConnectionConfig

import e2b_claude_toolsets  # noqa: F401

# Imports the package in a fresh interpreter where its metadata is missing, as in a vendored or frozen copy.
WITHOUT_METADATA = """
import importlib.metadata as metadata

real_version = metadata.version


def version(name):
    if name == "e2b-claude-toolsets":
        raise metadata.PackageNotFoundError(name)
    return real_version(name)


metadata.version = version

import e2b_claude_toolsets
from e2b import ConnectionConfig

print(ConnectionConfig().headers["User-Agent"])
"""


class IntegrationTagTests(unittest.TestCase):
    def test_tags_sandbox_api_calls_with_the_package_name_and_version(self):
        user_agent = ConnectionConfig().headers["User-Agent"].split()
        self.assertIn(f"e2b-claude-toolsets/{version('e2b-claude-toolsets')}", user_agent)

    def test_tags_without_a_version_when_package_metadata_is_missing(self):
        run = subprocess.run([sys.executable, "-c", WITHOUT_METADATA], capture_output=True, text=True, check=True)
        self.assertIn("e2b-claude-toolsets", run.stdout.split())
