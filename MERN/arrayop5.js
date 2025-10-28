let arr = [5, 10, 10]

let unique = [...new Set(arr)];
unique.sort((a,b) => b-a);

console.log("Second largest is:", unique[1]);

//find second largest