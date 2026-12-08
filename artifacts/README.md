# TrailDa — artifact index

Use this folder to inspect, pick and hand off the messaging and automation artifacts.

## What is here

```
artifacts/
  index.html                          comparison page, open this in a browser
  chat-01-typing.png                  messaging frame 1 — prompt out, dots animating
  chat-02-metric.png                  messaging frame 2 — reply sentence complete, pill not yet
  chat-03-settled.png                 messaging frame 3 — full state, pill visible
  prompts/
    trailda-messaging-app-prompt.md   the Figma prompt for the messaging artifact
    trailda-automation-pane-prompt.md the Figma prompt for the automation pane
```

## How to use the prompts

Each prompt is self-contained: product context, exact copy, exact colour and type values,
composition rules, output specs, a self-check list and a negative prompt.

Send the whole file to Figma (or whatever generates the image). Figma's image generation and
its "make from screenshot" flows behave differently, so if the first pass drifts:

1. Feed the **colour and type table** first as a separate short request — it locks the palette.
2. Then ask for the composition with the copy fixed, using the self-check list as the acceptance test.
3. Regenerate rather than edit, if the hierarchy is wrong. Editing a generated chat interface
   almost always breaks the type scale.

## Where the generated files go

Drop the finished PNGs into `artifacts/` next to this index, then rename:

- `trailda-chat-settled@3x.png` — the hero replacement for the live chat pane
- `trailda-chat-typing@3x.png` / `trailda-chat-answered@3x.png` — only if a rotation is wanted
- `trailda-automation-pane@3x.png` — the automation pane

The live page currently renders the chat as real, animated React. The artifacts are stills, so
they replace the object, not the animation. If the rotation is wanted, that is a separate build:
three images swapped on a loop with the live pane removed from the hero.

## Known limits of the current frames

The three `chat-*.png` files are 4x captures of the live component, not designs. Frame 1 was
forced to show the reply hidden and the dots visible, which is the beat a reader expects to see
labelled "typing" but is not an exact instant of the loop. If that matters, the loop timing has
to change first.

## Status

- Prompts: written, reviewed against the live page.
- Messaging stills: captured, committed.
- Automation still: not yet captured — no automation UI exists on the page to capture.
- Replacement in the landing page: not done.
