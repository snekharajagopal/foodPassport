import {
  getRecipes,
  searchRecipes,
  filterByIngredient,
  filterByCuisine,
  getRecipeDetails,
  getRandomRecipe,
} from "./api.js";

import {
  getFavorites,
  saveFavorites,
  getPersonalRecipes,
  savePersonalRecipes,
} from "./storage.js";
import { validateRecipeForm, validateContactForm } from "./validation.js";
const themeToggle = document.getElementById("themeToggle");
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
const recipeDetailsModal = document.getElementById("recipeDetailsModal");
const recipeDetailsTitle = document.getElementById("recipeDetailsTitle");
const recipeDetailsBody = document.getElementById("recipeDetailsBody");
// Contact form elements
const contactForm = document.getElementById("contactForm");

const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactPhone = document.getElementById("contactPhone");
const contactMessage = document.getElementById("contactMessage");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const messageError = document.getElementById("messageError");

const contactFormMessage = document.getElementById("contactFormMessage");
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
  button.className = "btn btn-outline-primary";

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
    button.classList.add("save-recipe-btn");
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

  const viewButton = document.createElement("button");
  viewButton.type = "button";
  viewButton.className = "btn btn-primary  view-recipe-btn ";
  viewButton.textContent = "View Recipe";
  viewButton.dataset.recipeId = recipe.idMeal;

  cardBody.appendChild(title);
  cardBody.appendChild(cuisine);

  const buttonGroup = document.createElement("div");
  buttonGroup.className = "recipe-button-group";

  buttonGroup.appendChild(viewButton);
  buttonGroup.appendChild(button);

  cardBody.appendChild(buttonGroup);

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
  recipeContainer.innerHTML = "";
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

document.addEventListener("click", function (event) {
  const cuisineButton = event.target.closest(".cuisine-btn");

  if (cuisineButton) {
    const cuisine = cuisineButton.dataset.cuisine;

    loadRecipes(function () {
      return filterByCuisine(cuisine);
    }, true);
  }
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
        card.className = "recipe-card personal-recipe-card";

        if (recipe.strMealThumb) {
            const image = document.createElement("img");
            image.src = recipe.strMealThumb;
            image.alt = recipe.strMeal;
            image.className = "recipe-image";

            card.appendChild(image);
        }

        const cardBody = document.createElement("div");
        cardBody.className = "recipe-card-body";

        // Recipe name
        const title = document.createElement("h3");
        title.textContent = recipe.strMeal;

        // Cuisine category
        const category = document.createElement("span");
        category.className = "personal-recipe-category";
        category.textContent = recipe.strArea;

        // Ingredients section
        const ingredientSection = document.createElement("div");
        ingredientSection.className = "personal-recipe-section";

        const ingredientHeading = document.createElement("h4");
        ingredientHeading.textContent = "Ingredients";

        const ingredients = document.createElement("p");
        ingredients.className = "personal-recipe-text";
        ingredients.textContent = recipe.strIngredientDetails;

        ingredientSection.appendChild(ingredientHeading);
        ingredientSection.appendChild(ingredients);

        // Instructions section
        const instructionSection = document.createElement("div");
        instructionSection.className = "personal-recipe-section";

        const instructionHeading = document.createElement("h4");
        instructionHeading.textContent = "Instructions";

        const instructions = document.createElement("p");
        instructions.className = "personal-recipe-text";
        instructions.textContent = recipe.strInstructions;

        instructionSection.appendChild(instructionHeading);
        instructionSection.appendChild(instructions);

        // Delete button
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "btn btn-outline-danger personal-delete-btn";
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
        cardBody.appendChild(ingredientSection);
        cardBody.appendChild(instructionSection);
        cardBody.appendChild(removeButton);

        card.appendChild(cardBody);
        column.appendChild(card);

        personalRecipeContainer.appendChild(column);
    });
}

async function showRecipeDetails(id) {
  const modal = new bootstrap.Modal(recipeDetailsModal);

  recipeDetailsTitle.textContent = "Recipe Details";
  recipeDetailsBody.textContent = "Loading recipe details...";

  modal.show();

  try {
    const recipe = await getRecipeDetails(id);

    if (!recipe) {
      recipeDetailsBody.textContent = "Recipe details not found.";
      return;
    }

    recipeDetailsTitle.textContent = recipe.strMeal;
    recipeDetailsBody.innerHTML = "";

    const image = document.createElement("img");
    image.src = recipe.strMealThumb;
    image.alt = recipe.strMeal;
    image.className = "recipe-detail-image";

    recipeDetailsBody.appendChild(image);

    const category = document.createElement("p");
    category.className = "recipe-detail-info";
    category.textContent = "Category: " + recipe.strCategory;

    const cuisine = document.createElement("p");
    cuisine.className = "recipe-detail-info";
    cuisine.textContent = "Cuisine: " + recipe.strArea;

    recipeDetailsBody.appendChild(category);
    recipeDetailsBody.appendChild(cuisine);

    const row = document.createElement("div");
    row.className = "row mt-4";

    const ingredientColumn = document.createElement("div");
    ingredientColumn.className = "col-md-5";

    const instructionColumn = document.createElement("div");
    instructionColumn.className = "col-md-7";

    const ingredientHeading = document.createElement("h3");
    ingredientHeading.textContent = "Ingredients";

    const ingredientList = document.createElement("ul");
    ingredientList.className = "recipe-ingredient-list";

    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe["strIngredient" + i];
      const measurement = recipe["strMeasure" + i];

      if (ingredient && ingredient.trim() !== "") {
        const listItem = document.createElement("li");

        listItem.textContent =
          (measurement ? measurement.trim() + " " : "") + ingredient.trim();

        ingredientList.appendChild(listItem);
      }
    }

    ingredientColumn.appendChild(ingredientHeading);
    ingredientColumn.appendChild(ingredientList);

    const instructionHeading = document.createElement("h3");
    instructionHeading.textContent = "Instructions";

    const instructions = document.createElement("p");
    instructions.className = "recipe-instructions";
    instructions.textContent = recipe.strInstructions;

    instructionColumn.appendChild(instructionHeading);
    instructionColumn.appendChild(instructions);

    row.appendChild(ingredientColumn);
    row.appendChild(instructionColumn);

    recipeDetailsBody.appendChild(row);
  } catch (error) {
    recipeDetailsBody.textContent =
      "Unable to load recipe details. Please try again.";
    console.log(error);
  }
}
document.addEventListener("click", function (event) {
  if (event.target.classList.contains("view-recipe-btn")) {
    const recipeId = event.target.dataset.recipeId;

    showRecipeDetails(recipeId);
  }
});
// Contact form submission
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = contactName.value;
    const email = contactEmail.value;
    const phone = contactPhone.value;
    const message = contactMessage.value;

    const errors = validateContactForm(name, email, phone, message);

    nameError.textContent = errors.name;
    emailError.textContent = errors.email;
    phoneError.textContent = errors.phone;
    messageError.textContent = errors.message;

    const hasErrors = Object.values(errors).some((error) => error !== "");

    if (hasErrors) {
      contactFormMessage.textContent = "";
      return;
    }

    contactFormMessage.textContent =
      "Thank you! Your feedback has been submitted.";
    contactForm.reset();
  });
}
// Dark Mode
if (themeToggle) {
  themeToggle.addEventListener("change", function () {
    document.body.classList.toggle("dark-mode", themeToggle.checked);
  });
}
// Surprise Me
const surpriseBtn = document.getElementById("surpriseBtn");

if (surpriseBtn) {
  surpriseBtn.addEventListener("click", function () {
    loadRecipes(async function () {
      const recipe = await getRandomRecipe();

      if (!recipe) {
        throw new Error("No random recipe found");
      }

      return [recipe];
    }, true);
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
