export const DAY12_SANDBOX_EXERCISES = [
  {
    id: 'sb12_1',
    title: '1. Token Counter & Context Budget Checker',
    defaultInput: 'Explain Large Language Models and tokens in simple English for beginners',
    code: `def estimate_tokens(text):
    words = text.strip().split()
    return max(1, round(len(words) * 1.33))

prompt = input("Enter prompt text: ")
in_tokens = estimate_tokens(prompt)
context_limit = 4096
remaining = context_limit - in_tokens

print("Input words:", len(prompt.split()))
print("Estimated input tokens:", in_tokens)
print("Remaining reply budget:", remaining)`,
    expectedOutput: `Enter prompt text: Explain Large Language Models and tokens in simple English for beginners
Input words: 11
Estimated input tokens: 15
Remaining reply budget: 4081`
  },
  {
    id: 'sb12_2',
    title: '2. Temperature Preset Selector (Factual vs Creative)',
    defaultInput: '',
    code: `def get_model_config(task_type):
    if task_type == "code" or task_type == "sql":
        return {"temperature": 0.1, "top_p": 0.9, "max_tokens": 400}
    elif task_type == "marketing":
        return {"temperature": 0.85, "top_p": 0.95, "max_tokens": 600}
    return {"temperature": 0.5, "top_p": 0.9, "max_tokens": 500}

print("SQL Task Config:", get_model_config("sql"))
print("Instagram Ad Config:", get_model_config("marketing"))`,
    expectedOutput: `SQL Task Config: {'temperature': 0.1, 'top_p': 0.9, 'max_tokens': 400}
Instagram Ad Config: {'temperature': 0.85, 'top_p': 0.95, 'max_tokens': 600}`
  },
  {
    id: 'sb12_3',
    title: '3. Simulated Semantic Similarity & Mini RAG Lookup',
    defaultInput: '',
    code: `knowledge_base = [
    {"topic": "tokens", "note": "1 token is roughly 0.75 words in English."},
    {"topic": "temperature", "note": "Low temperature (0.1) gives factual deterministic replies."},
    {"topic": "rag", "note": "RAG injects trusted company docs into the prompt to stop hallucinations."}
]

query = "How do we stop hallucinations?"
print("User Query:", query)
for doc in knowledge_base:
    if "hallucinations" in doc["note"] or "rag" in doc["topic"]:
        print("Retrieved RAG Context:", doc["note"])`,
    expectedOutput: `User Query: How do we stop hallucinations?
Retrieved RAG Context: RAG injects trusted company docs into the prompt to stop hallucinations.`
  },
  {
    id: 'sb12_4',
    title: '4. Mock LLM Wrapper Class with Usage Tracking',
    defaultInput: 'What is a Transformer?',
    code: `class MockLLMClient:
    def __init__(self, model_name, temperature=0.3):
        self.model_name = model_name
        self.temperature = temperature
        self.total_tokens = 0

    def generate(self, prompt):
        in_tok = max(1, round(len(prompt.split()) * 1.33))
        reply = f"[Mock {self.model_name} | temp={self.temperature}] Clear answer for: {prompt}"
        out_tok = max(1, round(len(reply.split()) * 1.33))
        self.total_tokens += in_tok + out_tok
        return reply

client = MockLLMClient("Alpha-LLM-Mini", 0.2)
q = input("Prompt: ")
print(client.generate(q))
print("Session Tokens Consumed:", client.total_tokens)`,
    expectedOutput: `Prompt: What is a Transformer?
[Mock Alpha-LLM-Mini | temp=0.2] Clear answer for: What is a Transformer?
Session Tokens Consumed: 19`
  }
];

export const DAY12_EXERCISES = [
  // 5 Beginner Exercises
  {
    num: 1,
    level: 'Beginner',
    title: 'Word-to-Token Estimator Function',
    problem: 'Write count_tokens(text) assuming 1 word ≈ 1.33 tokens (rounded to int), and test it on a 12-word sentence.',
    output: `Approx tokens: 16`,
    hint: 'Split text with .split() and return round(len(words) * 1.33).',
    solution: `# Multiplies word count by 1.33 because sub-words & punctuation add extra tokens
def count_tokens(text):
    return round(len(text.strip().split()) * 1.33)

print("Approx tokens:", count_tokens("Generative AI helps students write clear Python code faster every single day"))`
  },
  {
    num: 2,
    level: 'Beginner',
    title: 'Classify AI Task: Traditional vs Generative',
    problem: 'Write classify_ai(task) returning "Generative AI" when task contains "write", "create", or "image", else "Traditional ML".',
    output: `Generative AI\nTraditional ML`,
    hint: 'Lowercase task first, then check keywords using or.',
    solution: `def classify_ai(task):
    t = task.lower()
    if "write" in t or "create" in t or "image" in t:
        return "Generative AI"
    return "Traditional ML"

print(classify_ai("Write a product description"))
print(classify_ai("Predict house price"))`
  },
  {
    num: 3,
    level: 'Beginner',
    title: 'System Prompt & User Prompt Combiner',
    problem: 'Build build_payload(system_msg, user_msg, temp=0.3) returning a formatted dictionary ready for an LLM API call.',
    output: `{'temperature': 0.3, 'messages': [{'role': 'system', ...}, {'role': 'user', ...}]}`,
    hint: 'Follow the standard list-of-dicts messages structure.',
    solution: `def build_payload(system_msg, user_msg, temp=0.3):
    return {
        "temperature": temp,
        "messages": [
            {"role": "system", "content": system_msg},
            {"role": "user", "content": user_msg}
        ]
    }

print(build_payload("You are a Python tutor.", "What is a token?"))`
  },
  {
    num: 4,
    level: 'Beginner',
    title: 'Model Platform Lookup Dictionary',
    problem: 'Create a dict mapping "GPT", "Gemini", "Claude", "Llama", "DeepSeek", "Mistral" to Open vs Proprietary and print all open-weights models.',
    output: `Open Models: Llama, DeepSeek, Mistral`,
    hint: 'Loop with .items() and filter values equal to "Open Weights".',
    solution: `models = {
    "GPT": "Proprietary", "Gemini": "Proprietary", "Claude": "Proprietary",
    "Llama": "Open Weights", "DeepSeek": "Open Weights", "Mistral": "Open Weights"
}
open_list = [name for name, kind in models.items() if kind == "Open Weights"]
print("Open Models:", ", ".join(open_list))`
  },
  {
    num: 5,
    level: 'Beginner',
    title: 'Recommended Temperature Picker',
    problem: 'Write recommend_temp(use_case) returning 0.1 for "python" or "gst", 0.5 for "email", and 0.9 for "story" or "slogan".',
    output: `0.1\n0.9`,
    hint: 'Map low temperature to factual tasks and high temperature to creative writing.',
    solution: `def recommend_temp(use_case):
    u = use_case.lower()
    if u in ("python", "gst", "sql"):
        return 0.1
    if u in ("story", "slogan", "caption"):
        return 0.9
    return 0.5

print(recommend_temp("GST"))
print(recommend_temp("slogan"))`
  },

  // 5 Intermediate Exercises
  {
    num: 6,
    level: 'Intermediate',
    title: 'Context Window Trimmer for Chat History',
    problem: 'Write trim_history(messages, max_messages=4) keeping only the newest 4 conversation messages so chat never overflows the context window.',
    output: `Kept 4 recent messages`,
    hint: 'Return messages[-max_messages:] if len(messages) > max_messages else messages.',
    solution: `# Negative slicing keeps the newest N messages cleanly
def trim_history(messages, max_messages=4):
    return messages[-max_messages:]

chat = ["Hi", "Hello", "Explain AI", "Sure!", "What is RAG?", "RAG uses docs."]
kept = trim_history(chat, 4)
print("Kept", len(kept), "recent messages:", kept)`
  },
  {
    num: 7,
    level: 'Intermediate',
    title: 'Token Cost Calculator (Input + Output)',
    problem: 'Write calc_api_cost(input_tok, output_tok, in_rate=0.15, out_rate=0.60) computing cost per 1,000,000 tokens in USD.',
    output: `Cost: $0.00075`,
    hint: 'Divide token counts by 1_000_000 before multiplying by each rate.',
    solution: `def calc_api_cost(input_tok, output_tok, in_rate=0.15, out_rate=0.60):
    cost = (input_tok / 1_000_000) * in_rate + (output_tok / 1_000_000) * out_rate
    return round(cost, 6)

print("Cost: $" + str(calc_api_cost(1000, 1000)))`
  },
  {
    num: 8,
    level: 'Intermediate',
    title: 'Keyword vs Semantic Match Simulator',
    problem: 'Store synonym groups in a dictionary (e.g., "notebook": ["laptop", "pc"]) and match queries even when exact keywords differ.',
    output: `Semantic Match Found -> Laptop Product Guide`,
    hint: 'Expand the query word using a synonyms lookup dictionary.',
    solution: `synonyms = {"laptop": ["notebook", "computer"], "fees": ["price", "cost"]}
doc = "Complete Laptop Product Guide"

def semantic_search(query, document):
    q = query.lower()
    d = document.lower()
    if q in d:
        return True
    for main_word, alts in synonyms.items():
        if q in alts and main_word in d:
            return True
    return False

print("Semantic Match Found?" , semantic_search("notebook", doc))`
  },
  {
    num: 9,
    level: 'Intermediate',
    title: 'Hallucination Risk Flag Checker',
    problem: 'Write check_grounding(ai_reply, trusted_facts) flagging a warning if a specific number mentioned in ai_reply does not appear in trusted_facts.',
    output: `Warning: Verify ungrounded number '99%'`,
    hint: 'Split words ending in "%" and verify each exists in trusted_facts.',
    solution: `def check_grounding(ai_reply, trusted_facts):
    for word in ai_reply.split():
        if "%" in word and word not in trusted_facts:
            return f"Warning: Verify ungrounded number '{word}'"
    return "Verified against source facts."

print(check_grounding("Discount is 99% today!", "Official GST is 18% and Discount is 10%."))`
  },
  {
    num: 10,
    level: 'Intermediate',
    title: 'Prompt Template Formatter Class',
    problem: 'Create PromptTemplate(template_str) with .format(topic=..., audience=...) validating no blank inputs.',
    output: `Explain Embeddings to College Beginners in 3 bullet points.`,
    hint: 'Use Python string .replace() or **kwargs with .format().',
    solution: `class PromptTemplate:
    def __init__(self, template):
        self.template = template

    def render(self, topic, audience):
        if not topic.strip():
            return "Error: Topic cannot be empty"
        return self.template.format(topic=topic, audience=audience)

tpl = PromptTemplate("Explain {topic} to {audience} in 3 bullet points.")
print(tpl.render("Embeddings", "College Beginners"))`
  },

  // 3 Challenge Exercises
  {
    num: 11,
    level: 'Challenge',
    title: 'Mini RAG Prompt Builder Pipeline',
    problem: 'Combine retrieved FAQ snippets from a knowledge list with a user question into one grounded system + context + question prompt.',
    output: `[Grounded Prompt Ready with 1 retrieved fact]`,
    hint: 'Search for overlapping keywords between query and knowledge snippets first.',
    solution: `docs = [
    "Alpha Fly GenAI course runs for 60 days with 3 hours per session.",
    "Day 11 covers REST APIs, JSON parsing, and .env files."
]

def build_rag_prompt(question):
    q_words = set(question.lower().split())
    matched = [d for d in docs if len(q_words & set(d.lower().split())) >= 2]
    context = " ".join(matched) if matched else "No verified internal doc found."
    return f"Answer ONLY using Context:\\nContext: {context}\\nQuestion: {question}"

print(build_rag_prompt("How many days is the GenAI course?"))`
  },
  {
    num: 12,
    level: 'Challenge',
    title: 'Next-Token Greedy vs Temperature Sampler Simulation',
    problem: 'Compare greedy selection (always max score) vs returning top-2 diverse candidate words from a probability dict.',
    output: `Greedy: AI | Top-2 Candidates: ['AI', 'Coding']`,
    hint: 'Sort dictionary items by score descending using sorted(..., key=lambda x: x[1], reverse=True).',
    solution: `scores = {"AI": 0.55, "Coding": 0.30, "Excel": 0.15}
ranked = sorted(scores.items(), key=lambda x: x[1], reverse=True)
greedy = ranked[0][0]
top2 = [word for word, _ in ranked[:2]]
print(f"Greedy: {greedy} | Top-2 Candidates: {top2}")`
  },
  {
    num: 13,
    level: 'Challenge',
    title: 'End-to-End Content Logger with File Export & JSON',
    problem: 'Wrap mock LLM generation in a class that formats Markdown output, exports output.md, and appends metadata into history.json.',
    output: `Exported output.md & updated history.json`,
    hint: 'Reuse json.dump() and open(..., "w") from Day 11.',
    solution: `import json

class MiniGenLogger:
    def __init__(self):
        self.logs = []

    def create(self, topic, tone):
        text = f"# {topic}\\n[Simulated {tone} AI Post] Learn {topic} step by step!"
        self.logs.append({"topic": topic, "tone": tone, "tokens": len(text.split())})
        with open("output.md", "w") as f:
            f.write(text)
        with open("history.json", "w") as f:
            json.dump(self.logs, f, indent=2)
        return "Exported output.md & updated history.json"

print(MiniGenLogger().create("LLM Tokens", "Friendly"))`
  }
];

export const DAY12_MCQS = [
  {
    q: 'Which statement accurately describes the hierarchy of AI technologies?',
    opts: [
      'Deep Learning contains AI and Machine Learning',
      'AI contains Machine Learning, which contains Deep Learning, which contains Generative AI',
      'Generative AI is older than rule-based AI',
      'Machine Learning cannot be part of AI'
    ],
    ans: 1,
    exp: 'AI is the broadest field -> Machine Learning -> Deep Learning -> Generative AI.'
  },
  {
    q: 'How does a Large Language Model fundamentally generate text responses?',
    opts: [
      'By searching an exact pre-written FAQ answer sheet',
      'By predicting the most probable next token one step at a time using Transformer attention',
      'By copying entire websites verbatim',
      'By running SQL JOIN queries only'
    ],
    ans: 1,
    exp: 'LLMs are Transformer neural networks trained to perform next-token prediction given context.'
  },
  {
    q: 'Which of these model families offers open-weights versions that organizations can self-host locally?',
    opts: ['OpenAI GPT-4o only', 'Meta Llama & Mistral', 'Claude Opus only', 'None—all LLMs require paid cloud keys'],
    ans: 1,
    exp: 'Meta Llama, Mistral, and DeepSeek provide open-weight releases alongside cloud platforms.'
  },
  {
    q: 'Approximately how many tokens are in 75 typical English words?',
    opts: ['5 tokens', '750 tokens', '~100 tokens', '1 token'],
    ans: 2,
    exp: 'In English tokenization, 1 token averages roughly 0.75 words, so 75 words equal roughly 100 tokens.'
  },
  {
    q: 'What do Embeddings convert text into so computers can measure semantic meaning?',
    opts: ['Compressed ZIP files', 'High-dimensional numeric vectors', 'HTML tags', 'Status codes'],
    ans: 1,
    exp: 'Embeddings convert words/sentences into numeric vectors where similar meanings sit close together mathematically.'
  },
  {
    q: 'What problem does Retrieval-Augmented Generation (RAG) primarily solve?',
    opts: [
      'Making buttons look colorful',
      'Grounding LLM answers with up-to-date, private, verified documents to reduce hallucinations',
      'Increasing CSS animations',
      'Deleting chat history'
    ],
    ans: 1,
    exp: 'RAG retrieves verified documents from a vector database and passes them inside the prompt so the LLM answers accurately.'
  },
  {
    q: 'What is the Context Window of an LLM?',
    opts: [
      'The browser popup modal',
      'The maximum total tokens (input prompt + chat history + output) the model can handle in one request',
      'The monitor screen size',
      'Only the API key length'
    ],
    ans: 1,
    exp: 'The context window is the model working-memory limit measured in total tokens.'
  },
  {
    q: 'Which Temperature setting is BEST for generating accurate Python code or extracting invoice JSON?',
    opts: ['Low temperature (0.0 – 0.2)', 'Very high temperature (1.8)', 'Random negative numbers', 'Temperature does not affect output'],
    ans: 0,
    exp: 'Low temperature keeps predictions focused, consistent, and factual—ideal for code and structured data.'
  },
  {
    q: 'What is an AI Hallucination?',
    opts: [
      'When Python runs out of RAM',
      'When an AI confidently invents false facts, fake citations, or nonexistent URLs',
      'When an API returns HTTP 200',
      'When a CSS grid wraps cleanly'
    ],
    ans: 1,
    exp: 'Hallucinations occur when an LLM generates plausible-sounding but factually wrong statements.'
  },
  {
    q: 'In a real Generative AI Python workflow, what comes right BEFORE sending the API request?',
    opts: [
      'Deleting the database',
      'Preparing the structured prompt (system instructions + user input + parameters) and loading API credentials safely from .env',
      'Deploying to production immediately without testing',
      'Writing raw machine binary code'
    ],
    ans: 1,
    exp: 'Prompt preparation + parameter selection + secure .env key loading happen before sending the HTTP POST request.'
  }
];

export const DAY12_SHORT_ANSWERS = [
  {
    q: '1. Differentiate Traditional AI and Generative AI with one business example.',
    a: 'Traditional AI predicts a score or category (e.g., predicting whether a loan application is High Risk vs Low Risk). Generative AI creates brand-new content (e.g., drafting a customized customer onboarding email and brochure).'
  },
  {
    q: '2. Why are Transformers important in modern LLMs?',
    a: 'Transformers use self-attention to inspect every word in a prompt simultaneously and understand relationships across long sentences—making coherent next-token prediction possible.'
  },
  {
    q: '3. Compare Keyword Search vs Semantic Search (using Embeddings).',
    a: 'Keyword search matches exact typed words ("affordable laptop" misses "budget notebook"). Semantic search converts text into embedding vectors and matches meaning even when completely different words are used.'
  },
  {
    q: '4. Explain what happens when a long conversation exceeds the Context Window.',
    a: 'Earlier turns get truncated/dropped or the API returns a token-limit error. Developers prevent this by keeping only recent turns (sliding window) or summarizing older messages.'
  },
  {
    q: '5. List three practical ways developers reduce AI hallucinations.',
    a: '1) Use RAG to inject verified source facts in the prompt, 2) Keep Temperature low (0.0–0.2) for factual work, and 3) Instruct the model to state "Not found in context" instead of guessing, paired with human verification.'
  }
];

export const DAY12_CODING_QUESTIONS = [
  {
    num: 1,
    title: 'Context Window Usage Percentage',
    problem: 'Write context_status(input_tokens, output_tokens, limit=4096) printing % used and warning if usage exceeds 85%.',
    output: `Used: 3600 / 4096 (87.89%) - WARNING: Near limit!`,
    solution: `def context_status(input_tokens, output_tokens, limit=4096):
    used = input_tokens + output_tokens
    pct = round((used / limit) * 100, 2)
    msg = f"Used: {used} / {limit} ({pct}%)"
    return msg + (" - WARNING: Near limit!" if pct > 85 else " - OK")

print(context_status(3000, 600))`
  },
  {
    num: 2,
    title: 'Model Selector by Privacy Requirement',
    problem: 'Write pick_model(needs_local_privacy) returning "Meta Llama (Local)" if private server hosting is required, else "Google Gemini / OpenAI GPT (Cloud)".',
    output: `Meta Llama (Local)`,
    solution: `def pick_model(needs_local_privacy):
    if needs_local_privacy:
        return "Meta Llama (Local)"
    return "Google Gemini / OpenAI GPT (Cloud)"

print(pick_model(True))`
  },
  {
    num: 3,
    title: 'Prompt + Parameter Payload Builder',
    problem: 'Write create_llm_request(topic, creative=False) setting temperature=0.85 if creative else 0.15 and returning a JSON string.',
    output: `{"topic": "GST Guide", "temperature": 0.15, "max_tokens": 500}`,
    solution: `import json
def create_llm_request(topic, creative=False):
    temp = 0.85 if creative else 0.15
    return json.dumps({"topic": topic, "temperature": temp, "max_tokens": 500})

print(create_llm_request("GST Guide"))`
  }
];

export const DAY12_SCENARIO_QUESTION = {
  title: 'Practical Scenario: Clinic Appointment Chatbot Hallucinating Doctor Timings',
  scenario: 'A hospital built a chatbot using Temperature = 1.0 and NO clinic schedule document in the prompt. Patients report the AI invents fake doctor appointment slots and wrong consultation fees. As an AI developer, list 4 concrete architectural fixes using today\'s Day 12 concepts.',
  solutionPoints: [
    '1. Lower Temperature from 1.0 down to 0.0–0.2 so the model stops inventing creative guesses.',
    '2. Implement RAG (Retrieval-Augmented Generation): store verified doctor schedules & fees in a JSON/Vector DB and pass matching facts inside the prompt.',
    '3. Strengthen System Instructions: explicitly rule "Answer ONLY from the provided clinic schedule. If unknown, advise calling reception."',
    '4. Add Human Verification / Guardrails before confirming real appointments in any database.'
  ]
};

export const DAY12_ASSIGNMENT = {
  title: 'Day 12 Assignment: Personal AI Learning Assistant',
  requirements: [
    'Build an OOP Python class (`PersonalLearningAssistant`) accepting Subject and Learning Level (Beginner / Intermediate / Advanced).',
    'Provide menu actions: 1) Explain Topic, 2) Generate 3 Practice Questions, 3) Generate Revision Notes, 4) View Saved History.',
    'Use clean simulated mock AI responses inside a dedicated `generate_response()` method structured cleanly for future real LLM API swap.',
    'Store all generated lessons & timestamp/level inside `learning_history.json` using the Python `json` module.',
    'Ensure zero paid API keys are required.'
  ],
  sampleInput: `Subject: "Python OOP" | Level: "Beginner"
Action: 1 (Topic Explanation) & 3 (Revision Notes)`,
  expectedOutput: `[Simulated AI | Python OOP (Beginner)]
Explanation: Think of a Class like a student ID blueprint...
Revision Notes saved cleanly to learning_history.json (Total entries: 2)`
};

export const DAY12_SUMMARY = {
  keyConcepts: [
    'AI > Machine Learning > Deep Learning > Generative AI (creates new text, images, audio, video, and code).',
    'LLMs are Transformer-based foundation models generating answers via step-by-step next-token prediction.',
    'Tokens measure text chunks (~0.75 English words), Embeddings capture semantic meaning as vectors, and the Context Window caps total working memory.',
    'Low Temperature (0.0–0.2) suits factual code/JSON tasks; High Temperature (0.7–1.0) aids brainstorming.',
    'Hallucinations happen when models guess missing facts—mitigate them using RAG, low temperature, clear System Instructions, and human fact-checking.'
  ],
  terminology: [
    { term: 'Token', def: 'Sub-word text chunk processed and billed by LLMs.' },
    { term: 'Embedding', def: 'Numeric vector representing semantic meaning of text.' },
    { term: 'RAG', def: 'Retrieval-Augmented Generation—fetching trusted docs into prompts.' },
    { term: 'Context Window', def: 'Maximum input + output tokens an LLM holds at once.' },
    { term: 'Hallucination', def: 'Confident but factually false AI output.' }
  ],
  commonMistakes: [
    'Using high Temperature (0.9+) for billing calculations, GST lookups, or strict JSON extraction.',
    'Assuming LLMs always tell live 100% facts without RAG or human verification.',
    'Letting chat history grow endlessly past the model Context Window limit.',
    'Hardcoding API keys instead of isolating secrets inside .env + .gitignore.'
  ],
  revisionQuestions: [
    'Why do LLMs break words into tokens instead of reading whole paragraphs at once?',
    'How does Semantic Search find "affordable smartphone" when searching for "budget mobile"?',
    'Why does lowering Temperature reduce unpredictable answers?',
    'What is the difference between Training time and Inference time?',
    'How can a small clinic prevent its AI assistant from inventing fake timings?'
  ]
};
