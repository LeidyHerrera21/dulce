const rainBack = document.querySelector('.sweet-rain-back');
const rainFront = document.querySelector('.sweet-rain-front');

const sweetIcons = ["🍓","🍬","🍭","🧁","❤️","✨"];

function createSweet(layer) {
    const sweet = document.createElement("div");
    sweet.classList.add("sweet-item");

    sweet.textContent = sweetIcons[Math.floor(Math.random() * sweetIcons.length)];
    sweet.style.left = Math.random() * 100 + "vw";
    sweet.style.fontSize = (25 + Math.random() * 25) + "px";
    sweet.style.animationDuration = (4 + Math.random() * 3) + "s";

    layer.appendChild(sweet);

    setTimeout(() => sweet.remove(), 7000);
}

// Dulces detrás del título
setInterval(() => createSweet(rainBack), 600);

// Dulces por delante del título
setInterval(() => createSweet(rainFront), 700);

