# ocado-claude-skill

A [Claude Code](https://claude.com/claude-code) skill that fills your [Ocado](https://www.ocado.com) basket from a plain-English shopping list — in **your own Chrome**, via [Claude in Chrome](https://claude.ai/chrome). It stops at the basket so you check out yourself.

```
/ocado-order 2 x semi-skimmed milk, sourdough, free range eggs, Yeo Valley yoghurt
```

## What's new in v2

| | v1 (Playwright) | v2 (Claude in Chrome) |
|---|---|---|
| Setup | Copy script, `npm install playwright` | Copy one file |
| Browser | Fresh, logged-out window | Your Chrome, already logged in |
| Product choice | First search result | Best match — brand, size, your favourites |
| Quantities | One of each | "2 x milk" works |
| Checkout | You | Still you — it never pays |

The Playwright script is still here as a fallback if you don't use the Chrome extension.

## Install

**Prerequisites**
- [Claude Code](https://claude.com/claude-code)
- [Claude in Chrome](https://claude.ai/chrome) installed and connected (run `/chrome` in Claude Code to check)

**Install the skill**
```bash
curl -fsSL https://raw.githubusercontent.com/rtilleard/ocado-claude-skill/main/ocado-order.md -o ~/.claude/commands/ocado-order.md
```

## Use

```
/ocado-order milk, bananas, 2 x chopped tomatoes, Lurpak spreadable
```

Claude will:
1. Open a new tab in your Chrome
2. Search for each item and add the best match (with quantity)
3. Finish on your basket page and summarise what it added, swapped or couldn't find

You review the basket, book a slot and pay. Claude never checks out or enters payment details.

## Tips
- Be specific when it matters: brand, size, organic.
- Logged out? It still works — the basket is kept when you log in.
- Claude in Chrome may ask permission for ocado.com the first time.
