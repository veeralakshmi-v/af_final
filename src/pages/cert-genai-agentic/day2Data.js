export const DAY2_SECTIONS = [
  { id: 'd2_intro', num: 1, title: '1. Introduction & Learning Objectives', short: 'Intro & Objectives' },
  { id: 'd2_tools', num: 2, title: '2. AI Tools & Categories', short: 'Tools & Categories' },
  { id: 'd2_industries_automation', num: 3, title: '3. Industry Apps & Business Automation', short: 'Industries & Automation' },
  { id: 'd2_risks_ethics', num: 4, title: '4. AI Limitations, Risks & Ethics', short: 'Risks & Ethics' },
  { id: 'd2_practical', num: 5, title: '5. Practical Activities', short: '2-Hr Practicals' },
  { id: 'd2_project_assignment', num: 6, title: '6. Mini Project & Assignment', short: 'Project, Tasks & Q&A' },
  { id: 'd2_quiz_summary', num: 7, title: '7. MCQ Quiz & Day 2 Summary', short: '20-MCQ Quiz & Summary' }
];

export const DAY2_METADATA = {
  course: 'Generative AI & Agentic AI Certification',
  institute: 'Alpha Fly Computer Education',
  module: 'AI Fundamentals',
  day: 2,
  title: 'AI Tools, Applications, Limitations, Risks and Ethics',
  level: 'Beginner',
  duration: '3 Hours',
  theoryHours: '1 Hour',
  practicalHours: '2 Hours',
  prerequisite: 'Day 1 Completed (No coding needed)'
};

export const DAY2_OBJECTIVES = [
  'Identify different categories of AI tools.',
  'Understand practical applications of AI.',
  'Select the appropriate AI tool for a task.',
  'Understand AI limitations.',
  'Identify AI-generated misinformation.',
  'Understand hallucination, bias and privacy.',
  'Use AI responsibly.',
  'Identify business problems that AI can solve.',
  'Prepare an AI use-case report.'
];

export const AI_TOOL_CATEGORIES = [
  {
    id: 'chat',
    name: '1. AI Chat Assistants',
    definition: 'Conversational AI apps where you type or speak requests in plain language and receive instant written answers or drafts.',
    purpose: 'Act as an everyday helper for explanations, brainstorming, emails, translations, and study doubts.',
    howItWorks: 'An LLM reads your prompt, checks conversation context, and predicts the most helpful step-by-step response.',
    popularTools: 'ChatGPT, Google Gemini, Claude, Microsoft Copilot',
    applications: 'Drafting customer replies, summarizing notes, practicing interview questions, simplifying complex topics.',
    advantages: 'Fast, easy for non-coders, supports multiple languages including Tamil and Hindi, available 24/7.',
    limitations: 'Can hallucinate facts or dates; free tiers have usage caps and lack access to private local files unless uploaded.',
    example: 'Ask: "Write a polite fee receipt confirmation message in simple English for a new student."'
  },
  {
    id: 'research',
    name: '2. AI Research Tools',
    definition: 'Search-connected AI systems that scan live websites or uploaded papers and return answers with clickable source citations.',
    purpose: 'Save research time while keeping facts linked to original references so you can verify claims quickly.',
    howItWorks: 'Combines live web indexing or document search (RAG) with an LLM summary layer that attaches footnote links.',
    popularTools: 'Perplexity, Google NotebookLM, Microsoft Copilot Search',
    applications: 'Market competitor checks, checking updated tax/exam rules, studying textbook PDFs without inventing facts.',
    advantages: 'Shows exact source links; dramatically lowers made-up references compared to offline chatbots.',
    limitations: 'Source websites themselves can occasionally be outdated or biased; still requires clicking links to confirm.',
    example: 'Search in Perplexity: "Latest 2026 MSME registration steps in India with official portal link."'
  },
  {
    id: 'writing',
    name: '3. AI Writing Tools',
    definition: 'Specialized text assistants focused on grammar polishing, marketing copy, blogs, resumes, and business tone control.',
    purpose: 'Produce clear, error-free written communication faster while matching brand or professional style.',
    howItWorks: 'Uses language models fine-tuned with templates for emails, product descriptions, ads, and editing suggestions.',
    popularTools: 'ChatGPT, Claude, Grammarly AI, Notion AI, Jasper',
    applications: 'SOP drafting, LinkedIn posts, product catalogues, polite complaint responses, spell-checking office letters.',
    advantages: 'Eliminates blank-page fear; fixes awkward English grammar cleanly for bilingual writers.',
    limitations: 'Generic repetitive phrasing ("delve", "unlock", "game-changer") if prompts lack real personal details.',
    example: 'Ask AI to rewrite a rough 3-line WhatsApp shop announcement into a clear customer broadcast.'
  },
  {
    id: 'image',
    name: '4. AI Image Generation Tools',
    definition: 'Visual AI engines that create brand-new illustrations, posters, logos, and product backgrounds from text descriptions.',
    purpose: 'Design marketing visuals, social media posts, and concept mockups without advanced Photoshop expertise.',
    howItWorks: 'Diffusion models gradually transform random pixel noise into coherent images guided by your text prompt.',
    popularTools: 'Canva Magic Media, ChatGPT Image / DALL-E, Adobe Firefly, Midjourney',
    applications: 'Diwali sale flyers, YouTube thumbnails, product studio backgrounds, classroom visual aids.',
    advantages: 'Cuts graphic design turnaround from days to minutes; sparks creative layout ideas.',
    limitations: 'Occasionally distorts text inside images, hands, or cultural details; copyright rules require caution for logos.',
    example: 'Prompt: "Clean minimalist festival discount banner for a local bookstore, warm cream background, no blurry text."'
  },
  {
    id: 'video',
    name: '5. AI Video Generation Tools',
    definition: 'Tools that turn text prompts, scripts, or still product photos into short video clips, avatars, or edited reels.',
    purpose: 'Create explainer reels, product demos, and training videos quickly without expensive studio shoots.',
    howItWorks: 'Video diffusion and avatar synthesis models predict smooth frame-by-frame motion and lip-sync audio.',
    popularTools: 'Runway, HeyGen, Kling AI, Sora, Canva Video AI',
    applications: 'Instagram reels for shops, multilingual training intros, turning blog posts into 30-second promos.',
    advantages: 'Lowers video production cost dramatically for small businesses and solo educators.',
    limitations: 'Short clip lengths (5–15 seconds on many tools), visible motion glitches, and heavy paid credit consumption.',
    example: 'Animate a static 3D photo of a coffee mug with gentle rising steam for an evening café Instagram story.'
  },
  {
    id: 'audio',
    name: '6. AI Audio & Voice Tools',
    definition: 'AI engines that convert written text into natural speech, clean noisy recordings, or compose custom background music.',
    purpose: 'Produce clear voiceovers, regional dubbing, jingles, and readable audiobooks without studio microphones.',
    howItWorks: 'Audio neural models learn human pitch, pauses, rhythm, and instrument tracks across thousands of voice samples.',
    popularTools: 'Suno AI, ElevenLabs, Adobe Podcast Enhance, Murf AI',
    applications: 'Course voice narration, podcast noise cleanup, hold-music jingles, Tamil/English explainer audio.',
    advantages: 'Crisp studio audio quality even from a normal laptop; rapid multi-language audio production.',
    limitations: 'Emotional nuance can sound robotic on long reads; voice cloning without consent is unethical and illegal.',
    example: 'Generate a cheerful 20-second acoustic background track in Suno AI for a college project demo video.'
  },
  {
    id: 'presentation',
    name: '7. AI Presentation Tools',
    definition: 'Apps that turn a topic outline, Word document, or notes into formatted slide decks with layouts and visuals.',
    purpose: 'Save hours formatting PowerPoint boxes so presenters can focus on accuracy and speaking delivery.',
    howItWorks: 'Combines structured text summarization with automated slide layout grids, icons, and chart placeholders.',
    popularTools: 'Gamma, Canva AI Presentations, Microsoft Copilot in PowerPoint',
    applications: 'Class seminar decks, client proposals, business monthly reviews, workshop induction slides.',
    advantages: 'Creates clean visual hierarchy in under 2 minutes; easy export to PDF or PowerPoint.',
    limitations: 'May pick generic stock photos or invent bullet stats unless you paste your verified numbers.',
    example: 'Generate a 5-slide outline on "Digital Payment Safety for Small Shops" inside Gamma.'
  },
  {
    id: 'coding',
    name: '8. AI Coding Assistants',
    definition: 'Developer tools that suggest code lines, explain error tracebacks, write unit tests, and help build web or Python apps.',
    purpose: 'Accelerate software learning and eliminate repetitive boilerplate code for students and developers.',
    howItWorks: 'Code-trained LLMs read open files in your editor and predict valid syntax, fixes, and comments.',
    popularTools: 'GitHub Copilot, Cursor, Claude Code, ChatGPT Code Helper',
    applications: 'Debugging Python errors, generating HTML/CSS cards, writing SQL queries, explaining unfamiliar code.',
    advantages: 'Helps beginners understand tricky error messages instantly; boosts developer speed significantly.',
    limitations: 'Can introduce subtle security bugs or outdated library functions if code is pasted without testing.',
    example: 'Paste an Excel macro or Python syntax error and ask: "Explain why line 4 failed and show the fixed version."'
  },
  {
    id: 'data',
    name: '9. AI Data Analysis Tools',
    definition: 'Assistants that inspect CSV/Excel tables, suggest formulas, spot trends, and generate charts from plain English questions.',
    purpose: 'Help business owners, accountants, and analysts understand numbers without memorizing complex formulas.',
    howItWorks: 'Translates natural language questions into Excel formulas, Python Pandas scripts, SQL queries, and visual plots.',
    popularTools: 'Microsoft Copilot in Excel, ChatGPT Data Analysis, Julius AI, Power BI Copilot',
    applications: 'Monthly sales comparisons, expense breakdowns, identifying top-selling items, cleaning messy sheets.',
    advantages: 'Turns hours of manual Excel sorting and formula trial-and-error into clear plain-English Q&A.',
    limitations: 'LLMs can misread merged Excel cells or miscalculate totals unless run via verified formula/code tools; privacy risk for confidential accounts.',
    example: 'Upload an anonymized sample sales CSV (no client names) and ask for the top 3 selling categories.'
  },
  {
    id: 'automation',
    name: '10. AI Automation Tools',
    definition: 'Visual workflow platforms that connect triggers (new email, form submission) to AI steps and business apps automatically.',
    purpose: 'Eliminate manual copy-pasting between forms, spreadsheets, WhatsApp/Email, and CRM tools.',
    howItWorks: 'Trigger event starts a workflow → AI node summarizes or drafts reply → human approves → action node saves/sends data.',
    popularTools: 'n8n, Zapier AI, Make, Flowise',
    applications: 'Lead capture alerts, automatic invoice parsing, daily meeting notes routed to Slack/Email.',
    advantages: 'Runs reliably in the background; mixes deterministic app connections with smart AI reading.',
    limitations: 'Misconfigured triggers can loop or email wrong contacts; always test with dummy data and approval steps.',
    example: 'When a student fills a Google Form → AI categorizes course interest → drafts welcome email for counselor approval.'
  },
  {
    id: 'agents',
    name: '11. AI Agents (Agentic Systems)',
    definition: 'Goal-driven AI workers equipped with planning, memory, and software tools to complete multi-step tasks autonomously.',
    purpose: 'Handle multi-stage workflows that require checking data, deciding next steps, verifying results, and requesting approval.',
    howItWorks: 'Runs a closed loop: Observe Goal/Data → Plan Subtasks → Call Tool/API → Check Result → Ask Human Approval if risky.',
    popularTools: 'LangGraph, CrewAI, n8n AI Agents, Microsoft Copilot Studio, Claude Computer/Code Agents',
    applications: 'Customer support order lookup + refund prep, automated QA bug testing, research brief assembly.',
    advantages: 'Completes entire multi-step tasks instead of stopping at single text replies.',
    limitations: 'Higher error impact if permissions are too broad; must keep strict tool limits, sandboxes, and human sign-off.',
    example: 'An enquiry agent checks batch availability in Google Sheets, prepares a customized fee breakdown, and waits for staff click to send.'
  }
];

export const DETAILED_AI_TOOLS = [
  {
    name: '1. ChatGPT',
    url: 'https://chatgpt.com',
    category: 'AI Chat Assistant & Multimodal Assistant',
    purpose: 'General-purpose conversational AI for writing, learning, coding help, brainstorming, and file analysis.',
    features: ['Fast conversational chat & voice mode', 'Image, PDF & spreadsheet inspection', 'Custom GPTs & step-by-step tutoring'],
    applications: 'Email drafting, study guides, interview practice, quick Excel formulas, idea generation.',
    pricingNote: 'Free tier gives limited access to standard models and uploads; higher usage limits, advanced reasoning models, and team privacy controls require paid Plus/Team plans.',
    samplePrompt: 'Act as a supportive business mentor. Draft a polite 90-word reply to a customer asking if our tailoring shop offers urgent 2-day blouse stitching.',
    useCase: 'A boutique owner drafts polite English replies for overseas NRI customers in 20 seconds.'
  },
  {
    name: '2. Google Gemini',
    url: 'https://gemini.google.com',
    category: 'AI Chat & Multimodal Assistant',
    purpose: 'Google’s multimodal AI built to work smoothly across text, images, code, and long study/business documents.',
    features: ['Strong text, photo & document understanding', 'Integrates with Google Docs/Gmail on eligible plans', 'Fast summaries and multi-language explanations'],
    applications: 'Study timetables, translating notes, summarizing long PDFs, comparing product specs.',
    pricingNote: 'Free web account offers core Gemini chat; Workspace Gmail/Docs integration and highest-capacity models require paid Google AI plans.',
    samplePrompt: 'Create a 5-day beginner study plan for Tally Prime and GST basics using 1 hour every evening in a neat table.',
    useCase: 'A college student organizes semester revision around part-time work timings.'
  },
  {
    name: '3. Claude',
    url: 'https://claude.ai',
    category: 'AI Chat, Writing & Coding Assistant',
    purpose: 'Anthropic’s AI assistant known for natural writing tone, structured analysis, and clean programming explanations.',
    features: ['Clear human-like writing style', 'Interactive Artifacts preview for documents & code', 'Strong long-document comprehension'],
    applications: 'Polishing business letters, summarizing policy manuals, learning HTML/Python code clearly.',
    pricingNote: 'Free tier allows limited daily messages depending on demand; heavier document analysis and extended usage require a paid Pro/Team subscription.',
    samplePrompt: 'Rewrite this rough customer apology message so it sounds calm, sincere, and professional without blaming the customer: "Order delayed due to courier mistake, wait 2 days."',
    useCase: 'A small e-commerce seller handles delayed-delivery complaints respectfully and retains repeat buyers.'
  },
  {
    name: '4. Perplexity',
    url: 'https://www.perplexity.ai',
    category: 'AI Research Tool (Citation Search Engine)',
    purpose: 'Real-time AI answer engine that searches the live web and shows numbered source links for verification.',
    features: ['Live internet search with clickable citations', 'Follow-up research threads', 'Helps separate updated facts from guesswork'],
    applications: 'Checking current government schemes, verifying stats, comparing tools, academic sourcing.',
    pricingNote: 'Free tier includes unlimited basic cited searches and limited Pro Searches daily; Pro subscription unlocks higher file uploads and selectable frontier models.',
    samplePrompt: 'What is the current RBI UPI Lite per-transaction limit in India? Cite official RBI or NPCI sources.',
    useCase: 'A finance student verifies current banking limits before writing a seminar report instead of trusting old blog posts.'
  },
  {
    name: '5. Microsoft Copilot',
    url: 'https://copilot.microsoft.com',
    category: 'AI Productivity & Office Assistant',
    purpose: 'Microsoft’s AI assistant connecting web citations with Word, Excel, PowerPoint, and Windows workflows.',
    features: ['Web-grounded answers with citations', 'Writes Excel formulas & summarizes Word docs', 'Builds draft PowerPoint outlines'],
    applications: 'Office reports, Excel IF/XLOOKUP formulas, summarizing PDFs in Edge browser.',
    pricingNote: 'Free consumer web Copilot handles general chat and web queries; deep in-app editing inside Microsoft 365 Word/Excel/PowerPoint requires paid Copilot Pro or M365 Business licenses.',
    samplePrompt: 'Write an Excel formula where cell C2 shows "Discount Applied" if B2 is greater than 2000, otherwise show "Standard Price".',
    useCase: 'An accounting trainee creates error-free billing formulas without guessing syntax.'
  },
  {
    name: '6. NotebookLM',
    url: 'https://notebooklm.google.com',
    category: 'AI Research & Study Notebook',
    purpose: 'Google’s source-grounded notebook that answers questions ONLY using the PDFs, notes, or links you upload.',
    features: ['Answers pinned with exact page/passage citations', 'Generates study guides, FAQs & Audio Overviews', 'Minimizes outside hallucinations'],
    applications: 'Exam revision from class PDFs, comparing syllabus chapters, reviewing company SOP manuals.',
    pricingNote: 'Generous free tier available for personal Google accounts with source/notebook caps; higher notebook limits and enterprise features sit in paid Workspace / Plus tiers.',
    samplePrompt: 'Upload your Day 1 notes PDF and ask: "Create 10 revision flashcards strictly from my uploaded notes."',
    useCase: 'Students revise 40-page textbooks reliably without the AI mixing in wrong internet facts.'
  },
  {
    name: '7. Canva AI',
    url: 'https://www.canva.com',
    category: 'AI Image, Design & Presentation Tool',
    purpose: 'Beginner-friendly graphic design suite combining drag-and-drop templates with AI writing, image creation, and background removal.',
    features: ['Magic Design slide & poster templates', 'Text-to-Image & Magic Write copy helper', 'Instant social media resizing'],
    applications: 'Workshop posters, Instagram carousels, resumes, shop price cards, certificates.',
    pricingNote: 'Free plan offers starter templates and limited lifetime AI credits; background remover, brand kits, and full Magic Studio quotas require Canva Pro.',
    samplePrompt: 'Create a bright workshop announcement poster heading and 3 crisp bullet highlights for a Sunday Free Tally & AI Demo.',
    useCase: 'A computer institute prepares professional batch admission flyers in 15 minutes.'
  },
  {
    name: '8. Gamma',
    url: 'https://gamma.app',
    category: 'AI Presentation & Document Generator',
    purpose: 'Builds structured, modern slide decks, web pages, and visual handouts directly from a topic or outline.',
    features: ['Clean card layouts & automatic spacing', 'One-click restyling & AI image slots', 'Export to PDF or PowerPoint (.pptx)'],
    applications: '5-slide mini-project presentations, pitch decks, workshop handouts, training recaps.',
    pricingNote: 'Free starter accounts receive an initial credit allowance to test generating decks; ongoing unlimited generation and watermark removal require paid Plus/Pro plans.',
    samplePrompt: 'Create a 5-slide beginner presentation explaining "How Small Retail Shops in India Can Use AI Responsibly".',
    useCase: 'Students convert their Day 2 use-case report into a neat 5-slide classroom presentation.'
  },
  {
    name: '9. Suno AI',
    url: 'https://suno.com',
    category: 'AI Audio & Music Generation Tool',
    purpose: 'Creates original songs, instrumental background tracks, and short business jingles from simple text descriptions.',
    features: ['Vocal and instrumental music synthesis', 'Supports custom lyrics and mood tags', 'Fast audio preview generation'],
    applications: 'Background music for reels, educational rhymes for kids, store promo jingles.',
    pricingNote: 'Free daily credits are strictly for non-commercial personal testing; commercial usage rights and higher monthly song limits require paid Pro/Premier plans.',
    samplePrompt: 'Upbeat acoustic guitar and tabla instrumental loop, cheerful warm morning mood for an educational explainer video, no lyrics.',
    useCase: 'A content creator produces clean royalty-free-style background tracks on paid creator tiers.'
  },
  {
    name: '10. Runway',
    url: 'https://runwayml.com',
    category: 'AI Video Generation & Editing Studio',
    purpose: 'Creative AI platform for generating short video scenes from images/text and removing unwanted video backgrounds.',
    features: ['Image-to-Video & Text-to-Video clips', 'Green-screen background removal', 'Slow-motion & motion brush controls'],
    applications: 'Short ad product clips, explainer intro motion graphics, social reels.',
    pricingNote: 'Free trial gives limited one-time starter credits at standard resolution with watermarks; HD exports and recurring video generation require paid monthly plans.',
    samplePrompt: 'Subtle camera zoom-in on a modern laptop displaying an analytics dashboard on a wooden desk, soft daylight.',
    useCase: 'A small marketing agency turns still product photos into lively 5-second video ads.'
  },
  {
    name: '11. GitHub Copilot',
    url: 'https://github.com/features/copilot',
    category: 'AI Coding Assistant',
    purpose: 'IDE coding companion that suggests code completions, explains functions, and catches syntax issues inside VS Code.',
    features: ['Inline autocomplete while typing', 'Copilot Chat for debugging & refactoring', 'Explains error logs directly inside editor'],
    applications: 'Learning Python/HTML/JS faster, fixing bugs, writing repetitive unit tests.',
    pricingNote: 'Offers a limited Free tier (monthly completion/chat caps) and verified student benefits via GitHub Education; unrestricted usage requires paid Individual/Business plans.',
    samplePrompt: 'Explain what this Python function does line by line for a complete beginner, and tell me if it handles empty input safely.',
    useCase: 'A beginner full-stack student spots missing edge-case checks before submitting lab code.'
  },
  {
    name: '12. n8n',
    url: 'https://n8n.io',
    category: 'AI Workflow Automation & Agent Platform',
    purpose: 'Visual node-based automation tool connecting forms, Google Sheets, Gmail, WhatsApp/Slack, and AI models together.',
    features: ['400+ app integrations & webhooks', 'Built-in AI Agent & LLM Chain nodes', 'Supports Human-in-the-Loop approval steps'],
    applications: 'Student enquiry routing, invoice parsing, support ticket drafting, scheduled daily summaries.',
    pricingNote: 'Open-source self-hosted Community Edition is free on your own computer/server (you still pay for any external LLM API keys); managed n8n Cloud hosting requires a paid subscription after trial.',
    samplePrompt: 'Trigger: Google Form Enquiry → AI Node: Classify Course & Draft Welcome Reply → Slack/Email Node: Send Draft to Counselor for Approval.',
    useCase: 'A training institute automates lead follow-up drafts while keeping human counselors in full control.'
  }
];

export const INDUSTRY_USE_CASES_13 = [
  {
    industry: '1. Education',
    problem: 'Teachers cannot give 1-on-1 doubt support to 60 students after class, and English study material is tough for regional-medium learners.',
    solution: 'AI tutors explain tough concepts step-by-step in simple English or Tamil and create custom practice quizzes.',
    example: 'An institute in Theni uses AI to turn a 10-page GST chapter into bilingual flashcards and 15 practice questions for slow learners.',
    benefits: 'Faster concept revision, personalized study timetables, instant feedback.',
    limitations: 'Students may copy homework without thinking; AI can invent wrong dates if not verified.'
  },
  {
    industry: '2. Healthcare',
    problem: 'Rural clinics face doctor shortages and long waits to review X-rays, lab reports, and appointment follow-ups.',
    solution: 'AI vision flags urgent chest/eye scans quickly and summarizes lab reports into patient-friendly checklists.',
    example: 'A clinic doctor uses AI-assisted screening for diabetic eye photos and uses voice dictation to print clear Tamil medicine instructions.',
    benefits: 'Earlier screening alerts, cleaner patient records, saved doctor paperwork time.',
    limitations: 'NEVER replaces a qualified doctor; strict patient privacy laws forbid uploading patient IDs to public tools.'
  },
  {
    industry: '3. Banking & Finance',
    problem: 'Millions of daily UPI and card transactions make manual fraud monitoring and quick loan checks impossible.',
    solution: 'ML models score fraud risk in milliseconds and chat tools help customers resolve routine queries.',
    example: 'An Indian bank flags a sudden ₹45,000 midnight transfer from an unfamiliar device and sends an instant verification SMS.',
    benefits: 'Stronger fraud prevention, faster loan processing, 24/7 balance/FAQ help.',
    limitations: 'False alarms can temporarily block genuine payments; bias in credit scoring must be audited.'
  },
  {
    industry: '4. Agriculture',
    problem: 'Farmers often lose crops because pest attacks or weather shifts are spotted too late.',
    solution: 'Smartphone AI apps inspect leaf photos to detect diseases early and send localized weather/mandi advice.',
    example: 'A banana and vegetable grower in Tamil Nadu snaps a spotted leaf photo to learn safe organic spray steps before blight spreads.',
    benefits: 'Reduced crop loss, lower pesticide waste, timely harvest planning.',
    limitations: 'Low rural internet connectivity and blurry phone photos can cause wrong diagnoses.'
  },
  {
    industry: '5. Retail & Local Shops',
    problem: 'Shopkeepers struggle to predict festival demand, leaving too much dead stock or running out of popular sizes.',
    solution: 'AI sales forecasting highlights fast-moving items and drafts festival WhatsApp promos quickly.',
    example: 'A footwear and textile shop in Madurai checks last 2 years of Pongal sales to reorder top sizes accurately.',
    benefits: 'Less wasted cash in unsold stock, quicker seasonal marketing flyers.',
    limitations: 'Needs clean digital billing records first—if bills stay only on paper, AI cannot analyze trends.'
  },
  {
    industry: '6. Manufacturing',
    problem: 'Sudden factory machine breakdowns stop production lines and defective parts slip past tired eyes.',
    solution: 'Sensor ML warns before motors overheat, and factory cameras detect tiny surface cracks automatically.',
    example: 'A Coimbatore pump parts workshop uses camera inspection to catch chipped metal castings before packaging.',
    benefits: 'Fewer customer returns, lower emergency repair costs, safer floors.',
    limitations: 'Requires hardware sensors/cameras and upfront setup budget.'
  },
  {
    industry: '7. Transportation & Logistics',
    problem: 'Courier vans waste fuel in city traffic jams and struggle to give accurate parcel arrival times.',
    solution: 'AI route optimization combines live traffic data with delivery drop-off order.',
    example: 'A regional parcel delivery van groups 40 town deliveries into the shortest route, saving 25% petrol daily.',
    benefits: 'Lower fuel cost, accurate customer ETAs, faster deliveries.',
    limitations: 'Sudden local road closures or unmarked village lanes still need driver knowledge.'
  },
  {
    industry: '8. E-Commerce',
    problem: 'Online sellers spend hours writing descriptions for 500 products and replying to repetitive tracking questions.',
    solution: 'Generative AI writes clean product descriptions while chat assistants answer size and shipping FAQs.',
    example: 'A Tiruppur T-shirt seller launches 80 catalog listings with clean size charts and fabric notes in one afternoon.',
    benefits: 'Faster catalog launch, better search clarity, 24/7 customer replies.',
    limitations: 'Exaggerated AI marketing claims can cause product returns and angry reviews.'
  },
  {
    industry: '9. Software Development',
    problem: 'Writing repetitive code screens, tracking down obscure bugs, and documenting APIs takes days.',
    solution: 'Coding assistants autocomplete boilerplate, explain error logs, and help draft unit tests.',
    example: 'A small Chennai web agency uses GitHub Copilot to build responsive contact forms twice as fast and verify edge cases.',
    benefits: 'Rapid prototyping, easier debugging for juniors, cleaner documentation.',
    limitations: 'AI code can fail security checks if pasted blindly without human testing.'
  },
  {
    industry: '10. Human Resources (HR)',
    problem: 'Recruiters get 500 resumes for 2 openings and spend days scheduling basic phone screens.',
    solution: 'AI extracts candidate skills into comparison tables and drafts interview invite schedules.',
    example: 'An HR coordinator summarizes 40 fresher resumes into a short skills matrix before managers interview candidates.',
    benefits: 'Saves hours of manual reading, quicker candidate communication.',
    limitations: 'High risk of algorithmic bias if AI ranks resumes unfairly—humans must make all hiring decisions.'
  },
  {
    industry: '11. Marketing',
    problem: 'Small teams struggle to stay consistent across Instagram, WhatsApp, email newsletters, and ad copy.',
    solution: 'AI repurposes one core offer into captions, flyer drafts, workshop invites, and A/B test variations.',
    example: 'A local bakery creates 10 crisp Instagram captions and a rainy-day snack promo poster in 15 minutes.',
    benefits: 'Consistent brand voice, lower agency spend, faster campaign testing.',
    limitations: 'Can sound robotic or over-promotional without human local touch.'
  },
  {
    industry: '12. Accounting & Bookkeeping',
    problem: 'Clerks spend evenings manually typing bill numbers, HSN codes, and totals from supplier PDFs into sheets.',
    solution: 'AI document extraction reads invoice fields into structured tables and flags mismatched GST totals for review.',
    example: 'A local CA office extracts 60 monthly purchase bills into a draft check-sheet before final Tally verification.',
    benefits: 'Fewer data-entry typos, faster month-end reconciliation.',
    limitations: 'LLMs are unreliable at multi-step math alone—every GST/total figure MUST be verified in accounting software.'
  },
  {
    industry: '13. Small Businesses',
    problem: 'Owners wear 5 hats—sales, billing, support, hiring, and marketing—with zero spare time.',
    solution: 'Simple AI tools act as an affordable back-office assistant for letters, checklists, customer replies, and pricing ideas.',
    example: 'A diagnostic lab or tuition centre drafts polite parent notices, fee reminders, and supplier orders in minutes.',
    benefits: 'Levels the playing field against big chains at minimal monthly cost.',
    limitations: 'Confidential customer lists and bank details must stay private; always double-check outputs.'
  }
];

export const BUSINESS_AUTOMATION_WORKFLOWS = [
  {
    title: '1. Customer Enquiry Management',
    steps: ['Customer Enquiry', 'AI Reads Intent', 'Response Draft', 'Human Approval', 'Reply Sent']
  },
  {
    title: '2. Email Response Generation',
    steps: ['Incoming Email', 'AI Summarizes Ask', 'Drafts Polite Reply', 'Staff Reviews Tone', 'Send Email']
  },
  {
    title: '3. Invoice Data Extraction',
    steps: ['Supplier PDF Bill', 'AI Extracts Fields', 'Match Tally Totals', 'Accountant Check', 'Save Entry']
  },
  {
    title: '4. Student Admission Management',
    steps: ['Enquiry Form', 'AI Suggests Track', 'Fee Summary Draft', 'Counselor Approval', 'WhatsApp / Email']
  },
  {
    title: '5. Sales Report & Excel Analysis',
    steps: ['Daily Sales Sheet', 'AI Finds Top Items', 'Summary Table', 'Owner Review', 'Stock Reorder']
  },
  {
    title: '6. Appointment Scheduling & Support',
    steps: ['Booking Request', 'Check Free Slots', 'Propose 2 Timings', 'Client / Staff Confirm', 'Calendar Reminder']
  }
];

export const EXTRA_AUTOMATION_EXAMPLES = [
  { name: 'Lead Follow-up Assistance', desc: 'AI reviews enquiry notes after 3 days of silence and prepares a warm non-pushy check-in message for staff approval.' },
  { name: 'Document Summarisation', desc: 'Turns 20-page supplier contracts or government circulars into a 5-point plain-English action brief for managers.' },
  { name: 'Customer Support Triage', desc: 'Tags urgent complaints ("damaged item" or "wrong bill") first so support staff solve critical problems before routine FAQs.' }
];

export const AI_ADVANTAGES = [
  { title: '1. Productivity Improvement', desc: 'Drafts first versions of emails, code, and reports fast so employees finish more high-value work.', ex: 'A trainer prepares a complete lesson handout and quiz draft in 25 minutes instead of 3 hours.' },
  { title: '2. Time Saving', desc: 'Automates repetitive summarizing, formatting, and routine drafting.', ex: 'Summarizing a 30-minute meeting transcript into 6 clear action bullets in 10 seconds.' },
  { title: '3. Cost Reduction', desc: 'Helps small shops handle design drafts, copywriting, and basic research without large agency retainers.', ex: 'A startup creates initial website text and product mockup drafts in-house before hiring specialists.' },
  { title: '4. Faster Data Analysis', desc: 'Translates plain-English questions into spreadsheet formulas and visual trend summaries.', ex: 'Spotting which branch had a 15% drop in Tuesday footfall across 6 months of sheet data.' },
  { title: '5. Personalisation', desc: 'Tailors study plans, language level, or product tips to each individual user.', ex: 'Explaining Python loops using cricket examples for sports fans or tailoring examples for textile students.' },
  { title: '6. Decision Support', desc: 'Organizes pros, cons, risks, and comparisons clearly before humans decide.', ex: 'Comparing 3 shipping couriers side-by-side by cost, speed, and rural reach.' },
  { title: '7. Workflow Automation', desc: 'Connects forms, emails, and sheets via n8n so routine updates flow automatically.', ex: 'Routing incoming website enquiries cleanly into a Google Sheet with an AI summary.' },
  { title: '8. Continuous Availability (24/7)', desc: 'Answers basic FAQs and collects enquiries even at 11 PM or on public holidays.', ex: 'A coaching portal answers batch timing questions late at night for working professionals.' },
  { title: '9. Creativity Assistance', desc: 'Breaks creative blocks by offering 10 fresh headline, campaign, or business angles.', ex: 'Brainstorming 8 workshop names before picking and polishing the best human choice.' }
];

export const AI_LIMITATIONS_LIST = [
  { title: '1. Incorrect Information', desc: 'Can mix up rules, dates, or local laws while sounding confident.', verify: 'Cross-check against official portals (.gov.in) or cited Perplexity sources.' },
  { title: '2. Hallucination', desc: 'Invents fake books, research papers, or non-existent website links.', verify: 'Never cite a source or URL without clicking and opening it yourself.' },
  { title: '3. Outdated Information', desc: 'Offline training data has a cutoff date and misses newly changed tax rates or policies.', verify: 'Use live web search tools when checking prices, laws, or software versions.' },
  { title: '4. Lack of Context', desc: 'Does not know your shop’s exact local budget, customers, or unspoken office rules.', verify: 'Always feed clear background context—never confidential IDs—and apply local common sense.' },
  { title: '5. Bias', desc: 'Repeats stereotypes present in historical training text.', verify: 'Inspect hiring, customer, or grading text for unfair assumptions.' },
  { title: '6. Limited Reasoning Reliability', desc: 'Can stumble on tricky multi-step logic puzzles or edge cases.', verify: 'Ask it to show step-by-step reasoning and test edge cases yourself.' },
  { title: '7. Incorrect Calculations', desc: 'Pure text models predict digits like words—they can miscalculate large GST or loan totals!', verify: 'Always use Excel, Tally, a calculator, or Python code execution for math.' },
  { title: '8. Data Dependency', desc: 'Poor, messy, or incomplete input creates poor, misleading AI output ("Garbage In, Garbage Out").', verify: 'Clean your prompt and input table before asking for analysis.' },
  { title: '9. Privacy Concerns', desc: 'Public chatbots can store logs or risk accidental exposure of uploaded files.', verify: 'Remove names, phone numbers, Aadhaar, and bank details before uploading.' },
  { title: '10. Overdependence on AI', desc: 'Relying on AI for every thought weakens your own writing, coding, and problem-solving skills.', verify: 'Attempt the problem yourself first, then use AI to review or improve.' },
  { title: '11. Lack of Human Judgement', desc: 'AI feels zero empathy and cannot take moral, legal, or relationship responsibility.', verify: 'Humans must handle sensitive customer complaints, firing/hiring, and medical/legal sign-off.' }
];

export const AI_ETHICS_PRINCIPLES = [
  { name: '1. Responsible AI', desc: 'Using AI safely for genuine human benefit without harming customers, students, or society.' },
  { name: '2. Fairness', desc: 'Ensuring AI outputs do not discriminate based on gender, caste, region, age, or income.' },
  { name: '3. Transparency', desc: 'Being honest about how decisions were reached and when automated tools were used.' },
  { name: '4. Accountability', desc: 'Remembering a human or company—not an algorithm—remains legally responsible for mistakes.' },
  { name: '5. Human Supervision', desc: 'Keeping qualified humans reviewing high-impact actions like money transfers, grades, or medical summaries.' },
  { name: '6. Data Privacy', desc: 'Respecting consent and never uploading personal customer/student records to public AI tools.' },
  { name: '7. Copyright Awareness', desc: 'Avoiding copying artists’ protected trademarks/styles or presenting unverified AI media as proprietary original art.' },
  { name: '8. Ethical Content Generation', desc: 'Strictly refusing deepfakes, impersonation, spam scams, or misleading fake reviews.' },
  { name: '9. Academic Integrity', desc: 'Using AI as a study coach to understand topics, NOT copy-pasting whole assignments as your own work.' },
  { name: '10. Responsible Business Usage', desc: 'Validating prices, GST rules, and commitments before sending AI-drafted quotes to buyers.' }
];

export const ETHICAL_VS_UNETHICAL = [
  ['Student asks AI to explain a hard Python error so they learn how to fix it.', 'Student pastes an entire exam assignment and submits AI output blindly as original work.'],
  ['Clinic anonymizes patient ID ("Patient A") before summarizing symptom notes.', 'Staff upload a full Excel sheet of customer phone numbers and Aadhaar IDs to a public chat.'],
  ['Shop uses AI to draft 3 polite Diwali offers and verifies prices before posting.', 'Seller uses AI to generate 50 fake 5-star reviews to trick buyers.']
];

export const HALLUCINATION_EXAMPLES = [
  { type: '1. Fake References', wrong: '"According to Sharma (2024) in the Journal of Madurai Economics, p. 42..." (No such paper exists!)', fix: 'Search the exact paper title in Google Scholar or Perplexity before quoting.' },
  { type: '2. Incorrect Facts', wrong: '"Tally Prime uses shortcut F12 inside vouchers to open GST Tax Analysis." (Wrong—Alt + A opens Tax Analysis!)', fix: 'Verify software shortcuts directly in the app or official Tally Help docs.' },
  { type: '3. Invented Statistics', wrong: '"87.4% of small kirana shops in Tamil Nadu adopted autonomous drones in 2025."', fix: 'Ask for the named official survey (e.g. RBI/NASSCOM) and verify on the real source.' },
  { type: '4. Incorrect Mathematical Answers', wrong: 'Asking a plain text LLM to sum 18 mixed GST invoice decimals—it misses ₹140 silently.', fix: 'Use Excel/Calculator/Code tools; never trust pure text LLMs for accounting totals.' },
  { type: '5. Non-Existent Websites', wrong: '"Apply directly at www.indiastudentaigrants-official.org.in" (Broken or fake URL!).', fix: 'Only trust official .gov.in / verified organization links opened in your browser.' }
];

export const WHAT_NOT_TO_SHARE = [
  'Personal Identity Numbers: Aadhaar, PAN, Passport, Driving License numbers.',
  'Passwords & Security Codes: Bank PINs, OTPs, Wi-Fi passwords, API secret keys.',
  'Financial Details: Bank account numbers, credit/debit card CVV, UPI PINs, salary sheets.',
  'Customer & Student Lists: Real names paired with phone numbers, home addresses, or marks.',
  'Confidential Business Documents: Unreleased company contracts, legal disputes, GST credentials.'
];

export const RESPONSIBLE_AI_CHECKLIST = [
  'Verify every fact, date, shortcut, and number before sharing externally.',
  'Remove or anonymise names, phone numbers, and IDs ("Customer A" instead of real name).',
  'Treat AI as a junior assistant—never obey or send AI replies blindly.',
  'Keep human approval in place for emails, payments, admissions, and customer commitments.',
  'Respect copyright and avoid copying protected logos, songs, or creator likenesses.',
  'Disclose AI assistance transparently where schools, clients, or employers require it.',
  'Review tone carefully for fairness, politeness, and zero bias.',
  'Double-check calculations in Excel, Tally, or a calculator.'
];
