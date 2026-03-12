// Count Digits
// Ask the user for a number and write a program to count how many digits it has.
// Example:
// Input: 54321
// Output: 5 digits
// Use a while loop.

const prompt = require("prompt-sync")();
a = prompt ("Input a number to check how many digits it has: ");
let size=0;
for(let val of a){
    size=size+1;
}
console.log(a, " has ",size, " digit(s).");