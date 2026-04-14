const readline = require('readline-sync');
let welcome = readline.question("Welcome! What is your name? ");
let falsy = readline.question("Which value is considered falsy in JavaScript?: Apple, 0, or -57 ");
let addition = readline.question("If you try to add the number 5 and the string value of 9 together using JS, what would it output? ");
let conversions = readline.question("What type of conversions are automatic in JavaScript? ");
let types = readline.question("What JavaScript data types store collections of related data? ");
let operator = readline.question("What is the name of the operator that returns the data type of a value? ");
console.log(welcome + " " + falsy + " " +  addition + " " +  conversions + " " +  types + " " +  operator);