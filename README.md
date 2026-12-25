# Keygarden

**A calm typing trainer for the brackets, punctuation and symbols your field uses most.** Six fields: Data & Analytics, General, Healthcare, Software / Web Dev, Cybersecurity / IT and Finance / Accounting.

Most typing tutors drill prose. In everyday work, the keys that slow you down are often `( ) [ ] { } : = _ * # | < >`. Keygarden focuses on those, in a way that lowers tension.

→ **[Open Keygarden](https://michaelnocito.github.io/keygarden/)** (no install, runs in your browser)

Want it as an app on your taskbar? Open the link in **Chrome or Edge**, then click the small **install icon** that appears at the right side of the address bar (or *⋯ menu → Apps → Install Keygarden*). It will get a Start Menu shortcut, run in its own window, and work offline. No download, no antivirus warnings, no GitHub navigation. Works on Windows, Mac, Linux, and Chromebook the same way.

---

## What it does

- **Drill keys**: keys are introduced a few at a time, easiest first. Each gets a little focused repetition, then the ones you miss come back more often. The key's place on the keyboard is written above it ("Top number row, on the 3 key, with Shift"), and a row of slots shows what you typed.
- **Type code**: words, phrases and lines from the field you picked, grouped into tracks (for example SQL, Python and Excel, or Vitals, Meds and Notes). You type **every character, closing brackets and quotes included**.
- **Progress rail** — always alongside your practice (a left rail on desktop, below it on a narrow window): your **return streak**, a status report of your **most-missed keys** (ranked by miss rate) with a **"Drill just these →"** button for a focused session, the live sketch, an accuracy heatmap, and your finished sketches.
- **A live sketch**: a small line drawing grows with every key you press, more for a correct key and a little for a miss. One drawing takes about five minutes. Then you save it or delete it, and a new one starts.
- **A growing wildlife garden**: twelve clean keys in a row, or one snippet with no misses, adds growth. Eight habitat parts unlock in order, from wildflowers to a certified habitat. Each day you visit, one or two species can stop by and join your **Field Journal** (24 species, each with a fact). Nothing wilts and nothing resets.

A built-in **How it works** card (the **?** in the nav, open on your first visit) explains all of this in the app, including how to tune or silence the relax prompt.

It also gives gentle feedback: plain coaching when you slip (*"You hit p. The ] key is just to the right."*), soft sound if you turn it on, and breathing breaks if you turn those on.

## How to use it (60 seconds)

1. Open the link on a computer with a **physical keyboard** (it's a typing app — phones won't work). A **welcome splash** introduces the features the first time; it minimizes to the **?** button, which reopens it anytime.
2. Start with **Drill keys** (the warm-up runs easiest keys first). The big card is your work area; your **progress rail** sits alongside it the whole time. Don't rush; there's no timer and no score.
3. Switch to **Type code**, pick a track (or stay on Mixed), and type the lines through, closing brackets and quotes included.
4. Glance at the **progress rail** for the keys you miss most (with a **"Drill just these"** button), your sketch filling in, your return streak, and an accuracy heatmap.
5. **Sound and breathing breaks are off to start.** Turn sound on with the music note, and breathing breaks on in Settings, where you also choose how often they appear.

With breathing breaks on, a run of misses or long pauses (never fast typing) brings up three slow breaths, with a longer breath out than in. Finishing a sketch brings up five. It is visual only.

Your progress, settings, and sound preference are saved automatically in your browser.

## What to expect

The first few sessions will feel slow and a little awkward — that's the point. You're building **motor memory** for reaches your fingers don't make often, especially the Shift-combinations. Expect the *hesitation* before a symbol to shrink before raw speed climbs; that pause disappearing is the real progress, and the Progress heatmap tracks it (latency per key).

This is a practice tool, not a course. Typing the snippets will make SQL and Python *patterns* feel familiar, but it won't teach you what they mean — and it doesn't claim to.

## Getting the most out of it (the learning-science part)

Keygarden is built around two well-supported ideas: **spaced, short repetition** and **chunking**. To work with them, not against them:

- **Short and often beats long and rare.** Two focused 5–10 minute sessions on different days build more durable motor memory than one 40-minute grind. Fatigue creates tension, and tension is what you're trying to *unlearn* here. Stop while it still feels easy.
- **Let the adaptive drill do its job.** It resurfaces your weak keys on purpose (this is *spaced retrieval* — recalling a struggling key after a gap is what strengthens it). Don't skip the repeats; they're the mechanism.
- **Move to snippets once single keys feel calm.** That's chunking: once `(` and `)` are individually easy, practicing them inside `sum(x for x in nums)` lets your brain store the whole pattern as one unit instead of separate keystrokes. The fingers start to "know" `df[...]` as a shape.
- **Mix tracks once a track feels comfortable.** Interleaving (SQL, then Python, then Excel) feels harder in the moment but transfers better than blocking one track for an hour — your brain works to re-select the pattern each time, which is what makes it stick.
- **Keep it relaxed on purpose.** Drop your shoulders, let your wrists float, don't grip. If the breathe-prompt appears, take the reset. Calm repetition is the whole design; speed is a side effect of comfort, not the goal.

A realistic rhythm: ~5–10 minutes a day, most days, for two to three weeks. The symbols you dread now should feel ordinary by the end.

## The sketch

The sketch is the quiet payoff for practicing. It sits beside the on-screen keyboard: one rounded aqua line on a soft card. There is nothing to fail and nothing to chase:

- **Practicing draws it.** Every key you press adds a bit of the line. Watch it fill in over a faint outline of where it is headed.
- **Ten drawings.** A new one is picked at random each time.
- **Save it or let it go.** When one is done you save it to your collection or delete it, then the next one begins.
- **Coming back is rewarded.** **Progress** greets you with a gentle return streak that grows each day you show up. It never punishes a gap and never puts you on a clock — showing up at all is the point.

Everything is saved alongside the rest in your browser.

## Running it locally / offline

Two builds are included:

- **`index.html`** — the published version. Loads React from a CDN (needs internet once to load), and saves your progress reliably because it runs from a real web origin.
- **`keygarden-offline.html`** — fully self-contained (React inlined, no network at all). Double-click to run anywhere, even with WiFi off.

> **Note on the offline file:** some browsers block local storage for files opened directly from disk (`file://`), so the offline build may not *save* your progress between reloads even though it runs perfectly. For progress that sticks, use the hosted `index.html`. The app fails safe either way — it never errors, it just forgets.

## Privacy

What you type never leaves your device, and there are no accounts. The hosted page counts visits with Google Analytics, which you can switch off under **Privacy choices** at the bottom of the page. The offline file makes no network calls. Full explanation: **[PRIVACY.md](PRIVACY.md)**.

## Tech

Single-file React (no build step). All audio is synthesized in the browser with the Web Audio API. The sketch is inline SVG. The garden is built from 3D pictures, which are Fluent Emoji by Microsoft (MIT, notice in `assets/art/`). Installable as a Progressive Web App for offline use.

The look is the soft modern style shared with Skill by Skill: Figtree type, a white background, flat rounded cards and one aqua accent.

## License

MIT. See [LICENSE](LICENSE).
