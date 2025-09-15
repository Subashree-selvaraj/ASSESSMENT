import React, { createContext, useReducer, useContext } from "react";

const PostsContext = createContext();

const initialState = {
  posts: []
};

function postsReducer(state, action) {
  switch (action.type) {
    case "ADD_POST":
      return { posts: [...state.posts, action.payload] };
    default:
      return state;
  }
}

export const PostsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  return (
    <PostsContext.Provider value={{ state, dispatch }}>
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => useContext(PostsContext);
