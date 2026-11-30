import Link from "next/link";
import { getMetas, CATEGORIES } from "@/lib/posts";
import { Entry } from "@/components/PostList";
import About from "@/components/About";

export default function Home() {
  const posts = getMetas().slice(0, 5);
  return (
    <>
      <section className="pt-10">
        <p className="text-[1.7rem] leading-snug sm:text-[2rem]">Exploring ideas at the intersection of Intelligence, Science, Mathematics, Technology, and Humanity.</p>
        <p className="mt-4 font-sans text-sm text-muted">Independent writing and research notes by Roshan Bhatta(Rosbha).</p>
      </section>
      <section className="mt-16" aria-labelledby="writing">
        <h2 id="writing" className="mb-2 font-sans text-sm font-medium">Writing</h2>
        <ul className="border-t border-rule pt-2">{posts.map((p) => <Entry key={p.slug} p={p} />)}</ul>
        <Link href="/essays" className="font-sans text-sm text-accent hover:underline">All essays</Link>
      </section>
      <section className="mt-16 border-t border-rule pt-6" aria-labelledby="topics">
        <h2 id="topics" className="mb-3 font-sans text-sm font-medium">Topics</h2>
        <ul className="grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
          {CATEGORIES.map((c) => (
            <li key={c}><Link className="text-muted transition-colors hover:text-accent" href={`/essays?category=${encodeURIComponent(c)}`}>{c}</Link></li>
          ))}
        </ul>
      </section>
      <section className="mt-16 border-t border-rule pt-6" aria-labelledby="about">
        <h2 id="about" className="mb-3 font-sans text-sm font-medium">About</h2>
        <About />
      </section>
    </>
  );
}
