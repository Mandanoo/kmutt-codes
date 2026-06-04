# Misc Java Exam Practice

This folder contains miscellaneous Java exam-style questions and answers.

## Question 1: 2D Average Filter

**Source:** `Q12DAvg.java`

Write a program that reads a threshold and a `10 x 10` matrix, then replaces each cell with the average of its surrounding neighbors only when the difference is less than the threshold.

Input format:

1. One integer threshold.
2. A `10 x 10` matrix of integers.

Output format:

- The processed `10 x 10` matrix.

Notes:

- Do not include the current cell in the average.
- Include horizontal, vertical, and diagonal neighbors.
- Corner cells have 3 neighbors, edge cells have 5 neighbors, and inner cells have 8 neighbors.
- Integer division is used for the average.

## Question 2: IPv4 Address Validator

**Source:** `Q2IPAdrss.java`

Write a program that reads one IPv4 address and prints whether it is valid.

Rules:

1. The address must contain exactly 4 parts separated by dots.
2. No part can be empty.
3. Each part must be an integer.
4. Each integer must be from `0` to `255`.

Examples:

| Input | Result |
| --- | --- |
| `192.168.1.1` | `Valid` |
| `300.10.0.1` | `Invalid` |

## Notes

These files are exam-answer solutions. They are intended to be read or compiled individually.
