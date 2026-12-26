import { MotionToggle } from "@/components/MotionToggle";
import { site } from "@/data/site";

export function Contact() {
  return (
    <footer className="wrap">
      <section id="contact" className="section">
        <h2>Contact</h2>
        <div>
          <p className="max-w-[56ch] text-xl">{site.availability}</p>
          <a href={`mailto:${site.email}`} className="link mt-3 inline-block text-xl">{site.email}</a>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-soft">
            {site.links.map((l) => (
              <li key={l.label}><a href={l.href} className="link">{l.label}</a></li>
            ))}
          </ul>
        </div>
      </section>
      <div className="flex justify-end border-t border-line py-6 text-sm text-soft">
        <MotionToggle />
      </div>
    </footer>
  );
}
