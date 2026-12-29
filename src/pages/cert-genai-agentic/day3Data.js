export const DAY3_SECTIONS = [
  { id: 'd3_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd3_python_setup', num: 2, title: '2. Python Fundamentals & Environment Setup', short: 'Setup & Basics' },
  { id: 'd3_vars_types_input', num: 3, title: '3. Variables, Data Types & User Input', short: 'Variables & Types' },
  { id: 'd3_code_practice', num: 4, title: '4. Code Examples & Practice', short: 'Practice & Errors' },
  { id: 'd3_practicals', num: 5, title: '5. Practical Activities', short: '120-Min Practicals' },
  { id: 'd3_assignment_project', num: 6, title: '6. Assignment & Mini Project', short: 'Project, Tasks & Q&A' },
  { id: 'd3_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 3 Summary', short: '20-MCQ Quiz & Summary' }
];

export const DAY3_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'Python for AI',
  day: 3,
  title: 'Python Fundamentals – Setup, Variables and Data Types',
  level: 'Absolute Beginner',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'No programming experience'
};

export const DAY3_OBJECTIVES = [
  'Understand programming fundamentals.',
  'Understand why Python is used in AI.',
  'Install and configure Python and VS Code.',
  'Understand basic Python syntax and comments.',
  'Write and run your first Python program.',
  'Understand variables and naming rules.',
  'Identify core data types (int, float, str, bool, None).',
  'Accept user input using input().',
  'Display clean formatted output with print() and f-strings.',
  'Perform basic type conversion safely.',
  'Build simple Python programs independently.'
];

export const WHY_PYTHON_FOR_AI = [
  {
    title: 'Connects to LLMs & AI APIs',
    desc: 'OpenAI, Gemini, Claude, and Perplexity provide official Python libraries so a few lines of Python can call an AI model.'
  },
  {
    title: 'Powers Agentic AI Frameworks',
    desc: 'Popular agent builders like LangChain, CrewAI, AutoGen, and Agno are written primarily in Python.'
  },
  {
    title: 'Reads Cleanly Like English',
    desc: 'No heavy brackets or semicolons. Beginners can focus on AI logic and business automation instead of complex punctuation.'
  },
  {
    title: 'Ready-Made AI Ecosystem',
    desc: 'Libraries for data (Pandas, NumPy), automation, PDF reading, and chatbots work seamlessly together in Python.'
  }
];

export const PROGRAMMING_BASICS = [
  {
    term: 'What is Programming?',
    plain: 'Writing clear, step-by-step instructions so a computer knows what task to perform.',
    analogy: 'Like giving a numbered cooking recipe to a new kitchen helper—every step must be clear and in order.'
  },
  {
    term: 'Programming Language',
    plain: 'A structured language (like Python, Java, or C) that bridges human thinking and computer circuits.',
    analogy: 'Just like Tamil or English helps people communicate, Python helps us give exact instructions to computers.'
  },
  {
    term: 'Why Do We Need It?',
    plain: 'To automate repetitive work, process thousands of records accurately, and build websites, apps, and AI agents.',
    analogy: 'Instead of calculating 500 student fee receipts by hand, one short script computes all of them in 1 second.'
  },
  {
    term: 'How Computers Understand Code',
    plain: 'Computers only understand 0s and 1s (binary). An Interpreter (Python) translates our readable code line by line into machine instructions.',
    analogy: 'Python acts like a live bilingual translator translating English commands into binary signals for your CPU.'
  },
  {
    term: 'Source Code & Syntax',
    plain: 'Source code is the text file (.py) you write. Syntax is the grammar rule of the language (spelling, quotes, parentheses).',
    analogy: 'Just as English needs proper spelling and full stops, Python requires matching quotes and parentheses.'
  },
  {
    term: 'Program Execution & Other Languages',
    plain: 'Running the source code so Python executes top-to-bottom and prints results. Other languages include JavaScript (web), Java (apps), C++ (games/OS), SQL (databases).',
    analogy: 'Writing a recipe is Source Code; cooking the dish step by step is Program Execution.'
  }
];

export const PYTHON_INTRO_DETAILS = {
  what: 'Python is a high-level, interpreted, beginner-friendly programming language widely used in Artificial Intelligence, Automation, Data Science, and Web Apps.',
  history: 'Created in the late 1980s and officially released in 1991 by Guido van Rossum in the Netherlands. Named after the comedy show "Monty Python’s Flying Circus", not the snake!',
  features: [
    'Simple English-like syntax (easy to read and write)',
    'Interpreted language (runs line by line, easy to test)',
    'Cross-platform (runs on Windows, Mac, and Linux)',
    'Huge standard library and free AI/data packages',
    'Dynamically typed (no need to declare variable types manually)'
  ],
  advantages: [
    'Fastest language for beginners to learn and build real projects',
    '#1 language for Generative AI, Machine Learning, and Agentic AI',
    'Reduces lines of code compared to Java or C++',
    'Massive global community and job demand in India and worldwide'
  ],
  limitations: [
    'Slower raw execution speed than C/C++ (though AI libraries use C under the hood)',
    'Not commonly used for native mobile apps (Android/iOS)',
    'Requires careful indentation (spaces) to avoid errors'
  ],
  whyBeginnerFriendly: 'Printing a message in Python takes 1 line: print("Hello"). There are no complicated main classes, semicolons, or memory pointers to memorise on Day 1.',
  whyPopularInAI: 'Almost every modern LLM SDK, machine learning library (PyTorch, TensorFlow, Scikit-learn), and AI agent tool supports Python first.'
};

export const PYTHON_8_APPLICATIONS = [
  { area: 'Artificial Intelligence', use: 'Smart rule systems, voice assistants, and image recognition tools.' },
  { area: 'Machine Learning', use: 'Predicting house prices, customer churn, or bank loan eligibility from past data.' },
  { area: 'Generative AI', use: 'Calling LLM APIs to draft emails, summarise PDFs, and build study assistants.' },
  { area: 'Agentic AI', use: 'Building autonomous agents that search the web, read files, and complete multi-step tasks.' },
  { area: 'Data Science', use: 'Cleaning messy Excel/CSV files and discovering hidden patterns.' },
  { area: 'Business Automation', use: 'Sending automated fee reminders, renaming files, and preparing daily GST bills.' },
  { area: 'Web Development', use: 'Building scalable website backends using Django, Flask, or FastAPI.' },
  { area: 'Data Analytics', use: 'Calculating monthly sales totals, branch profits, and visual dashboards.' }
];

export const ENV_SETUP_STEPS = [
  {
    step: '1. Download Python (Windows)',
    details: 'Visit python.org/downloads and download the latest Python 3 installer for Windows.',
    tip: 'Use the official site only so you get pip and IDLE cleanly.',
    linkLabel: 'Official Python Downloads',
    linkUrl: 'https://www.python.org/downloads/'
  },
  {
    step: '2. Tick "Add python.exe to PATH"',
    details: 'On the very first installer screen, CHECK the box "Add python.exe to PATH" at the bottom before clicking "Install Now".',
    tip: 'Skipping this checkbox is the #1 beginner mistake—it makes the "python" command unrecognised later!'
  },
  {
    step: '3. Verify Python Version in Terminal',
    details: 'Open Command Prompt or PowerShell and check your installed Python version.',
    code: 'python --version\npy --version',
    tip: 'Use "python --version" as standard (all OS). On Windows, if "python" fails, try "py --version" which uses the Windows Python Launcher.'
  },
  {
    step: '4. Install VS Code',
    details: 'Download and install Visual Studio Code (free lightweight code editor used by AI developers).',
    linkLabel: 'Official VS Code Download',
    linkUrl: 'https://code.visualstudio.com/',
    tip: 'Accept default options during VS Code setup.'
  },
  {
    step: '5. Install the Python Extension in VS Code',
    details: 'Open VS Code -> click Extensions icon (Ctrl+Shift+X) -> search "Python" (by Microsoft) -> click Install.',
    tip: 'This adds colour syntax highlighting, autocomplete, and the Play button.'
  },
  {
    step: '6. Create & Run Your First .py File',
    details: 'Open a folder -> New File -> name it hello.py -> type print("Hello, World!") -> open Integrated Terminal (Ctrl+`) and run:',
    code: 'python hello.py',
    tip: 'Always save your file (Ctrl+S) before running it, or old code will execute!'
  }
];

export const INSTALL_ERRORS = [
  {
    err: "'python' is not recognized as an internal or external command",
    cause: '"Add python.exe to PATH" was not ticked during installation.',
    fix: 'Run "py --version" on Windows, or re-run the Python installer -> Modify/Repair -> check "Add Python to environment variables" -> restart terminal.'
  },
  {
    err: 'Microsoft Store opens when typing python',
    cause: 'Windows has an empty app execution alias pointing to the Store.',
    fix: 'Install official Python from python.org with PATH checked, or search "Manage app execution aliases" in Windows Settings and turn off python.exe / python3.exe.'
  },
  {
    err: 'Nothing prints when clicking Run',
    cause: 'The file was not saved after typing your code.',
    fix: 'Look for the white dot on the file tab in VS Code. Press Ctrl+S to save, then run "python filename.py" again.'
  }
];

export const FIRST_PROGRAM_EXAMPLES = [
  {
    title: 'Greeting the World',
    code: '# My very first Python program\nprint("Hello, World!")',
    output: 'Hello, World!',
    lineNotes: [
      'Line 1 (# ...): Single-line comment. Python ignores this line; it is for humans to read.',
      'Line 2: print() is a built-in function. Parentheses () hold what to display, and quotes "" mark the text string.'
    ]
  },
  {
    title: 'Welcome Message for Alpha Fly',
    code: '# Printing institute and course details\nprint("Welcome to Alpha Fly")\nprint("Generative AI and Agentic AI")',
    output: 'Welcome to Alpha Fly\nGenerative AI and Agentic AI',
    lineNotes: [
      'Line 2 prints "Welcome to Alpha Fly" and automatically moves to a new line.',
      'Line 3 prints "Generative AI and Agentic AI" on the second line.'
    ]
  }
];

export const FIRST_PROGRAM_CONCEPTS = [
  { term: 'print() function', desc: 'Displays text, numbers, or variable values onto the output screen.' },
  { term: 'Parentheses ()', desc: 'Required brackets right after print that carry the value you want to show.' },
  { term: 'Strings', desc: 'Any sequence of characters (letters, words, symbols) wrapped inside quotes.' },
  { term: 'Quotation marks', desc: 'Single quotes (\'...\') or double quotes ("...") tell Python "this is text, not a command".' },
  { term: 'Output', desc: 'The final result shown in the terminal or console after Python executes your code.' },
  { term: 'Comments (#)', desc: 'Notes starting with # that Python skips completely. Used to explain code to humans.' }
];

export const VARIABLE_RULES = [
  { rule: 'Start with a letter (a-z, A-Z) or underscore (_)', valid: 'student_name, _fee, age1', invalid: '1student, 99price' },
  { rule: 'Only letters, digits (0-9), and underscores (_) allowed', valid: 'course_fee_2026', invalid: 'course-fee, student name, total$' },
  { rule: 'No spaces inside a variable name', valid: 'first_name', invalid: 'first name' },
  { rule: 'Cannot use Python reserved keywords', valid: 'student_class, print_msg', invalid: 'class, print, True, None' },
  { rule: 'Case-sensitive (age, Age, AGE are 3 different variables)', valid: 'age = 20  # distinct from Age', invalid: 'Creating name = "Arun" then printing Name' }
];

export const VARIABLE_OPERATIONS_DEMO = [
  {
    label: 'Arun Student Record (Step-by-Step)',
    code: `student_name = "Arun"\nstudent_age = 21\ncourse_name = "Generative AI"\ncourse_fee = 15000\n\nprint(student_name)\nprint(student_age)\nprint(course_name)\nprint(course_fee)`,
    output: `Arun\n21\nGenerative AI\n15000`,
    notes: [
      'student_name = "Arun" stores the text string "Arun" in a memory label called student_name.',
      'student_age = 21 stores the whole number 21 (no quotes needed for numbers).',
      'course_name = "Generative AI" stores the course title string.',
      'course_fee = 15000 stores the integer fee 15000.',
      'The four print() statements read each box and display Arun, 21, Generative AI, and 15000.'
    ]
  },
  {
    label: 'Updating Variable Values & Multiple Assignment',
    code: `# Updating a value\ncourse_fee = 15000\ncourse_fee = 13500   # Updated after scholarship discount\nprint("Updated Fee:", course_fee)\n\n# Multiple variable assignment in one line\ncity, batch, seats = "Theni", "Morning", 25\nprint(city, batch, seats)`,
    output: `Updated Fee: 13500\nTheni Morning 25`,
    notes: [
      'Assigning a new value (13500) replaces the old value (15000) stored in course_fee.',
      'Multiple assignment lets you assign 3 variables cleanly on a single line in matching order.'
    ]
  }
];

export const PYTHON_DATA_TYPES = [
  {
    name: 'Integer (int)',
    badge: 'int',
    color: '#2563eb',
    definition: 'Whole numbers without any decimal point (positive, negative, or zero).',
    syntax: 'variable_name = 25',
    realWorld: 'Student age (21), number of laptops (15), course fee (15000), temperature (-2).',
    code: 'students = 40\nfee = 15000\nprint(students, fee)',
    output: '40 15000',
    commonMistake: 'Putting quotes around numbers like fee = "15000" makes it text (str), so math like fee + 500 fails!',
    practiceQ: 'Store your birth year (e.g., 2004) in a variable birth_year and print it.'
  },
  {
    name: 'Float (float)',
    badge: 'float',
    color: '#059669',
    definition: 'Numbers that contain a decimal point for fractional values.',
    syntax: 'variable_name = 85.5',
    realWorld: 'Exam percentage (85.5), GST rate (18.0), petrol price (102.65), AI temperature (0.7).',
    code: 'percentage = 85.5\ngst_rate = 18.0\nprint(percentage, gst_rate)',
    output: '85.5 18.0',
    commonMistake: 'Using a comma instead of a dot (85,5) creates two separate numbers instead of a decimal.',
    practiceQ: 'Create a variable discount_percent = 12.5 and print it.'
  },
  {
    name: 'String (str)',
    badge: 'str',
    color: '#7c3aed',
    definition: 'Text data enclosed inside single (\'...\') or double ("...") quotation marks.',
    syntax: 'variable_name = "Alpha Fly"',
    realWorld: 'Student name ("Priya"), city ("Madurai"), phone code ("+91"), AI prompt text.',
    code: 'name = "Priya"\ncourse = \'GenAI\'\nprint(name, course)',
    output: 'Priya GenAI',
    commonMistake: 'Forgetting the closing quote or mixing quotes like "Priya\' causes SyntaxError.',
    practiceQ: 'Store your hometown in a variable hometown and print a greeting.'
  },
  {
    name: 'Boolean (bool)',
    badge: 'bool',
    color: '#d97706',
    definition: 'Logical data type that holds only one of two values: True or False.',
    syntax: 'is_active = True',
    realWorld: 'Fee paid status (True/False), AI model available (True), seat full (False).',
    code: 'is_student = True\nhas_completed = False\nprint(is_student, has_completed)',
    output: 'True False',
    commonMistake: 'Writing true or false in lowercase (must be capital T and F: True, False, without quotes!).',
    practiceQ: 'Create is_enrolled = True and check its type using type(is_enrolled).'
  },
  {
    name: 'NoneType (None)',
    badge: 'NoneType',
    color: '#475569',
    definition: 'Represents "nothing" or an empty/unknown value intentionally left blank.',
    syntax: 'certificate_id = None',
    realWorld: 'A new student whose ID card number or final exam score is not assigned yet.',
    code: 'middle_name = None\nprint(middle_name)\nprint(type(middle_name))',
    output: "None\n<class 'NoneType'>",
    commonMistake: 'Writing "None" in quotes makes it a word string, not empty None.',
    practiceQ: 'Create exam_score = None and print both its value and type().'
  }
];

export const TYPE_CHECKING_EXAMPLE = {
  code: `name = "Priya"\nage = 20\npercentage = 85.5\nis_student = True\n\nprint(type(name))\nprint(type(age))\nprint(type(percentage))\nprint(type(is_student))`,
  output: `<class 'str'>\n<class 'int'>\n<class 'float'>\n<class 'bool'>`,
  explanation: [
    'type(name) returns <class \'str\'> because "Priya" is wrapped in quotes.',
    'type(age) returns <class \'int\'> because 20 is a whole number.',
    'type(percentage) returns <class \'float\'> because 85.5 has a decimal point.',
    'type(is_student) returns <class \'bool\'> because True is a Boolean value.'
  ]
};

export const USER_INPUT_EXAMPLES = [
  {
    title: 'Accepting Student Name & Age',
    code: `name = input("Enter your name: ")\nage = int(input("Enter your age: "))\n\nprint("Student Name:", name)\nprint("Student Age:", age)`,
    sampleInput: 'Enter your name: Karthik\nEnter your age: 21',
    output: 'Student Name: Karthik\nStudent Age: 21',
    whyNote: 'input() ALWAYS returns text (str) even if the user types digits like 21. Wrapping with int(...) converts "21" into the integer 21 so math works.'
  },
  {
    title: 'Accepting Small Shop Item Details',
    code: `shop_name = input("Enter shop name: ")\nitem = input("Enter item name: ")\nprice = float(input("Enter item price (Rs): "))\nqty = int(input("Enter quantity: "))\n\ntotal = price * qty\nprint(f"{shop_name} Bill -> {item}: Rs {total}")`,
    sampleInput: 'Enter shop name: Sri Murugan Stores\nEnter item name: Notebook\nEnter item price (Rs): 45.5\nEnter quantity: 4',
    output: 'Sri Murugan Stores Bill -> Notebook: Rs 182.0',
    whyNote: 'float(input(...)) handles decimal prices like 45.50, while int(input(...)) handles whole-number quantities like 4.'
  }
];

export const TYPE_CONVERSION_GUIDE = [
  {
    fn: 'int(value)',
    purpose: 'Converts text digits or float into a whole integer.',
    code: 'marks = int("88")\nrounded = int(9.8)\nprint(marks + 2, rounded)',
    output: '90 9',
    errorNote: 'int("hello") or int("45.5") directly raises ValueError! Convert "45.5" with float() first.'
  },
  {
    fn: 'float(value)',
    purpose: 'Converts integer or decimal string into a floating-point number.',
    code: 'price = float("199.50")\nfee = float(500)\nprint(price, fee)',
    output: '199.5 500.0',
    errorNote: 'float("Rs 100") raises ValueError because letters "Rs " cannot become a number.'
  },
  {
    fn: 'str(value)',
    purpose: 'Converts numbers or booleans into text strings.',
    code: 'age = 20\nmsg = "Age is " + str(age)\nprint(msg)',
    output: 'Age is 20',
    errorNote: 'Without str(age), doing "Age is " + 20 causes TypeError.'
  },
  {
    fn: 'bool(value)',
    purpose: 'Converts values to True or False (0, 0.0, "", None become False; almost everything else is True).',
    code: 'print(bool(1), bool(0), bool("AI"), bool(""))',
    output: 'True False True False',
    errorNote: 'Warning: bool("False") is True because it is a non-empty text string!'
  },
  {
    fn: 'Automatic (Implicit) Conversion',
    purpose: 'Python automatically upgrades int + float into float so decimal accuracy is not lost.',
    code: 'items_cost = 100        # int\ngst = 18.5              # float\ntotal = items_cost + gst\nprint(total, type(total))',
    output: "118.5 <class 'float'>",
    errorNote: 'Python never auto-converts str + int ("10" + 5) — you must convert explicitly.'
  }
];

export const STRING_FORMATTING_GUIDE = [
  {
    method: '1. String Concatenation (+)',
    desc: 'Joins two or more strings end-to-end using +. Every non-string must be converted with str().',
    code: 'first = "Alpha"\nsecond = "Fly"\nprint(first + " " + second)',
    output: 'Alpha Fly'
  },
  {
    method: '2. Modern f-Strings (Recommended)',
    desc: 'Put f right before the quotes and wrap variable names inside curly braces { }. Clean, readable, and works with numbers automatically!',
    code: `name = "Kumar"\ncourse = "Agentic AI"\n\nprint(f"Welcome {name} to the {course} course.")`,
    output: 'Welcome Kumar to the Agentic AI course.'
  },
  {
    method: '3. Calculation Inside f-Strings',
    desc: 'You can even display quick math totals cleanly inside { }.',
    code: `item = "Mouse"\nprice = 450\nqty = 3\nprint(f"Item: {item} | Total Bill: Rs.{price * qty}")`,
    output: 'Item: Mouse | Total Bill: Rs.1350'
  }
];

export const BEGINNER_ERRORS = [
  {
    title: '1. SyntaxError (Grammar / Punctuation Mistake)',
    wrong: 'print("Welcome to Python)',
    why: 'Missing closing double quote (") or closing parenthesis ). Python cannot finish reading the command.',
    fixed: 'print("Welcome to Python")',
    output: 'Welcome to Python'
  },
  {
    title: '2. Missing Quotation Marks Around Text',
    wrong: 'city = Madurai\nprint(city)',
    why: 'Without quotes, Python thinks Madurai is a variable name instead of text, causing a NameError.',
    fixed: 'city = "Madurai"\nprint(city)',
    output: 'Madurai'
  },
  {
    title: '3. NameError (Misspelled or Uncreated Variable)',
    wrong: 'student_name = "Anitha"\nprint(Student_Name)',
    why: 'Python is case-sensitive. Student_Name with capitals does not exist; only student_name exists.',
    fixed: 'student_name = "Anitha"\nprint(student_name)',
    output: 'Anitha'
  },
  {
    title: '4. TypeError (Mixing Text and Numbers with +)',
    wrong: 'age = 21\nprint("Age: " + age)',
    why: 'You cannot add (+) a string and an integer directly without converting or using an f-string.',
    fixed: 'age = 21\nprint(f"Age: {age}")',
    output: 'Age: 21'
  },
  {
    title: '5. ValueError (Invalid Type Conversion)',
    wrong: 'price = int("fifty")',
    why: 'int() only converts numeric digits like "50", never English words like "fifty".',
    fixed: 'price = int("50")\nprint(price)',
    output: '50'
  },
  {
    title: '6. IndentationError (Accidental Extra Spaces)',
    wrong: 'name = "Raja"\n  print(name)',
    why: 'Line 2 starts with unexpected spaces when no block (function/loop) was started.',
    fixed: 'name = "Raja"\nprint(name)',
    output: 'Raja'
  },
  {
    title: '7. Invalid Variable Name',
    wrong: '2nd_rank = "Deepa"\nfirst name = "Kiran"',
    why: 'Variable names cannot start with a digit (2) or contain spaces.',
    fixed: 'rank_2 = "Deepa"\nfirst_name = "Kiran"\nprint(rank_2, first_name)',
    output: 'Deepa Kiran'
  },
  {
    title: '8. Forgetting int() Around input() Before Math',
    wrong: 'a = input("Num 1: ")  # user types 10\nb = input("Num 2: ")  # user types 20\nprint(a + b)',
    why: 'input() gives strings, so "10" + "20" joins text into "1020" instead of adding to 30!',
    fixed: 'a = int(input("Num 1: "))\nb = int(input("Num 2: "))\nprint(a + b)',
    output: '30'
  }
];
