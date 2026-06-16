// 7. Palindrome Number

// Question:
// Ek integer N diya gaya hai. Check karo ki number palindrome hai ya nahi.

// Input: 121
// Output: Palindrome

// Input: 123
// Output: Not Palindrome

let n = 121;
let arr = n.toString().split("");
let i=0;
let j=arr.length-1;
while(i<=j){
    if (i===j){
        console.log('Palindrome');
    }
    if (arr[i]!=arr[j]){
        console.log('NotPalindrome');
        break; 
    }
    i++;
    j--;
    
}
