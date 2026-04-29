import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type Tutorial = {
  title: string; slug: string; videoId: string; description: string; category: string;
  difficulty: "Beginner" | "Easy" | "Intermediate"; estimatedTime: string; publishedAt: string;
  thumbnail: string; tags: string[]; featured?: boolean;
};

const dir = path.join(process.cwd(), "content/tutorials");

export function getAllTutorials(): Tutorial[] {
  return fs.readdirSync(dir).map((f) => matter(fs.readFileSync(path.join(dir, f), "utf8")).data as Tutorial)
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}

export function getTutorialBySlug(slug: string) {
  const file = fs.readdirSync(dir).find((f) => f.includes(slug));
  if (!file) return null;
  const parsed = matter(fs.readFileSync(path.join(dir, file), "utf8"));
  return { frontmatter: parsed.data as Tutorial, content: parsed.content };
}
