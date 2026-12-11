import { Menu, ArrowRight } from "lucide-react";
import { Wordmark } from "./ui";

export function Header() {
  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-b border-line/70">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Wordmark />
        <nav className="hidden items-center gap-8 text-sm text-slate md:flex">
          <a href="/#about" className="transition-colors hover:text-ink">
            About
          </a>
          <a href="/#topics" className="transition-colors hover:text-ink">
            Topics
          </a>
          <a href="/#channels" className="transition-colors hover:text-ink">
            Channels
          </a>
          <a href="/articles" className="transition-colors hover:text-ink">
            Articles
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="/articles"
            className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 sm:flex"
          >
            Read articles <ArrowRight size={14} />
          </a>
          <details className="relative md:hidden">
            <summary
              className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-full border border-line bg-white [&::-webkit-details-marker]:hidden"
              aria-label="Open navigation"
            >
              <Menu size={17} />
            </summary>
            <div className="absolute right-0 top-12 w-44 rounded-2xl border border-line bg-white p-2 shadow-soft">
              <a
                href="/#about"
                className="block rounded-xl px-3 py-2.5 text-sm text-slate hover:bg-mist hover:text-ink"
              >
                About
              </a>
              <a
                href="/#topics"
                className="block rounded-xl px-3 py-2.5 text-sm text-slate hover:bg-mist hover:text-ink"
              >
                Topics
              </a>
              <a
                href="/#channels"
                className="block rounded-xl px-3 py-2.5 text-sm text-slate hover:bg-mist hover:text-ink"
              >
                Channels
              </a>
              <a
                href="/articles"
                className="block rounded-xl px-3 py-2.5 text-sm text-slate hover:bg-mist hover:text-ink"
              >
                Articles
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
