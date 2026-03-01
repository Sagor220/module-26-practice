const student = { name: "Sagor", age: 23, grade: "Fail" };
delete student.age;
console.log(student);
const mobile = {
  name: "samsung",
  price: 12000,
  company: "korean",
};
console.log(mobile); //before delete
delete mobile.company;
console.log(mobile); //after delete
