# ocado-claude-skill

A [Claude Code](https://claude.ai/claude-code) skill that uses Playwright to add items to your [Ocado](https://www.ocado.com) basket, then hands off to you to log in and check out.

> **No login required to add items.** Ocado lets you add to basket without being signed in — the basket persists when you log in at checkout.

---

## How it works

1. You tell Claude what you want to order in plain English
2. Claude opens a browser, searches Ocado for each item, and adds the first result to your basket
3. Claude navigates to your basket and tells you to log in and complete the order

---

## Setup

### Prerequisites
- [Claude Code](https://claude.ai/claude-code) installed
- Node.js installed (`node --version` to check)

### Install

1. **Copy the skill file** to your Claude commands folder:
   ```bash
   cp ocado-order.md ~/.claude/commands/ocado-order.md
   ```

2. **Copy the script** to your Claude folder:
   ```bash
   cp ocado-order.js ~/.claude/ocado-order.js
   ```

3. **Install Playwright** (Claude will do this automatically on first run, but you can do it manually):
   ```bash
   cd ~/.claude && npm install playwright
   ```

---

## Usage

In Claude Code, run:
```
/ocado-order full cream milk, sourdough bread, free range eggs
```

Claude will:
- Open a browser window
- Search for and add each item
- Navigate to your basket
- Tell you to log in and complete the order

---

## Notes

- The browser stays open for **10 minutes** after adding items, giving you time to log in
- Claude always picks the **first search result** — you can adjust in the basket before checking out
- Tested on macOS with Claude Code and Playwright's Chromium
