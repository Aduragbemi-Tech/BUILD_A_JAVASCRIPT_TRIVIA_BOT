let adjective = "awesome";
let noun = "Apple";
let verb = "eat";
let place = "Ikotun";
let adjective2 = "far";
let noun2 = "Cheese";
//string concatenation
let firstStory = "Once upon a time, there was a(n) "+adjective+" "+noun+" who loved to eat "+noun2+". The "+noun+ " lived in a "+place +" and had "+adjective2+" nostrils that blew fire when it was "+verb+".";

//console.log("First story: "+ firstStory);
/* WORDS YOU WANT TO COMMENT
adjective = "cool";
noun = "Grape";
verb = "slice";
place = "Egbeda";
adjective2 = "near";
noun2 = "Cheese";
*/
//string interpolation or string literal
let secondStory =`Once upon a time, there was a(n) ${adjective} ${noun} who loved to eat ${noun2}.The ${noun} lived in a ${place} and had ${adjective2} nostrils that blew fire when it was ${verb}.;`

//console.log(`Second story: ${secondStory}`);
let example = "Hello";
console.log(typeof example);
example = 42;
console.log(typeof example);
example ={word: "hello", age: 42};
console.log(typeof example);
let isUserLoggedIn = true;
console.log(typeof isUserLoggedIn);
let greeting = "hello";
console.log(greeting[0],greeting.length,greeting[2] );

let firstTwo = greeting[0] + greeting[1]; 
console.log(firstTwo);