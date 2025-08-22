import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Share2, ArrowRight, MessageSquare, Mic, Newspaper, ShieldCheck, KeyRound, Users } from 'lucide-react';
import './styles.css';
import { PRINCIPLES } from './constants/principles';
import { Mark } from './components/Mark';
import { Container } from './components/Container';
import { Pill } from './components/Pill';

const teal = '#00E6D1';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0C] text-white">
      {/* NAV */}
      <header className="sticky top-0 z-30 border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-black/50">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <Mark size={36} />
              <span className="font-semibold tracking-[0.12em] text-white">CRYPTALIST</span>
            </div>
            <nav className="hidden gap-6 md:flex" aria-label="Primary">
              <a href="#manifesto" className="text-sm text-white/80 hover:text-white">Manifesto</a>
              <a href="#principles" className="text-sm text-white/80 hover:text-white">Principles</a>
              {/* <a href="#altreserve" className="text-sm text-white/80 hover:text-white">AltReserve</a> */}
              <a href="#press" className="text-sm text-white/80 hover:text-white">Press</a>
            </nav>
            <a href="#join" className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal,#00E6D1)] px-3 py-2 text-sm font-medium text-black hover:opacity-90">
              <Mail className="h-4 w-4" /> Contact
            </a>
          </div>
        </Container>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <Container>
          <div className="grid gap-8 py-16 sm:py-20 md:grid-cols-2 md:gap-14">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
                For the builders of a <span style={{ color: teal }}>transparent</span> and <span style={{ color: teal }}>productive</span> economy
              </h1>
              <p className="mt-4 max-w-prose text-white/70">
                Cryptalism is the next logical progression of capitalism.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#manifesto" className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium hover:bg-white/10">
                  Read Manifesto <ArrowRight className="h-4 w-4" />
                </a>
                {/* <a href="#join" className="inline-flex items-center gap-2 rounded-2xl bg-[var(--teal,#00E6D1)] px-4 py-2 text-sm font-semibold text-black hover:opacity-90">
                  Join the Early Cohort
                </a> */}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-6">
                <div className="flex items-center gap-4">
                  <Mark size={72} />
                  <div>
                    <div className="text-2xl font-semibold tracking-[0.14em]" style={{ color: teal }}>CRYPTALIST</div>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-white/70">
                  <div className="rounded-xl border border-white/10 p-3" data-testid="trust-by-design">
                    <KeyRound className="mb-2 h-4 w-4" style={{ color: teal }} />
                    Trust by design
                  </div>
                  <div className="rounded-xl border border-white/10 p-3" data-testid="builders-vs-spectators">
                    <Users className="mb-2 h-4 w-4" style={{ color: teal }} />
                    Builders {'\u003e'} spectators
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* MANIFESTO */}
      <section id="manifesto" className="scroll-mt-24">
        <Container>
          <div className="mx-auto max-w-3xl py-14">
            <h2 className="text-2xl font-semibold">The Cryptalist Manifesto</h2>
            <p className="mt-4 text-white/80">
              Cryptalists are the architects of a new economic era—one where the rules are rebalanced toward productivity, and prosperity is multiplied.
              Cryptalism is grounded in a simple truth: economies grow stronger and societies become more resilient when access to wealth creation broadens.
              Cryptalists design systems that reward contribution, transparency, and real value—building a future where opportunity scales with effort.
            </p>
          </div>
        </Container>
      </section>

      {/* PRINCIPLES */}
      <section id="principles" className="border-y border-white/10 bg-white/5" data-testid="principles-section">
        <Container>
          <div className="py-14">
            <h2 className="text-2xl font-semibold">The Eight Principles</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRINCIPLES.map(([title, body], i) => (
                <div key={i} className="rounded-2xl border border-white/10 bg-black/30 p-5" data-testid={`principle-card-${i + 1}`}>
                  <div className="text-sm font-semibold" style={{ color: teal }}>{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-white/70">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ALTRESERVE TEASER */}
      {/* <section id="altreserve">
        <Container>
          <div className="py-14 grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-semibold">AltReserve: where this goes next</h2>
              <p className="mt-3 text-white/80">
                This is the staging ground. The first Cryptalists will help shape the launch of <span className="font-medium">AltReserve</span>—a
                productivity-backed monetary protocol. Join the cohort, get early access updates, and help set the narrative in public.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#join" className="inline-flex items-center gap-2 rounded-2xl bg-[var(--teal,#00E6D1)] px-4 py-2 text-sm font-semibold text-black hover:opacity-90">
                  Get early access <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#press" className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium hover:bg-white/10">
                  Media kit <Share2 className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm tracking-[0.14em] text-white/70">IDENTITY</div>
              <div className="mt-2 flex items-center gap-3"><Mark size={44} /><span className="text-lg font-semibold tracking-[0.14em]">CRYPTALIST</span></div>
              <p className="mt-3 text-white/70">Trust-first, productivity-backed, transparently governed.</p>
            </div>
          </div>
        </Container>
      </section> */}

      {/* JOIN */}
      {/* <section id="join" className="border-t border-white/10 bg-black/40">
        <Container>
          <div className="py-14">
            <h2 className="text-2xl font-semibold">Join the early cohort</h2>
            <p className="mt-2 max-w-prose text-white/70">Get updates, private invites, and early drafts. Be part of the first public push.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-5 flex max-w-xl items-center gap-2">
              <input className="flex-1 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-white/30" placeholder="your@email.com" />
              <button className="rounded-xl bg-[var(--teal,#00E6D1)] px-4 py-3 text-sm font-semibold text-black hover:opacity-90">Request Invite</button>
            </form>
          </div>
        </Container>
      </section> */}

      {/* PRESS */}
      <section id="press" className="border-t border-white/10">
        <Container>
          <div className="py-12 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <MessageSquare className="h-5 w-5" style={{ color: teal }} />
              <h4 className="mt-2 font-semibold">Public narrative</h4>
              {/* <p className="text-sm text-white/70">Threads, AMAs, and announcements to set the story early.</p> */}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Mic className="h-5 w-5" style={{ color: teal }} />
              <h4 className="mt-2 font-semibold">Talks & interviews</h4>
              {/* <p className="text-sm text-white/70">Duke MEng FinTech + Cryptalist POV—media-forward by design.</p> */}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Newspaper className="h-5 w-5" style={{ color: teal }} />
              <h4 className="mt-2 font-semibold">Press kit</h4>
              {/* <p className="text-sm text-white/70">Logo pack, 8 principles, and one‑pager for journalists.</p> */}
            </div>
          </div>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-xs text-white/50">
        <Container>
          <div className="flex flex-col items-center gap-2">
            <div className="opacity-80"><Mark size={26} /></div>
            <div>© {new Date().getFullYear()} Cryptalist. Built for the trust economy.</div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
