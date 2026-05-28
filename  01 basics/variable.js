const accountId = 1234;
let accountName = "John Doe";
var accountBalance = 1000.50;
accountcity = "New York"; // This will create a global variable, which is not recommended

console.log("Account ID:", accountId);
console.log("Account Name:", accountName);
console.log("Account Balance:", accountBalance);
console.log("Account City:", accountcity);
console.table([accountBalance,accountName,accountId, accountcity])