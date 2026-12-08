# Recipe gate

Browser tests for the build recipes in `galascribe-showpiece-effects/skills/showpiece-effects/references/`
(`build-scroll.md`, `build-cursor-and-type.md`, `build-media-and-transitions.md`,
`build-shader-3d-and-ambient.md`) and the code blocks in `guardrails.md`.

The recipe code is never copied here. `lib/build.js` reads the fenced `html`, `css` and `js`
blocks straight out of each `## ID.` section and builds one standalone page per recipe in
`generated-pages/` (rebuilt on every run). `lib/registry.js` lists the recipes and the small host
page around each one (spacers, a wrapper element, a line of JS that calls a helper).

Each recipe is checked in Chromium, WebKit and Firefox for: a clean load, the effect itself,
reduced motion, touch, no JavaScript, a fallback path where the recipe has one, native scroll and
keyboard, Tab and focus, teardown, and pausing off screen and in a hidden tab.

No network is used. Pages come from a local server (`lib/server.js`). Test images, a test clip
(made with `ffmpeg`), a variable font and Three.js come from local files or `node_modules`. Any
request to another origin fails the test.

## Run

```
cd tests/recipes
npm install
npx playwright install chromium webkit firefox
nice -n 19 npx playwright test
```

`ffmpeg` must be on the PATH (it makes the clip for the video recipe). The config uses 2 workers.
Run one recipe with `npx playwright test -g "M4"` and one browser with `--project=webkit`.
