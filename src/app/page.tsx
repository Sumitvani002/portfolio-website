import Link from "next/link";
import { Contact } from "@/components/Contact";
import { Nav } from "@/components/Nav";
import { ProjectShot } from "@/components/ProjectShot";
import { hasPage, projects } from "@/data/projects";
import { site } from "@/data/site";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <>
      <Nav />
      <main className="wrap">
        <section className="enter py-20 sm:py-28">
          <h1 className="text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">{site.name}</h1>
          <p className="mt-3 text-2xl tracking-[-0.015em] text-soft sm:text-3xl">{site.role}</p>
          <p className="mt-8 max-w-[60ch] text-lg sm:text-xl sm:leading-relaxed">{site.about}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="btn btn-main">Email me</a>
            {site.links.slice(0, 2).map((l) => (
              <a key={l.label} href={l.href} className="btn">{l.label}</a>
            ))}
          </div>
        </section>

        <section id="work" className="section">
          <h2>Work</h2>
          <div className="grid gap-16">
            {featured.map((p) => (
              <article key={p.slug} className="reveal">
                <Link href={`/projects/${p.slug}`} className="shot" aria-label={`${p.name}: read the case study`}>
                  <ProjectShot project={p} sizes="(min-width: 900px) 48rem, 100vw" />
                </Link>
                <h3 className="mt-7 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{p.name}</h3>
                <p className="mt-3 max-w-[62ch] text-lg text-soft">{p.oneLiner}</p>
                <ul className="mt-5 max-w-[62ch] list-disc space-y-1.5 pl-5 marker:text-soft">
                  {p.highlights.map((h) => (<li key={h}>{h}</li>))}
                </ul>
                <p className="mt-5 text-soft">{p.stack.join(", ")}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href={`/projects/${p.slug}`} className="btn btn-main">Read the case study</Link>
                  {p.links.map((l) => (<a key={l.label} href={l.href} className="btn">{l.label}</a>))}
                </div>
              </article>
            ))}
            {more.length > 0 && (
              <ul>
                {more.map((p) => (
                  <li key={p.slug} className="grid gap-x-8 gap-y-1 border-t border-line py-6 last:pb-0 sm:grid-cols-[1fr_auto]">
                    <h3 className="text-lg font-semibold">
                      {hasPage(p) ? <Link href={`/projects/${p.slug}`} className="link">{p.name}</Link> : p.name}
                    </h3>
                    <p className="text-soft">{p.status}</p>
                    <p className="max-w-[62ch] text-soft">{p.oneLiner}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <dl>
            {site.skills.map((g) => (
              <div key={g.group} className="grid gap-1 border-line py-4 not-first:border-t first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="text-soft">{g.group}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="approach" className="section">
          <h2>How I work</h2>
          <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {site.principles.map((p) => (
              <div key={p.title}>
                <dt className="font-semibold">{p.title}</dt>
                <dd className="mt-2 text-soft">{p.body}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Contact />
    </>
  );
}
