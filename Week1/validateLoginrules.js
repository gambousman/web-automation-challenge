let email = "gambo@gmail.com"
let password = "Testering"

switch (email) {
    case email === "":
  console.log("Email cannot be empty")
    break;

    case password.length < 8:
  console.log("Password must be at least 8 characters long")
    break;

    case !/[a-z]/.test(password):
  console.log("Password must contain at least one number")
    break;

    default:
  console.log("Valid login")

}