function mostFrequent(arr) {
    let count = {};
    let max = arr[0], maxCount = 0;

    for (let num of arr) {
        count[num]= (count[num] || 0) +1;
        if (count[num] > maxCount) {
            maxCount = count[num];
            max = num;
        }
    }
    return max;
}

console.log(mostFrequent([1, 1, 2, 1, 3, 5, 1]));