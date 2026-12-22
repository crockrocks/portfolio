import { earlier, projects } from "../content";
import Section from "./Section";

function Diagram({ project }) {
  const image = (
    <img
      src={project.diagram}
      alt={project.alt}
      loading="lazy"
      className="w-full rounded-[14px] ring-1 ring-transparent transition group-hover:ring-lav/60"
    />
  );
  if (!project.repo) return <div className="min-w-[680px]">{image}</div>;
  return (
    <a href={project.repo} target="_blank" rel="noreferrer" className="group block min-w-[680px]">
      {image}
    </a>
  );
}

export default function Projects() {
  return (
    <Section id="projects" index="02" title="projects" note="drawn as the systems they are">
      <div className="space-y-14">
        {projects.map((p) => (
          <article key={p.name}>
            {/* On phones the diagram keeps a readable size and scrolls sideways */}
            <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
              <Diagram project={p} />
            </div>
            <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-10">
              <p className="max-w-3xl leading-relaxed text-fg/80">{p.blurb}</p>
              {p.repo ? (
                <a href={p.repo} target="_blank" rel="noreferrer" className="btn-ghost shrink-0 self-start">
                  code ↗
                </a>
              ) : (
                <span className="hud shrink-0 self-start">private repo</span>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-14 border-t border-line pt-6">
        <p className="hud">earlier</p>
        <ul className="mt-3 space-y-2">
          {earlier.map((e) => (
            <li key={e.name} className="font-mono text-sm text-muted">
              <a href={e.repo} target="_blank" rel="noreferrer" className="text-fg hover:text-lav">
                {e.name} ↗
              </a>
              <span className="mx-2">·</span>
              {e.line}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
