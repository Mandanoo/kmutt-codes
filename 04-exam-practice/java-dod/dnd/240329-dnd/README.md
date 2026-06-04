# 240329 DND

This folder contains Java answer code for the 2024-03-29 DND question set.

## Question 1: Century With Ordinal Suffix

**Source:** `Q1.java`

Write a program that reads a year and prints the century with the correct ordinal suffix.

Rules:

1. Calculate the century using `(year - 1) / 100 + 1`.
2. Use `st`, `nd`, `rd`, or `th` as the suffix.
3. Special-case 11, 12, and 13 so they use `th`.

Example:

| Input | Result |
| --- | --- |
| `1905` | `20th` |
| `2001` | `21st` |

## Notes

These files are exam-answer solutions. They are intended to be read or compiled individually. Repeated names like `Q1.java` and `Q2.java` are expected across different exam sets.
