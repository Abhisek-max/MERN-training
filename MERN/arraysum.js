function addArrayElements(arr) {
    let sum= 0;
    for(let i=0; i< arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

let numbers = [45, 55, 124, 46, 58];
let total = addArrayElements(numbers);
console.log("sum of all elements:", total);
