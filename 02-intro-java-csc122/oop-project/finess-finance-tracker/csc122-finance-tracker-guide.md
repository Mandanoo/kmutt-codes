# CSC122 OOP Assignment — Personal Finance Tracker
> **Pillar:** Inheritance | **Language:** Java | **System:** FinTrack

---

## 📌 Why Inheritance for This System

`Transaction` is the parent class that holds all shared logic — `validate()`, `printHeader()`, `getDate()`, `getAmount()`. Each child class **extends** that with genuinely unique fields and behavior:

| Subclass | Unique Fields | Unique Methods |
|----------|--------------|----------------|
| `Income` | `source` | `calculateNetIncome()` |
| `Expense` | `category`, `priority` | `checkBudget()` |
| `SavingGoal` | `targetAmount`, `currentSaved` | `calculateProgress()` |
| `Investment` | `assetName`, `returnRate` | `calculateReturn()` |

This is stronger than Polymorphism alone — each subclass is not just overriding the same method differently, it is genuinely **adding new structure** that only makes sense for that type.

---

## 📁 Folder Structure

```
csc122-2025-OOP-Code-[StudentID]-[StudentName]/
│
├── src/
│   ├── transaction/
│   │   ├── Transaction.java        ← parent class (shared logic)
│   │   ├── Income.java             ← source, calculateNetIncome()
│   │   ├── Expense.java            ← category, checkBudget()
│   │   ├── SavingGoal.java         ← targetAmount, calculateProgress()
│   │   └── Investment.java         ← returnRate, calculateReturn()
│   │
│   ├── user/
│   │   └── User.java               ← name, owns ArrayList<Transaction>
│   │
│   ├── tracker/
│   │   └── FinanceTracker.java     ← menu loop, dashboard, display
│   │
│   └── Main.java                   ← entry point
│
├── uml/
│   └── fintrack-uml.pdf            ← your UML diagram
│
└── README.txt                      ← brief description
```

---

## 📅 Phase by Phase Plan

### Phase 1 — Understand & Plan *(Day 1)*
- Sketch the `Transaction` hierarchy on paper
- List which fields belong in the parent vs each child
- Write out what makes each subclass genuinely different
- **Deliverable:** Hand-drawn UML draft

### Phase 2 — UML Diagram *(Day 2)*
- Open Visual Paradigm or Astah (free version)
- Draw `Transaction` as parent with 4 child classes
- Show all fields and methods with visibility modifiers (`+`, `-`, `#`)
- Mark inherited members vs new members per subclass
- Show association: `User` has many `Transaction`
- Export as PDF, rename correctly
- **Deliverable:** `csc122-2025-OOP-UML-[ID]-[Name].pdf`

### Phase 3 — Build Transaction Parent *(Day 3)*
- Write `Transaction.java` with all shared fields and concrete methods
- Test it compiles cleanly before moving on
- **Deliverable:** `Transaction.java` complete

### Phase 4 — Build All 4 Subclasses *(Day 4)*
- Write `Income.java`, `Expense.java`, `SavingGoal.java`, `Investment.java`
- After each one, test in `Main.java` — call its unique method
- Confirm `super()` constructor works correctly in each
- **Deliverable:** `transaction/` package complete and tested

### Phase 5 — Build User *(Day 5)*
- Write `User.java` with `ArrayList<Transaction>`
- Test adding different transaction types to the same list
- **Deliverable:** `user/` package complete

### Phase 6 — Build FinanceTracker *(Day 6)*
- Write the interactive menu loop
- Wire dashboard calculations using the transaction list
- Test full flow end to end — add all 4 types, view dashboard
- **Deliverable:** Fully working system

### Phase 7 — Polish Terminal Output *(Day 7)*
- Align all output using `String.format()` or `padEnd`
- Make sure each subclass `display()` looks visually distinct
- Run 3 full test sessions and fix any bugs
- **Deliverable:** Demo-ready terminal output

### Phase 8 — Presentation Video *(Day 8)*
- Structure: Intro → UML walkthrough → Code explanation → Live demo
- For UML: point out inherited members vs new members per subclass
- For code: show `super()` in each constructor, unique method per child
- For demo: add one of each transaction type, show dashboard, call unique methods
- Upload to YouTube (unlisted) or Microsoft Stream
- **Deliverable:** Video link ready

### Phase 9 — Final Packaging *(Day 9)*
- Zip all `.java` files correctly named
- Double check PDF filename
- Test video link from incognito browser
- Submit all 3 items
- **Deliverable:** Done ✅

---

## 🤖 AI Coding Prompts — Step by Step

Paste these **in order**. Each builds on the previous one.

---

### 📌 Prompt 0 — Context Setup

```
I am a university student building a Personal Finance Tracker
in Java for an OOP assignment. The core pillar is Inheritance.

My folder/package structure is:
- src/transaction/  → Transaction parent + 4 subclasses
- src/user/         → User class
- src/tracker/      → FinanceTracker controller
- src/Main.java     → entry point

The 4 subclasses each EXTEND Transaction and add unique fields:
  Income       → source (String), calculateNetIncome()
  Expense      → category (String), priority (String), checkBudget()
  SavingGoal   → targetAmount (double), currentSaved (double), calculateProgress()
  Investment   → assetName (String), returnRate (double), calculateReturn()

The key point: each subclass is not just overriding — it is
genuinely extending the parent with new structure and behavior
that only makes sense for that type.

Do not write any code yet. Confirm you understand the structure
and the inheritance goal clearly.
```

---

### 📌 Prompt 1 — Transaction Parent Class

```
Write Transaction.java inside package transaction.

Requirements:
- Regular class (not abstract — we are focusing on Inheritance)
- Private fields:
    description (String)
    amount (double)
    date (String)
- Constructor: Transaction(String description, double amount, String date)
- Concrete methods all subclasses inherit:
    getDescription()  → returns description
    getAmount()       → returns amount
    getDate()         → returns date
    validate()        → checks amount > 0 and description not empty,
                        prints result, returns boolean
    printHeader()     → prints a clean separator with transaction type label
    getSummary()      → returns "[description]  $[amount]  ([date])"

Explain every field and method decision:
- Why these specific fields belong in the parent (all transactions share them)
- What "inheriting" these methods means for subclasses
- Why validate() and getSummary() belong in the parent not the children
- Use the term "is-a relationship" when explaining inheritance

This is for a student learning OOP inheritance.
```

---

### 📌 Prompt 2 — Income

```
Write Income.java inside package transaction.

Requirements:
- Extends Transaction using the extends keyword
- NEW field only Income has: source (String) e.g. "Salary", "Freelance"
- Constructor:
    Income(String description, double amount, String date, String source)
    Must call super(description, amount, date) first
- INHERITED methods used as-is: validate(), getSummary(), printHeader()
- NEW method only Income has:
    calculateNetIncome() →
      prints tax breakdown:
        Gross:        $[amount]
        Tax (15%):   -$[tax]
        Net Income:   $[net]
- Override getSummary() to add [INC] tag at the front
- display() method → clean receipt style terminal output:
    ╔══════════════════════╗
    ║  INCOME RECEIVED     ║
    ║  [description]       ║
    ║  Source: [source]    ║
    ║  +$[amount]          ║
    ╚══════════════════════╝

Explain:
- How super() works and why it must be the first line
- What fields Income inherits vs what it adds itself
- Why calculateNetIncome() belongs only in Income
  and not in the parent Transaction class
This is the key inheritance lesson — child adds to parent.
```

---

### 📌 Prompt 3 — Expense

```
Write Expense.java inside package transaction.

Requirements:
- Extends Transaction
- NEW fields only Expense has:
    category (String) e.g. "Rent", "Food", "Transport"
    priority (String) e.g. "Essential", "Optional"
- Constructor:
    Expense(String description, double amount, String date,
            String category, String priority)
    Must call super(description, amount, date) first
- INHERITED methods used as-is: validate(), printHeader()
- Override getSummary() to add [EXP] tag and minus sign
- NEW method only Expense has:
    checkBudget(double budgetLimit) →
      compares amount against budgetLimit
      prints whether within budget or over budget
      prints remaining budget if within limit
- display() → warning-style box showing category,
  priority label, and -$amount in clear terminal format

Explain:
- What Expense inherits from Transaction
- What Expense adds that Transaction does not have
- Why checkBudget() cannot live in the parent class
- How the constructor chain works: Expense → Transaction
```

---

### 📌 Prompt 4 — SavingGoal

```
Write SavingGoal.java inside package transaction.

Requirements:
- Extends Transaction
- NEW fields only SavingGoal has:
    targetAmount (double)
    currentSaved (double)
- Constructor:
    SavingGoal(String description, double amount, String date,
               double targetAmount, double currentSaved)
    Must call super(description, amount, date) first
    amount here = monthly contribution
- INHERITED methods used as-is: validate(), printHeader()
- Override getSummary() to add [SAV] tag
- NEW method only SavingGoal has:
    calculateProgress() →
      percent = (currentSaved / targetAmount) * 100
      prints a visual progress bar:
        Goal: [description]
        [$targetAmount] [=====>         ] X%
        Saved: $[currentSaved] of $[targetAmount]
      prints estimated months remaining at current rate
- display() → shows goal name, target, progress bar,
  and monthly contribution amount

Explain:
- Why targetAmount and currentSaved cannot live in Transaction
- How calculateProgress() is unique to savings logic
- How this class demonstrates inheritance: borrows
  shared logic, adds its own on top
```

---

### 📌 Prompt 5 — Investment

```
Write Investment.java inside package transaction.

Requirements:
- Extends Transaction
- NEW fields only Investment has:
    assetName (String) e.g. "S&P 500 ETF", "Bitcoin"
    returnRate (double) e.g. 0.12 for 12%
- Constructor:
    Investment(String description, double amount, String date,
               String assetName, double returnRate)
    Must call super(description, amount, date) first
- INHERITED methods used as-is: validate(), printHeader()
- Override getSummary() to add [INV] tag
- NEW method only Investment has:
    calculateReturn() →
      projectedReturn = amount * returnRate
      prints:
        Asset:            [assetName]
        Amount invested:  $[amount]
        Expected return:  [returnRate * 100]%
        Projected gain:  +$[projectedReturn]
        Total value:      $[amount + projectedReturn]
- display() → shows asset name, amount, return rate,
  and a simple upward trend indicator in terminal

After writing all 4 subclasses, write a short test snippet:
  Income inc = new Income(...);
  Expense exp = new Expense(...);
  SavingGoal sav = new SavingGoal(...);
  Investment inv = new Investment(...);

  inc.calculateNetIncome();
  exp.checkBudget(1500);
  sav.calculateProgress();
  inv.calculateReturn();

Explain how each object uses inherited methods from
Transaction AND its own unique methods — this split
between inherited and new is the core of inheritance.
```

---

### 📌 Prompt 6 — User

```
Write User.java inside package user.

Requirements:
- Private fields:
    name (String)
    transactions (ArrayList<Transaction>)
- Constructor: User(String name)
- Methods:
    addTransaction(Transaction t) →
      calls t.validate() first
      if valid: adds to list, prints "✔ Added: " + t.getSummary()
      if invalid: prints "✘ Transaction rejected"
    getTransactions()    → returns the list
    getName()            → returns name
    getTotalIncome()     → loops list, sums Income amounts only
    getTotalExpenses()   → loops list, sums Expense amounts only
    getTotalSaved()      → loops list, sums SavingGoal amounts only
    getTotalInvested()   → loops list, sums Investment amounts only
    printWelcome()       → prints welcome banner with name

Explain:
- Why User holds ArrayList<Transaction> and not
  four separate lists for each type
- How instanceof is used inside the total methods
  to identify which subclass each item is
- Where User fits in the system — not part of the
  inheritance hierarchy but essential to the design
```

---

### 📌 Prompt 7 — FinanceTracker & Main

```
Write FinanceTracker.java inside package tracker
and write Main.java.

FinanceTracker.java:
- Uses Scanner for input
- Method run(User user):
  1. Call user.printWelcome()
  2. Loop showing menu:
       [1] Add Transaction
       [2] View Dashboard
       [3] View All Transactions
       [0] Exit
  3. Option 1 → sub-menu to pick type, then prompt
     description, amount, date, and type-specific fields
     Create correct subclass, pass to user.addTransaction()
  4. Option 2 → print clean dashboard:
       Income:      +$[total]
       Expenses:    -$[total]
       Saved:       +$[total]
       Invested:    +$[total]
       ─────────────────────
       Net Balance: $[net]
       [spend bar: expenses vs income as ASCII bar]
  5. Option 3 → loop all transactions, call t.display()
     on each — add inline comment explaining this uses
     the inherited display() method via the parent reference

Main.java:
- Ask for name
- Create User
- Create FinanceTracker, call run(user)
- Keep it short — no logic here, just wiring

After writing both, give the final project summary:
1. Every class listed as parent or child
2. Every field showing inherited vs new per subclass
3. Every method showing inherited vs new per subclass
4. The best line of code demonstrating inheritance in action
5. All package declarations and imports verified
6. README.txt under 15 lines for the submission zip
```

---

## 🎓 Presentation Video Structure

| Segment | What to Cover | Duration |
|---------|--------------|----------|
| Intro | Name, student ID, system name, pillar chosen | 30 sec |
| UML | Point to Transaction parent, walk each child, highlight new fields per subclass | 2 min |
| Code | Show `super()` in one constructor, show a unique method like `calculateProgress()`, show `User.addTransaction()` | 2–3 min |
| Live demo | Add all 4 transaction types, view dashboard, call unique methods | 2–3 min |
| Closing | Summarise what inheritance demonstrated | 30 sec |

---

## 💡 Magic Phrases for Your Video

> *"Transaction is the parent class — it defines everything all transactions share. Each child class calls super() to inherit that foundation, then adds its own unique fields and methods on top."*

> *"calculateProgress() lives only in SavingGoal because it has no meaning for any other transaction type — this is why inheritance is the right pillar here, not just polymorphism."*

> *"User holds an ArrayList of Transaction references — but at runtime, each item is actually an Income, Expense, SavingGoal, or Investment object. The parent type is the contract, the child type is the implementation."*

---

## 📋 Submission Checklist

- [ ] `csc122-2025-OOP-UML-[StudentID]-[StudentName].pdf`
- [ ] `csc122-2025-OOP-Code-[StudentID]-[StudentName].zip`
- [ ] Presentation video link (YouTube unlisted or Microsoft Stream)
- [ ] Video face visible and accessible from incognito browser
- [ ] All `.java` files compile without errors
- [ ] README.txt included inside zip
