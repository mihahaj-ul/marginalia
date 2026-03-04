import { useState, useEffect, useRef } from "react";

// ── Static blog data (replaces Markdown/JSON files) ──────────────────────────
const POSTS = [
  {
    slug: "the-art-of-deep-work",
    title: "The Art of Deep Work",
    subtitle: "How deliberate focus reshapes the way we think and create",
    date: "February 28, 2026",
    category: "Craft",
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80",
    excerpt:
      "In a world of infinite distraction, the capacity for sustained concentration has become the rarest and most valuable professional skill. Here's how to cultivate it.",
    content: `
## The Attention Economy's Hidden Cost

Every notification, every context-switch, every half-completed thought leaves a residue. Cognitive scientists call it *attention residue* — the mental echo of unfinished tasks that lingers long after you've moved on.

Cal Newport's research suggests that most knowledge workers operate in a permanent state of partial attention. We're always reachable, always partially elsewhere. And the cost compounds invisibly.

> "A distracted life is not merely an inefficient one. It is a shallower one."

## What Deep Work Actually Means

Deep work is not the same as working long hours. It's the ability to focus without distraction on a cognitively demanding task. It produces new value, improves your skill, and is hard to replicate.

Shallow work — email, meetings, logistics — is necessary but nearly anyone could do it with modest training. Deep work is where the real professional leverage lives.

The distinction matters because most productivity advice conflates the two. Getting better at email is not the same as getting better at thinking.

## Building the Habit

The research points to a few reliable techniques:

**1. Time-block your depth.** Schedule deep work sessions like meetings — they go in the calendar first. Two hours of uninterrupted focus beats six hours of fragmented effort.

**2. Define what "done" means.** Vague goals produce vague output. Before each session, write one sentence: "Today's session will be successful if I have ___."

**3. Ritualize the entry.** Your brain responds to environmental cues. A consistent pre-work ritual — same desk, same music, same drink — shortcuts the warm-up period.

**4. Embrace boredom.** The ability to focus is like a muscle. Constant stimulation atrophies it. Train your capacity for stillness in low-stakes moments.

## The Compound Effect

One hour of genuine deep work per day, sustained over a year, equals roughly 250 hours of cognitively undiluted effort. That's a master's thesis. A novel. A product. A transformation.

The math isn't complicated. The discipline is.
    `,
  },
  {
    slug: "designing-for-silence",
    title: "Designing for Silence",
    subtitle: "What typography, whitespace, and restraint teach us about communication",
    date: "February 19, 2026",
    category: "Design",
    readTime: "5 min read",
    cover: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    excerpt:
      "The most elegant designs often say less than they could. Understanding why silence is a design element — not an absence — changes how you approach every creative decision.",
    content: `
## The Tyranny of More

The instinct is almost primal: fill the space. A blank corner feels like a mistake. A sparse layout reads as "unfinished." We pile in features, flourishes, supporting information — until the thing collapses under its own weight.

The history of good design is largely a history of *removal*.

Dieter Rams distilled it to ten principles, but the first one frames everything: **good design is as little design as possible.** Not no design. Not careless design. The precise minimum required.

## Whitespace as Voice

Novice designers treat whitespace as leftover room. Expert designers treat it as a first-class element — one with as much communicative power as any word or image.

Whitespace creates hierarchy. It signals relationships. It gives the eye somewhere to rest before moving to the next idea. Remove it, and everything shouts at the same volume.

Consider the difference between a newspaper's dense grid and a luxury brand's campaign page. Both are making choices. The luxury brand is betting that restraint itself signals value — that the willingness to use expensive space for nothing communicates something about how they value what *is* there.

> "Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away." — Antoine de Saint-Exupéry

## Typography as Architecture

Before readers consciously parse a single word, they've already formed an impression from the page's typographic structure. Typeface, weight, size, line-height, letter-spacing — these aren't decorative choices. They're the architecture that either supports or sabotages comprehension.

A few principles that hold:

- **Line length matters enormously.** The sweet spot for body text is 60–75 characters. Longer lines tire the eye during the return sweep. Shorter lines fragment rhythm.
- **Hierarchy should be obvious, not subtle.** If readers have to work to understand what's important, something has gone wrong.
- **Contrast is more powerful than variety.** Two well-chosen typefaces in strong contrast outperform five harmonious ones.

## The Designer's Constraint

The hardest part of designing with restraint is that it requires confidence. Emptiness can always be justified by adding something. Silence is defensible only if you trust that the signal is strong enough to carry the space around it.

That trust is earned, not assumed. It comes from understanding your content deeply enough to know what can be removed without loss — and what must remain.
    `,
  },
  {
    slug: "the-second-brain",
    title: "Building a Second Brain",
    subtitle: "A practical system for capturing, organizing, and using what you learn",
    date: "February 10, 2026",
    category: "Productivity",
    readTime: "8 min read",
    cover: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=1200&q=80",
    excerpt:
      "Your biological brain is terrible at storage but extraordinary at connection. A well-designed external system frees it to do what it does best.",
    content: `
## The Problem with Memory

You read something brilliant. You highlight it, maybe even write it down. Three months later, you know you read something relevant — you just can't find it, can't remember the nuance, can't reconstruct what made it useful.

This isn't a personal failing. It's a structural one. Our brains evolved for pattern recognition and survival, not for perfect recall of ideas encountered in text. The solution isn't to try harder — it's to design better.

## What a Second Brain Is

A second brain is an external, queryable repository of everything you want to think with. Notes, highlights, excerpts, half-formed ideas, references, observations. The point isn't to archive — it's to *resurface*.

Tiago Forte, who popularized the concept, summarizes it with CODE:

- **Capture** — Get it out of your head and into a trusted system
- **Organize** — Sort by usefulness, not topic
- **Distill** — Extract the essence; future-you is always in a hurry
- **Express** — Use what you've gathered; output is the point

## The PARA Structure

Forte recommends organizing around projects, not categories. His PARA system:

**Projects** — Things with a deadline and an outcome  
**Areas** — Ongoing responsibilities (health, finances, work domains)  
**Resources** — Topics of interest you want to reference  
**Archive** — Inactive items from the above three

The key insight: organizing by *where you'll use it* beats organizing by *what it is*. A note about negotiation strategy lives in the Project folder for your salary discussion, not in a general "communication" folder.

## Progressive Summarization

Notes are useless if you never revisit them. But revisiting everything is impossible. The solution is progressive summarization — layered highlighting that extracts signal over time:

1. Capture the full passage
2. On first revisit, bold the key sentences
3. On second revisit, highlight the critical phrase within those sentences
4. Eventually, you have a distilled executive summary without losing the original

## The Output Imperative

Here's where most note-taking systems fail: they become elaborate filing cabinets. The point of capturing ideas is to eventually *use* them — in writing, decisions, conversations, projects.

A second brain that never produces output is just a more organized form of procrastination. The system should create friction in the right direction: it should be easier to *use* your notes than to keep adding to them.

Review your projects weekly. Ask: what do I have that's relevant? What connections am I not making? What can I write, decide, or ship using what I already know?
    `,
  },
  {
    slug: "on-writing-clearly",
    title: "On Writing Clearly",
    subtitle: "Lessons from writers who never wasted a word",
    date: "January 29, 2026",
    category: "Craft",
    readTime: "5 min read",
    cover: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80",
    excerpt:
      "Clarity in writing is not simplicity — it's precision. The difference between the right word and the almost-right word is the difference between lightning and a lightning bug.",
    content: `
## Hemingway's Iceberg

Hemingway believed that the dignity of movement of an iceberg is due to only one-eighth of it being above water. A writer who omits things because they don't know them only makes hollow places in the writing.

The craft is knowing what to leave out — and being certain enough of what's below the surface that readers feel it without seeing it.

This applies to sentences as much as stories. Every word should earn its place. If removing a word makes the sentence clearer, remove it. The goal is not brevity for its own sake, but *density* — maximum signal, minimum noise.

## The Active Voice Imperative

Passive constructions bury agency. "The report was submitted" tells you nothing about who submitted it or whether it matters. "I submitted the report" is shorter, cleaner, and owns the action.

This isn't a stylistic preference. It's a honesty preference. Passive voice is often chosen unconsciously precisely because it diffuses responsibility. Forcing yourself to write actively forces clarity about who did what and why.

## Concrete Beats Abstract

Abstract language is the natural habitat of unclear thinking. When writers don't know exactly what they mean, they reach for words like "leverage," "synergy," "framework," and "ecosystem." These words gesture in the direction of meaning without landing on it.

Concrete language requires you to commit. Instead of "significant growth," say "revenue doubled." Instead of "challenging environment," say "three key people left in six months."

The test: could a reader draw a picture of what you're describing? If not, you're in abstraction territory. Get specific.

## Rewriting Is Writing

The first draft exists to discover what you mean. The second draft exists to say it clearly. Most writers stop at the second draft. Good writers do a third, a fourth — not to add, but to cut and sharpen.

George Orwell's rules remain the best summary:
1. Never use a long word where a short one will do.
2. If it is possible to cut a word out, always cut it out.
3. Never use the passive where you can use the active.
4. Never use jargon or a foreign phrase if there is an everyday English equivalent.

The goal isn't to sound smart. It's to be understood.
    `,
  },
  {
    slug: "the-philosophy-of-tools",
    title: "The Philosophy of Tools",
    subtitle: "How the instruments we use shape the thoughts we think",
    date: "January 18, 2026",
    category: "Ideas",
    readTime: "7 min read",
    cover: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&q=80",
    excerpt:
      "Every tool embeds assumptions about how work should happen. Choosing carefully — and understanding what each tool makes invisible — might be the most important design decision you make.",
    content: `
## The Tool Shapes the Hand

Marshall McLuhan's insight that "the medium is the message" was about more than television. Every tool is a medium — it doesn't just carry our intentions, it shapes them. The hammer doesn't just drive nails; it makes everything look like a nail.

We absorb the assumptions of our tools so thoroughly that we stop noticing them. The spreadsheet's grid makes us think in rows and columns. The slide deck's visual dominance trains us to trust the compelling image over the careful argument. The chat interface trains urgency and brevity.

## The Affordance Problem

Psychologist James Gibson introduced the concept of *affordances* — the action possibilities an object suggests by its form. A chair affords sitting. A button affords pressing. Good tool design makes the right actions obvious and the wrong ones difficult.

But what's "right" is always a value judgment embedded by the tool's designers, not a natural law. The word processor makes it easy to edit endlessly, which is wonderful for revision and potentially catastrophic for committing. The to-do list makes tasks visible and satisfying to complete — but it also encourages breaking complex thinking into discrete checkboxes, which may be exactly wrong for certain kinds of work.

## Choosing Tools Deliberately

The question isn't "what's the best tool?" It's "what does this tool make easy, and what does it make hard — and do those match what I actually want to accomplish?"

A few heuristics that hold up:

**Favor tools that demand slow thinking when the work requires it.** If you're doing original analysis, a tool that enables endless restructuring might be less valuable than a blank page that forces you to commit.

**Notice what your tools make invisible.** Calendars make time visible and tasks invisible. Project management software makes tasks visible and energy invisible. Neither is wrong, but the gap is where things fall through.

**Resist the upgrade.** New tools carry switching costs that are always underestimated. The familiar tool's inefficiencies are known; the new tool's inefficiencies are hidden and will be discovered at the worst moments.

## Using Tools or Being Used By Them

The philosopher Albert Borgmann wrote about the difference between "focal practices" — activities that engage us fully and create meaning — and "device paradigms" that commodify experience by hiding their workings.

The concern isn't technology per se. It's the unconsidered adoption of tools that quietly reorganize our lives around their own logic without our consent.

Choosing tools with intention — understanding what they make possible, what they conceal, and what habits they cultivate — is a form of intellectual hygiene. It's how we remain the agents of our work rather than its instruments.
    `,
  },
  {
    slug: "slow-reading",
    title: "In Defense of Slow Reading",
    subtitle: "Against the compulsion to consume more and the case for reading less, better",
    date: "January 5, 2026",
    category: "Ideas",
    readTime: "4 min read",
    cover: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=80",
    excerpt:
      "We've optimized reading for volume when we should be optimizing for transformation. The book you read slowly and argue with changes you. The one you skim does not.",
    content: `
## The Optimization Trap

Speed reading courses. Summary apps. "Read 50 books this year" challenges. We've surrounded reading with the same productivity logic we apply to email and meetings — the goal is throughput, and throughput is good.

But reading is not primarily an information-delivery mechanism. Or rather: it can be, but when it is, it's the least interesting thing it does.

The books that have genuinely changed how I think — changed what I notice, what I argue for, what I believe — were not consumed efficiently. They were argued with, put down and picked up again, reread in places, annotated until the margins ran out of space.

## What Slow Reading Actually Means

Slow reading is not just reading at a slower pace. It's reading with friction. It means:

- Stopping when something seems wrong and sitting with the discomfort
- Following a footnote into a source
- Putting the book down to think before the author tells you what to think
- Rereading the sentence you only half-understood the first time
- Asking "what would have to be true for this to be right?"

This is harder than fast reading. It's also the only kind that changes you.

## The Attention Reciprocity Argument

A writer, if they've done their job, has given years of their thinking to the work in your hands. The least interesting response is to give it forty-five minutes on a train.

There's something close to an ethical obligation here. Not to every book — plenty of books don't earn more than skimming — but to the ones that do. Serious attention is the only appropriate response to serious thought.

## Reading Less

The practical implication: read fewer books. Not as a deprivation, but as a reorientation. Give the books that matter the time they deserve. Let the year's reading be ten books that changed something rather than fifty that passed through.

The constraint forces better choices, too. When you're reading one book slowly, you have to choose it carefully. That care is itself a form of attentiveness — the same quality that makes the reading good.
    `,
  },
  {
    slug: "systems-thinking-primer",
    title: "A Primer on Systems Thinking",
    subtitle: "Why linear cause-and-effect fails us and what to use instead",
    date: "December 22, 2025",
    category: "Ideas",
    readTime: "9 min read",
    cover: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=1200&q=80",
    excerpt:
      "Most of our intuitions about cause and effect are wrong in exactly the same way. Systems thinking is the corrective — a set of mental models for understanding complexity.",
    content: `
## The Bathtub Problem

Fill a bathtub. The level rises. Drain it. The level falls. So far so obvious.

Now add a leaky faucet that drips at a variable rate depending on water pressure, which depends on how full the tank is, which is affected by the main supply that fluctuates with neighborhood usage, which follows a daily curve, which is affected by weather. Now the bathtub's behavior is no longer obvious — it's the output of several interacting feedback loops.

Most real systems are bathtubs with leaky, pressure-variable faucets.

## Feedback Loops: The Core Concept

Systems thinkers distinguish two types of feedback:

**Reinforcing (positive) loops** amplify change. Success breeds success. Failure compounds. Population growth creates more people who have more children. A bank run creates more fear that creates more withdrawal. These loops produce exponential behavior — explosive growth or catastrophic collapse.

**Balancing (negative) loops** resist change and seek equilibrium. Your thermostat. Your blood sugar. The predator-prey relationship in an ecosystem. These loops produce stability, oscillation, or — when delays are involved — overshoot and crash.

Almost every complex system is a mix of both.

## Delays Are Where Intuition Fails

The most dangerous part of a complex system is not the feedback loops themselves — it's the *delays* between cause and effect.

Classic example: the shower with slow hot water. You turn the knob toward hot. Nothing happens. You turn it more. Still cold. You turn it further. Suddenly: scalding. You overcorrect to cold. Scalding again. Eventually you learn the delay and compensate — but only if you're paying attention to the system's structure, not just to your immediate experience.

Policy makers encounter this constantly. A new regulation produces effects two years later, by which time the original problem has shifted and the effects are blamed on something else entirely.

## Leverage Points

Donella Meadows, whose book *Thinking in Systems* remains the field's best introduction, identified leverage points — places in a system where a small shift produces large effects.

Her counterintuitive finding: the high-leverage interventions are often *not* the obvious ones. Changing a number (a tax rate, a budget line) has low leverage. Changing the goal the system is pursuing — what it's optimizing for — has extremely high leverage.

The highest leverage of all? Changing the paradigm — the shared idea from which the system arises. This is why worldview shifts matter more than policy debates.

## The Practical Takeaway

You don't need to formalize systems thinking to use it. A few habits help:

- **Look for feedback.** When you act on a system, how does it respond? What do those responses feed back into your future actions?
- **Name the delays.** Between what you do and what happens, how long does it take? Are you accounting for that in how you evaluate results?
- **Ask what the system is optimizing for.** The behavior makes more sense when you understand the goal — even if the goal was never explicitly chosen.
- **Resist the obvious intervention.** The intuitive fix often treats a symptom. What would change the system's structure rather than its current state?

Complex problems don't have simple solutions — but they do have structural ones.
    `,
  },
  {
    slug: "the-long-game",
    title: "Playing the Long Game",
    subtitle: "On patience, compounding, and the underrated virtue of not optimizing everything",
    date: "December 9, 2025",
    category: "Productivity",
    readTime: "5 min read",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    excerpt:
      "Short-term optimization and long-term growth are often in direct conflict. Understanding which game you're playing — and choosing deliberately — changes everything.",
    content: `
## Two Time Horizons

Warren Buffett has held some positions for decades. He doesn't optimize for quarterly earnings — he optimizes for the compounding of quality over time.

Most of us do the opposite: we optimize locally, at the level of the immediate task, the current quarter, the year ahead. The long game feels abstract. The short game feels urgent.

But compound growth — of skills, relationships, reputation, wealth — is almost entirely a function of time horizon. The question isn't how to grow fast. It's how to keep growing.

## The Cost of Premature Optimization

Computer scientists use the phrase "premature optimization" to describe the mistake of making something faster before knowing whether it matters to make it faster at all. The cost: you've made the code harder to understand and change, for a benefit that may never be realized.

The same applies to life and careers. Optimizing for salary in your twenties might mean taking a role that pays well but teaches little, stalling skill development at exactly the moment when skills compound most readily. Optimizing for efficiency in a relationship might mean you never have the inefficient conversations that build depth.

Optimization is always optimization for a specific outcome over a specific timeframe. Get clear on the timeframe before you optimize.

## Patience as Competitive Advantage

In domains where most people are impatient, patience becomes a genuine edge.

If everyone optimizes for this quarter, the investor who can wait years will consistently buy low. If everyone wants credentials fast, the person willing to spend years building genuine expertise will be extraordinarily rare and valuable. If everyone is rushed in relationships, unhurried attention is extraordinary.

This is less about virtue and more about arbitrage. The long game is less crowded.

## What the Long Game Requires

Playing long requires a few things most productivity frameworks ignore:

**Identity, not just goals.** Goals are fragile — when you miss them, the motivation collapses. Identity is sturdier: "I'm someone who writes" survives a missed deadline. "I will write a book by June" does not.

**Maintenance, not just growth.** Long games have boring middle sections. The work is not to accelerate — it's to not stop. Consistency over intensity, almost every time.

**Tolerance for opacity.** The payoff from long-term investments is delayed and invisible. You won't see the compounding happening. The only way to trust it is to understand it intellectually and stay anyway.
    `,
  },
  {
    slug: "creative-constraints",
    title: "Creative Constraints",
    subtitle: "Why limitations produce better work than unlimited freedom",
    date: "November 24, 2025",
    category: "Craft",
    readTime: "4 min read",
    cover: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1200&q=80",
    excerpt:
      "The blank canvas is terrifying. The sonnet form, the 280-character limit, the single-color palette — constraints don't restrict creativity. They focus it.",
    content: `
## The Paradox of Choice

Barry Schwartz's research on decision-making showed that more options produce worse outcomes and less satisfaction. The overwhelm of infinite possibility is cognitively expensive and emotionally exhausting. Constraints, paradoxically, free us from this.

Stravinsky wrote: "The more constraints one imposes, the more one frees oneself. And the arbitrariness of the constraint serves only to obtain precision of execution."

He knew something about this. *The Rite of Spring* emerged from the rigid demands of ballet form. His constraint was the genre itself.

## Why Constraints Work

Several mechanisms:

**Constraints eliminate unproductive options.** You're not deciding between a blue or red logo — the brand guidelines already specify. Energy that would go to evaluating options goes to executing the best solution within the constraint.

**Constraints force creative problem-solving.** When the obvious solution is unavailable, you have to find a non-obvious one. This is uncomfortable, which is why it works.

**Constraints create shared standards.** The haiku's 5-7-5 structure means every haiku can be evaluated against the same form. Without it, it's just a short poem — which is fine, but harder to refine.

## Designing Your Own Constraints

The interesting implication: you don't have to wait for constraints. You can impose them.

Write 500 words, not "as much as you need." Sketch with only three shapes. Give yourself 25 minutes, not "until it's done." Use only the ingredients already in your kitchen.

The constraint should feel slightly uncomfortable — not so restrictive that it's paralyzing, but tight enough that the obvious approaches don't work.

## The Meta-Skill

The most useful skill might not be creativity itself, but the ability to work well within constraint. The world imposes constraints constantly: time, budget, specification, audience. The person who can find genuine creative expression within real limits is more valuable than the person who requires ideal conditions.

Ideal conditions never arrive. The work is always done in the gap between what you need and what you have. Learn to love that gap.
    `,
  },
];

const POSTS_PER_PAGE = 4;

const CATEGORIES = ["All", ...Array.from(new Set(POSTS.map((p) => p.category)))];

// ── Markdown renderer ─────────────────────────────────────────────────────────
function renderMarkdown(md) {
  const lines = md.trim().split("\n");
  const elements = [];
  let i = 0;
  let key = 0;

  function parseInline(text) {
    const parts = [];
    const re = /(\*\*(.+?)\*\*)|(\*(.+?)\*)|(`.+?`)|(_(.+?)_)/g;
    let last = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) parts.push(text.slice(last, m.index));
      if (m[1]) parts.push(<strong key={key++}>{m[2]}</strong>);
      else if (m[3]) parts.push(<em key={key++}>{m[4]}</em>);
      else if (m[5]) parts.push(<code key={key++} className="px-1.5 py-0.5 rounded text-sm" style={{background:'rgba(139,115,85,0.12)',color:'#8B7355',fontFamily:'monospace'}}>{m[5].slice(1,-1)}</code>);
      else if (m[6]) parts.push(<em key={key++}>{m[7]}</em>);
      last = m.index + m[0].length;
    }
    if (last < text.length) parts.push(text.slice(last));
    return parts;
  }

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (line.startsWith("## ")) {
      elements.push(<h2 key={key++} className="text-2xl font-bold mt-12 mb-4" style={{fontFamily:"'Playfair Display', Georgia, serif", color:'#1a1007'}}>{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={key++} className="text-xl font-bold mt-8 mb-3" style={{fontFamily:"'Playfair Display', Georgia, serif", color:'#1a1007'}}>{line.slice(4)}</h3>);
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={key++} className="my-8 pl-6 border-l-4 italic text-lg" style={{borderColor:'#C4A265',color:'#5c4a32', fontFamily:"'Playfair Display', Georgia, serif"}}>
          {parseInline(line.slice(2))}
        </blockquote>
      );
    } else if (/^[-*] /.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) {
        items.push(<li key={key++} className="mb-2">{parseInline(lines[i].slice(2))}</li>);
        i++;
      }
      elements.push(<ul key={key++} className="my-5 ml-6 space-y-1 list-disc" style={{color:'#3d2e1e'}}>{items}</ul>);
      continue;
    } else if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(<li key={key++} className="mb-2">{parseInline(lines[i].replace(/^\d+\. /, ''))}</li>);
        i++;
      }
      elements.push(<ol key={key++} className="my-5 ml-6 space-y-1 list-decimal" style={{color:'#3d2e1e'}}>{items}</ol>);
      continue;
    } else if (line.trim()) {
      elements.push(<p key={key++} className="mb-5 leading-relaxed" style={{color:'#3d2e1e', fontSize:'1.075rem'}}>{parseInline(line)}</p>);
    }
    i++;
  }
  return elements;
}

// ── Components ────────────────────────────────────────────────────────────────

function Header({ onNav, currentPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Close menu on nav
  function handleNav(target) {
    setMenuOpen(false);
    onNav(target);
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled || menuOpen ? "rgba(252,248,240,0.97)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
        borderBottom: scrolled || menuOpen ? "1px solid rgba(196,162,101,0.2)" : "none",
        boxShadow: scrolled || menuOpen ? "0 2px 20px rgba(90,60,20,0.08)" : "none",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
        <button
          onClick={() => handleNav("list")}
          className="font-bold tracking-tight transition-opacity hover:opacity-70"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.05rem, 4vw, 1.25rem)", color: "#1a1007", letterSpacing: "-0.01em" }}
        >
          Marginalia
        </button>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-8">
          {["Essays", "About"].map((item) => (
            <button
              key={item}
              onClick={() => handleNav("list")}
              className="text-sm transition-colors hover:opacity-70"
              style={{ color: "#5c4a32", fontFamily: "'Crimson Text', Georgia, serif", fontSize: "1rem", letterSpacing: "0.02em" }}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span className="block w-5 h-px transition-all duration-300" style={{ background: "#1a1007", transform: menuOpen ? "rotate(45deg) translate(2px, 2px)" : "none" }} />
          <span className="block w-5 h-px transition-all duration-300" style={{ background: "#1a1007", opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-5 h-px transition-all duration-300" style={{ background: "#1a1007", transform: menuOpen ? "rotate(-45deg) translate(2px, -2px)" : "none" }} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="sm:hidden px-4 pb-5 pt-2" style={{ borderTop: "1px solid rgba(196,162,101,0.15)" }}>
          {["Essays", "About"].map((item) => (
            <button
              key={item}
              onClick={() => handleNav("list")}
              className="block w-full text-left py-3 text-base transition-opacity hover:opacity-60"
              style={{ color: "#3d2e1e", fontFamily: "'Crimson Text', Georgia, serif", borderBottom: "1px solid rgba(196,162,101,0.1)" }}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function CategoryPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-1.5 rounded-full text-sm transition-all duration-200 whitespace-nowrap"
      style={{
        fontFamily: "'Crimson Text', Georgia, serif",
        fontSize: "0.95rem",
        background: active ? "#1a1007" : "transparent",
        color: active ? "#FCF8F0" : "#5c4a32",
        border: `1px solid ${active ? "#1a1007" : "rgba(196,162,101,0.4)"}`,
        letterSpacing: "0.02em",
      }}
    >
      {label}
    </button>
  );
}

function PostCard({ post, onClick, featured }) {
  const [hovered, setHovered] = useState(false);

  if (featured) {
    return (
      <article
        className="relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer mb-8"
        style={{
          height: "clamp(280px, 55vw, 480px)",
          boxShadow: hovered ? "0 20px 60px rgba(90,60,20,0.18)" : "0 8px 32px rgba(90,60,20,0.10)",
          transition: "box-shadow 0.4s ease"
        }}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={post.cover}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? "scale(1.03)" : "scale(1)" }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,8,0,0.92) 0%, rgba(15,8,0,0.5) 55%, transparent 100%)" }} />
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 md:p-10">
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
            <span className="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-medium uppercase tracking-widest" style={{ background: "rgba(196,162,101,0.25)", color: "#C4A265", border: "1px solid rgba(196,162,101,0.3)" }}>
              Featured
            </span>
            <span className="text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.5)" }}>{post.category}</span>
          </div>
          <h2 className="font-bold mb-2 sm:mb-3 leading-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#FCF8F0", fontSize: "clamp(1.3rem, 4vw, 2.25rem)" }}>
            {post.title}
          </h2>
          <p className="hidden sm:block mb-4 leading-relaxed max-w-2xl" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Crimson Text', Georgia, serif", fontSize: "1.05rem" }}>
            {post.excerpt}
          </p>
          <div className="flex items-center gap-3 text-xs sm:text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="group cursor-pointer rounded-xl overflow-hidden transition-all duration-300"
      style={{
        background: "#FEFCF7",
        border: "1px solid rgba(196,162,101,0.15)",
        boxShadow: hovered ? "0 12px 40px rgba(90,60,20,0.12)" : "0 2px 12px rgba(90,60,20,0.05)",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        transition: "all 0.3s ease",
      }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="overflow-hidden" style={{ height: "clamp(160px, 30vw, 220px)" }}>
        <img
          src={post.cover}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-600"
          style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
        />
      </div>
      <div className="p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <span className="text-xs uppercase tracking-widest font-medium" style={{ color: "#C4A265" }}>{post.category}</span>
          <span style={{ color: "rgba(196,162,101,0.4)" }}>·</span>
          <span className="text-xs" style={{ color: "#9c8470" }}>{post.readTime}</span>
        </div>
        <h2 className="font-bold mb-2 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#1a1007", fontSize: "clamp(1rem, 2.5vw, 1.2rem)" }}>
          {post.title}
        </h2>
        <p className="leading-relaxed mb-4 line-clamp-3" style={{ color: "#7a6650", fontFamily: "'Crimson Text', Georgia, serif", fontSize: "clamp(0.9rem, 2vw, 1rem)" }}>
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: "#9c8470" }}>{post.date}</span>
          <span className="text-sm font-medium transition-colors" style={{ color: "#C4A265", fontFamily: "'Crimson Text', Georgia, serif" }}>
            Read →
          </span>
        </div>
      </div>
    </article>
  );
}

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 mt-16">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
        style={{
          border: "1px solid rgba(196,162,101,0.3)",
          color: currentPage === 1 ? "rgba(196,162,101,0.3)" : "#5c4a32",
          cursor: currentPage === 1 ? "not-allowed" : "pointer",
          background: "transparent",
        }}
      >
        ←
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all duration-200"
          style={{
            background: page === currentPage ? "#1a1007" : "transparent",
            color: page === currentPage ? "#FCF8F0" : "#5c4a32",
            border: `1px solid ${page === currentPage ? "#1a1007" : "rgba(196,162,101,0.3)"}`,
            fontFamily: "'Crimson Text', Georgia, serif",
          }}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
        style={{
          border: "1px solid rgba(196,162,101,0.3)",
          color: currentPage === totalPages ? "rgba(196,162,101,0.3)" : "#5c4a32",
          cursor: currentPage === totalPages ? "not-allowed" : "pointer",
          background: "transparent",
        }}
      >
        →
      </button>
    </div>
  );
}

function PostListPage({ onOpenPost }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = activeCategory === "All" ? POSTS : POSTS.filter((p) => p.category === activeCategory);
  const totalPages = Math.ceil((filtered.length - 1) / POSTS_PER_PAGE);
  const featuredPost = currentPage === 1 ? filtered[0] : null;
  const listPosts = currentPage === 1
    ? filtered.slice(1, 1 + POSTS_PER_PAGE)
    : filtered.slice(1 + (currentPage - 1) * POSTS_PER_PAGE, 1 + currentPage * POSTS_PER_PAGE);

  useEffect(() => { setCurrentPage(1); }, [activeCategory]);

  return (
    <div className="min-h-screen" style={{ background: "#FCF8F0" }}>
      {/* Hero */}
      <div className="pt-24 sm:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 text-center" style={{ background: "linear-gradient(180deg, #F5EDD8 0%, #FCF8F0 100%)" }}>
        <p className="text-xs uppercase tracking-widest mb-3 sm:mb-4" style={{ color: "#C4A265", letterSpacing: "0.2em" }}>A Journal of Ideas</p>
        <h1 className="font-bold mb-3 sm:mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#1a1007", letterSpacing: "-0.02em", fontSize: "clamp(2.5rem, 10vw, 4rem)" }}>
          Marginalia
        </h1>
        <p className="max-w-lg mx-auto px-4" style={{ color: "#7a6650", fontFamily: "'Crimson Text', Georgia, serif", fontSize: "clamp(1rem, 3vw, 1.15rem)" }}>
          Long-form essays on craft, ideas, design, and the examined life.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 sm:pb-24">
        {/* Category filter — horizontally scrollable on mobile */}
        <div
          className="cat-scroll flex gap-2 mb-8 sm:mb-10 sm:flex-wrap sm:justify-center"
          style={{ overflowX: "auto", paddingBottom: "4px", WebkitOverflowScrolling: "touch" }}
        >
          {CATEGORIES.map((cat) => (
            <CategoryPill key={cat} label={cat} active={activeCategory === cat} onClick={() => setActiveCategory(cat)} />
          ))}
        </div>

        {/* Featured */}
        {featuredPost && <PostCard post={featuredPost} onClick={() => onOpenPost(featuredPost.slug)} featured />}

        {/* Grid — 1 col mobile, 2 col sm+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {listPosts.map((post) => (
            <PostCard key={post.slug} post={post} onClick={() => onOpenPost(post.slug)} />
          ))}
        </div>

        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      </div>
    </div>
  );
}

function PostPage({ slug, onBack }) {
  const post = POSTS.find((p) => p.slug === slug);
  const others = POSTS.filter((p) => p.slug !== slug).slice(0, 3);
  const scrollRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handler = () => {
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setProgress(Math.min(100, pct));
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, [slug]);

  if (!post) return null;

  return (
    <div className="min-h-screen" style={{ background: "#FCF8F0" }}>
      {/* Read progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-0.5" style={{ background: "rgba(196,162,101,0.15)" }}>
        <div className="h-full transition-all duration-100" style={{ width: `${progress}%`, background: "linear-gradient(to right, #C4A265, #8B6914)" }} />
      </div>

      {/* Hero image */}
      <div className="relative pt-14 sm:pt-16" style={{ height: "clamp(220px, 45vw, 480px)", overflow: "hidden" }}>
        <img src={post.cover} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(15,8,0,0.3) 0%, rgba(252,248,240,1) 100%)" }} />
      </div>

      {/* Article */}
      <article className="max-w-2xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 -mt-16 sm:-mt-20 relative">
        {/* Back */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 mb-6 sm:mb-8 text-sm transition-opacity hover:opacity-60 min-h-[44px]"
          style={{ color: "#9c8470", fontFamily: "'Crimson Text', Georgia, serif" }}
        >
          ← All Essays
        </button>

        <div className="flex items-center flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-5">
          <span className="px-3 py-1 rounded-full text-xs uppercase tracking-widest" style={{ background: "rgba(196,162,101,0.15)", color: "#8B6914" }}>
            {post.category}
          </span>
          <span className="text-xs" style={{ color: "#9c8470" }}>{post.readTime}</span>
        </div>

        <h1 className="font-bold mb-3 sm:mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#1a1007", letterSpacing: "-0.02em", fontSize: "clamp(1.75rem, 6vw, 3rem)" }}>
          {post.title}
        </h1>
        <p className="mb-5 sm:mb-6 leading-relaxed" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#7a6650", fontStyle: "italic", fontSize: "clamp(1rem, 3vw, 1.2rem)" }}>
          {post.subtitle}
        </p>
        <div className="flex items-center gap-2 pb-6 sm:pb-8 mb-8 sm:mb-10" style={{ borderBottom: "1px solid rgba(196,162,101,0.25)" }}>
          <span className="text-sm" style={{ color: "#9c8470", fontFamily: "'Crimson Text', Georgia, serif" }}>{post.date}</span>
        </div>

        <div ref={scrollRef} style={{ fontSize: "clamp(0.95rem, 2.5vw, 1.075rem)" }}>
          {renderMarkdown(post.content)}
        </div>

        {/* Divider */}
        <div className="mt-12 sm:mt-16 mb-10 sm:mb-12 flex items-center gap-4">
          <div className="flex-1 h-px" style={{ background: "rgba(196,162,101,0.25)" }} />
          <span className="text-lg" style={{ color: "rgba(196,162,101,0.5)" }}>✦</span>
          <div className="flex-1 h-px" style={{ background: "rgba(196,162,101,0.25)" }} />
        </div>
      </article>

      {/* More posts */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
        <h3 className="font-bold mb-6 sm:mb-8 text-center" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#1a1007", fontSize: "clamp(1.25rem, 4vw, 1.5rem)" }}>
          Continue Reading
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {others.map((p) => (
            <PostCard key={p.slug} post={p} onClick={() => { window.scrollTo(0, 0); onBack(); setTimeout(() => {}, 0); }} />
          ))}
        </div>
      </section>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function BlogApp() {
  const [page, setPage] = useState("list");
  const [activeSlug, setActiveSlug] = useState(null);

  function openPost(slug) {
    setActiveSlug(slug);
    setPage("post");
    window.scrollTo(0, 0);
  }

  function goList() {
    setPage("list");
    setActiveSlug(null);
    window.scrollTo(0, 0);
  }

  return (
    <div style={{ fontFamily: "'Crimson Text', Georgia, serif" }}>
      

      <Header onNav={goList} currentPage={page} />

      {page === "list" && <PostListPage onOpenPost={openPost} />}
      {page === "post" && <PostPage slug={activeSlug} onBack={goList} />}
    </div>
  );
}