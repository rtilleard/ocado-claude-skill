---
name: ocado-order
description: Add items to the user's Ocado basket in their own Chrome browser, then stop before checkout. Use when the user asks to order groceries from Ocado, add things to their Ocado basket, or do "the Ocado shop".
argument-hint: "[shopping list, e.g. 2 x semi-skimmed milk, sourdough, free range eggs]"
---

# /ocado:ocado-order

Fill the user's Ocado basket from a plain-English list, using **Claude in Chrome** (their real browser, so they're usually already logged in). Never check out.

Shopping list: $ARGUMENTS

## 1. Parse the list
- Split on commas, new lines and "and". Keep quantities ("2 x milk", "3 avocados") and any brand/size hints ("Yeo Valley", "2.27L").
- If the list is empty, ask what they want and stop.

## 2. Open Chrome
- Use the `claude-in-chrome` skill / `mcp__claude-in-chrome__*` tools. Load them in one ToolSearch call if deferred.
- Call `tabs_context_mcp`, then open a **new tab** with `tabs_create_mcp`.
- If the Chrome extension isn't connected, tell the user to install/enable Claude in Chrome (https://claude.ai/chrome) and stop. (Fallback: the Playwright script in `legacy/` of this repo.)

## 3. Check login (don't block on it)
- Go to `https://www.ocado.com`. Dismiss the cookie banner if shown.
- If they're logged out, carry on anyway — the basket is kept when they log in. Mention it in the final summary.
- Never type passwords or payment details.

## 4. Add each item
For each item:
1. Navigate to `https://www.ocado.com/search?q=<url-encoded item>`.
2. Read the results (`find` / `read_page`) and pick the **best match**, not just the first tile:
   - honour brand, size and type hints;
   - prefer in-stock items, and items marked as previously bought / favourites when the user is logged in;
   - skip sponsored tiles unless they're the best match.
3. Click that product's **Add** button. For quantity > 1, use the tile's **+** button until the count matches.
4. Note what was added (name, size, price). If nothing sensible matches or it's out of stock, skip it and record why — don't guess wildly.

Batch actions with `browser_batch` where possible to keep it quick.

## 5. Finish at the basket
- Navigate to `https://www.ocado.com/basket` and leave the tab open.
- **Stop here.** Do not book a slot, apply vouchers, check out or pay unless the user explicitly asks — and even then, leave the final "Place order" click to them.

## 6. Report back
Short summary:
- ✅ Added: item → product chosen (size, price, qty)
- ⚠️ Swapped / unsure: what you picked and why
- ❌ Not added: item + reason
- Basket total if shown, and "log in to finish" if they weren't signed in.
