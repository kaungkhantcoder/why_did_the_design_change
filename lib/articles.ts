import fs from "node:fs";
import path from "node:path";

export type TimelineItem = { period: string; text: string };
export type ContentSection = {
  id: string;
  title: string;
  eyebrow: string;
  paragraphs: string[];
  bullets: string[];
  timeline?: TimelineItem[];
  nested?: boolean;
};
export type Article = {
  id: "phone" | "speaker";
  title: string;
  subtitle: string;
  dek: string;
  image: string;
  readTime: string;
  accent: string;
  source: string;
  sections: ContentSection[];
};

const TOP_LEVEL = [
  "Case Introduction",
  "Historical Timeline",
  "Before the Change",
  "Why Did the Design Change?",
  "The Design Change",
  "Problem Solved and Benefits Gained",
  "Problems Solved and Benefits Gained",
  "New Problems and Trade-offs",
  "User Experience and Evidence",
];

const headingBase = (line: string) => line.split("–")[0].split("(")[0].trim();
const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function parseFile(filename: string, meta: Omit<Article, "sections" | "source">): Article {
  const fullPath = path.join(process.cwd(), "reference", filename);
  const raw = fs.readFileSync(fullPath, "utf8").replace(/^\uFEFF/, "");
  const lines = raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const sections: ContentSection[] = [];
  let current: ContentSection | undefined;
  let parent: string | undefined;

  for (const line of lines) {
    const base = headingBase(line);
    const isTop = TOP_LEVEL.some((heading) => base === heading || (heading === "The Design Change" && base === heading));
    const isNested = /^(Who|What|How)\s*[–-]/.test(line);
    if (isTop || isNested) {
      const title = line.replace(/\s*[–-]\s*/, " — ").replace(/\(([^)]+)\)/, "· $1");
      current = { id: slugify(base), title, eyebrow: isNested ? "Design change / " + base : base, paragraphs: [], bullets: [], nested: isNested };
      sections.push(current);
      if (isTop && base === "The Design Change") parent = current.id;
      if (isTop && base !== "The Design Change") parent = undefined;
      continue;
    }
    if (!current) continue;

    const timelineMatch = line.match(/^([^\t]{4,22})\t(.+)$/);
    if (timelineMatch && current.id === "historical-timeline") {
      current.timeline ??= [];
      current.timeline.push({ period: timelineMatch[1], text: timelineMatch[2] });
    } else if (/^-\s+/.test(line)) {
      current.bullets.push(line.replace(/^-\s+/, ""));
    } else if (/^\d+\.\s+/.test(line)) {
      current.bullets.push(line.replace(/^\d+\.\s+/, ""));
    } else {
      current.paragraphs.push(line);
    }
    if (isNested && parent) current.id = `${parent}-${slugify(base)}`;
  }

  return { ...meta, source: filename, sections };
}

export const articles: Article[] = [
  parseFile("data_phone.txt", {
    id: "phone",
    title: "From Keys to Touch",
    subtitle: "The interface that made the screen the surface.",
    dek: "A close reading of how mobile phones moved from fixed hardware controls to software-defined touch — and what we gained along the way.",
    image: "/reference/Keys2TouchA2.png",
    readTime: "8 min read",
    accent: "Touch / 01",
  }),
  parseFile("data_speaker.txt", {
    id: "speaker",
    title: "From Walkman to Wireless",
    subtitle: "How listening became a connected system.",
    dek: "A compact history of personal audio: from cassette portability to streaming, recommendations, and the quiet trade-offs of wireless life.",
    image: "/reference/nothing-sg.png",
    readTime: "7 min read",
    accent: "Audio / 02",
  }),
];

export function getArticle(id: string) { return articles.find((article) => article.id === id) ?? articles[0]; }

export function getTopSections(article: Article) {
  return article.sections.filter((section) => !section.nested).filter((section) => section.id !== "the-design-change-who");
}
