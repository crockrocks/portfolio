import { profile } from "../content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:justify-between md:px-8">
        <p>© {new Date().getFullYear()} {profile.name.toLowerCase()} · react + tailwind</p>
        <p>
          same palette as my{" "}
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-lav hover:underline">github profile</a>
          <span className="cursor ml-1 text-lime">▍</span>
        </p>
      </div>
    </footer>
  );
}
