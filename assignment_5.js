const students = [
  { name: "Alice", marks: 78, subject: "Math" },
  { name: "Bob", marks: 35, subject: "Science" },
  { name: "Charlie", marks: 92, subject: "Math" },
  { name: "David", marks: 40, subject: "English" },
  { name: "Eva", marks: 67, subject: "Science" },
  { name: "Frank", marks: 28, subject: "Math" },
  { name: "Grace", marks: 85, subject: "English" },
  { name: "Henry", marks: 55, subject: "Science" },
  { name: "Ivy", marks: 73, subject: "Math" },
  { name: "Jack", marks: 90, subject: "English" }
];



const passedStudents = students.filter(student => student.marks >= 40);

console.log("Passed Students:", passedStudents);



const failedStudents = students.filter(student => student.marks < 40);

console.log("Failed Students:", failedStudents);



const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);

const averageMarks = totalMarks / students.length;

console.log("Average Marks:", averageMarks);



const topper = students.reduce((top, student) => 
  student.marks > top.marks ? student : top
);

console.log("Topper:", topper);



const groupedBySubject = students.reduce((group, student) => {

  if (!group[student.subject]) {
    group[student.subject] = [];
  }

  group[student.subject].push(student);

  return group;

}, {});

console.log("Grouped by Subject:", groupedBySubject);