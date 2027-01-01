type MarkupProps = { html: string; className?: string };
/** Renders trusted static fragments from the supplied UI-only HTML source. */
export default function Markup({ html, className = "markup-fragment" }: MarkupProps) { return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />; }
