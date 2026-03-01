const student = { name: "Sagor", age: 23, grade: "Fail" };
Object.freeze(student);
student.type = "good";
console.log(student);
//learning :: when i want to add something in an object but i have already used freeze in that code section.The object remain same , it didn't change anything
