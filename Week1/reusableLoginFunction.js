function loginData(email, password) {
  if (email === "") {
    return "Email cannot be empty"
  }
    else if (password.length < 8) {
    return "Password must be at least 8 characters long"
  }
    else if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number"
  }
    else {
    return "Valid login"
  }
}

console.log(loginData("", "password123"))
console.log(loginData("gambo@gmail.com", "pass"))
console.log(loginData("gambo@gmail.com", "password"))
console.log(loginData("gambo@gmail.com", "password123"))