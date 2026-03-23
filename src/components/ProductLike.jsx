// ============================================================
//  FILE: src/components/ProductLike.jsx
//  Assignment #5 – Task 4, 5
// ============================================================

import { useState } from "react";
import "../styles/ProductLike.css";

export default function ProductLike({ product }) {
  // Task 4: useState hook – each component has its OWN like counter (Task 5)
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  // Task 4: Functional state update – increase likes by 1
  const handleLike = () => {
    setLikes((prevLikes) => prevLikes + 1);
    setLiked(true);
  };

  const handleUnlike = () => {
    setLikes((prevLikes) => (prevLikes > 0 ? prevLikes - 1 : 0));
    setLiked(false);
  };

  return (
    <div className="like-container">
      {/* Facebook Post Header: Name + Category */}
      <div className="product-card-header">
        <div className="product-avatar">
          <img
            src={product.image}
            alt={product.name}
            className="product-avatar-img"
          />
        </div>
        <div className="product-info">
          <span className="product-username">{product.name}</span>
          <span className="product-category">{product.category}</span>
        </div>
        <span className="product-badge">#{product.id}</span>
      </div>

      {/* Facebook Post Body: Description first, then Image */}
      <div className="product-post-body">
        <p className="product-description">{product.description}</p>
      </div>

      <div className="product-image-area">
        <img
          src={product.image}
          alt={product.name}
          className="product-real-image"
        />
      </div>

      <div className="like-reactions-bar">
        <div className="like-reaction-display">
          {likes > 0 ? (
            <>
              <span className="reaction-emoji">👍</span>
              <span className="like-count">
                {likes} {likes === 1 ? "person" : "people"} liked this
              </span>
            </>
          ) : (
            <span className="like-count no-likes">Be the first to like this</span>
          )}
        </div>
      </div>

      <div className="card-divider" />

      <div className="like-actions-row">
        <button
          className={`like-button ${liked ? "liked" : ""}`}
          onClick={liked ? handleUnlike : handleLike}
        >
          <span className="like-icon">👍</span>
          <span className="like-label">{liked ? "Liked" : "Like"}</span>
        </button>
        <button className="action-button">
          <span>💬</span>
          <span>Comment</span>
        </button>
        <button className="action-button">
          <span>↗️</span>
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}
