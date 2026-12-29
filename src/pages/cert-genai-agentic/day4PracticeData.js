export const DAY4_SANDBOX_EXERCISES = [
  {
    id: 'd4_ex_calc',
    name: 'Exercise 1: Operators & Precedence',
    goal: 'Test arithmetic operators (+, -, *, /, //, %, **) and assignment updates (+=).',
    defaultInput: '10,3',
    code: `a = int(input("Enter first number: "))
b = int(input("Enter second number: "))

print("Division:", a / b)
print("Floor Division:", a // b)
print("Modulus (Remainder):", a % b)
print("Power:", a ** b)
print("Precedence 10 + 5 * 2 =", 10 + 5 * 2)`,
    expectedOutput: `Enter first number: 10
Enter second number: 3
Division: 3.3333333333333335
Floor Division: 3
Modulus (Remainder): 1
Power: 1000
Precedence 10 + 5 * 2 = 20`
  },
  {
    id: 'd4_ex_grade',
    name: 'Exercise 2: Grade Checker (if-elif-else)',
    goal: 'Classify marks between 0 and 100 using ordered if-elif-else conditions.',
    defaultInput: 'Priya,84',
    code: `name = input("Student Name: ")
marks = int(input("Marks (0-100): "))

if marks < 0 or marks > 100:
    print("Invalid marks! Enter 0 to 100.")
elif marks >= 90:
    print(f"{name}: Grade A+")
elif marks >= 80:
    print(f"{name}: Grade A")
elif marks >= 70:
    print(f"{name}: Grade B")
elif marks >= 50:
    print(f"{name}: Grade C")
else:
    print(f"{name}: Fail")`,
    expectedOutput: `Student Name: Priya
Marks (0-100): 84
Priya: Grade A`
  },
  {
    id: 'd4_ex_nested',
    name: 'Exercise 3: Nested Scholarship Check',
    goal: 'Use a nested if condition to check marks first and family income second.',
    defaultInput: '88,180000',
    code: `marks = int(input("Marks %: "))
income = int(input("Annual Income (Rs): "))

if marks >= 85:
    if income <= 200000:
        print("Result: 100% Scholarship Approved!")
    else:
        print("Result: Merit Award (Income above Rs.2,00,000)")
else:
    print("Result: Not Eligible (Need 85%+)")`,
    expectedOutput: `Marks %: 88
Annual Income (Rs): 180000
Result: 100% Scholarship Approved!`
  },
  {
    id: 'd4_ex_rule_ai',
    name: 'Exercise 4: Membership & Rule Recommender',
    goal: 'Check course availability with "in" and recommend a track using if-elif-else.',
    defaultInput: 'AI',
    code: `available = ["AI", "Data", "Accounts", "Web"]
interest = input("Interest (AI/Data/Accounts/Web): ")

if interest in available:
    print(f"Course '{interest}' is Open for Admission!")
    if interest == "AI":
        print("Track: Generative AI & Agentic AI")
    elif interest == "Data":
        print("Track: Data Analytics with Python")
    elif interest == "Accounts":
        print("Track: Tally Prime with GST")
    else:
        print("Track: Full Stack Development")
else:
    print("Track not found. Contact Alpha Fly Reception.")`,
    expectedOutput: `Interest (AI/Data/Accounts/Web): AI
Course 'AI' is Open for Admission!
Track: Generative AI & Agentic AI`
  }
];

export const DAY4_PRACTICALS = [
  {
    id: 'd4_p1',
    num: 1,
    title: 'Practical 1: Arithmetic Calculator',
    duration: '15 mins',
    objective: 'Practice all 7 Python arithmetic operators and guard against division by zero using if-else.',
    problem: 'Accept two numbers and print Addition, Subtraction, Multiplication, Exponentiation, plus Division, Floor Division, and Modulus when the second number is not 0.',
    steps: [
      'Create arithmetic_calc.py in VS Code.',
      'Read num1 and num2 using float(input(...)).',
      'Print +, -, *, and ** results directly.',
      'Use "if num2 != 0:" to safely compute /, //, and %, with an else warning for zero.'
    ],
    sampleInput: 'num1: 15, num2: 4',
    expectedOutput: `Add: 19.0 | Sub: 11.0 | Mul: 60.0 | Power: 50625.0\nDiv: 3.75 | Floor Div: 3.0 | Mod: 3.0`,
    hints: 'Check "if num2 != 0:" BEFORE computing num1 / num2, num1 // num2, and num1 % num2.',
    studentTask: 'Run once with 15 and 4, and once with 15 and 0 to test ZeroDivision protection.',
    solutionCode: `# arithmetic_calc.py
num1 = float(input("Enter first number: "))
num2 = float(input("Enter second number: "))

print("Addition (+):", num1 + num2)
print("Subtraction (-):", num1 - num2)
print("Multiplication (*):", num1 * num2)
print("Exponentiation (**):", num1 ** num2)

if num2 != 0:
    print("Division (/):", num1 / num2)
    print("Floor Division (//):", num1 // num2)
    print("Modulus (%):", num1 % num2)
else:
    print("Division / Floor Div / Modulus skipped: Cannot divide by zero!")`
  },
  {
    id: 'd4_p2',
    num: 2,
    title: 'Practical 2: Student Grade Calculator',
    duration: '20 mins',
    objective: 'Validate numeric range (0–100) and assign grades with ordered if-elif-else blocks.',
    problem: 'Accept student name and marks (0–100). Print A+ (90-100), A (80-89), B (70-79), C (60-69), D (50-59), or Fail (<50). Reject negative or >100 values.',
    steps: [
      'Create grade_calc.py.',
      'Read name with input() and marks with int(input()).',
      'First check "if marks < 0 or marks > 100:" to catch invalid input.',
      'Chain elif branches in descending order: 90, 80, 70, 60, 50, and else for Fail.'
    ],
    sampleInput: 'Name: Karthik, Marks: 76',
    expectedOutput: 'Student: Karthik | Marks: 76 | Grade: B',
    hints: 'Always check highest marks first (>= 90 down to >= 50), otherwise every score >= 50 would stop early.',
    studentTask: 'Test boundary marks: 105, 90, 80, 50, and 42.',
    solutionCode: `# grade_calc.py
name = input("Enter student name: ")
marks = int(input("Enter marks (0-100): "))

if marks < 0 or marks > 100:
    print("Error: Marks must be between 0 and 100.")
elif marks >= 90:
    print(f"Student: {name} | Marks: {marks} | Grade: A+")
elif marks >= 80:
    print(f"Student: {name} | Marks: {marks} | Grade: A")
elif marks >= 70:
    print(f"Student: {name} | Marks: {marks} | Grade: B")
elif marks >= 60:
    print(f"Student: {name} | Marks: {marks} | Grade: C")
elif marks >= 50:
    print(f"Student: {name} | Marks: {marks} | Grade: D")
else:
    print(f"Student: {name} | Marks: {marks} | Result: Fail")`
  },
  {
    id: 'd4_p3',
    num: 3,
    title: 'Practical 3: Shopping Discount Calculator',
    duration: '15 mins',
    objective: 'Combine slab-based if-elif-else rates with arithmetic percentage billing.',
    problem: 'Accept product name and purchase amount. Apply 20% discount (>=5000), 15% (3000-4999), 10% (1000-2999), or 0% (<1000) and print full bill breakdown.',
    steps: [
      'Create discount_bill.py.',
      'Accept product_name and amount = float(input(...)).',
      'Set discount_rate = 20 / 15 / 10 / 0 via if-elif-else.',
      'Compute discount_amt = (amount * discount_rate) / 100 and final_amt = amount - discount_amt.'
    ],
    sampleInput: 'Product: Computer Desk, Amount: 4200',
    expectedOutput: `Product: Computer Desk\nOriginal Amount : Rs.4200.0\nDiscount Rate   : 15%\nDiscount Amount : Rs.630.0\nFinal Payable   : Rs.3570.0`,
    hints: 'Compute discount_amt and final_amt once after the if-elif-else block instead of repeating calculations inside every branch.',
    studentTask: 'Verify 5500 (20%), 3500 (15%), 1500 (10%), and 700 (0%).',
    solutionCode: `# discount_bill.py
product_name = input("Enter product name: ")
amount = float(input("Enter purchase amount (Rs): "))

if amount >= 5000:
    discount_rate = 20
elif amount >= 3000:
    discount_rate = 15
elif amount >= 1000:
    discount_rate = 10
else:
    discount_rate = 0

discount_amount = (amount * discount_rate) / 100
final_amount = amount - discount_amount

print(f"Product: {product_name}")
print(f"Original Amount : Rs.{amount}")
print(f"Discount Rate   : {discount_rate}%")
print(f"Discount Amount : Rs.{discount_amount}")
print(f"Final Payable   : Rs.{final_amount}")`
  },
  {
    id: 'd4_p4',
    num: 4,
    title: 'Practical 4: Course Admission Eligibility Checker',
    duration: '20 mins',
    objective: 'Implement multi-criteria institute admission rules using nested if and logical operators.',
    problem: 'Build an Alpha Fly eligibility checker accepting student name, age, qualification (10th/12th/Degree), interested course, and computer knowledge (Yes/No), printing status and reason.',
    steps: [
      'Create admission_check.py.',
      'Accept all 5 fields using input() and int(input()) for age.',
      'Require minimum age >= 16. If course is "GenAI", require qualification in ["12th", "Degree"] and age >= 18.',
      'Show clear ELIGIBLE or NOT ELIGIBLE status with the exact reason.'
    ],
    sampleInput: 'Name: Divya, Age: 20, Qual: Degree, Course: GenAI, Computer Knowledge: Yes',
    expectedOutput: `Candidate: Divya\nStatus: ELIGIBLE for GenAI\nReason: Meets age (>=18) and qualification requirements.`,
    hints: 'Use "qualification in [\'12th\', \'Degree\']" for clean multi-option checking.',
    studentTask: 'Test with a 15-year-old and a 10th-pass applicant to see the exact rejection reasons.',
    solutionCode: `# admission_check.py
name = input("Student Name: ")
age = int(input("Age: "))
qual = input("Qualification (10th/12th/Degree): ")
course = input("Interested Course (GenAI/Python/Tally): ")
comp_know = input("Basic Computer Knowledge (Yes/No): ")

print(f"Candidate: {name}")
if age < 16:
    print("Status: NOT ELIGIBLE")
    print("Reason: Minimum age for institute courses is 16.")
elif course == "GenAI":
    if age >= 18 and qual in ["12th", "Degree"]:
        print("Status: ELIGIBLE for GenAI")
        print("Reason: Meets age (>=18) and qualification requirements.")
    else:
        print("Status: NOT ELIGIBLE for GenAI")
        print("Reason: GenAI track requires Age >= 18 and 12th/Degree.")
else:
    if comp_know == "Yes":
        print(f"Status: ELIGIBLE for {course}")
        print("Reason: Meets age and foundational readiness.")
    else:
        print(f"Status: ELIGIBLE for {course} (With Day 0 Basic Computer Orientation)")
        print("Reason: Basic orientation included for beginners.")`
  },
  {
    id: 'd4_p5',
    num: 5,
    title: 'Practical 5: Employee Bonus Calculator',
    duration: '15 mins',
    objective: 'Combine nested conditions and compound arithmetic to compute salary increments/bonuses.',
    problem: 'Accept employee name, monthly salary, years of experience, and performance rating (1-5). Compute bonus: >=3 yrs & rating>=4 -> 20%; >=3 yrs & rating<4 -> 10%; 1-2 yrs & rating>=4 -> 8%; else 0%.',
    steps: [
      'Create bonus_calc.py.',
      'Read name, salary (float), years (int), rating (int).',
      'Use nested if or if-elif-else with "and" to set bonus_percent.',
      'Calculate bonus_amt and final_salary = salary + bonus_amt and display.'
    ],
    sampleInput: 'Name: Ramesh, Salary: 25000, Years: 4, Rating: 5',
    expectedOutput: `Employee: Ramesh | Bonus: 20% (Rs.5000.0)\nFinal Salary: Rs.30000.0`,
    hints: 'Be sure to test experience < 1 year so they receive 0% gracefully.',
    studentTask: 'Test Ramesh (4 yrs, rating 5) and Anu (2 yrs, rating 4).',
    solutionCode: `# bonus_calc.py
name = input("Employee Name: ")
salary = float(input("Monthly Salary (Rs): "))
years = int(input("Years of Experience: "))
rating = int(input("Performance Rating (1-5): "))

if years >= 3:
    if rating >= 4:
        bonus_percent = 20
    else:
        bonus_percent = 10
elif years >= 1 and rating >= 4:
    bonus_percent = 8
else:
    bonus_percent = 0

bonus_amount = (salary * bonus_percent) / 100
final_salary = salary + bonus_amount

print(f"Employee: {name} | Bonus: {bonus_percent}% (Rs.{bonus_amount})")
print(f"Final Salary: Rs.{final_salary}")`
  },
  {
    id: 'd4_p6',
    num: 6,
    title: 'Practical 6: Smart Course Recommendation System',
    duration: '20 mins',
    objective: 'Build a rule-based decision recommender using if-elif-else and compare it with trained AI.',
    problem: 'Accept student interest among Software development, Accounting, Data analytics, Artificial intelligence, or Office administration, and recommend Full Stack Development, Computer Accounting, Data Analytics, Generative AI & Agentic AI, or Advanced Excel.',
    steps: [
      'Create course_recommender.py.',
      'Prompt the student to choose one of the 5 interest areas.',
      'Use if-elif-else to map each interest to its recommended Alpha Fly program.',
      'Include an else branch for unrecognized input and note how AI can upgrade this later.'
    ],
    sampleInput: 'Interest: Artificial intelligence',
    expectedOutput: `Recommended Course: Generative AI & Agentic AI\nReason: Matches your interest in Artificial intelligence.`,
    hints: 'Exact spelling matters in == comparisons! Show exact choices inside the input prompt. Later, AI/NLP can understand free-form sentences like "I want to build chatbots" instead of exact keywords.',
    studentTask: 'Test all 5 interest options. Note: In real AI apps, an LLM classifies any free-text goal instead of needing exact spelling.',
    solutionCode: `# course_recommender.py (Rule-Based System)
print("Interests: Software development | Accounting | Data analytics | Artificial intelligence | Office administration")
interest = input("Enter your main interest: ")

if interest == "Software development":
    print("Recommended Course: Full Stack Development")
elif interest == "Accounting":
    print("Recommended Course: Computer Accounting")
elif interest == "Data analytics":
    print("Recommended Course: Data Analytics")
elif interest == "Artificial intelligence":
    print("Recommended Course: Generative AI & Agentic AI")
elif interest == "Office administration":
    print("Recommended Course: Advanced Excel")
else:
    print("Please visit Alpha Fly Counselor for a custom learning plan!")`
  },
  {
    id: 'd4_p7',
    num: 7,
    title: 'Practical 7: Debugging Practice (5 Buggy Programs)',
    duration: '15 mins',
    objective: 'Spot and fix 5 classic Day 4 bugs covering operators, conditions, indentation, logic, and comparison.',
    problem: 'Identify the bug in each snippet below (Wrong operator =, missing colon, IndentationError, inverted logic order, and wrong "and" instead of "or") and write the corrected code.',
    steps: [
      'Inspect all 5 buggy snippets in sample input.',
      'Fix one category per snippet (= vs ==, missing :, indentation, high-to-low grade ordering, and logical "or").',
      'Save as debug_day4.py and confirm all 5 outputs.'
    ],
    sampleInput: `# 1. Operator bug: print(10 / 0) or discount = 10 +* 5
# 2. Comparison bug: x = 10 -> if x = 10: print("Ten")
# 3. Missing colon & indent: if x > 5\nprint("Big")
# 4. Condition order: if m >= 40: Grade D elif m >= 90: Grade A+ (with m=95)
# 5. Logical bug: if age < 10 and age > 60: print("Concession")`,
    expectedOutput: `1) Quotient: 5.0\n2) Ten\n3) Big\n4) Grade A+\n5) Concession`,
    hints: 'Check == inside conditions, colons (:), 4 leading spaces, highest grade first, and "or" for two disjoint ranges.',
    studentTask: 'Fix all 5 programs locally before checking the reference solution.',
    solutionCode: `# 1. Operator fix (check non-zero divisor / valid operator)
a = 10
b = 2
if b != 0:
    print("Quotient:", a / b)

# 2. Comparison fix (use == instead of =)
x = 10
if x == 10:
    print("Ten")

# 3. Colon & Indentation fix
if x > 5:
    print("Big")

# 4. Condition Ordering fix (highest threshold first)
m = 95
if m >= 90:
    print("Grade A+")
elif m >= 40:
    print("Grade D")

# 5. Logical Operator fix (use 'or' when either range qualifies)
age = 65
if age < 10 or age > 60:
    print("Concession")`
  }
];

export const DAY4_DESCRIPTIVE_QUESTIONS = [
  'What is an operator and an operand? Give one Python expression and identify both.',
  'Explain the difference between / (Division), // (Floor Division), and % (Modulus) with examples.',
  'List any four compound assignment operators (+=, -=, *=, /=) and show how they shorten code.',
  'Why does a comparison operator like >= or != always produce a Boolean result?',
  'Explain the three logical operators (and, or, not) with one real-world Indian college or shop rule each.',
  'How do membership operators (in, not in) work on strings and simple lists?',
  'Explain the clear difference between == and is in Python.',
  'Why does 10 + 5 * 2 evaluate to 20 instead of 30? How can parentheses change the answer?',
  'Compare if, if-else, if-elif-else, and nested if statements with suitable scenarios.',
  'What is a rule-based system, and how is it different from a Machine Learning model?'
];

export const DAY4_CODING_EXERCISES = [
  {
    num: 1,
    title: 'Simple Calculator',
    difficulty: 'Beginner',
    problem: 'Accept two numbers and an operator (+, -, *, /) and print the calculated result.',
    inputs: 'num1 (float), num2 (float), op (str)',
    expectedOutput: '12 and 4 with * -> Result: 48.0',
    hint: 'Use if op == "+": ... elif op == "/": check num2 != 0.',
    solution: `a = float(input("Num 1: "))\nb = float(input("Num 2: "))\nop = input("Operator (+ - * /): ")\nif op == "+":\n    print("Result:", a + b)\nelif op == "-":\n    print("Result:", a - b)\nelif op == "*":\n    print("Result:", a * b)\nelif op == "/":\n    if b != 0:\n        print("Result:", a / b)\n    else:\n        print("Cannot divide by zero")\nelse:\n    print("Invalid operator")`
  },
  {
    num: 2,
    title: 'Even or Odd Number Checker',
    difficulty: 'Beginner',
    problem: 'Accept an integer and determine whether it is Even or Odd.',
    inputs: 'num (int)',
    expectedOutput: '14 -> Even Number | 7 -> Odd Number',
    hint: 'Use modulus (%): an even number has num % 2 == 0.',
    solution: `num = int(input("Enter integer: "))\nif num % 2 == 0:\n    print("Even Number")\nelse:\n    print("Odd Number")`
  },
  {
    num: 3,
    title: 'Positive, Negative, or Zero Checker',
    difficulty: 'Beginner',
    problem: 'Accept a number and report whether it is Positive, Negative, or Zero.',
    inputs: 'num (float)',
    expectedOutput: '-5 -> Negative | 0 -> Zero | 9 -> Positive',
    hint: 'Use if num > 0, elif num < 0, else Zero.',
    solution: `num = float(input("Enter number: "))\nif num > 0:\n    print("Positive")\nelif num < 0:\n    print("Negative")\nelse:\n    print("Zero")`
  },
  {
    num: 4,
    title: 'Largest of Three Numbers',
    difficulty: 'Intermediate',
    problem: 'Accept three numbers and display the largest among them.',
    inputs: 'a (float), b (float), c (float)',
    expectedOutput: '12, 45, 29 -> Largest: 45.0',
    hint: 'Check "if a >= b and a >= c:" then "elif b >= a and b >= c:" else c.',
    solution: `a = float(input("A: "))\nb = float(input("B: "))\nc = float(input("C: "))\nif a >= b and a >= c:\n    print("Largest:", a)\nelif b >= a and b >= c:\n    print("Largest:", b)\nelse:\n    print("Largest:", c)`
  },
  {
    num: 5,
    title: 'Student Grade Calculator',
    difficulty: 'Beginner',
    problem: 'Accept marks (0–100) and output Grade A+, A, B, C, or Fail.',
    inputs: 'marks (int)',
    expectedOutput: '86 -> Grade A',
    hint: 'Validate 0..100 first, then descend from >=90.',
    solution: `m = int(input("Marks (0-100): "))\nif m < 0 or m > 100:\n    print("Invalid")\nelif m >= 90:\n    print("Grade A+")\nelif m >= 80:\n    print("Grade A")\nelif m >= 65:\n    print("Grade B")\nelif m >= 50:\n    print("Grade C")\nelse:\n    print("Fail")`
  },
  {
    num: 6,
    title: 'Leap Year Checker',
    difficulty: 'Intermediate',
    problem: 'Accept a year and determine whether it is a Leap Year.',
    inputs: 'year (int)',
    expectedOutput: '2024 -> Leap Year | 2026 -> Not a Leap Year',
    hint: 'A year is leap if (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0).',
    solution: `year = int(input("Enter year: "))\nif (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0):\n    print(year, "is a Leap Year")\nelse:\n    print(year, "is Not a Leap Year")`
  },
  {
    num: 7,
    title: 'Shopping Discount Calculator',
    difficulty: 'Beginner',
    problem: 'Accept bill amount: >=3000 gives 15% off, >=1000 gives 5% off, else 0%. Print final payable.',
    inputs: 'bill (float)',
    expectedOutput: '4000 -> Payable: Rs.3400.0',
    hint: 'Compute rate using if-elif-else, then subtract (bill * rate / 100).',
    solution: `bill = float(input("Bill amount: "))\nif bill >= 3000:\n    rate = 15\nelif bill >= 1000:\n    rate = 5\nelse:\n    rate = 0\npayable = bill - (bill * rate / 100)\nprint(f"Payable: Rs.{payable}")`
  },
  {
    num: 8,
    title: 'Scholarship Eligibility Checker',
    difficulty: 'Intermediate',
    problem: 'Use nested if: student must have marks >= 85% and annual family income <= Rs.2,00,000.',
    inputs: 'marks (float), income (int)',
    expectedOutput: '88% and 150000 -> Eligible for Scholarship',
    hint: 'Outer if checks marks >= 85, inner if checks income <= 200000.',
    solution: `marks = float(input("Marks %: "))\nincome = int(input("Family Income: "))\nif marks >= 85:\n    if income <= 200000:\n        print("Eligible for Scholarship")\n    else:\n        print("Income exceeds limit")\nelse:\n    print("Marks below 85%")`
  },
  {
    num: 9,
    title: 'Electricity Bill Calculator',
    difficulty: 'Intermediate',
    problem: 'Calculate EB bill: first 100 units free, next 100 units Rs.3.5/unit, above 200 units Rs.6/unit.',
    inputs: 'units (int)',
    expectedOutput: '250 units -> Rs.650.0',
    hint: 'For units > 200: 100 * 3.5 + (units - 200) * 6.',
    solution: `u = int(input("Units consumed: "))\nif u <= 100:\n    bill = 0.0\nelif u <= 200:\n    bill = (u - 100) * 3.5\nelse:\n    bill = (100 * 3.5) + (u - 200) * 6.0\nprint(f"EB Bill: Rs.{bill}")`
  },
  {
    num: 10,
    title: 'Rule-Based Course Recommendation System',
    difficulty: 'Beginner',
    problem: 'Ask user goal (AI / Web / Accounts) and coding comfort (Yes/No), then recommend a course.',
    inputs: 'goal (str), coding_ok (str)',
    expectedOutput: 'AI + Yes -> Generative AI & Agentic AI',
    hint: 'Combine if-elif-else with nested or logical "and" checks.',
    solution: `goal = input("Goal (AI/Web/Accounts): ")\ncoding_ok = input("Comfortable learning coding? (Yes/No): ")\nif goal == "AI":\n    print("Recommend: Generative AI & Agentic AI")\nelif goal == "Web" and coding_ok == "Yes":\n    print("Recommend: Full Stack Development")\nelif goal == "Accounts":\n    print("Recommend: Tally Prime with GST")\nelse:\n    print("Recommend: Foundation Computing & AI Tools")`
  }
];

export const DAY4_INTERVIEW_QA = [
  {
    q: '1. What are operators in Python?',
    a: 'Operators are special symbols or keywords (+, -, *, ==, and, in) that perform arithmetic, assignment, comparison, logical, membership, or identity operations on values and variables.'
  },
  {
    q: '2. What is the difference between = and ==?',
    a: '= is the assignment operator used to store a value inside a variable (age = 20). == is the comparison operator used to check whether two values are equal (age == 20 gives True or False).'
  },
  {
    q: '3. What is the difference between / and //?',
    a: '/ is standard division and always returns a decimal float (10 / 4 = 2.5). // is floor division and drops the fractional decimal part to give the whole quotient (10 // 4 = 2).'
  },
  {
    q: '4. What is the modulus operator (%)?',
    a: 'The modulus operator % returns the remainder left after dividing one number by another (10 % 3 = 1). It is commonly used to check Even/Odd numbers (num % 2 == 0).'
  },
  {
    q: '5. What are logical operators?',
    a: 'Logical operators (and, or, not) combine or invert Boolean conditions: "and" requires both True, "or" requires at least one True, and "not" flips True to False and False to True.'
  },
  {
    q: '6. What is an if statement?',
    a: 'An if statement lets a program make a decision: it checks a condition and executes the indented code block only when that condition evaluates to True.'
  },
  {
    q: '7. What is the difference between if and elif?',
    a: '"if" starts a new independent condition check. "elif" (else if) is checked ONLY when the previous if/elif conditions were False, ensuring only one matching branch runs.'
  },
  {
    q: '8. What is a nested if statement?',
    a: 'A nested if is an if statement placed inside another if or else block so a second rule is checked only after the first outer rule passes (e.g., check marks >= 85 first, then income).'
  },
  {
    q: '9. What is operator precedence?',
    a: 'Operator precedence is the priority rule that decides which operator executes first in an expression—for example () first, then **, then * / // %, then + -, then comparisons, and finally not, and, or.'
  },
  {
    q: '10. What is a rule-based system?',
    a: 'A rule-based system uses hand-written human rules (if-elif-else conditions) to make decisions or recommendations. Unlike Machine Learning, it does not learn patterns automatically from training data.'
  }
];

export const DAY4_MINI_PROJECT = {
  title: 'Smart Student Admission Eligibility System',
  subtitle: 'Develop a console decision-making application for Alpha Fly Computer Education using operators, comparisons, and nested conditionals.',
  requiredInputs: [
    'Student name (str)',
    'Age (int)',
    'Qualification — 10th / 12th / Degree (str)',
    'Interested course — GenAI / Python / Data / Tally (str)',
    'Previous computer knowledge — Yes / No (str)',
    'Career interest — AI / Analytics / Software / Accounts (str)',
    'Available daily study hours (float)'
  ],
  systemOutputs: [
    'Checks course eligibility using educational rules',
    'Recommends a suitable course if the chosen one does not fit yet',
    'Displays clear Eligibility Status (ELIGIBLE / CONDITIONAL / NOT ELIGIBLE)',
    'Provides an explicit reason for the decision',
    'Suggests a beginner learning path (e.g., Day 0 Basics -> Python -> AI)',
    'Prints a cleanly formatted Admission Summary Card'
  ],
  flowchartSteps: [
    'Start & Collect 7 Inputs',
    'Age >= 15?',
    'GenAI needs 12th/Degree & Age >= 18',
    'Check Study Hours (>= 1.5 hrs)',
    'Match Career Interest Track',
    'Print Status, Reason & Path'
  ],
  deliverables: [
    'Python source code saved as smart_admission.py',
    'Decision-making flowchart diagram',
    'Sample test input covering at least 2 student profiles',
    'Expected formatted output',
    'Short explanation of rules and operators used',
    'Execution screenshot from VS Code Terminal'
  ],
  rubric: [
    { criterion: 'Operator Usage', weight: '15%' },
    { criterion: 'Conditional Statements (if/elif/else)', weight: '25%' },
    { criterion: 'Decision-Making Logic & Nested Rules', weight: '25%' },
    { criterion: 'Output Formatting (f-strings)', weight: '15%' },
    { criterion: 'Code Readability & Comments', weight: '10%' },
    { criterion: 'Presentation & Execution Screenshot', weight: '10%' }
  ],
  sampleInput: `Name: Sneha\nAge: 19\nQualification: Degree\nInterested Course: GenAI\nComputer Knowledge: No\nCareer Interest: AI\nStudy Hours: 2.5`,
  expectedOutput: `==================================================
  ALPHA FLY ADMISSION ELIGIBILITY SUMMARY
==================================================
Student Name       : Sneha (Age: 19 | Degree)
Requested Course   : GenAI
Eligibility Status : ELIGIBLE (With Orientation)
Reason             : Meets age (>=18) & Degree criteria; needs Day 0 basics.
Recommended Course : Generative AI & Agentic AI Certification
Study Commitment   : 2.5 hrs/day (Ideal Pace!)
Learning Path      : Computer Basics -> Python -> Prompting -> Agents
==================================================`,
  referenceCode: `# Mini Project: Smart Student Admission Eligibility System (Reference)
# Note: Educational rule-based logic (no loops/functions/ML models)

name = input("Student Name: ")
age = int(input("Age: "))
qual = input("Qualification (10th/12th/Degree): ")
course = input("Interested Course (GenAI/Python/Data/Tally): ")
comp_know = input("Previous Computer Knowledge (Yes/No): ")
career = input("Career Interest (AI/Analytics/Software/Accounts): ")
hours = float(input("Available Daily Study Hours: "))

# Rule-based recommendation based on career interest
if career == "AI":
    rec_course = "Generative AI & Agentic AI Certification"
elif career == "Analytics":
    rec_course = "Data Analytics with Python & Power BI"
elif career == "Accounts":
    rec_course = "Tally Prime with GST"
else:
    rec_course = "Full Stack Development"

# Eligibility & learning path rules
if age < 15:
    status = "NOT ELIGIBLE"
    reason = "Minimum institute admission age is 15 years."
    path = "Return after completing school orientation."
elif course == "GenAI" and (age < 18 or qual not in ["12th", "Degree"]):
    status = "ALTERNATE PATH RECOMMENDED"
    reason = "GenAI requires age >= 18 and 12th/Degree; start with Foundation Python."
    rec_course = "Core Python Fundamentals Track"
    path = "Python Basics -> Operators & Logic -> GenAI Certification"
else:
    if comp_know == "Yes":
        status = "ELIGIBLE"
        reason = "Meets age, qualification, and computer readiness rules."
        path = "Module 1 Concepts -> Python for AI -> Projects"
    else:
        status = "ELIGIBLE (With Orientation)"
        reason = "Meets age & qualification criteria; includes Day 0 Computer Basics."
        path = "Computer Basics -> Python -> Prompting -> Agents"

if hours >= 2.0:
    pace_note = f"{hours} hrs/day (Ideal Pace!)"
else:
    pace_note = f"{hours} hrs/day (Weekend Practice Recommended)"

print("==================================================")
print("  ALPHA FLY ADMISSION ELIGIBILITY SUMMARY")
print("==================================================")
print(f"Student Name       : {name} (Age: {age} | {qual})")
print(f"Requested Course   : {course}")
print(f"Eligibility Status : {status}")
print(f"Reason             : {reason}")
print(f"Recommended Course : {rec_course}")
print(f"Study Commitment   : {pace_note}")
print(f"Learning Path      : {path}")
print("==================================================")`,
  explanation: 'Uses comparison (>=, <, ==), logical (or, and), membership (not in), nested if, and ordered if-elif-else rules to evaluate eligibility, guard against under-age/missing prerequisites, and generate an actionable admission summary.'
};

export const DAY4_GLOSSARY = [
  { term: 'Operator', def: 'A symbol or keyword that instructs Python to compute, compare, or combine values.' },
  { term: 'Operand', def: 'The value or variable on which an operator acts (e.g., a and b in a + b).' },
  { term: 'Expression', def: 'A combination of operands and operators that evaluates to a result.' },
  { term: 'Arithmetic Operator', def: 'Symbols (+, -, *, /, //, %, **) used for math calculations.' },
  { term: 'Assignment Operator', def: 'Symbols (=, +=, -=, *=, /=, //=, %=, **=) that assign or update variables.' },
  { term: 'Comparison Operator', def: 'Symbols (==, !=, >, <, >=, <=) that compare two values and return True or False.' },
  { term: 'Logical Operator', def: 'Keywords (and, or, not) used to join or reverse Boolean conditions.' },
  { term: 'Membership Operator', def: 'Keywords (in, not in) that check whether an item exists inside a string or list.' },
  { term: 'Identity Operator', def: 'Keywords (is, is not) that test if two names point to the exact same object in memory.' },
  { term: 'Boolean', def: 'Truth data type holding either True or False.' },
  { term: 'Condition', def: 'An expression inside if/elif that evaluates to True or False.' },
  { term: 'Conditional Statement', def: 'if, elif, and else blocks that control which code runs based on conditions.' },
  { term: 'Indentation', def: 'Leading spaces (4 spaces standard) defining the body of an if/elif/else block.' },
  { term: 'Nested Condition', def: 'An if/else statement placed inside another if or else branch.' },
  { term: 'Operator Precedence', def: 'The fixed priority order deciding which operation runs first in an expression.' },
  { term: 'Rule-Based System', def: 'A program making decisions from fixed human-written if/else rules rather than ML training.' }
];

export const DAY4_MCQS = [
  {
    q: 'What is the result of 15 // 4 in Python?',
    opts: ['3.75', '3', '4', '3.0'],
    ans: 1,
    exp: 'Floor division (//) returns the whole-number quotient without the decimal part: 15 // 4 = 3.'
  },
  {
    q: 'Which operator returns the remainder after division?',
    opts: ['/', '//', '%', '**'],
    ans: 2,
    exp: 'The modulus operator % returns the remainder (e.g., 10 % 3 = 1).'
  },
  {
    q: 'What is the value of x after: x = 10; x += 5?',
    opts: ['5', '10', '15', '50'],
    ans: 2,
    exp: 'x += 5 is shorthand for x = x + 5, so 10 + 5 = 15.'
  },
  {
    q: 'What is the output of print(2 ** 4)?',
    opts: ['8', '16', '6', '24'],
    ans: 1,
    exp: '** is exponentiation: 2 * 2 * 2 * 2 = 16.'
  },
  {
    q: 'Which operator checks whether two values are NOT equal?',
    opts: ['<>', '!=', '!==', '=/='],
    ans: 1,
    exp: '!= is Python’s not-equal comparison operator.'
  },
  {
    q: 'What does print(10 == 10 and 5 > 10) display?',
    opts: ['True', 'False', '10', 'Error'],
    ans: 1,
    exp: 'With "and", BOTH sides must be True. Since 5 > 10 is False, the whole expression is False.'
  },
  {
    q: 'What does print(10 == 10 or 5 > 10) display?',
    opts: ['True', 'False', 'None', 'Error'],
    ans: 0,
    exp: 'With "or", only ONE condition needs to be True, and 10 == 10 is True.'
  },
  {
    q: 'What does print(not True) output?',
    opts: ['True', 'False', '0', 'None'],
    ans: 1,
    exp: 'The "not" operator flips True to False.'
  },
  {
    q: 'What is the output of print("AI" in "Agentic AI")?',
    opts: ['True', 'False', 'AI', 'SyntaxError'],
    ans: 0,
    exp: 'The membership operator "in" checks substring presence; "AI" appears in "Agentic AI".'
  },
  {
    q: 'Which statement correctly checks if score is None?',
    opts: ['if score = None:', 'if score is None:', 'if score in None:', 'if score % None:'],
    ans: 1,
    exp: 'Identity operator "is None" is the standard Python way to check for None.'
  },
  {
    q: 'What is the result of 10 + 5 * 2?',
    opts: ['30', '20', '25', '17'],
    ans: 1,
    exp: 'Multiplication (*) has higher precedence than addition (+), so 5 * 2 = 10 executes first, then 10 + 10 = 20.'
  },
  {
    q: 'How do you make addition happen BEFORE multiplication in 10 + 5 * 2?',
    opts: ['Use quotes "10 + 5" * 2', 'Use parentheses (10 + 5) * 2', 'Use +=', 'Use //'],
    ans: 1,
    exp: 'Parentheses () have the highest precedence: (10 + 5) * 2 = 15 * 2 = 30.'
  },
  {
    q: 'Which symbol MUST appear at the end of an if, elif, or else header line?',
    opts: [';', '{', ':', '.'],
    ans: 2,
    exp: 'Every if, elif, and else header in Python must end with a colon (:).'
  },
  {
    q: 'How many spaces is the standard Python indentation inside an if block?',
    opts: ['0 spaces', '1 space', '4 spaces', '10 spaces'],
    ans: 2,
    exp: 'Python’s standard style (PEP 8) uses 4 spaces per indentation level.'
  },
  {
    q: 'What error happens if you write: if age = 18: ?',
    opts: ['IndentationError', 'SyntaxError', 'NameError', 'ValueError'],
    ans: 1,
    exp: '= is assignment, not comparison. Using = inside an if header raises SyntaxError (use ==).'
  },
  {
    q: 'In an if-elif-else ladder checking grades (90+, 80+, 70+, 50+), why must 90+ come first?',
    opts: ['Python only checks numbers over 90', 'Because the first True condition runs and skips remaining elif blocks', 'Otherwise 50+ causes a TypeError', 'elif only works once'],
    ans: 1,
    exp: 'If marks >= 50 came first, a score of 95 would match 50+ and stop before reaching 90+.'
  },
  {
    q: 'What is a nested if statement?',
    opts: ['Two print() statements in one line', 'An if statement written inside another if or else block', 'Using ** inside an if', 'An if without a colon'],
    ans: 1,
    exp: 'Nesting places one conditional block indented inside another outer conditional block.'
  },
  {
    q: 'Given x = 7, what does: if x % 2 == 0: print("Even") else: print("Odd") print?',
    opts: ['Even', 'Odd', '7', '0'],
    ans: 1,
    exp: '7 % 2 equals 1 (not 0), so the if condition is False and the else block prints "Odd".'
  },
  {
    q: 'Which operator category has the LOWEST precedence among not, and, or?',
    opts: ['not', 'and', 'or', 'All equal'],
    ans: 2,
    exp: 'Among logical operators, "not" is highest, then "and", and "or" is lowest.'
  },
  {
    q: 'Which statement accurately describes a rule-based system built with if-elif-else?',
    opts: ['It trains weights on GPUs', 'It follows explicit rules written by programmers and does not learn automatically from data', 'It replaces Python entirely', 'It requires 1 million images'],
    ans: 1,
    exp: 'Rule-based programs execute predefined human conditions and are distinct from trained ML models.'
  }
];

export const DAY4_SUMMARY = {
  takeaways: [
    'Operators let Python calculate (+, -, *, /, //, %, **), update (=, +=, -=), compare (==, !=, >, <, >=, <=), and combine logic (and, or, not).',
    'Operator precedence ensures (), then **, then */ // %, then + -, then comparisons, then not/and/or run in predictable order.',
    'if, elif, and else turn sequential scripts into smart decision-making programs.',
    'Rule-based systems follow explicit human conditions—they form the logic layer around modern AI tools.'
  ],
  skills: [
    'Performing arithmetic, modulus, floor division, and compound updates',
    'Writing accurate Boolean conditions using comparison, logical, in, and is operators',
    'Building clean if / if-else / if-elif-else / nested if flows',
    'Designing simple rule-based admission, billing, and course recommenders',
    'Fixing = vs ==, missing :, indentation, and condition ordering bugs'
  ],
  operatorsLearned: [
    'Arithmetic: +  -  *  /  //  %  **',
    'Assignment: =  +=  -=  *=  /=  //=  %=  **=',
    'Comparison: ==  !=  >  <  >=  <=',
    'Logical: and  or  not',
    'Membership & Identity: in  not in  is  is not'
  ],
  importantSyntax: [
    'if condition:\n    # 4-space indented code\nelif another_condition:\n    # alternative branch\nelse:\n    # fallback branch'
  ],
  commonMistakes: [
    'Writing = instead of == inside an if condition (SyntaxError)',
    'Forgetting the colon (:) at the end of if / elif / else',
    'Forgetting 4-space indentation inside conditional blocks (IndentationError)',
    'Putting lower thresholds before higher thresholds in grade/discount ladders',
    'Forgetting int() or float() around input() before comparing numbers'
  ],
  revisionNotes: [
    'Divide with / for decimals, // for whole quotient, and % for remainder.',
    'Always order if-elif-else numeric slabs strictly from highest-to-lowest (or lowest-to-highest without gaps).',
    'Use "is None" / "is not None" for NoneType checks and "==" for comparing values.'
  ],
  outcomes: [
    'Built 7 practical decision-making Python programs in 120 minutes.',
    'Created the Smart Student Admission Eligibility System mini project.',
    'Mastered operators and conditionals required before Day 5 Loops.'
  ],
  practicalsStatus: [
    'Practical 1: Arithmetic Calculator (15 mins)',
    'Practical 2: Student Grade Calculator (20 mins)',
    'Practical 3: Shopping Discount Calculator (15 mins)',
    'Practical 4: Course Admission Eligibility Checker (20 mins)',
    'Practical 5: Employee Bonus Calculator (15 mins)',
    'Practical 6: Smart Course Recommendation System (20 mins)',
    'Practical 7: Debugging 5 Programs (15 mins)'
  ]
};
