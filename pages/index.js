import Head from "next/head";
import Header from "../components/Layout/Header";
import PostGrid from "../components/Blog/PostGrid";
import POSTS from "../data/posts";

export default function HomePage() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Marginalia — A Journal of Ideas</title>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div style={{ fontFamily: "'Crimson Text', Georgia, serif" }}>
        <Header />

        {/* Hero */}
        <div
          className="pt-24 sm:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 text-center"
          style={{ background: "linear-gradient(180deg, #F5EDD8 0%, #FCF8F0 100%)" }}
        >
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "#C4A265", letterSpacing: "0.2em" }}>
            A Journal of Ideas
          </p>
          <h1
            className="font-bold mb-3"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: "#1a1007",
              letterSpacing: "-0.02em",
              fontSize: "clamp(2.5rem, 10vw, 4rem)",
            }}
          >
            Marginalia
          </h1>
          <p
            className="max-w-lg mx-auto px-4"
            style={{ color: "#7a6650", fontFamily: "'Crimson Text', Georgia, serif", fontSize: "clamp(1rem, 3vw, 1.15rem)" }}
          >
            Long-form essays on craft, ideas, design, and the examined life.
          </p>
        </div>

        {/* Posts */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 sm:pb-24">
          <PostGrid posts={POSTS} />
        </main>
      </div>
    </>
  );
}