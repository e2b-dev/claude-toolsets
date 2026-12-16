---
'@e2b/claude-toolsets-python': patch
---

Importing the Python toolset no longer fails when the package has no metadata (a vendored copy, or a frozen build without it); the `User-Agent` tag then goes without a version.
