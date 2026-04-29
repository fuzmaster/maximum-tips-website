import TutorialSearch from "@/components/TutorialSearch";
import { getAllTutorials } from "@/lib/tutorials";

export default function TutorialsPage() { return <main className="mx-auto max-w-6xl px-4 py-12"><h1 className="mb-6 text-3xl font-bold">All Tutorials</h1><TutorialSearch tutorials={getAllTutorials()} /></main>; }
