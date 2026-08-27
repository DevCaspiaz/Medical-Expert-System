//* BURGER MENU


const menuBtn = document.querySelector(".burger-menu-btn");

const closeBtn = document.querySelector(".close-burger-btn");

const burgerMenu = document.querySelector(".burger-menu");

const shadowWallpaper = document.querySelector(".burger-menu-shadow");

const menuLinks = document.querySelectorAll(".burger-list-link");

//Open menu
function openMenu() {

    burgerMenu.removeAttribute("inert");

    burgerMenu.setAttribute("aria-hidden", "false");

    burgerMenu.classList.add("is-open");

    shadowWallpaper.classList.add("is-visible");

    menuBtn.setAttribute("aria-expanded", "true");
    
    document.body.classList.add("menu-open");

    closeBtn.focus();

}
//Close menu
function closeMenu() {

    burgerMenu.classList.remove("is-open")

    shadowWallpaper.classList.remove("is-visible")

    menuBtn.setAttribute("aria-expanded", "false");

    document.body.classList.remove("menu-open");

    menuBtn.focus();

    burgerMenu.setAttribute("aria-hidden", "true");

    burgerMenu.setAttribute("inert", "");
    
}

menuBtn.addEventListener("click", (e) => {

    e.preventDefault();

    openMenu();

})

closeBtn.addEventListener("click", (e) => {

    e.preventDefault();

    closeMenu();

})

shadowWallpaper.addEventListener("click", () => { closeMenu();});

document.addEventListener("keydown", (e) =>{

    const isMenuOpen = burgerMenu.classList.contains("is-open");

    if(e.key === "Escape" && isMenuOpen) {
        closeMenu();
    }
});

menuLinks.forEach((link) => { link.addEventListener("click", closeMenu);})



//* "Show More-show less btn"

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

        seeMore.style.display = "none";

        seeLess.style.display = "inline";

        moreText.style.display = "inline";

        seeLess.setAttribute("aria-expanded", "true");

    })

    seeLess.addEventListener("click", () => {

        seeLess.style.display = "none";

        seeMore.style.display = "inline";

        moreText.style.display = "none";

        seeMore.setAttribute("aria-expanded", "false");

    })

})



//*FAQ section answer close-open

const faqItems = document.querySelectorAll(".faq-item");

function openFaqItem(item) {
    
    const answer = item.querySelector(".faq-answer");

    const icon = item.querySelector(".icon");

    const questionText = item.querySelector(".faq-question-title").textContent.trim();

    item.classList.add("active");

    answer.style.maxHeight = answer.scrollHeight + "px";

    icon.textContent = "-";

    icon.setAttribute("aria-expanded", "true");

    icon.setAttribute("aria-label", `Hide Answer: ${questionText}`);

}

function closeFaqItem(item) {

    const answer = item.querySelector(".faq-answer");

    const icon = item.querySelector(".icon");

    const questionText = item.querySelector(".faq-question-title").textContent.trim();

    item.classList.remove("active");

    answer.style.maxHeight = null;

    icon.textContent = "+";

    icon.setAttribute("aria-expanded", "false");

    icon.setAttribute("aria-label", `Show Answer: ${questionText}`);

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





const header = document.querySelector (".header");
const backTopBtn = document.querySelector("[data-back-top-btn]");

let lastScrollPos = 0;

const hideHeader = function (){
    const isScrollBottom = lastScrollPos < window.scrollY;
    if(isScrollBottom){
        header.classList.add("hide");
    }else{
        header.classList.remove("hide");
    }

    lastScrollPos = window.scrollY
}

let scrollTicking = false;
const updateScrollUI = function () {
  const scrolled = window.scrollY >= 50;
  header.classList.toggle("active", scrolled);
  backTopBtn.classList.toggle("active", scrolled);
  if (scrolled) hideHeader();
  else header.classList.remove("hide");
  scrollTicking = false;
};
window.addEventListener("scroll", function () {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateScrollUI);
  }
}, { passive: true });
updateScrollUI();

