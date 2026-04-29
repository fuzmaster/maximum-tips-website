"use client";
import { useMemo, useState } from "react";
import { Tutorial } from "@/lib/tutorials";
import TutorialCard from "./TutorialCard";

export default function TutorialSearch({ tutorials }: { tutorials: Tutorial[] }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const filtered = useMemo(() => tutorials.filter((t) => {
    const term = `${t.title} ${t.description} ${t.category} ${t.tags.join(" ")}`.toLowerCase();
    return term.includes(q.toLowerCase()) && (category === "All" || t.category === category) && (difficulty === "All" || t.difficulty === difficulty);
  }), [tutorials, q, category, difficulty]);
  const categories = ["All", ...new Set(tutorials.map((t) => t.category))];
  return <div><div className="mb-6 grid gap-3 sm:grid-cols-3"><input className="rounded border p-2" placeholder="Search tutorials" value={q} onChange={(e)=>setQ(e.target.value)} /><select className="rounded border p-2" value={category} onChange={(e)=>setCategory(e.target.value)}>{categories.map((c)=><option key={c}>{c}</option>)}</select><select className="rounded border p-2" value={difficulty} onChange={(e)=>setDifficulty(e.target.value)}>{["All","Beginner","Easy","Intermediate"].map((d)=><option key={d}>{d}</option>)}</select></div>{filtered.length===0?<p>No tutorials found. Try another search.</p>:<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{filtered.map((t)=><TutorialCard key={t.slug} tutorial={t} />)}</div>}</div>;
}
