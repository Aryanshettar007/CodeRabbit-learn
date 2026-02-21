function login(user, password) {
  if (user == "admin" && password == "1234") {
    return true;
  }
  return false;
}

var isLoggedIn = login("admin", "1234")
console.log(isLoggedIn)