// 3. Factorial

// Question:
// Ek integer N diya gaya hai. Uska factorial calculate karo.

let n=10;
function factorial(n){
    if(n<=1){
        return 1;
    }

    n=n*factorial(n-1);
    return n;
}
let ans = factorial(n);
console.log(ans);




// “Recursion may cause stack overflow for large inputs, and factorial grows quickly so we should use iterative approach with BigInt for large numbers.”

