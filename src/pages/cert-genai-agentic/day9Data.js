export const DAY9_SECTIONS = [
  { id: 'd9_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd9_functions_core', num: 2, title: '2. Functions, Parameters & Return Values', short: 'def, Args & return' },
  { id: 'd9_scope_lambda_builtins', num: 3, title: '3. Variable Scope, Lambda & Built-ins', short: 'Scope, Lambda & Built-ins' },
  { id: 'd9_practice_sandbox', num: 4, title: '4. Interactive Sandbox & 13 Exercises', short: 'Sandbox & 13 Exercises' },
  { id: 'd9_project', num: 5, title: '5. Practical Project: Calculator & Billing', short: 'Calculator & Billing' },
  { id: 'd9_assignment', num: 6, title: '6. Day 9 Assignment & Assessment', short: 'Grade Assignment & Q&A' },
  { id: 'd9_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 9 Summary', short: '10-MCQ Quiz & Summary' }
];

export const DAY9_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'Python for AI',
  day: 9,
  title: 'Python Functions',
  level: 'Beginner',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'Day 8 – Python Dictionaries and Strings'
};

export const DAY9_OBJECTIVES = [
  'Understand why functions are essential for clean, modular Python code.',
  'Create and call reusable user-defined functions using def.',
  'Pass inputs accurately using positional, keyword, default, *args, and **kwargs.',
  'Use the return statement to pass single or multiple computed values back.',
  'Distinguish between local variables, global variables, and the global keyword.',
  'Write concise single-line lambda functions and use 9 core Python built-in functions.',
  'Combine lists, dictionaries, strings, and functions in a Calculator & Billing System.'
];

export const FUNCTION_INTRO_DATA = {
  cards: [
    {
      title: 'What Is a Function?',
      desc: 'A function is a named, reusable block of code designed to perform one specific task. Think of a tea vending machine: give it tea leaves and milk (inputs), and it prepares tea (output) whenever you press the button (call).'
    },
    {
      title: 'Why Do We Need Functions?',
      desc: 'Without functions, you would copy-paste the same GST or discount formula in 10 places. If the GST rate changes from 18% to 12%, you would have to edit 10 places instead of just 1 function.'
    },
    {
      title: 'Key Advantages of Functions',
      desc: 'Reusability (write once, run anywhere), Modularity (break a big billing app into small clean parts), Easy Debugging (fix bugs in one function), and Team Collaboration (one developer writes Tax, another writes Invoice).'
    },
    {
      title: 'Built-in vs User-Defined Functions',
      desc: 'Built-in functions come ready-made inside Python (print(), len(), sum(), max()). User-defined functions are created by you using the def keyword for your own business logic (calculate_gst(), print_bill()).'
    }
  ],
  syntaxCode: `# General Function Syntax in Python
def function_name(parameters):
    """Optional docstring explaining what the function does."""
    # Indented code block (4 spaces)
    result = parameters * 2
    return result

# Calling the function
answer = function_name(15)
print("Result:", answer)`,
  syntaxOutput: `Result: 30`,
  syntaxSteps: [
    'Line 2: def announces a new function named function_name accepting one parameter.',
    'Line 4–5: Indented body runs only when the function is called, not when defined.',
    'Line 6: return sends the calculated value back to the caller.',
    'Line 9: Calling function_name(15) passes 15, runs the body, and stores 30 in answer.'
  ]
};

export const CREATING_CALLING_DATA = [
  {
    title: 'def Keyword & Naming Conventions',
    desc: 'Always use snake_case verbs like calculate_tax or get_student_grade. Start with a letter or underscore, never use spaces or Python keywords like def or return.',
    code: `# Valid snake_case function names
def welcome_banner():
    print("================================")
    print("  Alpha Fly Computer Education  ")
    print("================================")

# Call the function once
welcome_banner()`,
    output: `================================
  Alpha Fly Computer Education  
================================`,
    steps: [
      'def tells Python to store the instructions under welcome_banner in memory.',
      'The colon (:) marks the start of the indented function body.',
      'welcome_banner() with parentheses actually executes those 3 print lines.'
    ]
  },
  {
    title: 'Calling a Function Multiple Times',
    desc: 'Define a function once at the top of your script, then reuse it as many times as needed with different lines of code between calls.',
    code: `def show_divider():
    print("--------------------------------")

print("Customer Copy")
show_divider()
print("Merchant Copy")
show_divider()`,
    output: `Customer Copy
--------------------------------
Merchant Copy
--------------------------------`,
    steps: [
      'show_divider takes zero parameters because parentheses are empty ().',
      'Each call to show_divider() jumps to the definition, prints 32 dashes, and returns.'
    ]
  },
  {
    title: 'Functions Without Parameters for Menus',
    desc: 'No-parameter functions are ideal for displaying headers, help instructions, or menu options cleanly.',
    code: `def show_menu():
    print("1. Add Product")
    print("2. View Bill")
    print("3. Exit")

print("--- Billing Menu ---")
show_menu()`,
    output: `--- Billing Menu ---
1. Add Product
2. View Bill
3. Exit`,
    steps: [
      'Keeping menu UI inside show_menu() prevents cluttering your main while loop.',
      'Notice the function is defined BEFORE it is called—Python reads top to bottom.'
    ]
  }
];

export const PARAMS_ARGS_DATA = [
  {
    title: '1. Parameters vs Arguments + Positional Arguments',
    desc: 'Parameters are the variable names listed inside def (price, qty). Arguments are the actual values supplied when calling (500, 3). Positional arguments match in left-to-right order.',
    code: `def line_total(price, qty):   # price, qty are PARAMETERS
    total = price * qty
    print(f"Rs.{price} x {qty} = Rs.{total}")

line_total(450, 2)            # 450, 2 are POSITIONAL ARGUMENTS
line_total(120, 5)`,
    output: `Rs.450 x 2 = Rs.900
Rs.120 x 5 = Rs.600`,
    steps: [
      'First call binds price = 450 and qty = 2 based on position.',
      'Swapping positional arguments changes meaning—always watch order!'
    ]
  },
  {
    title: '2. Keyword Arguments (Name=Value)',
    desc: 'Specify parameter names explicitly during a call so order no longer causes mistakes and the call reads clearly.',
    code: `def book_seat(student, course, branch):
    print(f"{student} enrolled in {course} ({branch} branch)")

book_seat(branch="Theni", course="GenAI", student="Kavya")`,
    output: `Kavya enrolled in GenAI (Theni branch)`,
    steps: [
      'Even though branch came first in the call, Python matched each value by parameter name.',
      'Positional arguments must always come BEFORE keyword arguments if mixed.'
    ]
  },
  {
    title: '3. Default Arguments',
    desc: 'Give a parameter a fallback value using = inside def. Callers can omit that argument or override it whenever needed.',
    code: `def add_gst(amount, gst_rate=18):
    tax = amount * (gst_rate / 100)
    print(f"Base: Rs.{amount} | GST({gst_rate}%): Rs.{tax}")

add_gst(1000)          # Uses default gst_rate=18
add_gst(1000, 5)       # Overrides default with 5%`,
    output: `Base: Rs.1000 | GST(18%): Rs.180.0
Base: Rs.1000 | GST(5%): Rs.50.0`,
    steps: [
      'Parameters with defaults MUST appear after all required parameters without defaults.',
      'add_gst(1000) automatically uses 18; add_gst(1000, 5) replaces 18 with 5.'
    ]
  },
  {
    title: '4. Variable-Length Positional Arguments (*args)',
    desc: 'Prefix a parameter with *args to accept ANY number of positional arguments. Python packs all extra values into a tuple named args.',
    code: `def total_bill(*prices):
    print("Items tuple:", prices)
    return sum(prices)

print("Bill 1:", total_bill(250, 150))
print("Bill 2:", total_bill(100, 200, 350, 50))`,
    output: `Items tuple: (250, 150)
Bill 1: 400
Items tuple: (100, 200, 350, 50)
Bill 2: 700`,
    steps: [
      'First call packs (250, 150) into prices; second call packs 4 numbers.',
      'Inside the function, sum(prices) totals any number of item prices seamlessly.'
    ]
  },
  {
    title: '5. Keyword Variable-Length Arguments (**kwargs)',
    desc: 'Prefix a parameter with **kwargs to accept ANY number of named key=value arguments. Python collects them into a dictionary.',
    code: `def create_profile(**details):
    print("Profile dict:", details)
    for key, val in details.items():
        print(f" - {key}: {val}")

create_profile(name="Arjun", city="Madurai", plan="Pro")`,
    output: `Profile dict: {'name': 'Arjun', 'city': 'Madurai', 'plan': 'Pro'}
 - name: Arjun
 - city: Madurai
 - plan: Pro`,
    steps: [
      '**kwargs converts name="Arjun", city="Madurai", plan="Pro" into a Python dict.',
      'You can iterate using .items() just like any dictionary learned in Day 8.'
    ]
  }
];

export const RETURN_STATEMENT_DATA = [
  {
    title: 'Returning a Single Value & Using Returned Results',
    code: `def calc_discount(price, percent):
    return price * (percent / 100)

mrp = 2000
off = calc_discount(mrp, 10)   # Captures 200.0
final_price = mrp - off        # Uses returned value in math
print("Payable: Rs.", final_price)`,
    output: `Payable: Rs. 1800.0`,
    steps: [
      'return hands the numeric result 200.0 back to off.',
      'Because off holds a real number, we can subtract it directly from mrp.'
    ]
  },
  {
    title: 'Returning Multiple Values (Tuple Unpacking)',
    code: `def calculate_bill(subtotal, gst_pct=18):
    tax = round(subtotal * gst_pct / 100, 2)
    grand_total = round(subtotal + tax, 2)
    return tax, grand_total

gst_amt, final_amt = calculate_bill(1500)
print(f"GST: Rs.{gst_amt} | Final Total: Rs.{final_amt}")`,
    output: `GST: Rs.270.0 | Final Total: Rs.1770.0`,
    steps: [
      'Comma-separated values after return are packed into a tuple (270.0, 1770.0).',
      'gst_amt, final_amt = ... unpacks both values into separate variables.'
    ]
  },
  {
    title: 'Functions Returning None',
    code: `def log_message(msg):
    print("[LOG]", msg)
    # No return statement here

result = log_message("Invoice saved")
print("Returned value:", result)`,
    output: `[LOG] Invoice saved
Returned value: None`,
    steps: [
      'Any function without return (or with bare return) automatically returns None.',
      'Doing total = log_message("Hi") + 10 raises TypeError because you cannot add 10 to None!'
    ]
  }
];

export const PRINT_VS_RETURN_ROWS = [
  { aspect: 'Purpose', printCol: 'Displays text on the screen for humans', returnCol: 'Sends a Python data value back to the caller' },
  { aspect: 'Reusable in Math?', printCol: 'No — output only appears in console', returnCol: 'Yes — store in variables, pass to other functions' },
  { aspect: 'Function Exit', printCol: 'Function continues running next lines', returnCol: 'Immediately exits the function' },
  { aspect: 'Resulting Value', printCol: 'print() itself returns None', returnCol: 'Returns the exact int, float, str, list, or dict' }
];

export const VARIABLE_SCOPE_DATA = [
  {
    title: 'Local Variables (Inside Function Only)',
    desc: 'Variables created inside a function belong strictly to that function call and disappear when it finishes.',
    code: `def make_discount():
    discount_code = "ALPHA10"   # Local variable
    print("Inside:", discount_code)

make_discount()
# print(discount_code)  -> NameError! Not visible outside.`,
    output: `Inside: ALPHA10`,
    steps: [
      'discount_code exists only inside make_discount().',
      'Trying to print it outside throws NameError: name \'discount_code\' is not defined.'
    ]
  },
  {
    title: 'Global Variables & Reading Safely',
    desc: 'Variables defined at the top level (zero indentation) can be read anywhere in the file, including inside functions.',
    code: `shop_name = "Alpha Fly Store"   # Global variable

def print_receipt():
    print("Welcome to", shop_name)

print_receipt()
print("Footer:", shop_name)`,
    output: `Welcome to Alpha Fly Store
Footer: Alpha Fly Store`,
    steps: [
      'shop_name lives in the global scope, so print_receipt() reads it without extra setup.',
      'Note: assigning to shop_name inside a function creates a separate local copy unless global is used.'
    ]
  },
  {
    title: 'The global Keyword (Modifying Global State)',
    desc: 'Use global var_name inside a function when you genuinely need the function to update a module-level counter or balance.',
    code: `invoice_no = 100

def next_invoice():
    global invoice_no
    invoice_no += 1
    return invoice_no

print("Bill #", next_invoice())
print("Bill #", next_invoice())
print("Current global invoice_no:", invoice_no)`,
    output: `Bill # 101
Bill # 102
Current global invoice_no: 102`,
    steps: [
      'Without global invoice_no, invoice_no += 1 causes UnboundLocalError.',
      'Prefer passing parameters and using return for business data; save global for rare app-wide counters.'
    ]
  }
];

export const LAMBDA_DATA = [
  {
    title: 'Single-Argument Lambda Syntax',
    code: `# Syntax: lambda arguments : single_expression
square = lambda n: n * n
add_gst = lambda price: round(price * 1.18, 2)

print("Square of 7:", square(7))
print("Rs.500 + 18% GST:", add_gst(500))`,
    output: `Square of 7: 49
Rs.500 + 18% GST: 590.0`
  },
  {
    title: 'Lambda with Multiple Arguments & Sorting',
    code: `calc_total = lambda price, qty: price * qty
print("Line Total:", calc_total(240, 3))

items = [("Mouse", 450), ("Keyboard", 950), ("Cable", 180)]
by_price = sorted(items, key=lambda x: x[1])
print("Sorted by price:", by_price)`,
    output: `Line Total: 720
Sorted by price: [('Cable', 180), ('Mouse', 450), ('Keyboard', 950)]`
  }
];

export const LAMBDA_VS_DEF_ROWS = [
  { feature: 'Keyword', defCol: 'def function_name(args):', lambdaCol: 'lambda args: expression' },
  { feature: 'Function Name', defCol: 'Always named', lambdaCol: 'Anonymous (unless assigned to a variable)' },
  { feature: 'Body Size', defCol: 'Multiple lines, loops, if/else, docstrings', lambdaCol: 'Strict single expression only (no return keyword)' },
  { feature: 'Best Use Case', defCol: 'Reusable app features & multi-step logic', lambdaCol: 'Short inline callbacks inside sorted(), min(), max()' }
];

export const BUILTIN_FUNCTIONS_9 = [
  {
    fn: 'len(obj)',
    desc: 'Returns the number of items in a string, list, tuple, set, or dictionary.',
    code: `cart = ["Pen", "Notebook", "Mouse"]
print("Items count:", len(cart))
print("Letters in Alpha:", len("Alpha"))`,
    out: `Items count: 3
Letters in Alpha: 5`
  },
  {
    fn: 'type(obj)',
    desc: 'Shows the exact Python data type class of any variable or expression result.',
    code: `print(type(150))
print(type(19.5))
print(type({"id": 1}))`,
    out: `<class 'int'>
<class 'float'>
<class 'dict'>`
  },
  {
    fn: 'sum(iterable)',
    desc: 'Adds all numeric elements inside a list, tuple, or range.',
    code: `marks = [82, 91, 76, 88]
print("Total marks:", sum(marks))
print("With bonus 5:", sum(marks, 5))`,
    out: `Total marks: 337
With bonus 5: 342`
  },
  {
    fn: 'min(iterable)',
    desc: 'Finds the smallest number or alphabetically earliest string.',
    code: `prices = [499, 149, 899, 249]
print("Lowest price:", min(prices))`,
    out: `Lowest price: 149`
  },
  {
    fn: 'max(iterable)',
    desc: 'Finds the highest number or alphabetically latest string.',
    code: `prices = [499, 149, 899, 249]
print("Highest price:", max(prices))`,
    out: `Highest price: 899`
  },
  {
    fn: 'round(num, ndigits)',
    desc: 'Rounds a floating-point number cleanly for currency & percentages.',
    code: `gst = 1234 * 0.18
print("Raw:", gst)
print("Rounded (2 dp):", round(1234.567, 2))`,
    out: `Raw: 222.12
Rounded (2 dp): 1234.57`
  },
  {
    fn: 'sorted(iterable, reverse=False)',
    desc: 'Returns a NEW sorted list without modifying the original list.',
    code: `scores = [68, 92, 74, 85]
print("Ascending:", sorted(scores))
print("Descending:", sorted(scores, reverse=True))`,
    out: `Ascending: [68, 74, 85, 92]
Descending: [92, 85, 74, 68]`
  },
  {
    fn: 'range(start, stop, step)',
    desc: 'Generates a sequence of integers commonly paired with for loops.',
    code: `print(list(range(1, 6)))
print(list(range(0, 11, 2)))`,
    out: `[1, 2, 3, 4, 5]
[0, 2, 4, 6, 8, 10]`
  },
  {
    fn: 'enumerate(iterable, start=0)',
    desc: 'Pairs each item with its line number/index while looping cleanly.',
    code: `courses = ["Python", "GenAI", "Tally"]
for num, name in enumerate(courses, start=1):
    print(f"{num}. {name}")`,
    out: `1. Python
2. GenAI
3. Tally`
  }
];

export const BILLING_CALCULATOR_PROJECT = {
  title: 'Practical Project: Menu-Driven Calculator & Billing System',
  subtitle: 'Combines arithmetic functions, validation, lists, dictionaries, strings, and f-string invoice formatting.',
  requirements: [
    'Create reusable arithmetic functions: add(a, b), subtract(a, b), multiply(a, b), divide(a, b).',
    'Safely handle division by zero and invalid numeric/menu inputs without crashing.',
    'Accept product names (string cleanup), unit prices, and quantities, storing each item as a dictionary inside a cart list.',
    'Compute individual item totals, subtotal, discount amount, 18% GST amount, and final payable total using separate functions.',
    'Print a formatted retail invoice using f-strings and clean string alignment.',
    'Wrap everything in a menu-driven while loop (Calculator, Add Cart Item, Print Final Bill, Exit).'
  ],
  sampleInput: `Menu Choice: 1 (Calculator) -> + , 450, 150 -> Result: 600
Menu Choice: 2 (Add Item) -> "  wireless mouse  ", 600, 2
Menu Choice: 2 (Add Item) -> "usb keyboard", 900, 1
Menu Choice: 3 (Print Bill) -> Discount %: 10, GST %: 18
Menu Choice: 4 (Exit)`,
  expectedOutput: `450.0 + 150.0 = 600.0
Added: Wireless Mouse x2 = Rs.1200.00
Added: Usb Keyboard x1 = Rs.900.00

================ ALPHA FLY BILLING INVOICE ================
No. Item                 Qty      Price        Total
----------------------------------------------------------
1   Wireless Mouse       2        Rs.600.00    Rs.1200.00
2   Usb Keyboard         1        Rs.900.00    Rs.900.00
----------------------------------------------------------
Subtotal                                       Rs.2100.00
Discount (10%)                                 -Rs.210.00
Taxable Value                                  Rs.1890.00
GST (18%)                                      +Rs.340.20
FINAL PAYABLE                                  Rs.2230.20
==========================================================`,
  referenceCode: `# calculator_and_billing_system.py

def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    if b == 0:
        return None  # ZeroDivision protection
    return round(a / b, 2)

def clean_product_name(raw_name):
    cleaned = raw_name.strip().title()
    return cleaned if cleaned else "Unnamed Item"

def calc_item_total(price, qty):
    return round(price * qty, 2)

def calc_subtotal(cart):
    return round(sum(item["total"] for item in cart), 2)

def calc_discount(subtotal, discount_pct):
    return round(subtotal * (discount_pct / 100), 2)

def calc_gst(taxable_amount, gst_pct=18):
    return round(taxable_amount * (gst_pct / 100), 2)

def calc_final_bill(subtotal, discount_pct=0, gst_pct=18):
    discount = calc_discount(subtotal, discount_pct)
    taxable = round(subtotal - discount, 2)
    gst = calc_gst(taxable, gst_pct)
    grand_total = round(taxable + gst, 2)
    return discount, taxable, gst, grand_total

def print_formatted_bill(cart, discount_pct=10, gst_pct=18):
    if len(cart) == 0:
        print("Cart is empty. Add items first!")
        return
    subtotal = calc_subtotal(cart)
    discount, taxable, gst, grand_total = calc_final_bill(subtotal, discount_pct, gst_pct)

    print("\\n" + "=" * 58)
    print("           ALPHA FLY BILLING INVOICE")
    print("=" * 58)
    print(f"{'No.':<4}{'Item':<20}{'Qty':<8}{'Price':<12}{'Total'}")
    print("-" * 58)
    for idx, item in enumerate(cart, start=1):
        print(f"{idx:<4}{item['name']:<20}{item['qty']:<8}Rs.{item['price']:<9.2f}Rs.{item['total']:.2f}")
    print("-" * 58)
    print(f"Subtotal:{'':<35}Rs.{subtotal:.2f}")
    print(f"Discount ({discount_pct}%):{'':<29}-Rs.{discount:.2f}")
    print(f"Taxable Value:{'':<30}Rs.{taxable:.2f}")
    print(f"GST ({gst_pct}%):{'':<34}+Rs.{gst:.2f}")
    print(f"FINAL PAYABLE:{'':<30}Rs.{grand_total:.2f}")
    print("=" * 58)

def run_app():
    cart = []
    while True:
        print("\\n--- MAIN MENU ---")
        print("1. Quick Calculator (+, -, *, /)")
        print("2. Add Product to Bill")
        print("3. Print Final Formatted Bill")
        print("4. Exit")
        choice = input("Choose (1-4): ").strip()

        if choice == "1":
            op = input("Operation (+, -, *, /): ").strip()
            try:
                num1 = float(input("First number: "))
                num2 = float(input("Second number: "))
            except ValueError:
                print("Invalid number entered! Try again.")
                continue

            if op == "+":
                print(f"{num1} + {num2} = {add(num1, num2)}")
            elif op == "-":
                print(f"{num1} - {num2} = {subtract(num1, num2)}")
            elif op == "*":
                print(f"{num1} * {num2} = {multiply(num1, num2)}")
            elif op == "/":
                ans = divide(num1, num2)
                print("Error: Cannot divide by zero!" if ans is None else f"{num1} / {num2} = {ans}")
            else:
                print("Unsupported operator! Use +, -, *, or /.")

        elif choice == "2":
            name = clean_product_name(input("Product name: "))
            try:
                price = float(input("Unit price (Rs.): "))
                qty = int(input("Quantity: "))
                if price < 0 or qty <= 0:
                    print("Price must be >= 0 and quantity > 0.")
                    continue
            except ValueError:
                print("Invalid price or quantity! Numbers only.")
                continue

            total = calc_item_total(price, qty)
            cart.append({"name": name, "price": price, "qty": qty, "total": total})
            print(f"Added: {name} x{qty} = Rs.{total:.2f}")

        elif choice == "3":
            try:
                disc = float(input("Discount % (default 10): ") or "10")
            except ValueError:
                disc = 10.0
            print_formatted_bill(cart, discount_pct=disc, gst_pct=18)

        elif choice == "4":
            print("Thank you for using Alpha Fly Billing System!")
            break
        else:
            print("Invalid menu choice! Enter 1 to 4.")

if __name__ == "__main__":
    run_app()`,
  walkthrough: [
    'Arithmetic & validation helpers (`add`, `divide`, `clean_product_name`) each handle one clear job.',
    '`divide(a, b)` returns `None` instead of crashing on `ZeroDivisionError`, and the menu checks `if ans is None`.',
    '`cart` stores a list of item dictionaries, passed cleanly into `calc_subtotal(cart)` and `print_formatted_bill(cart)`.',
    '`calc_final_bill()` uses tuple unpacking to return `(discount, taxable, gst, grand_total)` in one call.'
  ]
};
