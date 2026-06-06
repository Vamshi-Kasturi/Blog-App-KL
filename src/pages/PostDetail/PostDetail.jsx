import React, { useEffect, useState } from "react";
import "./PostDetail.css";
import { useParams } from "react-router-dom";
import posts from "../../posts";

function PostDetail() {
  const [currentPost, setCurrentPost] = useState([]);
  const [error, setError] = useState("")
  const { id } = useParams();
  console.log(id);
  useEffect(() => {
      const post = posts.find((item) => item.post_id === Number(id));
      if(!post){
        setError("Post Not Found");
      }
      setCurrentPost(post);
    
  }, [id]);

  if (error) {
    return (
      <div className="not-found">
        <h1>404</h1>
        <h2>Post Not Found</h2>
        <p>The post you're looking for doesn't exist.</p>
      </div>
    );
  }

  return( 
  

  <div className="postcard-body">
    <img src={currentPost.movie_img} alt="" />
    <h3 > <span className="title-span">Title : </span>{currentPost.post_title}</h3>
    <p className="director"><span>Director : </span>{currentPost.movie_director}</p>
    <p className="genre"><span>Genre : </span>{currentPost.movie_genre}</p>
    <p className="content"><span>Details : </span>{currentPost.movie_content}</p>
  </div>
  );
}

export default PostDetail;
