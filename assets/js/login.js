const visibilityOn = document.querySelector(".visibility-on");

const visibilityOff = document.querySelector(".visibility-off");

const password = document.querySelector("#password");

visibilityOff.addEventListener("click", () => {

    password.type="text";

    password.placeholder="qwerty"

    visibilityOn.style.display = "block";

    visibilityOff.style.display = "none";

});

visibilityOn.addEventListener("click", () => {

    password.type="password";

    password.placeholder="***"

    visibilityOff.style.display = "block";

    visibilityOn.style.display = "none";

})