export const DAY5_SANDBOX_EXERCISES = [
  {
    id: 'd5_ex_for',
    name: 'Exercise 1: for Loop & range()',
    goal: 'Print even numbers from 2 to 10 and calculate their running total.',
    defaultInput: '5',
    code: `total = 0
for n in range(2, 11, 2):
    print("Even:", n)
    total += n
print("Total Even Sum:", total)`,
    expectedOutput: `Even: 2
Even: 4
Even: 6
Even: 8
Even: 10
Total Even Sum: 30`
  },
  {
    id: 'd5_ex_table',
    name: 'Exercise 2: Multiplication Table',
    goal: 'Accept a number from simulated input and print its 1 to 10 table.',
    defaultInput: '7',
    code: `num = int(input("Enter table number: "))
for i in range(1, 11):
    print(f"{num} x {i} = {num * i}")`,
    expectedOutput: `Enter table number: 7
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70`
  },
  {
    id: 'd5_ex_while',
    name: 'Exercise 3: while Loop + Factorial',
    goal: 'Compute factorial of N using a while loop and counter.',
    defaultInput: '5',
    code: `n = int(input("Enter number: "))
fact = 1
i = 1
while i <= n:
    fact *= i
    i += 1
print(f"Factorial of {n} = {fact}")`,
    expectedOutput: `Enter number: 5
Factorial of 5 = 120`
  },
  {
    id: 'd5_ex_nested',
    name: 'Exercise 4: Nested Loop Star Triangle',
    goal: 'Use an outer loop and inner loop to build a 4-row star triangle.',
    defaultInput: '4',
    code: `rows = int(input("Rows: "))
for r in range(1, rows + 1):
    line = ""
    for c in range(r):
        line += "* "
    print(line)`,
    expectedOutput: `Rows: 4
* 
* * 
* * * 
* * * * `
  }
];

export const DAY5_PRACTICALS = [
  {
    id: 'd5_p1',
    num: 1,
    title: 'Practical 1: Number Series Generator',
    duration: '15 mins',
    objective: 'Master positive, negative, and step variations of range() inside for loops.',
    problem: 'Write a program to print: (1) 1 to 100, (2) Even numbers 2 to 20, (3) Odd numbers 1 to 19, (4) Reverse 10 to 1, and (5) First 10 multiples of a user-entered number.',
    steps: [
      'Create series_generator.py in VS Code.',
      'Use range(1, 101), range(2, 21, 2), range(1, 20, 2), and range(10, 0, -1).',
      'Read n = int(input("Enter number for multiples: ")) and print range(n, n * 10 + 1, n).'
    ],
    sampleInput: 'Multiples of: 6',
    expectedOutput: `1..100 | Evens: 2..20 | Odds: 1..19 | Reverse: 10..1\nMultiples of 6: 6, 12, 18, 24, 30, 36, 42, 48, 54, 60`,
    hints: 'Remember stop is excluded in range(start, stop), so pass n * 10 + 1 for 10 multiples.',
    studentTask: 'Run with 6 and 9 to check your multiples loop.',
    solutionCode: `# series_generator.py
for i in range(1, 101):
    print(i)

for e in range(2, 21, 2):
    print("Even:", e)

for o in range(1, 20, 2):
    print("Odd:", o)

for r in range(10, 0, -1):
    print("Reverse:", r)

n = int(input("Enter number for multiples: "))
for m in range(n, (n * 10) + 1, n):
    print("Multiple:", m)`
  },
  {
    id: 'd5_p2',
    num: 2,
    title: 'Practical 2: Multiplication Table Generator',
    duration: '15 mins',
    objective: 'Build single-number tables and extend them to 1–10 using nested loops.',
    problem: 'Accept a number from the user and print its table (1 to 10), then generate full multiplication tables from 1 to 10 using nested for loops.',
    steps: [
      'Create tables.py.',
      'First read n = int(input(...)) and print n x 1..10.',
      'Next write an outer loop "for t in range(1, 11):" and inner loop "for m in range(1, 11):" to print all 10 tables.'
    ],
    sampleInput: 'Number: 8',
    expectedOutput: `8 x 1 = 8 ... 8 x 10 = 80\n--- Table 1 --- ... --- Table 10 ---`,
    hints: 'Keep the header "--- Table t ---" inside the outer loop but outside the inner loop.',
    studentTask: 'Verify 100 multiplication lines print cleanly (10 outer x 10 inner).',
    solutionCode: `# tables.py
n = int(input("Enter table number: "))
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")

print("=== All Tables 1 to 10 ===")
for t in range(1, 11):
    print(f"--- Table {t} ---")
    for m in range(1, 11):
        print(f"{t} x {m} = {t * m}")`
  },
  {
    id: 'd5_p3',
    num: 3,
    title: 'Practical 3: Student Marks Analysis (5 Students)',
    duration: '20 mins',
    objective: 'Combine loops, counters, accumulators, and if/else without using max() or min().',
    problem: 'Accept marks for 5 students inside a for loop and display Total, Average, Passed (>=50), Failed (<50), Highest mark, and Lowest mark.',
    steps: [
      'Create marks_analysis.py.',
      'Initialize total = 0, passed = 0, failed = 0, highest = -1, lowest = 101.',
      'Loop for i in range(1, 6), read mark = int(input(...)), update total, counters, highest, and lowest.',
      'Print the complete 5-student performance summary.'
    ],
    sampleInput: 'Marks: 82, 44, 91, 65, 38',
    expectedOutput: `Total: 320 | Average: 64.0\nPassed: 3 | Failed: 2 | Highest: 91 | Lowest: 38`,
    hints: 'Starting highest = -1 and lowest = 101 lets every valid mark (0–100) update them naturally on the first iteration.',
    studentTask: 'Test with 5 marks including at least one score below 50.',
    solutionCode: `# marks_analysis.py
total = 0
passed = 0
failed = 0
highest = -1
lowest = 101

for i in range(1, 6):
    mark = int(input(f"Enter marks for Student {i} (0-100): "))
    total += mark
    if mark >= 50:
        passed += 1
    else:
        failed += 1
    if mark > highest:
        highest = mark
    if mark < lowest:
        lowest = mark

average = total / 5
print("--- 5-Student Performance Summary ---")
print(f"Total: {total} | Average: {average}")
print(f"Passed: {passed} | Failed: {failed}")
print(f"Highest: {highest} | Lowest: {lowest}")`
  },
  {
    id: 'd5_p4',
    num: 4,
    title: 'Practical 4: Shopping Billing System (Multi-Product)',
    duration: '20 mins',
    objective: 'Accumulate multiple item totals in a loop and apply slab discount.',
    problem: 'Use a while loop (or item count) to accept multiple products (name, unit price, quantity), show each item total, compute grand total, apply 10% discount if grand_total >= 2000, and display final bill.',
    steps: [
      'Create shop_billing.py.',
      'Initialize grand_total = 0.0 and keep_going = "yes".',
      'Inside while keep_going == "yes": read name, price, qty, add item_total to grand_total, then ask "Add another? (yes/no)".',
      'After the loop, check if grand_total >= 2000 for 10% discount and print Final Payable.'
    ],
    sampleInput: 'Mouse 450 x 2, Keyboard 750 x 2 -> no',
    expectedOutput: `Grand Total: Rs.2400.0 | Discount (10%): Rs.240.0 | Final Payable: Rs.2160.0`,
    hints: 'Ask keep_going = input(...) at the end of the while loop so the loop can terminate cleanly.',
    studentTask: 'Run a 3-item shopping bill exceeding Rs.2000.',
    solutionCode: `# shop_billing.py
grand_total = 0.0
more = "yes"

while more == "yes":
    name = input("Product name: ")
    price = float(input("Unit price (Rs): "))
    qty = int(input("Quantity: "))
    item_total = price * qty
    grand_total += item_total
    print(f"Added {name}: Rs.{item_total}")
    more = input("Add another product? (yes/no): ")

if grand_total >= 2000:
    discount = grand_total * 0.10
else:
    discount = 0.0

final_amt = grand_total - discount
print("=== FINAL BILL ===")
print(f"Grand Total   : Rs.{grand_total}")
print(f"Discount      : Rs.{discount}")
print(f"Final Payable : Rs.{final_amt}")`
  },
  {
    id: 'd5_p5',
    num: 5,
    title: 'Practical 5: Menu-Driven Calculator',
    duration: '15 mins',
    objective: 'Build an interactive menu using while True, if-elif-else, break, and zero-division guards.',
    problem: 'Create a loop menu with 1. Add, 2. Sub, 3. Mul, 4. Div, 5. Mod, 6. Exit. Guard against division/modulus by zero and invalid choices.',
    steps: [
      'Create menu_calculator.py.',
      'Start "while True:" and print options 1 to 6.',
      'If choice == 6, break immediately.',
      'If choice in [1,2,3,4,5], read two numbers and calculate; else print Invalid Choice.'
    ],
    sampleInput: '1 -> 12, 8 | 4 -> 10, 0 | 6',
    expectedOutput: 'Sum: 20.0 -> ZeroDivision skipped -> Goodbye!',
    hints: 'Always check choice == 6 BEFORE asking for two numbers so Exit works instantly.',
    studentTask: 'Test all 6 options plus an invalid option like 9.',
    solutionCode: `# menu_calculator.py
while True:
    print("\\n1.Add  2.Sub  3.Mul  4.Div  5.Mod  6.Exit")
    choice = int(input("Enter choice (1-6): "))

    if choice == 6:
        print("Calculator closed. Goodbye!")
        break
    elif choice in [1, 2, 3, 4, 5]:
        a = float(input("First number: "))
        b = float(input("Second number: "))
        if choice == 1:
            print("Result:", a + b)
        elif choice == 2:
            print("Result:", a - b)
        elif choice == 3:
            print("Result:", a * b)
        elif choice == 4:
            if b != 0:
                print("Result:", a / b)
            else:
                print("Cannot divide by zero!")
        elif choice == 5:
            if b != 0:
                print("Result:", a % b)
            else:
                print("Cannot modulus by zero!")
    else:
        print("Invalid menu selection! Try 1-6.")`
  },
  {
    id: 'd5_p6',
    num: 6,
    title: 'Practical 6: Employee Salary Processing',
    duration: '20 mins',
    objective: 'Process payroll for multiple employees and compute total company expenditure.',
    problem: 'Ask how many employees, then for each employee accept name and basic salary, add 15% bonus if salary < 20000 else 10% bonus, print employee total salary, and finally print total company expenditure.',
    steps: [
      'Create payroll_loop.py.',
      'Read count = int(input("Number of employees: ")) and initialize total_exp = 0.0.',
      'Loop for i in range(1, count + 1), compute bonus & net_salary, add to total_exp.',
      'Display total company expenditure after the loop finishes.'
    ],
    sampleInput: '2 staff: Kumar (18000), Anita (30000)',
    expectedOutput: `Kumar Total: Rs.20700.0 | Anita Total: Rs.33000.0\nTotal Company Expenditure: Rs.53700.0`,
    hints: 'Add net_salary (basic + bonus) to total_exp on every loop iteration.',
    studentTask: 'Run for 3 employees and check total expenditure.',
    solutionCode: `# payroll_loop.py
count = int(input("Enter number of employees: "))
total_exp = 0.0

for i in range(1, count + 1):
    name = input(f"Employee {i} Name: ")
    basic = float(input(f"Employee {i} Basic Salary: "))
    if basic < 20000:
        bonus = basic * 0.15
    else:
        bonus = basic * 0.10
    total_sal = basic + bonus
    total_exp += total_sal
    print(f"{name} -> Basic: Rs.{basic} | Bonus: Rs.{bonus} | Total: Rs.{total_sal}")

print(f"Total Company Salary Expenditure: Rs.{total_exp}")`
  },
  {
    id: 'd5_p7',
    num: 7,
    title: 'Practical 7: Debugging Practice (5 Loop Bugs)',
    duration: '15 mins',
    objective: 'Fix 5 classic Day 5 loop errors (infinite loop, range end, indentation, missing increment, wrong condition).',
    problem: 'Inspect and correct all 5 buggy loop programs below so each prints the exact expected sequence.',
    steps: [
      'Examine the 5 bugs listed under Sample Input.',
      'Identify each mistake: missing i += 1, off-by-one range(1, 5), unindented body, downward loop incrementing instead of decrementing, and reversed > condition.',
      'Run the fixed versions in debug_loops.py.'
    ],
    sampleInput: `# Bug 1 (Infinite): x = 1 -> while x <= 3: print(x)\n# Bug 2 (Wrong range 1..5): for n in range(1, 5): print(n)\n# Bug 3 (Indent): for n in range(3):\nprint(n)\n# Bug 4 (Wrong step direction): i = 5 -> while i >= 1: print(i); i += 1\n# Bug 5 (Wrong condition): i = 1 -> while i > 5: print(i); i += 1`,
    expectedOutput: `1) 1 2 3\n2) 1 2 3 4 5\n3) 0 1 2\n4) 5 4 3 2 1\n5) 1 2 3 4 5`,
    hints: 'Check increment/decrement direction, range stop = target + 1, 4-space indentation, and initial <= condition.',
    studentTask: 'Fix all 5 programs without copying until you try first.',
    solutionCode: `# 1. Added increment x += 1
x = 1
while x <= 3:
    print(x)
    x += 1

# 2. Fixed stop to 6 for 1..5
for n in range(1, 6):
    print(n)

# 3. Fixed 4-space indentation
for n in range(3):
    print(n)

# 4. Decrement i -= 1 when counting down
i = 5
while i >= 1:
    print(i)
    i -= 1

# 5. Fixed condition from > to <=
i = 1
while i <= 5:
    print(i)
    i += 1`
  }
];

export const DAY5_DESCRIPTIVE_QUESTIONS = [
  'What is a loop in Python, and what is meant by one iteration?',
  'Explain two major problems with writing repetitive code manually instead of using a loop.',
  'How does range(start, stop, step) work? Why does range(1, 10) stop at 9?',
  'Explain the four essential parts of a while loop (initialization, condition, body, update).',
  'Compare a for loop and a while loop with one suitable scenario for each.',
  'What is the difference between break, continue, and pass?',
  'What is a nested loop? If an outer loop runs 4 times and inner runs 5 times, how many total iterations occur?',
  'Distinguish between a counter variable and an accumulator variable with examples.',
  'Explain how a menu-driven application uses while True and if-elif-else.',
  'How do loops support AI dataset cleaning, training epochs, and Agentic AI workflows?'
];

export const DAY5_CODING_EXERCISES = [
  {
    num: 1,
    title: 'Print Numbers 1 to 100',
    difficulty: 'Beginner',
    problem: 'Use a for loop with range() to print numbers from 1 to 100.',
    inputs: '(None)',
    expectedOutput: '1 2 3 ... 100',
    hint: 'Use range(1, 101).',
    solution: `for i in range(1, 101):\n    print(i)`
  },
  {
    num: 2,
    title: 'Print Even and Odd Numbers',
    difficulty: 'Beginner',
    problem: 'Print whether each number from 1 to 10 is Even or Odd.',
    inputs: '(Fixed range 1..10)',
    expectedOutput: '1 Odd, 2 Even ... 10 Even',
    hint: 'Check i % 2 == 0 inside the loop.',
    solution: `for i in range(1, 11):\n    if i % 2 == 0:\n        print(i, "is Even")\n    else:\n        print(i, "is Odd")`
  },
  {
    num: 3,
    title: 'Sum of Natural Numbers (1 to N)',
    difficulty: 'Beginner',
    problem: 'Accept N and compute 1 + 2 + ... + N.',
    inputs: 'n (int)',
    expectedOutput: 'n = 10 -> Sum: 55',
    hint: 'Initialize total = 0 before the loop and add total += i.',
    solution: `n = int(input("Enter N: "))\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint("Sum:", total)`
  },
  {
    num: 4,
    title: 'Calculate Factorial of N',
    difficulty: 'Beginner',
    problem: 'Accept N and multiply 1 * 2 * ... * N.',
    inputs: 'n (int)',
    expectedOutput: 'n = 5 -> Factorial: 120',
    hint: 'Initialize fact = 1 (never 0, or multiplying gives 0!).',
    solution: `n = int(input("Enter N: "))\nfact = 1\nfor i in range(1, n + 1):\n    fact *= i\nprint("Factorial:", fact)`
  },
  {
    num: 5,
    title: 'Generate Multiplication Table',
    difficulty: 'Beginner',
    problem: 'Accept a number and print its table from 1 to 10.',
    inputs: 'n (int)',
    expectedOutput: '6 x 1 = 6 ... 6 x 10 = 60',
    hint: 'Loop i over range(1, 11) and print f"{n} x {i} = {n * i}".',
    solution: `n = int(input("Enter number: "))\nfor i in range(1, 11):\n    print(f"{n} x {i} = {n * i}")`
  },
  {
    num: 6,
    title: 'Reverse a Number',
    difficulty: 'Intermediate',
    problem: 'Accept a positive integer (e.g. 472) and reverse its digits (274) using a while loop.',
    inputs: 'num (int)',
    expectedOutput: '472 -> Reversed: 274',
    hint: 'Get last digit with num % 10, build rev = rev * 10 + digit, drop digit with num //= 10.',
    solution: `num = int(input("Enter number: "))\nrev = 0\nwhile num > 0:\n    digit = num % 10\n    rev = (rev * 10) + digit\n    num //= 10\nprint("Reversed:", rev)`
  },
  {
    num: 7,
    title: 'Count Digits in a Number',
    difficulty: 'Beginner',
    problem: 'Accept a positive integer and count how many digits it has.',
    inputs: 'num (int)',
    expectedOutput: '98421 -> Digits: 5',
    hint: 'Divide by 10 (num //= 10) while num > 0 and increment count += 1.',
    solution: `num = int(input("Enter positive integer: "))\ncount = 0\nwhile num > 0:\n    num //= 10\n    count += 1\nprint("Digits:", count)`
  },
  {
    num: 8,
    title: 'Check Whether a Number is Prime',
    difficulty: 'Intermediate',
    problem: 'Accept an integer > 1 and check if it has any divisors between 2 and n - 1.',
    inputs: 'n (int)',
    expectedOutput: '7 -> Prime | 9 -> Not Prime',
    hint: 'Set is_prime = True, check n % d == 0 inside range(2, n), set is_prime = False and break.',
    solution: `n = int(input("Enter number (>1): "))\nis_prime = True\nif n <= 1:\n    is_prime = False\nelse:\n    for d in range(2, n):\n        if n % d == 0:\n            is_prime = False\n            break\nif is_prime:\n    print(n, "is Prime")\nelse:\n    print(n, "is Not Prime")`
  },
  {
    num: 9,
    title: 'Calculate Student Marks & Average',
    difficulty: 'Beginner',
    problem: 'Accept number of subjects, read each mark in a loop, and display total and average.',
    inputs: 'count (int), each mark (float)',
    expectedOutput: '3 subjects (80, 90, 70) -> Total: 240.0 | Average: 80.0',
    hint: 'Accumulate total += mark inside for i in range(1, count + 1).',
    solution: `count = int(input("Subjects: "))\ntotal = 0.0\nfor i in range(1, count + 1):\n    m = float(input(f"Mark {i}: "))\n    total += m\nprint(f"Total: {total} | Average: {total / count}")`
  },
  {
    num: 10,
    title: 'Menu-Driven Billing Application',
    difficulty: 'Intermediate',
    problem: 'Build a loop menu: 1. Add Item to Bill, 2. View Current Total, 3. Checkout & Exit.',
    inputs: 'Menu options (1/2/3), item price & qty',
    expectedOutput: 'Accumulates items until option 3 prints Final Bill and breaks.',
    hint: 'Use while True with total = 0.0 before the loop.',
    solution: `total = 0.0\nwhile True:\n    print("1.Add Item  2.View Total  3.Checkout & Exit")\n    op = input("Select: ")\n    if op == "1":\n        price = float(input("Price: "))\n        qty = int(input("Qty: "))\n        total += price * qty\n    elif op == "2":\n        print(f"Current Total: Rs.{total}")\n    elif op == "3":\n        print(f"Final Bill: Rs.{total}")\n        break\n    else:\n        print("Invalid option")`
  }
];

export const DAY5_INTERVIEW_QA = [
  {
    q: '1. What is a loop?',
    a: 'A loop is a programming construct that repeats a block of instructions automatically until a sequence ends or a condition becomes False.'
  },
  {
    q: '2. What is iteration?',
    a: 'Iteration means executing the loop body one time. If a loop runs 10 times, it performs 10 iterations.'
  },
  {
    q: '3. What is a for loop?',
    a: 'A for loop iterates sequentially over a known collection or range of numbers (such as range(1, 11) or a list of student names).'
  },
  {
    q: '4. What is a while loop?',
    a: 'A while loop keeps executing its indented block repeatedly as long as its Boolean condition remains True.'
  },
  {
    q: '5. What is the range() function?',
    a: 'range() generates a sequence of integers cleanly—with range(stop), range(start, stop), or range(start, stop, step)—and excludes the stop value.'
  },
  {
    q: '6. What is the difference between for and while loops?',
    a: 'Use a for loop when you know the number of repetitions or items ahead of time. Use a while loop when repetition depends on a condition that changes dynamically (like user input or menus).'
  },
  {
    q: '7. What is the break statement?',
    a: 'break immediately terminates the innermost enclosing loop and moves execution to the line right after the loop.'
  },
  {
    q: '8. What is the continue statement?',
    a: 'continue skips the remaining lines in the current iteration and jumps straight to the next iteration of the loop.'
  },
  {
    q: '9. What is an infinite loop?',
    a: 'An infinite loop occurs when a while loop condition never turns False (usually due to forgetting i += 1), causing the program to run endlessly unless stopped.'
  },
  {
    q: '10. What is a nested loop?',
    a: 'A nested loop is one loop placed inside the body of another loop. For every single step of the outer loop, the inner loop completes all of its iterations.'
  }
];

export const DAY5_MINI_PROJECT = {
  title: 'Alpha Fly Student Attendance and Marks Management System',
  subtitle: 'Build a loop-powered class batch manager that processes attendance, marks, pass/fail counts, highest marks, and a final report.',
  requiredInputs: [
    'Number of students in batch (int)',
    'Student name (str)',
    'Student ID (str)',
    'Attendance status — P for Present / A for Absent (str)',
    'Marks out of 100 (int)'
  ],
  systemBehaviors: [
    'Accepts multiple student records cleanly using a for loop',
    'Counts Present (P) and Absent (A) students with counters',
    'Calculates Total Marks and Average Marks with an accumulator',
    'Counts Passed (>= 50) and Failed (< 50) students',
    'Finds Highest Marks without using max()',
    'Computes Attendance Percentage = (present / n) * 100',
    'Prints a cleanly formatted Class Performance Report'
  ],
  flowchartSteps: [
    'Read Number of Students (N)',
    'Loop 1 to N',
    'Input Name, ID, Attendance, Marks',
    'Update Counters, Total & Highest',
    'Loop Ends -> Compute Avg & Attendance %',
    'Print Class Report'
  ],
  deliverables: [
    'Python source code saved as class_manager.py',
    'Program flowchart showing loop and decision flow',
    'Sample input for at least 3 fictional students',
    'Expected formatted class performance report',
    'Explanation of counters, accumulators & conditionals used',
    'Execution screenshot from VS Code Terminal'
  ],
  rubric: [
    { criterion: 'Loop Implementation', weight: '25%' },
    { criterion: 'Conditional Logic (Pass/Fail, P/A, High)', weight: '20%' },
    { criterion: 'Calculation Accuracy (Total, Avg, %)', weight: '20%' },
    { criterion: 'Class Report Formatting', weight: '15%' },
    { criterion: 'Code Readability & Comments', weight: '10%' },
    { criterion: 'Presentation & Execution Screenshot', weight: '10%' }
  ],
  sampleInput: `Students: 3
1) Arun | AF01 | P | 88
2) Divya | AF02 | P | 42
3) Karthik | AF03 | A | 76`,
  expectedOutput: `==================================================
  ALPHA FLY CLASS PERFORMANCE REPORT
==================================================
Total Students  : 3
Present / Absent: 2 Present | 1 Absent
Attendance %    : 66.66666666666666%
Total Marks     : 206
Class Average   : 68.66666666666667
Passed / Failed : 2 Passed | 1 Failed
Highest Marks   : 88
==================================================`,
  referenceCode: `# Mini Project: Alpha Fly Student Attendance & Marks Management System
# Uses ONLY Days 3, 4 & 5 concepts (no functions, dicts, classes, or max())

n = int(input("Enter number of students: "))

present_count = 0
absent_count = 0
total_marks = 0
pass_count = 0
fail_count = 0
highest_mark = -1

for i in range(1, n + 1):
    print(f"--- Student {i} ---")
    name = input("Student Name: ")
    sid = input("Student ID: ")
    status = input("Attendance (P/A): ")
    marks = int(input("Marks (0-100): "))

    if status == "P":
        present_count += 1
    else:
        absent_count += 1

    total_marks += marks

    if marks >= 50:
        pass_count += 1
    else:
        fail_count += 1

    if marks > highest_mark:
        highest_mark = marks

if n > 0:
    avg_marks = total_marks / n
    attendance_pct = (present_count / n) * 100
else:
    avg_marks = 0
    attendance_pct = 0

print("==================================================")
print("  ALPHA FLY CLASS PERFORMANCE REPORT")
print("==================================================")
print(f"Total Students  : {n}")
print(f"Present / Absent: {present_count} Present | {absent_count} Absent")
print(f"Attendance %    : {attendance_pct}%")
print(f"Total Marks     : {total_marks}")
print(f"Class Average   : {avg_marks}")
print(f"Passed / Failed : {pass_count} Passed | {fail_count} Failed")
print(f"Highest Marks   : {highest_mark}")
print("==================================================")`,
  explanation: 'Initializes counters (present, absent, pass, fail), an accumulator (total_marks), and highest_mark = -1 before the for loop. Each student record updates all metrics cleanly in one pass, then guards n > 0 before dividing for Average and Attendance %.'
};

export const DAY5_GLOSSARY = [
  { term: 'Loop', def: 'Control structure that repeats a block of code multiple times automatically.' },
  { term: 'Iteration', def: 'One single execution pass of the statements inside a loop body.' },
  { term: 'For Loop', def: 'Loop used to iterate over a known sequence or range() of numbers.' },
  { term: 'While Loop', def: 'Loop that keeps running while a given condition evaluates to True.' },
  { term: 'range()', def: 'Built-in sequence generator producing integers from start up to (stop - 1).' },
  { term: 'Loop Variable', def: 'Variable (like i or name) that automatically takes each value in a for loop.' },
  { term: 'Counter', def: 'Variable initialized to 0 that increases by 1 each time an event happens.' },
  { term: 'Accumulator', def: 'Variable initialized to 0 (or 1) that keeps adding/multiplying values into a running total.' },
  { term: 'Increment', def: 'Increasing a variable value each iteration (e.g., i += 1).' },
  { term: 'Decrement', def: 'Decreasing a variable value each iteration (e.g., i -= 1).' },
  { term: 'Break', def: 'Keyword that exits the current loop immediately.' },
  { term: 'Continue', def: 'Keyword that skips the rest of the current iteration and starts the next one.' },
  { term: 'Pass', def: 'Empty placeholder statement that does nothing, avoiding empty-block syntax errors.' },
  { term: 'Nested Loop', def: 'A loop written inside the indented body of another outer loop.' },
  { term: 'Infinite Loop', def: 'A loop whose stop condition is never reached, repeating endlessly.' }
];

export const DAY5_MCQS = [
  {
    q: 'Which numbers does range(5) generate in Python?',
    opts: ['1, 2, 3, 4, 5', '0, 1, 2, 3, 4', '0, 1, 2, 3, 4, 5', '1, 2, 3, 4'],
    ans: 1,
    exp: 'range(5) starts at 0 by default and stops BEFORE 5, producing 0, 1, 2, 3, 4.'
  },
  {
    q: 'What does range(2, 10, 2) produce?',
    opts: ['2, 4, 6, 8, 10', '2, 4, 6, 8', '0, 2, 4, 6, 8', '2, 3, 4, 5'],
    ans: 1,
    exp: 'Stop value 10 is excluded, so stepping by 2 from 2 gives 2, 4, 6, 8.'
  },
  {
    q: 'Which range() call counts backward from 5 down to 1?',
    opts: ['range(5, 1)', 'range(5, 0, -1)', 'range(1, 5, -1)', 'range(5, -1, 1)'],
    ans: 1,
    exp: 'To count down from 5 to 1 inclusive, use start=5, stop=0 (excluded), step=-1.'
  },
  {
    q: 'Which loop is best when you do NOT know ahead of time how many times the user will enter menu choices?',
    opts: ['for loop with range(5)', 'while loop', 'pass statement', 'range(0)'],
    ans: 1,
    exp: 'A while loop is ideal when termination depends on a changing condition such as user selecting Exit.'
  },
  {
    q: 'What happens in a while loop if you forget to update the loop counter (i += 1)?',
    opts: ['SyntaxError', 'Infinite loop', 'Loop runs once', 'ValueError'],
    ans: 1,
    exp: 'Because the condition remains True forever, the while loop becomes an infinite loop.'
  },
  {
    q: 'What does the break statement do inside a loop?',
    opts: ['Skips only the current iteration', 'Pauses the loop for 5 seconds', 'Exits the loop immediately', 'Restarts from iteration 1'],
    ans: 2,
    exp: 'break stops the loop completely and continues after the loop block.'
  },
  {
    q: 'What does the continue statement do inside a loop?',
    opts: ['Terminates the entire program', 'Exits the loop forever', 'Skips remaining lines in this turn and jumps to next iteration', 'Adds 1 to total'],
    ans: 2,
    exp: 'continue ignores the rest of the current iteration and moves to the next cycle.'
  },
  {
    q: 'Which statement acts as an empty placeholder in Python when code is planned for later?',
    opts: ['skip', 'pass', 'continue', 'none'],
    ans: 1,
    exp: 'pass does nothing and satisfies Python indentation rules where a block is required.'
  },
  {
    q: 'If an outer loop runs 3 times and an inner loop runs 4 times, how many times does the inner print() run?',
    opts: ['7', '12', '3', '4'],
    ans: 1,
    exp: 'Total inner iterations = outer count x inner count = 3 x 4 = 12.'
  },
  {
    q: 'What is a variable initialized to 0 that increases by +1 on each match called?',
    opts: ['Counter', 'Pass variable', 'Infinite variable', 'Step'],
    ans: 0,
    exp: 'A counter tracks how many times an event happens (count += 1).'
  },
  {
    q: 'What is a variable used to keep adding prices or marks into a running sum called?',
    opts: ['Separator', 'Accumulator', 'Boolean', 'Divider'],
    ans: 1,
    exp: 'An accumulator accumulates values across iterations (total += price).'
  },
  {
    q: 'What is the output of:\nfor ch in "AI":\n    print(ch)',
    opts: ['AI', 'A then I on separate lines', '0 then 1', 'SyntaxError'],
    ans: 1,
    exp: 'A for loop over a string iterates one character at a time: "A" then "I".'
  },
  {
    q: 'What is the output of:\ns = 0\nfor i in range(1, 4):\n    s += i\nprint(s)',
    opts: ['10', '6', '3', '4'],
    ans: 1,
    exp: 'range(1, 4) produces 1, 2, 3. Sum = 1 + 2 + 3 = 6.'
  },
  {
    q: 'What happens if you put total = 0 INSIDE the loop instead of BEFORE the loop?',
    opts: ['Total doubles', 'total resets to 0 on every iteration', 'SyntaxError', 'break runs'],
    ans: 1,
    exp: 'Putting initialization inside the loop wipes the running total every turn.'
  },
  {
    q: 'What is the output of:\nfor x in range(1, 6):\n    if x == 3:\n        break\n    print(x)',
    opts: ['1 2 3 4 5', '1 2', '1 2 4 5', '3'],
    ans: 1,
    exp: 'When x reaches 3, break stops the loop before print(x) runs, so only 1 and 2 print.'
  },
  {
    q: 'What is the output of:\nfor x in range(1, 5):\n    if x == 3:\n        continue\n    print(x)',
    opts: ['1 2 3 4', '1 2', '1 2 4', '3'],
    ans: 2,
    exp: 'When x == 3, continue skips print(3) and continues to 4, printing 1, 2, 4.'
  },
  {
    q: 'What does i -= 1 inside a while loop mean?',
    opts: ['Increment by 1', 'Decrement by 1', 'Divide by 1', 'Stop loop'],
    ans: 1,
    exp: 'i -= 1 subtracts 1 from i (decrement).'
  },
  {
    q: 'In Python, what value should a factorial accumulator (fact) start at before the loop?',
    opts: ['0', '1', '-1', '10'],
    ans: 1,
    exp: 'Multiplying anything by 0 gives 0, so factorial accumulators must start at 1.'
  },
  {
    q: 'How many times does:\ni = 1\nwhile i < 1:\n    print(i)\nexecute print(i)?',
    opts: ['1 time', '0 times', 'Infinite times', 'SyntaxError'],
    ans: 1,
    exp: '1 < 1 is False immediately, so the while loop executes 0 times.'
  },
  {
    q: 'Why must Agentic AI loops include clear stopping conditions and human supervision?',
    opts: ['To avoid infinite loops, runaway API costs, and unsafe repeated actions', 'Because Python bans while loops', 'To replace variables', 'So range() becomes float'],
    ans: 0,
    exp: 'Without clear stopping limits or human oversight, an autonomous loop could repeat costly or incorrect actions indefinitely.'
  }
];

export const DAY5_SUMMARY = {
  takeaways: [
    'for loops iterate cleanly over range() sequences, strings, and lists; while loops repeat until a condition becomes False.',
    'range(start, stop, step) always excludes stop and supports negative steps for reverse counting.',
    'break exits the loop, continue skips to the next iteration, and pass holds space safely.',
    'Counters (+= 1) and accumulators (+= val) track totals, averages, pass/fail, and highs/lows cleanly.'
  ],
  skills: [
    'Generating series, multiples, countdowns, and multiplication tables',
    'Building nested loops for star/number patterns and tables',
    'Writing while menus with validation and break exits',
    'Analyzing student marks and shop bills without advanced functions',
    'Debugging infinite loops, off-by-one range errors, and indentation'
  ],
  commandsLearned: [
    'for x in range(start, stop, step):',
    'while condition:',
    'break / continue / pass',
    'count += 1   # Counter',
    'total += x   # Accumulator'
  ],
  importantSyntax: [
    '# Standard Day 5 Loop + Condition Pattern\ntotal = 0\nfor i in range(1, 6):\n    if i == 3:\n        continue\n    total += i\nprint("Total:", total)'
  ],
  commonMistakes: [
    'Forgetting i += 1 in while loops (infinite loop)',
    'Off-by-one range(1, 10) when you wanted 1 to 10 (use 11)',
    'Resetting total = 0 inside the loop instead of before it',
    'Forgetting colon (:) or 4-space indentation under for / while',
    'Incrementing instead of decrementing when counting downward'
  ],
  revisionNotes: [
    'Always initialize counters and accumulators BEFORE the loop starts.',
    'In while loops, ensure something inside the loop pushes the condition toward False (or use break).',
    'Nested loops multiply iterations: outer_steps x inner_steps.'
  ],
  outcomes: [
    'Built 7 practical iterative programs across 120 minutes.',
    'Completed the Alpha Fly Student Attendance & Marks Management System mini project.',
    'Ready for Module 2 / Day 6 Python Data Structures & Functions.'
  ],
  practicalsStatus: [
    'Practical 1: Number Series Generator (15 mins)',
    'Practical 2: Multiplication Table Generator (15 mins)',
    'Practical 3: Student Marks Analysis (20 mins)',
    'Practical 4: Shopping Billing System (20 mins)',
    'Practical 5: Menu-Driven Calculator (15 mins)',
    'Practical 6: Employee Salary Processing (20 mins)',
    'Practical 7: Debugging 5 Loop Programs (15 mins)'
  ]
};
