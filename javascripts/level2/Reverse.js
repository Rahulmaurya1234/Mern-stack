// 6. Reverse Number

// Question:
// Ek integer N diya gaya hai. Number ko reverse karke print karo.

// Input: 12345
// Output: 54321

let n = 1234;
let m = String(n).split('');  // ✅ string → array

let i = 0;
let j = m.length - 1;

while(i < j){
    let temp = m[i];
    m[i] = m[j];
    m[j] = temp;

    i++;
    j--;
}

console.log(m.join(''));  // ✅ array → string