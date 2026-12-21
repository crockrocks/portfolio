// Camera-viewfinder corner brackets around any block, as on the GitHub README frame.
const corners = [
  "left-0 top-0 border-l border-t",
  "right-0 top-0 border-r border-t",
  "left-0 bottom-0 border-l border-b",
  "right-0 bottom-0 border-r border-b",
];

export default function Viewfinder({ children, className = "", color = "border-frame" }) {
  return (
    <div className={`relative ${className}`}>
      {corners.map((c) => (
        <span key={c} aria-hidden="true" className={`pointer-events-none absolute h-4 w-4 ${color} ${c}`} />
      ))}
      {children}
    </div>
  );
}
