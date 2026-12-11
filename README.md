# FoodPassport – World Food Explorer

  Explore the world, one recipe at a time.

FoodPassport is a responsive recipe discovery and receipe cookbook website that helps users explore recipes from different cuisines, search by recipe name or ingredient, view recipe details, and save their favourite recipes.

## Problem Statement

People who enjoy exploring food from different countries often find it difficult to discover recipes and organise the meals they want to prepare.

They usually need to search different websites to find recipes and keep their favourite dishes in separate notes.

FoodPassport solves this problem by providing a single platform where users can discover recipes, explore different cuisines, view ingredients and cooking instructions, save their favourite recipes, and organise their personal recipes.

## Screenshots

### Mobile
![FoodPassport mobile screenshot](docs/screenshots/mobile.png)

### Tablet
![FoodPassport tablet screenshot](docs/screenshots/tablet.png)

### Desktop
![FoodPassport desktop screenshot](docs/screenshots/desktop.png)

### Recipe Results
![Recipe Results](docs/screenshots/receipe-results.png)

## Features

- Recipe Search: Search for recipes by entering a dish name.
- Ingredient Explorer: Discover recipes using ingredients such as chicken, mutton, and prawns.
- Cuisine Explorer: Explore recipes from Italian, French, and Mexican cuisines.
- Recipe Details: View recipe images, ingredients, measurements, and cooking instructions.
- My Cookbook: Save and remove favourite recipes.
- Personal Recipes: Add and delete your own recipes.
- Local Storage: Keep saved favourites and personal recipes available after refreshing the page.
- Responsive Design: Use the website on desktop, tablet, and mobile screens.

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
├── README.md
└── .gitignore
```

## How to Run the Project

1. Clone or download this repository.
2. Open the FoodPassport folder in Visual Studio Code.
3. Install the Live Server extension if you don't already have it.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Explore recipes and use the website features.

## Data Storage

FoodPassport uses the browser's Local Storage to save favourite recipes and personal recipes.

TheMealDB API is used to retrieve online recipe information.

## Author

**Snekha. R** – HackGeniX Intern, Batch 1
