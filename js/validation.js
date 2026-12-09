export function validateRecipeForm(name, category, ingredients, instructions) {
  if (name.trim() === "") {
    return "Please enter a recipe name.";
  }

  if (category.trim() === "") {
    return "Please enter a cuisine or category.";
  }

  if (ingredients.trim() === "") {
    return "Please enter the ingredients.";
  }

  if (instructions.trim() === "") {
    return "Please enter the instructions.";
  }

  return "";
}
export function validateContactForm(name, email, phone, message) {
    const errors = {
        name: "",
        email: "",
        phone: "",
        message: ""
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[0-9\s-]{7,15}$/;

    if (name.trim() === "") {
        errors.name = "Please enter your name.";
    } else if (name.trim().length < 3) {
        errors.name = "Name must contain at least 3 characters.";
    }

    if (email.trim() === "") {
        errors.email = "Please enter your email address.";
    } else if (!emailPattern.test(email.trim())) {
        errors.email = "Please enter a valid email address.";
    }

    if (phone.trim() !== "" && !phonePattern.test(phone.trim())) {
        errors.phone = "Please enter a valid phone number.";
    }

    if (message.trim() === "") {
        errors.message = "Please enter your message.";
    } else if (message.trim().length < 10) {
        errors.message = "Message must contain at least 10 characters.";
    }

    return errors;
}
