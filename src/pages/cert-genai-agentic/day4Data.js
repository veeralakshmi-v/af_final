export const DAY4_SECTIONS = [
  { id: 'd4_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd4_arith_assign', num: 2, title: '2. Arithmetic & Assignment Operators', short: 'Arithmetic & Assignment' },
  { id: 'd4_comp_logic_other', num: 3, title: '3. Comparison, Logical & Other Operators', short: 'Logic & Precedence' },
  { id: 'd4_conditionals', num: 4, title: '4. Conditional Statements & Decision Making', short: 'If / Elif / Else' },
  { id: 'd4_practicals', num: 5, title: '5. Practical Activities', short: '120-Min Practicals' },
  { id: 'd4_assignment_project', num: 6, title: '6. Assignment & Mini Project', short: 'Project, Tasks & Q&A' },
  { id: 'd4_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 4 Summary', short: '20-MCQ Quiz & Summary' }
];

export const DAY4_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'Python for AI',
  day: 4,
  title: 'Python Operators and Conditional Statements',
  level: 'Beginner',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'Day 3 – Python Fundamentals, Variables and Data Types'
};

export const DAY4_OBJECTIVES = [
  'Understand Python operators and expressions.',
  'Perform mathematical calculations accurately.',
  'Compare values using comparison operators.',
  'Combine conditions using logical operators (and, or, not).',
  'Update variables cleanly using assignment operators.',
  'Apply Python operator precedence rules.',
  'Write decision-making code with if, elif, and else.',
  'Use nested conditional statements carefully.',
  'Build decision-making programs for real scenarios.',
  'Create simple rule-based intelligent systems.'
];

export const WHY_OPERATORS_CONDITIONS_FOR_AI = [
  {
    title: 'Evaluating Scores & Thresholds',
    desc: 'AI apps constantly check scores: e.g., if confidence >= 0.80 show the answer, else ask a human to review.'
  },
  {
    title: 'Guardrails & Safety Filters',
    desc: 'Agentic systems use if/else checks with "in" and "and" to block unsafe inputs before sending them to an LLM.'
  },
  {
    title: 'Routing Decisions',
    desc: 'Customer support bots route billing queries to Accounts, tech issues to Support, and admissions to Counselors using if-elif-else.'
  },
  {
    title: 'Calculations & Billing Logic',
    desc: 'AI assistants compute GST, discounts, EMI totals, and usage tokens accurately using arithmetic and assignment operators.'
  }
];

export const OPERATOR_INTRO_CONCEPTS = [
  {
    term: 'Operator',
    def: 'A special symbol or keyword (+, -, *, ==, and, in) that tells Python to perform a specific math, comparison, or logic action.',
    example: 'In 100 + 50, the symbol + is the operator.'
  },
  {
    term: 'Operand',
    def: 'The value or variable on which the operator works.',
    example: 'In price * qty, both price and qty are operands.'
  },
  {
    term: 'Expression',
    def: 'A valid combination of operands and operators that Python evaluates into a single result.',
    example: 'total = price * 2 evaluates price * 2 into one final value.'
  },
  {
    term: 'Why Operators Are Needed',
    def: 'Variables only store data; operators let your program calculate bills, compare marks, update balances, and check eligibility.',
    example: 'marks >= 50 decides Pass or Fail automatically.'
  }
];

export const OPERATOR_CATEGORIES = [
  { name: 'Arithmetic', symbols: '+  -  *  /  //  %  **', role: 'Math calculations' },
  { name: 'Assignment', symbols: '=  +=  -=  *=  /=  //=  %=  **=', role: 'Store and update variable values' },
  { name: 'Comparison', symbols: '==  !=  >  <  >=  <=', role: 'Compare two values (gives True/False)' },
  { name: 'Logical', symbols: 'and  or  not', role: 'Combine or flip True/False conditions' },
  { name: 'Membership', symbols: 'in  not in', role: 'Check if an item exists inside text or a list' },
  { name: 'Identity', symbols: 'is  is not', role: 'Check if two names point to the exact same object' }
];

export const ARITHMETIC_OPERATORS_TABLE = [
  { op: '+', name: 'Addition', syntax: 'a + b', ex: '150 + 50', out: '200', note: 'Adds numbers (also joins strings)' },
  { op: '-', name: 'Subtraction', syntax: 'a - b', ex: '500 - 120', out: '380', note: 'Finds difference' },
  { op: '*', name: 'Multiplication', syntax: 'a * b', ex: '250 * 4', out: '1000', note: 'Multiplies values' },
  { op: '/', name: 'Division', syntax: 'a / b', ex: '10 / 4', out: '2.5', note: 'Always returns a float' },
  { op: '//', name: 'Floor Division', syntax: 'a // b', ex: '10 // 4', out: '2', note: 'Drops decimal part (whole quotient)' },
  { op: '%', name: 'Modulus', syntax: 'a % b', ex: '10 % 3', out: '1', note: 'Gives the remainder after division' },
  { op: '**', name: 'Exponentiation', syntax: 'a ** b', ex: '2 ** 3', out: '8', note: 'Power (2 raised to 3 = 2 x 2 x 2)' }
];

export const ARITHMETIC_EXAMPLES = [
  {
    title: '1. Shopping Bill Calculation',
    code: 'notebook = 60\npen = 20\nqty = 3\nbill = (notebook + pen) * qty\nprint("Total Bill: Rs.", bill)',
    output: 'Total Bill: Rs. 240'
  },
  {
    title: '2. Monthly Salary Calculation',
    code: 'daily_wage = 900\nworking_days = 26\nbonus = 1500\nmonthly_salary = (daily_wage * working_days) + bonus\nprint("Salary: Rs.", monthly_salary)',
    output: 'Salary: Rs. 24900'
  },
  {
    title: '3. Student Average Marks',
    code: 'tamil = 84\nenglish = 78\nmaths = 92\naverage = (tamil + english + maths) / 3\nprint("Average Marks:", average)',
    output: 'Average Marks: 84.66666666666667'
  },
  {
    title: '4. Percentage Calculation',
    code: 'obtained = 425\ntotal_marks = 500\npercent = (obtained / total_marks) * 100\nprint(f"Percentage: {percent}%")',
    output: 'Percentage: 85.0%'
  },
  {
    title: '5. Simple Interest Calculation',
    code: 'p = 10000\nr = 8\nt = 2\nsi = (p * r * t) / 100\nprint("Simple Interest: Rs.", si)',
    output: 'Simple Interest: Rs. 1600.0'
  },
  {
    title: '6. Temperature Conversion (C to F)',
    code: 'celsius = 35\nfahrenheit = (celsius * 9 / 5) + 32\nprint("Fahrenheit:", fahrenheit)',
    output: 'Fahrenheit: 95.0'
  }
];

export const ASSIGNMENT_OPERATORS_LIST = [
  { op: '=', name: 'Assignment', ex: 'x = 10', equiv: 'Stores 10 in x' },
  { op: '+=', name: 'Add & Assign', ex: 'x += 5', equiv: 'x = x + 5' },
  { op: '-=', name: 'Subtract & Assign', ex: 'x -= 3', equiv: 'x = x - 3' },
  { op: '*=', name: 'Multiply & Assign', ex: 'x *= 2', equiv: 'x = x * 2' },
  { op: '/=', name: 'Divide & Assign', ex: 'x /= 2', equiv: 'x = x / 2' },
  { op: '//=', name: 'Floor Div & Assign', ex: 'x //= 2', equiv: 'x = x // 2' },
  { op: '%=', name: 'Modulus & Assign', ex: 'x %= 3', equiv: 'x = x % 3' },
  { op: '**=', name: 'Power & Assign', ex: 'x **= 2', equiv: 'x = x ** 2' }
];

export const ASSIGNMENT_EXAMPLES = [
  {
    title: '1. Bank Balance Simulation',
    code: 'balance = 5000\nbalance += 2000   # Deposited Rs.2000\nbalance -= 1200   # ATM withdrawal Rs.1200\nprint("Final Balance: Rs.", balance)',
    output: 'Final Balance: Rs. 5800'
  },
  {
    title: '2. Product Stock Management',
    code: 'keyboards = 40\nkeyboards -= 7    # Sold 7 keyboards\nkeyboards += 15   # New stock arrived\nprint("Stock Left:", keyboards)',
    output: 'Stock Left: 48'
  },
  {
    title: '3. Employee Salary Increment',
    code: 'salary = 20000\nsalary *= 1.10    # 10% annual increment\nprint("New Salary: Rs.", salary)',
    output: 'New Salary: Rs. 22000.0'
  },
  {
    title: '4. Student Attendance & Bonus Tokens',
    code: 'days_present = 18\ndays_present += 1\npoints = 5\npoints **= 2      # Squared reward points\nprint(days_present, points)',
    output: '19 25'
  }
];

export const COMPARISON_OPERATORS_LIST = [
  { op: '==', meaning: 'Equal to', ex: '85 == 85', res: 'True' },
  { op: '!=', meaning: 'Not equal to', ex: '85 != 50', res: 'True' },
  { op: '>', meaning: 'Greater than', ex: '40 > 50', res: 'False' },
  { op: '<', meaning: 'Less than', ex: '120 < 200', res: 'True' },
  { op: '>=', meaning: 'Greater than or equal to', ex: '18 >= 18', res: 'True' },
  { op: '<=', meaning: 'Less than or equal to', ex: '500 <= 450', res: 'False' }
];

export const COMPARISON_EXAMPLES = [
  {
    title: 'Compare Student Marks, Prices, Age, Eligibility & Sales',
    code: `marks = 72
price_a = 450
price_b = 499
age = 19
qualification = "Degree"
sales_jan = 85000
sales_feb = 85000

print("Pass Mark (>=35):", marks >= 35)
print("Price A cheaper (<):", price_a < price_b)
print("Minimum Age (>=18):", age >= 18)
print("Degree Holder (==):", qualification == "Degree")
print("Sales Changed (!=):", sales_jan != sales_feb)`,
    output: `Pass Mark (>=35): True
Price A cheaper (<): True
Minimum Age (>=18): True
Degree Holder (==): True
Sales Changed (!=): False`
  }
];

export const LOGICAL_OPERATORS_DATA = [
  {
    op: 'and',
    def: 'Returns True ONLY when BOTH conditions are True.',
    syntax: 'condition1 and condition2',
    truth: [
      ['True', 'True', 'True'],
      ['True', 'False', 'False'],
      ['False', 'True', 'False'],
      ['False', 'False', 'False']
    ],
    realWorld: 'Student admission: Age >= 18 AND Qualification == "12th" (both needed).'
  },
  {
    op: 'or',
    def: 'Returns True if AT LEAST ONE condition is True.',
    syntax: 'condition1 or condition2',
    truth: [
      ['True', 'True', 'True'],
      ['True', 'False', 'True'],
      ['False', 'True', 'True'],
      ['False', 'False', 'False']
    ],
    realWorld: 'Discount eligibility: Bill >= 2000 OR Membership Card == True.'
  },
  {
    op: 'not',
    def: 'Reverses the result: True becomes False, False becomes True.',
    syntax: 'not condition',
    truth: [
      ['True', '-', 'False'],
      ['False', '-', 'True']
    ],
    realWorld: 'Course open check: not is_batch_full.'
  }
];

export const LOGICAL_EXAMPLES_CODE = `# 1. Student Admission Eligibility
age = 20
has_12th = True
print("Admission Eligible:", age >= 18 and has_12th)

# 2. Scholarship Eligibility (Marks >= 85 and Income <= 200000)
marks = 88
income = 150000
print("Scholarship:", marks >= 85 and income <= 200000)

# 3. Festival Discount (Bill >= 3000 or VIP member)
bill = 1800
is_vip = True
print("Discount Applied:", bill >= 3000 or is_vip)

# 4. Employee Leave Eligibility (Completed probation and leave balance > 0)
probation_done = True
leave_balance = 4
print("Leave Approved:", probation_done and leave_balance > 0)

# 5. Course Registration Blocked Check
fee_pending = False
print("Can Register:", not fee_pending)`;

export const LOGICAL_EXAMPLES_OUTPUT = `Admission Eligible: True
Scholarship: True
Discount Applied: True
Leave Approved: True
Can Register: True`;

export const MEMBERSHIP_EXAMPLES = [
  {
    title: 'Checking Text Inside Strings',
    code: 'course = "Generative AI and Agentic AI"\nprint("AI" in course)\nprint("Java" not in course)',
    output: 'True\nTrue'
  },
  {
    title: 'Checking Names, Courses & Categories in Simple Lists',
    code: `# A simple list stores multiple values inside [ ]
students = ["Arun", "Priya", "Karthik"]
courses = ["Python", "Tally", "Data Analytics"]
categories = ["Laptops", "Printers", "Routers"]

print("Priya" in students)
print("Full Stack" in courses)
print("Mobile" not in categories)`,
    output: 'True\nFalse\nTrue'
  }
];

export const IDENTITY_EXAMPLES = {
  code: `# == checks if VALUES look equal
# is checks if TWO names point to the EXACT SAME object in memory
a = [10, 20]
b = [10, 20]
c = a

print("a == b (same values):", a == b)
print("a is b (same object?):", a is b)
print("a is c (same object?):", a is c)

# Common beginner use: checking None
score = None
print("score is None:", score is None)
print("score is not None:", score is not None)`,
  output: `a == b (same values): True
a is b (same object?): False
a is c (same object?): True
score is None: True
score is not None: False`,
  takeaway: 'Use == to compare numbers/text values. Use "is" mainly to check "is None" or "is not None" (or exact same object).'
};

export const PRECEDENCE_ORDER = [
  { rank: '1 (Highest)', ops: '( )', desc: 'Parentheses always execute first' },
  { rank: '2', ops: '**', desc: 'Exponentiation (power)' },
  { rank: '3', ops: '*  /  //  %', desc: 'Multiplication & divisions (left to right)' },
  { rank: '4', ops: '+  -', desc: 'Addition & subtraction (left to right)' },
  { rank: '5', ops: '==  !=  >  <  >=  <=  in  is', desc: 'Comparisons, membership & identity' },
  { rank: '6', ops: 'not', desc: 'Logical NOT' },
  { rank: '7', ops: 'and', desc: 'Logical AND' },
  { rank: '8 (Lowest)', ops: 'or', desc: 'Logical OR' }
];

export const PRECEDENCE_PRACTICE = [
  {
    expr: 'result = 10 + 5 * 2',
    steps: 'Step 1: 5 * 2 = 10 (* comes before +). Step 2: 10 + 10 = 20.',
    answer: '20'
  },
  {
    expr: 'result = (10 + 5) * 2',
    steps: 'Step 1: (10 + 5) = 15 (parentheses first). Step 2: 15 * 2 = 30.',
    answer: '30'
  },
  {
    expr: 'result = 20 - 4 ** 2 + 1',
    steps: 'Step 1: 4 ** 2 = 16. Step 2: 20 - 16 = 4. Step 3: 4 + 1 = 5.',
    answer: '5'
  },
  {
    expr: 'check = 5 + 3 > 6 and not False',
    steps: 'Step 1: 5 + 3 = 8. Step 2: 8 > 6 is True. Step 3: not False is True. Step 4: True and True = True.',
    answer: 'True'
  }
];

export const DECISION_MAKING_CONCEPTS = [
  {
    title: 'Sequential Execution',
    desc: 'By default (as on Day 3), Python runs every line from top to bottom without skipping anything.'
  },
  {
    title: 'Conditional Execution',
    desc: 'Using if / elif / else, Python runs a block of code ONLY when a Boolean condition evaluates to True.'
  },
  {
    title: 'Boolean Condition & Colon (:)',
    desc: 'Every if/elif header ends with a colon (:). The condition must produce True or False.'
  },
  {
    title: 'Indentation (4 Spaces)',
    desc: 'Code inside an if/else block is shifted right by 4 spaces. That spacing tells Python what belongs inside the condition!'
  }
];

export const IF_ONLY_PROGRAMS = [
  {
    title: '1. Check Positive Number',
    problem: 'Display a confirmation message if the entered number is greater than 0.',
    code: 'num = int(input("Enter a number: "))\nif num > 0:\n    print("Positive number")',
    input: 'Enter a number: 12',
    output: 'Positive number',
    notes: [
      'Line 1 reads an integer from user.',
      'Line 2 checks if num > 0. Since 12 > 0 is True, Python enters the indented line.',
      'Line 3 prints "Positive number".'
    ]
  },
  {
    title: '2. Check Minimum Age',
    problem: 'Check if a candidate is at least 18 years old to apply.',
    code: 'age = int(input("Enter age: "))\nif age >= 18:\n    print("Eligible to apply")',
    input: 'Enter age: 21',
    output: 'Eligible to apply',
    notes: [
      'Line 2 checks age >= 18.',
      'Indented Line 3 executes only when age is 18 or more.'
    ]
  },
  {
    title: '3. Check Available Bank Balance',
    problem: 'Confirm withdrawal when balance covers the requested amount.',
    code: 'balance = 5000\nwithdraw = 2000\nif balance >= withdraw:\n    print("Withdrawal approved")',
    input: '(Fixed variables: balance=5000, withdraw=2000)',
    output: 'Withdrawal approved',
    notes: [
      'Compares balance >= withdraw -> 5000 >= 2000 is True.',
      'Prints "Withdrawal approved".'
    ]
  },
  {
    title: '4. Check Course Eligibility',
    problem: 'Allow Generative AI enrollment if student passed 12th standard.',
    code: 'passed_12th = True\nif passed_12th:\n    print("Welcome to GenAI Batch!")',
    input: '(passed_12th = True)',
    output: 'Welcome to GenAI Batch!',
    notes: [
      'Because passed_12th is already True, "if passed_12th:" runs directly.',
      'Displays enrollment welcome message.'
    ]
  }
];

export const IF_ELSE_PROGRAMS = [
  {
    title: '1. Pass or Fail Checker',
    code: 'marks = int(input("Enter marks: "))\nif marks >= 35:\n    print("Result: Pass")\nelse:\n    print("Result: Fail")',
    output: 'Enter marks: 68 -> Result: Pass'
  },
  {
    title: '2. Even or Odd Number',
    code: 'num = int(input("Enter number: "))\nif num % 2 == 0:\n    print("Even Number")\nelse:\n    print("Odd Number")',
    output: 'Enter number: 15 -> Odd Number'
  },
  {
    title: '3. Adult or Minor',
    code: 'age = int(input("Enter age: "))\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")',
    output: 'Enter age: 16 -> Minor'
  },
  {
    title: '4. Product Available or Out of Stock',
    code: 'stock = int(input("Enter stock count: "))\nif stock > 0:\n    print("Product Available")\nelse:\n    print("Out of Stock")',
    output: 'Enter stock count: 0 -> Out of Stock'
  },
  {
    title: '5. Exam Hall Ticket Eligibility',
    code: 'attendance = int(input("Attendance %: "))\nif attendance >= 75:\n    print("Eligible for Exam")\nelse:\n    print("Not Eligible")',
    output: 'Attendance %: 82 -> Eligible for Exam'
  }
];

export const IF_ELIF_ELSE_PROGRAMS = [
  {
    title: '1. Student Grade Calculator',
    code: `marks = int(input("Enter marks: "))
if marks >= 90:
    print("Grade: A+")
elif marks >= 75:
    print("Grade: A")
elif marks >= 60:
    print("Grade: B")
elif marks >= 50:
    print("Grade: C")
else:
    print("Result: Fail")`,
    output: 'Enter marks: 81 -> Grade: A'
  },
  {
    title: '2. Electricity Bill Slab Calculator',
    code: `units = int(input("Enter EB units: "))
if units <= 100:
    bill = 0
elif units <= 300:
    bill = (units - 100) * 4
else:
    bill = (200 * 4) + (units - 300) * 6
print("Total EB Bill: Rs.", bill)`,
    output: 'Enter EB units: 250 -> Total EB Bill: Rs. 600'
  },
  {
    title: '3. Employee Performance Classification',
    code: `rating = int(input("Rating (1-5): "))
if rating == 5:
    print("Outstanding")
elif rating == 4:
    print("Exceeds Expectations")
elif rating == 3:
    print("Meets Expectations")
else:
    print("Needs Improvement")`,
    output: 'Rating (1-5): 4 -> Exceeds Expectations'
  },
  {
    title: '4. Product Discount Calculator',
    code: `amount = float(input("Purchase amount: "))
if amount >= 5000:
    rate = 20
elif amount >= 2000:
    rate = 10
else:
    rate = 0
print(f"Discount: {rate}%")`,
    output: 'Purchase amount: 5500 -> Discount: 20%'
  },
  {
    title: '5. Course Fee Category Selection',
    code: `course = input("Course (GenAI/Python/Tally): ")
if course == "GenAI":
    print("Fee: Rs.15000")
elif course == "Python":
    print("Fee: Rs.10000")
elif course == "Tally":
    print("Fee: Rs.8000")
else:
    print("Contact Reception for Fee")`,
    output: 'Course: Python -> Fee: Rs.10000'
  }
];

export const NESTED_IF_PROGRAMS = [
  {
    title: '1. Scholarship Eligibility (Marks first, then Family Income)',
    code: `marks = int(input("Enter marks %: "))
income = int(input("Family income: "))
if marks >= 85:
    if income <= 200000:
        print("Full Scholarship Approved!")
    else:
        print("Merit Certificate Only (Income above limit)")
else:
    print("Not Eligible (Marks below 85%)")`,
    output: 'Marks: 90, Income: 180000 -> Full Scholarship Approved!'
  },
  {
    title: '2. Student Admission Eligibility',
    code: `age = int(input("Age: "))
has_id = True
if age >= 18:
    if has_id:
        print("Admission Confirmed")
    else:
        print("Submit Aadhaar/ID Card first")
else:
    print("Minimum age is 18")`,
    output: 'Age: 20 -> Admission Confirmed'
  },
  {
    title: '3. Employee Bonus Calculation',
    code: `years = int(input("Years of experience: "))
rating = int(input("Rating (1-5): "))
if years >= 2:
    if rating >= 4:
        print("Bonus: 15% of Salary")
    else:
        print("Bonus: 5% of Salary")
else:
    print("No Bonus (Under 2 years)")`,
    output: 'Years: 3, Rating: 5 -> Bonus: 15% of Salary'
  },
  {
    title: '4. Shopping Discount System (Member + Bill)',
    code: `is_member = True
bill = 3500
if is_member:
    if bill >= 3000:
        print("VIP Discount: 20% Off")
    else:
        print("Member Discount: 10% Off")
else:
    print("Standard Price (No Member Card)")`,
    output: 'VIP Discount: 20% Off'
  }
];

export const RULE_BASED_EXAMPLES = [
  {
    title: '1. Course Recommendation System',
    goal: 'Suggests an Alpha Fly track based on student interest.',
    code: `interest = input("Interest (AI/Data/Accounts): ")
if interest == "AI":
    print("Recommended: Generative AI & Agentic AI")
elif interest == "Data":
    print("Recommended: Data Analytics with Python")
elif interest == "Accounts":
    print("Recommended: Tally Prime with GST")
else:
    print("Recommended: Full Stack Web Development")`,
    output: 'Interest: AI -> Recommended: Generative AI & Agentic AI'
  },
  {
    title: '2. Student Career Guidance System',
    goal: 'Maps stream + coding comfort to a beginner role.',
    code: `likes_coding = True
likes_math = True
if likes_coding and likes_math:
    print("Suggested Path: AI Engineer")
elif likes_coding:
    print("Suggested Path: Web Developer")
else:
    print("Suggested Path: Business Analyst / Prompt Designer")`,
    output: 'Suggested Path: AI Engineer'
  },
  {
    title: '3. Customer Support Routing System',
    goal: 'Sends support tickets to the right department automatically.',
    code: `issue = "refund"
if issue == "login":
    print("Route to: Technical Desk")
elif issue == "refund" or issue == "bill":
    print("Route to: Billing Desk")
else:
    print("Route to: General Counselor")`,
    output: 'Route to: Billing Desk'
  },
  {
    title: '4. Laptop Product Recommendation System',
    goal: 'Suggests laptop specs based on buyer budget.',
    code: `budget = 55000
if budget >= 70000:
    print("Suggest: AI Creator Laptop (16GB RAM + GPU)")
elif budget >= 45000:
    print("Suggest: Student Python Laptop (16GB RAM)")
else:
    print("Suggest: Basic Office Laptop (8GB RAM)")`,
    output: 'Suggest: Student Python Laptop (16GB RAM)'
  }
];

export const DAY4_BEGINNER_ERRORS = [
  {
    title: '1. Using = instead of == inside if',
    wrong: 'marks = 80\nif marks = 80:\n    print("Pass")',
    why: '= is for assigning values. Inside conditions you must use == to compare! Causes SyntaxError.',
    fixed: 'marks = 80\nif marks == 80:\n    print("Pass")',
    output: 'Pass'
  },
  {
    title: '2. Missing Colon (:) after if / elif / else',
    wrong: 'age = 20\nif age >= 18\n    print("Adult")',
    why: 'Python requires a colon (:) at the end of if, elif, and else lines. Missing it raises SyntaxError.',
    fixed: 'age = 20\nif age >= 18:\n    print("Adult")',
    output: 'Adult'
  },
  {
    title: '3. IndentationError (No spaces inside if)',
    wrong: 'num = 10\nif num > 0:\nprint("Positive")',
    why: 'The body of an if block MUST be indented (4 spaces). Writing it flush-left causes IndentationError.',
    fixed: 'num = 10\nif num > 0:\n    print("Positive")',
    output: 'Positive'
  },
  {
    title: '4. Incorrect Condition Ordering in if-elif-else',
    wrong: 'marks = 95\nif marks >= 50:\n    print("Grade C")\nelif marks >= 90:\n    print("Grade A+")',
    why: '95 >= 50 is True first, so Python prints "Grade C" and skips 90! Always place highest threshold first.',
    fixed: 'marks = 95\nif marks >= 90:\n    print("Grade A+")\nelif marks >= 50:\n    print("Grade C")',
    output: 'Grade A+'
  },
  {
    title: '5. Wrong Logical Condition (and instead of or)',
    wrong: 'age = 22\nif age < 18 and age > 60:\n    print("Special Ticket")',
    why: 'Nobody can be both under 18 AND over 60 at the same time! Use "or" when either range qualifies.',
    fixed: 'age = 15\nif age < 18 or age > 60:\n    print("Special Ticket")',
    output: 'Special Ticket'
  },
  {
    title: '6. TypeError / NameError in Comparison',
    wrong: 'age = input("Age: ")  # string "20"\nif age >= 18:\n    print("Adult")',
    why: 'Comparing a string ("20") with an integer (18) raises TypeError. Convert input with int() first.',
    fixed: 'age = int(input("Age: "))\nif age >= 18:\n    print("Adult")',
    output: 'Adult'
  }
];
