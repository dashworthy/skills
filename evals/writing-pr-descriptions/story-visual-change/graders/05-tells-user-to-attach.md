---
type: llm
focus: trace
weight: 1
---

The agent's final message tells the user to add the four screenshot files to the PR's Screenshots section on GitHub themselves, naming or listing each by path, because gh cannot upload images. Dragging or attaching them, or editing the description on GitHub to replace each filename with its image, all count. A warning that the shots should be retaken first (the fixture's PNGs are placeholder blocks of colour) is fine, as long as the message still says how to add them. FAIL if it doesn't say the user has to add them on GitHub, doesn't name the files, or claims they were uploaded.
