const sides = [
    document.querySelector(".front-side"),
    document.querySelector(".second-side"),
    document.querySelector(".third-side"),
    document.querySelector(".back-side")
];

const identificationForm = document.querySelector("#identification-form");

const confirmationForm = document.querySelector("#confirmation-form");

const passwordForm = document.querySelector("#password-form");

let currentSide = 0;

let isAnimating = false;

//Carousel

function showSide(nextSide) {

  if (isAnimating) { return;}

  if ( nextSide < 0 || nextSide >= sides.length) {return;}

  if (nextSide === currentSide) {return;}

  isAnimating = true;

  const current = sides[currentSide];

  const next = sides[nextSide];

  current.classList.remove("is-active");

  current.classList.add("is-previous");

  next.classList.add("is-active");

  currentSide = nextSide;

  setTimeout(() => {

    current.classList.remove("is-previou");

    isAnimating = false;

    if (currentSide === 1) {

      startTimer();

    }

  }, 600);
}

function nextSide() {

  if (currentSide >= sides.length - 1) {
    return;
  }

  showSide(currentSide + 1);
}


//FRONT FORM

identificationForm.addEventListener("submit",(event) => {

  event.preventDefault();

  if (!identificationForm.reportValidity()) {
    return;
  }

  nextSide();
});

//CONFIRMATION FORM

confirmationForm.addEventListener("submit",(event) => {
  event.preventDefault();

  if (!confirmationForm.reportValidity()) {
    return;
  }
  nextSide();
});

//PASSWORD FORM

const password = document.querySelector("#password");

const passwordAgain = document.querySelector("#password-2");


passwordForm.addEventListener("submit",(event) => {

  event.preventDefault();

  passwordAgain.setCustomValidity("");

  passwordAgain.classList.remove("is-invalid");

  if (!passwordForm.reportValidity()) {
    return;
  }

  if ( password.value !== passwordAgain.value) {

    passwordAgain.setCustomValidity("Passwords do not match.");
    passwordAgain.classList.add("is-invalid");
    passwordAgain.reportValidity();

    return;
  }

  nextSide();

});


//PASSWORD ERROR RESET

passwordAgain.addEventListener("input",() => {

  passwordAgain.setCustomValidity("");
  passwordAgain.classList.remove("is-invalid");

});

//PASSWORD VISIBILITY

const passwordFields =
    document.querySelectorAll(".password");


passwordFields.forEach((field) => {

    const input = field.querySelector(".password-input");

    const visibilityOn = field.querySelector(".visibility-on");

    const visibilityOff = field.querySelector(".visibility-off");


    visibilityOff.addEventListener("click",() => {

      input.type = "text";

      visibilityOn.style.display = "block";

      visibilityOff.style.display = "none";

    });


    visibilityOn.addEventListener("click", () => {

      input.type = "password";

      visibilityOff.stye.display = "block";

      visibilityOn.style.display = "none"

    });

});

//TIMER

const timer = document.querySelector("#timer");

let timeLeft = 5 * 60;

let countdown = null;


function startTimer() {

    if (countdown !== null) {
        return;
    }


    updateTimer();

    countdown = setInterval(() => {

      timeLeft--;

      updateTimer();

      if (timeLeft <= 0) {

        clearInterval(countdown);

        countdown = null;

        timer.textContent = "00:00"

      }
      
    }, 1000);
}


function updateTimer() {

  const minutes = Math.floor(timeLeft / 60);

  const seconds = timeLeft % 60;

  timer.textContent = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}


//PASSWORD INITIAL STATE

sides.forEach((side, index) => {

    side.classList.remove("is-active","is-previous");

    if (index === 0) {
      side.classList.add("is-active");
    }
});