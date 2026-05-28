# what is scope ?
Scope determines where variables and functions are accessible in a program

"Variable ko kaha se access kar sakte hain."


# WHAT IS VARIABLE ?
"A variable is a named container used to store data values in memory."

Variable ek container hota hai jo data store karta hai.
"Variable is a container used to store data."

# Difference between variable declaration and initialization

let a      // declaration

a = 10     // initialization

# Why let Introduced in ES6?
let was introduced to make JavaScript variables safer and more predictable than var."

"let was introduced in ES6 to overcome the limitations of var, especially issues related to function scope, hoisting, and unintended variable access. let provides block scope and safer variable handling."

| Problem in `var`      | Solution by `let`     |
| --------------------- | --------------------- |
| No block scope        | Block scope           |
| Hoisting confusion    | TDZ safety            |
| Redeclaration allowed | Prevent redeclaration |
| Loop bugs             | Separate block memory |



# Why avoid var in modern JS?
"var is avoided in modern JavaScript because it is function scoped, allows redeclaration, and can cause hoisting-related bugs. let and const provide block scope and safer variable behavior."

# Difference between block scope and function scope?
"Function scope means a variable is accessible only inside a function, while block scope means a variable is accessible only inside the block {} where it is declared."

# Memory allocation difference?
"var is hoisted and initialized with undefined during memory allocation, whereas let and const are hoisted but remain uninitialized in the Temporal Dead Zone until execution reaches their declaration."
# Why const is used?
"const is used to declare variables that should not be reassigned after their initial assignment, providing immutability for the variable reference."

# Best practice: when to use let vs const?
"Use const by default for variables that won't be reassigned, and use let only when you need to reassign the variable. This promotes immutability and makes code easier to understand."

# Can const make object immutable?
"const does not make an object immutable; it only prevents reassignment of the variable reference. The properties of a const object can still be modified."

const sirf variable ka reference change hone se rokta hai, object ke andar ki values change hone se nahi.
const user = {
   name: "Rahul",
   age: 20
}
user.name = "Aman"

console.log(user)
# Difference between hoisting and TDZ?
"Hoisting is the behavior where variable and function declarations are moved to the top of their scope during compilation, while the Temporal Dead Zone (TDZ) is the period between the start of a block and the point where a let or const variable is declared, during which the variable cannot be accessed
and will throw a ReferenceError if accessed."