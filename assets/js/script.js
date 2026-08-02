//* "Show more-show less btn"

document.querySelectorAll("[data-card-group]").forEach(group => {

    const moreBtn = group.querySelector(".more");
    const lessBtn = group.querySelector(".less");
    const moreItems = group.querySelectorAll(".more-item");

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



//*Blog see more-less

document.querySelectorAll(".blog-card").forEach(card => {
    const seeMore = card.querySelector(".see-more");
    const seeLess = card.querySelector(".see-less");
    const moreText = card.querySelector(".more-text");

    seeMore.style.display = "inline";
    seeLess.style.display = "none";
    moreText.style.display = "none";
    
    seeMore.addEventListener("click", () => {
        seeLess.style.display = "inline";
        moreText.style.display = "inline";
        seeMore.style.display = "none";
    })

    seeLess.addEventListener("click", () => {
        seeLess.style.display = "none";
        moreText.style.display = "none";
        seeMore.style.display = "inline";   
    })
})



//*FAQ section answer close-open

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector(".icon");

    question.addEventListener("click", () => {

        item.classList.toggle("active");

        if (item.classList.contains("active")) {

            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.textContent = "-";

        } else {

            answer.style.maxHeight = null;
            icon.textContent = "+";

        }

    });

});





