import { work } from "../content";
import Section from "./Section";

export default function Work() {
  return (
    <Section id="work" index="01" title="work" note="2023 → now">
      <ol className="space-y-10">
        {work.map((job) => (
          <li key={job.company} className="grid gap-2 md:grid-cols-[11rem_1fr] md:gap-8">
            <p className="font-mono text-sm text-muted">
              {job.from} <span className="text-lav">→</span> {job.to}
            </p>
            <div>
              <h3 className="font-mono text-lg text-fg">
                {job.company} <span className="text-muted">/ {job.role.toLowerCase()}</span>
              </h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-fg/80">{job.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
