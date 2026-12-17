
const movies = [
    {
        id: "episode1",
        title: "Episode I: The Phantom Menace",
        clues: [
            "QUOTE 1: The ability to speak does not make you intelligent.",
            "QUOTE 2: Let's try spinning, that's a good trick!.",
            "QUOTE 3: Fear is the path to the dark side. Fear leads to anger. Anger leads to hate. Hate leads to suffering."
        ]
    },
    {
        id: "episode2",
        title: "Episode II: Attack of the Clones",
        clues: [
            "QUOTE 1: You wanna buy some death sticks?",
            "QUOTE 2: I killed them. They're dead, every last one of them. And not just the men. But the women, and the children, too. They were animals, so I slaughtered them like animals!",
            "QUOTE 3: I don't like sand. It's rough, course, and it gets everywhere."
        ]
    },
    {
        id: "episode3",
        title: "Episode III: Revenge of the Sith",
        clues: [
            "QUOTE 1: Hello there!",
            "QUOTE 2: Only a Sith deals in absolutes.",
            "QUOTE 3: You were the chosen one! It was said that you would destroy the Sith, not join them! Bring balance to the Force, not leave it in darkness!"
        ]
    },
    {
        id: "episode4",
        title: "Episode IV: A New Hope",
        clues: [
            "QUOTE 1: I find your lack of faith disturbing.",
            "QUOTE 2: These aren't the droids you're looking for.",
            "QUOTE 3: May the Force be with you."
        ]
    },
    {
        id: "episode5",
        title: "Episode V: The Empire Strikes Back",
        clues: [
            "QUOTE 1: No! Do, or do not. There is no try.",
            "QUOTE 2: Size matters not. Look at me. Judge me by my size, do you?",
            "QUOTE 3: No, Luke. I am your father."
        ]
    },
    {
        id: "episode6",
        title: "Episode VI: Return of the Jedi",
        clues: [
            "QUOTE 1: And now, young Skywalker, you...will...die!",
            "QUOTE 2: It's a trap!",
            "QUOTE 3: I am a Jedi, like my father before me."
        ]
    },
    {
        id: "episode7",
        title: "Episode VII: The Force Awakens",
        clues: [
            "QUOTE 1: It's true. All of it.",
            "QUOTE 2: I know what I have to do, but I don't know if I have the strength to do it.",
            "QUOTE 3: Chewie. We're home."
        ]
    },
    {
        id: "episode8",
        title: "Episode VIII: The Last Jedi",
        clues: [
             "QUOTE 1: You are no Vader. You are just a child in a mask.",
            "QUOTE 2: Let the past die. Kill it, if you have to.",
            "QUOTE 3: The Rebellion is reborn today. The war is just beginning. And I will not be the last Jedi."
        ]
           
    },
    {
        id: "episode9",
        title: "Episode IX: The Rise of Skywalker",
        clues: [ 
            "QUOTE 1: They fly now?",
            "QUOTE 2: We've passed on all we know. A thousand generations live in you now. But this is your fight.",
            "QUOTE 3: My name is Rey Skywalker."
        ]
           
    },
    {
        id: "rogue-one",
        title: "Rogue One: A Star Wars Story",
        clues: [
            "QUOTE 1: I am one with the Force, and the Force is with me.",
            "QUOTE 2: You aren't the only one who lost everything.",
            "QUOTE 3: Rebellions are built on hope."
        ]
    },
    {
        id: "solo",
        title: "Solo: A Star Wars Story",
        clues: [
            "QUOTE 1: 190 years old? You look great!",
            "QUOTE 2: I don't like it, I don't agree with it, but I accept it.",
            "QUOTE 3: I'm gonna be a pilot. Best in the galaxy."
        ]
    },
    {
        id: "mandalorian-grogu",
        title: "The Mandalorian and Grogu",
        clues: [
            "QUOTE 1: The old protect the young and the young protect the old.",
            "QUOTE 2: I'm my own man. And I'm not afraid to fight for what I have. To earn it. To prove myself to everyone.",
            "QUOTE 3: This is the way."
        ]
    }
];

const TEST_MODE = false;

let currentMovie = null;
let previousMovieId = null;
let currentAttempt = 0;
let gameOver = false;

const quizForm = document.getElementById("quiz-form");
const movieGuess = document.getElementById("movie-guess");
const quoteDisplay = document.getElementById("quote-display");
const attemptCounter = document.getElementById("attempt-counter");
const gameStatus = document.getElementById("game-status");
const r2Message = document.getElementById("r2-message");
const feedbackArea = document.getElementById("feedback");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackMessage = document.getElementById("feedback-message");
const feedbackImage = document.getElementById("feedback-image");
const nextGameButton = document.getElementById("next-game");
const submitButton = document.getElementById("submit-guess");
const quizPanel = document.querySelector(".quiz-panel");

const successSound = new Audio("sounds/success.mp3");
const failureSound = new Audio("sounds/failure.mp3");

function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
}

function selectRandomMovie() {
    const availableMovies = movies.filter(
        movie => movie.id !== previousMovieId
    );

    const randomIndex = Math.floor(
        Math.random() * availableMovies.length
    );

    return availableMovies[randomIndex];
}


function startGame() {
    if (TEST_MODE) {
        currentMovie = movies.find(movie => movie.id === "episode4");
    } else {
        currentMovie = selectRandomMovie();
    }

    previousMovieId = currentMovie.id;
    currentAttempt = 0;
    gameOver = false;

    quizPanel.classList.remove("correct-state", "incorrect-state");

    feedbackImage.src = "images/R2D2neutral.jpg";
    feedbackImage.alt = "R2-D2 welcoming the player";
    feedbackImage.hidden = false;

    r2Message.hidden = false;

    quizForm.hidden = false;
    movieGuess.disabled = false;
    submitButton.disabled = false;
    movieGuess.value = "";

    feedbackArea.hidden = true;
    nextGameButton.hidden = true;

    r2Message.textContent =
        "BEEP BOOP. Welcome, player. Identify the Star Wars film associated with the following dialogue.";

    gameStatus.textContent = "AWAITING PLAYER";

    updateGameDisplay();
}


function updateGameDisplay() {
    quoteDisplay.textContent = currentMovie.clues[currentAttempt];

    attemptCounter.textContent =
        `ATTEMPT ${currentAttempt + 1} OF 3`;
}

function showReaction(image, alt, title, message) {
    feedbackImage.src = image;
    feedbackImage.alt = alt;
    feedbackImage.hidden = false;

    r2Message.hidden = true;

    feedbackArea.hidden = false;
    feedbackTitle.textContent = title;
    feedbackMessage.textContent = message;
}

function endGame(won) {
    gameOver = true;

    quizForm.hidden = true;
    movieGuess.disabled = true;
    submitButton.disabled = true;

    if (won) {
        gameStatus.textContent = "MISSION SUCCESS";

        quizPanel.classList.remove("incorrect-state");
        quizPanel.classList.add("correct-state");

        showReaction(
            "images/R2D2happy.jpg",
            "Happy R2-D2 celebrating",
            "BEEP BEEP BOOP! WELL DONE, PILOT.",
            `You correctly identified ${currentMovie.title}! R2-D2 is impressed with your knowledge of the Galactic archives.`
        );

        playSound(successSound);

    } else {
        gameStatus.textContent = "MISSION FAILED";

        quizPanel.classList.remove("correct-state");
        quizPanel.classList.add("incorrect-state");

        showReaction(
            "images/R2D2sad.jpg",
            "Sad R2-D2 reacting to the failed mission",
            "BWAAAAH. MISSION FAILED.",
            `All three attempts have been exhausted. The correct answer was ${currentMovie.title}. R2-D2 recommends additional archive training.`
        );

        playSound(failureSound);
    }

    nextGameButton.hidden = false;
}

quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (gameOver) {
        return;
    }

    const guess = movieGuess.value;

    if (!guess) {
        return;
    }

    if (guess === currentMovie.id) {
        endGame(true);
        return;
    }

    currentAttempt++;

    if (currentAttempt >= 3) {
        endGame(false);
        return;
    }

    gameStatus.textContent = "INCORRECT IDENTIFICATION";

    quizPanel.classList.remove("correct-state");
    quizPanel.classList.add("incorrect-state");

    showReaction(
        "images/R2D2sad.jpg",
        "Sad R2-D2 reacting to an incorrect guess",
        "BEEP BOOP. INCORRECT.",
        "That answer was incorrect. ACCESSING ADDITIONAL ARCHIVE DATA... Prepare for another quote."
    );

    playSound(failureSound);

    movieGuess.value = "";

    updateGameDisplay();
});

nextGameButton.addEventListener("click", function() {
    startGame();
});

startGame();
