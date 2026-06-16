// 8. Armstrong Number

// Question:
// Ek 3-digit integer N diya gaya hai. Check karo ki number Armstrong hai ya nahi.

// Input: 153
// Output: Armstrong

// Explanation:

// 1³ + 5³ + 3³
// = 1 + 125 + 27
// = 153

// Input: 123
// Output: Not Armstrong

let n =123;
let arr = n.toString().split("");
for (let i= 0; i<arr.length; i++){
    let m =Number(arr[i]);
    console.log(m);
}