import React, { useState } from "react";
import "../styles/PortfolioCard.css";
import ProfileImage from "./ProfileImage";
import SkillsList from "./SkillsList";
import LikeButton from "./LikeButton";
import AlertButton from "./AlertButton";

const PortfolioCard = ({ name, title, bio, skills = [] }) => {
  const [theme, setTheme] = useState("light");

  return (
    <div className={`card ${theme}`}>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
      <ProfileImage />
      <h2>{name}</h2>
      <h4>{title}</h4>
      <p>{bio}</p>
      <SkillsList skills={skills} />
      <LikeButton />
      <AlertButton />
    </div>
  );
};

export default PortfolioCard;
