import React from "react";
import Headder from "./components/Headder";
import Info from "./components/Info";
import Footer from "./components/Footer";
import "./index.css";

export default function RecipeCard(props) {
  return (
    <div className={`container ${props.className || ""}`}>
      <div className="top-section">
        {/* Recipe Image */}
        <div className="image-container">
          <img src={props.imgSrc} alt={props.title} className="recipe-image" />
        </div>

        {/* Recipe Info */}
        <div className="recipe-info">
          <Headder 
            title={props.title} 
            prepTime={props.prepTime} 
            cookTime={props.cookTime} 
          />
          <Info 
            serves={props.serves} 
            difficulty={props.difficulty} 
            type={props.type} 
          />
        </div>
      </div>

      {/* Footer */}
      <Footer footer={props.footer} />
    </div>
  );
}
