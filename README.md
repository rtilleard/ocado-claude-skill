# ocado-claude-skill

A [Claude Code](https://claude.com/claude-code) plugin that fills your [Ocado](https://www.ocado.com) basket from a plain-English shopping list — in **your own Chrome**, using [Claude in Chrome](https://claude.ai/chrome). It stops at the basket so you check out yourself.

```
/ocado:ocado-order 2 x semi-skimmed milk, sourdough, free range eggs, Yeo Valley yoghurt
```

## Why v2

v1 drove a separate Playwright browser: no login, always picked the first result, and needed Node + a script copied into `~/.claude`.

v2 uses Claude in Chrome instead:

| | v1 (Playwright) | v2 (Claude in Chrome) |
|---|---|---|
| Setup | Copy files, `npm install playwright` | Install the plugin |
| Browser | Fresh, logged-out window | Your Chrome, already logged in |
| Product choice | First search result | Best match — brand, size, your favourites |
| Quantities | One of each | "2 x milk" works |
| Checkout | You | Still you — it never pays |

## Install

**Prerequisites**
- [Claude Code](https://claude.com/claude-code)
- [Claude in Chrome](https://claude.ai/chrome) extension installed and connected (run `/chrome` in Claude Code to check)

**Install the plugin** — in Claude Code:

```
/plugin marketplace add rtilleard/ocado-claude-skill
/plugin install ocado@ocado-claude-skill
```

Restart Claude Code if prompted.

## Use

```
/ocado:ocado-order milk, bananas, 2 x chopped tomatoes, Lurpak spreadable
```

Or just ask: *"Add milk, bananas and bread to my Ocado basket."*

Claude will:
1. Open a new tab in your Chrome
2. Search for each item and add the best match (with quantity)
3. Finish on your basket page and summarise what it added, swapped or couldn't find

You review the basket, book a slot and pay. Claude never checks out or enters payment details.

## Tips
- Be specific when it matters: brand, size, organic, etc.
- Logged out? It still works — the basket is kept when you log in.
- Claude in Chrome may ask permission for ocado.com the first time.

## Legacy Playwright version

No Chrome extension? The original script is in [`legacy/`](legacy/) — see the install steps in [`legacy/ocado-order.md`](legacy/ocado-order.md) (copy it to `~/.claude/commands/`, copy the `.js` to `~/.claude/`, `npm install playwright`).
