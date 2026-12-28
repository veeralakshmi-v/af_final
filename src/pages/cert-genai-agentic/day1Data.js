export const DAY1_SECTIONS = [
  { id: 'orientation', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'ai_fundamentals', num: 2, title: '2. AI Fundamentals & Evolution', short: 'AI & Evolution' },
  { id: 'ai_ml_dl_genai_agentic', num: 3, title: '3. AI, ML, DL, Gen AI & Agentic AI', short: 'Core Technologies' },
  { id: 'tools_applications', num: 4, title: '4. AI Tools & Real-World Apps', short: 'Tools & Ethics' },
  { id: 'practical_session', num: 5, title: '5. Practical Session', short: '2-Hr Practical' },
  { id: 'assignment_interview', num: 6, title: '6. Assignment & Interview Prep', short: 'Tasks & Q&A' },
  { id: 'quiz_summary', num: 7, title: '7. MCQ Quiz & Day 1 Summary', short: '20-MCQ Quiz' }
];

export const DAY1_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'AI Fundamentals',
  day: 1,
  level: 'Beginner',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'No coding experience',
  title: 'Introduction to AI, ML, DL, Generative AI and Agentic AI'
};

export const LEARNING_OBJECTIVES = [
  'Understand Artificial Intelligence.',
  'Differentiate AI, ML and DL.',
  'Understand Generative AI.',
  'Understand Agentic AI.',
  'Identify real-world AI applications.',
  'Explore popular AI tools.',
  'Understand AI limitations and responsible usage.'
];

export const EVOLUTION_TIMELINE = [
  {
    id: 'trad',
    era: 'Pre-1950s – Early Computing',
    stage: '1. Traditional Programming',
    ruleType: 'Human writes every single rule',
    example: 'If salary > ₹50,000, apply 10% tax formula.',
    detail: 'Programmers write exact step-by-step instructions. The computer follows them strictly and stops or crashes if an unexpected input appears.',
    limitation: 'Cannot handle handwriting, voice, or messy real-world situations where thousands of exceptions exist.'
  },
  {
    id: 'rule',
    era: '1950s – 1980s',
    stage: '2. Rule-Based AI (Expert Systems)',
    ruleType: 'Large human-written IF–ELSE knowledge trees',
    example: 'Early medical symptom checker: IF fever AND cough THEN suggest checkup.',
    detail: 'Scientists built expert systems with thousands of manual IF–ELSE rules to mimic specialists.',
    limitation: 'Rules became too huge to maintain and failed whenever real-world cases fell outside pre-written conditions.'
  },
  {
    id: 'ml',
    era: '1990s – 2000s',
    stage: '3. Machine Learning (ML)',
    ruleType: 'Computer discovers rules from past examples',
    example: 'Gmail Spam Filter trained on millions of real spam and safe emails.',
    detail: 'Instead of hardcoding rules, engineers feed past data and answers into algorithms like Decision Trees and Random Forests so the system learns patterns automatically.',
    limitation: 'Still needed humans to manually pick important data columns (features) like email length or sender domain.'
  },
  {
    id: 'dl',
    era: '2010s',
    stage: '4. Deep Learning (DL)',
    ruleType: 'Multi-layer Artificial Neural Networks on GPUs',
    example: 'Phone Face Unlock, Google Photos search, and voice assistants.',
    detail: 'Inspired by the human brain, stacked neural layers learn directly from raw images, audio, and text without manual feature engineering.',
    limitation: 'Excelled at recognizing and classifying things, but could not yet converse fluently or generate full software and essays.'
  },
  {
    id: 'genai',
    era: '2022 – Present',
    stage: '5. Generative AI (Gen AI)',
    ruleType: 'Transformer Large Language & Multimodal Models',
    example: 'ChatGPT, Gemini, and Claude writing code, emails, images, and study notes.',
    detail: 'Models trained on massive text and media learned to create brand-new content—emails, summaries, artwork, audio, video, and programs—from a plain English prompt.',
    limitation: 'Passive by itself: it replies inside a chat box, so a human still has to copy-paste and run actions manually.'
  },
  {
    id: 'agentic',
    era: '2024 – Present',
    stage: '6. Agentic AI (Autonomous Agents)',
    ruleType: 'Reasoning LLM + Planning + Tools + Memory Loop',
    example: 'An AI assistant that reads customer support emails, checks order status in a database, prepares a refund draft, and asks a manager for approval.',
    detail: 'Gives Generative AI "hands" to plan multi-step work, call external tools or APIs, remember context, and check its own results under human supervision.',
    limitation: 'Requires strict guardrails, permission limits, and human approval for risky actions like payments or deleting files.'
  }
];

export const AI_COMPARISON_ROWS = [
  {
    tech: 'Artificial Intelligence (AI)',
    purpose: 'Build smart machines that perform tasks needing human intelligence.',
    method: 'Uses rules, logic, statistics, or neural networks.',
    example: 'Chess computer, Google Maps routing, voice assistant.',
    application: 'Smart navigation, customer routing, automation.'
  },
  {
    tech: 'Machine Learning (ML)',
    purpose: 'Learn patterns from past data to predict or group outcomes.',
    method: 'Finds patterns automatically from labeled or unlabeled tabular data.',
    example: 'Predicting house rent or flagging suspicious UPI transactions.',
    application: 'Loan approval scoring, spam filtering, sales forecasting.'
  },
  {
    tech: 'Deep Learning (DL)',
    purpose: 'Understand complex unstructured data like photos, speech, and video.',
    method: 'Stacks many layers of artificial neurons powered by GPUs.',
    example: 'Face ID unlock, Tamil speech-to-text, medical X-ray scan check.',
    application: 'Healthcare imaging, self-driving vision, language translation.'
  },
  {
    tech: 'Generative AI (Gen AI)',
    purpose: 'Create brand-new text, images, code, audio, or video from prompts.',
    method: 'Predicts next tokens or pixels using Transformer foundation models.',
    example: 'Drafting a leave email, generating Python code, designing a poster.',
    application: 'Content writing, coding copilots, tutoring, marketing visuals.'
  },
  {
    tech: 'Agentic AI',
    purpose: 'Plan and finish multi-step goals using external software tools.',
    method: 'Cycles through Observe → Plan → Use Tool → Check Result loop.',
    example: 'Reading invoices, updating spreadsheets, and alerting finance staff.',
    application: 'IT support automation, research agents, business workflow bots.'
  }
];

export const INDUSTRY_APPLICATIONS = [
  {
    industry: 'Education',
    useCase: 'Doubt solving, study timetables & Tamil/English concept translation.',
    indianExample: 'A B.Com student in Madurai uses an AI tutor to convert tough GST rules into simple Tamil-English bullet points and practice MCQs before semester exams.'
  },
  {
    industry: 'Healthcare',
    useCase: 'Early X-ray/eye scan screening, discharge summaries & appointment reminders.',
    indianExample: 'Rural diagnostic clinics upload chest X-rays and diabetic retinal photos to AI tools that flag urgent cases for doctors within minutes.'
  },
  {
    industry: 'Banking & FinTech',
    useCase: 'Instant UPI fraud detection, loan eligibility checks & 24/7 support.',
    indianExample: 'Indian banks analyze thousands of UPI transfers per second using ML to block unusual midnight login attempts automatically.'
  },
  {
    industry: 'Agriculture',
    useCase: 'Crop leaf disease detection, soil tips & weather alerts on smartphones.',
    indianExample: 'A farmer in Theni clicks a photo of a spotted banana or tomato leaf on a phone app and gets pest treatment steps in regional language.'
  },
  {
    industry: 'Retail & E-Commerce',
    useCase: 'Festival stock forecasting, smart billing & WhatsApp product search.',
    indianExample: 'A textile showroom predicts Diwali inventory demand using past 3-year sales and uses AI chatbots to answer WhatsApp delivery queries.'
  },
  {
    industry: 'Software Development',
    useCase: 'Code explanation, bug fixing, unit test writing & UI prototyping.',
    indianExample: 'A junior developer in Chennai asks Claude or Copilot to explain a Python error message and suggest a cleaner function in seconds.'
  },
  {
    industry: 'Manufacturing',
    useCase: 'Machine breakdown prediction & camera-based product defect detection.',
    indianExample: 'Auto-parts factories in Coimbatore use vision cameras with Deep Learning to spot tiny metal cracks on assembly belts faster than manual checks.'
  },
  {
    industry: 'Business Automation',
    useCase: 'Invoice data extraction, HR resume sorting & meeting action summaries.',
    indianExample: 'An accounting office extracts bill number, GSTIN, and total from scanned supplier PDFs directly into spreadsheets for staff verification.'
  }
];

export const POPULAR_AI_TOOLS = [
  {
    name: 'ChatGPT',
    maker: 'OpenAI',
    purpose: 'All-in-one conversational assistant for writing, brainstorming, coding, and data analysis.',
    features: ['Fast chat & voice mode', 'File & image upload analysis', 'Custom GPTs & step-by-step explanations'],
    applications: 'Drafting emails, learning programming, creating lesson plans, summarizing reports.',
    example: 'Ask: "Explain Machine Learning to a 10th-grade student using a cricket example."',
    url: 'https://chatgpt.com'
  },
  {
    name: 'Gemini',
    maker: 'Google',
    purpose: 'Multimodal Google AI deeply connected with Docs, Gmail, Drive, and long-context understanding.',
    features: ['Works smoothly with Google Workspace', 'Understands text, photos, code & video', 'Large context window for long documents'],
    applications: 'Study planning, summarizing PDFs, drafting Gmail replies, writing starter code.',
    example: 'Upload a handwritten class note photo and ask Gemini to convert it into clean revision points.',
    url: 'https://gemini.google.com'
  },
  {
    name: 'Claude',
    maker: 'Anthropic',
    purpose: 'Thoughtful writing, clear structured coding, and careful analysis of large documents.',
    features: ['Natural human-like tone', 'Artifacts preview for code & diagrams', 'Strong instruction following'],
    applications: 'Debugging code, reviewing long agreements, creating clean formatted study guides.',
    example: 'Paste a confusing 5-line HTML snippet and ask Claude to explain what each tag does.',
    url: 'https://claude.ai'
  },
  {
    name: 'Perplexity',
    maker: 'Perplexity AI',
    purpose: 'AI-powered live web search engine that answers questions with clickable source links.',
    features: ['Real-time web search results', 'Numbered citations for fact-checking', 'Follow-up research threads'],
    applications: 'Verifying current facts, checking latest statistics, academic & market research.',
    example: 'Search: "Current GST rate on laptops in India with official CBIC source."',
    url: 'https://www.perplexity.ai'
  },
  {
    name: 'Microsoft Copilot',
    maker: 'Microsoft',
    purpose: 'Productivity AI integrated with Bing Search and Microsoft Office (Word, Excel, PowerPoint).',
    features: ['Edge sidebar & web citations', 'Excel formula & chart assistance', 'PowerPoint slide drafting'],
    applications: 'Creating office presentations, fixing Excel VLOOKUP/IF formulas, summarizing web pages.',
    example: 'Ask: "Give me an Excel formula to mark students Pass if marks >= 35 else Fail."',
    url: 'https://copilot.microsoft.com'
  }
];

export const ETHICS_LIMITATIONS = [
  {
    title: '1. AI Hallucination (Confident Guessing)',
    risk: 'AI models predict likely words, not verified truth. When unsure, they can invent fake dates, statistics, book titles, or website links cleanly and confidently.',
    rule: 'Always double-check facts, legal/tax rules, medical advice, and numbers against an official source.'
  },
  {
    title: '2. Bias in Training Data',
    risk: 'Because AI learns from human-written internet text and historical records, it can repeat gender, regional, or cultural stereotypes.',
    rule: 'Review AI-written HR, hiring, or customer messages carefully to ensure fair, respectful language.'
  },
  {
    title: '3. Data Privacy & Confidentiality',
    risk: 'Free consumer AI chats may log prompts for quality review or training unless privacy settings or enterprise plans are used.',
    rule: 'NEVER type Aadhaar numbers, PAN cards, bank OTPs, passwords, student phone lists, or private company invoices into public AI.'
  },
  {
    title: '4. Copyright & Plagiarism Awareness',
    risk: 'AI-generated images or articles might closely resemble existing creators’ work or violate academic honesty policies if submitted blindly as original effort.',
    rule: 'Use AI to brainstorm, structure, and learn—rewrite in your own voice and follow college/workplace disclosure rules.'
  },
  {
    title: '5. Responsible AI Usage & Human Verification',
    risk: 'Blindly trusting autonomous or generated outputs causes costly customer and business errors.',
    rule: 'Adopt the "Human-in-the-Loop" mindset: AI drafts or prepares; YOU verify, decide, and take accountability.'
  }
];

export const PRACTICAL_ACTIVITIES = [
  {
    id: 1,
    title: 'Activity 1: Compare ChatGPT and Gemini',
    objective: 'Observe how two leading AI assistants respond differently in structure, tone, and clarity to the exact same prompt.',
    tools: 'Web browser, free ChatGPT account (chatgpt.com), free Gemini account (gemini.google.com).',
    prompt: 'Explain the difference between Machine Learning and Deep Learning in 5 simple bullet points with one daily-life Indian example.',
    steps: [
      'Open chatgpt.com in tab 1 and gemini.google.com in tab 2.',
      'Paste the exact sample prompt above into both tools and press Enter.',
      'Compare both answers across 3 points: simplicity of English, quality of the Indian example, and readability.',
      'Note down which answer was easier for a first-time learner to understand.'
    ],
    expectedOutput: 'Two side-by-side beginner explanations: one may give a tabular summary while the other gives step-by-step bullets with relatable analogies.',
    studentTask: 'Write 3 sentences noting one strength of ChatGPT and one strength of Gemini from your comparison.'
  },
  {
    id: 2,
    title: 'Activity 2: Generate a Professional Business Email',
    objective: 'Learn to give clear context (Role, Audience, Tone, Key Points) so AI produces a ready-to-send workplace email.',
    tools: 'ChatGPT, Gemini, or Claude.',
    prompt: 'Write a polite, professional email from a Junior Executive at Alpha Fly Traders to a supplier (BrightTech Distributors) asking for the delivery status of 10 laptops ordered on 20th December (Order #AF-204). Keep it under 120 words with a clear subject line.',
    steps: [
      'Open your chosen AI assistant and paste the prompt.',
      'Read the generated Subject Line, Greeting, Body, and Closing.',
      'Ask a follow-up prompt: "Make the tone slightly warmer and add a request to share the courier tracking number."',
      'Review every number (#AF-204, 10 laptops) to confirm AI did not change any detail.'
    ],
    expectedOutput: 'A crisp 4-part business email with Subject, Greeting, polite status check, and Call-to-Action.',
    studentTask: 'Save your final email and circle the 2 details you had to verify manually before sending.'
  },
  {
    id: 3,
    title: 'Activity 3: Create a Student Study Timetable',
    objective: 'Use AI to build a realistic personalized schedule with constraints like college hours, breaks, and weak subjects.',
    tools: 'ChatGPT or Gemini.',
    prompt: 'Create a realistic Monday-to-Saturday evening study timetable for a beginner learning AI & Python. Available time: 6:30 PM to 9:00 PM daily. Include a 15-minute break, 60% hands-on practice, 40% concept revision, and Sunday light recap. Present it as a neat table.',
    steps: [
      'Run the sample prompt and inspect the table structure.',
      'Check if breaks and hands-on practice hours match what you requested.',
      'Customize it using a follow-up prompt with your own real evening timings and exam dates.',
      'Copy the final table into your notebook or Notion/Google Doc.'
    ],
    expectedOutput: 'A structured 7-day Markdown table balancing theory, practical tasks, and rest.',
    studentTask: 'Adjust one day of the generated timetable to fit your personal routine and explain why.'
  },
  {
    id: 4,
    title: 'Activity 4: Generate a Small Business Idea',
    objective: 'Use AI as a structured brainstorming partner to explore low-investment local business ideas and practical risks.',
    tools: 'ChatGPT, Claude, or Gemini.',
    prompt: 'Suggest 3 practical small business ideas suitable for a Tier-2 town in Tamil Nadu with starting capital under ₹1,00,000. For each idea, list: Target Customers, Startup Needs, How AI Can Help Save Time, and Biggest Risk.',
    steps: [
      'Submit the prompt to generate 3 localized small business ideas.',
      'Pick your favorite idea out of the 3.',
      'Send a second prompt: "For Idea #1, create a 7-day launch checklist using simple English."',
      'Critically check whether the ₹1,00,000 budget actually covers the listed startup needs in real life.'
    ],
    expectedOutput: '3 structured local ideas with realistic customer segments, AI productivity uses, and a practical risk assessment.',
    studentTask: 'Identify one cost or challenge in the AI’s plan that only local real-world knowledge could spot.'
  },
  {
    id: 5,
    title: 'Activity 5: Summarise a Given Paragraph',
    objective: 'Extract key meaning cleanly without losing important facts, and practice controlling output length.',
    tools: 'Any AI assistant (ChatGPT, Gemini, or Claude).',
    prompt: 'Summarise the paragraph below into (a) one clear 15-word headline, and (b) 3 beginner-friendly bullet points:\n\n"Artificial Intelligence tools are rapidly entering everyday Indian offices, schools, and shops. Instead of replacing all human workers, these tools act like fast digital assistants that draft letters, translate regional languages, organize billing data, and answer common customer questions. However, workers who verify AI mistakes, protect private customer data, and ask clear prompts become much more valuable than those who copy AI replies blindly."',
    steps: [
      'Copy the full prompt including the paragraph inside quotes.',
      'Check that all 3 bullet points match the paragraph (no outside guesses added!).',
      'Test a follow-up: "Translate those 3 bullet points into simple Tamil + English terms."'
    ],
    expectedOutput: '1 crisp 15-word headline + 3 accurate takeaway bullets preserving the exact meaning.',
    studentTask: 'Check every bullet against the source text and confirm zero fabricated details were added.'
  },
  {
    id: 6,
    title: 'Activity 6: Verify AI-Generated Information (Fact-Check Lab)',
    objective: 'Practice catching AI hallucinations and verifying claims using live citation tools and official sources.',
    tools: 'ChatGPT / Gemini + Perplexity (perplexity.ai) or Google Search.',
    prompt: 'Ask ChatGPT or Gemini: "List 3 latest features added in Python 3.13 or current Indian GST portal e-Invoice turnover limits with exact year and rule details." Then paste the same question into Perplexity to check live citations.',
    steps: [
      'Run the prompt in a general chat assistant.',
      'Highlight 2 specific facts, numbers, or dates mentioned in its reply.',
      'Open perplexity.ai or official government/docs sites and verify those exact 2 facts.',
      'Mark each highlighted claim as Verified ✅ or Outdated / Hallucinated ⚠️.'
    ],
    expectedOutput: 'Students discover how general chatbots can sound 100% sure even about outdated rules, whereas citation search reveals exact links.',
    studentTask: 'Write down 1 claim you checked, the official URL you used to verify it, and whether the AI was right or wrong.'
  }
];

export const DAILY_ASSIGNMENT = {
  descriptive: [
    'Explain Artificial Intelligence in your own simple words and give 2 examples you use on your smartphone.',
    'Differentiate between Traditional Programming and Machine Learning using one clear everyday example.',
    'Compare Supervised, Unsupervised, and Reinforcement Learning in 2–3 sentences each.',
    'What is the difference between a standard AI Chatbot and an Agentic AI system? Mention at least 3 differences.',
    'What is AI Hallucination, and why should a business verify AI outputs before sending them to customers?'
  ],
  practical: [
    'Write a structured prompt to draft a 4-line polite leave request email to a course mentor and save the final output.',
    'Ask Gemini or ChatGPT to create a 5-point revision checklist for today’s Day 1 topics.',
    'Use Perplexity (perplexity.ai) to look up 2 current real-world healthcare AI examples in India with source links.',
    'Take any 100-word news or textbook paragraph and test two prompts: one asking for a 1-sentence summary and another asking for 3 bullet points.',
    'Identify 3 pieces of personal or company data you must NEVER paste into a public AI chatbot and explain why.'
  ],
  caseStudy: {
    title: 'Real-World Case Study: Madurai FreshMart & Coaching Hub Automation',
    scenario: 'A medium-sized computer institute and bookstore in Tamil Nadu receives 80 WhatsApp messages daily asking about batch timings, course fees, and book stock. Staff also spend 2 hours every evening reading supplier PDF bills and sending fee reminder emails manually.',
    questions: [
      '1. Which part of their work can be solved with simple Generative AI (drafting replies & summaries)?',
      '2. Which task benefits from Agentic AI (reading stock/fee database → drafting payment reminder → awaiting staff approval)?',
      '3. Where MUST Human Verification be kept so wrong fees or private student phone numbers are never leaked?'
    ]
  },
  homework: 'Explore at least two AI tools (ChatGPT, Gemini, Claude, or Perplexity) for 20 minutes tonight. Prepare a short 1-page notebook sheet listing: (a) 1 problem it solved well, (b) 1 mistake or weak answer you noticed, and (c) 1 workflow in your daily student or office routine you want to improve using AI.'
};

export const INTERVIEW_QA = [
  {
    q: 'What is Artificial Intelligence in simple words?',
    a: 'Artificial Intelligence is making computers perform tasks that normally need human thinking—like understanding language, recognizing photos, learning from experience, and making decisions.'
  },
  {
    q: 'What is the difference between AI, Machine Learning, and Deep Learning?',
    a: 'AI is the big umbrella for smart machines. Machine Learning is a subset of AI where computers learn patterns from data instead of fixed rules. Deep Learning is a deeper subset of ML that uses multi-layer neural networks to understand complex photos, voice, and text.'
  },
  {
    q: 'How is Traditional Programming different from Machine Learning?',
    a: 'In traditional programming, humans write exact rules plus data to get answers. In Machine Learning, we give the computer past data plus correct answers, and it figures out the pattern or rule on its own.'
  },
  {
    q: 'What are the 3 main types of Machine Learning?',
    a: 'Supervised Learning (learns from labeled examples like spam vs not spam), Unsupervised Learning (finds hidden groups in unlabeled data like customer segments), and Reinforcement Learning (learns through trial, error, rewards, and penalties).'
  },
  {
    q: 'What is an Artificial Neural Network?',
    a: 'It is a computer structure inspired by connected neurons in the human brain. Data passes through input, hidden, and output layers, with each layer spotting finer patterns until a final decision is made.'
  },
  {
    q: 'What makes Generative AI different from older AI models?',
    a: 'Older AI mostly labeled or predicted things (like "Spam" or "Price = ₹40,000"). Generative AI actually creates brand-new original content—like emails, essays, code, images, audio, and video—from a text prompt.'
  },
  {
    q: 'What does "Multimodal AI" mean?',
    a: 'Multimodal AI means one model can understand and combine multiple input/output types—such as reading a photo, text, voice audio, and code together instead of only plain text.'
  },
  {
    q: 'What is Agentic AI, and how does it differ from a normal Chatbot?',
    a: 'A normal chatbot only replies with text inside a chat window. Agentic AI can plan multiple steps, use tools (like search, databases, or email), keep memory, and complete an entire workflow with optional human approval.'
  },
  {
    q: 'Why is Human-in-the-Loop approval important for AI Agents?',
    a: 'Because agents can trigger real-world actions like sending emails or issuing refunds. Human approval ensures a real person checks high-risk actions before money or important data is changed.'
  },
  {
    q: 'What is AI Hallucination and how do we handle it responsibly?',
    a: 'Hallucination happens when an AI confidently invents false facts, fake dates, or non-existent citations. We handle it responsibly by fact-checking numbers, using citation tools like Perplexity, and never blindly trusting critical outputs.'
  }
];

export const AI_GLOSSARY = [
  { term: '1. Artificial Intelligence (AI)', def: 'Technology that enables computers to mimic human thinking such as learning, reasoning, and problem-solving.' },
  { term: '2. Machine Learning (ML)', def: 'A branch of AI where systems learn patterns directly from historical data instead of hardcoded IF–ELSE rules.' },
  { term: '3. Deep Learning (DL)', def: 'An advanced type of Machine Learning using multi-layer neural networks to process images, audio, and language.' },
  { term: '4. Neural Network', def: 'Layers of connected math units inspired by human brain neurons that transform raw inputs into decisions.' },
  { term: '5. Generative AI', def: 'AI capable of creating brand-new text, images, music, video, or software code from user prompts.' },
  { term: '6. Large Language Model (LLM)', def: 'A massive AI model trained on vast text datasets to understand and generate human-like language (e.g., GPT, Gemini, Claude).' },
  { term: '7. Prompt', def: 'The instruction, question, or context a user gives an AI model to guide its output.' },
  { term: '8. Token', def: 'Small pieces of words (like "un-", "break", "able") that LLMs read and count when processing text.' },
  { term: '9. Multimodal AI', def: 'AI systems able to process and generate multiple formats together, including text, images, audio, and video.' },
  { term: '10. Agentic AI', def: 'Autonomous AI systems that plan steps, call external tools, use memory, and complete multi-step goals.' },
  { term: '11. AI Agent Tools / Actions', def: 'External capabilities given to an agent—such as web search, calculator, database queries, or sending emails.' },
  { term: '12. AI Memory', def: 'Short-term task tracking and long-term saved knowledge that help an AI remember past steps or user preferences.' },
  { term: '13. Hallucination', def: 'When an AI generates false, invented, or inaccurate information while sounding confident and fluent.' },
  { term: '14. Algorithmic Bias', def: 'Unfair or skewed AI answers caused by imbalanced or prejudiced patterns in the training data.' },
  { term: '15. Human-in-the-Loop (HITL)', def: 'Safety practice requiring a human to review and approve critical AI actions before final execution.' }
];

export const DAY1_MCQS = [
  {
    q: 'Which statement best defines Artificial Intelligence (AI)?',
    opts: [
      'A computer cable used to boost Wi-Fi speed',
      'Engineering machines to perform tasks that usually need human intelligence',
      'Only building physical metal robots for factories',
      'A spreadsheet formula that adds columns'
    ],
    ans: 1,
    exp: 'AI focuses on enabling software and machines to reason, understand, learn, and make intelligent decisions.'
  },
  {
    q: 'How does Machine Learning differ from Traditional Programming?',
    opts: [
      'In ML, humans write every IF–ELSE rule manually',
      'In ML, the computer discovers patterns directly from past data and outcomes',
      'Traditional programming does not need any code',
      'ML works only without electricity'
    ],
    ans: 1,
    exp: 'Traditional programming takes Data + Rules → Output; ML takes Data + Outcomes → learns the Pattern/Rule.'
  },
  {
    q: 'What is the correct nesting relationship among AI technologies (from broadest to newest layer)?',
    opts: [
      'DL → ML → AI → Agentic AI',
      'AI → Machine Learning → Deep Learning → Generative AI → Agentic AI',
      'Agentic AI → Traditional Programming → ML → AI',
      'Generative AI contains all of Traditional Programming and Hardware'
    ],
    ans: 1,
    exp: 'AI is the broadest field, containing ML, which contains DL, which powers Generative AI, which drives Agentic AI.'
  },
  {
    q: 'Which Machine Learning type learns from labeled examples (both input and known correct answer)?',
    opts: [
      'Supervised Learning',
      'Unsupervised Learning',
      'Manual Rule Coding',
      'Static Sorting'
    ],
    ans: 0,
    exp: 'Supervised Learning trains on labeled pairs such as Email Text → Spam / Not Spam.'
  },
  {
    q: 'Grouping retail customers into budget buyers and premium buyers WITHOUT pre-existing labels is an example of:',
    opts: [
      'Supervised Classification',
      'Unsupervised Learning',
      'Hardcoded IF–ELSE rules',
      'Video Generation'
    ],
    ans: 1,
    exp: 'Unsupervised Learning discovers natural clusters and hidden groups inside unlabeled datasets.'
  },
  {
    q: 'Which ML approach improves through trial, error, rewards, and penalties (like learning to win a board game)?',
    opts: [
      'Reinforcement Learning',
      'Linear Table Formatting',
      'Static HTML Rendering',
      'Copy-Paste Automation'
    ],
    ans: 0,
    exp: 'Reinforcement Learning agents learn optimal strategies over time by maximizing cumulative rewards.'
  },
  {
    q: 'What technology forms the core building block of Deep Learning?',
    opts: [
      'Multi-layer Artificial Neural Networks',
      'Mechanical steam gears',
      'Plain text dictionaries only',
      'Single-line calculators'
    ],
    ans: 0,
    exp: 'Deep Learning stacks multiple layers of artificial neurons to extract patterns from raw images, speech, and text.'
  },
  {
    q: 'Why is Deep Learning especially strong at tasks like Face Unlock and Voice Recognition?',
    opts: [
      'Because humans manually measure every pixel angle for every photo',
      'Because deep neural layers learn edges, shapes, and complex patterns automatically from raw data',
      'Because it refuses to use GPUs',
      'Because it deletes all input photos'
    ],
    ans: 1,
    exp: 'Neural networks extract hierarchical features layer by layer without manual feature engineering.'
  },
  {
    q: 'Which historical AI stage suffered an "AI Winter" because huge manual IF–ELSE rules failed on real-world edge cases?',
    opts: [
      'Rule-Based Expert Systems (1970s–1980s)',
      'Modern Multimodal Generative AI',
      'Cloud Auto-Scaling Agents',
      'Smartphone Face Unlock'
    ],
    ans: 0,
    exp: 'Rule-based Expert Systems became brittle and costly to maintain whenever real-world cases varied.'
  },
  {
    q: 'What makes Generative AI unique compared to earlier predictive AI?',
    opts: [
      'It only outputs True or False',
      'It creates original text, code, images, audio, and video from a prompt',
      'It cannot generate computer code',
      'It works without any training data'
    ],
    ans: 1,
    exp: 'Generative AI synthesizes new content rather than merely assigning labels or predicting single numbers.'
  },
  {
    q: 'An AI assistant that can look at a textbook photo, read your text question, and speak an answer aloud is called:',
    opts: [
      'Multimodal AI',
      'Rule-Based Calculator',
      'Binary Counter',
      'Static Spreadsheet'
    ],
    ans: 0,
    exp: 'Multimodal AI processes and combines multiple formats such as text, images, audio, and video.'
  },
  {
    q: 'What is the key difference between a normal Chatbot and Agentic AI?',
    opts: [
      'Chatbots use the internet while Agentic AI works only on paper',
      'A chatbot stops at text replies, while Agentic AI plans steps, uses tools, and executes actions toward a goal',
      'Agentic AI cannot connect to APIs or databases',
      'There is no difference between them'
    ],
    ans: 1,
    exp: 'Agentic AI pairs LLM reasoning with planning, memory, and external tools to finish multi-step tasks.'
  },
  {
    q: 'In Agentic AI, what are "Tools and Actions"?',
    opts: [
      'External abilities like web search, database lookup, file editing, or sending emails',
      'Screwdrivers used to open laptops',
      'Background desktop wallpapers',
      'Font color settings'
    ],
    ans: 0,
    exp: 'Tools give an AI agent "hands" to interact with real software, APIs, and data sources.'
  },
  {
    q: 'Why should an AI Agent include "Human Approval" (Human-in-the-Loop) before transferring money or deleting records?',
    opts: [
      'To slow down every harmless typo forever',
      'To prevent costly mistakes on high-impact real-world actions',
      'Because humans cannot read text',
      'Because computers hate saving files'
    ],
    ans: 1,
    exp: 'High-stakes actions like payments, refunds, or bulk emails should be verified by a human supervisor.'
  },
  {
    q: 'Which popular AI tool specializes in giving answers backed by clickable live web search citations?',
    opts: [
      'Perplexity',
      'MS Paint',
      'Windows Notepad',
      'Offline Calculator'
    ],
    ans: 0,
    exp: 'Perplexity performs live web search and attaches numbered source links for quick fact verification.'
  },
  {
    q: 'Which AI assistant integrates natively with Microsoft Word, Excel, PowerPoint, and Bing?',
    opts: [
      'Microsoft Copilot',
      'Perplexity',
      'Photoshop CS2',
      'WinRAR'
    ],
    ans: 0,
    exp: 'Microsoft Copilot helps users write in Word, generate formulas in Excel, and build PowerPoint decks.'
  },
  {
    q: 'A farmer taking a smartphone photo of a spotted tomato leaf to diagnose plant disease is an AI application in:',
    opts: [
      'Agriculture',
      'Banking',
      'Aviation Maintenance',
      'Music Publishing'
    ],
    ans: 0,
    exp: 'Computer vision helps farmers identify crop pests and diseases quickly right in the field.'
  },
  {
    q: 'What does "AI Hallucination" mean?',
    opts: [
      'An AI refusing to answer because it has no power',
      'An AI confidently stating false facts, fake citations, or wrong figures',
      'An AI converting English text into Tamil',
      'An AI running faster on a GPU'
    ],
    ans: 1,
    exp: 'Because LLMs predict probable text rather than checking truth tables, they can invent plausible-sounding falsehoods.'
  },
  {
    q: 'Which information must you NEVER paste into a public consumer AI chat window?',
    opts: [
      'A general question asking for a Python loop example',
      'Your Aadhaar number, bank password, OTP, or private client invoices',
      'A request for a study timetable',
      'A sample fictional business email prompt'
    ],
    ans: 1,
    exp: 'Sensitive personal IDs, financial credentials, and confidential client records must stay private.'
  },
  {
    q: 'What is the safest and most professional habit when using AI for work or study?',
    opts: [
      'Copy and send everything AI writes without reading it',
      'Treat AI as a helpful first-draft assistant and verify all facts, code, and numbers yourself',
      'Assume AI can never show bias',
      'Share company passwords so AI saves time'
    ],
    ans: 1,
    exp: 'Responsible AI usage combines AI speed with human judgment, privacy care, and verification.'
  }
];

export const DAY1_SUMMARY = {
  takeaways: [
    'AI is the broad goal of smart software; Machine Learning learns from data; Deep Learning uses multi-layered neural networks; Generative AI creates new content; Agentic AI plans and takes action with tools.',
    'AI evolved across 6 clear stages: Traditional Programming → Rule-Based AI → ML → Deep Learning → Generative AI → Agentic AI.',
    'Chatbots stop at text replies, while AI Agents combine reasoning, memory, tools, and human approval to automate multi-step workflows.',
    'Everyday Indian sectors—education, healthcare, banking, farming, retail, software, manufacturing, and office automation—already use AI.',
    'AI assistants (ChatGPT, Gemini, Claude, Perplexity, Copilot) can hallucinate or show bias, so human verification and data privacy are essential.'
  ],
  outcomes: [
    'Can explain AI, ML, DL, Gen AI, and Agentic AI clearly without jargon.',
    'Can distinguish when to use a standard Chatbot vs an autonomous AI Agent.',
    'Can write clear, structured prompts for emails, study schedules, summaries, and ideation.',
    'Can fact-check AI answers using citation tools like Perplexity.'
  ],
  skills: [
    'Prompt Structuring (Role + Task + Constraints + Output Format)',
    'Multi-Tool Comparison (ChatGPT vs Gemini vs Perplexity)',
    'Information Summarization & Fact Verification',
    'AI Ethics, Privacy Hygiene & Human-in-the-Loop Judgment'
  ],
  practicalCompleted: [
    'Activity 1: Compared ChatGPT vs Gemini output style & clarity',
    'Activity 2: Generated and refined a professional supplier email',
    'Activity 3: Built a constrained student evening study timetable',
    'Activity 4: Brainstormed & critically reviewed a local business idea',
    'Activity 5: Summarised a paragraph into headline + 3 key bullets',
    'Activity 6: Fact-checked AI claims using live citations'
  ],
  revisionNotes: [
    'Formula Difference: Traditional = Data + Rules → Output | ML = Data + Outputs → Learned Pattern.',
    '3 ML Types: Supervised (labeled), Unsupervised (unlabeled clusters), Reinforcement (reward & penalty).',
    'Agentic Core = Goal + Planning + Tools + Memory + Human Approval.',
    'Golden Safety Rule: Never share OTPs, Aadhaar/PAN, passwords, or private client data; always verify outputs.'
  ]
};
