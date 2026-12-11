# FoodPassport – Bug Log

## BUG-01: 

- **Bug ID:**  B1
- **Title:** Back to Top link not working
- **Steps:**
  1. Open the FoodPassport homepage.
  2. Scroll down to the bottom of the page.
  3. Click the Back to Top link.
- **Expected:** The page should smoothly navigate to the top.
- **Actual:** The link did not navigate to the intended top position.
- **Severity:** Medium (navigation issue).
- **Status:** Fixed.
- **Fix:** Added `id="top"` to the body element and updated the link to `href="#top"`.
- **Fixing commit:** 1ae8edd (HEAD -> feature/bug-improvements) fix: improve back to top navigation
- **Re-tested:** Yes.

## BUG-02: 

- **Bug ID:**  B2
- **Title:** Missing alternative text for images
- **Steps:**
  1. Open the FoodPassport homepage.
  2. Inspect the images used on the page.
  3. Check whether meaningful alternative text is provided.
- **Expected:** Images should have meaningful alt text describing their content.
- **Actual:** Some images were missing meaningful alt text.
- **Severity:** Medium (accessibility issue).
- **Status:** Fixed after adding appropriate alt text.
- **Fixing commit:** e5bf0bf (origin/main, origin/feature/accessibility-improvements, origin/HEAD, main, feature/accessibility-improvements) fix: improve accessbility features
- **Re-tested:** Yes

## BUG-03: 

- **Bug ID:**  B3
- **Title:** Insufficient colour contrast
- **Steps:**
  1. Open the homepage.
  2. Check the text and background colours of the affected sections and buttons.
  3. Review the contrast using an accessibility checker.
- **Expected:** Text should have sufficient contrast against its background to remain readable.
- **Actual:** Some text and background colour combinations did not provide sufficient contrast.
- **Severity:** Medium (readability and accessibility issue).
- **Status:** Fixed after adjusting the colour combinations.
- **Fixing commit:** e5bf0bf (origin/main, origin/feature/accessibility-improvements, origin/HEAD, main, feature/accessibility-improvements) fix: improve accessbility features
- **Re-tested:** Yes

## BUG-04: 

- **Bug ID:**  B4
- **Title:** Old Recipes Remain Visible When API Request Fails
- **Steps:**
  1. Search for a recipe successfully.
  2. Disconnect the internet.
  3. Perform another recipe search
- **Expected:** The previous recipe cards should be cleared, and a clear error message should be displayed.
- **Actual:** Previous recipe cards remain visible even though the latest API request failed.
- **Severity:** Medium
- **Status:** Fixed after correcting the function code.
- **Fixing commit:** e643a98 (origin/fix/clear-recipe-error, fix/clear-recipe-error) fix: clear old recipes when API request fails
- **Re-tested:** Yes

## BUG-05: 

- **Bug ID:**  B5
- **Title:** Personal recipe form validation issue
- **Steps:**
  1. Open the My Cookbook page.
  2. Open the personal recipe form.
  3. Submit the form with empty or invalid input.
  4. Check the validation response.
- **Expected:** Invalid or empty required fields should be rejected with clear validation messages, and the recipe should not be saved.
- **Actual:** The form validation did not behave as expected for the tested input.
- **Severity:** High (form validation issue).
- **Status:** Fixed after updating the validation logic.
- **Fixing commit:** 17b0646 (origin/cleanup/remove-form, cleanup/remove-form) cleanup: remove unused form and validation issue
- **Re-tested:** Yes

## Conclusion:

Bugs were identified and fixes were committed to Git with meaningful commit messages.