# TrailDa — iPhone high-resolution prototype artifact
## Prompt for Figma (and, by extension, any image-to-UI generator)

---

## 0. What you are actually making

One still frame, not a logo and not a marketing illustration. It is a **close-up of a small
in-app messaging window** that sits on top of a dark analytics dashboard, exactly the way a
support-chat bubble floats over a product page. The deliverable is a **high-resolution iPhone
frame** (or an iPhone-shaped crop) showing that window in full detail, so it can be dropped into
the TrailDa landing page in place of the current 180px live chat pane.

The point of the artifact: it must look like a **real product screenshot**, hand-built to a
design system, not an AI illustration of a chat. No floating speech-bubble clipart. No "app in
space" mockups. No gradients used for decoration.

---

## 1. The product this belongs to

**TrailDa** is an operational-intelligence platform for small and mid-sized businesses. It takes
data a business already produces — money, stock, projects, energy, customers, vendors, staff —
and turns it into a short, plain-English account of *what changed, what deserves attention, and
what to do next*. It is deliberately not a BI tool, not a dashboard with twenty charts, and not
a generic AI assistant.

**H-Facto** is the first capability and the one the public page sells. In plain terms: H-Facto
watches the business continuously, notices a change that matters, explains it in one or two
sentences using context from around it, and then offers a concrete next step.

Voice and register:
- Plain, calm, specific. Short sentences. No hype, no "revolutionise", no "unlock".
- Speaks about the business, not about the technology. Never says "AI-powered" as a feature.
- A number is always attached to a claim. "+20% vs previous day" is acceptable;
  "significant growth" is not.
- The product sounds like a careful operator who has read the records, not a chatbot.

---

## 2. What the artifact shows

The hero of the landing page currently has a narrow, tall message window anchored over a
"signal map" panel. The artifact should be **that window, at true phone resolution and crisp**:

- Window width: **390px logical** (iPhone 14/15/16 width), height whatever the content needs
  but **never taller than ~700px** so it reads as a floating widget, not a full screen.
- The window is the same visual language as the page: near-black navy panel, hairline teal
  border, small monospace label at the top, a single conversation inside.
- One outgoing message from the business owner ("You"), one typing indicator, then one reply
  from H-Facto with a small metric pill underneath. That is the whole content. Do not add a
  sidebar, a nav bar, or a second conversation.
- The surrounding dashboard is **implied, not detailed**: a dark panel with a faint grid, one or
  two abstract line/area shapes in teal at low opacity, and a small monospace caption
  ("TrailDa / Signal map"). It should sit behind and slightly below the window, cropped by the
  frame, so the window feels anchored in a real product.

Frame layout (portrait iPhone, 1179×2556 px at 3x, or 390×844 logical):
- Safe area respected; the window sits in the **upper-middle** of the frame, slightly right of
  centre, overlapping the dashboard panel by about 8–12% of its height.
- Top of frame: a thin status-bar-style strip is acceptable only if it is understated; prefer
  to omit it and let the product read first.
- The bottom 45–55% of the frame is **dashboard surface only** — the blurred/cropped chart
  area, no UI chrome.
- Optional and preferred: a small "collapsed" state is NOT wanted. Show the window expanded,
  fully legible.

---

## 3. Visual specification (match the live site exactly)

### Colour
| Role | Value |
|---|---|
| Window background | `linear-gradient(150deg, #13283a, #0b1522 70%)` |
| Window border | `1px solid rgba(47, 212, 196, 0.55)` |
| Window corner radius | `10px` |
| Window shadow | `0 12px 28px rgba(0,0,0,0.45)`, plus `0 1px 0 rgba(255,255,255,0.07) inset` |
| Window header background | `rgba(10, 21, 34, 0.6)` |
| Header text / labels | `#a9eee4` |
| Header font | monospace, 600 weight, ~9–10px, letter-spacing 0.06em, uppercase |
| Outgoing message bubble | `rgba(47, 212, 196, 0.10)` fill, border `rgba(47,212,196,0.30)`, text `#eaf0fa` |
| Incoming message bubble | `#16263c` fill, border `rgba(159,176,201,0.18)`, text `#eaf0fa` |
| Speaker labels | `#a9eee4`, monospace, 600, ~7px, uppercase, letter-spacing 0.05em |
| Body text | `#eaf0fa`, ~8.5–9px, weight 500, line-height 1.3 |
| Metric pill | `rgba(47,212,196,0.12)` fill, border `rgba(47,212,196,0.42)`, text `#a9eee4`, fully rounded (`999px`), monospace 600 ~7px |
| Dashboard background | `#0b1522` with a faint 28px grid at `rgba(255,255,255,0.045)` |
| Dashboard accent | `#2fd4c4` at low opacity only |
| Page/panel behind | `#0a1020` to `#0e1628` |

### Typography
- Sans stack: `Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`
- Mono stack: `SFMono-Regular, JetBrains Mono, Roboto Mono, ui-monospace, monospace`
- Message body is **small but legible** — at 3x this is fine, but if the generator shrinks
  text below roughly 12px equivalent, enlarge the whole window proportionally rather than
  shrinking type. Legibility beats literal pixel match.

### Layout inside the window
- Outer padding 7px. Body is a single column with 15px between rows, rows left-aligned except
  the outgoing message which is right-aligned and widths to its content.
- Speaker label sits directly above each message, never inline.
- The reply must be allowed to wrap to **two lines maximum** at 390px. If it needs three, the
  wording is too long — shorten the copy, not the type.
- The metric pill sits under the reply with a 3px top gap, left-aligned with the reply.

### Exact copy to use
- Header: `MESSAGING APP`
- Outgoing: `YOU` / `How were sales today?`
- Incoming: `H-FACTO` / `Today's sales are 20% higher than yesterday.`
- Metric: `+20% vs previous day`
- Dashboard caption: `TrailDa / Signal map`

Do not change the copy. The artifact must agree with the live page word for word.

### States to show (choose one, label it in the file name)
1. `typing` — prompt visible, reply absent, three-dot bubble visible.
2. `answered` — reply sentence complete, metric pill not yet visible.
3. `settled` — reply and pill both visible. (Preferred as the main artifact.)

Prefer `settled` for the hero replacement, and produce the other two only if the rotation needs
them.

---

## 4. Composition rules for the generator

- Do **not** add: app icons, notification badges, "new message" pills, avatars with faces,
  typing "..." animations baked in, or any UI element not listed above.
- Do **not** add: charts with numbers, KPI tiles, nav menus, sidebars, settings rows, or a
  second window.
- Do **not** use stock-photo hands, phones lying on desks, or lifestyle scenes. The frame is a
  clean device mockup on a flat dark background, or the dashboard panel cropped by the frame.
- The window must have a crisp 1px border, a visible inner shadow, and a realistic drop shadow
  falling onto the dashboard surface below it.
- Round the window corners at 10px only. Do not round the whole phone frame heavily; keep it
  a modern iPhone corner radius.
- If a phone frame is used, keep it thin-bezel and true-to-life proportion; do not stylise it
  like a 2012 device.
- Background behind the dashboard: flat `#0a1020`, very subtle vignette only.

---

## 5. Output requirements

- Format: **PNG** (lossless), or high-quality JPG quality 95+ if size is a concern.
- Resolution: minimum **2368×5368** for a full 3x iPhone 14/15/16 Pro frame (1179×2556 @3x).
  If a flat artifact (no device) is produced, minimum **1600px wide** with the window at
  390×~620 logical scaled to at least 2x.
- The window itself must render at **≥380px wide** in the final image.
- No text smaller than 12px equivalent in the final image.
- Deliver a single primary image plus, optionally, the two other states as separate files.

Suggested file names:
- `trailda-chat-settled@3x.png`
- `trailda-chat-typing@3x.png`
- `trailda-chat-answered@3x.png`

---

## 6. What "good" looks like — self-check before delivering

1. Can you read `Today's sales are 20% higher than yesterday.` without zooming?
2. Does the window look like it belongs to the dark editorial site (near-black, one teal accent,
   monospace labels), not like a generic SaaS chat demo?
3. Is the metric pill small, teal-outlined, and clearly secondary to the sentence?
4. Is there exactly one outgoing and one incoming message? Nothing else?
5. Is the dashboard behind it abstract and low-contrast, not a competing visual?
6. Is the border hairline and the shadow soft, so the window floats rather than sits in a box?
7. Does it match the copy in the live page exactly?
8. Would it still work if scaled down to 180px wide on the page — i.e. is the hierarchy
   readable at that size, or does it need to be simplified further?

If any answer is no, regenerate before delivering.

---

## 7. Negative prompt (paste if the tool accepts one)

`no clipart, no speech bubbles as decoration, no robots, no brains, no circuit boards, no
holographic AI effects, no purple gradients, no neon glow, no stock photo hands, no people,
no laptops on desks, no generic SaaS dashboard with 12 widgets, no charts with real-looking
numbers, no logo other than the wordmark, no watermark, no extra UI chrome, no loading
spinners, no avatars with faces, no emoji, no exclamation marks, no marketing language`
