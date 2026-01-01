const username = document.getElementById("username");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const error = document.getElementById("error");
const successMsg = document.getElementById("successMsg");

function validateLoginForm() {
  loginBtn.disabled = !(username.value && password.value);
  error.style.display = "none";
  successMsg.style.display = "none";
}

username.addEventListener("input", validateLoginForm);
password.addEventListener("input", validateLoginForm);

loginBtn.addEventListener("click", () => {
  if (username.value === "admin" && password.value === "1234") {
    successMsg.style.display = "block";
    setTimeout(() => {
      window.location.href = "success.html";
    }, 500);
  } else {
    error.style.display = "block";
  }
});
s