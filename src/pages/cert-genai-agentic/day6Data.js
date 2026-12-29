export const DAY6_SECTIONS = [
  { id: 'd6_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd6_builtin_udf', num: 2, title: '2. Built-in & User-Defined Functions', short: 'Built-ins & def' },
  { id: 'd6_params_return', num: 3, title: '3. Parameters, Arguments & Return Values', short: 'Params & Return' },
  { id: 'd6_scope_args_lambda', num: 4, title: '4. Variable Scope, Advanced Args & Lambda', short: 'Scope, Args & Lambda' },
  { id: 'd6_practicals', num: 5, title: '5. Practical Activities', short: '120-Min Practicals' },
  { id: 'd6_assignment_project', num: 6, title: '6. Assignment & Mini Project', short: 'Project, Tasks & Q&A' },
  { id: 'd6_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 6 Summary', short: '20-MCQ Quiz & Summary' }
];

export const DAY6_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'Python for AI',
  day: 6,
  title: 'Python Functions and Reusable Programming',
  level: 'Beginner',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'Variables, Data Types, Operators, Conditional Statements and Loops.'
};

export const DAY6_OBJECTIVES = [
  'Understand what Python functions are and why modularity matters.',
  'Create reusable functions with def and call them anywhere.',
  'Pass single, multiple, and positional arguments via parameters.',
  'Return single and multiple values using return.',
  'Use default parameters and keyword arguments cleanly.',
  'Distinguish local vs global variable scope safely.',
  'Accept flexible inputs with *args and **kwargs.',
  'Write concise single-expression lambda functions.',
  'Compose nested helper functions into structured workflows.',
  'Break large business & AI problems into clean, testable modules.'
];

export const WHY_FUNCTIONS_IMPORTANT = [
  { area: 'Artificial Intelligence', desc: 'Separate input validation, safety checks, and response formatting into clean reusable steps.' },
  { area: 'Machine Learning', desc: 'Wrap data cleaning, train/test splitting, and accuracy calculation inside repeatable functions.' },
  { area: 'Generative AI', desc: 'Build prompt template functions that generate consistent system & user prompts dynamically.' },
  { area: 'Agentic AI', desc: 'AI Agents invoke Python functions as "Tools" (e.g., calculate_gst(), send_reminder(), check_stock()).' },
  { area: 'Business Automation', desc: 'Reuse calculate_salary() or generate_invoice() across 500 staff or customers.' },
  { area: 'Software & Data Processing', desc: 'Keep large programs clean, easier to test, and bug-free by dividing tasks into small units.' }
];

export const FUNCTION_INTRO_CONCEPTS = [
  { title: 'What is a Function?', desc: 'A named, reusable block of Python code designed to perform one focused task whenever it is called.' },
  { title: 'Reusability & Modularity', desc: 'Write GST or salary logic once inside a function and reuse it anywhere without copy-pasting code.' },
  { title: 'Definition vs Calling', desc: 'Defining (def) teaches Python the recipe; Calling (fn()) actually runs it.' },
  { title: 'Built-in vs User-Defined', desc: 'Built-in functions come ready-made with Python (print, len, sum); User-defined functions are created by you using def.' }
];

export const REPETITIVE_VS_FUNCTION_CODE = {
  withoutFn: `# Repeated GST math everywhere (hard to fix if rate changes!)
bill1 = 1000 + (1000 * 0.18)
bill2 = 2500 + (2500 * 0.18)
bill3 = 4000 + (4000 * 0.18)
print(bill1, bill2, bill3)`,
  withFn: `# One reusable function (update 0.18 in ONE place!)
def add_gst(amount):
    return amount + (amount * 0.18)

print(add_gst(1000), add_gst(2500), add_gst(4000))`,
  realWorldExamples: [
    'Salary Calculation: calculate_net_salary(basic, bonus)',
    'Student Grade: get_grade(marks)',
    'Product Billing: item_total(price, qty)',
    'GST Calculation: compute_gst(amount, rate)',
    'Attendance %: attendance_pct(present, total_days)',
    'AI Response Formatting: clean_reply(raw_text)'
  ]
};

export const BUILTIN_FUNCTIONS_15 = [
  { fn: 'print()', def: 'Displays output to screen.', syn: 'print(*values)', params: 'Any values/variables', ret: 'None', ex: 'print("Alpha Fly")', out: 'Alpha Fly', app: 'Showing receipts & messages' },
  { fn: 'input()', def: 'Reads keyboard input as string.', syn: 'input(prompt)', params: 'Optional prompt text', ret: 'str', ex: 'name = input("Name: ")', out: 'Reads user text', app: 'Collecting student forms' },
  { fn: 'type()', def: 'Returns the data type of a value.', syn: 'type(obj)', params: 'Any object/variable', ret: 'type class', ex: 'print(type(25))', out: "<class 'int'>", app: 'Debugging input types' },
  { fn: 'int()', def: 'Converts text/float to integer.', syn: 'int(value)', params: 'Numeric string or number', ret: 'int', ex: 'print(int("42") + 8)', out: '50', app: 'Converting age/qty inputs' },
  { fn: 'float()', def: 'Converts text/int to decimal.', syn: 'float(value)', params: 'Number or numeric string', ret: 'float', ex: 'print(float("99.5"))', out: '99.5', app: 'Handling prices & marks' },
  { fn: 'str()', def: 'Converts any value to string.', syn: 'str(value)', params: 'Any value', ret: 'str', ex: 'print("Fee: " + str(500))', out: 'Fee: 500', app: 'Joining numbers with text' },
  { fn: 'bool()', def: 'Converts value to True or False.', syn: 'bool(value)', params: 'Any value', ret: 'bool', ex: 'print(bool(1), bool(""))', out: 'True False', app: 'Checking non-empty inputs' },
  { fn: 'len()', def: 'Returns count of items or characters.', syn: 'len(seq)', params: 'String or list', ret: 'int', ex: 'print(len("Python"))', out: '6', app: 'Checking batch size / password length' },
  { fn: 'sum()', def: 'Adds all numbers in a list.', syn: 'sum(iterable)', params: 'List/range of numbers', ret: 'number', ex: 'print(sum([80, 90, 70]))', out: '240', app: 'Quick total marks or sales' },
  { fn: 'min()', def: 'Finds the smallest value.', syn: 'min(iterable or a, b)', params: 'Numbers or list', ret: 'smallest item', ex: 'print(min(45, 19, 88))', out: '19', app: 'Finding lowest price or mark' },
  { fn: 'max()', def: 'Finds the largest value.', syn: 'max(iterable or a, b)', params: 'Numbers or list', ret: 'largest item', ex: 'print(max([82, 95, 68]))', out: '95', app: 'Finding top scorer in class' },
  { fn: 'round()', def: 'Rounds decimal to n digits.', syn: 'round(num, digits)', params: 'float, optional decimals', ret: 'int/float', ex: 'print(round(84.6667, 2))', out: '84.67', app: 'Formatting Rs. & percentage' },
  { fn: 'abs()', def: 'Returns positive absolute value.', syn: 'abs(num)', params: 'int or float', ret: 'non-negative number', ex: 'print(abs(-250))', out: '250', app: 'Measuring price difference' },
  { fn: 'pow()', def: 'Raises base to exponent power.', syn: 'pow(base, exp)', params: 'base, exponent', ret: 'number', ex: 'print(pow(2, 5))', out: '32', app: 'Compound interest calculations' },
  { fn: 'range()', def: 'Generates sequence of integers.', syn: 'range(start, stop, step)', params: 'start, stop, step ints', ret: 'range sequence', ex: 'print(sum(range(1, 6)))', out: '15', app: 'Driving for loops cleanly' }
];

export const UDF_BASIC_EXAMPLES = [
  {
    title: '1. Welcome Function (Prompt Signature Example)',
    code: `# Define the function using def
def greet_student():
    print("Welcome to Alpha Fly")

# Call the function to run it
greet_student()`,
    output: 'Welcome to Alpha Fly',
    notes: [
      'Line 2: "def" tells Python a new function named greet_student starts here, ending with (:).',
      'Line 3: 4 spaces indent the function body.',
      'Line 6: greet_student() executes the body and displays the welcome line.'
    ]
  },
  {
    title: '2. Addition & Multiplication Functions',
    code: `def add_numbers():
    print("Sum:", 15 + 25)

def multiply_numbers():
    print("Product:", 12 * 5)

add_numbers()
multiply_numbers()`,
    output: 'Sum: 40\nProduct: 60',
    notes: ['Each function encapsulates one clear math task and runs only when called.']
  },
  {
    title: '3. Student Intro, Course Info & Business Greeting',
    code: `def student_intro():
    print("Student: Divya | City: Madurai")

def course_info():
    print("Course: Generative AI & Agentic AI")

def business_greeting():
    print("Thank you for choosing Alpha Fly!")

student_intro()
course_info()
business_greeting()`,
    output: 'Student: Divya | City: Madurai\nCourse: Generative AI & Agentic AI\nThank you for choosing Alpha Fly!',
    notes: ['Function names follow snake_case rules (letters, underscores, no spaces, no keywords).']
  }
];

export const PARAM_ARG_EXAMPLES = [
  {
    title: 'Single Parameter Greeting',
    code: `def greet_student(name):
    print(f"Welcome {name} to Alpha Fly")

greet_student("Arun")
greet_student("Priya")`,
    output: 'Welcome Arun to Alpha Fly\nWelcome Priya to Alpha Fly'
  },
  {
    title: 'Product Price & Salary & Attendance Calculators',
    code: `def product_total(name, price, qty):
    print(f"{name}: Rs.{price * qty}")

def salary_calc(emp, basic, bonus):
    print(f"{emp} Salary: Rs.{basic + bonus}")

def attendance_calc(present, total_days):
    pct = round((present / total_days) * 100, 1)
    print(f"Attendance: {pct}%")

product_total("Mouse", 450, 2)
salary_calc("Kumar", 22000, 3000)
attendance_calc(26, 30)`,
    output: 'Mouse: Rs.900\nKumar Salary: Rs.25000\nAttendance: 86.7%'
  }
];

export const RETURN_STATEMENT_DATA = {
  mainExample: `def calculate_total(price, quantity):
    return price * quantity

total = calculate_total(500, 3)
print(total)`,
  mainOutput: '1500',
  multiReturnExample: `def bill_summary(price, qty):
    subtotal = price * qty
    gst = subtotal * 0.18
    return subtotal, gst, subtotal + gst

sub, tax, final_amt = bill_summary(1000, 2)
print(f"Sub: {sub} | GST: {tax} | Final: {final_amt}")`,
  multiReturnOutput: 'Sub: 2000 | GST: 360.0 | Final: 2360.0',
  noReturnExample: `def say_hi():
    print("Hi!")

res = say_hi()
print("Returned:", res)`,
  noReturnOutput: 'Hi!\nReturned: None',
  printVsReturnRows: [
    ['Purpose', 'Displays text to user on terminal screen', 'Sends calculated result back to the caller'],
    ['Reuse in Math', 'Cannot store or add result (returns None)', 'Result can be stored in a variable & reused'],
    ['Function Exit', 'Does not stop the function immediately', 'Exits the function immediately upon execution'],
    ['AI Pipelines', 'Used only for console logging', 'Essential so one function passes data to the next']
  ]
};

export const FOUR_FUNCTION_TYPES = [
  {
    type: '1. No Parameters & No Return',
    def: 'Takes no inputs and returns nothing—simply performs a fixed display action.',
    syntax: 'def show_banner():\n    print("=== Alpha Fly LMS ===")',
    flow: ['Call show_banner()', 'Print Banner', 'Return None'],
    code: 'def show_banner():\n    print("=== Alpha Fly Computer Education ===")\n\nshow_banner()',
    out: '=== Alpha Fly Computer Education ==='
  },
  {
    type: '2. With Parameters & No Return',
    def: 'Accepts inputs via parameters and prints directly without returning a value.',
    syntax: 'def show_fee(course, fee):\n    print(course, fee)',
    flow: ['Pass ("Python", 10000)', 'Format & Print', 'Return None'],
    code: 'def show_fee(course, fee):\n    print(f"{course} Fee: Rs.{fee}")\n\nshow_fee("Python for AI", 10000)',
    out: 'Python for AI Fee: Rs.10000'
  },
  {
    type: '3. No Parameters & With Return',
    def: 'Accepts no arguments, computes/returns a fixed or standard value back to caller.',
    syntax: 'def get_gst_rate():\n    return 0.18',
    flow: ['Call get_gst_rate()', 'Compute 0.18', 'Send 0.18 back'],
    code: 'def get_gst_rate():\n    return 0.18\n\nrate = get_gst_rate()\nprint("Standard GST:", rate * 100, "%")',
    out: 'Standard GST: 18.0 %'
  },
  {
    type: '4. With Parameters & With Return (Most Used)',
    def: 'Accepts input arguments, processes them, and returns a reusable answer.',
    syntax: 'def final_bill(amt, disc):\n    return amt - disc',
    flow: ['Pass (2000, 200)', 'Calculate 1800', 'Return 1800 to Caller'],
    code: 'def final_bill(amt, disc):\n    return amt - disc\n\npayable = final_bill(2000, 200)\nprint("Payable: Rs.", payable)',
    out: 'Payable: Rs. 1800'
  }
];

export const DEFAULT_AND_KEYWORD_DATA = {
  defaultEx: `def course_details(name, duration="3 Months"):
    print(name, duration)

course_details("Python")
course_details("Generative AI", "50 Days")`,
  defaultOut: 'Python 3 Months\nGenerative AI 50 Days',
  discountEx: `def apply_discount(amount, disc_pct=10):
    return amount - (amount * disc_pct / 100)

print("Default 10%:", apply_discount(1000))
print("Festival 20%:", apply_discount(1000, 20))`,
  discountOut: 'Default 10%: 900.0\nFestival 20%: 800.0',
  keywordEx: `def register_student(name, course, fee):
    print(f"Student: {name} | Course: {course} | Fee: Rs.{fee}")

# Positional order matters:
register_student("Arun", "Python", 10000)

# Keyword arguments can be passed in ANY order safely!
register_student(fee=15000, name="Sneha", course="GenAI")`,
  keywordOut: 'Student: Arun | Course: Python | Fee: Rs.10000\nStudent: Sneha | Course: GenAI | Fee: Rs.15000',
  posVsKeyRows: [
    ['Order Rule', 'Must strictly match parameter order', 'Can be passed in any order using param=value'],
    ['Readability', 'Harder to guess what (1000, 10, True) means', 'Self-documenting: (price=1000, tax=10, vip=True)'],
    ['Rule', 'Must come BEFORE keyword arguments if mixed', 'Placed after any positional arguments']
  ]
};

export const VARIABLE_SCOPE_DATA = {
  correctExample: `institute = "Alpha Fly"   # Global variable (visible everywhere)

def show_batch():
    batch = "Morning Batch"   # Local variable (exists ONLY inside show_batch)
    print(institute, "-", batch)

show_batch()
print("Outside:", institute)`,
  correctOutput: 'Alpha Fly - Morning Batch\nOutside: Alpha Fly',
  wrongExample: `def make_score():
    marks = 95    # Local to make_score()

make_score()
print(marks)      # ERROR! marks does not exist outside make_score()`,
  globalKeywordExample: `counter = 0

def add_student():
    global counter
    counter += 1

add_student()
add_student()
print("Total Students:", counter)`,
  globalKeywordOutput: 'Total Students: 2',
  riskNote: 'Avoid overusing the "global" keyword! Passing parameters and returning values keeps functions predictable and bug-free.'
};

export const ARGS_KWARGS_LAMBDA_DATA = {
  argsExample: `# *args collects any number of positional arguments into a tuple (like a read-only list)
def add_all(*numbers):
    return sum(numbers)

print("2 nums:", add_all(10, 20))
print("4 product prices:", add_all(250, 499, 120, 850))`,
  argsOutput: '2 nums: 30\n4 product prices: 1719',
  kwargsExample: `# **kwargs collects flexible keyword=value pairs into a dictionary {key: value}
def student_profile(**details):
    for key in details:
        print(f"{key}: {details[key]}")

student_profile(name="Karthik", course="GenAI", city="Theni")`,
  kwargsOutput: 'name: Karthik\ncourse: GenAI\ncity: Theni',
  lambdaExample: `# lambda creates a short one-line anonymous function: lambda params: expression
square = lambda x: x * x
discount_price = lambda price, pct: price - (price * pct / 100)
c_to_f = lambda c: (c * 9 / 5) + 32

print("Square of 6:", square(6))
print("After 15% off Rs.2000:", discount_price(2000, 15))
print("35C in F:", c_to_f(35))`,
  lambdaOutput: 'Square of 6: 36\nAfter 15% off Rs.2000: 1700.0\n35C in F: 95.0',
  lambdaLimitNote: 'Lambdas are limited to ONE single expression (no loops or multi-line if blocks inside). Use def for anything multi-step.'
};

export const NESTED_AND_AI_FUNCTIONS = {
  compositionExample: `def calc_subtotal(price, qty):
    return price * qty

def calc_gst(amount):
    return amount * 0.18

def final_invoice(item, price, qty):
    sub = calc_subtotal(price, qty)
    tax = calc_gst(sub)
    print(f"Item: {item} | Sub: Rs.{sub} | GST: Rs.{tax} | Total: Rs.{sub + tax}")

final_invoice("Keyboard", 600, 3)`,
  compositionOutput: 'Item: Keyboard | Sub: Rs.1800 | GST: Rs.324.0 | Total: Rs.2124.0',
  aiPipelineExample: `# Preparation for AI Pipelines (Rule-Based Helper Functions, Not Trained ML Models)
def clean_text(raw):
    return raw.strip()

def validate_prompt(text):
    return len(text) >= 5

def build_prompt(user, topic):
    return f"Act as a tutor for {user}. Explain {topic} simply."

def run_pipeline(user, raw_topic):
    cleaned = clean_text(raw_topic)
    if validate_prompt(cleaned):
        prompt = build_prompt(user, cleaned)
        print("Ready Prompt ->", prompt)
    else:
        print("Invalid topic: Enter at least 5 characters.")

run_pipeline("Meena", "  Python Functions  ")`,
  aiPipelineOutput: 'Ready Prompt -> Act as a tutor for Meena. Explain Python Functions simply.'
};

export const DAY6_BEGINNER_ERRORS = [
  {
    title: '1. Missing def Keyword or Colon (:)',
    wrong: 'greet()\n    print("Hi")',
    why: 'Defining a function requires "def name():" with both def and a closing colon (:).',
    fixed: 'def greet():\n    print("Hi")\ngreet()',
    output: 'Hi'
  },
  {
    title: '2. Forgetting return (Getting None)',
    wrong: 'def add(a, b):\n    c = a + b\nprint(add(5, 3))',
    why: 'Without "return c", Python returns None automatically!',
    fixed: 'def add(a, b):\n    return a + b\nprint(add(5, 3))',
    output: '8'
  },
  {
    title: '3. Incorrect Argument Count (TypeError)',
    wrong: 'def welcome(name, course):\n    print(name, course)\nwelcome("Arun")',
    why: 'Function expects 2 arguments, but only 1 was provided.',
    fixed: 'def welcome(name, course="GenAI"):\n    print(name, course)\nwelcome("Arun")',
    output: 'Arun GenAI'
  },
  {
    title: '4. Variable Scope Error (NameError)',
    wrong: 'def calc():\n    tax = 180\ncalc()\nprint(tax)',
    why: 'tax is a local variable inside calc() and cannot be read outside.',
    fixed: 'def calc():\n    return 180\ntax = calc()\nprint(tax)',
    output: '180'
  },
  {
    title: '5. Wrong Default Parameter Ordering (SyntaxError)',
    wrong: 'def bill(disc=10, price):\n    return price - disc',
    why: 'Non-default parameters (price) MUST always come BEFORE default parameters (disc=10).',
    fixed: 'def bill(price, disc=10):\n    return price - disc\nprint(bill(500))',
    output: '490'
  },
  {
    title: '6. Incorrect Indentation Inside def (IndentationError)',
    wrong: 'def show():\nprint("Inside function")',
    why: 'Lines inside a function body MUST be indented by 4 spaces after the colon (:).',
    fixed: 'def show():\n    print("Inside function")\nshow()',
    output: 'Inside function'
  },
  {
    title: '7. Calling an Undefined Function (NameError)',
    wrong: 'print_receipt()',
    why: 'You tried to call print_receipt() before defining it with def, or misspelled its name.',
    fixed: 'def print_receipt():\n    print("Receipt Ready")\nprint_receipt()',
    output: 'Receipt Ready'
  },
  {
    title: '8. NameError from Misspelled Parameter Inside Body',
    wrong: 'def greet(student_name):\n    print("Hi", studnt_name)',
    why: 'studnt_name is spelled differently from the parameter student_name.',
    fixed: 'def greet(student_name):\n    print("Hi", student_name)\ngreet("Kavya")',
    output: 'Hi Kavya'
  },
  {
    title: '9. TypeError Passing Wrong Type to Function',
    wrong: 'def double_fee(fee):\n    return fee * 2\n# Passing string when math expects number\nprint(double_fee("1000") + 500)',
    why: '"1000" * 2 gives "10001000" (string), and "10001000" + 500 raises TypeError.',
    fixed: 'def double_fee(fee):\n    return fee * 2\nprint(double_fee(1000) + 500)',
    output: '2500'
  },
  {
    title: '10. Wrong Positional Argument Order at Call',
    wrong: 'def register(name, age):\n    print(f"{name} is {age} yrs")\nregister(21, "Arun")',
    why: 'Positional arguments bind in order, putting 21 as name and "Arun" as age!',
    fixed: 'def register(name, age):\n    print(f"{name} is {age} yrs")\nregister(age=21, name="Arun")',
    output: 'Arun is 21 yrs'
  }
];
