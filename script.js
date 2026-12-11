// START THE BIRTHDAY QUEST

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function () {
    document.getElementById("quest").scrollIntoView({
        behavior: "smooth"
    });

    startBtn.textContent = "QUEST STARTED ♥";
});


// FIVE SECRET REASONS

const reasons = [
    "Your presence makes ordinary days feel special. ❤️",

    "I love how naturally we can laugh together.",

    "You make me feel comfortable being myself.",

    "I admire the person you are and the dreams you chase.",

    "Simply because you're YOU, my good boy. ♥"
];

let currentReason = 0;

const reasonBtn = document.getElementById("reasonBtn");
const reasonText = document.getElementById("reasonText");
const counter = document.getElementById("counter");

reasonBtn.addEventListener("click", function () {

    if (currentReason < reasons.length) {

        reasonText.textContent = reasons[currentReason];

        currentReason++;

        counter.textContent =
            currentReason + " / 5 unlocked";

        if (currentReason === reasons.length) {
            reasonBtn.textContent = "ALL SECRETS UNLOCKED ♥";
            reasonBtn.disabled = true;
            reasonBtn.style.opacity = "0.5";
        }

    }

});


// FINAL BIRTHDAY WISH

const wishBtn = document.getElementById("wishBtn");

wishBtn.addEventListener("click", function () {

    document.getElementById("finalMessage").textContent =
        "Your wish is now sent to the universe. ✨";

    document.getElementById("ending").style.display = "block";

    wishBtn.textContent = "QUEST COMPLETED ♥";

    wishBtn.disabled = true;

    document.getElementById("ending").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});