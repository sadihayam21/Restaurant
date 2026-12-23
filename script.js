
// Reservation form

const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {

    const dateInput = document.getElementById("date");

    // Empêcher les dates passées
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    dateInput.min = `${year}-${month}-${day}`;

    reservationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const nom = document.getElementById("nom").value;
        const confirmation = document.getElementById("confirmation");

        confirmation.textContent =
            "Merci " + nom +
            " ! Votre demande de réservation a été prise en compte.";

        confirmation.style.color = "#31533b";
        confirmation.style.fontWeight = "bold";

        reservationForm.reset();
    });
}

// MODE SOMBRE

const themeToggle = document.getElementById("themeToggle");

// Charger le thème sauvegardé
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

// Changer l'icône
if (themeToggle) {

    themeToggle.textContent =
        document.body.classList.contains("dark-mode") ? "☀️" : "🌙";

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("theme", "dark");
            themeToggle.textContent = "☀️";

        } else {

            localStorage.setItem("theme", "light");
            themeToggle.textContent = "🌙";

        }

    });
}

// MENU MOBILE

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("header nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
        nav.classList.toggle("active");

        if (nav.classList.contains("active")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }
    });
}