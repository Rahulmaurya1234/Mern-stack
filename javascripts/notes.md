Hoisting ek JavaScript ka behaviour hai jisme variable aur function declarations ko code run hone se pehle upar utha liya jaata hai (hoist kiya jaata hai) — chahे unhe code mein neeche likha ho.

# JavaScript Notes

## 1. Variables

Variable memory me data store karne ke liye use hota hai.

### var

```js
var age = 20;
```

* Redeclare kar sakte hain
* Reassign kar sakte hain
* Hoisting me undefined milta hai

### let

```js
let age = 20;
```

* Redeclare nahi kar sakte
* Reassign kar sakte hain
* TDZ (Temporal Dead Zone) me rehta hai

### const

```js
const age = 20;
```

* Redeclare nahi kar sakte
* Reassign nahi kar sakte
* TDZ me rehta hai

---

## 2. Reassign vs Redeclare

### Reassign

Same variable ki value badalna

```js
let age = 20;
age = 25;
```

### Redeclare

Same naam se dubara variable banana

```js
let age = 20;
let age = 25; // Error
```

---

## 3. Data Types

### Primitive Data Types

* Number 
* String
* Boolean
* Undefined
* Null
* BigInt
* Symbol
javascript me 7 primitive data types hote hain.int and float nahi hote.number me dono aate hain.



Example:

```js
let age = 22;
let name = "Rahul";
let isStudent = true;
let city;
let value = null;
```

### Non Primitive Data Types

* Object
* Array
* Function

Example:

```js
const person = {
  name: "Rahul"
};

const arr = [1,2,3];

function greet(){}
```

---

## 4. Object

Object key-value pairs ka collection hota hai.

```js
const person = {
  name: "Rahul",
  age: 22
};
```

### Method

Object ke andar function ko method bolte hain.

```js
const person = {
  name: "Rahul",

  greet() {
    console.log("Hello");
  }
};
```

### this Keyword

Current object ko refer karta hai.

```js
const person = {
  name: "Rahul",

  greet() {
    console.log(this.name);
  }
};
```

Output:

```text
Rahul
```

---

## 5. Functions

Function reusable code block hota hai.

```js
function add(a,b){
  return a+b;
}
```

### Parameters

Function define karte waqt

```js
function add(a,b)
```

a aur b = Parameters

### Arguments

Function call karte waqt

```js
add(10,20);
```

10 aur 20 = Arguments

---

## 6. Return

```js
function square(num){
  return num*num;
}
```

Return value function ke bahar bhejta hai.

### Return na ho

```js
function test(){
  console.log("Hello");
}

let x = test();
console.log(x);
```

Output:

```text
Hello
undefined
```

Default return = undefined

---

## 7. Function Declaration

```js
function greet(){
  console.log("Hello");
}
```

### Hoisting

```js
greet();

function greet(){
  console.log("Hello");
}
```

Output:

```text
Hello
```

Poora function hoist hota hai.

---

## 8. Function Expression

```js
const greet = function(){
  console.log("Hello");
};
```

### Hoisting

```js
greet();

const greet = function(){
  console.log("Hello");
};
```

Output:

```text
ReferenceError
```

Function hoist nahi hota.

Variable TDZ me rehta hai.

---

## 9. Arrow Function

```js
const add = (a,b)=>{
  return a+b;
};
```

Short Form:

```js
const add = (a,b)=>a+b;
```

---

## 10. Hoisting

### var

```js
console.log(a);

var a = 10;
```

Output:

```text
undefined
```

### let

```js
console.log(a);

let a = 10;
```

Output:

```text
ReferenceError
```

### const

```js
console.log(a);

const a = 10;
```

Output:

```text
ReferenceError
```

### Function Declaration

```js
test();

function test(){
  console.log("Hello");
}
```

Output:

```text
Hello
```

---

## 11. TDZ (Temporal Dead Zone)

let aur const initialization se pehle access nahi kiye ja sakte.

```js
console.log(a);

let a = 10;
```

Output:

```text
ReferenceError
```

---

## 12. Errors

### ReferenceError

Variable exist nahi karta.

```js
console.log(name);
```

### TypeError

Galat type pe operation.

```js
let x = undefined;
x();
```

### SyntaxError

Syntax galat.

```js
if(
```

---

## 13. Conditions

### if

```js
if(age >= 18){
  console.log("Adult");
}
```

### if else

```js
if(age >= 18){
  console.log("Adult");
}
else{
  console.log("Minor");
}
```

### else if

```js
if(score >= 90){
  console.log("A");
}
else if(score >= 80){
  console.log("B");
}
else{
  console.log("C");
}
```

---

## 14. Operators

### Assignment

```js
=
```

### Equality

```js
==
```

Type conversion karta hai.

```js
5 == "5"
```

Output:

```text
true
```

### Strict Equality

```js
===
```

Value aur type dono compare karta hai.

```js
5 === "5"
```

Output:

```text
false
```

---

## 15. Division

### JavaScript

```js
10 / 3
```

Output:

```text
3.333333333
```

### Python ke // jaisa

```js
Math.floor(10/3);
```

Output:

```text
3
```

### Modulus

```js
10 % 3
```

Output:

```text
1
```

---

## 16. Callback Function

Jab ek function ko dusre function me argument ke roop me pass kiya jaye aur baad me call kiya jaye to use Callback Function bolte hain.

```js
function sayHi(){
  console.log("Hi");
}

function run(fn){
  fn();
}

run(sayHi);
```

sayHi = Callback Function

run = Higher Order Function

Output:

```text
Hi
```

---

## 17. Higher Order Function

Jo function:

1. Function ko argument me le
2. Ya function return kare

Use Higher Order Function bolte hain.

### Example 1

```js
function run(fn){
  fn();
}
```

### Example 2

```js
function outer(){

  function inner(){
    console.log("Hello");
  }

  return inner;
}
```

---

## 18. Callback vs Higher Order Function

```js
function greet(){
  console.log("Hello");
}

function execute(fn){
  fn();
}

execute(greet);
```

Callback Function:

```js
greet
```

Higher Order Function:

```js
execute
```

---

## 19. forEach

```js
const arr = [10,20,30];

arr.forEach(function(num){
  console.log(num);
});
```

forEach = Method

Callback:

```js
function(num){
  console.log(num);
}
```

Output:

```text
10
20
30
```

---

## 20. setTimeout

```js
setTimeout(function(){
  console.log("Hello");
},2000);
```

Callback:

```js
function(){
  console.log("Hello");
}
```

2 second baad output:

```text
Hello
```
| Method  | Time |
| ------- | ---- |
| push    | O(1) |
| pop     | O(1) |
| shift   | O(n) |
| unshift | O(n) |
| forEach | O(n) |
| map     | O(n) |
| filter  | O(n) |
| find    | O(n) |
| some    | O(n) |
| every   | O(n) |
| reduce  | O(n) |
| splice  | O(n) |
| slice   | O(n) |
