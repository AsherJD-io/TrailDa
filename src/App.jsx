import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const BOOKING_URL = 'https://calendar.app.google/1SVu6faw9GNBHzxb7'

// Desktop pill navigation and mobile menu share one source of truth, so the
// links can never drift apart and no route is invented anywhere.
const NAV_LINKS = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#h-facto', label: 'H-Facto' },
  { href: '#story', label: 'Story' },
]

// The five-stage pipeline, carried forward from the original "How TrailDa works" row.
const PIPELINE = [
  'Operational data',
  'Ingestion',
  'Normalization and quality',
  'Analytics',
  'Intelligence and next steps',
]

// Illustrative example signals for H-Facto. These are deliberately generic
// examples of the kind of thing the capability is designed to surface. They are
// not real monitored events, customer data or live integrations.
const EXAMPLES = [
  {
    tag: 'Signal',
    title: 'A quiet change that matters',
    body: 'A small shift in one area, repeated over time, becomes a pattern worth noticing before it grows.',
  },
  {
    tag: 'Context',
    title: 'What actually changed',
    body: 'Related activity is connected so a change is explained by the business around it, not shown in isolation.',
  },
  {
    tag: 'Attention',
    title: 'What deserves a look',
    body: 'The surface highlights what is unusual and relevant, instead of asking someone to watch everything at once.',
  },
  {
    tag: 'Next step',
    title: 'What to do about it',
    body: 'Each surfaced signal carries a practical suggestion, so monitoring turns into a decision rather than a report.',
  },
]

function ColourWord({ index, children }) {
  return (
    <span
      className="colour-word"
      style={{ animationDelay: `${(index % 3) * -2}s` }}
    >
      {children}
    </span>
  )
}

function TypeText({ text, speed = 28, hold = 2200, className = '' }) {
  const [reduce, setReduce] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [shown, setShown] = useState(() => (reduce ? text.length : 0))

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReduce(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reduce) return
    let i = 0
    let typeId = null
    let holdId = null
    const tick = () => {
      i += 1
      if (i <= text.length) {
        setShown(i)
        if (i < text.length) {
          typeId = setTimeout(tick, speed)
        } else {
          holdId = setTimeout(() => {
            i = 0
            setShown(0)
            tick()
          }, hold)
        }
      }
    }
    typeId = setTimeout(tick, 0)
    return () => {
      if (typeId) clearTimeout(typeId)
      if (holdId) clearTimeout(holdId)
    }
  }, [text, speed, hold, reduce])

  return (
    <span className={className}>
      {text.slice(0, shown)}
      {shown < text.length && !reduce && <span className="type-caret" aria-hidden="true" />}
    </span>
  )
}

export default function App() {
  const diagramRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = 'mobile-menu'
  const toggleRef = useRef(null)
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const wasOpenRef = useRef(false)
  const chatRowsRef = useRef({})
  const pipelineRef = useRef(null)

  // A full-screen overlay has to behave like a dialog, not a dropdown. Escape
  // closes it and returns focus to the control that opened it, the page cannot
  // scroll behind it, and a resize past the breakpoint cannot leave the overlay
  // stranded over the desktop layout.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    // Simple focus wrap so Tab cannot escape the overlay to the page behind.
    const onTab = (e) => {
      if (e.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const items = Array.from(
        panel.querySelectorAll('a[href], button:not([disabled])')
      ).filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || !panel.contains(active))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !panel.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 621px)')
    const onWide = () => {
      if (mq.matches) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('keydown', onTab, true)
    mq.addEventListener('change', onWide)

    // Lock the background scroll. The scrolling element here is <html>, so
    // overflow has to be locked on both elements or the page still moves.
    const html = document.documentElement
    const prev = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: document.body.style.overflow,
    }
    html.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('keydown', onTab, true)
      mq.removeEventListener('change', onWide)
      html.style.overflow = prev.htmlOverflow
      document.body.style.overflow = prev.bodyOverflow
    }
  }, [menuOpen])

  // Move focus into the overlay on open so keyboard and screen-reader users
  // land inside it rather than behind it. On close, the now-removed panel
  // would leave focus on <body>, so hand it back to the control that opened it.
  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true
      const frame = requestAnimationFrame(() => {
        if (closeRef.current) closeRef.current.focus()
      })
      return () => cancelAnimationFrame(frame)
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false
      if (toggleRef.current) toggleRef.current.focus()
    }
  }, [menuOpen])

  // Gentle, purposeful motion for the connected-operations diagram. It advances
  // the "surfaced" highlight through the legend lanes so the visual tells the
  // story: signals gather, a change emerges, a signal is surfaced, a next step
  // appears. Every meaningful element also exists in the static markup, and the
  // whole animation is skipped under prefers-reduced-motion (see index.css).
  useEffect(() => {
    const root = diagramRef.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return

    let frame = 0
    let running = true
    const lanes = Array.from(root.querySelectorAll('[data-lane]'))
    if (!lanes.length) return
    const diagram = root.querySelector('.diagram')

    const step = () => {
      if (!running) return
      frame += 1
      const active = Math.floor(frame / 45) % lanes.length
      lanes.forEach((lane, idx) => lane.classList.toggle('is-active', idx === active))
      // Surface the highlighted nodes once the story reaches "a signal is
      // surfaced" / "a next step appears" (lanes 3 and 4).
      if (diagram) diagram.classList.toggle('is-surfacing', active >= 2)
      requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
    return () => {
      running = false
    }
  }, [])

  // The illustrative conversation is a typewriter that drives three sequential
  // stages out of a timestamp, in this order:
  //
  //   1. the outgoing "You" prompt appears one character at a time
  //   2. the H-Facto typing bubble holds its three dots for ~2s
  //   3. the reply and its metric appear one character at a time
  //
  // The typing is driven by a timestamp rather than CSS because a CSS
  // animation's start time is relative to element insertion: a hidden tab, a
  // late layout pass or a re-mount could skip a frame and leave the bubble
  // faded or the reply stranded. The phase is recomputed from wall clock, so
  // the loop is self-correcting and the whole sequence is skipped when the
  // reduced-motion preference is set.
  const CHAT = {
    LOOP_MS: 9200,
    // Stage 1: the outgoing prompt types out, then pauses before the reply.
    USER_TEXT: 'How were sales today?',
    USER_TYPE_MS: 900,
    USER_PAUSE_MS: 240,
    // Stage 2: the incoming typing bubble holds its three animated dots.
    TYPING_MS: 2000,
    // Stage 3: the reply types out, then the supporting metric follows once
    // the sentence is complete, so the metric reads as a reveal of its own.
    REPLY_TEXT: "Today's sales are 20% higher than yesterday.",
    REPLY_TYPE_MS: 1100,
    METRIC_DELAY_MS: 260,
  }

  // Character-by-character reveal. Returns the string shown at offset ms into
  // the stage. A stage shorter than the text simply finishes immediately, so a
  // slow frame never produces a visible stall mid-sentence.
  const reveal = (text, elapsed, duration) => {
    if (!text) return ''
    if (elapsed >= duration) return text
    const count = Math.ceil((elapsed / duration) * text.length)
    return text.slice(0, count)
  }

  const runChat = (rows, start, isStopped) => {
    const { LOOP_MS, USER_TEXT, USER_TYPE_MS, USER_PAUSE_MS, TYPING_MS, REPLY_TEXT, REPLY_TYPE_MS, METRIC_DELAY_MS } =
      CHAT

    // Where each stage starts and ends inside the loop.
    const STAGES = {
      userEnd: USER_TYPE_MS,
      typingEnd: USER_TYPE_MS + USER_PAUSE_MS + TYPING_MS,
      replyEnd: USER_TYPE_MS + USER_PAUSE_MS + TYPING_MS + REPLY_TYPE_MS,
    }
    const replyStart = STAGES.typingEnd

    // The metric is part of the reply, so its reveal is phase-based too: it
    // only appears once the sentence has fully typed out.
    const metricShown = (phase) => phase >= STAGES.replyEnd + METRIC_DELAY_MS

    let lastUserShown = null
    let lastReplyShown = null
    let lastMetricShown = null

    const apply = (now) => {
      const phase = ((now - start) % LOOP_MS + LOOP_MS) % LOOP_MS

      // Stage 1: the outgoing prompt types out.
      if (phase < STAGES.userEnd) {
        const shown = reveal(USER_TEXT, phase, USER_TYPE_MS)
        if (shown !== lastUserShown) {
          lastUserShown = shown
          if (rows.userText) rows.userText.textContent = shown
        }
      } else if (lastUserShown !== USER_TEXT && rows.userText) {
        // Prompt is complete: keep the full sentence for the rest of the loop.
        lastUserShown = USER_TEXT
        rows.userText.textContent = USER_TEXT
      }

      // Stage 2: the incoming typing bubble holds its three animated dots.
      if (rows.typing) {
        rows.typing.classList.toggle(
          'is-typing',
          phase >= STAGES.userEnd && phase < STAGES.typingEnd
        )
      }

      // The reply block fades in for its whole life, from the moment the
      // typing bubble ends until the loop restarts.
      if (rows.reply) {
        rows.reply.classList.toggle(
          'is-active',
          phase >= STAGES.typingEnd && phase < LOOP_MS
        )
      }

      // Stage 3: the reply types out, then the metric follows.
      if (rows.reply) {
        const replyElapsed = phase - replyStart
        let shown = ''
        if (replyElapsed >= 0) {
          shown = reveal(REPLY_TEXT, replyElapsed, REPLY_TYPE_MS)
          // The metric is revealed by the reply block's own CSS, driven by a
          // class that is on once the sentence has finished.
        }
        if (shown !== lastReplyShown) {
          lastReplyShown = shown
          const p = rows.reply.querySelector('p')
          if (p) p.textContent = shown
        }

        // The supporting metric appears after the sentence completes.
        if (rows.metric) {
          const on = metricShown(phase)
          if (on !== lastMetricShown) {
            lastMetricShown = on
            rows.metric.classList.toggle('is-shown', on)
          }
        }
      }
    }

    const tick = (now) => {
      if (isStopped()) return
      apply(now)
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  // reduced-motion: show the complete conversation as readable static text,
  // with no typing bubble, no partial characters and no animation. This runs
  // before the browser paints so the page never flashes a half-typed bubble.
  // Both effects are deliberate one-shot mount effects: the text and timings
  // are module constants, so there is nothing to re-run on dependency change.
  useLayoutEffect(() => {
    const rows = chatRowsRef.current
    if (!rows.user || !rows.reply) return
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (rows.userText) rows.userText.textContent = CHAT.USER_TEXT
    const p = rows.reply.querySelector('p')
    if (p) p.textContent = CHAT.REPLY_TEXT
    if (rows.typing) rows.typing.classList.remove('is-typing')
    rows.reply.classList.add('is-active')
    if (rows.metric) rows.metric.classList.add('is-shown')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rows = chatRowsRef.current
    let stopped = false
    const start = performance.now()
    const go = () => {
      if (rows.user && rows.typing && rows.reply) runChat(rows, start, () => stopped)
    }
    if (rows.user && rows.typing && rows.reply) go()
    else requestAnimationFrame(go)
    return () => {
      stopped = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Staggered reveal for the process and signal sections as they scroll into
  // view. Purely additive: content is present and readable without it, and the
  // whole effect is skipped under prefers-reduced-motion (see index.css).
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return
    const targets = document.querySelectorAll('[data-reveal]')
    if (!targets.length || typeof IntersectionObserver === 'undefined') return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  // Box cascade + flow line.
  // One rAF clock drives both. The line starts at box 1's left edge, travels to
  // box 5's centre, holds, then sweeps back to box 1. As it passes each box's
  // centre that box steps off the row (2 up, 3 down, 4 up, 5 down) and offsets
  // accumulate; on the return sweep they retract in reverse. Box 1 stays flat.
  // The line runs along the top edge of the boxes, interpolating between the
  // two it is between, so it follows their planes instead of snapping.
  useEffect(() => {
    const root = pipelineRef.current?.parentElement
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return
    const line = root.querySelector('.pipeline-line')
    if (!line) return
    const steps = Array.from(root.querySelectorAll('.pipeline-step'))
    if (steps.length < 2) return

    const cycleMs = 5200
    const travelMs = 4000
    const holdMs = 400
    const returnMs = 800
    const fwdEnd = travelMs + holdMs

    let raf = 0
    let running = true
    let front = 0          // furthest box currently offset
    let lastProgress = -1
    const applied = new Map() // index -> last transform string

    const loop = () => {
      if (!running) return
      raf = requestAnimationFrame(loop)
      const t = (performance.now() % cycleMs) / 1000
      let progress
      let forward
      if (t < travelMs / 1000) {
        progress = t / (travelMs / 1000)
        forward = true
      } else if (t < fwdEnd / 1000) {
        progress = 1
        forward = true
      } else {
        progress = 1 - (t - fwdEnd / 1000) / (returnMs / 1000)
        forward = false
      }
      progress = Math.min(1, Math.max(0, progress))
      const moving = Math.abs(progress - lastProgress) > 1e-6
      if (moving) {
        const target = Math.round(progress * (steps.length - 1))
        if (forward) front = Math.max(front, target)
        else front = Math.min(front, target)
        lastProgress = progress
      }

      // Measure the current geometry (transforms included, transitions in flight).
      const rootRect = root.getBoundingClientRect()
      const lefts = steps.map((el) => el.getBoundingClientRect().left - rootRect.left)
      const tops = steps.map((el) => el.getBoundingClientRect().top - rootRect.top)
      const widths = steps.map((el) => el.offsetWidth)

      // Travel from box 1's left edge to box 5's centre.
      const endX = lefts[steps.length - 1] + widths[steps.length - 1] / 2
      const travelX = lefts[0] + progress * (endX - lefts[0])

      // Apply offsets only when the front changes; CSS transition eases each box.
      for (let i = 0; i < steps.length; i++) {
        const on = i > 0 && i <= front
        const dir = i % 2 === 1 ? -1 : 1
        const y = on ? dir * 26 : 0
        const next = `translateY(${y}px)`
        if (applied.get(i) !== next) {
          steps[i].style.transform = next
          steps[i].dataset.offset = on ? 'true' : 'false'
          applied.set(i, next)
        }
      }

      // Line position: interpolate top between the two boxes bracketing travelX.
      let i = 0
      while (i < steps.length - 1 && travelX > lefts[i + 1] + widths[i + 1] / 2) i++
      const x0 = lefts[i]
      const x1 = i < steps.length - 1 ? lefts[i + 1] + widths[i + 1] / 2 : x0
      const span = x1 - x0
      const f = span > 0 ? (travelX - x0) / span : 0
      const y = tops[i] + (tops[Math.min(i + 1, steps.length - 1)] - tops[i]) * Math.min(1, Math.max(0, f))
      line.style.top = `${y - 1}px`
      line.style.height = '2px'
      line.style.transform = `translateX(${travelX - lefts[0] - line.offsetWidth / 2}px)`
    }
    raf = requestAnimationFrame(loop)
    return () => {
      running = false
      cancelAnimationFrame(raf)
    }
  }, [])

  // Scroll-spy: mark the nav link whose section is currently in view so the
  // pill shows a selected tab. Skipped under reduced-motion; the links still
  // work as plain anchors.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const setCurrent = (hash) => {
      document.querySelectorAll('.site-nav a').forEach((a) => {
        a.classList.toggle('is-current', a.getAttribute('href') === hash)
      })
    }
    if (reduce.matches || typeof IntersectionObserver === 'undefined') return
    const sections = ['#how-it-works', '#h-facto', '#story']
      .map((sel) => document.querySelector(sel))
      .filter(Boolean)
    if (!sections.length) return

    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setCurrent('#' + visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    sections.forEach((s) => spy.observe(s))
    return () => spy.disconnect()
  }, [])

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="TrailDa home">
            <img src="/trailda-logo.png" alt="" className="brand-logo" width="3601" height="1891" />
            <span className="brand-name">TrailDa</span>
          </a>
          <nav className="site-nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right-side actions: on desktop the pill nav already pushes this
              group to the far right. On mobile it holds only the menu control,
              since the booking CTA lives inside the overlay. */}
          <div className="header-actions">
            <a
              className="btn btn-primary btn-sm header-cta"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a session
            </a>

            {/* Mobile menu control: a two-stroke mark that reads as open, and
                rotates into an explicit close symbol while the overlay is up.
                Hidden on desktop, where the pill navigation is primary. */}
            <button
              id="menu-toggle"
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="menu-icon" aria-hidden="true">
                <span className="menu-icon-line" />
                <span className="menu-icon-line" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen navigation overlay. Opaque, so the page beneath cannot
          distract. Locked into the space below the browser chrome with a
          dynamic viewport height and respect for the safe-area insets.

          This is deliberately a sibling of the header, not a child of it: the
          header is position: sticky, which would make it the containing block
          for a fixed descendant and shrink inset: 0 to the header's own 60px. */}
      <div
        id={menuId}
        ref={panelRef}
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-top">
            <span className="mobile-menu-brand">
              <img
                src="/trailda-logo.png"
                alt=""
                className="brand-logo"
                width="3601"
                height="1891"
              />
              <span className="mobile-menu-brand-name">TrailDa</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              className="menu-close"
              aria-label="Close menu"
              aria-controls={menuId}
              onClick={() => {
                setMenuOpen(false)
                toggleRef.current?.focus()
              }}
            >
              <span className="menu-icon" aria-hidden="true">
                <span className="menu-icon-line" />
                <span className="menu-icon-line" />
              </span>
            </button>
          </div>

          <nav className="mobile-menu-nav" aria-label="Mobile">
            <p className="mobile-menu-eyebrow">Menu</p>
            <ul className="mobile-menu-list">
              {NAV_LINKS.map((link, i) => (
                <li
                  key={link.href}
                  className="mobile-menu-item"
                  style={{ '--i': i }}
                >
                  <a
                    href={link.href}
                    className="mobile-menu-link"
                    onClick={(e) => {
                      // Do the navigation ourselves. React re-renders the
                      // overlay out of the DOM the moment menuOpen flips, and
                      // the browser's own anchor handling would then move
                      // focus to a target the re-render just removed, leaving
                      // focus on <body>. Scrolling explicitly keeps the jump,
                      // while focus is returned to the opener below.
                      e.preventDefault()
                      setMenuOpen(false)
                      const target = document.querySelector(link.href)
                      if (target) {
                        const reduce =
                          window.matchMedia('(prefers-reduced-motion: reduce)')
                            .matches
                        target.scrollIntoView({
                          behavior: reduce ? 'auto' : 'smooth',
                        })
                      }
                      if (history.replaceState) history.replaceState(null, '', link.href)
                    }}
                  >
                    <span className="mobile-menu-index" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="mobile-menu-label">{link.label}</span>
                    <span className="mobile-menu-arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M5 12h13M12 5l7 7-7 7"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-menu-foot">
            <a
              className="btn btn-primary mobile-menu-cta"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a session
            </a>
            <p className="mobile-menu-note">Operational intelligence for businesses</p>
          </div>
        </div>
      </div>

      <main id="main">
        {/* Hero */}
        <section className="hero" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-mark" aria-hidden="true" /><span className="eyebrow-copy">TRAILDA <span className="eyebrow-divider">/</span> OPERATIONAL INTELLIGENCE</span></p>
              <h1>See what is changing across your <ColourWord index="0">business</ColourWord>, before it becomes a <ColourWord index="1">problem</ColourWord>.</h1>
              <p className="lede">
                TrailDa brings operational data and context together to help businesses see what
                matters and decide what to do next. H-Facto is its first monitoring and intelligence
                capability.
              </p>
              <div className="hero-actions">
                <a className="btn btn-secondary" href="#how-it-works">
                  See how it works
                </a>
              </div>
              <p className="hero-note">
                TrailDa is in phase 2 of build. H-Facto is being validated against real
                operational data before wider release.
              </p>
            </div>

            {/* Original animated diagram: operational signals flowing into a connected
                system, a change emerging, a signal surfaced, a next step visible. */}
            <div className="hero-visual" ref={diagramRef}>
              <div className="diagram">
                <div className="diagram-meta">
                  <span>TrailDa / Signal map</span>
                  {/* The original chat-window symbol, enlarged and relaid out as an
                      anchored tab on the pane's upper-right border. Its outline,
                      colour and rounded-window styling are unchanged. */}
                  <div className="chat-window-anchor" aria-label="Illustrative conversation">
                    <div className="chat-window">
                      <div className="chat-window-head">
                        <span className="chat-window-title">Messaging App</span>
                      </div>
                      <div className="chat-body">
                        <div
                          className="chat-row chat-user"
                          ref={(el) => { if (el) chatRowsRef.current.user = el }}
                        >
                          <span className="chat-speaker">You</span>
                          <p
                            aria-live="polite"
                            ref={(el) => { if (el) chatRowsRef.current.userText = el }}
                          >
                            How were sales today?
                          </p>
                        </div>
                        <div
                          className="chat-row chat-typing"
                          ref={(el) => { if (el) chatRowsRef.current.typing = el }}
                          aria-hidden="true"
                        >
                          <i /><i /><i />
                        </div>
                        <div
                          className="chat-row chat-reply"
                          ref={(el) => { if (el) chatRowsRef.current.reply = el }}
                        >
                          <span className="chat-speaker">H-Facto</span>
                          <p aria-live="polite">&nbsp;</p>
                          <span
                            className="chat-metric"
                            aria-hidden="true"
                            ref={(el) => { if (el) chatRowsRef.current.metric = el }}
                          >
                            +20% vs previous day
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="diagram-stage" aria-hidden="true">
                  <div className="signal-layer">
                    <span className="signal s1" />
                    <span className="signal s2" />
                    <span className="signal s3" />
                    <span className="signal s4" />
                  </div>

                  <svg className="diagram-svg" viewBox="0 0 320 320" role="presentation">
                    <defs>
                      <linearGradient id="pathGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.05" />
                        <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.55" />
                      </linearGradient>
                    </defs>
                    <path className="path p1" d="M40 60 L150 150" stroke="url(#pathGrad)" />
                    <path className="path p2" d="M280 70 L170 150" stroke="url(#pathGrad)" />
                    <path className="path p3" d="M50 260 L150 170" stroke="url(#pathGrad)" />
                    <path className="path p4" d="M275 255 L170 170" stroke="url(#pathGrad)" />
                    <path className="signal-route route-one" d="M40 60 L150 150" />
                    <path className="signal-route route-two" d="M275 255 L170 170" />
                    <circle className="node-halo halo-a" cx="40" cy="60" r="15" />
                    <circle className="node-halo halo-d" cx="275" cy="255" r="15" />
                    <circle className="core-ring" cx="160" cy="160" r="46" />
                    <circle className="core" cx="160" cy="160" r="30" />
                    <circle className="core-dot" cx="160" cy="160" r="6" />
                    <circle className="node n1" cx="40" cy="60" r="7" />
                    <circle className="node n2" cx="280" cy="70" r="7" />
                    <circle className="node n3" cx="50" cy="260" r="7" />
                    <circle className="node n4" cx="275" cy="255" r="7" />
                    <circle className="node surf f1" cx="120" cy="110" r="5" />
                    <circle className="node surf f2" cx="205" cy="118" r="5" />
                    <circle className="node surf f3" cx="112" cy="212" r="5" />
                    <circle className="node surf f4" cx="208" cy="208" r="5" />
                    <path className="insight-route" d="M160 208 C160 235 181 250 210 250" />
                    <path className="insight-arrow" d="m204 244 7 6-7 6" />
                  </svg>
                </div>

                <ol className="diagram-legend">
                  <li data-lane="0" className="lane">
                    <span className="lane-dot" />
                    Signals gather
                  </li>
                  <li data-lane="1" className="lane">
                    <span className="lane-dot" />
                    A change emerges
                  </li>
                  <li data-lane="2" className="lane">
                    <span className="lane-dot" />
                    A signal is surfaced
                  </li>
                  <li data-lane="3" className="lane">
                    <span className="lane-dot" />
                    A next step appears
                  </li>
                </ol>
                <p className="diagram-caption">
                  An illustration of how H-Facto connects operational signals. Not a live console
                  and not customer data.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="section" id="problem">
          <div className="container narrow">
            <p className="section-eyebrow">The problem</p>
            <h2>Too much happens at once to see clearly.</h2>
            <div className="prose">
              <p>
                Businesses run on many moving parts at once: contracts, sites, inventory, vendors,
                staff, energy and money. Important activity is easily missed simply because too
                much is happening at the same time.
              </p>
              <p>
                Without structured visibility, decisions are made late, costs drift, and recurring
                operational mistakes go unexplained. H-Facto exists to close that gap: to watch
                the whole picture, notice what matters, and say so in time to act.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="section alt" id="how-it-works">
          <div className="container">
            <p className="section-eyebrow">How it works</p>
            <h2>From <ColourWord index="2">operational</ColourWord> data to a clear next step.</h2>
            <p className="section-intro">
              H-Facto follows the same path TrailDa uses across the platform: take the data a
              business already generates, make it reliable, and turn it into intelligence.
            </p>
            <div className="pipeline-wrap">
              <div className="pipeline-line" aria-hidden="true" />
              <ol className="pipeline" ref={pipelineRef}>
                {PIPELINE.map((stage, i) => (
                  <li
                    className="pipeline-step"
                    key={stage}
                    data-reveal
                    style={{ transitionDelay: `${i * 90}ms` }}
                  >
                    <span className="pipeline-index">{String(i + 1).padStart(2, '0')}</span>
                    <span className="pipeline-label">{stage}</span>
                  </li>
                ))}
              </ol>
              </div>
            <p className="section-foot">
              <TypeText text="The platform works with existing operational data rather than requiring complex new infrastructure." speed={26} />
            </p>
          </div>
        </section>

        {/* H-Facto deep dive */}
        <section className="section" id="h-facto">
          <div className="container">
            <p className="section-eyebrow">H-Facto</p>
            <h2>Monitoring that turns into <ColourWord index="3">intelligence</ColourWord>.</h2>
            <div className="feature-grid">
              <article className="feature">
                <h3>Real-time monitoring</h3>
                <p>
                  See what is happening across the different areas of the business as it happens,
                  from one place, instead of assembling the picture by hand.
                </p>
              </article>
              <article className="feature">
                <h3>Operational intelligence</h3>
                <p>
                  Day-to-day records on money, stock, projects, energy, customers and vendors are
                  connected into clear explanations of what changed and why.
                </p>
              </article>
              <article className="feature">
                <h3>Decision support</h3>
                <p>
                  Practical guidance on what to improve and what to do next, grounded in the
                  business&apos;s own data rather than generic advice.
                </p>
              </article>
            </div>

            <div className="examples">
              <h3 className="examples-title">What that looks like in practice</h3>
              <div className="example-grid">
                {EXAMPLES.map((ex, i) => (
                  <article
                    className="example"
                    key={ex.title}
                    data-reveal
                    style={{ transitionDelay: `${i * 90}ms` }}
                  >
                    <span className="example-tag">{ex.tag}</span>
                    <h4>{ex.title}</h4>
                    <p>{ex.body}</p>
                  </article>
                ))}
              </div>
              <p className="examples-note">
                <TypeText text="These are illustrative examples of the kind of value H-Facto is designed to provide, drawn from the intended behaviour rather than from live customer activity." speed={26} />
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="section alt" id="story">
          <div className="container narrow">
            <p className="section-eyebrow">Our story</p>
            <h2>Built from operational experience.</h2>
            <div className="prose">
              <p>
                Across agriculture, energy systems, facilities and finance, the founder saw how
                easily important activity gets lost when operations are spread across too many
                moving parts. That experience now informs TrailDa&apos;s broader operational-intelligence
                platform.
              </p>
              <p>
                Those experiences shaped a focus on reliable data infrastructure and operational
                intelligence for real-world sectors. H-Facto is the first capability built directly
                on that idea, and the wider TrailDa platform is being developed around it.
              </p>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="closing" id="contact">
          <div className="container narrow closing-inner">
            <h2>See what H-Facto could surface in your business.</h2>
            <p>
              Book a short session to walk through your operations and where clearer visibility
              would help. TrailDa is in phase 2 of build and open to conversations with businesses
              interested in operational intelligence.
            </p>
            <div className="hero-actions center">
              <a className="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a session
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-lockup">
            <span className="footer-brand">TrailDa</span>
            <span className="footer-note">Operational intelligence for businesses</span>
          </div>
          <span className="footer-copy">© 2026 TrailDa</span>
        </div>
      </footer>
    </div>
  )
}
