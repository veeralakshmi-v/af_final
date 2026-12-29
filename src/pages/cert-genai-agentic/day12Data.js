export const DAY12_SECTIONS = [
  { id: 'd12_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd12_genai_llms', num: 2, title: '2. AI/ML/DL/GenAI, LLMs & Popular Models', short: 'LLMs & Models' },
  { id: 'd12_tokens_embeddings_params', num: 3, title: '3. Tokens, Embeddings, Context, Params & Safety', short: 'Tokens, RAG & Params' },
  { id: 'd12_practice_sandbox', num: 4, title: '4. Token/LLM Sandbox & 13 Exercises', short: 'Sandbox & 13 Exercises' },
  { id: 'd12_project', num: 5, title: '5. Practical Project: Smart AI Content Generator', short: 'Content Generator' },
  { id: 'd12_assignment', num: 6, title: '6. Day 12 Assignment & Assessment', short: 'AI Tutor App & Q&A' },
  { id: 'd12_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 12 Summary', short: '10-MCQ Quiz & Summary' }
];

export const DAY12_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'Generative AI Foundations',
  day: 12,
  title: 'Introduction to Generative AI and Large Language Models (LLMs)',
  level: 'Beginner',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'Day 11 – APIs, JSON and Environment Variables'
};

export const DAY12_OBJECTIVES = [
  'Distinguish Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI.',
  'Explain how Large Language Models (LLMs) use Transformers and next-token prediction.',
  'Compare leading proprietary and open-source AI models (GPT, Gemini, Claude, Llama, DeepSeek, Mistral).',
  'Understand tokens, tokenization, input/output token limits, and cost estimation.',
  'Explain embeddings, semantic similarity, vector databases, and Retrieval-Augmented Generation (RAG).',
  'Tune model parameters (Temperature, Top P, Max Tokens, System Instructions) for factual vs creative outputs.',
  'Recognize AI hallucinations, bias, and build responsible fact-checked Python GenAI workflows.'
];

export const AI_HIERARCHY_CARDS = [
  {
    layer: 'Artificial Intelligence (AI)',
    desc: 'Broad umbrella: any computer program designed to mimic human intelligence—from simple chess rules to smart assistants.'
  },
  {
    layer: 'Machine Learning (ML)',
    desc: 'Subset of AI where systems learn patterns directly from historical data (e.g., predicting house prices or spam emails).'
  },
  {
    layer: 'Deep Learning (DL)',
    desc: 'Subset of ML using multi-layered Artificial Neural Networks inspired by the brain to handle images, speech, and complex text.'
  },
  {
    layer: 'Generative AI (GenAI)',
    desc: 'Subset of Deep Learning focused on CREATING brand-new content—original text, code, images, audio, and video—from prompts.'
  }
];

export const AI_COMPARISON_TABLE = [
  { type: 'Artificial Intelligence', how: 'Rules, logic, or learned models', data: 'Manual rules or datasets', example: 'Traffic light timer, Voice assistant' },
  { type: 'Machine Learning', how: 'Finds statistical patterns in tables', data: 'Structured tabular data', example: 'Loan approval, Sales forecasting' },
  { type: 'Deep Learning', how: 'Multi-layer neural networks', data: 'Huge unstructured data (images/audio)', example: 'Face unlock, Tamil speech-to-text' },
  { type: 'Generative AI', how: 'Foundation models predicting next tokens/pixels', data: 'Internet-scale text, code & media', example: 'ChatGPT, Gemini, Claude, Sora' }
];

export const GENAI_MODALITIES = [
  { kind: 'Text Generation', desc: 'Emails, summaries, translations, blogs, and study notes.', tools: 'ChatGPT, Gemini, Claude' },
  { kind: 'Image Generation', desc: 'Posters, product mockups, logos, and art from text prompts.', tools: 'Nano Banana, Midjourney, DALL-E' },
  { kind: 'Audio Generation', desc: 'Voiceovers, regional podcasts, and original background music.', tools: 'ElevenLabs, Suno AI' },
  { kind: 'Video Generation', desc: 'Short ads, explainer clips, and animations from text scripts.', tools: 'Veo, Runway, Sora' },
  { kind: 'Code Generation', desc: 'Python scripts, SQL queries, bug fixes, and React components.', tools: 'GitHub Copilot, Claude, Cursor' },
  { kind: 'Multimodal AI', desc: 'Single AI understanding text + uploaded photos + PDFs + voice together.', tools: 'Gemini, GPT-4o, Claude' }
];

export const TRADITIONAL_VS_GENAI = [
  { aspect: 'Primary Job', trad: 'Classify, score, or predict a label/number', gen: 'Generate brand-new text, code, image, or audio' },
  { aspect: 'Example Output', trad: '"Spam" vs "Not Spam", or Price = Rs.45,000', gen: 'A 3-paragraph polite email or a full Python class' },
  { aspect: 'User Interface', trad: 'Forms, numeric inputs, and dashboards', gen: 'Natural English or regional-language prompts' }
];

export const LLM_ARCHITECTURE_DATA = {
  transformerSteps: [
    '1. User Prompt Text',
    '2. Tokenization (IDs)',
    '3. Embeddings (Meaning Vectors)',
    '4. Transformer Self-Attention (Context Relationships)',
    '5. Next-Token Prediction Loop',
    '6. Generated Reply Text'
  ],
  concepts: [
    {
      title: 'Why Are LLMs Called "Large"?',
      desc: 'They are trained on trillions of words (books, code, websites) and store billions or even hundreds of billions of learned weights ("parameters") inside neural networks.'
    },
    {
      title: 'Training vs Inference',
      desc: 'Training is the slow, expensive phase where the model reads massive text datasets to learn language patterns. Inference is the fast runtime phase when YOU send a prompt and get an answer.'
    },
    {
      title: 'Transformer & Next-Token Prediction',
      desc: 'Transformers use "Attention" to connect related words across an entire paragraph ("The trophy didn\'t fit in the suitcase because IT was too big" -> knows IT = trophy), then predict one likely next token at a time!'
    }
  ],
  pythonDemo: `# Simulated Next-Token Prediction Step-by-Step
prompt = "Alpha Fly teaches Python and"
probabilities = {"AI": 0.62, "Tally": 0.23, "Excel": 0.15}

next_token = max(probabilities, key=probabilities.get)
print("Prompt:", prompt)
print("Candidate scores:", probabilities)
print("Predicted continuation:", prompt + " " + next_token)`,
  pythonOutput: `Prompt: Alpha Fly teaches Python and
Candidate scores: {'AI': 0.62, 'Tally': 0.23, 'Excel': 0.15}
Predicted continuation: Alpha Fly teaches Python and AI`
};

export const POPULAR_MODELS_TABLE = [
  { model: 'OpenAI GPT (GPT-4o / o3)', maker: 'OpenAI', access: 'Proprietary (Cloud API)', strength: 'General reasoning, multimodal chat, coding & tool calling' },
  { model: 'Google Gemini (2.5 Pro/Flash)', maker: 'Google DeepMind', access: 'Proprietary (Cloud API)', strength: 'Massive context windows (1M+ tokens), native video/audio/code' },
  { model: 'Anthropic Claude (Sonnet/Opus)', maker: 'Anthropic', access: 'Proprietary (Cloud API)', strength: 'Careful instruction following, long coding tasks & writing' },
  { model: 'Meta Llama (Llama 3 / 4)', maker: 'Meta', access: 'Open Weights (Cloud or Local)', strength: 'Self-hosting on private company servers for full data privacy' },
  { model: 'DeepSeek (V3 / R1)', maker: 'DeepSeek', access: 'Open Weights & Cloud API', strength: 'Cost-efficient math, Python coding & step-by-step reasoning' },
  { model: 'Mistral / Mixtral', maker: 'Mistral AI', access: 'Open Weights & Cloud API', strength: 'Fast lightweight models runnable locally via Ollama' }
];

export const TOKEN_EMBEDDING_DIAGRAMS = {
  tokenSteps: ['"Learning GenAI!"', 'Split into pieces -> ["Learning", " Gen", "AI", "!"]', 'Map to IDs -> [24112, 4920, 15836, 0]'],
  embeddingSteps: ['Word / Sentence Text', 'Embedding Model', 'Numeric Vector [0.82, -0.14, 0.91, ...]', 'Vector Database Search (Cosine Similarity)']
};

export const TOKENS_CONTEXT_PARAMS = [
  {
    title: '5. Tokens & Cost Basics',
    desc: 'LLMs read chunks called tokens (~0.75 English words = 1 token; 100 tokens ≈ 75 words). Both your Input Prompt AND Output Reply count toward token billing and speed.',
    code: `def estimate_tokens(text):
    words = len(text.strip().split())
    return max(1, round(words * 1.33))

prompt = "Explain Python functions with one real shop example."
tokens = estimate_tokens(prompt)
print(f"Words: {len(prompt.split())} -> Approx Tokens: {tokens}")`,
    output: `Words: 8 -> Approx Tokens: 11`
  },
  {
    title: '6. Embeddings, Semantic Search & RAG',
    desc: 'Embeddings turn text into lists of numbers capturing MEANING. Keyword search looks for exact letters ("laptop"), while semantic search matches meaning ("notebook computer" ≈ "laptop"). Vector DBs + RAG retrieve your own PDFs before answering!',
    code: `# Mini Semantic Similarity Intuition
doc_scores = {
    "Python OOP & Classes Guide": 0.91,
    "GST Invoice Billing Rules": 0.14,
    "Agentic AI Tool Calling": 0.87
}
best = max(doc_scores, key=doc_scores.get)
print("Top RAG context retrieved:", best)`,
    output: `Top RAG context retrieved: Python OOP & Classes Guide`
  },
  {
    title: '7. Context Window (Short-Term Working Memory)',
    desc: 'The Context Window is the maximum total tokens (System Prompt + Chat History + Uploaded Docs + Reply) the model can read at once. If chat grows past the window, early messages are forgotten unless summarized.',
    code: `max_window = 8000
used_tokens = 6200
remaining = max_window - used_tokens
print(f"Context remaining for output: {remaining} tokens")`,
    output: `Context remaining for output: 1800 tokens`
  },
  {
    title: '8. Model Parameters (Temperature, Top P, Max Tokens)',
    desc: 'Temperature (0.0–0.2 = focused, factual, repeatable for code/SQL; 0.7–1.0 = creative brainstorming). Top P limits candidate vocabulary probability mass. Max Output Tokens caps reply length.',
    code: `config_factual = {"temperature": 0.1, "top_p": 0.9, "max_tokens": 300, "system": "Be concise and accurate."}
config_creative = {"temperature": 0.9, "top_p": 0.95, "max_tokens": 600, "system": "Write playful captions."}
print("Code/SQL Temp:", config_factual["temperature"])
print("Ad Copy Temp:", config_creative["temperature"])`,
    output: `Code/SQL Temp: 0.1
Ad Copy Temp: 0.9`
  }
];

export const HALLUCINATION_GUIDE = {
  why: [
    'LLMs predict probable next words rather than verifying truth against a live database.',
    'Outdated training cutoff dates (unknown recent prices, news, or library versions).',
    'Vague prompts forcing the model to guess missing facts confidently.'
  ],
  fixes: [
    'Use RAG / attach verified source documents inside the prompt.',
    'Lower Temperature to 0.0–0.2 for factual tasks and require "Say I don\'t know if unsure".',
    'Always human-verify legal, medical, financial, GST rates, and generated URLs/citations.'
  ]
};

export const GENAI_APP_WORKFLOW = [
  '1. User Input (Topic/Prompt)',
  '2. Prompt Prep (System Role + Format Rules)',
  '3. Model & Param Selection (Temp, Max Tokens)',
  '4. Secure API Request (.env Key + JSON)',
  '5. LLM Inference Processing',
  '6. Response Validation & Hallucination Check',
  '7. Formatted Output & JSON History Save'
];

export const CONTENT_GENERATOR_PROJECT = {
  title: 'Practical Project: Smart AI Content Generator (Mock LLM + JSON History)',
  subtitle: 'Menu-driven OOP Python app generating Blog Outlines, Captions, Emails, Product Descriptions & Quiz Questions with tone, length, .txt export, and JSON logs.',
  requirements: [
    'Accept topic, content type (5 formats), tone (Professional / Friendly / Persuasive), and output length (Short / Medium).',
    'Use clear simulated mock LLM responses (zero API keys needed) with a clean generate_with_llm() swap-point for future real API integration.',
    'Export every generated piece to a readable .txt file AND log metadata inside generation_history.json.',
    'Use functions, dictionaries, OOP classes (SmartContentGenerator), and clean menu navigation.'
  ],
  sampleInput: `Topic: "Python for Beginners"
Content Type: 2 (Social Media Caption) | Tone: Friendly | Length: Short`,
  expectedOutput: `=== GENERATED SOCIAL MEDIA CAPTION (Friendly | Short) ===
[Simulated AI] Ready to code your future? Join Alpha Fly Computer Education and master Python for Beginners step by step—zero experience needed! #Python #AlphaFly #GenAI

Saved text to: output_content.txt
Logged record #1 to: generation_history.json`,
  referenceCode: `# smart_ai_content_generator.py (Simulated Responses — Ready for Future LLM API Swap)
import json
import os


class SmartContentGenerator:
    def __init__(self, history_file="generation_history.json", text_file="output_content.txt"):
        self.history_file = history_file
        self.text_file = text_file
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

    def export_text(self, content):
        with open(self.text_file, "w") as f:
            f.write(content + "\\n")

    def call_llm_engine(self, topic, ctype, tone, length):
        # FUTURE REAL API HOOK: Replace this mock block with requests.post(LLM_ENDPOINT, ...)
        templates = {
            "blog": f"[Simulated AI - {tone}/{length}] Blog Outline for '{topic}':\\n1. Why {topic} Matters Today\\n2. Core Concepts Explained Simply\\n3. Real Indian Business Use Cases\\n4. Key Takeaways",
            "caption": f"[Simulated AI - {tone}/{length}] Discover {topic} with Alpha Fly! Start small, build real projects, and grow your career. #Learning #{topic.replace(' ', '')}",
            "email": f"[Simulated AI - {tone}/{length}] Subject: Master {topic} This Month\\nHi Student,\\nJoin our hands-on {topic} workshop covering practical exercises and mini projects.\\nRegards, Alpha Fly Team",
            "product": f"[Simulated AI - {tone}/{length}] Introducing {topic}: Designed for fast results, beginner clarity, and daily productivity at great value.",
            "quiz": f"[Simulated AI - {tone}/{length}] Q1. What is the main benefit of {topic}?\\nA) Faster workflow  B) Zero setup  C) Manual guessing  D) None (Ans: A)"
        }
        return templates.get(ctype, templates["blog"])

    def generate(self, topic, ctype, tone="Professional", length="Short"):
        output = self.call_llm_engine(topic, ctype, tone, length)
        record = {"topic": topic, "type": ctype, "tone": tone, "length": length, "output": output}
        self.history.append(record)
        self.save_history()
        self.export_text(output)
        return output


def main():
    gen = SmartContentGenerator()
    type_map = {"1": "blog", "2": "caption", "3": "email", "4": "product", "5": "quiz"}

    while True:
        print("\\n--- SMART AI CONTENT GENERATOR ---")
        print("1. Blog Outline  2. Social Caption  3. Email Draft  4. Product Desc  5. Quiz  6. History  7. Exit")
        choice = input("Choose (1-7): ").strip()

        if choice in type_map:
            topic = input("Enter Topic: ").strip()
            tone = input("Tone (Professional/Friendly/Persuasive): ").strip() or "Professional"
            length = input("Length (Short/Medium): ").strip() or "Short"
            result = gen.generate(topic, type_map[choice], tone, length)
            print("\\n" + result)
            print(f"Saved to {gen.text_file} and {gen.history_file}!")
        elif choice == "6":
            print(f"Total generated items: {len(gen.history)}")
            for i, item in enumerate(gen.history, start=1):
                print(f"{i}. [{item['type']}] {item['topic']} ({item['tone']})")
        elif choice == "7":
            print("Goodbye!")
            break
        else:
            print("Enter 1 to 7.")


if __name__ == "__main__":
    main()`,
  walkthrough: [
    '`call_llm_engine()` acts as a clean mock interface—later you can replace that single method with an API call using `requests.post` and `os.getenv("LLM_API_KEY")` without changing the rest of the app.',
    'Saves readable formatted output to `output_content.txt` AND structured generation logs inside `generation_history.json`.'
  ]
};
