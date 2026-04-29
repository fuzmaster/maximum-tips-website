import TutorialCard from "@/components/TutorialCard";
import { getAllTutorials } from "@/lib/tutorials";

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = decodeURIComponent(params.category);
  const tutorials = getAllTutorials().filter((t) => t.category.toLowerCase() === category.toLowerCase());
  return <main className="mx-auto max-w-6xl px-4 py-12"><h1 className="text-3xl font-bold">{category} Tutorials</h1><p className="mt-2 text-slate-600">Beginner-friendly step-by-step tutorials for {category}.</p><div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{tutorials.map((t)=><TutorialCard key={t.slug} tutorial={t} />)}</div></main>;
}
