//your JS code here. If required.

const player1Input = document.getElementById("player-1");
const player2Input = document.getElementById("player-2");
const submitButton = document.getElementById("submit");

const playerForm = document.getElementById("player-form");
const gameBoard = document.getElementById("game-board");
const message = document.querySelector(".message");

const cells = document.querySelectorAll(".cell");

let players = [];
let currentPlayer = 0;
let gameActive = true;

const winningCombinations = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["1", "4", "7"],
    ["2", "5", "8"],
    ["3", "6", "9"],
    ["1", "5", "9"],
    ["3", "5", "7"]
];

submitButton.addEventListener("click", function () {
    const player1 = player1Input.value.trim();
    const player2 = player2Input.value.trim();

    if (player1 === "" || player2 === "") {
        alert("Please enter both player names");
        return;
    }

    players = [
        { name: player1, symbol: "x" },
        { name: player2, symbol: "o" }
    ];

    playerForm.style.display = "none";
    gameBoard.style.display = "block";

    message.textContent = players[currentPlayer].name + ", you're up";
});

cells.forEach(cell => {
    cell.addEventListener("click", function () {
        if (!gameActive || cell.textContent !== "") {
            return;
        }

        const player = players[currentPlayer];

        cell.textContent = player.symbol;

        if (checkWinner()) {
            message.textContent = player.name + " congratulations you won!";
            gameActive = false;
            return;
        }

        if ([...cells].every(cell => cell.textContent !== "")) {
            message.textContent = "It's a draw!";
            gameActive = false;
            return;
        }

        currentPlayer = currentPlayer === 0 ? 1 : 0;

        message.textContent = players[currentPlayer].name + ", you're up";
    });
});

function checkWinner() {
    return winningCombinations.some(combination => {
        return combination.every(id => {
            return document.getElementById(id).textContent === players[currentPlayer].symbol;
        });
    });
}
