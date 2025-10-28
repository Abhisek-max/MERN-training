function arraySum2(arr) {
    if(arr.length === 0) return 0;
    return arr[0] + arraySum2(arr.slice(1));
}

const numbers= [1, 2, 3, 4, 5];
console.log(arraySum2(numbers));