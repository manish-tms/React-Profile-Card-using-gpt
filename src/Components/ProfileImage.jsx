// ProfileImage.jsx
import React, { useState } from "react";
import "../styles/PortfolioCard.css";


const images = ["img1.png", "img2.png", "img3.png", "img4.png"];

const ProfileImage = () => {
  const [index, setIndex] = useState(0);

  const nextImage = () => setIndex((index + 1) % images.length);
  const prevImage = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <div>
      <img src={images[index]} alt="Profile" />
      <button onClick={prevImage}>◀</button>
      <button onClick={nextImage}>▶</button>
    </div>
  );
};

export default ProfileImage;
