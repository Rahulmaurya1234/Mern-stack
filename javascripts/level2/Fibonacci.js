// 4. Fibonacci

// Question:
// Ek integer N diya gaya hai. Fibonacci series ke pehle N terms print karo.

// Input: 7
// Output:

// 0 1 1 2 3 5 8

let n =10;
n1=0;
n2=1;
console.log(n1);
console.log(n2);
for (let i = 2 ; i<=n;i++){
    let n3;
    n3=n2+n1;
    console.log(n3);
    n1=n2;
    n2=n3;
}