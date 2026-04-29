import Link from "next/link";

const links = [
  ["Home", "/"], ["Tutorials", "/tutorials"], ["Categories", "/categories/youtube"], ["About", "/about"], ["Request a Tutorial", "/request"], ["YouTube", "https://youtube.com"]
];

export default function Header() {
  return <header className="border-b bg-white"><nav className="mx-auto flex max-w-6xl flex-wrap gap-4 px-4 py-4">{links.map(([label, href]) => <Link key={label} href={href} className="text-sm font-medium hover:text-blue-600">{label}</Link>)}</nav></header>;
}
