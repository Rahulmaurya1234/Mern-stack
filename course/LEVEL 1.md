## Learn

* [ ] Data Types
* [ ] Operators
* [ ] Type Conversion
* [ ] if else
* [ ] switch
```
ECMAScript is the official standard/script specification for JavaScript.
ES6 is the 6th version of that standard, released in 2015.
ES6 introduced many modern JavaScript features such as:

let and const
Arrow functions ()=>{}
Classes
Template literals
Promises
Modules (import/export)
Destructuring
Spread operator ...
```
## Data Types
JavaScript has several data types, including:

Primitive Types:

Number: let num = 42;
String: let str = 'Hello';
Boolean: let isAdmin = true;
Null: let nothing = null;
Undefined: let notDefined;
Symbol (ES6+): let sym = Symbol('unique');
BigInt (ES2020+): let bigInt = 1234567890123456789012345678901234567890n;
Reference Types:

Object: let person = { name: 'John', age: 30 };
Array: let fruits = ['apple', 'banana', 'cherry'];
Function: function greet() { console.log('Hello'); }

let num = 42;
let str = 'Hello';
let isAdmin = true;

console.log(typeof num);    // "number"
console.log(typeof str);    // "string"
console.log(typeof isAdmin); // "boolean"

symbol key uniq bnane ke liye use hota hai.
const id = Symbol();

const user = {
  [id]: 100
};



Operators
JavaScript has various operators for performing different operations.

Arithmetic Operators:

+, -, *, /, %, **
Comparison Operators:

==, !=, ===, !==, >, <, >= , <=
Logical Operators:

&& (AND), || (OR), ! (NOT)
Assignment Operators:

=, +=, -=, *=, /=, %=, etc.

let a = 10;
let b = 5;

console.log(a + b);  // 15
console.log(a > b);  // true
console.log(a && b); // 5 (truthy values)

Type Conversion
Type conversion is the process of converting a value from one data type to another.

Implicit Conversion:

JavaScript automatically converts types in certain situations.
Explicit Conversion:

Using functions like Number(), String(), Boolean() to convert types.
Example:

let num = '42';
let convertedNum = Number(num);

console.log(typeof num);         // "string"
console.log(typeof convertedNum); // "number"
console.log(convertedNum);        // 42

if-else Statements
if-else statements are used for conditional execution.

Syntax:
javascript
if (condition) {
  // code to execute if condition is true
} else {
  // code to execute if condition is false
}
let age = 25;
if (age >= 18) {
  console.log('You are an adult.');
} else {
  console.log('You are not an adult.');
}

switch Statements
switch statements are used to execute different blocks of code based on different conditions.

Syntax:

let day = 'Monday';
switch (day) {
  case 'Monday':
    console.log('Today is Monday.');
    break;
  case 'Tuesday':
    console.log('Today is Tuesday.');
    break;
  default:
    console.log('Today is not Monday or Tuesday.');
}