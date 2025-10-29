# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**toolbox-ext** is a Chrome extension (Manifest V3) built with **WXT**, **React**, and **TypeScript**. It serves as the browser interface for Media Toolbox, allowing users to capture video URLs from web pages and send them to the videofetch backend for downloading.

This is a **submodule** within the larger [media-toolbox](../README.md) monorepo. It operates independently and has its own repository.

## Architecture & Structure

### Directory Layout

```text
toolbox-ext/
├── entrypoints/              # WXT auto-discovers these files
│   ├── background.ts         # Service worker (Manifest V3)
│   ├── content.ts            # Content script (injected into pages)
│   └── popup/                # Popup UI shown when extension icon clicked
│       ├── App.tsx           # React root component
│       ├── App.css           # Styles for popup
│       └── main.tsx          # Entry point
├── assets/                   # Images, icons, etc.
├── public/                   # Static files (copied to build output)
├── .wxt/                     # Generated build artifacts (git-ignored)
├── wxt.config.ts             # WXT configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Dependencies and scripts
└── README.md                 # User-facing documentation
```

### Key Concepts

- **WXT Framework**: Handles dev server, hot reload, build process, Manifest V3 generation
- **Entrypoints**: Auto-discovered TypeScript/TSX files in the `entrypoints/` folder
  - **background.ts**: Service worker that runs in extension context (persistence, messaging)
  - **content.ts**: Script injected into web pages (can access DOM, limited API access)
  - **popup/**: Popup UI that appears when user clicks extension icon
- **React**: UI framework for popup UI (not for content scripts or background)
- **Bun**: Package manager and JS runtime (faster than npm/yarn)

## Build & Run Commands

### Development

```bash
cd toolbox-ext

# Start WXT dev server with hot reload (Chrome)
bun dev

# Dev server for Firefox
bun dev:firefox

# Type check without building
bun compile
```

After running `bun dev`, load the unpacked extension from:
- **Chrome**: Go to `chrome://extensions` → Enable "Developer mode" → Click "Load unpacked" → Select `./.wxt/dev/chrome-mv3`

### Building

```bash
# Production build to ./.wxt/dist
bun build

# Production build for Firefox
bun build:firefox

# Create distributable zip file
bun zip

# Create Firefox zip
bun zip:firefox
```

### Linting & Formatting

```bash
# Lint with oxlint (type-aware)
bun lint

# Lint and fix auto-fixable issues
bun lint:fix

# Format with oxfmt (Rust-based formatter)
bun fmt
```

## Code Patterns & Conventions

### File Organization

- **Entrypoints** in `entrypoints/` are auto-discovered by WXT
- **One entrypoint per file**: Don't create multiple scripts in one file
- **Styles**: Component styles stay next to React components (`.tsx` + `.css`)
- **Assets**: Import images from `assets/` folder with `@/assets/` path

### React Components (Popup)

```tsx
// Use functional components with hooks
// Don't mix React with browser APIs in components
import { useState } from 'react';

export function MyComponent() {
  const [state, setState] = useState(0);
  return <div>State: {state}</div>;
}
```

### Background Service Worker

- No React here; use plain TypeScript
- Handles persistent logic, message passing, timers
- Cannot access DOM
- Use `browser.runtime.sendMessage()` to communicate with popup/content scripts

```ts
export default defineBackground(() => {
  console.log('Background loaded');

  browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'someAction') {
      sendResponse({ result: 'ok' });
    }
  });
});
```

### Content Scripts

- Injected into web pages; can access DOM
- Limited API access (no full `browser` API)
- Use `browser.runtime.sendMessage()` to talk to background
- Cannot import React or heavy dependencies

```ts
// content.ts
export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    console.log('Content script running on:', window.location.href);

    browser.runtime.sendMessage({
      action: 'captureURL',
      url: window.location.href,
    });
  },
});
```

### Messaging Pattern

**Popup → Background**:
```tsx
// In popup
const response = await browser.runtime.sendMessage({ action: 'getData' });
```

**Background → Popup**:
```ts
// In background
browser.runtime.sendMessage({ action: 'statusUpdate', data: {...} });
```

## Technology Stack

| Technology      | Version | Purpose                                    |
| --------------- | ------- | ------------------------------------------ |
| **WXT**         | ^0.20.6 | Web extension framework                    |
| **React**       | ^19.1.1 | UI library (popup only)                    |
| **TypeScript**  | ^5.9.2  | Type-safe JavaScript                       |
| **Bun**         | Latest  | Fast JS runtime and package manager        |
| **oxlint**      | ^1.24.0 | Fast TypeScript/JavaScript linter          |
| **oxfmt**       | ^0.8.0  | Rust-based code formatter                  |

## Manifest & Permissions

WXT auto-generates `manifest.json` (Manifest V3) based on config. Current minimal setup:
- **permissions**: (none defined yet—add as features require)
- **host_permissions**: (define specific domains as needed)

To add permissions, either:
1. Declare in `wxt.config.ts` under `manifest` field
2. Let WXT infer from `browser.*` API calls in code

**Important**: Keep permissions minimal for security and user trust.

## Testing

Currently in MVP phase—no tests configured.

**Future setup** (when needed):
- **Unit**: Vitest + @testing-library/react
- **E2E**: Playwright + WXT testing utilities
- Run with: `bun test` or `bun test:e2e`

## Integration with videofetch Backend

The extension communicates with the videofetch backend (running on `localhost:8080` by default, configurable in future).

**Planned API calls** (not yet implemented):
- `POST /api/download` - Queue a URL for download
- `GET /api/status/:id` - Check download progress
- `GET /api/downloads` - List recent downloads

For now, the extension is a scaffold with minimal wiring.

## Common Development Tasks

### Adding a New UI Component to Popup

1. Create/edit component in `entrypoints/popup/` (e.g., `components/DownloadButton.tsx`)
2. Import and use in `App.tsx`
3. Add styles in `App.css` or component-specific CSS
4. Test with `bun dev` (hot reload active)

### Adding Background Logic

1. Edit `entrypoints/background.ts`
2. Define listeners/handlers
3. Save and reload extension (or restart `bun dev`)
4. Test via Chrome DevTools: `chrome://extensions` → Details → "Inspect views: background page"

### Adding a Content Script

1. Create `entrypoints/myscript.ts` (WXT auto-discovers)
2. Use `defineContentScript({ matches: [...], main() {...} })`
3. Rebuild (`bun dev` or `bun build`)
4. Test on matching pages

### Debugging

**Popup**:
- Right-click on extension popup → "Inspect"
- Standard React DevTools available

**Background Service Worker**:
- `chrome://extensions` → Find extension → "Details" → "Inspect views: background page"
- View logs, set breakpoints

**Content Scripts**:
- Open page DevTools (F12) → Console
- Content script logs appear there

## Dependencies & Constraints

- **No external UI libraries yet**: Using plain React and CSS. (shadcn/ui mentioned in README but not integrated)
- **Manifest V3 only**: Service workers, not persistent background pages
- **No build tools besides WXT**: Already bundled with vite
- **Bun-only**: Use `bun` for package management; avoid npm/yarn in this submodule

## Important Notes

- This is a **submodule** in the media-toolbox monorepo. Always commit changes here first, then update the parent reference.
- The README mentions SolidJS but actual code uses React. Keep React for now; any migration to SolidJS would be a major refactor.
- The extension is in MVP phase—many features (context menus, page detection, settings page) are roadmap items, not yet implemented.

## Useful Links

- **WXT Docs**: <https://wxt.dev/>
- **React Docs**: <https://react.dev/>
- **Chrome Extension Docs**: <https://developer.chrome.com/docs/extensions/>
- **Manifest V3 Guide**: <https://developer.chrome.com/docs/extensions/mv3/>
- **Media Toolbox Parent Repo**: <https://github.com/becksclair/media-toolbox>
