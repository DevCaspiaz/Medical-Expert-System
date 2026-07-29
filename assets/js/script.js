//* "Show more-show less btn"

const moreBtn = document.querySelector(".more");
const lessBtn = document.querySelector(".less");
const moreItems = document.querySelectorAll(".more-item");

moreBtn.addEventListener("click", () => {
    moreItems.forEach(item => {
        item.classList.add("show");
    });
    moreBtn.style.display = "none";
    lessBtn.style.display = "block";
});

lessBtn.addEventListener("click", () => {

    moreItems.forEach(item => {
        item.classList.remove("show");
    });
    lessBtn.style.display = "none";
    moreBtn.style.display = "block";
})




//*Slider Pacient Comments

const slider = document.querySelector(".pacient-box");
const cards = document.querySelectorAll(".pacient-content");

const nextBtn = document.querySelector(".next").parentElement;
const prevBtn = document.querySelector(".prev").parentElement;

let index = 0;

function updateSlider() {

    slider.style.transform = `translateX(-${index * 100}%)`;

    if (index === cards.length - 1) {
        nextBtn.style.visibility = "hidden";
    } else {
        nextBtn.style.visibility = "visible";
    }
}


nextBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (index < cards.length - 1) {
        index++;
        updateSlider();
    }
});


prevBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (index > 0) {
        index--;
        updateSlider();
    }
});


updateSlider();




