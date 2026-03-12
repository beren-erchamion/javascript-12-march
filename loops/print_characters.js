// Print Characters of a Word
// Ask the user to enter a word and print each character using a for...of loop.
// Example:
// Input: hello
// Output:
// h
// e
// l
// l
// o

const prompt = require("prompt-sync")();
a = prompt("Input a word to print out its characters: ");
for (let val of a) {
    console.log(val);
}