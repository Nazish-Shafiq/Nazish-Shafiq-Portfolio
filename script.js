const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");
const reveals = document.querySelectorAll(".reveal");
const form = document.getElementById("contactForm");
const feedback = document.getElementById("form-feedback");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 },
);

reveals.forEach((element) => observer.observe(element));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          const target = link.getAttribute("href")?.replace("#", "");
          link.classList.toggle("active", target === entry.target.id);
        });
      }
    });
  },
  { threshold: 0.4 },
);

sections.forEach((section) => sectionObserver.observe(section));

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

if (form && feedback) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent =
      "Thanks for reaching out! Your message has been received.";
    form.reset();
  });
}
