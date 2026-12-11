# FoodPassport – Testing Report

## 1. Introduction

This document describes the manual testing performed on the FoodPassport – World Food Explorer project.

## 2. Test Environment

- Project: FoodPassport – World Food Explorer
- Browser: Google Chrome
- Frontend: HTML, CSS, Bootstrap 5.3, JavaScript
- API: TheMealDB
- Storage: Browser Local Storage
- Testing type: Manual Testing
- Date: 10 December 2026

## 3. Test Cases

| ID   | Scenario                      | Steps                                                              | Expected Result                                                                     | Actual Result                                   | Status |
| ---- | ----------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | ----------------------------------------------- | ------ |
| TC01 | Load homepage                 | Open the FoodPassport website.                                     | Homepage, navigation, hero section and recipe content load correctly.               | Homepage loaded correctly.                      | Pass   |
| TC02 | Search recipe by name         | Enter a recipe name in the search box and click Search.            | Matching recipes are displayed.                                                     | Matching recipes displayed correctly.           | Pass   |
| TC03 | Search with empty input       | Leave the recipe search box empty and click Search.                | The website handles the empty input without crashing.                               | Website handled the empty input correctly.      | Pass   |
| TC04 | Search for unavailable recipe | Enter a recipe name that does not exist and click Search.          | A suitable no-results message is displayed.                                         | No-results message displayed correctly.         | Pass   |
| TC05 | Filter by ingredient          | Select an ingredient such as Chicken.                              | Recipes matching the selected ingredient are displayed.                             | Matching recipes displayed correctly.           | Pass   |
| TC06 | Filter by cuisine             | Select a cuisine such as Italian.                                  | Recipes matching the selected cuisine are displayed.                                | Matching recipes displayed correctly.           | Pass   |
| TC07 | View recipe details           | Click View Recipe on a recipe card.                                | A modal displays the recipe image, category, cuisine, ingredients and instructions. | Recipe details displayed correctly.             | Pass   |
| TC08 | Save a favourite recipe       | Click Save to Cookbook on a recipe card.                           | The recipe is saved to My Cookbook.                                                 | Recipe saved successfully.                      | Pass   |
| TC09 | Remove a favourite recipe     | Open My Cookbook and remove a saved recipe.                        | The selected recipe is removed from the cookbook.                                   | Recipe removed successfully.                    | Pass   |
| TC10 | Add personal recipe           | Enter valid recipe details in the personal recipe form and submit. | The personal recipe is added successfully.                                          | Personal recipe added successfully.             | Pass   |
| TC11 | Validate personal recipe form | Submit the personal recipe form with required fields empty.        | Clear validation messages are displayed.                                            | Validation messages displayed correctly.        | Pass   |
| TC12 | Delete personal recipe        | Click Delete on a personal recipe.                                 | The selected personal recipe is removed.                                            | Personal recipe deleted successfully.           | Pass   |
| TC13 | Surprise Me feature           | Click the Surprise Me button.                                      | A random recipe is fetched and displayed.                                           | Random recipe displayed correctly.              | Pass   |
| TC14 | Dark mode                     | Click the dark mode toggle button.                                 | The website switches between light and dark themes.                                 | Theme switched correctly.                       | Pass   |
| TC15 | API error handling            | Temporarily disconnect the internet and try loading recipes.       | A friendly error message is displayed instead of a blank page.                      | Error message displayed correctly.              | Pass   |
| TC16 | Responsive layout             | Open the website at 360px, 768px and 1280px screen widths.         | Content adjusts correctly without unwanted horizontal scrolling.                    | Layout displayed correctly at all three widths. | Pass   |
| TC17 | Navigation links              | Click the Home and My Cookbook links in the navigation bar.        | Home and My Cookbook links work correctly.                                          | Navigation links worked correctly.              | Pass   |
| TC18 | Back to Top                   | Scroll down the page and click the Back to Top button.             | Clicking Back to Top returns to the top of the page.                                | Page scrolled back to the top smoothly.         | Pass   |
| TC19 | Local Storage persistence     | Save a recipe to My Cookbook and refresh the browser page.         | Saved cookbook data remains available after refreshing the page.                    | Saved cookbook data persisted after refresh.    | Pass   |
| TC20 | Browser Console check         | Open browser Developer Tools (Console) and test normal features.   | No unexpected red errors appear during normal use.                                  | Console remained clean with no errors.          | Pass   |

## 4. Testing Summary

- Total test cases: 20
- Passed test cases: 20
- Failed test cases: 0

## 5. Conclusion

FoodPassport was tested for functional behavior, input validation, edge cases, API error handling, navigation and responsive design. The test cases passed during the recorded checks, and the project is ready for the final review and deployment.
