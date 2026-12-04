import unittest
from importlib.metadata import version

from e2b import ConnectionConfig

import e2b_claude_toolsets  # noqa: F401


class IntegrationTagTests(unittest.TestCase):
    def test_tags_sandbox_api_calls_with_the_package_name_and_version(self):
        user_agent = ConnectionConfig().headers["User-Agent"].split()
        self.assertIn(f"e2b-claude-toolsets/{version('e2b-claude-toolsets')}", user_agent)
