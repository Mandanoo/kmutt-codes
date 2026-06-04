# Java Arrays

These files practice array traversal, matrix updates, and basic simulation problems.

## Question 1: Coin Breakdown

Write a program that reads one amount and breaks it into coins of `10`, `5`, `2`, and `1`.

Input Format:

1. One integer amount.

Output Format:

1. The number of each coin needed.

Example:

| Input | Result |
| --- | --- |
| `28` | `10: 2`<br>`5: 1`<br>`2: 1`<br>`1: 1` |

Source: `Coins.java`

## Question 2: 3D Dice Bomb

Write a program that marks all cube cells affected by bomb coordinates in a `5 x 5 x 5` space. A bomb affects every cell sharing its `x`, `y`, or `z` line.

Input Format:

1. The number of bombs.
2. For each bomb, three integers: `x y z`.

Output Format:

1. The total number of affected cells.

Example:

| Input | Result |
| --- | --- |
| `1 2 2 2` | `13` |

Source: `DIY6DiceBomb.java`

## Question 3: Click Matrix Increment

Write a program that increments a clicked cell and its direct up, down, left, and right neighbors.

Input Format:

1. Matrix row count and column count.
2. Number of clicks.
3. Each click coordinate as `row column`.

Output Format:

1. The updated matrix.

Example:

| Input | Result |
| --- | --- |
| `2 2 1 0 0` | `1 1`<br>`1 0` |

Source: `LG3Add1perclickmatrix.java`

## Question 4: Maximum Array Element

Write a program that reads an array and prints the largest value.

Input Format:

1. Array size.
2. Array values.

Output Format:

1. The maximum value.

Example:

| Input | Result |
| --- | --- |
| `4 2 9 1 5` | `9` |

Source: `LG3MaxElement.java`

## Question 5: Target Index

Write a program that reads an array and a target number, then prints the target index when found.

Input Format:

1. Array size.
2. Array values.
3. Target number.

Output Format:

1. `Index of Target: <index>` when found.
2. `-1` when not found.

Example:

| Input | Result |
| --- | --- |
| `4 2 9 1 5 1` | `Index of Target: 2` |

Source: `LG3TargetNumArr.java`

## Question 6: Minesweeper Grid

Write a program that places mines on a `20 x 20` board and counts neighboring mines around each safe cell.

Input Format:

1. Number of mines.
2. Each mine coordinate as `row column`.

Output Format:

1. A `20 x 20` minesweeper count grid.

Example:

| Input | Result |
| --- | --- |
| `1 0 0` | Top-left cell is `-1`; cells beside it are incremented. |

Source: `Minesweeper.java`

## Question 7: Minimum and Maximum

Write a program that reads an array and prints the maximum and minimum values.

Input Format:

1. Array size.
2. Array values.

Output Format:

1. Maximum value.
2. Minimum value.

Example:

| Input | Result |
| --- | --- |
| `4 2 9 1 5` | `9 1` |

Source: `minmax.java`

## Question 8: Raining Buckets

Write a program that counts how many rainy-day ranges cover each bucket.

Input Format:

1. Number of buckets.
2. Number of rainy days.
3. For each day, the covered bucket range.

Output Format:

1. The rain count for every bucket.

Example:

| Input | Result |
| --- | --- |
| `5 2 1 3 2 5` | `1 2 2 1 1` |

Source: `Raining1.java`
