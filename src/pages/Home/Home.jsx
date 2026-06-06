import React from "react";
import posts from "../../posts";
import "./Home.css";
import PostCard from "../../Components/PostCard/PostCard";
PostCard;

function Home() {
  return (
    <div className="post-cards">
      {posts.map((post) => (
        <PostCard
          key={post.post_id}
          id={post.post_id}
          img={post.movie_img}
          title={post.post_title}
        />
      ))}
    </div>
  );
}

export default Home;
