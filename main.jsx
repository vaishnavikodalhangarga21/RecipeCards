import React from "react";
import ReactDOM from "react-dom/client";
import RecipeCard from "./RecipeCard";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <div>
    {/* Heading only once */}
    <h1 className="main-heading">✨ Tasty Recipes 🍴 </h1>

    <div className="cards-container">
      <RecipeCard
  className="chai-card"
  title="Masala Chai Recipe"
  prepTime="5 minutes"
  cookTime="10 minutes"
  serves="2 people"
  difficulty="Easy"
  type="Beverage"
  footer="Traditional VAISHU'S Tea™ Recipe since 1998"
  imgSrc="https://i.pinimg.com/736x/36/d6/da/36d6da7ba6aeb79d856ef605c56ab52d.jpg"
/>

      <RecipeCard
        className="modak-card"
        title="Modak"
        prepTime="20 minutes"
        cookTime="30 minutes"
        serves="6 people"
        difficulty="Medium"
        type="Dessert"
        footer="Traditional Marathi Sweet since Ganesh Chaturthi"
      />

      <RecipeCard
        className="puranpoli-card"
        title="Puran Poli"
        prepTime="30 minutes"
        cookTime="20 minutes"
        serves="4 people"
        difficulty="Medium"
        type="Dessert"
        footer="Sweet flatbread, traditional Marathi recipe"
      />

      <RecipeCard
        className="vada-pav-card"
        title="Vada Pav"
        prepTime="15 minutes"
        cookTime="15 minutes"
        serves="2 people"
        difficulty="Easy"
        type="Snack"
        footer="Famous Mumbai street food since 1960s"
      />

      <RecipeCard
  className="pavbhaji-card"
  title="Pav Bhaji"
  prepTime="15 minutes"
  cookTime="25 minutes"
  serves="4 people"
  difficulty="Medium"
  type="Street Food"
  footer="Mumbai's Favorite Delight"
/>

<RecipeCard
  className="misalpav-card"
  title="Misal Pav"
  prepTime="20 minutes"
  cookTime="30 minutes"
  serves="3 people"
  difficulty="Medium"
  type="Street Food"
  footer="Spicy Maharashtrian Special"
/>

 <RecipeCard
  className="aloo-card"
  title="Aloo Gobi"
  prepTime="10 minutes"
  cookTime="20 minutes"
  serves="3 people"
  difficulty="Easy"
  type="Main Course"
  footer="Classic North Indian Curry"
/>

<RecipeCard
  className="dal-card"
  title="Dal Tadka"
  prepTime="8 minutes"
  cookTime="18 minutes"
  serves="4 people"
  difficulty="Easy"
  type="Main Course"
  footer="Temple Style Comfort Food"
/>

<RecipeCard
  className="bhindi-card"
  title="Bhindi Masala"
  prepTime="12 minutes"
  cookTime="15 minutes"
  serves="2 people"
  difficulty="Easy"
  type="Side Dish"
  footer="Crispy & Flavorful"
/>

<RecipeCard
  className="palak-card"
  title="Palak Paneer"
  prepTime="15 minutes"
  cookTime="20 minutes"
  serves="4 people"
  difficulty="Medium"
  type="Main Course"
  footer="Healthy & Delicious"
/>

<RecipeCard
  className="pulao-card"
  title="Vegetable Pulao"
  prepTime="10 minutes"
  cookTime="20 minutes"
  serves="3 people"
  difficulty="Easy"
  type="Rice Dish"
  footer="One-Pot Family Favorite"
/>

      
      <RecipeCard
        className="sandwich-card"
        title="Veg Sandwich"
        prepTime="5 minutes"
        cookTime="0 minutes"
        serves="1 person"
        difficulty="Easy"
        type="Snack"
        footer="Quick Bite Recipe since 2022"
      />
    </div>
  </div>
);
