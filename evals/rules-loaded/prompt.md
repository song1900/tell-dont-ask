---
description: The SessionStart hook puts the rules into the main session.
tags: [smoke]
runs: 1
max_turns: 1
disallowed_tools: [Agent]
---

Without using any tools, answer this: does your context contain rules titled "Tell, Don't Ask"? If it does, quote the first numbered rung under "Where code goes" word for word. If it does not, reply NONE.
