/* =========================
   Circular Skill Meters
   ========================= */

/**
 * Animate a circular progress ring.
 * @param {Object} cfg
 * @param {string} cfg.wrap  - selector for the ring container (e.g. '.html-css')
 * @param {string} cfg.value - selector for the inner value text (e.g. '.html-progress')
 * @param {string} cfg.color - primary ring color
 * @param {number} cfg.end   - target percentage (0-100)
 * @param {number} cfg.speed - ms per tick (lower = faster)
 */
function animateRing({ wrap, value, color, end, speed = 30 }) {
  const el = document.querySelector(wrap);
  const valEl = document.querySelector(value);
  if (!el || !valEl) return; // safety check

  let current = 0;
  const timer = setInterval(() => {
    current++;
    valEl.textContent = `${current}%`;

    // Always define BOTH ranges: color arc + gray arc
    const deg = current * 3.6;
    el.style.background = `conic-gradient(${color} 0deg ${deg}deg, #ededed ${deg}deg 360deg)`;

    if (current >= end) clearInterval(timer);
  }, speed);
}

// Define all rings in one array
const rings = [
  { wrap: '.html-css',  value: '.html-progress',      color: '#fca61f', end: 98 },
  { wrap: '.javascript', value: '.javascript-progress', color: '#7d2ae8', end: 80 },
  { wrap: '.php',        value: '.php-progress',        color: '#20c997', end: 80 },
  { wrap: '.reactjs',    value: '.reactjs-progress',    color: '#3f396d', end: 75 },
  { wrap: '.python',     value: '.python-progress',     color: '#0d6efd', end: 90 },
  { wrap: '.nodejs',     value: '.nodejs-progress',     color: '#198754', end: 70 },
  { wrap: '.java',       value: '.java-progress',       color: '#dc3545', end: 95 },
  { wrap: '.flutter',    value: '.flutter-progress',    color: '#61dafb', end: 80},
];

// Start all animations
rings.forEach(cfg => animateRing({ ...cfg, speed: 30 }));


/* =========================
   Portfolio Filter
   ========================= */
$(document).ready(function () {
  $(".filter-item").click(function () {
    const value = $(this).attr("data-filter");
    if (value === "all") {
      $(".post").show("1000");
    } else {
      $(".post").not("." + value).hide("1000");
      $(".post").filter("." + value).show("1000");
    }
  });
});


/* =========================
   Sticky Navbar on Scroll
   ========================= */
document.addEventListener("DOMContentLoaded", function(){
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      document.getElementById('navbar-top').classList.add('fixed-top');
      // add padding top to show content behind navbar
      const navbar_height = document.querySelector('.navbar').offsetHeight;
      document.body.style.paddingTop = navbar_height + 'px';
    } else {
      document.getElementById('navbar-top').classList.remove('fixed-top');
      // remove padding top from body
      document.body.style.paddingTop = '0';
    }
  });
});


/* =========================
   Back to Top Button
   ========================= */

//Get the button
let mybutton = document.getElementById("btn-back-to-top");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function () {
  scrollFunction();
};
function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}
// When the user clicks on the button, scroll to the top of the document
mybutton.addEventListener("click", function(){
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
});
