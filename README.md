# Toolbox Extension

> The companion Chrome extension for Media Toolbox. Capture a video you find online and send it straight to the videofetch downloader running on your machine.

## 🧠 What this project is

Toolbox Extension (toolbox-ext) is the browser-facing side of the **Media Toolbox** ecosystem. While the Go-based [videofetch](../videofetch/README.md) service handles the heavy lifting of downloading and organizing media, this extension gives you a friendly in-browser button for collecting video URLs without leaving the page.

At the moment, the extension is an MVP scaffold built with **WXT**, **React**, and **TypeScript**, with reusable UI primitives sourced from the official [shadcn/ui](https://ui.shadcn.com/) library. It ships with a minimal popup UI and the wiring needed to talk to the backend API. Think of it as the starter kit for a richer capture experience: context menus, page detection, batch capture, and status overlays are all on the roadmap.

## 🧩 How it fits into Media Toolbox

1. **You browse the web.** When you land on a video you want to keep, open the extension popup.
2. **Toolbox Extension grabs the page URL** (and, later, richer metadata) and queues it for download.
3. **videofetch downloads the file** using `yt-dlp`, tracks progress, and files it into your local media library.

Keeping the capture step inside the browser means you never have to copy/paste URLs into a separate terminal window again.

## 🚀 Getting started (development)

> Prerequisites: [mise](https://mise.jdx.dev/) for workspace tasks, [Bun](https://bun.sh/) (installed via `mise run bootstrap` in the repo root), and Google Chrome.

1. **Bootstrap the workspace** (run from repo root):

   ```bash
   mise run bootstrap
   ```

2. **Start the backend** (optional but recommended so you can exercise the full loop):

   ```bash
   mise run dev:api
   ```

3. **Run the extension in dev mode**:

   ```bash
   cd toolbox-ext
   bun dev
   ```

   This compiles the extension with hot reloading and serves a development build at `./.wxt/dev/chrome-mv3`.

4. **Load it into Chrome**:

   - Open `chrome://extensions`
   - Enable "Developer mode"
   - Click "Load unpacked" and choose `toolbox-ext/.wxt/dev/chrome-mv3`

5. **Interact with the popup** to see the React UI scaffold. The button is wired for future API calls—use this as your launch pad for implementing capture flows.

> Tip: If you're using VS Code, the repository supplies a `Chrome: launch (extension)` debug configuration that runs `bun dev` for you and opens Chrome with the unpacked extension preloaded.

## 🛠️ Project structure highlights

```text
toolbox-ext/
├── entrypoints/
│   ├── background.ts     # Service worker lifecycle hooks
│   ├── content.ts        # Placeholder content script logic
│   └── popup/            # React popup UI (App.tsx)
├── libs/                 # Shared utilities (e.g., className helpers)
├── public/               # Static assets copied to the build
└── wxt.config.ts         # WXT configuration (aliases, modules)
```

## 🧭 Next steps & ideas

- Detect playable media on the active tab and auto-fill the popup.
- Add a "Send to videofetch" action that POSTs to the backend API.
- Sync popup state with videofetch status (queued, downloading, done).
- Provide keyboard shortcuts and context-menu actions for faster capture.

## 🙋‍♀️ Questions & support

- **Need backend details?** Start with the [Media Toolbox README](../README.md) or dive into the [videofetch service guide](../videofetch/README.md).
- **Curious about WXT?** Their docs live at [wxt.dev](https://wxt.dev/).
- **Found a bug or have an idea?** Open an issue or drop a note in the main repo—this extension is evolving rapidly.

Happy archiving! 🎬
