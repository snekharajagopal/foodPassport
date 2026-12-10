export function validateRecipeForm(name, category, ingredients, instructions) {
  if (name.trim() === "") {
    return "Please enter a recipe name.";
  }

  if (name.trim().length < 3) {
    return "Recipe name must contain at least 3 characters.";
  }

  if (category.trim() === "") {
    return "Please enter a cuisine or category.";
  }

  if (category.trim().length < 2) {
    return "Category must contain at least 2 characters.";
  }

  if (ingredients.trim() === "") {
    return "Please enter the ingredients.";
  }

  if (ingredients.trim().length < 5) {
    return "Please enter more details about the ingredients.";
  }

  if (instructions.trim() === "") {
    return "Please enter the instructions.";
  }

  if (instructions.trim().length < 10) {
    return "Instructions must contain at least 10 characters.";
  }

  return "";
}
