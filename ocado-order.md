Add one or more items to an Ocado basket using Playwright, then hand off to the user to log in and check out.

Arguments: $ARGUMENTS — a plain-English list of items to order (e.g. "full cream milk, apples, sourdough bread")

## Steps

### 1. Parse items
Split $ARGUMENTS by comma or "and" to get individual product names. Strip whitespace. If no arguments, ask the user what they'd like to order.

### 2. Ensure the script exists
Check whether `~/.claude/ocado-order.js` exists. If not, create it with the content from `ocado-order.js` in this repo.

### 3. Ensure Playwright is installed
Check whether `~/.claude/node_modules/playwright` exists.
- If not: check whether `~/.claude/package.json` exists. If not, create it with `{"name":"claude-scripts","version":"1.0.0","private":true}`.
- Then run: `cd ~/.claude && npm install playwright`

### 4. Run the script
Run in the background (10-minute browser session):
```
node ~/.claude/ocado-order.js "item 1" "item 2" "item 3"
```
Each item should be a separate quoted argument.

### 5. Confirm
Wait ~20 seconds, then read the task output. Report back what was added to the basket. Tell the user to log in at https://www.ocado.com/basket to complete the order.
