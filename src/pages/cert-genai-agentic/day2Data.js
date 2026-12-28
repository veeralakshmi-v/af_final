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
  'Identify 11 categories of AI tools.',
  'Understand practical everyday AI uses.',
  'Pick the right AI tool for any task.',
  'Spot common AI limitations.',
  'Catch AI hallucinations and fake facts.',
  'Understand bias and protect data privacy.',
  'Use AI safely and ethically.',
  'Spot business work AI can automate.',
  'Prepare a simple AI use-case report.'
];

export const AI_TOOL_CATEGORIES = [
  {
    id: 'chat',
    name: '1. AI Chat Assistants',
    what: 'Chat apps that answer questions, draft text, and explain concepts in plain language.',
    how: 'Reads your prompt and predicts a clear step-by-step reply.',
    tools: 'ChatGPT, Google Gemini, Claude, Copilot',
    uses: 'Drafting emails, study notes, Tamil/English explanations.',
    pros: 'Fast, 24/7, no coding needed.',
    limit: 'Can guess wrong facts or dates.',
    example: '"Write a polite fee receipt message for a new student."'
  },
  {
    id: 'research',
    name: '2. AI Research Tools',
    what: 'Search-connected AI that gives answers with clickable website links.',
    how: 'Searches live web pages or your PDFs before replying.',
    tools: 'Perplexity, NotebookLM, Copilot Search',
    uses: 'Fact-checking rules, studying textbooks, market research.',
    pros: 'Shows exact sources so you can verify facts.',
    limit: 'You must still click links to double-check.',
    example: '"Latest India MSME registration steps with official link."'
  },
  {
    id: 'writing',
    name: '3. AI Writing Tools',
    what: 'Text helpers for grammar fixes, emails, ads, and clean reports.',
    how: 'Polishes rough notes into clear professional language.',
    tools: 'ChatGPT, Claude, Grammarly, Notion AI',
    uses: 'Resumes, social captions, complaint replies, notices.',
    pros: 'Fixes grammar quickly and saves drafting time.',
    limit: 'Can sound robotic if you do not add real details.',
    example: 'Turn 3 rough shop notes into a neat WhatsApp announcement.'
  },
  {
    id: 'image',
    name: '4. AI Image Generation Tools',
    what: 'Creates flyers, posters, and artwork directly from text descriptions.',
    how: 'Turns your prompt words into brand-new visual scenes.',
    tools: 'Canva Magic Media, DALL-E, Adobe Firefly, Midjourney',
    uses: 'Festival sale flyers, YouTube thumbnails, product photos.',
    pros: 'Saves graphic design time for small shops.',
    limit: 'Can misspell text inside pictures; check logo copyright.',
    example: '"Clean Diwali bookshop discount poster, warm cream background."'
  },
  {
    id: 'video',
    name: '5. AI Video Generation Tools',
    what: 'Turns text scripts or still product photos into short video clips.',
    how: 'Creates smooth frame motion or talking presenter avatars.',
    tools: 'Runway, HeyGen, Kling AI, Canva Video',
    uses: '30-sec Instagram reels, quick product demos.',
    pros: 'No expensive studio camera needed.',
    limit: 'Short clips only; free credits run out quickly.',
    example: 'Animate a static coffee cup photo into a 5-second reel.'
  },
  {
    id: 'audio',
    name: '6. AI Audio & Voice Tools',
    what: 'Turns written text into clear speech, cleans noise, or makes music.',
    how: 'Learns natural voice tone and instrument rhythms.',
    tools: 'Suno AI, ElevenLabs, Adobe Podcast Enhance',
    uses: 'Course voiceovers, noise cleanup, background jingles.',
    pros: 'Clean studio sound from any laptop.',
    limit: 'Never clone real people’s voices without permission.',
    example: 'Create a 20-second cheerful guitar loop for a project video.'
  },
  {
    id: 'presentation',
    name: '7. AI Presentation Tools',
    what: 'Converts a topic outline into formatted slide decks in minutes.',
    how: 'Auto-arranges headings, bullet points, and layouts.',
    tools: 'Gamma, Canva Presentations, PowerPoint Copilot',
    uses: 'Seminar decks, pitch slides, classroom handouts.',
    pros: 'Saves hours of box alignment.',
    limit: 'Always replace generic stats with your real verified facts.',
    example: 'Build a 5-slide deck on "Digital Payment Safety for Shops".'
  },
  {
    id: 'coding',
    name: '8. AI Coding Assistants',
    what: 'Suggests code lines, explains errors, and helps build scripts.',
    how: 'Reads open code files and predicts valid fixes.',
    tools: 'GitHub Copilot, Cursor, Claude, ChatGPT',
    uses: 'Fixing Python bugs, HTML/CSS cards, SQL queries.',
    pros: 'Great beginner teacher for error messages.',
    limit: 'Can generate buggy code if pasted without testing.',
    example: '"Explain why line 4 in my Python script failed."'
  },
  {
    id: 'data',
    name: '9. AI Data Analysis Tools',
    what: 'Reads Excel/CSV tables, writes formulas, and spots trends.',
    how: 'Converts plain-English questions into formulas or charts.',
    tools: 'Excel Copilot, ChatGPT Data Analysis, Julius AI',
    uses: 'Monthly sales summaries, expense sorting, Excel formulas.',
    pros: 'No need to memorize complex formula syntax.',
    limit: 'Never upload private salary/client IDs; verify math in Excel.',
    example: 'Upload anonymized sales CSV → "Show top 3 selling items."'
  },
  {
    id: 'automation',
    name: '10. AI Automation Tools',
    what: 'Connects forms, emails, and sheets so routine tasks run automatically.',
    how: 'Trigger event → AI reads/drafts → Human approves → App sends/saves.',
    tools: 'n8n, Zapier AI, Make, Flowise',
    uses: 'Lead capture alerts, email triage, invoice field sorting.',
    pros: 'Stops boring manual copy-pasting.',
    limit: 'Must test thoroughly so wrong emails are never sent.',
    example: 'Google Form entry → AI drafts welcome email for staff approval.'
  },
  {
    id: 'agents',
    name: '11. AI Agents',
    what: 'Goal-driven AI workers that plan steps and use tools to finish tasks.',
    how: 'Observe → Plan → Use Tools/Memory → Human Approval → Complete.',
    tools: 'LangGraph, CrewAI, n8n AI Agents, Copilot Studio',
    uses: 'Enquiry + batch check, support triage, automated research.',
    pros: 'Completes multi-step goals instead of stopping at chat.',
    limit: 'Needs strict permission limits and human sign-off on risky actions.',
    example: 'Agent checks batch seats in Sheet, drafts fee plan, waits for counselor click.'
  }
];

export const DETAILED_AI_TOOLS = [
  {
    name: '1. ChatGPT',
    url: 'https://chatgpt.com',
    category: 'Chat & Multimodal',
    purpose: 'All-round helper for writing, learning, brainstorming, and file checks.',
    bestFor: 'Emails, study guides, interview prep, quick formulas',
    pricingNote: 'Free tier has usage/upload limits; Plus/Team plans add higher limits & advanced models.',
    samplePrompt: 'Write a polite 80-word reply telling a customer our tailoring shop offers 2-day urgent stitching.',
    useCase: 'Boutique owner replies to overseas customer messages in seconds.'
  },
  {
    name: '2. Google Gemini',
    url: 'https://gemini.google.com',
    category: 'Chat & Multimodal',
    purpose: 'Google AI that handles text, photos, code, and long study files smoothly.',
    bestFor: 'Study timetables, translating notes, long PDFs',
    pricingNote: 'Free web chat available; Gmail/Docs integration & higher tiers require paid Google AI plans.',
    samplePrompt: 'Create a 5-day evening study plan for Tally Prime & GST basics in a neat table.',
    useCase: 'College student balances exam revision with evening classes.'
  },
  {
    name: '3. Claude',
    url: 'https://claude.ai',
    category: 'Writing & Coding',
    purpose: 'Known for calm natural writing tone, long-doc review, and clean code help.',
    bestFor: 'Polishing client letters, debugging, study guides',
    pricingNote: 'Free tier has daily message caps; Pro/Team unlocks heavier document & coding limits.',
    samplePrompt: 'Rewrite this calmly for a customer: "Order delayed by courier, wait 2 more days."',
    useCase: 'Online seller writes respectful delay apologies and keeps loyal buyers.'
  },
  {
    name: '4. Perplexity',
    url: 'https://www.perplexity.ai',
    category: 'Citation Research',
    purpose: 'Live web AI search engine that attaches clickable source links to every answer.',
    bestFor: 'Fact-checking rules, latest stats, market research',
    pricingNote: 'Free tier covers standard cited searches + limited Pro searches; Pro raises limits.',
    samplePrompt: 'What is the current RBI UPI Lite limit in India? Cite official RBI/NPCI sources.',
    useCase: 'Student checks updated banking rules with official links before a seminar.'
  },
  {
    name: '5. Microsoft Copilot',
    url: 'https://copilot.microsoft.com',
    category: 'Office Productivity',
    purpose: 'Connects cited web answers with Word, Excel, PowerPoint, and Bing.',
    bestFor: 'Excel formulas, Word drafts, Office workflows',
    pricingNote: 'Free on web/Bing; editing directly inside Word/Excel requires paid M365 Copilot.',
    samplePrompt: 'Give an Excel formula showing "Pass" if B2 >= 35 else "Fail".',
    useCase: 'Accounting student gets accurate Excel IF formulas instantly.'
  },
  {
    name: '6. NotebookLM',
    url: 'https://notebooklm.google.com',
    category: 'Study Notebook',
    purpose: 'Answers ONLY from the PDFs or notes you upload, with page citations.',
    bestFor: 'Exam revision, SOP manuals, audio study summaries',
    pricingNote: 'Free Google tier includes generous starter notebooks; higher caps sit in paid plans.',
    samplePrompt: 'From my uploaded Day 1 notes PDF, make 10 short revision flashcards.',
    useCase: 'Student revises a 40-page syllabus without outside internet errors.'
  },
  {
    name: '7. Canva AI',
    url: 'https://www.canva.com',
    category: 'Design & Flyers',
    purpose: 'Easy drag-and-drop poster/slide maker with AI text and image helpers.',
    bestFor: 'Workshop flyers, social posts, resumes, price cards',
    pricingNote: 'Free plan offers starter templates & limited AI credits; Pro unlocks background remover & full quotas.',
    samplePrompt: 'Write a catchy workshop poster title + 3 short bullets for a Free AI Demo.',
    useCase: 'Computer institute creates batch admission flyers in 15 minutes.'
  },
  {
    name: '8. Gamma',
    url: 'https://gamma.app',
    category: 'AI Presentations',
    purpose: 'Turns topic outlines into clean, formatted multi-slide decks automatically.',
    bestFor: '5-slide project decks, pitch outlines, class handouts',
    pricingNote: 'Free starter accounts give limited test credits; ongoing decks & watermark removal require paid plans.',
    samplePrompt: 'Make a 5-slide beginner deck on "How Local Indian Shops Can Use AI Safely".',
    useCase: 'Student converts their Day 2 report into 5 clean presentation slides.'
  },
  {
    name: '9. Suno AI',
    url: 'https://suno.com',
    category: 'AI Audio & Music',
    purpose: 'Creates original background tracks, songs, and shop jingles from text prompts.',
    bestFor: 'Reel background music, learning rhymes, short jingles',
    pricingNote: 'Free daily credits are for non-commercial personal testing only; commercial use needs paid Pro.',
    samplePrompt: 'Cheerful acoustic guitar & light tabla loop for an educational video, no lyrics.',
    useCase: 'Creator adds clean background music without copyright strikes on paid tiers.'
  },
  {
    name: '10. Runway',
    url: 'https://runwayml.com',
    category: 'AI Video Studio',
    purpose: 'Generates short video clips from text/photos and removes video backgrounds.',
    bestFor: 'Short ad reels, product motion clips, green-screen edits',
    pricingNote: 'Free trial gives limited watermarked starter credits; HD exports & regular clips require paid plans.',
    samplePrompt: 'Gentle camera zoom onto a clean wooden desk with a laptop in morning light.',
    useCase: 'Marketing freelancer animates a still product photo into a 5-second ad.'
  },
  {
    name: '11. GitHub Copilot',
    url: 'https://github.com/features/copilot',
    category: 'Coding Assistant',
    purpose: 'Suggests code, explains errors, and helps build Python/HTML apps inside VS Code.',
    bestFor: 'Code learning, bug fixing, boilerplate speed',
    pricingNote: 'Has a limited Free tier & verified Student access; unrestricted usage requires paid plans.',
    samplePrompt: 'Explain this Python function line by line for a complete beginner.',
    useCase: 'Full-stack beginner understands why a script crashed before lab submission.'
  },
  {
    name: '12. n8n',
    url: 'https://n8n.io',
    category: 'Workflow Automation',
    purpose: 'Visual flowchart connecting Forms, Sheets, Email, and AI nodes together.',
    bestFor: 'Lead routing, automated drafts, Human-in-the-Loop flows',
    pricingNote: 'Self-hosted Community Edition is free on your server (API keys billed separately); n8n Cloud is paid after trial.',
    samplePrompt: 'Google Form → AI drafts reply → Counselor clicks Approve → Email Sent.',
    useCase: 'Training centre automates enquiry drafts while keeping staff approval.'
  }
];

export const INDUSTRY_USE_CASES_13 = [
  { industry: '1. Education', problem: '60 students need personal doubt help after class.', solution: 'AI tutors explain tough topics in simple English/Tamil + practice MCQs.', example: 'Theni institute converts GST notes into bilingual flashcards.', watchOut: 'Students must verify facts and avoid copying homework.' },
  { industry: '2. Healthcare', problem: 'Rural clinics face delays reviewing scans and reports.', solution: 'AI flags urgent X-rays/eye photos and simplifies patient checklists.', example: 'Clinic screens diabetic eye photos quickly for doctors.', watchOut: 'Doctor always decides; never upload patient IDs to public AI.' },
  { industry: '3. Banking', problem: 'Too many daily UPI transfers to check manually for fraud.', solution: 'ML spots unusual activity in milliseconds + FAQ chat help.', example: 'Bank blocks a suspicious ₹45,000 midnight UPI transfer.', watchOut: 'False alerts can happen; humans review blocked cases.' },
  { industry: '4. Agriculture', problem: 'Crop leaf diseases are often noticed too late.', solution: 'Phone camera AI spots leaf pests and suggests safe treatment.', example: 'Farmer snaps a banana leaf photo to identify pest care early.', watchOut: 'Blurry photos or poor rural signal can mislead.' },
  { industry: '5. Retail Shops', problem: 'Hard to guess festival stock quantities accurately.', solution: 'Sales forecasting + fast WhatsApp festival flyer creation.', example: 'Madurai clothing shop reorders top sizes from Pongal trends.', watchOut: 'Needs clean digital bills first—paper bills cannot be analyzed.' },
  { industry: '6. Manufacturing', problem: 'Unexpected machine breakdowns stop factory work.', solution: 'Sensors warn before overheating; cameras spot surface cracks.', example: 'Coimbatore pump workshop catches chipped parts on belts.', watchOut: 'Requires cameras/sensors and setup budget.' },
  { industry: '7. Transportation', problem: 'Delivery vans waste fuel in traffic and miss ETAs.', solution: 'AI route planning orders stops by live road traffic.', example: 'Town courier van saves 25% petrol across 40 parcel drops.', watchOut: 'Unmapped narrow lanes still need local driver knowledge.' },
  { industry: '8. E-Commerce', problem: 'Writing 500 product descriptions & shipping replies takes days.', solution: 'Gen AI writes size/fabric descriptions; bots answer tracking FAQs.', example: 'Tiruppur T-shirt seller publishes 80 listings in one afternoon.', watchOut: 'Check product specs so AI does not exaggerate material.' },
  { industry: '9. Software Dev', problem: 'Finding typos, bugs, and writing repetitive code slows teams.', solution: 'Coding helpers explain errors and autocomplete safe syntax.', example: 'Chennai web developer builds responsive forms 2x faster.', watchOut: 'Always test AI code—never paste unverified logic.' },
  { industry: '10. Human Resources', problem: 'Reading 500 fresher resumes for 2 openings takes days.', solution: 'AI summarizes skills into clean tables and drafts interview invites.', example: 'HR shortlists skills quickly before managers conduct real interviews.', watchOut: 'Watch for hiring bias—humans must always pick candidates.' },
  { industry: '11. Marketing', problem: 'Small teams struggle to write Instagram, WhatsApp & ad copy weekly.', solution: 'Repurposes 1 offer into captions, flyers & workshop invites.', example: 'Local bakery writes 10 snack promo captions in 15 minutes.', watchOut: 'Remove exaggerated claims to keep customer trust.' },
  { industry: '12. Accounting', problem: 'Typing supplier bill numbers and items manually takes hours.', solution: 'Extracts bill fields into tables for Tally/Excel verification.', example: 'CA office prepares a draft sheet of 60 bills for checking.', watchOut: 'Never trust text AI alone for GST totals—verify in Tally/Excel.' },
  { industry: '13. Small Business', problem: 'Owners handle sales, billing, support, and notices alone.', solution: 'Acts as an affordable assistant for letters, reminders & ideas.', example: 'Tuition centre drafts polite parent notices and fee reminders fast.', watchOut: 'Never share bank passwords or customer phone lists.' }
];

export const BUSINESS_AUTOMATION_WORKFLOWS = [
  { title: '1. Customer Enquiry Management', steps: ['Customer Enquiry', 'AI Reads Intent', 'Response Draft', 'Human Approval', 'Reply Sent'] },
  { title: '2. Email Response Generation', steps: ['Incoming Email', 'AI Summarizes', 'Drafts Reply', 'Staff Review', 'Send Email'] },
  { title: '3. Invoice Data Extraction', steps: ['Supplier PDF', 'AI Extracts Fields', 'Match Tally', 'Accountant Check', 'Save Entry'] },
  { title: '4. Student Admission Follow-Up', steps: ['Enquiry Form', 'AI Suggests Course', 'Fee Summary Draft', 'Counselor Approval', 'WhatsApp / Email'] },
  { title: '5. Sales & Excel Analysis', steps: ['Daily Sales CSV', 'AI Finds Top Items', 'Summary Table', 'Owner Review', 'Reorder Stock'] },
  { title: '6. Appointment Scheduling', steps: ['Booking Request', 'Check Slots', 'Propose 2 Times', 'Staff Confirm', 'Reminder Sent'] }
];

export const EXTRA_AUTOMATION_EXAMPLES = [
  { name: 'Lead Follow-up Assistance', desc: 'Checks enquiry notes after 3 days and prepares a polite check-in draft for staff click.' },
  { name: 'Document Summarisation', desc: 'Turns 20-page circulars or supplier terms into 5 plain-English action bullets.' },
  { name: 'Customer Support Triage', desc: 'Flags urgent issues ("damaged parcel" / "wrong bill") first for quick human action.' }
];

export const AI_ADVANTAGES = [
  { title: '1. Productivity Boost', desc: 'Finishes first drafts fast.', ex: 'Prepares a class quiz in 15 mins instead of 2 hours.' },
  { title: '2. Time Saving', desc: 'Cuts repetitive typing & formatting.', ex: 'Summarizes a long meeting note in 10 seconds.' },
  { title: '3. Cost Reduction', desc: 'Helps small shops make draft flyers & copy in-house.', ex: 'Creates initial promo captions before paid printing.' },
  { title: '4. Faster Data Analysis', desc: 'Explains spreadsheet trends in plain words.', ex: 'Finds which branch sales dropped on Tuesdays.' },
  { title: '5. Personalisation', desc: 'Adapts explanations to your level.', ex: 'Explains tough topics using Tamil or cricket examples.' },
  { title: '6. Decision Support', desc: 'Lists pros and cons side-by-side.', ex: 'Compares 3 parcel couriers before you choose.' },
  { title: '7. Workflow Automation', desc: 'Connects forms, sheets & email drafts.', ex: 'Logs website leads neatly into Google Sheets.' },
  { title: '8. 24/7 Availability', desc: 'Answers common FAQs anytime.', ex: 'Shares batch timings at 11 PM automatically.' },
  { title: '9. Creativity Help', desc: 'Breaks blank-page block quickly.', ex: 'Suggests 8 workshop titles to pick and refine.' }
];

export const AI_LIMITATIONS_LIST = [
  { title: '1. Incorrect Information', desc: 'Mixes up dates, rules, or laws confidently.', verify: 'Check official .gov.in portals or Perplexity links.' },
  { title: '2. Hallucination', desc: 'Invents fake books, stats, or broken URLs.', verify: 'Never quote a link without opening it.' },
  { title: '3. Outdated Information', desc: 'Misses recent tax rates or app updates.', verify: 'Use live search tools for current prices or laws.' },
  { title: '4. Lack of Context', desc: 'Doesn’t know your local shop budget or rules.', verify: 'Add clear context (no private IDs) and apply local sense.' },
  { title: '5. Bias', desc: 'Repeats unfair stereotypes from training data.', verify: 'Check hiring or customer text for fairness.' },
  { title: '6. Weak Multi-Step Logic', desc: 'Can miss edge cases in complex rules.', verify: 'Ask for step-by-step checks and test exceptions.' },
  { title: '7. Math Mistakes', desc: 'Text LLMs predict digits and can mis-add GST totals.', verify: 'Always calculate money in Excel, Tally, or a calculator.' },
  { title: '8. Data Dependency', desc: 'Messy input gives messy output ("Garbage In, Garbage Out").', verify: 'Clean your notes/sheet before analyzing.' },
  { title: '9. Privacy Risks', desc: 'Public chats may log prompts for review.', verify: 'Strip names, phones, Aadhaar & passwords first.' },
  { title: '10. Overdependence', desc: 'Blindly copying weakens your own thinking.', verify: 'Try solving yourself first, then use AI to improve.' },
  { title: '11. Zero Human Judgement', desc: 'Feels no empathy or moral responsibility.', verify: 'Humans must handle complaints, grades & refunds.' }
];

export const AI_ETHICS_PRINCIPLES = [
  { name: '1. Responsible AI', desc: 'Use AI safely for helpful work without harming others.' },
  { name: '2. Fairness', desc: 'Avoid gender, caste, region, or income discrimination.' },
  { name: '3. Transparency', desc: 'Be honest when AI was used in reports or customer replies.' },
  { name: '4. Accountability', desc: 'Humans—not software—own final decisions and mistakes.' },
  { name: '5. Human Supervision', desc: 'Keep humans approving money, medical, and admission steps.' },
  { name: '6. Data Privacy', desc: 'Protect personal, student, and customer records.' },
  { name: '7. Copyright Awareness', desc: 'Respect creators; avoid copying protected logos or music.' },
  { name: '8. Ethical Content', desc: 'Say no to deepfakes, fake reviews, or scam messages.' },
  { name: '9. Academic Integrity', desc: 'Learn from AI—never submit unedited AI work as your own.' },
  { name: '10. Responsible Business', desc: 'Check prices and GST terms before emailing customers.' }
];

export const ETHICAL_VS_UNETHICAL = [
  ['Ask AI to explain a Python bug so you learn how to fix it.', 'Paste an entire AI assignment blindly as your own work.'],
  ['Replace patient name with "Patient A" before summarizing notes.', 'Upload real customer phones and Aadhaar IDs into public chat.'],
  ['Draft 3 polite Diwali promos and verify prices before posting.', 'Generate 50 fake 5-star reviews to trick shoppers.']
];

export const HALLUCINATION_EXAMPLES = [
  { type: '1. Fake References', wrong: '"Sharma (2024), Journal of Madurai Economics, p. 42" (Paper does not exist!)', fix: 'Search the exact title on Google Scholar or Perplexity.' },
  { type: '2. Incorrect Facts', wrong: '"Tally Prime uses F12 inside vouchers for Tax Analysis." (Wrong: Alt + A!)', fix: 'Check inside the real software or official docs.' },
  { type: '3. Invented Statistics', wrong: '"87.4% of Tamil Nadu kirana shops use delivery drones."', fix: 'Ask for the named official survey and read the source.' },
  { type: '4. Wrong Math Totals', wrong: 'Text chatbot silently drops ₹140 while adding 18 GST invoice lines.', fix: 'Use Tally, Excel, or a calculator for all money math.' },
  { type: '5. Non-Existent Websites', wrong: '"Apply at www.indiastudentaigrants-official.org.in" (Fake/404 link!)', fix: 'Only trust official .gov.in sites opened in your browser.' }
];

export const WHAT_NOT_TO_SHARE = [
  'Aadhaar, PAN, Passport, or Driving License numbers.',
  'Passwords, bank PINs, OTPs, and API secret keys.',
  'Bank account numbers, card CVV, UPI PINs, salary sheets.',
  'Customer/student lists with real names + phone numbers.',
  'Confidential office contracts or GST login credentials.'
];

export const RESPONSIBLE_AI_CHECKLIST = [
  'Verify facts, dates, shortcuts, and totals before sending.',
  'Anonymise names, phone numbers, and IDs ("Customer A").',
  'Treat AI as a first-draft helper—never trust blindly.',
  'Keep human approval before payments, emails, or admissions.',
  'Respect copyright—avoid copying protected logos or songs.',
  'Disclose AI use transparently when required by teachers/clients.',
  'Check tone for politeness, fairness, and zero bias.',
  'Verify all arithmetic in Excel, Tally, or a calculator.'
];
