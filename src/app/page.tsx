import PlannerDemo from "./PlannerDemo";

const laterItems = ["Send invoice", "Research competitors", "Book dentist", "Update portfolio"];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function FinitriMark() {
  return (
    <a
      href="#top"
      aria-label="Finitri — back to top"
      className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4"
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--ink)] text-sm font-semibold text-[var(--paper)]">F</span>
      <span className="text-sm font-semibold tracking-[0.18em]">FINITRI</span>
    </a>
  );
}

function ProductCard() {
  return (
    <div className="shadow-soft relative mx-auto w-full max-w-[520px] rounded-[32px] border border-[var(--line)] bg-[var(--card)] p-5 sm:p-7">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--muted)]">TODAY · MONDAY</p>
          <p className="mt-1 text-sm text-[var(--muted)]">A finite plan for a real day.</p>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-sm">✓</div>
      </div>

      <div className="rounded-[24px] bg-[var(--ink)] p-5 text-white sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em]">CORE</span>
          <span className="text-xs text-white/55">09:00 · after coffee</span>
        </div>
        <p className="display mt-6 text-3xl leading-tight sm:text-4xl">Finish the Q3 proposal</p>
        <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[62%] rounded-full bg-[var(--warm)]" />
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {['Review campaign results', 'Reply to Daniel'].map((item, i) => (
          <div key={item} className="rounded-[20px] border border-[var(--line)] bg-white/55 p-4">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[var(--muted)]">SUPPORT {i + 1}</p>
            <p className="mt-2 text-sm font-semibold">{item}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-[var(--line)] pt-5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold tracking-[0.15em] text-[var(--muted)]">LATER</p>
          <span className="text-xs text-[var(--muted)]">17 safely waiting</span>
        </div>
        <div className="mt-3 grid gap-2">
          {laterItems.slice(0, 2).map((item) => (
            <div key={item} className="flex items-center justify-between rounded-xl bg-[var(--paper)] px-4 py-3 text-sm text-[var(--muted)]">
              <span>{item}</span><span>Later</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white shadow-lg transition focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-4"
      >
        Skip to main content
      </a>
      <header id="top" className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color:var(--paper)]/90 backdrop-blur-xl">
        <div className="container-shell flex h-[76px] items-center justify-between">
          <FinitriMark />
          <nav className="hidden items-center gap-7 text-sm text-[var(--muted)] md:flex" aria-label="Main navigation">
            <a href="#how" className="rounded-sm transition hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4">How it works</a>
            <a href="#why" className="rounded-sm transition hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4">Why Finitri</a>
            <a href="#research" className="rounded-sm transition hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4">Research</a>
          </nav>
          <a href="#start" className="rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4">Plan my day</a>
        </div>
      </header>

      <main id="main-content" className="overflow-hidden">
      <section className="soft-grid border-b border-[var(--line)] py-16 sm:py-24 lg:py-28">
        <div className="container-shell grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-20">
          <div>
            <div className="reveal inline-flex rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[var(--muted)]">A DIFFERENT KIND OF PRODUCTIVITY APP</div>
            <h1 className="display reveal reveal-delay-1 mt-7 max-w-[760px] text-[clamp(3.6rem,8vw,7.5rem)] leading-[.88]">Your day is finite.<br /><span className="text-[var(--accent)]">Plan like it.</span></h1>
            <p className="reveal reveal-delay-2 mt-8 max-w-[620px] text-lg leading-8 text-[var(--muted)] sm:text-xl">Finitri helps you choose one Core priority, two supporting tasks, and a realistic place for everything else — so your attention goes where you actually want it to go.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#start" className="rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4">Plan my day</a>
              <a href="#how" className="rounded-full border border-[var(--line)] bg-[var(--card)] px-6 py-3.5 text-sm font-semibold transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4">See how it works <Arrow /></a>
            </div>
            <p className="mt-5 text-xs text-[var(--muted)]">One Core. Two Supports. Everything else can wait.</p>
          </div>
          <ProductCard />
        </div>
      </section>

      <section id="why" className="scroll-mt-24 py-20 sm:py-32">
        <div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">THE PROBLEM</p>
          <div>
            <h2 className="display max-w-[850px] text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">A longer list doesn&apos;t create a longer day.</h2>
            <div className="mt-10 grid gap-8 text-lg leading-8 text-[var(--muted)] md:grid-cols-2">
              <p>Your task manager can hold 100 things. Your attention can&apos;t. Emails, messages, meetings and small requests can fill an entire day while the work that actually matters keeps moving to tomorrow.</p>
              <p>Finitri was designed around a different question: <strong className="font-semibold text-[var(--ink)]">What deserves today?</strong> Not everything that exists. Not everything that is urgent. What actually deserves the limited capacity of this day.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-24 border-y border-[var(--line)] bg-[var(--paper-strong)] py-20 sm:py-32">
        <div className="container-shell">
          <div className="max-w-[760px]">
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">HOW IT WORKS</p>
            <h2 className="display mt-5 text-[2.7rem] leading-[.98] sm:text-6xl">Three places. One clear hierarchy.</h2>
          </div>
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {[
              ['01', 'Choose your Core', 'What would make today count?', 'Choose the one outcome that deserves first claim on your attention.'],
              ['02', 'Add two Supports', 'Useful, but not equal.', 'Give two smaller priorities a place without letting them compete with your Core.'],
              ['03', 'Let the rest wait', 'Not today ≠ forgotten.', 'Everything else stays captured in Later — remembered, but no longer demanding attention right now.'],
            ].map(([n, title, quote, body]) => (
              <article key={n} className="shadow-card group rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(24,33,29,.10)] sm:p-8">
                <span className="text-xs font-semibold tracking-[0.18em] text-[var(--muted)]">{n}</span>
                <h3 className="mt-7 text-xl font-semibold sm:mt-10">{title}</h3>
                <p className="display mt-4 text-[1.75rem] leading-tight text-[var(--accent)] sm:mt-5 sm:text-3xl">{quote}</p>
                <p className="mt-4 leading-7 text-[var(--muted)] sm:mt-6">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="container-shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="rounded-[32px] bg-[var(--ink)] p-6 text-white shadow-soft sm:p-8">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold tracking-[.16em] text-white/55">REALITY CHECK</p>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs">Writing</span>
            </div>
            <p className="display mt-10 text-4xl">Finish landing page copy</p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[20px] bg-white/7 p-5"><p className="text-xs text-white/50">YOU ESTIMATED</p><p className="mt-2 text-3xl font-semibold">45 min</p></div>
              <div className="rounded-[20px] bg-[var(--warm)] p-5 text-[var(--ink)]"><p className="text-xs font-semibold opacity-60">SIMILAR WORK TOOK</p><p className="mt-2 text-3xl font-semibold">1h 35m</p></div>
            </div>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm text-white/60">Still comfortable with today&apos;s plan?</p><p className="mt-1 text-xs text-white/40">Based on 6 similar writing sessions.</p></div><div className="flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-white/10 px-3 py-2 text-white/70">Keep 45m</span><span className="rounded-full bg-white px-3 py-2 font-semibold text-[var(--ink)]">Adjust to 1h 35m</span></div></div>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">REALITY, NOT OPTIMISM</p>
            <h2 className="display mt-5 text-5xl leading-none sm:text-6xl">Plan with memory, not optimism.</h2>
            <p className="mt-8 max-w-[620px] text-lg leading-8 text-[var(--muted)]">We tend to plan from what we hope will happen. Finitri can use your own past work to give you a more realistic view of what today&apos;s plan actually requires.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--accent)] py-20 text-white sm:py-32">
        <div className="container-shell grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-white/60">FOCUS MODE</p>
            <h2 className="display mt-5 text-5xl leading-none sm:text-6xl">One task.<br />No competition.</h2>
            <p className="mt-8 max-w-[560px] text-lg leading-8 text-white/70">The rest of your day doesn&apos;t disappear. It simply stops asking for your attention while you&apos;re working.</p>
          </div>
          <div className="rounded-[32px] border border-white/15 bg-black/10 p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[.16em] text-white/55">RIGHT NOW</p>
            <p className="display mt-14 text-5xl leading-none sm:text-6xl">Finish the<br />Q3 proposal</p>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6 text-sm text-white/65"><span>42 min focused</span><span aria-hidden="true" className="rounded-full border border-white/20 px-5 py-2.5 text-white">Pause</span></div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-40">
        <div className="container-shell text-center">
          <p className="display mx-auto max-w-[1000px] text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">You don&apos;t need to finish everything today.</p>
          <p className="display mx-auto mt-5 max-w-[900px] text-5xl leading-[1.05] text-[var(--accent)] sm:text-7xl lg:text-8xl">You need to know what made today worthwhile.</p>
        </div>
      </section>

      <section id="research" className="scroll-mt-24 border-y border-[var(--line)] bg-[var(--card)] py-20 sm:py-32">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">DESIGN PHILOSOPHY</p>
              <h2 className="display mt-5 text-[2.65rem] leading-[1.02] sm:text-6xl">Built with how attention and planning actually work in mind.</h2>
            </div>
            <div className="self-end text-[17px] leading-7 text-[var(--muted)] sm:text-lg sm:leading-8"><p>Finitri&apos;s concept draws inspiration from research into planning bias, goal competition, implementation intentions and attention switching.</p><p className="mt-5">It doesn&apos;t claim that three tasks are a scientifically optimal number. The limitation is intentional product design: a way to force clearer prioritization.</p></div>
          </div>
          <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-3">
            {[
              ['Planning', 'We often underestimate what work will require. Past experience can be a useful counterweight to optimistic plans.'],
              ['Attention', 'Changing tasks does not always mean attention changes instantly. Clearer boundaries can reduce competition for focus.'],
              ['Intentions', 'A goal becomes more actionable when it is connected to a concrete situation or starting cue.'],
            ].map(([title, body]) => (
              <div key={title} className="rounded-[24px] border border-[var(--line)] bg-[var(--paper)] p-6"><h3 className="text-lg font-semibold">{title}</h3><p className="mt-4 leading-7 text-[var(--muted)]">{body}</p></div>
            ))}
          </div>
        <div className="mt-10 border-t border-[var(--line)] pt-6 text-xs leading-6 text-[var(--muted)]">Research inspiration includes work on the planning fallacy and outside view, goal shielding, implementation intentions, and attention residue. The product mechanics shown here are a speculative design interpretation, not a claim of scientific optimality.</div>
        </div>
      </section>

      <section id="start" className="scroll-mt-24 py-24 sm:py-40">
        <div className="container-shell text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">ONE QUESTION</p>
          <h2 className="display mx-auto mt-6 max-w-[950px] text-[3.25rem] leading-[.94] sm:text-8xl">Tomorrow will have another list.</h2>
          <p className="display mt-4 text-[2.8rem] leading-[.98] text-[var(--accent)] sm:text-7xl">What deserves today?</p>
          <div className="mt-10"><PlannerDemo /></div>
          <p className="mt-4 text-sm text-[var(--muted)]">Start with one thing that matters.</p>
        </div>
      </section>

      </main>
      <footer className="border-t border-[var(--line)] py-8">
        <div className="container-shell flex flex-col gap-5 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between"><FinitriMark /><p>Spec product concept · Strategy, copy, UX & front-end implementation</p></div>
      </footer>
    </>
  );
}
