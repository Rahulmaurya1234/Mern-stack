1. var, let, const me difference?

Expected answer:

var function scoped hota hai
let aur const block scoped hote hain
const ko reassign nahi kar sakte
var redeclare ho sakta hai

var a = 10
var a = 20 // allowed

let b = 10
// let b = 20 ❌ error

const c = 10
// c = 20 ❌ error

2. Scope kya hota hai?

{
   var a = 10
   let b = 20
}

console.log(a) // 10
console.log(b) // error

Question:
Why a accessible but b not?

Answer:
var block scope follow nahi karta.

3. Hoisting kya hai?
console.log(a)
var a = 10
Output: undefined

Because internally:
var a
console.log(a)
a = 10

4. let hoisting output

console.log(a)
let a = 10
Output: ReferenceError: Cannot access 'a' before initialization

Reason:
Temporal Dead Zone (TDZ)

5. Temporal Dead Zone kya hota hai?

let aur const declaration se pehle access nahi kar sakte.

console.log(a) // TDZ
let a = 5

6. const object change ho sakta hai?

const user = {
   name: "Aman"
}

user.name = "Rahul"

console.log(user.name)

Output:

Rahul

Question:
Why allowed?

Answer:
Object mutable hai. Reference same hai.

But:

user = {}

❌ Error

7. Loop wala famous question

for(var i=0; i<3; i++){
   setTimeout(() => {
      console.log(i)
   },1000)
}

Output:

3
3
3

Why?

Because var function scoped hai.

8. Same with let
for(let i=0; i<3; i++){
   setTimeout(() => {
      console.log(i)
   },1000)
}
Output:

0
1
2
Because let har iteration ka alag block scope banata hai.

Tricky Output Questions:
Q1:
var a = 10

function test(){
   console.log(a)
   var a = 20
}

test()

Output:

undefined

Q2
let a = 10

{
   let a = 20
   console.log(a)
}

console.log(a)

Output:

20
10

Q3:
const arr = [1,2]

arr.push(3)

console.log(arr)

Output:

[1,2,3]

Best Practice Answer

A good professional answer:

Default → const
If value changes → let
Avoid var

Example:

const API_URL = "abc"

let count = 0
count++

"var causes unexpected bugs because of function scope and hoisting, therefore modern JavaScript prefers let and const."



Interviewer Follow-up Questions

They may ask:

Why let introduced in ES6?
Why avoid var in modern JS?
Difference between block scope and function scope?
Memory allocation difference?
Best practice: when to use let vs const?
Can const make object immutable?
Difference between hoisting and TDZ?


pefer not to use var because of issue  in block scope function scope and hoisting. let and const are block scoped and do not have hoisting issues like var. const is used for values that should not be reassigned, while let is used for variables that may change.

| Keyword | Scope          | Reassign | Redeclare | Hoisting               |
| ------- | -------------- | -------- | --------- | ---------------------- |
| `var`   | Function scope | ✅        | ✅         | Hoist hota hai         |
| `let`   | Block scope    | ✅        | ❌         | Hoist hota hai but TDZ |
| `const` | Block scope    | ❌        | ❌         | Hoist hota hai but TDZ |
