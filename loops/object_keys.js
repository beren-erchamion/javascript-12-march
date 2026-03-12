// Print Object Keys
// Given the object:
// let user = {
// username: "alex",
// age: 21,
// city: "Delhi"
// };
// Use a for...in loop to print all keys of the object.
// Example output:
// username
// age
// city

const prompt = require("prompt-sync")();
let name = prompt("Enter your username: ");
let num = prompt ("Enter your age: ");
let place = prompt ("Enter your city: ");
let user={
    Username: name,
    Age: num,
    City : place,
}
console.log("Welcome ",name,"!")
for(let key in user){
     console.log(key,"=",user[key]);
}