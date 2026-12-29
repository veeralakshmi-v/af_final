export const DAY8_SECTIONS = [
  { id: 'd8_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd8_dicts', num: 2, title: '2. Dictionaries, Methods & Advanced Dicts', short: 'Dictionaries' },
  { id: 'd8_strings', num: 3, title: '3. Python Strings, Methods & Formatting', short: 'Strings & Format' },
  { id: 'd8_practice_sandbox', num: 4, title: '4. Interactive Sandbox & 13 Exercises', short: '13 Exercises & Lab' },
  { id: 'd8_project', num: 5, title: '5. Practical Project: Customer Data Manager', short: 'Customer Manager' },
  { id: 'd8_assignment', num: 6, title: '6. Day 8 Assignment & Assessment', short: 'Assignment & Q&A' },
  { id: 'd8_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 8 Summary', short: '10-MCQ Quiz & Summary' }
];

export const DAY8_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'Python for AI',
  day: 8,
  title: 'Python Dictionaries and Strings',
  level: 'Beginner',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'Days 3–7 (Functions, Lists, Tuples & Sets)'
};

export const DAY8_OBJECTIVES = [
  'Understand Python dictionaries and why labeled keys beat numbered positions.',
  'Store, read, update, add, and delete key-value pairs cleanly.',
  'Use essential dictionary methods, nested dicts, comprehensions, and lists of dicts.',
  'Understand Python string indexing, slicing, concatenation, repetition, and immutability.',
  'Clean, split, validate, and format real-world text using string methods and f-strings/.format().'
];

export const DICT_INTRO_BASICS = [
  {
    title: 'What is a Dictionary & Key-Value Pair?',
    desc: 'A dictionary {key: value} stores data by clear labels (like "name": "Arun") instead of index positions (0, 1, 2). Keys must be unique; values can be any type.'
  },
  {
    title: 'Why Essential for GenAI & APIs',
    desc: 'Every LLM API request and JSON response—{"role": "user", "content": "Explain Python"}—is practically a Python dictionary holding string data!'
  }
];

export const DICT_CRUD_EXAMPLES = [
  {
    title: '1. Creating & Accessing Dictionary Values',
    code: `student = {
    "id": "AF101",
    "name": "Arun",
    "course": "Generative AI",
    "fee": 15000
}

print("Full Dict:", student)
print("Name:", student["name"])
print("Fee:", student["fee"])`,
    output: `Full Dict: {'id': 'AF101', 'name': 'Arun', 'course': 'Generative AI', 'fee': 15000}
Name: Arun
Fee: 15000`,
    steps: [
      'Curly braces { } with key: value pairs create a dictionary.',
      'Use student["name"] to fetch the value stored under key "name".'
    ]
  },
  {
    title: '2. Updating, Adding & Deleting Elements',
    code: `student = {"name": "Priya", "city": "Theni", "fee": 15000}

# Update existing key
student["fee"] = 13500

# Add a new key-value pair
student["batch"] = "Morning"

# Delete a key using del
del student["city"]
print("Updated Student:", student)`,
    output: `Updated Student: {'name': 'Priya', 'fee': 13500, 'batch': 'Morning'}`,
    steps: [
      'If the key exists (student["fee"] = 13500), Python updates it.',
      'If the key is new (student["batch"] = "Morning"), Python adds it.',
      'del student["city"] removes the key-value pair permanently.'
    ]
  }
];

export const DICT_METHODS_10 = [
  { fn: 'keys()', desc: 'Returns all keys in the dictionary.', code: 'd = {"a": 1, "b": 2}\nprint(list(d.keys()))', out: "['a', 'b']" },
  { fn: 'values()', desc: 'Returns all values in the dictionary.', code: 'd = {"a": 1, "b": 2}\nprint(list(d.values()))', out: '[1, 2]' },
  { fn: 'items()', desc: 'Returns (key, value) pairs for looping.', code: 'd = {"name": "Arun", "age": 21}\nfor k, v in d.items():\n    print(k, "->", v)', out: 'name -> Arun\nage -> 21' },
  { fn: 'get(key, default)', desc: 'Safely reads key without crashing if missing.', code: 'd = {"name": "Divya"}\nprint(d.get("phone", "Not Provided"))', out: 'Not Provided' },
  { fn: 'update(other)', desc: 'Merges new key-value pairs or overwrites existing ones.', code: 'd = {"fee": 10000}\nd.update({"fee": 12000, "mode": "Online"})\nprint(d)', out: "{'fee': 12000, 'mode': 'Online'}" },
  { fn: 'pop(key)', desc: 'Removes specified key and returns its value.', code: 'd = {"id": 1, "temp": "x"}\nremoved = d.pop("temp")\nprint(removed, d)', out: "x {'id': 1}" },
  { fn: 'popitem()', desc: 'Removes and returns the LAST inserted (key, value) pair.', code: 'd = {"a": 10, "b": 20}\nlast = d.popitem()\nprint("Removed:", last, "| Left:", d)', out: "Removed: ('b', 20) | Left: {'a': 10}" },
  { fn: 'setdefault(key, def)', desc: 'Returns value if key exists; otherwise inserts key with default.', code: 'd = {"city": "Madurai"}\nd.setdefault("state", "TN")\nprint(d)', out: "{'city': 'Madurai', 'state': 'TN'}" },
  { fn: 'copy()', desc: 'Creates an independent shallow copy of the dictionary.', code: 'a = {"price": 500}\nb = a.copy()\nb["price"] = 600\nprint("a:", a, "| b:", b)', out: "a: {'price': 500} | b: {'price': 600}" },
  { fn: 'clear()', desc: 'Removes all entries, leaving an empty {} dictionary.', code: 'd = {"x": 1, "y": 2}\nd.clear()\nprint(d)', out: '{}' }
];

export const ADVANCED_DICT_EXAMPLES = [
  {
    title: '1. Nested Dictionaries & Key Existence Check',
    code: `customers = {
    "C01": {"name": "Arun", "city": "Theni"},
    "C02": {"name": "Meena", "city": "Madurai"}
}

print("C02 Name:", customers["C02"]["name"])
if "C01" in customers:
    print("C01 Found in records!")`,
    output: `C02 Name: Meena\nC01 Found in records!`
  },
  {
    title: '2. Looping & Lists of Dictionaries',
    code: `products = [
    {"name": "Mouse", "price": 450},
    {"name": "Keyboard", "price": 850}
]

for p in products:
    print(f"{p['name']} -> Rs.{p['price']}")`,
    output: `Mouse -> Rs.450\nKeyboard -> Rs.850`
  },
  {
    title: '3. Dictionary Comprehension',
    code: `# Build a square lookup dictionary in one concise line
squares = {n: n * n for n in range(1, 5)}
print("Squares Dict:", squares)`,
    output: `Squares Dict: {1: 1, 2: 4, 3: 9, 4: 16}`
  }
];

export const STRING_BASICS_EXAMPLES = [
  {
    title: '1. Quotes, Multiline Strings, Indexing & Slicing',
    code: `single_q = 'Alpha Fly'
double_q = "Generative AI"
multiline = """Line 1: Welcome Student
Line 2: Learn Python Strings"""

word = "PYTHON"
print("First [0]:", word[0], "| Last [-1]:", word[-1])
print("Slice [0:3]:", word[0:3], "| Slice [2:]:", word[2:])
print(multiline)`,
    output: `First [0]: P | Last [-1]: N
Slice [0:3]: PYT | Slice [2:]: THON
Line 1: Welcome Student
Line 2: Learn Python Strings`
  },
  {
    title: '2. Concatenation, Repetition & String Immutability',
    code: `# Concatenation (+) & Repetition (*)
greeting = "Hello " + "Alpha Fly"
line = "-" * 12
print(line)
print(greeting)

# Strings are IMMUTABLE (word[0] = "J" raises TypeError!)
word = "Python"
new_word = "J" + word[1:]
print("Modified copy:", new_word)`,
    output: `------------
Hello Alpha Fly
Modified copy: Jython`
  }
];

export const STRING_METHODS_14 = [
  { fn: 'upper()', desc: 'Converts all letters to UPPERCASE.', ex: '"ai".upper()', out: "'AI'" },
  { fn: 'lower()', desc: 'Converts all letters to lowercase.', ex: '"GenAI".lower()', out: "'genai'" },
  { fn: 'title()', desc: 'Capitalizes the first letter of every word.', ex: '"alpha fly".title()', out: "'Alpha Fly'" },
  { fn: 'capitalize()', desc: 'Capitalizes ONLY the very first character.', ex: '"python class".capitalize()', out: "'Python class'" },
  { fn: 'strip()', desc: 'Removes leading & trailing whitespace.', ex: '"  Arun  ".strip()', out: "'Arun'" },
  { fn: 'replace(old, new)', desc: 'Replaces matching substring cleanly.', ex: '"Hi Java".replace("Java", "Python")', out: "'Hi Python'" },
  { fn: 'split(sep)', desc: 'Splits string into a list of parts.', ex: '"a,b,c".split(",")', out: "['a', 'b', 'c']" },
  { fn: 'join(list)', desc: 'Joins a list of strings with a separator.', ex: '"-".join(["29", "12", "2026"])', out: "'29-12-2026'" },
  { fn: 'find(sub)', desc: 'Returns index of first match (or -1 if not found).', ex: '"Agentic AI".find("AI")', out: '8' },
  { fn: 'count(sub)', desc: 'Counts how many times substring occurs.', ex: '"banana".count("a")', out: '3' },
  { fn: 'startswith(pre)', desc: 'Checks if string begins with given prefix.', ex: '"AF101".startswith("AF")', out: 'True' },
  { fn: 'endswith(suf)', desc: 'Checks if string ends with given suffix.', ex: '"mail@gmail.com".endswith(".com")', out: 'True' },
  { fn: 'isalpha()', desc: 'True if all characters are letters (no spaces/digits).', ex: '"Python".isalpha()', out: 'True' },
  { fn: 'isdigit()', desc: 'True if all characters are numeric digits (0-9).', ex: '"98765".isdigit()', out: 'True' }
];

export const STRING_FORMATTING_DATA = {
  code: `name = "Kavya"
course = "Agentic AI"
fee = 15000
score = 92.456

# 1. Modern f-strings (Recommended)
print(f"Student: {name} | Course: {course} | Fee: Rs.{fee}")
print(f"Rounded Score: {score:.1f}%")

# 2. .format() method
msg = "Welcome {}! Your {} fee is Rs.{}.".format(name, course, fee)
print(msg)`,
  output: `Student: Kavya | Course: Agentic AI | Fee: Rs.15000
Rounded Score: 92.5%
Welcome Kavya! Your Agentic AI fee is Rs.15000.`
};

export const CUSTOMER_MANAGER_PROJECT = {
  title: 'Practical Project: Customer Data Manager',
  subtitle: 'Menu-driven Python application managing Customer ID, Name, Phone, and Email using nested Dictionaries and String methods.',
  requirements: [
    'Store customers in a nested dictionary keyed by Customer ID',
    'Add new customer details (ID, name, phone, email)',
    'Display all stored customers cleanly',
    'Search for a customer directly by Customer ID',
    'Update existing customer phone, email, or name',
    'Delete customer records safely using pop()',
    'Search customers by partial name (case-insensitive string matching)',
    'Display total customer count with len()',
    'Menu-driven loop supporting exit cleanly'
  ],
  sampleInput: 'Add C01 (Arun, 9876543210, arun@mail.com) -> List All -> Search Name "arun" -> Count -> Exit',
  expectedOutput: `Customer C01 added!
=== ALL CUSTOMERS (1) ===
C01 | Arun | 9876543210 | arun@mail.com
Search Match -> C01: Arun
Total Customers: 1`,
  referenceCode: `# Practical Project: Menu-Driven Customer Data Manager
customers = {
    "C01": {"name": "Arun Kumar", "phone": "9842100011", "email": "arun@alphafly.in"},
    "C02": {"name": "Priya Devi", "phone": "9842100022", "email": "priya@alphafly.in"}
}

while True:
    print("\\n1.Add  2.View All  3.Search ID  4.Update  5.Delete  6.Search Name  7.Count  8.Exit")
    choice = input("Select (1-8): ").strip()

    if choice == "1":
        cid = input("Customer ID (e.g. C03): ").strip().upper()
        name = input("Name: ").strip().title()
        phone = input("Phone: ").strip()
        email = input("Email: ").strip().lower()
        customers[cid] = {"name": name, "phone": phone, "email": email}
        print(f"Customer {cid} added!")

    elif choice == "2":
        print(f"=== ALL CUSTOMERS ({len(customers)}) ===")
        for cid, info in customers.items():
            print(f"{cid} | {info['name']} | {info['phone']} | {info['email']}")

    elif choice == "3":
        cid = input("Enter Customer ID: ").strip().upper()
        rec = customers.get(cid)
        if rec:
            print(f"Found -> {cid}: {rec['name']} | {rec['phone']} | {rec['email']}")
        else:
            print("Customer ID not found.")

    elif choice == "4":
        cid = input("ID to Update: ").strip().upper()
        if cid in customers:
            new_phone = input("New Phone: ").strip()
            new_email = input("New Email: ").strip().lower()
            customers[cid].update({"phone": new_phone, "email": new_email})
            print(f"Updated {cid}!")
        else:
            print("ID not found.")

    elif choice == "5":
        cid = input("ID to Delete: ").strip().upper()
        removed = customers.pop(cid, None)
        if removed:
            print(f"Deleted {removed['name']}")
        else:
            print("ID not found.")

    elif choice == "6":
        query = input("Search Name: ").strip().lower()
        for cid, info in customers.items():
            if query in info["name"].lower():
                print(f"Match -> {cid}: {info['name']} ({info['phone']})")

    elif choice == "7":
        print("Total Customer Count:", len(customers))

    elif choice == "8":
        print("Customer Manager Closed.")
        break
    else:
        print("Invalid menu option!")`,
  walkthrough: [
    'Uses a nested dictionary `customers[cid] = {"name": ..., "phone": ..., "email": ...}` for O(1) lookup by ID.',
    'Applies `.strip()`, `.upper()`, `.lower()`, and `.title()` to normalize user-typed strings cleanly.',
    'Supports `get()` for safe search, `update()` for edits, `pop(cid, None)` for safe deletion, and `query in info["name"].lower()` for partial name search.'
  ]
};
