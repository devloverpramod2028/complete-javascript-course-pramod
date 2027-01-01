/*let js = "amazing";

// if (js === "amazing") alert("JavaScript is Fun!");

console.log(40 + 8 + 23 - 10);

console.log("Pramod");
console.log(23);
// Declaring a variable

let firstName = "Pramod";
console.log(firstName);
console.log(firstName);
console.log(firstName);

//Uncaught SyntaxError: Invalid or unexpected token (at script.js:16:5) cannot use number at the starting
//let 3years = 3;

//Uncaught SyntaxError: Unexpected token 'if' (at script.js:20:5) also not allowed because if is reserve word

//let if = 24;

let _name = "Bikram"; //works
let $balance = 300; // also works because underscore (_) and dollar ($) are allowed

console.log(_name); // Bikram
console.log($balance); // 300

//writing descriptive name for variable is crucial

let job1 = "Factory worker";
let job2 = "Coder";

//Above code does not give us an error it works but not so descriptive  instead we can write

let myFirstJob = "Factory worker";
let myCurrentJob = "Coder";

//convention of using constant variable using uppercase

//let pi = 3.14; works not pretty good instead

let PI = 3.14;*/

//Data Types

/*let javaScriptIsFun = true;
console.log(javaScriptIsFun);

console.log(typeof true);
console.log(typeof javaScriptIsFun); //boolean
console.log(typeof 23);
console.log(typeof "pramod");

//reassign value

javaScriptIsFun = "Yes";
console.log(typeof javaScriptIsFun); //now string

//Dynamic type

let year;
console.log(year);
console.log(typeof year); //undefined

year = 1993;
console.log(year);
console.log(typeof year); //number

year = "1993";
console.log(year);
console.log(typeof year); //string
console.log(typeof null);//object
*/

//let const var

//let age = 30;
//age = 31;

//const birthYear = 1991;
//birthYear = 1990;
// Uncaught TypeError: Assignment to constant variable. at script.js:82:11

//const job;
//Uncaught SyntaxError: Missing initializer in const declaration (at script.js:85:7)

// var job = "programmer";
// job = "teacher"; //works however should avoid using
// console.log(job);

//Operator in JavaScrip + - * / etc

//Arithmatics operators

//const agePramod = 2030 - 1993;
//const ageSandhya = 2030 - 1997;

/*const currentYear = 2030;
const agePramod = currentYear - 1993;
const ageSandhya = currentYear - 1997;
console.log(agePramod, ageSandhya);

console.log(agePramod * 2, agePramod / 2);

const firstName = "Pramod";
const lastName = "Ghimire";
console.log(firstName + " " + lastName); //concatenation
console.log(`${firstName} ${lastName}`); //Template literals*/

//Assignment operator =
/*let x = 10 + 5; //15
x += 10; //15 + 10 = 25
x *= 4; //25 * 4 =100
x++; //increase value of x by 1
x--;

console.log(x);

//Comparision operator > < >= <= produces boolean value either true or false.

console.log(agePramod > ageSandhya); //true
console.log(agePramod < ageSandhya); //false

console.log(agePramod >= 37); //true
console.log(agePramod > 37); //false
*/

//operaator precedence

const now = 2030;
const agePramod = now - 1993;
const ageSandhya = now - 1997;

//assignment operator has lower priority than minus so first now - 1993 calculate and assign value to age

console.log(2 + 5 * 7); //37 not 49

let x, y;

x = y = 25 - 10 - 5;
console.log(x);
console.log(y); //both logs 10

// taking decision using if else if and else

/*if (true) {
        run this line
    } else if(true) {
        //if first conditions false than run this
    } else {
        //if both conditions are false run this
    }*/

const age = 19;
const isOldEnough = age >= 18; //include 18

if (isOldEnough) {
  console.log("You can apply for driving license!");
}
