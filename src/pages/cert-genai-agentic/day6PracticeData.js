export const DAY6_SANDBOX_EXERCISES = [
  {
    id: 'd6_ex_ret',
    name: 'Exercise 1: Function + Return',
    goal: 'Define calculate_total(price, qty) with return and reuse the returned value.',
    defaultInput: '500,3',
    code: `def calculate_total(price, quantity):
    return price * quantity

p = int(input("Price: "))
q = int(input("Quantity: "))
total = calculate_total(p, q)
print("Total Amount: Rs.", total)`,
    expectedOutput: `Price: 500
Quantity: 3
Total Amount: Rs. 1500`
  },
  {
    id: 'd6_ex_def_kw',
    name: 'Exercise 2: Default & Keyword Args',
    goal: 'Test default parameter values and keyword argument ordering.',
    defaultInput: 'Python',
    code: `def course_details(name, duration="3 Months", fee=10000):
    print(f"Course: {name} | Duration: {duration} | Fee: Rs.{fee}")

course_details("Python")
course_details(fee=15000, name="Generative AI", duration="50 Days")`,
    expectedOutput: `Course: Python | Duration: 3 Months | Fee: Rs.10000
Course: Generative AI | Duration: 50 Days | Fee: Rs.15000`
  },
  {
    id: 'd6_ex_args',
    name: 'Exercise 3: *args Sum & Built-ins',
    goal: 'Accept variable numbers of prices with *args and compute sum/max/min.',
    defaultInput: '10',
    code: `def total_bill(*prices):
    return sum(prices)

print("3 items:", total_bill(250, 400, 150))
print("5 items:", total_bill(100, 200, 300, 400, 500))
print("Highest Price:", max(250, 400, 150))`,
    expectedOutput: `3 items: 800
5 items: 1500
Highest Price: 400`
  },
  {
    id: 'd6_ex_compose',
    name: 'Exercise 4: Nested Composition & Lambda',
    goal: 'Compose helper functions together and use a concise lambda discount helper.',
    defaultInput: '1000',
    code: `apply_disc = lambda amt, pct: amt - (amt * pct / 100)

def calc_gst(amt):
    return amt * 0.18

def final_bill(amount):
    after_disc = apply_disc(amount, 10)
    gst = calc_gst(after_disc)
    return round(after_disc + gst, 2)

bill_in = float(input("Enter amount: "))
print("Final Payable with GST: Rs.", final_bill(bill_in))`,
    expectedOutput: `Enter amount: 1000
Final Payable with GST: Rs. 1062.0`
  }
];

export const DAY6_PRACTICALS = [
  {
    id: 'd6_p1',
    num: 1,
    title: 'Practical 1: Basic Function Programming',
    duration: '15 mins',
    objective: 'Create modular functions for welcome, addition, subtraction, multiplication, and division.',
    problem: 'Write 5 separate functions (welcome(), add(a, b), sub(a, b), mul(a, b), div(a, b)), accept user numbers, and print all results.',
    steps: [
      'Create basic_functions.py in VS Code.',
      'Define welcome() with no parameters and 4 math functions taking (a, b) with return.',
      'Inside div(a, b), check if b != 0 before dividing.',
      'Read two floats from input and call each function.'
    ],
    sampleInput: 'a: 20, b: 5',
    expectedOutput: `Welcome to Alpha Fly Calculator!\nAdd: 25.0 | Sub: 15.0 | Mul: 100.0 | Div: 4.0`,
    hints: 'Return "Cannot divide by zero" from div(a, b) when b == 0.',
    studentTask: 'Run with (20, 5) and (20, 0).',
    solutionCode: `def welcome():
    print("Welcome to Alpha Fly Calculator!")

def add(a, b):
    return a + b

def sub(a, b):
    return a - b

def mul(a, b):
    return a * b

def div(a, b):
    if b != 0:
        return a / b
    return "Cannot divide by zero"

welcome()
x = float(input("First number: "))
y = float(input("Second number: "))
print(f"Add: {add(x, y)} | Sub: {sub(x, y)} | Mul: {mul(x, y)} | Div: {div(x, y)}")`
  },
  {
    id: 'd6_p2',
    num: 2,
    title: 'Practical 2: Student Grade Calculator (Modular Functions)',
    duration: '15 mins',
    objective: 'Split a grading system into 4 small single-purpose functions.',
    problem: 'Create separate functions to accept 3 subject marks, calculate percentage, determine grade, and display the formatted result.',
    steps: [
      'Create grade_functions.py.',
      'Write get_marks() returning 3 marks, calc_percentage(m1, m2, m3), get_grade(pct), and show_result(pct, grade).',
      'Call them in sequence cleanly.'
    ],
    sampleInput: 'Marks: 85, 90, 80',
    expectedOutput: `Percentage: 85.0% | Grade: A`,
    hints: 'return m1, m2, m3 lets you unpack three values in one line: a, b, c = get_marks().',
    studentTask: 'Test with marks totaling 275/300 and 140/300.',
    solutionCode: `def get_marks():
    m1 = int(input("Mark 1: "))
    m2 = int(input("Mark 2: "))
    m3 = int(input("Mark 3: "))
    return m1, m2, m3

def calc_percentage(m1, m2, m3):
    return round(((m1 + m2 + m3) / 300) * 100, 2)

def get_grade(pct):
    if pct >= 90:
        return "A+"
    elif pct >= 80:
        return "A"
    elif pct >= 60:
        return "B"
    elif pct >= 50:
        return "C"
    return "Fail"

def show_result(pct, grade):
    print(f"Percentage: {pct}% | Grade: {grade}")

a, b, c = get_marks()
p = calc_percentage(a, b, c)
g = get_grade(p)
show_result(p, g)`
  },
  {
    id: 'd6_p3',
    num: 3,
    title: 'Practical 3: Product Billing System (Fictional Tax & Discount)',
    duration: '20 mins',
    objective: 'Build a clean billing pipeline with composed functions for total, discount, GST, and invoice display.',
    problem: 'Create 5 functions: calc_product_total(price, qty), calc_discount(total), calc_gst(amount), calc_final(after_disc, gst), and print_invoice(). (Fictional educational rates: 10% discount if >= 2000, 18% GST.)',
    steps: [
      'Create billing_functions.py.',
      'Implement each calculation function using return.',
      'Pass the output of one function cleanly as input to the next.'
    ],
    sampleInput: 'Product: SSD Drive, Price: 2500, Qty: 1',
    expectedOutput: `Subtotal: Rs.2500.0 | Discount: Rs.250.0 | GST (18%): Rs.405.0 | Final Payable: Rs.2655.0`,
    hints: 'Compute GST on (subtotal - discount).',
    studentTask: 'Test with Rs.1200 (0% discount) and Rs.3000 (10% discount).',
    solutionCode: `def calc_product_total(price, qty):
    return price * qty

def calc_discount(total):
    if total >= 2000:
        return total * 0.10
    return 0.0

def calc_gst(taxable_amt):
    return round(taxable_amt * 0.18, 2)

def calc_final(taxable_amt, gst):
    return round(taxable_amt + gst, 2)

def print_invoice(item, sub, disc, gst, final_amt):
    print(f"=== Invoice: {item} ===")
    print(f"Subtotal: Rs.{sub} | Discount: Rs.{disc} | GST (18%): Rs.{gst} | Final Payable: Rs.{final_amt}")

item = input("Product Name: ")
price = float(input("Unit Price: "))
qty = int(input("Quantity: "))

sub = calc_product_total(price, qty)
disc = calc_discount(sub)
taxable = sub - disc
gst = calc_gst(taxable)
final_amt = calc_final(taxable, gst)
print_invoice(item, sub, disc, gst, final_amt)`
  },
  {
    id: 'd6_p4',
    num: 4,
    title: 'Practical 4: Employee Salary Calculator',
    duration: '15 mins',
    objective: 'Calculate net salary cleanly from helper functions for bonus, allowance, and deduction.',
    problem: 'Create functions for get_basic(), calc_bonus(basic), calc_allowance(basic), calc_deduction(basic), and calc_net_salary(), then display a salary report.',
    steps: [
      'Create salary_functions.py.',
      'Use clean formulas: bonus = 10%, allowance = 15%, deduction = 5% PF.',
      'Combine inside calc_net_salary(basic, bonus, allow, ded).'
    ],
    sampleInput: 'Name: Ramesh, Basic: 20000',
    expectedOutput: `Ramesh Net Salary: Rs.24000.0 (Basic 20000 + Bonus 2000 + Allow 3000 - Ded 1000)`,
    hints: 'Return numbers from each helper so the summary function stays tidy.',
    studentTask: 'Run for two employees with different basic pay.',
    solutionCode: `def calc_bonus(basic):
    return basic * 0.10

def calc_allowance(basic):
    return basic * 0.15

def calc_deduction(basic):
    return basic * 0.05

def calc_net_salary(basic, bonus, allow, ded):
    return basic + bonus + allow - ded

name = input("Employee Name: ")
basic = float(input("Basic Salary: "))
b = calc_bonus(basic)
a = calc_allowance(basic)
d = calc_deduction(basic)
net = calc_net_salary(basic, b, a, d)
print(f"{name} Net Salary: Rs.{net} (Basic {basic} + Bonus {b} + Allow {a} - Ded {d})")`
  },
  {
    id: 'd6_p5',
    num: 5,
    title: 'Practical 5: Alpha Fly Course Fee Calculator (Fictional Fees)',
    duration: '20 mins',
    objective: 'Use functions with if/elif/else and return values to compute net student course fee.',
    problem: 'Create functions to display courses, return fictional course fee (GenAI=15000, Python=10000, Tally=8000), apply discount, apply scholarship, compute final fee, and print summary.',
    steps: [
      'Create fee_calculator.py.',
      'Define show_courses(), get_course_fee(course), calc_discount(fee, pct), calc_scholarship(marks), calc_final_fee(), and print_summary().',
      'Guard final fee so it never goes below 0.'
    ],
    sampleInput: 'Name: Ananya, Course: GenAI, Discount %: 10, Marks: 92',
    expectedOutput: `Ananya | Course: GenAI | Base: Rs.15000 | Disc: Rs.1500.0 | Scholarship: Rs.1000 | Final: Rs.12500.0`,
    hints: 'Scholarship: marks >= 90 -> 1000 off; marks >= 80 -> 500 off; else 0.',
    studentTask: 'Test with GenAI and Python tracks.',
    solutionCode: `def show_courses():
    print("Courses (Fictional Fees): GenAI (15000) | Python (10000) | Tally (8000)")

def get_course_fee(course):
    if course == "GenAI":
        return 15000
    elif course == "Python":
        return 10000
    return 8000

def calc_discount(fee, pct):
    return fee * (pct / 100)

def calc_scholarship(marks):
    if marks >= 90:
        return 1000
    elif marks >= 80:
        return 500
    return 0

def calc_final_fee(fee, disc, schol):
    net = fee - disc - schol
    if net < 0:
        return 0
    return net

def print_summary(name, course, fee, disc, schol, final_fee):
    print(f"{name} | Course: {course} | Base: Rs.{fee} | Disc: Rs.{disc} | Scholarship: Rs.{schol} | Final: Rs.{final_fee}")

show_courses()
name = input("Student Name: ")
course = input("Course (GenAI/Python/Tally): ")
pct = float(input("Discount %: "))
marks = int(input("Previous Marks %: "))

fee = get_course_fee(course)
disc = calc_discount(fee, pct)
schol = calc_scholarship(marks)
final_fee = calc_final_fee(fee, disc, schol)
print_summary(name, course, fee, disc, schol, final_fee)`
  },
  {
    id: 'd6_p6',
    num: 6,
    title: 'Practical 6: AI Prompt Generator (Template Function)',
    duration: '20 mins',
    objective: 'Assemble structured LLM prompts cleanly using keyword arguments and f-strings.',
    problem: 'Create a function-based prompt generator accepting user name, task, topic, target audience, output format, and tone. Note: Generates a formatted prompt string only—does NOT call an AI model.',
    steps: [
      'Create prompt_generator.py.',
      'Define generate_prompt(role="experienced trainer", task="Explain", topic="Python functions", audience="beginner college students", tone="simple English", out_format="bullet points").',
      'Return the formatted prompt sentence and print it.'
    ],
    sampleInput: 'Topic: Python functions, Audience: beginner college students, Format: bullet points, Tone: simple English',
    expectedOutput: `Act as an experienced trainer. Explain Python functions to beginner college students in simple English. Provide the answer in bullet points.`,
    hints: 'Default parameters let users override only the parts they want to customize!',
    studentTask: 'Call generate_prompt() for 2 different topics using keyword arguments.',
    solutionCode: `# Prompt Generator (Generates structured text prompts; does NOT call an external AI API)
def generate_prompt(user_name, task, topic, audience, out_format, tone):
    header = f"[Prepared by: {user_name}]"
    prompt = f"Act as an experienced trainer. {task} {topic} to {audience} in {tone}. Provide the answer in {out_format}."
    return header + "\\n" + prompt

u = input("Your Name: ")
task = input("Task (e.g. Explain / Summarize): ")
topic = input("Topic: ")
aud = input("Target Audience: ")
fmt = input("Output Format (e.g. bullet points): ")
tone = input("Tone (e.g. simple English): ")

print(generate_prompt(user_name=u, task=task, topic=topic, audience=aud, out_format=fmt, tone=tone))`
  },
  {
    id: 'd6_p7',
    num: 7,
    title: 'Practical 7: Debugging Practice (5 Function Bugs)',
    duration: '15 mins',
    objective: 'Identify and fix 5 common function mistakes (missing return, wrong arg count, indentation, scope, bad call).',
    problem: 'Fix all 5 buggy function snippets below and verify their outputs.',
    steps: [
      'Inspect all 5 error snippets under Sample Input.',
      'Spot: missing return, missing 2nd argument, unindented print, local scope print outside, and typo in function call.',
      'Run the fixed versions in debug_functions.py.'
    ],
    sampleInput: `# 1. Missing return: def mul(a, b): res = a * b -> print(mul(3, 4))\n# 2. Wrong args: def hi(a, b): print(a, b) -> hi("Arun")\n# 3. Indentation: def test():\nprint("Ok")\n# 4. Scope: def f(): x = 5 -> f(); print(x)\n# 5. Call typo: def show(): print("Alpha") -> shw()`,
    expectedOutput: `1) 12\n2) Arun GenAI\n3) Ok\n4) 5\n5) Alpha`,
    hints: 'Add return, match parameter count or add default, indent 4 spaces, return local value, and match function spelling.',
    studentTask: 'Fix all 5 snippets before checking the solution below.',
    solutionCode: `# 1. Added return
def mul(a, b):
    return a * b
print(mul(3, 4))

# 2. Provided default argument or 2nd argument
def hi(a, b="GenAI"):
    print(a, b)
hi("Arun")

# 3. Fixed 4-space indentation
def test():
    print("Ok")
test()

# 4. Returned local variable instead of accessing outside
def f():
    x = 5
    return x
print(f())

# 5. Corrected function call spelling
def show():
    print("Alpha")
show()`
  }
];

export const DAY6_DESCRIPTIVE_QUESTIONS = [
  'What is a Python function, and why is modular programming better than repeating code?',
  'Explain the difference between a built-in function and a user-defined function with two examples each.',
  'Explain how sum(), min(), max(), len(), and round() help in student marks calculation.',
  'Compare parameters and arguments with a small code snippet.',
  'Why is return more useful than print() inside calculation functions? What does a function return by default without return?',
  'List all four categories of user-defined functions based on parameters and return values.',
  'What are default arguments, and why must non-default parameters come before default parameters?',
  'Compare positional arguments and keyword arguments with an advantage of keyword arguments.',
  'Explain local vs global variables and why overusing the global keyword is risky.',
  'Explain the roles of *args, **kwargs, and lambda functions in beginner Python.'
];

export const DAY6_CODING_EXERCISES = [
  {
    num: 1,
    title: 'Greeting Function',
    difficulty: 'Beginner',
    problem: 'Write greet_user(name) that prints a personalized Alpha Fly welcome message.',
    inputs: 'name (str)',
    expectedOutput: 'greet_user("Meena") -> Welcome Meena to Alpha Fly!',
    hint: 'def greet_user(name): print(f"...")',
    solution: `def greet_user(name):\n    print(f"Welcome {name} to Alpha Fly!")\n\ngreet_user("Meena")`
  },
  {
    num: 2,
    title: 'Area of a Rectangle Function',
    difficulty: 'Beginner',
    problem: 'Create area_rectangle(length, width) returning length * width.',
    inputs: 'length (float), width (float)',
    expectedOutput: 'area_rectangle(10, 4.5) -> 45.0',
    hint: 'Use return length * width.',
    solution: `def area_rectangle(length, width):\n    return length * width\n\nprint("Area:", area_rectangle(10, 4.5))`
  },
  {
    num: 3,
    title: 'Simple Interest Function',
    difficulty: 'Beginner',
    problem: 'Create simple_interest(p, r, t) returning (p * r * t) / 100.',
    inputs: 'p, r, t (numbers)',
    expectedOutput: 'simple_interest(10000, 8, 2) -> 1600.0',
    hint: 'Return (p * r * t) / 100.',
    solution: `def simple_interest(p, r, t):\n    return (p * r * t) / 100\n\nprint("SI: Rs.", simple_interest(10000, 8, 2))`
  },
  {
    num: 4,
    title: 'Student Grade Function',
    difficulty: 'Beginner',
    problem: 'Write get_grade(marks) returning "A+" (>=90), "A" (>=75), "B" (>=60), "C" (>=50), or "Fail".',
    inputs: 'marks (int)',
    expectedOutput: 'get_grade(82) -> A',
    hint: 'Return the string inside each if/elif/else branch.',
    solution: `def get_grade(marks):\n    if marks >= 90:\n        return "A+"\n    elif marks >= 75:\n        return "A"\n    elif marks >= 60:\n        return "B"\n    elif marks >= 50:\n        return "C"\n    return "Fail"\n\nprint(get_grade(82))`
  },
  {
    num: 5,
    title: 'Employee Salary Using Functions',
    difficulty: 'Beginner',
    problem: 'Create net_salary(basic, bonus, tax) returning basic + bonus - tax.',
    inputs: 'basic, bonus, tax (floats)',
    expectedOutput: 'net_salary(25000, 3000, 1500) -> 26500',
    hint: 'Return the computed net amount.',
    solution: `def net_salary(basic, bonus, tax):\n    return basic + bonus - tax\n\nprint("Net Salary: Rs.", net_salary(25000, 3000, 1500))`
  },
  {
    num: 6,
    title: 'Shopping Discount Function',
    difficulty: 'Beginner',
    problem: 'Create discounted_price(amount, pct) returning amount minus discount.',
    inputs: 'amount (float), pct (float)',
    expectedOutput: 'discounted_price(3000, 15) -> 2550.0',
    hint: 'return amount - (amount * pct / 100)',
    solution: `def discounted_price(amount, pct):\n    return amount - (amount * pct / 100)\n\nprint("Payable: Rs.", discounted_price(3000, 15))`
  },
  {
    num: 7,
    title: 'GST Calculation Function',
    difficulty: 'Beginner',
    problem: 'Create add_gst(amount, rate=18) returning total including GST.',
    inputs: 'amount (float), rate (default 18)',
    expectedOutput: 'add_gst(1000) -> 1180.0',
    hint: 'return amount + (amount * rate / 100)',
    solution: `def add_gst(amount, rate=18):\n    return round(amount + (amount * rate / 100), 2)\n\nprint("With 18% GST:", add_gst(1000))`
  },
  {
    num: 8,
    title: 'Function with Default Arguments',
    difficulty: 'Beginner',
    problem: 'Write enroll(student, course="Python for AI", city="Theni") and call it both with 1 and 3 args.',
    inputs: 'student (str), optional course, city',
    expectedOutput: 'Prints default course & city when omitted.',
    hint: 'Place default values right in the def header.',
    solution: `def enroll(student, course="Python for AI", city="Theni"):\n    print(f"{student} -> {course} ({city})")\n\nenroll("Deepa")\nenroll("Siva", "GenAI", "Madurai")`
  },
  {
    num: 9,
    title: 'Sum of Multiple Numbers Using *args',
    difficulty: 'Intermediate',
    problem: 'Create sum_all(*nums) returning sum(nums) and test with 2, 4, and 6 numbers.',
    inputs: 'Variable numeric args',
    expectedOutput: 'sum_all(10, 20, 30) -> 60',
    hint: 'Inside def sum_all(*nums): use sum(nums).',
    solution: `def sum_all(*nums):\n    return sum(nums)\n\nprint(sum_all(10, 20))\nprint(sum_all(5, 10, 15, 20))`
  },
  {
    num: 10,
    title: 'Function-Based Course Recommendation System',
    difficulty: 'Intermediate',
    problem: 'Write recommend_course(goal) returning a suitable Alpha Fly course based on goal ("AI", "Data", "Accounts", etc.).',
    inputs: 'goal (str)',
    expectedOutput: 'recommend_course("AI") -> Generative AI & Agentic AI',
    hint: 'Use if/elif/else inside recommend_course(goal) with return.',
    solution: `def recommend_course(goal):\n    if goal == "AI":\n        return "Generative AI & Agentic AI"\n    elif goal == "Data":\n        return "Data Analytics with Python"\n    elif goal == "Accounts":\n        return "Tally Prime with GST"\n    return "Full Stack Web Development"\n\nprint(recommend_course("AI"))`
  }
];

export const DAY6_INTERVIEW_QA = [
  { q: '1. What is a function?', a: 'A function is a named, reusable block of code that performs a specific task whenever it is called, helping avoid repetition.' },
  { q: '2. Why are functions used in Python?', a: 'They provide code reusability, cleaner structure (modularity), easier debugging, and break complex AI/business tasks into small manageable units.' },
  { q: '3. What is the difference between parameters and arguments?', a: 'A parameter is the placeholder variable inside the def header (def greet(name):), while an argument is the real value passed when calling it (greet("Arun")).' },
  { q: '4. What is the return statement?', a: 'return exits the function and sends a computed value back to the caller so it can be stored in a variable or passed into another function.' },
  { q: '5. What is the difference between print and return?', a: 'print() only displays output on screen and gives None back. return hands the actual value back to the program for further calculation or reuse.' },
  { q: '6. What are default arguments?', a: 'Default arguments give a parameter a fallback value in the def line (e.g., rate=18) so callers can omit it unless they want to override it.' },
  { q: '7. What are keyword arguments?', a: 'Keyword arguments pass values by naming the parameter explicitly (e.g., course="Python", fee=10000), making order flexible and code easier to read.' },
  { q: '8. What is the difference between local and global variables?', a: 'Local variables are created inside a function and exist only while it runs. Global variables are created outside functions and can be read anywhere in the file.' },
  { q: '9. What are *args and **kwargs?', a: '*args accepts any number of positional arguments as a tuple, while **kwargs accepts any number of named keyword=value arguments as a dictionary.' },
  { q: '10. What is a lambda function?', a: 'A lambda function is a compact one-line anonymous function written as "lambda x: x * x" for simple single-expression calculations.' }
];

export const DAY6_MINI_PROJECT = {
  title: 'Alpha Fly Student Admission Management System',
  subtitle: 'Build a complete modular Python application using 8 collaborating functions with parameters, return values, and clean reporting.',
  inputs: [
    'Student name (str)',
    'Student ID (str)',
    'Age (int)',
    'Qualification (str)',
    'Interested course (str)',
    'Course fee (float)',
    'Discount percentage (float)',
    'Scholarship amount (float)',
    'Admission date (str)'
  ],
  requiredFunctions: [
    'display_welcome()',
    'collect_student_details()',
    'display_course_details()',
    'calculate_discount()',
    'calculate_scholarship()',
    'calculate_final_fee()',
    'check_eligibility()',
    'generate_admission_summary()'
  ],
  flowchartSteps: [
    'display_welcome()',
    'collect_student_details()',
    'check_eligibility()',
    'display_course_details()',
    'calc discount & scholarship',
    'calculate_final_fee()',
    'generate_admission_summary()'
  ],
  deliverables: [
    'Python source code saved as admission_system.py',
    'Program flowchart',
    'Function architecture diagram (8 functions)',
    'Sample test input',
    'Expected formatted admission summary output',
    'Function-by-function explanation',
    'Execution screenshot from VS Code Terminal'
  ],
  rubric: [
    { criterion: 'Function Implementation (8 Functions)', weight: '25%' },
    { criterion: 'Parameter & Return Usage', weight: '20%' },
    { criterion: 'Calculation Accuracy', weight: '20%' },
    { criterion: 'Program Eligibility Logic', weight: '15%' },
    { criterion: 'Code Readability & Comments', weight: '10%' },
    { criterion: 'Presentation & Execution Screenshot', weight: '10%' }
  ],
  sampleInput: `Name: Priya Dharshini | ID: AF-2026-19 | Age: 20 | Qual: Degree\nCourse: Generative AI & Agentic AI | Fee: 15000 | Discount %: 10 | Scholarship: 1500 | Date: 29-12-2026`,
  expectedOutput: `====================================================
  ALPHA FLY COMPUTER EDUCATION - ADMISSION SUMMARY
====================================================
Student ID     : AF-2026-19
Student Name   : Priya Dharshini (Age: 20 | Degree)
Eligibility    : ELIGIBLE
Course         : Generative AI & Agentic AI
Base Fee       : Rs.15000.0
Discount (10%) : -Rs.1500.0
Scholarship    : -Rs.1500.0
Final Payable  : Rs.12000.0
Admission Date : 29-12-2026
====================================================`,
  referenceCode: `# Mini Project: Alpha Fly Student Admission Management System
# Uses 8 modular user-defined functions (no classes/OOP)

def display_welcome():
    print("====================================================")
    print("  WELCOME TO ALPHA FLY STUDENT ADMISSION PORTAL")
    print("====================================================")

def collect_student_details():
    name = input("Student Name: ")
    sid = input("Student ID: ")
    age = int(input("Age: "))
    qual = input("Qualification (10th/12th/Degree): ")
    course = input("Interested Course: ")
    fee = float(input("Base Course Fee (Rs): "))
    disc_pct = float(input("Discount Percentage (%): "))
    schol_amt = float(input("Scholarship Amount (Rs): "))
    adm_date = input("Admission Date (DD-MM-YYYY): ")
    return name, sid, age, qual, course, fee, disc_pct, schol_amt, adm_date

def display_course_details(course, fee):
    print(f"Selected Track: {course} | Standard Fee: Rs.{fee}")

def calculate_discount(fee, disc_pct):
    return round(fee * (disc_pct / 100), 2)

def calculate_scholarship(schol_amt, fee):
    if schol_amt > fee:
        return fee
    return schol_amt

def calculate_final_fee(fee, disc_amt, schol_amt):
    final_amt = fee - disc_amt - schol_amt
    if final_amt < 0:
        return 0.0
    return round(final_amt, 2)

def check_eligibility(age, qual):
    if age >= 17 and qual in ["12th", "Degree"]:
        return "ELIGIBLE"
    return "COUNSELOR REVIEW REQUIRED"

def generate_admission_summary(name, sid, age, qual, elig, course, fee, disc_pct, disc_amt, schol_amt, final_amt, adm_date):
    print("====================================================")
    print("  ALPHA FLY COMPUTER EDUCATION - ADMISSION SUMMARY")
    print("====================================================")
    print(f"Student ID     : {sid}")
    print(f"Student Name   : {name} (Age: {age} | {qual})")
    print(f"Eligibility    : {elig}")
    print(f"Course         : {course}")
    print(f"Base Fee       : Rs.{fee}")
    print(f"Discount ({disc_pct}%) : -Rs.{disc_amt}")
    print(f"Scholarship    : -Rs.{schol_amt}")
    print(f"Final Payable  : Rs.{final_amt}")
    print(f"Admission Date : {adm_date}")
    print("====================================================")

# Program Execution Flow
display_welcome()
s_name, s_id, s_age, s_qual, s_course, s_fee, s_dpct, s_schol, s_date = collect_student_details()
display_course_details(s_course, s_fee)
d_amt = calculate_discount(s_fee, s_dpct)
sc_amt = calculate_scholarship(s_schol, s_fee)
net_fee = calculate_final_fee(s_fee, d_amt, sc_amt)
status = check_eligibility(s_age, s_qual)
generate_admission_summary(s_name, s_id, s_age, s_qual, status, s_course, s_fee, s_dpct, d_amt, sc_amt, net_fee, s_date)`,
  functionNotes: [
    'display_welcome(): Type 1 (no params, no return) prints banner.',
    'collect_student_details(): Type 3 (no params, returns 9 inputs cleanly).',
    'display_course_details() & generate_admission_summary(): Type 2 (params, prints output).',
    'calculate_discount(), calculate_scholarship(), calculate_final_fee(), check_eligibility(): Type 4 (params + return for modular reuse).'
  ]
};

export const DAY6_GLOSSARY = [
  { term: 'Function', def: 'A named reusable block of code that performs one specific task.' },
  { term: 'Function Definition', def: 'Creating a function using the def keyword, name, parentheses, and colon (:).' },
  { term: 'Function Call', def: 'Executing a defined function by writing its name with parentheses, e.g., greet().' },
  { term: 'Parameter', def: 'Variable name listed inside the parentheses of a def header.' },
  { term: 'Argument', def: 'Actual value passed into a function when calling it.' },
  { term: 'Return Value', def: 'Result sent back to the caller by the return keyword.' },
  { term: 'Built-in Function', def: 'Function already provided by Python, such as print(), len(), sum(), or max().' },
  { term: 'User-Defined Function', def: 'Custom function written by a programmer using def.' },
  { term: 'Default Argument', def: 'Parameter given a fallback value in def (e.g., rate=18) when omitted by caller.' },
  { term: 'Keyword Argument', def: 'Passing an argument by explicit param=value naming regardless of order.' },
  { term: 'Local Variable', def: 'Variable created inside a function, accessible only within that function.' },
  { term: 'Global Variable', def: 'Variable created outside all functions, readable across the module.' },
  { term: 'Lambda Function', def: 'Short anonymous single-expression function created with the lambda keyword.' },
  { term: '*args', def: 'Syntax allowing a function to receive variable numbers of positional arguments as a tuple.' },
  { term: '**kwargs', def: 'Syntax allowing a function to receive variable keyword arguments as a dictionary.' }
];

export const DAY6_MCQS = [
  { q: 'Which keyword is used to create a user-defined function in Python?', opts: ['func', 'function', 'def', 'create'], ans: 2, exp: 'Python uses the def keyword followed by function_name():.' },
  { q: 'What is the output of print(len("Alpha"))?', opts: ['4', '5', '6', 'Error'], ans: 1, exp: '"Alpha" contains 5 characters, so len("Alpha") returns 5.' },
  { q: 'Which built-in function returns the largest number in [45, 92, 61]?', opts: ['sum()', 'min()', 'max()', 'round()'], ans: 2, exp: 'max() returns the highest item (92).' },
  { q: 'What does round(84.6667, 2) return?', opts: ['84', '84.6', '84.67', '85'], ans: 2, exp: 'round(val, 2) rounds to 2 decimal places: 84.67.' },
  { q: 'What is the output of print(abs(-150))?', opts: ['-150', '150', '0', 'TypeError'], ans: 1, exp: 'abs() returns the positive absolute magnitude (150).' },
  { q: 'What is the difference between a parameter and an argument?', opts: ['No difference', 'Parameter is in def header; Argument is the value passed in the call', 'Argument uses def; parameter uses return', 'Parameters only work with lambda'], ans: 1, exp: 'Parameters sit inside def func(p):; arguments are the actual values supplied in func(10).' },
  { q: 'What value does a Python function return if it has NO return statement?', opts: ['0', 'False', 'None', '""'], ans: 2, exp: 'Functions without return automatically return None.' },
  { q: 'What is the main difference between print() and return inside a function?', opts: ['print() sends data back for math; return shows screen text', 'return sends a usable value back to the caller; print() only displays text', 'Both exit immediately', 'return works only in loops'], ans: 1, exp: 'Use return so the caller can store, add, or pass the result to another function.' },
  { q: 'What is the output of:\ndef calc(a, b=5):\n    return a + b\nprint(calc(10))', opts: ['10', '15', '5', 'TypeError'], ans: 1, exp: 'Because b defaults to 5, calc(10) adds 10 + 5 = 15.' },
  { q: 'Which function definition header follows valid default parameter ordering?', opts: ['def f(a=1, b):', 'def f(b, a=1):', 'def f(a=1, b, c=2):', 'def (a, b):'], ans: 1, exp: 'All required (non-default) parameters must appear BEFORE any default parameter.' },
  { q: 'Which call uses keyword arguments correctly for def reg(name, fee):?', opts: ['reg(fee=15000, name="Arun")', 'reg("Arun"=name, 15000)', 'reg(15000, "Arun")', 'reg[name="Arun"]'], ans: 0, exp: 'Keyword arguments explicitly bind name=value and work in any order.' },
  { q: 'Where can a local variable declared inside def test(): be accessed?', opts: ['Anywhere in the file', 'Only inside test()', 'In every other function automatically', 'Only inside print()'], ans: 1, exp: 'Local variables live only inside the function where they are assigned.' },
  { q: 'What error happens if you print a local variable outside its function?', opts: ['ValueError', 'NameError', 'IndentationError', 'ZeroDivisionError'], ans: 1, exp: 'Outside the function, Python sees the local name as undefined (NameError).' },
  { q: 'Which keyword allows modifying a global variable inside a function?', opts: ['outer', 'public', 'global', 'share'], ans: 2, exp: 'Declaring "global var_name" tells Python to modify the module-level variable.' },
  { q: 'What does *args collect inside a function?', opts: ['Keyword arguments as a dictionary', 'Any number of positional arguments as a tuple', 'Only strings', 'A lambda expression'], ans: 1, exp: '*args packs multiple positional arguments into a tuple.' },
  { q: 'What does **kwargs collect inside a function?', opts: ['Positional arguments as a list', 'Named keyword=value pairs as a dictionary', 'Integers only', 'A single default value'], ans: 1, exp: '**kwargs collects arbitrary keyword arguments as a dictionary.' },
  { q: 'What is the output of:\nsq = lambda n: n * n\nprint(sq(7))', opts: ['14', '49', '7', 'SyntaxError'], ans: 1, exp: 'The lambda squares 7 and returns 49.' },
  { q: 'Which restriction applies to Python lambda functions?', opts: ['Can contain only a single expression (no multi-line loops)', 'Must contain 5 lines', 'Cannot take parameters', 'Cannot return values'], ans: 0, exp: 'Lambdas are strictly single-expression anonymous functions.' },
  { q: 'What is calling one function inside another (e.g., calc_gst(calc_total(p, q))) called?', opts: ['Infinite recursion', 'Function composition / nested function calls', 'Global shadowing', 'Type casting'], ans: 1, exp: 'Combining small helper functions by passing outputs into other functions is function composition.' },
  { q: 'What happens if you define def add(a, b): return a + b and call add(5)?', opts: ['Returns 5', 'Returns None', 'Raises TypeError (missing 1 required positional argument)', 'Prints b'], ans: 2, exp: 'Calling a 2-parameter function (without defaults) with only 1 argument raises TypeError.' }
];

export const DAY6_SUMMARY = {
  takeaways: [
    'Functions package reusable logic under a clean name using def and return.',
    'Parameters receive inputs; return sends computed outputs back to callers (unlike print()).',
    'Default values, keyword arguments, *args, **kwargs, and lambdas add clean flexibility.',
    'Prefer local variables + parameters/returns over global variables for reliable AI & business code.'
  ],
  skills: [
    'Using 15 core Python built-in functions (len, sum, min, max, round, abs, pow, etc.)',
    'Designing modular functions across all 4 parameter/return combinations',
    'Passing default, positional, keyword, and *args/**kwargs arguments',
    'Writing single-expression lambdas and composing multi-step helper functions',
    'Debugging missing return, scope errors, wrong arg counts, and indentation'
  ],
  functionsLearned: [
    'Built-ins: print, input, type, int, float, str, bool, len, sum, min, max, round, abs, pow, range',
    'def func_name(param, opt="default"): return value',
    'def add_all(*args): return sum(args)',
    'lambda x: x * 2'
  ],
  importantSyntax: [
    'def calculate_final(price, qty, gst_rate=0.18):\n    subtotal = price * qty\n    return round(subtotal + (subtotal * gst_rate), 2)\n\nprint(calculate_final(500, 3))'
  ],
  commonMistakes: [
    'Forgetting return and receiving None when trying to do math with the result',
    'Putting a default parameter before a required parameter in def',
    'Trying to read a local variable outside its function (NameError)',
    'Calling a function before defining it or passing wrong number of arguments',
    'Overusing the global keyword instead of returning values cleanly'
  ],
  revisionNotes: [
    'Always end def lines with a colon (:) and indent the body by 4 spaces.',
    'Non-default parameters always come FIRST, then default parameters, *args, **kwargs.',
    'Break every large task (like Admission System or AI Pipeline) into small functions that do one job well.'
  ],
  outcomes: [
    'Built 7 modular function practicals in 120 minutes.',
    'Completed the 8-function Alpha Fly Student Admission Management System mini project.',
    'Ready for Day 7 Python Data Structures (Lists, Tuples, Dictionaries & Sets).'
  ],
  practicalsStatus: [
    'Practical 1: Basic Function Programming (15 mins)',
    'Practical 2: Student Grade Calculator (15 mins)',
    'Practical 3: Product Billing System (20 mins)',
    'Practical 4: Employee Salary Calculator (15 mins)',
    'Practical 5: Alpha Fly Course Fee Calculator (20 mins)',
    'Practical 6: AI Prompt Generator (20 mins)',
    'Practical 7: Debugging 5 Function Errors (15 mins)'
  ]
};
