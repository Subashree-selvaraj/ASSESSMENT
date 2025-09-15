import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { useBlog } from '../context/BlogContext';

const PostDetail = () => {
  const { id } = useParams();
  const { state } = useBlog();
  const navigate = useNavigate();

  const post = state.posts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div>
        <h2>Post not found</h2>
        <button onClick={() => navigate('/')}>Go Back</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>{post.title}</h1>
      {post.imageUrl && <img src={post.imageUrl} alt={post.title} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }} />}
      <p>{post.description}</p>
      <button onClick={() => navigate('/')}>Back to Home</button>
    </div>
  );
};

export default PostDetail;
