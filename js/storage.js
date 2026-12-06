const FAVORITES_KEY = "foodPassportFavorites";

export function getFavorites() {
  const favorites = localStorage.getItem(FAVORITES_KEY);

  return favorites ? JSON.parse(favorites) : [];
}

export function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

const PERSONAL_RECIPES_KEY = "foodPassportPersonalRecipes";

export function getPersonalRecipes() {
  const recipes = localStorage.getItem(PERSONAL_RECIPES_KEY);

  return recipes ? JSON.parse(recipes) : [];
}

export function savePersonalRecipes(recipes) {
  localStorage.setItem(PERSONAL_RECIPES_KEY, JSON.stringify(recipes));
}
