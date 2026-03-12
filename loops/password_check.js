// Password Checker
// Ask the user to enter a password.
// Keep asking until the correct password "1234" is entered.
// Use a do...while loop.

const prompt = require("prompt-sync")();

let password=1234;
let input;
input = prompt("Enter the password: ")

if(input==password) {
    console.log("Welcome! You are logged in.");
}
else{
do{
    input = prompt("Wrong pssword. Try again: ");
}while(input!=password)

console.log("Welcome! You are logged in.");
}