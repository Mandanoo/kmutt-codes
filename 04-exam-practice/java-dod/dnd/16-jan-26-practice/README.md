# 16 Jan 26 Practice

This folder contains DND-style Java answer code for the 16 Jan 26 practice set.

Reference material:

- `README.pdf`
- `reference/Q1_read.png` to `reference/Q5_read.png`

## Question 1: Library Publication System

**Source:** `solutions/Q1.java`

Write an OOP program for a library that stores books and journals.

Rules:

1. Define a `Library` class that keeps an `ArrayList` of publications.
2. Define an abstract `Publication` class with title and ISBN.
3. Define `Book` and `Journal` classes that extend `Publication`.
4. Add and remove publications from the library.
5. Prevent duplicate items and report when a removed item does not exist.
6. Print the number of items and list the titles.

## Question 2: Conditional Number Sum

**Source:** `solutions/Q2.java`

Write a program that starts from an input number and checks the next five numbers.

Rules:

1. Increment the input before checking each number.
2. Subtract the number if its last digit is `3`.
3. Subtract the number if its first digit is `2` or `5`.
4. Subtract the number if it has odd length and the middle digit is `4`.
5. Otherwise, add the number.

## Question 3: Matrix Cross Toggle

**Source:** `solutions/Q3.java`

Write a program that reads a matrix and toggles one selected cell plus its direct neighbors.

Rules:

1. Read row and column counts.
2. Read the matrix.
3. Read the selected row and column.
4. Toggle the selected cell, left, right, up, and down.
5. Ignore positions outside the matrix.

## Question 4: Reverse And Capitalize Words

**Source:** `solutions/Q4.java`

Write a program that reads words, reverses each word, capitalizes the first character of the reversed word, and prints the result.

Example:

| Input | Result |
| --- | --- |
| `2 hello java` | `Olleh Avaj ` |

## Question 5: Sort And Swap Around Middle

**Source:** `solutions/Q5.java`

Write a program that reads decimal numbers, sorts them, and swaps edge values with middle-adjacent positions.

Rules:

1. Read the array size.
2. Read all `double` values.
3. Sort the array.
4. If the size is even, swap the first value with the left-middle value and the last value with the right-middle value.
5. If the size is odd, swap the first value with `mid - 1` and the last value with `mid + 1`.
6. Print the resulting array.

## Notes

These files are exam-answer solutions. They are intended to be read or compiled individually. Repeated names like `Q1.java` and `Q2.java` are expected across different exam sets.
