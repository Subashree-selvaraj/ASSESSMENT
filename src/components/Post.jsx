import React from "react";

const Post = React.memo(({ post }) => {
  return (
    <div className="post-card">
      <img src={post.image} alt={post.title} className="post-image" />
      <h3>{post.title}</h3>
      <p>{post.description}</p>
    </div>
  );
});

export default Post;
