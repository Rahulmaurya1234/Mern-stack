// 5. Prime Number

// Question:
// Ek integer N diya gaya hai. Check karo ki number prime hai ya nahi.

// Input: 13
// Output: Prime

// Input: 12
// Output: Not Prime
let n =7
function prime(n){
    if (n ===2){
       return " prime";
    }
    for (let i = 2; i<n;i++){
        if (n%i===0){
            // console.log("Not Prime");
            return "Not prime";
        }
    }
    return " prime";
}
let ans = prime(n);
console.log(ans)