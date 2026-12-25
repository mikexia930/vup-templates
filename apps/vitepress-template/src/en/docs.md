# Quick Start {#quick-start}

Run `pnpm install` at the workspace root, then open the documentation app
directory.

## Local preview {#preview}

Run `pnpm dev` and open the URL printed in the terminal. Edit `src/en/docs.md`
and save it to see the change in your browser.

## Add a page {#add-page}

Create `src/en/guide.md` and its Chinese counterpart at `src/guide.md`. Matching
filenames let readers switch languages without losing their place.

In `.vitepress/config.mts`, add `/en/guide` and `/guide` to the navigation or
sidebar for each language. Local search indexes the page content automatically.

## Build the site {#build}

```bash
pnpm build
pnpm preview
```

Check the pages and links in both languages. The static files are in `.output/`.
