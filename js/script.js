//note add current year
const currentyear = new Date().getFullYear();
const yearElement = document.querySelector(".year");
yearElement.textContent = currentyear;

// note add nav-open class to header when menu button is click
const btnNav = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");

btnNav.addEventListener("click", function () {
  headerEl.classList.toggle("nav-open");
});
