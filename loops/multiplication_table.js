// Multiplication Table
// Ask the user for a number and print its multiplication table from 1 to 10 using a for loop.
// Example:
// 7 x 1 = 7
// 7 x 2 = 14

const prompt = require("prompt-sync")();

let num=prompt("Enter a number to get multliplication table: ");

for (let i=1; i<=10; i++) {
  console.log(num,"x",i," = ",(num*i));
}