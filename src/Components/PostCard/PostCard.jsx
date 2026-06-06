import React from "react";
import { Link } from "react-router-dom";
import './PostCard.css'

function PostCard(props) {
  return (
    <div className="post-card">
      <Link to={`/post/${props.id}`}>
        {" "}
        <img src={props.img} alt="" />
        <h4 className="title"> {props.title} </h4>
      </Link>
    </div>
  );
}

export default PostCard;
