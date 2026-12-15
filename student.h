
#ifndef STUDENT_H
#define STUDENT_H

struct Student {
    int id;
    char name[50];
    char department[30];
    int year;
    float marks;
};

struct Node {
    struct Student data;
    struct Node *next;
};

// Function declarations

void addStudent();
void displayStudents();
void searchStudent(int id);
void deleteStudent(int id);
void updateStudent(int id);
void sortStudents(int choice);
void saveStudents();
void loadStudents();

#endif
