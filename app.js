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
