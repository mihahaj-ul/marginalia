export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-16 flex-wrap">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
        style={{
          border: "1px solid rgba(196,162,101,0.3)",
          color: currentPage === 1 ? "rgba(196,162,101,0.3)" : "#5c4a32",
          cursor: currentPage === 1 ? "not-allowed" : "pointer",
          background: "transparent",
        }}
      >
        ←
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all duration-200"
          style={{
            background: page === currentPage ? "#1a1007" : "transparent",
            color: page === currentPage ? "#FCF8F0" : "#5c4a32",
            border: `1px solid ${page === currentPage ? "#1a1007" : "rgba(196,162,101,0.3)"}`,
            fontFamily: "'Crimson Text', Georgia, serif",
          }}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
        style={{
          border: "1px solid rgba(196,162,101,0.3)",
          color: currentPage === totalPages ? "rgba(196,162,101,0.3)" : "#5c4a32",
          cursor: currentPage === totalPages ? "not-allowed" : "pointer",
          background: "transparent",
        }}
      >
        →
      </button>
    </div>
  );
}