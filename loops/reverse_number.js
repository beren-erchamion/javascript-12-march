// Reverse a Number
// Ask the user for a number and reverse the digits.
// Example:
// Input: 1234
// Output: 4321
// Use a while loop.

const prompt = require("prompt-sync")();
a = prompt ("Input a number to reverse it: ");

let rev=0;
let n=Number(a);
while(n>0){
    rev = (rev*10) + (n%10);
    n=Math.floor(n/10);
}
console.log(rev);