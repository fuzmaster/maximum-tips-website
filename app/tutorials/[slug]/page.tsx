import { notFound } from "next/navigation";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { getAllTutorials, getTutorialBySlug } from "@/lib/tutorials";

export function generateStaticParams() { return getAllTutorials().map((t) => ({ slug: t.slug })); }

export default function TutorialPage({ params }: { params: { slug: string } }) {
  const tutorial = getTutorialBySlug(params.slug);
  if (!tutorial) notFound();
  const { frontmatter, content } = tutorial;
  return <main className="mx-auto max-w-4xl px-4 py-12"><p className="text-sm text-slate-600">Tutorials / {frontmatter.category}</p><h1 className="mt-2 text-3xl font-bold">{frontmatter.title}</h1><p className="mt-2">{frontmatter.description}</p><div className="mt-6"><YouTubeEmbed videoId={frontmatter.videoId} title={frontmatter.title} /></div><article className="prose mt-8 max-w-none whitespace-pre-wrap">{content}</article></main>;
}
