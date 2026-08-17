const passwordFields = document.querySelectorAll(".password");

passwordFields.forEach((field) => {
  const password = field.querySelector(".password-input");
  const visibilityOn = field.querySelector(".visibility-on");
  const visibilityOff = field.querySelector(".visibility-off");

  visibilityOff.addEventListener("click", () => {
    password.type = "text";

    visibilityOn.style.display = "block";
    visibilityOff.style.display = "none";
  });

  visibilityOn.addEventListener("click", () => {
    password.type = "password";

    visibilityOff.style.display = "block";
    visibilityOn.style.display = "none";
  });
});

const form = document.querySelector("#register-password-form");
const container = document.querySelector(".container");

const password = document.querySelector("#password");
const passwordAgain = document.querySelector("#password-2");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  passwordAgain.setCustomValidity("");
  passwordAgain.classList.remove("is-invalid");

  if (!form.reportValidity()) {
    return;
  }

  if (password.value !== passwordAgain.value) {
    passwordAgain.setCustomValidity("Passwords do not match.");
    passwordAgain.classList.add("is-invalid");
    passwordAgain.reportValidity();
    return;
  }

  container.classList.add("is-flipped");
});

passwordAgain.addEventListener("input", () => {
  passwordAgain.classList.remove("is-invalid");
  passwordAgain.setCustomValidity("");
});