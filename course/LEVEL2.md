for Loop

Jab pata ho kitni baar loop chalana hai.

Syntax
for (initialization; condition; increment/decrement) {
    // code
}


for (let i = 1; i <= 5; i++) {
    console.log(i);
}

while Loop

Jab pehle condition check karni ho aur iterations ka exact count na pata ho.

Syntax
while (condition) {
    // code
}
Example
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}

Output:

1
2
3
4
5
3. do...while Loop

Ye loop kam se kam ek baar zaroor chalta hai.

Syntax
do {
    // code
} while (condition);
Example
let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 5);

Output:

1
2
3
4
5