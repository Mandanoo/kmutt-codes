import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { recipes } from "../data/recipes";

function RecipeDetailPage() {
  const { id } = useParams();

  const recipeId = Number(id);
  const recipe = recipes.find((item) => item.id === recipeId);

  return (
    <div className="page">
      <Navbar />

      <Link to="/recipes" className="back-link">
        Back to Recipes
      </Link>

      {!recipe ? (
        <div>
          <h2>Recipe not found</h2>
        </div>
      ) : (
        <div className="recipe-card">
          <h1>{recipe.title}</h1>
          <p>Category: {recipe.category}</p>
          <p>Duration: {recipe.duration} minutes</p>
        </div>
      )}
    </div>
  );
}

export default RecipeDetailPage;
