import { profile } from "../content";

const links = [
  ["work", "#work"],
  ["projects", "#projects"],
  ["contact", "#contact"],
];

export default function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink/85 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
          <span className="cursor h-2 w-2 rounded-full bg-[#ff4d4d]" aria-hidden="true" />
          <span className="text-fg">rec</span>
          <span className="hidden text-muted sm:inline">cam_01 / {profile.name}</span>
        </a>
        <div className="flex items-center gap-3 font-mono text-sm sm:gap-5">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-muted transition-colors hover:text-lav">
              {label}
            </a>
          ))}
          <a href={profile.resume} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-lav">
            resume
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hidden text-muted transition-colors hover:text-lav sm:inline">
            github ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
