export const DAY10_SANDBOX_EXERCISES = [
  {
    id: 'sb10_1',
    title: '1. AIAssistant Inheritance & Polymorphism',
    defaultInput: 'Tell me about OOP, How does GST work?',
    code: `class AIAssistant:
    def __init__(self, name, purpose):
        self.name = name
        self.purpose = purpose
        self.history = []

    def respond(self, q):
        reply = f"[{self.name}] General answer for: {q}"
        self.history.append(reply)
        return reply

class StudentAssistant(AIAssistant):
    def respond(self, q):
        reply = f"[{self.name} - Student] Study OOP classes & 4 pillars for: {q}"
        self.history.append(reply)
        return reply

class BusinessAssistant(AIAssistant):
    def respond(self, q):
        reply = f"[{self.name} - Business] Apply 18% GST & discount logic for: {q}"
        self.history.append(reply)
        return reply

s_bot = StudentAssistant("CampusBot", "Exam Prep")
b_bot = BusinessAssistant("BizBot", "Billing Help")

q1 = input("Ask CampusBot: ")
print(s_bot.respond(q1))

q2 = input("Ask BizBot: ")
print(b_bot.respond(q2))
print("CampusBot history count:", len(s_bot.history))`,
    expectedOutput: `Ask CampusBot: Tell me about OOP
[CampusBot - Student] Study OOP classes & 4 pillars for: Tell me about OOP
Ask BizBot: How does GST work?
[BizBot - Business] Apply 18% GST & discount logic for: How does GST work?
CampusBot history count: 1`
  },
  {
    id: 'sb10_2',
    title: '2. Class vs Instance Vars, @classmethod & @staticmethod',
    defaultInput: '',
    code: `class CourseAdmission:
    institute = "Alpha Fly"
    count = 0

    def __init__(self, student, fee):
        self.student = student
        self.fee = fee
        CourseAdmission.count += 1

    def show(self):
        print(f"{self.student} -> Rs.{self.fee} ({self.institute})")

    @classmethod
    def total_students(cls):
        return cls.count

    @staticmethod
    def calc_gst(amt):
        return round(amt * 0.18, 2)

a1 = CourseAdmission("Arun", 15000)
a2 = CourseAdmission("Kavya", 12000)
a1.show()
a2.show()
print("Total enrolled:", CourseAdmission.total_students())
print("GST on 15000:", CourseAdmission.calc_gst(15000))`,
    expectedOutput: `Arun -> Rs.15000 (Alpha Fly)
Kavya -> Rs.12000 (Alpha Fly)
Total enrolled: 2
GST on 15000: 2700`
  },
  {
    id: 'sb10_3',
    title: '3. Encapsulation (__private, @property & Validation)',
    defaultInput: '',
    code: `class BankWallet:
    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance

    @property
    def balance(self):
        return self.__balance

    def deposit(self, amt):
        if amt > 0:
            self.__balance += amt
        else:
            print("Invalid deposit!")

w = BankWallet("Meena", 2000)
w.deposit(500)
w.deposit(-100)
print("Owner:", w.owner, "| Protected Balance:", w.balance)`,
    expectedOutput: `Invalid deposit!
Owner: Meena | Protected Balance: 2500`
  },
  {
    id: 'sb10_4',
    title: '4. super(), Operator Overloading (__add__) & ABC',
    defaultInput: '',
    code: `class ItemBox:
    def __init__(self, price):
        self.price = price

    def __add__(self, other):
        return ItemBox(self.price + other.price)

b1 = ItemBox(450)
b2 = ItemBox(550)
total_box = b1 + b2
print("Combined Box Price: Rs.", total_box.price)

class Parent:
    def __init__(self, role):
        self.role = role

class Child(Parent):
    def __init__(self, role, tool):
        super().__init__(role)
        self.tool = tool

    def describe(self):
        print(f"Role: {self.role} | Uses: {self.tool}")

c = Child("Developer", "Python OOP")
c.describe()`,
    expectedOutput: `Combined Box Price: Rs. 1000
Role: Developer | Uses: Python OOP`
  }
];

export const DAY10_EXERCISES = [
  // 5 Beginner Exercises
  {
    num: 1,
    level: 'Beginner',
    title: 'First Book Class & Two Objects',
    problem: 'Create a Book class with __init__(self, title, author, price) and a display() method. Instantiate two different Book objects and print both.',
    output: `Python Basics by Arun - Rs.399\nAgentic AI by Priya - Rs.599`,
    hint: 'Store self.title = title inside __init__ and print using an f-string inside display(self).',
    solution: `class Book:
    def __init__(self, title, author, price):
        self.title = title
        self.author = author
        self.price = price

    def display(self):
        print(f"{self.title} by {self.author} - Rs.{self.price}")

b1 = Book("Python Basics", "Arun", 399)
b2 = Book("Agentic AI", "Priya", 599)
b1.display()
b2.display()`
  },
  {
    num: 2,
    level: 'Beginner',
    title: 'Rectangle Area & Perimeter Class',
    problem: 'Build a Rectangle class taking length and width in __init__, with area() and perimeter() methods returning numbers.',
    output: `Area: 50 | Perimeter: 30`,
    hint: 'Return self.length * self.width for area and 2 * (self.length + self.width) for perimeter.',
    solution: `class Rectangle:
    def __init__(self, length, width):
        self.length = length
        self.width = width

    def area(self):
        return self.length * self.width

    def perimeter(self):
        return 2 * (self.length + self.width)

r = Rectangle(10, 5)
print(f"Area: {r.area()} | Perimeter: {r.perimeter()}")`
  },
  {
    num: 3,
    level: 'Beginner',
    title: 'Class Variable Counter',
    problem: 'Create a Laptop class with a class variable count = 0 that increments inside __init__ each time a Laptop object is created.',
    output: `Laptops created: 3`,
    hint: 'Update Laptop.count += 1 inside __init__.',
    solution: `class Laptop:
    count = 0

    def __init__(self, brand):
        self.brand = brand
        Laptop.count += 1

l1 = Laptop("Dell")
l2 = Laptop("HP")
l3 = Laptop("Lenovo")
print("Laptops created:", Laptop.count)`
  },
  {
    num: 4,
    level: 'Beginner',
    title: 'Simple BankAccount Deposit & Withdraw',
    problem: 'Write a BankAccount class with deposit(amt) and withdraw(amt) that prevents withdrawing more than the available balance.',
    output: `Balance: 3500\nInsufficient funds!`,
    hint: 'Use if amt > self.balance inside withdraw().',
    solution: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amt):
        self.balance += amt

    def withdraw(self, amt):
        if amt > self.balance:
            print("Insufficient funds!")
        else:
            self.balance -= amt

acc = BankAccount("Siva", 5000)
acc.withdraw(1500)
print("Balance:", acc.balance)
acc.withdraw(5000)`
  },
  {
    num: 5,
    level: 'Beginner',
    title: 'Static Helper Utility Method',
    problem: 'Write a MathTools class with a @staticmethod is_even(n) returning True or False without needing an object instance.',
    output: `True\nFalse`,
    hint: 'Decorate def is_even(n): with @staticmethod and do not include self.',
    solution: `class MathTools:
    @staticmethod
    def is_even(n):
        return n % 2 == 0

print(MathTools.is_even(14))
print(MathTools.is_even(9))`
  },

  // 5 Intermediate Exercises
  {
    num: 6,
    level: 'Intermediate',
    title: 'Encapsulated Student Marks (@property)',
    problem: 'Create a StudentScore class holding _marks privately, with a @property getter and @marks.setter rejecting values outside 0..100.',
    output: `Invalid mark: must be 0 to 100\nValid mark stored: 88`,
    hint: 'Define @property def marks(self) and @marks.setter def marks(self, val).',
    solution: `class StudentScore:
    def __init__(self, marks=0):
        self._marks = marks

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, val):
        if 0 <= val <= 100:
            self._marks = val
        else:
            print("Invalid mark: must be 0 to 100")

s = StudentScore()
s.marks = 120
s.marks = 88
print("Valid mark stored:", s.marks)`
  },
  {
    num: 7,
    level: 'Intermediate',
    title: 'Inheritance with super() for Teachers',
    problem: 'Create Staff(name, salary) and child Teacher(name, salary, subject) calling super().__init__() and printing complete profile details.',
    output: `Karthik | Rs.32000 | Teaches Python`,
    hint: 'Call super().__init__(name, salary) as the first line in Teacher.__init__.',
    solution: `class Staff:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

class Teacher(Staff):
    def __init__(self, name, salary, subject):
        super().__init__(name, salary)
        self.subject = subject

    def show(self):
        print(f"{self.name} | Rs.{self.salary} | Teaches {self.subject}")

t = Teacher("Karthik", 32000, "Python")
t.show()`
  },
  {
    num: 8,
    level: 'Intermediate',
    title: '@classmethod Factory Method',
    problem: 'Add a @classmethod from_string(cls, data_str) to Student that parses "Anitha-92" and returns a Student("Anitha", 92) instance.',
    output: `Student: Anitha | Score: 92`,
    hint: 'Split data_str with "-" and return cls(name, int(score)).',
    solution: `class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    @classmethod
    def from_string(cls, data_str):
        name, score = data_str.split("-")
        return cls(name, int(score))

s = Student.from_string("Anitha-92")
print(f"Student: {s.name} | Score: {s.score}")`
  },
  {
    num: 9,
    level: 'Intermediate',
    title: 'Polymorphic Shape Area Override',
    problem: 'Create base class Shape and child classes Square(side) and Circle(radius), each overriding area(). Loop over a list [Square(4), Circle(3)] and print areas.',
    output: `Area: 16\nArea: 28.26`,
    hint: 'Use round(3.14 * self.radius * self.radius, 2) for Circle.',
    solution: `class Shape:
    def area(self):
        return 0

class Square(Shape):
    def __init__(self, side): self.side = side
    def area(self): return self.side * self.side

class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self): return round(3.14 * self.r * self.r, 2)

for s in [Square(4), Circle(3)]:
    print("Area:", s.area())`
  },
  {
    num: 10,
    level: 'Intermediate',
    title: 'Operator Overloading (__add__) on Salary',
    problem: 'Create a BonusWallet(amount) class overriding __add__ so combining BonusWallet(1200) + BonusWallet(800) yields BonusWallet(2000).',
    output: `Total Bonus: Rs.2000`,
    hint: 'Return BonusWallet(self.amount + other.amount) inside def __add__(self, other).',
    solution: `class BonusWallet:
    def __init__(self, amount):
        self.amount = amount

    def __add__(self, other):
        return BonusWallet(self.amount + other.amount)

total = BonusWallet(1200) + BonusWallet(800)
print(f"Total Bonus: Rs.{total.amount}")`
  },

  // 3 Challenge Exercises
  {
    num: 11,
    level: 'Challenge',
    title: 'Abstract PaymentProcessor Using ABC',
    problem: 'Define abstract class PaymentProcessor(ABC) with @abstractmethod process(amount). Implement CashProcessor and NetBankingProcessor and test both.',
    output: `Cash received: Rs.1500\nNetBanking paid: Rs.1500`,
    hint: 'Import from abc import ABC, abstractmethod.',
    solution: `from abc import ABC, abstractmethod

class PaymentProcessor(ABC):
    @abstractmethod
    def process(self, amount):
        pass

class CashProcessor(PaymentProcessor):
    def process(self, amount):
        print(f"Cash received: Rs.{amount}")

class NetBankingProcessor(PaymentProcessor):
    def process(self, amount):
        print(f"NetBanking paid: Rs.{amount}")

for p in [CashProcessor(), NetBankingProcessor()]:
    p.process(1500)`
  },
  {
    num: 12,
    level: 'Challenge',
    title: 'Multilevel Inheritance Chain for AI Agents',
    problem: 'Build BaseTool -> TextTool(BaseTool) -> SummarizerAgent(TextTool) where each level adds a capability and run_pipeline() executes all steps.',
    output: `Log: Starting pipeline\nCleaned: learn python oop\nSummary: 3 words processed.`,
    hint: 'Keep helper methods like log() in BaseTool and clean_text() in TextTool so SummarizerAgent inherits both.',
    solution: `class BaseTool:
    def log(self, msg):
        print("Log:", msg)

class TextTool(BaseTool):
    def clean(self, text):
        cleaned = text.strip().lower()
        print("Cleaned:", cleaned)
        return cleaned

class SummarizerAgent(TextTool):
    def run_pipeline(self, raw):
        self.log("Starting pipeline")
        c = self.clean(raw)
        print(f"Summary: {len(c.split())} words processed.")

agent = SummarizerAgent()
agent.run_pipeline("  Learn Python OOP  ")`
  },
  {
    num: 13,
    level: 'Challenge',
    title: 'Multiple Inheritance + History Log Mixin',
    problem: 'Create Mixin LoggerMixin with log(msg) and BaseBot with reply(text). Combine them in SmartBot(BaseBot, LoggerMixin) to reply AND log automatically.',
    output: `Reply: Hi Student!\n[LOG] Replied to: Hi`,
    hint: 'Inside SmartBot.handle(text), call both self.reply(text) and self.log(...).',
    solution: `class BaseBot:
    def reply(self, text):
        print(f"Reply: {text} Student!")

class LoggerMixin:
    def log(self, entry):
        print("[LOG]", entry)

class SmartBot(BaseBot, LoggerMixin):
    def handle(self, text):
        self.reply(text)
        self.log("Replied to: " + text)

bot = SmartBot()
bot.handle("Hi")`
  }
];

export const DAY10_MCQS = [
  {
    q: 'Which special method runs automatically when you instantiate a new Python object?',
    opts: ['__start__()', '__init__()', '__create__()', '__main__()'],
    ans: 1,
    exp: 'The constructor method __init__(self, ...) runs automatically every time a new object is created from a class.'
  },
  {
    q: 'What does the first parameter `self` represent inside an instance method?',
    opts: [
      'The parent module file',
      'The specific object instance currently calling the method',
      'A global counter variable',
      'A static class keyword'
    ],
    ans: 1,
    exp: 'self points to the exact object instance so self.name and self.balance stay separate per object.'
  },
  {
    q: 'How do you make an attribute private (triggering Python name mangling)?',
    opts: ['private balance', '_balance', '__balance', '@private balance'],
    ans: 2,
    exp: 'Two leading underscores (__balance) trigger name mangling into _ClassName__balance so outside code cannot accidentally overwrite it.'
  },
  {
    q: 'Which decorator defines a method that receives the class (`cls`) instead of an object instance (`self`)?',
    opts: ['@staticmethod', '@classmethod', '@property', '@abstractmethod'],
    ans: 1,
    exp: '@classmethod receives cls as its first parameter and can modify class variables or act as an alternative constructor.'
  },
  {
    q: 'What is the purpose of super() inside a child class?',
    opts: [
      'To delete the parent class',
      'To call methods or __init__() from the parent class',
      'To convert a dict into an object',
      'To skip polymorphism'
    ],
    ans: 1,
    exp: 'super().__init__(...) lets a child class reuse the parent class initialization cleanly without repeating code.'
  },
  {
    q: 'Which OOP pillar describes two child classes implementing the same method name (e.g., respond()) differently?',
    opts: ['Encapsulation', 'Abstraction', 'Polymorphism', 'Recursion'],
    ans: 2,
    exp: 'Polymorphism ("many forms") allows StudentAssistant.respond() and BusinessAssistant.respond() to behave differently under the same method name.'
  },
  {
    q: 'How does Python implement Duck Typing?',
    opts: [
      'It checks strict parent types before calling any method',
      'If an object provides the expected method (like .speak()), Python executes it regardless of class hierarchy',
      'It forces every class to inherit from Duck',
      'It only works on numbers'
    ],
    ans: 1,
    exp: 'In Duck Typing, Python cares about what methods an object supports rather than requiring a specific parent class.'
  },
  {
    q: 'Which dunder method lets you customize the + operator between two custom objects?',
    opts: ['__plus__', '__sum__', '__add__', '__concat__'],
    ans: 2,
    exp: 'Defining __add__(self, other) enables operator overloading with obj1 + obj2.'
  },
  {
    q: 'Which module provides ABC and @abstractmethod for Abstraction in Python?',
    opts: ['abstract', 'abc', 'oop', 'typing_abc'],
    ans: 1,
    exp: 'Python includes the built-in abc module: from abc import ABC, abstractmethod.'
  },
  {
    q: 'What happens if you try to create an object directly from an abstract class containing an @abstractmethod?',
    opts: [
      'It succeeds and skips the abstract method',
      'Python raises a TypeError',
      'It converts into a tuple',
      'It prints None'
    ],
    ans: 1,
    exp: 'Python raises TypeError because abstract classes serve as incomplete contracts meant to be implemented by child classes.'
  }
];

export const DAY10_SHORT_ANSWERS = [
  {
    q: '1. What is the difference between a class and an object?',
    a: 'A class is the blueprint or template (like a Student Admission Form defining name, course, and fee), whereas an object is an actual concrete instance built from that blueprint (like Student("Arun", "GenAI", 15000)).'
  },
  {
    q: '2. Differentiate instance variables and class variables.',
    a: 'Instance variables are defined using self.attr inside __init__ and belong uniquely to each object. Class variables are defined directly inside the class body outside methods and are shared across all objects of that class.'
  },
  {
    q: '3. How does encapsulation protect object data, and what is @property?',
    a: 'Encapsulation bundles attributes and methods together and marks internal fields private (__balance) so outside code uses validated getter/setter methods. @property lets developers write clean getter/setter validation while users keep natural dot access (obj.salary).'
  },
  {
    q: '4. Compare Single, Multilevel, Multiple, and Hierarchical inheritance.',
    a: 'Single: 1 Parent -> 1 Child. Multilevel: Grandparent -> Parent -> Child chain. Multiple: 2+ Parents -> 1 Child combining both feature sets. Hierarchical: 1 Parent -> multiple Child classes sharing the base features.'
  },
  {
    q: '5. Explain how Abstraction (ABC) differs from Encapsulation.',
    a: 'Encapsulation focuses on hiding sensitive internal data and enforcing access control (__attr, setters). Abstraction focuses on hiding complex implementation details and enforcing a clean contract (@abstractmethod) that child classes must implement.'
  }
];

export const DAY10_CODING_QUESTIONS = [
  {
    num: 1,
    title: 'Constructor & Method on Course Class',
    problem: 'Create a Course class with title, fee, and a discount(pct) method returning the net fee after discount.',
    output: `Course: Agentic AI | Net Fee: Rs.13500.0`,
    solution: `class Course:
    def __init__(self, title, fee):
        self.title = title
        self.fee = fee

    def net_fee(self, pct):
        return round(self.fee * (1 - pct / 100), 2)

c = Course("Agentic AI", 15000)
print(f"Course: {c.title} | Net Fee: Rs.{c.net_fee(10)}")`
  },
  {
    num: 2,
    title: 'Encapsulated Price with @property',
    problem: 'Create an Item class storing _price privately, refusing negative values via @price.setter.',
    output: `Invalid price!\nPrice: Rs.499`,
    solution: `class Item:
    def __init__(self, price):
        self._price = price

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, val):
        if val < 0:
            print("Invalid price!")
        else:
            self._price = val

it = Item(499)
it.price = -50
print(f"Price: Rs.{it.price}")`
  },
  {
    num: 3,
    title: 'Polymorphic Salary Method in Child Classes',
    problem: 'Create base Employee and child Developer (fixed bonus) & Trainer (per_session bonus) overriding monthly_pay().',
    output: `Dev Pay: Rs.45000\nTrainer Pay: Rs.36000`,
    solution: `class Employee:
    def __init__(self, name, base):
        self.name = name
        self.base = base
    def monthly_pay(self):
        return self.base

class Developer(Employee):
    def monthly_pay(self):
        return self.base + 5000

class Trainer(Employee):
    def monthly_pay(self):
        return self.base + 6000

print("Dev Pay: Rs." + str(Developer("Arun", 40000).monthly_pay()))
print("Trainer Pay: Rs." + str(Trainer("Divya", 30000).monthly_pay()))`
  }
];

export const DAY10_ASSIGNMENT = {
  title: 'Day 10 Assignment: Employee Management System (All 4 OOP Pillars)',
  requirements: [
    'Abstraction: Make an abstract base class StaffRule(ABC) with @abstractmethod calculate_salary() (or inherit Employee from StaffRule).',
    'Encapsulation: Store sensitive employee base salary in a private attribute __base_salary with safe getter/setter validation.',
    'Inheritance: Create Developer(Employee) and Trainer(Employee) child classes using super().__init__().',
    'Polymorphism: Override calculate_salary() differently in Developer (base + project bonus) vs Trainer (base + batch allowance).',
    'Display clean formatted employee information and salary slips for at least 1 Developer and 1 Trainer object.'
  ],
  sampleInput: `Developer("AF201", "Karthik", 40000, bonus=6000)
Trainer("AF202", "Meena", 32000, batches=4, per_batch=1500)`,
  expectedOutput: `[Developer] ID: AF201 | Name: Karthik | Final Salary: Rs.46000
[Trainer]   ID: AF202 | Name: Meena   | Final Salary: Rs.38000`
};

export const DAY10_SUMMARY = {
  keyConcepts: [
    'Classes define blueprints with attributes and methods; Objects are independent runtime instances created from classes.',
    '__init__(self, ...) initializes each new object cleanly; self binds attributes to that exact instance.',
    'Instance methods take self, @classmethod takes cls (class-wide logic), and @staticmethod provides pure helper functions.',
    'The Four Pillars of OOP — Encapsulation (__private / @property), Inheritance (Parent/Child + super()), Polymorphism (overriding, duck typing, __add__), and Abstraction (ABC / @abstractmethod) — make software and AI systems clean and scalable.'
  ],
  commonMistakes: [
    'Forgetting self as the first parameter inside an instance method (causes TypeError when calling obj.method()).',
    'Modifying a mutable class variable (like history = []) instead of initializing self.history = [] inside __init__(), causing all objects to share one list!',
    'Calling a child constructor without super().__init__() and wondering why parent attributes are missing.',
    'Trying to instantiate an abstract base class (ABC) directly before overriding all @abstractmethod methods.',
    'Directly accessing obj.__private_attr outside the class instead of using getters or @property.'
  ],
  importantSyntax: `from abc import ABC, abstractmethod

class BaseAgent(ABC):
    platform = "Alpha Fly"

    def __init__(self, name, secret_key):
        self.name = name
        self.__secret_key = secret_key   # Encapsulation

    @abstractmethod
    def act(self, task):                 # Abstraction
        pass

class StudyAgent(BaseAgent):             # Inheritance
    def act(self, task):                 # Polymorphism
        return f"[{self.name}] Solving: {task}"

bot = StudyAgent("EduBot", "KEY123")
print(bot.act("Python OOP"))`,
  revisionQuestions: [
    'Why must mutable lists like self.history = [] be created inside __init__() rather than as a class variable?',
    'What is the difference between _name and __name in Python classes?',
    'When do you choose @staticmethod instead of @classmethod?',
    'How does super().__init__() reduce duplicate code in inheritance?',
    'Why do AI frameworks like LangChain and PyTorch use base classes with overridable methods?'
  ]
};
