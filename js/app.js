import { getRecipes } from "./api.js";

const recipeContainer = document.getElementById("recipeContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const errorMessage = document.getElementById("errorMessage");

async function displayRecipes() {
  if (!recipeContainer) {
    return;
  }

  loadingSpinner.classList.remove("d-none");
  errorMessage.classList.add("d-none");

  try {
    const recipes = await getRecipes();

    recipeContainer.innerHTML = "";

    recipes.forEach(function (recipe) {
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

      cardBody.appendChild(title);
      cardBody.appendChild(cuisine);

      card.appendChild(image);
      card.appendChild(cardBody);

      column.appendChild(card);

      recipeContainer.appendChild(column);
    });
  } catch (error) {
    console.log("Error:", error);
    errorMessage.classList.remove("d-none");
  } finally {
    loadingSpinner.classList.add("d-none");
  }
}

displayRecipes();
