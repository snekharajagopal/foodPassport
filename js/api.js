const API_URL = "https://www.themealdb.com/api/json/v1/1/";

export async function getRecipes() {
  const response = await fetch(`${API_URL}search.php?s=chicken`);

  if (!response.ok) {
    throw new Error("Failed to fetch recipes");
  }

  const data = await response.json();

  return data.meals || [];
}

export async function searchRecipes(name) {
  const response = await fetch(
    `${API_URL}search.php?s=${encodeURIComponent(name)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to search recipes");
  }

  const data = await response.json();

  return data.meals || [];
}

export async function filterByIngredient(ingredient) {
  const response = await fetch(
    `${API_URL}filter.php?i=${encodeURIComponent(ingredient)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to filter recipes");
  }

  const data = await response.json();

  return data.meals || [];
}

export async function filterByCuisine(cuisine) {
  const response = await fetch(
    `${API_URL}filter.php?a=${encodeURIComponent(cuisine)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to filter recipes by cuisine");
  }

  const data = await response.json();

  return data.meals || [];
}

export async function getRecipeDetails(id) {
  const response = await fetch(`${API_URL}lookup.php?i=${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch recipe details");
  }

  const data = await response.json();

  return data.meals ? data.meals[0] : null;
}
export async function getRandomRecipe() {
  const response = await fetch(`${API_URL}random.php`);

  if (!response.ok) {
    throw new Error("Failed to fetch random recipe");
  }

  const data = await response.json();

  return data.meals ? data.meals[0] : null;
}
