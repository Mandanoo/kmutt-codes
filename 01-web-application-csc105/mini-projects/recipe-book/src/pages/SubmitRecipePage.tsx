import { useState } from "react";
import Navbar from "../components/Navbar";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Schema for submit form validation
const recipeSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  category: z.enum(["breakfast", "lunch", "dinner", "dessert"], {
    error: "Please select a valid category",
  }),
  duration: z.coerce
    .number()
    .min(1, "Must be at least 1 minute")
    .max(300, "Must be at most 300 minutes"),
  description: z.string().min(20, "Description must be at least 20 characters"),
});

type RecipeFormData = z.infer<typeof recipeSchema>;
type RecipeFormInput = z.input<typeof recipeSchema>;

function SubmitRecipePage() {
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RecipeFormInput, undefined, RecipeFormData>({
    resolver: zodResolver(recipeSchema),
  });

  const onSubmit = (data: RecipeFormData) => {
    console.log("Submitted recipe:", data);
    setSuccessMessage("Recipe submitted successfully.");
  };

  const handleReset = () => {
    reset();
    setSuccessMessage("");
  };

  return (
    <div className="page">
      <Navbar />

      <h1>Submit Recipe</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="form">
        <label htmlFor="title">Title</label>
        <input id="title" type="text" {...register("title")} />
        {errors.title && <p className="error-text">{errors.title.message}</p>}

        <label htmlFor="category">Category</label>
        <select id="category" defaultValue="" {...register("category")}>
          <option value="" disabled>
            Select a category
          </option>
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
          <option value="dessert">Dessert</option>
        </select>
        {errors.category && <p className="error-text">{errors.category.message}</p>}

        <label htmlFor="duration">Duration</label>
        <input id="duration" type="number" {...register("duration")} />
        {errors.duration && <p className="error-text">{errors.duration.message}</p>}

        <label htmlFor="description">Description</label>
        <textarea id="description" rows={5} {...register("description")} />
        {errors.description && (
          <p className="error-text">{errors.description.message}</p>
        )}

        <div className="button-row">
          <button type="submit" className="form-button submit-button">
            Submit
          </button>
          <button type="button" className="form-button reset-button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {successMessage && <p className="success-text">{successMessage}</p>}
    </div>
  );
}

export default SubmitRecipePage;
