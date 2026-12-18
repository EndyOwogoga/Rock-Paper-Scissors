//STEP 3
//Declare players score variables in the global scope

let computerScore = 0;
let humanScore = 0

//STEP 1
//Write a logic to get the computer choice
//write a function that randomly returns "rock", "paper" or "scissors".
//write a conditional statement using Math.random to return one of the multiple choice stings

function getComputerChoice(){
    const computerChoice = Math.random();
    if (computerChoice < 1 / 3){
        return "rock";
    }else if(computerChoice < 2 / 3){
        return "paper";
    }else{
        return "scissors"
    }
}
// console.log(getComputerChoice());


//STEP 2
//Write the logic to get human choice
//The game will be played by a human player
//Write a function that takes the user choice and returns it

function getHumanChoice(){  
    const humanChoice = prompt("Enter rock, paper, or scissors");

    if(humanChoice === null){
        return "";
    }
    return humanChoice.trim().toLowerCase();
}
// console.log(getHumanChoice());


//STEP 4
//Write the logic to play a single round
//Write a function that takes the both the human and computer player choices as arguments
//Increment the round winner's score and logs a winner announcement

function playRound(humanChoice, computerChoice){
     humanChoice = humanChoice.trim().toLowerCase();

     console.log("C:", computerChoice);
     console.log("H:", humanChoice);

    if(humanChoice === computerChoice){
        console.log("Tie! Please play again");

    }else if(
        (computerChoice === "rock" && humanChoice === "paper") ||
        (computerChoice === "paper" && humanChoice === "scissors") ||
        (computerChoice === "scissors" && humanChoice === "rock")
    ){
        humanScore += 1;
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);

    }else {
        computerScore += 1;
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    }
    
}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);


//STEP 5
//Write the logic to play the entire game
//Write a function that calls playRound to play 5 rounds
//Keep track of scores and declare a winner at the end of the game

function playGame() {
    humanScore = 0;
    computerScore = 0;

    for(let round = 1; round <= 5; round++){
        console.log(`------Round ${round}------`);


        if(humanSelection === null){
            console.log("Game cancelled");
            return;
        }
        
        if(humanSelection === ""){
            console.log("No choice entered. Game stopped.");
            return;
        }

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }

    console.log("------Final Result------");

    if(humanScore > computerScore) {
        console.log(`You win the game! (${humanScore} to ${computerScore})`);

    }else if(computerScore > humanScore) {
        console.log(`Computer wins the game! (${computerScore} to ${humanScore})`);

    }else {
        console.log(`It's a tie overall! (${humanScore} to ${computerScore})`);
    }
}
playGame();
