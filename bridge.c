
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "student.h"

extern struct Node *head;

void removeNewline(char text[])
{
    text[strcspn(text, "\r\n")] = '\0';
}

int main()
{
    char command[20];
    char input[100];
    struct Node *temp, *newNode;
    int id;

    loadStudents();

    while (fgets(command, sizeof(command), stdin))
    {
        removeNewline(command);

        if (strcmp(command, "DISPLAY") == 0)
        {
            temp = head;
            printf("[");

            while (temp != NULL)
            {
                printf(
                    "{\"id\":%d,\"name\":\"%s\",\"department\":\"%s\",\"year\":%d,\"marks\":%.2f}",
                    temp->data.id,
                    temp->data.name,
                    temp->data.department,
                    temp->data.year,
                    temp->data.marks
                );

                temp = temp->next;

                if (temp != NULL)
                    printf(",");
            }

            printf("]\n");
        }

        else if (strcmp(command, "ADD") == 0)
        {
            newNode = malloc(sizeof(struct Node));

            if (newNode == NULL)
            {
                printf("ERROR\n");
                continue;
            }

            if (!fgets(input, sizeof(input), stdin))
            {
                free(newNode);
                break;
            }
            newNode->data.id = atoi(input);
            // Check for duplicate Student ID
temp = head;

while (temp != NULL)
{
    if (temp->data.id == newNode->data.id)
    {
        printf("DUPLICATE\n");
        free(newNode);
        newNode = NULL;
        break;
    }

    temp = temp->next;
}

if (newNode == NULL)
    continue;

            if (!fgets(newNode->data.name,
                       sizeof(newNode->data.name), stdin))
            {
                free(newNode);
                break;
            }
            removeNewline(newNode->data.name);

            if (!fgets(newNode->data.department,
                       sizeof(newNode->data.department), stdin))
            {
                free(newNode);
                break;
            }
            removeNewline(newNode->data.department);

            if (!fgets(input, sizeof(input), stdin))
            {
                free(newNode);
                break;
            }
            newNode->data.year = atoi(input);

            if (!fgets(input, sizeof(input), stdin))
            {
                free(newNode);
                break;
            }
            newNode->data.marks = (float)atof(input);

            newNode->next = NULL;

            if (head == NULL)
                head = newNode;
            else
            {
                temp = head;

                while (temp->next != NULL)
                    temp = temp->next;

                temp->next = newNode;
            }

            saveStudents();
            printf("SUCCESS\n");
        }

       else if (strcmp(command, "SORT") == 0)
{
    if (fgets(input, sizeof(input), stdin))
    {
        int choice = atoi(input);

        sortStudents(choice);
    }
}

else if (strcmp(command, "UPDATE") == 0)
{
    if (fgets(input, sizeof(input), stdin))
    {
        id = atoi(input);
        updateStudent(id);
    }
}

else if (strcmp(command, "DELETE") == 0)
{
    if (fgets(input, sizeof(input), stdin))
    {
        id = atoi(input);
        deleteStudent(id);
    }
}

        
            
        

else if (strcmp(command, "SEARCH") == 0)
{
    if (fgets(input, sizeof(input), stdin))
    {
        id = atoi(input);
        temp = head;

        while (temp != NULL && temp->data.id != id)
            temp = temp->next;

        if (temp != NULL)
        {
            printf(
                "{\"id\":%d,\"name\":\"%s\",\"department\":\"%s\",\"year\":%d,\"marks\":%.2f}\n",
                temp->data.id,
                temp->data.name,
                temp->data.department,
                temp->data.year,
                temp->data.marks
            );
        }
        else
        {
            printf("null\n");
        }
    }
}

        else if (strcmp(command, "EXIT") == 0)
        {
            saveStudents();
            break;
        }
    }
    

    return 0;
}
