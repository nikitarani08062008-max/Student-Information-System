
const express = require("express");
const { spawn } = require("child_process");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "frontend")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

// Run the C backend
function runBridge(commands) {
    return new Promise((resolve, reject) => {
        const backendDir = path.join(__dirname, "backend");

        const bridge = spawn(
            path.join(backendDir, "bridge.exe"),
            [],
            { cwd: backendDir }
        );

        let output = "";
        let errorOutput = "";

        bridge.stdout.on("data", data => {
            output += data.toString();
        });

        bridge.stderr.on("data", data => {
            errorOutput += data.toString();
        });

        bridge.on("error", reject);

        bridge.on("close", code => {
            if (code !== 0) {
                reject(new Error(errorOutput || "C backend failed"));
            } else {
                resolve(output);
            }
        });

        bridge.stdin.end(commands);
    });
}

// Display all students
app.get("/api/students", async (req, res) => {
    try {
        const output = await runBridge("DISPLAY\nEXIT\n");
        console.log("C OUTPUT:", output);
        res.json(JSON.parse(output));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add a student
app.post("/api/students", async (req, res) => {
    try {
        const { id, name, department, year, marks } = req.body;

        if (
            !Number.isInteger(Number(id)) ||
            !name?.trim() ||
            !department?.trim() ||
            !Number.isInteger(Number(year)) ||
            Number(year) < 1 ||
            Number(year) > 4 ||
            !Number.isFinite(Number(marks)) ||
            Number(marks) < 0 ||
            Number(marks) > 100
        ) {
            return res.status(400).json({
                error: "Please enter valid student details."
            });
        }

        const commands =
            "ADD\n" +
            Number(id) + "\n" +
            name.trim() + "\n" +
            department.trim() + "\n" +
            Number(year) + "\n" +
            Number(marks) + "\n" +
            "EXIT\n";

        const output = await runBridge(commands);

        if (output.includes("DUPLICATE")) {
    return res.status(409).json({
        error: "Student ID already exists!"
    });
}

if (!output.includes("SUCCESS")) {
    throw new Error("Student could not be added.");
}

        res.json({ message: "Student added successfully!" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Search student by ID
app.get("/api/students/search/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({
                error: "Invalid student ID"
            });
        }

        const output = await runBridge(
            "SEARCH\n" + id + "\nEXIT\n"
        );

        const student = JSON.parse(output.trim());

        if (student === null) {
            return res.status(404).json({
                error: "Student not found"
            });
        }

        res.json(student);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

 // Update student
app.put("/api/students/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { name, department, year, marks } = req.body;

        if (
            !Number.isInteger(id) ||
            !name?.trim() ||
            !department?.trim() ||
            !Number.isInteger(Number(year)) ||
            Number(year) < 1 ||
            Number(year) > 4 ||
            !Number.isFinite(Number(marks)) ||
            Number(marks) < 0 ||
            Number(marks) > 100
        ) {
            return res.status(400).json({
                error: "Please enter valid student details."
            });
        }

        const commands =
            "UPDATE\n" +
            id + "\n" +
            name.trim() + "\n" +
            department.trim() + "\n" +
            Number(year) + "\n" +
            Number(marks) + "\n" +
            "EXIT\n";

        const output = await runBridge(commands);

        if (!output.includes("SUCCESS")) {
            if (output.includes("NOT_FOUND")) {
                return res.status(404).json({
                    error: "Student not found."
                });
            }

            throw new Error("Unable to update student.");
        }

        res.json({
            message: "Student updated successfully!"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

 // Delete student
app.delete("/api/students/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({
                error: "Invalid student ID"
            });
        }

        const output = await runBridge(
            "DELETE\n" + id + "\nEXIT\n"
        );

        if (output.includes("Student not found")) {
            return res.status(404).json({
                error: "Student not found."
            });
        }

        if (!output.includes("Student deleted successfully")) {
            throw new Error("Unable to delete student.");
        }

        res.json({
            message: "Student deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Sort students
app.get("/api/students/sort", async (req, res) => {
    try {
        const sortOptions = {
            id: 1,
            name: 2,
            department: 3,
            marks: 4
        };

        const choice = sortOptions[req.query.type];

        if (!choice) {
            return res.status(400).json({
                error: "Invalid sorting option"
            });
        }

        const output = await runBridge(
            "SORT\n" + choice + "\nDISPLAY\nEXIT\n"
        );

        res.json(JSON.parse(output));

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start server
const server = app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
server.on("error", (error) => {
    console.log("SERVER ERROR:", error);
});
