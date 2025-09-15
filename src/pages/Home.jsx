
import React, { useState, useMemo, useCallback } from "react";
import { usePosts } from "./PostsContext";

const PAGE_SIZE = 4;

const Post = React.memo(({ post }) => {
  return (
    <div className="post-card">
      <img src={post.image} alt={post.title} className="post-image" />
      <h3>{post.title}</h3>
      <p>{post.description}</p>
    </div>
  );
});

function Home() {
  const { state } = usePosts();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = useMemo(() => Math.ceil(state.posts.length / PAGE_SIZE), [state.posts.length]);

  const currentPosts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return state.posts.slice(start, start + PAGE_SIZE);
  }, [currentPage, state.posts]);

  const goToPage = useCallback((pageNum) => {
    setCurrentPage(pageNum);
  }, []);

  return (
    <div className="container">
      <h2>All Posts</h2>
      <div className="posts-grid">
        {currentPosts.length === 0 ? (
          <p>No posts available. Click "Add Post +" to create one.</p>
        ) : (
          currentPosts.map((post, index) => <Post key={index} post={post} />)
        )}
      </div>
      <Pagination currentPage={currentPage} totalPages={totalPages} onChange={goToPage} />
    </div>
  );
}

// Pagination Component
function Pagination({ currentPage, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      {pages.map((num) => (
        <button
          key={num}
          className={num === currentPage ? "page-button active" : "page-button"}
          onClick={() => onChange(num)}
        >
          {num}
        </button>
      ))}
    </div>
  );
}

export default Home;
