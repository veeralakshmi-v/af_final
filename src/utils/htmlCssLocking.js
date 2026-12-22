import { 
  htmlCourseData, sqlCourseData, summerSqlCourseData, daSqlCourseData, powerBiCourseData, 
  agenticAiCourseData, inductionCourseData, pythonFullStackCourseData, pythonCourseData, 
  pythonDaCourseData, generativeAiCourseData, genaiAgenticAiCourseData, reactCourseData, gitCourseData, jsonCourseData, 
  djangoCourseData, devopsCourseData, statsCourseData, numpyCourseData, coreJsCourseData, 
  pandasCourseData, matplotlibCourseData, seabornCourseData, tallyCourseData, webDesignCourseData,
  spokoStoryCourseData, spokoProCourseData, spokoHrCourseData, spokoReasoningCourseData
} from '../courseData';

export const COURSE_DATA_MAP = {
  html_css: htmlCourseData,
  sql: sqlCourseData,
  summer_sql: summerSqlCourseData,
  sql_da: daSqlCourseData,
  powerbi: powerBiCourseData,
  agentic_ai: agenticAiCourseData,
  genai_agentic_ai: genaiAgenticAiCourseData,
  python_fullstack: pythonFullStackCourseData,
  python_course: pythonCourseData,
  python_da: pythonDaCourseData,
  generative_ai_course: generativeAiCourseData,
  react_course: reactCourseData,
  git_github: gitCourseData,
  json_course: jsonCourseData,
  django_course: djangoCourseData,
  devops: devopsCourseData,
  stats_course: statsCourseData,
  numpy_course: numpyCourseData,
  pandas_course: pandasCourseData,
  matplotlib_course: matplotlibCourseData,
  seaborn_course: seabornCourseData,
  core_js: coreJsCourseData,
  induction: inductionCourseData,
  tally_prime: tallyCourseData,
  web_design_20days: webDesignCourseData,
  web_design: webDesignCourseData,
  spoko_story: spokoStoryCourseData,
  spoko_course: spokoStoryCourseData,
  spoko_pro: spokoProCourseData,
  softskills: spokoProCourseData,
  spoko_hr: spokoHrCourseData,
  hr_interview_mastery: spokoHrCourseData,
  spoko_reasoning: spokoReasoningCourseData
};

export const HTML_CSS_MODULE_ORDER = [
  'module1',        // Day 1 - HTML Fundamentals
  'module2',        // Day 2 - HTML Advanced
  'html_project',   // HTML Final Project
  'module3',        // Day 3 - Introduction to CSS
  'module4',        // Day 4 - CSS Box Model
  'module5',        // Day 5 - Flex Box
  'module6',        // Day 6 - Modern Layouts
  'module7',        // Day 7 - CSS Units & Pseudo
  'module8',        // Day 8 - Animations & Media
  'bootstrap_day1', // Day 9 - Bootstrap Basics
  'bootstrap_day2', // Day 10 - Bootstrap Grid & Components
  'module9'         // Day 11 - HTML, CSS & Bootstrap Final Project
];

export const HTML_CSS_ASSIGNMENTS_CONFIG = {
  module1: {
    dayTitle: 'Day 1 - HTML Fundamentals',
    assignmentTitle: 'Day 1 Practical Assignment: Personal Semantic Portfolio Webpage',
    tasks: [
      'Create a standard HTML5 document structure with <!DOCTYPE html>, <html>, <head>, and <body>.',
      'Use proper semantic sectioning tags: <header>, <nav>, <main>, <article>, <section>, and <footer>.',
      'Include heading hierarchy (<h1> down to <h3>) and formatted paragraphs with <strong> and <em>.',
      'Create an ordered or unordered list of your skills and projects.',
      'Add hyper-links (<a>) with target="_blank" and embed an image (<img>) with descriptive alt text.'
    ],
    nextModuleId: 'module2',
    nextModuleTitle: 'Day 2 - HTML Advanced'
  },
  module2: {
    dayTitle: 'Day 2 - HTML Advanced',
    assignmentTitle: 'Day 2 Practical Assignment: Interactive Form & Data Table Portal',
    tasks: [
      'Construct a structured HTML table featuring <thead>, <tbody>, <tfoot>, <th>, <tr>, and <td> with colspan/rowspan attributes.',
      'Build a rich contact form utilizing <form>, <label>, <input>, <select>, <textarea>, and <button>.',
      'Incorporate HTML5 input types: email, tel, date, number, range, and color.',
      'Apply form validation attributes: required, minlength, maxlength, pattern, and placeholder.',
      'Embed media elements using <video> or <iframe> with fallback content.'
    ],
    nextModuleId: 'html_project',
    nextModuleTitle: 'HTML Final Project'
  },
  html_project: {
    dayTitle: 'HTML Capstone Project',
    assignmentTitle: 'HTML Capstone Assignment: Multi-Page Business Website Blueprint',
    tasks: [
      'Develop a multi-page HTML website (Home, About, Services, Contact).',
      'Maintain consistent navigation menus across all pages using semantic HTML lists and links.',
      'Embed structured data tables for pricing/services and interactive forms for customer feedback.',
      'Validate HTML5 compliance with zero syntax or unclosed tag errors.'
    ],
    nextModuleId: 'module3',
    nextModuleTitle: 'Day 3 - Introduction to CSS'
  },
  module3: {
    dayTitle: 'Day 3 - Introduction to CSS',
    assignmentTitle: 'Day 3 Practical Assignment: Styled Personal Card & Typography Suite',
    tasks: [
      'Create external, internal, and inline CSS rules to demonstrate cascade priority.',
      'Apply class, ID, element, and attribute CSS selectors to target elements cleanly.',
      'Customize background properties: background-color, background-image, background-size, and gradients.',
      'Format text & typography: font-family, font-size, line-height, text-align, and letter-spacing.',
      'Style custom bullet list images using background-size or ::before pseudo-elements.'
    ],
    nextModuleId: 'module4',
    nextModuleTitle: 'Day 4 - CSS Box Model'
  },
  module4: {
    dayTitle: 'Day 4 - CSS Box Model',
    assignmentTitle: 'Day 4 Practical Assignment: Box Model Layout & Position Overlay',
    tasks: [
      'Configure precise margin, border, padding, and content dimensions using box-sizing: border-box.',
      'Demonstrate position properties: static, relative, absolute, fixed, and sticky.',
      'Utilize z-index layering to position an overlay modal above background content.',
      'Implement overflow properties (scroll, auto, hidden) for long scrollable cards.'
    ],
    nextModuleId: 'module5',
    nextModuleTitle: 'Day 5 - Flex Box'
  },
  module5: {
    dayTitle: 'Day 5 - Flex Box',
    assignmentTitle: 'Day 5 Practical Assignment: Responsive Flexbox Dashboard Navigation & Cards',
    tasks: [
      'Create a flex container using display: flex, flex-direction, and flex-wrap.',
      'Align flex items along main and cross axes using justify-content and align-items.',
      'Apply flex-grow, flex-shrink, and flex-basis to build fluid self-adjusting grid cards.',
      'Design a responsive navbar that switches layout on narrower viewports.'
    ],
    nextModuleId: 'module6',
    nextModuleTitle: 'Day 6 - Modern Layouts'
  },
  module6: {
    dayTitle: 'Day 6 - Modern Layouts',
    assignmentTitle: 'Day 6 Practical Assignment: 2D CSS Grid Layout & Template Areas',
    tasks: [
      'Define a 2D grid using grid-template-columns and grid-template-rows with fr units.',
      'Use minmax() and auto-fit/auto-fill for responsive layouts without explicit media queries.',
      'Position items using grid-column, grid-row, and grid-template-areas.',
      'Add grid gaps and alignment control with gap, justify-items, and align-content.'
    ],
    nextModuleId: 'module7',
    nextModuleTitle: 'Day 7 - CSS Units & Pseudo'
  },
  module7: {
    dayTitle: 'Day 7 - CSS Units & Pseudo',
    assignmentTitle: 'Day 7 Practical Assignment: Modern Typography & Pseudo-Element Styling',
    tasks: [
      'Compare absolute units (px) with relative units (em, rem, %, vw, vh) in responsive typography.',
      'Apply pseudo-classes (:hover, :focus, :nth-child, :first-of-type) for dynamic interactive UI.',
      'Utilize pseudo-elements (::before, ::after) for custom bullet styling, badges, and decorative accents.'
    ],
    nextModuleId: 'module8',
    nextModuleTitle: 'Day 8 - Animations & Media'
  },
  module8: {
    dayTitle: 'Day 8 - Animations & Media',
    assignmentTitle: 'Day 8 Practical Assignment: Interactive Micro-Animations & Media Queries',
    tasks: [
      'Implement smooth CSS transitions (transition: property duration timing-function).',
      'Apply 2D/3D transforms (transform: rotate, scale, translate, skew).',
      'Construct multi-step keyframe animations (@keyframes) for dynamic UI banners.',
      'Write mobile-first media queries (@media) targeting mobile, tablet, and desktop breakpoints.'
    ],
    nextModuleId: 'bootstrap_day1',
    nextModuleTitle: 'Day 9 - Bootstrap Basics'
  },
  bootstrap_day1: {
    dayTitle: 'Day 9 - Bootstrap Basics',
    assignmentTitle: 'Day 9 Practical Assignment: Bootstrap Utility & Component Landing Page',
    tasks: [
      'Include Bootstrap 5 CDN link in your project head.',
      'Utilize Bootstrap containers (.container, .container-fluid) and margin/padding utility classes.',
      'Style buttons (.btn, .btn-primary), badges (.badge), and alerts (.alert).',
      'Format typography using Bootstrap display headings and lead paragraphs.'
    ],
    nextModuleId: 'bootstrap_day2',
    nextModuleTitle: 'Day 10 - Bootstrap Grid & Components'
  },
  bootstrap_day2: {
    dayTitle: 'Day 10 - Bootstrap Grid & Components',
    assignmentTitle: 'Day 10 Practical Assignment: Responsive Bootstrap Portal with Navbar & Cards',
    tasks: [
      'Build a responsive grid using .row and .col-*, .col-md-*, .col-lg-* grid break points.',
      'Create a collapsible Bootstrap Navigation Bar (.navbar, .navbar-expand-lg).',
      'Build product/profile card decks (.card, .card-body, .card-title) and data tables (.table).',
      'Incorporate Bootstrap JavaScript components: Modal dialogs and Carousels.'
    ],
    nextModuleId: 'module9',
    nextModuleTitle: 'Day 11 - Final Capstone'
  },
  module9: {
    dayTitle: 'Day 11 - Final Capstone',
    assignmentTitle: 'Day 11 Capstone Assignment: Production Enterprise Full Portal',
    tasks: [
      'Design a comprehensive full-stack corporate site combining HTML5, CSS Grid/Flexbox, and Bootstrap 5.',
      'Ensure 100% responsiveness across all screen sizes (mobile, tablet, desktop).',
      'Include full form validations, interactive UI components, animations, and accessible semantic markup.',
      'Submit your comprehensive learning reflection and findings in the feedback section below.'
    ],
    nextModuleId: null,
    nextModuleTitle: null
  },
  // 🎓 Certification in Generative AI & Agentic AI (60 Days Course)
  genai_agentic_m1: {
    dayTitle: 'Day 1 — Getting Started with Generative & Agentic AI',
    assignmentTitle: 'Day 1 Practical Assignment: AI Fundamentals & Learning Reflection',
    tasks: [
      'Name 2 everyday AI tools you have used (e.g., ChatGPT, Siri, Google Lens, Netflix suggestions) and explain whether they use Traditional ML, Deep Learning, or Generative AI.',
      'Explain the difference between a normal chatbot (Generative AI) and an Autonomous Agent (Agentic AI) in simple words using an everyday analogy.',
      'Pick one repetitive chore or work task in your daily life and describe how an Agentic AI assistant could handle it for you.',
      'Write down your personal 60-day learning goal for this certification and what you hope to build by the end.'
    ],
    nextModuleId: 'genai_agentic_m2',
    nextModuleTitle: 'Day 2 - LLM Foundations & Tokenomics'
  }
};

export const TALLY_ASSIGNMENTS_CONFIG = {
  tally_prime_module1: {
    dayTitle: 'Day 3 - Intro to Tally, Setup & Company Creation',
    assignmentTitle: 'Day 3 Practical Assignment: Company Setup & 30 Journal Entry Questions',
    tasks: [
      'Q1. Started business with cash ₹2,00,000.',
      'Q2. Opened a bank account in SBI and deposited ₹80,000.',
      'Q3. Purchased shop furniture for cash ₹25,000.',
      'Q4. Purchased goods for cash ₹30,000.',
      'Q5. Purchased goods on credit from Ramesh Traders ₹45,000.',
      'Q6. Sold goods for cash ₹35,000.',
      'Q7. Sold goods to Kavitha on credit ₹28,000.',
      'Q8. Paid office rent by cheque ₹12,000.',
      'Q9. Paid staff salary in cash ₹18,000.',
      'Q10. Bought a computer for office use by bank transfer ₹40,000.',
      'Q11. Withdrew cash from bank for office use ₹15,000.',
      'Q12. Owner withdrew cash from shop for personal use (Drawings) ₹6,000.',
      'Q13. Received cash from Kavitha on account ₹20,000.',
      'Q14. Paid cash to Ramesh Traders on account ₹30,000.',
      'Q15. Paid electricity bill in cash ₹3,200.',
      'Q16. Paid wages to helper in cash ₹2,500.',
      'Q17. Received commission in cash ₹4,500.',
      'Q18. Purchased stationery for office in cash ₹1,800.',
      'Q19. Paid telephone & internet bill via UPI ₹1,500.',
      'Q20. Returned defective goods to Ramesh Traders ₹5,000.',
      'Q21. Kavitha returned damaged goods to us ₹3,000.',
      'Q22. Paid ₹14,500 cash to Suresh in full settlement of ₹15,000 (Discount ₹500).',
      'Q23. Received ₹9,600 by cheque from Mohan in full settlement of ₹10,000 (Discount ₹400).',
      'Q24. Sold old office table for cash ₹4,000.',
      'Q25. Paid advertisement charges by cheque ₹7,500.',
      'Q26. Received bank interest credited by SBI ₹2,200.',
      'Q27. Paid carriage inward on goods purchased in cash ₹1,200.',
      'Q28. Goods worth ₹2,000 taken by owner for personal use.',
      'Q29. Charged depreciation on shop furniture ₹2,500.',
      'Q30. Customer Kumar became insolvent; ₹4,000 written off as Bad Debts.'
    ],
    nextModuleId: 'tally_prime_module2',
    nextModuleTitle: 'Day 4 - Pre-defined & Custom Groups'
  },
  tally_prime_module2: {
    dayTitle: 'Day 4 - Pre-defined & Custom Groups',
    assignmentTitle: 'Day 4 Practical Assignment: 28 Pre-defined Groups & Custom Group Creation',
    tasks: [
      'View all 28 pre-defined groups (15 Primary Groups & 13 Sub-Groups) via Gateway of Tally > Chart of Accounts > List of Masters > Groups.',
      'Create custom Single Groups: Building (Under: Fixed Assets), Office Equipment (Under: Primary -> Nature: Assets), Depreciation (Under: Primary -> Nature: Expenses), and Manufacturing Expenses (Under: Direct Expenses).',
      'Verify the created custom groups in Gateway of Tally > Chart of Accounts > Groups.',
      'Alter a custom group via Gateway of Tally > Alter > Groups and delete a test custom group using Alt + D -> Y.',
      'List 5 Primary Groups and 5 Sub-Groups with their real business examples and uses.'
    ],
    nextModuleId: 'tally_prime_module3',
    nextModuleTitle: 'Day 5 - Ledgers Creation & Classification'
  },
  tally_prime_module3: {
    dayTitle: 'Day 5 - Ledgers Creation & Classification',
    assignmentTitle: 'Day 5 Practical Assignment: 25 Ledgers Creation, Opening Balances & Trial Balance',
    tasks: [
      'Check the 2 pre-defined default ledgers (Cash & Profit and Loss Account) via Gateway of Tally > Chart of Accounts > Ledgers.',
      'Create all 25 Practice Ledgers (Punjab National Bank, State Bank of India, Petty Cash, Opening Stock, Suresh Singh, National Pvt. Ltd., Building Cost, Building Accrued Dep, Office Equipment Cost, Office Equipment Dep, Sales Tax, T.D.S, Shivam Kumar, Sona Enterprise, Education Loan, Bill Receivable, Computer Sales, Software Sales, Parts Sales, Bank Interest, Purchase, Wages, Freight, Salaries, Office Expenses) under their exact Groups.',
      'Add Advertisements, Bank Charges, Building Depreciation, and Office Equipment Accrued Dep, then enter all Opening Balances via Gateway of Tally > Masters > Alter > Ledger (e.g. Punjab National Bank: 35,000 Dr).',
      'Open Gateway of Tally > Display More Reports > Trial Balance, press F5 (Ledger-wise / Group-wise), and verify Debit Total = ₹4,07,500 and Credit Total = ₹4,07,500.'
    ],
    nextModuleId: 'tally_prime_module4',
    nextModuleTitle: 'Day 6 - Accounting Reports & Financial Statements'
  },
  tally_prime_module4: {
    dayTitle: 'Day 6 - Accounting Reports & Financial Statements',
    assignmentTitle: 'Day 6 Assignment: Analyse a Company\'s Basic Financial Reports',
    tasks: [
      'Inspect and audit transactions in the Day Book using F2 / Alt+F2 date range filters.',
      'Generate the Trial Balance from Display More Reports and verify arithmetical balance (Total Debits = Total Credits).',
      'Analyze the Profit & Loss Account to evaluate Gross Profit margin % and Net Profit margin %.',
      'Examine the Balance Sheet to verify the fundamental accounting equation (Capital + Liabilities = Assets).',
      'Generate individual Ledger Reports under Account Books for Customer and Bank accounts.'
    ],
    nextModuleId: 'tally_prime_project1',
    nextModuleTitle: 'Mini Project: Small Trading Business'
  },
  tally_prime_project1: {
    dayTitle: 'Mini Project: Small Trading Business',
    assignmentTitle: 'Mini Project: Complete Startup Trading Business Accounting Cycle',
    tasks: [
      'Create the complete company file for "Alpha Fly Traders" in Tally Prime with Tamil Nadu state settings.',
      'Set up regional customer groups, supplier ledgers, capital, bank, and expense accounts.',
      'Record all 10 startup transactions (Capital introduction, bank deposit, inventory purchases, credit/cash sales, rent).',
      'Generate and audit the Trial Balance and Profit & Loss reports.',
      'Submit the verified Trial Balance total debits and credits with detailed transaction breakdown.'
    ],
    nextModuleId: 'tally_prime_module5',
    nextModuleTitle: 'Day 7 - Complete Accounting Practice'
  },
  tally_prime_module5: {
    dayTitle: 'Day 7 - Complete Accounting Practice',
    assignmentTitle: 'Day 7 Capstone Assignment: 20 Advanced Mixed Transactions & Year-End Adjustments',
    tasks: [
      'Record Purchase & Sales Returns using Debit Note (Alt+F5) and Credit Note (Alt+F6).',
      'Record internal Bank-to-Bank and Petty Cash transfers using Contra (F4).',
      'Record non-cash depreciation and drawings entries in Journal (F7) and Payment (F5).',
      'Execute the 20 mixed practical transactions covering full accounting cycles.',
      'Submit your final Balance Sheet and comprehensive learning reflection for staff evaluation.'
    ],
    nextModuleId: 'tally_prime_module6',
    nextModuleTitle: 'Day 8 — Inventory Basics: Stock Groups & Items'
  },
  tally_prime_module6: {
    dayTitle: 'Day 8 — Inventory Basics: Stock Groups & Items',
    assignmentTitle: 'Day 8 Assignment: Inventory Basics & Master Creation Setup',
    tasks: [
      'Create Simple Units (Pcs, Box, Strip, Kg, Bottle) and Compound Units (1 Box = 10 Strips).',
      'Create hierarchical Stock Groups and parallel Stock Categories.',
      'Configure 10 Stock Items with opening quantities, base units, and purchase rates.',
      'Classify all 10 products into appropriate stock groups and categories.',
      'Verify the inventory balances and valuation in the Stock Summary report.'
    ],
    nextModuleId: 'tally_prime_module7',
    nextModuleTitle: 'Day 9 — Godown & Batch Management'
  },
  tally_prime_module7: {
    dayTitle: 'Day 9 — Godown & Batch Management',
    assignmentTitle: 'Day 9 Assignment: Create a Multi-Location Inventory System',
    tasks: [
      'Enable Godowns, Batches, and Expiry Dates in Company Features (F11).',
      'Set up a multi-location network (Central Warehouse, Town Retail Shop, Cold Storage).',
      'Configure batch-tracked medicines with Manufacturing and Expiry dates.',
      'Record inter-godown transfers using the Stock Journal Voucher (Alt + F7).',
      'Review stock expiry alerts and batch-wise closing balances in Batch Summary.'
    ],
    nextModuleId: 'tally_prime_module8',
    nextModuleTitle: 'Day 10 — Inventory Transactions'
  },
  tally_prime_module8: {
    dayTitle: 'Day 10 — Inventory Transactions',
    assignmentTitle: 'Day 10 Assignment: Complete 20 Inventory Transactions',
    tasks: [
      'Master Item Invoice Mode (Ctrl + H) for Purchases (F9) and Sales (F8).',
      'Record 8 Purchase invoices allocating stock to designated godowns and batches.',
      'Record 8 Sales invoices with automatic stock deduction and profit calculation.',
      'Record Purchase/Sales Returns with Debit Note (Alt+F5) and Credit Note (Alt+F6).',
      'Audit stock movements in the Stock Summary and Movement Analysis reports.'
    ],
    nextModuleId: 'tally_prime_module9',
    nextModuleTitle: 'Day 11 — Inventory Analysis & Stock Summary'
  },
  tally_prime_module9: {
    dayTitle: 'Day 11 — Inventory Analysis & Stock Summary',
    assignmentTitle: 'Day 11 Assignment: Identify 5 Key Inventory Insights',
    tasks: [
      'Navigate and customize the Stock Summary report using F12 configuration.',
      'Analyze Closing Stock valuation across Average Cost, FIFO, and Last Purchase methods.',
      'Categorize stock into Fast-Moving, Slow-Moving, and Dead-Stock lines.',
      'Check stock ageing and movement summaries in Statement of Inventory.',
      'Submit 5 structured inventory insights covering velocity, reorder levels, and profit margins.'
    ],
    nextModuleId: 'tally_prime_project2',
    nextModuleTitle: 'Day 12 — 🟦 Mini Project: Medical Store Inventory'
  },
  tally_prime_project2: {
    dayTitle: 'Day 12 — 🟦 Mini Project: Medical Store Inventory',
    assignmentTitle: 'Mini Project: Health Medical Store Complete Inventory System Submission',
    tasks: [
      'Set up the complete pharmaceutical company "Health Medical Store" in Tally Prime.',
      'Configure 3 specialized storage godowns (Central AC Godown, Cold Storage, Counter Shelf).',
      'Setup 8 medicine stock items with strict batch numbers, manufacturing, and expiry tracking.',
      'Record the complete 10-transaction lifecycle: purchases, cold-chain transfers, and counter sales.',
      'Analyze Stock Summary to identify Low-Stock items, Slow-Moving items, and Expiry risks.'
    ],
    nextModuleId: 'tally_prime_module11',
    nextModuleTitle: 'Day 13 — Purchase & Sales Orders'
  },
  tally_prime_module11: {
    dayTitle: 'Day 13 — Purchase & Sales Orders',
    assignmentTitle: 'Day 13 Assignment: Purchase & Sales Order Processing & Reporting',
    tasks: [
      'Enable Purchase & Sales Order processing in Tally Prime (F11).',
      'Record Purchase Orders (Ctrl+F9) with supplier terms and item specifications.',
      'Record Sales Orders (Ctrl+F8) capturing customer commitments and delivery dates.',
      'Convert a customer requirement into a structured Sales Order with due dates.',
      'Extract and audit Pending Orders backlog reports under Statement of Inventory.'
    ],
    nextModuleId: 'tally_prime_module12',
    nextModuleTitle: 'Day 14 — Delivery & Receipt Notes'
  },
  tally_prime_module12: {
    dayTitle: 'Day 14 — Delivery & Receipt Notes',
    assignmentTitle: 'Day 14 Assignment: Complete 10 Order & Delivery Transactions',
    tasks: [
      'Record Receipt Notes (Alt+F9) with Tracking Numbers against Purchase Orders.',
      'Record Delivery Notes (Alt+F8) with Tracking Numbers against Sales Orders.',
      'Execute the complete 10-transaction order-to-delivery commercial lifecycle.',
      'Handle partial dispatches, rejections, and verify pending backlog balance.',
      'Link tracking numbers into final Purchase (F9) and Sales (F8) tax invoices.'
    ],
    nextModuleId: 'tally_prime_module13',
    nextModuleTitle: 'Day 15 — Debit & Credit Notes'
  },
  tally_prime_module13: {
    dayTitle: 'Day 15 — Debit & Credit Notes',
    assignmentTitle: 'Day 15 Assignment: Debit & Credit Note Operations & Auditing',
    tasks: [
      'Record Purchase Returns to suppliers using Debit Notes (Alt+F5) in Item Invoice mode.',
      'Record Sales Returns from customers using Credit Notes (Alt+F6) in Item Invoice mode.',
      'Record accounting price difference adjustments and volume rebate credit notes.',
      'Identify whether Debit Note or Credit Note applies across 6 return/adjustment scenarios.',
      'Verify updated customer/supplier ledger balances and inventory count.'
    ],
    nextModuleId: 'tally_prime_module14',
    nextModuleTitle: 'Day 16 — Bill of Materials (BoM)'
  },
  tally_prime_module14: {
    dayTitle: 'Day 16 — Bill of Materials (BoM)',
    assignmentTitle: 'Day 16 Assignment: Bill of Materials Setup & Production Run Execution',
    tasks: [
      'Create Raw Material stock items and Finished Goods in Tally Prime.',
      'Configure Bill of Materials (BoM) component recipes inside finished items.',
      'Create and configure a dedicated Manufacturing Journal voucher type.',
      'Prepare a Bill of Materials production plan with component quantities and costs.',
      'Record batch production runs allocating technician wages and factory overheads.'
    ],
    nextModuleId: 'tally_prime_project3',
    nextModuleTitle: 'Day 17 — 🟦 Mini Project 5: Manufacturing Business'
  },
  tally_prime_project3: {
    dayTitle: 'Day 17 — 🟦 Mini Project 5: Manufacturing Business',
    assignmentTitle: 'Mini Project 5: ABC Computer World Complete Submission',
    tasks: [
      'Set up the complete manufacturing enterprise "ABC Computer World" in Tally Prime.',
      'Configure 3 Godowns: Raw Materials Store, Assembly Line, Finished Goods Showroom.',
      'Configure multi-level BoM recipes for "ABC Pro Office PC" and "ABC Apex Gaming Beast".',
      'Record component purchases, inter-godown transfers, and Manufacturing Journal runs.',
      'Record commercial sales, returns, and verify raw material consumption in Stock Summary.'
    ],
    nextModuleId: null,
    nextModuleTitle: null
  },
  // Aliases for alternate module references
  tally_prime_module16: {
    dayTitle: 'Day 8 — Inventory Basics: Stock Groups & Items',
    assignmentTitle: 'Day 8 Assignment: Inventory Basics & Master Creation Setup',
    tasks: [
      'Create Simple Units and Compound Units in Tally Prime.',
      'Configure 10 Stock Items with opening quantities and rates.'
    ],
    nextModuleId: 'tally_prime_module7',
    nextModuleTitle: 'Day 9 — Godown & Batch Management'
  },
  tally_prime_project4: {
    dayTitle: 'Day 12 — 🟦 Mini Project: Medical Store Inventory',
    assignmentTitle: 'Mini Project: Health Medical Store Complete Inventory System Submission',
    tasks: [
      'Set up the complete pharmaceutical company "Health Medical Store" in Tally Prime.'
    ],
    nextModuleId: null,
    nextModuleTitle: null
  }
};

const STORAGE_KEY = 'html_css_assignment_validations_v1';

export function getAssignmentValidations() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (e) {
    return {};
  }
}

export function saveAssignmentValidation(moduleId, record) {
  try {
    const current = getAssignmentValidations();
    const updated = {
      ...current,
      [moduleId]: {
        ...current[moduleId],
        ...record,
        updatedAt: new Date().toISOString()
      }
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('html_css_validation_changed'));
    return updated;
  } catch (e) {
    console.error('Failed to save validation:', e);
    return {};
  }
}

export function getCourseModuleOrder(courseKey, targetModuleId) {
  if (courseKey === 'html_css') {
    return HTML_CSS_MODULE_ORDER;
  }
  let courseModules = COURSE_DATA_MAP[courseKey];
  if ((!courseModules || !Array.isArray(courseModules)) && targetModuleId) {
    // Fallback search across COURSE_DATA_MAP for the course structure containing targetModuleId
    for (const k of Object.keys(COURSE_DATA_MAP)) {
      const list = COURSE_DATA_MAP[k];
      if (Array.isArray(list) && list.some(m => m.id === targetModuleId)) {
        courseModules = list;
        break;
      }
    }
  }
  if (courseModules && Array.isArray(courseModules)) {
    return courseModules.map(m => m.id);
  }
  return [];
}

export function getModuleConfig(courseKey, moduleId) {
  if (courseKey === 'html_css' && HTML_CSS_ASSIGNMENTS_CONFIG[moduleId]) {
    return HTML_CSS_ASSIGNMENTS_CONFIG[moduleId];
  }
  if ((courseKey === 'tally_prime' || courseKey === 'tally') && TALLY_ASSIGNMENTS_CONFIG[moduleId]) {
    return TALLY_ASSIGNMENTS_CONFIG[moduleId];
  }
  const courseModules = COURSE_DATA_MAP[courseKey] || [];
  const modObj = courseModules.find(m => m.id === moduleId);
  const dayTitle = modObj ? modObj.title : 'Day Assignment';
  const assignmentTitle = `${dayTitle} Practical Assignment & Staff Review`;
  
  const order = getCourseModuleOrder(courseKey);
  const idx = order.indexOf(moduleId);
  const nextModId = (idx >= 0 && idx < order.length - 1) ? order[idx + 1] : null;
  const nextModObj = nextModId ? courseModules.find(m => m.id === nextModId) : null;
  const nextModTitle = nextModObj ? nextModObj.title : 'Next Day';

  let tasks = [];
  if (modObj && Array.isArray(modObj.items)) {
    const validTopics = modObj.items.filter(item => 
      !['assignment', 'assessment', 'assignment_work', 'quiz', 'project', 'toc', 'intro'].includes(item.id)
    );
    if (validTopics.length > 0) {
      tasks = validTopics.map((item, i) => `Question ${i + 1}: Implement hands-on exercises and practice practical implementations for "${item.label}".`);
      tasks.push(`Verify code correctness, test edge cases, and inspect execution output.`);
      tasks.push(`Summarize your key takeaways, implementation steps, and challenges faced in the reflection feedback below.`);
    }
  }

  if (tasks.length === 0) {
    tasks = [
      `Review all practical topics, syntax, and examples taught in ${dayTitle}.`,
      `Implement the practical exercises in your development environment and verify execution results.`,
      `Provide your detailed learning reflection and feedback below for staff evaluation.`
    ];
  }

  return {
    dayTitle,
    assignmentTitle,
    tasks,
    nextModuleId: nextModId,
    nextModuleTitle: nextModTitle
  };
}

// Helper to determine if a module or its previous module is unlocked/completed via topics or staff approval
function checkModuleUnlockStatus(courseKey, targetModuleId, prevModuleId, validations, completedLessons = [], taskSubmissions = []) {
  const completedList = Array.isArray(completedLessons) ? completedLessons : [];
  const taskList = Array.isArray(taskSubmissions) ? taskSubmissions : [];
  const valMap = validations || {};

  // 1. If target module itself is already completed or has any completed topics, it is NEVER locked!
  if (completedList.includes(targetModuleId) || completedList.includes(`${courseKey}:${targetModuleId}`)) {
    return true;
  }
  const allCourseModules = COURSE_DATA_MAP[courseKey] || [];
  const targetModuleObj = allCourseModules.find(m => m.id === targetModuleId);
  if (targetModuleObj && Array.isArray(targetModuleObj.items) && targetModuleObj.items.length > 0) {
    const hasAnyTargetTopicCompleted = targetModuleObj.items.some(item => {
      const fullKey = `${courseKey}:${targetModuleId}:${item.id}`;
      const midKey = `${targetModuleId}:${item.id}`;
      return completedList.includes(fullKey) || 
             completedList.includes(midKey) || 
             completedList.includes(item.id) ||
             completedList.some(c => typeof c === 'string' && (c === item.id || c.endsWith(`:${item.id}`)));
    });
    if (hasAnyTargetTopicCompleted) return true;
  }

  // 2. If student has completed ALL topics across the course (100% course completion in staff dashboard)
  const allCourseItems = allCourseModules.flatMap(m => m.items || []);
  if (allCourseItems.length > 0) {
    const totalDone = allCourseItems.filter(item => {
      return completedList.includes(item.id) ||
        completedList.some(c => typeof c === 'string' && (c === item.id || c.endsWith(`:${item.id}`)));
    }).length;
    if (totalDone >= allCourseItems.length) {
      return true; // 100% course completed
    }
  }

  // 3. Check previous module completion
  if (!prevModuleId) return true;

  // 3a. Direct check if prevModuleId is in completedLessons (backend pushes moduleId on staff approval)
  if (completedList.includes(prevModuleId) || completedList.includes(`${courseKey}:${prevModuleId}`)) {
    return true;
  }

  // 3b. Check if prevModuleId has completed topics in completedLessons
  const prevModObj = allCourseModules.find(m => m.id === prevModuleId);
  if (prevModObj && Array.isArray(prevModObj.items) && prevModObj.items.length > 0) {
    const prevDoneCount = prevModObj.items.filter(item => {
      const fullKey = `${courseKey}:${prevModuleId}:${item.id}`;
      const midKey = `${prevModuleId}:${item.id}`;
      return completedList.includes(fullKey) || 
             completedList.includes(midKey) || 
             completedList.includes(item.id) ||
             completedList.some(c => typeof c === 'string' && (c === item.id || c.endsWith(`:${item.id}`)));
    }).length;

    // If student has completed topics in the previous module, it unlocks the next day!
    if (prevDoneCount > 0) {
      return true;
    }
  }

  // 3c. Check staff approval via task submissions
  const prevTask = taskList.find(t => {
    if (!t || !t.moduleId) return false;
    const tMod = String(t.moduleId).trim().toLowerCase();
    const pMod = String(prevModuleId).trim().toLowerCase();
    return tMod === pMod || tMod.endsWith(pMod) || pMod.endsWith(tMod);
  });
  if (prevTask && (prevTask.status === 'Approved' || prevTask.status === 'approved')) {
    return true;
  }

  // 3d. Check staff approval via validations (localStorage fallback)
  const prevVal = valMap[prevModuleId];
  if (prevVal && (prevVal.status === 'approved' || prevVal.status === 'Approved')) {
    return true;
  }

  // Special exemption: module3 (CSS Day 3)
  if (targetModuleId === 'module3') {
    const mod2Task = taskList.find(t => t && t.moduleId && (t.moduleId === 'module2' || t.moduleId === 'html_project'));
    const mod2Val = valMap['module2'] || valMap['html_project'];
    if ((mod2Task && (mod2Task.status === 'Approved' || mod2Task.status === 'approved')) ||
        (mod2Val && (mod2Val.status === 'approved' || mod2Val.status === 'Approved')) ||
        completedList.includes('module2') || completedList.includes('html_project')) {
      return true;
    }
  }

  return false;
}

export function isModuleLocked(courseKeyOrModuleId, targetModuleIdOrValidations, maybeValidations, maybeSession, completedLessons = [], taskSubmissions = []) {
  let courseKey, targetModuleId, validations, session;

  if (typeof targetModuleIdOrValidations === 'string') {
    courseKey = courseKeyOrModuleId;
    targetModuleId = targetModuleIdOrValidations;
    validations = maybeValidations || getAssignmentValidations();
    session = maybeSession;
  } else {
    courseKey = 'html_css';
    targetModuleId = courseKeyOrModuleId;
    validations = targetModuleIdOrValidations || getAssignmentValidations();
    session = maybeValidations;
  }

  // 1. Staff users (Staff / Instructor / Admin) are NEVER locked out!
  const isStaff = (() => {
    if (session) {
      return Boolean(session.role === 'staff' || session.role === 'admin' || session.role === 'instructor');
    }
    try {
      const raw = localStorage.getItem('lms_user_session');
      if (raw) {
        const u = JSON.parse(raw);
        return Boolean(u && (u.role === 'staff' || u.role === 'admin' || u.role === 'instructor'));
      }
    } catch (e) {}
    return false;
  })();

  if (isStaff) return false;

  // 🛡️ Verification Gate: If admission is pending or course not activated, lock paid course modules
  if (courseKey !== 'induction') {
    const isUnverifiedStudent = (() => {
      if (session && session.role === 'student') {
        return session.isCourseActivated === false || session.admissionStatus === 'Pending';
      }
      try {
        const raw = localStorage.getItem('lms_user_session');
        if (raw) {
          const u = JSON.parse(raw);
          return u && u.role === 'student' && (u.isCourseActivated === false || u.admissionStatus === 'Pending');
        }
      } catch (e) {}
      return false;
    })();

    if (isUnverifiedStudent) return true;
  }

  if (courseKey === 'spoko_hr' || courseKey === 'hr_interview_mastery' || courseKey === 'spoko_reasoning') return false;

  // 2. Student locking rules:
  const order = getCourseModuleOrder(courseKey, targetModuleId);
  const index = order.indexOf(targetModuleId);
  
  // First module of any course is never locked for students
  if (index <= 0) return false;

  // Before Tally – Accounting Fundamentals modules, Tally Prime Day 1 & GenAI/Agentic Induction stay freely accessible
  if (targetModuleId && (targetModuleId.startsWith('before_tally_') || targetModuleId === 'tally_prime_module1' || targetModuleId === 'genai_agentic_induction')) {
    return false;
  }

  // If index is 1 and target module is Day 1 (e.g. react_module1 after react_js_essentials), it is open by default!
  const targetModuleObj = (COURSE_DATA_MAP[courseKey] || []).find(m => m.id === targetModuleId);
  if (index <= 1 && targetModuleObj) {
    const titleLower = (targetModuleObj.title || '').toLowerCase();
    if (titleLower.includes('day 1') || targetModuleId.endsWith('day1') || targetModuleId.endsWith('module1')) {
      return false;
    }
  }

  const prevModuleId = order[index - 1];
  const isUnlocked = checkModuleUnlockStatus(courseKey, targetModuleId, prevModuleId, validations, completedLessons, taskSubmissions);
  return !isUnlocked;
}

export function getLockReason(courseKeyOrModuleId, targetModuleIdOrValidations, maybeValidations, maybeSession, completedLessons = [], taskSubmissions = []) {
  let courseKey, targetModuleId, validations, session;

  if (typeof targetModuleIdOrValidations === 'string') {
    courseKey = courseKeyOrModuleId;
    targetModuleId = targetModuleIdOrValidations;
    validations = maybeValidations || getAssignmentValidations();
    session = maybeSession;
  } else {
    courseKey = 'html_css';
    targetModuleId = courseKeyOrModuleId;
    validations = targetModuleIdOrValidations || getAssignmentValidations();
    session = maybeValidations;
  }

  // Staff users are never locked
  const isStaff = (() => {
    if (session) {
      return Boolean(session.role === 'staff' || session.role === 'admin' || session.role === 'instructor');
    }
    try {
      const raw = localStorage.getItem('lms_user_session');
      if (raw) {
        const u = JSON.parse(raw);
        return Boolean(u && (u.role === 'staff' || u.role === 'admin' || u.role === 'instructor'));
      }
    } catch (e) {}
    return false;
  })();

  if (isStaff) return null;

  // 🛡️ Verification Gate
  if (courseKey !== 'induction') {
    const isUnverifiedStudent = (() => {
      if (session && session.role === 'student') {
        return session.isCourseActivated === false || session.admissionStatus === 'Pending';
      }
      try {
        const raw = localStorage.getItem('lms_user_session');
        if (raw) {
          const u = JSON.parse(raw);
          return u && u.role === 'student' && (u.isCourseActivated === false || u.admissionStatus === 'Pending');
        }
      } catch (e) {}
      return false;
    })();

    if (isUnverifiedStudent) {
      return {
        prevModuleId: null,
        prevTitle: 'Admission Verification',
        reason: 'Admission Verification Pending',
        detail: 'Course lessons are restricted until your admission form, fee payment, joining date, and ID card are verified and approved by the institute administration.'
      };
    }
  }

  const order = getCourseModuleOrder(courseKey, targetModuleId);
  const index = order.indexOf(targetModuleId);
  if (index <= 0) return null;

  if (targetModuleId && (targetModuleId.startsWith('before_tally_') || targetModuleId === 'tally_prime_module1' || targetModuleId === 'genai_agentic_induction')) {
    return null;
  }

  const targetModuleObj = (COURSE_DATA_MAP[courseKey] || []).find(m => m.id === targetModuleId);
  if (index <= 1 && targetModuleObj) {
    const titleLower = (targetModuleObj.title || '').toLowerCase();
    if (titleLower.includes('day 1') || targetModuleId.endsWith('day1') || targetModuleId.endsWith('module1')) {
      return null;
    }
  }

  const prevModuleId = order[index - 1];
  const config = getModuleConfig(courseKey, prevModuleId);

  // Check if unlocked via topics, staff approval, or prior completion
  const isUnlocked = checkModuleUnlockStatus(courseKey, targetModuleId, prevModuleId, validations, completedLessons, taskSubmissions);
  if (isUnlocked) return null;

  // Check if student submitted but pending staff evaluation
  const isPending = (prevValidation && (prevValidation.status === 'pending' || prevValidation.status === 'Submitted')) || 
                    (prevTask && (prevTask.status === 'Pending' || prevTask.status === 'Submitted'));

  const isRejected = (prevValidation && (prevValidation.status === 'rejected' || prevValidation.status === 'Rejected')) || 
                     (prevTask && (prevTask.status === 'Rejected' || prevTask.status === 'rejected'));

  if (isPending) {
    return {
      prevModuleId,
      prevTitle: config.dayTitle || 'Previous Day',
      reason: 'Pending Staff Review & Approval',
      detail: `Your submission for ${config.dayTitle || 'previous day'} has been received! Please wait for staff evaluation and approval to unlock this day.`
    };
  }

  if (isRejected) {
    return {
      prevModuleId,
      prevTitle: config.dayTitle || 'Previous Day',
      reason: 'Revision Requested by Staff',
      detail: `Staff requested changes on your ${config.dayTitle || 'previous day'} assignment. Please update and resubmit your assignment for staff approval.`
    };
  }

  return {
    prevModuleId,
    prevTitle: config.dayTitle || 'Previous Day',
    reason: 'Staff Approval Required',
    detail: `You must submit the ${config.dayTitle || 'previous day'} assignment/reflection and receive Staff Approval before unlocking this day.`
  };
}
