import React from "react";
import PortfolioCard from "./Components/PortfolioCard";

function App() {
  return (
    <div>
      <PortfolioCard
        name="TuteDude"
        title="Product Designer & Frontend Engineer"
        bio="I design and build calm, focused product experiences..."
        skills={[
          "Design Systems",
          "React",
          "TypeScript",
          "Figma",
          "Prototyping",
          "Accessibility"
        ]}
      />
    </div>
  );
}

export default App;
