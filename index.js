// index.js

// 1. Import the readline-sync module
const readline = require('readline-sync');

console.log("=========================================");
console.log("       WELCOME TO CHARACTER CHECKER      ");
console.log("=========================================\n");

// Requirement 1: Prompt the user for a word or phrase
const userPhrase = readline.question("Please enter a word or phrase: ");

// Requirement 2: Prompt the user for an index number
// We subtract 1 from length because strings are 0-indexed
const maxIndex = userPhrase.length - 1;
const indexInput = readline.question(`\nEnter an index number to look up (0 to ${maxIndex}): `);

// Convert the input string to a number type
const targetIndex = Number(indexInput);

// Requirement 3: Use bracket notation to access the character
const foundCharacter = userPhrase[targetIndex];

// Requirement 4: Print out the character (with a basic safety check for valid indices)
console.log("\n-----------------------------------------");
if (foundCharacter !== undefined) {
    console.log(`Success! The character at index ${targetIndex} is: "${foundCharacter}"`);
} else {
    console.log(`Error: Index ${indexInput} is out of bounds for that phrase.`);
}
console.log("-----------------------------------------");