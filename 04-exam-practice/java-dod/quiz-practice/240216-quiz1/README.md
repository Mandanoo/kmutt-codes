# 240216 Quiz 1

This folder contains Java answer code for Quiz 1 practice from 2024-02-16. Password, string cleanup, palindrome, zigzag matrix, and Enigma-style substitution practice.

## Question 1: Password Validator

**Source:** `Q1password.java`

Write a program that checks whether a password is valid.

Rules:

1. Length must be from 8 to 15 characters.
2. Must contain at least one digit.
3. Must contain at least one lowercase letter.
4. Must contain at least one uppercase letter.
5. Must contain at least one special character from `@#%&!$*`.
6. Print `true` or `false`.

## Question 2: Yelling Cleanup

**Source:** `Q2Yelling.java`

Write a program that removes repeated consecutive `!` or `?` characters.

Example:

| Input | Result |
| --- | --- |
| `Hi!!! What??` | `Hi! What?` |

## Question 3: Count Palindromes

**Source:** `Q3Palindrome.java`

Write a program that reads several words and counts how many are palindromes.

Rules:

1. Read the number of words.
2. Compare each word from both ends.
3. Count the word if all mirrored characters match.

## Question 4: Zigzag Matrix Fill

**Source:** `Q4ZigZag.java`

Write a program that fills a matrix with numbers in diagonal zigzag order.

Rules:

1. Read rows `m` and columns `n`.
2. Fill values starting from `1`.
3. Move along diagonals.
4. Alternate direction between up-right and down-left.

## Question 5: Enigma-Style Substitution

**Source:** `Q5Enigma.java`

Write a program that encrypts uppercase letters using three substitution rows and rotating positions.

Rules:

1. Convert the input message to uppercase.
2. Read three rotor/substitution rows.
3. For each letter, substitute through row 1, row 2, then row 3.
4. Advance rotor positions while processing letters.

## Notes

These files are exam-answer solutions. They are intended to be read or compiled individually.
