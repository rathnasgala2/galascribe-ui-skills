// One entry per recipe. Recipe code is never copied here: `file` and `heading` say where it lives
// in the markdown. Host fields (before, after, css, js, head) are the minimal page around it.
const SP = '<div class="sp"></div>';
const S = 'build-scroll.md', C = 'build-cursor-and-type.md', M = 'build-media-and-transitions.md', W = 'build-shader-3d-and-ambient.md', G = 'guardrails.md';

// A recipe's JS block can be used by another recipe (T2 uses the splitter from T1).
const needsC1 = { blocks: s => s(C, 'C1.') };
const needsT1 = { blocks: s => s(C, 'T1.') };

// Rewrites that make a browser look as if it lacks a feature.
const NO_SDA = [['animation-timeline: view()', 'animation-timeline: view(bogus-unsupported)']];

export const RECIPES = [
  { id: 'S1', file: S, heading: 'S1.', before: SP, after: SP, variants: { nosda: NO_SDA } },
  { id: 'S2', file: S, heading: 'S2.', before: SP, after: SP },
  { id: 'S3', file: S, heading: 'S3.', before: SP, after: SP, css: '.draw{display:block;width:240px;margin:0 auto}', variants: { nosda: NO_SDA } },
  { id: 'S4', file: S, heading: 'S4.', before: SP, after: ['s1', 's2', 's3'].map(i => `<section id="${i}" style="min-height:100vh"><h2>Section ${i}</h2></section>`).join('') },
  { id: 'S5', file: S, heading: 'S5.', before: SP, after: '<div data-skew id="skewA"><p>Skewed block A</p></div>' + SP },
  { id: 'S6', file: S, heading: 'S6.', before: SP, after: SP },
  { id: 'S7', file: S, heading: 'S7.', before: SP, after: SP },

  { id: 'C1', file: C, heading: 'C1.', before: SP,
    after: '<div id="dot" style="position:fixed;left:0;top:0;width:10px;height:10px;background:#d00"></div>' + SP,
    js: 'let frameCount = 0; const destroyLoop = (reduceMotion.matches || !finePointer.matches) ? () => {} : createPointerLoop(p => { frameCount++; document.getElementById("dot").style.transform = "translate(" + p.x.toFixed(1) + "px," + p.y.toFixed(1) + "px)"; });' },
  { id: 'C2', file: C, heading: 'C2.', before: '<main style="padding:6rem 4rem">', after: '</main>' + SP },
  { id: 'C3', file: C, heading: 'C3.', needs: [needsC1], before: '<main style="padding:6rem 4rem">', after: '</main>' + SP },
  { id: 'C4', file: C, heading: 'C4.', before: '<main style="padding:6rem 1rem;max-width:300px;box-sizing:content-box">', after: '</main>' + SP },
  { id: 'C5', file: C, heading: 'C5.', before: '<main style="padding:2rem 1rem;max-width:400px;box-sizing:content-box">', after: '</main>' + SP },
  { id: 'T1', file: C, heading: 'T1.', before: SP, after: '<h2 id="t1">Hello brave new world</h2>' + SP, js: 'const t1Spans = splitText(document.getElementById("t1"), "words");' },
  { id: 'T2', file: C, heading: 'T2.', needs: [needsT1], before: SP, after: SP },
  { id: 'T3', file: C, heading: 'T3.', before: SP, after: '<p id="sc">Original text</p>' + SP, js: 'const stopScramble = scramble(document.getElementById("sc"), "Final words here", 600);' },
  { id: 'T4', file: C, heading: 'T4.', before: SP, after: '<h2 class="scrub">Variable weight headline</h2>' + SP, css: '.scrub{font-size:48px;margin:0}', variants: { nosda: NO_SDA } },
  { id: 'T5', file: C, heading: 'T5.', before: SP, after: SP },

  { id: 'M1', file: M, heading: 'M1.', before: '<main style="max-width:600px">', after: '</main>' + SP },
  { id: 'M2', file: M, heading: 'M2.', before: '', after: SP, css: '.grid{list-style:none;margin:0;padding:1rem;display:flex;gap:1rem}.grid img{display:block;width:300px;height:auto}#detail img{width:600px;height:auto}' },
  { id: 'M3', file: M, heading: 'M3.', before: '', after: SP },
  { id: 'M4', file: M, heading: 'M4.', before: '<main style="padding:2rem;width:300px">', after: '</main>' + SP },
  { id: 'M5', file: M, heading: 'M5.', before: '<main style="padding:2rem 0">', after: '</main>' + SP },
  { id: 'M6', file: M, heading: 'M6.', before: '', after: SP, css: '.px{max-width:480px}' },
  { id: 'M7', file: M, heading: 'M7.', before: '<main style="max-width:600px;padding:2rem 1rem;box-sizing:content-box">', after: '</main>' + SP },
  { id: 'M8', file: M, heading: 'M8.', before: SP, after: SP },

  { id: 'W1', file: W, heading: 'W1.', before: SP + SP, after: SP },
  { id: 'W2', file: W, heading: 'W2.', before: SP + SP, after: SP, css: '.scene{position:relative;width:min(400px,100%);height:300px;margin:0 auto}.scene img{display:block;width:100%;height:100%}',
    head: '<script type="importmap">{"imports":{"three":"/vendor/three/three.module.js"}}</script>' },
  { id: 'A1', file: W, heading: 'A1.', before: '<section style="position:relative;height:70vh;background:#123">', after: '</section>' + SP },
  { id: 'A2', file: W, heading: 'A2.', before: '<main style="padding:2rem"><p id="copy">Body text that sits under the grain layer.</p></main>', after: SP },
  { id: 'A3', file: W, heading: 'A3.', before: '<main style="padding:2rem">', after: '</main>' + SP },
  { id: 'A4', file: W, heading: 'A4.', before: '<section style="position:relative;height:70vh;color:#09f">', after: '</section>',
    variants: {
      noproperty: [['@property --a', '@property-bogus --a']],
      nomaskcomposite: [['mask-composite', 'mask-composite-bogus']]
    } },
  { id: 'A5', file: W, heading: 'A5.', before: '<main style="padding:1rem;color:#222"><p>Text over halftone</p><div class="halftone" id="ht" style="height:200px"></div>', after: '</main>' },

  { id: 'G2', file: G, noPreamble: true, blocks: s => s(G, '2. '), before: '<div class="effect" id="fx" style="width:100px;height:40px;background:#07c"><span>Effect</span></div>', after: SP,
    css: '@keyframes spin{to{transform:translateX(50px)}}.effect{animation:spin 2s linear infinite;transition:opacity 1s}' },
  { id: 'G8', file: G, noPreamble: true, blocks: s => s(G, '8. '), before: '<p>Frame watcher</p>', after: SP,
    js: 'const slowCalls = []; function setQuality(q) { slowCalls.push(q); } let stillShown = 0; function showStill() { stillShown++; }' },
  { id: 'G9', file: G, noPreamble: true, blocks: s => s(G, '9. '), before: SP + '<div id="box" style="height:100px;background:#c60"></div>' + SP,
    js: 'let starts = 0, stops = 0; const stopWatching = whenVisible(document.getElementById("box"), () => { starts++; }, () => { stops++; });' },
  { id: 'G12', file: G, noPreamble: true, blocks: () => ({ html: [], css: [], js: [] }), before: '<p>Snippet host</p>', after: SP }
];

export const byId = Object.fromEntries(RECIPES.map(r => [r.id, r]));
