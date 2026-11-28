
/* ANSH STUDIO X - WEBSITE FUNCTIONALITY */

const intro = document.getElementById("intro");
const home = document.getElementById("home");

// Wait for splash screen animation
window.addEventListener("load", function () {

    setTimeout(function () {

        // Hide splash screen
        intro.classList.add("hide");

        // Show main website
        home.classList.add("show");

    }, 5000);

});
