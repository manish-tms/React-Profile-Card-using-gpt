// ThemeToggle.jsx
import React, { useState } from "react";

const ThemeToggle = () => {
  const [dark, setDark] = useState(false);

  return (
    <button onClick={() => setDark(!dark)}>
      {dark ? "Switch to Light" : "Switch to Dark"}
    </button>
  );
};

export default ThemeToggle;
