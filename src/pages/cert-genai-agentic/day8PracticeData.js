export const DAY8_SANDBOX_EXERCISES = [
  {
    id: 'd8_ex_dict',
    name: 'Exercise 1: Dictionary CRUD & Methods',
    goal: 'Create a student dictionary, update fee, safely read missing key with get(), and list keys/values.',
    defaultInput: 'Morning',
    code: `student = {"id": "AF101", "name": "Arun", "fee": 15000}
student["fee"] = 13500
student["batch"] = "Morning"

print("Keys:", list(student.keys()))
print("Phone:", student.get("phone", "Not Added"))
for k, v in student.items():
    print(f"{k} -> {v}")`,
    expectedOutput: `Keys: ['id', 'name', 'fee', 'batch']
Phone: Not Added
id -> AF101
name -> Arun
fee -> 13500
batch -> Morning`
  },
  {
    id: 'd8_ex_str',
    name: 'Exercise 2: String Cleaning & Validation',
    goal: 'Clean messy user input using strip(), title(), lower(), replace(), split(), and isdigit().',
    defaultInput: '  arun kumar  ',
    code: `raw_name = input("Enter messy name: ")
clean_name = raw_name.strip().title()
email = clean_name.lower().replace(" ", ".") + "@alphafly.in"
phone = "9876543210"

print("Cleaned Name:", clean_name)
print("Generated Email:", email)
print("Valid digits?:", phone.isdigit())`,
    expectedOutput: `Enter messy name:   arun kumar  
Cleaned Name: Arun Kumar
Generated Email: arun.kumar@alphafly.in
Valid digits?: True`
  },
  {
    id: 'd8_ex_nested',
    name: 'Exercise 3: Nested Dict + Dict Comprehension',
    goal: 'Search a nested customer dictionary and build a squares dictionary comprehension.',
    defaultInput: 'C02',
    code: `customers = {
    "C01": {"name": "Arun", "city": "Theni"},
    "C02": {"name": "Priya", "city": "Madurai"}
}
cid = input("Lookup ID (C01/C02): ").strip().upper()
rec = customers.get(cid)
if rec:
    print(f"Found: {rec['name']} from {rec['city']}")

squares = {n: n * n for n in range(1, 5)}
print("Comprehension:", squares)`,
    expectedOutput: `Lookup ID (C01/C02): C02
Found: Priya from Madurai
Comprehension: {1: 1, 2: 4, 3: 9, 4: 16}`
  },
  {
    id: 'd8_ex_format',
    name: 'Exercise 4: f-Strings & .format() Summary',
    goal: 'Format dynamic customer records using both f-strings and .format().',
    defaultInput: 'Divya',
    code: `name = input("Customer: ").strip().title()
bill = 2499.567
msg1 = f"Thank you {name}! Total: Rs.{bill:.2f}"
msg2 = "Receipt for {} - Amount: Rs.{}".format(name, round(bill, 2))
print(msg1)
print(msg2)`,
    expectedOutput: `Customer: Divya
Thank you Divya! Total: Rs.2499.57
Receipt for Divya - Amount: Rs.2499.57`
  }
];

export const DAY8_EXERCISES = [
  // 5 Beginner
  {
    num: 1,
    level: 'Beginner',
    title: 'Create & Print Course Fee Dictionary',
    problem: 'Create a dictionary mapping "Python": 10000, "GenAI": 15000, "Tally": 8000 and print GenAI fee.',
    output: 'GenAI Fee: Rs.15000',
    hint: 'Access with fees["GenAI"].',
    solution: `fees = {"Python": 10000, "GenAI": 15000, "Tally": 8000}\nprint("GenAI Fee: Rs." + str(fees["GenAI"]))`
  },
  {
    num: 2,
    level: 'Beginner',
    title: 'Update & Delete Keys Safely',
    problem: 'Create profile = {"name": "Siva", "city": "Salem"}, add "role": "AI Student", update city to "Theni", and pop "city".',
    output: "Popped: Theni | Profile: {'name': 'Siva', 'role': 'AI Student'}",
    hint: 'Use profile["role"] = ... and profile.pop("city").',
    solution: `profile = {"name": "Siva", "city": "Salem"}\nprofile["role"] = "AI Student"\nprofile["city"] = "Theni"\npopped = profile.pop("city")\nprint("Popped:", popped, "| Profile:", profile)`
  },
  {
    num: 3,
    level: 'Beginner',
    title: 'String Slicing & Repetition Banner',
    problem: 'Print "=" repeated 15 times, then slice "AlphaFlyLMS" to print "Alpha" and "LMS".',
    output: '===============\nAlpha LMS',
    hint: 'Use "=" * 15, text[:5], and text[-3:].',
    solution: `print("=" * 15)\ntext = "AlphaFlyLMS"\nprint(text[:5], text[-3:])`
  },
  {
    num: 4,
    level: 'Beginner',
    title: 'Clean Messy Whitespace & Casing',
    problem: 'Clean "  hello WORLD python  " using .strip().title() and replace "World" with "Alpha".',
    output: 'Hello Alpha Python',
    hint: 'Chain .strip().title().replace("World", "Alpha").',
    solution: `msg = "  hello WORLD python  "\nprint(msg.strip().title().replace("World", "Alpha"))`
  },
  {
    num: 5,
    level: 'Beginner',
    title: 'Split Tags & Rejoin with Pipes',
    problem: 'Split "Python,AI,Agents" by "," and join back using " | ".',
    output: 'Python | AI | Agents',
    hint: '" | ".join(tags.split(","))',
    solution: `tags = "Python,AI,Agents"\nparts = tags.split(",")\nprint(" | ".join(parts))`
  },
  // 5 Intermediate
  {
    num: 6,
    level: 'Intermediate',
    title: 'Safe Lookup with get() & setdefault()',
    problem: 'In marks = {"Arun": 88}, read "Priya" safely with get(..., 0) and ensure "Karthik" defaults to 75 via setdefault.',
    output: "Priya: 0 | Marks: {'Arun': 88, 'Karthik': 75}",
    hint: 'marks.get("Priya", 0) and marks.setdefault("Karthik", 75).',
    solution: `marks = {"Arun": 88}\np = marks.get("Priya", 0)\nmarks.setdefault("Karthik", 75)\nprint("Priya:", p, "| Marks:", marks)`
  },
  {
    num: 7,
    level: 'Intermediate',
    title: 'Loop Over List of Product Dictionaries',
    problem: 'Given [{"item": "Pen", "qty": 4, "price": 20}, {"item": "Book", "qty": 2, "price": 120}], compute total bill.',
    output: 'Grand Total: Rs.320',
    hint: 'Accumulate p["qty"] * p["price"] in a for loop.',
    solution: `cart = [{"item": "Pen", "qty": 4, "price": 20}, {"item": "Book", "qty": 2, "price": 120}]\ntotal = 0\nfor p in cart:\n    total += p["qty"] * p["price"]\nprint("Grand Total: Rs." + str(total))`
  },
  {
    num: 8,
    level: 'Intermediate',
    title: 'Validate Email & Phone Strings',
    problem: 'Check if email = "meena@gmail.com" ends with ".com" and contains "@", and check if phone = "9876543210" is digits & length 10.',
    output: 'Email OK: True | Phone OK: True',
    hint: 'Use "@" in email and email.endswith(".com"); phone.isdigit() and len(phone) == 10.',
    solution: `email = "meena@gmail.com"\nphone = "9876543210"\nemail_ok = ("@" in email) and email.endswith(".com")\nphone_ok = phone.isdigit() and len(phone) == 10\nprint("Email OK:", email_ok, "| Phone OK:", phone_ok)`
  },
  {
    num: 9,
    level: 'Intermediate',
    title: 'Dictionary Comprehension from Two Lists / Range',
    problem: 'Build {x: x * 10 for x in range(1, 6)} and print only keys whose values >= 30.',
    output: 'Keys >= 30: 3, 4, 5',
    hint: 'Loop k, v in d.items() with if v >= 30.',
    solution: `d = {x: x * 10 for x in range(1, 6)}\nfor k, v in d.items():\n    if v >= 30:\n        print("Key >= 30:", k)`
  },
  {
    num: 10,
    level: 'Intermediate',
    title: 'Count Word Occurrences in a Sentence',
    problem: 'Count how many times "ai" appears (case-insensitive) and find the first index of "python" in "Learn AI and Python with AI agents".',
    output: 'AI count: 2 | Python index: 13',
    hint: 'Convert to .lower() first, then use .count("ai") and .find("python").',
    solution: `s = "Learn AI and Python with AI agents".lower()\nprint("AI count:", s.count("ai"), "| Python index:", s.find("python"))`
  },
  // 3 Challenge
  {
    num: 11,
    level: 'Challenge',
    title: 'Word Frequency Dictionary Builder',
    problem: 'Count frequency of each word in "ai makes work fast and ai helps students" into a dictionary.',
    output: "{'ai': 2, 'makes': 1, 'work': 1, 'fast': 1, 'and': 1, 'helps': 1, 'students': 1}",
    hint: 'Loop w in text.split(): counts[w] = counts.get(w, 0) + 1.',
    solution: `text = "ai makes work fast and ai helps students"\ncounts = {}\nfor w in text.split():\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)`
  },
  {
    num: 12,
    level: 'Challenge',
    title: 'Nested Dict Revenue Summarizer',
    problem: 'Given orders = {"O1": {"item": "SSD", "amt": 3200}, "O2": {"item": "RAM", "amt": 2400}}, add O3 and sum all amt values.',
    output: 'Total Orders: 3 | Total Revenue: Rs.7100',
    hint: 'Loop orders.values() and sum rec["amt"].',
    solution: `orders = {"O1": {"item": "SSD", "amt": 3200}, "O2": {"item": "RAM", "amt": 2400}}\norders["O3"] = {"item": "Mouse", "amt": 1500}\nrev = 0\nfor rec in orders.values():\n    rev += rec["amt"]\nprint(f"Total Orders: {len(orders)} | Total Revenue: Rs.{rev}")`
  },
  {
    num: 13,
    level: 'Challenge',
    title: 'Format Clean LLM Chat Payload Dictionary',
    problem: 'Clean user_msg = "  explain DICTIONARIES!!  ", strip/lower/remove "!", and store inside {"role": "user", "content": cleaned}.',
    output: "{'role': 'user', 'content': 'explain dictionaries'}",
    hint: 'Use .strip().lower().replace("!", "") inside dictionary creation.',
    solution: `user_msg = "  explain DICTIONARIES!!  "\ncleaned = user_msg.strip().lower().replace("!", "")\npayload = {"role": "user", "content": cleaned}\nprint(payload)`
  }
];

export const DAY8_MCQS = [
  { q: 'How are items stored inside a Python dictionary?', opts: ['Index numbers starting at 0', 'Key-value pairs inside { }', 'Unchangeable pairs in ( )', 'Only unique strings'], ans: 1, exp: 'Dictionaries store data as {key: value} pairs for fast label-based lookup.' },
  { q: 'Which method reads a dictionary key safely without raising KeyError if missing?', opts: ['fetch()', 'get()', 'popitem()', 'keys()'], ans: 1, exp: 'd.get(key, default) returns None or your custom default if the key is absent.' },
  { q: 'What does d.items() return when looping through a dictionary?', opts: ['Only keys', 'Only values', 'Both (key, value) pairs', 'Number of keys'], ans: 2, exp: 'd.items() yields (key, value) pairs so you can write "for k, v in d.items():".' },
  { q: 'Which dictionary method removes a specific key and returns its value?', opts: ['clear()', 'pop(key)', 'copy()', 'setdefault()'], ans: 1, exp: 'd.pop(key) removes that entry and returns its stored value.' },
  { q: 'What happens if you try to change one character in a string: s = "AI"; s[0] = "B"?', opts: ['s becomes "BI"', 'Raises TypeError because strings are immutable', 'B is appended', 's becomes a list'], ans: 1, exp: 'Strings in Python are immutable and cannot be modified in place.' },
  { q: 'What does "  Alpha Fly  ".strip() return?', opts: ['"AlphaFly"', '"Alpha Fly"', '"  Alpha Fly"', '"ALPHA FLY"'], ans: 1, exp: 'strip() removes whitespace from the start and end while keeping inner spaces.' },
  { q: 'Which string method breaks "Arun,Priya,Karthik" into ["Arun", "Priya", "Karthik"]?', opts: ['join(",")', 'split(",")', 'replace(",")', 'find(",")'], ans: 1, exp: 'split(",") splits a string into a list wherever the separator appears.' },
  { q: 'Which string method checks if a phone string contains only numbers 0–9?', opts: ['isalpha()', 'isdigit()', 'startswith()', 'count()'], ans: 1, exp: 'isdigit() returns True only when all characters in a non-empty string are digits.' },
  { q: 'What does "Hi" * 3 evaluate to in Python?', opts: ['TypeError', '"HiHiHi"', '"Hi 3"', '["Hi", "Hi", "Hi"]'], ans: 1, exp: 'String repetition (*) repeats the string 3 times: "HiHiHi".' },
  { q: 'What does {n: n * 2 for n in range(1, 4)} produce?', opts: ['[2, 4, 6]', '{1: 2, 2: 4, 3: 6}', '(1, 2, 3)', '{2, 4, 6}'], ans: 1, exp: 'Dictionary comprehension builds {1: 2, 2: 4, 3: 6}.' }
];

export const DAY8_SHORT_ANSWERS = [
  { q: '1. What is the difference between student["phone"] and student.get("phone")?', a: 'student["phone"] crashes with KeyError if "phone" does not exist, whereas student.get("phone", "N/A") safely returns None or the fallback value.' },
  { q: '2. Why does Python say strings are immutable?', a: 'Once a string is created, individual characters cannot be edited in place (s[0] = "X" fails). Methods like .upper() or .replace() return a brand-new string.' },
  { q: '3. Explain how split() and join() work as opposites.', a: 'split() breaks one string into a list of words/parts ("a,b".split(",") -> ["a", "b"]), while join() glues a list of strings back into one string (",".join(["a", "b"]) -> "a,b").' },
  { q: '4. What is a nested dictionary, and where is it used in real apps?', a: 'A dictionary whose values are other dictionaries (e.g. customers["C01"]["name"]). It mirrors JSON customer profiles and AI API responses.' },
  { q: '5. Compare pop(key) and popitem() in a Python dictionary.', a: 'pop(key) removes a specific named key you choose, whereas popitem() removes and returns the most recently inserted (key, value) pair.' }
];

export const DAY8_CODING_QUESTIONS = [
  {
    num: 1,
    title: 'Add, Update & Safe-Get Student Dict',
    problem: 'Create student = {"name": "Arun", "score": 80}, update score to 90, add city="Theni", and print email via get("email", "None").',
    output: "{'name': 'Arun', 'score': 90, 'city': 'Theni'} | Email: None",
    solution: `student = {"name": "Arun", "score": 80}\nstudent["score"] = 90\nstudent["city"] = "Theni"\nprint(student, "| Email:", student.get("email", "None"))`
  },
  {
    num: 2,
    title: 'Normalize & Validate Customer Contact String',
    problem: 'Strip spaces and title-case "  sneha devi  ", lowercase "SNEHA@GMAIL.COM", and verify ".com" ending.',
    output: 'Sneha Devi | sneha@gmail.com | Valid: True',
    solution: `name = "  sneha devi  ".strip().title()\nemail = "SNEHA@GMAIL.COM".strip().lower()\nprint(f"{name} | {email} | Valid: {email.endswith('.com')}")`
  },
  {
    num: 3,
    title: 'Build Price Lookup Dict via Comprehension',
    problem: 'Create a dict of squares {1: 1, 2: 4, 3: 9, 4: 16, 5: 25} and print sum of all values.',
    output: 'Squares: {1: 1, 2: 4, 3: 9, 4: 16, 5: 25} | Sum: 55',
    solution: `sq = {x: x * x for x in range(1, 6)}\nprint("Squares:", sq, "| Sum:", sum(sq.values()))`
  }
];

export const DAY8_ASSIGNMENT = {
  title: 'Day 8 Assignment: Customer Management System Using Dictionaries & Strings',
  requirements: [
    'Store multiple customers inside a nested dictionary keyed by Customer ID (ID, name, phone, email).',
    'Clean all input strings using .strip(), .title(), .lower(), and .upper().',
    'Support Adding, Viewing All, Searching by ID (.get()), Searching by Name (partial lowercase match), Updating (.update()), Deleting (.pop()), and Customer Count (len()).',
    'Wrap options inside a menu-driven while True loop with Exit option.'
  ],
  sampleInput: 'Add C01 -> Search "arun" -> Update Phone -> View All -> Exit',
  expectedOutput: 'Displays updated C01 record cleanly with normalized title-case name and lowercase email.'
};

export const DAY8_SUMMARY = {
  keyConcepts: [
    'Dictionaries {k: v} store labeled pairs for instant lookup; nested dicts and lists of dicts model real customer & AI JSON data.',
    'Dictionary methods (get, keys, values, items, update, pop, popitem, setdefault, copy, clear) manage records safely.',
    'Strings are immutable text sequences supporting slicing, + concatenation, * repetition, f-strings/.format(), and 14 text-cleaning methods.'
  ],
  importantSyntax: `customer = {"id": "C01", "name": "  arun  ".strip().title()}
email = customer.get("email", "not-set")
squares = {n: n * n for n in range(1, 5)}
clean_tags = ", ".join(["AI", "Python"])`,
  commonMistakes: [
    'Using d["missing"] instead of d.get("missing") and triggering KeyError',
    'Trying to mutate a string directly (s[0] = "A" raises TypeError)',
    'Forgetting that .strip(), .lower(), and .replace() return NEW strings (you must reassign s = s.strip())',
    'Writing .join(["a", "b"]) backwards (syntax is separator.join(list), NOT list.join(separator))',
    'Editing a copied dict without .copy() (b = a shares the exact same dictionary!)'
  ],
  revisionQuestions: [
    'Why is d.get("phone", "N/A") safer than d["phone"]?',
    'What does "a-b-c".split("-") produce, and how do you turn it back into "a/b/c"?',
    'Why does s = "hello"; s.upper(); print(s) still print "hello"?',
    'How do you check whether a key exists in a dictionary before reading it?',
    'When do you use a list of dictionaries vs a nested dictionary keyed by ID?'
  ]
};
