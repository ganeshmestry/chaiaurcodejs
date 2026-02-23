const accountId = 186754
let accountEmail = "brucewayne@gmail.com"
var accountPassword = "IamBatman"
accountCity = "Gotham"

//lets try to change values
//accountId = 3 //gave error as trying to change into const variable which is not allowed.
console.log(accountId);

accountEmail = "stupidjoker@gmail.com"
accountPassword = "IamJoker"
accountCity = "Newyork"
console.table([accountId, accountEmail, accountPassword, accountCity]) //wrote this to avoid multiple console logs. Gave an array and output in table format.
/* Prefer not to use var as it is not safe and does not obey scope for a function/condition or even within code. this can be dangerous as variables with var can have replaced values while working in multiple scopes */

let accountState;
console.log(accountState); //undefined as no value assigned
