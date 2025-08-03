let prompt = require('prompt-sync')();

console.log("Welcome to Send Money Securely! The World's NO. 1 Banking App.");
console.log("Currently, the maximum amount you can send is 1,000,000 KES.");
let enteredAmountInput = prompt('How much would you like to send today? (KES): ');
let enteredAmount = Number(enteredAmountInput);

if (enteredAmountInput.trim() === '' || isNaN(enteredAmount)) {
    console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
    console.log("Invalid Value!");
    console.log("Terminating Application...");
    process.exit();
}

if (enteredAmount > 1000000) {
    console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
    console.log("Sorry! We can't send the amount you've entered as it exceeds our maximum limit! Try Again!");
    console.log("Thank you for using Send Money Securely!");
    process.exit();
} else if (enteredAmount < 10) {
    console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
    console.log("Sorry! The amount you entered was too little! Try Again!");
    console.log("Thank you for using Send Money Securely!");
    process.exit();
}    


let estimateTransactionFee = enteredAmount * 0.015;

if (estimateTransactionFee < 10) {
    estimateTransactionFee = 10;
} else if (estimateTransactionFee > 70) {
    estimateTransactionFee = 70;
}


let amountToSend = (enteredAmount + estimateTransactionFee);

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log("You're sending " + enteredAmount + " KES");
console.log("The transaction fee is " + estimateTransactionFee + " KES");
console.log("Your total to be debited will be " + amountToSend + " KES");

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log(amountToSend + " KES" + ' Sent Successfully!');
console.log("Thank you for using Send Money Securely!");
