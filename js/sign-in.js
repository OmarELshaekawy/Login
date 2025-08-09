let loginForm = document.getElementById("loginForm");
let loginEmail = document.getElementById("loginEmail");
let loginPassword = document.getElementById("loginPassword");

let loginAlert = document.getElementById("loginAlert");
let loginSuccessAlert = document.getElementById("loginSuccessAlert");

let usersArray = JSON.parse(localStorage.getItem("all users")) || [];

function hideAllMessages() {
  loginAlert.style.display = "none";
  loginSuccessAlert.style.display = "none";
}

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  hideAllMessages();

  let userData = {
    email: loginEmail.value.trim(),
    password: loginPassword.value.trim(),
  };

  console.log("Users array:", usersArray);
  console.log("Login attempt with:", userData);

  if (isLoginValid(userData)) {
    loginSuccessAlert.style.display = "block";
    setTimeout(() => {
      window.location.href = "welcome.html";
    }, 2000);
  } else {
    loginAlert.style.display = "block";
  }
});

function isLoginValid(userData) {
  for (let user of usersArray) {
    if (
      user.email.toLowerCase() === userData.email.toLowerCase() &&
      user.password === userData.password
    ) {
      localStorage.setItem("userName", user.name);
      return true;
    }
  }
  return false;
}
