# CLAUDE.md

Guidance for Claude Code in this repo. Part of the `github_all_repos` workspace (see the workspace `CLAUDE.md`).

Personal portfolio site, public repo, deployed to GitHub Pages at https://xcal1burgtr.github.io/my_portfolio/. Audience: recruiters and hiring managers; the goals are **download the resume** and **contact me**.

## Commands

```powershell
npm install
npm run dev          # port 5180 (strict)
npm run typecheck    # tsc --noEmit; the only static check, no linter or tests
npm run build        # dist/
```

## Architecture

- **UI comes from the deployed Xtremisx UI remote** (`https://xcal1burgtr.github.io/ui_library/remoteEntry.js`), not npm and not copied in. `vite.config.ts` wires Module Federation (React is a `singleton`); override with `XTREMISX_URL` in `.env`. Needs top-level await, hence `build.target: chrome89`.
- `src/ui.tsx` is the **only** file importing `xtremisxUi/*`; everything else imports from `./ui`. Props are typed loosely (`any`). To use another component, add a `remote(...)` line there (names match `ui_library/federation.exposes.ts`).
- The library's `Button` renders only a `<button>`, so link-style buttons use `LinkButton` in `App.tsx` (click handler). Adding `href` support to the library's Button would be better.
- **All content lives in `src/data.ts`** (profile, stats, experience, skills, projects, education). Edit there, not in `App.tsx`.
- **Light mode only, by request** (`ThemeProvider defaultMode="light" defaultAccent="black"`, no theme toggle, no stored theme). Do not add dark mode, glass, glow or gradient blobs; the look is a plain editorial layout (serif headings via self-hosted `@fontsource-variable/newsreader`, Inter for body, hairline dividers).
- `src/styles.css` is layout and type only; colours come from the library `--xu-*` variables. **Do not restyle library elements by tag** (e.g. `nav { position: relative }` once broke the sticky Navbar); unlayered CSS beats the library's layered utilities.
- If the remote fails to load, `RemoteBoundary` shows a plain fallback with resume, email and links.

## Resume and privacy

- The published resume is `public/Krisnananda_Mahapatra_Resume.pdf` (contains the phone number and email; this is intentional, it is what recruiters download). Source files `Resume_*.pdf` / `Resume_*.docx` in the repo root are gitignored. When the resume changes, copy the new PDF over the one in `public/`.
- Keep the site content consistent with the resume.

## Deploy

Develop on `dev`. A push to `main` runs the Pages workflow, so after pushing `dev`, fast-forward `main` from `dev` and push it (same pattern as `ui_library`). Add new projects with deployed URLs to `projects` in `src/data.ts` and to the workspace `CLAUDE.md` deployment tracker.

`package.json` overrides `rollup` with `@rollup/wasm-node` because of an Application Control policy on the author's Windows machine; leave it unless asked.
