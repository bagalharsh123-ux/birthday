const birthday =
new Date("June 16, 2026 00:00:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const distance = birthday - now;

    const days =
    Math.floor(distance /
    (1000 * 60 * 60 * 24));

    const hours =
    Math.floor(
    (distance %
    (1000 * 60 * 60 * 24))
    /
    (1000 * 60 * 60)
    );

    document.getElementById(
    "countdown"
    ).innerHTML =
    `${days} Days ${hours} Hours Left ❤️`;

}, 1000);

function playMusic() {
    document.getElementById(
    "music"
    ).play();
}

function showReasons() {
    document.getElementById(
    "reasons"
    ).style.display = "block";
}

function showLetter() {
    document.getElementById(
    "letter"
    ).style.display = "block";
}

setInterval(() => {

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
    Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}, 300);