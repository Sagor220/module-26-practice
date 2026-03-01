//freez
const student = { name: "Sagor", age: 23, grade: "Fail" };
Object.freeze(student);
student.name = "Motaleb";
student.type = "good";
console.log(student);
const student2 = { name: "Fahim", age: 23, grade: "Fail" };
Object.seal(student2);
student2.hobby = "Gardening";
student.name = "Sifat";
console.log(student2);
//nested
const person = {
  name: "Afif",
  education: {
    school: "Astadhar",
    college: "Mymensingh",
    university: {
      name: "sonargaon university",
      department: "CSE",
      degree: "Bachelor",
    },
  },
};
console.log(person.education.university.degree);
console.log(person?.education?.university?.cgpa); //optional chaining
//fully understand nested things
