
const studentForm = document.getElementById("addStudentForm");
let editingStudentId = null;
// Display students in the table
function displayStudents(data) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    data.forEach(student => {
        const row = document.createElement("tr");

        [
            student.id,
            student.name,
            student.department,
            student.year,
            student.marks
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Actions column
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(student.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(student.id);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);
    });
}

// Load students from C backend

async function loadStudents() {
    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const students = await response.json();

        displayStudents(students);

        // Update Total Students
        document.getElementById("totalStudents").textContent =
            students.length;

        // Update Dashboard Analytics
        updateDashboardAnalytics(students);

    } catch (error) {
        alert("Error loading student records!");
        console.error(error);
    }
}


// Add student

studentForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const student = {
        id: Number(document.getElementById("studentId").value),
        name: document.getElementById("studentName").value.trim(),
        department: document.getElementById("department").value.trim(),
        year: Number(document.getElementById("year").value),
        marks: Number(document.getElementById("marks").value)
    };
    // Input Validation

if (!Number.isInteger(student.id) || student.id <= 0) {
    alert("Please enter a valid Student ID!");
    return;
}

if (!student.name) {
    alert("Student name cannot be empty!");
    return;
}

if (!student.department) {
    alert("Please enter a department!");
    return;
}

if (!Number.isInteger(student.year) ||
    student.year < 1 || student.year > 4) {
    alert("Year must be between 1 and 4!");
    return;
}

if (isNaN(student.marks) ||
    student.marks < 0 || student.marks > 100) {
    alert("Marks must be between 0 and 100!");
    return;
}

    try {
        let response;

        if (editingStudentId !== null) {
            // Update existing student
            response = await fetch(`/api/students/${editingStudentId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: student.name,
                    department: student.department,
                    year: student.year,
                    marks: student.marks
                })
            });
        } else {
            // Add new student
            response = await fetch("/api/students", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            });
        }

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Operation failed");
        }

        if (editingStudentId !== null) {
            alert("Student updated successfully!");
        } else {
            alert("Student added successfully!");
        }

        
editingStudentId = null; 

// Make Student ID editable again
document.getElementById("studentId").readOnly = false;

studentForm.reset();

studentForm.querySelector('button[type="submit"]').textContent =
    "Add Student";


        

        await loadStudents();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
});


// Search student

async function searchStudent() {
    const input = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    if (!input) {
        alert("Please enter student ID, name or department!");
        return;
    }

    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to fetch students");
        }

        const students = await response.json();

        const result = students.filter(student =>
            String(student.id).includes(input) ||
            student.name.toLowerCase().includes(input) ||
            student.department.toLowerCase().includes(input)
        );

        displayStudents(result);

        if (result.length === 0) {
            alert("Student not found!");
        }

    } catch (error) {
        alert(error.message);
        console.error("Search error:", error);
    }
}


// Load records when website opens
loadStudents();

async function sortStudents() {
    const sortType = document.getElementById("sortType").value;

    try {
        const response = await fetch(
            "/api/students/sort?type=" + sortType
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Sorting failed");
        }

        displayStudents(data);

        const result = document.getElementById("sortedResults");

        result.innerHTML = "<h3>Sorted Students Successfully!</h3>";

        data.forEach(student => {
            result.innerHTML += `
                <p>
                    ID: ${student.id} |
                    Name: ${student.name} |
                    Department: ${student.department} |
                    Marks: ${student.marks}
                </p>
            `;
        });

    } catch (error) {
        alert(error.message);
        console.error("Sorting error:", error);
    }
}

// Edit complete student details

async function editStudent(id) {
    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to fetch students");
        }

        const students = await response.json();

        const student = students.find(s => s.id === id);

        if (!student) {
            alert("Student not found!");
            return;
        }

        // Fill form with existing student details
        document.getElementById("studentId").value = student.id;
        document.getElementById("studentName").value = student.name;
        document.getElementById("department").value = student.department;
        document.getElementById("year").value = student.year;
        document.getElementById("marks").value = student.marks;

        // Remember which student is being edited
        editingStudentId = id;

        // Change button text
        studentForm.querySelector('button[type="submit"]').textContent =
            "Update Student";

        // Prevent changing student ID
        document.getElementById("studentId").readOnly = true;

        // Scroll to the form
        document.getElementById("addStudent").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        alert(error.message);
        console.error("Edit error:", error);
    }
}


// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`/api/students/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Delete failed");
        }

        alert(result.message);
        await loadStudents();

    } catch (error) {
        console.error("Delete error:", error);
        alert(error.message);
    }
}





// Display Department Statistics
async function loadDepartments() {
    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to load department data");
        }

        const students = await response.json();

        const departments = {};

        students.forEach(student => {
            const dept = student.department.toUpperCase();

            if (!departments[dept]) {
                departments[dept] = 0;
            }

            departments[dept]++;
        });

        const container = document.getElementById("departmentStats");

        container.innerHTML = "";

        for (const dept in departments) {
            container.innerHTML += `
                <div class="stat-card">
                    <h3>${dept}</h3>
                    <p>${departments[dept]} Students</p>
                </div>
            `;
        }

        if (Object.keys(departments).length === 0) {
            container.innerHTML = "<p>No department records found.</p>";
        }

    } catch (error) {
        console.error("Department error:", error);
        document.getElementById("departmentStats").textContent =
            "Unable to load departments.";
    }
}
loadDepartments();
// Display Year-wise Student Statistics
async function loadYearStats() {
    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to load student data");
        }

        const students = await response.json();

        const yearCounts = {
            1: 0,
            2: 0,
            3: 0,
            4: 0
        };

        students.forEach(student => {
            yearCounts[student.year]++;
        });

        const container = document.getElementById("yearStats");

        container.innerHTML = "";

        for (let year = 1; year <= 4; year++) {
            container.innerHTML += `
                <div class="stat-card">
                    <h3>${year}${year === 1 ? "st" : year === 2 ? "nd" : year === 3 ? "rd" : "th"} Year</h3>
                    <p>${yearCounts[year]}</p>
                </div>
            `;
        }

    } catch (error) {
        console.error("Error:", error);
    }
}
loadYearStats();
// Display Academic Performance Statistics
async function loadPerformanceStats() {
    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to load performance data");
        }

        const students = await response.json();

        const container = document.getElementById("performanceStats");

        if (students.length === 0) {
            container.innerHTML = "<p>No student records found.</p>";
            return;
        }

        let totalMarks = 0;
        let highest = students[0].marks;
        let lowest = students[0].marks;

        let excellent = 0;
        let good = 0;
        let average = 0;
        let needsImprovement = 0;

        students.forEach(student => {
            const marks = Number(student.marks);

            totalMarks += marks;

            if (marks > highest) highest = marks;
            if (marks < lowest) lowest = marks;

            if (marks >= 80) excellent++;
            else if (marks >= 60) good++;
            else if (marks >= 40) average++;
            else needsImprovement++;
        });

        const avg = (totalMarks / students.length).toFixed(2);

        container.innerHTML = `
            <div class="stat-card">
                <h3>Average Marks</h3>
                <p>${avg}</p>
            </div>

            <div class="stat-card">
                <h3>Highest Marks</h3>
                <p>${highest}</p>
            </div>

            <div class="stat-card">
                <h3>Lowest Marks</h3>
                <p>${lowest}</p>
            </div>

            <div class="stat-card">
                <h3>Excellent (80-100)</h3>
                <p>${excellent} Students</p>
            </div>

            <div class="stat-card">
                <h3>Good (60-79)</h3>
                <p>${good} Students</p>
            </div>

            <div class="stat-card">
                <h3>Average (40-59)</h3>
                <p>${average} Students</p>
            </div>

            <div class="stat-card">
                <h3>Needs Improvement (Below 40)</h3>
                <p>${needsImprovement} Students</p>
            </div>
        `;

    } catch (error) {
        console.error("Performance error:", error);
        document.getElementById("performanceStats").textContent =
            "Unable to load academic performance.";
    }
}

loadPerformanceStats();
// Reports & Analytics

// Reports & Analytics
async function loadReports() {
    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to load reports");
        }

        const students = await response.json();

        const departments = {};

        const years = {
            "1st Year": 0,
            "2nd Year": 0,
            "3rd Year": 0,
            "4th Year": 0
        };

        students.forEach(student => {

            // Department count
            const dept = student.department.toUpperCase();

            departments[dept] = (departments[dept] || 0) + 1;

            // Year count
            const year = Number(student.year);

            if (year >= 1 && year <= 4) {
                years[Object.keys(years)[year - 1]]++;
            }
        });

        const container = document.getElementById("reportsStats");

        container.innerHTML = `
            <div class="stat-card">
                <h3>Total Students</h3>
                <p>${students.length}</p>
            </div>
        `;

        // Department Pie Chart
        new Chart(document.getElementById("departmentChart"), {
            type: "pie",

            data: {
                labels: Object.keys(departments),

                datasets: [{
                    data: Object.values(departments)
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // Year-wise Bar Chart
        new Chart(document.getElementById("yearChart"), {
            type: "bar",

            data: {
                labels: Object.keys(years),

                datasets: [{
                    label: "Number of Students",
                    data: Object.values(years)
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                scales: {
                    y: {
                        beginAtZero: true,

                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });

    } catch (error) {
        console.error("Reports error:", error);
    }
}

loadReports();

// Sidebar page navigation


const navLinks = document.querySelectorAll(".sidebar nav a");
const pageSections = document.querySelectorAll(".page-section");
const dashboardParts = document.querySelectorAll(".dashboard-part");

function showPage(targetId) {

    // Hide all sections
    pageSections.forEach(section => {
        section.classList.remove("active-section");
    });

    // Hide all dashboard contents
    dashboardParts.forEach(part => {
        part.classList.remove("active-section");
    });

    if (targetId === "dashboard") {

        // Show all dashboard contents
        dashboardParts.forEach(part => {
            part.classList.add("active-section");
        });

    } else {

        // Show only selected section
        const selectedSection = document.getElementById(targetId);

        if (selectedSection) {
            selectedSection.classList.add("active-section");
        }
    }

    // Highlight selected sidebar link
    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + targetId) {
            link.classList.add("active");
        }
    });
}

// Sidebar navigation
navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const targetId = this.getAttribute("href").substring(1);

        showPage(targetId);
    });
});

// Show Dashboard initially
showPage("dashboard");


// Show Dashboard when website opens
navLinks[0].click();

// Dashboard Department Chart
let dashboardDepartmentChart = null;

function updateDashboardAnalytics(students) {

    // Calculate Department Distribution
    const departmentCounts = {};

    students.forEach(student => {
        const department = student.department.toUpperCase();

        departmentCounts[department] =
            (departmentCounts[department] || 0) + 1;
    });

    // Create Department Doughnut Chart
    const chartCanvas = document.getElementById(
        "dashboardDepartmentChart"
    );

    if (chartCanvas) {

        if (dashboardDepartmentChart) {
            dashboardDepartmentChart.destroy();
        }

        dashboardDepartmentChart = new Chart(chartCanvas, {
            type: "doughnut",

            data: {
                labels: Object.keys(departmentCounts),

                datasets: [{
                    data: Object.values(departmentCounts),

                    backgroundColor: [
                        "#7182c4",
                        "#9b82c8",
                        "#69a890",
                        "#d5a36c",
                        "#8ba6bd"
                    ],

                    borderWidth: 3,
                    borderColor: "#ffffff"
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    
legend: {
    position: "right",
    labels: {
        padding: 15,
        usePointStyle: true
    }
}

                }
            }
        });
    }

    // Calculate Academic Performance
    const performanceBox = document.getElementById(
        "dashboardPerformance"
    );

    if (performanceBox) {

        if (students.length === 0) {
            performanceBox.innerHTML =
                "<p>No student records available.</p>";
            return;
        }

        const marks = students.map(student =>
            Number(student.marks)
        ).filter(mark => Number.isFinite(mark));

        if (marks.length === 0) {
            performanceBox.innerHTML =
                "<p>No marks data available.</p>";
            return;
        }

        const totalMarks = marks.reduce(
            (sum, mark) => sum + mark, 0
        );

        const averageMarks = totalMarks / marks.length;

        const highestMarks = Math.max(...marks);

        performanceBox.innerHTML = `
            <div class="performance-item">
                <span>Average Marks</span>
                <h2>${averageMarks.toFixed(2)}</h2>
            </div>

            <div class="performance-item">
                <span>Highest Marks</span>
                <h2>${highestMarks.toFixed(2)}</h2>
            </div>

            <div class="performance-item">
                <span>Students Evaluated</span>
                <h2>${marks.length}</h2>
            </div>
        `;
    }
}

