const student = {
    name: "Abhisek patra",
    age: 20,
    branch: "CST",
    college: "NIT BBSR"
};

student.age = 21;
student.branch = "CSE";

console.log(student);

const student1 = {...student, age:22};
const student2 = {...student, branch: "CST"};

console.log(student1);
console.log(student2);
