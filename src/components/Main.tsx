import { useState } from "react";

const Main = () => {
  const [ingredients, setIngredients] = useState<string[]>([
    "Chicken breasts",
    "Most of the main spices",
    "Olive oil",
    "Heavy cream",
    "Chicken broth",
    "Parmesan cheese",
    "Spinach",
  ]);
  const [recipeShown, setRecipeShown] = useState<boolean>(false);

  const addIngredient = (formData: FormData) => {
    const newIngredient = formData.get("ingredient")?.toString().trim();

    setIngredients((prevIngredients) =>
      newIngredient ? [...prevIngredients, newIngredient] : prevIngredients,
    );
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

      {ingredients.length > 0 && (
        <div>
          <h2 className="mb-5 text-xl font-medium">Ingredient on hand:</h2>
          <ul className="list-inside list-disc space-y-3">
            {ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
      )}

      {ingredients.length > 0 && (
        <div className="flex flex-col justify-between gap-5 rounded-lg bg-gray-200 px-8 py-5 sm:flex-row">
          <div>
            <h3 className="mb-2 text-lg font-semibold">Ready for a recipe?</h3>
            <p>Generate a recipe from your list of ingredients.</p>
          </div>
          <button
            className="rounded-lg bg-amber-600 p-3 text-white"
            onClick={() => setRecipeShown((prev) => !prev)}
          >
            Get a recipe
          </button>
        </div>
      )}

      {recipeShown && (
        <div className="space-y-10">
          <h2 className="mb-5 text-xl font-medium">Suggested recipe:</h2>
          <p>Some paragraph</p>

          <div>
            <h3 className="mt-5 mb-3 text-lg font-semibold">Ingredients:</h3>
            <ul className="list-inside list-disc space-y-2">
              <li>Ingredient 1</li>
              <li>Ingredient 2</li>
              <li>Ingredient 3</li>
            </ul>
          </div>

          <div>
            <h3 className="mt-5 mb-3 text-lg font-semibold">Instructions:</h3>
            <ul className="list-inside list-disc space-y-2">
              <li>Ingredient 1</li>
              <li>Ingredient 2</li>
              <li>Ingredient 3</li>
            </ul>
          </div>
        </div>
      )}
    </main>
  );
};

export default Main;
