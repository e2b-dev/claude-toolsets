---
'@e2b/claude-toolsets-python': patch
---

Allow `anthropic` 2.x in the Python package (`anthropic>=1.12.0,<3`). 0.0.5 and earlier capped it below 2, so uv and poetry could not resolve a project already on anthropic 2.x, and pip downgraded it to 1.17.0.
