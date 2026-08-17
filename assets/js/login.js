const visibilityOn = document.querySelector(".visibility-on");

const visibilityOff = document.querySelector(".visibility-off");

const password = document.querySelector("#password");

visibilityOff.addEventListener("click", () => {

    password.type="text";

    visibilityOn.style.display = "block";

    visibilityOff.style.display = "none";

});

visibilityOn.addEventListener("click", () => {

    password.type="password";

    visibilityOff.style.display = "block";

    visibilityOn.style.display = "none";

});