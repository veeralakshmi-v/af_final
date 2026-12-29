export const DAY11_SANDBOX_EXERCISES = [
  {
    id: 'sb11_1',
    title: '1. Mock Weather API (requests.get + JSON Extract)',
    defaultInput: 'Madurai',
    code: `import requests

city = input("Enter city (try Madurai, Theni, or InvalidCity): ")
res = requests.get("https://api.alphafly.local/weather", params={"city": city}, timeout=5)

print("HTTP Status:", res.status_code)
if res.status_code == 200:
    data = res.json()
    print(f"City: {data['city']} | Temp: {data['temp']} C | Humidity: {data['humidity']}%")
else:
    print("Friendly Error: City not found! Check spelling.")`,
    expectedOutput: `Enter city (try Madurai, Theni, or InvalidCity): Madurai
HTTP Status: 200
City: Madurai | Temp: 33.2 C | Humidity: 52%`
  },
  {
    id: 'sb11_2',
    title: '2. json.loads() & json.dumps() Pretty Formatting',
    defaultInput: '',
    code: `import json

api_text = '{"student": "Arun", "course": "GenAI", "passed": true, "scores": [88, 92]}'
record = json.loads(api_text)
print("Student:", record["student"], "| Passed:", record["passed"])
print("First Score:", record["scores"][0])

record["day"] = 11
pretty_text = json.dumps(record, indent=2)
print(pretty_text)`,
    expectedOutput: `Student: Arun | Passed: True
First Score: 88
{
  "student": "Arun",
  "course": "GenAI",
  "passed": true,
  "scores": [
    88,
    92
  ],
  "day": 11
}`
  },
  {
    id: 'sb11_3',
    title: '3. Environment Variables (.env + os.getenv)',
    defaultInput: '',
    code: `import os
from dotenv import load_dotenv

load_dotenv()  # Simulated .env holds AI_API_KEY & APP_ENV
api_key = os.getenv("AI_API_KEY")
env_mode = os.getenv("APP_ENV", "development")

if api_key:
    print("Loaded safely:", api_key[:4] + "****")
    print("Mode:", env_mode)`,
    expectedOutput: `Loaded safely: af_k****
Mode: development`
  },
  {
    id: 'sb11_4',
    title: '4. Mock LLM POST Request + try/except Error Handling',
    defaultInput: '',
    code: `import requests

try:
    res = requests.post(
        "https://api.alphafly.local/mock-llm",
        json={"prompt": "Explain APIs briefly"},
        timeout=5
    )
    if res.status_code == 200:
        out = res.json()
        print("AI Reply:", out["reply"])
        print("Total Tokens:", out["tokens"])
except Exception as err:
    print("Handled error safely:", err)`,
    expectedOutput: `AI Reply: [Mock AI] APIs let apps exchange structured JSON cleanly!
Total Tokens: 24`
  }
];

export const DAY11_EXERCISES = [
  // 5 Beginner Exercises
  {
    num: 1,
    level: 'Beginner',
    title: 'Parse Simple JSON String with json.loads()',
    problem: 'Given raw = \'{"name": "Keyboard", "price": 950, "in_stock": true}\', convert it to a Python dict and print the product name and price.',
    output: `Product: Keyboard | Price: Rs.950`,
    hint: 'Use import json and json.loads(raw).',
    solution: `import json
raw = '{"name": "Keyboard", "price": 950, "in_stock": true}'
item = json.loads(raw)
print(f"Product: {item['name']} | Price: Rs.{item['price']}")`
  },
  {
    num: 2,
    level: 'Beginner',
    title: 'Pretty-Print Python Dict with json.dumps()',
    problem: 'Convert {"institute": "Alpha Fly", "day": 11, "skills": ["API", "JSON"]} into pretty JSON text with indent=2.',
    output: `{\n  "institute": "Alpha Fly",\n  "day": 11,\n  "skills": [\n    "API",\n    "JSON"\n  ]\n}`,
    hint: 'Call json.dumps(data, indent=2).',
    solution: `import json
data = {"institute": "Alpha Fly", "day": 11, "skills": ["API", "JSON"]}
print(json.dumps(data, indent=2))`
  },
  {
    num: 3,
    level: 'Beginner',
    title: 'Fetch Public URL & Check 200 Status',
    problem: 'Send a GET request with timeout=5 to https://jsonplaceholder.typicode.com/todos/1 and print title only if status_code == 200.',
    output: `Status: 200 | Title: delectus aut autem`,
    hint: 'Use requests.get(url, timeout=5) and check res.status_code == 200.',
    solution: `import requests
res = requests.get("https://jsonplaceholder.typicode.com/todos/1", timeout=5)
if res.status_code == 200:
    print("Status:", res.status_code, "| Title:", res.json()["title"])`
  },
  {
    num: 4,
    level: 'Beginner',
    title: 'Load API Key Safely with os.getenv()',
    problem: 'Use load_dotenv() and os.getenv("MY_APP_KEY", "NOT_SET") to print whether a key exists without hardcoding secrets.',
    output: `Key found? True`,
    hint: 'Pass a default fallback value as the 2nd argument to os.getenv().',
    solution: `import os
from dotenv import load_dotenv

load_dotenv()
key = os.getenv("AI_API_KEY", "NOT_SET")
print("Key found?", key != "NOT_SET")`
  },
  {
    num: 5,
    level: 'Beginner',
    title: 'Interpret HTTP Status Codes Helper',
    problem: 'Write status_meaning(code) returning "OK" (200), "Unauthorized" (401), "Not Found" (404), or "Server Error" (500).',
    output: `OK\nUnauthorized\nNot Found`,
    hint: 'Use a Python dictionary mapping status integer codes to text meanings.',
    solution: `def status_meaning(code):
    table = {200: "OK", 201: "Created", 400: "Bad Request", 401: "Unauthorized", 404: "Not Found", 500: "Server Error"}
    return table.get(code, "Unknown")

print(status_meaning(200))
print(status_meaning(401))
print(status_meaning(404))`
  },

  // 5 Intermediate Exercises
  {
    num: 6,
    level: 'Intermediate',
    title: 'Extract Nested JSON Fields Safely',
    problem: 'Parse nested API JSON \'{"user": {"name": "Kavya", "contact": {"city": "Theni"}}}\' and safely print city using .get().',
    output: `City: Theni`,
    hint: 'Chain .get("user", {}).get("contact", {}).get("city", "Unknown").',
    solution: `import json
raw = '{"user": {"name": "Kavya", "contact": {"city": "Theni"}}}'
data = json.loads(raw)
city = data.get("user", {}).get("contact", {}).get("city", "Unknown")
print("City:", city)`
  },
  {
    num: 7,
    level: 'Intermediate',
    title: 'Save & Reload JSON File History',
    problem: 'Write a list of 2 student dicts to students.json using json.dump(..., indent=2), read it back with json.load(), and print each student name.',
    output: `Arun\nDivya`,
    hint: 'Open file in "w" mode for json.dump() and "r" mode for json.load().',
    solution: `import json
students = [{"name": "Arun", "score": 90}, {"name": "Divya", "score": 95}]
with open("students.json", "w") as f:
    json.dump(students, f, indent=2)
with open("students.json", "r") as f:
    loaded = json.load(f)
for s in loaded:
    print(s["name"])`
  },
  {
    num: 8,
    level: 'Intermediate',
    title: 'GET Request with Query Parameters Dict',
    problem: 'Pass params={"postId": 1} to requests.get("https://jsonplaceholder.typicode.com/comments", params=params) and print how many comments came back.',
    output: `Comments count: 5`,
    hint: 'requests encodes params dictionary cleanly into ?postId=1.',
    solution: `import requests
res = requests.get("https://jsonplaceholder.typicode.com/comments", params={"postId": 1}, timeout=5)
if res.status_code == 200:
    print("Comments count:", len(res.json()))`
  },
  {
    num: 9,
    level: 'Intermediate',
    title: 'API Error Handling with try / except',
    problem: 'Write safe_fetch(url) handling requests.exceptions.Timeout, requests.exceptions.ConnectionError, and non-200 HTTP codes gracefully.',
    output: `Handled safely without crash`,
    hint: 'Order specific exception blocks before general Exception.',
    solution: `import requests
def safe_fetch(url):
    try:
        res = requests.get(url, timeout=3)
        if res.status_code == 200:
            return res.json()
        print("HTTP Error:", res.status_code)
    except requests.exceptions.Timeout:
        print("Timeout error occurred.")
    except requests.exceptions.ConnectionError:
        print("Network connection failed.")
    return None`
  },
  {
    num: 10,
    level: 'Intermediate',
    title: 'Send POST Request with Auth Header',
    problem: 'Read a token from os.getenv("API_TOKEN", "demo-token"), pass Authorization: Bearer <token> in headers, and send a JSON body with requests.post().',
    output: `Created status: 201`,
    hint: 'headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}.',
    solution: `import os, requests
token = os.getenv("API_TOKEN", "demo-token")
headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
res = requests.post("https://jsonplaceholder.typicode.com/posts", json={"title": "Day 11"}, headers=headers, timeout=5)
print("Created status:", res.status_code)`
  },

  // 3 Challenge Exercises
  {
    num: 11,
    level: 'Challenge',
    title: 'Filter & Summarize Live API JSON List',
    problem: 'Fetch /users from JSONPlaceholder, extract only users whose city starts with "S", and save the filtered list into filtered_users.json.',
    output: `Saved filtered users to filtered_users.json`,
    hint: 'Use list comprehension inspecting u["address"]["city"].startswith("S").',
    solution: `import json, requests
res = requests.get("https://jsonplaceholder.typicode.com/users", timeout=5)
if res.status_code == 200:
    matches = [
        {"name": u["name"], "city": u["address"]["city"]}
        for u in res.json()
        if u["address"]["city"].startswith("S")
    ]
    with open("filtered_users.json", "w") as f:
        json.dump(matches, f, indent=2)
    print("Saved", len(matches), "filtered users.")`
  },
  {
    num: 12,
    level: 'Challenge',
    title: 'OOP MockAIWrapper Class with Token Counter',
    problem: 'Build class MockAIWrapper reading AI_API_KEY via os.getenv(), tracking total_tokens used across calls, and returning structured JSON replies.',
    output: `Reply ready | Session tokens: 45`,
    hint: 'Track self.total_tokens += usage inside ask(prompt).',
    solution: `import os
class MockAIWrapper:
    def __init__(self):
        self.key = os.getenv("AI_API_KEY", "mock-key")
        self.total_tokens = 0

    def ask(self, prompt):
        used = len(prompt.split()) * 5
        self.total_tokens += used
        return {"reply": f"[Mock] {prompt}", "tokens_used": used}

bot = MockAIWrapper()
r = bot.ask("Explain REST APIs")
print("Reply ready | Session tokens:", bot.total_tokens)`
  },
  {
    num: 13,
    level: 'Challenge',
    title: 'Two-Step Public API Chain (Geo -> Forecast)',
    problem: 'Write get_city_temp(city) chaining Open-Meteo Geocoding API -> Open-Meteo Forecast API and handling missing city safely.',
    output: `Chennai -> 34.1 C`,
    hint: 'Extract latitude and longitude from the first API response and pass into the second GET params.',
    solution: `import requests
def get_city_temp(city):
    g = requests.get("https://geocoding-api.open-meteo.com/v1/search", params={"name": city, "count": 1}, timeout=5).json()
    if not g.get("results"):
        return "City not found"
    p = g["results"][0]
    w = requests.get("https://api.open-meteo.com/v1/forecast", params={"latitude": p["latitude"], "longitude": p["longitude"], "current": "temperature_2m"}, timeout=5).json()
    return f"{p['name']} -> {w['current']['temperature_2m']} C"`
  }
];

export const DAY11_MCQS = [
  {
    q: 'What does REST stand for in REST API?',
    opts: [
      'Rapid Execution Server Transfer',
      'Representational State Transfer',
      'Remote Socket Text',
      'Reliable System Token'
    ],
    ans: 1,
    exp: 'REST stands for Representational State Transfer, an architectural style using standard HTTP URLs and methods.'
  },
  {
    q: 'Which HTTP method is used to fetch/read data without creating or deleting anything on the server?',
    opts: ['POST', 'DELETE', 'GET', 'PUT'],
    ans: 2,
    exp: 'GET requests only retrieve data from the server and carry parameters inside the URL query string.'
  },
  {
    q: 'What does HTTP status code 401 mean?',
    opts: [
      'Request succeeded (OK)',
      'Page moved permanently',
      'Unauthorized — missing or invalid API key / credentials',
      'Internal server crash'
    ],
    ans: 2,
    exp: '401 Unauthorized indicates missing, expired, or invalid authentication credentials.'
  },
  {
    q: 'Which HTTP status code confirms a new record was created cleanly via POST?',
    opts: ['201 Created', '400 Bad Request', '404 Not Found', '500 Internal Server Error'],
    ans: 0,
    exp: '200 means OK and 201 explicitly indicates a new resource was created on the server.'
  },
  {
    q: 'Which JSON rule is mandatory compared to Python dictionaries?',
    opts: [
      'Keys and string values must use double quotes ("key") and booleans are true/false',
      'Keys must use single quotes',
      'Trailing commas are mandatory',
      'None is spelled None in JSON'
    ],
    ans: 0,
    exp: 'Valid JSON requires double quotes around strings/keys, lowercase true/false, and null (not None).'
  },
  {
    q: 'Which Python json method converts a JSON text STRING into a Python dictionary?',
    opts: ['json.dump()', 'json.dumps()', 'json.loads()', 'json.load_text()'],
    ans: 2,
    exp: 'json.loads(text) deserializes a JSON string into Python objects (think s = string).'
  },
  {
    q: 'How do you convert a requests Response object into a Python dictionary or list?',
    opts: ['res.to_dict()', 'res.json()', 'res.parse()', 'res.body_dict'],
    ans: 1,
    exp: 'Calling response.json() decodes the JSON response body directly into a Python dict or list.'
  },
  {
    q: 'Why should timeout=5 always be passed inside requests.get(url, timeout=5)?',
    opts: [
      'To encrypt the JSON body',
      'To prevent your program from freezing forever if the remote server never answers',
      'To double download speed',
      'To bypass 404 errors'
    ],
    ans: 1,
    exp: 'Setting timeout ensures Python raises a Timeout exception after N seconds instead of hanging indefinitely.'
  },
  {
    q: 'Why must API keys be placed inside a .env file instead of Python source code?',
    opts: [
      'Python cannot read strings containing numbers',
      'To keep secret credentials out of source code & GitHub repositories',
      '.env makes requests run 10x faster',
      'JSON cannot parse keys'
    ],
    ans: 1,
    exp: 'Storing keys in .env (listed inside .gitignore) prevents accidental public leaks when pushing code to GitHub.'
  },
  {
    q: 'Which Python function reads a variable after load_dotenv() executes?',
    opts: ['os.getenv("KEY")', 'env.read("KEY")', 'json.get_env("KEY")', 'requests.env("KEY")'],
    ans: 0,
    exp: 'After calling load_dotenv(), os.getenv("KEY_NAME") retrieves the value safely from environment variables.'
  }
];

export const DAY11_SHORT_ANSWERS = [
  {
    q: '1. Explain how a Client and Server communicate through an API.',
    a: 'The Client sends an HTTP Request (URL endpoint, method like GET/POST, headers, query params, or JSON body). The Server validates credentials, processes logic/database queries, and replies with an HTTP Status Code (such as 200 or 404) plus a JSON payload.'
  },
  {
    q: '2. What is the difference between json.loads() and json.load()?',
    a: 'json.loads(text) parses a JSON-formatted string already in memory into a Python dict/list. json.load(file_obj) reads JSON directly from an open file handle.'
  },
  {
    q: '3. Differentiate status codes 400, 401, 404, and 500.',
    a: '400 = invalid request syntax/missing parameter; 401 = missing/wrong API key; 404 = route or city/record does not exist; 500 = unexpected server-side crash.'
  },
  {
    q: '4. Why are .env and .gitignore always used together in AI projects?',
    a: '.env stores sensitive API keys locally, while adding .env inside .gitignore guarantees Git never tracks or pushes those secret keys onto GitHub.'
  },
  {
    q: '5. How does an Agentic AI workflow differ from a plain GET API script?',
    a: 'A plain script manually calls one hardcoded URL. An AI Agent uses LLM reasoning to choose which API tool (Weather, Search, Billing DB) to call, checks the returned JSON, handles errors, and decides the next action automatically.'
  }
];

export const DAY11_CODING_QUESTIONS = [
  {
    num: 1,
    title: 'JSON String Parse & Pretty Print',
    problem: 'Parse \'{"city": "Theni", "temp": 31.4, "clear": true}\', update temp to 32.0, and return pretty JSON with indent=2.',
    output: `{\n  "city": "Theni",\n  "temp": 32.0,\n  "clear": true\n}`,
    solution: `import json
raw = '{"city": "Theni", "temp": 31.4, "clear": true}'
d = json.loads(raw)
d["temp"] = 32.0
print(json.dumps(d, indent=2))`
  },
  {
    num: 2,
    title: 'Safe Weather Fetch Function',
    problem: 'Write fetch_todo(todo_id) calling JSONPlaceholder /todos/{id} with timeout=5 and handling Timeout / non-200 errors cleanly.',
    output: `Todo: delectus aut autem (Completed: False)`,
    solution: `import requests
def fetch_todo(todo_id):
    try:
        res = requests.get(f"https://jsonplaceholder.typicode.com/todos/{todo_id}", timeout=5)
        if res.status_code == 200:
            t = res.json()
            return f"Todo: {t['title']} (Completed: {t['completed']})"
        return f"Error HTTP {res.status_code}"
    except requests.exceptions.Timeout:
        return "Request timed out!"

print(fetch_todo(1))`
  },
  {
    num: 3,
    title: 'Environment Key Validator',
    problem: 'Load .env with load_dotenv(), read "AI_API_KEY" via os.getenv(), and raise a friendly message if absent instead of crashing.',
    output: `Config Status: Ready`,
    solution: `import os
from dotenv import load_dotenv

def get_api_headers():
    load_dotenv()
    key = os.getenv("AI_API_KEY")
    if not key:
        print("Config Status: Missing AI_API_KEY in .env")
        return {}
    print("Config Status: Ready")
    return {"Authorization": f"Bearer {key}"}`
  }
];

export const DAY11_ASSIGNMENT = {
  title: 'Day 11 Assignment: Smart Information Assistant (Public API + JSON + OOP)',
  requirements: [
    'Use OOP (`InfoAssistant` class) and clean functions for fetching, formatting, searching, and saving.',
    'Connect to a free public API (such as Open-Meteo Weather, REST Countries, or JSONPlaceholder) with timeout=5.',
    'Process the JSON response into Python dictionaries and format clean terminal output.',
    'Persist every user query and fetched answer into a local search_history.json file.',
    'Allow searching/viewing past queries and handle invalid queries, ConnectionError, Timeout, and ValueError cleanly.'
  ],
  sampleInput: `Query: "Madurai" (Weather / Info lookup)
Query: "History" -> Show saved queries from search_history.json`,
  expectedOutput: `Fetched Info -> Madurai, India | Temp: 33.2 C | Saved to search_history.json
History Count: 1`
};

export const DAY11_SUMMARY = {
  keyConcepts: [
    'APIs bridge Client and Server over HTTP using GET (read), POST (create/AI prompt), PUT, PATCH, and DELETE.',
    'HTTP Status Codes quickly reveal outcomes: 200/201 (success), 400/401/403/404 (client/key/URL issue), 500 (server error).',
    'Python json module parses JSON strings/files (loads/load) and exports Python objects (dumps/dump).',
    'requests simplifies web calls via params, headers, timeout, and .json(), while try/except shields against network failures.',
    'Store secrets safely inside .env (loaded with load_dotenv() & os.getenv()) and exclude .env via .gitignore.'
  ],
  commonMistakes: [
    'Forgetting quotes or using single quotes in raw JSON strings (JSON strictly requires double quotes).',
    'Calling response.json() before checking if response.status_code == 200 (fails on empty 404/500 pages).',
    'Omitting timeout=5 in requests.get(), causing scripts to freeze on slow connections.',
    'Hardcoding live API keys in .py files or forgetting to list .env inside .gitignore before git push.'
  ],
  importantSyntax: `import os, json, requests
from dotenv import load_dotenv

load_dotenv()
token = os.getenv("AI_API_KEY", "demo-token")

try:
    res = requests.get("https://api.example.com/data", params={"q": "ai"}, timeout=5)
    if res.status_code == 200:
        data = res.json()
        print(json.dumps(data, indent=2))
except requests.exceptions.RequestException as err:
    print("API Error:", err)`,
  revisionQuestions: [
    'What is the difference between GET query parameters and a POST JSON body?',
    'How do HTTP 401 and 403 status codes differ?',
    'Why do json.loads() and json.dumps() have an "s" at the end while load() and dump() do not?',
    'What three exceptions should you catch when making live API calls in Python?',
    'How do .env files protect developers working with Generative AI APIs?'
  ]
};
