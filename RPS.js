//Step two - Write the logic to get the computer choice
function getComputerChoice() {
    let compChoice = Math.floor(Math.random() * 3)
    if (compChoice === 0) {
        return "rock";
    }
    else if(compChoice === 1) {
        return "paper";
    }
    else if(compChoice === 2) {
        return "scissors";
    }
}
//Step 3 - Write the logic to get the human choice
function getHumanChoice() {
    //Step 5.3 - make humChoice case-sensitive
    let humChoice = prompt("Your Choice: ", "Rock, Paper, Scissors").toLowerCase();
    return humChoice;
}
//Step 4 - Declare the players score variables
let humanScore = 0;
let computerScore = 0;

//Step 5 - Write the logic to play a single round
function playRound(humanChoice, computerChoice) {
    if (humanChoice === "rock" && computerChoice === "rock") {
        return "You Tie with the computer"
    }
    else if (humanChoice === "paper" && computerChoice === "paper") {
        return "You Tie with the computer"
    }
     else if (humanChoice === "scissors" && computerChoice === "scissors") {
        return "You Tie with the computer"
    }
    else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        return "You won. Rock crushes scissors";
    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        return "You won. Scissors cuts Paper";
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        return "You won. Paper covers Rock";
    }
    else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        return "You lose. Rock crushes Scissors"
    }
    else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        return "You lose. Scissors cuts Paper"
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        return "You lose. Paper covers Rock"
    }
}

//Step 6 - Write the logic to play the entire game
function playGame() {
    for (let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice()
        console.log(playRound(humanChoice, computerChoice));
    }

    if (humanScore > computerScore) {
        return "You have beaten the computer";
    }
    else if(computerScore > humanScore) {
        return "The computer has beaten you."
    }
    else {
        return "You tied with the computer. Try again."
    }
}

console.log(playGame());