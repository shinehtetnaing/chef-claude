const Main = () => {
  return (
    <main className="space-y-10 bg-white px-5 py-14 sm:px-10">
      <form className="flex gap-3">
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add ingredient"
          className="w-sm rounded-sm px-4 py-2 shadow outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-gray-600"
        />
        <button className="rounded-sm bg-black px-8 py-2 text-sm text-white">
          + Add ingredient
        </button>
      </form>

      <div>
        <h2 className="mb-5 text-xl font-medium">Ingredient on hand:</h2>
        <ul className="list-inside list-disc space-y-3">
          <li>Chicken breasts</li>
          <li>Most of the main spices</li>
          <li>Olive oil</li>
          <li>Heavy cream</li>
          <li>Chicken broth</li>
          <li>Parmesan cheese</li>
          <li>Spinach</li>
        </ul>
      </div>

      <div className="flex flex-col justify-between gap-5 rounded-lg bg-gray-200 px-8 py-5 sm:flex-row">
        <div>
          <h3 className="mb-2 text-lg font-semibold">Ready for a recipe?</h3>
          <p>Generate a recipe from your list of ingredients.</p>
        </div>
        <button className="rounded-lg bg-amber-600 p-3 text-white">
          Get a recipe
        </button>
      </div>
    </main>
  );
};

export default Main;
