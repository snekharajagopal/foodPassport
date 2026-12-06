
import {
    getRecipes,
    searchRecipes,
    filterByIngredient
} from "./api.js";

import {
    getFavorites,
    saveFavorites
} from "./storage.js";



const recipeContainer = document.getElementById("recipeContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const errorMessage = document.getElementById("errorMessage");

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

const ingredientButtons = document.querySelectorAll(".ingredient-btn");

const favoriteContainer = document.getElementById("favoriteContainer");
const emptyFavorites = document.getElementById("emptyFavorites");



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

        button.addEventListener("click", function() {

            let favorites = getFavorites();

            favorites = favorites.filter(function(item) {
                return item.idMeal !== recipe.idMeal;
            });

            saveFavorites(favorites);

            displayFavorites();

        });

    } else {

        const favorites = getFavorites();

        const isSaved = favorites.some(function(item) {
            return item.idMeal === recipe.idMeal;
        });

        button.textContent = isSaved
            ? "Saved to Cookbook"
            : "Save to Cookbook";

        button.addEventListener("click", function() {

            let favorites = getFavorites();

            const alreadySaved = favorites.some(function(item) {
                return item.idMeal === recipe.idMeal;
            });

            if (alreadySaved) {

                favorites = favorites.filter(function(item) {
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

        recipeContainer.textContent =
            "No recipes found. Try another search.";

        return;
    }

    recipes.forEach(function(recipe) {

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
            block: "start"
        });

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
        }, true);

    });

}


ingredientButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const ingredient = button.dataset.ingredient;

        loadRecipes(function() {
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

    favorites.forEach(function(recipe) {

        const card = createRecipeCard(recipe, true);

        favoriteContainer.appendChild(card);

    });

}



if (recipeContainer) {
    loadRecipes(getRecipes);
}


if (favoriteContainer) {
    displayFavorites();
}
