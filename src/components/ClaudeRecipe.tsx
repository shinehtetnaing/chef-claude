const ClaudeRecipe = () => {
  return (
    <section className="space-y-10">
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
    </section>
  );
};

export default ClaudeRecipe;
