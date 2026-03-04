import { useState } from "react";
import { useRouter } from "next/router";

export default function PostCard({ post, featured = false }) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);

  function handleClick() {
    router.push(`/post/${post.slug}`);
  }

  if (featured) {
    return (
      <article
        className="relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer mb-8"
        style={{
          height: "clamp(280px, 55vw, 480px)",
          boxShadow: hovered
            ? "0 20px 60px rgba(90,60,20,0.18)"
            : "0 8px 32px rgba(90,60,20,0.10)",
          transition: "box-shadow 0.4s ease",
        }}
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={post.cover}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? "scale(1.03)" : "scale(1)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(15,8,0,0.92) 0%, rgba(15,8,0,0.5) 55%, transparent 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 md:p-10">
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
            <span
              className="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-medium uppercase tracking-widest"
              style={{
                background: "rgba(196,162,101,0.25)",
                color: "#C4A265",
                border: "1px solid rgba(196,162,101,0.3)",
              }}
            >
              Featured
            </span>
            <span className="text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.5)" }}>
              {post.category}
            </span>
          </div>
          <h2
            className="font-bold mb-2 sm:mb-3 leading-tight"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: "#FCF8F0",
              fontSize: "clamp(1.3rem, 4vw, 2.25rem)",
            }}
          >
            {post.title}
          </h2>
          <p
            className="hidden sm:block mb-4 leading-relaxed max-w-2xl"
            style={{
              color: "rgba(255,255,255,0.7)",
              fontFamily: "'Crimson Text', Georgia, serif",
              fontSize: "1.05rem",
            }}
          >
            {post.excerpt}
          </p>
          <div className="flex items-center gap-3 text-xs sm:text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="cursor-pointer rounded-xl overflow-hidden"
      style={{
        background: "#FEFCF7",
        border: "1px solid rgba(196,162,101,0.15)",
        boxShadow: hovered
          ? "0 12px 40px rgba(90,60,20,0.12)"
          : "0 2px 12px rgba(90,60,20,0.05)",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        transition: "all 0.3s ease",
      }}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="overflow-hidden" style={{ height: "clamp(160px, 30vw, 220px)" }}>
        <img
          src={post.cover}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
        />
      </div>
      <div className="p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <span className="text-xs uppercase tracking-widest font-medium" style={{ color: "#C4A265" }}>
            {post.category}
          </span>
          <span style={{ color: "rgba(196,162,101,0.4)" }}>·</span>
          <span className="text-xs" style={{ color: "#9c8470" }}>{post.readTime}</span>
        </div>
        <h2
          className="font-bold mb-2 leading-snug"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: "#1a1007",
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
          }}
        >
          {post.title}
        </h2>
        <p
          className="line-clamp-3 leading-relaxed mb-4"
          style={{
            color: "#7a6650",
            fontFamily: "'Crimson Text', Georgia, serif",
            fontSize: "clamp(0.9rem, 2vw, 1rem)",
          }}
        >
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: "#9c8470" }}>{post.date}</span>
          <span className="text-sm font-medium" style={{ color: "#C4A265", fontFamily: "'Crimson Text', Georgia, serif" }}>
            Read →
          </span>
        </div>
      </div>
    </article>
  );
}