function Student(name, id, semesters) {
  this.name = name;
  this.id = id;
  this.semesters = semesters;
}

Student.prototype.calculateResult = function () {
  let overallObtained = 0;
  let overallTotal = 0;

  const semesterResults = this.semesters.map(sem => {
    let semObtained = 0;
    let semTotal = 0;

    sem.subjects.forEach(sub => {
      semObtained += sub.marks;
      semTotal += 100; 
    });

    overallObtained += semObtained;
    overallTotal += semTotal;

    return {
      name: sem.name,
      obtained: semObtained,
      total: semTotal
    };
  });

  let percentage = (overallObtained / overallTotal) * 100;

  let grade = "F";
  if (percentage >= 80) grade = "A+";
  else if (percentage >= 70) grade = "A";
  else if (percentage >= 60) grade = "B";
  else if (percentage >= 50) grade = "C";

  return {
    semesterResults,
    overallObtained,
    overallTotal,
    percentage: percentage.toFixed(2),
    grade
  };
};

const students = [
  new Student("Ayan Hashmi", 101, [
    {
      name: "Semester 1",
      subjects: [
        { name: "Math", marks: 85 },
        { name: "English", marks: 78 },
        { name: "Physics", marks: 90 },
        { name: "CS", marks: 88 },
        { name: "Urdu", marks: 70 }
      ]
    },
    {
      name: "Semester 2",
      subjects: [
        { name: "Math", marks: 80 },
        { name: "English", marks: 75 },
        { name: "Physics", marks: 82 },
        { name: "CS", marks: 92 },
        { name: "Islamiat", marks: 74 }
      ]
    }
  ]),

  new Student("Mudassir Memon", 102, [
    {
      name: "Semester 1",
      subjects: [
        { name: "Math", marks: 65 },
        { name: "English", marks: 60 },
        { name: "Physics", marks: 58 },
        { name: "CS", marks: 72 },
        { name: "Urdu", marks: 68 }
      ]
    },
    {
      name: "Semester 2",
      subjects: [
        { name: "Math", marks: 70 },
        { name: "English", marks: 66 },
        { name: "Physics", marks: 62 },
        { name: "CS", marks: 75 },
        { name: "Islamiat", marks: 80 }
      ]
    }
  ]),

  new Student("Ahad Ashfaq", 103, [
    {
      name: "Semester 1",
      subjects: [
        { name: "Math", marks: 90 },
        { name: "English", marks: 88 },
        { name: "Physics", marks: 85 },
        { name: "CS", marks: 95 },
        { name: "Urdu", marks: 92 }
      ]
    }
  ])
  
];

const container = document.getElementById("studentsContainer");

students.forEach((student, index) => {
  const result = student.calculateResult();

  const card = document.createElement("div");
  card.className = "card";

  let semestersHTML = "";
  student.semesters.forEach((sem, i) => {
    let subjectsHTML = "";
    sem.subjects.forEach(sub => {
      subjectsHTML += `<div>- ${sub.name}: ${sub.marks}</div>`;
    });

    const semRes = result.semesterResults[i];

    semestersHTML += `
      <div class="semester">
        <strong>${sem.name}</strong>
        ${subjectsHTML}
        <hr>
        <div><strong>${sem.name} Total:</strong> ${semRes.obtained} / ${semRes.total}</div>
      </div>
    `;
  });

  const sem1 = result.semesterResults[0];
  const sem2 = result.semesterResults[1];

  card.innerHTML = `
    <h2>${student.name}</h2>
    <p>ID: ${student.id}</p>

    <div class="summary">
      ${sem1 ? `<div><strong>1st Semester:</strong> ${sem1.obtained} / ${sem1.total}</div>` : ``}
      ${sem2 ? `<div><strong>2nd Semester:</strong> ${sem2.obtained} / ${sem2.total}</div>` : ``}
      <hr>
      <div><strong>Overall Obtained:</strong> ${result.overallObtained}</div>
      <div><strong>Overall Total:</strong> ${result.overallTotal}</div>
      <div><strong>Percentage:</strong> ${result.percentage}%</div>
      <div class="grade"><strong>Grade:</strong> ${result.grade}</div>
    </div>

    <button class="btn" onclick="toggleResult(${index})">
      Show / Hide Details
    </button>

    <div class="result" id="result-${index}">
      ${semestersHTML}
    </div>
  `;

  container.appendChild(card);
});

function toggleResult(index) {
  const el = document.getElementById("result-" + index);
  el.style.display = (el.style.display === "none" || el.style.display === "") ? "block" : "none";
}
