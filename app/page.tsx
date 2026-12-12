import {
  ArrowRight,
  AudioLines,
  Cpu,
  Layers,
  Mail,
  Microchip,
  Play,
  Radio,
  Sparkles,
  BookOpen,
} from "lucide-react";
import type { ReactNode } from "react";
import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { SHOW_REFERENCE_IMAGES } from "../lib/site-config";

/* ---------- Shared tokens ---------- */
const shadowCard =
  "shadow-[0_1px_2px_rgba(16,24,40,.04),0_8px_24px_-6px_rgba(16,24,40,.08),0_24px_48px_-24px_rgba(16,24,40,.12)]";
const shadowCardHover =
  "hover:shadow-[0_2px_4px_rgba(16,24,40,.05),0_16px_40px_-8px_rgba(16,24,40,.14),0_40px_72px_-28px_rgba(16,24,40,.18)]";
const shadowHero =
  "shadow-[0_2px_4px_rgba(16,24,40,.04),0_24px_48px_-12px_rgba(16,24,40,.14),0_64px_120px_-32px_rgba(16,24,40,.22)]";
const innerHighlight = "ring-1 ring-black/[.05] ring-offset-0";

const pillars = [
  {
    icon: Layers,
    title: "Design evolution",
    body: "The quiet decisions behind the interfaces, objects, and visual systems we live with.",
  },
  {
    icon: Cpu,
    title: "Tech breakdowns",
    body: "Clear explanations for the infrastructure that turns a clever idea into a daily habit.",
  },
  {
    icon: BookOpen,
    title: "Case studies",
    body: "Stories about change: what moved, who moved it, and what the shift made possible.",
  },
  {
    icon: Microchip,
    title: "Hardware & UX",
    body: "Where physical materials meet software behavior, explored with a curious eye.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fafbfc] text-ink antialiased">
      <Header />
      <main>
        {/* ---------- Hero ---------- */}
        <section className="relative px-5 pb-24 pt-36 text-center sm:px-8 md:pb-32 md:pt-44">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[780px] bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,59,48,.10),transparent_70%),radial-gradient(40%_40%_at_85%_10%,rgba(120,140,255,.10),transparent_70%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(16,24,40,.08)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,#000,transparent)]"
          />

          <div className="relative mx-auto max-w-4xl">
            <a
              href="/articles"
              className={`inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-2 pr-4 text-sm font-medium text-slate ${shadowCard} ${innerHighlight} transition-shadow ${shadowCardHover}`}
            >
              <span className="rounded-full bg-signal px-2.5 py-0.5 text-xs font-semibold text-white">
                New
              </span>
              From keys to touch is live
              <ArrowRight size={14} />
            </a>

            <h1 className="mt-8 text-balance text-5xl font-semibold tracking-[-.045em] text-ink sm:text-6xl lg:text-[80px] lg:leading-[1.02]">
              Why did the design change?
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-balance text-lg leading-8 text-slate sm:text-xl">
              A project by Xplophile about design, technology, and the human
              details hiding inside everyday systems.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/articles"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#2a2f3a] to-ink px-7 py-3.5 text-sm font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,.2)_inset,0_8px_20px_-4px_rgba(16,24,40,.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,.2)_inset,0_14px_28px_-6px_rgba(16,24,40,.5)]"
              >
                Explore the archive
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href="#about"
                className={`rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink ${shadowCard} ${innerHighlight} transition-all hover:-translate-y-0.5 ${shadowCardHover}`}
              >
                About the project
              </a>
            </div>
          </div>

          <HeroPreview />
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              title="Slow thinking for fast-moving things."
              body="We look past the launch moment to understand the shift underneath it."
            />
            <div className="mt-14 grid gap-5 md:grid-cols-2">
              <Card title="Position">
                Every story starts with a simple question: what changed? We
                trace the decisions behind the surface.
              </Card>
              <Card title="Method">
                Research, context, and a little skepticism, presented in clean,
                useful pieces for the people who notice.
              </Card>
              <div
                className={`relative overflow-hidden rounded-3xl bg-gradient-to-b from-white to-[#f4f6f8] p-10 text-center md:col-span-2 md:p-14 ${shadowCard} ${innerHighlight}`}
              >
                <p className="mx-auto max-w-3xl text-balance text-2xl font-medium leading-[1.5] tracking-[-.02em] sm:text-3xl">
                  “The interface is never just the interface. It is a record of
                  what a culture decided mattered.”
                </p>
                <p className="mt-6 text-sm font-medium text-slate">
                  Xplophile, Note 001
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Topics ---------- */}
        <section id="topics" className="relative px-5 py-20 sm:px-8 md:py-28">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(50%_40%_at_50%_30%,rgba(120,140,255,.07),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-6xl">
            <SectionHeader
              title="A field guide to everyday change."
              body="The archive moves between objects and abstractions, always returning to the feeling of using a thing."
            />
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className={`group rounded-3xl bg-white p-7 text-center ${shadowCard} ${innerHighlight} transition-all duration-300 hover:-translate-y-1.5 ${shadowCardHover}`}
                >
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-b from-white to-[#eef1f4] text-ink shadow-[0_1px_0_#fff_inset,0_6px_16px_-4px_rgba(16,24,40,.18)] ring-1 ring-black/5 transition-colors group-hover:text-signal">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-[-.02em]">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Channels ---------- */}
        <section id="channels" className="px-5 py-6 sm:px-8">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-gradient-to-b from-[#1a1e27] to-[#0c0e13] px-6 py-20 text-center shadow-[0_40px_80px_-24px_rgba(16,24,40,.5)] sm:px-12 md:py-28">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-80 w-[70%] rounded-full bg-signal/25 blur-[120px]"
            />
            <div className="relative">
              <SectionHeader
                dark
                title="Take the long way around."
                body="A few ways to stay close to the work. No noise, just a signal when something is worth your attention."
              />
              <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Channel icon={<Play size={20} />} title="Watch" label="YouTube" status="Soon" />
                <Channel icon={<Radio size={20} />} title="Listen" label="Audio essays" status="Soon" />
                <Channel icon={<Mail size={20} />} title="Receive" label="The monthly note" status="Soon" />
                <Channel icon={<Sparkles size={20} />} title="Join" label="Telegram community" status="Join channel" href="https://t.me/xplophile" />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Latest ---------- */}
        <section className="px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              title="The design of change."
              body="Latest from the archive."
            />
            <div className="mt-14 grid gap-5 lg:grid-cols-[1.3fr_.7fr]">
              <a
                href="/articles"
                className={`group relative flex min-h-[440px] flex-col items-center justify-end overflow-hidden rounded-3xl bg-gradient-to-br from-white via-[#f1f4f6] to-[#e3e8ec] p-8 text-center ${shadowCard} ${innerHighlight} transition-all duration-300 hover:-translate-y-1.5 ${shadowCardHover}`}
              >
                <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/70 shadow-[inset_0_-20px_40px_rgba(16,24,40,.06),0_30px_60px_-20px_rgba(16,24,40,.15)] transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-signal/10 blur-2xl" />
                <div className="relative">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate shadow-sm ring-1 ring-black/5">
                    Essay
                  </span>
                  <h3 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">
                    From keys to touch
                  </h3>
                  <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate">
                    How mobile phones traded fixed controls for a surface that
                    could become anything.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                    Read the story
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </a>

              <div className="grid gap-5">
                <a
                  href="/articles?story=speaker"
                  className={`group flex min-h-[200px] flex-col items-center justify-center rounded-3xl bg-white p-8 text-center ${shadowCard} ${innerHighlight} transition-all duration-300 hover:-translate-y-1.5 ${shadowCardHover}`}
                >
                  <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-slate">
                    Essay
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-.03em]">
                    From Walkman to Wireless
                  </h3>
                  <p className="mt-2 text-sm text-slate">
                    How listening became a connected system.
                  </p>
                </a>
                <div
                  className={`flex flex-col items-center justify-center rounded-3xl bg-gradient-to-b from-white to-mist p-8 text-center ${shadowCard} ${innerHighlight}`}
                >
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-slate">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                    </span>
                    In the studio
                  </span>
                  <p className="mt-4 max-w-xs text-lg font-medium leading-8 tracking-[-.02em]">
                    We are mapping the invisible rules behind the objects we keep.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Final CTA ---------- */}
        <section className="px-5 pb-24 sm:px-8 md:pb-32">
          <div
            className={`mx-auto max-w-4xl rounded-[32px] bg-white px-6 py-16 text-center sm:px-12 ${shadowHero} ${innerHighlight}`}
          >
            <h2 className="text-balance text-4xl font-semibold tracking-[-.04em] sm:text-5xl">
              Notice more. Once a month.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate">
              One considered note on design and technology. No noise, no
              spam.
            </p>
            <a
              href="#"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#2a2f3a] to-ink px-7 py-3.5 text-sm font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,.2)_inset,0_8px_20px_-4px_rgba(16,24,40,.45)] transition-all hover:-translate-y-0.5"
            >
              Get the monthly note
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

/* ---------- Components ---------- */

function SectionHeader({
  title,
  body,
  dark,
}: {
  title: string;
  body: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2
        className={`text-balance text-4xl font-semibold tracking-[-.04em] sm:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-5 text-balance text-lg leading-8 ${
          dark ? "text-white/60" : "text-slate"
        }`}
      >
        {body}
      </p>
    </div>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div
      className={`rounded-3xl bg-white p-10 text-center ${shadowCard} ${innerHighlight} transition-all duration-300 hover:-translate-y-1 ${shadowCardHover}`}
    >
      <h3 className="text-xl font-semibold tracking-[-.02em]">{title}</h3>
      <p className="mx-auto mt-4 max-w-md text-base leading-8 text-slate">
        {children}
      </p>
    </div>
  );
}

function HeroPreview() {
  return (
    <div className="relative mx-auto mt-20 w-full max-w-5xl">
      <div
        aria-hidden
        className="absolute -inset-x-10 -bottom-10 -top-6 rounded-[48px] bg-gradient-to-b from-signal/15 via-indigo-300/15 to-transparent blur-3xl"
      />
      <div
        className={`relative overflow-hidden rounded-[28px] bg-white/80 p-2 backdrop-blur ${shadowHero} ring-1 ring-black/[.06]`}
      >
        <div className="overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[.05]">
          <div className="flex items-center gap-2 border-b border-line bg-gradient-to-b from-white to-mist/70 px-5 py-3.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="mx-auto rounded-full bg-white px-4 py-1 text-xs font-medium text-slate shadow-sm ring-1 ring-black/5">
              xplophile.com / the-shape-of-input
            </span>
            <span className="w-[52px]" />
          </div>

          <div className="grid gap-8 p-6 text-left md:grid-cols-[1.4fr_1fr] md:p-10">
            {SHOW_REFERENCE_IMAGES && (
              <div className="relative overflow-hidden rounded-2xl bg-ink shadow-[0_20px_40px_-16px_rgba(16,24,40,.5)]">
                <img
                  src="/reference/nothing-sg.png"
                  alt="Nothing-inspired design reference for the project"
                  className="h-[280px] w-full object-cover object-[50%_5%] opacity-90 grayscale transition-all duration-500 hover:grayscale-0 md:h-[340px]"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-medium text-ink shadow-md backdrop-blur">
                  Why did the design change?
                </span>
              </div>
            )}

            <div className="flex flex-col justify-center">
              <span className="w-fit rounded-full bg-signal/10 px-3 py-1 text-xs font-semibold text-signal">
                Current reading
              </span>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-.04em]">
                The shape of input
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate">
                How every button, key, and gesture quietly shaped the way we
                think about devices.
              </p>
              <div className="mt-8 flex items-center justify-between text-xs font-medium text-slate">
                <span>42% read</span>
                <span>8 min</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-mist shadow-inner">
                <div className="h-full w-[42%] rounded-full bg-gradient-to-r from-signal to-[#ff7a59] shadow-[0_0_12px_rgba(255,59,48,.5)]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`absolute -bottom-8 -left-6 hidden rounded-2xl bg-white p-4 text-left ${shadowCard} ring-1 ring-black/5 lg:block`}
      >
        <div className="flex items-center gap-2 text-xs font-medium text-slate">
          <AudioLines size={15} /> A small idea
        </div>
        <p className="mt-2 max-w-[170px] text-sm font-medium leading-6">
          Every interface remembers its past.
        </p>
      </div>
    </div>
  );
}

function Channel({
  icon,
  title,
  label,
  status,
  href,
}: {
  icon: ReactNode;
  title: string;
  label: string;
  status: string;
  href?: string;
}) {
  const className = "group rounded-2xl bg-gradient-to-b from-white/[.09] to-white/[.03] p-6 text-center shadow-[0_1px_0_rgba(255,255,255,.12)_inset,0_16px_32px_-12px_rgba(0,0,0,.5)] ring-1 ring-white/10 backdrop-blur transition-all duration-300";
  const content = (
    <>
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white shadow-[0_1px_0_rgba(255,255,255,.15)_inset] transition-colors group-hover:bg-signal">
        {icon}
      </span>
      <span className="mt-5 block text-lg font-semibold text-white">{title}</span>
      <span className="mt-1 block text-sm text-white/50">{label}</span>
      <span className={`mt-4 inline-flex rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.12em] ${href ? "bg-signal/15 text-signal" : "bg-white/10 text-white/45"}`}>
        {status}
      </span>
    </>
  );

  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={`${className} hover:-translate-y-1 hover:ring-white/25`}>
      {content}
    </a>
  ) : (
    <div className={`${className} cursor-default opacity-80`} aria-label={`${label}, coming soon`}>
      {content}
    </div>
  );
}
