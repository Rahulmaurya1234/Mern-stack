// Sum 1 to N
// Ek integer N diya gaya hai. 1 se N tak ke sabhi numbers ka sum nikalo.

// let n = 10;
// let m=n*(n+1)/2;
// console.log(m);

// let n = 10;
// let i = 0;
// while (1<=n){
//     i=i+n;   
//     n--;

// }
// console.log(i)


let n = 10 ;

function sum(n){
    if (n<=1){
        return n
    }
    n=n+sum(n-1);
    return n
}

let m=sum(n);
console.log(m)