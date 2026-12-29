export const DAY11_SECTIONS = [
  { id: 'd11_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd11_http_json', num: 2, title: '2. APIs, HTTP Methods, Status & JSON', short: 'HTTP & JSON' },
  { id: 'd11_requests_env_ai', num: 3, title: '3. Requests, Errors, .env & AI APIs', short: 'Requests, .env & AI' },
  { id: 'd11_practice_sandbox', num: 4, title: '4. API & JSON Sandbox + 13 Exercises', short: 'Sandbox & 13 Exercises' },
  { id: 'd11_project', num: 5, title: '5. Practical Project: Smart Weather System', short: 'Weather API Project' },
  { id: 'd11_assignment', num: 6, title: '6. Day 11 Assignment & Assessment', short: 'Assistant Assignment & Q&A' },
  { id: 'd11_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 11 Summary', short: '10-MCQ Quiz & Summary' }
];

export const DAY11_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'Python for AI',
  day: 11,
  title: 'APIs, JSON and Environment Variables',
  level: 'Beginner to Intermediate',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'Day 10 – Python Object-Oriented Programming (OOP)'
};

export const DAY11_OBJECTIVES = [
  'Understand what REST APIs are and why every Generative & Agentic AI app depends on them.',
  'Identify HTTP methods (GET, POST, PUT, PATCH, DELETE) and common HTTP status codes (200–500).',
  'Read, write, and pretty-print structured JSON data using Python json module.',
  'Fetch and send real-world data in Python using requests with params, headers, and timeouts.',
  'Handle API connection timeouts, HTTP errors, and invalid JSON gracefully with try/except.',
  'Secure API keys safely using .env files, python-dotenv, os.getenv(), and .gitignore.',
  'Build an OOP-based menu-driven Weather API client without exposing secrets or paid credits.'
];

export const API_INTRO_DATA = {
  cards: [
    {
      title: 'What Is an API? (Restaurant Waiter Analogy)',
      desc: 'An Application Programming Interface (API) is a messenger between two software programs. Just like a waiter takes your food order (Request) to the kitchen (Server) and brings back your meal (Response), an API carries data safely without giving you direct access to the kitchen database.'
    },
    {
      title: 'Why Do We Need APIs?',
      desc: 'You do not need to install satellites to show weather, run banks to accept UPI, or buy GPUs to call an LLM. APIs let your Python code reuse live services over the internet in 5 lines of code.'
    },
    {
      title: 'REST API Basics',
      desc: 'REST (Representational State Transfer) APIs communicate over standard web URLs (endpoints) using HTTP methods (GET/POST) and usually exchange clean JSON text.'
    },
    {
      title: 'APIs in Generative & Agentic AI',
      desc: 'Chatbots send prompts via POST requests to LLM endpoints and receive generated replies. Agentic AI tools go further: an Agent calls Weather APIs, CRM APIs, or Database APIs automatically to solve multi-step tasks.'
    }
  ],
  flowSteps: [
    '1. Python Client App',
    '2. HTTP Request (URL + Method + Headers + Params)',
    '3. Remote API Server (Auth & Logic)',
    '4. HTTP Response (Status Code + JSON Body)',
    '5. Parse JSON Dict in Python'
  ]
};

export const HTTP_METHODS_TABLE = [
  { method: 'GET', purpose: 'Read / Fetch existing data', body: 'No (uses URL query params)', example: 'GET /forecast?city=Madurai' },
  { method: 'POST', purpose: 'Create new record OR send AI prompt', body: 'Yes (JSON payload)', example: 'POST /v1/chat/completions' },
  { method: 'PUT', purpose: 'Replace an entire existing record', body: 'Yes (full object)', example: 'PUT /students/AF101' },
  { method: 'PATCH', purpose: 'Partially update specific fields', body: 'Yes (changed fields only)', example: 'PATCH /students/AF101 (phone only)' },
  { method: 'DELETE', purpose: 'Remove a record from server', body: 'Optional', example: 'DELETE /tasks/42' }
];

export const HTTP_STATUS_CODES = [
  { code: '200 OK', kind: 'success', meaning: 'Request succeeded cleanly.', example: 'Weather data returned in JSON.' },
  { code: '201 Created', kind: 'success', meaning: 'New resource created on server.', example: 'New student admission saved via POST.' },
  { code: '400 Bad Request', kind: 'client', meaning: 'Missing field or invalid syntax in your request.', example: 'Forgot required parameter ?city=...' },
  { code: '401 Unauthorized', kind: 'client', meaning: 'Missing or invalid API key / auth token.', example: 'Wrong Authorization header.' },
  { code: '403 Forbidden', kind: 'client', meaning: 'Key recognized, but account lacks permission.', example: 'Free tier calling admin-only route.' },
  { code: '404 Not Found', kind: 'client', meaning: 'URL endpoint or requested city/record does not exist.', example: 'GET /api/students/INVALID99' },
  { code: '500 Internal Server Error', kind: 'server', meaning: 'Crash or bug inside the remote server.', example: 'Remote database temporarily down.' }
];

export const JSON_INTRO_DATA = {
  sampleJson: `{
  "institute": "Alpha Fly Computer Education",
  "active": true,
  "batch_count": 3,
  "courses": ["Python", "GenAI", "Tally"],
  "center": {
    "city": "Theni",
    "pin": 625531
  }
}`,
  jsonVsPyDict: [
    { feature: 'Quotes for Strings/Keys', jsonCol: 'MUST use double quotes ("key")', pyCol: 'Single or double quotes allowed' },
    { feature: 'Booleans', jsonCol: 'Lowercase true / false', pyCol: 'Capitalized True / False' },
    { feature: 'Empty / Null Value', jsonCol: 'null', pyCol: 'None' },
    { feature: 'Trailing Comma', jsonCol: 'Not allowed (syntax error!)', pyCol: 'Allowed cleanly' },
    { feature: 'Nature', jsonCol: 'Text format sent across networks/files', pyCol: 'Live in-memory Python object' }
  ]
};

export const PYTHON_JSON_MODULE = [
  {
    fn: 'json.loads() & json.dumps()',
    desc: 'Convert between JSON text strings (s = string) and live Python dictionaries/lists.',
    code: `import json

raw_json = '{"city": "Madurai", "temp": 33.5, "rain": false}'
data = json.loads(raw_json)       # JSON string -> Python dict
print("Temp:", data["temp"], "| Rain:", data["rain"])

pretty = json.dumps(data, indent=2)  # Python dict -> formatted JSON string
print(pretty)`,
    out: `Temp: 33.5 | Rain: False
{
  "city": "Madurai",
  "temp": 33.5,
  "rain": false
}`
  },
  {
    fn: 'json.dump() & json.load()',
    desc: 'Save Python dictionaries/lists directly into a .json file and read them back later.',
    code: `import json

history = [{"city": "Theni", "temp": 31}, {"city": "Chennai", "temp": 34}]

# Write to file with pretty indentation
with open("weather_log.json", "w") as f:
    json.dump(history, f, indent=2)

# Read back from file
with open("weather_log.json", "r") as f:
    loaded = json.load(f)

print("Loaded cities count:", len(loaded))`,
    out: `Loaded cities count: 2`
  }
];

export const REQUESTS_EXAMPLES = [
  {
    title: '1. GET Request with Query Params & Timeout',
    code: `# Install once in terminal: pip install requests
import requests

url = "https://geocoding-api.open-meteo.com/v1/search"
params = {"name": "Madurai", "count": 1}

response = requests.get(url, params=params, timeout=5)
print("Status Code:", response.status_code)

if response.status_code == 200:
    payload = response.json()
    place = payload["results"][0]
    print(f"{place['name']}, {place['country']} -> Lat: {place['latitude']}")`,
    output: `Status Code: 200
Madurai, India -> Lat: 9.919`,
    steps: [
      'params={"name": "Madurai", "count": 1} cleanly appends ?name=Madurai&count=1.',
      'timeout=5 stops Python from hanging forever if internet slows down.',
      'response.json() parses the JSON text straight into a Python dictionary.'
    ]
  },
  {
    title: '2. POST Request with JSON Body & Headers',
    code: `import requests

url = "https://jsonplaceholder.typicode.com/posts"
headers = {"Content-Type": "application/json"}
body = {"student": "Kavya", "course": "Agentic AI", "day": 11}

res = requests.post(url, json=body, headers=headers, timeout=5)
print("POST Status:", res.status_code)
print("Response Text Preview:", res.text[:48])`,
    output: `POST Status: 201
Response Text Preview: {"student": "Kavya", "course": "Agentic AI", "d`,
    steps: [
      'requests.post(..., json=body) automatically converts body dict to JSON text.',
      'Status 201 confirms the server successfully created the new resource.'
    ]
  }
];

export const ERROR_HANDLING_DATA = {
  code: `import requests

try:
    res = requests.get("https://api.example.com/weather", timeout=5)
    if res.status_code == 200:
        data = res.json()
        print("Temperature:", data.get("temp"))
    elif res.status_code == 404:
        print("Error 404: City or endpoint not found.")
    else:
        print(f"Server returned status {res.status_code}.")
except requests.exceptions.Timeout:
    print("Request timed out! Please check your internet connection.")
except requests.exceptions.ConnectionError:
    print("Could not reach server. Are you offline?")
except ValueError:
    print("Server did not return valid JSON data.")`,
  output: `Request timed out! Please check your internet connection.`,
  tips: [
    'Always wrap external API calls in try/except so internet drops never crash your app.',
    'Check res.status_code == 200 before calling res.json().',
    'Never show raw Python stack traces to end users—show clear, friendly guidance.'
  ]
};

export const ENV_VARS_DATA = {
  envFile: `# .env (KEEP PRIVATE — NEVER COMMIT TO GITHUB!)
OPENWEATHER_API_KEY=demo_key_never_share_real_secrets
AI_MODEL_NAME=mock-gpt-mini`,
  gitignoreFile: `# .gitignore
.env
__pycache__/
*.pyc`,
  pythonCode: `# Install once: pip install python-dotenv
import os
from dotenv import load_dotenv

load_dotenv()  # Loads key-value pairs from local .env file

api_key = os.getenv("OPENWEATHER_API_KEY")
model = os.getenv("AI_MODEL_NAME", "default-mock-model")

if api_key:
    print("Key loaded safely! Prefix:", api_key[:4] + "****")
    print("Configured Model:", model)
else:
    print("Warning: API key missing in .env file!")`,
  output: `Key loaded safely! Prefix: demo****
Configured Model: mock-gpt-mini`,
  whyRules: [
    'Hardcoding keys inside .py files leaks them the moment you push to GitHub—automated bots scan public repos in seconds.',
    'Putting secrets inside .env and adding .env to .gitignore keeps code clean while protecting billing accounts.'
  ]
};

export const AI_API_SIMULATION_DATA = {
  code: `import os
import json

# Mock AI API response (Zero paid API credits required!)
def call_mock_llm_api(prompt, model="mock-gpt-mini"):
    api_key = os.getenv("AI_API_KEY", "mock-demo-token")
    headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
    payload = {"model": model, "messages": [{"role": "user", "content": prompt}]}

    # Simulated JSON response matching real LLM API structure
    mock_response = {
        "id": "chatcmpl-demo-101",
        "choices": [{"message": {"content": f"[Mock AI] Explained cleanly: {prompt}"}}],
        "usage": {"prompt_tokens": 12, "completion_tokens": 18, "total_tokens": 30}
    }
    return headers["Content-Type"], json.dumps(payload), mock_response

ctype, sent_json, reply = call_mock_llm_api("What is JSON?")
print("Answer:", reply["choices"][0]["message"]["content"])
print("Tokens Used:", reply["usage"]["total_tokens"])`,
  output: `Answer: [Mock AI] Explained cleanly: What is JSON?
Tokens Used: 30`,
  steps: [
    'Real LLM APIs use POST requests carrying Authorization Bearer headers and a messages JSON list.',
    'Responses return choices[0]["message"]["content"] plus a usage dictionary tracking prompt & completion tokens.',
    'In this course you test with safe local mock responses before ever connecting a real key!'
  ]
};

export const WEATHER_API_PROJECT = {
  title: 'Practical Project: Smart Weather Information System (Free Open-Meteo API)',
  subtitle: 'Menu-driven OOP app connecting to free public APIs (no API key needed!), extracting weather data, saving JSON search history, and handling errors.',
  requirements: [
    'Connect to free Open-Meteo Geocoding + Forecast APIs (no paid key needed).',
    'Convert API JSON responses into Python dicts and extract city, temperature, condition code, humidity, and wind speed.',
    'Implement menu options: 1) Check City Weather, 2) View Saved History, 3) Search/Filter History by City, 4) Exit.',
    'Persist fetched searches cleanly into weather_history.json and load previous records on startup.',
    'Handle invalid city names, network disconnects, and timeouts gracefully using try/except.'
  ],
  sampleInput: `Choice: 1 -> City: "Madurai"
Choice: 1 -> City: "Theni"
Choice: 3 -> Search History: "Madurai"
Choice: 4 -> Exit`,
  expectedOutput: `=== CURRENT WEATHER: Madurai, India ===
Temperature : 33.2 C
Humidity    : 52%
Wind Speed  : 11.4 km/h
Saved to weather_history.json!

--- Search Filter: "madurai" ---
[1] Madurai, India -> 33.2 C | Humidity: 52% | Wind: 11.4 km/h`,
  referenceCode: `# smart_weather_system.py (Free Open-Meteo API — Zero API Key Needed)
import json
import os
import requests

HISTORY_FILE = "weather_history.json"


class WeatherAssistant:
    def __init__(self, history_file=HISTORY_FILE):
        self.history_file = history_file
        self.history = self.load_history()

    def load_history(self):
        if not os.path.exists(self.history_file):
            return []
        try:
            with open(self.history_file, "r") as f:
                return json.load(f)
        except (ValueError, OSError):
            return []

    def save_history(self):
        with open(self.history_file, "w") as f:
            json.dump(self.history, f, indent=2)

    def fetch_city_weather(self, city_name):
        city_clean = city_name.strip()
        if not city_clean:
            print("Please enter a valid city name.")
            return None

        try:
            # Step 1: Convert city name -> Latitude & Longitude
            geo_res = requests.get(
                "https://geocoding-api.open-meteo.com/v1/search",
                params={"name": city_clean, "count": 1},
                timeout=6
            )
            if geo_res.status_code != 200:
                print(f"Geocoding service error: HTTP {geo_res.status_code}")
                return None

            geo_data = geo_res.json()
            results = geo_data.get("results", [])
            if not results:
                print(f"City '{city_clean}' was not found. Check spelling and retry.")
                return None

            place = results[0]
            lat, lon = place["latitude"], place["longitude"]
            label = f"{place['name']}, {place.get('country', '')}"

            # Step 2: Fetch current weather for that coordinate
            weather_res = requests.get(
                "https://api.open-meteo.com/v1/forecast",
                params={
                    "latitude": lat,
                    "longitude": lon,
                    "current": "temperature_2m,relative_humidity_2m,wind_speed_10m"
                },
                timeout=6
            )
            if weather_res.status_code != 200:
                print("Weather forecast service unavailable.")
                return None

            current = weather_res.json().get("current", {})
            record = {
                "city": label,
                "temperature_c": current.get("temperature_2m"),
                "humidity_pct": current.get("relative_humidity_2m"),
                "wind_kmh": current.get("wind_speed_10m")
            }
            self.history.append(record)
            self.save_history()
            return record

        except requests.exceptions.Timeout:
            print("Timeout Error: API took too long to respond.")
        except requests.exceptions.ConnectionError:
            print("Connection Error: Unable to connect to the internet.")
        except ValueError:
            print("JSON Error: Received malformed data from server.")
        return None

    def display_record(self, rec):
        print(f"\\n=== CURRENT WEATHER: {rec['city']} ===")
        print(f"Temperature : {rec['temperature_c']} C")
        print(f"Humidity    : {rec['humidity_pct']}%")
        print(f"Wind Speed  : {rec['wind_kmh']} km/h")

    def show_history(self, keyword=""):
        filtered = [
            r for r in self.history
            if keyword.strip().lower() in r["city"].lower()
        ]
        if not filtered:
            print("No matching weather records found.")
            return
        for idx, rec in enumerate(filtered, start=1):
            print(f"[{idx}] {rec['city']} -> {rec['temperature_c']} C | Humidity: {rec['humidity_pct']}% | Wind: {rec['wind_kmh']} km/h")


def main():
    app = WeatherAssistant()
    while True:
        print("\\n--- SMART WEATHER MENU ---")
        print("1. Check Weather by City")
        print("2. View All Search History")
        print("3. Search Saved History")
        print("4. Exit")
        choice = input("Choose (1-4): ").strip()

        if choice == "1":
            city = input("Enter city name: ")
            rec = app.fetch_city_weather(city)
            if rec:
                app.display_record(rec)
        elif choice == "2":
            app.show_history()
        elif choice == "3":
            term = input("Filter city keyword: ")
            app.show_history(term)
        elif choice == "4":
            print("Goodbye! Weather history saved.")
            break
        else:
            print("Enter a valid menu number (1-4).")


if __name__ == "__main__":
    main()`,
  walkthrough: [
    'Two-step public REST call cleanly separates Geocoding (city -> lat/lon) from Forecast lookup.',
    'All network exceptions (`Timeout`, `ConnectionError`, `ValueError`) are handled without crashing the loop.',
    '`WeatherAssistant` uses OOP state (`self.history`) + `json.load()` / `json.dump()` persistence.'
  ]
};
