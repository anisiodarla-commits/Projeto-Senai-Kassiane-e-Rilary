// MENU MOBILE

const menuMobile = document.getElementById("menu-mobile");
const nav = document.getElementById("nav");

menuMobile.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// CARROSSEL

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",
    title: "SENAI impulsiona tecnologia e inovação",
    desc: "Conheça os novos projetos tecnológicos desenvolvidos pelos alunos."
  },

  {
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop",
    title: "Cursos profissionalizantes modernos",
    desc: "Aprendizado voltado para o mercado e indústria 4.0."
  },

  {
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop",
    title: "Projetos inovadores no SENAI",
    desc: "Alunos desenvolvem soluções criativas e tecnológicas."
  }
];

let currentSlide = 0;

const slideImage = document.getElementById("slide-image");
const slideTitle = document.getElementById("slide-title");
const slideDesc = document.getElementById("slide-desc");

const dots = document.querySelectorAll(".dot");

function updateSlide() {

  slideImage.src = slides[currentSlide].image;
  slideTitle.textContent = slides[currentSlide].title;
  slideDesc.textContent = slides[currentSlide].desc;

  dots.forEach(dot => dot.classList.remove("active"));

  dots[currentSlide].classList.add("active");
}

document.querySelector(".next").addEventListener("click", () => {

  currentSlide++;

  if(currentSlide >= slides.length){
    currentSlide = 0;
  }

  updateSlide();

});

document.querySelector(".prev").addEventListener("click", () => {

  currentSlide--;

  if(currentSlide < 0){
    currentSlide = slides.length - 1;
  }

  updateSlide();

});

// AUTO SLIDE

setInterval(() => {

  currentSlide++;

  if(currentSlide >= slides.length){
    currentSlide = 0;
  }

  updateSlide();

}, 5000);

// PESQUISA

const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", () => {

  const value = searchInput.value.toLowerCase();

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    const text = card.innerText.toLowerCase();

    if(text.includes(value)){
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });

});