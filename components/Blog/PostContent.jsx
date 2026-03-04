let _key = 0;
const k = () => String(_key++);

function parseInline(text) {
  const parts = [];
  const re = /(\*\*(.+?)\*\*)|(\*(.+?)\*)|(`.+?`)|(_(.+?)_)/g;
  let last = 0, m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<strong key={k()}>{m[2]}</strong>);
    else if (m[3]) parts.push(<em key={k()}>{m[4]}</em>);
    else if (m[5])
      parts.push(
        <code key={k()} className="px-1.5 py-0.5 rounded text-sm"
          style={{ background: "rgba(139,115,85,0.12)", color: "#8B7355", fontFamily: "monospace" }}>
          {m[5].slice(1, -1)}
        </code>
      );
    else if (m[6]) parts.push(<em key={k()}>{m[7]}</em>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function renderMarkdown(md) {
  _key = 0;
  const lines = md.trim().split("\n");
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={k()} className="text-2xl font-bold mt-12 mb-4"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#1a1007" }}>
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={k()} className="text-xl font-bold mt-8 mb-3"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#1a1007" }}>
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={k()} className="my-8 pl-6 border-l-4 italic text-lg"
          style={{ borderColor: "#C4A265", color: "#5c4a32", fontFamily: "'Playfair Display', Georgia, serif" }}>
          {parseInline(line.slice(2))}
        </blockquote>
      );
    } else if (/^[-*] /.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) {
        items.push(<li key={k()} className="mb-2">{parseInline(lines[i].slice(2))}</li>);
        i++;
      }
      elements.push(
        <ul key={k()} className="my-5 ml-6 space-y-1 list-disc" style={{ color: "#3d2e1e" }}>
          {items}
        </ul>
      );
      continue;
    } else if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(<li key={k()} className="mb-2">{parseInline(lines[i].replace(/^\d+\. /, ""))}</li>);
        i++;
      }
      elements.push(
        <ol key={k()} className="my-5 ml-6 space-y-1 list-decimal" style={{ color: "#3d2e1e" }}>
          {items}
        </ol>
      );
      continue;
    } else {
      elements.push(
        <p key={k()} className="mb-5 leading-relaxed" style={{ color: "#3d2e1e", fontSize: "1.075rem" }}>
          {parseInline(line)}
        </p>
      );
    }
    i++;
  }
  return elements;
}

export default function PostContent({ content }) {
  return (
    <div style={{ fontSize: "clamp(0.95rem, 2.5vw, 1.075rem)" }}>
      {renderMarkdown(content)}
    </div>
  );
}