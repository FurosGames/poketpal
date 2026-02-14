// LÓGICA DEL MENÚ HAMBURGUESA
const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

function toggleMenu() {
  sidebar.classList.toggle("-translate-x-full");
  overlay.classList.toggle("hidden");
}

menuBtn.addEventListener("click", toggleMenu);
overlay.addEventListener("click", toggleMenu);

function showView(viewName) {
  // Hide all views
  document.getElementById("view-historial").classList.add("hidden");
  document.getElementById("view-metas").classList.add("hidden");
  document.getElementById("view-graficas").classList.add("hidden");
  document.getElementById("view-bot").classList.add("hidden");

  // Show selected view
  document.getElementById("view-" + viewName).classList.remove("hidden");

  // Update nav active state
  document.getElementById("nav-historial").classList.remove("active");
  document.getElementById("nav-metas").classList.remove("active");
  document.getElementById("nav-" + viewName).classList.add("active");
}

// Initialize animations on load
window.addEventListener("load", function () {
  // Trigger progress animations
  setTimeout(() => {
    document.querySelectorAll(".progress-fill").forEach((el) => {
      const width = el.style.width;
      el.style.width = "0%";
      setTimeout(() => {
        el.style.width = width;
      }, 100);
    });
  }, 500);
});

