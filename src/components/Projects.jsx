import { useEffect, useState } from "react";
import { earlier, profile, projects } from "../content";
import Section from "./Section";

// The demo's host is usually off, so only link to it once it has answered.
function Demo({ name, demo }) {
  const [live, setLive] = useState(null);

  useEffect(() => {
    let current = true;
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 6000);
    fetch(demo.health, { signal: abort.signal, cache: "no-store" })
      .then((r) => current && setLive(r.ok))
      .catch(() => current && setLive(false))
      .finally(() => clearTimeout(timer));
    return () => {
      current = false;
      clearTimeout(timer);
      abort.abort();
    };
  }, [demo.health]);

  if (live === null) return <span className="hud">checking demo…</span>;
  if (live) {
    return (
      <a href={demo.url} target="_blank" rel="noreferrer" className="btn-lav">
        live demo ↗
      </a>
    );
  }
  return (
    <a href={`mailto:${profile.email}?subject=${encodeURIComponent(`Demo of ${name}`)}`} className="hud hover:text-lav">
      demo is off · ask me to start it
    </a>
  );
}

function Diagram({ project }) {
  const image = (
    <img
      src={project.diagram}
      alt={project.alt}
      loading="lazy"
      className="w-full rounded-[14px] ring-1 ring-transparent transition group-hover:ring-lav/60"
    />
  );
  if (!project.repo) return <div className="min-w-[640px]">{image}</div>;
  return (
    <a href={project.repo} target="_blank" rel="noreferrer" className="group block min-w-[640px]">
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
            <div className="diagram-scroll -mx-5 px-5 md:mx-0 md:px-0">
              <Diagram project={p} />
            </div>
            <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-10">
              <p className="max-w-3xl leading-relaxed text-fg/80">{p.blurb}</p>
              <div className="flex shrink-0 flex-wrap items-center gap-3 self-start md:flex-col md:items-end">
                {p.demo && <Demo name={p.name} demo={p.demo} />}
                {p.repo ? (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="btn-ghost">
                    code ↗
                  </a>
                ) : (
                  <span className="hud">private repo</span>
                )}
              </div>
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
