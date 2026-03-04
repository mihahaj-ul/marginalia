import { useState, useEffect } from "react";
import PostCard from "./PostCard";
import CategoryPill from "../UI/CategoryPill";
import Pagination from "../UI/Pagination";

const POSTS_PER_PAGE = 4;
const CATEGORIES = ["All", "Craft", "Design", "Productivity", "Ideas"];

export default function PostGrid({ posts }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered =
    activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory);

  const totalPages = Math.ceil((filtered.length - 1) / POSTS_PER_PAGE);
  const featuredPost = currentPage === 1 ? filtered[0] : null;
  const listPosts =
    currentPage === 1
      ? filtered.slice(1, 1 + POSTS_PER_PAGE)
      : filtered.slice(1 + (currentPage - 1) * POSTS_PER_PAGE, 1 + currentPage * POSTS_PER_PAGE);

  useEffect(() => { setCurrentPage(1); }, [activeCategory]);

  return (
    <div>
      {/* Category pills */}
      <div
        className="cat-scroll flex gap-2 mb-8 sm:mb-10 sm:flex-wrap sm:justify-center"
        style={{ overflowX: "auto", paddingBottom: "4px", WebkitOverflowScrolling: "touch" }}
      >
        {CATEGORIES.map((cat) => (
          <CategoryPill
            key={cat}
            label={cat}
            active={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
          />
        ))}
      </div>

      {/* Featured post */}
      {featuredPost && <PostCard post={featuredPost} featured />}

      {/* Post grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {listPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}