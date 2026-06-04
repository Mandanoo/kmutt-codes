import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { recipes } from "../data/recipes";

const filterCategories = ["all", "breakfast", "lunch", "dinner", "dessert"] as const;

function RecipesPage() {
    const [selected, setSelected] = useState<string>("all");
    const getFilterButtonClass = (category: string) =>
        selected === category ? "filter-button active-filter" : "filter-button";

    const filteredRecipes =
      selected === "all"
        ? recipes
        : recipes.filter((recipe) => recipe.category === selected);


    return (
        <div className="page">
            <Navbar />
            <h1>All Recipes</h1>

            <div className="filter-row">
                {filterCategories.map((category) => (
                    <button
                        key={category}
                        className={getFilterButtonClass(category)}
                        onClick={() => setSelected(category)}
                    >
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                ))}
            </div>

            <div className="recipe-list">
                {filteredRecipes.map((recipe) => (
                    <div key={recipe.id} className="recipe-card">
                        <h3>
                            <Link to={`/recipe/${recipe.id}`}>{recipe.title}</Link>
                        </h3>
                        <p>Category: {recipe.category}</p>
                        <p>Duration: {recipe.duration} minutes</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default RecipesPage;
