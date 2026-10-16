import icons from "@content/icons.json";

const ALL = icons as Record<string, string>;
/** Inline Phosphor icon from the brand set. Decorative unless a label is given. */
export default function Icon({ name, className = "ic", label }: { name: string; className?: string; label?: string }) {
  const svg = (ALL[name] || "").replace('class="ic"', `class="${className}"`).replace('aria-hidden="true"', label ? `role="img" aria-label="${label.replace(/"/g, "&quot;")}"` : 'aria-hidden="true"');
  return <span className="icw" style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: svg }} />;
}
