// LikeButton.jsx
import React, { useState } from "react";

const LikeButton = () => {
  const [likes, setLikes] = useState(128);

  return (
    <div>
      <button onClick={() => setLikes(likes + 1)}>❤️ Like</button>
      <span>{likes}</span>
    </div>
  );
};

export default LikeButton;
