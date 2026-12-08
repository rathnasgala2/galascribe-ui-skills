# Worked specs, part two

Contents
5. Search as you type
6. Upload progress with cancel and retry
7. Pull to refresh with a button alternative
8. Device pairing by one-time code

Same conventions and shared base styles as worked-specs.md (44 px targets, `:focus-visible`, reduced motion, polite announcements). All four are invented for this skill.

Base styles to paste once (same as part one):

```css
button { font: 600 16px system-ui; min-height: 44px; min-width: 44px; cursor: pointer; }
button:focus-visible, input:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```

## 5. Search as you type

Task: When I remember part of a name, I want matches to appear as I type, so that I can jump to the right one fast.

| Part | Decision |
|---|---|
| Trigger | Manual. A search input (`type="search"`) labelled "Search recipes", 44 px high, always visible on the list screen. `/` focuses it when no field is focused. Typing is the trigger; no submit button is needed, but Enter selects the first result |
| Rules | End state: the list shows what matches the text, and the person can open one. Start at 2 characters (a workable default). Wait 250 ms after the last key (workable default) before asking. Ignore case and accents. Cancel any older request when a new one starts, and ignore late answers (stale results never overwrite newer ones). Keep the old list on screen until the new one is ready; do not blank it. Empty query shows recent items |
| Feedback | Within 100 ms of typing, nothing jumps. If the answer takes over 400 ms, a thin busy line appears under the field. Results announce a count: "5 results" (polite, only after the wait). No results: "No recipes match 'xyz'. Try fewer letters". Matched letters are bold. Reduced motion: no fade between lists |
| Loops and modes | Each keystroke restarts the wait (a condition loop with a back-stop of the minimum length). Escape clears the text, then a second Escape blurs. The clear button is 44 px. The query persists in the URL so Back restores it (restore on disengage) |

```html
<label for="q">Search recipes</label>
<input id="q" type="search" autocomplete="off" aria-controls="results" aria-describedby="qstat">
<div id="busy" hidden style="height:2px;background:#2563eb;width:40%"></div>
<p id="qstat" role="status" class="sr-only"></p>
<ul id="results"></ul>
<style>
  #q { width: 100%; max-width: 420px; min-height: 44px; font-size: 16px; padding: 0 12px; border: 1px solid #94a3b8; border-radius: 8px; }
  #results li { min-height: 44px; display: flex; align-items: center; }
  #results mark { background: none; font-weight: 700; }
  #busy { animation: slide 1s linear infinite; }
  @keyframes slide { from { margin-left: 0 } to { margin-left: 60% } }
</style>
<script>
  const DATA = ['Banana bread', 'Black bean soup', 'Bread pudding', 'Carrot cake', 'Chicken curry', 'Chickpea salad', 'Pancakes', 'Pad thai'];
  const q = document.getElementById('q'), list = document.getElementById('results');
  const busy = document.getElementById('busy'), qstat = document.getElementById('qstat');
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  let timer, ctrl, busyTimer;
  const fakeSearch = (text, signal) => new Promise((res, rej) => {
    const t = setTimeout(() => res(DATA.filter(d => norm(d).includes(norm(text)))), 300);
    signal.addEventListener('abort', () => { clearTimeout(t); rej(new DOMException('x', 'AbortError')); });
  });
  function show(items, text) {
    list.replaceChildren(...items.map(name => {
      const li = document.createElement('li'); const i = norm(name).indexOf(norm(text));
      li.append(name.slice(0, i)); const m = document.createElement('mark'); m.textContent = name.slice(i, i + text.trim().length);
      li.append(m, name.slice(i + text.trim().length)); return li;
    }));
    qstat.textContent = items.length ? items.length + (items.length === 1 ? ' result' : ' results') : 'No recipes match "' + text + '". Try fewer letters';
  }
  function run() {
    const text = q.value;
    if (norm(text).length < 2) { ctrl?.abort(); busy.hidden = true; list.replaceChildren(); qstat.textContent = ''; return; }
    ctrl?.abort(); ctrl = new AbortController(); clearTimeout(busyTimer);
    busyTimer = setTimeout(() => { busy.hidden = false; }, 400);
    fakeSearch(text, ctrl.signal).then(items => { clearTimeout(busyTimer); busy.hidden = true; show(items, text); history.replaceState(null, '', '?q=' + encodeURIComponent(text)); })
      .catch(e => { if (e.name !== 'AbortError') qstat.textContent = 'Search failed. Try again'; });
  }
  q.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 250); });
  q.addEventListener('keydown', e => { if (e.key === 'Escape') { if (q.value) { q.value = ''; run(); } else q.blur(); } });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); } });
  const start = new URLSearchParams(location.search).get('q'); if (start) { q.value = start; run(); }
</script>
```

Check: no flicker, no stale answer, no silent failure, no announcement per keystroke.

## 6. Upload progress with cancel and retry

Task: When I attach a large photo, I want to see it going up and be able to stop it, so that I can keep working or fix a failure.

| Part | Decision |
|---|---|
| Trigger | Manual file input labelled "Add photo". Drop zone is an extra path. After start, the same place holds a "Cancel" button (in-process control where the start control was) |
| Rules | End state: the file is stored and listed. Limits: 25 MB, images only; check before sending and say which rule failed. One upload at a time per row; several rows allowed. Retry automatically once on a network drop, then show "Retry". Cancel discards partial data. Leaving the page during an upload warns |
| Feedback | `<progress>` with a percent label. Start: "Uploading photo.jpg". Announce at start, at 50 percent only if over 10 s, and at the end ("photo.jpg uploaded"); do not announce each percent. Failure: "photo.jpg did not upload. Check your connection" with Retry beside. Over 10 s: add "About N s left" only when the rate is steady, else "Still working". Reduced motion: no animated stripes |
| Loops and modes | A condition loop: retry once, then wait for the person. Closed loop on progress (the bar shows bytes confirmed, not bytes handed over). Cancel always available. Finished rows keep the name and a remove button; progress UI is removed |

```html
<input id="file" type="file" accept="image/*" class="sr-only">
<label for="file" class="pick" tabindex="0" role="button" id="pick">Add photo</label>
<div id="row" hidden>
  <span id="name"></span>
  <progress id="bar" max="100" value="0" aria-labelledby="name"></progress>
  <span id="pct">0%</span>
  <button type="button" id="cancel">Cancel</button>
  <button type="button" id="retry" hidden>Retry</button>
</div>
<p id="ustat" role="status" class="sr-only"></p>
<p id="uerr"></p>
<style>
  .pick { display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; background: #2563eb; color: #fff; border-radius: 8px; font: 600 16px system-ui; cursor: pointer; }
  .pick:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  #row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  #uerr { color: #b91c1c; }
</style>
<script>
  const file = document.getElementById('file'), pick = document.getElementById('pick');
  const row = document.getElementById('row'), nameEl = document.getElementById('name'), bar = document.getElementById('bar');
  const pct = document.getElementById('pct'), cancel = document.getElementById('cancel'), retry = document.getElementById('retry');
  const ustat = document.getElementById('ustat'), uerr = document.getElementById('uerr');
  const MAX = 25 * 1024 * 1024; let current, abort, tries;
  pick.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); file.click(); } });
  // Replace with a real XHR or fetch; this fake sender reports progress and can be aborted.
  function send(f, onProgress, signal) {
    return new Promise((res, rej) => {
      let p = 0; const t = setInterval(() => { p += 10; onProgress(p); if (p >= 100) { clearInterval(t); res(); } }, 400);
      signal.addEventListener('abort', () => { clearInterval(t); rej(new DOMException('x', 'AbortError')); });
    });
  }
  async function go() {
    abort = new AbortController(); uerr.textContent = ''; retry.hidden = true; cancel.hidden = false;
    try {
      await send(current, p => { bar.value = p; pct.textContent = p + '%'; }, abort.signal);
      ustat.textContent = current.name + ' uploaded'; row.hidden = true; window.onbeforeunload = null;
    } catch (e) {
      if (e.name === 'AbortError') { row.hidden = true; ustat.textContent = 'Upload cancelled'; window.onbeforeunload = null; return; }
      if (tries++ < 1) return go();
      uerr.textContent = current.name + ' did not upload. Check your connection'; retry.hidden = false; cancel.hidden = true;
    }
  }
  file.addEventListener('change', () => {
    const f = file.files[0]; if (!f) return;
    if (!f.type.startsWith('image/')) { uerr.textContent = 'Choose an image file'; return; }
    if (f.size > MAX) { uerr.textContent = 'That file is over 25 MB. Choose a smaller one'; return; }
    current = f; tries = 0; nameEl.textContent = f.name; row.hidden = false; bar.value = 0; pct.textContent = '0%';
    ustat.textContent = 'Uploading ' + f.name; window.onbeforeunload = () => true; go();
  });
  cancel.addEventListener('click', () => abort?.abort());
  retry.addEventListener('click', () => { tries = 0; go(); });
</script>
```

Check: the cancel control is where the start control was, progress is honest, and the person is told which rule a bad file broke.

## 7. Pull to refresh with a button alternative

Task: When I think the feed is stale, I want to pull it down to update, so that I see new items without hunting for a button.

| Part | Decision |
|---|---|
| Trigger | Manual gesture: drag down when the list is at its top. It is a hidden trigger, so a visible "Refresh" button is always available (keyboard and assistive tech use it). The gesture must not fire while the list is scrolled. Needs a one-time hint on first use |
| Rules | End state: the feed contains the newest items. Threshold 70 px of pull (workable default) with a 0.5 resistance factor, so the indicator moves half as far as the finger. Release past the threshold starts a refresh; release before it springs back. While refreshing, ignore further pulls. The list keeps its scroll position, and new items are inserted above with a "3 new" note rather than shifting what the person is reading. Browser's own pull-to-refresh is disabled with `overscroll-behavior-y: contain` |
| Feedback | The arrow rotates as the pull approaches the threshold and changes to "Release to refresh". After release, a spinner with "Updating". At end: "Updated just now" for 2 s, polite announcement "Feed updated, 3 new items". Failure: "Could not update. Pull again" and the button stays. Reduced motion: no spring, no rotation, just the text states |
| Loops and modes | Pull is a spring-loaded mode (active while the finger is down). The refresh runs once per pull (no loop). A minimum visible time of 500 ms avoids a flash if the answer is instant. Auto refresh is a separate system trigger and is off by default |

```html
<button type="button" id="refresh">Refresh</button>
<div id="feed" style="height:320px;overflow-y:auto;overscroll-behavior-y:contain;touch-action:pan-y;position:relative">
  <div id="ptr" aria-hidden="true" style="height:0;overflow:hidden;text-align:center;font:14px system-ui">
    <div id="ptrtext" style="padding-top:12px"></div>
  </div>
  <ul id="items"><li>Item 3</li><li>Item 2</li><li>Item 1</li></ul>
</div>
<p id="fstat" role="status" class="sr-only"></p>
<style>
  #items li { min-height: 44px; display: flex; align-items: center; border-bottom: 1px solid #e2e8f0; }
  #ptr { transition: height 200ms ease-out; }
  #ptr.dragging { transition: none; }
</style>
<script>
  const feed = document.getElementById('feed'), ptr = document.getElementById('ptr'), ptrtext = document.getElementById('ptrtext');
  const items = document.getElementById('items'), fstat = document.getElementById('fstat'), btn = document.getElementById('refresh');
  const THRESHOLD = 70, RESIST = 0.5; let startY = null, busy = false, count = 3;
  const fetchNew = () => new Promise((res, rej) => setTimeout(() => (Math.random() < 0.9 ? res(2) : rej(new Error('net'))), 700));
  async function refresh() {
    if (busy) return; busy = true; ptr.style.height = '48px'; ptrtext.textContent = 'Updating';
    const t0 = performance.now();
    try {
      const added = await fetchNew();
      await new Promise(r => setTimeout(r, Math.max(0, 500 - (performance.now() - t0))));
      for (let i = 0; i < added; i++) { const li = document.createElement('li'); li.textContent = 'Item ' + (++count); items.prepend(li); }
      ptrtext.textContent = 'Updated just now'; fstat.textContent = 'Feed updated, ' + added + ' new items';
    } catch (e) { ptrtext.textContent = 'Could not update. Pull again'; fstat.textContent = 'Could not update the feed'; }
    setTimeout(() => { ptr.style.height = '0'; busy = false; }, 2000);
  }
  feed.addEventListener('touchstart', e => { if (feed.scrollTop === 0 && !busy) { startY = e.touches[0].clientY; ptr.classList.add('dragging'); } }, { passive: true });
  feed.addEventListener('touchmove', e => {
    if (startY === null) return;
    const d = (e.touches[0].clientY - startY) * RESIST;
    if (d <= 0) { ptr.style.height = '0'; return; }
    ptr.style.height = Math.min(d, 110) + 'px';
    ptrtext.textContent = d >= THRESHOLD * RESIST ? 'Release to refresh' : 'Pull to refresh';
  }, { passive: true });
  function end() {
    if (startY === null) return; ptr.classList.remove('dragging');
    const h = parseFloat(ptr.style.height) || 0; startY = null;
    if (h >= THRESHOLD * RESIST) refresh(); else ptr.style.height = '0';
  }
  feed.addEventListener('touchend', end); feed.addEventListener('touchcancel', end);
  btn.addEventListener('click', refresh);
</script>
```

Check: the gesture is optional, the scroll position is untouched, and the manual path gives the same result.

## 8. Device pairing by one-time code

Task: When I set up a new speaker, I want to link it to my account with the code it shows, so that I can control it from my phone.

| Part | Decision |
|---|---|
| Trigger | System starts pairing when the phone finds the speaker nearby (condition: device in setup state within range). It shows "Found Kitchen speaker. Pair?" with a Pair button and "Not now". A manual "Add device" path exists in settings. The code field appears after Pair |
| Rules | End state: the speaker is linked to the account. The speaker shows a 6 digit code; the person types it. One field, `inputmode="numeric"`, `autocomplete="one-time-code"`. Accept spaces, dashes and a pasted full code; keep only digits. When 6 digits are present, submit by itself. Three attempts (a count loop); the third failure ends this code and the person must request a new one. The code expires after 5 minutes (workable default). "Send new code" waits 30 s between uses |
| Feedback | Digits appear in one box; an invalid character is dropped silently. At 6 digits: "Checking" on the field for under 1 s. Success: "Kitchen speaker is paired" with a tick, the speaker plays one short rising tone (with the visual as primary). Wrong code: "That code does not match. 2 tries left" beside the field. Expiry: a visible countdown under 60 s, announced once at "1 minute left". Reduced motion: no shake on error, only the message |
| Loops and modes | Pairing is a mode on the speaker (light pulses while waiting) with a visible exit "Cancel", and the speaker leaves pairing mode on its own after the timeout. Leaving mid-way keeps the paired state unchanged. If the app is closed, the code view returns on return if time remains |

```html
<label for="code">Enter the 6 digit code on your speaker</label>
<input id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="14" style="font:600 24px system-ui;letter-spacing:.2em;min-height:44px;width:12ch">
<p id="cmsg" role="status"></p>
<p id="timer" aria-hidden="true"></p>
<button type="button" id="resend" disabled>Send new code</button>
<script>
  const code = document.getElementById('code'), cmsg = document.getElementById('cmsg');
  const timerEl = document.getElementById('timer'), resend = document.getElementById('resend');
  const SECRET = '123456'; let tries = 3, locked = false, expiresAt, cooldown, tick;
  function start() {
    tries = 3; locked = false; code.disabled = false; code.value = ''; cmsg.textContent = ''; code.focus();
    expiresAt = Date.now() + 5 * 60 * 1000; announced = false;
    clearInterval(tick); tick = setInterval(update, 1000); update(); startCooldown();
  }
  let announced = false;
  function update() {
    const left = Math.max(0, Math.round((expiresAt - Date.now()) / 1000));
    if (left === 0) { clearInterval(tick); locked = true; code.disabled = true; timerEl.textContent = ''; cmsg.textContent = 'This code has expired. Send a new one'; resend.disabled = false; return; }
    timerEl.textContent = left <= 60 ? left + ' s left' : '';
    if (left <= 60 && !announced) { announced = true; cmsg.textContent = '1 minute left'; }
  }
  function startCooldown() {
    let s = 30; resend.disabled = true; clearInterval(cooldown);
    cooldown = setInterval(() => { s--; resend.textContent = s > 0 ? 'Send new code (' + s + ')' : 'Send new code'; if (s <= 0) { clearInterval(cooldown); resend.disabled = false; } }, 1000);
  }
  code.addEventListener('input', () => {
    if (locked) return;
    const digits = code.value.replace(/\D/g, '').slice(0, 6);
    code.value = digits;
    if (digits.length === 6) {
      cmsg.textContent = 'Checking';
      setTimeout(() => {
        if (digits === SECRET) { clearInterval(tick); code.disabled = true; cmsg.textContent = 'Kitchen speaker is paired'; }
        else { tries--; code.value = ''; cmsg.textContent = tries > 0 ? 'That code does not match. ' + tries + ' tries left' : 'Too many tries. Send a new code'; if (tries === 0) { locked = true; code.disabled = true; resend.disabled = false; } }
      }, 600);
    }
  });
  resend.addEventListener('click', start);
  start();
</script>
```

Check: forgiving input, a visible and bounded loop, a timeout with a warning, and a path out at every stage. Replace `SECRET` with a server check in real use; never ship the code in the page.
