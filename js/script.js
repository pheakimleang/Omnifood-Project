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

// note Smooth scrolling animation to top
const allLinks = document.querySelectorAll("a:link");

allLinks.forEach(function (eachLink) {
  eachLink.addEventListener("click", function (event) {
    const href = eachLink.getAttribute("href");
    console.log(href);
    //note scroll back to top
    if (href === "#") {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      console.log(event);
    }
    //note scroll to other link
    if (href !== "#" && href.startsWith("#")) {
      //prevent browser default behavior which is blink when click link
      event.preventDefault();
      const sectionEl = document.querySelector(href);
      sectionEl.scrollIntoView({ behavior: "smooth" });
    }

    //note close mobile navigation
    if (eachLink.classList.contains("main-nav-link")) {
      headerEl.classList.toggle("nav-open");
    }
  });
});

//note sticky navigation apear after header
const sectionHeroEl = document.querySelector(".section-hero");
console.log(sectionHeroEl);

const observer = new IntersectionObserver(
  function (entries) {
    const ent = entries[0];
    console.log(ent);
    if (ent.isIntersecting === false) {
      document.body.classList.add("sticky");
    }
    if (ent.isIntersecting === true) {
      document.body.classList.remove("sticky");
    }
  },
  {
    // in the view port
    // note threshhold: 0 as soon hero section move out of the view port
    root: null,
    threshold: 0,
    rootMargin: "-80px",
  },
);
observer.observe(sectionHeroEl);
