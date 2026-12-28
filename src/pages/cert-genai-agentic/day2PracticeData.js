export const DAY2_PRACTICALS = [
  {
    id: 1,
    title: 'Practical 1: AI Tool Comparison (ChatGPT vs Gemini vs Claude)',
    timeMins: 20,
    objective: 'Compare how ChatGPT, Google Gemini, and Claude answer the exact same prompt across clarity, tone, structure, and Indian relatability.',
    tools: 'Browser + Free accounts on chatgpt.com, gemini.google.com, claude.ai.',
    prompts: [
      {
        label: 'Identical Comparison Prompt',
        text: 'Explain "Human-in-the-Loop Automation" to a small retail shop owner in Tamil Nadu in 5 simple points. Give one real shop billing example and one warning about blindly trusting AI.'
      }
    ],
    steps: [
      'Open ChatGPT, Gemini, and Claude in three browser tabs.',
      'Paste the identical prompt into all three assistants.',
      'Fill in the Observation Table below comparing Clarity (1–5), Example Quality, and Tone.',
      'Select which assistant explained the idea best for a complete beginner.'
    ],
    observationRows: [
      ['ChatGPT', 'Structured bullets / friendly', 'Checks how well it adapts to local shop example'],
      ['Google Gemini', 'Clean sections / concise', 'Checks readability and simple Indian context'],
      ['Claude', 'Calm natural explanation', 'Checks practical safety warning nuance']
    ],
    expectedOutput: 'Three distinct valid explanations showing subtle differences in formatting, conversational warmth, and practical examples.',
    submission: 'Submit your completed 3-row observation comparison notes plus 2 lines explaining which tool you preferred and why.',
    conclusion: 'Different AI assistants excel at different styles—testing multiple tools helps you pick the best assistant for each business task.'
  },
  {
    id: 2,
    title: 'Practical 2: AI Business Email Generator',
    timeMins: 15,
    objective: 'Generate 4 polished, realistic workplace emails using structured Role + Situation + Tone + Length constraints.',
    tools: 'ChatGPT, Gemini, or Claude.',
    prompts: [
      {
        label: '1. Customer Enquiry Reply',
        text: 'Draft a polite 90-word email replying to Priya asking about our Evening Tally Prime + AI batch starting next Monday. Mention batch timing (6:30 PM–8:00 PM), beginner-friendly teaching, and invite her for a free demo session.'
      },
      {
        label: '2. Admission Confirmation Email',
        text: 'Write a warm admission confirmation email welcoming Karthik to our 60-Day Generative AI & Agentic AI course starting 5th January. Include reporting time (10:00 AM), bring a notebook, and coordinator contact line.'
      },
      {
        label: '3. Payment Reminder Email',
        text: 'Draft a respectful, polite fee installment reminder email for Student Anitha whose second installment of ₹5,000 is due this Friday. Keep tone supportive, clear, and under 100 words.'
      },
      {
        label: '4. Professional Follow-Up Email',
        text: 'Write a short follow-up email to a corporate training manager 4 days after sending a workshop proposal for 25 office staff, asking for a convenient 10-minute call window.'
      }
    ],
    steps: [
      'Generate all 4 emails one by one using the sample prompts.',
      'Check every date, rupee figure, and student name manually (never auto-send unchecked amounts!).',
      'Ask AI to adjust tone once on Email #3 (e.g., "Make this even warmer and shorter for WhatsApp").'
    ],
    expectedOutput: 'Four clean emails containing clear Subject Lines, Greetings, polite bodies, and action lines.',
    submission: 'Save all 4 finalized emails and highlight the specific details you manually verified in each.',
    conclusion: null
  },
  {
    id: 3,
    title: 'Practical 3: AI Research Assistant (Verified Facts & Citations)',
    timeMins: 15,
    objective: 'Research a current business topic using citation-backed AI search, verify original links, and write a brief summary report.',
    tools: 'Perplexity (perplexity.ai) or NotebookLM (notebooklm.google.com).',
    prompts: [
      {
        label: 'Cited Research Prompt',
        text: 'Give a beginner-friendly 150-word overview of India’s ONDC (Open Network for Digital Commerce) benefits for small kirana and grocery stores, with official source citations.'
      }
    ],
    steps: [
      'Run the prompt inside Perplexity.',
      'Click at least 2 numbered source links attached to the answer to confirm the websites actually exist and match what Perplexity stated.',
      'Rewrite a neat 5-bullet Research Summary in your own plain words.',
      'Note down the verified source URLs.'
    ],
    expectedOutput: 'A short verified research brief backed by real, opened URLs instead of unverified chatbot guesses.',
    submission: 'Submit your 5-bullet short research report with 2 verified source links.',
    conclusion: null
  },
  {
    id: 4,
    title: 'Practical 4: AI Presentation Generator (5-Slide Deck)',
    timeMins: 15,
    objective: 'Generate a clean 5-slide beginner presentation outline and visual deck without spending hours formatting text boxes.',
    tools: 'Gamma (gamma.app) or Canva AI Presentations (canva.com).',
    prompts: [
      {
        label: '5-Slide Presentation Prompt',
        text: 'Create a clean 5-slide presentation for small business owners titled "Using AI Safely in Your Daily Business": Slide 1 Title & Why Now, Slide 2 Top 3 Free/Starter Tools, Slide 3 Everyday Time-Saving Tasks, Slide 4 Privacy Rules (What Never to Share), Slide 5 Human Verification Checklist.'
      }
    ],
    steps: [
      'Open Gamma or Canva Presentations and paste the 5-slide outline prompt.',
      'Review the generated 5 slides for overcrowded paragraphs—trim bullets down to max 3 lines per slide.',
      'Verify there are zero invented percentages or statistics on the slides.',
      'Export the finished deck as PDF or capture slide screenshots.'
    ],
    expectedOutput: 'A readable, well-spaced 5-slide beginner presentation ready for a 3-minute classroom walkthrough.',
    submission: 'Submit the exported PDF link or screenshots of all 5 slides.',
    conclusion: null
  },
  {
    id: 5,
    title: 'Practical 5: AI Business Content Generator',
    timeMins: 15,
    objective: 'Create 5 ready-to-review marketing assets for a local education or retail business from one clear brief.',
    tools: 'ChatGPT, Canva Magic Write, or Gemini.',
    prompts: [
      {
        label: 'Multi-Channel Business Content Prompt',
        text: 'For "Alpha Fly Computer Education" launching a Beginner Weekend AI Literacy Workshop (Saturday 10 AM–1 PM, Free Entry for College Students), create: (1) Instagram Caption with 4 hashtags, (2) Short WhatsApp Promotional Message, (3) 40-word Ad Copy, (4) Workshop Announcement Notice, and (5) 60-word Google Business Description.'
      }
    ],
    steps: [
      'Generate all 5 marketing pieces in one structured prompt.',
      'Check that day, time (Saturday 10 AM–1 PM), and audience match your actual brief.',
      'Remove exaggerated hype words ("guaranteed overnight crorepati") so the message stays honest and trustworthy.'
    ],
    expectedOutput: 'Five distinct marketing pieces customized for Instagram, WhatsApp, Print Notice, Ad, and Business Profile.',
    submission: 'Submit all 5 edited content pieces after removing any hype or unverified claims.',
    conclusion: null
  },
  {
    id: 6,
    title: 'Practical 6: AI Hallucination Detection Lab',
    timeMins: 20,
    objective: 'Spot made-up facts, wrong dates, or unverified claims inside an AI answer and fix the prompt to demand grounded accuracy.',
    tools: 'ChatGPT/Gemini + Perplexity / Official Documentation.',
    prompts: [
      {
        label: 'Step 1 — Test Prompt Likely to Have Loose Claims',
        text: 'Tell me 3 specific Indian government subsidies launched specifically for AI laptops for college students in Tamil Nadu in 2025, including exact portal URLs and scheme numbers.'
      },
      {
        label: 'Step 3 — Improved Honest Prompt',
        text: 'Only mention verified Tamil Nadu or Central Government student digital schemes that you are 100% certain exist. If you do not have live verified URLs or recent policy updates, clearly state "I cannot verify current scheme status—please check official tn.gov.in portals" instead of guessing.'
      }
    ],
    steps: [
      'Run the Step 1 prompt in a standard non-search chat window.',
      'Examine every website link, scheme name, and rupee amount carefully—open any suggested URL in your browser to see if it fails (404 / non-existent).',
      'Verify the real schemes using Perplexity or official government portals.',
      'Log every incorrect/hallucinated claim you caught.',
      'Run the improved Step 3 prompt and compare how honest framing reduces fake answers.'
    ],
    expectedOutput: 'A clear comparison showing how ungrounded prompts invite fake URLs/schemes while explicit verification instructions curb guessing.',
    submission: 'Submit a short Hallucination Log listing: Original Claim, Verification Result (True / False / Broken URL), and Improved Prompt.',
    conclusion: null
  },
  {
    id: 7,
    title: 'Practical 7: No-Code AI Automation Workflow Planning',
    timeMins: 20,
    objective: 'Design a practical, code-free business automation blueprint for a computer education institute with a clear Human Approval checkpoint.',
    tools: 'Pen & Paper / Google Docs / Draw.io or n8n visual canvas preview (no coding required).',
    prompts: [
      {
        label: 'Workflow Brainstorming Helper Prompt',
        text: 'Help me outline a 5-step beginner workflow diagram (no code) for a computer institute handling student enquiries from form fill to admission follow-up, clearly showing where a human counselor approves fees and messages.'
      }
    ],
    steps: [
      'Map out these 5 connected stages on paper or in a doc: (1) Student Enquiry Form → (2) AI Course Recommendation Draft → (3) Fee & Batch Summary Prep → (4) Counselor Human Approval Gate → (5) Send Reply & Schedule 3-Day Follow-up.',
      'For each step, write down: Input Data, Tool Used, and Output Produced.',
      'Highlight the Human Approval checkpoint and list 2 mistakes prevented by keeping a human in the loop.'
    ],
    expectedOutput: 'A clean 5-box flowchart showing enquiry intake, AI drafting, fee info prep, counselor approval, and safe follow-up.',
    submission: 'Submit your 5-step workflow text/diagram plus 2 safety checks your human approval step enforces.',
    conclusion: null
  }
];

export const MINI_PROJECT_BUSINESS_OPTIONS = [
  'Computer institute',
  'Retail shop',
  'Restaurant',
  'Textile shop',
  'Medical clinic',
  'Grocery store',
  'Educational institution',
  'Small manufacturing company'
];

export const MINI_PROJECT_TEMPLATE_DEFAULTS = {
  businessName: '',
  businessType: 'Computer institute',
  currentProblems: '',
  manualProcesses: '',
  aiSolutions: '',
  recommendedTools: '',
  automationWorkflow: '',
  expectedBenefits: '',
  possibleRisks: '',
  humanApproval: '',
  finalRecommendation: ''
};

export const SAMPLE_MINI_PROJECT = {
  businessName: 'BrightFuture Computer Academy, Madurai (Sample Completed Project)',
  businessType: 'Computer institute',
  currentProblems: '1. Staff miss evening WhatsApp enquiries after 7 PM.\n2. Counselors repeat identical batch timing and syllabus answers 30 times a day.\n3. Creating monthly workshop posters and fee reminders takes 5+ hours weekly.',
  manualProcesses: 'Manually typing WhatsApp replies, copying website leads into an Excel sheet every night, writing reminder messages one by one, and formatting Canva flyers from scratch.',
  aiSolutions: '1. AI drafts personalized course comparison replies for student enquiries.\n2. Automated form-to-Google-Sheet lead summary using n8n.\n3. Canva AI & Gamma generate workshop announcements and 5-slide orientation decks.',
  recommendedTools: 'ChatGPT / Gemini (drafting replies & reminders), Canva AI (flyers), Gamma (orientation slides), Perplexity (verifying latest syllabus exam dates), n8n (connecting Google Form → Sheet → Staff notification).',
  automationWorkflow: 'Student Fills Enquiry Form → n8n Saves to Sheet → AI Recommends Course Track & Drafts Reply → Counselor Checks Fee/Timing & Clicks Approve → Reply Sent via Email/WhatsApp + 3-Day Follow-up Reminder.',
  expectedBenefits: 'Saves 8–10 staff hours per week, responds to enquiries 3x faster next morning, eliminates missed leads, and ensures polite consistent English/Tamil communication.',
  possibleRisks: '1. AI quoting an outdated batch fee or wrong start date.\n2. Accidentally exposing student phone numbers or email lists in public chat tools.\n3. Sending automated follow-ups to a student who already paid fees.',
  humanApproval: 'Counselor MUST verify fee figures, batch availability, and scholarship rules before any fee email or admission confirmation is sent. Confidential student Excel sheets are never uploaded to public free AI chats.',
  finalRecommendation: 'Start with a low-cost Phase 1 pilot (ChatGPT/Gemini templates + Canva AI + human-approved follow-up drafts) for 30 days before adding n8n automation.'
};

export const PROJECT_EVALUATION_RUBRIC = [
  ['Problem Identification', '20%'],
  ['AI Solution Selection', '20%'],
  ['Workflow Design', '20%'],
  ['Risk & Ethics Awareness', '15%'],
  ['Report Quality', '15%'],
  ['Presentation', '10%']
];

export const DAY2_ASSIGNMENT = {
  descriptive: [
    'List 6 categories of AI tools and name one real-world use case for each category.',
    'Explain the difference between Traditional Automation and AI Automation using one Indian business example.',
    'What is AI Hallucination? Give 2 examples (such as fake citations or wrong calculations) and explain how to verify them.',
    'Explain why confidential customer details, Aadhaar numbers, and passwords must never be shared with public AI tools.',
    'What does Human-in-the-Loop mean, and why is it necessary before an AI agent sends customer emails or updates accounts?'
  ],
  practical: [
    'Use Perplexity to check one recent fact with 2 verified source links and save the summary.',
    'Draft a polite customer complaint reply and an appointment reminder using ChatGPT or Claude.',
    'Create a 5-slide outline on "AI Safety Rules for College Students" using Gamma or Canva AI.',
    'Take one sample student enquiry and write the 5-step human-approved workflow (Enquiry → Draft → Approval → Send → Log).',
    'Rewrite one raw business note containing fake personal info ("Ravi, 9876543210, ₹12,500") into safe anonymised form before pasting it into an AI prompt.'
  ],
  caseStudy: {
    title: 'Case Study: Sri Lakshmi Textiles & Ready-Made Showroom (Erode)',
    scenario: 'Sri Lakshmi Textiles sells wedding sarees and ready-made garments across 2 floors. Every weekend, 50+ customers message on Instagram/WhatsApp asking prices, stock availability, and exchange rules. Accountants also spend Sunday evenings reviewing scanned supplier bills and preparing weekly sales summaries.',
    questions: [
      '1. Which 3 AI tool categories can save Sri Lakshmi Textiles time immediately without coding?',
      '2. Design a safe automation workflow for answering Instagram stock/exchange enquiries.',
      '3. List 2 data privacy rules and 1 financial verification rule the staff must strictly follow.'
    ]
  },
  homework: 'Choose one local business near your home or campus (or use your Mini Project selection) and complete Sections 1–11 of the Editable AI Use-Case Report Template above. Download or save your completed report ready for a 3-minute review in the next session.',
  instructions: 'Write your answers clearly in the submission box below (or paste a Google Doc/PDF link to your assignment & downloaded Mini Project report) and click "Save & Submit Assignment".'
};

export const DAY2_INTERVIEW_QA = [
  {
    q: 'What is AI hallucination?',
    a: 'AI hallucination happens when an AI model generates false, invented, or inaccurate facts—such as non-existent websites, fake books, or wrong stats—while sounding confident and fluent.'
  },
  {
    q: 'What is AI bias?',
    a: 'AI bias occurs when an AI system produces unfair, stereotyped, or skewed outputs because of imbalanced or prejudiced examples in the data it was trained on.'
  },
  {
    q: 'What is responsible AI?',
    a: 'Responsible AI means building and using AI tools safely, fairly, transparently, and ethically—protecting privacy, verifying facts, avoiding harm, and keeping humans accountable.'
  },
  {
    q: 'What is AI business automation?',
    a: 'AI business automation combines software workflows (like n8n or forms) with AI intelligence so repetitive work—like summarizing enquiries, drafting replies, or organizing data—runs faster with minimal manual copy-pasting.'
  },
  {
    q: 'What is human-in-the-loop (HITL)?',
    a: 'Human-in-the-loop means a qualified human reviews and approves critical steps—such as sending fee reminders, issuing refunds, or publishing content—before the final action happens.'
  },
  {
    q: 'What is the difference between an AI assistant and an AI agent?',
    a: 'An AI assistant responds step-by-step inside a chat box when prompted by a human, whereas an AI agent can plan multi-step tasks, use external tools/APIs, track memory, and finish goals semi-autonomously.'
  },
  {
    q: 'How can we verify AI-generated information?',
    a: 'Click and inspect original sources using citation tools like Perplexity, verify numbers with calculators/Excel/Tally, cross-check government or official websites (.gov.in), and test generated code before relying on it.'
  },
  {
    q: 'What information should not be shared with AI?',
    a: 'Never share Aadhaar/PAN IDs, passwords, OTPs, bank account or card details, private customer phone lists, confidential contracts, or patient medical records with public consumer AI chatbots.'
  },
  {
    q: 'What is data anonymisation before using AI?',
    a: 'Data anonymisation removes or replaces identifying personal details (turning "Suresh Kumar, 9876500001" into "Customer A") so you can analyze or summarize text safely without exposing privacy.'
  },
  {
    q: 'When should we avoid using a regular chat AI for accounting or business math?',
    a: 'Because text-based LLMs predict numbers as words rather than computing exact arithmetic, you should never trust them blindly for GST invoices, payroll, or tax totals—use Excel, Tally, or dedicated calculators.'
  }
];

export const DAY2_GLOSSARY = [
  { term: '1. AI Assistant', def: 'Conversational AI software (like ChatGPT or Gemini) that helps users write, brainstorm, answer questions, and summarize information.' },
  { term: '2. AI Agent', def: 'An autonomous AI system that plans steps, uses software tools/APIs, recalls memory, and works toward multi-step goals.' },
  { term: '3. Automation', def: 'Setting up software workflows so repetitive tasks run automatically based on triggers without manual repetition.' },
  { term: '4. Hallucination', def: 'When an AI confidently generates invented facts, fake references, non-existent links, or wrong figures.' },
  { term: '5. Bias', def: 'Unfair or skewed AI outputs inherited from imbalanced or prejudiced human training data.' },
  { term: '6. Ethics', def: 'Moral principles guiding fair, honest, harmless, and accountable use of AI in education and business.' },
  { term: '7. Privacy', def: 'Protecting personal, student, customer, and financial records from unauthorized sharing or exposure in AI prompts.' },
  { term: '8. Copyright', def: 'Legal protection over original creative works—articles, logos, music, videos, and code—that AI users must respect.' },
  { term: '9. Multimodal AI', def: 'AI capable of understanding and generating multiple formats together, such as text, images, audio, and video.' },
  { term: '10. Prompt', def: 'The instruction, background context, and output format request a user gives an AI tool.' },
  { term: '11. AI Workflow', def: 'A connected sequence of triggers, AI processing steps, human checks, and business actions (for example in n8n).' },
  { term: '12. Human-in-the-Loop', def: 'Design rule requiring a human to inspect and approve high-risk or customer-facing AI actions before execution.' },
  { term: '13. AI Governance', def: 'Organizational rules, access controls, and review policies ensuring teams use AI safely and legally.' },
  { term: '14. Data Anonymisation', def: 'Stripping or masking real names, phone numbers, and IDs from documents before processing them with AI.' },
  { term: '15. AI Evaluation', def: 'Testing and scoring AI outputs for factual accuracy, safety, tone, bias, and reliability before deployment.' }
];

export const DAY2_MCQS = [
  {
    q: 'Which category of AI tools specializes in finding answers backed by clickable live web source links?',
    opts: ['AI Image Generators', 'AI Research Tools (such as Perplexity)', 'AI Music Generators', 'Spreadsheet Macros'],
    ans: 1,
    exp: 'AI research tools like Perplexity search the live web and attach numbered source citations for verification.'
  },
  {
    q: 'Which tool is designed by Google specifically to answer questions grounded ONLY in the PDFs and notes you upload?',
    opts: ['Runway', 'Suno AI', 'NotebookLM', 'Canva Magic Media'],
    ans: 2,
    exp: 'NotebookLM grounds answers inside your uploaded documents and shows exact source citations.'
  },
  {
    q: 'Which statement is accurate regarding Free vs Paid access to tools like Runway, Suno, Gamma, or ChatGPT?',
    opts: [
      'Every paid commercial feature and unlimited usage tier is completely free forever',
      'Free tiers offer limited starter credits or usage caps, while higher limits and commercial/enterprise controls usually require paid plans',
      'Free plans require programming knowledge in C++',
      'Paid accounts never require human fact-checking'
    ],
    ans: 1,
    exp: 'Always note free tier limits honestly—credits, resolution, commercial rights, and privacy features vary between free and paid plans.'
  },
  {
    q: 'Which AI tool focuses on visual workflow automation connecting apps like Google Forms, Sheets, Email, and AI nodes?',
    opts: ['n8n', 'Suno AI', 'Adobe Podcast', 'MS Paint'],
    ans: 0,
    exp: 'n8n connects business triggers and apps visually with AI nodes and human approval steps.'
  },
  {
    q: 'What is the main difference between Traditional Automation and AI Automation?',
    opts: [
      'Traditional automation follows strict fixed rules; AI automation can also read messy text, summarize, and draft replies',
      'Traditional automation requires an AI agent brain while AI automation uses only mechanical gears',
      'AI automation never needs testing',
      'They are identical concepts'
    ],
    ans: 0,
    exp: 'Traditional automation breaks when text format varies, whereas AI automation understands unstructured messages before routing data.'
  },
  {
    q: 'In the workflow "Customer Enquiry → AI Analysis → Response Draft → Human Approval → Response Sent", which step prevents costly errors?',
    opts: ['Deleting the customer message', 'Human Approval', 'Sending without reading', 'Removing the subject line'],
    ans: 1,
    exp: 'Human Approval ensures staff verify prices, dates, and tone before a reply reaches a customer.'
  },
  {
    q: 'Why can a hospital or rural clinic use AI for X-ray screening safely, and what is its biggest limitation?',
    opts: [
      'AI replaces all doctors permanently and needs no medical review',
      'AI speeds up urgent triage, but a qualified doctor must still diagnose and patient IDs must stay private',
      'Clinics should upload Aadhaar and phone numbers into public chats',
      'AI guarantees 100% accuracy on every scan'
    ],
    ans: 1,
    exp: 'Healthcare AI supports doctors as a fast screening assistant under strict medical review and privacy protection.'
  },
  {
    q: 'Why should an accounting clerk NOT rely solely on a text chatbot to calculate a 20-line GST invoice total?',
    opts: [
      'Chatbots charge ₹1,000 per line',
      'Text LLMs predict numbers like words and can silently miscalculate multi-step arithmetic',
      'Accounting does not use numbers',
      'Spreadsheets cannot open CSV files'
    ],
    ans: 1,
    exp: 'Always verify tax totals and accounting calculations inside Tally, Excel, or a calculator rather than trusting text-only guesses.'
  },
  {
    q: 'What happens when an AI model confidently outputs a non-existent website link or fake textbook citation?',
    opts: ['Vector Indexing', 'AI Hallucination', 'Multimodal Encoding', 'Data Anonymisation'],
    ans: 1,
    exp: 'Inventing plausible-sounding fake URLs, stats, or citations is called AI hallucination.'
  },
  {
    q: 'Which of the following is the BEST example of AI Hallucination?',
    opts: [
      'AI refusing a password reset request',
      'AI confidently citing "Sharma (2024), Journal of Madurai Economics" when no such paper exists',
      'AI taking 3 seconds to generate a paragraph',
      'AI translating "Good Morning" into Tamil'
    ],
    ans: 1,
    exp: 'Fabricated academic references, fake statistics, and broken URLs are classic hallucinations.'
  },
  {
    q: 'What is the primary cause of AI Bias?',
    opts: [
      'Screen brightness on the laptop',
      'Imbalanced, incomplete, or prejudiced patterns inside the human training dataset',
      'Using Wi-Fi instead of Ethernet',
      'Naming files in lowercase'
    ],
    ans: 1,
    exp: 'Models absorb patterns from historical human data—if training records are skewed, outputs can reflect unfair bias.'
  },
  {
    q: 'Which of these items must you NEVER paste into a public consumer AI chatbot?',
    opts: [
      'A request for 5 study tips',
      'Customer Aadhaar numbers, bank OTPs, passwords, and real client phone numbers',
      'A fictional bakery name for a caption prompt',
      'A textbook summary paragraph'
    ],
    ans: 1,
    exp: 'Sensitive personal IDs, security credentials, and identifiable client data must stay protected.'
  },
  {
    q: 'Before asking AI to summarize customer feedback notes containing "Kavin (9876543210) paid ₹4,500", what safe step should staff take?',
    opts: [
      'Add Kavin’s Aadhaar number too',
      'Data anonymisation — replace real name and phone with "Customer 1"',
      'Publish the phone number publicly',
      'Share the office banking password'
    ],
    ans: 1,
    exp: 'Anonymising personally identifiable information protects customer privacy while still letting AI summarize themes.'
  },
  {
    q: 'Which scenario shows ETHICAL and RESPONSIBLE use of AI by a student?',
    opts: [
      'Copying an AI essay word-for-word without reading it and claiming it as original research',
      'Asking AI to explain a tricky topic step-by-step, verifying facts, and writing answers in your own words',
      'Creating fake positive reviews for a local shop',
      'Uploading classmates’ private phone numbers to create a group list'
    ],
    ans: 1,
    exp: 'Using AI to understand concepts and verify facts upholds academic integrity and responsible AI practice.'
  },
  {
    q: 'What does "Accountability" mean in AI Ethics?',
    opts: [
      'Blaming the software completely whenever an error hurts a customer',
      'The human or organization using the AI remains responsible for checking and owning final decisions',
      'Keeping every prompt secret from managers',
      'Using paid AI without verifying math'
    ],
    ans: 1,
    exp: 'Algorithms cannot take legal or ethical responsibility—humans and businesses remain accountable for shipped outputs.'
  },
  {
    q: 'Which practical habit helps reduce hallucinations when writing prompts?',
    opts: [
      'Tell the AI: "Guess whatever sounds impressive even if unsure"',
      'Instruct the AI to use only provided text or admit when it cannot verify current facts, then check sources',
      'Never read the AI’s reply',
      'Remove all context from the prompt'
    ],
    ans: 1,
    exp: 'Explicit instructions to stick to verified facts or admit uncertainty significantly lower hallucinated guesses.'
  },
  {
    q: 'Which AI tool is best suited for quickly creating a 5-slide structured business or student presentation?',
    opts: ['Gamma', 'GitHub Copilot', 'Suno AI', 'Perplexity Calculator'],
    ans: 0,
    exp: 'Gamma (and Canva AI) specializes in turning topic outlines into structured multi-slide visual presentations.'
  },
  {
    q: 'What is "Data Dependency" as an AI limitation?',
    opts: [
      'AI can magically fix completely blank spreadsheets with zero numbers',
      'AI output quality depends heavily on clean, accurate input data ("Garbage In, Garbage Out")',
      'AI always ignores input prompts',
      'AI stores data physically on paper'
    ],
    ans: 1,
    exp: 'Messy, outdated, or inaccurate inputs cause unreliable AI analysis and recommendations.'
  },
  {
    q: 'In the Day 2 Mini Project for a small business, why must we list "Possible Risks" alongside "Expected Benefits"?',
    opts: [
      'To increase page count unnecessarily',
      'So owners plan human approval gates, privacy protections, and verification steps before automating',
      'Because AI works only without benefits',
      'To avoid picking any tools'
    ],
    ans: 1,
    exp: 'Practical AI adoption balances productivity gains against accuracy, privacy, and oversight safeguards.'
  },
  {
    q: 'What is "AI Evaluation"?',
    opts: [
      'Installing a faster mouse',
      'Systematically checking AI outputs for factual accuracy, safety, bias, and task quality before using them',
      'Deleting all computer folders',
      'Buying extra monitor screens'
    ],
    ans: 1,
    exp: 'AI evaluation tests whether outputs are accurate, unbiased, safe, and genuinely useful for the target task.'
  }
];

export const DAY2_SUMMARY = {
  takeaways: [
    'Modern AI spans 11 clear tool categories—from everyday Chat Assistants and Citation Research tools to Media Creators, Coding helpers, Automation workflows, and Agentic AI.',
    'Indian schools, clinics, banks, farms, factories, retail stores, and small institutes use AI practically when paired with human verification.',
    'Business automation connects repetitive triggers to AI drafting and routing, but safe adoption always keeps Human-in-the-Loop approval.',
    'AI has serious limitations—hallucinations, bias, outdated facts, calculation mistakes, and privacy risks—requiring strict verification and data anonymisation.'
  ],
  skills: [
    'Selecting the right AI tool category for writing, research, slides, code, media, or automation',
    'Writing clear prompts for emails, business content, research, and workflow planning',
    'Spotting AI hallucinations, fake URLs, and mathematical errors',
    'Applying data anonymisation and Human-in-the-Loop safety checkpoints',
    'Completing an end-to-end Small Business AI Use-Case Report'
  ],
  toolsExplored: 'ChatGPT, Google Gemini, Claude, Perplexity, Microsoft Copilot, NotebookLM, Canva AI, Gamma, Suno AI, Runway, GitHub Copilot, and n8n.',
  practicalsCompleted: [
    'Practical 1: Multi-tool comparison (ChatGPT vs Gemini vs Claude)',
    'Practical 2: 4-part Business Email generation & verification',
    'Practical 3: Citation-backed Research Report with opened URLs',
    'Practical 4: 5-Slide Presentation outline in Gamma / Canva',
    'Practical 5: Multi-channel Business Content Suite',
    'Practical 6: Hallucination Detection & Honest Prompt rewrite',
    'Practical 7: Code-free Institute Automation Workflow with Human Approval'
  ],
  revisionPoints: [
    'Never upload Aadhaar, PAN, OTPs, passwords, or real customer phone lists to public chatbots.',
    'Always verify numbers in Excel/Tally and click URLs in Perplexity before quoting.',
    'Free AI tiers have limits—never assume unlimited or commercial features are free.',
    'AI assists; Humans verify, decide, and hold final accountability.'
  ],
  outcomes: [
    'Confidently match any everyday study or business task to the right AI tool category.',
    'Identify hallucination, bias, and privacy hazards before sharing AI outputs.',
    'Design safe Human-in-the-Loop automation workflows for Indian small businesses.'
  ],
  miniProjectSummary: 'Students analyzed a real local business, mapped manual bottlenecks to appropriate AI tools and automation flows, built a Human Approval guardrail plan, and produced an editable AI Use-Case Report.'
};
