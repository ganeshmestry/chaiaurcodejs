let score = "44abc"; //string value not pure number. 
// let score = null; //will return 0 when converted to number. 
// let score = undefined; //will return NaN when converted to number.
// let score = true; //will return 1 when converted to number.

//console.log(typeof (score));
//console.log(typeof score);

let valueInNumber = Number(score); //converted in number using Number() function
//console.log(typeof valueInNumber);
//console.log(valueInNumber); //returns NaN if the string is not a pure number. If it is pure number then it will convert into number type. In this case it is not pure number so it returns NaN which stands for Not a Number. It is a special value in JavaScript which indicates that the value is not a valid number.

let isLoggedIn = 1; //number value

let booleanIsLoggedIn = Boolean(isLoggedIn); //converted in boolean using Boolean() function
console.log(booleanIsLoggedIn); //returns true if the number is not 0. If the number is 0 then it will return false. In this case it returns true because the number is 1 which is not 0. If we change the value of isLoggedIn to 0 then it will return false.  