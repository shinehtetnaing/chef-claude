const IngredientsList = ({ ingredients }: { ingredients: string[] }) => {
  return (
    <section>
      <h2 className="mb-5 text-xl font-medium">Ingredient on hand:</h2>
      <ul className="list-inside list-disc space-y-3 capitalize">
        {ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>
    </section>
  );
};

export default IngredientsList;
