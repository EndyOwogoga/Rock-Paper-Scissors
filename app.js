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
console.log(getComputerChoice());


//STEP 2
//Write the logic to get human choice
//The game will be played by a human player
//Write a function that takes the user choice and returns it

function getHumanChoice(){  
    const humanChoice = prompt("Enter rock, paper, or scissors");
    return humanChoice.trim().toLowerCase();
}

console.log(getHumanChoice());

