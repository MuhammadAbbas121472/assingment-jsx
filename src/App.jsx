function App() {
  const students = [
    { name: "Ali", marks: 95 },
    { name: "Ahmed", marks: 82 },
    { name: "Sara", marks: 74 },
    { name: "Ayesha", marks: 68 },
    { name: "Hamza", marks: 55 },
    { name: "Zain", marks: 42 },
  ];

  students.forEach((student) => {
    let grade = "";

    if (student.marks >= 90) {
      grade = "A";
    } else if (student.marks >= 80) {
      grade = "B";
    } else if (student.marks >= 70) {
      grade = "C";
    } else if (student.marks >= 60) {
      grade = "D";
    } else if (student.marks >= 50) {
      grade = "E";
    } else {
      grade = "F";
    }

    console.log(`${student.name} - ${student.marks} - ${grade}`);
    console.log("--------------------");
  });

  return <h1>Check Console</h1>;
}

export default App;