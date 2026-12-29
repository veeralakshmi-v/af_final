export const DAY9_SANDBOX_EXERCISES = [
  {
    id: 'sb9_1',
    title: '1. Calculator & Safe GST Billing Functions',
    defaultInput: 'Wireless Mouse, 600, 2',
    code: `def add(a, b):
    return a + b

def safe_divide(a, b):
    if b == 0:
        return None
    return round(a / b, 2)

def compute_bill(subtotal, discount_pct=10, gst_pct=18):
    disc = round(subtotal * (discount_pct / 100), 2)
    taxable = subtotal - disc
    gst = round(taxable * (gst_pct / 100), 2)
    return disc, gst, round(taxable + gst, 2)

item = input("Product name: ")
price = float(input("Unit price: "))
qty = int(input("Qty: "))

sub = price * qty
d, g, final = compute_bill(sub)
print(f"{item} x{qty} -> Subtotal: Rs.{sub}")
print(f"Discount: Rs.{d} | GST: Rs.{g} | Payable: Rs.{final}")
print("Safe divide by 0:", safe_divide(100, 0))`,
    expectedOutput: `Product name: Wireless Mouse
Unit price: 600
Qty: 2
Wireless Mouse x2 -> Subtotal: Rs.1200
Discount: Rs.120 | GST: Rs.194.4 | Payable: Rs.1274.4
Safe divide by 0: None`
  },
  {
    id: 'sb9_2',
    title: '2. Default, Keyword, *args & **kwargs Demo',
    defaultInput: '',
    code: `def batch_total(tax_pct=5, *amounts):
    base = sum(amounts)
    return round(base + base * (tax_pct / 100), 2)

def student_card(**info):
    for k, v in info.items():
        print(f"{k}: {v}")

print("Batch with 5% tax:", batch_total(5, 200, 300, 500))
print("Batch with 18% tax:", batch_total(18, 1000, 500))
student_card(name="Meena", course="GenAI", center="Theni")` ,
    expectedOutput: `Batch with 5% tax: 1050
Batch with 18% tax: 1770
name: Meena
course: GenAI
center: Theni`
  },
  {
    id: 'sb9_3',
    title: '3. Local vs Global Scope & Counter',
    defaultInput: '',
    code: `counter = 1000

def issue_receipt(customer):
    global counter
    counter = counter + 1
    local_msg = f"Receipt #{counter} issued to {customer}"
    return local_msg

print(issue_receipt("Karthik"))
print(issue_receipt("Divya"))
print("Updated counter:", counter)`,
    expectedOutput: `Receipt #1001 issued to Karthik
Receipt #1002 issued to Divya
Updated counter: 1002`
  },
  {
    id: 'sb9_4',
    title: '4. Lambda & Built-ins (sorted, enumerate, min, max)',
    defaultInput: '',
    code: `marks = [78, 95, 64, 88, 91]
bonus = lambda m: m + 2

print("Count:", len(marks), "| Total:", sum(marks))
print("Lowest:", min(marks), "| Highest:", max(marks))
print("Sorted desc:", sorted(marks, reverse=True))
print("Bonus on 88:", bonus(88))

for rank, score in enumerate(sorted(marks, reverse=True), start=1):
    print(f"Rank {rank}: {score}")`,
    expectedOutput: `Count: 5 | Total: 416
Lowest: 64 | Highest: 95
Sorted desc: [95, 91, 88, 78, 64]
Bonus on 88: 90
Rank 1: 95
Rank 2: 91
Rank 3: 88
Rank 4: 78
Rank 5: 64`
  }
];

export const DAY9_EXERCISES = [
  // 5 Beginner Exercises
  {
    num: 1,
    level: 'Beginner',
    title: 'Welcome Banner Function',
    problem: 'Write a parameterless function show_welcome() that prints two formatted lines introducing Alpha Fly Python Day 9, then call it twice.',
    output: `Welcome to Alpha Fly LMS\nDay 9: Python Functions`,
    hint: 'Use def show_welcome(): followed by two indented print() statements, then call show_welcome() twice.',
    solution: `def show_welcome():
    print("Welcome to Alpha Fly LMS")
    print("Day 9: Python Functions")

show_welcome()
show_welcome()`
  },
  {
    num: 2,
    level: 'Beginner',
    title: 'Rectangle Area Calculator',
    problem: 'Create a function rectangle_area(length, width) that returns the area and print the returned result for 12 and 5.',
    output: `Area: 60`,
    hint: 'Use return length * width inside the function and store or print the returned value outside.',
    solution: `def rectangle_area(length, width):
    return length * width

print("Area:", rectangle_area(12, 5))`
  },
  {
    num: 3,
    level: 'Beginner',
    title: 'Greeting with Default City',
    problem: 'Define greet_student(name, city="Theni") and call it once with one argument and once overriding city="Madurai".',
    output: `Hello Arun from Theni!\nHello Priya from Madurai!`,
    hint: 'Put default values like city="Theni" on the right side of required parameters.',
    solution: `def greet_student(name, city="Theni"):
    print(f"Hello {name} from {city}!")

greet_student("Arun")
greet_student("Priya", "Madurai")`
  },
  {
    num: 4,
    level: 'Beginner',
    title: 'Even or Odd Checker Function',
    problem: 'Write check_even_odd(n) returning "Even" if divisible by 2, else "Odd". Test with 14 and 9.',
    output: `Even\nOdd`,
    hint: 'Use n % 2 == 0 inside an if/else statement with return.',
    solution: `def check_even_odd(n):
    if n % 2 == 0:
        return "Even"
    return "Odd"

print(check_even_odd(14))
print(check_even_odd(9))`
  },
  {
    num: 5,
    level: 'Beginner',
    title: 'Built-in Stats Summary',
    problem: 'Write stats_summary(nums) using len(), sum(), min(), and max() to print count, total, lowest, and highest for [40, 85, 62, 95].',
    output: `Count: 4, Sum: 282, Min: 40, Max: 95`,
    hint: 'Pass the list variable directly into len(), sum(), min(), and max().',
    solution: `def stats_summary(nums):
    print(f"Count: {len(nums)}, Sum: {sum(nums)}, Min: {min(nums)}, Max: {max(nums)}")

stats_summary([40, 85, 62, 95])`
  },

  // 5 Intermediate Exercises
  {
    num: 6,
    level: 'Intermediate',
    title: 'Return Multiple Values (Quotient & Remainder)',
    problem: 'Write divide_with_remainder(a, b) returning (None, None) if b == 0, else returning quotient (a // b) and remainder (a % b).',
    output: `Quotient: 3, Remainder: 2`,
    hint: 'Return two comma-separated values and unpack with q, r = divide_with_remainder(17, 5).',
    solution: `def divide_with_remainder(a, b):
    if b == 0:
        return None, None
    return a // b, a % b

q, r = divide_with_remainder(17, 5)
print(f"Quotient: {q}, Remainder: {r}")`
  },
  {
    num: 7,
    level: 'Intermediate',
    title: 'Flexible Marks Average Using *args',
    problem: 'Define average_marks(*marks) returning 0 if no marks are passed, otherwise round(sum(marks) / len(marks), 2).',
    output: `Average: 84.33`,
    hint: 'Check if len(marks) == 0 first to avoid ZeroDivisionError.',
    solution: `def average_marks(*marks):
    if len(marks) == 0:
        return 0
    return round(sum(marks) / len(marks), 2)

print("Average:", average_marks(80, 92, 81))`
  },
  {
    num: 8,
    level: 'Intermediate',
    title: 'Keyword Invoice Header Using **kwargs',
    problem: 'Write format_order(**details) that builds and returns a string joining each Key: Value line cleanly.',
    output: `customer: Siva\nitem: Keyboard\npayment: UPI`,
    hint: 'Iterate with for key, val in details.items(): and collect formatted strings in a list.',
    solution: `def format_order(**details):
    lines = []
    for key, val in details.items():
        lines.append(f"{key}: {val}")
    return "\\n".join(lines)

print(format_order(customer="Siva", item="Keyboard", payment="UPI"))`
  },
  {
    num: 9,
    level: 'Intermediate',
    title: 'Lambda Tax & Sorted Product List',
    problem: 'Create a lambda final_price = lambda p: round(p * 1.18, 2) and sort [("Pen", 30), ("Bag", 850), ("Mouse", 450)] by price descending.',
    output: `[('Bag', 850), ('Mouse', 450), ('Pen', 30)]`,
    hint: 'Use sorted(items, key=lambda x: x[1], reverse=True).',
    solution: `final_price = lambda p: round(p * 1.18, 2)
items = [("Pen", 30), ("Bag", 850), ("Mouse", 450)]
print("100 + 18% GST:", final_price(100))
print(sorted(items, key=lambda x: x[1], reverse=True))`
  },
  {
    num: 10,
    level: 'Intermediate',
    title: 'Global Token Counter',
    problem: 'Maintain a global token = 0 and write next_token(name) using the global keyword to increment token and return "[name] - Token #N".',
    output: `Ramesh - Token #1\nDeepa - Token #2`,
    hint: 'Declare global token at the top inside next_token before modifying token += 1.',
    solution: `token = 0

def next_token(name):
    global token
    token += 1
    return f"{name} - Token #{token}"

print(next_token("Ramesh"))
print(next_token("Deepa"))`
  },

  // 3 Challenge Exercises
  {
    num: 11,
    level: 'Challenge',
    title: 'Composable GST + Discount Pipeline',
    problem: 'Write apply_discount(amt, pct), add_gst(amt, gst=18), and net_payable(amt, pct, gst=18) where net_payable composes both helper functions.',
    output: `Net Payable: Rs.2124.0`,
    hint: 'Call discounted = apply_discount(amt, pct) inside net_payable, then pass discounted into add_gst().',
    solution: `def apply_discount(amt, pct):
    return round(amt - (amt * pct / 100), 2)

def add_gst(amt, gst=18):
    return round(amt + (amt * gst / 100), 2)

def net_payable(amt, pct, gst=18):
    after_disc = apply_discount(amt, pct)
    return add_gst(after_disc, gst)

print("Net Payable: Rs." + str(net_payable(2000, 10)))`
  },
  {
    num: 12,
    level: 'Challenge',
    title: 'Numbered Top-Performer Report with enumerate & sorted',
    problem: 'Write top_students(scores_dict) that sorts students by marks descending using lambda and prints ranked lines using enumerate(..., start=1).',
    output: `1. Kavya - 96\n2. Arun - 88\n3. Bala - 79`,
    hint: 'Sort scores_dict.items() with key=lambda pair: pair[1], reverse=True.',
    solution: `def top_students(scores_dict):
    ranked = sorted(scores_dict.items(), key=lambda pair: pair[1], reverse=True)
    for pos, (name, score) in enumerate(ranked, start=1):
        print(f"{pos}. {name} - {score}")

top_students({"Arun": 88, "Kavya": 96, "Bala": 79})`
  },
  {
    num: 13,
    level: 'Challenge',
    title: 'Mini Multi-Item Cart Summary Function',
    problem: 'Write summarize_cart(cart, discount_pct=10) taking a list of dicts ({"name", "price", "qty"}) and returning a dict with items, subtotal, discount, and final.',
    output: `{'items': 3, 'subtotal': 1400, 'discount': 140.0, 'final': 1260.0}`,
    hint: 'Loop through cart to sum quantities and price*qty, then return a dictionary.',
    solution: `def summarize_cart(cart, discount_pct=10):
    qty_sum = sum(i["qty"] for i in cart)
    sub = sum(i["price"] * i["qty"] for i in cart)
    disc = round(sub * discount_pct / 100, 2)
    return {"items": qty_sum, "subtotal": sub, "discount": disc, "final": round(sub - disc, 2)}

sample = [{"name": "Book", "price": 300, "qty": 2}, {"name": "Bag", "price": 800, "qty": 1}]
print(summarize_cart(sample))`
  }
];

export const DAY9_MCQS = [
  {
    q: 'Which keyword is used in Python to create a user-defined function?',
    opts: ['function', 'def', 'create', 'lambda_def'],
    ans: 1,
    exp: 'Python uses the def keyword followed by the function name and parentheses () to define a standard function.'
  },
  {
    q: 'What does a Python function return if there is no return statement inside it?',
    opts: ['0', 'False', 'None', 'An empty string ""'],
    ans: 2,
    exp: 'Every Python function without an explicit return value implicitly returns None.'
  },
  {
    q: 'What is the main difference between print() and return inside a function?',
    opts: [
      'print() runs faster than return',
      'print() shows text to the screen; return sends a usable value back to the caller',
      'return can only return strings',
      'print() exits the function immediately'
    ],
    ans: 1,
    exp: 'return passes data back so other variables or calculations can use it; print() only displays output and evaluates to None.'
  },
  {
    q: 'Which parameter rule is valid in Python function definitions?',
    opts: [
      'Default parameters must come BEFORE non-default parameters',
      'Default parameters must come AFTER non-default parameters',
      'You cannot mix positional and default parameters',
      'Parameters can contain spaces'
    ],
    ans: 1,
    exp: 'In def fn(a, b=10): required parameters without defaults must always precede default parameters.'
  },
  {
    q: 'Inside def calc(*args): what data type does Python use for args?',
    opts: ['dict', 'list', 'tuple', 'set'],
    ans: 2,
    exp: '*args collects any extra positional arguments into an immutable tuple.'
  },
  {
    q: 'Inside def info(**kwargs): how are passed keyword arguments stored?',
    opts: ['In a list', 'In a dictionary (dict)', 'In a set', 'In a string'],
    ans: 1,
    exp: '**kwargs packs arbitrary key=value keyword arguments into a Python dictionary.'
  },
  {
    q: 'When should you write the global keyword inside a function?',
    opts: [
      'Every time you read a global variable',
      'When you want to reassign or modify a module-level global variable from inside the function',
      'To turn a tuple into a list',
      'To make a local variable faster'
    ],
    ans: 1,
    exp: 'Reading a global variable does not require global, but reassigning/updating it inside a function requires global var_name.'
  },
  {
    q: 'Which statement accurately describes a Python lambda function?',
    opts: [
      'It can contain multiple while loops and print statements',
      'It is an anonymous single-expression function written with lambda args: expr',
      'It requires the return keyword',
      'It cannot accept more than one argument'
    ],
    ans: 1,
    exp: 'A lambda is a concise single-expression anonymous function that automatically evaluates and returns that expression.'
  },
  {
    q: 'What is the output of sorted([30, 10, 20], reverse=True)?',
    opts: ['[10, 20, 30]', '[30, 20, 10]', 'None', '(30, 20, 10)'],
    ans: 1,
    exp: 'sorted() returns a new list sorted in descending order when reverse=True is specified.'
  },
  {
    q: 'Which built-in function gives both the counter number and item while looping through a list?',
    opts: ['range()', 'round()', 'enumerate()', 'type()'],
    ans: 2,
    exp: 'enumerate(iterable, start=1) yields (index, item) pairs cleanly during iteration.'
  }
];

export const DAY9_SHORT_ANSWERS = [
  {
    q: '1. What is the difference between a parameter and an argument?',
    a: 'A parameter is the placeholder variable listed inside the parentheses of def (e.g., def greet(name):). An argument is the actual value supplied when calling the function (e.g., greet("Meena")).'
  },
  {
    q: '2. Why is return preferred over print() inside calculation functions?',
    a: 'Calculations like GST or average marks often need to feed into another formula (such as Grand Total = Subtotal + GST). return preserves the number so callers can reuse it, whereas print() only writes text and gives back None.'
  },
  {
    q: '3. How do *args and **kwargs help when designing flexible functions?',
    a: '*args accepts an unlimited number of positional values as a tuple (great for summing any number of cart items), while **kwargs accepts any number of named key=value options as a dictionary (great for optional customer profile fields).'
  },
  {
    q: '4. What is the difference between a local variable and a global variable?',
    a: 'A local variable is created inside a function and exists only while that function executes. A global variable is created outside all functions at the top level and remains accessible throughout the program.'
  },
  {
    q: '5. When should you use a normal def function instead of a lambda function?',
    a: 'Use def whenever logic needs multiple statements, loops, validation checks, error handling, or a clear reusable name. Reserve lambda for tiny one-line expressions passed into helpers like sorted(..., key=lambda x: x[1]).'
  }
];

export const DAY9_CODING_QUESTIONS = [
  {
    num: 1,
    title: 'GST & Net Payable Function',
    problem: 'Write final_invoice_amount(base_amount, gst_pct=18) returning both tax and total rounded to 2 decimals, then test with Rs.2500.',
    output: `Tax: 450.0, Total: 2950.0`,
    solution: `def final_invoice_amount(base_amount, gst_pct=18):
    tax = round(base_amount * gst_pct / 100, 2)
    return tax, round(base_amount + tax, 2)

t, total = final_invoice_amount(2500)
print(f"Tax: {t}, Total: {total}")`
  },
  {
    num: 2,
    title: 'Safe Calculator Function',
    problem: 'Write calculate(a, b, op) supporting +, -, *, / using if/elif/else and returning "ZeroDivisionError" if dividing by 0.',
    output: `25\nZeroDivisionError`,
    solution: `def calculate(a, b, op):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        return "ZeroDivisionError" if b == 0 else round(a / b, 2)
    return "Invalid operator"

print(calculate(5, 5, "*"))
print(calculate(10, 0, "/"))`
  },
  {
    num: 3,
    title: 'Word Counter & Formatter',
    problem: 'Write analyze_sentence(text) that strips spaces, splits words, and returns word_count and longest_word using len() and max(..., key=len).',
    output: `Words: 4, Longest: Functions`,
    solution: `def analyze_sentence(text):
    words = text.strip().split()
    longest = max(words, key=len) if words else ""
    return len(words), longest

count, word = analyze_sentence("  Learn Python Functions Today  ")
print(f"Words: {count}, Longest: {word}")`
  }
];

export const DAY9_ASSIGNMENT = {
  title: 'Day 9 Assignment: Student Grade Management System',
  requirements: [
    'Use separate modular functions for every operation (no giant unorganized script).',
    'add_student(records, roll_no, name, marks_list): store a dictionary of details & marks.',
    'calculate_total_and_average(marks_list): return (total, average) using sum(), len(), and round().',
    'assign_grade(average): return "A+", "A", "B", "C", or "Needs Improvement".',
    'search_student(records, roll_no): look up and print a specific student record safely.',
    'display_performance_report(records): use enumerate() & sorted() to print ranked student performance.'
  ],
  sampleInput: `1. Add Student -> Roll: "AF101", Name: "Nivetha", Marks: [92, 88, 95]
1. Add Student -> Roll: "AF102", Name: "Karthik", Marks: [74, 68, 79]
2. Search Roll -> "AF101"
3. Performance Report
4. Exit`,
  expectedOutput: `Added AF101: Nivetha | Total: 275 | Avg: 91.67 | Grade: A+
Added AF102: Karthik | Total: 221 | Avg: 73.67 | Grade: B

--- Student Search: AF101 ---
Roll: AF101 | Name: Nivetha | Avg: 91.67 | Grade: A+

=== CLASS PERFORMANCE REPORT ===
1. Nivetha (AF101) - Total: 275 | Avg: 91.67 | Grade: A+
2. Karthik (AF102) - Total: 221 | Avg: 73.67 | Grade: B`
};

export const DAY9_SUMMARY = {
  keyConcepts: [
    'Functions encapsulate reusable logic with def fn_name(params): and run when invoked with fn_name(args).',
    'Positional, keyword (k=v), default (p=val), *args (tuple), and **kwargs (dict) make parameters flexible.',
    'return sends data back to the caller (including tuple unpacking) and exits the function; without return, Python returns None.',
    'Local variables stay inside the function; global variables sit at file scope and need the global keyword only for reassignment.',
    'lambda creates concise 1-line functions, while len(), type(), sum(), min(), max(), round(), sorted(), range(), and enumerate() speed up everyday tasks.'
  ],
  commonMistakes: [
    'Calling a function BEFORE defining it in the file (causes NameError).',
    'Putting a default parameter before a non-default parameter (def bill(tax=18, price): -> SyntaxError).',
    'Using print() instead of return inside a calculation function and getting None when doing further math.',
    'Forgetting parentheses () when calling a zero-argument function (show_menu prints memory address instead of running).',
    'Modifying a global counter inside a function without declaring global counter first (UnboundLocalError).'
  ],
  importantSyntax: `# Complete Day 9 Functions Quick Reference
def calculate_item(price, qty=1, *extra_fees, **meta):
    base = (price * qty) + sum(extra_fees)
    label = meta.get("item", "Product")
    return label, round(base, 2)

name, cost = calculate_item(500, 2, 50, item="Mouse")
double = lambda x: x * 2

scores = [88, 95, 72]
for i, s in enumerate(sorted(scores, reverse=True), start=1):
    print(f"{i}. {s} (min={min(scores)}, max={max(scores)})")`,
  revisionQuestions: [
    'What is the difference between defining a function and calling a function?',
    'Why does x = greet() print None if greet() only contains print("Hi")?',
    'In what order must positional, *args, default, and **kwargs parameters be placed in def?',
    'Why is sorted(nums) safer than nums.sort() when you still need the original order?',
    'How does enumerate(items, start=1) simplify printing numbered invoice lines?'
  ]
};
