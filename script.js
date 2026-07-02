// Elements
const heart = document.getElementById("heart-container");
const intro = document.getElementById("intro");
const message = document.getElementById("message");
const particles = document.getElementById("particles");
const floatingHearts = document.getElementById("floating-hearts");

// Floating hearts in the background
function createFloatingHeart() {
    const h = document.createElement("div");

    h.className = "floating-heart";
    h.innerHTML = "❤";

    h.style.left = Math.random() * 100 + "vw";
    h.style.animationDuration = (5 + Math.random() * 5) + "s";
    h.style.fontSize = (15 + Math.random() * 20) + "px";

    floatingHearts.appendChild(h);

    setTimeout(() => {
        h.remove();
    }, 10000);
}

setInterval(createFloatingHeart, 350);

// Heart click
heart.addEventListener("click", () => {

    document.getElementById("heart").classList.add("explode");

    // Explosion particles
    for (let i = 0; i < 80; i++) {

        const p = document.createElement("div");

        p.className = "particle";
        p.innerHTML = Math.random() > 0.5 ? "❤" : "✨";

        p.style.left = "50%";
        p.style.top = "50%";

        const angle = Math.random() * Math.PI * 2;
        const distance = 120 + Math.random() * 250;

        const x = Math.cos(angle) * distance + "px";
        const y = Math.sin(angle) * distance + "px";

        p.style.setProperty("--x", x);
        p.style.setProperty("--y", y);

        particles.appendChild(p);

        setTimeout(() => {
            p.remove();
        }, 1500);
    }

    // Show message
    setTimeout(() => {
        intro.style.display = "none";
        message.classList.add("show");
    }, 700);

});