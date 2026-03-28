const students = [
    {
        name: "Emma",
        age: 21,
        grade: 88,
        city: "Toronto",
        hobbies: ["reading", "coding"],
    },
    {
        name: "Liam",
        age: 19,
        grade: 76,
        city: "Vancouver",
        hobbies: ["gaming", "sports"],
    },
    {
        name: "Olivia",
        age: 22,
        grade: 92,
        city: "Toronto",
        hobbies: ["music", "travel"],
    },
    {
        name: "Noah",
        age: 20,
        grade: 65,
        city: "Montreal",
        hobbies: ["art", "coding"],
    },
    {
        name: "Ava",
        age: 21,
        grade: 95,
        city: "Vancouver",
        hobbies: ["reading", "sports"],
    },
];

console.log("Task 01");

const doubleAge = students.map((item, index) => {
    let age2 = item.age * 2;
    return age2;
})
console.log(doubleAge, ": Expected Output");


console.log("Task 02");
const grade = students.map((item, index) => {
    if (item.grade >= 70) {
        item.grade = "A";
    } else {
        item.grade = "B";
    }
    return item.grade;
});
console.log(grade, ": Expected Output");


console.log("Task 03");
const name = students.map((item, index) => {
    return { ...item, name: item.name + 1 }
});
console.log(name, ": Expected Output");


console.log("Task 04");
const addId = students.map((item, index) => {
    return { ...item, id: index + 1 };
});
console.log(addId, ": Expected Output");


console.log("Task 05");
const upperCaseHobbies = students.map((item, index) => {
    return { ...item, hobbies: item.hobbies.map((hobby) => { return hobby.toUpperCase() }) }
});
console.log(upperCaseHobbies, ": Expected Output");




