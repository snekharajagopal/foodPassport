# FoodPassport – World Food Explorer

  Explore the world, one recipe at a time.

FoodPassport is a responsive recipe discovery and cookbook website that helps users explore recipes from different cuisines, search by recipe name or ingredient, view recipe details, and save their favourite recipes.

## Live Website

[FoodPassport Live Website](https://snekharajagopal.github.io/foodPassport/)

## Project Demo

Watch the FoodPassport project demonstration:
[FoodPassport Demo Video](https://drive.google.com/file/d/1iAshZ5XhLLF7aN7I63IXZDXNcvyry1A4/view?usp=sharing)

## Problem Statement

People who enjoy exploring food from different countries often find it difficult to discover recipes and organise the meals they want to prepare.

They usually need to search different websites to find recipes and keep their favourite dishes in separate notes.

FoodPassport solves this problem by providing a single platform where users can discover recipes, explore different cuisines, view ingredients and cooking instructions, save their favourite recipes, and organise their personal recipes.

## Screenshots

### Mobile view
![FoodPassport mobile screenshot](docs/screenshots/mobile.png)

### Tablet view
![FoodPassport tablet screenshot](docs/screenshots/tablet.png)

### Desktop view
![FoodPassport desktop screenshot](docs/screenshots/desktop.png)

### Recipe Results 
![Recipe Results](docs/screenshots/recipe-results.png)

## Features

- Recipe Discovery: Search for recipes by name.
- Cuisine Explorer: Explore recipes from different cuisines.
- Category Explorer: Browse recipes by category.
- Ingredient Search: Find recipes using an ingredient.
- Recipe Details: View recipe images, ingredients, measurements and cooking instructions.
- My Cookbook: Save and remove favourite recipes.
- Personal Recipes: Add, view and delete your own recipes.
- Surprise Me: Discover a random recipe.
- Dark Mode: Switch between light and dark themes.
- Contact and Feedback: Submit information through a validated form.
- Responsive Design: Use the website on mobile, tablet and desktop screens.

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Fetch API
- TheMealDB API
- Local Storage
- Git and GitHub

## API Used

FoodPassport uses [TheMealDB API](https://www.themealdb.com/api.php) to retrieve recipe information.

The API provides recipe data, images, ingredients, measurements, instructions, and cuisine information.

## Project Structure

```text
FoodPassport/
│
├── index.html
├── pages/
│   └── my-cookbook.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── api.js
│   ├── storage.js
│   └── validation.js
│
├── images/
│   ├── chicken.png
│   ├── hero-food.png
│   ├── mutton.png
│   └── prawns.png
├── docs/ 
│    └── screenshots/
│           ├── desktop.png
│           ├── lighthouse-report.png
│           │── recipe-results.png
│           ├── mobile.png
│           └── tablet.png
│           
├── README.md
├── TODO.md
├── BUG_LOG.md
├── TESTING.md
├── accessibility.md
└── .gitignore
```

## How to Run the Project

1. Clone or download this repository : https://github.com/snekharajagopal/foodPassport.git
2. Open the FoodPassport folder in Visual Studio Code.
3. Install the Live Server extension if you don't already have it.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Explore recipes and use the website features.

## Testing

The project is tested using manual test cases covering:

- Recipe search and filtering.
- Recipe details.
- Saving and removing favourites.
- Personal recipe management.
- Form validation.
- Dark mode and Surprise Me.
- Responsive layouts on different screen sizes.
- Loading, empty and error states.

Refer to TESTING.md for the test cases and their actual results.

## Future Improvements

The following features may be considered for future versions:

- Shopping List Generator.
- Weekly Meal Planner.
- User registration and login.
- Cloud-based storage and synchronisation of cookbook data.

## Author

**Snekha. R** – HackGeniX Intern, Batch 1
| GitHub: https://github.com/snekharajagopal/foodPassport
