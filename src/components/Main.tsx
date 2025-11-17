import { useEffect, useRef, useState } from "react";
import { getRecipe } from "../ai";
import ClaudeRecipe from "./ClaudeRecipe";
import IngredientsList from "./IngredientsList";

const Main = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [recipe, setRecipe] = useState<string>("");
  const recipeSection = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (recipe && recipeSection.current) {
      recipeSection.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [recipe]);

  const addIngredient = (formData: FormData) => {
    const newIngredient = formData.get("ingredient")?.toString().trim();

    setIngredients((prevIngredients) =>
      newIngredient ? [...prevIngredients, newIngredient] : prevIngredients,
    );
  };

  const getRecipeFromAI = async () => {
    const recipeMarkdown = await getRecipe(ingredients);
    setRecipe(recipeMarkdown || "Sorry, I couldn't generate a recipe.");
  };

  return (
    <main className="space-y-10 bg-white px-5 py-14 sm:px-10">
      <form className="flex gap-3" action={addIngredient}>
        <input
          type="text"
          name="ingredient"
          placeholder="e.g. oregano"
          aria-label="Add ingredient"
          className="w-sm rounded-sm px-4 py-2 shadow outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-gray-600"
        />
        <button
          className="rounded-sm bg-black px-8 py-2 text-sm text-white"
          type="submit"
        >
          + Add ingredient
        </button>
      </form>

      {ingredients.length > 0 && <IngredientsList ingredients={ingredients} />}

      {ingredients.length > 3 && (
        <div
          ref={recipeSection}
          className="flex flex-col justify-between gap-5 rounded-lg bg-gray-200 px-8 py-5 sm:flex-row"
        >
          <div>
            <h3 className="mb-2 text-lg font-semibold">Ready for a recipe?</h3>
            <p>Generate a recipe from your list of ingredients.</p>
          </div>
          <button
            className="rounded-lg bg-amber-600 p-3 text-white"
            onClick={getRecipeFromAI}
          >
            Get a recipe
          </button>
        </div>
      )}

      {recipe && <ClaudeRecipe recipe={recipe} />}
    </main>
  );
};

export default Main;
