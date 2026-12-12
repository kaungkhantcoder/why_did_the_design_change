"use client";

import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { useEffect, useState } from "react";
import type { Article } from "../lib/articles";
import { SHOW_REFERENCE_IMAGES } from "../lib/site-config";
import { ArticleReader } from "./article-reader";
import { ThemeToggle } from "./theme-toggle";
import { DotGrid, SectionKicker, StatusDots, Wordmark } from "./ui";

export function ArticlesHub({ articles }: { articles: Article[] }) {
  const [selected, setSelected] = useState<"phone" | "speaker" | null>(null);

  useEffect(() => {
    const story = new URLSearchParams(window.location.search).get("story");
    if (story === "phone" || story === "speaker") setSelected(story);
  }, []);

  function openStory(id: "phone" | "speaker") {
    window.history.pushState({}, "", `/articles?story=${id}`);
    setSelected(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeStory() {
    window.history.pushState({}, "", "/articles");
    setSelected(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (selected)
    return (
      <ArticleReader
        articles={articles}
        initialId={selected}
        onBack={closeStory}
      />
    );

  return (
    <div className="min-h-screen bg-paper">
      <ArchiveHeader />
      <main>
        <section className="relative overflow-hidden border-b border-line bg-white">
          <DotGrid className="right-0 top-0 h-full w-1/2 opacity-20" />
          <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-36 sm:px-8 md:pb-24 md:pt-44">
            <SectionKicker>Archive / Two field notes</SectionKicker>
            <div className="max-w-4xl">
              <h1 className="text-5xl font-medium tracking-[-.065em] sm:text-7xl lg:text-[88px] lg:leading-[.95]">
                The reading <span className="text-signal">room.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate sm:text-xl">
                Long-form notes on the objects, interfaces, and systems that
                quietly re-shape everyday life.
              </p>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-20">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[.15em] text-slate">
                Available now
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-.035em]">
                Choose a thread to follow.
              </h2>
            </div>
            <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[.12em] text-slate sm:flex">
              <BookOpen size={14} /> 02 essays
            </span>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {articles.map((article, index) => (
              <OverviewCard
                key={article.id}
                article={article}
                index={index}
                onOpen={() => openStory(article.id)}
              />
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Wordmark />
          <span className="font-mono text-[10px] uppercase tracking-[.12em] text-slate">
            Read slowly / notice more
          </span>
        </div>
      </footer>
    </div>
  );
}

function ArchiveHeader() {
  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-b border-line/70">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-5">
          <Wordmark />
          <span className="hidden h-5 w-px bg-line sm:block" />
          <span className="hidden font-mono text-[10px] uppercase tracking-[.12em] text-slate sm:block">
            The archive
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="hidden text-xs font-semibold text-slate hover:text-ink sm:block"
          >
            Back to journal
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function OverviewCard({
  article,
  index,
  onOpen,
}: {
  article: Article;
  index: number;
  onOpen: () => void;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
      <button type="button" onClick={onOpen} className="block w-full text-left">
        <div className={`relative h-64 overflow-hidden sm:h-80 ${SHOW_REFERENCE_IMAGES ? "bg-ink" : "bg-mist"}`}>
          {SHOW_REFERENCE_IMAGES && <img
            src={article.image}
            alt=""
            className={`h-full w-full object-cover opacity-90 grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 ${article.id === "phone" ? "object-[28%_18%]" : "object-center"}`}
          />}
          {SHOW_REFERENCE_IMAGES && <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />}
          <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
            <span className="rounded-full bg-white/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[.12em] text-ink">
              {article.accent}
            </span>
            <StatusDots label="Available story" />
          </div>
          <div className={`absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 ${SHOW_REFERENCE_IMAGES ? "text-white" : "text-ink"}`}>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-white/60">
                Essay 0{index + 1}
              </p>
              <h3 className="mt-2 text-3xl font-medium tracking-[-.045em] sm:text-4xl">
                {article.title}
                <span className="text-signal">.</span>
              </h3>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-signal transition-transform group-hover:translate-x-1">
              <ArrowRight size={17} />
            </span>
          </div>
        </div>
        <div className="p-6 sm:p-7">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.12em] text-slate">
            <Clock3 size={13} /> {article.readTime}
          </div>
          <p className="mt-4 text-lg font-medium leading-8 text-ink">
            {article.subtitle}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate">
            {article.dek}
          </p>
          <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-ink">
            Read story{" "}
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </div>
        </div>
      </button>
    </article>
  );
}
