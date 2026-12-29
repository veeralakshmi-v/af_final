export const DAY3_SANDBOX_EXERCISES = [
  {
    id: 'ex_hello',
    name: 'Exercise 1: First Output & Comments',
    goal: 'Print two welcome lines and verify how # comments are ignored.',
    defaultInput: 'Arun,21',
    code: `# Day 3 - First Python Output
print("Hello, World!")
print("Welcome to Alpha Fly")
print("Generative AI and Agentic AI")`,
    expectedOutput: `Hello, World!
Welcome to Alpha Fly
Generative AI and Agentic AI`
  },
  {
    id: 'ex_vars',
    name: 'Exercise 2: Variables & type()',
    goal: 'Store student details across str, int, float, bool and check their types.',
    defaultInput: 'Priya,20',
    code: `name = "Priya"
age = 20
percentage = 85.5
is_student = True

print(name, age, percentage, is_student)
print(type(name))
print(type(age))
print(type(percentage))
print(type(is_student))`,
    expectedOutput: `Priya 20 85.5 True
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>`
  },
  {
    id: 'ex_input_fstring',
    name: 'Exercise 3: input() + int() + f-string',
    goal: 'Use the simulated input values below, convert age with int(), and print a clean f-string.',
    defaultInput: 'Kumar,22',
    code: `# Simulated inputs come from the input boxes below
name = input("Enter your name: ")
age = int(input("Enter your age: "))

print(f"Welcome {name} to the Agentic AI course.")
print(f"Next year you will be {age + 1} years old.")`,
    expectedOutput: `Welcome Kumar to the Agentic AI course.
Next year you will be 23 years old.`
  },
  {
    id: 'ex_billing',
    name: 'Exercise 4: Simple Shop Bill',
    goal: 'Multiply price and quantity using basic arithmetic and show total.',
    defaultInput: 'Notebook,3',
    code: `product_name = "Wireless Mouse"
unit_price = 450.0
quantity = 3
total_amount = unit_price * quantity

print(f"Product: {product_name}")
print(f"Qty: {quantity} x Rs.{unit_price}")
print(f"Total Amount: Rs.{total_amount}")`,
    expectedOutput: `Product: Wireless Mouse
Qty: 3 x Rs.450.0
Total Amount: Rs.1350.0`
  }
];

export const DAY3_PRACTICALS = [
  {
    id: 'p1',
    num: 1,
    title: 'Practical 1: Python Environment Setup',
    duration: '20 mins',
    software: 'Python 3 Installer, Visual Studio Code, VS Code Python Extension',
    objective: 'Install Python and VS Code properly, add Python to PATH, verify installation, and execute your first Python file.',
    problem: 'Set up your computer so you can write, save, and run Python scripts cleanly from VS Code’s Integrated Terminal.',
    steps: [
      'Download Python 3 from https://www.python.org/downloads/.',
      'During installation on Windows, CHECK "Add python.exe to PATH" and click Install Now.',
      'Open Command Prompt and run python --version (or py --version) to confirm.',
      'Install Visual Studio Code from https://code.visualstudio.com/ and add the "Python" extension by Microsoft.',
      'Create a folder named python_day3, create hello.py inside it, type the code below, press Ctrl+S, and run python hello.py in Terminal (Ctrl+`).'
    ],
    sampleInput: '(No user input required)',
    expectedOutput: `Hello, World!\nWelcome to Alpha Fly\nGenerative AI and Agentic AI`,
    hints: 'If "python --version" is not recognized on Windows, test "py --version" or re-run the installer to check PATH.',
    studentTask: 'Run hello.py successfully and verify your Python version appears in terminal.',
    solutionCode: `# hello.py - First Python Setup Verification
print("Hello, World!")
print("Welcome to Alpha Fly")
print("Generative AI and Agentic AI")`
  },
  {
    id: 'p2',
    num: 2,
    title: 'Practical 2: Student Introduction Program',
    duration: '15 mins',
    software: 'VS Code + Python 3',
    objective: 'Use input(), int(), variables, and f-strings to accept and display student registration info.',
    problem: 'Write a program student_intro.py that accepts student name, age, qualification, course name, and location, then prints a neat introduction summary.',
    steps: [
      'Create a new file named student_intro.py.',
      'Use input() for name, qualification, course_name, and location.',
      'Use int(input(...)) for age so it is stored as an integer.',
      'Display all 5 details neatly using print() and f-strings.',
      'Save (Ctrl+S) and run python student_intro.py.'
    ],
    sampleInput: `Name: Divya\nAge: 21\nQualification: B.Com\nCourse: Generative AI & Agentic AI\nLocation: Theni`,
    expectedOutput: `--- Student Introduction ---\nName          : Divya\nAge           : 21\nQualification : B.Com\nCourse        : Generative AI & Agentic AI\nLocation      : Theni`,
    hints: 'Wrap input() inside int(...) only for whole numbers like age, not for text fields.',
    studentTask: 'Run the script with your own real details and verify clean spacing in output.',
    solutionCode: `# student_intro.py
student_name = input("Enter student name: ")
age = int(input("Enter age: "))
qualification = input("Enter qualification: ")
course_name = input("Enter course name: ")
location = input("Enter location: ")

print("--- Student Introduction ---")
print(f"Name          : {student_name}")
print(f"Age           : {age}")
print(f"Qualification : {qualification}")
print(f"Course        : {course_name}")
print(f"Location      : {location}")`
  },
  {
    id: 'p3',
    num: 3,
    title: 'Practical 3: Variable and Data Type Practice',
    duration: '15 mins',
    software: 'VS Code + Python 3',
    objective: 'Choose appropriate data types (str, float, int, bool) and inspect each variable with type().',
    problem: 'Create variables for an inventory product (product name, price, quantity, availability, discount percentage) and display both values and their Python data types.',
    steps: [
      'Create product_types.py.',
      'Assign realistic values: string for name, float for price & discount, int for quantity, bool for availability.',
      'Print each variable alongside type(variable).',
      'Observe the <class ...> output in terminal.'
    ],
    sampleInput: '(Pre-assigned variables in code)',
    expectedOutput: `Product: USB Keyboard -> <class 'str'>\nPrice: 699.5 -> <class 'float'>\nQuantity: 12 -> <class 'int'>\nAvailable: True -> <class 'bool'>\nDiscount %: 10.5 -> <class 'float'>`,
    hints: 'Remember: True must start with capital T and have NO quotes around it.',
    studentTask: 'Modify the product to a Laptop Stand and confirm type() prints str, float, int, bool, float.',
    solutionCode: `# product_types.py
product_name = "USB Keyboard"
product_price = 699.50
quantity = 12
is_available = True
discount_percent = 10.5

print(f"Product: {product_name} -> {type(product_name)}")
print(f"Price: {product_price} -> {type(product_price)}")
print(f"Quantity: {quantity} -> {type(quantity)}")
print(f"Available: {is_available} -> {type(is_available)}")
print(f"Discount %: {discount_percent} -> {type(discount_percent)}")`
  },
  {
    id: 'p4',
    num: 4,
    title: 'Practical 4: Employee Information System',
    duration: '20 mins',
    software: 'VS Code + Python 3',
    objective: 'Combine string inputs, numeric inputs, and boolean conversion/input cleanly.',
    problem: 'Create employee_info.py to accept employee name, employee ID, department, monthly salary, and working status, then display a formatted HR card.',
    steps: [
      'Create employee_info.py.',
      'Accept emp_name, emp_id, and department as strings using input().',
      'Accept salary using float(input(...)).',
      'Accept working status (e.g., Active / On Leave) using input().',
      'Print a clean HR Employee Card using f-strings.'
    ],
    sampleInput: `Name: Vignesh\nID: AF-108\nDepartment: AI Training\nSalary: 32500\nStatus: Active`,
    expectedOutput: `=== Alpha Fly Employee Card ===\nID         : AF-108\nName       : Vignesh\nDepartment : AI Training\nSalary     : Rs.32500.0\nStatus     : Active`,
    hints: 'Employee IDs like "AF-108" contain letters and hyphens, so keep emp_id as a string (input()).',
    studentTask: 'Run employee_info.py for two sample employees.',
    solutionCode: `# employee_info.py
emp_name = input("Enter employee name: ")
emp_id = input("Enter employee ID: ")
department = input("Enter department: ")
salary = float(input("Enter monthly salary: "))
working_status = input("Enter working status (Active/Inactive): ")

print("=== Alpha Fly Employee Card ===")
print(f"ID         : {emp_id}")
print(f"Name       : {emp_name}")
print(f"Department : {department}")
print(f"Salary     : Rs.{salary}")
print(f"Status     : {working_status}")`
  },
  {
    id: 'p5',
    num: 5,
    title: 'Practical 5: Simple Billing Calculator',
    duration: '20 mins',
    software: 'VS Code + Python 3',
    objective: 'Convert user inputs into numbers and compute total billing amount using multiplication.',
    problem: 'Create simple_bill.py to accept product name, unit price, and quantity, then calculate and display the total amount using basic arithmetic only (no if/else).',
    steps: [
      'Create simple_bill.py.',
      'Read product_name with input().',
      'Read unit_price with float(input(...)) and quantity with int(input(...)).',
      'Calculate total_amount = unit_price * quantity.',
      'Print a clear receipt showing item, rate, quantity, and total amount in Rs.'
    ],
    sampleInput: `Product: SSD 512GB\nUnit Price: 3200\nQuantity: 2`,
    expectedOutput: `--- Alpha Fly Shop Receipt ---\nItem         : SSD 512GB\nUnit Price   : Rs.3200.0\nQuantity     : 2\nTotal Amount : Rs.6400.0`,
    hints: 'If you forget float() or int(), Python cannot multiply two strings and will raise TypeError.',
    studentTask: 'Test with decimal unit price (e.g., 149.50) and quantity 4.',
    solutionCode: `# simple_bill.py
product_name = input("Enter product name: ")
unit_price = float(input("Enter unit price (Rs): "))
quantity = int(input("Enter quantity: "))

total_amount = unit_price * quantity

print("--- Alpha Fly Shop Receipt ---")
print(f"Item         : {product_name}")
print(f"Unit Price   : Rs.{unit_price}")
print(f"Quantity     : {quantity}")
print(f"Total Amount : Rs.{total_amount}")`
  },
  {
    id: 'p6',
    num: 6,
    title: 'Practical 6: AI Assistant Profile Generator',
    duration: '15 mins',
    software: 'VS Code + Python 3',
    objective: 'Collect structured metadata for an AI assistant profile and format the output neatly.',
    problem: 'Create ai_profile.py that collects assistant name, assistant purpose, supported language, model name, and availability status, and prints a formatted profile.',
    steps: [
      'Create ai_profile.py.',
      'Use 5 input() calls for the 5 assistant attributes.',
      'Use f-strings to format a crisp summary block.',
      'Test with your own custom study or shop assistant idea.'
    ],
    sampleInput: `Name: VidyaBot\nPurpose: Student Doubt Solver\nLanguage: English & Tamil\nModel: Gemini 2.5 Flash\nAvailability: 24x7 Online`,
    expectedOutput: `*** AI Assistant Profile ***\nAssistant : VidyaBot\nPurpose   : Student Doubt Solver\nLanguages : English & Tamil\nModel     : Gemini 2.5 Flash\nStatus    : 24x7 Online`,
    hints: 'Use descriptive variable names like assistant_name and supported_language (snake_case).',
    studentTask: 'Create a second profile for a Tamil bakery order assistant.',
    solutionCode: `# ai_profile.py
assistant_name = input("Assistant name: ")
purpose = input("Assistant purpose: ")
language = input("Supported language: ")
model_name = input("Model name: ")
availability = input("Availability status: ")

print("*** AI Assistant Profile ***")
print(f"Assistant : {assistant_name}")
print(f"Purpose   : {purpose}")
print(f"Languages : {language}")
print(f"Model     : {model_name}")
print(f"Status    : {availability}")`
  },
  {
    id: 'p7',
    num: 7,
    title: 'Practical 7: Debugging Practice (5 Buggy Programs)',
    duration: '15 mins',
    software: 'VS Code + Python 3',
    objective: 'Identify and fix 5 classic beginner Python errors (SyntaxError, NameError, TypeError, ValueError, IndentationError).',
    problem: 'Each of the 5 small programs below fails to run or gives the wrong answer. Spot the bug, fix it, and run all 5 cleanly.',
    steps: [
      'Read all 5 buggy snippets carefully.',
      'Identify whether each bug is missing quotes, wrong variable case, missing int(), indentation, or string+int TypeError.',
      'Type the corrected versions into debug_practice.py and verify output.'
    ],
    sampleInput: `# Bug 1: print("Welcome to Python)\n# Bug 2: name = "Siva" -> print(Name)\n# Bug 3: age = 19 -> print("Age: " + age)\n# Bug 4: x = input("Num1: ") + input("Num2: ") -> "5" + "3" = "53"\n# Bug 5:   print("Indented wrong!")`,
    expectedOutput: `1) Welcome to Python\n2) Siva\n3) Age: 19\n4) Sum: 8\n5) Fixed Indentation!`,
    hints: 'Check quotes, matching variable casing, int(input()), str() or f-strings, and zero leading spaces.',
    studentTask: 'Fix all 5 bugs before opening the solution below.',
    solutionCode: `# Fixed Program 1 (Added closing quote)
print("Welcome to Python")

# Fixed Program 2 (Matched lowercase variable name)
name = "Siva"
print(name)

# Fixed Program 3 (Used f-string instead of str + int)
age = 19
print(f"Age: {age}")

# Fixed Program 4 (Wrapped input() with int() before adding)
num1 = int(input("Num1: "))
num2 = int(input("Num2: "))
print("Sum:", num1 + num2)

# Fixed Program 5 (Removed extra leading spaces)
print("Fixed Indentation!")`
  }
];

export const DAY3_DESCRIPTIVE_QUESTIONS = [
  'What is programming, and why do we need a programming language to talk to computers?',
  'Explain what an Interpreter does when running a Python program.',
  'Who created Python, when was it released, and why is it named Python?',
  'List five reasons why Python is the #1 choice for Generative AI and Agentic AI.',
  'What happens if you forget to check "Add python.exe to PATH" during Windows installation? Explain the difference between python --version and py --version.',
  'What is a variable in Python? Write four variable naming rules with valid and invalid examples.',
  'Explain the difference between int, float, str, bool, and NoneType with one Indian business example each.',
  'Why does input() always return a string, and how do you safely take a numeric fee or price from a user?',
  'Compare string concatenation (+) and f-strings (f"...") with a clean code example.',
  'Explain SyntaxError, NameError, TypeError, ValueError, and IndentationError in simple words.'
];

export const DAY3_CODING_EXERCISES = [
  {
    num: 1,
    title: 'Print Student Information',
    task: 'Store and print your full name, course name, batch timing, and city on separate lines.',
    sampleInput: '(Pre-assigned variables)',
    expectedOutput: 'Name: Meena\nCourse: Generative AI & Agentic AI\nBatch: Morning\nCity: Madurai',
    solution: `name = "Meena"\ncourse = "Generative AI & Agentic AI"\nbatch = "Morning"\ncity = "Madurai"\nprint("Name:", name)\nprint("Course:", course)\nprint("Batch:", batch)\nprint("City:", city)`
  },
  {
    num: 2,
    title: 'Store Product Details',
    task: 'Create variables for product name (str), price (float), stock count (int), and in_stock (bool), then print all four.',
    sampleInput: '(Pre-assigned variables)',
    expectedOutput: 'Bluetooth Speaker | Rs.1499.0 | Stock: 18 | Available: True',
    solution: `product = "Bluetooth Speaker"\nprice = 1499.0\nstock = 18\nin_stock = True\nprint(f"{product} | Rs.{price} | Stock: {stock} | Available: {in_stock}")`
  },
  {
    num: 3,
    title: 'Calculate the Sum of Two Numbers',
    task: 'Accept two whole numbers using int(input()) and print their sum.',
    sampleInput: 'First: 25, Second: 17',
    expectedOutput: 'Sum: 42',
    solution: `a = int(input("Enter first number: "))\nb = int(input("Enter second number: "))\nprint("Sum:", a + b)`
  },
  {
    num: 4,
    title: 'Calculate Area of a Rectangle',
    task: 'Accept length and width as floats and calculate area = length * width.',
    sampleInput: 'Length: 12.5, Width: 4',
    expectedOutput: 'Area of Rectangle: 50.0',
    solution: `length = float(input("Enter length: "))\nwidth = float(input("Enter width: "))\narea = length * width\nprint("Area of Rectangle:", area)`
  },
  {
    num: 5,
    title: 'Convert Celsius to Fahrenheit',
    task: 'Accept temperature in Celsius and convert using formula: F = (C * 9 / 5) + 32.',
    sampleInput: 'Celsius: 30',
    expectedOutput: 'Fahrenheit: 86.0',
    solution: `celsius = float(input("Enter temperature in Celsius: "))\nfahrenheit = (celsius * 9 / 5) + 32\nprint("Fahrenheit:", fahrenheit)`
  },
  {
    num: 6,
    title: 'Calculate Monthly Salary',
    task: 'Accept daily wage (float) and working days (int) to compute and print monthly salary.',
    sampleInput: 'Daily Wage: 850, Days: 26',
    expectedOutput: 'Monthly Salary: Rs.22100.0',
    solution: `daily_wage = float(input("Enter daily wage: "))\ndays = int(input("Enter working days: "))\nsalary = daily_wage * days\nprint(f"Monthly Salary: Rs.{salary}")`
  },
  {
    num: 7,
    title: 'Calculate Total Shopping Bill',
    task: 'Accept prices of 3 grocery items (floats) and print the total bill amount.',
    sampleInput: 'Item 1: 120, Item 2: 85.5, Item 3: 44.5',
    expectedOutput: 'Total Shopping Bill: Rs.250.0',
    solution: `p1 = float(input("Item 1 price: "))\np2 = float(input("Item 2 price: "))\np3 = float(input("Item 3 price: "))\ntotal = p1 + p2 + p3\nprint(f"Total Shopping Bill: Rs.{total}")`
  },
  {
    num: 8,
    title: 'Convert Kilometres to Metres',
    task: 'Accept distance in kilometres and convert to metres (1 km = 1000 m).',
    sampleInput: 'Kilometres: 4.5',
    expectedOutput: '4.5 km = 4500.0 metres',
    solution: `km = float(input("Enter distance in km: "))\nmetres = km * 1000\nprint(f"{km} km = {metres} metres")`
  },
  {
    num: 9,
    title: 'Display Different Python Data Types',
    task: 'Create 5 variables covering int, float, str, bool, and None, then print each value and its type().',
    sampleInput: '(Pre-assigned variables)',
    expectedOutput: "10 <class 'int'> | 5.5 <class 'float'> | AI <class 'str'> | True <class 'bool'> | None <class 'NoneType'>",
    solution: `a = 10\nb = 5.5\nc = "AI"\nd = True\ne = None\nprint(a, type(a))\nprint(b, type(b))\nprint(c, type(c))\nprint(d, type(d))\nprint(e, type(e))`
  },
  {
    num: 10,
    title: 'Generate a Formatted Student ID Profile',
    task: 'Accept student name, roll number, course, and contact number, and print an ID badge card.',
    sampleInput: 'Name: Ravi, Roll: AF2026, Course: Python for AI, Phone: 9876543210',
    expectedOutput: '=== ALPHA FLY ID CARD ===\nName: Ravi (AF2026)\nCourse: Python for AI\nPhone: 9876543210',
    solution: `name = input("Name: ")\nroll = input("Roll No: ")\ncourse = input("Course: ")\nphone = input("Phone: ")\nprint("=== ALPHA FLY ID CARD ===")\nprint(f"Name: {name} ({roll})")\nprint(f"Course: {course}")\nprint(f"Phone: {phone}")`
  }
];

export const DAY3_MINI_PROJECT = {
  title: 'Student Registration System',
  subtitle: 'Build an end-to-end console registration form using variables, data types, input(), type conversion, and f-strings.',
  fields: [
    'Student name (str)',
    'Student ID (str)',
    'Age (int)',
    'Qualification (str)',
    'Course name (str)',
    'Course fee (float)',
    'Admission date (str)',
    'Contact number (str)'
  ],
  deliverables: [
    'Clean Python source code saved as student_registration.py',
    'Sample input values tested during execution',
    'Expected formatted registration summary output',
    'Short explanation of variables and data types chosen',
    'Screenshot of successful run in VS Code Terminal'
  ],
  rubric: [
    { criterion: 'Variable Usage & Naming Rules', weight: '20%' },
    { criterion: 'Appropriate Data Types (str, int, float)', weight: '20%' },
    { criterion: 'User Input Handling (input + conversion)', weight: '20%' },
    { criterion: 'Output Formatting (f-strings)', weight: '20%' },
    { criterion: 'Code Readability & Comments', weight: '10%' },
    { criterion: 'Presentation & Execution Screenshot', weight: '10%' }
  ],
  sampleInput: `Student Name: Harish Kumar\nStudent ID: AF-AI-042\nAge: 21\nQualification: B.Sc Computer Science\nCourse Name: Generative AI & Agentic AI Certification\nCourse Fee: 15000\nAdmission Date: 28-12-2026\nContact Number: 9842101234`,
  expectedOutput: `==========================================\n  ALPHA FLY COMPUTER EDUCATION - ADMISSION\n==========================================\nStudent ID     : AF-AI-042\nStudent Name   : Harish Kumar\nAge            : 21 years\nQualification  : B.Sc Computer Science\nCourse Name    : Generative AI & Agentic AI Certification\nCourse Fee     : Rs.15000.0\nAdmission Date : 28-12-2026\nContact Number : 9842101234\nStatus         : Registered Successfully\n==========================================`,
  referenceCode: `# Mini Project: Student Registration System (Reference Solution)
# Alpha Fly Computer Education - Day 3

print("Enter New Student Registration Details:")
student_name = input("Student Name: ")
student_id = input("Student ID: ")
age = int(input("Age: "))
qualification = input("Qualification: ")
course_name = input("Course Name: ")
course_fee = float(input("Course Fee (Rs): "))
admission_date = input("Admission Date (DD-MM-YYYY): ")
contact_number = input("Contact Number: ")

print("==========================================")
print("  ALPHA FLY COMPUTER EDUCATION - ADMISSION")
print("==========================================")
print(f"Student ID     : {student_id}")
print(f"Student Name   : {student_name}")
print(f"Age            : {age} years")
print(f"Qualification  : {qualification}")
print(f"Course Name    : {course_name}")
print(f"Course Fee     : Rs.{course_fee}")
print(f"Admission Date : {admission_date}")
print(f"Contact Number : {contact_number}")
print("Status         : Registered Successfully")
print("==========================================")`,
  explanation: 'String fields (name, ID, phone, date) stay as str because we do not do arithmetic on them. Age uses int() because it is a whole number, and course_fee uses float() so decimals/paisa work accurately.'
};

export const DAY3_INTERVIEW_QA = [
  {
    q: '1. What is Python?',
    a: 'Python is a high-level, interpreted programming language created by Guido van Rossum (1991). It is famous for its clean English-like readability and wide use in AI, data science, and automation.'
  },
  {
    q: '2. Why is Python used in Artificial Intelligence and Generative AI?',
    a: 'Because Python is simple to prototype, offers official SDKs for OpenAI, Gemini, and Claude, and powers top AI frameworks like PyTorch, TensorFlow, LangChain, and Pandas.'
  },
  {
    q: '3. What is a variable?',
    a: 'A variable is a named container in computer memory used to store data (such as a student name, age, or price) so you can reuse or update it later in your program.'
  },
  {
    q: '4. What is a data type?',
    a: 'A data type classifies what kind of value a variable holds—for example whole numbers (int), decimals (float), text (str), True/False flags (bool), or empty (NoneType).'
  },
  {
    q: '5. What is dynamic typing in Python?',
    a: 'Dynamic typing means you do not have to declare the data type manually (no need to write "int age = 20"). Python automatically decides the type from the value you assign (age = 20).'
  },
  {
    q: '6. What is the print() function?',
    a: 'print() is a built-in Python function that displays text, numbers, variables, or calculation results on the terminal screen.'
  },
  {
    q: '7. What is the input() function?',
    a: 'input() pauses the program, shows a prompt message, waits for the user to type something and press Enter, and always returns the typed value as a string (str).'
  },
  {
    q: '8. What is type conversion (type casting)?',
    a: 'Type conversion means changing a value from one data type to another—for example using int("25") to turn text into a whole number or str(25) to turn a number into text.'
  },
  {
    q: '9. What is the difference between int and float?',
    a: 'int stores whole numbers without decimals (like 15, -3, 15000), while float stores numbers with a decimal point (like 85.5, 18.0, 0.7).'
  },
  {
    q: '10. What are the key variable naming rules in Python?',
    a: 'Start with a letter or underscore (_), use only letters/digits/underscores, no spaces or special symbols like -, avoid Python keywords (like class or True), and remember names are case-sensitive.'
  }
];

export const DAY3_GLOSSARY = [
  { term: 'Programming', def: 'Writing clear step-by-step instructions for a computer to perform a task.' },
  { term: 'Python', def: 'A popular, readable, interpreted programming language used heavily in AI and automation.' },
  { term: 'Source Code', def: 'Human-readable program text saved inside a .py file before running.' },
  { term: 'Syntax', def: 'The grammar rules (quotes, spelling, parentheses, indentation) that Python requires.' },
  { term: 'Variable', def: 'A named label in memory that stores a value for later use.' },
  { term: 'Data Type', def: 'The category of a value, such as int, float, str, bool, or NoneType.' },
  { term: 'Integer (int)', def: 'Any whole number without a decimal point (e.g., 21, -5, 0).' },
  { term: 'Float', def: 'A number containing a decimal point (e.g., 85.5, 3.14).' },
  { term: 'String (str)', def: 'Text enclosed inside single or double quotation marks.' },
  { term: 'Boolean (bool)', def: 'Logical value representing either True or False.' },
  { term: 'Input', def: 'Data entered into a program by a user via keyboard using input().' },
  { term: 'Output', def: 'Result displayed back to the user on screen using print().' },
  { term: 'Function', def: 'A named reusable action in Python like print(), input(), type(), or int().' },
  { term: 'Type Conversion', def: 'Changing data from one type to another using int(), float(), str(), or bool().' },
  { term: 'Interpreter', def: 'The Python program that reads and executes your source code line by line.' }
];

export const DAY3_MCQS = [
  {
    q: 'Who created the Python programming language?',
    opts: ['Dennis Ritchie', 'Guido van Rossum', 'James Gosling', 'Elon Musk'],
    ans: 1,
    exp: 'Guido van Rossum created Python in the late 1980s and released it in 1991.'
  },
  {
    q: 'What is the standard file extension for Python source code files?',
    opts: ['.pt', '.pyt', '.py', '.python'],
    ans: 2,
    exp: 'Every Python source file ends with .py (for example hello.py).'
  },
  {
    q: 'Which checkbox MUST be ticked during Windows Python installation so the terminal recognizes python?',
    opts: ['Install for Linux only', 'Add python.exe to PATH', 'Disable IDLE', 'Hide Extensions'],
    ans: 1,
    exp: 'Checking "Add python.exe to PATH" allows Command Prompt and VS Code Terminal to run python directly.'
  },
  {
    q: 'Which symbol starts a single-line comment in Python?',
    opts: ['//', '/*', '#', '<!--'],
    ans: 2,
    exp: 'Python ignores everything on a line after #.'
  },
  {
    q: 'Which function displays output onto the screen?',
    opts: ['echo()', 'display()', 'show()', 'print()'],
    ans: 3,
    exp: 'print() is Python’s built-in output function.'
  },
  {
    q: 'Which of the following is a VALID Python variable name?',
    opts: ['2student', 'student-name', 'student_age', 'first name'],
    ans: 2,
    exp: 'student_age uses only letters and an underscore. Spaces, hyphens, and leading digits are invalid.'
  },
  {
    q: 'What is the output of print(type(85.5))?',
    opts: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"],
    ans: 1,
    exp: 'Any number written with a decimal point like 85.5 is a float.'
  },
  {
    q: 'What data type does input() ALWAYS return before conversion?',
    opts: ['int', 'float', 'bool', 'str'],
    ans: 3,
    exp: 'input() always returns a string (str), even when the user types digits.'
  },
  {
    q: 'What happens when a user enters 10 and 20 for: a = input(); b = input(); print(a + b)?',
    opts: ['30', '1020', '200', 'SyntaxError'],
    ans: 1,
    exp: 'Because both are strings, + concatenates "10" and "20" into "1020". Use int(input()) for math.'
  },
  {
    q: 'Which value is a valid Boolean in Python?',
    opts: ['true', '"True"', 'True', 'TRUE'],
    ans: 2,
    exp: 'Python Booleans must be written as True or False with a capital first letter and no quotes.'
  },
  {
    q: 'What is the data type of status = None?',
    opts: ['str', 'bool', 'NoneType', 'int'],
    ans: 2,
    exp: 'None belongs to <class \'NoneType\'> and represents no value.'
  },
  {
    q: 'Which statement converts "25" into an integer?',
    opts: ['str("25")', 'int("25")', 'float("25")', 'bool("25")'],
    ans: 1,
    exp: 'int("25") converts the string of digits "25" into the integer 25.'
  },
  {
    q: 'What error occurs if you run: price = int("abc")?',
    opts: ['NameError', 'SyntaxError', 'ValueError', 'IndentationError'],
    ans: 2,
    exp: 'ValueError is raised because "abc" cannot be converted into a base-10 integer.'
  },
  {
    q: 'What error occurs when you write name = "Arun" and then print(Name)?',
    opts: ['NameError', 'ValueError', 'TypeError', 'ZeroDivisionError'],
    ans: 0,
    exp: 'Python is case-sensitive, so Name is undefined and raises NameError.'
  },
  {
    q: 'What error happens if you write: print("Age: " + 20)?',
    opts: ['ValueError', 'TypeError', 'IndentationError', 'NameError'],
    ans: 1,
    exp: 'Python cannot concatenate a str and an int directly with +; use str(20) or an f-string.'
  },
  {
    q: 'What is the output of: name = "Kumar"; print(f"Hi {name}")?',
    opts: ['Hi {name}', 'Hi Kumar', 'Hi "Kumar"', 'SyntaxError'],
    ans: 1,
    exp: 'An f-string replaces {name} inside braces with the variable value "Kumar".'
  },
  {
    q: 'In Python, what does 10 + 2.5 evaluate to automatically?',
    opts: ['12 (int)', '12.5 (float)', '"102.5" (str)', 'TypeError'],
    ans: 1,
    exp: 'Python performs automatic implicit conversion from int + float to float (12.5).'
  },
  {
    q: 'Which command checks Python on Windows using the Windows Python Launcher?',
    opts: ['py --version', 'run --python', 'vs --python', 'check python'],
    ans: 0,
    exp: 'On Windows, py --version launches the Windows Python Launcher.'
  },
  {
    q: 'What does print("Alpha Fly") fail with if you write print("Alpha Fly) without the closing quote?',
    opts: ['NameError', 'TypeError', 'SyntaxError', 'ValueError'],
    ans: 2,
    exp: 'Missing quotation marks or parentheses break Python grammar and raise SyntaxError.'
  },
  {
    q: 'Why is an f-string preferred over + concatenation when printing numbers and text together?',
    opts: ['f-strings run without a keyboard', 'f-strings handle int and float inside { } without str()', 'f-strings skip comments', 'f-strings install Python automatically'],
    ans: 1,
    exp: 'Inside f"...{age}...", Python automatically formats numbers cleanly without needing str(age).'
  }
];

export const DAY3_SUMMARY = {
  takeaways: [
    'Python is a readable, interpreted language and the foundation for Generative AI & Agentic AI.',
    'Variables store named values in memory and Python detects data types automatically.',
    'input() always returns str; wrap with int() or float() before doing math.',
    'f-strings (f"Hello {name}") are the cleanest way to format output.'
  ],
  skills: [
    'Installing Python with PATH and configuring VS Code',
    'Writing and running .py programs from Terminal',
    'Choosing int, float, str, bool, and NoneType correctly',
    'Reading user input and converting data types safely',
    'Spotting and fixing Syntax, Name, Type, Value, and Indentation errors'
  ],
  commandsLearned: [
    'python --version / py --version — Verify Python setup',
    'python filename.py — Run a Python program in terminal',
    'print(...) — Display text or variables',
    'input(...) — Accept keyboard input as text',
    'type(...) — Inspect any variable’s data type',
    'int(), float(), str(), bool() — Type conversion'
  ],
  importantSyntax: [
    '# Single-line comment',
    'student_name = "Arun"   # snake_case variable',
    'age = int(input("Age: "))',
    'print(f"Welcome {student_name}, Fee: Rs.{fee}")'
  ],
  commonMistakes: [
    'Forgetting "Add python.exe to PATH" during Windows installation',
    'Adding or multiplying raw input() strings without int() / float()',
    'Using uppercase/lowercase inconsistently in variable names (NameError)',
    'Mixing str + int with + instead of using f-strings or str()'
  ],
  revisionNotes: [
    'Every value in Python has a type: int (whole), float (decimal), str (quotes), bool (True/False), NoneType (None).',
    'Save your file in VS Code (Ctrl+S) every single time before running python filename.py.',
    'Read error names (SyntaxError, NameError, TypeError, ValueError, IndentationError) calmly—they tell you the exact line and reason.'
  ],
  outcomes: [
    'Set up a working local Python development environment.',
    'Wrote interactive input/output scripts and simple billing calculations.',
    'Completed 7 practical labs (120 mins) and the Student Registration System mini project.'
  ],
  practicalsStatus: [
    'Practical 1: Environment Setup (20 mins)',
    'Practical 2: Student Introduction Program (15 mins)',
    'Practical 3: Variable & Data Type Practice (15 mins)',
    'Practical 4: Employee Information System (20 mins)',
    'Practical 5: Simple Billing Calculator (20 mins)',
    'Practical 6: AI Assistant Profile Generator (15 mins)',
    'Practical 7: Debugging 5 Buggy Programs (15 mins)'
  ]
};
