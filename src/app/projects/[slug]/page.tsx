import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnswerSheet } from "@/components/AnswerSheet";
import { Contact } from "@/components/Contact";
import { Nav } from "@/components/Nav";
import { ProjectShot } from "@/components/ProjectShot";
import { hasPage, projects } from "@/data/projects";

// Every real project page is built ahead of time, so there is no loading state to stream.
export const instant = false;
// Finish unknown URLs before responding, so they return a real 404.
export const ensureStatic = "navigation";

type Props = { params: Promise<{ slug: string }> };

const withPages = projects.filter(hasPage);

export function generateStaticParams() {
  return withPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = withPages.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.oneLiner, openGraph: { title: p.name, description: p.oneLiner } } : {};
}

function List({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className="section">
      <h2>{title}</h2>
      <ul className="max-w-[64ch] list-disc space-y-2.5 pl-5 marker:text-soft">
        {items.map((i) => (<li key={i}>{i}</li>))}
      </ul>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = withPages.find((x) => x.slug === slug);
  if (!p) notFound();
  const next = withPages.length > 1 ? withPages[(withPages.indexOf(p) + 1) % withPages.length] : null;

  return (
    <>
      <Nav />
      <main className="wrap">
        <div className="enter py-14 sm:py-20">
          <h1 className="text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">{p.name}</h1>
          <p className="mt-5 max-w-[60ch] text-lg text-soft sm:text-xl">{p.oneLiner}</p>
          <p className="mt-5">{p.stack.join(", ")}</p>
          <div className="mt-7 flex flex-wrap gap-3 empty:hidden">
            {p.links.map((l) => (<a key={l.label} href={l.href} className="btn btn-main">{l.label}</a>))}
          </div>
        </div>
        {p.image && (
          <div className="shot mb-16">
            <ProjectShot project={p} sizes="(min-width: 1088px) 64rem, 100vw" preload />
          </div>
        )}

        <section className="section">
          <h2>The problem</h2>
          <p className="max-w-[64ch] text-lg">{p.problem}</p>
        </section>
        <List title="What it does" items={p.features} />

        {p.demo === "answer-sheet" && (
          <section className="section">
            <h2>Try the logic</h2>
            <div className="min-w-0">
              <p className="mb-6 max-w-[62ch] text-soft">
                A right answer makes the next question harder, a wrong one makes it easier. After 20 questions, the results at each level decide the tier. This runs the same rules as the live test.
              </p>
              <AnswerSheet />
            </div>
          </section>
        )}

        {p.decisions.length > 0 && (
          <section className="section">
            <h2>Decisions</h2>
            <div>
              {p.decisions.map((d) => (
                <article key={d.title} className="border-line py-7 not-first:border-t first:pt-0 last:pb-0">
                  <h3 className="text-lg font-semibold">{d.title}</h3>
                  <div className="mt-3 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                    <p><span className="block text-sm text-accent">Why</span>{d.why}</p>
                    <p className="text-soft"><span className="block text-sm text-accent">Tradeoff</span>{d.tradeoff}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <List title="Known limits" items={p.limits} />
        <List title="What is next" items={p.next} />
        <div className="flex flex-wrap gap-3 pb-16">
          <Link href="/#work" className="btn">Back to all work</Link>
          {next && <Link href={`/projects/${next.slug}`} className="btn">Next: {next.name}</Link>}
        </div>
      </main>
      <Contact />
    </>
  );
}
