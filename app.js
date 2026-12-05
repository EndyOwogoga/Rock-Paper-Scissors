//Write a logic to get the computer choice
//write a function that randomly returns "rock", "paper" or "scissors".
//write a conditional statement using Math.random to return one of the multiple choice stings


//Correction
function getComputerChoice(){
    const randomChoice = Math.random();
    if (randomChoice < 1 / 3){
        return "rock";
    }else if(randomChoice < 2 / 3){
        return "paper";
    }else{
        return "scissors"
    }
}
console.log(getComputerChoice());

// function getComputerChoice(){
//     const randomChoice = Math.floor(Math.random() * 3);
//     if (randomChoice === 2){
//         return "rock";
//     }else if(randomChoice === 1){
//         return "paper";
//     }else{
//         return "scissors"
//     }
// }
// console.log(getComputerChoice());