"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, Clock3, Maximize2 } from "lucide-react";
import type { Article, ContentSection } from "../lib/articles";
import { SHOW_REFERENCE_IMAGES } from "../lib/site-config";
import {
  ArrowLink,
  DotGrid,
  ModuleCard,
  SectionKicker,
  StatusDots,
  Wordmark,
} from "./ui";
import { ThemeToggle } from "./theme-toggle";

export function ArticleReader({
  articles,
  initialId = "phone",
  onBack,
}: {
  articles: Article[];
  initialId?: "phone" | "speaker";
  onBack?: () => void;
}) {
  const [activeSection, setActiveSection] = useState("");
  const article = articles.find((item) => item.id === initialId) ?? articles[0];
  const activeId = initialId;
  const setActiveId = (_id: "phone" | "speaker") => undefined;
  const topSections = useMemo(
    () => article.sections.filter((section) => !section.nested),
    [article],
  );

  useEffect(() => {
    const onScroll = () => {
      const progress = document.querySelector<HTMLElement>("[data-progress]");
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progress)
        progress.style.width = `${total > 0 ? (window.scrollY / total) * 100 : 0}%`;
      let current = topSections[0]?.id ?? "";
      for (const section of topSections) {
        const node = document.getElementById(section.id);
        if (node && node.getBoundingClientRect().top <= 160)
          current = section.id;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [topSections]);

  return (
    <div className="min-h-screen bg-paper">
      <div
        data-progress
        className="fixed left-0 top-0 z-[60] h-0.5 w-0 bg-signal transition-[width] duration-100"
      />
      <ArticleHeader
        activeId={activeId}
        setActiveId={setActiveId}
        articles={articles}
      />
      <main>
        <div className="relative border-b border-line bg-white">
          <DotGrid className="right-0 top-0 h-full w-1/2 opacity-20" />
          <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-36 sm:px-8 md:pb-20 md:pt-44">
            <div className="max-w-4xl">
              <SectionKicker>{article.accent} / Editorial essay</SectionKicker>
              <div className="flex flex-wrap items-end justify-between gap-8">
                <div>
                  <h1 className="text-5xl font-medium tracking-[-.065em] sm:text-7xl lg:text-[88px] lg:leading-[.95]">
                    {article.title}
                    <span className="text-signal">.</span>
                  </h1>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-slate sm:text-xl">
                    {article.dek}
                  </p>
                </div>
                <div className="flex items-center gap-2 pb-2 font-mono text-[11px] uppercase tracking-[.12em] text-slate">
                  <Clock3 size={15} /> {article.readTime}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="sticky top-[72px] z-40 border-b border-line bg-paper/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:px-8">
            {topSections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setActiveSection(section.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-[.09em] transition-colors ${activeSection === section.id ? "bg-ink text-white" : "text-slate hover:bg-white hover:text-ink"}`}
              >
                <span
                  className={
                    activeSection === section.id
                      ? "text-signal"
                      : "text-slate/50"
                  }
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.eyebrow}
              </a>
            ))}
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[180px_minmax(0,820px)] lg:gap-20 lg:py-20">
          <aside className="hidden lg:block">
            <div className="sticky top-36">
              <SectionKicker>On this page</SectionKicker>
              <div className="space-y-1">
                {topSections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={`group flex items-center gap-2 py-2 text-xs transition-colors ${activeSection === section.id ? "font-semibold text-ink" : "text-slate hover:text-ink"}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${activeSection === section.id ? "bg-signal" : "bg-line"}`}
                    />
                    {section.eyebrow}
                  </a>
                ))}
              </div>
            </div>
          </aside>
          <div className="min-w-0 space-y-12">
            {topSections.map((section, index) => (
              <SectionRenderer
                key={section.id}
                section={section}
                index={index}
                allSections={article.sections}
              />
            ))}
            <div className="border-t border-line pt-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.14em] text-slate">
                    End of essay
                  </p>
                  <p className="mt-2 text-lg font-medium">
                    Keep following the thread.
                  </p>
                </div>
                <ArrowLink href="/">Back to the journal</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Wordmark />
          <span className="font-mono text-[10px] uppercase tracking-[.12em] text-slate">
            Two stories / one living archive
          </span>
        </div>
      </footer>
    </div>
  );
}

function ArticleHeader({
  activeId,
  setActiveId,
  articles,
}: {
  activeId: string;
  setActiveId: (id: "phone" | "speaker") => void;
  articles: Article[];
}) {
  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-b border-line/70">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex shrink-0 items-center gap-5">
          <Wordmark />
          <span className="hidden h-5 w-px bg-line sm:block" />
          <span className="hidden font-mono text-[10px] uppercase tracking-[.12em] text-slate md:block">
            The reading room
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/articles"
            className="hidden text-xs font-semibold text-slate hover:text-ink sm:block"
          >
            Archive
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function SectionRenderer({
  section,
  index,
  allSections,
}: {
  section: ContentSection;
  index: number;
  allSections: ContentSection[];
}) {
  const nested = allSections.filter(
    (item) => item.nested && item.id.startsWith("the-design-change-"),
  );
  if (section.id === "historical-timeline")
    return <TimelineSection section={section} index={index} />;
  if (section.id === "the-design-change")
    return (
      <DesignChangeSection section={section} index={index} nested={nested} />
    );
  if (section.id.includes("benefits-gained"))
    return <BenefitsSection section={section} index={index} />;
  if (section.id === "new-problems-and-trade-offs")
    return <TradeoffsSection section={section} index={index} />;
  return (
    <ModuleCard
      label={`${String(index + 1).padStart(2, "0")} / ${section.eyebrow}`}
      aside="Read"
    >
      <div id={section.id} className="scroll-mt-36 p-6 sm:p-8">
        <h2 className="border-b border-line pb-5 text-3xl font-medium tracking-[-.045em] sm:text-4xl">
          {section.title}
        </h2>
        <ReferenceGrid sectionId={section.id} />
        <div className="mt-7 space-y-5 text-[16px] text-slate">
          <TextBlocks section={section} />
        </div>
        {section.id === "user-experience-and-evidence" && <EvidenceStrip />}
      </div>
    </ModuleCard>
  );
}

function TextBlocks({ section }: { section: ContentSection }) {
  return (
    <>
      {section.paragraphs.map((paragraph, index) => (
        <p key={`${section.id}-${index}`} className="mm">
          {paragraph}
        </p>
      ))}
      {section.bullets.length > 0 && (
        <div className="mt-6 space-y-2">
          {section.bullets.map((bullet, index) => (
            <div
              key={`${section.id}-bullet-${index}`}
              className="rounded-xl border border-line bg-mist px-4 py-3 text-sm text-ink"
            >
              <span className="mr-2 font-mono text-signal">
                {String(index + 1).padStart(2, "0")}
              </span>
              {bullet}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function TimelineSection({
  section,
  index,
}: {
  section: ContentSection;
  index: number;
}) {
  return (
    <ModuleCard
      label={`${String(index + 1).padStart(2, "0")} / Historical timeline`}
      aside="Archive"
    >
      <div id={section.id} className="scroll-mt-36 p-6 sm:p-8">
        <h2 className="text-3xl font-medium tracking-[-.045em] sm:text-4xl">
          {section.title}
        </h2>
        <ReferenceGrid sectionId={section.id} />
        {section.paragraphs[0] && (
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate">
            {section.paragraphs[0]}
          </p>
        )}
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {section.timeline?.map((item) => (
            <div
              key={item.period}
              className="relative rounded-xl border border-line bg-mist p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-ink">
                  {item.period}
                </span>
                <StatusDots />
              </div>
              <p className="mm text-sm text-slate">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </ModuleCard>
  );
}

function DesignChangeSection({
  section,
  index,
  nested,
}: {
  section: ContentSection;
  index: number;
  nested: ContentSection[];
}) {
  return (
    <ModuleCard
      label={`${String(index + 1).padStart(2, "0")} / The design change`}
      aside="Who / What / How"
    >
      <div id={section.id} className="scroll-mt-36 p-6 sm:p-8">
        <h2 className="border-b border-line pb-5 text-3xl font-medium tracking-[-.045em] sm:text-4xl">
          {section.title}
        </h2>
        <ReferenceGrid sectionId={section.id} />
        <div className="mt-7 space-y-5 text-[16px] text-slate">
          {section.paragraphs.map((paragraph, index) => (
            <p key={index} className="mm">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-9 space-y-3">
          {nested.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-line bg-mist p-5"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white font-mono text-[10px] font-bold text-signal">
                  {item.eyebrow.split("/").pop()?.trim().slice(0, 1)}
                </span>
                <h3 className="font-semibold text-ink">{item.title}</h3>
              </div>
              <ReferenceGrid sectionId={item.id} />
              <div className="mt-4 space-y-3 text-sm text-slate">
                <TextBlocks section={item} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModuleCard>
  );
}

function BenefitsSection({
  section,
  index,
}: {
  section: ContentSection;
  index: number;
}) {
  return (
    <ModuleCard
      label={`${String(index + 1).padStart(2, "0")} / Benefits gained`}
      aside="Signal / 5"
    >
      <div id={section.id} className="scroll-mt-36 p-6 sm:p-8">
        <h2 className="border-b border-line pb-5 text-3xl font-medium tracking-[-.045em] sm:text-4xl">
          {section.title}
        </h2>
        <ReferenceGrid sectionId={section.id} />
        <div className="mt-7 space-y-3">
          {section.paragraphs.slice(0, 1).map((paragraph) => (
            <p key={paragraph} className="mm mb-6 text-[16px] text-slate">
              {paragraph}
            </p>
          ))}
          {section.bullets.map((bullet, index) => (
            <div
              key={bullet}
              className="rounded-xl border border-line bg-mist p-5"
            >
              <div className="flex items-start gap-4">
                <span className="font-mono text-sm font-bold text-signal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mm text-sm text-ink">{bullet}</p>
              </div>
            </div>
          ))}
          {section.paragraphs.slice(1).map((paragraph, index) => (
            <p key={index} className="mm mt-5 text-[16px] text-slate">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </ModuleCard>
  );
}

function TradeoffsSection({
  section,
  index,
}: {
  section: ContentSection;
  index: number;
}) {
  return (
    <ModuleCard
      label={`${String(index + 1).padStart(2, "0")} / New problems`}
      aside="Trade-offs"
    >
      <div id={section.id} className="scroll-mt-36 p-6 sm:p-8">
        <h2 className="border-b border-line pb-5 text-3xl font-medium tracking-[-.045em] sm:text-4xl">
          {section.title}
        </h2>
        <ReferenceGrid sectionId={section.id} />
        <div className="mt-7 space-y-5 text-[16px] text-slate">
          <TextBlocks section={section} />
        </div>
      </div>
    </ModuleCard>
  );
}

function ReferenceGrid({ sectionId }: { sectionId: string }) {
  if (!SHOW_REFERENCE_IMAGES) return null;

  const images = [
    { src: "/reference/Keys2TouchA2.png", label: "Interface study", position: "object-[28%_18%]" },
    { src: "/reference/nothing-sg.png", label: "Visual system", position: "object-[50%_5%]" },
    { src: "/reference/webdesign.jpg", label: "Reference frame", position: "object-center" },
  ];

  return (
    <div className="mt-7 grid grid-cols-2 gap-2 overflow-hidden rounded-xl border border-line bg-mist p-2 sm:grid-cols-3">
      {images.map((image, index) => (
        <figure
          key={`${sectionId}-${image.label}`}
          className={`group relative overflow-hidden rounded-lg bg-ink ${index === 0 ? "col-span-2 h-40 sm:col-span-1 sm:row-span-2 sm:h-[196px]" : "h-20 sm:h-[94px]"}`}
        >
          <img
            src={image.src}
            alt=""
            className={`h-full w-full object-cover ${image.position} opacity-85 grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0`}
          />
          <figcaption className="absolute inset-x-2 bottom-2 inline-flex w-fit rounded-full bg-black/65 px-2 py-1 font-mono text-[9px] uppercase tracking-[.1em] text-white">
            {image.label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function EvidenceStrip() {
  if (!SHOW_REFERENCE_IMAGES) return null;

  return (
    <div className="mt-10 overflow-hidden rounded-xl border border-line bg-mist">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[.12em] text-slate">
          Visual evidence / reference
        </span>
        <Maximize2 size={14} className="text-slate" />
      </div>
      <div className="relative h-48 bg-ink">
        <img
          src="/reference/Keys2TouchA2.png"
          alt="Reference collage for interface change"
          className="h-full w-full object-cover object-[73%_72%] opacity-80 grayscale"
        />
        <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[.12em] text-ink">
          <Check size={12} className="text-signal" /> observed pattern
        </div>
      </div>
    </div>
  );
}
