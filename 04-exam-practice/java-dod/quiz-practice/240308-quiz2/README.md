# 240308 Quiz 2

This folder contains Java answer code for Quiz 2 practice from 2024-03-08. Array average, matrix triangle sums, minesweeper, and spiral matrix practice.

## Question 1: Average Without Min And Max

**Source:** `Q1AverageNum.java`

Write a program that reads numbers, removes the smallest and largest values after sorting, and prints the average of the remaining values.

Rules:

1. Read the array size.
2. Read all integers.
3. Sort the array.
4. Ignore the first and last sorted values.
5. Print the integer average of the remaining values.

## Question 2: Upper And Lower Triangle Sums

**Source:** `Q2UpperLowerTri.java`

Write a program that reads a square matrix and prints the sum of the upper and lower triangles.

Rules:

1. Upper triangle includes cells where `column >= row`.
2. Lower triangle includes cells where `column <= row`.
3. The diagonal is included in both sums.

## Question 3: Minesweeper Count Grid

**Source:** `Q3MineSweeper.java`

Write a program that builds a `20 x 20` minesweeper board.

Rules:

1. Read the number of bombs.
2. Mark each bomb as `-1`.
3. Increment the 8 neighboring cells around each bomb.
4. Do not increment cells outside the board.
5. Do not increment another bomb cell.

## Question 4: Spiral Matrix Fill

**Source:** `Q4Spiral.java`

Write a program that fills a matrix in spiral order.

Rules:

1. Read rows and columns.
2. Start filling from the top-left corner.
3. Move right, down, left, and up while shrinking the boundaries.
4. Print the final matrix.

## Notes

These files are exam-answer solutions. They are intended to be read or compiled individually.
