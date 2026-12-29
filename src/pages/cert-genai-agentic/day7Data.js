export const DAY7_SECTIONS = [
  { id: 'd7_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd7_lists', num: 2, title: '2. Introduction & Python Lists', short: 'Python Lists' },
  { id: 'd7_tuples_sets', num: 3, title: '3. Python Tuples & Sets', short: 'Tuples, Sets & Compare' },
  { id: 'd7_practice_sandbox', num: 4, title: '4. Interactive Sandbox & Hands-On Exercises', short: '13 Exercises & Lab' },
  { id: 'd7_project', num: 5, title: '5. Practical Project: Student Data Analyser', short: 'Student Data Analyser' },
  { id: 'd7_assignment', num: 6, title: '6. Day 7 Assignment & Assessment', short: 'Assignment & Q&A' },
  { id: 'd7_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 7 Summary', short: '10-MCQ Quiz & Summary' }
];

export const DAY7_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'Python for AI',
  day: 7,
  title: 'Python Lists, Tuples and Sets',
  level: 'Beginner',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'Days 3–6 (Variables, Operators, Conditionals, Loops & Functions)'
};

export const DAY7_OBJECTIVES = [
  'Understand Python collections and why single variables are not enough.',
  'Create, index, slice, update, and manipulate Python lists using built-in methods.',
  'Understand immutable tuples, tuple unpacking, and tuple methods.',
  'Store unique values, remove duplicates, and run set operations (union, intersection, difference).',
  'Apply lists, tuples, and sets in real-world student and AI data workflows.'
];

export const COLLECTIONS_INTRO = [
  {
    name: 'Why Collections?',
    desc: 'Instead of creating 50 variables (mark1, mark2, ..., mark50), one collection variable holds all 50 values cleanly together.'
  },
  {
    name: 'List  [ ... ]',
    desc: 'Ordered, changeable (mutable), allows duplicates. Best for marks, student names, shopping carts, and chat history.'
  },
  {
    name: 'Tuple  ( ... )',
    desc: 'Ordered, unchangeable (immutable), allows duplicates. Best for fixed coordinates, dates, or constant GST slabs.'
  },
  {
    name: 'Set  { ... }',
    desc: 'Unordered, unique values only (auto-removes duplicates). Best for unique tags, unique emails, or attendance roll sets.'
  }
];

export const LIST_BASICS_EXAMPLES = [
  {
    title: '1. Creating Lists & Positive/Negative Indexing',
    code: `students = ["Arun", "Priya", "Karthik", "Divya"]
marks = [85, 92, 78, 90]

print("All students:", students)
print("First student [0]:", students[0])
print("Last student [-1]:", students[-1])`,
    output: `All students: ['Arun', 'Priya', 'Karthik', 'Divya']
First student [0]: Arun
Last student [-1]: Divya`,
    steps: [
      'Square brackets [ ] create a Python list.',
      'Positive indexing starts at 0 from the left (students[0] = "Arun").',
      'Negative indexing counts from the right (students[-1] = "Divya").'
    ]
  },
  {
    title: '2. Slicing & Updating List Elements',
    code: `marks = [70, 80, 90, 60, 95]

# Slicing [start : stop] (stop index is excluded!)
print("Middle 3 marks [1:4]:", marks[1:4])
print("First 2 marks [:2]:", marks[:2])

# Updating an item (lists are mutable)
marks[3] = 88
print("Updated marks:", marks)`,
    output: `Middle 3 marks [1:4]: [80, 90, 60]
First 2 marks [:2]: [70, 80]
Updated marks: [70, 80, 90, 88, 95]`,
    steps: [
      'marks[1:4] picks indices 1, 2, 3 (stops before index 4).',
      'Assigning marks[3] = 88 changes 60 to 88 directly in memory.'
    ]
  }
];

export const LIST_METHODS_GUIDE = [
  {
    method: 'append(item)',
    purpose: 'Adds ONE item at the very end of the list.',
    code: 'courses = ["Python", "GenAI"]\ncourses.append("Agentic AI")\nprint(courses)',
    output: "['Python', 'GenAI', 'Agentic AI']"
  },
  {
    method: 'extend(other_list)',
    purpose: 'Adds ALL items from another list to the end.',
    code: 'batch_a = ["Arun", "Meena"]\nbatch_b = ["Siva", "Divya"]\nbatch_a.extend(batch_b)\nprint(batch_a)',
    output: "['Arun', 'Meena', 'Siva', 'Divya']"
  },
  {
    method: 'insert(index, item)',
    purpose: 'Inserts an item at a specific index position.',
    code: 'ranks = ["First", "Third"]\nranks.insert(1, "Second")\nprint(ranks)',
    output: "['First', 'Second', 'Third']"
  },
  {
    method: 'remove(value)',
    purpose: 'Removes the FIRST matching value from the list.',
    code: 'items = ["Pen", "Book", "Pen"]\nitems.remove("Pen")\nprint(items)',
    output: "['Book', 'Pen']"
  },
  {
    method: 'pop(index)',
    purpose: 'Removes and returns the item at index (or last item if empty).',
    code: 'queue = ["T1", "T2", "T3"]\ndone = queue.pop()\nprint("Popped:", done, "| Left:", queue)',
    output: "Popped: T3 | Left: ['T1', 'T2']"
  },
  {
    method: 'sort() & reverse() & len()',
    purpose: 'sort() arranges ascending, reverse() flips order, len() counts items.',
    code: 'scores = [72, 95, 64, 88]\nscores.sort()\nprint("Sorted:", scores)\nscores.reverse()\nprint("Descending:", scores, "| Count:", len(scores))',
    output: 'Sorted: [64, 72, 88, 95]\nDescending: [95, 88, 72, 64] | Count: 4'
  }
];

export const TUPLE_EXAMPLES = [
  {
    title: '1. Creating & Accessing Tuples',
    code: `# Round brackets ( ) create an immutable tuple
branch = ("Alpha Fly", "Theni", 2026)

print("Branch:", branch)
print("Institute [0]:", branch[0])
print("City [1]:", branch[1])`,
    output: `Branch: ('Alpha Fly', 'Theni', 2026)
Institute [0]: Alpha Fly
City [1]: Theni`,
    notes: 'Tuples CANNOT be modified after creation—branch[1] = "Madurai" raises TypeError!'
  },
  {
    title: '2. Tuple Unpacking & Methods (count, index)',
    code: `# Tuple unpacking assigns values into separate variables
student = ("Karthik", "GenAI", 91)
name, course, mark = student
print(f"{name} enrolled in {course} with {mark}")

# Built-in tuple methods: count() and index()
grades = ("A", "B", "A", "A+")
print("Count of A:", grades.count("A"))
print("Index of B:", grades.index("B"))`,
    output: `Karthik enrolled in GenAI with 91
Count of A: 2
Index of B: 1`,
    notes: 'Single-item tuples need a trailing comma: single = ("AI",) otherwise Python treats it as a plain string.'
  }
];

export const LIST_VS_TUPLE_ROWS = [
  ['Syntax', '[10, 20, 30] (square brackets)', '(10, 20, 30) (round brackets)'],
  ['Mutability', 'Mutable (can append, remove, update)', 'Immutable (cannot change items after creation)'],
  ['Methods', 'Many (append, insert, remove, pop, sort)', 'Only two: count() and index()'],
  ['Safety', 'Good for changing lists (marks, carts)', 'Protects fixed records (GPS coordinates, GST slabs)']
];

export const SET_EXAMPLES = [
  {
    title: '1. Creating Sets, Duplicate Removal & add/remove',
    code: `# Curly braces { } create a set (empty set must use set(), NOT {})
names = ["Arun", "Priya", "Arun", "Divya", "Priya"]
unique_names = set(names)
print("Duplicates removed:", unique_names)

unique_names.add("Karthik")
unique_names.remove("Divya")
print("After add & remove:", unique_names)`,
    output: `Duplicates removed: {'Arun', 'Priya', 'Divya'}
After add & remove: {'Arun', 'Priya', 'Karthik'}`,
    notes: 'Sets have no index (unique_names[0] fails). Use discard() instead of remove() if the item might not exist.'
  },
  {
    title: '2. Set Operations: Union, Intersection & Difference',
    code: `python_batch = {"Arun", "Priya", "Karthik"}
genai_batch = {"Priya", "Karthik", "Meena"}

# Union (|): all students across both batches
print("Union:", python_batch | genai_batch)

# Intersection (&): students enrolled in BOTH
print("Intersection:", python_batch & genai_batch)

# Difference (-): in Python batch ONLY
print("Difference (Python - GenAI):", python_batch - genai_batch)`,
    output: `Union: {'Arun', 'Priya', 'Karthik', 'Meena'}
Intersection: {'Priya', 'Karthik'}
Difference (Python - GenAI): {'Arun'}`,
    notes: 'You can also call .union(), .intersection(), and .difference() methods cleanly.'
  }
];

export const COMPARISON_3_COLLECTIONS = [
  ['Ordered?', 'Yes', 'Yes', 'No'],
  ['Changeable (Mutable)?', 'Yes', 'No (Immutable)', 'Can add/remove items (items immutable)'],
  ['Allows Duplicates?', 'Yes', 'Yes', 'No (Unique only)'],
  ['Indexing [0]?', 'Yes', 'Yes', 'No'],
  ['Syntax', '["a", "b"]', '("a", "b")', '{"a", "b"}'],
  ['Real-World AI / Business Use', 'Student marks, shop bill items, LLM messages', 'Fixed config (height, width), DB rows', 'Unique user IDs, stop-words filter, unique cities']
];

export const STUDENT_DATA_ANALYSER_PROJECT = {
  title: 'Practical Project: Student Data Analyser',
  subtitle: 'Apply Lists (storage, total, avg, min/max, sorting) and Sets (duplicate name removal) together in one complete report.',
  requirements: [
    'Store student names in a list (including duplicates to test cleanup)',
    'Store student marks in a list',
    'Calculate total marks using sum()',
    'Calculate average marks cleanly',
    'Identify highest (max()) and lowest (min()) marks',
    'Sort student marks in ascending order',
    'Remove duplicate student names using set()',
    'Display a clear Student Performance summary'
  ],
  sampleInput: `Names: ["Arun", "Priya", "Arun", "Karthik", "Divya", "Priya"]\nMarks: [88, 94, 76, 62, 81, 90]`,
  expectedOutput: `=== ALPHA FLY STUDENT DATA ANALYSER ===
Raw Entries      : 6
Unique Students  : 4 -> {'Arun', 'Divya', 'Karthik', 'Priya'}
Total Marks      : 491
Average Marks    : 81.83
Highest Mark     : 94
Lowest Mark      : 62
Sorted Ascending : [62, 76, 81, 88, 90, 94]
Top Scorers (>=80): 4 students (Strong Performance)`,
  referenceCode: `# Practical Project: Student Data Analyser
student_names = ["Arun", "Priya", "Arun", "Karthik", "Divya", "Priya"]
student_marks = [88, 94, 76, 62, 81, 90]

# Remove duplicate student names using set()
unique_students = set(student_names)

# Total, Average, Highest, Lowest
total_marks = sum(student_marks)
average_marks = round(total_marks / len(student_marks), 2)
highest = max(student_marks)
lowest = min(student_marks)

# Sort marks (make a copy so original order is preserved)
sorted_marks = student_marks[:]
sorted_marks.sort()

# Performance summary
top_count = 0
for m in student_marks:
    if m >= 80:
        top_count += 1

print("=== ALPHA FLY STUDENT DATA ANALYSER ===")
print("Raw Entries      :", len(student_names))
print("Unique Students  :", len(unique_students), "->", unique_students)
print("Total Marks      :", total_marks)
print("Average Marks    :", average_marks)
print("Highest Mark     :", highest)
print("Lowest Mark      :", lowest)
print("Sorted Ascending :", sorted_marks)
print(f"Top Scorers (>=80): {top_count} students (Strong Performance)")`,
  walkthrough: [
    'Stores raw student_names and student_marks in two lists.',
    'Converts student_names with set(student_names) to strip duplicates cleanly.',
    'Computes total_marks = sum(student_marks), average = round(total / len, 2), max(), and min().',
    'Uses sorted_marks = student_marks[:] followed by .sort() so marks display lowest-to-highest.',
    'Loops over student_marks to count scores >= 80 and prints the formatted report.'
  ]
};
