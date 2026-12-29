export const DAY5_SECTIONS = [
  { id: 'd5_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd5_for_range', num: 2, title: '2. For Loop & range() Function', short: 'For & range()' },
  { id: 'd5_while_control', num: 3, title: '3. While Loop & Loop Control Statements', short: 'While & Controls' },
  { id: 'd5_nested_iterative', num: 4, title: '4. Nested Loops & Iterative Programming', short: 'Nested, Patterns & AI' },
  { id: 'd5_practicals', num: 5, title: '5. Practical Activities', short: '120-Min Practicals' },
  { id: 'd5_assignment_project', num: 6, title: '6. Assignment & Mini Project', short: 'Project, Tasks & Q&A' },
  { id: 'd5_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 5 Summary', short: '20-MCQ Quiz & Summary' }
];

export const DAY5_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'Python for AI',
  day: 5,
  title: 'Python Loops and Iterative Programming',
  level: 'Beginner',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'Python Variables, Data Types, Operators and Conditional Statements.'
};

export const DAY5_OBJECTIVES = [
  'Understand iterative programming and repetition.',
  'Understand why loops replace repeated code.',
  'Write and trace Python for loops.',
  'Write and control Python while loops.',
  'Generate number sequences using range().',
  'Control flow cleanly using break, continue, and pass.',
  'Build and trace nested loops.',
  'Process multiple student or product values.',
  'Perform repeated totals using counters & accumulators.',
  'Build interactive menu-driven applications.',
  'Develop beginner data-processing scripts.',
  'Understand how loops power AI & automation workflows.'
];

export const WHY_LOOPS_FOR_AI = [
  {
    title: 'AI Dataset Processing',
    desc: 'An AI pipeline loops through thousands of customer reviews, rows, or documents one by one to clean and prepare text.'
  },
  {
    title: 'Machine Learning Training Epochs',
    desc: 'Training models repeat learning cycles (epochs) in a loop until prediction accuracy improves and error drops.'
  },
  {
    title: 'Batch Predictions & Automation',
    desc: 'Businesses use loops to calculate monthly salaries for 200 staff or generate 500 GST invoices automatically.'
  },
  {
    title: 'Agentic AI & Chat Loops',
    desc: 'Every chatbot and AI agent runs a loop: wait for prompt -> think/use tool -> reply -> repeat until the user exits.'
  }
];

export const LOOP_INTRO_BASICS = [
  {
    term: 'What is a Loop & Iteration?',
    def: 'A loop repeats a block of code automatically until a count finishes or a condition becomes False. Each single repeat cycle is called one iteration.'
  },
  {
    term: 'Why Repetitive Code Fails',
    def: 'Writing print("Student") 100 times manually wastes time, creates copy-paste bugs, and cannot handle changing counts entered by users.'
  },
  {
    term: 'Advantages of Loops',
    def: 'Shorter code (3 lines instead of 100), handles dynamic user counts (10 or 10,000), and pairs cleanly with if/else checks.'
  },
  {
    term: 'Types of Loops in Python',
    def: 'Python provides two core loops: "for" loop (when you know the count or sequence) and "while" loop (when repeating until a condition stops).'
  }
];

export const REPETITIVE_VS_LOOP_COMPARE = {
  withoutLoop: `# Without Loop (Hard to maintain for 100 lines!)
print("Attendance Marked - Student 1")
print("Attendance Marked - Student 2")
print("Attendance Marked - Student 3")
print("Attendance Marked - Student 4")
print("Attendance Marked - Student 5")`,
  withLoop: `# With Loop (Works for 5 or 500 students!)
for i in range(1, 6):
    print(f"Attendance Marked - Student {i}")`,
  realWorldApps: [
    'Student Attendance: Mark 45 roll numbers automatically.',
    'Employee Salary: Compute bonus for every staff member.',
    'Product Billing: Scan multiple shop items until cashier enters Done.',
    'Sales Totals: Add daily revenue across 30 days of a month.',
    'AI Dataset Cleaning: Loop through 1,000 text rows to check blanks.',
    'Chatbot Session: Keep answering questions until user types "exit".'
  ]
};

export const FOR_LOOP_PROGRAMS = [
  {
    title: '1. Print Numbers 1 to 10',
    problem: 'Display numbers 1 through 10 line by line.',
    code: 'for num in range(1, 11):\n    print(num)',
    trace: 'Iter 1: num=1 -> Iter 2: num=2 ... Iter 10: num=10 -> stops before 11.',
    output: '1\n2\n3\n... (up to 10)'
  },
  {
    title: '2. Print Numbers 1 to 100',
    problem: 'Print all roll numbers from 1 to 100.',
    code: 'for roll in range(1, 101):\n    print(roll)',
    trace: 'Starts at 1, increments +1 each step, terminates after printing 100.',
    output: '1\n2\n...\n100'
  },
  {
    title: '3. Print Student Names',
    problem: 'Display a greeting for each student in a list.',
    code: 'students = ["Arun", "Priya", "Karthik"]\nfor name in students:\n    print("Welcome,", name)',
    trace: 'Iter 1: name="Arun" -> Iter 2: name="Priya" -> Iter 3: name="Karthik".',
    output: 'Welcome, Arun\nWelcome, Priya\nWelcome, Karthik'
  },
  {
    title: '4. Print Alpha Fly Course Names',
    problem: 'List available courses one per line.',
    code: 'courses = ["GenAI", "Python", "Tally", "Power BI"]\nfor c in courses:\n    print("Course:", c)',
    trace: 'Loop variable c holds one course string per iteration.',
    output: 'Course: GenAI\nCourse: Python\nCourse: Tally\nCourse: Power BI'
  },
  {
    title: '5. Print Individual Characters in a String',
    problem: 'Read each letter inside "PYTHON".',
    code: 'word = "PYTHON"\nfor ch in word:\n    print(ch)',
    trace: 'Iter 1: P -> Iter 2: Y -> T -> H -> O -> Iter 6: N.',
    output: 'P\nY\nT\nH\nO\nN'
  },
  {
    title: '6. Sum of Numbers (1 to 5)',
    problem: 'Add numbers 1 through 5 using a running total.',
    code: 'total = 0\nfor n in range(1, 6):\n    total += n\nprint("Sum:", total)',
    trace: '0+1=1 -> 1+2=3 -> 3+3=6 -> 6+4=10 -> 10+5=15.',
    output: 'Sum: 15'
  },
  {
    title: '7. Print Product Prices with GST Note',
    problem: 'Loop through 3 product prices and display each.',
    code: 'prices = [450, 1200, 799]\nfor p in prices:\n    print(f"Item Price: Rs.{p}")',
    trace: 'Prints Rs.450, Rs.1200, then Rs.799.',
    output: 'Item Price: Rs.450\nItem Price: Rs.1200\nItem Price: Rs.799'
  }
];

export const RANGE_FORMS = [
  { form: 'range(stop)', desc: 'Starts at 0, steps by +1, stops BEFORE stop.', ex: 'range(5) -> 0, 1, 2, 3, 4' },
  { form: 'range(start, stop)', desc: 'Starts at start, steps by +1, stops BEFORE stop.', ex: 'range(1, 6) -> 1, 2, 3, 4, 5' },
  { form: 'range(start, stop, step)', desc: 'Uses custom positive or negative step size.', ex: 'range(2, 11, 2) -> 2, 4, 6, 8, 10' },
  { form: 'Negative Step (Reverse)', desc: 'Counts downward when start > stop and step < 0.', ex: 'range(5, 0, -1) -> 5, 4, 3, 2, 1' }
];

export const RANGE_PROGRAMS = [
  { title: '1 to 50', code: 'for i in range(1, 51):\n    print(i)', out: '1 2 3 ... 50' },
  { title: 'Even Numbers (2 to 20)', code: 'for i in range(2, 21, 2):\n    print(i)', out: '2 4 6 ... 20' },
  { title: 'Odd Numbers (1 to 19)', code: 'for i in range(1, 20, 2):\n    print(i)', out: '1 3 5 ... 19' },
  { title: 'Reverse Counting (10 to 1)', code: 'for i in range(10, 0, -1):\n    print(i)', out: '10 9 8 ... 1' },
  { title: 'Multiples of 5 (5 to 50)', code: 'for i in range(5, 51, 5):\n    print(i)', out: '5 10 15 ... 50' },
  { title: 'Multiplication Table (5)', code: 'for i in range(1, 11):\n    print(f"5 x {i} = {5 * i}")', out: '5 x 1 = 5 ... 5 x 10 = 50' },
  { title: 'Countdown Timer', code: 'for sec in range(5, 0, -1):\n    print("Launching in", sec)\nprint("Go!")', out: 'Launching in 5 .. 1 -> Go!' },
  { title: 'Sum of Even Numbers (2 to 10)', code: 's = 0\nfor i in range(2, 11, 2):\n    s += i\nprint("Even Sum:", s)', out: 'Even Sum: 30' }
];

export const WHILE_LOOP_PROGRAMS = [
  {
    title: '1. Print 1 to 10 (Increment)',
    code: 'i = 1\nwhile i <= 10:\n    print(i)\n    i += 1',
    trace: 'i=1 -> prints 1, i=2 ... i=10 -> prints 10, i=11 (11<=10 False -> stops).',
    output: '1\n2\n...\n10'
  },
  {
    title: '2. Print 10 to 1 (Decrement)',
    code: 'i = 10\nwhile i >= 1:\n    print(i)\n    i -= 1',
    trace: 'Starts at 10, subtracts 1 each turn until i becomes 0.',
    output: '10\n9\n...\n1'
  },
  {
    title: '3. Sum of First N Numbers',
    code: 'n = 5\ni = 1\ntotal = 0\nwhile i <= n:\n    total += i\n    i += 1\nprint("Sum:", total)',
    trace: 'i=1(total=1), i=2(3), i=3(6), i=4(10), i=5(15). Stops at i=6.',
    output: 'Sum: 15'
  },
  {
    title: '4. Factorial of a Number (5!)',
    code: 'n = 5\nfact = 1\ni = 1\nwhile i <= n:\n    fact *= i\n    i += 1\nprint("Factorial:", fact)',
    trace: '1*1=1 -> 1*2=2 -> 2*3=6 -> 6*4=24 -> 24*5=120.',
    output: 'Factorial: 120'
  },
  {
    title: '5. Count Digits in a Number',
    code: 'num = 4589\ncount = 0\nwhile num > 0:\n    num //= 10\n    count += 1\nprint("Digits:", count)',
    trace: '4589->458(1) -> 45(2) -> 4(3) -> 0(4).',
    output: 'Digits: 4'
  },
  {
    title: '6. Reverse a Number',
    code: 'num = 1234\nrev = 0\nwhile num > 0:\n    digit = num % 10\n    rev = (rev * 10) + digit\n    num //= 10\nprint("Reversed:", rev)',
    trace: 'digit=4->rev=4 | 3->43 | 2->432 | 1->4321.',
    output: 'Reversed: 4321'
  },
  {
    title: '7. Repeated Password Attempt Simulation',
    code: 'pin = ""\nwhile pin != "1234":\n    pin = input("Enter PIN: ")\nprint("Access Granted!")',
    trace: 'Keeps asking until user enters "1234".',
    output: 'Enter PIN: 1111 -> Enter PIN: 1234 -> Access Granted!'
  },
  {
    title: '8. Simple Menu-Driven Calculator',
    code: `choice = 0
while choice != 3:
    print("1.Add  2.Sub  3.Exit")
    choice = int(input("Choice: "))
    if choice == 1:
        print("Sum:", 10 + 5)
    elif choice == 2:
        print("Diff:", 10 - 5)`,
    trace: 'Loops continuously until user enters 3 (Exit).',
    output: 'Runs options 1/2 until 3 exits.'
  }
];

export const FOR_VS_WHILE_ROWS = [
  ['Definition', 'Iterates over a fixed sequence or range()', 'Repeats as long as a Boolean condition stays True'],
  ['Syntax', 'for x in range(n):', 'while condition:'],
  ['Execution', 'Automatically steps through next item', 'Requires manual update (i += 1) inside body'],
  ['Best Use Case', 'Known number of items (5 students, 1–100)', 'Unknown repeat count (until user types Exit / valid PIN)'],
  ['Advantages', 'Short, clean, rarely creates infinite loops', 'Flexible for menus, validations & dynamic stops'],
  ['Limitations', 'Less natural when stop depends on changing user action', 'Easy to cause infinite loop if increment is forgotten'],
  ['Termination', 'Ends automatically after last item', 'Ends when condition evaluates to False (or break)'],
  ['Infinite Loop Risk', 'Very low with range()', 'High if condition never turns False']
];

export const BREAK_EXAMPLES = [
  { title: 'Stop When Target Number Found', code: 'for n in range(1, 10):\n    if n == 5:\n        print("Found 5! Stopping.")\n        break\n    print(n)', out: '1 2 3 4 Found 5! Stopping.' },
  { title: 'Stop When Student ID Found', code: 'ids = ["AF01", "AF02", "AF03", "AF04"]\nfor sid in ids:\n    if sid == "AF03":\n        print("Record AF03 Found!")\n        break\n    print("Checked:", sid)', out: 'Checked AF01, AF02 -> Record AF03 Found!' },
  { title: 'Stop Shop Billing Process', code: 'while True:\n    item = input("Item (or stop): ")\n    if item == "stop":\n        break\n    print("Added:", item)', out: 'Stops immediately when "stop" is typed.' },
  { title: 'Exit Menu-Driven App', code: 'while True:\n    cmd = input("Menu (1-Start, 0-Exit): ")\n    if cmd == "0":\n        print("Goodbye!")\n        break\n    print("Running option", cmd)', out: 'Exits cleanly on 0.' }
];

export const CONTINUE_EXAMPLES = [
  { title: 'Skip Odd Numbers (Print Evens)', code: 'for n in range(1, 7):\n    if n % 2 != 0:\n        continue\n    print(n)', out: '2 4 6' },
  { title: 'Skip Even Numbers (Print Odds)', code: 'for n in range(1, 7):\n    if n % 2 == 0:\n        continue\n    print(n)', out: '1 3 5' },
  { title: 'Skip Absent Students', code: 'statuses = ["P", "A", "P"]\nfor s in statuses:\n    if s == "A":\n        continue\n    print("Certificate Issued")', out: 'Printed twice (skipped "A").' },
  { title: 'Skip Unavailable Products & Invalid Marks', code: 'marks_list = [85, -5, 92]\nfor m in marks_list:\n    if m < 0 or m > 100:\n        continue\n    print("Valid Mark:", m)', out: 'Valid Mark: 85\nValid Mark: 92' }
];

export const PASS_EXAMPLES = [
  {
    title: 'Placeholder for Future Code',
    code: 'for i in range(1, 4):\n    if i == 2:\n        pass  # To be decided later\n    else:\n        print("Step", i)',
    output: 'Step 1\nStep 3'
  }
];

export const NESTED_LOOP_PROGRAMS = [
  {
    title: '1. Multiplication Tables (1 to 3 Sample -> Scales to 10)',
    code: `for t in range(1, 4):
    print(f"--- Table {t} ---")
    for m in range(1, 4):
        print(f"{t} x {m} = {t * m}")`,
    output: '--- Table 1 ---\n1 x 1 = 1 ... 3 x 3 = 9'
  },
  {
    title: '2. Star Triangle Pattern',
    code: `for row in range(1, 5):
    stars = ""
    for col in range(row):
        stars += "* "
    print(stars)`,
    output: '* \n* * \n* * * \n* * * *'
  },
  {
    title: '3. Number Triangle Pattern',
    code: `for row in range(1, 5):
    line = ""
    for col in range(1, row + 1):
        line += str(col) + " "
    print(line)`,
    output: '1 \n1 2 \n1 2 3 \n1 2 3 4'
  },
  {
    title: '4. Square Star Pattern (3x3)',
    code: `for r in range(3):
    line = ""
    for c in range(3):
        line += "# "
    print(line)`,
    output: '# # #\n# # #\n# # #'
  },
  {
    title: '5. Student Marks Table & Monthly Sales',
    code: `for student in range(1, 3):
    total = 0
    for subj in range(1, 4):
        total += 80
    print(f"Student {student} Total: {total}")`,
    output: 'Student 1 Total: 240\nStudent 2 Total: 240'
  }
];

export const LOOP_CONDITION_PROGRAMS = [
  {
    title: 'Count Even & Odd + Positive & Negative',
    code: `nums = [10, -3, 7, -8, 12]
even_c = 0
odd_c = 0
pos_c = 0
neg_c = 0
for n in nums:
    if n % 2 == 0:
        even_c += 1
    else:
        odd_c += 1
    if n > 0:
        pos_c += 1
    elif n < 0:
        neg_c += 1
print(f"Even:{even_c} Odd:{odd_c} Pos:{pos_c} Neg:{neg_c}")`,
    output: 'Even:3 Odd:2 Pos:3 Neg:2'
  },
  {
    title: 'Pass/Fail Count, Total, Average, Largest & Smallest (No max/min)',
    code: `marks = [82, 40, 95, 68, 31]
total = 0
passed = 0
failed = 0
highest = marks[0]
lowest = marks[0]

for m in marks:
    total += m
    if m >= 50:
        passed += 1
    else:
        failed += 1
    if m > highest:
        highest = m
    if m < lowest:
        lowest = m

print(f"Total:{total} Avg:{total/5} Pass:{passed} Fail:{failed} High:{highest} Low:{lowest}")`,
    output: 'Total:316 Avg:63.2 Pass:3 Fail:2 High:95 Low:31'
  }
];

export const COUNTER_ACCUMULATOR_EXAMPLES = [
  {
    title: 'Counter vs Accumulator (Sales & Salary & Expenses)',
    code: `# Counter counts +1 per match; Accumulator adds amounts!
salaries = [20000, 25000, 18000]
staff_count = 0
total_salary = 0

for s in salaries:
    staff_count += 1
    total_salary += s

print(f"Staff Count: {staff_count} | Total Payout: Rs.{total_salary}")`,
    output: 'Staff Count: 3 | Total Payout: Rs.63000',
    traceRows: [
      ['Start', '-', '0', '0'],
      ['1', '20000', '1', '20000'],
      ['2', '25000', '2', '45000'],
      ['3', '18000', '3', '63000']
    ]
  }
];

export const MENU_DRIVEN_EXAMPLES = [
  {
    title: '1. Course Enquiry & Student Menu',
    code: `while True:
    print("1.GenAI Fee  2.Python Fee  3.Exit")
    opt = input("Select: ")
    if opt == "1":
        print("GenAI Certification: Rs.15000")
    elif opt == "2":
        print("Python Course: Rs.10000")
    elif opt == "3":
        print("Thank you for visiting Alpha Fly!")
        break
    else:
        print("Invalid option!")`,
    output: 'Repeats menu options until user enters 3.'
  },
  {
    title: '2. Rule-Based AI Assistant Menu Simulation (No Real AI Model)',
    code: `while True:
    print("1.Study Tip  2.Billing Help  3.Quit")
    ask = input("Choose: ")
    if ask == "1":
        print("Bot: Practice 5 Python programs daily!")
    elif ask == "2":
        print("Bot: Multiply unit_price * qty for total.")
    elif ask == "3":
        break
    else:
        print("Bot: Choose 1, 2 or 3.")`,
    output: 'Note: Rule-based simulation using while + if-elif-else (not a trained LLM).'
  }
];

export const DAY5_BEGINNER_ERRORS = [
  {
    title: '1. Infinite Loop (Missing Increment i += 1)',
    wrong: 'i = 1\nwhile i <= 5:\n    print(i)',
    why: 'i never changes from 1, so 1 <= 5 stays True forever!',
    fixed: 'i = 1\nwhile i <= 5:\n    print(i)\n    i += 1',
    output: '1 2 3 4 5'
  },
  {
    title: '2. Off-by-One Error in range()',
    wrong: '# Wants 1 to 10\nfor i in range(1, 10):\n    print(i)',
    why: 'range(1, 10) stops BEFORE 10 (prints only 1 to 9). Always set stop = target + 1.',
    fixed: 'for i in range(1, 11):\n    print(i)',
    output: '1 2 ... 10'
  },
  {
    title: '3. Missing Colon or Wrong Indentation',
    wrong: 'for i in range(3)\nprint(i)',
    why: 'Missing ":" after header and missing 4-space indent on print(i).',
    fixed: 'for i in range(3):\n    print(i)',
    output: '0\n1\n2'
  },
  {
    title: '4. Wrong Counter Initialization (Resetting Inside Loop)',
    wrong: 'for i in range(1, 4):\n    total = 0\n    total += i\nprint(total)',
    why: 'total = 0 inside the loop wipes out the sum on every iteration!',
    fixed: 'total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)',
    output: '6'
  },
  {
    title: '5. Wrong Condition / Using break or continue Incorrectly',
    wrong: '# Infinite decrement wrong sign\ni = 5\nwhile i >= 1:\n    print(i)\n    i += 1',
    why: 'Incrementing i += 1 when checking i >= 1 counts upward forever (5, 6, 7...). Decrement with i -= 1!',
    fixed: 'i = 5\nwhile i >= 1:\n    print(i)\n    i -= 1',
    output: '5 4 3 2 1'
  }
];
