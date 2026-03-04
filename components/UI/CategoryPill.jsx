export default function CategoryPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-1.5 rounded-full text-sm transition-all duration-200 whitespace-nowrap"
      style={{
        fontFamily: "'Crimson Text', Georgia, serif",
        fontSize: "0.95rem",
        background: active ? "#1a1007" : "transparent",
        color: active ? "#FCF8F0" : "#5c4a32",
        border: `1px solid ${active ? "#1a1007" : "rgba(196,162,101,0.4)"}`,
        letterSpacing: "0.02em",
      }}
    >
      {label}
    </button>
  );
}