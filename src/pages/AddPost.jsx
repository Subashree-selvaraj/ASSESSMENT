
import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useBlog } from '../context/BlogContext';

function AddPost() {

  const { dispatch } = useBlog();
  const navigate = useNavigate();


  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({
      type: 'ADD_POST',
      payload: { id: Date.now(), title, description, image },
    });
    navigate('/'); 
  };

  
  return (
    <div>
      <h2>Add Blog Post</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}

export default AddPost;
