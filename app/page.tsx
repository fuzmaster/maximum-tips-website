import Link from "next/link";
import TutorialCard from "@/components/TutorialCard";
import { getAllTutorials } from "@/lib/tutorials";

export default function Home() {
  const tutorials = getAllTutorials();
  return <main className="mx-auto max-w-6xl px-4 py-12"><section className="rounded-2xl bg-white p-8 shadow"><h1 className="text-4xl font-bold">Simple Tech Tutorials Anyone Can Follow</h1><p className="mt-3 text-slate-600">Watch easy step-by-step videos or follow written guides for computers, phones, apps, websites, and everyday tech problems.</p><div className="mt-6 flex gap-3"><Link href="/tutorials" className="rounded bg-blue-600 px-4 py-2 text-white">Browse Tutorials</Link><Link href="https://youtube.com" className="rounded border px-4 py-2">Watch on YouTube</Link></div></section><section className="mt-10"><h2 className="mb-4 text-2xl font-semibold">Featured Tutorials</h2><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{tutorials.slice(0,6).map((t)=><TutorialCard key={t.slug} tutorial={t} />)}</div></section></main>;
}
