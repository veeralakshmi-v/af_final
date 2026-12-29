export const DAY10_SECTIONS = [
  { id: 'd10_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd10_classes_methods', num: 2, title: '2. Classes, Objects, Constructors & Methods', short: 'Classes & Methods' },
  { id: 'd10_four_pillars', num: 3, title: '3. Encapsulation, Inheritance, Polymorphism & Abstraction', short: '4 Pillars of OOP' },
  { id: 'd10_practice_sandbox', num: 4, title: '4. Interactive OOP Sandbox & 13 Exercises', short: 'OOP Sandbox & 13 Exercises' },
  { id: 'd10_project', num: 5, title: '5. Practical Project: AI Assistant Class', short: 'AI Assistant Project' },
  { id: 'd10_assignment', num: 6, title: '6. Day 10 Assignment & Assessment', short: 'Employee OOP & Q&A' },
  { id: 'd10_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 10 Summary', short: '10-MCQ Quiz & Summary' }
];

export const DAY10_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'Python for AI',
  day: 10,
  title: 'Python Object-Oriented Programming (OOP)',
  level: 'Beginner to Intermediate',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'Day 9 – Python Functions'
};

export const DAY10_OBJECTIVES = [
  'Understand Object-Oriented Programming (OOP) and how it differs from procedural code.',
  'Design Python classes and instantiate multiple independent objects.',
  'Initialize object attributes cleanly with __init__() constructors and self.',
  'Differentiate instance methods, @classmethod, @staticmethod, and class vs instance variables.',
  'Protect sensitive data using Encapsulation (public, _protected, __private, @property).',
  'Reuse and extend behavior through Single, Multilevel, Multiple, and Hierarchical Inheritance + super().',
  'Apply Polymorphism (overriding, duck typing, operator overloading) and Abstraction (ABC, @abstractmethod).',
  'Connect OOP concepts directly to AI Agents, LLM wrappers, and scalable business software.'
];

export const OOP_INTRO_DATA = {
  cards: [
    {
      title: 'What Is Object-Oriented Programming (OOP)?',
      desc: 'OOP is a way of structuring programs around "Objects" that bundle data (attributes) and actions (methods) together—just like real-world entities such as a Student, BankAccount, or AI Agent.'
    },
    {
      title: 'Advantages of OOP',
      desc: 'Modularity (clean self-contained classes), Reusability (inherit features without rewriting), Security (hide private balance or API keys), and Scalability (easy for teams to expand large software).'
    },
    {
      title: 'Real-World OOP Examples',
      desc: 'A Bike Blueprint (Class) vs Hero Splendor #TN60-1234 (Object); an Alpha Fly Admission Form (Class) vs Individual Students Arun & Kavya (Objects).'
    },
    {
      title: 'How OOP Powers AI Applications',
      desc: 'Every modern AI framework relies on OOP: LLM clients (ChatModel objects holding API config + .generate()), AI Agents (BaseAgent -> ResearchAgent / CodingAgent), VectorStores, and PyTorch nn.Module layers.'
    }
  ],
  proceduralVsOop: [
    { aspect: 'Main Focus', proc: 'Step-by-step functions acting on loose variables', oop: 'Objects bundling attributes + methods together' },
    { aspect: 'Data Security', proc: 'Global/shared data can be modified accidentally', oop: 'Encapsulation protects sensitive attributes (_ / __)' },
    { aspect: 'Code Reuse', proc: 'Copy functions or pass dicts everywhere', oop: 'Inheritance lets Child classes extend Parent classes cleanly' },
    { aspect: 'Best For', proc: 'Small scripts and quick utilities', oop: 'Large apps, LMS platforms, AI Agents, and enterprise backends' }
  ]
};

export const CLASS_OBJECT_DATA = {
  diagram: {
    classTitle: 'Class: Student (Blueprint)',
    classAttrs: 'attributes: name, course, fee',
    classMethods: 'methods: show_card(), apply_discount()',
    objects: [
      { title: 'Object 1: s1', vals: 'name="Arun", course="GenAI", fee=15000' },
      { title: 'Object 2: s2', vals: 'name="Priya", course="Python", fee=8000' }
    ]
  },
  examples: [
    {
      title: 'Defining a Class & Creating Multiple Objects',
      code: `class Student:
    institute = "Alpha Fly"

    def greet(self):
        print("Welcome to", self.institute)

# Create two separate objects
s1 = Student()
s2 = Student()

s1.name = "Arun"
s2.name = "Kavya"

print("Student 1:", s1.name, "| Institute:", s1.institute)
print("Student 2:", s2.name, "| Institute:", s2.institute)
s1.greet()`,
      output: `Student 1: Arun | Institute: Alpha Fly
Student 2: Kavya | Institute: Alpha Fly
Welcome to Alpha Fly`,
      steps: [
        'class Student: defines a blueprint starting with PascalCase naming.',
        's1 = Student() and s2 = Student() allocate two separate objects in memory.',
        'Each object shares the class attribute institute, while holding its own name.'
      ]
    },
    {
      title: 'Attributes & Methods Inside a Class',
      code: `class Product:
    def set_details(self, title, price):
        self.title = title
        self.price = price

    def show_tag(self):
        print(f"Product: {self.title} -> Rs.{self.price}")

p1 = Product()
p1.set_details("Mechanical Keyboard", 1499)
print("Accessed directly:", p1.title)
p1.show_tag()`,
      output: `Accessed directly: Mechanical Keyboard
Product: Mechanical Keyboard -> Rs.1499`,
      steps: [
        'Methods are functions defined inside a class whose first parameter is self.',
        'Dot notation (p1.title and p1.show_tag()) accesses object attributes and runs methods.'
      ]
    }
  ]
};

export const CONSTRUCTOR_DATA = [
  {
    title: '__init__() Constructor & self Keyword',
    desc: '__init__() runs AUTOMATICALLY whenever you create a new object. self refers to the exact object currently being created so each object stores its own separate data.',
    code: `class BankAccount:
    def __init__(self, holder, balance=0):
        self.holder = holder      # Instance attribute
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        print(f"{self.holder}: Deposited Rs.{amount} | New Balance: Rs.{self.balance}")

acc1 = BankAccount("Karthik", 5000)
acc2 = BankAccount("Meena")
acc1.deposit(1500)
acc2.deposit(2000)`,
    output: `Karthik: Deposited Rs.1500 | New Balance: Rs.6500
Meena: Deposited Rs.2000 | New Balance: Rs.2000`,
    steps: [
      'When BankAccount("Karthik", 5000) runs, Python passes the new object as self automatically.',
      'acc2 omits balance so the default parameter balance=0 initializes Meena with Rs.0.',
      'acc1 and acc2 maintain completely independent self.balance values.'
    ]
  },
  {
    title: 'Constructor Validation & AI Model Config Example',
    desc: 'Constructors guarantee every object starts in a valid, ready-to-use state.',
    code: `class AIModelConfig:
    def __init__(self, model_name, temperature=0.7):
        self.model_name = model_name
        self.temperature = temperature

    def summary(self):
        print(f"Loaded {self.model_name} (temp={self.temperature})")

bot_a = AIModelConfig("Alpha-Mini", 0.2)
bot_b = AIModelConfig("Alpha-Creative", 0.9)
bot_a.summary()
bot_b.summary()`,
    output: `Loaded Alpha-Mini (temp=0.2)
Loaded Alpha-Creative (temp=0.9)`,
    steps: [
      'bot_a is deterministic (temp=0.2); bot_b is creative (temp=0.9).',
      'Both come from one single class blueprint!'
    ]
  }
];

export const METHOD_TYPES_DATA = [
  {
    title: '1. Instance Variables vs Class Variables',
    desc: 'Class variables are shared by ALL objects of the class. Instance variables (self.x) belong uniquely to each object.',
    code: `class CourseTicket:
    institute = "Alpha Fly"    # Class variable (shared)
    total_issued = 0

    def __init__(self, student_name):
        self.student_name = student_name   # Instance variable
        CourseTicket.total_issued += 1

t1 = CourseTicket("Siva")
t2 = CourseTicket("Divya")
print(t1.student_name, "-", t1.institute)
print("Total tickets issued:", CourseTicket.total_issued)`,
    output: `Siva - Alpha Fly
Total tickets issued: 2`
  },
  {
    title: '2. Instance, @classmethod & @staticmethod',
    desc: 'Instance methods take self; @classmethod takes cls (works on the class); @staticmethod takes neither (pure utility helper).',
    code: `class FeeHelper:
    gst_rate = 18

    def __init__(self, amount):
        self.amount = amount

    def payable(self):                       # Instance method
        return round(self.amount * (1 + FeeHelper.gst_rate / 100), 2)

    @classmethod
    def update_gst(cls, new_rate):           # Class method
        cls.gst_rate = new_rate

    @staticmethod
    def is_valid_amount(amt):                # Static utility method
        return amt > 0

print("Valid 1000?:", FeeHelper.is_valid_amount(1000))
FeeHelper.update_gst(12)
f = FeeHelper(1000)
print("Payable at 12% GST:", f.payable())`,
    output: `Valid 1000?: True
Payable at 12% GST: 1120.0`
  }
];

export const ENCAPSULATION_DATA = [
  {
    title: 'Public, _Protected & __Private + Name Mangling',
    desc: 'Python signals visibility with underscores: public (anyone can read), _protected (internal convention), __private (Python mangles name to _ClassName__attr to prevent accidental overwrites).',
    code: `class Wallet:
    def __init__(self, owner, pin, balance):
        self.owner = owner          # Public
        self._branch = "Theni"      # Protected (convention)
        self.__pin = pin            # Private (name-mangled)
        self.__balance = balance    # Private

    def get_balance(self):
        return self.__balance

    def add_funds(self, amount):
        if amount > 0:
            self.__balance += amount

w = Wallet("Arjun", 4321, 1200)
print("Owner:", w.owner, "| Branch:", w._branch)
w.add_funds(800)
print("Safe getter balance:", w.get_balance())
# Mangled name exists internally as _Wallet__pin
print("Name mangled read:", w._Wallet__pin)`,
    output: `Owner: Arjun | Branch: Theni
Safe getter balance: 2000
Name mangled read: 4321`,
    steps: [
      'Direct access w.__balance raises AttributeError outside the class.',
      'Getter/setter methods enforce rules (only add amount if amount > 0).',
      'Name mangling transforms __pin into _Wallet__pin under the hood.'
    ]
  },
  {
    title: '@property Decorator (Clean Getters & Setters)',
    desc: '@property lets you validate attributes using clean dot syntax (emp.salary = 25000) while running safety checks behind the scenes.',
    code: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self._salary = salary

    @property
    def salary(self):
        return self._salary

    @salary.setter
    def salary(self, value):
        if value < 5000:
            print("Rejected: Salary cannot be below Rs.5000")
        else:
            self._salary = value

e = Employee("Bala", 18000)
print("Initial:", e.salary)
e.salary = 3000
e.salary = 24000
print("Updated:", e.salary)`,
    output: `Initial: 18000
Rejected: Salary cannot be below Rs.5000
Updated: 24000`,
    steps: [
      '@property turns e.salary read into a method call seamlessly.',
      '@salary.setter intercepts e.salary = ... and blocks invalid low amounts.'
    ]
  }
];

export const INHERITANCE_DIAGRAMS = [
  { name: 'Single Inheritance', chain: ['Person (Parent)', 'Student (Child)'] },
  { name: 'Multilevel Inheritance', chain: ['User (Grandparent)', 'Staff (Parent)', 'Trainer (Child)'] },
  { name: 'Hierarchical Inheritance', chain: ['AIAssistant (Parent)', 'StudentAssistant & BusinessAssistant'] },
  { name: 'Multiple Inheritance', chain: ['Speaker + Coder (2 Parents)', 'TechTrainer (Child)'] }
];

export const INHERITANCE_EXAMPLES = [
  {
    title: 'Single Inheritance + super()',
    code: `class Person:
    def __init__(self, name, city):
        self.name = name
        self.city = city

    def introduce(self):
        print(f"Hi, I am {self.name} from {self.city}.")

class Student(Person):
    def __init__(self, name, city, course):
        super().__init__(name, city)   # Calls Person.__init__
        self.course = course

    def show_course(self):
        print(f"{self.name} is studying {self.course}.")

st = Student("Nivetha", "Madurai", "Agentic AI")
st.introduce()
st.show_course()`,
    output: `Hi, I am Nivetha from Madurai.
Nivetha is studying Agentic AI.`
  },
  {
    title: 'Multilevel & Hierarchical Inheritance',
    code: `class Account:
    def login(self):
        print("Account authenticated.")

class Staff(Account):
    def mark_attendance(self):
        print("Attendance updated.")

class Trainer(Staff):   # Multilevel: Account -> Staff -> Trainer
    def teach(self):
        print("Conducting Python OOP session.")

t = Trainer()
t.login()
t.mark_attendance()
t.teach()`,
    output: `Account authenticated.
Attendance updated.
Conducting Python OOP session.`
  },
  {
    title: 'Multiple Inheritance (Combining Two Parent Classes)',
    code: `class Coder:
    def write_code(self):
        print("Writing Python modules...")

class Mentor:
    def guide(self):
        print("Reviewing student code...")

class AITrainer(Coder, Mentor):
    def status(self):
        print("Ready for AI workshop!")

tr = AITrainer()
tr.write_code()
tr.guide()
tr.status()`,
    output: `Writing Python modules...
Reviewing student code...
Ready for AI workshop!`
  }
];

export const POLYMORPHISM_DATA = [
  {
    title: '1. Method Overriding (Child Customizes Parent Method)',
    code: `class Notification:
    def send(self, msg):
        print("Generic Alert:", msg)

class WhatsAppAlert(Notification):
    def send(self, msg):
        print("[WhatsApp] Sent:", msg)

class EmailAlert(Notification):
    def send(self, msg):
        print("[Email] Delivered:", msg)

for channel in [WhatsAppAlert(), EmailAlert()]:
    channel.send("Day 10 OOP class starts at 10 AM!")`,
    output: `[WhatsApp] Sent: Day 10 OOP class starts at 10 AM!
[Email] Delivered: Day 10 OOP class starts at 10 AM!`
  },
  {
    title: '2. Duck Typing & Operator Overloading (__add__)',
    code: `# Duck Typing: if it has .speak(), Python calls it regardless of class
class ChatModel:
    def speak(self): return "Text reply ready"

class VoiceModel:
    def speak(self): return "Audio reply ready"

def trigger(tool):
    print(tool.speak())

trigger(ChatModel())
trigger(VoiceModel())

# Operator Overloading: customize + using __add__
class CartTotal:
    def __init__(self, amount):
        self.amount = amount
    def __add__(self, other):
        return CartTotal(self.amount + other.amount)

c1 = CartTotal(500)
c2 = CartTotal(350)
merged = c1 + c2
print("Combined Cart Rs.", merged.amount)`,
    output: `Text reply ready
Audio reply ready
Combined Cart Rs. 850`
  }
];

export const ABSTRACTION_DATA = {
  code: `from abc import ABC, abstractmethod

class PaymentGateway(ABC):
    @abstractmethod
    def pay(self, amount):
        pass   # Child classes MUST implement pay()

class UpiPayment(PaymentGateway):
    def pay(self, amount):
        print(f"Paid Rs.{amount} via UPI QR.")

class CardPayment(PaymentGateway):
    def pay(self, amount):
        print(f"Paid Rs.{amount} via Debit Card.")

# gateway = PaymentGateway() -> TypeError! Cannot instantiate abstract class
u = UpiPayment()
c = CardPayment()
u.pay(1500)
c.pay(2500)`,
  output: `Paid Rs.1500 via UPI QR.
Paid Rs.2500 via Debit Card.`,
  steps: [
    'PaymentGateway inherits from ABC (Abstract Base Class) and marks pay() with @abstractmethod.',
    'Nobody can instantiate PaymentGateway() directly—only concrete child classes that implement pay() work.',
    'Abstraction hides complex payment internals while enforcing one consistent interface across all payment types.'
  ]
};

export const FOUR_PILLARS_TABLE = [
  {
    pillar: 'Encapsulation',
    meaning: 'Bundling data & methods and hiding internal private details (__attr).',
    realWorld: 'ATM machine protects PIN & balance; exposes only Withdraw / Check Balance buttons.',
    keyword: '_attr, __attr, @property'
  },
  {
    pillar: 'Inheritance',
    meaning: 'Child class automatically receives attributes & methods from Parent class.',
    realWorld: 'StudentAssistant & BusinessAssistant inherit history tracking from AIAssistant.',
    keyword: 'class Child(Parent):, super()'
  },
  {
    pillar: 'Polymorphism',
    meaning: 'Same method or operator behaves differently depending on object type.',
    realWorld: 'respond() returns study advice in StudentAssistant and GST advice in BusinessAssistant.',
    keyword: 'Method Overriding, Duck Typing, __add__'
  },
  {
    pillar: 'Abstraction',
    meaning: 'Showing essential features while hiding complex background implementation.',
    realWorld: 'Car steering wheel lets you drive without knowing internal engine combustion.',
    keyword: 'ABC, @abstractmethod'
  }
];

export const AI_ASSISTANT_PROJECT = {
  title: 'Practical Project: Rule-Based AI Assistant Class Hierarchy',
  subtitle: 'Demonstrates Classes, Objects, Encapsulation, Inheritance, Method Overriding (Polymorphism) & Conversation History — zero external APIs.',
  requirements: [
    'Create a base AIAssistant class storing assistant name, purpose, and conversation history list.',
    'Provide add_to_history(user_q, reply), show_history(), and respond(question) methods.',
    'Create a StudentAssistant child class overriding respond() for syllabus, Python, and exam queries.',
    'Create a BusinessAssistant child class overriding respond() for GST, billing, and sales queries.',
    'Provide a menu-driven loop letting learners switch assistants, ask questions, and view chat history.'
  ],
  sampleInput: `Mode: 1 (StudentAssistant) -> "How do I study OOP?"
Mode: 2 (BusinessAssistant) -> "How to calculate GST on Rs.1000?"
Mode: 3 (Show History)
Mode: 4 (Exit)`,
  expectedOutput: `[CampusBot - Student Mode]: Break OOP into 4 pillars (Encapsulation, Inheritance, Polymorphism, Abstraction) and write 2 small classes daily!
[BizBot - Business Mode]: Multiply Rs.1000 by 18% GST = Rs.180 tax; Final Invoice = Rs.1180.

--- Conversation History (CampusBot) ---
1. Q: How do I study OOP? -> A: Break OOP into 4 pillars...`,
  referenceCode: `# ai_assistant_oop.py (Rule-Based Simulation — No API Key Required)

class AIAssistant:
    def __init__(self, name, purpose):
        self.name = name
        self.purpose = purpose
        self._history = []   # Protected conversation history list

    def respond(self, question):
        q = question.strip().lower()
        if "hello" in q or "hi" in q:
            reply = f"Hello! I am {self.name}, here to help with {self.purpose}."
        else:
            reply = f"[{self.name}] Received: '{question}'. Please ask a more specific question."
        self.add_to_history(question, reply)
        return reply

    def add_to_history(self, user_q, bot_reply):
        self._history.append({"question": user_q, "reply": bot_reply})

    def show_history(self):
        print(f"\\n--- Conversation History ({self.name}) ---")
        if len(self._history) == 0:
            print("No conversations recorded yet.")
            return
        for idx, item in enumerate(self._history, start=1):
            print(f"{idx}. Q: {item['question']} -> A: {item['reply']}")


class StudentAssistant(AIAssistant):
    def __init__(self, name="CampusBot"):
        super().__init__(name, "Student Learning & Exam Prep")

    def respond(self, question):   # Polymorphic override
        q = question.strip().lower()
        if "oop" in q or "class" in q:
            reply = "Break OOP into Classes, __init__, and the 4 Pillars, then code 1 mini project!"
        elif "exam" in q or "syllabus" in q:
            reply = "Revise Python functions, dicts, OOP __init__, and practice all 10 MCQs."
        else:
            return super().respond(question)
        self.add_to_history(question, reply)
        return f"[{self.name} - Student]: {reply}"


class BusinessAssistant(AIAssistant):
    def __init__(self, name="BizBot"):
        super().__init__(name, "GST, Sales & Billing Insights")

    def respond(self, question):   # Polymorphic override
        q = question.strip().lower()
        if "gst" in q or "tax" in q:
            reply = "Standard GST is 18% (9% CGST + 9% SGST intra-state; 18% IGST inter-state)."
        elif "discount" in q or "bill" in q:
            reply = "Apply customer discount BEFORE calculating GST on the net taxable value."
        else:
            return super().respond(question)
        self.add_to_history(question, reply)
        return f"[{self.name} - Business]: {reply}"


def run_assistant_app():
    student_bot = StudentAssistant()
    business_bot = BusinessAssistant()
    active_bot = student_bot

    while True:
        print(f"\\n=== ACTIVE ASSISTANT: {active_bot.name} ({active_bot.purpose}) ===")
        print("1. Ask Active Assistant")
        print("2. Switch to StudentAssistant")
        print("3. Switch to BusinessAssistant")
        print("4. View Conversation History")
        print("5. Exit")
        choice = input("Choose (1-5): ").strip()

        if choice == "1":
            user_q = input("Your Question: ")
            print(active_bot.respond(user_q))
        elif choice == "2":
            active_bot = student_bot
            print("Switched to StudentAssistant.")
        elif choice == "3":
            active_bot = business_bot
            print("Switched to BusinessAssistant.")
        elif choice == "4":
            active_bot.show_history()
        elif choice == "5":
            print("Session closed. Keep practicing OOP!")
            break
        else:
            print("Invalid option. Enter 1 to 5.")


if __name__ == "__main__":
    run_assistant_app()`,
  walkthrough: [
    'Base class `AIAssistant` owns `name`, `purpose`, `_history`, `add_to_history()`, and `show_history()`.',
    'Both `StudentAssistant` and `BusinessAssistant` call `super().__init__()` to inherit history tracking cleanly.',
    'Polymorphism shines in `active_bot.respond(user_q)`: the same single call gives study advice or GST advice depending on which child object is assigned to `active_bot`!'
  ]
};
