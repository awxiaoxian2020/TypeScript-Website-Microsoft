---
"@typescript/twoslash": patch
---

Avoid reading localStorage when loading Twoslash in Node.js so that Node 26 does not emit a Web Storage warning.
