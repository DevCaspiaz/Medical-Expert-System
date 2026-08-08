//*

const menuBtn = document.querySelector(".burger-menu-btn");
const closeBtn = document.querySelector(".close-burger-btn");

const burgerMenu = document.querySelector(".burger-menu");
const shadowWallpaper = document.querySelector(".burger-menu-shadow");

menuBtn.addEventListener("click", (e) => {
    e.preventDefault;
    
    if(e){
        burgerMenu.style.display = "block";
        burgerMenu.style.transform = "translateX(0)";

        menuBtn.style.visibility = "hidden";
        shadowWallpaper.style.display = "block";
    }

});

closeBtn.addEventListener("click", (e) => {
    e.preventDefault;
    
    if(e){
        burgerMenu.style.transform = "translateX(-100%)";
        menuBtn.style.visibility = "visible";
        shadowWallpaper.style.display = "none";
    }

})

//* "Show more-show less btn"

document.querySelectorAll("[data-card-group]").forEach(group => {

    const moreBtn = group.querySelector(".more");
    const lessBtn = group.querySelector(".less");
    lessBtn.style.display = "none";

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
});
    


//*Slider Pacient Comments

const slider = document.querySelector(".pacient-box");
const cards = document.querySelectorAll(".pacient-content");

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;

function updateSlider() {

    slider.style.transform = `translateX(-${index*100}%)`;

    nextBtn.style.visibility = index === cards.length - 1 ? "hidden" : "visible";

    prevBtn.style.visibility = index === 0 ? "hidden" : "visible";

};

nextBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if(index < cards.length - 1) {
        index++;
        updateSlider();
    }

});

prevBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if(index > 0) {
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

function closeFaqItem(item) {
    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector(".icon");

    item.classList.remove("active");
    answer.style.maxHeight = null;
    icon.textContent = "+";
}

function openFaqItem(item) {
    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector(".icon");

    item.classList.add("active");
    answer.style.maxHeight = answer.scrollHeight + "px";
    icon.textContent = "-";
}

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        faqItems.forEach(otherItem => closeFaqItem(otherItem));

        if (!isActive) {
            openFaqItem(item);
        }
    });
});





