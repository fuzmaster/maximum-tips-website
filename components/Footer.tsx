import Link from "next/link";

export default function Footer() {
  return <footer className="mt-16 border-t bg-white"><div className="mx-auto grid max-w-6xl gap-3 px-4 py-8 text-sm sm:grid-cols-3"><p>Maximum Tips</p><Link href="/tutorials">Tutorials</Link><Link href="/request">Request a Tutorial</Link></div></footer>;
}
