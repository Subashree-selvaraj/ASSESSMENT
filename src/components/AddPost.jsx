import React, { useState } from "react";
import { useNavigate } from "react-router";
import { usePosts } from "../context/PostsContext";

function AddPost() {
  const { dispatch } = usePosts();
  const navigate = useNavigate();

  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!image || !title || !description) {
      alert("All fields are required!");
      return;
    }
    dispatch({
      type: "ADD_POST",
      payload: { image, title, description },
    });
    navigate("/");
  };

  return (
    <div className="container form-container">
      <h2>Add a New Post</h2>
      <form onSubmit={handleSubmit} className="post-form">
        <label>
          Image URL:
          <input
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="Enter image URL"
            required
          />
        </label>
        <label>
          Title:
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter title"
            required
          />
        </label>
        <label>
          Description:
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
            required
          />
        </label>
        <button type="submit" className="post-button">
          Post
        </button>
      </form>
    </div>
  );
}

export default AddPost;
