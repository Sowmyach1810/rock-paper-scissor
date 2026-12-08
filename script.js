
const choices = document.querySelectorAll(".choice");

const result = document.getElementById("result");
const computerChoiceText = document.getElementById("computerChoice");

const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");
const drawScoreText = document.getElementById("drawScore");

const resetBtn = document.getElementById("resetBtn");

let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

const options = ["rock", "paper", "scissors"];

// Play the game
function playGame(playerChoice) {
    const computerChoice =
        options[Math.floor(Math.random() * options.length)];

    computerChoiceText.textContent =
        "Computer's choice: " + computerChoice.toUpperCase();

    if (playerChoice === computerChoice) {
        result.textContent = "It's a Draw! 🤝";
        drawScore++;
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        result.textContent = "You Win! 🎉";
        playerScore++;
    } else {
        result.textContent = "Computer Wins! 😃";
        computerScore++;
    }

    updateScore();
}

// Update scoreboard
function updateScore() {
    playerScoreText.textContent = playerScore;
    computerScoreText.textContent = computerScore;
    drawScoreText.textContent = drawScore;
}

// Choice button events
choices.forEach(function(button) {
    button.addEventListener("click", function() {
        const playerChoice = button.dataset.choice;
        playGame(playerChoice);
    });
});

// Reset scoreboard
resetBtn.addEventListener("click", function() {
    playerScore = 0;
    computerScore = 0;
    drawScore = 0;

    result.textContent = "Make your choice!";
    computerChoiceText.textContent = "Computer's choice: -";

    updateScore();
});
