import { useState } from 'react';
import {
  FilePdf,
  ArrowUpRight,
  Copy,
  Check,
  List,
  X,
  CaretDown,
  CaretUp,
} from '@phosphor-icons/react';
import {
  PROFILE,
  CASE_STUDIES,
  ENGINEERING_NOTES,
  CAREER_HISTORY,
  TOOLKIT_GROUPS,
} from './data/portfolioData';

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'architecture' | 'backend' | 'ai'>('all');
  const [openCodeIds, setOpenCodeIds] = useState<Record<string, boolean>>({
    'ochefi-latency-refactor': true,
  });
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeCareerTrack, setActiveCareerTrack] = useState<'All' | 'Engineering' | 'AI Evaluation' | 'Media & Writing'>('All');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: '.NET Backend Role',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'ready' | 'error'>('idle');

  const filteredStudies =
    selectedCategory === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === selectedCategory);

  const filteredHistory =
    activeCareerTrack === 'All'
      ? CAREER_HISTORY
      : CAREER_HISTORY.filter((item) => item.track === activeCareerTrack);

  const toggleCode = (id: string) => {
    setOpenCodeIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus('error');
      return;
    }
    setFormStatus('ready');
  };

  return (
    <div className="min-h-[100dvh] bg-[#111110] text-[#ededec]">
      {/* Restrained, editorial navigation bar */}
      <header className="sticky top-0 z-30 h-16 border-b border-[#262624] bg-[#111110]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-4 sm:px-6">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-[#ededec] hover:text-white"
          >
            Ibrahim Nuhu
          </a>

          <nav className="hidden md:flex md:items-center md:gap-7" aria-label="Primary">
            <a href="#work" className="text-sm text-[#a1a09a] transition hover:text-[#ededec]">
              Work &amp; Code
            </a>
            <a href="#notes" className="text-sm text-[#a1a09a] transition hover:text-[#ededec]">
              Notes
            </a>
            <a href="#experience" className="text-sm text-[#a1a09a] transition hover:text-[#ededec]">
              Experience
            </a>
            <a href="#stack" className="text-sm text-[#a1a09a] transition hover:text-[#ededec]">
              Stack
            </a>
            <a href="#contact" className="text-sm text-[#a1a09a] transition hover:text-[#ededec]">
              Contact
            </a>
          </nav>

          <div className="hidden md:flex md:items-center md:gap-4">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2e2e2b] bg-[#181816] px-3.5 py-1.5 text-xs font-medium text-[#ededec] transition hover:border-[#4a4a45] hover:bg-[#20201d]"
            >
              <FilePdf size={15} />
              <span>Resume (PDF)</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-lg border border-[#2e2e2b] p-2 text-[#a1a09a] md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-b border-[#262624] bg-[#111110] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm">
              <a href="#work" onClick={() => setMobileMenuOpen(false)} className="text-[#d4d3cd]">
                Work &amp; Code
              </a>
              <a href="#notes" onClick={() => setMobileMenuOpen(false)} className="text-[#d4d3cd]">
                Notes
              </a>
              <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-[#d4d3cd]">
                Experience
              </a>
              <a href="#stack" onClick={() => setMobileMenuOpen(false)} className="text-[#d4d3cd]">
                Stack
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-[#d4d3cd]">
                Contact
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#2e2e2b] bg-[#181816] px-3 py-1.5 text-xs text-[#ededec]"
              >
                <FilePdf size={15} />
                <span>Resume (PDF)</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* SECTION 1: HUMAN-WRITTEN DIRECT INTRO */}
        <section className="border-b border-[#262624] pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs text-[#a1a09a]">
                Lagos, Nigeria / C# &amp; .NET 8 Backend Engineer / AI Evaluator
              </p>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#ededec] sm:text-5xl sm:leading-[1.12]">
                I build .NET backend systems, untangle production bottlenecks, and test where frontier AI models break
              </h1>

              <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-[#a1a09a] sm:text-lg">
                I’m Ibrahim Nuhu. Over the last five years I’ve worked in C#, ASP.NET Core (.NET 8), Python, and TypeScript, designing microservices and cleaning up production databases. Alongside engineering at Ochefi Technologies, I build coding and financial evaluation benchmarks for frontier AI labs at Handshake AI and Mercor.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#ededec] px-5 py-2.5 text-sm font-medium text-[#111110] transition hover:bg-white active:scale-[0.99]"
                >
                  <span>Read Case Studies</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#2e2e2b] bg-[#161615] px-5 py-2.5 text-sm font-medium text-[#ededec] transition hover:border-[#4a4a45] hover:bg-[#1d1d1b]"
                >
                  <span>Write to Me</span>
                </a>
              </div>
            </div>

            {/* Right column: Plain, factual at-a-glance ledger (no neon cards, no stock images) */}
            <aside className="rounded-lg border border-[#262624] bg-[#151514] p-5 lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#a1a09a]">
                Current Focus
              </h2>
              <dl className="mt-4 divide-y divide-[#222220] text-sm">
                <div className="py-2.5 first:pt-0">
                  <dt className="text-xs text-[#8a8984]">Engineering</dt>
                  <dd className="mt-0.5 font-medium text-[#ededec]">
                    Software Engineer at Ochefi Technologies (.NET 8 &amp; Clean Architecture)
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-[#8a8984]">AI Evaluation</dt>
                  <dd className="mt-0.5 font-medium text-[#ededec]">
                    Handshake AI Fellow &amp; Mercor Technical Contributor
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-[#8a8984]">Core Stack</dt>
                  <dd className="mt-0.5 font-mono text-xs text-[#d4d3cd]">
                    C#, ASP.NET Core, EF Core, Dapper, PostgreSQL, Redis, RabbitMQ, Python
                  </dd>
                </div>
                <div className="py-2.5 last:pb-0">
                  <dt className="text-xs text-[#8a8984]">Background</dt>
                  <dd className="mt-0.5 text-[#d4d3cd]">
                    5+ yrs engineering + B.Sc. Mass Communication (former AIT &amp; Channels TV intern)
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* SECTION 2: CASE STUDIES & PRODUCTION CODE (Real engineering stories, no generic AI thumbnails) */}
        <section id="work" className="border-b border-[#262624] py-16 sm:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#ededec] sm:text-3xl">
                Selected Engineering Work
              </h2>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#a1a09a]">
                Three examples of systems I’ve built or refactored recently, what the bottleneck was, and the C# patterns I used to fix it.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter case studies">
              {[
                { id: 'all', label: 'All (3)' },
                { id: 'architecture', label: 'Performance & SQL' },
                { id: 'backend', label: 'Microservices' },
                { id: 'ai', label: 'AI & Evals' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === tab.id}
                  onClick={() => setSelectedCategory(tab.id as typeof selectedCategory)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    selectedCategory === tab.id
                      ? 'bg-[#ededec] text-[#111110]'
                      : 'border border-[#262624] bg-[#151514] text-[#a1a09a] hover:border-[#3a3a36] hover:text-[#ededec]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 space-y-10">
            {filteredStudies.map((study) => {
              const isCodeOpen = !!openCodeIds[study.id];
              return (
                <article
                  key={study.id}
                  className="rounded-lg border border-[#262624] bg-[#141413] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#222220] pb-4">
                    <div>
                      <span className="font-mono text-xs text-[#a1a09a]">{study.context}</span>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#ededec] sm:text-2xl">
                        {study.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#8a8984]">{study.period}</span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div>
                      <h4 className="font-mono text-xs text-[#8a8984]">The Problem</h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#d4d3cd]">
                        {study.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs text-[#8a8984]">What I Built</h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#d4d3cd]">
                        {study.whatIBuilt}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs text-[#8a8984]">Result</h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#ededec]">
                        {study.outcome}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#222220] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {study.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-[#2a2a27] bg-[#191918] px-2.5 py-1 font-mono text-xs text-[#c2c1bb]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleCode(study.id)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#ededec] underline decoration-[#4a4a45] underline-offset-4 hover:decoration-[#ededec]"
                    >
                      <span>
                        {isCodeOpen
                          ? `Hide ${study.codeSnippet.filename}`
                          : `View ${study.codeSnippet.filename}`}
                      </span>
                      {isCodeOpen ? <CaretUp size={14} /> : <CaretDown size={14} />}
                    </button>
                  </div>

                  {isCodeOpen && (
                    <div className="mt-5 overflow-hidden rounded-lg border border-[#262624] bg-[#0d0d0c]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222220] bg-[#141413] px-4 py-2.5">
                        <div>
                          <span className="font-mono text-xs font-medium text-[#ededec]">
                            {study.codeSnippet.filename}
                          </span>
                          <p className="text-xs text-[#8a8984]">{study.codeSnippet.note}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(study.id, study.codeSnippet.code)}
                          className="inline-flex items-center gap-1.5 rounded border border-[#2e2e2b] bg-[#1a1a18] px-2.5 py-1 font-mono text-xs text-[#d4d3cd] hover:border-[#4a4a45]"
                        >
                          {copiedCodeId === study.id ? (
                            <>
                              <Check size={13} />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={13} />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#d4d3cd]">
                        <code>{study.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: FIELD NOTES / HOW I WORK (First-person writing instead of generic bento boxes) */}
        <section id="notes" className="border-b border-[#262624] py-16 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[#ededec] sm:text-3xl">
              Notes on Backend Architecture &amp; AI Evaluation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#a1a09a]">
              Short takeaways from debugging production databases, evaluating frontier models, and working in broadcast newsrooms.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ENGINEERING_NOTES.map((note) => (
              <div
                key={note.id}
                className="flex flex-col justify-between rounded-lg border border-[#262624] bg-[#141413] p-6"
              >
                <div>
                  <p className="font-mono text-xs text-[#8a8984]">{note.topic}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-[#ededec]">
                    {note.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#a1a09a]">
                    {note.summary}
                  </p>
                </div>
                <p className="mt-6 border-t border-[#222220] pt-4 text-xs leading-relaxed text-[#d4d3cd]">
                  <span className="font-semibold text-[#ededec]">Rule of thumb: </span>
                  {note.takeaway}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: WORK HISTORY / TIMELINE */}
        <section id="experience" className="border-b border-[#262624] py-16 sm:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#ededec] sm:text-3xl">
                Experience &amp; Roles
              </h2>
              <p className="mt-2 text-sm text-[#a1a09a]">
                Full-time backend engineering, contract AI evaluation, and technical journalism.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter experience">
              {(['All', 'Engineering', 'AI Evaluation', 'Media & Writing'] as const).map((track) => (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={activeCareerTrack === track}
                  onClick={() => setActiveCareerTrack(track)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    activeCareerTrack === track
                      ? 'bg-[#ededec] text-[#111110]'
                      : 'border border-[#262624] bg-[#151514] text-[#a1a09a] hover:border-[#3a3a36] hover:text-[#ededec]'
                  }`}
                >
                  {track}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 divide-y divide-[#222220]">
            {filteredHistory.map((item) => (
              <div key={item.id} className="py-8 first:pt-0 last:pb-0">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs text-[#8a8984]">{item.period}</p>
                    <h3 className="mt-1 text-lg font-semibold text-[#ededec]">{item.role}</h3>
                    <p className="text-sm text-[#a1a09a]">
                      {item.company} ({item.location})
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <p className="text-sm font-medium text-[#d4d3cd]">{item.intro}</p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#a1a09a]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8a8984]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded border border-[#262624] bg-[#161615] px-2.5 py-0.5 font-mono text-xs text-[#a1a09a]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: PRACTICAL TECH STACK INDEX */}
        <section id="stack" className="border-b border-[#262624] py-16 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[#ededec] sm:text-3xl">
              Technical Stack &amp; Daily Tools
            </h2>
            <p className="mt-2 text-sm text-[#a1a09a]">
              What I use regularly on macOS (VS Code, Zsh Terminal, Docker, and .NET CLI).
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {TOOLKIT_GROUPS.map((group) => (
              <div
                key={group.heading}
                className="rounded-lg border border-[#262624] bg-[#141413] p-6"
              >
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#a1a09a]">
                  {group.heading}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-[#d4d3cd]">
                  {group.items.map((skill) => (
                    <li key={skill} className="flex items-center justify-between border-b border-[#1f1f1d] pb-2 last:border-none last:pb-0">
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: DIRECT CONTACT */}
        <section id="contact" className="py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight text-[#ededec] sm:text-3xl">
                Get in touch
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a09a]">
                If you’re hiring for a .NET Backend / Microservices role, need help optimizing a slow EF Core or SQL database, or need an experienced engineer for frontier AI evaluation, send me a note.
              </p>

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex items-center justify-between rounded-lg border border-[#262624] bg-[#141413] px-4 py-3">
                  <div>
                    <p className="font-mono text-xs text-[#8a8984]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block font-medium text-[#ededec] hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded border border-[#2e2e2b] bg-[#1b1b19] px-2.5 py-1 font-mono text-xs text-[#d4d3cd] hover:border-[#4a4a45]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={13} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-lg border border-[#262624] bg-[#141413] px-4 py-3">
                  <p className="font-mono text-xs text-[#8a8984]">Phone / WhatsApp</p>
                  <a
                    href="tel:+2348114555380"
                    className="mt-0.5 block font-medium text-[#ededec] hover:underline"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                <div className="rounded-lg border border-[#262624] bg-[#141413] px-4 py-3">
                  <p className="font-mono text-xs text-[#8a8984]">Location</p>
                  <p className="mt-0.5 text-[#d4d3cd]">
                    Lagos, Nigeria (Open to remote roles worldwide)
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleFormSubmit}
                className="rounded-lg border border-[#262624] bg-[#141413] p-6 sm:p-8"
                noValidate
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-medium text-[#d4d3cd]">
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Tunde Adebayo"
                      className="rounded-lg border border-[#2e2e2b] bg-[#0e0e0d] px-3.5 py-2.5 text-sm text-[#ededec] placeholder:text-[#666560] focus:border-[#ededec] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-medium text-[#d4d3cd]">
                      Your Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="tunde@company.com"
                      className="rounded-lg border border-[#2e2e2b] bg-[#0e0e0d] px-3.5 py-2.5 text-sm text-[#ededec] placeholder:text-[#666560] focus:border-[#ededec] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  <label htmlFor="topic" className="text-xs font-medium text-[#d4d3cd]">
                    What are we talking about?
                  </label>
                  <select
                    id="topic"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="rounded-lg border border-[#2e2e2b] bg-[#0e0e0d] px-3.5 py-2.5 text-sm text-[#ededec] focus:border-[#ededec] focus:outline-none"
                  >
                    <option value=".NET Backend Role">.NET Backend / Microservices Role</option>
                    <option value="AI Evaluation & RLHF">AI Evaluation &amp; RLHF Contract</option>
                    <option value="SQL & API Performance Consulting">SQL &amp; API Performance Consulting</option>
                    <option value="Technical Writing">Technical Writing / Documentation</option>
                  </select>
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-medium text-[#d4d3cd]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me a bit about the team, project, or role..."
                    className="rounded-lg border border-[#2e2e2b] bg-[#0e0e0d] px-3.5 py-2.5 text-sm text-[#ededec] placeholder:text-[#666560] focus:border-[#ededec] focus:outline-none"
                  />
                </div>

                {formStatus === 'error' && (
                  <p role="alert" className="mt-4 text-xs text-amber-300">
                    Please enter your name, email, and a short message.
                  </p>
                )}

                {formStatus === 'ready' && (
                  <div role="status" className="mt-4 rounded-lg border border-[#2e2e2b] bg-[#1a1a18] p-4 text-xs text-[#d4d3cd]">
                    <p className="font-medium text-[#ededec]">Message ready to send.</p>
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        `${formData.topic} - ${formData.name}`
                      )}&body=${encodeURIComponent(formData.message)}`}
                      className="mt-2 inline-flex items-center gap-1.5 font-medium text-[#ededec] underline underline-offset-4"
                    >
                      <span>Open in your email app</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                )}

                <div className="mt-6">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#ededec] px-5 py-2.5 text-sm font-medium text-[#111110] transition hover:bg-white active:scale-[0.99]"
                  >
                    <span>Write to Me</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#262624] bg-[#111110] py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#8a8984] sm:flex-row sm:items-center sm:px-6">
          <p>Ibrahim Nuhu / Lagos, Nigeria</p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[#ededec]">
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ededec]"
            >
              Resume (PDF)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
