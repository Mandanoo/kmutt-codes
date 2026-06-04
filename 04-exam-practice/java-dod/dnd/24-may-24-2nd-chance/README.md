# 24 May 24 2nd Chance

This folder contains Java answer code for the 24 May 24 DND 2nd chance question set.

## Question 1: Digit Addition From A 9-Digit Number

**Source:** `Q1.java`

Write a program that reads a 9-character digit string and adds digits according to the middle digit.

Rules:

1. Convert each character into an integer digit.
2. Check the middle digit at index `4`.
3. If the middle digit is even, add digits at even indexes: `0, 2, 4, 6, 8`.
4. If the middle digit is odd, add digits at odd indexes: `1, 3, 5, 7`.

Example:

| Input | Result |
| --- | --- |
| `214532369` | `14` |

## Question 2: Reverse Words With Alternating Case

**Source:** `Q2.java`

Write a program that reads a number of words, reverses each word, and changes the case based on the word position.

Rules:

1. If the word index is even, print the reversed word in uppercase.
2. If the word index is odd, print the reversed word in lowercase.
3. Print each transformed word followed by a space.

Example:

| Input | Result |
| --- | --- |
| `3 Cat DOG Java` | `TAC god AVAJ ` |

## Question 3: Adjacent Pair Swap

**Source:** `Q3.java`

Write a program that reads an integer array and swaps each adjacent pair.

Rules:

1. Read the array size.
2. Read all array values.
3. Swap indexes `0` and `1`, then `2` and `3`, and so on.
4. If the array has an odd number of elements, leave the last element unchanged.

Example:

| Input | Result |
| --- | --- |
| `5 1 2 3 4 5` | `21435` |

## Notes

These files are exam-answer solutions. They are intended to be read or compiled individually. Repeated names like `Q1.java` and `Q2.java` are expected across different exam sets.
