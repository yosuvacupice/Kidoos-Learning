// ======================= DROPDOWN =======================
function setupDropdown(toggleId, menuId, arrowId) {
  const toggle = document.getElementById(toggleId);
  const menu = document.getElementById(menuId);
  const arrow = document.getElementById(arrowId);

  toggle.addEventListener("click", function (e) {
    e.preventDefault();
    if (menu.style.display === "block") {
      menu.style.display = "none";
      arrow.classList.remove("rotate");
    } else {
      menu.style.display = "block";
      arrow.classList.add("rotate");
    }
  });
}
setupDropdown("classes-toggle", "classes-menu", "classes-arrow");
setupDropdown("blog-toggle", "blog-menu", "blog-arrow");
setupDropdown("pages-toggle", "pages-menu", "pages-arrow");

// ======================= SCROLL =======================
function scrollToTarget() {
  document.getElementById('target').scrollIntoView({ behavior: 'smooth' });
}

// ======================= COLORING WORD =======================
const colors = ["red", "orange", "yellow", "green", "blue", "purple"];
const word = document.getElementById("coloring_word");
const letters = word.textContent.split("");
word.innerHTML = letters.map(l => `<span class="letter">${l}</span>`).join("");
const spans = word.querySelectorAll(".letter");
setInterval(() => {
  spans.forEach(span => {
    const color = colors[Math.floor(Math.random() * colors.length)];
    span.style.color = color;
  });
}, 500);

// ======================= SECTION1 =======================
const section_1_toggle = document.getElementById("section_1_toggle");
const section_1_menu = document.getElementById("section_1_classes_menu");
const section_1_arrow = document.getElementById("section_1_arrow");

section_1_toggle.addEventListener("click", function (e) {
  e.preventDefault(); 
  if (section_1_menu.style.display === "block") {
    section_1_menu.style.display = "none";
    section_1_arrow.classList.remove("section_1_rotate");
  } else {
    section_1_menu.style.display = "block";
    section_1_arrow.classList.add("section_1_rotate");
  }
});

// ======================= SECTION1-CARD =======================
const cards = document.querySelectorAll(".section_1_card");
let index = 0;
function blinkCards() {
  cards.forEach(card => card.classList.remove("active"));
  cards[index].classList.add("active");
  index = (index + 1) % cards.length;
}
setInterval(blinkCards, 1000);

// ======================= LOGIN-POPUP =======================
function loginOpenPopup(){
  document.getElementById("login-popup").style.display = "flex";
}
function closePopup(){
  document.getElementById("login-popup").style.display = "none"; 
}

// ======================= about.html =======================
function toggleAccordion(header) {
  let icon = header.querySelector(".about_icon");
  let content = header.nextElementSibling;

  if (content.style.display === "block") {
    content.style.display = "none";
    icon.textContent = "+";
    icon.classList.remove("about_minus");
    icon.classList.add("about_plus");
  } else {
    content.style.display = "block";
    icon.textContent = "-";
    icon.classList.remove("about_plus");
    icon.classList.add("about_minus");
  }
}
