let students = [
    {id: 1,name: "Nguyễn Văn A", score: 8.5, gender: "Nam"},
    {id: 2,name: "Trần Thị B", score: 4.2, gender: "Nữ"},
    {id: 3,name: "Lê Văn C", score: 9.0, gender: "Nam"},
    {id: 4,name: "Phạm Thị D", score: 5.5, gender: "Nữ"},
    {id: 5,name: "Hoàng Văn E", score: 3.8, gender: "Nam"}
]
let femaleStudents = students.filter(student => student.gender === "Nữ").map(student => student.name);
console.log(femaleStudents);

let passedStudents = students.filter(student => student.score >= 5).map(student => student.name);
console.log(passedStudents);

let maleStudents = students.filter(student => student.gender === "Nam");

let totalScore = maleStudents.reduce((sum, student) => {
  return sum + student.score;
}, 0);

let averageScore = totalScore / maleStudents.length
console.log(Number(averageScore));
