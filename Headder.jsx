import React from "react";

export default function Headder({ title, prepTime, cookTime }) {
  return (
    <header className="recipe-header">
      <h2>{title}</h2>
      <p>Prep Time: {prepTime} | Cook Time: {cookTime}</p>
    </header>
  );
}
