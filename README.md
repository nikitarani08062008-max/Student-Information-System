Student Information System

A web-based Student Information Retrieval System developed using C, HTML, CSS, JavaScript and Node.js. This project provides an interactive platform to manage student records efficiently, with C serving as the core language for data handling and operations.

Live Demo

https://student-information-system-8crr.onrender.com

Features

- Dashboard: Displays student statistics and an overview of records.
- Add Student: Add new student information to the system.
- Search Student: Search for student records using available details.
- Update Student: Modify existing student information.
- Delete Student: Remove student records.
- Sort Records: Arrange student records using sorting operations.
- Department Overview: Displays department-wise student information.
- Academic Performance Analytics: Provides an overview of student performance.
- User-Friendly Interface: Interactive and responsive website design.

Technologies Used

- C – Core data structures, algorithms and student record operations.
- HTML – Structure of the website.
- CSS – Styling and layout.
- JavaScript – Frontend functionality and interaction.
- Node.js – Backend server.
- Express.js – Server-side application framework.

Data Structures and Algorithms Used

- Structures for storing student information.
- File handling for persistent record storage.
- Searching operations.
- Sorting operations.
- Insertion, updating and deletion of records.

Project Structure

Student-Information-System/
│
├── backend/
│   ├── bridge.c
│   ├── student.c
│   ├── student.h
│   └── students.dat
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
└── README.md

Files and Their Purpose

File / Folder| Purpose
"server.js"| Node.js backend server
"bridge.c"| Connects the C program with the backend
"student.c"| Contains core student record operations
"student.h"| Header file containing declarations
"students.dat"| Stores student records
"index.html"| Website structure
"style.css"| Website styling and design
"script.js"| Frontend functionality
"package.json"| Project dependencies and configuration
"backend/"| Contains C source files and data
"frontend/"| Contains frontend website files

How to Run Locally

Requirements:

- Node.js
- npm
- GCC compiler

Steps:

1. Clone the repository:

git clone https://github.com/nikitarani08062008-max/Student-Information-System.git

2. Open the project directory:

cd Student-Information-System

3. Install dependencies:

npm install

4. Start the server:

node server.js

5. Open the website in your browser:

http://localhost:3000

Project Information

Project Name: Student Information System

Subject: Data Structures and Algorithms

Project Type: College Mini Project

Institution: Haldia Institute of Technology

Department: Computer Science and Engineering

Developed as part of the Data Structures and Algorithms project.
