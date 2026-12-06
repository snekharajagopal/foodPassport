export function validateRecipeForm(name, category, ingredients, instructions) {
  if (name.trim() === "") {
    return "Please enter a recipe name.";
  }

  if (category.trim() === "") {
    return "Please enter a cuisine or category.";
  }

  if (ingredients.trim() === "") {
    return "Please enter the ingredients.";
  }

  if (instructions.trim() === "") {
    return "Please enter the instructions.";
  }

  return "";
}
