# CS23 DND

This folder contains Java answer code for the CS23 DND question set.

## Question 2: Alternating Case Reverse Words

**Source:** `Q2.java`

Write a program that reads words, changes their case based on position, reverses each word, and prints the result.

Rules:

1. Read the number of words.
2. For even-indexed words, convert the word to uppercase.
3. For odd-indexed words, convert the word to lowercase.
4. Reverse each converted word.
5. Print all transformed words separated by spaces.

Example:

| Input | Result |
| --- | --- |
| `3 cat DOG Java` | `TAC god AVAJ ` |

## Question 42: Bomb Radius Count

**Source:** `Q42.java`

Write a program that counts how many cells are destroyed on a `10 x 10` grid after bomb positions are given.

Rules:

1. Each bomb uses 1-based row and column input.
2. A bomb destroys its own cell and all 8 surrounding cells.
3. Ignore destroyed positions outside the grid.
4. Count each destroyed cell only once.

Example:

| Input Idea | Result Logic |
| --- | --- |
| One bomb in a corner | Destroys 4 cells. |
| One bomb in the middle | Destroys 9 cells. |

## Notes

These files are exam-answer solutions. They are intended to be read or compiled individually. Repeated names like `Q1.java` and `Q2.java` are expected across different exam sets.
