const swap = (a, b) => [b, a];

let x = 5, y = 10;
[x, y] = swap(x, y);

console.log("x =", x); 
console.log("y =", y);