# Worked specs, part one

Contents
1. Mute button (HTML, plus SwiftUI)
2. Copy button
3. Like button with optimistic update and undo
4. Password field with show and hide

Every spec here is invented for this skill. Each shows trigger, rules, feedback, loops and modes, then runnable code. Part two (worked-specs-more.md) holds four more. All code respects touch size (44 px), `:focus-visible`, `prefers-reduced-motion` and polite announcements.

Shared base styles used in every example (paste once per page):

```css
:root { --accent: #2563eb; --ink: #0f172a; --bg: #fff; }
button { font: 600 16px system-ui; min-height: 44px; min-width: 44px; cursor: pointer; }
button:focus-visible, input:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```

## 1. Mute button

Task: When a video is playing near other people, I want to silence it at once, so that I do not disturb them.

| Part | Decision |
|---|---|
| Trigger | Manual. A button on the player, always visible (used many times per session). Also the key M while the player has focus. Name "Mute", `aria-pressed` carries the state, so the name does not flip. Icon is a speaker, with a slash when muted. 44 px |
| Rules | End state: no sound is output and the person knows. Remember the volume before muting; unmuting restores it. If the person drags volume above 0 while muted, unmute. Setting volume to 0 shows muted. Saved per device, not per video |
| Feedback | Within 100 ms the icon changes and the volume bar greys. A polite announcement "Muted" or "Sound on". No sound plays for muting. Reduced motion: no transition |
| Loops and modes | Mute is a mode: its marker is the slashed icon and a "Muted" label on the bar. Persist across videos in a session, clear on a new session (workable default; a person who muted deliberately sees the label first). Exit: the same button, M, or raising volume |

```html
<div class="player">
  <video id="v" src="clip.mp4" playsinline></video>
  <button type="button" id="mute" aria-pressed="false" aria-label="Mute">
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/>
      <path id="waves" d="M16 8a5 5 0 010 8M18.5 5.5a9 9 0 010 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path id="slash" d="M4 4l16 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="display:none"/>
    </svg>
  </button>
  <input id="vol" type="range" min="0" max="1" step="0.05" value="0.8" aria-label="Volume">
  <p id="mstatus" role="status" class="sr-only"></p>
</div>
<script>
  const v = document.getElementById('v'), btn = document.getElementById('mute');
  const vol = document.getElementById('vol'), status = document.getElementById('mstatus');
  const waves = document.getElementById('waves'), slash = document.getElementById('slash');
  let before = Number(vol.value) || 0.8;
  function render(muted, announce) {
    btn.setAttribute('aria-pressed', String(muted));
    waves.style.display = muted ? 'none' : '';
    slash.style.display = muted ? '' : 'none';
    v.muted = muted;
    if (announce) status.textContent = muted ? 'Muted' : 'Sound on';
    try { localStorage.setItem('muted', muted ? '1' : '0'); } catch (e) { /* storage may be blocked */ }
  }
  function toggle() {
    const muted = btn.getAttribute('aria-pressed') !== 'true';
    if (muted) { before = Number(vol.value) || before; vol.value = 0; v.volume = 0; }
    else { vol.value = before; v.volume = before; }
    render(muted, true);
  }
  btn.addEventListener('click', toggle);
  vol.addEventListener('input', () => {
    const val = Number(vol.value); v.volume = val;
    if (val > 0) before = val;
    render(val === 0, false);
  });
  document.addEventListener('keydown', e => {
    if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) toggle();
  });
  render(false, false);
</script>
```

SwiftUI variant. The label stays "Mute"; the state is shown by the symbol and read by VoiceOver as a value.

```swift
import SwiftUI
struct MuteButton: View {
    @Binding var muted: Bool
    var body: some View {
        Button { muted.toggle() } label: {
            Image(systemName: muted ? "speaker.slash.fill" : "speaker.wave.2.fill")
                .frame(minWidth: 44, minHeight: 44)
        }
        .accessibilityLabel("Mute")
        .accessibilityValue(muted ? "On" : "Off")
        .accessibilityAddTraits(.isToggle)
        .sensoryFeedback(.selection, trigger: muted)
    }
}
```

Check: the person can see the state at a glance, and the toggle label does not flip (the weak toggle-button pattern is avoided by using a pressed state).

## 2. Copy button

Task: When I see a code snippet, I want to put it on my clipboard, so that I can paste it elsewhere.

| Part | Decision |
|---|---|
| Trigger | Manual button at the top right of the snippet, visible on touch and keyboard focus (never hover-only). Label "Copy" with an icon. 44 px |
| Rules | End state: the clipboard holds the exact snippet text, with no line numbers or prompt characters. Use `navigator.clipboard.writeText`; if it is missing or refused, select the text and say "Press Ctrl+C to copy" (or Cmd+C on Apple). Repeat presses copy again. No confirmation dialog |
| Feedback | Label becomes "Copied" with a tick for 2 seconds (workable default), then returns. Announce "Copied to clipboard". On failure show the selection plus the hint. Reduced motion: no sliding, instant label change |
| Loops and modes | No mode. If pressed again during the 2 s, restart the timer. Timer cleared on blur is not needed, since the label is not a state to leave |

```html
<div class="snippet">
  <pre><code id="code">build-tool add example-package</code></pre>
  <button type="button" id="copy">Copy</button>
  <span id="cstatus" role="status" class="sr-only"></span>
</div>
<style>
  .snippet { position: relative; background: #0f172a; color: #e2e8f0; border-radius: 10px; padding: 12px 88px 12px 16px; }
  .snippet pre { margin: 0; overflow-x: auto; }
  #copy { position: absolute; top: 4px; right: 4px; background: #1e293b; color: #fff; border: 1px solid #475569; border-radius: 8px; padding: 0 12px; }
  #copy[data-state="done"] { background: #166534; border-color: #22c55e; }
</style>
<script>
  const copy = document.getElementById('copy'), code = document.getElementById('code'), cs = document.getElementById('cstatus');
  let timer;
  function selectCode() {
    const r = document.createRange(); r.selectNodeContents(code);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = 'Copied'; copy.dataset.state = 'done'; cs.textContent = 'Copied to clipboard';
    } catch (err) {
      selectCode();
      const mac = /Mac|iPhone|iPad/.test(navigator.platform);
      copy.textContent = 'Press ' + (mac ? 'Cmd' : 'Ctrl') + '+C'; cs.textContent = 'Text selected. Press ' + (mac ? 'Command' : 'Control') + ' C to copy';
    }
    timer = setTimeout(() => { copy.textContent = 'Copy'; delete copy.dataset.state; cs.textContent = ''; }, 2000);
  });
</script>
```

Check: the copied text is the exact snippet; failure is handled; the person always has a path.

## 3. Like button with optimistic update and undo

Task: When I enjoy a post, I want to mark it, so that I can find it later and the author knows.

| Part | Decision |
|---|---|
| Trigger | Manual toggle button under the post. Label "Like" with `aria-pressed`. Count beside it. The whole 44 px area is hit. Double tap on the post is an extra path, never the only one |
| Rules | End state: the server stores the like and the count is right. Update the screen at once (optimistic), send in the background. If the request fails, roll back and say so beside the button. Ignore presses while a request for the same post is in flight, but queue the latest wanted state so quick taps end in the right place. Count never goes below zero |
| Feedback | Within 100 ms: icon fills, count changes by one, a small scale pop (150 ms). Announce "Liked" or "Like removed". On failure: icon returns, "Could not save your like. Try again" next to the button. Reduced motion: no pop, a colour change only |
| Loops and modes | Press again to undo (the toggle is the undo). No mode. Offline: keep the wanted state, retry when back online, show a small "Waiting to sync" under the count |

```html
<button type="button" id="like" aria-pressed="false">
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path id="heart" d="M12 21s-8-5-8-11a4.500 4.500 0 018-2.800A4.500 4.500 0 0120 10c0 6-8 11-8 11z" fill="none" stroke="currentColor" stroke-width="2"/></svg>
  <span>Like</span> <span id="n">12</span>
</button>
<p id="lstat" class="sr-only" role="status"></p>
<p id="lerr"></p>
<style>
  #like { display: inline-flex; gap: 8px; align-items: center; padding: 0 14px; border: 1px solid #cbd5e1; border-radius: 22px; background: #fff; color: #0f172a; }
  #like[aria-pressed="true"] { color: #be123c; border-color: #be123c; }
  #like[aria-pressed="true"] #heart { fill: currentColor; }
  #like.pop svg { animation: pop 150ms ease-out; }
  @keyframes pop { 50% { transform: scale(1.25); } }
  #lerr { color: #b91c1c; margin: 4px 0 0; }
</style>
<script>
  const like = document.getElementById('like'), n = document.getElementById('n'), err = document.getElementById('lerr'), lstat = document.getElementById('lstat');
  let want = false, sent = false, busy = false;
  const send = (liked) => new Promise((res, rej) => setTimeout(() => (Math.random() < 0.85 ? res() : rej(new Error('net'))), 400));
  async function sync() {
    if (busy) return; busy = true;
    while (want !== sent) {
      const target = want;
      try { await send(target); sent = target; err.textContent = ''; }
      catch (e) { want = sent; paint(false); err.textContent = 'Could not save your like. Try again'; break; }
    }
    busy = false;
  }
  function paint(announce) {
    like.setAttribute('aria-pressed', String(want));
    n.textContent = String(Math.max(0, 12 + (want ? 1 : 0)));
    if (announce) lstat.textContent = want ? 'Liked' : 'Like removed';
  }
  like.addEventListener('click', () => {
    want = !want; paint(true);
    like.classList.remove('pop'); void like.offsetWidth; if (want) like.classList.add('pop');
    sync();
  });
</script>
```

Check: the final state always equals the last intention; a failure shows its fix beside the control. (The base count 12 stands in for server data.)

## 4. Password field with show and hide

Task: When I create a password, I want to know it is acceptable and be sure I typed what I meant, so that I do not get locked out.

| Part | Decision |
|---|---|
| Trigger | The field is a normal password input, labelled "Password". A button "Show" at its right edge (`aria-pressed`), 44 px. Pasting is allowed. A password manager can fill it (`autocomplete="new-password"`) |
| Rules | End state: a password the system accepts and the person can reproduce. The only rule is length: at least 10 characters (a workable default), with no required symbol classes and no leading or trailing space trimming (spaces are kept). Show the rule before typing as a positive line: "At least 10 characters". Do not show an error while typing; show progress ("4 more characters"). Check on blur and on submit. Detect Caps Lock and say so while typing |
| Feedback | The counter updates quietly (not announced on every key; announced on blur). On success a tick appears beside the line. Show toggles type text/password and the label reads "Hide" when visible. Announce "Password shown" or "Password hidden". Reduced motion: no transitions |
| Loops and modes | Show is a short mode: it hides again when the field loses focus for 10 seconds or on submit (a workable default for shared screens). Keep the caret position when toggling. No timeout on typing |

```html
<label for="pw">Password</label>
<div class="pwrap">
  <input id="pw" type="password" autocomplete="new-password" minlength="10" aria-describedby="hint caps">
  <button type="button" id="show" aria-pressed="false" aria-controls="pw">Show</button>
</div>
<p id="hint">At least 10 characters</p>
<p id="caps" role="status" hidden>Caps Lock is on</p>
<p id="pwstatus" role="status" class="sr-only"></p>
<style>
  .pwrap { display: flex; gap: 8px; max-width: 360px; }
  #pw { flex: 1; min-height: 44px; font-size: 16px; padding: 0 10px; border: 1px solid #94a3b8; border-radius: 8px; }
  #pw[aria-invalid="true"] { border-color: #b91c1c; }
  #hint.ok::before { content: "\2713 "; color: #166534; }
  #caps { color: #92400e; }
</style>
<script>
  const pw = document.getElementById('pw'), show = document.getElementById('show');
  const hint = document.getElementById('hint'), caps = document.getElementById('caps'), ps = document.getElementById('pwstatus');
  const MIN = 10; let hideTimer;
  function progress() {
    const left = MIN - pw.value.length;
    hint.textContent = left > 0 ? (pw.value ? left + ' more characters' : 'At least ' + MIN + ' characters') : 'Long enough';
    hint.classList.toggle('ok', left <= 0);
    pw.removeAttribute('aria-invalid');
  }
  function setShown(on) {
    const pos = pw.selectionStart;
    pw.type = on ? 'text' : 'password';
    show.setAttribute('aria-pressed', String(on)); show.textContent = on ? 'Hide' : 'Show';
    ps.textContent = on ? 'Password shown' : 'Password hidden';
    pw.setSelectionRange(pos, pos);
  }
  show.addEventListener('click', () => { setShown(show.getAttribute('aria-pressed') !== 'true'); pw.focus(); });
  pw.addEventListener('input', progress);
  pw.addEventListener('keyup', e => { caps.hidden = !e.getModifierState('CapsLock'); });
  pw.addEventListener('blur', () => {
    clearTimeout(hideTimer);
    if (show.getAttribute('aria-pressed') === 'true') hideTimer = setTimeout(() => setShown(false), 10000);
    if (pw.value && pw.value.length < MIN) { pw.setAttribute('aria-invalid', 'true'); ps.textContent = 'Password needs ' + (MIN - pw.value.length) + ' more characters'; }
    else if (pw.value) ps.textContent = 'Password is long enough';
  });
  pw.addEventListener('focus', () => clearTimeout(hideTimer));
</script>
```

Check: no complexity rules to puzzle over, no error while the person is still typing, a way to verify the entry, and a way back to hidden.
