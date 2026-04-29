import Link from "next/link";
import { Tutorial } from "@/lib/tutorials";

export default function TutorialCard({ tutorial }: { tutorial: Tutorial }) {
  return <article className="rounded-xl bg-white p-4 shadow"><p className="text-xs text-blue-700">{tutorial.category} • {tutorial.difficulty}</p><h3 className="mt-2 text-lg font-semibold">{tutorial.title}</h3><p className="mt-1 text-sm text-slate-600">{tutorial.description}</p><p className="mt-2 text-xs">{tutorial.estimatedTime}</p><Link className="mt-3 inline-block rounded bg-blue-600 px-3 py-2 text-sm text-white" href={`/tutorials/${tutorial.slug}`}>View Tutorial</Link></article>;
}
