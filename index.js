let prompt = require('prompt-sync')();

console.log("Welcome to Send Money Securely! The World's NO. 1 Banking App.");
let enteredAmount = Number(prompt('How much would you like to send today? (KES): '));


let basicTransactionFee = enteredAmount * 0.015;

if (basicTransactionFee < 10) {
    basicTransactionFee = 10
} else if (basicTransactionFee > 70) {
    basicTransactionFee = 70
}

let totalToBeDebited = enteredAmount + basicTransactionFee;

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log("You're sending " + enteredAmount + "/=");
console.log("The transaction fee is " + basicTransactionFee + "/=");
console.log("You're total to be debited will be " + totalToBeDebited + "/=");

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log('Money Sent Successfully!');
console.log("Thank you for using Send Money Securely!")

