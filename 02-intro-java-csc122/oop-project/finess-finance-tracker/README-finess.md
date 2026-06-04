# FinNess — Personal Finance Tracker
> CSC122 OOP Assignment | Java | Inheritance by 68130500849 Eaint Myat Noe

---

## 📌 Project Overview

FinNess is a terminal-based personal finance tracking system built in Java. The system allows users to log their financial transactions, view a live dashboard of their balance, and interact with each transaction type through its own unique behavior. The project demonstrates **Inheritance** as its core OOP pillar — a parent class `Transaction` defines shared logic that all four subclasses extend, each adding its own unique fields and methods that only make sense for that transaction type.

---

## 🎯 OOP Pillar Demonstrated

**Inheritance** — child classes extending a parent class.

`Transaction` is the parent that holds everything all transactions share. Each subclass calls `super()` to inherit that foundation, then builds on top of it with its own unique structure.

| Subclass | Inherits from Transaction | Adds Uniquely |
|----------|--------------------------|---------------|
| `Income` | `description`, `amount`, `date`, `validate()`, `getSummary()` | `source`, `calculateNetIncome()` |
| `Expense` | `description`, `amount`, `date`, `validate()`, `getSummary()` | `category`, `priority`, `checkBudget()` |
| `SavingGoal` | `description`, `amount`, `date`, `validate()`, `getSummary()` | `targetAmount`, `currentSaved`, `calculateProgress()` |
| `Investment` | `description`, `amount`, `date`, `validate()`, `getSummary()` | `assetName`, `returnRate`, `calculateReturn()` |

The key inheritance moment is the constructor chain — every subclass begins with:
```java
super(description, amount, date);
```
This passes shared data up to the parent before adding its own.

---

## 🏗️ System Architecture

```
Transaction  (parent)
├── Income         → source, calculateNetIncome()
├── Expense        → category, priority, checkBudget()
├── SavingGoal     → targetAmount, currentSaved, calculateProgress()
└── Investment     → assetName, returnRate, calculateReturn()

User               → owns ArrayList<Transaction>
FinanceTracker     → menu loop, dashboard, display controller
Main               → entry point
```

---

## 📁 Folder Structure

```
src/
├── transaction/
│   ├── Transaction.java
│   ├── Income.java
│   ├── Expense.java
│   ├── SavingGoal.java
│   └── Investment.java
├── user/
│   └── User.java
├── tracker/
│   └── FinanceTracker.java
└── Main.java
```

---

## 💻 Features

- Add income, expenses, saving goals, and investments
- Each transaction type has its own unique method:
  - `Income` → tax breakdown via `calculateNetIncome()`
  - `Expense` → budget check via `checkBudget()`
  - `SavingGoal` → progress bar via `calculateProgress()`
  - `Investment` → projected return via `calculateReturn()`
- Live dashboard showing income, expenses, savings, investments and net balance
- ASCII spend ratio bar showing expenses vs income visually
- Input validation on every transaction before it is saved
- Clean, minimal terminal output throughout

---

## ▶️ How to Compile & Run

**Compile:**
```bash
javac -d out src/transaction/*.java src/user/*.java src/tracker/*.java src/Main.java
```

**Run:**
```bash
java -cp out Main
```

---

## 🖥️ How to Use

1. Launch the program and enter your name
2. Choose from the main menu:
   - `[1]` Add a transaction — pick type, enter details
   - `[2]` View dashboard — see full balance overview
   - `[3]` View all transactions — each displays its unique output
   - `[0]` Exit
3. For each transaction type, unique fields are prompted:
   - Income → source of income
   - Expense → category and priority level
   - Saving Goal → target amount and current saved amount
   - Investment → asset name and expected return rate

---

## 📐 Class Responsibilities

| Class | Type | Role |
|-------|------|------|
| `Transaction` | Parent | Shared fields and methods all subclasses inherit |
| `Income` | Child | Extends Transaction — adds source and tax calculation |
| `Expense` | Child | Extends Transaction — adds category, priority, budget check |
| `SavingGoal` | Child | Extends Transaction — adds target tracking and progress bar |
| `Investment` | Child | Extends Transaction — adds asset info and return projection |
| `User` | Standalone | Owns the transaction list, manages add and totals |
| `FinanceTracker` | Standalone | Interactive menu loop and dashboard controller |
| `Main` | Entry point | Wires User and FinanceTracker together |

---

## Project Video

The project demonstration video is stored on Google Drive instead of GitHub to keep the repository lightweight:

https://drive.google.com/file/d/1TfhGtd4Zi38P2r5NkUTxuc_ZckfdxXiJ/view?usp=sharing
