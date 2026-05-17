// Hamburger
const navToggleBtn = document.querySelector(".nav_toggle_btn");
const navMenu = document.querySelector(".nav_menu ul");
const navIcon = document.querySelector(".nav_toggle_btn i");

navToggleBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  if (navMenu.classList.contains("active")) {
    navIcon.classList.remove("fa-bars");
    navIcon.classList.add("fa-xmark");
  } else {
    navIcon.classList.remove("fa-xmark");
    navIcon.classList.add("fa-bars");
  }
});

// for language swapping

const dropdown = document.querySelector(".language_dropdown");
const selected = document.querySelector(".selected_language");

selected.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdown.classList.toggle("active");
});

document.getElementById("changeLanguage").addEventListener("click", (e) => {
  e.preventDefault();

  ["Text", "Flag"].forEach((item) => {
    const selectedEl = document.getElementById(`selected${item}`);
    const dropdownEl = document.getElementById(`dropdown${item}`);

    if (item === "Text") {
      [selectedEl.innerText, dropdownEl.innerText] = [
        dropdownEl.innerText,
        selectedEl.innerText,
      ];
    } else {
      [selectedEl.src, dropdownEl.src] = [dropdownEl.src, selectedEl.src];
    }
  });

  dropdown.classList.remove("active");
});

document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target)) {
    dropdown.classList.remove("active");
  }
});
