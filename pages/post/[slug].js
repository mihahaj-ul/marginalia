import Head from "next/head";
import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/router";
import Header from "../../components/Layout/Header";
import PostCard from "../../components/Blog/PostCard";
import PostContent from "../../components/Blog/PostContent";
import POSTS from "../../data/posts";

export default function PostPage({ post, relatedPosts }) {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handler = () => {
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setProgress(Math.min(100, pct));
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, [post.slug]);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{post.title} — Marginalia</title>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div style={{ fontFamily: "'Crimson Text', Georgia, serif", background: "#FCF8F0", minHeight: "100vh" }}>
        {/* Reading progress bar */}
        <div className="fixed top-0 left-0 right-0 z-[60] h-0.5" style={{ background: "rgba(196,162,101,0.15)" }}>
          <div
            className="h-full transition-all duration-100"
            style={{ width: `${progress}%`, background: "linear-gradient(to right, #C4A265, #8B6914)" }}
          />
        </div>

        <Header />

        {/* Hero image */}
        <div className="relative pt-14 sm:pt-16" style={{ height: "clamp(220px, 45vw, 480px)", overflow: "hidden" }}>
          <img src={post.cover} alt={post.title} className="w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(15,8,0,0.3) 0%, rgba(252,248,240,1) 100%)" }}
          />
        </div>

        {/* Article */}
        <article className="max-w-2xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 -mt-16 sm:-mt-20 relative">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 mb-6 sm:mb-8 text-sm transition-opacity hover:opacity-60"
            style={{ color: "#9c8470", fontFamily: "'Crimson Text', Georgia, serif", minHeight: "44px" }}
          >
            ← All Essays
          </button>

          <div className="flex items-center flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-5">
            <span
              className="px-3 py-1 rounded-full text-xs uppercase tracking-widest"
              style={{ background: "rgba(196,162,101,0.15)", color: "#8B6914" }}
            >
              {post.category}
            </span>
            <span className="text-xs" style={{ color: "#9c8470" }}>{post.readTime}</span>
          </div>

          <h1
            className="font-bold mb-3 sm:mb-4 leading-tight"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: "#1a1007",
              letterSpacing: "-0.02em",
              fontSize: "clamp(1.75rem, 6vw, 3rem)",
            }}
          >
            {post.title}
          </h1>
          <p
            className="mb-5 sm:mb-6 leading-relaxed"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: "#7a6650",
              fontStyle: "italic",
              fontSize: "clamp(1rem, 3vw, 1.2rem)",
            }}
          >
            {post.subtitle}
          </p>

          <div
            className="pb-6 sm:pb-8 mb-8 sm:mb-10"
            style={{ borderBottom: "1px solid rgba(196,162,101,0.25)" }}
          >
            <span className="text-sm" style={{ color: "#9c8470", fontFamily: "'Crimson Text', Georgia, serif" }}>
              {post.date}
            </span>
          </div>

          <div ref={scrollRef}>
            <PostContent content={post.content} />
          </div>

          <div className="mt-12 sm:mt-16 mb-10 flex items-center gap-4">
            <div className="flex-1 h-px" style={{ background: "rgba(196,162,101,0.25)" }} />
            <span style={{ color: "rgba(196,162,101,0.5)" }}>✦</span>
            <div className="flex-1 h-px" style={{ background: "rgba(196,162,101,0.25)" }} />
          </div>
        </article>

        {/* Continue Reading */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
          <h3
            className="font-bold mb-6 sm:mb-8 text-center"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: "#1a1007",
              fontSize: "clamp(1.25rem, 4vw, 1.5rem)",
            }}
          >
            Continue Reading
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {relatedPosts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

// Next.js static generation
export async function getStaticPaths() {
  return {
    paths: POSTS.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = POSTS.find((p) => p.slug === params.slug);
  const relatedPosts = POSTS.filter((p) => p.slug !== params.slug).slice(0, 3);
  return { props: { post, relatedPosts } };
}