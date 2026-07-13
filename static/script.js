console.log("Welcome to Gourang Tech");

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Explore button
const exploreBtn = document.querySelector(".hero button");

if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
        document.querySelector(".about").scrollIntoView({
            behavior: "smooth"
        });
    });
}
const text = [
    "Future Software Engineer",
    "Python Developer",
    "Web Developer",
    "Cyber Security Learner"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
    if (count === text.length) {
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if (letter.length === currentText.length) {
        setTimeout(() => {
            index = 0;
            count++;
            type();
        }, 1500);
    } else {
        setTimeout(type, 100);
    }
})();