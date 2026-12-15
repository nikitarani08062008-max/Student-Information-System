
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "student.h"

struct Node *head = NULL;

// Read a line of text
void readLine(char text[], int size)
{
    fgets(text, size, stdin);
    text[strcspn(text, "\n")] = '\0';
}

// Read an integer
int readInt()
{
    char input[100];
    fgets(input, sizeof(input), stdin);
    return atoi(input);
}

// Read student details and add a node
void addStudent()
{
    struct Node *newNode;

    newNode = (struct Node *)malloc(sizeof(struct Node));

    if (newNode == NULL)
    {
        printf("Memory allocation failed!\n");
        return;
    }

    printf("\nEnter Student ID: ");
    newNode->data.id = readInt();

    printf("Enter Student Name: ");
    readLine(newNode->data.name, 50);

    printf("Enter Department: ");
    readLine(newNode->data.department, 30);

    printf("Enter Year (1, 2, 3 or 4): ");
    newNode->data.year = readInt();

    printf("Enter Marks: ");
    newNode->data.marks = (float)readInt();

    newNode->next = NULL;

    if (head == NULL)
    {
        head = newNode;
    }
    else
    {
        struct Node *temp = head;

        while (temp->next != NULL)
        {
            temp = temp->next;
        }

        temp->next = newNode;
    }

    saveStudents();

    printf("\nStudent added successfully!\n");
}

// Display all student records
void displayStudents()
{
    struct Node *temp = head;

    if (head == NULL)
    {
        printf("\nNo student records found!\n");
        return;
    }

    printf("\n========== STUDENT RECORDS ==========\n");

    while (temp != NULL)
    {
        printf("\nID: %d", temp->data.id);
        printf("\nName: %s", temp->data.name);
        printf("\nDepartment: %s", temp->data.department);
        printf("\nYear: %d", temp->data.year);
        printf("\nMarks: %.2f\n", temp->data.marks);

        temp = temp->next;
    }
}

// Search student using ID
void searchStudent(int id)
{
    struct Node *temp = head;

    while (temp != NULL)
    {
        if (temp->data.id == id)
        {
            printf("\nStudent Found!\n");
            printf("ID: %d\n", temp->data.id);
            printf("Name: %s\n", temp->data.name);
            printf("Department: %s\n", temp->data.department);
            printf("Year: %d\n", temp->data.year);
            printf("Marks: %.2f\n", temp->data.marks);
            return;
        }

        temp = temp->next;
    }

    printf("\nStudent not found!\n");
}

// Delete student using ID
void deleteStudent(int id)
{
    struct Node *temp = head;
    struct Node *previous = NULL;

    while (temp != NULL && temp->data.id != id)
    {
        previous = temp;
        temp = temp->next;
    }

    if (temp == NULL)
    {
        printf("\nStudent not found!\n");
        return;
    }

    if (previous == NULL)
    {
        head = temp->next;
    }
    else
    {
        previous->next = temp->next;
    }

    free(temp);
    saveStudents();

    printf("\nStudent deleted successfully!\n");
}

void updateStudent(int id)
{
    struct Node *temp = head;
    char input[100];

    while (temp != NULL && temp->data.id != id)
    {
        temp = temp->next;
    }

    if (temp == NULL)
    {
        printf("NOT_FOUND\n");
        return;
    }

    if (!fgets(temp->data.name, sizeof(temp->data.name), stdin))
        return;

    temp->data.name[strcspn(temp->data.name, "\r\n")] = '\0';

    if (!fgets(temp->data.department, sizeof(temp->data.department), stdin))
        return;

    temp->data.department[strcspn(temp->data.department, "\r\n")] = '\0';

    if (!fgets(input, sizeof(input), stdin))
        return;

    temp->data.year = atoi(input);

    if (!fgets(input, sizeof(input), stdin))
        return;

    temp->data.marks = (float)atof(input);

    saveStudents();

    printf("SUCCESS\n");
}


// Sort students by ID using Bubble Sort
void sortStudents(int choice)
{
    struct Node *i;
    struct Node *j;
    struct Student temp;
    int condition;

    if (head == NULL)
        return;

    for (i = head; i->next != NULL; i = i->next)
    {
        for (j = head; j->next != NULL; j = j->next)
        {
            condition = 0;

            if (choice == 1 && j->data.id > j->next->data.id)
                condition = 1;

            else if (choice == 2 &&
                strcmp(j->data.name, j->next->data.name) > 0)
                condition = 1;

            else if (choice == 3 &&
                strcmp(j->data.department, j->next->data.department) > 0)
                condition = 1;

            else if (choice == 4 &&
                j->data.marks > j->next->data.marks)
                condition = 1;

            if (condition)
            {
                temp = j->data;
                j->data = j->next->data;
                j->next->data = temp;
            }
        }
    }

    saveStudents();
}

// Save student records in a file
void saveStudents()
{
    FILE *fp;
    struct Node *temp = head;

    fp = fopen("students.dat", "wb");

    if (fp == NULL)
    {
        printf("Unable to open file!\n");
        return;
    }

    while (temp != NULL)
    {
        fwrite(&temp->data, sizeof(struct Student), 1, fp);
        temp = temp->next;
    }

    fclose(fp);
}

// Load student records from a file
void loadStudents()
{
    FILE *fp;
    struct Student s;
    struct Node *newNode;
    struct Node *temp;

    fp = fopen("students.dat", "rb");

    if (fp == NULL)
        return;

    while (fread(&s, sizeof(struct Student), 1, fp) == 1)
    {
        newNode = (struct Node *)malloc(sizeof(struct Node));

        if (newNode == NULL)
        {
            printf("Memory allocation failed!\n");
            break;
        }

        newNode->data = s;
        newNode->next = NULL;

        if (head == NULL)
        {
            head = newNode;
        }
        else
        {
            temp = head;

            while (temp->next != NULL)
                temp = temp->next;

            temp->next = newNode;
        }
    }

    fclose(fp);
}

// Main function
