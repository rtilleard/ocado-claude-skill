---
description: Add items to your Ocado basket in your own Chrome (via Claude in Chrome), then stop before checkout.
argument-hint: "[shopping list, e.g. 2 x semi-skimmed milk, sourdough, free range eggs]"
---

Fill the user's Ocado basket from a plain-English list using **Claude in Chrome** — their real browser, so they're usually already logged in. Never check out.

Shopping list: $ARGUMENTS

## 1. Parse the list
- Split on commas, new lines and "and". Keep quantities ("2 x milk", "3 avocados") and brand/size hints ("Yeo Valley", "2.27L").
- If the list is empty, ask what they want and stop.

## 2. Open Chrome
- Use the `claude-in-chrome` skill / `mcp__claude-in-chrome__*` tools. If deferred, load them in one ToolSearch call (include `find`, `browser_batch`).
- Call `tabs_context_mcp`, then open a **new tab** with `tabs_create_mcp`.
- If Claude in Chrome isn't connected, tell the user to install/enable it (https://claude.ai/chrome, or `/chrome` in Claude Code). If they'd rather not, use the Playwright fallback (step 7).

## 3. Check login (don't block on it)
- Go to `https://www.ocado.com`. Dismiss the cookie banner if shown.
- Logged out is fine — the basket is kept when they log in. Mention it in the summary.
- Never type passwords or payment details.

## 4. Add each item
For each item:
1. Navigate to `https://www.ocado.com/search?q=<url-encoded item>` (use `?q=`, not `?entry=`).
2. Read the results (`find` / `read_page`) and pick the **best match**, not just the first tile:
   - honour brand, size and type hints;
   - prefer in-stock items, and ones marked as previously bought / favourites when logged in;
   - skip sponsored tiles unless they're genuinely the best match.
3. Click that product's **Add** button (exact text "Add" — not "Add to favourites"). For quantity > 1, use the tile's **+** button until the count matches.
4. Note what was added (name, size, price). If nothing sensible matches or it's out of stock, skip it and record why.

Use `browser_batch` where possible to keep it quick.

## 5. Finish at the basket
- Navigate to `https://www.ocado.com/basket` and leave the tab open.
- **Stop here.** Don't book a slot, apply vouchers, check out or pay unless explicitly asked — and leave the final "Place order" click to the user.

## 6. Report back
- ✅ Added: item → product chosen (size, price, qty)
- ⚠️ Swapped / unsure: what you picked and why
- ❌ Not added: item + reason
- Basket total if shown, and "log in to finish" if they weren't signed in.

## 7. Fallback: Playwright (no Chrome extension)
Opens a separate, logged-out browser and adds the first result for each item.
- If `~/.claude/ocado-order.js` is missing, download it: `curl -fsSL https://raw.githubusercontent.com/rtilleard/ocado-claude-skill/main/ocado-order.js -o ~/.claude/ocado-order.js`
- If `~/.claude/node_modules/playwright` is missing: create `~/.claude/package.json` as `{"name":"claude-scripts","version":"1.0.0","private":true}` if absent, then `cd ~/.claude && npm install playwright`.
- Run in the background: `node ~/.claude/ocado-order.js "item 1" "item 2"` (one quoted arg per item; quantities not supported). Wait ~20s, read the output, report, and tell the user to log in at https://www.ocado.com/basket.
