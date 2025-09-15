import React, { useState, useMemo, useCallback } from "react";
import { usePosts } from "../context/PostsContext";
import Post from "./Post";
import Pagination from "./Pagination";

const PAGE_SIZE = 4;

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

export default Home;
