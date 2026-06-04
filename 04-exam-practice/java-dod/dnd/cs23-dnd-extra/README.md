# CS23 DND Extra

This folder contains extra Java answer code for CS23 DND-style practice.

## Question 1: Array Index Swap Operations

**Source:** `Q1.java`

Write a program that reads an array and performs several index-swap operations.

Rules:

1. Read the array size.
2. Read all array values.
3. Read the number of swaps.
4. For each swap, read two indexes `x` and `y`.
5. Swap the values at those two indexes.
6. Print the final array.

## Question 2: Sequence Sum Practice

**Source:** `Q2.java`

Write a program that reads one integer and uses it to build values into an array, then prints the accumulated sum.

Rules:

1. Read one integer.
2. Fill selected array positions using `input + i`.
3. Add each generated value to `sum`.
4. Print the final sum.

## Question 3: Word Transform And Reverse Order

**Source:** `Q3.java`

Write a program that transforms a list of words and prints them in reverse order.

Rules:

1. Read the number of words.
2. Convert each word to lowercase.
3. If a word has more than 2 characters, swap its first and last character.
4. Store all transformed words.
5. Reverse the word order.
6. Print all words separated by spaces.

Example:

| Input | Result |
| --- | --- |
| `3 Cat book IT` | `it kook tac ` |

## Question 7: Grid Click Increment

**Source:** `Q7.java`

Write a program that simulates clicks on a grid.

Rules:

1. Read the number of rows and columns.
2. Create a grid initialized to `0`.
3. For each click, increment the clicked cell and its up/down/left/right neighbors.
4. Ignore cells outside the grid.
5. If a cell becomes greater than `3`, reset it to `1`.
6. Print the final grid.

## Notes

These files are exam-answer solutions. They are intended to be read or compiled individually. Repeated names like `Q1.java` and `Q2.java` are expected across different exam sets.
