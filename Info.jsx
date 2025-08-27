import React from "react";

export default function Info({ serves, difficulty, type }) {
  return (
    <section className="recipe-details">
      <p>Serves: {serves}</p>
      <p>Difficulty: {difficulty}</p>
      <p>Type: {type}</p>
    </section>
  );
}
