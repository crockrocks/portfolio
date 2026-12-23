import { profile } from "../content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-8 font-mono text-xs text-muted md:px-8">
        <p>
          © {new Date().getFullYear()} · made with love by {profile.name.toLowerCase()}
          <span className="cursor ml-1 text-lime">▍</span>
        </p>
      </div>
    </footer>
  );
}
