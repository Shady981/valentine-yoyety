const questions = [
    {
        question: "When did we first talk? 💬",
        correct: "November",
        answers: ["November", "January", "March", "July"]
    },
    {
        question: "When did we first confess our love? 💕",
        correct: "February",
        answers: ["February", "April", "June", "December"]
    },
    {
        question: "Where was our first romantic date? 🍔",
        correct: "BUfalo burger",
        answers: ["BUfalo burger", "McDonald's", "paradise", "STERIO"]
    },
    {
        question: "What is my favorite nickname for you? 💖",
        correct: "Yoyety",
        answers: ["Yoyety", "Baby", "Honey", "Love"]
    },
    {
        question: "Would you be my Valentine? 💘",
        special: true
    }
];

let current = 0;
let score = 0;
let musicStarted = false;

const qEl = document.getElementById("question");
const aEl = document.getElementById("answers");
const quiz = document.getElementById("quiz-box");
const result = document.getElementById("result");
const finalScore = document.getElementById("final-score");
const typedText = document.getElementById("typed-text");
const replay = document.getElementById("replay");

const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

function startMusic() {
    if (!musicStarted) {
        music.play();
        musicStarted = true;
        musicBtn.textContent = "🔈 Music Off";
    }
}

musicBtn.onclick = () => {
    if (music.paused) {
        music.play();
        musicBtn.textContent = "🔈 Music Off";
    } else {
        music.pause();
        musicBtn.textContent = "🔊 Music On";
    }
};

function loadQ() {
    aEl.innerHTML = "";
    const q = questions[current];
    qEl.textContent = q.question;

    if (q.special) {
        btn("Yes 💖", end);
        btn("No 💔", easterEgg);
    } else {
        q.answers.sort(() => Math.random() - 0.5)
            .forEach(a => btn(a, () => check(a)));
    }
}

function btn(text, action) {
    const b = document.createElement("button");
    b.textContent = text;
    b.onclick = () => {
        startMusic();
        action();
    };
    aEl.appendChild(b);
}

function check(a) {
    if (a === questions[current].correct) score++;
    current++;
    loadQ();
}

function easterEgg() {
    alert("Nice try 😈 You're still mine 💘");
    end();
}

function end() {
    quiz.classList.add("hidden");
    result.classList.remove("hidden");

    finalScore.textContent =
        score === 4 ? "Perfect Love 💖" :
        score === 3 ? "Almost Perfect, Just Like Us 😌" :
        "Love doesn't need scores 💕";

    typeLove();
}

const loveText =
`Yoyety, from the first moment we talked,
you slowly became my favorite part of every day.
Every smile of yours feels like home,
and every heartbeat of mine chooses you again.

You are not just my Valentine today,
you are my Valentine in every moment,
in every dream,
and in every forever.`;

let i = 0;
function typeLove() {
    typedText.textContent = "";
    i = 0;
    const interval = setInterval(() => {
        typedText.textContent += loveText[i];
        i++;
        if (i === loveText.length) clearInterval(interval);
    }, 40);
}

replay.onclick = () => location.reload();
loadQ();

/* قلوب عند اللمس */
document.addEventListener("click", e => {
    const heart = document.createElement("div");
    heart.className = "click-heart";
    heart.textContent = "💖";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
});
