function reverseString(str) {
    return str.split("").reverse().join("");
}

let s = "Abhisek";
let reversed = reverseString(s);
console.log("Reversed:", reversed);
