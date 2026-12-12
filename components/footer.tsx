import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto_auto] md:items-start">
        <div>
          <Wordmark />
          <p className="mt-5 max-w-xs text-sm leading-7 text-slate">
            An editorial project about the systems, interfaces, and objects
            shaping everyday life.
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[.14em] text-slate">
            A project by Xplophile
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm text-slate">
          <span className="font-mono text-[10px] uppercase tracking-[.16em] text-ink">
            Explore
          </span>
          <a href="/#about" className="hover:text-ink">
            About
          </a>
          <a href="/#topics" className="hover:text-ink">
            Topics
          </a>
          <a href="/articles" className="hover:text-ink">
            Articles
          </a>
        </div>
        <div className="flex flex-col gap-3 text-sm text-slate">
          <span className="font-mono text-[10px] uppercase tracking-[.16em] text-ink">
            Elsewhere
          </span>
          <span className="inline-flex items-center gap-2 text-slate/60">
            Newsletter <span className="font-mono text-[9px] uppercase tracking-[.12em]">Soon</span>
          </span>
          <span className="inline-flex items-center gap-2 text-slate/60">
            YouTube <span className="font-mono text-[9px] uppercase tracking-[.12em]">Soon</span>
          </span>
          <a
            href="https://t.me/xplophile"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-ink"
          >
            Telegram <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 font-mono text-[10px] uppercase tracking-[.12em] text-slate sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 Why did the design change?</span>
          <span>
            Designed for curious people <span className="text-signal">●</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
