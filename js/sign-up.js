let registerForm = document.getElementById("registerForm");
let signName = document.getElementById("signName");
let signEmail = document.getElementById("signEmail");
let signPassword = document.getElementById("signPassword");

let alertRequired = document.getElementById("alertRequired");
let existAlert = document.getElementById("existAlert");
let successAlert = document.getElementById("succesAlert");

let usersArray = JSON.parse(localStorage.getItem("all users")) || [];

function hideAllMessages() {
  alertRequired.style.display = "none";
  existAlert.style.display = "none";
  successAlert.style.display = "none";
}

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();
  hideAllMessages();

  if (signName.value === "" || signEmail.value === "" || signPassword.value === "") {
    alertRequired.style.display = "block";
    return;
  }

  let emailExists = usersArray.some(
    (user) => user.email.toLowerCase() === signEmail.value.toLowerCase()
  );
  if (emailExists) {
    existAlert.style.display = "block";
    return;
  }

  let newUser = {
    name: signName.value,
    email: signEmail.value,
    password: signPassword.value,
  };

  usersArray.push(newUser);
  localStorage.setItem("all users", JSON.stringify(usersArray));

  successAlert.style.display = "block";

  setTimeout(() => {
    window.location.href = "sign-in.html"; // توجيه لصفحة تسجيل الدخول بعد ثانيتين
  }, 2000);
});
