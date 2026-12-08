# TrailDa — automation pane artifact
## Prompt for Figma (and, by extension, any image-to-UI generator)

---

## 0. What this is

A high-resolution still of the **automation pane**: a narrow, floating control surface that
sits over the same dark dashboard, in the same visual language as the messaging window, but for
the **automation** side of TrailDa rather than the conversation side.

Where the messaging window answers "what is happening?", the automation pane answers
"**what should happen automatically, and did it?**". It is the operational counterpart: a small
set of rules/thresholds, their current state, and a recent run.

Deliverable: one **high-resolution iPhone frame** (or iPhone-shaped crop) showing the pane in
full detail, so it can replace or complement the current messaging artifact in the hero.

---

## 1. The product this belongs to

**TrailDa** is an operational-intelligence platform for small and mid-sized businesses. It
connects data a business already produces — money, stock, projects, energy, customers, vendors —
and explains what changed, what deserves attention, and what to do next.

**H-Facto** is the monitoring and intelligence capability. The **automation** layer is what turns
an explained change into an action: a rule that fires when a condition is met, does something
useful, and reports back whether it worked.

Automation in TrailDa is **not** a workflow-builder with dozens of nodes. It is deliberately
narrow: a handful of rules that a person can read in one screen, each with a plain-English
trigger, a plain-English action, and a last-run outcome. If a user has to think about syntax,
it is wrong for this product.

Voice and register:
- Plain, calm, specific. Short sentences. No hype.
- Every rule states what it watched, what it did, and what happened next.
- Automation is trustworthy because it is visible and reversible, not because it is clever.
- Never say "set and forget". Say what it does, and who can stop it.

---

## 2. What the artifact shows

A single narrow pane, roughly **360–390px logical wide**, floating over the dark dashboard,
anchored to the right side, similar position to the messaging window so the two could sit
side by side or swap places in the hero.

Content, top to bottom, exactly this:

1. **Header** — monospace uppercase label: `AUTOMATION` on the left, a small status dot
   (green/teal) on the right, plus a compact `Active 4` count if space allows.
2. **Rule card 1** (the lead card, visually slightly elevated):
   - Tag line: `MONITORING` (small, monospace, muted)
   - Title: `Stock dip below reorder point`
   - One-line body: `When any location falls under 12 units, H-Facto drafts a replenishment note for the site lead.`
   - State row: a small switch in the **on** position, and a monospace last-run line:
     `Last run · today, 06:40 · drafted 3 notes`
3. **Rule card 2** (same style, smaller visual weight):
   - Tag: `ENERGY`
   - Title: `Overnight load above threshold`
   - Body: `If night usage exceeds 118% of the 30-day average, flag it for review. No auto-action.`
   - State row: switch **on**, last run `Last run · yesterday · flagged 1`
4. **Rule card 3** (same style, collapsed/quieter to imply a list):
   - Tag: `SALES`
   - Title: `Weekend variance`
   - Body: `Compare Saturday and Sunday against the trailing four weekends.`
   - State row: switch **off** (clearly off, greyed), last run `Last run · off`
5. **Footer row** inside the pane — a single monospace line: `4 rules · 3 active · 1 draft pending`
   and a small `+ New rule` affordance on the right.

Rules 2 and 3 can be shown as compact rows if the full cards would overflow the frame.
The hierarchy must be: card 1 is the story, cards 2 and 3 establish that this is a list.

### What must NOT be in the frame
- No node graphs, no branching flow diagrams, no canvas with connector lines.
- No code, no JSON, no YAML, no API keys.
- No permission/role management screens.
- No billing, no plan limits, no upgrade prompts.
- No chat threads. This is a control surface, not a conversation.

---

## 3. Visual specification (match the live site)

### Colour
| Role | Value |
|---|---|
| Pane background | `linear-gradient(150deg, #13283a, #0b1522 70%)` |
| Pane border | `1px solid rgba(47, 212, 196, 0.55)` |
| Pane corner radius | `10px` |
| Pane shadow | `0 12px 28px rgba(0,0,0,0.45)` + inner top highlight `0 1px 0 rgba(255,255,255,0.07)` |
| Header background | `rgba(10, 21, 34, 0.6)` |
| Header / label text | `#a9eee4` |
| Header font | monospace, 600, ~9–10px, letter-spacing 0.06em, uppercase |
| Card background | `#16263c` |
| Card border | `1px solid rgba(159,176,201,0.18)` |
| Card corner radius | `7px` |
| Card title | `#eaf0fa`, ~12–13px, 600 weight |
| Card body / description | `#c3cfdf`, ~10.5px, 400 weight, line-height 1.4 |
| Tag / kicker text | `#9fb0c9`, monospace, ~8px, uppercase, letter-spacing 0.08em |
| Primary text | `#eaf0fa` |
| Secondary text | `#9fb0c9` |
| Active switch | track `rgba(47,212,196,0.55)`, knob `#2fd4c4` |
| Off switch | track `rgba(159,176,201,0.25)`, knob `#5b6b82` |
| Status dot (active) | `#2fd4c4` |
| Last-run monospace line | `#9fb0c9`, monospace, ~8.5px |
| Footer line | `#9fb0c9`, monospace, ~8.5px, letter-spacing 0.04em |
| Dashboard background | `#0b1522` with faint 28px grid at `rgba(255,255,255,0.045)` |
| Accent | `#2fd4c4` / `#14b8ac` |
| Page behind | `#0a1020` to `#0e1628` |

Only one accent colour. Do not introduce red/amber/green status colours beyond a single
neutral-on/neutral-off pair for switches; if a status colour is needed at all, use teal for
active and a desaturated grey for inactive.

### Typography
- Sans: `Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`
- Mono: `SFMono-Regular, JetBrains Mono, Roboto Mono, ui-monospace, monospace`
- Minimum rendered text size in the final image: **12px equivalent**. If it won't fit, drop a
  card's body copy rather than shrink the type.

### Layout
- Pane padding 7px; cards stacked with a 10px gap; card padding 5px 7px; cards have the same
  radius and border as the chat bubbles so the two artifacts look like siblings.
- Card 1 gets slightly more elevation (a hair lighter fill or a 1px lighter border) to read as
  the primary rule. Do not use shadow to lift it.
- The pane must read as a floating surface: real drop shadow onto the dashboard, hairline
  border, inner top highlight. Not a flat rectangle.
- Switches are small and tidy: ~34×20 track, 14px knob. Do not make them large iOS-style
  switches; this is a dense operational surface, not a consumer settings screen.
- The footer row is separated by a 1px top border at `rgba(159,176,201,0.16)`.

### Copy — use exactly this
Header: `AUTOMATION`

Card 1
- Tag: `MONITORING`
- Title: `Stock dip below reorder point`
- Body: `When any location falls under 12 units, H-Facto drafts a replenishment note for the site lead.`
- Run line: `Last run · today, 06:40 · drafted 3 notes`

Card 2
- Tag: `ENERGY`
- Title: `Overnight load above threshold`
- Body: `If night usage exceeds 118% of the 30-day average, flag it for review. No auto-action.`
- Run line: `Last run · yesterday · flagged 1`

Card 3
- Tag: `SALES`
- Title: `Weekend variance`
- Body: `Compare Saturday and Sunday against the trailing four weekends.`
- Run line: `Last run · off`

Footer: `4 rules · 3 active · 1 draft pending`   |   `+ New rule`

Do not reword. The artifact must match what the product will say.

---

## 4. Composition rules

- The dashboard behind stays abstract: dark field, faint grid, one or two abstract line/area
  shapes in teal at low opacity, a small monospace caption `TrailDa / Signal map` if it fits.
  It must stay behind the pane and never compete.
- The pane is anchored to the right and overlaps the dashboard edge by a small amount, so it
  looks like it belongs to the product rather than being pasted on.
- No people, no hands, no device-in-hands lifestyle shots. Clean device frame or flat dark
  background with the pane floating.
- No glowing "AI" effects, no neural-network imagery, no particle fields. If the automation
  idea needs a visual cue, use a small state dot and a last-run timestamp, not a graphic.
- Keep the pane's own content dominant. Anything behind it should be at most 15% of the visual
  contrast of the pane.

---

## 5. Output requirements

- Format: PNG (lossless), or JPG quality 95+.
- Resolution: full 3x iPhone frame minimum **2368×5368** (1179×2556 @3x). If a flat artifact
  with no device frame, minimum **1600px wide**.
- The pane must render at **≥360px wide** in the final image.
- All text legible without zooming; nothing below 12px equivalent.
- Suggested file names:
  - `trailda-automation-pane@3x.png`
  - optionally `trailda-automation-pane-collapsed@3x.png` if a collapsed variant is wanted.

---

## 6. Self-check before delivering

1. Can you read the card 1 title and body without zooming?
2. Is the pane clearly a *list of rules with outcomes*, not a chat and not a workflow builder?
3. Are the switches small, unambiguous, and paired with a last-run line on every card?
4. Is the footer count consistent with the three cards shown (4 total, 3 active, 1 draft)?
5. Does it share the near-black + single-teal + monospace-labels language with the messaging
   artifact, so the two look like the same product?
6. Is there no node graph, no code, no upgrade prompt?
7. If scaled down to ~180px wide on the page, is the hierarchy still clear (header → lead rule
   → list → footer)? If not, simplify.

---

## 7. Negative prompt (paste if the tool accepts one)

`no node graphs, no flow canvases, no connector lines, no code, no JSON, no YAML, no API keys,
no billing, no upgrade prompts, no role or permission screens, no chat threads, no people, no
hands, no robots, no brains, no circuit boards, no holographic effects, no particle fields,
no purple gradients, no neon glow, no stock photos, no generic SaaS admin dashboard with 20
widgets, no charts with real numbers, no watermark, no extra cards beyond the three described`
