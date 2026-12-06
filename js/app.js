
import { getRecipes, searchRecipes, filterByIngredient } from "./api.js";

const recipeContainer = document.getElementById("recipeContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const errorMessage = document.getElementById("errorMessage");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const ingredientButtons = document.querySelectorAll(".ingredient-btn");


function displayRecipes(recipes) {

    recipeContainer.innerHTML = "";

    if (recipes.length === 0) {
        recipeContainer.textContent = "No recipes found. Try another search.";
        return;
    }

    recipes.forEach(function(recipe) {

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
}



async function loadRecipes(apiFunction) {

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
}



if (searchForm) {

    searchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const searchValue = searchInput.value.trim();

        if (searchValue === "") {
            searchInput.focus();
            return;
        }

        loadRecipes(function() {
            return searchRecipes(searchValue);
        });

    });

}



ingredientButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const ingredient = button.dataset.ingredient;

        loadRecipes(function() {
            return filterByIngredient(ingredient);
        });

    });

});



if (recipeContainer) {
    loadRecipes(getRecipes);
}
