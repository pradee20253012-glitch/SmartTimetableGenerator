

let departments = ["CSE", "ECE", "IT", "EEE", "MECH"];
let faculty = [];
let subjectsList = [];
let rooms = [];
let generatedData = [];

function navigate(page, btn) {
    document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
    document.getElementById(page).classList.remove("hidden");

    document.querySelectorAll(".nav").forEach(n => n.classList.remove("active"));
    if (btn) btn.classList.add("active");

    const titles = {
        dashboard: "Dashboard",
        departments: "Departments",
        scheduler: "Timetable Scheduler",
        faculty: "Faculty Management",
        subjects: "Subject Management",
        classrooms: "Classroom Management"
    };

    document.getElementById("pageTitle").textContent = titles[page];
    document.getElementById("breadcrumb").textContent = titles[page];

    if (page === "departments") renderDepartments();
}

function updateDepartments() {
    document.getElementById("deptCount").textContent = departments.length;
    document.getElementById("department").innerHTML =
        departments.map(d => `<option>${d}</option>`).join("");

    document.getElementById("deptCards").innerHTML =
        departments.map(d => `
            <div class="dept-card">
                <div class="dept-symbol">▤</div>
                <h4>${d}</h4>
                <p>Academic Department</p>
            </div>
        `).join("");
}

function addDepartment() {
    let name = document.getElementById("deptName").value.trim().toUpperCase();

    if (!name) return alert("Enter department name");
    if (departments.includes(name)) return alert("Department already exists");

    departments.push(name);
    document.getElementById("deptName").value = "";

    updateDepartments();
    renderDepartments();
    alert("Department added successfully");
}

function renderDepartments() {
    document.getElementById("departmentList").innerHTML =
        departments.map(d => `
            <div class="item-row">
                <strong>${d}</strong>
                <button class="text-btn" onclick="deleteDepartment('${d}')">Delete</button>
            </div>
        `).join("");
}

function deleteDepartment(name) {
    departments = departments.filter(d => d !== name);
    updateDepartments();
    renderDepartments();
}

function addFaculty() {
    let name = document.getElementById("facultyName").value.trim();
    let dept = document.getElementById("facultyDept").value.trim();
    let subject = document.getElementById("facultySubject").value.trim();

    if (!name || !dept || !subject) return alert("Fill all fields");

    faculty.push({name, dept, subject});
    document.getElementById("facultyCount").textContent = faculty.length;

    document.getElementById("facultyList").innerHTML =
        faculty.map(f => `
            <div class="item-row">
                <strong>${f.name}</strong> — ${f.dept} — ${f.subject}
            </div>
        `).join("");

    document.getElementById("facultyName").value = "";
    document.getElementById("facultyDept").value = "";
    document.getElementById("facultySubject").value = "";
}

function addSubject() {
    let name = document.getElementById("subjectName").value.trim();
    let code = document.getElementById("subjectCode").value.trim();
    let dept = document.getElementById("subjectDept").value.trim();

    if (!name || !code || !dept) return alert("Fill all fields");

    subjectsList.push({name, code, dept});
    document.getElementById("subjectCount").textContent = subjectsList.length;

    document.getElementById("subjectList").innerHTML =
        subjectsList.map(s => `
            <div class="item-row">
                <strong>${s.code}</strong> — ${s.name} — ${s.dept}
            </div>
        `).join("");

    document.getElementById("subjectName").value = "";
    document.getElementById("subjectCode").value = "";
    document.getElementById("subjectDept").value = "";
}

function addRoom() {
    let name = document.getElementById("roomName").value.trim();
    let capacity = document.getElementById("roomCapacity").value;

    if (!name || !capacity) return alert("Fill all fields");

    rooms.push({name, capacity});
    document.getElementById("roomCount").textContent = rooms.length;

    document.getElementById("roomList").innerHTML =
        rooms.map(r => `
            <div class="item-row">
                <strong>${r.name}</strong> — Capacity: ${r.capacity}
            </div>
        `).join("");

    document.getElementById("roomName").value = "";
    document.getElementById("roomCapacity").value = "";
}

function generateTimetable() {
    let dept = document.getElementById("department").value;
    let semester = document.getElementById("semester").value;
    let daysCount = Number(document.getElementById("days").value);
    let periods = Number(document.getElementById("periods").value);
    let classroom = document.getElementById("classroom").value || "Room 101";

    let subjects = document.getElementById("subjects").value
        .split(",").map(s => s.trim()).filter(Boolean);

    if (!subjects.length) return alert("Enter subjects first");

    let days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    generatedData = [];
    let html = "<tr><th>Day</th>";

    for (let p = 1; p <= periods; p++) {
        html += `<th>Period ${p}</th>`;
    }

    html += "</tr>";

    for (let d = 0; d < daysCount; d++) {
        html += `<tr><th>${days[d]}</th>`;

        for (let p = 0; p < periods; p++) {
            let subject = p === 3 ? "Lunch Break" : subjects[(d * periods + p) % subjects.length];

            html += `<td>${subject}</td>`;

            generatedData.push({
                day: days[d],
                period: p + 1,
                subject: subject,
                department: dept,
                semester: semester,
                classroom: classroom
            });
        }

        html += "</tr>";
    }

    document.getElementById("timetable").innerHTML = html;
    document.getElementById("tableInfo").textContent =
        `${dept} | ${semester} | ${classroom}`;

    document.getElementById("timetableResult").classList.remove("hidden");
    alert("Timetable generated successfully!");
}

function downloadTimetable() {
    if (!generatedData.length) return alert("Generate timetable first");

    let csv = "Department,Semester,Classroom,Day,Period,Subject\n";

    generatedData.forEach(r => {
        csv += `${r.department},${r.semester},${r.classroom},${r.day},${r.period},${r.subject}\n`;
    });

    let blob = new Blob([csv], {type: "text/csv"});
    let url = URL.createObjectURL(blob);
    let a = document.createElement("a");

    a.href = url;
    a.download = "Smart_College_Timetable.csv";
    a.click();

    URL.revokeObjectURL(url);
}

updateDepartments();
