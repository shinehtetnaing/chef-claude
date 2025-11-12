import Markdown from "react-markdown";

const ClaudeRecipe = ({ recipe }: { recipe: string }) => {
  return (
    <section className="generated-recipe space-y-5" aria-live="polite">
      <h2 className="text-xl font-black">Chef Claude Recommends:</h2>
      <Markdown>{recipe}</Markdown>
    </section>
  );
};

export default ClaudeRecipe;
