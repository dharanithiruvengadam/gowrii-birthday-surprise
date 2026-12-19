
// WELCOME PAGE
const enterBtn = document.getElementById("enterBtn");
const home = document.getElementById("home");
const memories = document.getElementById("memories");
const quiz = document.getElementById("quiz");



enterBtn.addEventListener("click", function () {

    home.style.display = "none";
    quiz.style.display = "none";
    memories.style.display = "none";

    const appreciation = document.getElementById("appreciation");
    appreciation.style.display = "flex";

    currentQuote = 0;

    document.getElementById("special-quote").textContent =
        specialQuotes[0];

    document.getElementById("quote-count").textContent = "1 / 6";

    document.getElementById("next-quote").textContent = "NEXT ✨";

    window.scrollTo({ top: 0, behavior: "smooth" });

});


// GOWRII'S BESTIE QUIZ
const questions = [
    {
        question: "What's Gowrii's favourite activity?",
        options: ["Sleeping", "Eating", "Dancing", "Studying"],
        answer: 1
    },
    {
        question: "Which foods make Gowrii happy?",
        options: ["My Maggi, Biryani & Fast Food", "Only fruits", "Salad", "Nothing!"],
        answer: 0
    },
    {
        question: "What do we usually do together?",
        options: ["Study", "Sleep", "Jolly-ah pesi sirippom", "Fight"],
        answer: 2
    },
    {
        question: "How did we become closer?",
        options: ["College", "Becoming neighbours", "Online", "Shopping"],
        answer: 1
    },
    {
        question: "How many years of friendship?",
        options: ["2 years", "3 years", "5 years", "10 years"],
        answer: 2
    },
    {
        question: "What does Gowrii love when Dharani does it?",
        options: ["Singing", "Cooking for her", "Dancing", "Drawing"],
        answer: 1
    },
    {
        question: "What's our favourite conversation topic?",
        options: ["Gossips", "Politics", "Weather", "Maths"],
        answer: 0
    },
    {
        question: "Who starts our fights?",
        options: ["Dharani", "Gowrii", "Both of us", "Nobody"],
        answer: 2
    },
    {
        question: "What nickname does Dharani call Gowrii?",
        options: ["Baby", "Thangoo", "Princess", "Madam"],
        answer: 1
    },
    {
        question: "What's Gowrii's signature laugh?",
        options: ["Silent laugh", "Bekuhh maathiri", "Serious face", "No laugh"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById("question");
const questionNumber = document.getElementById("question-number");
const optionsBox = document.getElementById("options");
const result = document.getElementById("quiz-result");
const nextBtn = document.getElementById("nextBtn");

nextBtn.style.display = "none";

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

    questionText.textContent = q.question;
    optionsBox.innerHTML = "";
    result.textContent = "";
    nextBtn.style.display = "none";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function () {
            if (answered) return;

            answered = true;

            if (index === q.answer) {
                score++;
                result.textContent = "Correcttt! You know us so well! ❤️";
            } else {
                result.textContent = "Wrong answer! 😂 Try remembering!";
            }

            const allButtons = optionsBox.querySelectorAll("button");
            allButtons.forEach(btn => btn.disabled = true);

            nextBtn.style.display = "inline-block";
        });

        optionsBox.appendChild(button);
    });
}


function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        questionNumber.textContent = "QUIZ COMPLETED! ❤️";
        questionText.textContent = "Your Friendship Score 🥹";
        optionsBox.innerHTML = "";

        result.textContent =
            `${score} / 10 correct! No matter the score, you're my favourite person! ❤️`;

        nextBtn.style.display = "block";
        nextBtn.textContent = "READ MY LETTER 💌";
        nextBtn.onclick = showEmotionalLetter;
    }
}

function showEmotionalLetter() {
    document.getElementById("quiz").style.display = "none";
    document.getElementById("emotional-letter").style.display = "flex";

    window.scrollTo({ top: 0, behavior: "smooth" });
}


showQuestion();

// MEMORY PHOTO SLIDESHOW


const memoriesData = [
    {
        image: "images/memory1.jpg",
        title: "A Day Full of Gossips & Giggles",
        caption: "Some days are just too special to forget! ❤️ That day was filled with endless gossip, silly talks, non-stop fun and so many pictures. We laughed, enjoyed every little moment and created memories that I'll always cherish. If I could relive one day, this would definitely be one of them! 🥹💕❤️"
    },
    {
        image: "images/memory2.jpg",
        title: "A Little Temple Trip, A Lot of Memories",
        caption: "That day, we went to the temple together. ❤️ More than the visit, what made it special was all the things we shared with each other. So many conversations, little secrets and happy moments. It's always special when I have someone like you to share everything with. Forever grateful for these moments! 🫶. 🫶"
    },
    {
        image: "images/memory3.jpg",
        title: "Sunlight, Smiles & Memories",
        caption: "An early morning start, a beautiful temple visit and my favourite person beside me! ❤️ We started our day together, shared so many little things and created memories that will always stay close to my heart. No matter how many places we visit, it's the person beside me who makes every outing special. 🫶❤️"
    },
    {
        image: "images/memory4.jpg",
        title: "Endless Memories",
        caption: "That day, the bakery was almost empty, and it was just the two of us enjoying our little food party! 😂 Egg puffs, egg rolls, sandwiches… we literally had everything! And the funny part? One guy at the bakery kept looking at us! 🤣 We didn't care; we were busy eating, talking and enjoying our own little world. These silly moments with you are always priceless! ❤️🌸"
    },
    {
        image: "images/memory5.jpg",
        title: "Random Clicks, Extra Cuteness",
        caption: "No special plan, no special occasion… just us chilling at home! I had washed my hair that day and felt extra cute, so obviously we had to take pictures! 😂"
    },
    {
        image: "images/memory6.jpg",
        title: "Temple, Smiles & Food Therapy",
        caption: "After so many days, we finally went to the temple together again! Endless smiles, lots of conversations and then our favourite part — going to the hotel and enjoying good food! 🖤"
    }
];


let currentPhoto = 0;


function changePhoto(direction) {

    // If the last photo's NEXT button is clicked
    if (currentPhoto === memoriesData.length - 1 && direction === 1) {

        document.getElementById("memories").style.display = "none";
        document.getElementById("quiz").style.display = "block";

        currentQuestion = 0;
        score = 0;
        showQuestion();

        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    currentPhoto += direction;

    if (currentPhoto < 0) {
        currentPhoto = 0;
    }

    const photo = memoriesData[currentPhoto];

    document.getElementById("memory-photo").src = photo.image;
    document.getElementById("memory-photo").alt = photo.title;
    document.getElementById("memory-title").textContent = photo.title;
    document.getElementById("memory-caption").textContent = photo.caption;
    document.getElementById("photo-count").textContent =
        `PHOTO ${currentPhoto + 1} OF ${memoriesData.length}`;

    updatePhotoDots();
}


// GOLDEN PHOTO NAVIGATION DOTS

function updatePhotoDots() {
    const dotsBox = document.getElementById("photo-dots");

    dotsBox.innerHTML = "";

    memoriesData.forEach((photo, index) => {
        const dot = document.createElement("button");

        dot.className = "photo-dot";
        dot.textContent = "●";

        if (index === currentPhoto) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", function () {
            currentPhoto = index;
            const selectedPhoto = memoriesData[currentPhoto];

            document.getElementById("memory-photo").src = selectedPhoto.image;
            document.getElementById("memory-photo").alt = selectedPhoto.title;
            document.getElementById("memory-title").textContent = selectedPhoto.title;
            document.getElementById("memory-caption").textContent = selectedPhoto.caption;
            document.getElementById("photo-count").textContent =
                `PHOTO ${currentPhoto + 1} OF 6`;

            updatePhotoDots();
        });

        dotsBox.appendChild(dot);
    });
}

updatePhotoDots();

// GIFT BOX OPENING ANIMATION

let giftOpened = false;

function openGift() {
    if (giftOpened) return;
    giftOpened = true;

    const giftBox = document.getElementById("gift-box");
    const letter = document.getElementById("birthday-letter");
    const lid = document.querySelector(".gift-lid");

    // Gift lid slowly opens
    lid.style.transform = "translateY(-85px) rotate(-15deg)";

    // Golden sparkles rise from inside the gift box
    for (let i = 0; i < 45; i++) {
        const sparkle = document.createElement("span");

        sparkle.innerHTML = ["✨", "✦", "⭐", "💛"][
            Math.floor(Math.random() * 4)
        ];

        sparkle.style.position = "fixed";
        sparkle.style.left =
            (giftBox.getBoundingClientRect().left + 95 +
            (Math.random() * 100 - 50)) + "px";

        sparkle.style.top =
            (giftBox.getBoundingClientRect().top + 100) + "px";

        sparkle.style.fontSize = (12 + Math.random() * 18) + "px";
        sparkle.style.pointerEvents = "none";
        sparkle.style.zIndex = "9999";

        document.body.appendChild(sparkle);

        sparkle.animate([
            {
                transform: "translateY(0) scale(0.3)",
                opacity: 0
            },
            {
                transform: `translateY(-${120 + Math.random() * 250}px) scale(1.4)`,
                opacity: 1
            },
            {
                transform: `translateY(-${250 + Math.random() * 200}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 1800 + Math.random() * 1200,
            easing: "ease-out"
        });

        setTimeout(() => sparkle.remove(), 3200);
    }

    // Birthday letter unfolds
    setTimeout(() => {
        giftBox.style.display = "none";
        letter.style.display = "block";

        requestAnimationFrame(() => {
            letter.style.transition =
                "transform 1.5s ease, opacity 1.5s ease";
            letter.style.transform = "scaleY(1)";
            letter.style.opacity = "1";
        });
    }, 1200);
}


// ENTER OUR LITTLE WORLD

function enterWorld() {

    document.getElementById("gift-screen").style.display = "none";

    const home = document.getElementById("home");
    home.style.display = "flex";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// APPRECIATION QUOTES
const specialQuotes = [
    "You're not just my best friend, you're my soulmate. ❤️",

    "Among all the people I've met, you're one of the best souls. ✨",

    "You're my happiness, my comfort and my favourite person. 🥹",

    "Five years of friendship, a million memories and forever to go. 💛",

    "No matter how many people come into my life, you'll always have a special place in my heart.",

    "You are irreplaceable, Gowrii. My forever person! ❤️"
];

let currentQuote = 0;


function nextQuote() {

    const quoteElement = document.getElementById("special-quote");
    const countElement = document.getElementById("quote-count");
    const nextButton = document.getElementById("next-quote");

    // Last quote: open photo memories
    if (currentQuote === specialQuotes.length - 1) {

        document.getElementById("appreciation").style.display = "none";
document.getElementById("ready-page").style.display = "flex";

        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    quoteElement.style.opacity = "0";

    setTimeout(() => {

        currentQuote++;

        quoteElement.textContent = specialQuotes[currentQuote];

        countElement.textContent =
            `${currentQuote + 1} / ${specialQuotes.length}`;

        quoteElement.style.opacity = "1";

        if (currentQuote === specialQuotes.length - 1) {
            nextButton.textContent = "VIEW SURPRISE ✨";
        }

    }, 600);
}

function showSurprise() {
    document.getElementById("ready-page").style.display = "none";
    document.getElementById("surprise-page").style.display = "flex";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function openMemories() {
    document.getElementById("surprise-page").style.display = "none";
    document.getElementById("memories").style.display = "block";
    currentPhoto = 0;
    changePhoto(0);
    updatePhotoDots();
    window.scrollTo({ top: 0, behavior: "smooth" });
}
function showThankYou() {
    document.getElementById("emotional-letter").style.display = "none";

    document.getElementById("thank-you").style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
function replayWebsite() {
    document.getElementById("thank-you").style.display = "none";

    document.getElementById("gift-screen").style.display = "flex";

    document.getElementById("birthday-letter").style.display = "none";

    document.getElementById("gift-box").style.display = "block";

    document.querySelector(".gift-lid").style.transform = "none";

    giftOpened = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
const birthdayMusic = document.getElementById("birthday-music");
const musicToggle = document.getElementById("music-toggle");

birthdayMusic.volume = 0.25;

function toggleMusic() {
    if (birthdayMusic.paused) {
        birthdayMusic.play()
            .then(() => {
                musicToggle.textContent = "🎵 PAUSE MUSIC";
            })
            .catch(error => {
                alert("Please check your music file!");
                console.log(error);
            });
    } else {
        birthdayMusic.pause();
        musicToggle.textContent = "🎵 PLAY MUSIC";
    }
}