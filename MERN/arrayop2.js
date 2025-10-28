let arr = [15, 25, 26, 45, 66, 78, 11];

function linearSearch(arr, value) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return `Found ${value} at index ${i}`;
    }
  }
  return `${value} not found`;
}

console.log(linearSearch(arr, 78));
console.log(linearSearch(arr, 10));
