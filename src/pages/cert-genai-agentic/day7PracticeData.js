export const DAY7_SANDBOX_EXERCISES = [
  {
    id: 'd7_ex_list',
    name: 'Exercise 1: List Methods & Slicing',
    goal: 'Create a marks list, append/insert/remove items, sort, and slice the top scores.',
    defaultInput: '95',
    code: `marks = [78, 85, 62, 90]
marks.append(95)
marks.insert(1, 88)
marks.remove(62)
marks.sort()
print("Sorted Marks:", marks)
print("Highest 3 [2:]:", marks[2:])
print("Count:", len(marks))`,
    expectedOutput: `Sorted Marks: [78, 85, 88, 90, 95]
Highest 3 [2:]: [88, 90, 95]
Count: 5`
  },
  {
    id: 'd7_ex_tuple',
    name: 'Exercise 2: Tuple & Unpacking',
    goal: 'Store a fixed student record in a tuple, unpack it, and test count() & index().',
    defaultInput: 'Arun',
    code: `record = ("Arun", "Generative AI", 92)
name, course, score = record
print(f"{name} -> {course}: {score}")

grades = ("A", "A+", "A", "B")
print("Count of A:", grades.count("A"))
print("First index of B:", grades.index("B"))`,
    expectedOutput: `Arun -> Generative AI: 92
Count of A: 2
First index of B: 3`
  },
  {
    id: 'd7_ex_set',
    name: 'Exercise 3: Set Duplicate Removal & Ops',
    goal: 'Remove duplicates from a list using set() and compute union, intersection, and difference.',
    defaultInput: 'AI',
    code: `raw_cities = ["Theni", "Madurai", "Theni", "Chennai", "Madurai"]
unique = set(raw_cities)
print("Unique Cities:", unique)

batch_a = {"Arun", "Priya", "Kumar"}
batch_b = {"Priya", "Kumar", "Meena"}
print("Union:", batch_a | batch_b)
print("Both Batches:", batch_a & batch_b)
print("Only Batch A:", batch_a - batch_b)`,
    expectedOutput: `Unique Cities: {'Theni', 'Madurai', 'Chennai'}
Union: {'Arun', 'Priya', 'Kumar', 'Meena'}
Both Batches: {'Priya', 'Kumar'}
Only Batch A: {'Arun'}`
  },
  {
    id: 'd7_ex_analyser',
    name: 'Exercise 4: Student Data Analyser',
    goal: 'Run the complete Student Data Analyser combining lists, sorting, min/max/sum, and sets.',
    defaultInput: '88',
    code: `names = ["Arun", "Priya", "Arun", "Karthik", "Divya"]
marks = [88, 94, 76, 62, 81]

unique_names = set(names)
print("Unique Students:", len(unique_names))
print("Total:", sum(marks), "| Avg:", round(sum(marks) / len(marks), 2))
print("Highest:", max(marks), "| Lowest:", min(marks))
marks.sort()
print("Sorted:", marks)`,
    expectedOutput: `Unique Students: 4
Total: 401 | Avg: 80.2
Highest: 94 | Lowest: 62
Sorted: [62, 76, 81, 88, 94]`
  }
];

export const DAY7_EXERCISES = [
  {
    num: 1,
    level: 'Beginner',
    title: 'Create & Print Top 5 Indian Cities List',
    problem: 'Create a list of 5 city names and print the first, middle, and last items using indexing.',
    output: 'First: Chennai | Middle: Madurai | Last: Coimbatore',
    hint: 'Use cities[0], cities[2], and cities[-1].',
    solution: `cities = ["Chennai", "Trichy", "Madurai", "Salem", "Coimbatore"]\nprint("First:", cities[0], "| Middle:", cities[2], "| Last:", cities[-1])`
  },
  {
    num: 2,
    level: 'Beginner',
    title: 'Append & Remove Shop Items',
    problem: 'Start with ["Pen", "Notebook"], append "Marker", insert "Eraser" at index 1, then remove "Pen".',
    output: "['Eraser', 'Notebook', 'Marker']",
    hint: 'Call .append(), .insert(1, ...), then .remove().',
    solution: `cart = ["Pen", "Notebook"]\ncart.append("Marker")\ncart.insert(1, "Eraser")\ncart.remove("Pen")\nprint(cart)`
  },
  {
    num: 3,
    level: 'Beginner',
    title: 'Sort & Reverse Student Marks',
    problem: 'Sort [55, 92, 68, 84, 71] ascending and then reverse to descending order.',
    output: '[92, 84, 71, 68, 55]',
    hint: 'Use marks.sort() followed by marks.reverse().',
    solution: `marks = [55, 92, 68, 84, 71]\nmarks.sort()\nmarks.reverse()\nprint(marks)`
  },
  {
    num: 4,
    level: 'Beginner',
    title: 'Create & Unpack a Course Tuple',
    problem: 'Store ("Python for AI", "Alpha Fly", 10000) in a tuple and unpack it into 3 variables.',
    output: 'Course: Python for AI at Alpha Fly (Rs.10000)',
    hint: 'course, inst, fee = data',
    solution: `data = ("Python for AI", "Alpha Fly", 10000)\ncourse, inst, fee = data\nprint(f"Course: {course} at {inst} (Rs.{fee})")`
  },
  {
    num: 5,
    level: 'Beginner',
    title: 'Remove Duplicate Roll Numbers with Set',
    problem: 'Convert [101, 102, 101, 103, 102, 104] into a set to print only unique roll numbers.',
    output: '{101, 102, 103, 104}',
    hint: 'Pass the list to set(...).',
    solution: `rolls = [101, 102, 101, 103, 102, 104]\nprint(set(rolls))`
  },
  {
    num: 6,
    level: 'Intermediate',
    title: 'List Slicing & Sub-list Sum',
    problem: 'From sales = [1200, 1500, 900, 2100, 1800, 2400], slice the last 3 days and find their sum.',
    output: 'Last 3 days sum: 6300',
    hint: 'Use sales[-3:] and sum().',
    solution: `sales = [1200, 1500, 900, 2100, 1800, 2400]\nlast_three = sales[-3:]\nprint("Last 3 days sum:", sum(last_three))`
  },
  {
    num: 7,
    level: 'Intermediate',
    title: 'Merge Two Batches & Pop Last Enrolled',
    problem: 'Extend batch_a = ["Anu", "Ravi"] with batch_b = ["Kiran", "Meena"], then pop the last student.',
    output: "Popped: Meena | Remaining: ['Anu', 'Ravi', 'Kiran']",
    hint: 'batch_a.extend(batch_b) then batch_a.pop().',
    solution: `batch_a = ["Anu", "Ravi"]\nbatch_b = ["Kiran", "Meena"]\nbatch_a.extend(batch_b)\nlast = batch_a.pop()\nprint("Popped:", last, "| Remaining:", batch_a)`
  },
  {
    num: 8,
    level: 'Intermediate',
    title: 'Tuple Frequency Counter',
    problem: 'Count how many times "Present" appears in ("Present", "Absent", "Present", "Present", "Absent").',
    output: 'Present count: 3 | First Absent at index: 1',
    hint: 'Use .count("Present") and .index("Absent").',
    solution: `att = ("Present", "Absent", "Present", "Present", "Absent")\nprint("Present count:", att.count("Present"), "| First Absent at index:", att.index("Absent"))`
  },
  {
    num: 9,
    level: 'Intermediate',
    title: 'Set Intersection & Difference Across Skills',
    problem: 'Find common skills and missing skills between required = {"Python", "SQL", "AI"} and candidate = {"Python", "Excel"}.',
    output: "Common: {'Python'} | Missing: {'SQL', 'AI'}",
    hint: 'Common is required & candidate; Missing is required - candidate.',
    solution: `required = {"Python", "SQL", "AI"}\ncandidate = {"Python", "Excel"}\nprint("Common:", required & candidate, "| Missing:", required - candidate)`
  },
  {
    num: 10,
    level: 'Intermediate',
    title: 'Update Student Mark & Recompute Average',
    problem: 'In marks = [65, 70, 50, 85], replace 50 at index 2 with 75 (retest score) and print the new average.',
    output: 'New Average: 73.75',
    hint: 'marks[2] = 75, then sum(marks) / len(marks).',
    solution: `marks = [65, 70, 50, 85]\nmarks[2] = 75\nprint("New Average:", sum(marks) / len(marks))`
  },
  {
    num: 11,
    level: 'Challenge',
    title: 'Unique Word Counter for AI Prompt Cleaning',
    problem: 'Split "learn python and build ai with python" into words, remove duplicates with a set, and count unique words.',
    output: 'Total words: 7 | Unique words: 6',
    hint: 'text.split() returns a list of words; wrap in set().',
    solution: `text = "learn python and build ai with python"\nwords = text.split()\nunique = set(words)\nprint("Total words:", len(words), "| Unique words:", len(unique))`
  },
  {
    num: 12,
    level: 'Challenge',
    title: 'Second Highest Mark Safely',
    problem: 'Given [95, 88, 95, 72, 91], remove duplicates with set(), convert back with list(), sort, and get [-2].',
    output: 'Second Highest: 91',
    hint: 'unique = list(set(scores)); unique.sort(); print(unique[-2])',
    solution: `scores = [95, 88, 95, 72, 91]\nunique = list(set(scores))\nunique.sort()\nprint("Second Highest:", unique[-2])`
  },
  {
    num: 13,
    level: 'Challenge',
    title: 'Safe Tuple Modification Pattern',
    problem: 'Given immutable fixed_prices = (100, 200, 300), convert to a list to add 400, then convert back to tuple.',
    output: '(100, 200, 300, 400)',
    hint: 'temp = list(fixed_prices); temp.append(400); fixed_prices = tuple(temp)',
    solution: `fixed_prices = (100, 200, 300)\ntemp = list(fixed_prices)\ntemp.append(400)\nfixed_prices = tuple(temp)\nprint(fixed_prices)`
  }
];

export const DAY7_MCQS = [
  { q: 'Which bracket pair is used to create a Python List?', opts: ['( )', '{ }', '[ ]', '< >'], ans: 2, exp: 'Square brackets [ ] define a Python list (ordered and mutable).' },
  { q: 'What does items[-1] return from items = ["Pen", "Book", "Bag"]?', opts: ['"Pen"', '"Book"', '"Bag"', 'IndexError'], ans: 2, exp: 'Negative index -1 always refers to the last element in a sequence.' },
  { q: 'What is the output of nums = [10, 20, 30, 40]; print(nums[1:3])?', opts: ['[10, 20, 30]', '[20, 30]', '[20, 30, 40]', '[10, 20]'], ans: 1, exp: 'Slicing nums[1:3] starts at index 1 (20) and stops BEFORE index 3 (40), returning [20, 30].' },
  { q: 'Which list method adds all items from another list to the end of the current list?', opts: ['append()', 'insert()', 'extend()', 'pop()'], ans: 2, exp: 'extend() unpacks every item from another list into the end; append() would nest the list as one item.' },
  { q: 'What happens when you try to update a tuple element: t = (1, 2, 3); t[0] = 9?', opts: ['t becomes (9, 2, 3)', 'Raises TypeError (tuples are immutable)', '9 is appended', 't becomes a list'], ans: 1, exp: 'Tuples are immutable, so item reassignment raises TypeError.' },
  { q: 'Which two methods belong to Python Tuples?', opts: ['append() and pop()', 'count() and index()', 'add() and remove()', 'sort() and reverse()'], ans: 1, exp: 'Because tuples cannot be modified, they only support read-only count() and index() methods.' },
  { q: 'How do you create an EMPTY set in Python?', opts: ['s = {}', 's = []', 's = set()', 's = ()'], ans: 2, exp: '{} creates an empty dictionary, so you must use set() to create an empty set.' },
  { q: 'What is the main automatic property of a Python Set?', opts: ['Sorts items alphabetically', 'Removes duplicate values automatically', 'Supports negative indexing s[-1]', 'Allows item assignment s[0] = 5'], ans: 1, exp: 'Sets only store unique items and discard any duplicates.' },
  { q: 'Given A = {1, 2, 3} and B = {3, 4, 5}, what does A & B (intersection) return?', opts: ['{1, 2, 3, 4, 5}', '{3}', '{1, 2}', '{4, 5}'], ans: 1, exp: 'Intersection (&) returns elements common to both sets ({3}).' },
  { q: 'Given A = {1, 2, 3} and B = {3, 4, 5}, what does A - B (difference) return?', opts: ['{1, 2}', '{4, 5}', '{3}', '{1, 2, 3, 4, 5}'], ans: 0, exp: 'A - B keeps elements in A that are NOT in B: {1, 2}.' }
];

export const DAY7_SHORT_ANSWERS = [
  { q: '1. What is the key difference between append() and extend() on a Python list?', a: 'append(item) adds ONE single element (even a whole list as one nested item), whereas extend(other_list) unpacks and adds each element of another list individually.' },
  { q: '2. Why are Tuples called immutable, and give one use case for them?', a: 'Once created, tuple items cannot be changed, added, or removed. They are ideal for fixed settings like institute coordinates, dates, or constant GST slabs.' },
  { q: '3. What is tuple unpacking? Give a short example.', a: 'Assigning each item in a tuple directly to variables in one line—for example: name, mark = ("Arun", 90).' },
  { q: '4. Why should you use set() instead of {} when creating an empty set?', a: 'Because empty curly braces {} create an empty dictionary in Python, while set() creates an empty set.' },
  { q: '5. How do Union (|), Intersection (&), and Difference (-) behave on sets?', a: 'Union combines all unique items from both sets; Intersection keeps only shared items; Difference keeps items present in the first set but absent in the second.' }
];

export const DAY7_CODING_QUESTIONS = [
  {
    num: 1,
    title: 'Add, Sort & Print List Summary',
    problem: 'Create prices = [450, 1200, 300], append 850, sort ascending, and print total & highest price.',
    output: 'Sorted: [300, 450, 850, 1200] | Total: 2800 | Max: 1200',
    solution: `prices = [450, 1200, 300]\nprices.append(850)\nprices.sort()\nprint("Sorted:", prices, "| Total:", sum(prices), "| Max:", max(prices))`
  },
  {
    num: 2,
    title: 'Unpack Student Tuple & Print Formatted Summary',
    problem: 'Unpack ("Divya", "GenAI", 94) into variables and print a formatted message.',
    output: 'Divya scored 94 in GenAI',
    solution: `rec = ("Divya", "GenAI", 94)\nname, course, mark = rec\nprint(f"{name} scored {mark} in {course}")`
  },
  {
    num: 3,
    title: 'Find Unique Students Across Two Workshops',
    problem: 'Given day1 = {"Arun", "Priya", "Meena"} and day2 = {"Priya", "Siva", "Meena"}, print students who attended both days and total unique attendees.',
    output: "Both Days: {'Priya', 'Meena'} | Total Unique: 4",
    solution: `day1 = {"Arun", "Priya", "Meena"}\nday2 = {"Priya", "Siva", "Meena"}\nprint("Both Days:", day1 & day2, "| Total Unique:", len(day1 | day2))`
  }
];

export const DAY7_ASSIGNMENT = {
  title: 'Day 7 Assignment: Student Marks Management System Using Python Collections',
  requirements: [
    'Store student names in a List and marks in a parallel List.',
    'Support adding student records using append() and updating a score by index.',
    'Store fixed institute rules (pass_mark=50, max_mark=100) inside an immutable Tuple and unpack them.',
    'Remove duplicate student names using a Set.',
    'Display Total, Average, Highest, Lowest, Sorted Marks, and Unique Student Count.'
  ],
  sampleInput: 'Students: 3 -> Arun (88), Priya (94), Arun (72)',
  expectedOutput: `Fixed Rules: Pass=50, Max=100
Unique Students: {'Arun', 'Priya'} | Count: 2
Sorted Marks: [72, 88, 94] | Avg: 84.67 | High: 94 | Low: 72`,
  referenceCode: `# Day 7 Assignment Reference: Student Marks Management System
RULES = (50, 100)
pass_mark, max_mark = RULES

names = []
marks = []

count = int(input("How many entries? "))
for i in range(1, count + 1):
    s_name = input(f"Student {i} Name: ")
    s_mark = int(input(f"Student {i} Mark (0-{max_mark}): "))
    names.append(s_name)
    marks.append(s_mark)

unique_students = set(names)
sorted_marks = marks[:]
sorted_marks.sort()

avg = round(sum(marks) / len(marks), 2)
print(f"Fixed Rules: Pass={pass_mark}, Max={max_mark}")
print("Unique Students:", unique_students, "| Count:", len(unique_students))
print(f"Sorted Marks: {sorted_marks} | Avg: {avg} | High: {max(marks)} | Low: {min(marks)}")`
};

export const DAY7_SUMMARY = {
  keyConcepts: [
    'Lists [ ] are ordered, mutable collections supporting append, extend, insert, remove, pop, sort, reverse, indexing, and slicing.',
    'Tuples ( ) are ordered, immutable collections ideal for fixed configuration and tuple unpacking.',
    'Sets { } hold unique unordered items—ideal for deduplication and union (|), intersection (&), and difference (-).'
  ],
  importantSyntax: `students = ["Arun", "Priya"]       # List (mutable)
students.append("Karthik")
rules = (50, 100)                  # Tuple (immutable)
pass_m, max_m = rules              # Unpacking
unique = set(["Arun", "Arun"])     # Set (no duplicates)`,
  commonMistakes: [
    'Using s = {} expecting an empty set (Python creates an empty dict—always use set())',
    'Trying to change a tuple element t[0] = 10 (raises TypeError)',
    'Assuming marks.sort() returns a new list (it sorts in place and returns None!)',
    'Forgetting the stop index in slicing marks[1:3] is excluded',
    'Trying to access a set by index s[0] (sets are unordered)'
  ],
  revisionQuestions: [
    'When should you choose a tuple instead of a list?',
    'What is the difference between remove(value) and pop(index) on a list?',
    'Why does set(["AI", "Python", "AI"]) have length 2?',
    'What happens when you write marks = [30, 10, 20]; x = marks.sort(); print(x)?',
    'How can you safely sort marks without modifying the original list order?'
  ]
};
