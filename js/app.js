import { getRecipes, searchRecipes, filterByIngredient } from "./api.js";

import {
  getFavorites,
  saveFavorites,
  getPersonalRecipes,
  savePersonalRecipes,
} from "./storage.js";

import { validateRecipeForm } from "./validation.js";

const recipeContainer = document.getElementById("recipeContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const errorMessage = document.getElementById("errorMessage");

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

const ingredientButtons = document.querySelectorAll(".ingredient-btn");

const favoriteContainer = document.getElementById("favoriteContainer");
const emptyFavorites = document.getElementById("emptyFavorites");

const personalRecipeForm = document.getElementById("personalRecipeForm");
const recipeName = document.getElementById("recipeName");
const recipeCategory = document.getElementById("recipeCategory");
const recipeIngredients = document.getElementById("recipeIngredients");
const recipeInstructions = document.getElementById("recipeInstructions");
const recipeImage = document.getElementById("recipeImage");

const formMessage = document.getElementById("formMessage");
const personalRecipeContainer = document.getElementById(
  "personalRecipeContainer",
);
const emptyPersonalRecipes = document.getElementById("emptyPersonalRecipes");

function createRecipeCard(recipe, isCookbook = false) {
  const column = document.createElement("div");
  column.className = "col-md-6 col-lg-4";

  const card = document.createElement("div");
  card.className = "recipe-card";

  const image = document.createElement("img");
  image.src = recipe.strMealThumb;
  image.alt = recipe.strMeal;
  image.className = "recipe-image";

  const cardBody = document.createElement("div");
  cardBody.className = "recipe-card-body";

  const title = document.createElement("h3");
  title.textContent = recipe.strMeal;

  const cuisine = document.createElement("p");
  cuisine.textContent = recipe.strArea
    ? recipe.strArea + " Cuisine"
    : "Cuisine information unavailable";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-outline-primary mt-3";

  if (isCookbook) {
    button.textContent = "Remove from Cookbook";

    button.addEventListener("click", function () {
      let favorites = getFavorites();

      favorites = favorites.filter(function (item) {
        return item.idMeal !== recipe.idMeal;
      });

      saveFavorites(favorites);

      displayFavorites();
    });
  } else {
    const favorites = getFavorites();

    const isSaved = favorites.some(function (item) {
      return item.idMeal === recipe.idMeal;
    });

    button.textContent = isSaved ? "Saved to Cookbook" : "Save to Cookbook";

    button.addEventListener("click", function () {
      let favorites = getFavorites();

      const alreadySaved = favorites.some(function (item) {
        return item.idMeal === recipe.idMeal;
      });

      if (alreadySaved) {
        favorites = favorites.filter(function (item) {
          return item.idMeal !== recipe.idMeal;
        });

        button.textContent = "Save to Cookbook";
      } else {
        favorites.push(recipe);

        button.textContent = "Saved to Cookbook";
      }

      saveFavorites(favorites);
    });
  }

  cardBody.appendChild(title);
  cardBody.appendChild(cuisine);
  cardBody.appendChild(button);

  card.appendChild(image);
  card.appendChild(cardBody);

  column.appendChild(card);

  return column;
}

function displayRecipes(recipes) {
  recipeContainer.innerHTML = "";

  if (recipes.length === 0) {
    recipeContainer.textContent = "No recipes found. Try another search.";

    return;
  }

  recipes.forEach(function (recipe) {
    const card = createRecipeCard(recipe);

    recipeContainer.appendChild(card);
  });
}

async function loadRecipes(apiFunction, shouldScroll = false) {
  loadingSpinner.classList.remove("d-none");
  errorMessage.classList.add("d-none");

  try {
    const recipes = await apiFunction();

    displayRecipes(recipes);
  } catch (error) {
    console.log("Error:", error);

    errorMessage.classList.remove("d-none");
  } finally {
    loadingSpinner.classList.add("d-none");
  }

  if (shouldScroll) {
    recipeContainer.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

if (searchForm) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {
      searchInput.focus();
      return;
    }

    loadRecipes(function () {
      return searchRecipes(searchValue);
    }, true);
  });
}

ingredientButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const ingredient = button.dataset.ingredient;

    loadRecipes(function () {
      return filterByIngredient(ingredient);
    }, true);
  });
});

function displayFavorites() {
  if (!favoriteContainer) {
    return;
  }

  const favorites = getFavorites();

  favoriteContainer.innerHTML = "";

  if (favorites.length === 0) {
    emptyFavorites.classList.remove("d-none");

    return;
  }

  emptyFavorites.classList.add("d-none");

  favorites.forEach(function (recipe) {
    const card = createRecipeCard(recipe, true);

    favoriteContainer.appendChild(card);
  });
}

if (personalRecipeForm) {
  personalRecipeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = recipeName.value;
    const category = recipeCategory.value;
    const ingredients = recipeIngredients.value;
    const instructions = recipeInstructions.value;
    const image = recipeImage.value.trim();

    const error = validateRecipeForm(name, category, ingredients, instructions);

    if (error !== "") {
      formMessage.textContent = error;
      formMessage.style.color = "red";

      return;
    }

    const newRecipe = {
      idMeal: "custom-" + Date.now(),
      strMeal: name.trim(),
      strArea: category.trim(),
      strMealThumb: image,
      strIngredientDetails: ingredients.trim(),
      strInstructions: instructions.trim(),
    };

    const personalRecipes = getPersonalRecipes();

    personalRecipes.push(newRecipe);

    savePersonalRecipes(personalRecipes);

    formMessage.textContent = "Recipe added successfully!";
    formMessage.style.color = "green";

    personalRecipeForm.reset();

    displayPersonalRecipes();
  });
}

function displayPersonalRecipes() {
  if (!personalRecipeContainer) {
    return;
  }

  const recipes = getPersonalRecipes();

  personalRecipeContainer.innerHTML = "";

  if (recipes.length === 0) {
    emptyPersonalRecipes.classList.remove("d-none");

    return;
  }

  emptyPersonalRecipes.classList.add("d-none");

  recipes.forEach(function (recipe) {
    const column = document.createElement("div");
    column.className = "col-md-6 col-lg-4";

    const card = document.createElement("div");
    card.className = "recipe-card";

    if (recipe.strMealThumb) {
      const image = document.createElement("img");
      image.src = recipe.strMealThumb;
      image.alt = recipe.strMeal;
      image.className = "recipe-image";

      card.appendChild(image);
    }

    const cardBody = document.createElement("div");
    cardBody.className = "recipe-card-body";

    const title = document.createElement("h3");
    title.textContent = recipe.strMeal;

    const category = document.createElement("p");
    category.textContent = recipe.strArea;

    const ingredients = document.createElement("p");
    ingredients.textContent = "Ingredients: " + recipe.strIngredientDetails;

    const instructions = document.createElement("p");
    instructions.textContent = "Instructions: " + recipe.strInstructions;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "btn btn-outline-primary mt-3";
    removeButton.textContent = "Delete Recipe";

    removeButton.addEventListener("click", function () {
      let updatedRecipes = getPersonalRecipes();

      updatedRecipes = updatedRecipes.filter(function (item) {
        return item.idMeal !== recipe.idMeal;
      });

      savePersonalRecipes(updatedRecipes);

      displayPersonalRecipes();
    });

    cardBody.appendChild(title);
    cardBody.appendChild(category);
    cardBody.appendChild(ingredients);
    cardBody.appendChild(instructions);
    cardBody.appendChild(removeButton);

    card.appendChild(cardBody);

    column.appendChild(card);

    personalRecipeContainer.appendChild(column);
  });
}
if (recipeContainer) {
  loadRecipes(getRecipes);
}

if (favoriteContainer) {
  displayFavorites();
}
if (personalRecipeContainer) {
  displayPersonalRecipes();
}
