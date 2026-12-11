// Detailed 41-day course database for the Complete Accounting Practice course
import gstSetupGuideImg from '../../assets/tally_day24_gst_setup_guide.jpg';
import gstWorkflowImg from '../../assets/tally_day24_gst_workflow.jpg';
import gstStep1Img from '../../assets/tally_day24_gst_step1_enable.jpg';
import gstStep2Img from '../../assets/tally_day24_gst_step2_ledgers.jpg';
import gstStep3Img from '../../assets/tally_day24_gst_step3_items.jpg';
import gstStep4Img from '../../assets/tally_day24_gst_step4_parties.jpg';
import gstStep5Img from '../../assets/tally_day25_gst_step5_purchase.jpg';
import gstStep6Img from '../../assets/tally_day25_gst_step6_sales.jpg';
import gstStep7Img from '../../assets/tally_day25_gst_step7_reports.jpg';
import gstStep8Img from '../../assets/tally_day25_gst_step8_returns.jpg';

export const tallyDaysData = {
  day1: {
    title: "Intro to Tally & History, Setup & Company Creation",
    objectives: [
      "Explore Tally Prime & Tally History (1986 Peutronics to TallyPrime).",
      "Quick-recap Accounting Fundamentals (Double Entry, Golden Rules & DEA/LIC).",
      "Download & setup Tally Prime in free Educational Mode with key shortcuts.",
      "Create and configure a Company profile step-by-step in Tally Prime."
    ],
    explanation: `Get hands-on with Tally Prime: learn how Tally evolved since 1986, core accounting rules, installing TallyPrime, and creating your first Company.`,
    explanationSections: [
      {
        type: 'timeline',
        title: '1. Intro to Tally Prime & Tally History (1986 → Present)',
        color: '#059669',
        summary: 'Tally Prime is India’s #1 business accounting, GST, inventory & payroll software — built around codeless, keyboard-fast voucher entry and real-time reports.',
        highlights: [
          { label: 'Founders (1986)', value: 'Shyam Sunder & Bharat Goenka' },
          { label: 'Headquarters', value: 'Tally Solutions, Bengaluru' },
          { label: 'Big Breakthrough', value: 'Codeless Accounting (no account codes!)' }
        ],
        milestones: [
          { year: '1986', name: 'Peutronics Financial Accountant', desc: 'Created to manage the Goenka family’s textile business books.' },
          { year: '1988', name: 'Tally 3.0 & 4.0 (DOS)', desc: 'Renamed to Tally; pioneered famous codeless accounting.' },
          { year: '1999', name: 'Tally 5.4 & 6.3 (Windows)', desc: 'Added graphical Windows UI, invoice printing & VAT compliance.' },
          { year: '2009–17', name: 'Tally.ERP 9 + GST', desc: 'Added Payroll, TDS, Remote Access & full Indian GST billing (2017).' },
          { year: '2020+', name: 'TallyPrime', desc: 'Redesigned UI with Go To (Alt+G), Alt+K Company menu & e-Invoicing.' }
        ]
      },
      {
        type: 'rules_visual',
        title: '2. Accounting Fundamentals Recap (Tally Ready)',
        color: '#8b5cf6',
        corePill: 'Bookkeeping writes daily bills → Accounting finds Profit & Balance | Every entry has equal Debit (Dr.) = Credit (Cr.)',
        goldenRules: [
          { type: 'Personal A/c', who: 'People, Customers, Suppliers, Banks', dr: 'Debit the Receiver', cr: 'Credit the Giver', color: '#2563eb' },
          { type: 'Real A/c', who: 'Cash, Furniture, Equipment', dr: 'Debit What Comes In', cr: 'Credit What Goes Out', color: '#059669' },
          { type: 'Nominal A/c', who: 'Rent, Salary, Sales, Purchases', dr: 'Debit Expenses & Losses', cr: 'Credit Incomes & Gains', color: '#7c3aed' }
        ],
        modernRules: [
          { label: 'DEA Increases (+)', items: 'Drawings, Expenses, Assets (Cash, Bank)', rule: 'DEBIT (Dr.)', bg: '#eff6ff', border: '#bfdbfe', text: '#1d4ed8' },
          { label: 'LIC Increases (+)', items: 'Liabilities (Loans), Income (Sales), Capital', rule: 'CREDIT (Cr.)', bg: '#ecfdf5', border: '#a7f3d0', text: '#047857' }
        ]
      },
      {
        type: 'setup_steps',
        title: '3. How to Download, Setup TallyPrime & Key Shortcuts',
        color: '#f59e0b',
        steps: [
          { num: '1', title: 'Download Setup', desc: 'Visit www.tallysolutions.com → click Download → get TallyPrime setup.exe.' },
          { num: '2', title: 'Run Installer', desc: 'Open setup.exe → verify install path (C:\\Program Files\\TallyPrime) → click Install.' },
          { num: '3', title: 'Educational Mode', desc: 'Launch TallyPrime → click "T: Continue in Educational Mode" (100% free practice).' },
          { num: '4', title: 'Allowed Practice Dates', desc: 'Educational Mode allows voucher dates 1st, 2nd & 31st of any month!' }
        ],
        shortcuts: [
          { keys: 'Alt + K', label: 'Company Menu (Create / Alter / Shut)' },
          { keys: 'F11', label: 'Company Features (Accounts / Inventory / GST)' },
          { keys: 'F12', label: 'Screen Configure' },
          { keys: 'Ctrl + A', label: 'Save & Accept Instantly' },
          { keys: 'Esc', label: 'Go Back' }
        ]
      },
      {
        type: 'company_screen',
        title: '4. Interactive Look: Creating a Company in TallyPrime',
        color: '#ec4899',
        screenFields: [
          { label: 'Company Data Path', value: 'C:\\Users\\Public\\TallyPrime\\Data' },
          { label: 'Company Name', value: 'Alpha Fly Computer Education', highlight: true },
          { label: 'Mailing Name', value: 'Alpha Fly Computer Education' },
          { label: 'Address', value: '12, Periyakulam Road, Theni' },
          { label: 'State', value: 'Tamil Nadu (Sets CGST + SGST)', highlight: true },
          { label: 'Country', value: 'India' },
          { label: 'Financial Year Begins', value: '01-Apr-2026' },
          { label: 'Base Currency Symbol', value: '₹  (INR)' }
        ],
        featuresList: [
          { name: 'Maintain Accounts', value: 'Yes', tip: 'Enables ledgers, vouchers, P&L & Balance Sheet' },
          { name: 'Maintain Inventory', value: 'Yes', tip: 'Needed for Trading / Stock items (set No for pure Service)' },
          { name: 'Enable GST', value: 'Yes', tip: 'Required for GST billing (33-Tamil Nadu GSTIN)' }
        ],
        manageTips: [
          'Press Ctrl + A to save Company Creation immediately.',
          'Press Alt + K → Alter to edit address, phone, or financial year anytime.',
          'Press F3 to switch between companies or Alt + K → Shut to close one.'
        ]
      }
    ],
    demonstration: `Step-by-Step Practice — Setup & Create Your First Company:
1. Launch Tally Prime → choose "T: Continue in Educational Mode".
2. Press Alt + K → select "Create" (Company Creation screen opens).
3. Company Name: Alpha Fly Computer Education
4. Address: Theni, Tamil Nadu | State: Tamil Nadu | Country: India
5. Financial year begins from: 01-Apr-2026 | Books beginning from: 01-Apr-2026
6. Press Ctrl + A to Save Company.
7. In the F11 Company Features screen that opens:
   - Maintain Accounts: Yes
   - Maintain Inventory: Yes (since Alpha Fly Computer Education is a Trading + Service shop)
   - Press Ctrl + A to save features → You land on Gateway of Tally!
8. Practice Alt + K → Alter (to edit details), Alt + K → Shut (to close company), and F3 (to switch company).`,
    realWorldExample: `A new entrepreneur in Theni opens "Alpha Fly Computer Education" as a computer sales and service center. During Company Creation in Tally Prime, choosing State = "Tamil Nadu" ensures local sales automatically split GST into 9% CGST + 9% SGST, while enabling Inventory lets Tally track laptop stock alongside service income.`,
    handsOnTask: "Install Tally Prime in Educational Mode, create a company named 'Alpha Fly Computer Education' (State: Tamil Nadu, FY: 01-Apr-2026), enable Maintain Accounts + Inventory in F11 Features, and solve all 30 Journal Entry Assignment Questions below.",
    journalQuestions: [
      {
        "date": "01-Apr",
        "q": "Started business with cash ₹2,00,000.",
        "drLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹2,00,000"
          }
        ],
        "crLines": [
          {
            "acc": "Capital A/c",
            "amt": "₹2,00,000"
          }
        ],
        "narration": "(Being business commenced with cash)"
      },
      {
        "date": "02-Apr",
        "q": "Opened a bank account in SBI and deposited ₹80,000.",
        "drLines": [
          {
            "acc": "SBI Bank A/c",
            "amt": "₹80,000"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹80,000"
          }
        ],
        "narration": "(Being cash deposited into SBI Bank)"
      },
      {
        "date": "03-Apr",
        "q": "Purchased shop furniture for cash ₹25,000.",
        "drLines": [
          {
            "acc": "Furniture A/c",
            "amt": "₹25,000"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹25,000"
          }
        ],
        "narration": "(Being shop furniture bought for cash)"
      },
      {
        "date": "04-Apr",
        "q": "Purchased goods for cash ₹30,000.",
        "drLines": [
          {
            "acc": "Purchases A/c",
            "amt": "₹30,000"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹30,000"
          }
        ],
        "narration": "(Being goods purchased for cash)"
      },
      {
        "date": "05-Apr",
        "q": "Purchased goods on credit from Ramesh Traders ₹45,000.",
        "drLines": [
          {
            "acc": "Purchases A/c",
            "amt": "₹45,000"
          }
        ],
        "crLines": [
          {
            "acc": "Ramesh Traders A/c",
            "amt": "₹45,000"
          }
        ],
        "narration": "(Being credit purchase of goods from Ramesh Traders)"
      },
      {
        "date": "06-Apr",
        "q": "Sold goods for cash ₹35,000.",
        "drLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹35,000"
          }
        ],
        "crLines": [
          {
            "acc": "Sales A/c",
            "amt": "₹35,000"
          }
        ],
        "narration": "(Being goods sold for cash)"
      },
      {
        "date": "07-Apr",
        "q": "Sold goods to Kavitha on credit ₹28,000.",
        "drLines": [
          {
            "acc": "Kavitha A/c",
            "amt": "₹28,000"
          }
        ],
        "crLines": [
          {
            "acc": "Sales A/c",
            "amt": "₹28,000"
          }
        ],
        "narration": "(Being credit sale of goods to Kavitha)"
      },
      {
        "date": "08-Apr",
        "q": "Paid office rent by cheque ₹12,000.",
        "drLines": [
          {
            "acc": "Rent A/c",
            "amt": "₹12,000"
          }
        ],
        "crLines": [
          {
            "acc": "Bank A/c",
            "amt": "₹12,000"
          }
        ],
        "narration": "(Being office rent paid by cheque)"
      },
      {
        "date": "09-Apr",
        "q": "Paid staff salary in cash ₹18,000.",
        "drLines": [
          {
            "acc": "Salary A/c",
            "amt": "₹18,000"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹18,000"
          }
        ],
        "narration": "(Being staff salary paid in cash)"
      },
      {
        "date": "10-Apr",
        "q": "Bought a computer for office use by bank transfer ₹40,000.",
        "drLines": [
          {
            "acc": "Computer / Office Equipment A/c",
            "amt": "₹40,000"
          }
        ],
        "crLines": [
          {
            "acc": "Bank A/c",
            "amt": "₹40,000"
          }
        ],
        "narration": "(Being office computer purchased via bank)"
      },
      {
        "date": "11-Apr",
        "q": "Withdrew cash from bank for office use ₹15,000.",
        "drLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹15,000"
          }
        ],
        "crLines": [
          {
            "acc": "Bank A/c",
            "amt": "₹15,000"
          }
        ],
        "narration": "(Being cash withdrawn from bank for office use)"
      },
      {
        "date": "12-Apr",
        "q": "Owner withdrew cash from shop for personal use ₹6,000.",
        "drLines": [
          {
            "acc": "Drawings A/c",
            "amt": "₹6,000"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹6,000"
          }
        ],
        "narration": "(Being cash withdrawn for personal use)"
      },
      {
        "date": "13-Apr",
        "q": "Received cash from Kavitha on account ₹20,000.",
        "drLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹20,000"
          }
        ],
        "crLines": [
          {
            "acc": "Kavitha A/c",
            "amt": "₹20,000"
          }
        ],
        "narration": "(Being cash received from Kavitha)"
      },
      {
        "date": "14-Apr",
        "q": "Paid cash to Ramesh Traders on account ₹30,000.",
        "drLines": [
          {
            "acc": "Ramesh Traders A/c",
            "amt": "₹30,000"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹30,000"
          }
        ],
        "narration": "(Being cash paid to Ramesh Traders)"
      },
      {
        "date": "15-Apr",
        "q": "Paid electricity bill in cash ₹3,200.",
        "drLines": [
          {
            "acc": "Electricity Charges A/c",
            "amt": "₹3,200"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹3,200"
          }
        ],
        "narration": "(Being electricity bill paid in cash)"
      },
      {
        "date": "16-Apr",
        "q": "Paid wages to helper in cash ₹2,500.",
        "drLines": [
          {
            "acc": "Wages A/c",
            "amt": "₹2,500"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹2,500"
          }
        ],
        "narration": "(Being wages paid in cash)"
      },
      {
        "date": "17-Apr",
        "q": "Received commission in cash ₹4,500.",
        "drLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹4,500"
          }
        ],
        "crLines": [
          {
            "acc": "Commission Received A/c",
            "amt": "₹4,500"
          }
        ],
        "narration": "(Being commission received in cash)"
      },
      {
        "date": "18-Apr",
        "q": "Purchased stationery for office in cash ₹1,800.",
        "drLines": [
          {
            "acc": "Printing & Stationery A/c",
            "amt": "₹1,800"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹1,800"
          }
        ],
        "narration": "(Being office stationery purchased for cash)"
      },
      {
        "date": "19-Apr",
        "q": "Paid telephone and internet bill via UPI ₹1,500.",
        "drLines": [
          {
            "acc": "Telephone & Internet A/c",
            "amt": "₹1,500"
          }
        ],
        "crLines": [
          {
            "acc": "Bank A/c",
            "amt": "₹1,500"
          }
        ],
        "narration": "(Being telephone/internet bill paid via UPI)"
      },
      {
        "date": "20-Apr",
        "q": "Returned defective goods to Ramesh Traders ₹5,000.",
        "drLines": [
          {
            "acc": "Ramesh Traders A/c",
            "amt": "₹5,000"
          }
        ],
        "crLines": [
          {
            "acc": "Purchase Returns A/c",
            "amt": "₹5,000"
          }
        ],
        "narration": "(Being goods returned to Ramesh Traders)"
      },
      {
        "date": "21-Apr",
        "q": "Kavitha returned damaged goods to us ₹3,000.",
        "drLines": [
          {
            "acc": "Sales Returns A/c",
            "amt": "₹3,000"
          }
        ],
        "crLines": [
          {
            "acc": "Kavitha A/c",
            "amt": "₹3,000"
          }
        ],
        "narration": "(Being goods returned by Kavitha)"
      },
      {
        "date": "22-Apr",
        "q": "Paid ₹14,500 cash to Suresh in full settlement of ₹15,000 (Discount ₹500).",
        "drLines": [
          {
            "acc": "Suresh A/c",
            "amt": "₹15,000"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹14,500"
          },
          {
            "acc": "Discount Received A/c",
            "amt": "₹500"
          }
        ],
        "narration": "(Being cash paid to Suresh & discount received)"
      },
      {
        "date": "23-Apr",
        "q": "Received ₹9,600 by cheque from Mohan in full settlement of ₹10,000 (Discount ₹400).",
        "drLines": [
          {
            "acc": "Bank A/c",
            "amt": "₹9,600"
          },
          {
            "acc": "Discount Allowed A/c",
            "amt": "₹400"
          }
        ],
        "crLines": [
          {
            "acc": "Mohan A/c",
            "amt": "₹10,000"
          }
        ],
        "narration": "(Being cheque received from Mohan & discount allowed)"
      },
      {
        "date": "24-Apr",
        "q": "Sold old office table for cash ₹4,000.",
        "drLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹4,000"
          }
        ],
        "crLines": [
          {
            "acc": "Furniture A/c",
            "amt": "₹4,000"
          }
        ],
        "narration": "(Being old office table sold for cash)"
      },
      {
        "date": "25-Apr",
        "q": "Paid advertisement charges by cheque ₹7,500.",
        "drLines": [
          {
            "acc": "Advertisement A/c",
            "amt": "₹7,500"
          }
        ],
        "crLines": [
          {
            "acc": "Bank A/c",
            "amt": "₹7,500"
          }
        ],
        "narration": "(Being advertisement expense paid by cheque)"
      },
      {
        "date": "26-Apr",
        "q": "Received bank interest credited by SBI ₹2,200.",
        "drLines": [
          {
            "acc": "Bank A/c",
            "amt": "₹2,200"
          }
        ],
        "crLines": [
          {
            "acc": "Interest Received A/c",
            "amt": "₹2,200"
          }
        ],
        "narration": "(Being interest credited by bank)"
      },
      {
        "date": "27-Apr",
        "q": "Paid carriage inward on goods purchased in cash ₹1,200.",
        "drLines": [
          {
            "acc": "Carriage Inward A/c",
            "amt": "₹1,200"
          }
        ],
        "crLines": [
          {
            "acc": "Cash A/c",
            "amt": "₹1,200"
          }
        ],
        "narration": "(Being carriage inward paid in cash)"
      },
      {
        "date": "28-Apr",
        "q": "Goods worth ₹2,000 taken by owner for personal use.",
        "drLines": [
          {
            "acc": "Drawings A/c",
            "amt": "₹2,000"
          }
        ],
        "crLines": [
          {
            "acc": "Purchases A/c",
            "amt": "₹2,000"
          }
        ],
        "narration": "(Being goods taken by proprietor for personal use)"
      },
      {
        "date": "29-Apr",
        "q": "Charged depreciation on shop furniture ₹2,500.",
        "drLines": [
          {
            "acc": "Depreciation A/c",
            "amt": "₹2,500"
          }
        ],
        "crLines": [
          {
            "acc": "Furniture A/c",
            "amt": "₹2,500"
          }
        ],
        "narration": "(Being depreciation charged on furniture)"
      },
      {
        "date": "30-Apr",
        "q": "Customer Kumar became insolvent; ₹4,000 written off as Bad Debts.",
        "drLines": [
          {
            "acc": "Bad Debts A/c",
            "amt": "₹4,000"
          }
        ],
        "crLines": [
          {
            "acc": "Kumar A/c",
            "amt": "₹4,000"
          }
        ],
        "narration": "(Being irrecoverable amount written off as bad debts)"
      }
    ],
    assignment: `Complete the Company Creation setup in Tally Prime AND write the Journal Entries (Date, Debit A/c Dr., Credit A/c, Amount ₹ & Narration) for all 30 business transactions listed in the Tally Practical worksheet.`,
    quiz: [
      {
        q: "In which year was Tally originally started as 'Peutronics Financial Accountant' by Shyam Sunder & Bharat Goenka?",
        opts: ["1975", "1986", "2005", "2017"],
        ans: 1,
        exp: "Tally began in 1986 in Bengaluru as Peutronics Financial Accountant before being renamed Tally."
      },
      {
        q: "Which shortcut opens Company Features (to enable GST, Accounts, or Inventory) in Tally Prime?",
        opts: ["Alt + F4", "F11", "Ctrl + Q", "Alt + D"],
        ans: 1,
        exp: "F11 opens Company Features where you toggle Accounting, Inventory, and GST settings for your company."
      },
      {
        q: "Which State setting during Company Creation determines whether CGST+SGST or IGST applies in Tamil Nadu?",
        opts: ["Selecting India only", "Setting State = Tamil Nadu", "Setting Currency = USD", "Enabling Payroll"],
        ans: 1,
        exp: "Setting the accurate State (e.g., Tamil Nadu) lets Tally Prime determine intra-state (CGST + SGST) vs inter-state (IGST) taxes."
      },
      {
        q: "Which dates can be used for voucher entries in Tally Prime's free Educational Mode?",
        opts: ["Any day of the month", "1st, 2nd, and 31st of any month", "Only the 1st of every month", "Weekends only"],
        ans: 1,
        exp: "Tally Prime Educational Mode lets students practice all features free using the 1st, 2nd, and 31st of any month."
      },
      {
        q: "What is the shortcut key to accept and save any company, ledger, or voucher screen in Tally Prime?",
        opts: ["Ctrl + S", "Ctrl + A", "Alt + C", "F11"],
        ans: 1,
        exp: "Ctrl + A is the universal shortcut in Tally Prime to accept and save any screen instantly."
      }
    ],
    reflection: [
      "I know Tally's history from 1986 Peutronics to TallyPrime.",
      "I know the Double Entry, Golden Rules, and DEA/LIC rules.",
      "I downloaded Tally Prime and launched it in Educational Mode.",
      "I created and saved a Company profile with State and F11 Features in Tally Prime."
    ]
  },
  day2: {
    title: "Groups in Tally Prime (28 Pre-defined & Custom Groups)",
    objectives: [
      "Understand what a Group is in Tally Prime and how it classifies Assets, Liabilities, Income & Expenses.",
      "Master all 28 pre-defined Groups (15 Primary Groups + 13 Sub-Groups) with examples and uses.",
      "Create custom Single Groups (Building, Office Equipment, Depreciation, Manufacturing Expenses).",
      "Check, Alter, and Delete custom groups (Alt + D) cleanly without touching default groups."
    ],
    explanation: `A Group is a collection of similar ledger accounts categorized under a common head to organize financial data systematically for Balance Sheet and Profit & Loss reporting.`,
    explanationSections: [
      {
        type: 'tally_path_cards',
        title: '1. What is a Group & How to Navigate Groups in Tally Prime',
        color: '#059669',
        summary: 'Group is a collection of similar ledger accounts categorized under a common head. In Tally Prime, groups help classify accounts under Assets, Liabilities, Income, and Expenses for easy reporting.',
        cards: [
          {
            heading: 'View 28 Pre-Defined Groups',
            path: 'Gateway of Tally > Chart of Accounts > List of Masters > Groups',
            desc: 'Tally Prime includes 28 predefined groups by default: 15 Primary Groups (P) and 13 Sub-Groups.',
            accent: '#059669'
          },
          {
            heading: 'Create Single Group',
            path: 'Gateway of Tally > Masters > Create > Accounting Masters > Group > Enter',
            desc: 'Enter the Group Name, then pick the parent group in "Under" (e.g. Manufacturing Expenses under Direct Expenses).',
            accent: '#2563eb'
          },
          {
            heading: 'Check / Alter / Delete Groups',
            path: 'Gateway of Tally > Alter > Groups > Select Group > Enter (Alt + D to Delete)',
            desc: 'Modify any group details and save. Press Alt + D in Alteration screen and press Y to delete custom groups (default groups cannot be deleted).',
            accent: '#7c3aed'
          }
        ]
      },
      {
        type: 'groups_catalog',
        title: '2. Complete Reference: 28 Pre-Defined Groups in Tally Prime (15 Primary + 13 Sub-Groups)',
        path: 'Gateway of Tally > Chart of Accounts > List of Masters > Groups',
        color: '#0ea5e9',
        summary: 'Use the filter buttons to switch between All (28), 15 Primary Groups, and 13 Sub-Groups. (Note: Work-in-Progress can also be added as a Subgroup of Stock-in-Hand for half-finished goods.)',
        groups: [
          {
            "name": "Branch / Divisions",
            "kind": "Primary",
            "under": "Primary",
            "example": "Mumbai Branch, Delhi Office",
            "use": "Tracks financials of different locations."
          },
          {
            "name": "Capital Account",
            "kind": "Primary",
            "under": "Primary",
            "example": "Owner’s Capital, Partner’s Capital",
            "use": "Records owner’s investment in the business."
          },
          {
            "name": "Reserves & Surplus",
            "kind": "Sub-Group",
            "under": "Capital Account",
            "example": "General Reserve, Retained Earnings",
            "use": "Profits retained in the business."
          },
          {
            "name": "Current Assets",
            "kind": "Primary",
            "under": "Primary",
            "example": "Cash, Bank Balance, Bill Receivable",
            "use": "Short-term assets like cash, inventory, and receivables."
          },
          {
            "name": "Bank Accounts",
            "kind": "Sub-Group",
            "under": "Current Assets",
            "example": "Savings Account, Current Account (PNB, SBI)",
            "use": "Records bank transactions."
          },
          {
            "name": "Cash-in-Hand",
            "kind": "Sub-Group",
            "under": "Current Assets",
            "example": "Petty Cash, Main Cash",
            "use": "Tracks physical cash on hand."
          },
          {
            "name": "Deposits (Asset)",
            "kind": "Sub-Group",
            "under": "Current Assets",
            "example": "Fixed Deposit, Security Deposit",
            "use": "Money kept in deposits."
          },
          {
            "name": "Loans & Advances (Asset)",
            "kind": "Sub-Group",
            "under": "Current Assets",
            "example": "Advance to Employees, Loans Given",
            "use": "Money given as loans or advances."
          },
          {
            "name": "Stock-in-Hand",
            "kind": "Sub-Group",
            "under": "Current Assets",
            "example": "Raw Materials, Finished Goods, Work-in-Progress",
            "use": "Value of goods available (includes Work-in-Progress for half-finished items)."
          },
          {
            "name": "Sundry Debtors",
            "kind": "Sub-Group",
            "under": "Current Assets",
            "example": "Customer A, Suresh Singh, National Pvt. Ltd.",
            "use": "Amount receivable from customers."
          },
          {
            "name": "Current Liabilities",
            "kind": "Primary",
            "under": "Primary",
            "example": "Outstanding Expenses, Taxes Payable",
            "use": "Short-term liabilities payable soon."
          },
          {
            "name": "Duties & Taxes",
            "kind": "Sub-Group",
            "under": "Current Liabilities",
            "example": "GST Payable, Sales Tax, T.D.S, Income Tax Payable",
            "use": "Tracks tax liabilities."
          },
          {
            "name": "Provisions",
            "kind": "Sub-Group",
            "under": "Current Liabilities",
            "example": "Provision for Bad Debts",
            "use": "Estimated expenses set aside."
          },
          {
            "name": "Sundry Creditors",
            "kind": "Sub-Group",
            "under": "Current Liabilities",
            "example": "Supplier A, Shivam Kumar, Sona Enterprise",
            "use": "Amount payable to suppliers."
          },
          {
            "name": "Direct Expenses",
            "kind": "Primary",
            "under": "Primary",
            "example": "Manufacturing Wages, Freight",
            "use": "Costs directly linked to production or purchases."
          },
          {
            "name": "Direct Incomes",
            "kind": "Primary",
            "under": "Primary",
            "example": "Commission Earned, Core Operations Income",
            "use": "Income from main business operations."
          },
          {
            "name": "Fixed Assets",
            "kind": "Primary",
            "under": "Primary",
            "example": "Land, Building, Machinery, Office Equipment",
            "use": "Long-term assets used in business."
          },
          {
            "name": "Indirect Expenses",
            "kind": "Primary",
            "under": "Primary",
            "example": "Rent, Salaries, Office Expenses, Advertisements",
            "use": "Business expenses not directly tied to production."
          },
          {
            "name": "Indirect Incomes",
            "kind": "Primary",
            "under": "Primary",
            "example": "Bank Interest Received, Rent Income",
            "use": "Non-core business income."
          },
          {
            "name": "Investments",
            "kind": "Primary",
            "under": "Primary",
            "example": "Shares, Mutual Funds",
            "use": "Business investments."
          },
          {
            "name": "Loans (Liability)",
            "kind": "Primary",
            "under": "Primary",
            "example": "Bank Loan, Business Loan",
            "use": "Long-term and short-term loans taken."
          },
          {
            "name": "Bank OD A/c",
            "kind": "Sub-Group",
            "under": "Loans (Liability)",
            "example": "Bank Overdraft Account",
            "use": "Tracks short-term bank overdraft facility."
          },
          {
            "name": "Secured Loans",
            "kind": "Sub-Group",
            "under": "Loans (Liability)",
            "example": "Education Loan, Home Loan, Car Loan",
            "use": "Loans backed by security."
          },
          {
            "name": "Unsecured Loans",
            "kind": "Sub-Group",
            "under": "Loans (Liability)",
            "example": "Loan from Friends / Relatives",
            "use": "Loans without collateral."
          },
          {
            "name": "Misc. Expenses (Asset)",
            "kind": "Primary",
            "under": "Primary",
            "example": "Preliminary Expenses",
            "use": "Expenses written off over time."
          },
          {
            "name": "Purchase Accounts",
            "kind": "Primary",
            "under": "Primary",
            "example": "Purchase, Raw Material Purchases",
            "use": "Tracks goods or services bought."
          },
          {
            "name": "Sales Accounts",
            "kind": "Primary",
            "under": "Primary",
            "example": "Computer Sales, Software Sales, Parts Sales",
            "use": "Records revenue from sales."
          },
          {
            "name": "Suspense A/c",
            "kind": "Primary",
            "under": "Primary",
            "example": "Unidentified Payments / Receipts",
            "use": "Temporary account for unclassified transactions."
          }
        ]
      },
      {
        type: 'tally_table',
        title: '3. Custom Account Group Examples (Single Group Creation)',
        path: 'Gateway of Tally > Masters > Create > Accounting Masters > Group',
        subtitle: 'After typing the Group Name, select its parent group in the "Under" field (and Nature of Group if placed under Primary). Check created groups via Gateway of Tally > Chart of Accounts > Groups.',
        color: '#f59e0b',
        headers: ['Group Name', 'Under', 'Nature of Group'],
        rows: [
          ['Building', 'Fixed Assets', '—'],
          ['Office Equipment', 'Primary', 'Assets'],
          ['Depreciation', 'Primary', 'Expenses'],
          ['Manufacturing Expenses', 'Direct Expenses', '—']
        ]
      }
    ],
    demonstration: `Practice Creating, Viewing, Altering & Deleting Groups in Tally Prime:
1. View Defaults: Gateway of Tally > Chart of Accounts > List of Masters > Groups (verify 15 Primary & 13 Sub-Groups).
2. Create Group 1: Gateway of Tally > Masters > Create > Accounting Masters > Group
   - Name: Building | Under: Fixed Assets | Save (Ctrl + A).
3. Create Group 2:
   - Name: Office Equipment | Under: Primary | Nature of Group: Assets | Save (Ctrl + A).
4. Create Group 3:
   - Name: Depreciation | Under: Primary | Nature of Group: Expenses | Save (Ctrl + A).
5. Verify: Gateway of Tally > Chart of Accounts > Groups.
6. Alter & Delete Practice:
   - Create a test group "Temp Group" under Indirect Expenses.
   - Go to Gateway of Tally > Alter > Groups > select "Temp Group" > rename or press Alt + D then Y to delete.`,
    realWorldExample: `A computer education center wants separate tracking for Buildings, Office Equipment, and Depreciation alongside standard assets. By creating "Building" under Fixed Assets and "Office Equipment" under Primary (Nature: Assets), every asset and depreciation ledger rolls neatly into the Balance Sheet & P&L.`,
    practicalSums: [
      {
        title: 'Group Sum 1: Classify Current Assets vs Current Liabilities',
        problem: 'Alpha Fly Computer Education has: Petty Cash ₹2,500, SBI Current A/c ₹1,15,000, Customer Vetri School Due ₹22,000, Dell Supplier Due ₹45,000, and GST Payable ₹8,500. Map each Tally Group and find Totals.',
        tallyPath: 'Current Assets (Cash / Bank / Debtors) vs Current Liabilities (Creditors / Taxes)',
        steps: [
          'Current Assets: Petty Cash (Cash-in-Hand ₹2,500) + SBI Current A/c (Bank Accounts ₹1,15,000) + Vetri School (Sundry Debtors ₹22,000) = ₹1,39,500',
          'Current Liabilities: Dell Supplier (Sundry Creditors ₹45,000) + GST Payable (Duties & Taxes ₹8,500) = ₹53,500'
        ],
        answer: 'Total Current Assets = ₹1,39,500 | Total Current Liabilities = ₹53,500'
      },
      {
        title: 'Group Sum 2: Separate Direct vs Indirect Expenses',
        problem: 'Classify into Tally Groups and total: Inward Freight ₹3,200, Factory Wages ₹18,000, Office Rent ₹15,000, Staff Salary ₹28,000, and Advertisements ₹4,500.',
        tallyPath: 'Direct Expenses (Trading A/c) vs Indirect Expenses (P&L A/c)',
        steps: [
          'Direct Expenses: Inward Freight ₹3,200 + Factory Wages ₹18,000 = ₹21,200',
          'Indirect Expenses: Office Rent ₹15,000 + Staff Salary ₹28,000 + Advertisements ₹4,500 = ₹47,500'
        ],
        answer: 'Direct Expenses = ₹21,200 | Indirect Expenses = ₹47,500'
      },
      {
        title: 'Group Sum 3: Banking, Deposits & Loans',
        problem: 'Group these 4 accounts in Tally Prime: (a) HDFC Savings A/c ₹60,000, (b) Bank Overdraft Limit ₹35,000, (c) Security Deposit for Shop Rent ₹50,000, (d) Loan taken from Friend ₹40,000.',
        tallyPath: 'Gateway of Tally > Masters > Create > Ledger > Under',
        steps: [
          '(a) HDFC Savings A/c → Bank Accounts (Sub-group of Current Assets)',
          '(b) Bank Overdraft → Bank OD A/c (Sub-group of Loans Liability)',
          '(c) Shop Rent Deposit → Deposits (Asset) (Sub-group of Current Assets)',
          '(d) Loan from Friend → Unsecured Loans (Sub-group of Loans Liability)'
        ],
        answer: 'Assets = ₹1,10,000 (Bank + Deposit) | Loans Liability = ₹75,000 (OD + Unsecured)'
      },
      {
        title: 'Group Sum 4: Fixed Assets vs Depreciation',
        problem: 'Bought Office Computers ₹1,20,000 and Building ₹5,00,000. Yearly Depreciation charged on Computers is ₹12,000. Identify the Tally Group for each.',
        tallyPath: 'Gateway of Tally > Create > Group / Ledger',
        steps: [
          'Office Computers → Fixed Assets (or custom Office Equipment under Primary -> Assets)',
          'Building → Custom Group "Building" (Under: Fixed Assets)',
          'Computer Depreciation Expense → Custom Group "Depreciation" (Under: Primary -> Expenses) or Indirect Expenses'
        ],
        answer: 'Total Gross Fixed Assets = ₹6,20,000 | Depreciation Expense = ₹12,000'
      },
      {
        title: 'Group Sum 5: Statutory Duties & Taxes',
        problem: 'Map these tax ledgers to the right Tally Group: CGST ₹4,500, SGST ₹4,500, TDS Payable ₹2,000, and Input IGST ₹3,000.',
        tallyPath: 'Current Liabilities > Duties & Taxes',
        steps: [
          'All GST & TDS ledgers (CGST, SGST, IGST, TDS Payable) are grouped under: Duties & Taxes',
          'Net Tax Liability = Output Taxes (₹4,500 + ₹4,500 + ₹2,000) − Input Tax Credit (₹3,000) = ₹8,000'
        ],
        answer: 'Group: Duties & Taxes (Net Tax Payable = ₹8,000)'
      },
      {
        title: 'Group Sum 6: Direct Income vs Indirect Income',
        problem: 'Alpha Fly Computer Education earned ₹2,40,000 from Computer Sales, ₹15,000 from Hardware Service Fees, ₹2,200 Bank Interest, and ₹6,000 Scrap Sale. Total Core vs Non-Core Income.',
        tallyPath: 'Sales Accounts / Direct Incomes vs Indirect Incomes',
        steps: [
          'Computer Sales (Sales Accounts) = ₹2,40,000 + Hardware Service Fees (Direct Incomes) = ₹15,000 → Core Income = ₹2,55,000',
          'Bank Interest + Scrap Sale (Indirect Incomes) = ₹2,200 + ₹6,000 = ₹8,200'
        ],
        answer: 'Core Sales & Direct Income = ₹2,55,000 | Indirect Incomes = ₹8,200'
      }
    ],
    handsOnTask: "View all 28 Pre-defined Groups in Chart of Accounts, then create 'Building' (Under: Fixed Assets), 'Office Equipment' (Under: Primary -> Assets), and 'Depreciation' (Under: Primary -> Expenses).",
    assignment: `Complete the Group Creation & Management tasks from the Tally Prime curriculum:
1. Navigate to Gateway of Tally > Chart of Accounts > List of Masters > Groups and verify the 15 Primary Groups and 13 Sub-Groups.
2. Create these 4 Custom Groups under Single Group Creation (Gateway of Tally > Masters > Create > Accounting Masters > Group):
   - Building (Under: Fixed Assets)
   - Office Equipment (Under: Primary, Nature of Group: Assets)
   - Depreciation (Under: Primary, Nature of Group: Expenses)
   - Manufacturing Expenses (Under: Direct Expenses)
3. Verify all created groups in Gateway of Tally > Chart of Accounts > Groups.
4. Practice Altering a custom group (Gateway of Tally > Alter > Groups) and deleting a temporary custom group using Alt + D -> Y.`,
    quiz: [
      {
        q: "How many pre-defined groups are available in Tally Prime by default?",
        opts: ["15", "28 (15 Primary Groups & 13 Sub-Groups)", "13", "30"],
        ans: 1,
        exp: "Tally Prime provides 28 pre-defined groups by default: 15 Primary Groups (P) and 13 Sub-Groups."
      },
      {
        q: "What is the exact path to view all 28 Pre-defined Groups in Tally Prime?",
        opts: ["Gateway of Tally > Vouchers > Groups", "Gateway of Tally > Chart of Accounts > List of Masters > Groups", "Alt + K > Groups", "Display More Reports > Day Book"],
        ans: 1,
        exp: "You view the complete list of 28 pre-defined groups via Gateway of Tally > Chart of Accounts > List of Masters > Groups."
      },
      {
        q: "When creating 'Office Equipment' under 'Primary', which Nature of Group must be chosen?",
        opts: ["Liabilities", "Expenses", "Assets", "Income"],
        ans: 2,
        exp: "Office Equipment is a business asset, so its Nature of Group under Primary is Assets."
      },
      {
        q: "Which shortcut deletes a custom created group in the Group Alteration screen (Alt + D -> Y)?",
        opts: ["Ctrl + D", "Alt + D then press Y", "F5", "Ctrl + A"],
        ans: 1,
        exp: "In the Alteration screen, press Alt + D and confirm with Y to delete custom groups (default pre-defined groups cannot be deleted)."
      },
      {
        q: "Under which primary group are 'Bank Accounts', 'Cash-in-Hand', 'Deposits (Asset)', and 'Sundry Debtors' grouped?",
        opts: ["Current Liabilities", "Loans (Liability)", "Current Assets", "Fixed Assets"],
        ans: 2,
        exp: "Bank Accounts, Cash-in-Hand, Deposits (Asset), Loans & Advances (Asset), Stock-in-Hand, and Sundry Debtors are all subgroups of Current Assets."
      }
    ],
    reflection: [
      "I know what a Group is and how Tally classifies accounts under Assets, Liabilities, Income & Expenses.",
      "I reviewed all 28 Pre-defined Groups (15 Primary + 13 Sub-Groups) in Chart of Accounts.",
      "I created Building, Office Equipment, and Depreciation custom groups.",
      "I can Alter and Delete custom groups using Alt + D -> Y."
    ]
  },
  day3: {
    title: "Ledgers Creation, Opening Balances & Trial Balance",
    objectives: [
      "Understand Ledgers in Tally Prime and how every ledger maps to a parent Group.",
      "Identify the 2 Pre-defined Ledgers in Tally Prime (Cash and Profit & Loss Account).",
      "Create all 25 Practice Ledgers under their exact Groups and set Opening Balances via Ledger Alteration.",
      "Verify the tallied ₹4,07,500 Trial Balance in Display More Reports > Trial Balance (Press F5)."
    ],
    explanation: `All Ledgers have to be classified into Groups. A Ledger in accounting is a record of all financial transactions for a specific account, like cash, sales, or expenses — classified into Profit & Loss or Balance Sheet.`,
    explanationSections: [
      {
        type: 'tally_path_cards',
        title: '1. Ledgers in Tally Prime & Pre-defined Default Ledgers',
        color: '#059669',
        summary: 'Every Ledger belongs to a Group and feeds either the Profit & Loss Account or the Balance Sheet. Tally Prime automatically creates 2 default ledgers: Cash and Profit & Loss Account.',
        cards: [
          {
            heading: 'Pre-defined Ledgers (2 Default)',
            path: 'Gateway of Tally > Chart of Accounts > Ledgers',
            desc: '1. Cash (under Cash-in-Hand)  2. Profit & Loss Account (under Primary). You do not need to create these two.',
            accent: '#059669'
          },
          {
            heading: 'Create a Single Ledger',
            path: 'Gateway of Tally > Masters > Create > Ledger',
            desc: 'Enter the Ledger Name, pick the correct "Under" Group (or your custom Group like Building / Office Equipment), and save with Ctrl + A.',
            accent: '#2563eb'
          },
          {
            heading: 'Alter Ledger & Opening Balance',
            path: 'Gateway of Tally > Masters > Alter > Ledger',
            desc: 'Select any ledger to edit details or enter Opening Balance (e.g. Punjab National Bank -> Opening Balance: 35,000 Dr).',
            accent: '#f59e0b'
          },
          {
            heading: 'Check Trial Balance (F5)',
            path: 'Gateway of Tally > Display More Reports > Trial Balance > Press F5',
            desc: 'Press F5 to toggle between Ledger-wise and Group-wise views and verify Debit Total equals Credit Total (₹4,07,500).',
            accent: '#7c3aed'
          }
        ]
      },
      {
        type: 'tally_table',
        title: '2. Practice Content: 25 Ledgers & Their Group Mapping',
        path: 'Gateway of Tally > Masters > Create > Ledger',
        subtitle: 'Create each of these 25 practice ledgers under the exact parent Group shown below (using the custom groups Building and Office Equipment created in Day 4).',
        color: '#2563eb',
        headers: ['#', 'Ledger Name', 'Group Under'],
        rows: [
          ['1', 'Punjab National Bank', 'Bank Accounts'],
          ['2', 'State Bank of India', 'Bank Accounts'],
          ['3', 'Petty Cash', 'Cash-in-Hand'],
          ['4', 'Opening Stock', 'Stock-in-Hand'],
          ['5', 'Suresh Singh', 'Sundry Debtors'],
          ['6', 'National Pvt. Ltd.', 'Sundry Debtors'],
          ['7', 'Building Cost', 'Building (Fixed Assets)'],
          ['8', 'Building Accrued Dep', 'Building (Fixed Assets)'],
          ['9', 'Office Equipment Cost', 'Office Equipment (Assets)'],
          ['10', 'Office Equipment Dep', 'Office Equipment'],
          ['11', 'Sales Tax', 'Duties & Taxes'],
          ['12', 'T.D.S', 'Duties & Taxes'],
          ['13', 'Shivam Kumar', 'Sundry Creditors'],
          ['14', 'Sona Enterprise', 'Sundry Creditors'],
          ['15', 'Education Loan', 'Secured Loans'],
          ['16', 'Bill Receivable', 'Current Assets'],
          ['17', 'Computer Sales', 'Sales Accounts'],
          ['18', 'Software Sales', 'Sales Accounts'],
          ['19', 'Parts Sales', 'Sales Accounts'],
          ['20', 'Bank Interest', 'Indirect Incomes'],
          ['21', 'Purchase', 'Purchase Accounts'],
          ['22', 'Wages', 'Direct Expenses'],
          ['23', 'Freight', 'Direct Expenses'],
          ['24', 'Salaries', 'Indirect Expenses'],
          ['25', 'Office Expenses', 'Indirect Expenses']
        ]
      },
      {
        type: 'tally_table',
        title: '3. Ledger Alteration & Opening Balance Practice (Trial Balance ₹4,07,500)',
        path: 'Gateway of Tally > Masters > Alter > Ledger  |  Trial Balance > Press F5',
        subtitle: 'Open each ledger in Alter (or enter during creation — e.g. Punjab National Bank -> Opening Balance: 35,000 Dr) and add Advertisements, Bank Charges, Building Depreciation, and Office Equipment Accrued Dep so Trial Balance tallies at ₹4,07,500!',
        color: '#7c3aed',
        headers: ['Particulars (Ledger)', 'Debit (₹)', 'Credit (₹)'],
        rows: [
          ['Punjab National Bank', '35,000', ''],
          ['State Bank of India', '40,000', ''],
          ['Petty Cash', '500', ''],
          ['Opening Stock', '50,000', ''],
          ['Suresh Singh', '15,000', ''],
          ['National Pvt. Ltd.', '5,000', ''],
          ['Building Cost', '75,000', ''],
          ['Building Accrued Dep', '', '6,000'],
          ['Office Equipment Cost', '25,000', ''],
          ['Office Equipment Dep', '1,000', ''],
          ['Sales Tax', '', '9,000'],
          ['T.D.S', '', '4,500'],
          ['Shivam Kumar', '', '32,000'],
          ['Sona Enterprise', '', '20,000'],
          ['Education Loan', '', '60,000'],
          ['Bill Receivable', '', '14,000'],
          ['Computer Sales', '', '72,000'],
          ['Software Sales', '', '75,000'],
          ['Parts Sales', '', '35,000'],
          ['Bank Interest', '', ''],
          ['Purchase', '1,20,000', ''],
          ['Wages', '10,000', ''],
          ['Freight', '500', ''],
          ['Salaries', '20,000', ''],
          ['Office Expenses', '3,500', ''],
          ['Advertisements', '2,000', ''],
          ['Bank Charges', '2,500', ''],
          ['Building Depreciation', '2,500', ''],
          ['Office Equipment Accrued Dep', '', '80,000'],
          ['Total', '4,07,500', '4,07,500']
        ]
      }
    ],
    demonstration: `Step-by-Step Practical — Create Ledgers, Set Opening Balances & Verify Trial Balance:
1. Check Default Ledgers: Gateway of Tally > Chart of Accounts > Ledgers (observe Cash & Profit & Loss Account).
2. Create Practice Ledgers: Gateway of Tally > Masters > Create > Ledger
   - Create all 25 ledgers (e.g. Punjab National Bank under Bank Accounts, Suresh Singh under Sundry Debtors, Building Cost under Building, Computer Sales under Sales Accounts, Purchase under Purchase Accounts, Wages & Freight under Direct Expenses).
   - Also create Advertisements & Bank Charges (Indirect Expenses), Building Depreciation (Depreciation / Indirect Expenses), and Office Equipment Accrued Dep (Office Equipment).
3. Enter Opening Balances (Ledger Alteration):
   - Go to Gateway of Tally > Masters > Alter > Ledger.
   - Select Punjab National Bank → Opening Balance: 35000 Dr → Ctrl + A.
   - Repeat for all remaining Debit & Credit opening balances from Section 3.
4. Check Trial Balance:
   - Go to Gateway of Tally > Display More Reports > Trial Balance.
   - Press F5 to switch between Ledger-wise and Group-wise views.
   - Confirm Total Debit = 4,07,500 and Total Credit = 4,07,500!`,
    realWorldExample: `When setting up Tally for a computer & software firm mid-year, the accountant creates Bank, Debtor, Creditor, Fixed Asset, Sales, Purchase, and Expense ledgers, enters existing Debit/Credit opening balances via Ledger Alteration, and presses F5 in Trial Balance to verify both columns tally exactly at ₹4,07,500.`,
    practicalSums: [
      {
        title: 'Ledger Opening Sum 1: Find Missing Capital Balance',
        problem: 'Assets entered: Punjab National Bank ₹35,000, SBI ₹40,000, Opening Stock ₹50,000, Building ₹75,000. Liabilities entered: Sona Enterprise ₹20,000, Education Loan ₹60,000. Find Owner’s Capital Opening Balance.',
        tallyPath: 'Masters > Alter > Ledger > Capital A/c',
        steps: [
          'Step 1 (Total Debit Assets): ₹35,000 + ₹40,000 + ₹50,000 + ₹75,000 = ₹2,00,000 Dr',
          'Step 2 (Known Credit Liabilities): ₹20,000 + ₹60,000 = ₹80,000 Cr',
          'Step 3 (Capital = Total Assets − Liabilities): ₹2,00,000 − ₹80,000 = ₹1,20,000 Cr'
        ],
        answer: 'Capital Opening Balance = ₹1,20,000 Cr (Trial Balance totals ₹2,00,000)'
      },
      {
        title: 'Ledger Opening Sum 2: Fix "Diff. in Opening Balances"',
        problem: 'Total Debit Opening Balances = ₹3,40,000, while entered Credit Balances (Loans ₹90,000 + Creditors ₹50,000) equal only ₹1,40,000. Tally shows "Diff. in Opening Balances ₹2,00,000 Cr". Fix it.',
        tallyPath: 'Display More Reports > Trial Balance (Press F5)',
        steps: [
          'Step 1 (Compare Totals): Debit ₹3,40,000 − Credit ₹1,40,000 = ₹2,00,000 Credit short',
          'Step 2 (Enter Missing Owner Capital): Alter Capital A/c → Opening Balance = ₹2,00,000 Cr'
        ],
        answer: 'Enter Capital A/c ₹2,00,000 Cr → Trial Balance tallies at ₹3,40,000!'
      },
      {
        title: 'Ledger Closing Sum 3: Customer (Debtor) Ledger Balance',
        problem: 'National Pvt. Ltd. (Sundry Debtor) has Opening Balance ₹5,000 Dr. We sold software worth ₹45,000 on credit and received ₹32,000 by bank cheque. Find closing balance.',
        tallyPath: 'Display More Reports > Account Books > Ledger > National Pvt. Ltd.',
        steps: [
          'Total Debits = ₹5,000 (Opening) + ₹45,000 (Credit Sales) = ₹50,000',
          'Total Credits = ₹32,000 (Receipt via Bank)',
          'Closing Balance = ₹50,000 − ₹32,000 = ₹18,000 Dr'
        ],
        answer: 'National Pvt. Ltd. Closing Balance = ₹18,000 Dr (Receivable)'
      },
      {
        title: 'Ledger Closing Sum 4: Supplier (Creditor) Ledger Balance',
        problem: 'Shivam Kumar (Sundry Creditor) has Opening Balance ₹32,000 Cr. Bought goods on credit ₹28,000, returned damaged goods ₹4,000 (Debit Note), and paid ₹25,000 via SBI. Find balance payable.',
        tallyPath: 'Display More Reports > Account Books > Ledger > Shivam Kumar',
        steps: [
          'Total Credits (Payable) = ₹32,000 + ₹28,000 = ₹60,000 Cr',
          'Total Debits (Paid / Returned) = ₹4,000 + ₹25,000 = ₹29,000 Dr',
          'Net Balance = ₹60,000 − ₹29,000 = ₹31,000 Cr'
        ],
        answer: 'Shivam Kumar Closing Payable = ₹31,000 Cr'
      },
      {
        title: 'Ledger Alteration Sum 5: Wrong Group Mistake Fix',
        problem: 'Accountant mistakenly created "Office Printer ₹15,000" under "Purchase Accounts" instead of "Fixed Assets". What happens in Reports and how do you fix it?',
        tallyPath: 'Gateway of Tally > Masters > Alter > Ledger > Office Printer',
        steps: [
          'Mistake Effect: P&L Net Profit drops wrongly by ₹15,000 and Fixed Assets in Balance Sheet is short by ₹15,000',
          'Fix: Alter Ledger "Office Printer" → Change Under from Purchase Accounts to Fixed Assets → Press Ctrl + A'
        ],
        answer: 'Profit increases back by ₹15,000 and Fixed Assets shows ₹15,000 in Balance Sheet ✅'
      }
    ],
    handsOnTask: "Create all practice ledgers (Bank, Debtors, Creditors, Assets, Sales, Purchase, Expenses), enter their opening balances via Masters > Alter > Ledger, and confirm Trial Balance (F5) totals ₹4,07,500 Dr / ₹4,07,500 Cr.",
    assignment: `Complete the Tally Prime Ledger & Trial Balance Practice:
1. View the 2 pre-defined ledgers (Cash & Profit & Loss Account) in Gateway of Tally > Chart of Accounts > Ledgers.
2. Create all 25 practice ledgers (plus Advertisements, Bank Charges, Building Depreciation, Office Equipment Accrued Dep) under their correct Group folders.
3. Use Gateway of Tally > Masters > Alter > Ledger to enter each Debit & Credit opening balance (starting with Punjab National Bank: 35,000 Dr).
4. Open Gateway of Tally > Display More Reports > Trial Balance, press F5 (Ledger-wise), and verify Debit Total = ₹4,07,500 and Credit Total = ₹4,07,500.`,
    quiz: [
      {
        q: "Which two ledgers are already created by default in every new company in Tally Prime?",
        opts: ["Rent A/c and Cash A/c", "Cash and Profit & Loss Account", "Punjab National Bank and Sales", "Capital and T.D.S"],
        ans: 1,
        exp: "Tally Prime pre-creates Cash (under Cash-in-Hand) and Profit & Loss Account (under Primary) automatically."
      },
      {
        q: "Under which group should 'Sales Tax' and 'T.D.S' ledgers be classified?",
        opts: ["Indirect Expenses", "Duties & Taxes", "Current Assets", "Secured Loans"],
        ans: 1,
        exp: "All statutory tax accounts such as Sales Tax, T.D.S, and GST belong under Duties & Taxes."
      },
      {
        q: "What is the exact path to modify a ledger or enter its Opening Balance after creation?",
        opts: ["Gateway of Tally > Masters > Alter > Ledger", "Gateway of Tally > Display More Reports > Day Book", "Alt + K > Alter Company", "Gateway of Tally > Vouchers > F7"],
        ans: 0,
        exp: "You open and edit any ledger or enter Opening Balances via Gateway of Tally > Masters > Alter > Ledger."
      },
      {
        q: "In Trial Balance, which function key switches between Group-wise and Ledger-wise display?",
        opts: ["F2", "F5", "F11", "Ctrl + A"],
        ans: 1,
        exp: "Pressing F5 in Gateway of Tally > Display More Reports > Trial Balance toggles between Group-wise and Ledger-wise views."
      },
      {
        q: "In the practice Trial Balance table, under which groups are 'Wages & Freight' vs 'Salaries & Office Expenses' classified?",
        opts: ["Both Indirect Expenses", "Wages & Freight -> Direct Expenses; Salaries & Office Expenses -> Indirect Expenses", "Both Direct Expenses", "Current Liabilities"],
        ans: 1,
        exp: "Wages and Freight are Direct Expenses, whereas Salaries and Office Expenses are Indirect Expenses."
      }
    ],
    reflection: [
      "I know the 2 pre-defined ledgers (Cash and Profit & Loss Account) in Chart of Accounts.",
      "I created all practice ledgers under their exact Groups (Bank, Debtors, Creditors, Assets, Tax, Sales, Purchase, Expenses).",
      "I entered Opening Balances via Masters > Alter > Ledger.",
      "I verified the balanced Trial Balance (₹4,07,500 Dr / Cr) using F5 Ledger-wise view."
    ]
  },
  day4: {
    title: "Accounting Reports & Financial Statements",
    objectives: [
      "Understand the purpose and structure of standard Accounting Reports in Tally Prime.",
      "Navigate and interpret the Day Book for daily transaction auditing.",
      "Extract and verify the Trial Balance to check debit and credit accuracy.",
      "Analyze the Profit & Loss Account to calculate Gross and Net Profit/Loss.",
      "Inspect the Balance Sheet to evaluate company assets, liabilities, and capital.",
      "Generate detailed Ledger Reports & Account Books for specific accounts."
    ],
    explanation: `Accounting Reports in Tally Prime automatically compile and summarize all recorded vouchers into meaningful financial statements, including Day Book, Trial Balance, Profit & Loss Account, Balance Sheet, and Ledger Reports.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. What are Accounting Reports & The Day Book?',
        content: '• Accounting Reports: Summarized statements generated in real-time from your voucher entries without manual calculation.\n• Day Book (GOT -> Day Book):\n  → Shows all transactions recorded on a specific date in chronological order.\n  → Press F2 to view transactions for any particular date, or Alt+F2 to view a date range / period.\n  → Press Enter on any voucher in the Day Book to drill down, inspect, or modify the entry.',
        icon: 'BookOpen',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Trial Balance (Arithmetical Accuracy)',
        content: '• Pathway: GOT -> Display More Reports -> Trial Balance (or press Alt+G -> Trial Balance).\n• Purpose: Displays the closing balance of every ledger grouped by parent categories.\n• Key Check: Total Debit balance must exactly equal Total Credit balance. If there is a difference, Tally highlights it as "Diff. in Opening Balances" indicating an unbalanced setup.\n• View Options: Press Alt+F1 / Alt+F5 to expand all groups and see individual ledgers.',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Profit & Loss Account vs. Balance Sheet',
        leftTitle: 'Profit & Loss Account (P&L A/c)',
        leftDesc: 'Pathway: Gateway of Tally -> Profit & Loss A/c\n• Trading Account Portion: Sales & Direct Incomes minus Purchases & Direct Expenses = Gross Profit / Gross Loss.\n• Income Statement Portion: Gross Profit minus Indirect Expenses (Rent, Salary, Electricity) + Indirect Incomes = Net Profit / Net Loss.\n• Shows financial performance over a period.',
        rightTitle: 'Balance Sheet (Financial Snapshot)',
        rightDesc: 'Pathway: Gateway of Tally -> Balance Sheet\n• Left Side: Liabilities (Capital, Bank Loans, Sundry Creditors dues).\n• Right Side: Assets (Fixed Assets, Cash, Bank, Sundry Debtors dues).\n• Core Equation: Capital + Liabilities = Total Assets.\n• Shows financial position on a specific date.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Ledger Reports & Account Books',
        content: '• Pathway: GOT -> Display More Reports -> Account Books -> Ledger -> Select Ledger Name.\n• Purpose: Provides complete transaction history, running debit/credit entries, and final closing balance for an individual account (e.g. SBI Bank, Rent A/c, Customer Murugan).\n• Monthly Summary: Press Enter on the ledger to view month-by-month transaction breakdown.\n• Configuration (F12): Enable "Show Opening Balance", "Show Goods details", or "Show running balance" for deep auditing.',
        icon: 'Briefcase',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      },
      {
        type: 'card',
        title: '5. Essential Reporting Shortcut Keys in Tally Prime',
        content: '• Alt + F1 / Alt + F5: Toggle Detailed / Condensed View across any report.\n• F2: Change reporting date.\n• Alt + F2: Change period (from starting date to ending date).\n• F12: Configure columns, percentages, and display formats for the active report.\n• Ctrl + B: Basis of Values (include/exclude provisional vouchers or ledger types).\n• Alt + P / Ctrl + P: Print reports or export to PDF/Excel.',
        icon: 'Bot',
        color: '#ec4899',
        bgColor: 'rgba(236, 72, 153, 0.03)'
      }
    ],
    demonstration: `Follow these practical steps to navigate and extract reports:
1. Open Tally Prime with your practice company.
2. From Gateway of Tally, press 'K' or click 'Day Book'. Press Alt+F2 to set the date range and Alt+F1 to see detailed lines.
3. Return to GOT -> click 'Display More Reports' (D) -> click 'Trial Balance' (T). Verify that Total Debits = Total Credits.
4. Go to GOT -> click 'Profit & Loss A/c' (P). Review Gross Profit on top and Net Profit at the bottom. Press F12 to display percentages.
5. Go to GOT -> click 'Balance Sheet' (B). Check that Liabilities and Assets sides match.
6. Go to GOT -> Display More Reports -> Account Books -> Ledger -> select 'Cash' or 'SBI Bank' to view the full ledger statement.`,
    realWorldExample: `At the end of the month, the owner of Alpha Fly Traders wants to know if the business is profitable and how much money customers still owe. The accountant opens the Profit & Loss A/c to show ₹48,000 net profit, checks the Balance Sheet for total current assets, and opens Account Books -> Ledger -> 'Customer Murugan' to print an outstanding statement showing ₹10,000 due.`,
    practicalSums: [
      {
        title: 'Report Sum 1: Compute Gross Profit & Net Profit Margin %',
        problem: 'From P&L A/c: Sales ₹4,00,000, Purchases ₹2,20,000, Direct Wages ₹20,000, Office Rent ₹24,000, Salaries ₹56,000. Calculate Gross Profit, Net Profit, and Net Profit %.',
        tallyPath: 'Gateway of Tally > Profit & Loss A/c (Press F12 for Percentages)',
        steps: [
          'Gross Profit = ₹4,00,000 − (₹2,20,000 + ₹20,000) = ₹1,60,000 (40% Gross Margin)',
          'Net Profit = ₹1,60,000 − (₹24,000 + ₹56,000) = ₹80,000',
          'Net Profit Margin % = (₹80,000 ÷ ₹4,00,000) × 100 = 20%'
        ],
        answer: 'Gross Profit = ₹1,60,000 | Net Profit = ₹80,000 (20%)'
      },
      {
        title: 'Report Sum 2: Balance Sheet Equation Verification',
        problem: 'Balance Sheet lists: Capital ₹3,00,000, Net Profit ₹80,000, Creditors ₹45,000, Fixed Assets ₹1,50,000, Closing Stock ₹95,000, Debtors ₹70,000, Cash & Bank ₹1,10,000. Verify both sides.',
        tallyPath: 'Gateway of Tally > Balance Sheet > Press Alt + F1',
        steps: [
          'Liabilities Side = ₹3,00,000 + ₹80,000 + ₹45,000 = ₹4,25,000',
          'Assets Side = ₹1,50,000 + ₹95,000 + ₹70,000 + ₹1,10,000 = ₹4,25,000'
        ],
        answer: 'Balance Sheet Matches at ₹4,25,000 = ₹4,25,000 ✅'
      },
      {
        title: 'Report Sum 3: Day Book Cash vs Bank Audit',
        problem: 'Day Book on 01-Apr shows: Cash Receipt ₹40,000, Cash Rent Paid ₹12,000, Bank Deposit (F4 Contra) ₹15,000, Bank Sales Receipt ₹25,000. Find Net Cash & Bank Increase for the day.',
        tallyPath: 'Gateway of Tally > Day Book (Press F2 -> 01-Apr)',
        steps: [
          'Net Cash Change = +₹40,000 (Receipt) − ₹12,000 (Rent) − ₹15,000 (Deposited in Bank) = +₹13,000',
          'Net Bank Change = +₹15,000 (Deposit) + ₹25,000 (Sales Receipt) = +₹40,000'
        ],
        answer: 'Cash up by ₹13,000 | Bank up by ₹40,000'
      }
    ],
    aiActivity: `AI Task: Give an AI-generated explanation of a sample financial report.

Copy and paste this prompt into your AI Assistant:
---
"Act as an experienced Chartered Accountant and Tally Prime expert. 

Here is a sample financial report summary of a small retail business:
• Trial Balance Totals: ₹4,50,000 (Debits) = ₹4,50,000 (Credits)
• Trading & Profit/Loss:
  - Total Sales: ₹3,20,000
  - Purchase Cost: ₹1,90,000
  - Direct Wages: ₹15,000
  - Gross Profit: ₹1,15,000
  - Indirect Expenses (Rent ₹18,000, Salaries ₹35,000, Electricity ₹7,000): ₹60,000
  - Net Profit: ₹55,000
• Balance Sheet:
  - Owner's Capital: ₹2,00,000
  - Net Profit Added: ₹55,000
  - Sundry Creditors (Suppliers due): ₹45,000
  - Fixed Assets (Computer & Furniture): ₹90,000
  - Current Assets: Cash in hand (₹25,000) + Bank Balance (₹1,10,000) + Sundry Debtors (₹75,000) = ₹2,10,000
  - Total Balance Sheet: ₹3,00,000

Please provide a clear, beginner-friendly explanation:
1. Explain what each section (Trial Balance, P&L, Balance Sheet) reveals about the financial health of this company.
2. What is the Gross Profit margin % and Net Profit margin %?
3. What is the company's liquidity position (ability to pay off suppliers from cash/bank/debtors)?
4. What are 3 practical recommendations to improve business operations?"
---`,
    handsOnTask: "Open Tally Prime, navigate to Day Book, Trial Balance, Profit & Loss A/c, Balance Sheet, and Account Books -> Ledger. Practice pressing Alt+F1 for detailed view, F2/Alt+F2 for date range filters, and F12 to configure report options.",
    assignment: `Assignment: Analyse a company's basic reports.

Please complete the following 5 report analysis tasks based on your Tally Prime company data:

1. Day Book Analysis:
   - Explain the primary purpose of the Day Book in daily accounting.
   - What shortcut key is used to change the date range, and what happens when you press Enter on any transaction inside the Day Book?

2. Trial Balance Analysis:
   - Extract the Trial Balance from GOT -> Display More Reports -> Trial Balance.
   - Write down the Total Debit Balance and Total Credit Balance.
   - Explain why the two columns must always be equal in double-entry bookkeeping.

3. Profit & Loss Statement Interpretation:
   - From your company's Profit & Loss A/c, record:
     (a) Total Sales Revenue
     (b) Total Purchases & Direct Expenses
     (c) Calculated Gross Profit / Loss
     (d) Total Indirect Expenses (list top 3 expenses)
     (e) Final Net Profit or Net Loss amount.
   - Calculate the Net Profit Margin % = (Net Profit / Total Sales) * 100.

4. Balance Sheet Structure & Financial Position:
   - From your company's Balance Sheet (Alt+F1 detailed view), identify:
     (a) Total Capital & Net Profit
     (b) Total Current Liabilities (Sundry Creditors)
     (c) Total Fixed Assets
     (d) Total Current Assets (Cash, Bank, Debtors)
   - Verify that Total Liabilities equals Total Assets.

5. Ledger Report Examination:
   - Navigate to GOT -> Display More Reports -> Account Books -> Ledger.
   - Choose one Customer (Sundry Debtor) ledger and one Bank/Cash ledger.
   - For each ledger, state: Opening Balance, Total Debits, Total Credits, and Net Closing Balance.`,
    quiz: [
      {
        q: "Which report in Tally Prime verifies that total debit balances equal total credit balances across all accounts?",
        opts: ["Profit & Loss Account", "Trial Balance", "Balance Sheet", "Day Book"],
        ans: 1,
        exp: "The Trial Balance summarizes all ledger closing balances into Debit and Credit columns to confirm arithmetical accuracy."
      },
      {
        q: "Where in Tally Prime can you view all transactions recorded on a particular date in chronological order?",
        opts: ["Gateway of Tally -> Day Book", "Chart of Accounts", "Display More Reports -> Statistics", "Alt + K -> Company"],
        ans: 0,
        exp: "Gateway of Tally -> Day Book displays all vouchers entered for the selected date or period."
      },
      {
        q: "Which financial statement displays a company's Net Profit or Net Loss for a specific trading period?",
        opts: ["Balance Sheet", "Trial Balance", "Profit & Loss Account", "Cash Flow Statement"],
        ans: 2,
        exp: "The Profit & Loss Account calculates Gross Profit from trading and deducts indirect expenses to arrive at Net Profit or Loss."
      },
      {
        q: "What is the universal shortcut key combination in Tally Prime to toggle between Condensed and Detailed report views?",
        opts: ["Ctrl + D", "Alt + F1 (or Alt + F5)", "F12", "Ctrl + Enter"],
        ans: 1,
        exp: "Alt + F1 (or Alt + F5) expands and collapses group hierarchies to show detailed underlying ledgers in reports."
      },
      {
        q: "What is the correct pathway to inspect the individual statement and transaction history of a specific ledger?",
        opts: ["Gateway of Tally -> Display More Reports -> Account Books -> Ledger", "Gateway of Tally -> Vouchers", "Gateway of Tally -> Alter -> Company", "Alt + G -> Day Book"],
        ans: 0,
        exp: "Gateway of Tally -> Display More Reports -> Account Books -> Ledger allows you to select any ledger and view its detailed statement."
      }
    ],
    reflection: [
      "I can navigate and filter transactions in the Day Book using F2 and Alt+F2.",
      "I understand how to generate and verify a balanced Trial Balance.",
      "I can interpret Gross Profit and Net Profit in the Profit & Loss Account.",
      "I can inspect Assets, Liabilities, and Capital on the Balance Sheet.",
      "I can generate individual Ledger Reports and perform basic company report analysis."
    ]
  },
  tally_project1: {
    title: "Mini Project 1: Small Trading Business",
    objectives: [
      "Create a new business company database in Tally Prime.",
      "Create custom groups and classification folders.",
      "Set up required accounts ledgers with opening balances.",
      "Record capital, purchase, sales, payment, receipt, and contra voucher entries.",
      "Generate and verify Trial Balance and Balance Sheet reports."
    ],
    explanation: "This mini-project simulates setting up a new small trading business named 'Alpha Fly Traders'. You will apply everything learned from Day 1 to Day 4 to set up, record, and close the accounts for the first month of trading.",
    explanationSections: [
      {
        type: 'intro',
        title: 'Project Scenario: Small Trading Business',
        content: 'You are hired as the accountant for "Alpha Fly Traders", a new retail and wholesale electronics trading firm owned by Ramesh. The business starts on 1st April 2026. You need to configure Tally Prime, classify all accounts, record the initial transactions, and print the reports for Ramesh.',
        icon: 'Briefcase',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: 'Project Requirements Checklist',
        content: '• Company Creation: Create "Alpha Fly Traders" in Tally, setting State as Tamil Nadu.\n• Group Setup: Create a custom group "South Zone Customers" under Sundry Debtors folder.\n• Ledger Setup: Create Ramesh Capital A/c (Capital), SBI Bank A/c (Bank), Purchase A/c, Sales A/c, and various supplier/customer ledgers.\n• Transactions Posting: Record startup transactions using the correct voucher types (F4 to F9).\n• Report Verification: Generate and audit the Trial Balance and Profit & Loss Statement.',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'card',
        title: 'Practical Transaction Ledger Sheets',
        content: 'Record the following transactions in Tally Prime:\n1. Ramesh started business with cash capital ₹200,000.\n2. Deposited ₹150,000 cash into the company\'s bank account.\n3. Paid shop rent ₹10,000 by bank cheque.\n4. Purchased inventory goods for ₹40,000 on credit from local supplier Saraswathi.\n5. Sold goods for cash ₹15,000.\n6. Sold goods to customer Murugan on credit for ₹25,000.\n7. Received check of ₹15,000 from customer Murugan on account.\n8. Paid supplier Saraswathi ₹20,000 by bank check.\n9. Paid shop assistant salaries ₹8,500 by bank transfer.\n10. Deposited cash cash register surplus ₹5,000 into the bank.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      }
    ],
    demonstration: `How to complete the workflow:
1. Open Tally Prime -> Create Company 'Alpha Fly Traders', select state 'Tamil Nadu'.
2. Go to Masters -> Create -> Ledger (create Capital, Bank, Rent, Saraswathi, Murugan, Purchases, Sales, Salaries).
3. Go to Transactions -> Vouchers.
4. Record transactions 1 to 10 using F4 (Contra), F5 (Payment), F6 (Receipt), F8 (Sales), and F9 (Purchase).
5. Go to GOT -> Display More Reports -> Trial Balance and check the totals.`,
    realWorldExample: `A trading business launches in Theni. By setting up regional customer sub-groups and classifying expense ledgers under 'Indirect Expenses', the owner can see total sales vs regional sales instantly in the Profit & Loss report.`,
    practicalSums: [
      {
        title: 'Mini Project Sum 1: Compute Final Cash & Bank Balances',
        problem: 'Using the 10 Alpha Fly Traders transactions: Started with ₹2,00,000 cash, deposited ₹1,50,000, cash sales ₹15,000, deposited ₹5,000 cash; Bank paid ₹10,000 rent, received ₹15,000 from Murugan, paid ₹20,000 to Saraswathi, paid ₹8,500 salaries. Find Closing Cash & Bank.',
        tallyPath: 'Display More Reports > Account Books > Cash/Bank Book(s)',
        steps: [
          'Closing Cash = ₹2,00,000 − ₹1,50,000 + ₹15,000 − ₹5,000 = ₹60,000 Dr',
          'Closing Bank = ₹1,50,000 + ₹5,000 − ₹10,000 + ₹15,000 − ₹20,000 − ₹8,500 = ₹1,31,500 Dr'
        ],
        answer: 'Closing Cash = ₹60,000 | Closing Bank = ₹1,31,500'
      },
      {
        title: 'Mini Project Sum 2: Customer Murugan & Supplier Saraswathi Balances',
        problem: 'Sold ₹25,000 to Murugan & received ₹15,000. Purchased ₹40,000 from Saraswathi & paid ₹20,000. Find closing balances.',
        tallyPath: 'Display More Reports > Statements of Accounts > Outstandings',
        steps: [
          'Murugan (Debtor) = ₹25,000 − ₹15,000 = ₹10,000 Dr (Receivable)',
          'Saraswathi (Creditor) = ₹40,000 − ₹20,000 = ₹20,000 Cr (Payable)'
        ],
        answer: 'Murugan Due = ₹10,000 Dr | Saraswathi Payable = ₹20,000 Cr'
      },
      {
        title: 'Mini Project Sum 3: Verify Mini Project Trial Balance Total',
        problem: 'From all 10 transactions, sum all closing Debit balances and Credit balances to predict the exact Trial Balance total in Tally.',
        tallyPath: 'Gateway of Tally > Display More Reports > Trial Balance (Press F5)',
        steps: [
          'Debits: Cash ₹60,000 + Bank ₹1,31,500 + Murugan ₹10,000 + Purchases ₹40,000 + Rent ₹10,000 + Salaries ₹8,500 = ₹2,60,000',
          'Credits: Capital ₹2,00,000 + Saraswathi ₹20,000 + Sales (₹15,000 + ₹25,000) ₹40,000 = ₹2,60,000'
        ],
        answer: 'Trial Balance Tallies at ₹2,60,000 = ₹2,60,000 ✅'
      }
    ],
    aiActivity: `AI Challenge: 10 Intentionally Confusing Transactions:
Copy and paste this prompt template into your AI Assistant:
---
"Act as a professional Tally tutor. I am working on Mini Project 1: Small Trading Business.
Please give me 10 intentionally confusing business transactions where the correct voucher type is tricky to determine (e.g., contra vs payment, journal vs purchase, receipt vs contra, or non-cash fixed asset purchase).
Present the transactions as a challenge, wait for my voucher choices (F4, F5, F6, F7, F8, F9), and then grade my responses with detailed accounting reasons."
---`,
    handsOnTask: "Launch Tally Prime, create 'Alpha Fly Traders', create all required ledgers, and enter the 10 startup transactions listed above. Verify your Trial Balance total debits equals total credits.",
    assignment: `Please complete the following Mini Project tasks and submit your solutions:
1. Write down the parent group folder you selected for: (a) Ramesh Capital A/c, (b) Murugan, (c) Saraswathi, (d) Rent.
2. Specify the exact Voucher Type (Contra F4, Payment F5, Receipt F6, Sales F8, Purchase F9) you selected for transactions 1, 2, 4, 7, and 9.
3. List the 10 confusing transactions generated by your AI Assistant in the AI Activity, along with the correct voucher types you verified.
4. If you purchased a printer for office use for ₹12,000 on credit from Murugan Systems, explain why it cannot be recorded in F9 (Purchase Voucher). Which voucher type did you use?
5. Generate the final Trial Balance report of 'Alpha Fly Traders' after entering all 10 transactions. Write down the total Debit and Credit balance amount.`,
    quiz: [
      {
        q: "Which voucher type is selected to record 'Ramesh started business with cash capital ₹200,000'?",
        opts: ["Receipt (F6)", "Payment (F5)", "Journal (F7)", "Contra (F4)"],
        ans: 0,
        exp: "When the owner introduces capital, cash flows into the business. You Credit Ramesh Capital A/c and Debit Cash A/c in F6 (Receipt)."
      },
      {
        q: "Under which folder (group) should Murugan (Customer) ledger be classified?",
        opts: ["Sundry Creditors", "Sundry Debtors (Current Assets)", "Loans (Liability)", "Current Liabilities"],
        ans: 1,
        exp: "Customers who purchase goods from you on credit are classified as Sundry Debtors under Current Assets."
      },
      {
        q: "What is the voucher type selected if you transfer cash surplus between two bank accounts?",
        opts: ["Payment (F5)", "Contra (F4)", "Receipt (F6)", "Journal (F7)"],
        ans: 1,
        exp: "Any movement between Cash and Bank or between two Bank accounts is strictly recorded in F4 (Contra)."
      },
      {
        q: "If you purchase an office printer for ₹12,000 on credit from Murugan Systems, which voucher type must you use?",
        opts: ["F9 (Purchase Voucher)", "F7 (Journal Voucher)", "F5 (Payment Voucher)", "F4 (Contra Voucher)"],
        ans: 1,
        exp: "F9 (Purchase) is exclusively for inventory goods meant for resale. Purchasing fixed assets on credit is recorded in F7 (Journal)."
      },
      {
        q: "In an accurate Trial Balance report generated in Tally, what must always be true regarding the totals?",
        opts: ["Debit total must be greater than Credit total", "Credit total must be double the Debit total", "Total Debit balance must exactly equal Total Credit balance", "Net Profit must be zero"],
        ans: 2,
        exp: "Under the double-entry accounting system, every debit has an equal credit, so total debits and credits in the Trial Balance must balance."
      }
    ],
    reflection: [
      "I can create a business company profile database.",
      "I can classify customer and supplier ledgers under the right group folders.",
      "I completed the Small Trading Business Mini Project."
    ]
  },
  day5: {
    title: "Complete Accounting Practice",
    objectives: [
      "Record Cash and Credit Purchase & Sales entries.",
      "Record Purchase & Sales returns using Debit & Credit Notes.",
      "Record Cash ↔ Bank and Bank ↔ Bank transfers using Contra vouchers.",
      "Record adjustments and credit asset purchases in Journal vouchers."
    ],
    explanation: `This session covers the complete workflow for daily business accounting entries, combining Purchases, Sales, Returns, Bank Transfers, and Adjustments.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Purchase & Sales Entries (Cash & Credit)',
        content: '• Cash Purchase (F9): Buying items for cash immediately. Debit Purchase A/c, Credit Cash.\n• Credit Purchase (F9): Buying items on credit. Debit Purchase A/c, Credit Supplier (Sundry Creditor).\n• Cash Sales (F8): Selling items for cash immediately. Debit Cash, Credit Sales A/c.\n• Credit Sales (F8): Selling items on credit. Debit Customer (Sundry Debtor), Credit Sales A/c.',
        icon: 'ShoppingCart',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Purchase & Sales Returns',
        content: '• Purchase Return (Debit Note - Alt+F5): Used when you return goods to suppliers. Debit Supplier, Credit Purchase Returns.\n• Sales Return (Credit Note - Alt+F6): Used when customers return goods to you. Debit Sales Returns, Credit Customer.',
        icon: 'RefreshCw',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'card',
        title: '3. Cash ↔ Bank & Bank ↔ Bank (Contra)',
        content: '• Contra Voucher (F4) is only for internal money transfers:\n  → Cash Deposit: Debit Bank, Credit Cash.\n  → Cash Withdrawal: Debit Cash, Credit Bank.\n  → Bank to Bank Transfer: Debit Receiving Bank, Credit Giving Bank.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Adjustment Entries & Journal (F7)',
        content: '• Journal Voucher (F7) is for non-cash adjustments like charging depreciation, asset purchase on credit, or writing off bad debts. Debit Expense/Loss, Credit Asset/Supplier.',
        icon: 'Sliders',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      }
    ],
    demonstration: `Typical entry steps:
1. Deposit: Go to GOT -> Vouchers -> F4. Credit Cash, Debit Bank.
2. Sales Return: Press Alt+F6. Debit Sales Returns, Credit Customer.
3. Depreciation: Press F7. Debit Depreciation, Credit Computer A/c.`,
    realWorldExample: `A trading store records all sales, purchases, and returns. By using Contra for deposits and Journal for monthly laptop depreciation, the Balance Sheet stays perfectly balanced.`,
    practicalSums: [
      {
        title: 'Mixed Practice Sum 1: Net Purchases & Net Sales After Returns',
        problem: 'Total Purchases = ₹1,25,000, Purchase Return (Alt+F5 Debit Note) = ₹3,500. Total Sales = ₹1,56,000, Sales Return (Alt+F6 Credit Note) = ₹2,000. Calculate Net Purchases & Net Sales.',
        tallyPath: 'Profit & Loss A/c (Alt+F1 Detailed)',
        steps: [
          'Net Purchases = ₹1,25,000 − ₹3,500 = ₹1,21,500',
          'Net Sales = ₹1,56,000 − ₹2,000 = ₹1,54,000'
        ],
        answer: 'Net Purchases = ₹1,21,500 | Net Sales = ₹1,54,000'
      },
      {
        title: 'Mixed Practice Sum 2: Bank-to-Bank & Petty Cash Contra Flow',
        problem: 'SBI Bank has ₹3,50,000. Transferred ₹1,00,000 from SBI to HDFC (F4 Contra), then withdrew ₹12,000 from HDFC for Petty Cash (F4 Contra). Find SBI, HDFC & Petty Cash.',
        tallyPath: 'Gateway of Tally > Vouchers > F4 Contra',
        steps: [
          'SBI Bank = ₹3,50,000 − ₹1,00,000 = ₹2,50,000',
          'HDFC Bank = ₹1,00,000 − ₹12,000 = ₹88,000',
          'Petty Cash = +₹12,000'
        ],
        answer: 'SBI ₹2,50,000 | HDFC ₹88,000 | Petty Cash ₹12,000 (Total Cash+Bank remains ₹3,50,000 ✅)'
      },
      {
        title: 'Mixed Practice Sum 3: Fixed Asset Credit Purchase vs Depreciation',
        problem: 'Bought Office Laptops ₹45,000 on credit from Dell India Ltd. At month-end, charged ₹4,500 depreciation. Pass both F7 Journal amounts & find Net Laptop Asset Value.',
        tallyPath: 'Gateway of Tally > Vouchers > F7 Journal',
        steps: [
          'Entry 1 (F7): Office Laptops Dr ₹45,000 | Cr Dell India Ltd ₹45,000',
          'Entry 2 (F7): Depreciation A/c Dr ₹4,500 | Cr Office Laptops ₹4,500',
          'Net Asset Value = ₹45,000 − ₹4,500 = ₹40,500'
        ],
        answer: 'Net Office Laptops Asset Value = ₹40,500 | Depreciation Expense = ₹4,500'
      }
    ],
    aiActivity: `AI Challenge - 10 Intentionally Confusing Transactions:
Copy and paste this prompt:
---
"Act as a professional Tally tutor. I am working on Day 5: Complete Accounting Practice.
Please give me 10 intentionally confusing business transactions (e.g. contra vs payment, journal vs purchase, receipt vs contra, drawings, or non-cash assets) and challenge me to identify the correct voucher type.
Present the transactions one-by-one, wait for my response, and then grade my choice and explain the accounting rules."
---`,
    handsOnTask: "Launch Tally Prime, open Vouchers, and practice toggling F4, F5, F6, F7, F8, F9, Alt+F5, and Alt+F6.",
    assignment: `Please record the following 20 mixed entries in Tally Prime, identifying the correct Voucher Type (Contra, Payment, Receipt, Journal, Sales, Purchase) for each:

1. Ramesh started business with cash capital of ₹500,000.
2. Deposited ₹350,000 cash into SBI Current Account.
3. Transferred ₹100,000 from SBI Current Account to HDFC Current Account.
4. Purchased office laptops for ₹45,000 on credit from Dell India Ltd.
5. Paid shop rent of ₹15,000 by check from SBI Account.
6. Purchased goods for cash ₹25,000 from local distributors.
7. Sold goods on credit to customer Raja for ₹38,000.
8. Withdrew ₹12,000 cash from HDFC Account for office petty cash use.
9. Customer Raja paid ₹20,000 of his due balance by check to our SBI Account.
10. Returned damaged goods worth ₹3,500 back to supplier Saraswathi Traders.
11. Customer Murugan returned damaged goods worth ₹2,000 back to us.
12. Paid advertising expenses of ₹6,500 by bank check.
13. Transferred ₹5,000 cash to petty cash box.
14. Paid shop electric bill of ₹4,200 from SBI Account.
15. Paid Dell India Ltd ₹30,000 on account by check from HDFC Account.
16. Sold goods for cash ₹18,000.
17. Purchased office furniture for ₹15,000 from Wood Works on credit.
18. Charged depreciation of ₹4,500 on office laptops.
19. Received bank interest of ₹1,800 credited directly to SBI Account.
20. Withdrew cash ₹8,000 for Ramesh's personal use (Drawings).

Submit a table showing: Transaction No., Voucher Type, Debit Ledger, Credit Ledger, and Amount.`,
    quiz: [
      {
        q: "Which voucher shortcut is used to record a Purchase Return when returning damaged goods back to a supplier?",
        opts: ["Alt + F5 (Debit Note)", "Alt + F6 (Credit Note)", "F9 (Purchase)", "F7 (Journal)"],
        ans: 0,
        exp: "Alt + F5 (Debit Note) is used to record purchase returns to suppliers, debiting the supplier's account to reduce payable dues."
      },
      {
        q: "Which voucher shortcut is used to record a Sales Return when a customer returns goods to your store?",
        opts: ["Alt + F6 (Credit Note)", "Alt + F5 (Debit Note)", "F8 (Sales)", "F5 (Payment)"],
        ans: 0,
        exp: "Alt + F6 (Credit Note) is used to record sales returns from customers, crediting the customer's account to reduce their receivable balance."
      },
      {
        q: "Which voucher type is used for moving money directly from an HDFC bank to an SBI bank account?",
        opts: ["Contra (F4)", "Payment (F5)", "Journal (F7)", "Receipt (F6)"],
        ans: 0,
        exp: "Bank-to-Bank transfers are internal cash-flow adjustments recorded using F4 (Contra), debiting the receiving bank and crediting the giving bank."
      },
      {
        q: "Which voucher is used to record drawings (withdrawing cash for personal household use)?",
        opts: ["Receipt (F6)", "Payment (F5)", "Contra (F4)", "Journal (F7)"],
        ans: 1,
        exp: "Owner drawings represent a cash outflow from the business, recorded in F5 (Payment) by debiting Drawings A/c and crediting Cash/Bank."
      },
      {
        q: "What is the accounting entry to record annual depreciation of ₹5,000 on office computers?",
        opts: ["Debit Depreciation A/c ₹5,000 | Credit Computer A/c ₹5,000 (in F7 Journal)", "Debit Cash A/c ₹5,000 | Credit Depreciation A/c ₹5,000 (in F6 Receipt)", "Debit Computer A/c ₹5,000 | Credit Bank A/c ₹5,000 (in F5 Payment)", "Debit Profit A/c ₹5,000 | Credit Cash A/c ₹5,000 (in F4 Contra)"],
        ans: 0,
        exp: "Depreciation is a non-cash expense: Debit Depreciation Expense (Nominal) and Credit Computer Asset (Real) in F7 Journal."
      }
    ],
    reflection: [
      "I can post bank deposits, withdrawals, and bank-to-bank transfers.",
      "I can enter adjustment entries in Journal voucher.",
      "I completed the 20 mixed entries practice assignment."
    ]
  },
  day6: {
    title: "Day 8 — Inventory Basics: Stock Groups, Categories, Items & Units",
    objectives: [
      "Understand the fundamentals of inventory tracking in Tally Prime.",
      "Create and organize Stock Groups for top-level inventory classification.",
      "Define Stock Categories for parallel and attribute-based grouping.",
      "Configure Simple and Compound Units of Measurement (UoM).",
      "Create Stock Items with opening quantity, rate, unit, and valuation methods."
    ],
    explanation: `Inventory in Tally Prime allows businesses to record, track, and manage physical stock in real-time. By configuring Stock Groups, Stock Categories, Units of Measurement, and Stock Items, businesses gain complete control over quantities, costs, and stock valuation.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. What is Inventory & Stock Hierarchy in Tally?',
        content: '• Inventory Management: Tracking stock items bought, held in godowns, and sold to customers with real-time valuation.\n• Inventory Hierarchy in Tally Prime:\n  1. Stock Groups: Top-level classification (e.g. Medicines, Electronics, Groceries).\n  2. Stock Categories: Parallel classification by specification (e.g. Antibiotics, 500mg, 4K Smart TV).\n  3. Units of Measurement: How goods are measured (e.g. Pcs, Box, Strip, Kg, Litre).\n  4. Stock Items: The actual physical products (e.g. Paracetamol 500mg, Sony 55" TV).',
        icon: 'BookOpen',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Stock Groups vs. Stock Categories',
        content: '• Stock Groups (GOT -> Create -> Stock Group):\n  → Groups items by primary nature or brand (e.g. "Tablets", "Syrups", "Laptops").\n  → You can enable "Should quantities of items be added?" = YES to summarize totals.\n• Stock Categories (GOT -> Create -> Stock Category):\n  → Cross-classifies items across different groups (e.g. "Painkillers", "Pediatric", "16GB RAM").\n  → Enables filtering regardless of which brand or group the item belongs to.',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Units of Measurement: Simple vs. Compound Units',
        leftTitle: 'Simple Units (Single Measure)',
        leftDesc: 'Pathway: GOT -> Create -> Unit -> Type: Simple\n• Symbol: Pcs, Box, Strip, Kg, Nos, Ltr.\n• Formal Name: Pieces, Boxes, Strips, Kilograms.\n• Decimal Places: Set to 0 for pieces/boxes; set to 2 or 3 for weights (e.g. 2.500 Kg).',
        rightTitle: 'Compound Units (Multi-Level)',
        rightDesc: 'Pathway: GOT -> Create -> Unit -> Type: Compound\n• Definition: Combination of two simple units with a conversion factor.\n• Examples:\n  → 1 Box of 10 Strips (1 Box = 10 Strip)\n  → 1 Dozen of 12 Nos (1 Doz = 12 Nos)\n  → 1 Carton of 24 Bottles (1 Ctn = 24 Btl)',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Creating Stock Items Step-by-Step',
        content: 'Pathway: Gateway of Tally -> Create -> Stock Item\n1. Name: Enter item name (e.g. "Amoxicillin 500mg").\n2. Under: Select parent Stock Group (e.g. "Tablets").\n3. Category: Select Stock Category (e.g. "Antibiotics").\n4. Units: Select Base Unit (e.g. "Strip" or "Box of 10 Strip").\n5. Opening Balance: Enter opening Quantity, Rate per unit, and Total Value if stock exists at startup.',
        icon: 'Briefcase',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      },
      {
        type: 'card',
        title: '5. Stock Valuation Methods',
        content: '• Tally Prime automatically calculates closing stock value using your chosen method:\n  → Average Cost (Default): Moving average of purchase prices.\n  → FIFO (First In, First Out): Oldest stock items sold first.\n  → Last Purchase Cost: Valued at most recent supplier rate.\n  → Standard Cost / Price: Pre-determined benchmark rates.',
        icon: 'Bot',
        color: '#ec4899',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      }
    ],
    demonstration: `Follow these steps to create an inventory master structure:
1. Open Tally Prime -> Go to Create -> Unit.
   - Type 'Simple' -> Symbol: 'Nos', Formal Name: 'Numbers'.
   - Type 'Simple' -> Symbol: 'Box', Formal Name: 'Boxes'.
   - Type 'Compound' -> 1 Box = 10 Nos.
2. Go to Create -> Stock Group -> Name: 'Smartphones', Under: 'Primary', Quantities added: 'Yes'.
3. Go to Create -> Stock Category -> Name: '5G Android'.
4. Go to Create -> Stock Item -> Name: 'Redmi Note 13', Under: 'Smartphones', Category: '5G Android', Units: 'Nos', Opening Qty: 15 Nos @ ₹14,000/Nos.
5. Go to Gateway of Tally -> Stock Summary to verify your initial stock balance.`,
    realWorldExample: `A pharmacy store receives 50 boxes of Paracetamol. The accountant configures the Unit as '1 Box = 10 Strips'. When a retail customer buys 2 strips, Tally automatically deducts 2 strips from the total on-hand stock and displays the remaining balance as 49 Boxes and 8 Strips.`,
    aiActivity: `AI Task: Classify products into appropriate stock groups.

Copy and paste this prompt into your AI Assistant:
---
"Act as an experienced inventory management consultant and Tally Prime expert.

Here is a raw list of 15 retail products:
1. Amoxicillin 250mg Suspension (60ml)
2. Dell Wireless Optical Mouse
3. Paracetamol 650mg Tablets
4. HP LaserJet Pro Printer Toner
5. Cough Relief Herbal Syrup (100ml)
6. Samsung Galaxy S24 Ultra (256GB)
7. Cotton Bandage Roll (10cm x 4m)
8. SanDisk 64GB USB 3.0 Flash Drive
9. Vitamin C 500mg Chewable
10. Logitech Mechanical Keyboard
11. Digital Blood Pressure Monitor
12. Ciprofloxacin Eye Drops (5ml)
13. Fast Charging USB-C Cable (1.5m)
14. Azithromycin 500mg Strip
15. Infrared Forehead Thermometer

Please structure and classify these products for Tally Prime:
1. Recommend 4 distinct primary Stock Groups.
2. Recommend appropriate Stock Categories for cross-classification.
3. Define the base Unit of Measurement (Simple and Compound where applicable) for each product.
4. Provide a structured table ready for Tally Prime Stock Item creation."
---`,
    handsOnTask: "Launch Tally Prime, create 3 Units of Measurement (including 1 compound unit), 3 Stock Groups, 2 Stock Categories, and 5 Stock Items with opening quantities. Verify the results in Stock Summary.",
    assignment: `Assignment: Inventory Basics & Master Creation Setup

Please complete the following inventory master setup tasks in Tally Prime:

1. Units Setup:
   - Create Simple Units: (a) Nos, (b) Box, (c) Strip, (d) Kg, (e) Bottle.
   - Create 2 Compound Units: (a) 1 Box = 10 Strips, (b) 1 Carton = 20 Bottles.

2. Stock Groups & Categories:
   - Create 3 Stock Groups: 'Tablets & Capsules', 'Syrups & Liquids', 'Medical Equipment'.
   - Create 3 Stock Categories: 'Prescription Drugs', 'Over-The-Counter (OTC)', 'Diagnostic Devices'.

3. Stock Items Creation (Create 10 Stock Items with the following opening stock):
   - 1. Paracetamol 650mg (Tablets / OTC / 20 Boxes of 10 Strips @ ₹250/Box)
   - 2. Amoxicillin 500mg (Tablets / Prescription / 15 Boxes of 10 Strips @ ₹450/Box)
   - 3. Cough Expectorant 100ml (Syrups / OTC / 40 Bottles @ ₹85/Bottle)
   - 4. Multivitamin Tonic 200ml (Syrups / OTC / 30 Bottles @ ₹130/Bottle)
   - 5. Digital BP Monitor (Medical Equipment / Diagnostic / 10 Nos @ ₹1,400/Nos)
   - 6. Pulse Oximeter (Medical Equipment / Diagnostic / 15 Nos @ ₹650/Nos)
   - 7. Azithromycin 250mg (Tablets / Prescription / 10 Boxes of 10 Strips @ ₹520/Box)
   - 8. Antacid Gel 150ml (Syrups / OTC / 25 Bottles @ ₹95/Bottle)
   - 9. Glucometer Kit (Medical Equipment / Diagnostic / 8 Nos @ ₹950/Nos)
   - 10. Cetirizine 10mg (Tablets / OTC / 25 Boxes of 10 Strips @ ₹180/Box)

4. Verification & Submission:
   - Open Gateway of Tally -> Stock Summary.
   - Submit a summary table of all 10 items showing Group, Unit, Opening Quantity, Rate, and Total Value.`,
    quiz: [
      {
        q: "What is the primary purpose of a 'Compound Unit' in Tally Prime?",
        opts: ["To calculate GST tax automatically", "To define a relationship between two simple units (e.g. 1 Box = 10 Strips)", "To assign multiple godowns to an item", "To value closing stock at market rate"],
        ans: 1,
        exp: "Compound units represent a fixed conversion relationship between two simple units (such as 1 Box = 10 Strips or 1 Dozen = 12 Nos)."
      },
      {
        q: "Where in Tally Prime do you configure whether quantities of items inside a group should be added together?",
        opts: ["Stock Group Creation / Alteration screen", "F12 Configuration only", "Stock Summary Display", "Company Features (F11)"],
        ans: 0,
        exp: "In the Stock Group Creation/Alteration screen, setting 'Should quantities of items be added?' to Yes enables group quantity aggregation."
      },
      {
        q: "What is the key difference between a Stock Group and a Stock Category?",
        opts: ["Stock Groups classify items by primary nature/brand; Stock Categories enable parallel cross-classification", "Stock Groups are for services; Stock Categories are for goods", "Stock Groups require GST; Stock Categories do not", "There is no difference"],
        ans: 0,
        exp: "Stock Groups organize items hierarchically by primary family/brand, while Stock Categories allow parallel classification across multiple groups."
      },
      {
        q: "What is the default stock valuation method in Tally Prime?",
        opts: ["LIFO (Last In First Out)", "Average Cost", "Standard Cost", "Monthly Average"],
        ans: 1,
        exp: "By default, Tally Prime values closing inventory using the Average Cost method unless customized in the item master."
      },
      {
        q: "Which screen in Tally Prime gives an instant overview of total quantity, rate, and valuation of all stock on hand?",
        opts: ["Gateway of Tally -> Stock Summary", "Gateway of Tally -> Balance Sheet", "Display More Reports -> Day Book", "Chart of Accounts -> Ledgers"],
        ans: 0,
        exp: "The Stock Summary screen displays real-time on-hand inventory quantities, average rates, and total stock valuation."
      }
    ],
    reflection: [
      "I understand the difference between Stock Groups, Categories, Units, and Items.",
      "I can create Simple and Compound Units of Measurement.",
      "I know how to configure opening stock quantities and rates.",
      "I completed the inventory master classification assignment."
    ]
  },
  day7: {
    title: "Day 9 — Godown & Batch Management: Multi-Location, Batches & Expiry",
    objectives: [
      "Enable and manage multi-location Godowns/Warehouses in Tally Prime.",
      "Configure Batch-wise details with Manufacturing (Mfg) and Expiry (Exp) dates.",
      "Record inter-godown stock transfers using the Stock Journal Voucher (Alt + F7).",
      "Monitor stock balances across locations and audit near-expiry batches.",
      "Identify common stock-management vulnerabilities and bottlenecks."
    ],
    explanation: `Multi-location and batch management allow businesses to track physical goods across multiple godowns (warehouses, retail stores, cold storage) while strictly monitoring batch numbers, manufacturing dates, and shelf-life expiration dates.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. What are Godowns (Locations) in Tally Prime?',
        content: '• Godown / Location: Physical spaces where inventory items are stored (e.g. "Main Warehouse", "Showroom Floor", "Cold Storage", "Theni Branch").\n• Enable Godowns: Press F11 (Company Features) -> Set "Enable Godowns" = YES.\n• Create Godowns (GOT -> Create -> Godown):\n  → Name: Enter godown name.\n  → Under: Primary (or nested under a parent regional hub).',
        icon: 'BookOpen',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Batch-wise Details & Expiry Dates Configuration',
        content: '• Enable Batches in F11: Set "Enable Batches" = YES and "Maintain Expiry Dates for Batches" = YES.\n• In Stock Item Master:\n  → Set "Maintain in Batches" = YES.\n  → Set "Track date of manufacturing" = YES.\n  → Set "Use expiry dates" = YES.\n• Every time you purchase or sell this item, Tally prompts for Batch Number, Mfg Date, and Expiry Date.',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Stock Journal Voucher (Alt + F7) for Stock Transfers',
        leftTitle: 'Source (Consumption) Side',
        leftDesc: 'Left side of Stock Journal:\n• Select Source Godown where goods currently sit.\n• Select Stock Item, Batch No., Quantity, and Rate.\n• This deducts stock from the origin location.',
        rightTitle: 'Destination (Production) Side',
        rightDesc: 'Right side of Stock Journal:\n• Select Destination Godown where goods are arriving.\n• Select Stock Item, Batch No., Quantity, and Rate.\n• This adds stock to the receiving location without altering overall company quantities.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Tracking Multi-Location Stock & Expiry Reports',
        content: '• Godown Summary: GOT -> Display More Reports -> Inventory Books -> Godowns (View stock breakdown per warehouse).\n• Batch Summary: GOT -> Display More Reports -> Inventory Books -> Batch (Inspect individual batch balances and expiration dates).\n• Expired Stock Warning: Tally flags or prevents billing of expired batches during sales invoicing.',
        icon: 'Briefcase',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      }
    ],
    demonstration: `Practice Godowns, Batches, and Stock Transfers:
1. Press F11 -> Enable 'Maintain Godowns' = YES. Enable 'Enable Batches' = YES.
2. Go to Create -> Godown -> Create 'Central Warehouse' and 'Front Retail Counter'.
3. Create Stock Item 'Dolo 650mg' -> Set 'Maintain in batches' = YES -> 'Use expiry dates' = YES.
4. Enter opening balance: 100 Strips in 'Central Warehouse', Batch 'DL-2026', Mfg: '01-Jan-2026', Exp: '31-Dec-2027' @ ₹20/Strip.
5. Go to Vouchers -> Press Alt+F7 (Stock Journal) -> Transfer 40 Strips from 'Central Warehouse' to 'Front Retail Counter'.
6. Check GOT -> Display More Reports -> Inventory Books -> Godowns to verify split balances.`,
    realWorldExample: `A medical distributor receives 500 vials of insulin stored in 'Cold Storage Godown'. When local clinics request stock, 50 vials are transferred to 'Dispatch Godown' using Stock Journal (Alt+F7). The batch number and expiry date carry over automatically, ensuring FIFO dispensing and zero expired stock loss.`,
    aiActivity: `AI Activity: Identify possible stock-management issues.

Copy and paste this prompt into your AI Assistant:
---
"Act as a Senior Supply Chain & Inventory Audit Specialist.

Here is a multi-location stock audit report for a retail distributor operating 3 godowns (Central Depot, Branch Store, Transit Godown):

Product A (Amoxicillin 500mg):
- Central Depot: 250 Boxes | Batch: BX-101 | Mfg: Oct-2024 | Exp: Apr-2026 (Expiring in 30 days) | Monthly Sales: 20 Boxes.
- Branch Store: 5 Boxes | Batch: BX-205 | Mfg: Jan-2026 | Exp: Jan-2028 | Daily demand: 8 Boxes (Stockout imminent).

Product B (Blood Pressure Monitors):
- Central Depot: 120 Units | Cost: ₹1,500/unit | Monthly Sales: 2 Units (Holding duration: 9 months).
- Branch Store: 0 Units.

Product C (Syrups):
- Transit Godown: 100 Bottles recorded 45 days ago, still showing in transit without receipt confirmation.

Please analyze this inventory report and identify:
1. 5 critical stock-management vulnerabilities and financial risks.
2. The root cause of the imminent stockout vs. near-expiry bottleneck for Product A.
3. An action plan to liquidate Product B (slow-moving capital lockup).
4. Reconciliation steps for Transit Godown discrepancies."
---`,
    handsOnTask: "Enable Godowns and Batches in Tally Prime. Create 2 Godowns ('Main Depot' and 'Store Shelf'), create a batch-enabled item with Mfg and Expiry dates, and record a stock transfer of 20 units via Stock Journal (Alt+F7).",
    assignment: `Assignment: Create a multi-location inventory system.

Please complete the following multi-location inventory setup and transfer workflow in Tally Prime:

1. Enable Features (F11):
   - Enable Godowns: YES
   - Enable Batches: YES
   - Maintain Expiry Dates: YES

2. Godown Network Setup:
   - Create 3 Godowns: (a) 'Central Warehouse', (b) 'Town Retail Shop', (c) 'Cold Storage Unit'.

3. Batch-Enabled Stock Items (Create 4 items with opening stock in Central Warehouse / Cold Storage):
   - Item 1: 'Ceftriaxone Injection 1g' (Under: Injections / Godown: Cold Storage / Qty: 200 Vials / Batch: CF-901 / Mfg: 01-Jan-2026 / Exp: 31-Dec-2027 / Rate: ₹85)
   - Item 2: 'Azithromycin 500mg' (Under: Tablets / Godown: Central Warehouse / Qty: 150 Boxes / Batch: AZ-442 / Mfg: 01-Feb-2026 / Exp: 31-Jan-2028 / Rate: ₹320)
   - Item 3: 'Pediatric Cough Syrup' (Under: Syrups / Godown: Central Warehouse / Qty: 100 Bottles / Batch: CS-110 / Mfg: 01-Mar-2026 / Exp: 31-Aug-2027 / Rate: ₹75)
   - Item 4: 'Insulin Glargine 100IU' (Under: Diabetes / Godown: Cold Storage / Qty: 80 Pens / Batch: IN-552 / Mfg: 01-Jan-2026 / Exp: 30-Jun-2027 / Rate: ₹550)

4. Stock Transfer Vouchers (Alt + F7):
   - Transfer 1: Move 50 Boxes of Azithromycin from 'Central Warehouse' to 'Town Retail Shop'.
   - Transfer 2: Move 30 Bottles of Pediatric Cough Syrup from 'Central Warehouse' to 'Town Retail Shop'.
   - Transfer 3: Move 25 Pens of Insulin from 'Cold Storage Unit' to 'Town Retail Shop'.

5. Reporting & Verification:
   - Go to Display More Reports -> Inventory Books -> Godowns.
   - Submit a screenshot or table displaying the stock breakdown in each of the 3 godowns.`,
    quiz: [
      {
        q: "Which voucher type is used in Tally Prime to transfer stock from one godown to another?",
        opts: ["Receipt Voucher (F6)", "Stock Journal Voucher (Alt + F7)", "Payment Voucher (F5)", "Physical Stock Voucher (Ctrl + F7)"],
        ans: 1,
        exp: "The Stock Journal Voucher (Alt + F7) allows transferring stock between Source (Consumption) and Destination (Production) godowns."
      },
      {
        q: "Which company feature in F11 must be enabled to track manufacturing and expiry dates of products?",
        opts: ["Enable Batches & Maintain Expiry Dates", "Enable Order Processing", "Enable Cost Centres", "Enable Job Costing"],
        ans: 0,
        exp: "Enabling 'Enable Batches' and 'Maintain Expiry Dates for Batches' in F11 activates batch, mfg, and expiry tracking."
      },
      {
        q: "What happens on the overall company stock balance when a Stock Journal transfer is recorded between two godowns?",
        opts: ["Total company stock quantity increases", "Total company stock quantity decreases", "Total company stock remains unchanged, but location-wise balances are updated", "All items are marked as expired"],
        ans: 2,
        exp: "Stock Journal transfers move goods internally between locations without altering the total company-wide inventory balance."
      },
      {
        q: "Where can you view the detailed batch-wise stock balance along with manufacturing and expiration dates?",
        opts: ["Gateway of Tally -> Balance Sheet", "Display More Reports -> Inventory Books -> Batch", "Display More Reports -> Day Book", "Chart of Accounts -> Ledgers"],
        ans: 1,
        exp: "Display More Reports -> Inventory Books -> Batch provides a comprehensive breakdown of all batches, quantities, and expiry dates."
      },
      {
        q: "If a batch has passed its expiry date, what is the best practice in Tally Prime during sales invoicing?",
        opts: ["Tally automatically issues a discount", "Tally warns or restricts selecting the expired batch to prevent illegal/unsafe sales", "Tally deletes the stock item", "Tally converts the item to cash"],
        ans: 1,
        exp: "Tally Prime warns the user and restricts billing expired batches during sales voucher entry to protect business compliance."
      }
    ],
    reflection: [
      "I can create multiple godowns and configure hierarchical locations.",
      "I know how to maintain batch numbers, manufacturing dates, and expiry dates.",
      "I can record inter-godown transfers using Stock Journal (Alt+F7).",
      "I completed the multi-location inventory system assignment."
    ]
  },
  day8: {
    title: "Day 10 — Inventory Transactions: Purchases, Sales & Stock Movement",
    objectives: [
      "Switch between Accounting Invoice, Item Invoice, and As Voucher modes using Ctrl+H.",
      "Record inventory purchase vouchers (F9) with item name, godowns, batches, and rates.",
      "Record inventory sales invoices (F8) with automatic stock deduction and billing.",
      "Track inward and outward stock movements in real-time.",
      "Audit inventory reports including Movement Analysis and Item-wise Registers."
    ],
    explanation: `Inventory transactions integrate accounting with physical stock movements. Recording purchases (F9) increases inventory in the designated godown, while sales (F8) automatically updates cost of goods sold, reduces on-hand quantities, and calculates gross profit.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Invoice Modes in Tally Prime (Ctrl + H)',
        content: 'Press Ctrl + H (Change Mode) in Purchase (F9) or Sales (F8) to select:\n• Item Invoice: Used when billing physical goods (shows Item Name, Godown, Batch, Qty, Rate, Amount).\n• Accounting Invoice: Used for service billing without inventory items (shows Ledger Name and Amount).\n• As Voucher: Traditional Debit/Credit double entry format.',
        icon: 'BookOpen',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Inventory Purchase Entry (F9)',
        content: 'Workflow for Recording Purchase (F9):\n1. Supplier Invoice No. & Date.\n2. Party A/c Name: Select Supplier ledger (under Sundry Creditors).\n3. Purchase Ledger: Select "Purchase Account".\n4. Name of Item: Select Stock Item -> Choose Godown -> Choose Batch No -> Enter Qty & Rate.\n5. Press Ctrl+A to save. (Stock increases immediately in the selected godown).',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'card',
        title: '3. Inventory Sales Invoice Entry (F8)',
        content: 'Workflow for Recording Sales (F8):\n1. Party A/c Name: Select Customer ledger (under Sundry Debtors) or "Cash".\n2. Sales Ledger: Select "Sales Account".\n3. Name of Item: Select Stock Item -> Choose Godown to dispatch from -> Select active Batch -> Enter Qty & Selling Rate.\n4. Press Ctrl+A to save. (Stock decreases in godown, generating revenue and calculating profit).',
        icon: 'ShoppingCart',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      },
      {
        type: 'card',
        title: '4. Stock Reports & Movement Tracking',
        content: '• Stock Summary: Real-time on-hand stock position.\n• Movement Analysis (GOT -> Display More Reports -> Inventory Books -> Movement Analysis):\n  → Item-wise Movement: Shows suppliers bought from, customers sold to, and average buying/selling rates.\n  → Group-wise Movement: Analyzes category velocity.\n• Stock Register: Inward, Outward, and Closing stock balances.',
        icon: 'Briefcase',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      }
    ],
    demonstration: `Follow these entry steps:
1. Go to Vouchers -> Press F9 (Purchase). Press Ctrl+H and select 'Item Invoice'.
2. Select Party 'Apollo Healthcare Distributors'.
3. Select Item 'Paracetamol 650mg' -> Godown 'Main Warehouse' -> Batch 'PAR-2026' -> Qty '50 Boxes' @ ₹200/Box.
4. Press Ctrl+A to save purchase.
5. Press F8 (Sales) -> Select Party 'Murugan Medicals' -> Select 'Paracetamol 650mg' -> Godown 'Main Warehouse' -> Batch 'PAR-2026' -> Qty '20 Boxes' @ ₹300/Box.
6. Check GOT -> Stock Summary to see 30 Boxes remaining, with Gross Profit of ₹2,000 recorded automatically.`,
    realWorldExample: `A retail store buys 100 units of LED bulbs @ ₹120 each. When selling 15 units to a customer @ ₹180 in F8, Tally records ₹2,700 sales revenue, reduces stock to 85 units, records ₹1,800 cost of sales, and recognizes ₹900 gross margin instantly.`,
    aiActivity: `AI Activity: Validate inventory transactions and stock movements.

Copy and paste this prompt into your AI Assistant:
---
"Act as a Senior Inventory Accounting Trainer. 

I am practicing 5 complex inventory transactions in Tally Prime:
1. Purchased 100 units of Product A @ ₹500 on credit with 5% trade discount.
2. Sold 30 units of Product A @ ₹750 on cash.
3. Returned 5 defective units back to the supplier (Purchase Return / Debit Note).
4. Customer returned 2 units back to our store (Sales Return / Credit Note).
5. Transferred 20 units from Warehouse to Showroom.

Please verify and explain:
1. What is the exact closing quantity and total valuation remaining in stock?
2. What are the debit and credit ledger accounts affected in each transaction?
3. What is the calculated Gross Profit from these sales?"
---`,
    handsOnTask: "Open Tally Prime, record 2 Purchase vouchers with Item Invoice mode and 2 Sales invoices with godown allocations. Audit the resulting stock movements in Stock Summary.",
    assignment: `Assignment: Complete 20 inventory transactions.

Record the following 20 practical inventory transactions in Tally Prime using Item Invoice mode (Educational Mode dates 1st, 2nd, 31st):

Purchases (F9):
1. Purchased 50 Boxes of 'Paracetamol 650mg' @ ₹200/Box from Apex Pharma to 'Central Warehouse'.
2. Purchased 40 Bottles of 'Amoxicillin Syrup' @ ₹65/Bottle from MedSupply Ltd to 'Central Warehouse'.
3. Purchased 20 Nos of 'Digital Thermometers' @ ₹220/Nos from HealthTech Co to 'Town Store'.
4. Purchased 30 Boxes of 'Cough Lozenges' @ ₹150/Box for cash to 'Town Store'.
5. Purchased 60 Vials of 'Vitamin B12' @ ₹90/Vial from Apex Pharma to 'Central Warehouse'.
6. Purchased 25 Nos of 'Pulse Oximeters' @ ₹500/Nos from HealthTech Co to 'Central Warehouse'.
7. Purchased 100 Strips of 'Antacid Tablets' @ ₹35/Strip from MedSupply Ltd to 'Town Store'.
8. Purchased 15 Units of 'Vaporizers' @ ₹350/Unit for cash to 'Town Store'.

Sales (F8):
9. Sold 20 Boxes of 'Paracetamol 650mg' @ ₹300/Box to Murugan Pharmacy on credit from 'Central Warehouse'.
10. Sold 15 Bottles of 'Amoxicillin Syrup' @ ₹110/Bottle for cash from 'Central Warehouse'.
11. Sold 8 Nos of 'Digital Thermometers' @ ₹380/Nos to City Clinic from 'Town Store'.
12. Sold 12 Boxes of 'Cough Lozenges' @ ₹240/Box for cash from 'Town Store'.
13. Sold 25 Vials of 'Vitamin B12' @ ₹160/Vial to Murugan Pharmacy from 'Central Warehouse'.
14. Sold 10 Nos of 'Pulse Oximeters' @ ₹850/Nos to City Clinic from 'Central Warehouse'.
15. Sold 40 Strips of 'Antacid Tablets' @ ₹60/Strip for cash from 'Town Store'.
16. Sold 5 Units of 'Vaporizers' @ ₹550/Unit for cash from 'Town Store'.

Returns & Stock Transfers:
17. Returned 5 Boxes of 'Paracetamol 650mg' back to Apex Pharma (Alt+F5 Debit Note).
18. Customer Murugan Pharmacy returned 2 Boxes of 'Paracetamol 650mg' (Alt+F6 Credit Note).
19. Transferred 15 Boxes of 'Paracetamol 650mg' from 'Central Warehouse' to 'Town Store' (Alt+F7 Stock Journal).
20. Transferred 10 Nos of 'Pulse Oximeters' from 'Central Warehouse' to 'Town Store' (Alt+F7 Stock Journal).

Submit your final Stock Summary table showing Closing Quantity, Value, and Profit & Loss report showing Gross Profit.`,
    quiz: [
      {
        q: "Which shortcut key in Tally Prime toggles between Item Invoice and Accounting Invoice mode?",
        opts: ["Ctrl + H (Change Mode)", "Alt + F1", "F12 (Configure)", "Ctrl + A"],
        ans: 0,
        exp: "Ctrl + H (Change Mode) allows switching between Item Invoice, Accounting Invoice, and As Voucher modes."
      },
      {
        q: "What happens automatically to inventory levels when a Sales Invoice (F8) is recorded in Item Invoice mode?",
        opts: ["Stock quantity increases in the selected godown", "Stock quantity decreases in the selected godown and Gross Profit is calculated", "Stock levels remain unchanged until end of month", "Stock is marked as lost"],
        ans: 1,
        exp: "Recording a sales invoice automatically deducts stock from the specified godown and updates the trading account gross profit."
      },
      {
        q: "Which voucher type is used to record a purchase return of inventory items back to the vendor?",
        opts: ["Alt + F5 (Debit Note)", "Alt + F6 (Credit Note)", "F9 (Purchase)", "F7 (Journal)"],
        ans: 0,
        exp: "Alt + F5 (Debit Note) in Item Invoice mode is used to return goods to suppliers, reducing both payable liability and stock quantity."
      },
      {
        q: "Where can you see a detailed analysis of all buyers and suppliers for a particular stock item along with average rates?",
        opts: ["Display More Reports -> Inventory Books -> Movement Analysis -> Item Analysis", "Gateway of Tally -> Balance Sheet", "Gateway of Tally -> Day Book", "Chart of Accounts"],
        ans: 0,
        exp: "Movement Analysis (under Inventory Books) provides detailed item-level customer, supplier, and rate velocity reports."
      },
      {
        q: "If you purchase 100 units @ ₹50 and sell 40 units @ ₹80, what is the Gross Profit calculated by Tally?",
        opts: ["₹3,200", "₹1,200 (₹3,200 Sales - ₹2,000 Cost)", "₹5,000", "₹800"],
        ans: 1,
        exp: "Gross Profit = Sales (40 * ₹80 = ₹3,200) - Cost of Goods Sold (40 * ₹50 = ₹2,000) = ₹1,200."
      }
    ],
    reflection: [
      "I know how to toggle Item Invoice mode using Ctrl+H.",
      "I can record inventory purchases and sales with godown allocations.",
      "I can record purchase and sales returns with Debit and Credit notes.",
      "I completed the 20 inventory transactions assignment."
    ]
  },
  day9: {
    title: "Day 11 — Inventory Analysis: Stock Summary, Movement & Velocity",
    objectives: [
      "Navigate and interpret the Stock Summary report (`GOT -> Stock Summary`).",
      "Analyze Closing Stock valuation and evaluate different costing methods.",
      "Perform Stock Movement Analysis across Groups, Categories, and Items.",
      "Identify Fast-Moving, Slow-Moving, and Non-Moving (Dead Stock) items.",
      "Extract actionable inventory insights to optimize working capital and reorder levels."
    ],
    explanation: `Inventory Analysis transforms raw stock data into strategic business intelligence. By analyzing Stock Summary, Movement Velocity, and Turnover Ratios, business owners can eliminate dead stock, avoid stockouts, and maximize return on inventory investment.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Navigating the Stock Summary Report',
        content: '• Pathway: Gateway of Tally -> Stock Summary (press S from GOT).\n• Features:\n  → Displays opening, inwards, outwards, and closing stock balances for every group.\n  → Press Alt + F1 / Alt + F5 for hierarchical group expansion.\n  → Press Enter on any stock group/item to drill down into monthly stock registers.',
        icon: 'BookOpen',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Configuring Stock Summary for Deep Analysis (F12)',
        content: 'Press F12 in Stock Summary to customize views:\n• Show Opening Balance: Compare current stock with starting position.\n• Show Goods Inwards & Outwards: Inspect total procurement and sales velocity.\n• Show Gross Profit: Calculate gross profit and margin % per item line.\n• Valuation Method: Switch between FIFO, Average Cost, and Last Purchase Cost to see impact on net worth.',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Fast-Moving vs. Slow-Moving vs. Dead Stock',
        leftTitle: 'Fast-Moving Products (High Velocity)',
        leftDesc: '• Characteristics: High inventory turnover ratio, sold within 7-15 days.\n• Strategy: Maintain safety buffer stock, set automated reorder thresholds, negotiate volume discounts with vendors.\n• Examples: Paracetamol, Fast-charging cables, Daily grocery items.',
        rightTitle: 'Slow-Moving / Dead Stock (Low Velocity)',
        rightDesc: '• Characteristics: Low turnover, held in godowns for >60-90 days, locking up cash flow.\n• Strategy: Run promotional bundling, offer clearance discounts, return to supplier before expiry.\n• Examples: Expensive specialized equipment, off-season goods.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Movement Analysis & Turnover Ratio',
        content: '• Movement Analysis: GOT -> Display More Reports -> Inventory Books -> Movement Analysis.\n• Inventory Turnover Ratio (ITR): Cost of Goods Sold / Average Inventory.\n  → High ITR: Excellent inventory efficiency and strong sales.\n  → Low ITR: Overstocking, obsolete inventory, or slow customer demand.',
        icon: 'Briefcase',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      }
    ],
    demonstration: `Practical analysis steps in Tally Prime:
1. Open Tally Prime -> Go to Stock Summary.
2. Press Alt+F1 to view full item breakdown.
3. Press F12 -> Set 'Show Opening Balance' = YES, 'Show Inwards' = YES, 'Show Outwards' = YES, 'Show Gross Profit' = YES.
4. Review which items generated the highest gross margin %.
5. Go to GOT -> Display More Reports -> Inventory Books -> Movement Analysis -> Select 'Stock Item Analysis' to inspect customer sales velocity.`,
    realWorldExample: `A retail medical store audits its Stock Summary at month end. Paracetamol turned over 6 times this month with a 35% margin (Fast-moving). An expensive wheelchair has remained in the showroom for 4 months with zero sales (Dead stock). The owner uses this insight to reorder Paracetamol in bulk and marks down the wheelchair by 15% to recover cash capital.`,
    aiActivity: `AI Activity: Give a stock report to AI and ask for business insights.

Copy and paste this prompt into your AI Assistant:
---
"Act as a Chief Inventory & Financial Analyst.

Here is the monthly Stock Summary and Movement Report of our retail electronics store:

Product Data (Opening | Inwards | Outwards | Closing | Avg Purchase Cost | Selling Price):
1. Smartphone Model X: Opening: 20 | Inwards: 50 | Outwards: 65 | Closing: 5 | Cost: ₹15,000 | Price: ₹18,500
2. Bluetooth Earbuds: Opening: 40 | Inwards: 100 | Outwards: 125 | Closing: 15 | Cost: ₹800 | Price: ₹1,400
3. 65-inch OLED TV: Opening: 6 | Inwards: 0 | Outwards: 1 | Closing: 5 | Cost: ₹95,000 | Price: ₹1,15,000
4. Screen Protectors: Opening: 100 | Inwards: 200 | Outwards: 270 | Closing: 30 | Cost: ₹40 | Price: ₹150
5. VR Gaming Headset: Opening: 12 | Inwards: 0 | Outwards: 0 | Closing: 12 | Cost: ₹32,000 | Price: ₹42,000

Please provide a comprehensive inventory intelligence report:
1. Identify the Top 2 Fast-Moving items and calculate their Gross Profit Contribution.
2. Identify the Top 2 Slow-Moving / Dead-Stock risks and calculate the locked-up capital.
3. Calculate the Inventory Turnover Velocity for each category.
4. Give 5 actionable recommendations for procurement, reorder levels, and cash flow optimization."
---`,
    handsOnTask: "Open Stock Summary in Tally Prime, press F12 to display Inwards, Outwards, and Gross Profit columns, and inspect the Movement Analysis report for 2 items.",
    assignment: `Assignment: Identify 5 inventory insights.

Based on your practice company's Stock Summary and Movement Analysis reports in Tally Prime, analyze the data and submit a structured report detailing 5 key inventory insights:

1. Insight 1: Highest Profitability Product:
   - Identify the stock item with the highest Gross Profit percentage.
   - List its Total Outward Sales, Cost of Sales, Gross Margin, and Margin %.

2. Insight 2: Fast-Moving Volume Leader:
   - Identify the item with the highest turnover speed (fastest outward sales compared to stock on hand).
   - What is its remaining closing stock, and how many days of inventory remain before stockout?

3. Insight 3: Slow-Moving / Dead Stock Capital Lockup:
   - Identify an item that had low or zero outward movement during the month.
   - Calculate total capital locked in this item (Closing Qty * Rate).
   - Propose a discount or bundling strategy to liquidate this stock.

4. Insight 4: Reorder Level & Buffer Stock Recommendation:
   - Identify any item where closing stock has dropped below 20% of monthly demand.
   - Recommend a specific reorder quantity and safety stock threshold.

5. Insight 5: Valuation Discrepancy & Holding Cost Impact:
   - Switch the Stock Summary valuation method in F12 from 'Average Cost' to 'FIFO' and 'Last Purchase Cost'.
   - Record the difference in total closing stock valuation and explain how it affects the balance sheet.`,
    quiz: [
      {
        q: "Where in Tally Prime can you view total opening stock, inwards, outwards, closing stock, and gross profit on a single screen?",
        opts: ["Stock Summary (configured via F12)", "Gateway of Tally -> Day Book", "Chart of Accounts -> Ledgers", "Balance Sheet"],
        ans: 0,
        exp: "Pressing F12 in Stock Summary allows enabling Opening, Inward, Outward, Closing, and Gross Profit columns together."
      },
      {
        q: "What does a high Inventory Turnover Ratio indicate about a product?",
        opts: ["The product is slow-moving and locks up capital", "The product is fast-moving, sold quickly, and managed efficiently", "The product has expired", "The product has high tax rates"],
        ans: 1,
        exp: "A high turnover ratio means goods are sold and replenished rapidly, indicating strong market demand and low holding costs."
      },
      {
        q: "Which report in Tally Prime shows which customers bought a particular stock item and at what average selling price?",
        opts: ["Display More Reports -> Inventory Books -> Movement Analysis -> Stock Item Analysis", "Gateway of Tally -> Trial Balance", "Display More Reports -> Day Book", "Alt + K -> Company Masters"],
        ans: 0,
        exp: "Stock Item Movement Analysis details specific customer purchase histories, quantities, rates, and turnover percentages."
      },
      {
        q: "What is 'Dead Stock' in retail inventory management?",
        opts: ["Items that have high customer demand", "Items that remain unsold for prolonged periods with zero turnover, tying up working capital", "Items that are currently in transit between godowns", "Items purchased on cash discount"],
        ans: 1,
        exp: "Dead stock refers to obsolete or unsold inventory that sits idle in warehouses, locking up capital and risking deterioration."
      },
      {
        q: "What is the key benefit of analyzing Gross Profit % per stock item in Stock Summary?",
        opts: ["It identifies which products generate the highest profit margins to prioritize in sales and marketing", "It deletes low-margin items automatically", "It calculates GST refund", "It changes bank interest"],
        ans: 0,
        exp: "Item-wise gross profit analysis reveals which products deliver the highest return, helping optimize pricing and sales focus."
      }
    ],
    reflection: [
      "I can customize and navigate the Stock Summary report with F12.",
      "I understand how to calculate and interpret Inventory Turnover and Velocity.",
      "I can perform Movement Analysis across items and customer ledgers.",
      "I completed the 5 inventory insights analysis assignment."
    ]
  },
  day10: {
    title: "Day 12 — 🟦 Mini Project: Medical Store Inventory",
    objectives: [
      "Create and configure a complete pharmaceutical inventory company: 'Health Medical Store'.",
      "Setup pharmaceutical Stock Groups, Categories, Units, Batches, and Expiry Tracking.",
      "Manage a multi-godown storage infrastructure (Central AC Godown, Cold Storage, Counter Shelf).",
      "Record realistic pharmaceutical Purchases, Sales Invoices, and Inter-Godown Stock Transfers.",
      "Execute an automated AI inventory audit to identify low-stock items, slow-moving lines, and expiry risks."
    ],
    explanation: `Mini Project 4 simulates managing the complete inventory operations for 'Health Medical Store'. You will configure pharmaceutical items with strict batch numbers, manufacturing/expiry dates, multi-location godown transfers, dispensing sales, and run an inventory risk analysis.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Project Scenario: Health Medical Store',
        content: 'You are appointed as the Inventory & Accounts Manager for "Health Medical Store", a high-volume retail pharmacy and surgical distributor in Theni, Tamil Nadu. The business maintains 3 specialized storage godowns:\n• Godown 1: Central AC Godown (Bulk tablets, capsules, and dressings).\n• Godown 2: Cold Storage Refrigerator (Insulin, vaccines, and biologics at 2-8°C).\n• Godown 3: Front Counter Dispensing Shelf (Ready stock for retail customer billing).',
        icon: 'Briefcase',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Pharmaceutical Master Setup Requirements',
        content: '• Stock Groups: Tablets & Capsules, Pediatric Syrups, Injectables & Biologics, Surgical & Diagnostics.\n• Units of Measure:\n  → Simple: Strip, Bottle, Vial, Nos, Box.\n  → Compound: 1 Box = 10 Strips, 1 Carton = 20 Bottles.\n• Batch & Expiry: Enable Batches = YES and Maintain Expiry Dates = YES for all medicines.',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'card',
        title: '3. Multi-Godown Storage Layout & Stock Transfer Flow',
        content: '• Inward Purchases: Bulk goods arrive at "Central AC Godown" and "Cold Storage".\n• Internal Transfers (Alt + F7): Stock transferred daily to "Front Counter Dispensing Shelf" to replenish retail inventory.\n• Retail & Wholesale Billing (F8): Prescriptions dispensed directly from Front Counter or Cold Storage.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Inventory Risk & Audit Checklist',
        content: '• Low-Stock Risk: Flag medicines below minimum safety threshold.\n• Near-Expiry Risk: Identify batches expiring within 60-90 days for return-to-vendor or clearance.\n• Dead-Stock Risk: Track non-moving surgical items tying up working capital.',
        icon: 'Sliders',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      }
    ],
    demonstration: `Full Workflow Walkthrough for Health Medical Store:
1. Create Company 'Health Medical Store', State: 'Tamil Nadu'.
2. Press F11 -> Enable 'Maintain Godowns' = YES, 'Enable Batches' = YES, 'Maintain Expiry Dates' = YES.
3. Create 3 Godowns: 'Central AC Godown', 'Cold Storage', 'Front Counter Shelf'.
4. Create Units and 8 Medicine Stock Items with batch and expiry tracking enabled.
5. Record 4 Inward Purchases (F9) from pharmaceutical distributors into Central/Cold storage.
6. Record 2 Stock Transfers (Alt+F7) replenishing Front Counter Shelf.
7. Record 4 Retail Sales Invoices (F8) dispensing medicines to patients.
8. Generate Stock Summary, Batch Summary, and Profit & Loss report.`,
    realWorldExample: `A customer visits Health Medical Store with a prescription for Insulin and Azithromycin. The pharmacist bills from Front Counter Shelf and Cold Storage. Tally selects the earliest expiring valid batch (FIFO), updates batch balances, calculates 32% profit margin, and prints an itemized GST invoice.`,
    aiActivity: `AI Challenge: Analyse stock and identify: Low-stock items, Slow-moving items, Possible expiry risks.

Copy and paste this prompt template into your AI Assistant:
---
"Act as a Senior Hospital Pharmacist and Chief Inventory Auditor.

I am completing Mini Project: Medical Store Inventory for 'Health Medical Store'. 
Here is our month-end inventory report:

1. Amoxicillin 500mg: Closing: 8 Boxes | Batch: AM-202 | Exp: May-2026 (60 days left) | Monthly Sales: 40 Boxes | Min Threshold: 20 Boxes.
2. Paracetamol 650mg: Closing: 3 Boxes | Batch: PC-881 | Exp: Dec-2027 | Monthly Sales: 65 Boxes | Min Threshold: 25 Boxes.
3. Insulin Glargine 100IU: Closing: 22 Pens (Cold Storage) | Batch: IN-904 | Exp: Oct-2026 | Monthly Sales: 10 Pens | Min Threshold: 10 Pens.
4. Pediatric Cough Syrup: Closing: 55 Bottles | Batch: CS-301 | Exp: Nov-2027 | Monthly Sales: 8 Bottles | Min Threshold: 15 Bottles.
5. Digital BP Monitor: Closing: 14 Nos | Cost: ₹1,600 | Exp: N/A | Monthly Sales: 1 Nos | Min Threshold: 3 Nos.
6. Ceftriaxone 1g Inj: Closing: 5 Vials (Cold Storage) | Batch: CF-112 | Exp: Jun-2026 | Monthly Sales: 35 Vials | Min Threshold: 20 Vials.

Please execute a comprehensive clinical & commercial inventory audit:
1. Low-Stock Items: Identify items facing immediate stockout risk and calculate required emergency reorder quantities.
2. Slow-Moving & Dead Stock: Identify items with capital stagnation and excess holding cost.
3. Expiry Risks: Highlight batches nearing expiry and outline a step-by-step Return-to-Vendor (RTV) or markdown protocol.
4. Multi-Godown Logistics: Provide 3 rules for maintaining cold chain integrity and front-counter replenishment."
---`,
    handsOnTask: "Create the company 'Health Medical Store' in Tally Prime, configure all 3 godowns, setup 8 medicine stock items with batch/expiry tracking, and record the complete purchase, transfer, and sales cycle.",
    assignment: `Assignment: Mini Project — Health Medical Store Complete Inventory Submission

Please execute and submit the complete project deliverables for 'Health Medical Store':

Part A: Inventory Master Configuration Table:
Create 8 medicines in Tally Prime and document:
- Item Name, Stock Group, Godown Location, Unit of Measure, Batch No, Mfg Date, Expiry Date, Opening Qty & Rate.

Part B: Transaction Recording Log (Record the following 10 transactions):
1. Purchased 50 Boxes of 'Paracetamol 650mg' @ ₹210/Box from Sun Pharma into 'Central AC Godown' (Batch: PC-101, Mfg: Jan-2026, Exp: Dec-2028).
2. Purchased 40 Vials of 'Insulin Glargine' @ ₹480/Vial from Biocon Ltd into 'Cold Storage' (Batch: IN-202, Mfg: Jan-2026, Exp: Oct-2027).
3. Purchased 30 Bottles of 'Cough Expectorant' @ ₹70/Bottle from Cipla into 'Central AC Godown' (Batch: CG-303, Mfg: Feb-2026, Exp: Jan-2028).
4. Purchased 15 Nos of 'Pulse Oximeters' @ ₹550/Nos from Omron Healthcare into 'Central AC Godown'.
5. Transferred 25 Boxes of Paracetamol from 'Central AC Godown' to 'Front Counter Shelf' (Alt+F7).
6. Transferred 15 Bottles of Cough Expectorant from 'Central AC Godown' to 'Front Counter Shelf' (Alt+F7).
7. Sold 15 Boxes of Paracetamol @ ₹320/Box to customer clinic on credit from 'Front Counter Shelf' (F8).
8. Sold 10 Vials of Insulin @ ₹750/Vial for cash from 'Cold Storage' (F8).
9. Sold 8 Bottles of Cough Expectorant @ ₹120/Bottle for cash from 'Front Counter Shelf' (F8).
10. Sold 4 Nos of Pulse Oximeters @ ₹950/Nos to Dr. Kumar on credit from 'Front Counter Shelf' (F8).

Part C: Risk Audit & Reporting Deliverables:
1. Export / submit the final Stock Summary showing Closing Quantity, Value, and Gross Profit.
2. Submit the Godown-wise breakdown showing remaining stock in Central AC Godown, Cold Storage, and Front Counter Shelf.
3. Submit the AI Challenge findings detailing Low-Stock, Slow-Moving, and Near-Expiry items.`,
    quiz: [
      {
        q: "In a medical store inventory system, which two features are critical to activate in F11 for patient safety and compliance?",
        opts: ["Enable Batches and Maintain Expiry Dates", "Job Costing and Bill of Materials", "Payroll and Attendance", "Multi-Currency"],
        ans: 0,
        exp: "Pharmaceutical compliance strictly mandates batch tracking and expiry date maintenance for all medications."
      },
      {
        q: "Why are separate godowns (like 'Cold Storage' vs 'Central AC Godown') maintained in Tally Prime for a medical store?",
        opts: ["To calculate different tax rates", "To track physical location, storage environment (refrigeration), and prevent stock misplacement", "To increase purchase costs", "To delete old ledgers"],
        ans: 1,
        exp: "Separate godowns allow precise tracking of temperature-sensitive medications (cold chain) and shelf-stock availability."
      },
      {
        q: "What is the primary operational purpose of transferring stock from Central Godown to Front Counter Shelf using Alt+F7?",
        opts: ["To pay suppliers", "To replenish dispensing stock at the billing counter without buying new external goods", "To change item names", "To close the company"],
        ans: 1,
        exp: "Stock Journal internal transfers move inventory to the retail billing counter for immediate customer dispensing."
      },
      {
        q: "What is the financial danger of holding high quantities of 'Slow-Moving' medicines nearing their expiry date?",
        opts: ["High profit margins", "Capital lockup and total financial loss if medicines expire before being sold", "Zero storage cost", "Automatic supplier reimbursement"],
        ans: 1,
        exp: "Unsold medicines that expire in stock become unsellable dead loss, eroding profits and locking up vital cash flow."
      },
      {
        q: "When dispensing medication in Sales Invoice (F8), what rule should pharmacists follow when multiple batches exist?",
        opts: ["LIFO (Last In First Out)", "FIFO / FEFO (First Expiring, First Out) to dispense older valid batches first", "Sell the highest priced batch only", "Random selection"],
        ans: 1,
        exp: "FEFO (First Expiring, First Out) ensures that medicines expiring earliest are dispensed first to eliminate expired stock waste."
      }
    ],
    reflection: [
      "I can set up a full pharmaceutical inventory system with batches, godowns, and expiry dates.",
      "I can manage multi-godown stock transfers and counter dispensing invoices.",
      "I can conduct an inventory risk audit for low stock, slow-moving items, and expiry risks.",
      "I completed the Medical Store Inventory Mini Project."
    ]
  },
  day11: {
    title: "Day 13 — Purchase & Sales Orders",
    objectives: [
      "Understand the purpose and commercial workflow of Purchase Orders (PO) and Sales Orders (SO).",
      "Enable Order Processing features in Tally Prime (F11).",
      "Record Purchase Orders (Ctrl + F9) with order numbers, supplier terms, and due dates.",
      "Record Sales Orders (Ctrl + F8) capturing customer commitments, pricing, and dispatch schedules.",
      "Extract and interpret Pending Order Reports (Sales/Purchase Order Outstanding & Summary)."
    ],
    explanation: `Order Processing in Tally Prime allows businesses to record and track commercial purchase and sales agreements before physical goods move or invoices are raised. Orders represent commercial commitments that do not impact financial ledgers or godown stock levels until fulfillment.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. What are Purchase & Sales Orders?',
        content: '• Purchase Order (PO): An official commercial document sent to a supplier committing to purchase specific goods at agreed rates and delivery timelines.\n• Sales Order (SO): A formal confirmation received from a customer committing to buy products from your business.\n• Key Rule: Orders are non-financial commitment vouchers. They do NOT increase or decrease stock in godowns, and they do NOT debit or credit accounting balances until delivery challans or invoices are generated.',
        icon: 'BookOpen',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Enabling Order Processing & Recording Orders',
        content: '1. Enable Feature: Press F11 (Company Features) -> Set "Enable Purchase Order Processing" = YES and "Enable Sales Order Processing" = YES.\n2. Purchase Order (Ctrl + F9):\n   • Party Account Name: Select Supplier (Sundry Creditor).\n   • Order No: Unique PO number (e.g., PO/2026/01).\n   • Item Details: Stock Item, Due On date, Quantity, and Agreed Rate.\n3. Sales Order (Ctrl + F8):\n   • Party Account Name: Select Customer (Sundry Debtor).\n   • Order No: Customer Order / SO reference number (e.g., SO/2026/101).\n   • Enter Items, Dispatch Delivery Dates, and Payment Terms.',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Order Workflow: Booking vs. Execution',
        leftTitle: 'Order Booking Stage (PO / SO)',
        leftDesc: '• Vouchers: Purchase Order (Ctrl+F9) / Sales Order (Ctrl+F8).\n• Accounting Impact: None (No Ledger Debit/Credit).\n• Inventory Impact: None (Godown quantities unchanged).\n• Purpose: Price fixation, due date agreement, and backlog planning.',
        rightTitle: 'Order Execution Stage (Challan / Invoice)',
        rightDesc: '• Vouchers: Receipt Note (Alt+F9) / Delivery Note (Alt+F8) / Invoices (F9/F8).\n• Accounting Impact: Creditors/Debtors updated on Invoice.\n• Inventory Impact: Physical stock updated on Delivery/Receipt Note.\n• Clears the pending order balance.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Pending Order Reports & Backlog Auditing',
        content: 'Tally Prime provides dedicated reporting to monitor unfulfilled commercial commitments:\n• Sales Order Outstanding: GOT -> Display More Reports -> Statement of Inventory -> Sales Order Details -> Pending Orders (tracks overdue customer orders).\n• Purchase Order Outstanding: GOT -> Display More Reports -> Statement of Inventory -> Purchase Order Details -> Pending Orders (tracks pending supplier deliveries).\n• Order Summary: Summarizes total committed quantities vs pending balance.',
        icon: 'Briefcase',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      }
    ],
    demonstration: `Step-by-Step Order Entry Practice:
1. Press F11 -> Set 'Enable Purchase Order Processing' = YES and 'Enable Sales Order Processing' = YES.
2. Go to Gateway of Tally -> Vouchers -> Press Ctrl+F9 (Purchase Order).
   - Party: 'Intel Tech Distributors' | Order No: 'PO-1001'
   - Item: 'Intel Core i5 Processor' | Due On: 5 Days | Qty: 20 Nos @ ₹14,500/Nos.
   - Press Ctrl+A to save.
3. Go to Vouchers -> Press Ctrl+F8 (Sales Order).
   - Party: 'Zenith Infotech Solutions' | Order No: 'SO-5001'
   - Item: 'Intel Core i5 Processor' | Due On: 7 Days | Qty: 10 Nos @ ₹17,200/Nos.
   - Press Ctrl+A to save.
4. Check Pending Orders: GOT -> Display More Reports -> Statement of Inventory -> Sales Order Details -> Press Enter on 'Zenith Infotech' to see 10 Nos pending.`,
    realWorldExample: `A wholesale electronics distributor receives a bulk requirement email from a corporate client ordering 50 laptops. The distributor books a Sales Order (SO-201) locking in the unit price of ₹48,000 and promised delivery in 10 days. The procurement team immediately reviews the Sales Order report and generates a Purchase Order (PO-105) to Lenovo India for 50 laptops to lock in supplier pricing.`,
    aiActivity: `AI Task: Convert a customer requirement into a sales order structure.

Copy and paste this prompt into your AI Assistant:
---
"Act as a Senior Commercial Sales Executive and Tally Prime Specialist.

Here is an informal customer order email received by 'Alpha Tech Systems':

'Hi Team,
We would like to place an order for our new office branch in Chennai. We urgently need 15 units of Dell 24-inch IPS Monitors, 15 units of Logitech Wireless Keyboard & Mouse combos, and 5 units of HP Laser Multi-Function Printers. Please ensure delivery by the 25th of this month to our Ambattur Warehouse. We agree to your standard quote: Monitor @ ₹11,500 each, Combo @ ₹1,400 each, and Printer @ ₹22,000 each. Payment will be released via RTGS within 30 days of delivery.
Thanks,
Karthik Rajan, Purchase Manager, Apex Software Solutions Pvt Ltd, Chennai.'

Please convert this raw customer requirement into a professional, structured Tally Prime Sales Order entry blueprint:
1. Identify Party Name, Parent Group, and State.
2. Order Number, Order Date, Promised Delivery Date, and Payment Terms.
3. Structured Line Item Table with Stock Item, Quantity, Unit Rate, and Total Line Amount.
4. Total Order Value calculation.
5. Provide step-by-step Tally Prime navigation instructions (Ctrl + F8) to record this exact voucher."
---`,
    handsOnTask: "Enable Purchase & Sales Order processing in Tally Prime (F11), record 1 PO to a supplier and 1 SO for a customer with order numbers and due dates, and view the Pending Orders report.",
    assignment: `Assignment: Purchase & Sales Order Processing & Reporting

Please complete the following 5 tasks in Tally Prime:

1. Order Processing Configuration:
   - State the path and keyboard shortcut to enable Purchase Order and Sales Order processing in Tally Prime.
   - Explain why recording a Sales Order does not reduce godown stock or alter customer ledger balances.

2. Record Purchase Orders (Ctrl + F9):
   - Supplier: 'National Hardware Importers' (Sundry Creditor)
   - Order No: 'PO-AUG-01' | Terms: 15 Days Credit
   - Items:
     • 40 Nos 'Kingston 16GB DDR4 RAM' @ ₹2,800/Nos
     • 30 Nos 'Crucial 500GB NVMe SSD' @ ₹3,200/Nos

3. Record Sales Orders (Ctrl + F8):
   - Customer: 'Cybernet Solutions' (Sundry Debtor)
   - Order No: 'SO-AUG-101' | Terms: Immediate Delivery
   - Items:
     • 20 Nos 'Kingston 16GB DDR4 RAM' @ ₹3,600/Nos
     • 15 Nos 'Crucial 500GB NVMe SSD' @ ₹4,100/Nos

4. Customer Requirement Parsing (AI Task Integration):
   - Take the AI-structured sales order from the AI Activity and record it in Tally Prime under Customer 'Apex Software Solutions Pvt Ltd'.

5. Pending Order Reports Extraction:
   - Navigate to GOT -> Display More Reports -> Statement of Inventory -> Sales Order Details.
   - List the total pending quantities and order value for 'Cybernet Solutions' and 'Apex Software Solutions'.`,
    quiz: [
      {
        q: "What is the primary keyboard shortcut to create a Sales Order in Tally Prime?",
        opts: ["Ctrl + F8", "Alt + F8", "F8", "F7"],
        ans: 0,
        exp: "Ctrl + F8 is the standard shortcut in Tally Prime to record Sales Orders."
      },
      {
        q: "What is the primary keyboard shortcut to create a Purchase Order in Tally Prime?",
        opts: ["Ctrl + F9", "Alt + F9", "F9", "F4"],
        ans: 0,
        exp: "Ctrl + F9 is the standard shortcut to record Purchase Orders in Tally Prime."
      },
      {
        q: "What effect does entering a Purchase Order have on the company's financial balance sheet?",
        opts: ["No financial effect; orders are commitments that do not debit or credit accounting ledgers", "It immediately increases Current Liabilities", "It reduces cash in bank", "It debits Purchase Account"],
        ans: 0,
        exp: "Purchase Orders record commercial commitments and do not create accounting journal entries until invoiced."
      },
      {
        q: "Where in Tally Prime can you view all pending customer sales orders awaiting fulfillment?",
        opts: ["Gateway of Tally -> Display More Reports -> Statement of Inventory -> Sales Order Details", "Gateway of Tally -> Balance Sheet", "Day Book", "Chart of Accounts"],
        ans: 0,
        exp: "Sales Order Details under Statement of Inventory provides a complete status report of all pending order backlogs."
      },
      {
        q: "When a customer sends a raw purchase requirement email, what should be done first in Tally Prime?",
        opts: ["Structure the requirement and record a Sales Order (Ctrl + F8) to track commitment and pricing", "Immediately record a Payment Voucher", "Alter the company financial year", "Delete the customer ledger"],
        ans: 0,
        exp: "Recording a structured Sales Order captures customer commitments, agreed prices, and due dates for fulfillment tracking."
      }
    ],
    reflection: [
      "I understand the difference between commercial orders and financial invoices.",
      "I can enable and record Purchase Orders (Ctrl+F9) and Sales Orders (Ctrl+F8).",
      "I know how to convert raw customer requirements into structured sales orders.",
      "I can extract and audit pending order backlog reports in Tally Prime."
    ]
  },
  day12: {
    title: "Day 14 — Delivery & Receipt Notes",
    objectives: [
      "Understand the role of Delivery Notes (Challans) and Receipt Notes (Goods Receipt Notes / GRN).",
      "Learn how Tracking Numbers link physical inventory movements to financial invoices.",
      "Record Receipt Notes (Alt + F9) upon receiving goods from suppliers against Purchase Orders.",
      "Record Delivery Notes (Alt + F8) upon dispatching goods to customers against Sales Orders.",
      "Execute the complete 10-transaction Order-to-Delivery commercial lifecycle with partial shipments."
    ],
    explanation: `Delivery Notes and Receipt Notes manage the physical transfer of inventory before financial billing. A Receipt Note (GRN) brings physical stock into godowns, while a Delivery Note dispatches stock to customers. Tracking numbers link these physical movements directly to final purchase/sales invoices.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. What are Delivery Notes & Receipt Notes?',
        content: '• Delivery Note (Delivery Challan - Alt + F8): Issued when goods are physically dispatched to a customer. It immediately deducts physical stock from your godown without debiting the customer ledger.\n• Receipt Note (Goods Receipt Note / GRN - Alt + F9): Recorded when physical goods arrive from a supplier. It immediately increases physical stock in your godown without crediting the supplier ledger.\n• Accounting Status: Goods delivered create "Goods Delivered but Not Billed", and goods received create "Goods Received but Bills Pending".',
        icon: 'BookOpen',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Tracking Numbers & Automated Invoice Linking',
        content: '• Tracking Number: A unique serial number generated by Tally when a Receipt or Delivery Note is saved.\n• When you raise the final Sales Invoice (F8) or Purchase Invoice (F9), selecting the Tracking Number automatically populates all items, quantities, and rates from the dispatch challan.\n• Invoicing clears the temporary pending tracking record and posts final debit/credit entries to the accounting ledgers.',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Complete Order-to-Delivery Workflow Stages',
        leftTitle: 'Procurement (Inward Flow)',
        leftDesc: '1. Purchase Order (Ctrl + F9) -> Order placed.\n2. Receipt Note (Alt + F9) -> Stock enters godown via GRN Tracking No.\n3. Rejections Outward (Alt + F6) -> Damaged items returned before bill.\n4. Purchase Invoice (F9) -> Final bill linking GRN Tracking No.',
        rightTitle: 'Sales Fulfillment (Outward Flow)',
        rightDesc: '1. Sales Order (Ctrl + F8) -> Customer order received.\n2. Delivery Note (Alt + F8) -> Stock leaves godown via DN Tracking No.\n3. Rejections Inward (Ctrl + F6) -> Customer returns damaged items.\n4. Sales Invoice (F8) -> Final tax bill linking DN Tracking No.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Partial Shipments & Pending Bills Tracking',
        content: '• Partial Delivery: If a customer orders 50 units and you dispatch 30 units today via Delivery Note, Tally bills 30 units and keeps the remaining 20 units active in the Pending Sales Order report.\n• Purchase Bills Pending: GOT -> Display More Reports -> Statement of Inventory -> Purchase Bills Pending (audits goods in warehouse awaiting vendor bills).',
        icon: 'Briefcase',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      }
    ],
    demonstration: `Practical Order-to-Delivery Workflow:
1. Enable in F11: 'Enable Purchase Order Processing', 'Enable Sales Order Processing', and ensure Delivery/Receipt notes are active.
2. Record Receipt Note: Vouchers -> Press Alt+F9 (Receipt Note) -> Select Supplier 'National Importers' -> Select Order No 'PO-AUG-01' -> Tally auto-populates items -> Tracking No 'GRN-01' -> Save (Ctrl+A).
3. Record Purchase Invoice: Vouchers -> Press F9 -> Select Supplier -> Select Tracking No 'GRN-01' -> Items auto-populate -> Save.
4. Record Delivery Note: Vouchers -> Press Alt+F8 (Delivery Note) -> Select Customer 'Cybernet Solutions' -> Select Order 'SO-AUG-101' -> Tracking No 'DN-01' -> Save.
5. Record Sales Invoice: Vouchers -> Press F8 -> Select Customer -> Select Tracking No 'DN-01' -> Save bill.`,
    realWorldExample: `A logistics warehouse receives a container of 500 LED TVs on Monday night. The store manager inspects the cargo and enters a Receipt Note (GRN-55) into Tally. The 500 TVs immediately appear in live inventory so sales teams can fulfill orders. On Wednesday, the supplier's formal GST tax invoice arrives in the mail; the accountant enters F9, selects Tracking No GRN-55, and the entire ₹75,00,000 payable ledger balance is finalized with zero re-typing.`,
    aiActivity: `AI Activity: Order-to-Delivery Discrepancy & Route Audit

Copy and paste this prompt into your AI Assistant:
---
"Act as a Supply Chain Auditor and Tally Inventory Specialist.

Here is the commercial dispatch log for 'Metro Electronics Hub':
1. Sales Order #SO-770 (Client: Horizon Retailers): 100 Smart LED TVs @ ₹24,000 (Total: ₹24,00,000).
2. Delivery Note #DN-101 (Truck 1): Dispatched 60 TVs to Horizon Retailers.
3. Delivery Note #DN-102 (Truck 2): Dispatched 40 TVs, but during transit 4 TVs were damaged and returned immediately via Rejections Inward #RI-05.
4. Final Tax Invoice #INV-901 generated for delivered verified stock.

Please analyze this workflow:
1. How many units should be billed on Sales Invoice #INV-901?
2. What happens to the 4 rejected TVs in Tally's inventory and customer balance?
3. What is the remaining pending quantity in Sales Order #SO-770?
4. Write out the exact voucher sequence in Tally Prime to reflect this scenario."
---`,
    handsOnTask: "Record a Purchase Order, receive goods via Receipt Note (Alt+F9) with Tracking Number, convert to Purchase Invoice (F9), dispatch goods via Delivery Note (Alt+F8), and convert to Sales Invoice (F8).",
    assignment: `Assignment: Complete 10 Order & Delivery Transactions

Record the following complete 10-transaction lifecycle in Tally Prime:

1. Transaction 1: Placed Purchase Order (Ctrl+F9) #PO-201 to 'Apex Tech Distributors' for 50 Nos 'Logitech Wireless Mouse' @ ₹650/Nos and 50 Nos 'USB-C Keyboards' @ ₹900/Nos.
2. Transaction 2: Received 50 Mice and 50 Keyboards in 'Central Warehouse' via Receipt Note (Alt+F9) #GRN-201 against Order #PO-201.
3. Transaction 3: Recorded Purchase Invoice (F9) #PI-401 linking Tracking No #GRN-201.
4. Transaction 4: Received Sales Order (Ctrl+F8) #SO-301 from 'Bright Future College' for 30 Mice @ ₹850/Nos and 30 Keyboards @ ₹1,250/Nos.
5. Transaction 5: Dispatched partial delivery of 20 Mice and 20 Keyboards via Delivery Note (Alt+F8) #DN-301 linking Order #SO-301.
6. Transaction 6: Customer rejected 2 damaged Keyboards before billing; recorded Rejections Inward (Ctrl+F6) #RI-01 against #DN-301.
7. Transaction 7: Raised Sales Invoice (F8) #SI-501 for delivered stock linking Tracking No #DN-301 (20 Mice, 18 Keyboards).
8. Transaction 8: Dispatched the remaining balance (10 Mice, 12 Keyboards) to 'Bright Future College' via Delivery Note #DN-302 against Order #SO-301.
9. Transaction 9: Raised final Sales Invoice (F8) #SI-502 linking Tracking No #DN-302.
10. Transaction 10: Received full payment check for both invoices (SI-501 and SI-502) from 'Bright Future College' into Bank Account (F6 Receipt).

Submit: (a) Day Book screenshot/table, (b) Sales Order Outstanding report showing zero pending balance, and (c) Stock Summary report.`,
    quiz: [
      {
        q: "What is the primary keyboard shortcut to record a Delivery Note (Delivery Challan) in Tally Prime?",
        opts: ["Alt + F8", "Ctrl + F8", "F8", "Alt + F9"],
        ans: 0,
        exp: "Alt + F8 is the standard shortcut to create Delivery Notes in Tally Prime."
      },
      {
        q: "What is the primary keyboard shortcut to record a Receipt Note (GRN) in Tally Prime?",
        opts: ["Alt + F9", "Ctrl + F9", "F9", "Alt + F8"],
        ans: 0,
        exp: "Alt + F9 is the standard shortcut to record Receipt Notes (Goods Receipt Notes) in Tally Prime."
      },
      {
        q: "What is the function of a 'Tracking Number' in Tally Prime?",
        opts: ["It links Delivery/Receipt Notes to final Sales/Purchase Invoices to automatically populate items and quantities", "It tracks courier vehicle GPS", "It records employee biometric attendance", "It prints barcodes on boxes"],
        ans: 0,
        exp: "Tracking Numbers connect physical dispatch/receipt vouchers with final accounting invoices for automated billing."
      },
      {
        q: "What happens to stock quantities when a Delivery Note (Alt + F8) is saved?",
        opts: ["Physical stock is immediately reduced from the designated godown", "Stock quantity increases", "Stock is unaffected until payment is received", "Stock is deleted permanently"],
        ans: 0,
        exp: "Delivery Notes record the physical dispatch of goods, reducing inventory quantities from godowns."
      },
      {
        q: "If 50 units were ordered on a Sales Order and 30 units were dispatched on a Delivery Note, what happens to the remaining 20 units?",
        opts: ["They remain active in the Pending Sales Orders report until fulfilled by future delivery notes", "They are automatically cancelled", "They convert to purchase orders", "They are billed anyway"],
        ans: 0,
        exp: "Tally maintains real-time order backlog tracking, showing the remaining unfulfilled balance in pending order reports."
      }
    ],
    reflection: [
      "I understand the difference between Delivery Notes (Challans) and Sales Invoices.",
      "I know how to use Tracking Numbers to link physical stock movements to tax invoices.",
      "I can execute a full 10-transaction order-to-delivery lifecycle in Tally Prime.",
      "I can handle partial deliveries and track pending balance quantities."
    ]
  },
  day13: {
    title: "Day 15 — Debit & Credit Notes",
    objectives: [
      "Master the accounting and commercial purpose of Debit Notes and Credit Notes.",
      "Record Purchase Returns to suppliers using Debit Notes (Alt + F5).",
      "Record Sales Returns from customers using Credit Notes (Alt + F6).",
      "Handle price adjustments, rate differences, discount rebates, and damaged goods adjustments.",
      "Analyze the impact of Debit/Credit notes on customer/supplier ledger balances and inventory levels."
    ],
    explanation: `Debit Notes and Credit Notes are used to record post-invoice adjustments such as Purchase Returns, Sales Returns, rate corrections, damage claims, and volume rebates. A Debit Note reduces payable dues to suppliers, while a Credit Note reduces receivable dues from customers.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. What are Debit Notes and Credit Notes?',
        content: '• Debit Note (Alt + F5 / Purchase Return): A document sent to a supplier informing them that their account has been debited (reducing our payable liability) due to returning damaged goods, short supply, or overbilled prices.\n• Credit Note (Alt + F6 / Sales Return): A document issued to a customer informing them that their account has been credited (reducing our receivable asset) due to goods returned, quality allowances, or post-sale discount rebates.\n• Core Accounting Rule:\n  → Debit Note: Debit Supplier A/c (decreases liability), Credit Purchase Return A/c.\n  → Credit Note: Debit Sales Return A/c, Credit Customer A/c (decreases asset).',
        icon: 'BookOpen',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Modes of Debit and Credit Notes in Tally Prime',
        content: 'Press Ctrl+H (Change Mode) inside the voucher to choose:\n1. Item Invoice Mode: Used when physical goods are returned. Automatically updates both inventory stock and accounting ledgers.\n2. Accounting Invoice Mode: Used for pure financial price adjustments without stock movement (e.g. rate difference of ₹500 per unit, trade discount correction, or compensation claim).\n3. As Voucher Mode: Standard Dr/Cr double-entry format.',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Purchase Return vs. Sales Return Workflow',
        leftTitle: 'Purchase Return (Debit Note - Alt + F5)',
        leftDesc: '• Situation: Goods returned to supplier / vendor overcharge.\n• Original Ref: Links to original Purchase Invoice No & Date.\n• Stock Effect: Reduces closing inventory in godown.\n• Financial Effect: Decreases Sundry Creditor payable balance.',
        rightTitle: 'Sales Return (Credit Note - Alt + F6)',
        rightDesc: '• Situation: Goods returned by client / post-sale price rebate.\n• Original Ref: Links to original Sales Invoice No & Date.\n• Stock Effect: Increases closing inventory back in godown.\n• Financial Effect: Decreases Sundry Debtor receivable balance.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Statutory & GST Compliance in Notes',
        content: '• Original Invoice Reference: Tally prompts for the Original Invoice Number and Invoice Date to maintain GST audit trails.\n• Reason for Issuing Note: Select appropriate reason (01-Sales Return, 02-Post Sale Discount, 03-Deficiency in Service, 04-Correction in Invoice).\n• Tax Recalculation: GST (CGST/SGST/IGST) is automatically adjusted proportionally.',
        icon: 'Briefcase',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      }
    ],
    demonstration: `Recording Debit and Credit Notes Step-by-Step:
1. Recording a Purchase Return (Debit Note):
   - Go to GOT -> Vouchers -> Press Alt+F5 (Debit Note).
   - Party: 'Zenith Components Ltd' | Original Invoice No: 'INV-1024' (Date: 02-Aug-2026).
   - Select Item: '500GB SSD' -> Qty: 5 Nos @ ₹3,200 = ₹16,000.
   - Enter narration: "5 SSDs found defective upon unpacking, returned to vendor." Press Ctrl+A.
2. Recording a Sales Return (Credit Note):
   - Go to GOT -> Vouchers -> Press Alt+F6 (Credit Note).
   - Party: 'Kovai Computex' | Original Invoice No: 'SI-505' (Date: 05-Aug-2026).
   - Select Item: '16GB DDR4 RAM' -> Qty: 2 Nos @ ₹3,600 = ₹7,200.
   - Enter narration: "2 RAM sticks returned by customer due to wrong specification." Press Ctrl+A.
3. Verify Ledger: GOT -> Display More Reports -> Account Books -> Ledger -> 'Kovai Computex' (Balance reduced by ₹7,200).`,
    realWorldExample: `A retail store sells 20 laser printers to a school for ₹3,60,000. During installation, 2 printers have broken scan glass. The school sends the 2 printers back. The store issues a Credit Note (Alt+F6) for ₹36,000 linked to the sales invoice. The school's outstanding bill is reduced to ₹3,24,000, and 2 printers are placed into the damaged goods godown for return to the manufacturer via Debit Note (Alt+F5).`,
    aiActivity: `AI Task: Determine which note should be used for different situations.

Copy and paste this prompt into your AI Assistant:
---
"Act as a Chartered Accountant and Senior Tally Prime Instructor.

Here are 6 complex commercial situations faced by 'Vertex Commercial Enterprises':

Situation 1: A supplier mistakenly billed us ₹4,500 per unit for 10 Hard Drives instead of the agreed contract price of ₹4,000 per unit. Goods are kept, but we claim ₹5,000 rate difference.
Situation 2: A customer returns 4 damaged LED Monitors worth ₹32,000 that were purchased on credit last week.
Situation 3: We return 15 defective Motherboards worth ₹90,000 back to the manufacturer after receiving a formal RMA authorization.
Situation 4: We offer an extra 5% annual turnover rebate (₹25,000) to our top distributor for exceeding their quarterly target.
Situation 5: A supplier sent 100 boxes of printer paper but our godown team counted only 92 boxes on arrival (Short supply of 8 boxes worth ₹3,200 already billed).
Situation 6: A customer was mistakenly underbilled by ₹2,000 on their sales invoice due to a clerical typo.

For each situation, please analyze and provide:
1. Which note should be issued (Debit Note or Credit Note) and from whose perspective (our business vs supplier/customer)?
2. The Voucher Shortcut in Tally Prime (Alt + F5 vs Alt + F6).
3. The exact Debit and Credit ledger entries.
4. Whether the note affects physical inventory quantities or is an accounting-only rate adjustment."
---`,
    handsOnTask: "Record 1 Purchase Return (Debit Note) with physical stock return, 1 Price Difference claim (Debit Note), and 1 Sales Return (Credit Note) in Tally Prime, and verify the ledger balances.",
    assignment: `Assignment: Debit Note & Credit Note Operations & Auditing

Please execute the following tasks in Tally Prime:

1. Theory & Classification:
   - Explain the fundamental difference between a Debit Note and a Credit Note in simple words.
   - State when to use 'Item Invoice Mode' versus 'Accounting Invoice Mode' in Debit/Credit notes.

2. Record 2 Debit Notes (Alt + F5):
   - Note 1 (Stock Return): Returned 4 defective 'Intel i5 Processors' @ ₹14,500 back to supplier 'Intel Tech Distributors' against Invoice #INV-881. Total: ₹58,000.
   - Note 2 (Rate Difference Adjustment): Supplier 'PowerMax Cabinets' overcharged ₹150 per cabinet on 40 units (Invoice #PM-220). Record an accounting Debit Note for ₹6,000 claiming price difference.

3. Record 2 Credit Notes (Alt + F6):
   - Note 1 (Sales Return): Customer 'Apex Solutions' returned 3 'Dell 24-inch Monitors' @ ₹11,500 (Invoice #SI-101). Total: ₹34,500.
   - Note 2 (Post-Sale Volume Rebate): Granted a ₹5,000 loyalty discount Credit Note to customer 'Zenith Infotech' on account.

4. AI Task Reflection:
   - Provide your solutions to the 6 scenarios generated in the AI Activity and explain why getting the note type wrong causes severe financial statement errors.

5. Report Verification:
   - Extract and submit the ledger account of 'Intel Tech Distributors' and 'Apex Solutions' showing the original invoice and the note adjustments.`,
    quiz: [
      {
        q: "Which voucher shortcut is used in Tally Prime to record a Purchase Return to a supplier?",
        opts: ["Alt + F5 (Debit Note)", "Alt + F6 (Credit Note)", "F9 (Purchase)", "F7 (Journal)"],
        ans: 0,
        exp: "Alt + F5 (Debit Note) is used to record purchase returns, debiting the supplier's account to reduce payable dues."
      },
      {
        q: "Which voucher shortcut is used in Tally Prime to record a Sales Return from a customer?",
        opts: ["Alt + F6 (Credit Note)", "Alt + F5 (Debit Note)", "F8 (Sales)", "F5 (Payment)"],
        ans: 0,
        exp: "Alt + F6 (Credit Note) is used to record sales returns, crediting the customer's account to reduce receivable dues."
      },
      {
        q: "If a supplier overcharges ₹1,000 on an invoice without any physical goods being returned, which voucher mode should be used?",
        opts: ["Debit Note in Accounting Invoice Mode", "Debit Note in Item Invoice Mode", "Receipt Voucher (F6)", "Contra Voucher (F4)"],
        ans: 0,
        exp: "Accounting Invoice Mode allows recording price corrections and financial adjustments without altering inventory stock counts."
      },
      {
        q: "What is the accounting entry when a Credit Note is issued for a sales return of goods worth ₹10,000?",
        opts: ["Debit Sales Return A/c ₹10,000 | Credit Customer A/c ₹10,000", "Debit Customer A/c ₹10,000 | Credit Sales A/c ₹10,000", "Debit Cash A/c ₹10,000 | Credit Bank A/c ₹10,000", "Debit Purchase A/c ₹10,000 | Credit Capital A/c ₹10,000"],
        ans: 0,
        exp: "A Sales Return debits Sales Return A/c (reducing revenue) and credits Customer A/c (reducing receivables)."
      },
      {
        q: "Why is it mandatory in Tally Prime to link the Original Invoice Number and Date when creating a Credit Note?",
        opts: ["To maintain full audit trails, trace the transaction history, and ensure statutory GST compliance", "To delete the customer ledger", "To format the font style", "To calculate staff overtime"],
        ans: 0,
        exp: "Linking original invoice details ensures accurate audit trails, correct tax recalculation, and statutory compliance."
      }
    ],
    reflection: [
      "I know when to issue a Debit Note vs a Credit Note in commercial situations.",
      "I can record Purchase Returns (Alt+F5) and Sales Returns (Alt+F6).",
      "I understand the difference between Item Invoice and Accounting Invoice modes for notes.",
      "I can handle rate differences, damage claims, and volume rebates."
    ]
  },
  day14: {
    title: "Day 16 — Bill of Materials (BoM)",
    objectives: [
      "Understand the principles of assembly and manufacturing accounting in Tally Prime.",
      "Identify the difference between Raw Materials, Finished Goods, and Scrap / By-products.",
      "Enable and configure a Bill of Materials (BoM) recipe inside finished stock items.",
      "Create and configure a dedicated Manufacturing Journal voucher type.",
      "Record manufacturing production entries, consume raw materials, and allocate additional labor and power costs."
    ],
    explanation: `Bill of Materials (BoM) in Tally Prime defines the standard recipe of component raw materials and packaging required to produce one unit of a finished good. Using a Manufacturing Journal, Tally automatically consumes component stock from raw material godowns and generates finished products with added operational overheads.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. What is a Bill of Materials (BoM)?',
        content: '• Bill of Materials (BoM): A master engineering recipe / formula that specifies all raw materials, sub-assemblies, and packaging items required to assemble one unit of a finished product.\n• Manufacturing Flow:\n  1. Procure Raw Materials -> Stored in Raw Materials Godown.\n  2. Define BoM Recipe -> Attached to Finished Good item.\n  3. Production Entry (Manufacturing Journal) -> Automatically deducts raw materials, adds direct expenses (wages, power), and outputs finished goods into the Finished Goods Godown.',
        icon: 'BookOpen',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Configuring BoM in Stock Item Creation',
        content: '1. Create Finished Good: GOT -> Create -> Stock Item -> Enter Name (e.g., "Assembled Office PC").\n2. Press F12 (Configure) in Item Master -> Set "Set Component List (Bill of Materials) in Stock Items" = YES.\n3. In BoM Definition:\n   • BoM Name: Enter "Standard Assembly".\n   • Unit of Manufacture: "1 Nos".\n   • Component List: Select each raw material item, source godown, and exact quantity required per 1 unit.',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Stock Journal vs. Manufacturing Journal',
        leftTitle: 'Standard Stock Journal (Alt + F7)',
        leftDesc: '• Primary Function: Inter-godown transfers (Source Godown -> Destination Godown).\n• Entry Mode: Manual entry of items on both sides.\n• Overheads: Does not allocate direct labor or power overheads into item cost.\n• Usage: Moving stock from Central Warehouse to Shop Shelf.',
        rightTitle: 'Manufacturing Journal (Dedicated Voucher)',
        rightDesc: '• Primary Function: Production & Assembly of finished items.\n• Entry Mode: Autofills all raw materials from BoM recipe when finished quantity is typed.\n• Overheads: Allocates factory wages, electricity, and packaging into final unit cost.\n• Usage: Assembling computers, baking, furniture fabrication.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Creating Manufacturing Voucher Type & Cost Allocation',
        content: '• Create Voucher Type: GOT -> Create -> Voucher Type -> Name: "Manufacturing Journal" -> Select Type: "Stock Journal" -> Set "Use as Manufacturing Journal" = YES.\n• Additional Production Costs:\n  → Direct Labor / Technician Wages: e.g., ₹500 per unit.\n  → Factory Power & Fuel: e.g., ₹200 per unit.\n  → Effective Cost per Unit = (Total Raw Material Cost + Additional Overheads) / Total Finished Units Produced.',
        icon: 'Briefcase',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      }
    ],
    demonstration: `Practical BoM Creation and Production Entry:
1. Create Raw Materials (in 'Raw Material Godown'):
   - 'Cabinet & SMPS' (10 Nos @ ₹2,200)
   - 'Motherboard H610' (10 Nos @ ₹5,800)
   - 'Intel Core i3 CPU' (10 Nos @ ₹7,500)
   - '8GB DDR4 RAM' (10 Nos @ ₹1,800)
   - '256GB SSD' (10 Nos @ ₹1,900)
2. Create Finished Item 'Standard Assembled PC' -> Press F12 -> Enable BoM -> Name: 'Standard PC' (Unit: 1 Nos) -> Add 1 of each component above.
3. Create Voucher Type: GOT -> Create -> Voucher Type -> 'Manufacturing Entry' -> Type: 'Stock Journal' -> 'Use as Manufacturing Journal' = YES.
4. Record Production: Vouchers -> Press Alt+F7 -> Select 'Manufacturing Entry'.
   - Product: 'Standard Assembled PC' | Godown: 'Finished Goods Godown' | Qty: 5 Nos.
   - Observe: 5 of each component autofills (Total Material: ₹96,000).
   - Under Additional Costs: Add 'Technician Wages' ₹2,500 and 'Factory Electricity' ₹1,500.
   - Final Effective Cost: ₹1,00,000 / 5 = ₹20,000 per PC. Press Ctrl+A.`,
    realWorldExample: `A custom furniture workshop manufactures wooden executive desks. The BoM for 1 Desk requires 4 Wood Planks (₹2,000), 1 Metal Leg Frame (₹1,500), 2 Drawer Handles (₹300), and 1 Can Varnish (₹400), totaling ₹4,200 in materials. In the Manufacturing Journal, ₹800 carpenter labor is added. Tally updates the finished inventory with 1 Executive Desk at an exact production cost of ₹5,000.`,
    aiActivity: `AI Activity: Create a simple product manufacturing plan using AI.

Copy and paste this prompt into your AI Assistant:
---
"Act as an Industrial Production Engineer and Tally Costing Specialist.

I want to set up the manufacturing and assembly process in Tally Prime for:
Product: 'Assembled Home Security CCTV Hub' (1 Complete Kit)

Please create a comprehensive product manufacturing plan:
1. Raw Materials Breakdown: List all component items (e.g. DVR, Hard Drive, Dome Cameras, Power Supply Unit, BNC Connectors, Video Cables, Packaging Box) with realistic estimated wholesale costs and required quantities per 1 Hub.
2. Bill of Materials (BoM) Recipe: Format a clear BoM table showing Item Name, Godown, Component Qty, Unit Cost, and Total Component Cost.
3. Standard Scrap / Wastage Margin: Estimate realistic wire/fitting scrap % and how to treat it.
4. Operational Overheads: Allocate assembly labor and testing expenses for a production batch of 25 Kits.
5. Effective Unit Cost Calculation: Calculate total raw material cost + overheads = Effective Cost per finished Kit.
6. Provide the exact Tally Prime step-by-step instructions to configure this BoM and execute the production run."
---`,
    handsOnTask: "Create raw materials, configure a Bill of Materials (BoM) for a finished product, create a Manufacturing Journal voucher type, and record a production run with direct expenses in Tally Prime.",
    assignment: `Assignment: Bill of Materials Setup & Production Run Execution

Please complete the following manufacturing accounting project in Tally Prime:

1. Inventory Master Setup:
   - Create 2 Godowns: 'Raw Material Store' and 'Finished Goods Warehouse'.
   - Create the following Raw Materials with opening balances in 'Raw Material Store':
     • 'Cabinet & 500W SMPS' (25 Nos @ ₹2,400)
     • 'AMD Ryzen 5 Processor' (25 Nos @ ₹11,200)
     • 'B550 Gaming Motherboard' (25 Nos @ ₹7,800)
     • '16GB DDR4 RAM' (50 Nos @ ₹2,900)
     • '512GB NVMe SSD' (25 Nos @ ₹3,400)

2. Finished Good & BoM Creation:
   - Create Stock Item 'Ryzen Pro Workstation' (Unit: Nos).
   - Configure BoM 'Workstation Assembly' for 1 Nos:
     • 1 Cabinet & SMPS
     • 1 AMD Ryzen 5 Processor
     • 1 B550 Motherboard
     • 2 units 16GB DDR4 RAM
     • 1 unit 512GB NVMe SSD

3. Production Voucher Configuration:
   - Create a Voucher Type 'Assembly Journal' (Type: Stock Journal / Use as Manufacturing Journal = YES).

4. Record Batch Production Run:
   - Record an Assembly Journal producing 10 units of 'Ryzen Pro Workstation' into 'Finished Goods Warehouse'.
   - Allocate Additional Overheads:
     • Assembly Labor Wages: ₹5,000
     • Quality Testing & Setup: ₹2,500
     • Packaging & Boxing: ₹1,500

5. Deliverables & Costing Report:
   - Submit the effective production cost per workstation calculated by Tally.
   - Submit the updated Stock Summary showing remaining raw materials and finished workstations on hand.`,
    quiz: [
      {
        q: "What is the primary function of a Bill of Materials (BoM) in Tally Prime?",
        opts: ["It defines the exact list of raw materials and components required to manufacture 1 unit of a finished product", "It prints customer sales receipts", "It files tax returns", "It creates employee bank accounts"],
        ans: 0,
        exp: "A BoM is the master component recipe that lists all raw materials required to produce one unit of a finished product."
      },
      {
        q: "Which voucher type is used to record automated production runs with BoM in Tally Prime?",
        opts: ["Stock Journal configured with 'Use as Manufacturing Journal' = Yes", "Payment Voucher (F5)", "Contra Voucher (F4)", "Journal Voucher (F7)"],
        ans: 0,
        exp: "A Stock Journal voucher configured with 'Use as Manufacturing Journal = Yes' executes automated BoM assembly."
      },
      {
        q: "What happens to component stock when a Manufacturing Journal is saved in Tally Prime?",
        opts: ["Raw material components are automatically deducted from stock, and finished goods are added to stock", "All stock is doubled", "Stock is converted to cash", "No inventory change occurs"],
        ans: 0,
        exp: "Manufacturing Journals automatically consume component raw materials and increase the stock of finished goods."
      },
      {
        q: "How are additional production costs (like technician wages and factory power) handled in a Manufacturing Journal?",
        opts: ["They are added to the total cost of production and increase the effective unit cost of finished goods", "They are ignored", "They reduce the number of finished goods", "They are deducted from owner capital"],
        ans: 0,
        exp: "Additional manufacturing overheads entered in the Manufacturing Journal are capitalized into the final unit cost of the finished product."
      },
      {
        q: "Where in Tally Prime can you enable the Bill of Materials option during Stock Item creation?",
        opts: ["Press F12 (Configure) inside the Stock Item master screen", "Gateway of Tally -> Balance Sheet", "Day Book", "Alt + K -> Company"],
        ans: 0,
        exp: "Pressing F12 inside the Stock Item creation/alteration screen enables 'Set Component List (Bill of Materials)'."
      }
    ],
    reflection: [
      "I understand the concepts of Raw Materials, Finished Goods, and BoM.",
      "I can configure a Bill of Materials recipe in Stock Item masters.",
      "I know how to create and operate a dedicated Manufacturing Journal.",
      "I can calculate and allocate direct operational overheads to unit costs."
    ]
  },
  day15: {
    title: "Day 17 — 🟦 Mini Project 5: Manufacturing Business",
    objectives: [
      "Set up a complete computer assembling and manufacturing business: 'ABC Computer World'.",
      "Create raw material masters, finished product lines, and multi-level BoM recipes.",
      "Record component procurement, inter-godown stock movements, and batch manufacturing runs.",
      "Execute commercial B2B sales and retail distribution with profit margin tracking.",
      "Perform an AI-driven material consumption audit and operational investigation."
    ],
    explanation: `Mini Project 5 simulates operating 'ABC Computer World', a complete computer assembly, custom PC building, and distribution enterprise. You will manage the entire commercial lifecycle: procuring raw components, configuring BoMs, running manufacturing entries, managing godowns, and auditing material consumption efficiency.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Project Scenario: ABC Computer World',
        content: 'ABC Computer World is an expanding computer manufacturing and assembly firm based in Theni. The business:\n• Procures raw computer parts (CPUs, Motherboards, RAM, SSDs, SMPS, Cabinets, Displays) from national distributors.\n• Assembles two flagship models: "ABC Pro Office PC" and "ABC Apex Gaming Beast".\n• Manages multi-godown stock transfers between Raw Material Godown, Assembly Floor, and Showroom.\n• Sells assembled computers to corporate institutions and local retail clients.',
        icon: 'Briefcase',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Raw Materials & Finished Goods Master Setup',
        content: '• Godowns: (1) "Raw Materials Store", (2) "Assembly Line", (3) "Finished Goods Showroom".\n• Raw Materials to Create:\n  1. Intel Core i3 Processor & Intel Core i7 Processor\n  2. H610 Motherboard & Z790 Gaming Motherboard\n  3. 8GB DDR4 RAM & 32GB DDR5 RAM RGB\n  4. 512GB NVMe SSD & 1TB Gen4 SSD\n  5. 450W Standard SMPS & 750W 80-Plus Gold SMPS\n  6. Classic Office Tower Cabinet & RGB Tempered Glass Gaming Case\n  7. 24-inch IPS Monitor & 27-inch 165Hz Curved Gaming Monitor\n• Finished Goods: (A) "ABC Pro Office PC", (B) "ABC Apex Gaming Beast".',
        icon: 'ClipboardList',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.03)'
      },
      {
        type: 'card',
        title: '3. BoM Specifications for Assembled Models',
        content: '• Model 1: "ABC Pro Office PC" (Unit: 1 Nos):\n  → 1 Intel i3 CPU + 1 H610 Motherboard + 1 8GB DDR4 RAM + 1 512GB SSD + 1 450W SMPS + 1 Office Cabinet.\n  → Additional Overhead: ₹500 Assembly Labor + ₹200 Testing.\n• Model 2: "ABC Apex Gaming Beast" (Unit: 1 Nos):\n  → 1 Intel i7 CPU + 1 Z790 Motherboard + 2 32GB DDR5 RAM + 1 1TB Gen4 SSD + 1 750W Gold SMPS + 1 RGB Gaming Case.\n  → Additional Overhead: ₹1,500 Precision Assembly + ₹600 Benchmark Stress Testing.',
        icon: 'RefreshCw',
        color: '#8b5cf6',
        bgColor: 'rgba(139, 92, 246, 0.03)'
      },
      {
        type: 'card',
        title: '4. Commercial Lifecycle: Procurement to Sales',
        content: '• Procurement: Purchase components from "Supertron Electronics" on 30-day credit.\n• Stock Movement: Transfer components from Raw Materials Store to Assembly Line via Stock Journal (Alt + F7).\n• Production: Execute Manufacturing Journal runs to assemble finished units.\n• Sales: Sell finished PCs to corporate clients and retail buyers via Sales Invoices (F8).\n• Analysis: Audit material consumption variance and profit margins.',
        icon: 'Sliders',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.03)'
      }
    ],
    demonstration: `Full Workflow Walkthrough for ABC Computer World:
1. Create Company 'ABC Computer World' (Tamil Nadu) in Tally Prime.
2. Create Godowns: 'Raw Materials Store', 'Assembly Line', 'Finished Goods Showroom'.
3. Create all Raw Material stock items and record bulk purchase invoice from 'Supertron Electronics'.
4. Create Finished Goods with their respective BoM recipes.
5. Create Voucher Type 'Manufacturing Entry' (Stock Journal / Use as Manufacturing Journal = YES).
6. Record Manufacturing Journal producing 10 'ABC Pro Office PCs' and 5 'ABC Apex Gaming Beasts'.
7. Record Sales Invoice selling 6 Office PCs to 'Kovai Tech Park' @ ₹28,000 each and 3 Gaming Beasts to 'Velocity Esports Arena' @ ₹95,000 each.
8. Extract Stock Summary, Trial Balance, and Profit & Loss report.`,
    realWorldExample: `ABC Computer World receives an order for 20 office desktop computers from a local bank. The manager creates a Purchase Order for components, moves items to the assembly workshop, records the Manufacturing Journal where technician labor is capitalized into the asset cost, and delivers the computers on a Sales Invoice. The owner can inspect the Stock Summary to see exact component consumption down to the last screw.`,
    aiActivity: `AI Challenge: Ask AI to analyse material consumption and suggest questions the business owner should investigate.

Copy and paste this prompt template into your AI Assistant:
---
"Act as a Senior Manufacturing Operations Auditor and Financial Controller.

I am completing Mini Project 5: Manufacturing Business for 'ABC Computer World'.
Here is our monthly manufacturing and material consumption report:

1. Procurement & Material Inward:
   - Total Raw Materials Purchased: ₹14,80,000
   - Component Breakdown: Processors (₹4,60,000), Motherboards (₹2,90,000), RAM & SSDs (₹3,80,000), Cabinets & SMPS (₹2,10,000), Packaging & Accessories (₹1,40,000).

2. Production Run Summary:
   - Target Production: 40 Units 'ABC Pro Office PC' & 15 Units 'ABC Apex Gaming Beast'.
   - Actual Completed Units: 38 Office PCs & 14 Gaming Beasts.
   - Additional Labor Wages Paid: ₹42,000 | Factory Electricity: ₹18,500.

3. Consumption & Variance Data:
   - Standard BoM Expected RAM Consumption: 40 (Office) + 28 (Gaming) = 68 RAM modules.
   - Actual RAM Modules Drawn from Godown: 74 modules (6 modules reported damaged/shorted during installation).
   - Standard Motherboard Usage: 52 boards | Actual Drawn: 55 boards (3 boards failed initial POST power test).
   - Incomplete Work-in-Progress (WIP): 2 unfinished Office PCs and 1 unfinished Gaming Beast on assembly line floor.

4. Sales & Revenue:
   - 35 Office PCs sold @ ₹27,500 = ₹9,62,500
   - 12 Gaming Beasts sold @ ₹92,000 = ₹11,04,000
   - Total Sales Revenue: ₹20,66,500

Please perform a deep manufacturing consumption analysis:
1. Calculate the Material Wastage / Defect Rate % for RAM and Motherboards.
2. Evaluate the financial impact of component scrap and WIP backlog on working capital.
3. Formulate 5 critical, incisive investigative questions that the business owner of ABC Computer World MUST investigate immediately to plug inventory leakage and improve plant profitability."
---`,
    handsOnTask: "Set up 'ABC Computer World' in Tally Prime, configure godowns, raw materials, finished goods with BoM, execute manufacturing production runs, record sales, and extract the complete financial reports.",
    assignment: `Assignment: Mini Project 5 — ABC Computer World Complete Submission

Please execute and submit the complete project deliverables for 'ABC Computer World':

Part 1: Company & Master Setup
- Create company 'ABC Computer World', Tamil Nadu.
- Create 3 Godowns: 'Raw Materials Store', 'Assembly Line', 'Finished Goods Showroom'.
- Set up all Raw Materials and Finished Goods masters with BoM recipes.

Part 2: Complete Transaction Log (Record in Tally Prime):
1. Capital: Introduced ₹10,00,000 cash capital by proprietor Arun (F6 Receipt).
2. Banking: Deposited ₹8,00,000 into HDFC Bank Current Account (F4 Contra).
3. Component Purchase (F9): Procured from 'Supertron Electronics Ltd' on 30-day credit:
   • 25 Intel i3 CPUs @ ₹7,200 | 15 Intel i7 CPUs @ ₹24,000
   • 25 H610 Motherboards @ ₹5,600 | 15 Z790 Motherboards @ ₹16,500
   • 40 8GB DDR4 RAM @ ₹1,750 | 35 32GB DDR5 RAM @ ₹6,800
   • 25 512GB SSDs @ ₹1,850 | 15 1TB Gen4 SSDs @ ₹5,200
   • 25 450W SMPS @ ₹1,400 | 15 750W SMPS @ ₹4,800
   • 25 Office Cabinets @ ₹1,200 | 15 RGB Gaming Cases @ ₹3,600
4. Stock Transfer (Alt + F7): Transferred required components for 15 Office PCs and 8 Gaming Beasts from 'Raw Materials Store' to 'Assembly Line'.
5. Manufacturing Run: Recorded Manufacturing Journal producing 15 'ABC Pro Office PCs' (Labor ₹7,500) and 8 'ABC Apex Gaming Beasts' (Labor ₹12,000) into 'Finished Goods Showroom'.
6. Sales (F8):
   • Sold 10 'ABC Pro Office PCs' @ ₹28,500 each to 'Apex IT Academy' on credit.
   • Sold 5 'ABC Apex Gaming Beasts' @ ₹96,000 each to 'Titan Gaming Studio' on credit.
7. Return (Credit Note Alt + F6): Customer returned 1 Office PC due to wrong OS configuration; accepted back into Showroom.
8. Supplier Payment (F5): Paid ₹5,00,000 to Supertron Electronics by HDFC Bank cheque.

Part 3: Project Submission Deliverables:
1. Manufacturing Journal production sheets showing unit costs for both PC models.
2. Stock Summary report showing remaining components and finished goods in stock.
3. Profit & Loss Account showing Gross Profit and Net Profit.
4. Summary of the 5 investigative questions generated from the AI Material Consumption Challenge.`,
    quiz: [
      {
        q: "In the ABC Computer World manufacturing workflow, what is the primary role of a Stock Journal (Alt + F7)?",
        opts: ["Transferring raw material components from the Raw Materials Store to the Assembly Line floor", "Paying supplier bills", "Filing GST returns", "Deleting customer ledgers"],
        ans: 0,
        exp: "Stock Journals record internal stock movements between godowns, such as moving components to the assembly line."
      },
      {
        q: "When 10 'ABC Pro Office PCs' are produced in the Manufacturing Journal, what happens to the component items in Tally?",
        opts: ["Tally automatically consumes 10 of each required component from stock based on the BoM recipe", "Tally deletes all inventory", "Tally creates a bank loan", "No stock change happens"],
        ans: 0,
        exp: "The Manufacturing Journal automatically deducts component quantities from stock in accordance with the BoM recipe."
      },
      {
        q: "How does allocating technician wages in the Manufacturing Journal impact the balance sheet and inventory valuation?",
        opts: ["It capitalizes the labor expense directly into the cost of finished goods inventory on hand", "It reduces total sales revenue", "It is ignored in inventory valuation", "It converts inventory to scrap"],
        ans: 0,
        exp: "Direct labor overheads added during manufacturing are capitalized into the valuation of finished goods stock."
      },
      {
        q: "Why is tracking material consumption variance (Actual usage vs BoM standard) critical for a manufacturing owner?",
        opts: ["To detect component wastage, assembly defects, and inventory leakage before they erode gross margins", "To change company logo", "To increase bank interest", "To delay customer orders"],
        ans: 0,
        exp: "Variance analysis reveals material waste, defective handling, and operational inefficiencies that reduce profitability."
      },
      {
        q: "What financial statement in Tally Prime reveals the gross profit earned from selling manufactured computers after deducting production costs?",
        opts: ["Profit & Loss Account (Trading portion)", "Trial Balance", "Balance Sheet", "Day Book"],
        ans: 0,
        exp: "The Trading portion of the Profit & Loss Account calculates Gross Profit as Sales Revenue minus Cost of Goods Manufactured/Sold."
      }
    ],
    reflection: [
      "I can set up and operate a complete manufacturing business in Tally Prime from scratch.",
      "I can configure multi-level Bill of Materials for different product models.",
      "I can execute component procurement, godown transfers, manufacturing runs, and sales.",
      "I can perform an AI-powered material consumption audit and identify operational risks."
    ]
  },
  day16: {
    title: "Day 18 — Multi-Level Pricing: Price Levels, Customer Tiers & Quantity Slabs",
    objectives: [
      "Understand the business rationale for Multi-Level Pricing (Retail, Wholesale, Dealer).",
      "Enable and configure Multiple Price Levels in Tally Prime.",
      "Set up Price Lists with applicable dates, quantity slabs, rates, and discount percentages.",
      "Assign default Price Levels to Sundry Debtors (Customer Ledgers).",
      "Use AI to formulate dynamic pricing scenarios and discount matrices for varied customer segments."
    ],
    explanation: `Multi-Level Pricing enables businesses to sell the exact same inventory item at differentiated rates and volume-based discounts depending on the customer classification: Retailers (walk-in / small volume), Wholesalers (bulk buyers), and Authorized Dealers (contractual distributors). Tally Prime automates this pricing logic during invoicing to prevent billing errors and maintain margin discipline.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Why Multi-Level Pricing & Price Levels in Business?',
        content: '• In standard trade, selling goods at a single flat rate is rarely feasible.\n• Customer Tiers:\n  1. Retail (End Consumers): Buy 1–5 units; charged Maximum Retail Price (MRP) or standard selling rate; minimal/no discount.\n  2. Wholesale (Semi-bulk / Resellers): Buy 10–50 units; charged discounted trade price allowing them retail resale margins.\n  3. Dealer / Distributor (High volume / Contract): Buy 50–500+ units; charged lowest distributor tier with quantity-based discount slabs.\n• In Tally Prime, Price Levels automate rate selection and discount slabs during billing so cashier/sales staff never manually enter pricing.',
        icon: 'TrendingUp',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'card',
        title: '2. Activating & Creating Price Levels in Tally Prime',
        content: '• Step 1: Enable Multi-Price Levels in Company Features:\n  → Press F11 (Features) -> Under Inventory, set "Enable Multiple Price Levels" = YES.\n• Step 2: Define Price Level Names:\n  → Go to Gateway of Tally (GOT) -> Create -> Price Levels (Company Price Levels).\n  → Type: "Retail", "Wholesale", "Dealer", "Corporate/Institutional". Press Enter to save.',
        icon: 'Settings',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Formulating Price Lists with Quantity Slabs & Discounts',
        leftTitle: 'Setting Price List (Stock Group / Category)',
        leftDesc: 'Pathway: GOT -> Create / Alter -> Price List (Stock Group)\n1. Select Stock Group (e.g. "Electronics" or "All Items").\n2. Select Price Level (e.g. "Dealer").\n3. Applicable From: e.g. "01-Apr-2025" (supports versioned rate revisions).\n4. Define Quantity Slabs:\n  • From 0 to 10 Pcs -> Rate: ₹1,200 (0% Disc)\n  • From 10 to 50 Pcs -> Rate: ₹1,150 (2% Disc)\n  • From 50 to 200 Pcs -> Rate: ₹1,100 (5% Disc)\n  • Greater than 200 Pcs -> Rate: ₹1,050 (7.5% Disc)',
        rightTitle: 'Assigning Price Level to Customer Ledgers',
        rightDesc: 'Pathway: GOT -> Alter -> Ledger -> Select Customer Ledger\n1. Under "Pricing Level Applicable", choose "Dealer" or "Wholesale".\n2. In Sales Invoice (F8), once you select this Party, Tally automatically locks or applies their assigned Price Level.\n3. When you enter item and quantity, Tally instantly picks the exact slab rate and discount without operator calculation!'
      },
      {
        type: 'warning',
        title: '4. Quantity-Based Pricing Best Practices & Traps',
        content: '• Cash/Walk-in Sales: If billing cash customers without ledger assignment, Tally allows selecting Price Level on the fly in the invoice header.\n• Rate Revision: When raw material costs fluctuate, never overwrite old price lists; create a new revision with new "Applicable From" date.\n• Cash Discount vs Trade Discount: Multi-level pricing calculates Trade Discount on the invoice; Cash Discount is given separately in payments.',
        icon: 'ShieldAlert',
        color: '#d97706',
        bgColor: 'rgba(217, 119, 6, 0.03)'
      }
    ],
    demonstration: `Configuring Multi-Tier Price List for Computer Accessories:
1. Press F11 (Features) -> Inventory -> Set 'Enable Multiple Price Levels' = YES and 'Use Discount Column in Invoices' = YES.
2. GOT -> Create -> Price Levels -> Enter: 'Retail', 'Wholesale', 'Dealer'.
3. GOT -> Create -> Price List (Stock Group) -> Select 'Accessories' -> Price Level: 'Wholesale' -> Applicable From: '01-Apr-2025'.
4. For Stock Item 'Wireless Optical Mouse' (Cost = ₹300):
   • Less than 10 Nos: Rate ₹450, Disc 0%
   • 10 to 50 Nos: Rate ₹420, Disc 2%
   • Above 50 Nos: Rate ₹390, Disc 5%.
5. GOT -> Alter -> Ledger -> 'Metro Infotech' (Sundry Debtor) -> Set Pricing Level Applicable = 'Wholesale'.
6. GOT -> Vouchers -> Sales (F8) -> Party: 'Metro Infotech' -> Price Level: 'Wholesale' is automatically selected -> Select 'Wireless Mouse', Qty: 25 Nos -> Rate ₹420 with 2% Discount populates automatically!`,
    realWorldExample: `Apex ElectroTech sells smart LED bulbs (Cost ₹180) to 3 customer tiers: Retail (1-10 Pcs @ ₹350), Wholesale (10-100 Pcs @ ₹260 less 2%), and Dealer (50+ Pcs @ ₹220 less 3%). When a dealer orders 250 bulbs, Tally automatically bills ₹200 less 6% (₹188/pc) earning ₹8/pc profit on high volume with zero cashier calculation errors across 12 sales counters.`,
    aiActivity: `AI Task: Create pricing scenarios for different customer types.

Copy and paste this prompt into your AI Assistant:
---
"Act as a senior Commercial Pricing Strategist and Tally Consultant.

Given the following business context:
- Business: 'OmniTech Gadgets' (Wholesale & Retail Distributor)
- Product Categories:
  1. High-speed USB-C Cables (Cost: ₹80, Target MRP: ₹299)
  2. 65W GaN Fast Chargers (Cost: ₹600, Target MRP: ₹1,899)
  3. Bluetooth ANC Headphones (Cost: ₹1,400, Target MRP: ₹3,999)

Generate a complete Multi-Level Pricing Policy for Tally Prime with:
1. Three distinct Price Levels: Retail, Wholesale, and Authorized Dealer.
2. Slabs for each item:
   - Volume quantity ranges (e.g. 1-5, 6-25, 26-100, 100+).
   - Base billing rate (₹).
   - Volume discount percentage (%).
   - Effective selling price & gross margin % at each slab.
3. Step-by-step Tally Prime configuration blueprint (F11, Price Levels, Price Lists, Customer Ledger linking).
4. Guardrail rules for sales executives (e.g., minimum order quantity, credit term limits per tier)."
---`,
    handsOnTask: "Launch Tally Prime -> Enable Multiple Price Levels and Discount Column in F11. Create Price Levels 'Retail', 'Wholesale', and 'Dealer'. Configure quantity-based Price Lists for 2 stock items, assign price levels to customer ledgers, and record 3 sales invoices verifying automatic rate and discount calculations.",
    assignment: `Assignment 16: Multi-Level Pricing Setup & Billing Execution
1. Create Company 'Sunrise Electricals & Lighting' in Tally Prime.
2. Enable Multiple Price Levels & Discount Column in F11.
3. Configure 3 Price Levels: 'Retail Customer', 'Wholesale Trader', 'Project Contractor'.
4. Set up 3 Stock Items with standard cost:
   • 9W LED Bulb (Cost ₹45)
   • 20W LED Batten (Cost ₹120)
   • 1200mm Ceiling Fan (Cost ₹1,100)
5. Configure detailed Price Lists for all 3 levels across 3 quantity slabs each.
6. Create 4 customer accounts linked to respective price levels.
7. Record 6 Sales Invoices (2 per customer tier with varied order quantities).
8. Print/Export Sales Invoices and verify that rate, slab discount, and invoice totals match your price list.`,
    quiz: [
      {
        q: "Which F11 feature must be activated in Tally Prime to enable differentiated customer pricing tiers?",
        opts: ["Enable Multiple Price Levels", "Enable Cost Centers", "Maintain Payroll", "Enable Job Work"],
        ans: 0,
        exp: "In F11 Company Features under Inventory, 'Enable Multiple Price Levels' unlocks tiered pricing and price lists."
      },
      {
        q: "Where in Tally Prime do you define the tiered quantity slabs, rates, and discount percentages for a stock group?",
        opts: ["GOT -> Create / Alter -> Price List (Stock Group)", "GOT -> Create -> Unit", "GOT -> Banking -> Cheque Register", "GOT -> Display -> Day Book"],
        ans: 0,
        exp: "Price Lists under Create/Alter allow specifying start date, customer level, item quantity slabs, rates, and discount %."
      },
      {
        q: "What is the key advantage of assigning a default 'Price Level' to a Customer (Sundry Debtor) ledger?",
        opts: ["Tally automatically applies the customer's negotiated rates and discount slabs during sales invoicing, eliminating manual pricing errors", "It forces the customer to pay in cash", "It calculates compound interest automatically", "It prevents stock purchase"],
        ans: 0,
        exp: "Assigning Price Levels to customer masters guarantees contract compliance and fast, error-free checkout."
      },
      {
        q: "If raw material costs increase on 01-Jul-2025, how should an accountant update the Price List in Tally Prime?",
        opts: ["Create a new Price List revision with 'Applicable From: 01-Jul-2025' without overwriting historical records", "Delete all previous sales invoices", "Create a new company file", "Change the item name"],
        ans: 0,
        exp: "Tally supports date-effective price lists, preserving historical billing integrity while applying updated rates from the new date."
      },
      {
        q: "How does Tally Prime treat the 'Discount %' column configured inside a Price List when generating a standard GST Sales Invoice?",
        opts: ["It calculates Trade Discount directly on the item rate before assessing GST", "It adds extra expense to the customer", "It treats discount as bad debt", "It cancels the voucher"],
        ans: 0,
        exp: "Trade discounts entered in the item discount column reduce taxable value prior to GST calculation."
      }
    ],
    reflection: [
      "I understand the strategic difference between Retail, Wholesale, and Dealer price tiers.",
      "I can activate and configure Multiple Price Levels in Tally Prime.",
      "I can build complex quantity slab-based Price Lists with volume discounts.",
      "I can assign price levels to customer ledgers for automated billing."
    ]
  },
  day17: {
    title: "Day 19 — Pricing Practical: Business Simulation 'Raju Traders'",
    objectives: [
      "Set up a complete commercial trading enterprise 'Raju Traders' in Tally Prime.",
      "Configure multi-tier price levels and quantity-based price lists for fast-moving goods.",
      "Assign and manage customer ledger profiles across Retail, Wholesale, and Dealer categories.",
      "Execute full sales order and invoice cycles across varying order volumes.",
      "Use AI to evaluate and compare profitability across Retail vs Wholesale vs Dealer customer segments."
    ],
    explanation: `Day 17 is a hands-on business simulation for 'Raju Traders', a premier wholesale and retail distributor of home appliances and kitchenware. Students configure real-world price levels, define volume price lists, execute sales across customer tiers, and perform margin analysis using AI.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Business Profile: Raju Traders',
        content: '• Business Name: Raju Traders (Distributor & Wholesaler)\n• Product Lines: Kitchen & Home Appliances (Mixer Grinder, Induction Cooktop, Electric Kettle, Non-Stick Cookware Set).\n• Customer Segments:\n  1. Counter Retail: Walk-in home consumers purchasing 1–2 units.\n  2. Wholesale Partners: Local electrical & gift shops buying 5–25 units for retail resale.\n  3. Authorized Dealers / Institutional Buyers: Regional trade networks & corporate gifting houses buying 25–200+ units.',
        icon: 'Store',
        color: '#7c3aed',
        bgColor: 'rgba(124, 58, 237, 0.03)'
      },
      {
        type: 'card',
        title: '2. Product Cost & Pricing Matrix for Raju Traders',
        content: '• Mixer Grinder 750W (Cost ₹1,600):\n  → Retail: 1-2 Pcs @ ₹2,999 (0% Disc)\n  → Wholesale: 3-10 Pcs @ ₹2,250 (2% Disc) | 10+ Pcs @ ₹2,150 (3% Disc)\n  → Dealer: 15-50 Pcs @ ₹1,950 (3% Disc) | 50+ Pcs @ ₹1,850 (5% Disc)\n• Induction Cooktop 2000W (Cost ₹1,800):\n  → Retail: 1-2 Pcs @ ₹3,499 (0% Disc)\n  → Wholesale: 3-10 Pcs @ ₹2,600 (2% Disc) | 10+ Pcs @ ₹2,450 (4% Disc)\n  → Dealer: 15-50 Pcs @ ₹2,200 (3% Disc) | 50+ Pcs @ ₹2,050 (5% Disc)\n• Electric Kettle 1.8L (Cost ₹350):\n  → Retail: 1-5 Pcs @ ₹799 (0% Disc)\n  → Wholesale: 6-30 Pcs @ ₹520 (2% Disc) | 30+ Pcs @ ₹480 (5% Disc)\n  → Dealer: 50-200 Pcs @ ₹430 (3% Disc) | 200+ Pcs @ ₹399 (6% Disc)',
        icon: 'Layers',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Ledger Setup & Sales Flow Architecture',
        leftTitle: 'Customer Masters & Price Level Tagging',
        leftDesc: '1. Retail: Walk-in Cash Customer (Price Level: Retail)\n2. Wholesale:\n  • Bhavani Home Needs (Debtor, Price Level: Wholesale, Credit 15 Days)\n  • Krishna Electricals (Debtor, Price Level: Wholesale, Credit 15 Days)\n3. Dealer:\n  • Star Mega Distribution Ltd (Debtor, Price Level: Dealer, Credit 30 Days)\n  • Royal Corporate Gifting Corp (Debtor, Price Level: Dealer, Credit 30 Days)',
        rightTitle: 'Automated Invoice Execution',
        rightDesc: '1. In F8 Sales Invoice, selecting "Bhavani Home Needs" instantly locks "Wholesale" price level.\n2. Typing "Mixer Grinder 750W", Qty = "8 Nos" auto-populates ₹2,250 with 2% discount.\n3. Typing "Star Mega Distribution", Qty = "60 Nos" auto-populates ₹1,850 with 5% discount.\n4. Zero calculation mistakes by billing staff!'
      },
      {
        type: 'tip',
        title: '4. Revenue vs Margin Trade-off in Tiered Pricing',
        content: '• Retail generates highest Gross Margin % (~45-55%), but low transaction volume and high customer servicing cost.\n• Wholesale provides steady turnover (~20-25% Margin) with moderate credit risk.\n• Dealer tier generates lowest Margin % (~10-15%), but drives 70% of business cash flow, bulk procurement discounts, and rapid stock turn.',
        icon: 'Lightbulb',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      }
    ],
    demonstration: `Raju Traders Full Pricing Setup & Execution Workflow:
1. Create Company 'Raju Traders' -> Enable Multi Price Levels & Discount Column in F11.
2. Create Price Levels: 'Retail', 'Wholesale', 'Dealer'.
3. Create Stock Group 'Kitchen Appliances' & Stock Items (Mixer Grinder, Induction Cooktop, Electric Kettle).
4. Set up Price Lists for 'Kitchen Appliances' across Retail, Wholesale, and Dealer levels with exact slab rates.
5. Create Customer Ledgers and assign respective Price Levels.
6. Purchase opening inventory of 200 units each from 'Prestige Appliances Ltd'.
7. Execute 3 Sales Invoices: (1) Cash Walk-in (Retail), (2) Bhavani Home Needs (Wholesale), (3) Star Mega Distribution (Dealer).
8. Check Display -> Account Books -> Sales Register and Stock Summary to verify sales value, discount deductions, and remaining stock.`,
    realWorldExample: `Raju Traders manages 85 wholesale partners and 12 dealer networks. Prior to Tally Price Lists, billing clerks often applied dealer discounts to small retail buyers, causing ₹1,20,000 in lost margin monthly. Locking Price Levels into customer masters eliminated price leakage, tripled checkout speed, and streamlined margin audits.`,
    aiActivity: `AI Activity: Compare retail vs wholesale vs dealer pricing.

Copy and paste this prompt into your AI Assistant:
---
"Act as a senior Financial Analyst and Tally Business Consultant.

Analyze the following trade dataset from 'Raju Traders':
1. Product: 'Mixer Grinder 750W' (Unit Cost = ₹1,600)
2. Monthly Sales by Channel:
   • Retail Channel: 50 units sold @ ₹2,999 average (0% discount). Operational overhead: ₹300/unit.
   • Wholesale Channel: 250 units sold in slabs of 10 @ ₹2,150 average (3% discount = net ₹2,085.50). Operational overhead: ₹80/unit.
   • Dealer Channel: 1,200 units sold in slabs of 60 @ ₹1,850 average (5% discount = net ₹1,757.50). Operational overhead: ₹25/unit.

Provide a comprehensive analysis:
1. Table comparing:
   - Gross Revenue (₹)
   - Cost of Goods Sold (COGS ₹)
   - Gross Profit (₹) and Gross Margin (%)
   - Net Operating Profit (₹) and Net Margin (%)
   - Total Net Profit Contribution to the company.
2. Channel Breakdown: Why high-margin Retail generates less total wealth than low-margin Dealer volume.
3. Pricing Strategy Recommendations: 3 specific tactics Raju Traders can implement in Tally Prime to optimize dealer volume while protecting retail margins."
---`,
    handsOnTask: "Create company 'Raju Traders', configure Price Levels and Price Lists for Kitchen Appliances, purchase stock, record 3 sales invoices across Retail, Wholesale, and Dealer customers, and verify the gross profit margin in the Profit & Loss Account.",
    assignment: `Assignment 17: Raju Traders Complete Pricing & Invoicing Lab
1. Set up company 'Raju Traders' with GST & Multi-Price Level enabled.
2. Create complete inventory master (Items, Groups, Units) with defined cost rates.
3. Configure multi-tier price lists with at least 2 quantity discount slabs per price level.
4. Create 5 customer ledgers (1 Retail Cash, 2 Wholesale, 2 Dealer).
5. Post 1 Purchase Invoice and 5 Sales Invoices across all customer tiers.
6. Generate and export:
   • Sales Register (Detailed with Item Rates & Discounts)
   • Profit & Loss Account
   • Stock Summary with Gross Profit Valuation.
7. Run the AI Channel Profitability Analysis and submit your findings report.`,
    quiz: [
      {
        q: "In the Raju Traders simulation, why does the Dealer channel generate higher total net profit despite having a lower gross margin % than Retail?",
        opts: ["Massive sales volume (1,200 units) and low per-unit handling overhead generate far greater cumulative cash profit", "Dealer sales have zero cost of goods sold", "Tally multiplies dealer profits automatically", "Dealers pay extra taxes"],
        ans: 0,
        exp: "High volume even at lower percentage margins compounds into significant total cash flow and operating profit."
      },
      {
        q: "When a customer ledger with assigned 'Wholesale' Price Level is selected in F8 Sales, what happens if the billing clerk attempts to enter a random manual rate?",
        opts: ["Tally automatically populates the configured wholesale slab rate and restricts unauthorized manual overrides depending on security settings", "Tally crashes", "The invoice converts to a purchase voucher", "GST calculation is disabled"],
        ans: 0,
        exp: "Price Lists enforce contractual prices automatically, locking or defaulting rates based on defined slabs."
      },
      {
        q: "What is the primary role of the 'Applicable From' date in Tally Prime's Price List creation screen?",
        opts: ["It enables date-effective rate schedules, allowing scheduled price changes without altering past billing history", "It sets the company financial year", "It determines employee salary dates", "It expires the Tally license"],
        ans: 0,
        exp: "Applicable From dates allow businesses to update seasonal or inflation-adjusted prices from a specific date forward."
      },
      {
        q: "In Raju Traders, which report allows the business owner to inspect total revenue, item rate, and discount given per sales voucher?",
        opts: ["Sales Register (Detailed view via Alt + F1 / Alt + F5 from Display -> Account Books -> Sales Register)", "Day Book in brief", "Balance Sheet", "Cheque Register"],
        ans: 0,
        exp: "The detailed Sales Register displays individual line items, applied rates, trade discounts, and net bill amounts."
      },
      {
        q: "How does the 'Use Discount Column in Invoices' feature in F11 interact with Multi-Level Price Lists?",
        opts: ["It renders an itemized 'Disc %' column in sales invoices and auto-populates the exact percentage defined in the price list slab", "It gives a flat 50% discount to all customers", "It hides item rates from printouts", "It deducts cash discount from bank balance"],
        ans: 0,
        exp: "The Discount Column displays the volume slab discount percentage directly on the invoice line item."
      }
    ],
    reflection: [
      "I successfully configured multi-tier pricing for Raju Traders.",
      "I understand how volume slabs automatically populate rates and trade discounts.",
      "I can analyze channel economics across Retail, Wholesale, and Dealer segments.",
      "I can prevent margin leakage using Tally Prime price enforcement."
    ]
  },
  day18: {
    title: "Day 20 — Cost Center & Cost Category: Department & Project Tracking",
    objectives: [
      "Understand the concepts of Cost Centers and Cost Categories in managerial accounting.",
      "Enable and configure Cost Categories and Cost Centers in Tally Prime.",
      "Track operating expenses department-wise (Sales, Marketing, HR, Finance, IT).",
      "Track project-wise and branch-wise revenue and expenditures.",
      "Use AI to classify complex company expenses into appropriate departments and project cost centers."
    ],
    explanation: `Cost Centers and Cost Categories in Tally Prime enable multi-dimensional management accounting. While ledgers record 'WHAT' expense occurred (e.g. Salary, Rent, Advertising), Cost Centers track 'WHO' or 'WHICH UNIT' incurred it (e.g. Mumbai Branch, Marketing Dept, Project Alpha). This allows management to analyze departmental overheads and project profitability without creating hundreds of redundant ledgers.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. What are Cost Categories and Cost Centers?',
        content: '• In standard financial accounting, an entry "Rent A/c Dr ₹1,00,000" only shows total rent spent.\n• Managerial Accounting Questions:\n  → How much rent was for the Sales Office vs Factory vs Head Office?\n  → Which department is overspending on travel or advertising?\n  → Is "Client Project Alpha" profitable after allocating direct expenses?\n• Hierarchy in Tally Prime:\n  1. Cost Category: The broad classification dimension (e.g., "Departments", "Projects", "Branches", "Sales Executives").\n  2. Cost Center: The specific unit under a category (e.g., Under Departments -> HR, Marketing, Accounts; Under Projects -> Project Metro, Project SmartCity).',
        icon: 'PieChart',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'card',
        title: '2. Enabling & Creating Cost Centers in Tally Prime',
        content: '• Step 1: Enable in F11 Company Features:\n  → Press F11 -> Under Accounting, set "Enable Cost Centers" = YES.\n• Step 2: Create Cost Categories (GOT -> Create -> Cost Category):\n  → Create "Departments", "Projects", "Branches".\n  → Options: "Allocate Revenue Items" = YES, "Allocate Non-Revenue Items" = YES (if tracking capital/asset allocations).\n• Step 3: Create Cost Centers (GOT -> Create -> Cost Center):\n  → Category: Departments -> Name: "Sales & Marketing", "IT & Development", "Administration".\n  → Category: Projects -> Name: "Project GreenField", "Project UrbanRetail".',
        icon: 'FolderPlus',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Ledger Linking & Voucher Expense Allocation',
        leftTitle: 'Enabling Cost Centers on Expense Ledgers',
        leftDesc: 'Pathway: GOT -> Create / Alter -> Ledger\n• For ledgers like "Salary", "Travelling Expenses", "Rent", "Printing & Stationery":\n• Set "Cost Centers are applicable" = YES.\n• (For items like Capital or Bank Accounts, leave Cost Centers = NO unless non-revenue allocation is needed).',
        rightTitle: 'Allocating in Payment Voucher (F5)',
        rightDesc: 'When you record: Dr Salary A/c ₹2,50,000\n1. Tally opens a sub-screen "Cost Allocations for: Salary".\n2. Cost Category: Departments\n  • Sales & Mktg: ₹1,00,000\n  • IT & Tech: ₹90,000\n  • Admin: ₹60,000\n3. One single ledger entry cleanly splits across 3 departments!'
      },
      {
        type: 'tip',
        title: '4. Why Cost Centers are Superior to Creating Multiple Ledgers',
        content: '• Bad Approach: Creating separate ledgers like "Salary - Sales", "Salary - IT", "Rent - Sales", "Rent - IT" clutters the Chart of Accounts with hundreds of duplicate ledgers.\n• Best Practice (Cost Centers): Maintain ONE single "Salary Expense" ledger and use Cost Centers to allocate dynamically across departments, branches, and client projects simultaneously.',
        icon: 'CheckCircle2',
        color: '#7c3aed',
        bgColor: 'rgba(124, 58, 237, 0.03)'
      }
    ],
    demonstration: `Creating Department Cost Centers & Recording Multi-Department Expense:
1. Press F11 (Features) -> Accounting -> Set 'Enable Cost Centers' = YES.
2. GOT -> Create -> Cost Category -> Create 'Departments' & 'Client Projects'.
3. GOT -> Create -> Cost Center -> Under 'Departments', create 'Sales', 'Marketing', 'R&D', 'Operations'.
4. GOT -> Create -> Ledger -> 'Staff Welfare & Refreshments' (Indirect Expense) -> Cost Centers are applicable = YES.
5. GOT -> Vouchers -> Payment (F5) -> Debit 'Staff Welfare' ₹40,000 -> Bank Credit ₹40,000.
6. In the Cost Allocation sub-screen, assign:
   • Category: Departments -> Sales: ₹15,000, Marketing: ₹12,000, R&D: ₹8,000, Operations: ₹5,000.
7. Save voucher and inspect GOT -> Display More Reports -> Statements of Accounts -> Cost Centres -> Category Summary.`,
    realWorldExample: `BuildCraft executes 4 civil construction projects across the city simultaneously. By creating Cost Category 'Civil Projects' with Cost Centers Site A, Site B, and Site C, every fuel, cement, and crane rental expense is allocated to the specific site. Management generated instant site-wise P&L in Tally, identifying that Site B had 28% higher fuel burn, saving ₹4,50,000 in subsequent phases.`,
    aiActivity: `AI Task: Classify expenses into departments/projects.

Copy and paste this prompt into your AI Assistant:
---
"Act as a senior Chief Financial Officer (CFO) and Tally Prime Expert.

You are given a raw list of monthly commercial payments incurred by 'Zenith Technologies Ltd':
1. Monthly Office Electricity Bill: ₹85,000
2. Google & Meta Digital Ad Campaign: ₹2,40,000
3. AWS Cloud Server Hosting Infrastructure: ₹1,75,000
4. Core Engineering Software Licenses (AutoCAD / IDE): ₹1,20,000
5. Annual HR Recruitment Agency Placement Fees: ₹1,50,000
6. Client Onsite Travel & Hotel Expenses: ₹95,000 (Specifically for Client Alpha Project)
7. Annual Corporate Statutory Audit Fees: ₹1,00,000
8. Pantry Supplies, Coffee & Team Lunch: ₹45,000

Task:
1. Define a logical Cost Center & Cost Category hierarchy for Tally Prime.
2. Formulate a Cost Allocation Matrix showing:
   - Expense Ledger Name
   - Cost Category (e.g. Department vs Project vs Corporate Overhead)
   - Specific Cost Center(s) assigned
   - Allocation Rule / Percentage logic (e.g. Area-based, headcount-based, direct attribution).
3. Provide the exact Tally Prime step-by-step procedure to configure and record these allocations."
---`,
    handsOnTask: "Enable Cost Centers in F11, create Cost Categories 'Departments' and 'Software Projects', create 4 department cost centers, and record 2 payment vouchers allocating software subscriptions and consultant fees across departments and projects.",
    assignment: `Assignment 18: Multi-Department Cost Center Setup & Allocation
1. Create Company 'Apex Logistics & Transport Hub'.
2. Enable Cost Centers in F11.
3. Create 2 Cost Categories:
   • 'Fleet Vehicles' (Cost Centers: Truck MH-04-1234, Truck MH-04-5678, Van MH-04-9999)
   • 'Operating Branches' (Cost Centers: Pune Hub, Mumbai Port Office, Nagpur Depot).
4. Create Ledgers: 'Diesel & Fuel Expense', 'Vehicle Maintenance & Repairs', 'Driver Trip Allowances', 'Office Electricity'. Ensure Cost Centers are enabled on all.
5. Record 5 Payment Vouchers allocating fuel, maintenance, and trip costs to specific trucks and branches.
6. Generate and export the Cost Centre Break-up and Ledger Break-up reports.`,
    quiz: [
      {
        q: "What is the primary managerial accounting purpose of Cost Centers in Tally Prime?",
        opts: ["To track and allocate income and expenses to specific departments, branches, or projects without creating duplicate ledgers", "To compute depreciation on fixed assets", "To file quarterly GST returns", "To generate customer barcode labels"],
        ans: 0,
        exp: "Cost Centers enable granular tracking of expenses by department, project, or branch under unified general ledger heads."
      },
      {
        q: "What is the key difference between a 'Cost Category' and a 'Cost Center'?",
        opts: ["Cost Category is the overarching classification dimension (e.g. 'Departments'), while Cost Center is the specific unit within it (e.g. 'Marketing')", "Cost Category is only for inventory, Cost Center is for cash", "They are identical and interchangeable", "Cost Center is only used in banking"],
        ans: 0,
        exp: "A Cost Category groups related Cost Centers along parallel dimensions (e.g., Departments, Projects, Executives)."
      },
      {
        q: "Which option must be set to 'YES' in an Expense Ledger master (e.g., Staff Salary) for Tally to prompt for cost center allocation during voucher entry?",
        opts: ["Cost Centers are applicable", "Maintain Balances Bill-by-Bill", "Is GST Applicable", "Provide Bank Details"],
        ans: 0,
        exp: "Setting 'Cost Centers are applicable = YES' on a ledger instructs Tally to display the Cost Allocation sub-screen during voucher entry."
      },
      {
        q: "Where can an accountant view the consolidated expense allocation across all departments in Tally Prime?",
        opts: ["Gateway of Tally -> Display More Reports -> Statements of Accounts -> Cost Centres -> Category Summary", "GOT -> Banking -> Cheque Register", "GOT -> Display -> Day Book", "GOT -> Ratio Analysis"],
        ans: 0,
        exp: "Category Summary under Cost Centres reports provides a consolidated overview of allocations across all cost categories and centers."
      },
      {
        q: "Can a single payment entry (e.g., Rent ₹1,50,000) be allocated across multiple Cost Categories simultaneously in Tally Prime?",
        opts: ["Yes, Tally supports parallel allocation across multiple categories (e.g. Branches and Departments simultaneously)", "No, Tally restricts entries to one category only", "Only if paid in cash", "Only in foreign currency"],
        ans: 0,
        exp: "Tally Prime supports multi-dimensional allocation, allowing an expense to be distributed across branches and departments in one entry."
      }
    ],
    reflection: [
      "I understand the difference between Financial Ledgers and Managerial Cost Centers.",
      "I can create Cost Categories and Cost Centers for departments and projects.",
      "I can allocate operational expenses across multiple cost units in a single voucher.",
      "I can access and review Cost Centre Category Summary reports."
    ]
  },
  day19: {
    title: "Day 21 — Cost Analysis: Reports, Salary Allocation & Department Profitability",
    objectives: [
      "Master Tally Prime Cost Center reporting tools (Category Summary, Cost Centre Break-up, Ledger Break-up).",
      "Execute complex Salary and Overhead allocations across organizational departments.",
      "Analyze department-wise and project-wise profitability and cost variances.",
      "Perform expense trend analysis to identify operational waste and cost overruns.",
      "Use AI to interpret cost-center reports and provide executive financial recommendations."
    ],
    explanation: `Recording cost center allocations is only half the process—extracting actionable intelligence from Cost Center reports is where financial leadership happens. Day 19 focuses on deep cost analysis: department-wise salary splits, overhead distribution, project profit calculations, and AI-driven executive reporting.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. The Tally Prime Cost Reporting Suite',
        content: '• Pathway: GOT -> Display More Reports -> Statements of Accounts -> Cost Centres:\n  1. Category Summary: Consolidated view of all active categories (Departments, Projects, Branches) with net debits/credits.\n  2. Cost Centre Break-up: Deep dive into a single Cost Center (e.g., "Marketing Dept") showing every ledger expense incurred by it.\n  3. Ledger Break-up: Deep dive into a single Ledger (e.g., "Electricity Expense") showing how it was shared among all departments.\n  4. Group Break-up: Analyzes an entire accounting group (e.g., Indirect Expenses) across all cost centers.',
        icon: 'BarChart3',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'card',
        title: '2. Department Salary & Overhead Allocation Workflow',
        content: '• In corporate payroll, a single bank payout of ₹15,00,000 for monthly salaries spans dozens of roles.\n• Step-by-Step Salary Allocation in Payment Voucher (F5):\n  → Dr Salary A/c ₹15,00,000\n  → Cost Category: Departments\n     • Software Engineering (25 Staff): ₹7,50,000\n     • Sales & Business Dev (12 Staff): ₹3,60,000\n     • Customer Support (8 Staff): ₹1,80,000\n     • HR & Talent Acquisition (4 Staff): ₹1,10,000\n     • Executive & Finance (3 Staff): ₹1,00,000\n  → Cr HDFC Bank Current A/c ₹15,00,000\n• Result: Immediate visibility into personnel cost per operational wing.',
        icon: 'Users',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Calculating Department & Project Profitability',
        leftTitle: 'Direct Revenue vs Direct Cost Allocation',
        leftDesc: 'When Cost Centers are applied to both Revenue (Sales/Services) and Expenses:\n• Sales Ledger Dr/Cr can be tagged to "Project SmartCity".\n• Direct Subcontractor & Materials tagged to "Project SmartCity".\n• Tally calculates exact Project Gross Margin = Project Revenue minus Project Costs.',
        rightTitle: 'Overhead Apportionment & Variance',
        rightDesc: '• Indirect corporate costs (Rent, Admin, Utilities) apportioned based on floor area or headcount.\n• Variance Analysis: Comparing budgeted departmental allocations against actual Tally Cost Centre Break-up reports.'
      },
      {
        type: 'tip',
        title: '4. Executive Analysis: Reading the Numbers Behind the Ledgers',
        content: '• High Sales Cost Ratio: If Sales Department consumes 35% of total expenses but generates only 12% revenue growth, acquisition efficiency is failing.\n• Admin Creep: Unchecked stationery, travel, and miscellaneous admin costs can silently erode gross trading profits.\n• Project Burn Rate: Tracking monthly project cost center totals ensures contracts do not exceed fixed client billable milestones.',
        icon: 'TrendingDown',
        color: '#d97706',
        bgColor: 'rgba(217, 119, 6, 0.03)'
      }
    ],
    demonstration: `Generating & Auditing Cost Center Break-Up & Salary Allocation:
1. Record Monthly Payroll: Debit 'Salaries & Allowances' ₹6,00,000 -> Allocate to Engineering (₹3,20,000), Sales (₹1,60,000), Admin (₹1,20,000).
2. Record Monthly Rent: Debit 'Office Rent' ₹1,50,000 -> Allocate based on floor space: Engineering (50% = ₹75,000), Sales (30% = ₹45,000), Admin (20% = ₹30,000).
3. Navigate to GOT -> Display More Reports -> Statements of Accounts -> Cost Centres -> Cost Centre Break-up.
4. Select 'Sales Department': Observe combined totals of Salaries, Rent, Travel, and Telephone allocated specifically to Sales.
5. Press Alt + F1 / Alt + F5 for detailed voucher-level transaction drilldown.
6. Select Ledger Break-up -> 'Office Rent' -> Verify total ₹1,50,000 distributed precisely across the 3 departments.`,
    realWorldExample: `Pinnacle Digital Media runs 3 creative divisions: Performance Marketing, Video Production, and Web Development. Cost center reporting in Tally Prime revealed that Video Production was running a monthly deficit of ₹1,80,000 due to unbilled camera rentals and idle studio crew. They restructured video pricing packages and achieved departmental profitability within 60 days.`,
    aiActivity: `AI Activity: Use AI to interpret cost-center reports.

Copy and paste this prompt into your AI Assistant:
---
"Act as a seasoned Management Consultant and Financial Controller.

Here is the Q1 Departmental Cost Center Summary extracted from Tally Prime for 'Nexus Global Retail Ltd':

Cost Category: Departments
1. Sales & Business Development:
   - Salaries: ₹18,00,000
   - Client Entertainment & Dining: ₹4,20,000
   - Travel & Conveyance: ₹6,50,000
   - Digital Ads & Promotion: ₹12,00,000
   - Total Dept Expense: ₹40,70,000 (Revenue Generated: ₹62,00,000)

2. IT & Infrastructure:
   - Salaries: ₹22,00,000
   - Cloud Servers & SaaS Tools: ₹8,90,000
   - Hardware AMC & Repairs: ₹1,80,000
   - Total Dept Expense: ₹32,70,000

3. Operations & Customer Care:
   - Salaries: ₹11,00,000
   - Telecom & Toll-free Lines: ₹3,10,000
   - Office Supplies & Logistics: ₹2,40,000
   - Total Dept Expense: ₹16,50,000

4. Human Resources & General Admin:
   - Salaries: ₹7,50,000
   - Office Rent & Electricity: ₹15,00,000
   - Recruitment Consultant Fees: ₹5,80,000
   - Pantry & Staff Welfare: ₹3,90,000
   - Total Dept Expense: ₹32,20,000

Company Total Revenue: ₹62,00,000 | Total Operating Expense: ₹1,22,10,000 | Net Operating Loss: -₹60,10,000

Analyze this cost report and deliver:
1. Expense-to-Revenue Diagnosis: Calculate each department's % share of total overheads.
2. Top 3 Red Flags / Cost Leakages identified in the data.
3. Actionable Cost Reduction Plan: Specific line-item expense reduction targets to bring the company to cash flow break-even.
4. Tally Prime Cost Control Mechanisms: How to implement Cost Center Budgets & variance tracking in Tally."
---`,
    handsOnTask: "Create company 'Nexus Global Services', configure Department Cost Centers, record 4 multi-department payment vouchers for Salary, Rent, Electricity, and Travel, and analyze the resulting breakdown in Cost Centre Break-up and Ledger Break-up reports.",
    assignment: `Assignment 19: Comprehensive Cost Center Audit & Department P&L
1. Create Company 'Quantum Diagnostic Healthcare'.
2. Configure Cost Category 'Hospital Wings':
   • 'Radiology & Imaging', 'Pathology Lab', 'Outpatient Consultation (OPD)', 'Emergency & ICU'.
3. Create expense ledgers: Medical Consumables, Machine Maintenance AMC, Doctor Honorariums, Nursing Staff Salary, Sterilization & Utilities.
4. Record 8 transactional entries with detailed wing-wise allocations.
5. Record Revenue receipts allocated to respective hospital wings.
6. Generate:
   • Cost Centre Category Summary
   • Cost Centre Break-up for Pathology Lab & Radiology
   • Comparative Departmental Operating Profitability statement.
7. Run the AI Report Interpretation prompt with your numbers and submit the final diagnostic memo.`,
    quiz: [
      {
        q: "Which Tally Prime report displays all the different expense ledgers charged against a single specific Cost Center (e.g., Marketing Dept)?",
        opts: ["Cost Centre Break-up (Display More Reports -> Statements of Accounts -> Cost Centres -> Cost Centre Break-up)", "Balance Sheet", "Day Book", "Cheque Register"],
        ans: 0,
        exp: "Cost Centre Break-up shows the detailed list of every expense ledger and amount charged to that specific cost center."
      },
      {
        q: "Which Tally Prime report shows how a single specific ledger (e.g. Office Electricity) was shared among all departments?",
        opts: ["Ledger Break-up under Cost Centres reports", "Trial Balance", "Cash Flow", "Stock Summary"],
        ans: 0,
        exp: "Ledger Break-up isolates one general ledger account and lists the proportions allocated to each cost center."
      },
      {
        q: "When allocating a monthly Salary Payment of ₹10,00,000 across 4 departments in a single F5 voucher, how does Tally update the General Ledger Balance Sheet?",
        opts: ["It debits Salary Expense once for ₹10,00,000 and credits Bank for ₹10,00,000, while storing departmental splits in the cost sub-ledger", "It creates 4 separate bank accounts", "It changes the company capital", "It delays the payment by 30 days"],
        ans: 0,
        exp: "The General Ledger maintains standard accounting integrity (1 debit, 1 credit) while the sub-ledger tracks granular cost center distributions."
      },
      {
        q: "If management discovers through Cost Center analysis that a specific client project has consumed ₹4,00,000 in expenses but was only billed ₹3,50,000, what managerial conclusion is drawn?",
        opts: ["The project is running at an operational loss of ₹50,000 and requires scope revision, price escalation, or cost control", "The project is highly profitable", "Tally has a calculation error", "GST should be refunded"],
        ans: 0,
        exp: "Cost center project analysis highlights unprofitable contracts where costs exceed agreed billing milestones."
      },
      {
        q: "What key advantage does the Category Summary report provide to executive leadership during monthly financial reviews?",
        opts: ["A consolidated side-by-side comparison of total expenditure and revenue across all organizational divisions in one view", "It prints blank invoices", "It hides losses from the auditor", "It converts currency to gold"],
        ans: 0,
        exp: "Category Summary provides a consolidated high-level overview of expenditure across all departments and projects."
      }
    ],
    reflection: [
      "I can navigate and interpret Category Summary, Cost Centre Break-up, and Ledger Break-up reports.",
      "I can execute multi-department salary and overhead allocations.",
      "I can compute project and departmental profitability in Tally Prime.",
      "I can use AI to identify cost leakages and formulate executive cost-reduction plans."
    ]
  },
  day20: {
    title: "Day 22 — 🟦 Mini Project 6: Business Cost & Pricing Simulation",
    objectives: [
      "Synthesize all concepts of Multi-Level Pricing, Price Levels, Cost Centers, and Cost Categories into an end-to-end enterprise simulation.",
      "Build a complete multi-tier commercial distribution business with multiple customer categories (Retail, Wholesale, Dealer).",
      "Configure department-wise and project-wise Cost Centers for expense and salary management.",
      "Execute complete procurement, pricing list enforcement, departmental expense allocation, and multi-tier sales cycles.",
      "Solve the AI Business Challenge: Determine cost drivers, top revenue customer segments, and cost-reduction opportunities."
    ],
    explanation: `Mini Project 6 is a comprehensive capstone simulation integrating Pricing & Cost Management. Students configure an enterprise trading and service distribution company with multi-tiered customer pricing (Retail, Wholesale, Dealer) alongside multi-department Cost Centers (Sales, IT, HR, Operations). Using Tally reports and AI diagnostics, students audit channel profitability and operational cost drivers.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Mini Project 6 Overview: Nexus Enterprises',
        content: '• Business Name: Nexus Enterprises (Electronics & Tech Distributor)\n• Operational Scope:\n  1. Multi-Level Pricing: Sells Smart Home Automation Hardware across 3 tiers (Retail, Wholesale, Authorized Dealer) with volume slabs.\n  2. Multi-Department Cost Management: Operates 4 internal departments (Sales & Marketing, Technical Support, Warehouse & Logistics, Administration).\n  3. Client Projects: Implements custom smart-office automation projects (Project MetroTech, Project GrandResort).',
        icon: 'Briefcase',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'card',
        title: '2. Master Architecture & Setup Requirements',
        content: '• Inventory & Price Lists:\n  → Items: Smart Hub Controller (Cost ₹3,500), Smart Door Lock (Cost ₹4,200), WiFi Smart Switch 4-Gang (Cost ₹650).\n  → Price Levels: Retail, Wholesale, Dealer with defined quantity discount slabs.\n• Cost Categories & Centers:\n  → Category 1: "Departments" -> Sales & Mktg, Tech Support, Logistics, Admin.\n  → Category 2: "Automation Projects" -> Project MetroTech, Project GrandResort.\n• Customer Ledgers Tagged with Price Levels:\n  → Retail: Walk-in Cash Customers.\n  → Wholesale: Urban Smart Homes, Apex Living Spaces.\n  → Dealer: National InfraDistributors Ltd.',
        icon: 'Layers',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Project Transaction Blueprint',
        leftTitle: 'Part A: Inventory & Sales Cycle',
        leftDesc: '1. Purchase initial inventory of 300 units each from "Global IoT Technologies".\n2. Configure multi-tier Price Lists.\n3. Record Retail Cash sales at full retail rates.\n4. Record Wholesale orders with volume discounts.\n5. Record Dealer bulk shipments (100+ units) with contractual slab discounts.',
        rightTitle: 'Part B: Department Expense & Project Cycle',
        rightDesc: '1. Disburse monthly Salaries (₹4,50,000) allocated across the 4 departments.\n2. Pay Office Rent (₹1,20,000) and Marketing Campaigns (₹1,80,000) allocated to respective cost centers.\n3. Pay Direct Site Expenses (wiring, labor ₹95,000) allocated to Project MetroTech.\n4. Record Service Revenue ₹3,50,000 credited to Project MetroTech.'
      },
      {
        type: 'challenge',
        title: '4. AI Executive Challenge Objectives',
        content: '• Challenge 1: Which department costs the most to operate, and what percentage of total monthly overhead does it represent?\n• Challenge 2: Which customer category (Retail vs Wholesale vs Dealer) generates better revenue and gross profit contribution?\n• Challenge 3: Where can operational costs potentially be reduced to expand net profit margins without hurting customer fulfillment?',
        icon: 'HelpCircle',
        color: '#d97706',
        bgColor: 'rgba(217, 119, 6, 0.03)'
      }
    ],
    demonstration: `Mini Project 6 Execution Walkthrough:
1. Company Creation: Create 'Nexus Enterprises' -> F11: Enable Multiple Price Levels = Yes, Enable Cost Centers = Yes, Use Discount Column in Invoices = Yes.
2. Create Master Structures: Cost Categories (Departments, Projects), Cost Centers, Stock Items, and Price Levels (Retail, Wholesale, Dealer).
3. Formulate Price Lists for Smart Hub, Door Lock, and Smart Switches across all 3 levels.
4. Procurement: Purchase stock from 'Global IoT Technologies' (Cr ₹25,00,000).
5. Sales Execution: Bill Retail, Wholesale, and Dealer customers; verify automatic rate & discount selection in F8.
6. Expense Execution: Record multi-department Salary, Rent, Advertising, and Project site payments.
7. Audit & Reporting: Extract Profit & Loss Account, Stock Summary, Category Summary, and Cost Centre Break-up.
8. Run the AI Executive Challenge to produce strategic business insights.`,
    realWorldExample: `Nexus Enterprises scaled from a single store to a regional distribution powerhouse handling ₹80 Lakhs in monthly turnover. By integrating Price Level automation with granular Departmental Cost Centers in Tally Prime, the management team achieved 100% pricing accuracy across 45 wholesale dealers while monitoring exact departmental overheads, identifying ₹1,40,000 in redundant logistics expenses and expanding net profit margins by 6.4%.`,
    aiActivity: `AI Challenge: Determine (1) Which department costs the most? (2) Which customer category generates better revenue? (3) Where can costs potentially be reduced?

Copy and paste this prompt into your AI Assistant:
---
"Act as a Managing Director and Chief Financial Analyst reviewing the completed Mini Project 6 simulation for 'Nexus Enterprises'.

Using your recorded Tally Prime transaction dataset:
1. Pricing & Revenue Breakdown:
   - Retail Sales: ₹3,85,000 (Gross Margin: 48%)
   - Wholesale Sales: ₹14,20,000 (Gross Margin: 24%)
   - Dealer Sales: ₹38,50,000 (Gross Margin: 13.5%)
   - Project Service Revenue: ₹3,50,000 (Project Direct Margin: 62%)

2. Departmental Operating Overheads (Tally Cost Centre Summary):
   - Sales & Marketing Dept: ₹3,20,000 (Salaries ₹1,40,000, Ads ₹1,80,000)
   - Logistics & Warehouse: ₹2,10,000 (Salaries ₹90,000, Freight & Packing ₹1,20,000)
   - Technical Support: ₹1,50,000 (Salaries ₹1,20,000, Tools ₹30,000)
   - General Administration: ₹1,90,000 (Salaries ₹1,00,000, Office Rent ₹90,000)
   - Total Operating Overheads: ₹8,70,000

Conduct the AI Challenge Audit and answer with quantitative precision:
1. Question 1 — Department Cost Analysis: Which department costs the most? What is its percentage share of total overheads, and is this expenditure justified relative to business growth?
2. Question 2 — Customer Category Revenue Contribution: Which customer category generates better overall revenue and absolute gross profit in Rupees? Compare the volume-driven Dealer tier against the high-margin Retail tier.
3. Question 3 — Cost Optimization Opportunities: Identify exactly where costs can potentially be reduced across marketing, logistics, and admin without degrading service quality. Provide 3 specific managerial action steps."
---`,
    handsOnTask: "Create company 'Nexus Enterprises' with full GST, Multi-Price Levels, and Cost Centers. Configure price lists, record inventory purchases, bill 3 customer tiers, allocate multi-department salary and rent expenses, and extract financial reports to complete the AI challenge.",
    assignment: `Mini Project 6: Business Cost & Pricing Comprehensive Deliverables

Part 1: Master Setup & Documentation
1. Detailed screenshot/document of F11 Company Features showing Multiple Price Levels and Cost Centers enabled.
2. Master Chart showing Price Lists configured for all 3 items across Retail, Wholesale, and Dealer tiers.
3. Master Chart of Cost Categories and Cost Centers created.

Part 2: Transaction Execution
1. 1 Purchase Voucher for inventory stock procurement.
2. 3 Sales Vouchers across Retail, Wholesale, and Dealer customers verifying automated rate & slab discount calculations.
3. 2 Expense Payment Vouchers with multi-department cost center allocations.
4. 1 Project site expense voucher and 1 Project service sales voucher.

Part 3: Financial & Managerial Deliverables
1. Profit & Loss Account showing Gross Profit and Net Operating Profit.
2. Stock Summary showing closing stock quantities and inventory valuation.
3. Cost Centre Category Summary showing total departmental expenses.
4. Completed AI Challenge Report answering: (1) Highest costing department, (2) Top revenue generating customer category, (3) Key cost reduction recommendations.`,
    quiz: [
      {
        q: "In Mini Project 6, what is the key strategic benefit of combining Multi-Level Pricing with Cost Center tracking in Tally Prime?",
        opts: ["It provides total visibility into both revenue generation by customer channel and expense consumption by operational department", "It eliminates the need to pay suppliers", "It automatically generates bank loans", "It converts goods into fixed assets"],
        ans: 0,
        exp: "Combining tiered pricing with cost center analysis gives management 360-degree control over channel margins and departmental burn rates."
      },
      {
        q: "When analyzing customer category contribution for Nexus Enterprises, why does the Dealer category generate the highest gross profit in Rupees despite having the lowest gross margin % (13.5%)?",
        opts: ["Because the massive sales volume (₹38,50,000) generates ₹5,19,750 in gross profit, far surpassing retail's small total volume", "Because dealers pay cash only", "Because Tally gives free bonus profit", "Because dealers do not receive invoices"],
        ans: 0,
        exp: "Volume multiplication: A lower percentage margin on large turnover generates substantially higher absolute rupee gross profit."
      },
      {
        q: "In the Cost Centre Category Summary, if Sales & Marketing accounts for 36.8% (₹3,20,000) of total company overheads, what metric should management evaluate to determine if this cost is justified?",
        opts: ["Customer Acquisition Cost (CAC) and Revenue Growth generated by marketing campaigns relative to ad spend", "The color of the sales brochures", "The number of bank cheques printed", "The price of office furniture"],
        ans: 0,
        exp: "Marketing spend is evaluated through return on ad spend (ROAS) and customer acquisition cost against revenue generated."
      },
      {
        q: "What role does the 'Cost Centre Break-up' report play when investigating where logistics expenses can be reduced for Nexus Enterprises?",
        opts: ["It itemizes exact freight, courier, packing, and warehouse salary components to identify specific cost leakages", "It recalculates tax rates", "It hides expenses from the bank", "It deletes duplicate stock items"],
        ans: 0,
        exp: "Cost Centre Break-up isolates the logistics department, displaying every individual expense ledger charged to it."
      },
      {
        q: "When recording site expenses for 'Project MetroTech', why is allocating expenses to a Project Cost Center critical before final customer invoicing?",
        opts: ["To accurately calculate project-level direct margin and verify whether billing milestones cover all site execution costs", "To cancel the contract", "To avoid paying site technicians", "To change the project location"],
        ans: 0,
        exp: "Project cost allocation ensures direct material and labor expenses are matched against project revenue to measure contract profitability."
      }
    ],
    reflection: [
      "I have mastered Multi-Level Pricing across Retail, Wholesale, and Dealer customer tiers.",
      "I can design and implement complex multi-department and project Cost Center architectures.",
      "I can execute complete end-to-end commercial trading and expense allocation cycles in Tally Prime.",
      "I can solve executive business challenges: auditing departmental costs, channel profitability, and cost-reduction opportunities."
    ]
  },
  day21: {
    title: "Day 23 — GST Fundamentals: CGST, SGST, IGST, UTGST & HSN/SAC",
    objectives: [
      "Understand the constitutional and economic foundation of Goods and Services Tax (GST) in India.",
      "Differentiate between Intra-State supply (CGST + SGST/UTGST) and Inter-State supply (IGST).",
      "Understand the role of HSN (Harmonized System of Nomenclature) and SAC (Services Accounting Code).",
      "Learn the 5 standard GST tax slabs (0%, 5%, 12%, 18%, 28%) and the concept of Input Tax Credit (ITC).",
      "Use AI to explain GST mechanics and classify real-world business transactions into exact tax buckets."
    ],
    explanation: `Goods and Services Tax (GST) is India’s unified "One Nation, One Tax" indirect tax on goods (HSN) and services (SAC). Same-state sales split 50:50 into CGST + SGST (or CGST + UTGST), while cross-state sales charge 100% IGST.`,
    explanationSections: [
      {
        type: 'tally_path_cards',
        title: '1. What is GST? (Goods & Services Tax)',
        color: '#059669',
        summary: 'GST (launched 1 July 2017) is India’s single indirect tax ("One Nation, One Tax") levied on the supply of goods and services from manufacturer to final customer.',
        cards: [
          {
            heading: 'Why GST Replaced Old Taxes',
            path: 'Old: VAT + Excise + Service Tax + CST  →  Now: GST',
            desc: 'Before 2017, businesses paid multiple cascading taxes ("tax on tax"). GST merged 17+ indirect taxes into one transparent digital system.',
            accent: '#059669'
          },
          {
            heading: 'Destination-Based Tax',
            path: 'Tax Goes to Consumption State',
            desc: 'GST is collected by the state where the goods/services are finally used — not just where they were made.',
            accent: '#2563eb'
          },
          {
            heading: 'GSTIN (15-Digit ID)',
            path: 'Example: 33AAACA1234A1Z5',
            desc: 'Every GST-registered business gets a 15-character GSTIN (first 2 digits = State Code, e.g. 33 = Tamil Nadu; next 10 = PAN).',
            accent: '#7c3aed'
          }
        ]
      },
      {
        type: 'tally_table',
        title: '2. Who Needs GST Registration? (Eligibility Rules)',
        path: 'GST Registration Threshold & Mandatory Cases',
        subtitle: 'Businesses exceeding turnover limits or doing cross-state / online sales must register for GST:',
        color: '#2563eb',
        headers: ['Business Type', 'Annual Turnover Limit', 'Status', 'Real Business Example'],
        rows: [
          ['Goods Sellers (Same State)', 'Above ₹40 Lakhs (₹20L Special States)', 'Mandatory ✅', 'Computer Showroom, Electronics Trader'],
          ['Service Providers', 'Above ₹20 Lakhs (₹10L Special States)', 'Mandatory ✅', 'IT Repair, Coaching Center, Software Firm'],
          ['Inter-State Suppliers', 'Any Turnover (Even ₹1 Sale)', 'Mandatory ✅', 'Selling from Tamil Nadu to Karnataka'],
          ['E-Commerce / Online Sellers', 'Any Turnover', 'Mandatory ✅', 'Selling via Amazon, Flipkart, Own Portal'],
          ['Small Shops Below Limit', 'Below ₹40L / ₹20L', 'Optional (Voluntary)', 'Can register voluntarily to give GST Bills & claim ITC']
        ]
      },
      {
        type: 'tally_path_cards',
        title: '3. Types of GST (CGST, SGST, IGST, UTGST & GST Cess)',
        color: '#7c3aed',
        summary: 'India uses 4 main GST tax heads plus GST Compensation Cess on specific luxury and demerit goods:',
        cards: [
          {
            heading: 'CGST (Central GST)',
            path: '50% Share → Central Govt',
            desc: 'Charged on Intra-State (Same-State) sales alongside SGST. For 18% GST on ₹10,000, CGST is 9% = ₹900.',
            accent: '#2563eb'
          },
          {
            heading: 'SGST (State GST)',
            path: '50% Share → State Govt',
            desc: 'Charged with CGST on Intra-State sales (e.g. Chennai → Madurai). For 18% GST on ₹10,000, SGST is 9% = ₹900.',
            accent: '#059669'
          },
          {
            heading: 'IGST (Integrated GST)',
            path: '100% → Inter-State & Imports',
            desc: 'Charged when Seller and Buyer are in different states (e.g. Chennai TN → Bengaluru KA). Full 18% = ₹1,800 IGST.',
            accent: '#f59e0b'
          },
          {
            heading: 'UTGST (Union Territory GST)',
            path: '50% Share → Union Territory',
            desc: 'Replaces SGST inside UTs without legislature (Chandigarh, Ladakh, Andaman). Paired 50:50 with CGST.',
            accent: '#7c3aed'
          },
          {
            heading: 'GST Cess (Compensation Cess)',
            path: 'Extra Tax Over 28% GST',
            desc: 'Extra tax charged on luxury & demerit goods (SUVs/Cars, Aerated Drinks, Coal, Tobacco) — e.g. 28% GST + 15% Cess. In Tally, created under Duties & Taxes → GST → Cess.',
            accent: '#dc2626'
          }
        ]
      },
      {
        type: 'tally_table',
        title: '4. Input GST vs Output GST vs Input Tax Credit (ITC)',
        path: 'Formula: Net GST Payable = Output GST Collected − Input GST Paid (ITC)',
        subtitle: 'Understand the 3 key GST ledger terms before entering bills in Tally Prime:',
        color: '#f59e0b',
        headers: ['Term', 'When It Happens', 'Accounting Nature', 'Shop Example (18% GST)'],
        rows: [
          ['Input GST', 'When you BUY goods or services for business', 'Asset / Tax Credit (Duties & Taxes)', 'Bought Laptop ₹30,000 → Paid ₹5,400 Input GST to supplier'],
          ['Output GST', 'When you SELL goods or services to customer', 'Liability Payable (Duties & Taxes)', 'Sold Laptop ₹40,000 → Collected ₹7,200 Output GST from buyer'],
          ['Input Tax Credit (ITC)', 'Claiming back Input GST against Output GST', 'Reduces cash tax payable', '₹7,200 Output − ₹5,400 Input ITC = Pay only ₹1,800 to Govt!']
        ]
      },
      {
        type: 'practical_sums',
        title: '5. Worked ITC Examples (No Double Tax!)',
        subtitle: 'Walk through 3 real-world ITC scenarios step-by-step before using the interactive calculator:',
        color: '#059669',
        sums: [
          {
            title: 'Example 1: Simple Buy & Sell Shop Scenario',
            problem: 'Alpha Fly Computer Education buys a Laptop for ₹30,000 (+18% GST) and sells it to a customer for ₹40,000 (+18% GST). How much GST goes to the Government?',
            steps: [
              'Step 1 (Input GST paid on Buy): 18% of ₹30,000 = ₹5,400 (already paid to supplier).',
              'Step 2 (Output GST collected on Sell): 18% of ₹40,000 = ₹7,200 (collected from customer).',
              'Step 3 (Net GST Payable = Output − Input ITC): ₹7,200 − ₹5,400 = ₹1,800.'
            ],
            answer: 'Pay only ₹1,800 to Govt (which is exact 18% tax on the ₹10,000 profit margin!)'
          },
          {
            title: 'Example 2: 3-Stage Supply Chain (Manufacturer → Dealer → Customer)',
            problem: 'Manufacturer sells TV parts to Dealer for ₹20,000 (+18% GST). Dealer adds value and sells TV to Customer for ₹30,000 (+18% GST). Show total tax Govt collects.',
            steps: [
              'Stage 1 (Manufacturer): Collects 18% on ₹20,000 = ₹3,600 → Deposits ₹3,600 to Govt.',
              'Stage 2 (Dealer): Collects 18% on ₹30,000 = ₹5,400 Output GST, subtracts ₹3,600 Input ITC → Deposits ₹1,800 to Govt.',
              'Total Received by Govt: ₹3,600 + ₹1,800 = ₹5,400 (exact 18% of final ₹30,000 price — ZERO tax on tax!).'
            ],
            answer: 'Total Tax in Chain = ₹5,400 (Customer bears ₹5,400 once, never double-taxed ✅)'
          },
          {
            title: 'Example 3: What if Input ITC > Output GST? (Unsold Stock)',
            problem: 'In April, a shop buys bulk stock paying ₹9,000 Input GST, but only sells a few items collecting ₹5,400 Output GST. How much cash GST is paid in April?',
            steps: [
              'Step 1: Output GST (₹5,400) − Input ITC (₹9,000) = −₹3,600.',
              'Step 2: Since Input Credit is higher, cash payable in April is ₹0!'
            ],
            answer: 'Cash Payable = ₹0 | Remaining ₹3,600 ITC carries forward to reduce May GST!'
          }
        ]
      },
      {
        type: 'tally_table',
        title: '6. 5 GST Tax Slabs & 50:50 Split Reference',
        path: 'Standard Indian GST Slabs (CBIC)',
        subtitle: 'Check how each GST slab divides between Intra-State (CGST + SGST) and Inter-State (IGST) on a ₹10,000 item:',
        color: '#2563eb',
        headers: ['GST Slab', 'CGST + SGST (Same State)', 'IGST (Other State)', 'Common Business Examples', 'Tax on ₹10,000'],
        rows: [
          ['0% (Exempt)', '0% + 0%', '0%', 'Fresh Milk, Grains, Healthcare, Books', '₹0'],
          ['5% (Essential)', '2.5% + 2.5%', '5%', 'Tea/Coffee, Sugar, Economy Transport, Solar', '₹500'],
          ['12% (Standard Low)', '6% + 6%', '12%', 'Processed Food, Medical Equipment', '₹1,200'],
          ['18% (Standard IT)', '9% + 9%', '18%', 'Laptops, Monitors, Software, Repair Services', '₹1,800'],
          ['28% (Luxury)', '14% + 14%', '28%', 'Air Conditioners, Cars, Luxury Appliances', '₹2,800']
        ]
      },
      {
        type: 'comparison',
        title: '7. HSN Code (Goods) vs SAC Code (Services)',
        leftTitle: 'HSN — Physical Goods & Stock',
        leftDesc: '• Harmonized System of Nomenclature (8-digit international code).\n• Turnover > ₹5 Cr → Mandatory 6-digit HSN.\n• Turnover ≤ ₹5 Cr → 4-digit HSN on B2B bills.\n• Examples: 8471 (Laptops/PCs), 8528 (Monitors & TVs).',
        rightTitle: 'SAC — Intangible Services',
        rightDesc: '• Services Accounting Code (6-digit CBIC code).\n• Always begins with prefix "99".\n• Examples: 9983 (IT & Software Services), 9965 (Freight), 9972 (Rent).\n• Mandatory on all service invoices in Tally.',
        icon: 'RefreshCw',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'gst_interactive_lab',
        title: '8. Live GST & Input Tax Credit (ITC) Calculator Sandbox',
        subtitle: 'Test any Taxable Value, State Route, and GST Slab — or compare Buy vs Sell ITC live below:'
      }
    ],
    gstFormsSections: [
      {
        type: 'tally_table',
        title: '1. Concept of Taxable Supply & Its 5 Types under GST',
        path: 'Taxable vs Nil-Rated vs Exempt vs Zero-Rated vs Non-GST',
        subtitle: 'Not every product or service is taxed the same way in Tally Prime. Knowing these 5 supply types prevents billing and ITC mistakes:',
        color: '#2563eb',
        headers: ['Supply Type', 'GST Charged?', 'ITC Allowed?', 'Meaning', 'Real Examples'],
        rows: [
          ['1. Taxable Supply', 'Yes (5% / 12% / 18% / 28%)', 'Yes ✅', 'Standard goods & services liable to GST.', 'Laptops, Printers, Monitors, Software Services'],
          ['2. Nil-Rated Supply', '0% Rate in Tariff', 'No ❌', 'Goods taxable at 0% GST rate under GST law.', 'Fresh Milk, Salt, Grains, Unpacked Rice/Wheat'],
          ['3. Exempt Supply', 'No (Govt Notification)', 'No ❌', 'Supplies specifically exempted by Govt notice.', 'School Education, Healthcare, Public Library'],
          ['4. Zero-Rated Supply', '0% on Export / SEZ', 'Yes ✅ (Refund)', 'Exports outside India or supplies to SEZ units.', 'Exporting Software to USA or Laptop to SEZ'],
          ['5. Non-GST Supply', 'Outside GST Act', 'No ❌', 'Items still taxed under old State VAT / Excise.', 'Petrol, Diesel, Alcohol, Natural Gas, Electricity']
        ]
      },
      {
        type: 'comparison',
        title: '2. Bundled Taxable Supplies: Composite vs Mixed Supply',
        leftTitle: 'Composite Supply (Natural Bundle → Principal Rate)',
        leftDesc: '• Items naturally sold together in daily business (cannot separate easily).\n• Entire bill takes the GST rate of the MAIN (Principal) item.\n• Example: Selling Laptop (18% GST) + Laptop Bag + Charger together as a single pack → Whole bundle taxed at 18%!',
        rightTitle: 'Mixed Supply (Artificial Gift Combo → Highest Rate)',
        rightDesc: '• Unrelated items packed together for one combined price.\n• Entire combo takes the HIGHEST GST rate among the items.\n• Example: Gift hamper with Diary (12%), Pen (18%), and Chocolate/Aerated Drink (28%) → Entire combo taxed at 28%!',
        icon: 'Briefcase',
        color: '#7c3aed',
        bgColor: 'rgba(124, 58, 237, 0.03)'
      },
      {
        type: 'gstin_anatomy',
        title: '3. GST Registration & 15-Digit GSTIN Structure (Interactive Explorer)',
        subtitle: 'Click or type any 15-character GSTIN below to decode its State Code, Business PAN, Entity Number, and Checksum Digit:'
      },
      {
        type: 'tally_table',
        title: '4. Complete GST Return Forms Guide (GSTR-1 to GSTR-11 & CMP-08)',
        path: 'GST Portal Forms & Purpose (எதற்காகப் பயன்படும்?)',
        subtitle: 'Complete reference of all 14 GST Return & Payment forms used across Regular, Composition, E-Commerce, TDS, and Annual compliance:',
        color: '#f59e0b',
        headers: ['Form', 'Purpose (எதற்காகப் பயன்படும்?)', 'Who Files It?', 'Frequency / Due Date'],
        rows: [
          ['GSTR-1', 'Sales Details (விற்பனை விவரம்)', 'Regular Registered Taxpayers', 'Monthly (11th) / Quarterly (13th)'],
          ['GSTR-2A', 'Purchase Details – Auto-drafted (கொள்முதல் விவரம் - தானாக)', 'Regular Taxpayers (Read-Only Live)', 'Dynamic / Auto-updated continuously'],
          ['GSTR-2B', 'ITC Details – Auto-drafted (உள்ளீட்டு வரி வரவு விவரம்)', 'Regular Taxpayers (Read-Only ITC)', 'Monthly Static Statement (14th)'],
          ['GSTR-3B', 'GST Summary & Tax Payment (GST சுருக்கம் & வரி செலுத்துதல்)', 'Regular Registered Taxpayers', 'Monthly (20th) / QRMP (22nd or 24th)'],
          ['GSTR-4', 'Composition Taxpayer Annual Return (கலவை வரி ஆண்டு கணக்கு)', 'Composition Scheme Dealers', 'Annually (30th April)'],
          ['CMP-08', 'Composition Taxpayer Tax Payment Statement (வரி கட்டும் அறிக்கை)', 'Composition Scheme Dealers', 'Quarterly (18th of next month)'],
          ['GSTR-5', 'Non-Resident Taxpayer (வெளிநாட்டு வரி செலுத்துவோர்)', 'Non-Resident Foreign Taxable Persons', 'Monthly (13th / within 7 days of validity)'],
          ['GSTR-6', 'Input Service Distributor - ISD (உள்ளீட்டு சேவை விநியோகஸ்தர்)', 'ISD Head Offices distributing ITC', 'Monthly (13th of next month)'],
          ['GSTR-7', 'GST TDS Deductors (GST TDS பிடித்தம் செய்வோர்)', 'Govt Departments / PSUs deducting TDS', 'Monthly (10th of next month)'],
          ['GSTR-8', 'E-commerce Operators (மின்-வணிக தளங்கள் - TCS)', 'Online Marketplaces (Amazon, Flipkart)', 'Monthly (10th of next month)'],
          ['GSTR-9', 'Annual GST Return (ஆண்டு GST கணக்கு)', 'Regular Taxpayers (Turnover > ₹2 Cr)', 'Annually (31st December)'],
          ['GSTR-9C', 'Reconciliation Statement (கணக்கு ஒப்பீட்டு அறிக்கை)', 'Taxpayers with Turnover > ₹5 Crore', 'Annually (31st December)'],
          ['GSTR-10', 'Final Return (இறுதி கணக்கு)', 'Businesses cancelling/surrendering GSTIN', 'Once (Within 3 months of cancellation)'],
          ['GSTR-11', 'UIN Holders (UIN வைத்திருப்போர்)', 'Foreign Embassies / UN Bodies (Tax Refund)', 'Monthly / Quarterly (28th)']
        ]
      },
      {
        type: 'tally_gst_reports_menu',
        title: '5. Tally Prime Menu: Statutory Reports → GST Reports',
        path: 'Gateway of Tally > Display More Reports (D) > Statutory Reports (O) > GST Reports (G)',
        subtitle: 'Click any option in this Tally Prime GST Reports screen (or check its blue shortcut letter) to see what it shows and when to use it:',
        defaultSelected: 'gstr_3b',
        menuGroups: [
          {
            heading: 'GST RETURNS / COMPUTATIONS',
            items: [
              { id: 'track', prefix: 'T', keyChar: 'R', suffix: 'ack GST Return Activities', path: 'D → O → G → R', summary: 'One dashboard tracking all pending/signed/exported returns, uncertain transactions needing HSN or GSTIN fixes, and filing status.' },
              { id: 'gstr_1', prefix: 'GSTR-', keyChar: '1', suffix: '', path: 'D → O → G → 1', summary: 'Shows all Sales Bills (B2B, B2C Large/Small, Credit/Debit Notes, HSN Summary) ready to export as JSON for monthly GSTR-1 upload.' },
              { id: 'gstr_3b', prefix: 'GSTR-', keyChar: '3', suffix: 'B', path: 'D → O → G → 3', summary: 'Computes Total Output GST minus Eligible Input Tax Credit (ITC) and shows your Net Cash Tax Payable to Government via Challan.' },
              { id: 'annual', prefix: '', keyChar: 'A', suffix: 'nnual Computation', path: 'D → O → G → A', summary: 'Full-year summary of outward supplies, inward ITC, HSN summary, and tax paid across 12 months for preparing GSTR-9 Annual Return.' }
            ]
          },
          {
            heading: 'RECONCILIATION REPORTS',
            items: [
              { id: 'gstr1_rec', prefix: '', keyChar: 'G', suffix: 'STR-1 Reconciliation', path: 'D → O → G → G', summary: 'Matches your Tally Sales Register against the GST Portal GSTR-1 to catch missing, mismatched, or cancelled invoices.' },
              { id: 'gstr2a_rec', prefix: 'GSTR-', keyChar: '2', suffix: 'A Reconciliation', path: 'D → O → G → 2', summary: 'Imports supplier-uploaded purchase JSON (GSTR-2A) and highlights bills missing in Tally or where supplier did not upload.' },
              { id: 'gstr2b_rec', prefix: 'GSTR-', keyChar: 'B', suffix: '', displayParts: ['GSTR-2', 'B', ' Reconciliation'], path: 'D → O → G → B', summary: 'Reconciles your Purchase Vouchers with the static monthly GSTR-2B ITC statement before claiming ITC in GSTR-3B.' },
              { id: 'challan_rec', prefix: '', keyChar: 'C', suffix: 'hallan Reconciliation', path: 'D → O → G → C', summary: 'Tracks GST tax payment challans (PMT-06 / CPIN) and verifies bank payment dates against portal tax ledgers.' }
            ]
          },
          {
            heading: 'SYSTEM, UTILITIES & OTHER REPORTS',
            items: [
              { id: 'ims', prefix: 'Invoice ', keyChar: 'M', suffix: 'anagement System (IMS)', path: 'D → O → G → M', summary: 'Allows you to Accept, Reject, or keep Pending supplier invoices synced from the GST Portal Invoice Management System.' },
              { id: 'utilities', prefix: 'GST ', keyChar: 'U', suffix: 'tilities', path: 'D → O → G → U', summary: 'Verify party GSTIN/HSN validity online, update HSN/Rate details, and access e-Way Bill / e-Invoice portal utilities.' },
              { id: 'other', prefix: '', keyChar: 'O', suffix: 'ther Reports', path: 'D → O → G → O', summary: 'Opens GST Rate Setup, e-Way Bill Register, e-Invoice Register, and CMP-08 (Composition) / GSTR-4 reports.' }
            ]
          }
        ]
      },
      {
        type: 'practical_sums',
        title: '6. Worked Sums: Taxable Type, GSTR-1 & GSTR-3B Calculation',
        subtitle: 'See how real monthly sales and purchases flow from GSTR-1 and GSTR-2B into GSTR-3B Tax Payment:',
        color: '#059669',
        sums: [
          {
            title: 'Sum 1: Prepare Monthly GSTR-1 Total vs Exempt Sales',
            problem: 'In April, Alpha Fly Traders sold: Laptops (18% Taxable) ₹2,00,000, Fresh Milk/Books (Exempt/Nil) ₹15,000, and Exported Software (Zero-Rated) ₹50,000. Find GSTR-1 Output GST.',
            steps: [
              'Taxable Supply ₹2,00,000 @ 18% GST = ₹36,000 Output GST.',
              'Exempt/Nil Supply ₹15,000 → ₹0 GST (reported separately in GSTR-1 Exempt table).',
              'Zero-Rated Export ₹50,000 → ₹0 tax charged (reported in Export table; ITC eligible).'
            ],
            answer: 'GSTR-1 Total Outward Turnover = ₹2,65,000 | Output Tax Liability = ₹36,000'
          },
          {
            title: 'Sum 2: Compute GSTR-3B Net Cash Payable Using GSTR-2B ITC',
            problem: 'From Sum 1, GSTR-1 Output GST is ₹36,000. Your GSTR-2B auto-drafted statement shows ₹24,500 eligible Input Tax Credit from suppliers (plus ₹2,000 non-GST diesel bill). Find GSTR-3B Cash Payable.',
            steps: [
              'Output Tax (from GSTR-1) = ₹36,000.',
              'Eligible ITC (from GSTR-2B) = ₹24,500 (Non-GST Diesel ₹2,000 is NOT eligible for GST ITC!).',
              'GSTR-3B Net Cash Payable = ₹36,000 − ₹24,500 = ₹11,500.'
            ],
            answer: 'Deposit ₹11,500 Net GST Cash Challan while filing GSTR-3B (by 20th May) ✅'
          }
        ]
      }
    ],
    interactiveSums: [
      {
        id: 'gst_sum_1',
        badge: 'Intra-State • 18%',
        title: 'Chennai → Madurai Laptop Sale',
        problem: 'Alpha Fly Traders (Chennai, TN) sells 1 Laptop to a college in Madurai (Tamil Nadu) for ₹40,000 + 18% GST.',
        choiceLabel: '1. Pick Applicable GST Routing',
        options: ['CGST + SGST', 'IGST', 'CGST + UTGST'],
        correctOption: 'CGST + SGST',
        fields: [
          { key: 'tax1', label: 'CGST (9%) ₹', answer: 3600 },
          { key: 'tax2', label: 'SGST (9%) ₹', answer: 3600 },
          { key: 'total', label: 'Grand Total ₹', answer: 47200 }
        ],
        steps: [
          'Chennai and Madurai are both in Tamil Nadu → Intra-State Supply (CGST + SGST).',
          'CGST (9% of ₹40,000) = ₹3,600 | SGST (9% of ₹40,000) = ₹3,600.',
          'Grand Invoice Total = ₹40,000 + ₹3,600 + ₹3,600 = ₹47,200.'
        ]
      },
      {
        id: 'gst_sum_2',
        badge: 'Inter-State • 18%',
        title: 'Chennai (TN) → Bengaluru (KA) Printer Sale',
        problem: 'Alpha Fly Traders (Tamil Nadu) ships Laser Printers worth ₹60,000 to a buyer in Bengaluru (Karnataka) at 18% GST.',
        choiceLabel: '1. Pick Applicable GST Routing',
        options: ['CGST + SGST', 'IGST', 'CGST + UTGST'],
        correctOption: 'IGST',
        fields: [
          { key: 'igst', label: 'IGST (18%) ₹', answer: 10800 },
          { key: 'total', label: 'Grand Total ₹', answer: 70800 }
        ],
        steps: [
          'Tamil Nadu to Karnataka crosses state borders → Inter-State Supply (100% IGST).',
          'IGST (18% of ₹60,000) = ₹10,800 (CGST & SGST are ₹0).',
          'Grand Invoice Total = ₹60,000 + ₹10,800 = ₹70,800.'
        ]
      },
      {
        id: 'gst_sum_3',
        badge: 'Union Territory • 5%',
        title: 'Chandigarh Local Essential Supply',
        problem: 'A distributor in Chandigarh (Union Territory without legislature) supplies essential packaged goods locally for ₹20,000 + 5% GST.',
        choiceLabel: '1. Pick Applicable GST Routing',
        options: ['CGST + SGST', 'IGST', 'CGST + UTGST'],
        correctOption: 'CGST + UTGST',
        fields: [
          { key: 'cgst', label: 'CGST (2.5%) ₹', answer: 500 },
          { key: 'utgst', label: 'UTGST (2.5%) ₹', answer: 500 },
          { key: 'total', label: 'Grand Total ₹', answer: 21000 }
        ],
        steps: [
          'Chandigarh is a UT without a legislature → CGST + UTGST (50:50 split).',
          '2.5% CGST on ₹20,000 = ₹500 | 2.5% UTGST on ₹20,000 = ₹500.',
          'Grand Invoice Total = ₹20,000 + ₹500 + ₹500 = ₹21,000.'
        ]
      },
      {
        id: 'gst_sum_4',
        badge: 'Luxury Slab • 28%',
        title: 'Same-State Air Conditioner Sale (28% Slab)',
        problem: 'An electronics showroom in Coimbatore (TN) sells an AC unit to a customer in Salem (TN) for ₹50,000 + 28% GST.',
        choiceLabel: '1. Pick Applicable GST Routing',
        options: ['CGST + SGST', 'IGST', 'CGST + UTGST'],
        correctOption: 'CGST + SGST',
        fields: [
          { key: 'cgst', label: 'CGST (14%) ₹', answer: 7000 },
          { key: 'sgst', label: 'SGST (14%) ₹', answer: 7000 },
          { key: 'total', label: 'Grand Total ₹', answer: 64000 }
        ],
        steps: [
          'Coimbatore to Salem is within Tamil Nadu → 28% splits into 14% CGST + 14% SGST.',
          '14% of ₹50,000 = ₹7,000 CGST + ₹7,000 SGST = ₹14,000 total GST.',
          'Grand Total = ₹50,000 + ₹14,000 = ₹64,000.'
        ]
      },
      {
        id: 'gst_sum_5',
        badge: 'Service Invoice • SAC 9983',
        title: 'Cross-State Software Consulting Bill',
        problem: 'A Bengaluru (KA) IT company bills ₹1,50,000 for cloud setup services (SAC 9983, 18% GST) to a client in Pune (Maharashtra).',
        choiceLabel: '1. Pick Code & GST Routing',
        options: ['SAC 9983 + IGST', 'HSN 8471 + CGST/SGST', 'SAC 9983 + CGST/SGST'],
        correctOption: 'SAC 9983 + IGST',
        fields: [
          { key: 'igst', label: 'IGST (18%) ₹', answer: 27000 },
          { key: 'total', label: 'Grand Total ₹', answer: 177000 }
        ],
        steps: [
          'Software Consulting is a service → SAC 9983. Karnataka to Maharashtra → Inter-State IGST.',
          'IGST (18% of ₹1,50,000) = ₹27,000.',
          'Grand Invoice Total = ₹1,50,000 + ₹27,000 = ₹1,77,000.'
        ]
      },
      {
        id: 'gst_sum_6',
        badge: 'Multi-Qty • HSN 8528',
        title: 'Quantity × Rate Invoice Sum (5 Monitors)',
        problem: 'Sold 5 Dell 24" Monitors (HSN 8528) @ ₹12,000 each within Tamil Nadu at 18% GST. Find Taxable Value, CGST, SGST & Total.',
        choiceLabel: '1. Pick Applicable GST Routing',
        options: ['CGST + SGST', 'IGST', 'CGST + UTGST'],
        correctOption: 'CGST + SGST',
        fields: [
          { key: 'base', label: 'Taxable Value (5×12,000) ₹', answer: 60000 },
          { key: 'cgst', label: 'CGST (9%) ₹', answer: 5400 },
          { key: 'sgst', label: 'SGST (9%) ₹', answer: 5400 },
          { key: 'total', label: 'Grand Total ₹', answer: 70800 }
        ],
        steps: [
          'Taxable Base Value = 5 × ₹12,000 = ₹60,000.',
          'Same State (TN) @ 18% → CGST 9% = ₹5,400 | SGST 9% = ₹5,400.',
          'Grand Invoice Total = ₹60,000 + ₹5,400 + ₹5,400 = ₹70,800.'
        ]
      },
      {
        id: 'gst_sum_7',
        badge: 'Input Tax Credit (ITC)',
        title: 'Compute Net GST Payable Using ITC',
        problem: 'A shop bought laptops for ₹1,00,000 (paid 18% Input GST) and sold them to customers for ₹1,50,000 (collected 18% Output GST). Calculate Net Cash Payable to Government.',
        choiceLabel: '1. Select Correct ITC Formula',
        options: ['Output GST − Input ITC', 'Output GST + Input ITC', 'Input ITC − Output GST'],
        correctOption: 'Output GST − Input ITC',
        fields: [
          { key: 'input', label: 'Input GST Paid (18%) ₹', answer: 18000 },
          { key: 'output', label: 'Output GST Collected (18%) ₹', answer: 27000 },
          { key: 'net', label: 'Net GST Payable to Govt ₹', answer: 9000 }
        ],
        steps: [
          'Input GST paid on ₹1,00,000 purchase @ 18% = ₹18,000 (ITC Credit).',
          'Output GST collected on ₹1,50,000 sale @ 18% = ₹27,000.',
          'Net Cash Payable = ₹27,000 − ₹18,000 = ₹9,000 (which is 18% on the ₹50,000 profit margin!).'
        ]
      },
      {
        id: 'gst_sum_8',
        badge: 'Inter-State Purchase + Local Sale ITC',
        title: 'IGST Input Credit vs Local CGST/SGST Output',
        problem: 'Shop bought ₹20,000 stock from Bengaluru (paid 18% IGST) and sold it locally in Madurai (TN) for ₹30,000 (collected 18% GST = 9% CGST + 9% SGST). Find Net GST Payable.',
        choiceLabel: '1. Can Input IGST offset Local CGST/SGST?',
        options: ['Yes — ITC Set-off Allowed', 'No — Must Pay Full ₹5,400'],
        correctOption: 'Yes — ITC Set-off Allowed',
        fields: [
          { key: 'input', label: 'Input IGST (18% of 20k) ₹', answer: 3600 },
          { key: 'output', label: 'Output GST (18% of 30k) ₹', answer: 5400 },
          { key: 'net', label: 'Net GST Payable ₹', answer: 1800 }
        ],
        steps: [
          'Input IGST Credit available = 18% of ₹20,000 = ₹3,600.',
          'Output GST collected (₹2,700 CGST + ₹2,700 SGST) = ₹5,400.',
          'Net Cash Payable = ₹5,400 − ₹3,600 = ₹1,800.'
        ]
      }
    ],
    demonstration: `GST Calculation Formula Cheat-Sheet (3 Steps for Every Bill):
Step 1: Compare Seller State vs Buyer State
  • Same State       → Split GST Rate 50:50 into CGST + SGST
  • Different State  → Apply Full GST Rate as IGST
  • Union Territory  → Split GST Rate 50:50 into CGST + UTGST

Step 2: Compute Tax on Taxable Value
  • Tax Amount = Taxable Value × (GST % / 100)
  • Grand Invoice Total = Taxable Value + Tax Amount

Step 3: Compute Monthly Net Cash Payable (ITC Formula)
  • Net Cash GST = Output GST (Sales) − Input ITC (Purchases)
  • Note: Check first 2 digits of GSTIN to confirm state (e.g. 33 = TN, 29 = KA, 27 = MH).`,
    realWorldExample: `Apex Technologies (Chennai, Tamil Nadu) sells ₹5,00,000 worth of computer networking servers (18% GST). When selling to a client in Coimbatore (Tamil Nadu), they bill ₹45,000 CGST + ₹45,000 SGST. When shipping the exact same server to a client in Bengaluru (Karnataka), they bill ₹90,000 IGST. The total tax collected is identical (₹90,000), but the routing ensures state revenues reach destination governments accurately.`,
    aiActivity: `AI Activity: GST concept explanation and transaction classification.

Copy and paste this prompt into your AI Assistant:
---
"Act as a certified GST Practitioner and Chartered Accountant.

I want you to test my understanding of GST fundamentals. Here is a list of 6 business transactions:

1. A laptop dealer in Chennai (TN) sells 5 laptops to an IT firm in Madurai (TN) for ₹2,50,000 (GST 18%).
2. A furniture showroom in Mumbai (Maharashtra) supplies 10 office chairs to a clinic in Hyderabad (Telangana) for ₹80,000 (GST 18%).
3. A grocery wholesaler in Chandigarh (Union Territory without legislature) sells staples locally for ₹40,000 (GST 5%).
4. A software company in Bengaluru (Karnataka) provides custom cloud development services to a client in Pune (Maharashtra) for ₹1,50,000 (SAC 9983, GST 18%).
5. An electronics store in Ahmedabad (Gujarat) purchases 20 LED TVs from a manufacturer in Vadodara (Gujarat) for ₹6,00,000 (GST 28%).
6. A corporate firm in Delhi imports server equipment from Germany for ₹12,00,000.

Please provide a detailed classification table:
1. Transaction Type: Intra-State vs Inter-State vs Import.
2. Applicable GST Components: (CGST + SGST) vs (CGST + UTGST) vs IGST.
3. Applicable Rates (%) and calculated Rupee amounts for each tax component.
4. Total Final Invoice Value.
5. Explain the concept of Input Tax Credit (ITC) eligibility for each buyer."
---`,
    handsOnTask: "Review the GST tax calculation formulas. Practice calculating the exact CGST, SGST, and IGST breakdowns for 5 transactions across different tax slabs (5%, 12%, 18%, 28%) and determine the net tax payable after Input Tax Credit deduction.",
    assignment: `Assignment 21: GST Concept Mastery & Transaction Classification Matrix
1. Prepare a comprehensive GST Classification Reference Chart containing:
   • Definitions and differences between CGST, SGST, IGST, and UTGST.
   • The 5 standard GST tax slabs in India with 3 real-world commodity examples per slab.
   • Difference between HSN Code and SAC Code with rules on mandatory digit lengths.
2. Classify 8 business transactions into Intra-State and Inter-State categories and compute the exact tax amounts.
3. Submit a worked calculation showing how a business paying ₹45,000 Input Tax on raw materials and collecting ₹72,000 Output Tax on finished goods utilizes ITC to settle its net tax liability.`,
    quiz: [
      {
        q: "What type of GST is levied when a registered supplier in Chennai sells goods to a buyer in Madurai (within Tamil Nadu)?",
        opts: ["CGST and SGST in equal proportions (50:50)", "IGST only", "UTGST and IGST", "Customs Duty"],
        ans: 0,
        exp: "Intra-state sales within the same state are subject to CGST (Central GST) and SGST (State GST) in equal halves."
      },
      {
        q: "Which tax component is applied when goods are sold from a dealer in Mumbai (Maharashtra) to a buyer in Bengaluru (Karnataka)?",
        opts: ["IGST (Integrated GST)", "CGST only", "SGST only", "Service Tax"],
        ans: 0,
        exp: "Inter-state supplies crossing state borders attract IGST (Integrated Goods and Services Tax)."
      },
      {
        q: "What is the primary difference between an HSN code and a SAC code?",
        opts: ["HSN codes classify physical goods/inventory, while SAC codes classify intangible services", "HSN is for import only, SAC is for domestic sales", "HSN is 2 digits, SAC is 10 digits", "There is no difference"],
        ans: 0,
        exp: "HSN (Harmonized System of Nomenclature) is used for goods, while SAC (Services Accounting Code) is used for services."
      },
      {
        q: "If an electronics item with an 18% GST rate is sold within the same state for ₹10,000, what are the exact tax amounts?",
        opts: ["CGST ₹900 (9%) + SGST ₹900 (9%)", "IGST ₹1,800 (18%)", "CGST ₹1,800 + SGST ₹1,800", "Zero tax"],
        ans: 0,
        exp: "For an 18% intra-state sale, the tax is split 50:50: 9% CGST (₹900) and 9% SGST (₹900)."
      },
      {
        q: "What is the core benefit of the Input Tax Credit (ITC) mechanism under GST?",
        opts: ["It eliminates the cascading 'tax-on-tax' effect by allowing businesses to offset GST paid on purchases against GST collected on sales", "It gives a 100% tax exemption to all consumers", "It guarantees bank interest on tax deposits", "It doubles the selling price"],
        ans: 0,
        exp: "ITC ensures tax is paid only on the incremental value added at each stage of the supply chain."
      }
    ],
    reflection: [
      "I understand the difference between Intra-State and Inter-State supply.",
      "I can calculate CGST, SGST, IGST, and UTGST accurately across different tax slabs.",
      "I understand the purpose and structure of HSN and SAC codes.",
      "I understand the mechanics of Input Tax Credit (ITC)."
    ]
  },
  day22: {
    title: "Day 24 — GST Setup in Tally Prime: Features, Registration, Ledgers & Item Masters",
    objectives: [
      "Enable and configure Goods and Services Tax in Tally Prime (F11 Features).",
      "Configure Company GST Registration details (State, Registration Type, GSTIN, Return Periodicity).",
      "Create statutory GST Tax Ledgers (Input/Output CGST, SGST, IGST under Duties & Taxes).",
      "Configure Customer and Supplier Ledgers with valid GST Registration types and GSTINs.",
      "Configure Stock Item and Service Masters with HSN/SAC codes, Taxability, and GST Rates."
    ],
    explanation: `Configuring GST in Tally Prime requires setting up statutory parameters across three interconnected layers: Company Features (F11), General Ledger Masters (Duties & Taxes), and Inventory Masters (Stock Items with HSN/SAC). When configured correctly, Tally Prime automates line-item tax calculations, verifies GSTIN structures, and generates audit-ready statutory returns.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Step 1: Enable GST in Company Features (F11)',
        content: '• Press F11 (Features) → Statutory & Taxation → Enable GST = Yes.\n• Fill GST Details: State (e.g. Tamil Nadu) → Registration Type (Regular / Composition) → 15-digit GSTIN (e.g. 33AABCR1234M1Z8) → GSTR-1 Periodicity (Monthly / Quarterly) → Ctrl + A to Save.\n• Tip: Leave Company-level GST rate blank if you sell multiple tax slabs (5%, 12%, 18%, 28%).',
        icon: 'Settings',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'tally_table',
        title: '2. Step 2: Create Statutory GST Ledgers (GOT > Create > Ledger)',
        path: 'Gateway of Tally > Create > Ledger',
        subtitle: 'Set Percentage of Calculation = 0% on all Tax Ledgers so Tally auto-reads rates from Stock Items:',
        color: '#2563eb',
        headers: ['Ledger Name', 'Under Group', 'Type of Duty / Setting', 'Rate %'],
        rows: [
          ['CGST', 'Duties & Taxes', 'GST → Central Tax', '0% (Auto)'],
          ['SGST', 'Duties & Taxes', 'GST → State Tax', '0% (Auto)'],
          ['IGST', 'Duties & Taxes', 'GST → Integrated Tax', '0% (Auto)'],
          ['GST Sales', 'Sales Accounts', 'GST Applicable = Applicable | Supply = Goods', 'From Item'],
          ['GST Purchases', 'Purchase Accounts', 'GST Applicable = Applicable | Supply = Goods', 'From Item']
        ]
      },
      {
        type: 'comparison',
        title: '3. Step 3 & 4: Stock Item (HSN & Rate) vs Party Ledger (State & GSTIN)',
        leftTitle: 'Party Ledger (Create > Ledger)',
        leftDesc: '1. Group: Sundry Debtors (Customer) or Sundry Creditors (Supplier).\n2. State: MUST match real party location (controls CGST+SGST vs IGST).\n3. Registration Type: Regular / Composition / Unregistered / Consumer.\n4. GSTIN / UIN: Enter 15-digit GSTIN (first 2 digits must match State!).',
        rightTitle: 'Stock Item Master (Create > Stock Item)',
        rightDesc: '1. Select Units (e.g. Nos / Pcs with UQC).\n2. HSN / SAC Details: Specify Details Here → enter HSN (e.g. 8471).\n3. Taxability: Taxable (or Exempt / Nil-Rated).\n4. GST Rate %: Enter full slab (e.g. 18%) — Tally auto-splits 9% + 9%!'
      },
      {
        type: 'image_card',
        title: '4. Quick 3-Step Visual Guide: GST Setup in TallyPrime',
        subtitle: 'Save and refer to this 3-step infographic while enabling F11 GST, setting HSN/SAC rates (Alt+G), and creating CGST / SGST / IGST ledgers:',
        color: '#059669',
        image: gstSetupGuideImg,
        alt: 'GST Setup in TallyPrime - Quick 3-Step Configuration Guide'
      }
    ],
    gstWorkflowSections: [
      {
        type: 'image_card',
        title: 'GST Workflow in TallyPrime (Complete 8-Step Guide • எளிய முறை வழிகாட்டி)',
        subtitle: 'Follow these 8 connected steps end-to-end — from enabling GST in F11 Features to filing GSTR-1 & GSTR-3B returns:',
        color: '#0f766e',
        image: gstWorkflowImg,
        alt: 'GST Workflow in TallyPrime - Complete Step-by-Step Guide'
      },
      {
        type: 'tally_path_cards',
        title: 'Step-by-Step Bilingual Summary (Steps 1 to 8)',
        color: '#059669',
        summary: 'Quick English + தமிழ் reference for every stage of the TallyPrime GST Workflow:',
        cards: [
          {
            heading: '1. Enable GST in Company',
            path: 'F11 Features → GST = Yes & GSTIN',
            desc: 'Turn on GST in F11 Features & enter GSTIN.\nதமிழ்: F11-ல் GST-ஐ ஆன் செய்து GSTIN-ஐ உள்ளிடவும்.',
            accent: '#059669'
          },
          {
            heading: '2. Create GST Ledgers',
            path: 'Create > Ledger (Duties & Taxes)',
            desc: 'Create CGST, SGST, IGST, Sales & Purchase ledgers.\nதமிழ்: CGST, SGST, IGST, விற்பனை & கொள்முதல் லெட்ஜர்கள்.',
            accent: '#059669'
          },
          {
            heading: '3. Create Stock Items',
            path: 'Create > Stock Item (HSN & Rate)',
            desc: 'Enter Product Name, HSN Code & GST Rate %.\nதமிழ்: பொருள் பெயர், HSN குறியீடு மற்றும் GST வரி விகிதம்.',
            accent: '#059669'
          },
          {
            heading: '4. Create Party Ledgers',
            path: 'Create > Ledger (Debtors / Creditors)',
            desc: 'Enter Customer & Supplier State, Type & GSTIN.\nதமிழ்: வாடிக்கையாளர் மற்றும் சப்ளையர் GST விவரங்கள்.',
            accent: '#059669'
          },
          {
            heading: '5. Enter Purchase Voucher (F9)',
            path: 'Vouchers > F9 Purchase',
            desc: 'Record buying goods with Input GST.\nதமிழ்: GST உடன் கொள்முதல் ரசீது பதிவு.',
            accent: '#2563eb'
          },
          {
            heading: '6. Enter Sales Voucher (F8)',
            path: 'Vouchers > F8 Sales',
            desc: 'Record selling goods with Output GST.\nதமிழ்: GST உடன் விற்பனை ரசீது பதிவு.',
            accent: '#2563eb'
          },
          {
            heading: '7. Check GST Reports',
            path: 'Display > Statutory Reports > GST',
            desc: 'Verify Input GST, Output GST & Net Tax Liability.\nதமிழ்: உள்வரும்/வெளிவரும் வரி மற்றும் வரிப் பொறுப்பு சரிபார்ப்பு.',
            accent: '#7c3aed'
          },
          {
            heading: '8. File GST Returns',
            path: 'GSTR-1 (11th) & GSTR-3B (20th)',
            desc: 'Export JSON and file GSTR-1 & GSTR-3B.\nதமிழ்: GSTR-1 மற்றும் GSTR-3B வரிக் கணக்கு தாக்கல்.',
            accent: '#7c3aed'
          }
        ]
      }
    ],
    gstSetupStepsSections: [
      {
        stepId: 'step1',
        badge: 'Step 1 of 8',
        title: 'Step 1: Enable GST in Company (F11)',
        subtitle: 'Activate Goods & Services Tax inside F11 Company Features, enter State & Regular Registration, save 15-digit GSTIN, and press Ctrl + A.',
        color: '#0f766e',
        image: gstStep1Img,
        alt: 'Step 1: Enable GST in Company (F11) - TallyPrime GST Setup Guide'
      },
      {
        stepId: 'step2',
        badge: 'Step 2 of 8',
        title: 'Step 2: Create GST Tax Ledgers',
        subtitle: 'Create CGST, SGST, and IGST ledgers under Duties & Taxes (with 0% rate so Tally auto-computes per item), plus GST Sales & GST Purchases ledgers.',
        color: '#0f766e',
        image: gstStep2Img,
        alt: 'Step 2: Create GST Tax Ledgers - TallyPrime GST Setup Guide'
      },
      {
        stepId: 'step3',
        badge: 'Step 3 of 8',
        title: 'Step 3: Create Stock Items (Inventory)',
        subtitle: 'Create Units of Measure (UQC), create Stock Items, configure HSN Code & GST Tax Rate %, and press Ctrl + A to save (service-only businesses can skip to Step 4).',
        color: '#0f766e',
        image: gstStep3Img,
        alt: 'Step 3: Create Stock Items (Inventory) - TallyPrime GST Setup Guide'
      },
      {
        stepId: 'step4',
        badge: 'Step 4 of 8',
        title: 'Step 4: Create Party Ledgers (Customers & Suppliers)',
        subtitle: 'Create Suppliers under Sundry Creditors & Customers under Sundry Debtors, select State (for CGST+SGST vs IGST) and 15-digit GSTIN (Tip: press Alt + L to auto-fetch), and save with Ctrl + A.',
        color: '#0f766e',
        image: gstStep4Img,
        alt: 'Step 4: Create Party Ledgers (Customers & Suppliers) - TallyPrime GST Setup Guide'
      }
    ],
    demonstration: `Step-by-Step GST Setup Blueprint in Tally Prime:
1. Open Company 'Royal Tech Trading' -> Press F11 -> Set 'Enable Goods and Services Tax (GST)' = YES.
2. In the GST Details screen:
   - State: Tamil Nadu | Registration Type: Regular
   - GSTIN/UIN: 33AABCR1234M1Z8 | Periodicity: Monthly. Press Ctrl+A to save.
3. Create Duties & Taxes Ledgers (GOT -> Create -> Ledger):
   - Name: 'CGST' -> Under: 'Duties & Taxes' -> Type: 'GST' -> Tax Type: 'Central Tax' -> Rate: 0%.
   - Name: 'SGST' -> Under: 'Duties & Taxes' -> Type: 'GST' -> Tax Type: 'State Tax' -> Rate: 0%.
   - Name: 'IGST' -> Under: 'Duties & Taxes' -> Type: 'GST' -> Tax Type: 'Integrated Tax' -> Rate: 0%.
4. Create Sales & Purchase Ledgers:
   - 'GST Sales' -> Under: 'Sales Accounts' -> GST Applicable: 'Applicable'.
   - 'GST Purchases' -> Under: 'Purchase Accounts' -> GST Applicable: 'Applicable'.
5. Create Customer Party Ledger:
   - Name: 'Murugan Infotech' -> Under: 'Sundry Debtors' -> State: 'Tamil Nadu' -> Registration: 'Regular' -> GSTIN: '33AAACM5555K1Z2'.
6. Create Stock Item:
   - Name: 'LaserJet Printer M100' -> Group: 'Printers' -> Unit: 'Nos'
   - GST Details: 'Specify Details Here' -> HSN: '8443' -> Taxability: 'Taxable' -> GST Rate: '18%'.`,
    realWorldExample: `Royal Tech Trading opens in Coimbatore. By configuring the company state as Tamil Nadu, creating generic CGST, SGST, and IGST ledgers with 0% calculation rate, and entering HSN 8471 with 18% tax on laptop items, the billing software automatically computes 9% CGST + 9% SGST for Tamil Nadu buyers and 18% IGST for Kerala buyers with zero manual tax selection.`,
    practicalSums: [
      {
        title: 'Setup Sum 1: Company State & Generic 0% Tax Ledger Calculation',
        problem: 'Royal Tech Trading (Tamil Nadu, GSTIN: 33AABCR1234M1Z8) sets CGST, SGST, IGST ledgers at 0% rate and enters 18% GST on LaserJet Printer M100 (HSN 8443). What tax splits automatically when selling 10 Printers @ ₹12,000 in (a) Coimbatore (TN) vs (b) Kochi (Kerala)?',
        tallyPath: 'F11 Features > GST = Yes  |  Create > Stock Item > HSN 8443 (18%)',
        steps: [
          'Taxable Base Value = 10 × ₹12,000 = ₹1,20,000.',
          '(a) Buyer in Coimbatore (Tamil Nadu = Same State) → Tally splits 18% into CGST 9% = ₹10,800 + SGST 9% = ₹10,800 (Total ₹1,41,600).',
          '(b) Buyer in Kochi (Kerala = Different State) → Tally calculates IGST 18% = ₹21,600 (Total ₹1,41,600).'
        ],
        answer: '(a) CGST ₹10,800 + SGST ₹10,800 = ₹1,41,600  |  (b) IGST ₹21,600 = ₹1,41,600'
      },
      {
        title: 'Setup Sum 2: Party Registration Type Mapping (Regular vs Consumer)',
        problem: 'Company creates 3 Parties for a ₹50,000 sale (18% GST): (1) Murugan Infotech (TN, Regular, 33AAACM5555K1Z2), (2) Kaveri Traders (Karnataka, Regular, 29AAACK1111B1Z4), (3) Retail Walk-in Customer (TN, Consumer, No GSTIN). Identify Ledgers & GSTR-1 Table.',
        tallyPath: 'Gateway of Tally > Masters > Create > Ledger > Sundry Debtors',
        steps: [
          '(1) Murugan Infotech (Same State Regular B2B) → CGST ₹4,500 + SGST ₹4,500 → Goes to GSTR-1 B2B table (can claim ITC).',
          '(2) Kaveri Traders (Other State Regular B2B) → IGST ₹9,000 → Goes to GSTR-1 B2B table.',
          '(3) Walk-in Consumer (Local Unregistered B2C) → CGST ₹4,500 + SGST ₹4,500 → Goes to GSTR-1 B2C Small table.'
        ],
        answer: 'Total Tax Collected = ₹27,000 (B2B = ₹18,000 | B2C = ₹9,000)'
      },
      {
        title: 'Setup Sum 3: Item-Level Multi-Rate Stock Setup Check',
        problem: 'Instead of fixing 18% at Company level, accountant keeps Company rate blank and sets Item rates: Mouse ₹2,000 (18%), Blood Pressure Monitor ₹10,000 (12%), Air Purifier ₹5,000 (28%). Sold 1 of each within Tamil Nadu. Find Total GST.',
        tallyPath: 'Create > Stock Item > GST Rate Details = Specify Details Here',
        steps: [
          'Mouse ₹2,000 @ 18% → CGST ₹180 + SGST ₹180 = ₹360.',
          'BP Monitor ₹10,000 @ 12% → CGST ₹600 + SGST ₹600 = ₹1,200.',
          'Air Purifier ₹5,000 @ 28% → CGST ₹700 + SGST ₹700 = ₹1,400.'
        ],
        answer: 'Total CGST = ₹1,480 + Total SGST = ₹1,480 | Grand Bill = ₹19,960'
      },
      {
        title: 'Setup Sum 4: Regular vs Composition Registration Comparison',
        problem: 'Shop A (Regular) and Shop B (Composition @ 1% flat) both sell ₹2,00,000 of electronics after buying stock for ₹1,20,000 (both @ 18% GST). Compare Net Cash GST paid by each.',
        tallyPath: 'F11 Features > Registration Type: Regular vs Composition',
        steps: [
          'Shop A (Regular): Collects 18% Output GST ₹36,000 − Input ITC ₹21,600 (18% of ₹1,20,000) = Pays ₹14,400 Net (collected from customer).',
          'Shop B (Composition @ 1%): Cannot charge GST on customer bills (₹0) & NO ITC → Pays flat 1% of ₹2,00,000 = ₹2,000 via CMP-08.'
        ],
        answer: 'Regular Net Tax = ₹14,400 (via ITC)  |  Composition Flat Tax = ₹2,000 (No ITC)'
      }
    ],
    interactiveSums: [
      {
        id: 'd24_s1',
        badge: 'Stock Item Rate • 18%',
        title: 'Dell Monitor Setup & Local Sale',
        problem: 'Created Stock Item Dell Monitor (HSN 8528, GST 18%) under a Tamil Nadu company. Sold 2 Nos @ ₹15,000 to a local TN buyer. Calculate Taxable Value, CGST, SGST & Total.',
        choiceLabel: '1. Select Tax Ledger Split',
        options: ['CGST + SGST (9% + 9%)', 'IGST (18%)', 'No GST (0%)'],
        correctOption: 'CGST + SGST (9% + 9%)',
        fields: [
          { key: 'base', label: 'Taxable Value (2×15,000) ₹', answer: 30000 },
          { key: 'cgst', label: 'CGST (9%) ₹', answer: 2700 },
          { key: 'sgst', label: 'SGST (9%) ₹', answer: 2700 },
          { key: 'total', label: 'Grand Total ₹', answer: 35400 }
        ],
        steps: [
          'Taxable Value = 2 × ₹15,000 = ₹30,000.',
          'Seller (TN) and Buyer (TN) in same state → 18% splits into 9% CGST (₹2,700) + 9% SGST (₹2,700).',
          'Grand Total = ₹30,000 + ₹2,700 + ₹2,700 = ₹35,400.'
        ]
      },
      {
        id: 'd24_s2',
        badge: 'Party State Setup • Inter-State',
        title: 'Party Ledger State = Karnataka (Code 29)',
        problem: 'Company State is Tamil Nadu (33). Customer "Bengaluru Tech Hub" State is set to Karnataka (29). Selling Laptops worth ₹50,000 at 18% GST. Compute Tax & Total.',
        choiceLabel: '1. Which Tax Ledger Calculates in Tally?',
        options: ['IGST (18%)', 'CGST + SGST', 'UTGST'],
        correctOption: 'IGST (18%)',
        fields: [
          { key: 'igst', label: 'IGST (18%) ₹', answer: 9000 },
          { key: 'total', label: 'Grand Total ₹', answer: 59000 }
        ],
        steps: [
          'Company State (Tamil Nadu) ≠ Party State (Karnataka) → Inter-State Supply.',
          'Only IGST Ledger (18%) calculates = ₹50,000 × 18% = ₹9,000.',
          'Grand Total = ₹50,000 + ₹9,000 = ₹59,000.'
        ]
      },
      {
        id: 'd24_s3',
        badge: 'GSTIN State Code Check • 12%',
        title: 'Spot State from Party GSTIN (29ABCDE1234F1Z5)',
        problem: 'Seller is in Chennai (State Code 33). Buyer gives GSTIN 29ABCDE1234F1Z5 for a ₹80,000 Medical Device order (HSN 9018, 12% GST). Identify Supply Type, Tax & Total.',
        choiceLabel: '1. Check First 2 Digits (33 vs 29)',
        options: ['Inter-State (IGST 12%)', 'Intra-State (CGST+SGST)', 'Exempt (0%)'],
        correctOption: 'Inter-State (IGST 12%)',
        fields: [
          { key: 'igst', label: 'IGST (12%) ₹', answer: 9600 },
          { key: 'total', label: 'Grand Total ₹', answer: 89600 }
        ],
        steps: [
          'GSTIN starts with 29 = Karnataka, whereas Seller is 33 = Tamil Nadu → Inter-State Supply.',
          'IGST @ 12% on ₹80,000 = ₹9,600.',
          'Grand Total = ₹80,000 + ₹9,600 = ₹89,600.'
        ]
      },
      {
        id: 'd24_s4',
        badge: 'Tax Ledger Rate Rule • 0% Master',
        title: 'Correct Ledger Setup After Rate Fix',
        problem: 'Accountant sets CGST & SGST Ledger calculation rates correctly to 0% (auto) so Item rate 18% works on a ₹20,000 local sale in Tamil Nadu. Enter the exact auto-calculated amounts.',
        choiceLabel: '1. Recommended Rate in CGST/SGST Ledger',
        options: ['0% (Auto-reads Stock Item rate)', '18% Fixed in Tax Ledger', '50% Fixed'],
        correctOption: '0% (Auto-reads Stock Item rate)',
        fields: [
          { key: 'cgst', label: 'CGST (9%) ₹', answer: 1800 },
          { key: 'sgst', label: 'SGST (9%) ₹', answer: 1800 },
          { key: 'total', label: 'Grand Total ₹', answer: 23600 }
        ],
        steps: [
          'Always set Percentage of Calculation = 0% inside CGST, SGST & IGST ledgers.',
          'For ₹20,000 @ 18% local sale → CGST 9% = ₹1,800 | SGST 9% = ₹1,800.',
          'Grand Total = ₹20,000 + ₹1,800 + ₹1,800 = ₹23,600.'
        ]
      },
      {
        id: 'd24_s5',
        badge: 'Composition Scheme • 1%',
        title: 'Composition Trader Quarterly Tax Sum',
        problem: 'A registered Composition Trader (1% flat GST) sells goods worth ₹1,50,000 on a Bill of Supply. How much GST is collected from the customer vs paid by the trader via CMP-08?',
        choiceLabel: '1. Can Composition Trader Charge GST on Bill?',
        options: ['No — Issues Bill of Supply (0% on Bill)', 'Yes — Charges 18% on Bill'],
        correctOption: 'No — Issues Bill of Supply (0% on Bill)',
        fields: [
          { key: 'charged', label: 'GST Charged on Customer Bill ₹', answer: 0 },
          { key: 'paid', label: '1% Tax Paid by Trader (CMP-08) ₹', answer: 1500 }
        ],
        steps: [
          'Composition dealers issue a "Bill of Supply" (₹0 GST shown/collected from customer).',
          'Trader pays 1% flat turnover tax out of business margin = 1% of ₹1,50,000 = ₹1,500.'
        ]
      }
    ],
    aiActivity: `AI Prompt: Generate a Complete GST Setup Checklist & Master Data Blueprint

Copy and paste this prompt into your AI Assistant:
---
"Act as a certified Tally Prime Statutory Implementation Specialist.

I am setting up GST compliance in Tally Prime for a newly incorporated business:
- Company Name: 'Apex Hardware & Industrial Spares Pvt Ltd'
- State of Registration: Maharashtra (State Code 27)
- Business Type: Wholesale Trader of Electrical Components & Industrial Tools

Please create a complete GST Master Setup Blueprint containing:
1. Step-by-step F11 GST Feature Configuration parameters.
2. A table of 5 required statutory ledgers with exact 'Under', 'Type of Duty', and 'Tax Type' settings.
3. A table of 4 sample Party Masters (2 Suppliers: 1 Local Regular, 1 Interstate Regular; 2 Customers: 1 Local Regular, 1 Consumer) with mock valid GSTIN numbers and state codes.
4. A table of 4 Stock Items with appropriate HSN Codes (e.g. 8536, 8205), Units, and GST Rates (5%, 18%, 28%).
5. Common setup mistakes to avoid that cause GST calculation failures in Tally Prime."
---`,
    handsOnTask: "Launch Tally Prime -> Enable GST in F11 for a company registered in your home state. Create CGST, SGST, and IGST ledgers under Duties & Taxes. Create 2 party ledgers (1 local, 1 interstate) with valid GSTIN formats, and create 2 stock items with HSN codes and 18% GST.",
    assignment: `Assignment 22: Complete GST Statutory Master Configuration in Tally Prime
1. Create a new company 'National Electronics & Gadgets' in Tally Prime.
2. Enable GST in F11 with State: Tamil Nadu, Registration Type: Regular, and GSTIN: 33AAACN1234F1Z6.
3. Create the standard GST Ledgers: CGST, SGST, IGST, GST Sales A/c, GST Purchase A/c.
4. Create 4 Party Ledgers with complete statutory addresses and GSTINs:
   • 2 Suppliers: Alpha Components (Chennai - Local Regular), Silicon Valley Importers (Bengaluru - Interstate Regular).
   • 2 Customers: Apex Retailers (Madurai - Local Regular), Cash Sales Counter (Consumer).
5. Create 4 Stock Items with HSN codes and tax rates:
   • Smart LED TV 43" (HSN: 8528, GST 18%)
   • High-Speed HDMI Cable (HSN: 8544, GST 18%)
   • Bluetooth Earbuds (HSN: 8518, GST 18%)
   • Commercial Air Conditioner (HSN: 8415, GST 28%).
6. Export the Chart of Accounts and submit your GST master setup verification.`,
    quiz: [
      {
        q: "Under which accounting group must statutory GST tax ledgers (CGST, SGST, IGST) be created in Tally Prime?",
        opts: ["Duties & Taxes", "Current Assets", "Direct Expenses", "Provisions"],
        ans: 0,
        exp: "All statutory tax ledgers must be grouped under 'Duties & Taxes' with Type of Duty set to 'GST'."
      },
      {
        q: "Why is it recommended to leave the 'Percentage of Calculation' at 0% when creating CGST and SGST ledgers in Tally Prime?",
        opts: ["Tally automatically extracts the applicable tax rate from the individual Stock Item or Stock Group master", "To avoid paying taxes to the government", "Because Tally only supports fixed 0% rates", "To allow manual tax calculation"],
        ans: 0,
        exp: "Setting 0% on the tax ledger enables dynamic rate detection: Tally reads 5%, 12%, 18%, or 28% directly from the billed stock items."
      },
      {
        q: "What do the first two digits of a 15-digit Indian GSTIN represent?",
        opts: ["The 2-digit State Code (e.g. 33 for Tamil Nadu, 27 for Maharashtra)", "The country code", "The year of registration", "The tax rate"],
        ans: 0,
        exp: "The first 2 digits represent the unique Indian state code assigned under GST law (e.g., 33 = TN, 29 = KA)."
      },
      {
        q: "Where in Tally Prime do you define the HSN Code and Integrated GST rate for physical products?",
        opts: ["In the Stock Item or Stock Group Creation / Alteration screen", "In the Balance Sheet", "In the Bank Ledger", "In the Company Logo settings"],
        ans: 0,
        exp: "HSN codes and GST rates are specified in the Stock Item or Stock Group master under GST Details."
      },
      {
        q: "What happens during voucher entry if a supplier ledger has an incorrect state name selected (e.g., Maharashtra selected instead of Tamil Nadu)?",
        opts: ["Tally treats the transaction as Interstate and attempts to calculate IGST instead of CGST/SGST", "Tally deletes the ledger", "Tally refuses to save the voucher", "The invoice prints in blank"],
        ans: 0,
        exp: "Tally determines local vs interstate tax based on the State selected in the Party ledger master."
      }
    ],
    reflection: [
      "I can enable and configure GST features in Tally Prime (F11).",
      "I can create statutory CGST, SGST, and IGST ledgers under Duties & Taxes.",
      "I understand the 15-digit GSTIN structure and party registration types.",
      "I can configure HSN codes and GST rates inside Stock Item masters."
    ]
  },
  day23: {
    title: "Day 25 — GST Purchase & Sales: Local vs Interstate Invoicing & Tax Computation",
    objectives: [
      "Record Local Intra-State Purchases (F9) with automatic Input CGST + SGST computation.",
      "Record Interstate Purchases & Sales (F9/F8) with IGST, Bill-to Ship-to & Place of Supply rules.",
      "Understand Composition Scheme limits, flat rates (1%/5%/6%), Bill of Supply & CMP-08 vs Regular GST.",
      "Generate compliant GST Tax Invoices, Bill of Supply, Credit/Debit Notes, E-Way Bills & E-Invoices.",
      "Audit GSTR-1 & GSTR-3B tables, resolve Uncertain Transactions, pass ITC Adjustments (F7 + Alt+J) & GST Payments (F5 + Alt+S).",
      "Use the GST Tax Analysis Tool (Alt + A / Alt + F10) to audit line-item tax breakdowns."
    ],
    explanation: `Record GST Purchase (F9), Sales (F8), Inter-State/Composition bills, and check GSTR-1 / GSTR-3B, ITC Adjustments (F7), and Payments (F5) in Tally Prime.`,
    explanationSections: [
      {
        type: 'tally_path_cards',
        title: '1. Step-by-Step GST Voucher Entry (F9 Purchase & F8 Sales)',
        color: '#059669',
        summary: 'Follow these 5 exact steps inside Tally Prime for every local or interstate invoice:',
        cards: [
          {
            heading: 'F9 Purchase Voucher Steps',
            path: 'Gateway > Vouchers > F9 (Item Invoice)',
            desc: '1. Enter Supplier Invoice No. & Date.\n2. Select Supplier Ledger (Sundry Creditors).\n3. Select "GST Purchases" + Stock Items (Qty & Rate).\n4. Select Input CGST+SGST (Same State) OR IGST (Other State).\n5. Verify total matches Supplier Bill → Ctrl + A.',
            accent: '#059669'
          },
          {
            heading: 'F8 Sales Voucher Steps',
            path: 'Gateway > Vouchers > F8 (Item Invoice)',
            desc: '1. Select Customer Ledger (Sundry Debtors / Cash).\n2. Select "GST Sales" + Stock Items (Qty & Rate).\n3. Select Output CGST+SGST (Same State) OR IGST (Other State).\n4. Press Alt + A to audit Tax Analysis.\n5. Press Ctrl + P to preview Tax Invoice → Ctrl + A.',
            accent: '#2563eb'
          }
        ]
      },
      {
        type: 'comparison',
        title: '2. Tax Analysis (Alt + A) & Quick ₹0 Tax Fixes',
        leftTitle: 'Check Item-Wise GST (Alt + A)',
        leftDesc: '• Inside F8 or F9, press Alt + A → Alt + F1 (Detailed).\n• Shows Taxable Value, CGST %, SGST % / IGST % for every single item.\n• Best for mixed-slab bills (e.g., 12% + 18% items on one invoice).',
        rightTitle: 'Fix ₹0.00 Tax & Auto Rounding',
        rightDesc: '• Tax showing ₹0.00? Check 2 things:\n  1. Party Ledger State vs Company State (wrong state breaks CGST/SGST vs IGST).\n  2. Stock Item HSN & GST Rate % left blank.\n• Round Off: Create "Round Off" ledger under Indirect Expenses (Type: Invoice Rounding).'
      },
      {
        type: 'tally_path_cards',
        title: '3. GST Entries in Tally Prime — DO’S & DON’TS Checklist',
        color: '#059669',
        summary: 'Follow these essential Do’s and Don’ts before saving any F8 Sales or F9 Purchase GST voucher in Tally Prime:',
        cards: [
          {
            heading: '✅ DO’S (Best Practices)',
            path: 'F11 GST Enable → Rate Setup → Place of Supply',
            desc: '✔ Enable GST in Company Features (F11) before creating any tax ledgers.\n✔ Set the correct GST rate at Stock Item or Ledger level.\n✔ Record the correct Place of Supply (State) on every transaction.',
            accent: '#059669'
          },
          {
            heading: '❌ DON’TS (Mistakes to Avoid)',
            path: 'No Manual Tax • No Wrong State • No B2B+B2C Mix',
            desc: '✖ Do NOT type GST amounts manually — let Tally calculate automatically.\n✖ Do NOT confuse Place of Supply — it decides CGST + SGST vs IGST.\n✖ Do NOT mix B2B and B2C transactions in a single voucher.',
            accent: '#dc2626'
          }
        ]
      }
    ],
    gstSetupStepsMeta: {
      tabLabel: 'Step 5–8 Billing & Returns Visuals',
      heading: 'TallyPrime GST Billing & Filing — Steps 5 to 8 Visual Guides',
      subheading: 'Step-by-step illustrated workflow posters for Purchase Vouchers (Step 5), Sales Vouchers (Step 6), GST Reports (Step 7), and GST Returns Filing (Step 8).',
      allLabel: 'All Steps (5–8)'
    },
    gstSetupStepsSections: [
      {
        stepId: 'step5',
        filterLabel: 'Step 5: Purchase (F9)',
        badge: 'Step 5 of 8',
        title: 'Step 5: Enter Purchase Voucher (F9)',
        subtitle: 'Open Vouchers > F9 Purchase, enter Supplier Invoice No. & Date, select GST Purchase Ledger & Stock Items, apply Input CGST+SGST / IGST automatically, and press Ctrl + A to reflect in GSTR-2B / 3B.',
        color: '#0f766e',
        image: gstStep5Img,
        alt: 'Step 5: Enter Purchase Voucher (F9) - TallyPrime GST Setup Guide'
      },
      {
        stepId: 'step6',
        filterLabel: 'Step 6: Sales (F8)',
        badge: 'Step 6 of 8',
        title: 'Step 6: Enter Sales Voucher (F8)',
        subtitle: 'Open Vouchers > F8 Sales, select Customer Party Ledger, choose GST Sales & Stock Items, apply Output CGST+SGST / IGST, audit via Alt + A Tax Analysis, and press Ctrl + A / Ctrl + P.',
        color: '#0f766e',
        image: gstStep6Img,
        alt: 'Step 6: Enter Sales Voucher (F8) - TallyPrime GST Setup Guide'
      },
      {
        stepId: 'step7',
        filterLabel: 'Step 7: GST Reports',
        badge: 'Step 7 of 8',
        title: 'Step 7: Check GST Reports',
        subtitle: 'Open Display > Statutory Reports > GST Reports (D → O → G), verify GSTR-1 output tax, reconcile GSTR-2A/2B Input Tax Credit, and check Net GST Payable in GSTR-3B summary.',
        color: '#0f766e',
        image: gstStep7Img,
        alt: 'Step 7: Check GST Reports - TallyPrime GST Setup Guide'
      },
      {
        stepId: 'step8',
        filterLabel: 'Step 8: File Returns',
        badge: 'Step 8 of 8',
        title: 'Step 8: File GST Returns',
        subtitle: 'Export GSTR-1 JSON (Alt + E) and upload on www.gst.gov.in by 11th, pay Net GST Challan (PMT-06), and file GSTR-3B Summary Return by 20th of next month.',
        color: '#0f766e',
        image: gstStep8Img,
        alt: 'Step 8: File GST Returns - TallyPrime GST Setup Guide'
      }
    ],
    gstBillingModesSections: [
      {
        type: 'intro',
        title: '1. Inter-State Supply & Place of Supply Rules (IGST vs CGST + SGST)',
        content: '• Golden Rule: GST is a destination-based consumption tax. Tally Prime checks Company State (F11) vs Party Ledger State / Place of Supply:\n  → Same State (e.g. Chennai TN → Madurai TN) = Intra-State → CGST (50%) + SGST (50%).\n  → Different State (e.g. Chennai TN → Bengaluru KA) = Inter-State → IGST (100%).\n  → Union Territory without legislature (Chandigarh, Ladakh) = CGST (50%) + UTGST (50%).\n• Bill-to Ship-to & Counter Delivery Cases:\n  → Bill-to Ship-to: Billed to Tamil Nadu buyer, delivered directly to Karnataka warehouse → IGST applies based on ship-to / billing state rules.\n  → Counter Delivery (Ex-Works): A Bengaluru visitor walks into your Chennai store and collects goods at the counter → Place of Supply is Chennai (TN) → CGST + SGST!\n• Tally Trap: Never use CGST/SGST ledgers for an interstate party — Tally shows ₹0.00 tax automatically because state codes mismatch.',
        icon: 'Briefcase',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'tally_table',
        title: '2. Regular Scheme vs Composition Scheme — Complete Comparison',
        path: 'F11 Features > GST > Registration Type',
        subtitle: 'Small shops & restaurants with lower annual turnover can opt for the Composition Scheme instead of Regular GST:',
        color: '#059669',
        headers: ['Feature', 'Regular Scheme', 'Composition Scheme (Sec 10)'],
        rows: [
          ['Turnover Limit', 'Mandatory > ₹40L (Goods) / ₹20L (Services)', 'Up to ₹1.5 Cr Goods (₹75L Special States) | ₹50L Services'],
          ['Tax Rate', 'Item-wise slabs: 0%, 5%, 12%, 18%, 28%', 'Flat Turnover Rate: 1% Traders/Mfg | 5% Restaurant | 6% Service Mix'],
          ['Bill Issued to Customer', 'Tax Invoice (Collects GST separately)', 'Bill of Supply (Cannot collect GST from customer)'],
          ['Input Tax Credit (ITC)', 'Allowed (Purchase GST offsets Sales GST)', 'NOT Allowed (GST paid on purchases becomes business cost)'],
          ['Inter-State Sales', 'Fully Allowed (using IGST)', 'NOT Allowed (Can buy interstate, CANNOT sell outside state)'],
          ['Returns Filed', 'GSTR-1 (Monthly/QRMP) & GSTR-3B', 'CMP-08 (Quarterly Tax Payment by 18th) + GSTR-4 (Annual 30 Apr)'],
          ['Tally Billing Output', 'F8 prints "TAX INVOICE" with HSN & GST split', 'F8 prints "BILL OF SUPPLY" with ₹0 tax lines']
        ]
      },
      {
        type: 'tally_path_cards',
        title: '3. Composition Scheme Rules & Setup in Tally Prime',
        color: '#0f766e',
        summary: 'Key compliance rules every Composition Dealer must configure inside Tally Prime:',
        cards: [
          {
            heading: '1. Enable Composition in F11',
            path: 'F11 > GST > Registration Type: Composition',
            desc: 'Set Turnover Tax Rate (1% for Traders/Manufacturers = 0.5% CGST + 0.5% SGST; 5% Non-AC Restaurants; 6% Mixed Services).',
            accent: '#059669'
          },
          {
            heading: '2. Bill of Supply Rule',
            path: 'F8 Sales > Prints "BILL OF SUPPLY"',
            desc: 'Composition dealers CANNOT charge GST on bills. Invoice header must state: "Composition Taxable Person, not eligible to collect tax on supplies".',
            accent: '#0284c7'
          },
          {
            heading: '3. No ITC & Inter-State Restriction',
            path: 'Local Sales Only (Same State)',
            desc: 'You cannot claim ITC on stock purchases, nor sell goods to other states or via e-commerce operators.',
            accent: '#d97706'
          },
          {
            heading: '4. CMP-08 & GSTR-4 in Tally',
            path: 'Display > Statutory Reports > GST > CMP-08',
            desc: 'View quarterly taxable turnover, pay flat 1% / 5% / 6% via CMP-08 by 18th after quarter-end, and file annual GSTR-4 by 30th April.',
            accent: '#7c3aed'
          }
        ]
      },
      {
        type: 'tally_table',
        title: '4. GST Invoice Types & Statutory Billing Documents in Tally',
        path: 'Vouchers > F8 / F9 / Alt+F5 / Alt+F6 | Ctrl+P',
        subtitle: 'Select the right GST document type depending on registration, returns, price corrections, or transport value:',
        color: '#7c3aed',
        headers: ['Document Type', 'When Used', 'Tally Key / Path', 'Mandatory Fields & Rule'],
        rows: [
          ['Tax Invoice', 'Regular dealer selling taxable goods or services', 'Vouchers > F8 Sales', 'Seller & Buyer GSTIN, Inv No., Date, HSN/SAC, Taxable Value, CGST/SGST/IGST, Total, Sign'],
          ['Bill of Supply', 'Composition dealer OR Exempt / 0% GST items', 'F8 Sales (Bill of Supply)', 'No GST tax split on bill; titled "BILL OF SUPPLY"'],
          ['Credit Note', 'Sales Return by customer OR post-sale discount', 'Vouchers > Alt + F6', 'Reduces Output Tax liability & auto-updates GSTR-1 Table 9B'],
          ['Debit Note', 'Purchase Return to supplier OR extra charge', 'Vouchers > Alt + F5', 'Reduces Input ITC or adjusts supplier balance automatically'],
          ['E-Way Bill', 'Transporting goods worth > ₹50,000', 'F8 > Provide e-Way Bill = Yes', 'Transporter ID, Vehicle No., Distance (km); valid 1 day per 200 km'],
          ['E-Invoice (IRN)', 'B2B sales by firms > ₹5 Cr turnover', 'Alt + E > e-Invoicing (IRP)', 'Generates unique 64-char IRN & QR Code printed directly on Tally invoice']
        ]
      },
      {
        type: 'comparison',
        title: '5. Quick Reference: Tax Invoice (16-Point Check) vs Credit / Debit Note',
        icon: 'ClipboardList',
        color: '#2563eb',
        leftTitle: 'Mandatory Checklist on Every B2B Tax Invoice (Ctrl + P)',
        leftDesc: '1. Word "TAX INVOICE" clearly printed at top\n2. Unique consecutive Invoice Serial Number (max 16 chars)\n3. Date of issue, Supplier Name, Address & 15-digit GSTIN\n4. Buyer Name, State Name & State Code + GSTIN (for B2B)\n5. Place of Supply (crucial for Inter-State IGST)\n6. HSN/SAC Code (4 digits up to ₹5 Cr; 6 digits above ₹5 Cr)\n7. Quantity, Rate, Discount, Taxable Value & Tax split\n8. Authorised Digital / Physical Signature.',
        rightTitle: 'Adjusting Invoices with Credit Note & Debit Note',
        rightDesc: '• Sales Return / Rate Reduction → Issue CREDIT NOTE (Alt + F6):\n  → Reduces Seller Output GST payable in GSTR-1 & GSTR-3B.\n  → Original Invoice No. & Date must be linked in "Provide GST Details".\n• Purchase Return → Issue DEBIT NOTE (Alt + F5):\n  → Reverses Input ITC earlier claimed on F9 Purchase.\n• Remember: Never delete a saved GST invoice with IRN/E-Way Bill — cancel within 24 hrs or issue Credit Note!'
      },
      {
        type: 'practical_sums',
        title: '6. Worked Sums: Inter-State, Composition & Credit Note Invoice Adjustments',
        subtitle: 'Master how amounts change across Inter-State, Composition, and Sales Return scenarios:',
        color: '#2563eb',
        sums: [
          {
            title: 'Sum 1: Same-State vs Inter-State vs Counter Pickup (18% GST)',
            problem: 'Alpha Electronics (Chennai, TN) sells 2 Laptops @ ₹45,000 (₹90,000) at 18% GST to: (A) Coimbatore Buyer (TN), (B) Bengaluru Buyer shipped to Karnataka, (C) Bengaluru visitor picking up at Chennai counter. Identify Tax & Total.',
            steps: [
              'Case A (Coimbatore, TN → TN): Intra-State → CGST 9% (₹8,100) + SGST 9% (₹8,100) = Total ₹1,06,200.',
              'Case B (Shipped to Bengaluru, KA): Inter-State → IGST 18% = ₹16,200 = Total ₹1,06,200.',
              'Case C (Counter Delivery in Chennai): Delivery ends at Chennai counter → Place of Supply is TN → CGST ₹8,100 + SGST ₹8,100!'
            ],
            answer: 'A & C: CGST ₹8,100 + SGST ₹8,100 | B: IGST ₹16,200 (All Grand Total ₹1,06,200)'
          },
          {
            title: 'Sum 2: Composition Trader Tax Calculation (1% CMP-08)',
            problem: 'Sri Murugan Traders opts for Composition Scheme (1% flat tax). In Q1, they purchased ₹2,00,000 goods (+18% GST ₹36,000 paid = ₹2,36,000) and sold goods locally for ₹3,00,000. Find Bill Total, ITC & CMP-08 Tax.',
            steps: [
              'Customer Bill of Supply: ₹3,00,000 (₹0 GST charged on invoice).',
              'Input Tax Credit (ITC): ₹0 (Composition dealers cannot claim the ₹36,000 purchase GST — it adds to cost).',
              'Quarterly Tax Payable (CMP-08): 1% of ₹3,00,000 = ₹3,000 (0.5% CGST ₹1,500 + 0.5% SGST ₹1,500).'
            ],
            answer: 'Customer Bill = ₹3,00,000 (No GST) | ITC = ₹0 | Tax Paid via CMP-08 = ₹3,000'
          },
          {
            title: 'Sum 3: Sales Return Credit Note (Alt + F6) Tax Reversal',
            problem: 'You sold 10 Monitors @ ₹12,000 (₹1,20,000 + 18% CGST/SGST = ₹1,41,600) locally. Customer returns 2 defective Monitors. Pass Credit Note & find revised net Output GST.',
            steps: [
              'Returned Taxable Value: 2 × ₹12,000 = ₹24,000.',
              'Tax Reversed on Credit Note (Alt+F6): CGST 9% = ₹2,160 + SGST 9% = ₹2,160 (Total Credit Note ₹28,320).',
              'Original Output GST (₹21,600) − Reversed Tax (₹4,320) = Revised Net Output GST ₹17,280.'
            ],
            answer: 'Credit Note = ₹28,320 (Tax Reversed ₹4,320) | Net Output GST = ₹17,280'
          }
        ]
      }
    ],
    gstReturnsPaymentSections: [
      {
        type: 'intro',
        title: '1. Monthly GST Filing & Tax Settlement Workflow (D → O → G)',
        content: '• Every Regular GST business follows 5 monthly steps in sequence:\n  1. Up to 11th of Next Month — File GSTR-1: Report all F8 Sales invoices (B2B, B2CL, B2CS, Credit/Debit Notes, HSN).\n  2. 14th of Next Month — Verify GSTR-2B: Check auto-drafted Input Tax Credit (ITC) uploaded by your suppliers.\n  3. End of Month — Pass Adjustment Entry (F7 + Alt+J): Adjust Output GST against eligible Input ITC in Tally.\n  4. Before 20th — Pay Net Cash GST (PMT-06 + F5 Alt+S): Deposit remaining tax (Output − ITC) via Bank.\n  5. By 20th of Next Month — File GSTR-3B: Submit monthly summary return after tax payment (Zero balance!).',
        icon: 'RefreshCw',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'tally_table',
        title: '2. GSTR-1 Complete Report Tables (Outward Sales Return)',
        path: 'Gateway of Tally > D > O > G > GSTR-1 | Alt + E',
        subtitle: 'GSTR-1 only reports SALES (Outward Supplies) & Credit/Debit Notes. Verify Uncertain Transactions = 0 before exporting JSON:',
        color: '#2563eb',
        headers: ['GSTR-1 Table', 'Supply Category', 'Tally Condition', 'Example'],
        rows: [
          ['Table 4A / 4B (B2B)', 'Sales to Registered Dealers (with GSTIN)', 'Party Type = Regular & valid 15-digit GSTIN', 'Sale ₹50,000 + GST to Murugan Tech (33...)'],
          ['Table 5A (B2C Large)', 'Inter-State Unregistered Sales > ₹2,50,000', 'Consumer/Unreg + Different State + Inv > ₹2.5L', 'TN shop sells ₹3,00,000 TV to Kerala individual'],
          ['Table 7 (B2C Small)', 'All Local Consumer Sales + Inter-State ≤ ₹2.5L', 'Consumer / Cash / Unregistered party', 'Retail counter sale ₹15,000 in Chennai'],
          ['Table 9B (CDNR / CDNUR)', 'Credit Notes (Sales Returns) & Debit Notes', 'Alt + F6 Credit Note / Alt + F5 Debit Note', 'Customer returns 2 Monitors worth ₹24,000'],
          ['Table 8 (Nil / Exempt)', '0% Tax, Exempt & Non-GST Sales', 'Item Taxability = Exempt / Nil Rated', 'Selling printed educational books (0%)'],
          ['Table 12 (HSN Summary)', 'Quantity & Tax Totals grouped by HSN/SAC', 'Auto-pulled from Stock Item HSN master', 'HSN 8528 — 25 Monitors — ₹3,00,000']
        ]
      },
      {
        type: 'tally_table',
        title: '3. GSTR-3B Monthly Summary Tables (Liability, ITC & Payment)',
        path: 'Gateway of Tally > D > O > G > GSTR-3B',
        subtitle: 'GSTR-3B combines your Sales Tax Liability, Purchase ITC Credit, and Net Cash Paid in one summary return:',
        color: '#7c3aed',
        headers: ['GSTR-3B Table', 'What It Shows', 'Tally Source', 'Action Check'],
        rows: [
          ['Table 3.1 (Outward Supplies)', 'Total Taxable Sales & Output IGST / CGST / SGST', 'All F8 Sales & Alt+F6 Credit Notes', 'Must match GSTR-1 total tax exactly'],
          ['Table 3.2 (Inter-State B2C/Comp)', 'Breakup of Inter-state Unregistered & Composition sales', 'Inter-state Consumer F8 vouchers', 'Subset of Table 3.1 (auto-filled)'],
          ['Table 4 (Eligible ITC)', 'Input IGST / CGST / SGST Credit minus Reversals', 'F9 Purchases + GSTR-2B match', 'Blocked ITC u/s 17(5) (e.g. food/cars) excluded'],
          ['Table 5 (Exempt Purchases)', 'Purchases from Composition / Exempt / Nil dealers', 'F9 Exempt / Composition bills', 'No ITC claimed on these bills'],
          ['Table 6.1 (Payment of Tax)', 'Tax paid via ITC Set-off vs Cash Challan (PMT-06)', 'F7 Adjustment + F5 Stat Payment', 'After F5 payment, Net Payable = ₹0']
        ]
      },
      {
        type: 'comparison',
        title: '4. GST Adjustment Entry (F7 + Alt + J) & Statutory ITC Set-Off Rules',
        icon: 'ClipboardList',
        color: '#0f766e',
        leftTitle: 'Rule 88A: Legal Order of ITC Utilization',
        leftDesc: 'Follow this strict government priority when offsetting Output Tax with Input ITC:\n1. Use INPUT IGST First:\n   → Offset Output IGST first.\n   → Remaining Input IGST can offset Output CGST & Output SGST in ANY order!\n2. Use INPUT CGST Next:\n   → Offset Output CGST first, then Output IGST.\n   → ❌ NEVER use Input CGST to pay Output SGST!\n3. Use INPUT SGST Last:\n   → Offset Output SGST first, then Output IGST.\n   → ❌ NEVER use Input SGST to pay Output CGST!',
        rightTitle: 'Recording GST Adjustment in Tally (F7 + Alt + J)',
        rightDesc: 'Pathway: Vouchers > F7 Journal > Press Alt + J (Stat Adjustment)\n• Type of Duty/Tax: GST\n• Nature of Adjustment: Decrease of Tax Liability (or Set-off of Input Tax Credit)\n• Sample Journal Entry:\n  Dr Output CGST A/c .... ₹18,000\n  Dr Output SGST A/c .... ₹18,000\n  Dr Output IGST A/c .... ₹10,800\n     Cr Input CGST A/c .... ₹18,000\n     Cr Input SGST A/c .... ₹18,000\n     Cr Input IGST A/c .... ₹10,800\n• Clears Input Tax balances so only Net Cash Tax remains in Output ledgers!'
      },
      {
        type: 'tally_path_cards',
        title: '5. GST Payment Process (PMT-06 Challan & F5 + Alt + S in Tally)',
        color: '#d97706',
        summary: 'After ITC adjustment in F7, pay the remaining balance to the Government and record it in Tally:',
        cards: [
          {
            heading: 'Step 1: Fix "Uncertain Transactions"',
            path: 'GSTR-1 / 3B > Drill down Errors',
            desc: 'Before calculating tax, open Uncertain Transactions (Corrections Needed), fix missing HSN/GSTIN/State, so count = 0.',
            accent: '#dc2626'
          },
          {
            heading: 'Step 2: Create PMT-06 Challan',
            path: 'gst.gov.in > Services > Payments > Challan',
            desc: 'Enter Tax (CGST, SGST, IGST) net cash amounts, generate 14-digit CPIN, and pay via Net Banking / NEFT / UPI.',
            accent: '#2563eb'
          },
          {
            heading: 'Step 3: Tally Stat Payment (F5)',
            path: 'Vouchers > F5 Payment > Press Alt + S',
            desc: 'Select Tax Type: GST | Period: Month Dates | Payment Type: Regular. Dr Tax Ledgers (CGST/SGST/IGST) | Cr Bank A/c. Enter CPIN/CIN in GST details.',
            accent: '#059669'
          },
          {
            heading: 'Step 4: Late Fee & Interest Rule',
            path: 'Due: 11th (GSTR-1) & 20th (GSTR-3B)',
            desc: 'Late GSTR-3B filing attracts ₹50/day late fee (₹20/day for Nil returns) + 18% p.a. interest on net cash tax paid late!',
            accent: '#d97706'
          }
        ]
      },
      {
        type: 'practical_sums',
        title: '6. Worked Sums: GSTR-1, GSTR-3B, ITC Adjustment (F7) & Payment (F5)',
        subtitle: 'Practice end-to-end ITC cross-utilization, F7 journal adjustment, F5 payment, and penalty math:',
        color: '#059669',
        sums: [
          {
            title: 'Sum 1: Full ITC Cross-Utilization Set-Off, F7 Entry & F5 Net Cash Payment',
            problem: 'For April, Output Tax collected on Sales = IGST ₹18,000, CGST ₹25,000, SGST ₹25,000. Eligible Input ITC on Purchases = IGST ₹30,000, CGST ₹10,000, SGST ₹10,000. Compute ITC Adjustment (F7) and Net Cash Payable (F5).',
            steps: [
              'Step 1 (Exhaust Input IGST ₹30,000): Pays ₹18,000 Output IGST completely (Balance Input IGST = ₹12,000 left). Split remaining ₹12,000 equally: ₹6,000 to Output CGST + ₹6,000 to Output SGST.',
              'Step 2 (Apply Input CGST ₹10,000 & SGST ₹10,000): Output CGST remaining = ₹25,000 − ₹6,000 (IGST) − ₹10,000 (CGST) = ₹9,000 Cash. Output SGST remaining = ₹25,000 − ₹6,000 (IGST) − ₹10,000 (SGST) = ₹9,000 Cash.',
              'Step 3 (F7 + Alt+J Adjustment): Dr Output IGST ₹18,000 + Dr Output CGST ₹16,000 + Dr Output SGST ₹16,000 | Cr Input IGST ₹30,000 + Cr Input CGST ₹10,000 + Cr Input SGST ₹10,000 (Total ITC Set-off = ₹50,000).',
              'Step 4 (F5 + Alt+S Payment): Dr Output CGST ₹9,000 + Dr Output SGST ₹9,000 | Cr Bank A/c ₹18,000.'
            ],
            answer: 'ITC Adjusted (F7) = ₹50,000 | Net Cash Paid via PMT-06 / F5 = ₹18,000 (CGST ₹9,000 + SGST ₹9,000)'
          },
          {
            title: 'Sum 2: Classify Invoices into Correct GSTR-1 Tables',
            problem: 'A TN dealer raises 3 invoices in May: (1) ₹1,00,000 + 18% GST to B2B Registered Chennai buyer, (2) ₹3,00,000 + 18% GST to an Unregistered individual in Bengaluru, (3) ₹18,000 + 18% GST walk-in cash retail sale in Madurai. Place each in GSTR-1.',
            steps: [
              'Invoice 1 (Registered B2B with GSTIN): Goes to Table 4 (B2B Invoices) — Taxable ₹1,00,000, Tax ₹18,000.',
              'Invoice 2 (Inter-State Unregistered > ₹2.5L): Goes to Table 5A (B2C Large) — Taxable ₹3,00,000, IGST ₹54,000.',
              'Invoice 3 (Local Consumer Retail): Goes to Table 7 (B2C Small) — Taxable ₹18,000, Tax ₹3,240.'
            ],
            answer: 'GSTR-1 Total Outward Taxable = ₹4,18,000 | Total Output Tax = ₹75,240 (Also reported in GSTR-3B Table 3.1)'
          },
          {
            title: 'Sum 3: Late Filing Fee & 18% Interest on Delayed GST Payment',
            problem: 'Net Cash GST payable for April is ₹40,000 (Due date: 20th May). Business files GSTR-3B and pays tax 5 days late on 25th May. Compute Late Fee & Interest (rounded to nearest rupee).',
            steps: [
              'Late Fee (5 days × ₹50/day for normal taxable return): 5 × ₹50 = ₹250 (₹125 CGST + ₹125 SGST).',
              'Interest u/s 50 (18% p.a. on Net Cash Tax ₹40,000 for 5 days): ₹40,000 × 18% × (5 / 365) = ₹98.63 ≈ ₹99.',
              'Total Extra Penalty Paid in Cash Ledger = ₹250 + ₹99 = ₹349.'
            ],
            answer: 'Late Fee = ₹250 + Interest = ₹99 → Total Extra Cash Outflow = ₹349 (Recorded under Interest & Late Fee in F5)'
          }
        ]
      }
    ],
    demonstration: `Tally Prime GST Voucher & Filing Keystroke Walkthrough:
1. Local / Inter-State Purchase  : Gateway > Vouchers > F9 (Item Invoice) → Enter Bill No. → Party → Items → CGST+SGST / IGST → Ctrl + A.
2. Local / Inter-State Sales     : Gateway > Vouchers > F8 (Item Invoice) → Customer → Items → CGST+SGST / IGST → Alt + A (Check Tax) → Ctrl + P (Invoice).
3. Sales / Purchase Returns      : Gateway > Vouchers > Alt + F6 (Credit Note) / Alt + F5 (Debit Note) → Link Original Inv No. → Ctrl + A.
4. Check Returns & Uncertain Tx  : Gateway > Display (D) > Statutory (O) > GST Reports (G) > GSTR-1 / GSTR-3B.
5. Monthly ITC Set-off Entry     : Gateway > Vouchers > F7 (Journal) > Alt + J (Stat Adjustment → GST → Set-off ITC) → Ctrl + A.
6. Monthly Govt Tax Payment      : Gateway > Vouchers > F5 (Payment) > Alt + S (Stat Payment → GST → Regular) → Enter CPIN/Bank → Ctrl + A.`,
    realWorldExample: `Murugan Electronics in Salem, Tamil Nadu sells computer systems. In a single morning, they raise a local B2B invoice to a Salem engineering college (charging CGST ₹18,000 + SGST ₹18,000) and an interstate invoice to a software development company in Bengaluru, Karnataka (charging IGST ₹36,000). Tally calculates the taxes instantly and prints standardized GST tax invoices with HSN 8471 summaries.`,
    practicalSums: [
      {
        title: 'Voucher Sum 1: Local Intra-State Purchase Entry (F9 — CGST + SGST)',
        problem: 'Sunlight Electronics (Chennai, TN) supplies 20 Dell 24" Monitors @ ₹10,000 each (HSN 8528, 18% GST) to your Tamil Nadu company. Write the exact F9 Purchase Voucher amounts.',
        tallyPath: 'Gateway of Tally > Vouchers > F9 Purchase (Item Invoice)',
        steps: [
          'Step 1 (Item Taxable Value): 20 × ₹10,000 = ₹2,00,000 (Debit GST Purchases).',
          'Step 2 (Same State TN → TN): Input CGST @ 9% = ₹18,000 Dr | Input SGST @ 9% = ₹18,000 Dr.',
          'Step 3 (Total Supplier Credit): Credit Sunlight Electronics = ₹2,36,000.'
        ],
        answer: 'Dr Purchases ₹2,00,000 + Dr CGST ₹18,000 + Dr SGST ₹18,000 | Cr Sunlight ₹2,36,000'
      },
      {
        title: 'Voucher Sum 2: Inter-State Purchase Entry (F9 — IGST)',
        problem: 'Logitech India (Mumbai, Maharashtra) supplies 50 Wireless Keyboard Combos @ ₹1,200 each (18% GST) to your Tamil Nadu company. Compute F9 Purchase entry & IGST.',
        tallyPath: 'Gateway of Tally > Vouchers > F9 Purchase (Item Invoice)',
        steps: [
          'Step 1 (Taxable Value): 50 × ₹1,200 = ₹60,000 (Debit GST Purchases).',
          'Step 2 (Maharashtra → Tamil Nadu): Apply Input IGST @ 18% = ₹10,800 Dr.',
          'Step 3 (Total Supplier Credit): Credit Logitech India = ₹70,800.'
        ],
        answer: 'Dr Purchases ₹60,000 + Dr IGST ₹10,800 | Cr Logitech India ₹70,800'
      },
      {
        title: 'Voucher Sum 3: Mixed-Rate F8 Sales Bill Using Tax Analysis (Alt + A)',
        problem: 'City Digital Solutions (Madurai, TN) buys two items on ONE local F8 Sales Invoice: Item A ₹10,000 (12% GST) and Item B ₹20,000 (18% GST). Use Alt + A breakdown to find total CGST, SGST & Invoice Total.',
        tallyPath: 'Vouchers > F8 Sales > Press Alt + A (Tax Analysis) > Alt + F1',
        steps: [
          'Item A (₹10,000 @ 12%): CGST 6% = ₹600 | SGST 6% = ₹600.',
          'Item B (₹20,000 @ 18%): CGST 9% = ₹1,800 | SGST 9% = ₹1,800.',
          'Combined Invoice Tax: CGST = ₹600 + ₹1,800 = ₹2,400 | SGST = ₹2,400.'
        ],
        answer: 'Taxable ₹30,000 + CGST ₹2,400 + SGST ₹2,400 = Grand Bill ₹34,800'
      },
      {
        title: 'Voucher Sum 4: Monthly Input ITC vs Output GST Settlement',
        problem: 'From Sum 1 & Sum 2 Purchases, Total Input ITC = ₹36,000 (CGST/SGST) + ₹10,800 (IGST) = ₹46,800. During the month, total F8 Sales collected ₹60,000 Output GST. Find Net Tax Payable in GSTR-3B.',
        tallyPath: 'Display More Reports > Statutory Reports > GST Reports > GSTR-3B',
        steps: [
          'Total Input ITC Available (F9 Purchases) = ₹36,000 + ₹10,800 = ₹46,800.',
          'Total Output GST Liability (F8 Sales) = ₹60,000.',
          'Net Cash GST Payable = ₹60,000 − ₹46,800 = ₹13,200.'
        ],
        answer: 'Total Input ITC = ₹46,800 | Net Cash GST Payable to Govt = ₹13,200 ✅'
      }
    ],
    interactiveSums: [
      {
        id: 'd25_s1',
        badge: 'F9 Local Purchase • 18%',
        title: 'Chennai Supplier SSD Purchase (F9)',
        problem: 'Bought 10 NVMe SSDs @ ₹4,000 each from a Chennai (TN) supplier for your Tamil Nadu shop (18% GST). Calculate Taxable Value, CGST, SGST & Total Supplier Bill.',
        choiceLabel: '1. Pick Voucher & Tax Type',
        options: ['F9 Purchase (CGST + SGST)', 'F9 Purchase (IGST)', 'F8 Sales (CGST + SGST)'],
        correctOption: 'F9 Purchase (CGST + SGST)',
        fields: [
          { key: 'base', label: 'Taxable Value (10×4,000) ₹', answer: 40000 },
          { key: 'cgst', label: 'Input CGST (9%) ₹', answer: 3600 },
          { key: 'sgst', label: 'Input SGST (9%) ₹', answer: 3600 },
          { key: 'total', label: 'Total Purchase Bill ₹', answer: 47200 }
        ],
        steps: [
          'Taxable Value = 10 × ₹4,000 = ₹40,000.',
          'Same State (TN → TN) Purchase → F9 with Input CGST (9% = ₹3,600) + Input SGST (9% = ₹3,600).',
          'Total Purchase Bill payable to Supplier = ₹40,000 + ₹7,200 = ₹47,200.'
        ]
      },
      {
        id: 'd25_s2',
        badge: 'F9 Inter-State Purchase • 18%',
        title: 'Mumbai Supplier USB Drive Purchase (F9)',
        problem: 'Bought 100 USB Drives @ ₹500 each from a Mumbai (Maharashtra) distributor to Tamil Nadu (18% GST). Calculate Taxable Value, IGST & Total Bill.',
        choiceLabel: '1. Pick Voucher & Tax Type',
        options: ['F9 Purchase (IGST 18%)', 'F9 Purchase (CGST+SGST)', 'F8 Sales (IGST 18%)'],
        correctOption: 'F9 Purchase (IGST 18%)',
        fields: [
          { key: 'base', label: 'Taxable Value (100×500) ₹', answer: 50000 },
          { key: 'igst', label: 'Input IGST (18%) ₹', answer: 9000 },
          { key: 'total', label: 'Total Purchase Bill ₹', answer: 59000 }
        ],
        steps: [
          'Taxable Value = 100 × ₹500 = ₹50,000.',
          'Maharashtra to Tamil Nadu crosses state border → F9 Purchase with 18% IGST = ₹9,000.',
          'Total Bill = ₹50,000 + ₹9,000 = ₹59,000.'
        ]
      },
      {
        id: 'd25_s3',
        badge: 'F8 Local Sale • 18%',
        title: 'Madurai Buyer Laptop Invoice (F8)',
        problem: 'Sold 4 Laptops @ ₹35,000 each to a registered buyer in Madurai (TN → TN) at 18% GST. Compute Taxable Value, CGST, SGST & Invoice Total.',
        choiceLabel: '1. Pick Voucher & Tax Type',
        options: ['F8 Sales (CGST + SGST)', 'F8 Sales (IGST)', 'F9 Purchase (CGST + SGST)'],
        correctOption: 'F8 Sales (CGST + SGST)',
        fields: [
          { key: 'base', label: 'Taxable Value (4×35,000) ₹', answer: 140000 },
          { key: 'cgst', label: 'Output CGST (9%) ₹', answer: 12600 },
          { key: 'sgst', label: 'Output SGST (9%) ₹', answer: 12600 },
          { key: 'total', label: 'Total Sales Invoice ₹', answer: 165200 }
        ],
        steps: [
          'Taxable Value = 4 × ₹35,000 = ₹1,40,000.',
          'Same State (TN → TN) → Output CGST 9% = ₹12,600 | Output SGST 9% = ₹12,600.',
          'Grand Invoice Total = ₹1,40,000 + ₹25,200 = ₹1,65,200.'
        ]
      },
      {
        id: 'd25_s4',
        badge: 'F8 Inter-State Sale • 18%',
        title: 'Bengaluru Buyer Printer Invoice (F8)',
        problem: 'Sold 5 Laser Printers @ ₹16,000 each from Chennai (TN) to Bengaluru (Karnataka) at 18% GST. Compute Taxable Value, IGST & Grand Invoice Total.',
        choiceLabel: '1. Pick Voucher & Tax Type',
        options: ['F8 Sales (IGST 18%)', 'F8 Sales (CGST + SGST)', 'F5 Payment'],
        correctOption: 'F8 Sales (IGST 18%)',
        fields: [
          { key: 'base', label: 'Taxable Value (5×16,000) ₹', answer: 80000 },
          { key: 'igst', label: 'Output IGST (18%) ₹', answer: 14400 },
          { key: 'total', label: 'Total Sales Invoice ₹', answer: 94400 }
        ],
        steps: [
          'Taxable Value = 5 × ₹16,000 = ₹80,000.',
          'Tamil Nadu to Karnataka → Output IGST @ 18% = ₹14,400.',
          'Total Invoice = ₹80,000 + ₹14,400 = ₹94,400.'
        ]
      },
      {
        id: 'd25_s5',
        badge: 'Mixed Slab F8 • Alt + A',
        title: 'Multi-Rate Local Sales Invoice Check',
        problem: 'On ONE local Tamil Nadu F8 Sales Invoice: Item A ₹20,000 (12% GST) + Item B ₹30,000 (18% GST). Find total GST on Item A, total GST on Item B & Grand Total.',
        choiceLabel: '1. Shortcut to Check Item-wise Tax in Tally?',
        options: ['Alt + A (Tax Analysis)', 'F4 Contra', 'Alt + D'],
        correctOption: 'Alt + A (Tax Analysis)',
        fields: [
          { key: 'taxA', label: 'Item A Total GST (12%) ₹', answer: 2400 },
          { key: 'taxB', label: 'Item B Total GST (18%) ₹', answer: 5400 },
          { key: 'total', label: 'Grand Invoice Total ₹', answer: 57800 }
        ],
        steps: [
          'Item A Tax (12% of ₹20,000) = ₹2,400 (₹1,200 CGST + ₹1,200 SGST).',
          'Item B Tax (18% of ₹30,000) = ₹5,400 (₹2,700 CGST + ₹2,700 SGST).',
          'Grand Total = ₹20,000 + ₹30,000 + ₹2,400 + ₹5,400 = ₹57,800.'
        ]
      },
      {
        id: 'd25_s6',
        badge: 'GSTR-3B Net Tax Check',
        title: 'Combine Sum 1–4 Purchases vs Sales ITC',
        problem: 'From Sums 1–4 above: Input GST paid on F9 Purchases = ₹7,200 (Sum 1) + ₹9,000 (Sum 2). Output GST collected on F8 Sales = ₹25,200 (Sum 3) + ₹14,400 (Sum 4). Find Net Payable.',
        choiceLabel: '1. Select Net Liability Formula',
        options: ['Output GST − Input ITC', 'Input ITC + Output GST', 'Only Sales Tax Paid'],
        correctOption: 'Output GST − Input ITC',
        fields: [
          { key: 'input', label: 'Total Input ITC (7,200+9,000) ₹', answer: 16200 },
          { key: 'output', label: 'Total Output GST (25,200+14,400) ₹', answer: 39600 },
          { key: 'net', label: 'Net Cash GST Payable ₹', answer: 23400 }
        ],
        steps: [
          'Total Input ITC (F9 Purchases) = ₹7,200 + ₹9,000 = ₹16,200.',
          'Total Output GST (F8 Sales) = ₹25,200 + ₹14,400 = ₹39,600.',
          'Net Cash GST Payable = ₹39,600 − ₹16,200 = ₹23,400.'
        ]
      }
    ],
    aiActivity: `AI Task: Determine whether a transaction is local/interstate based on the given details.

Copy and paste this prompt into your AI Assistant:
---
"Act as a senior GST Taxation Auditor and Tally Specialist.

Here is a raw list of 6 commercial transactions conducted by 'Southern Tech Distributors' (Registered in Tamil Nadu, State Code 33):

1. Purchased 100 units of Computer RAM from 'Kingston Technologies' located in Chennai (TN) for ₹2,00,000 (HSN: 8473, GST: 18%).
2. Purchased 50 units of Graphics Cards from 'NVIDIA Distribution India' located in Mumbai (Maharashtra, State Code 27) for ₹15,00,000 (HSN: 8471, GST: 18%).
3. Sold 20 units of RAM to 'Kovai Tech Labs' in Coimbatore (TN) for ₹60,000.
4. Sold 10 Graphics Cards to 'Hyderabad Gaming Arena' in Hyderabad (Telangana, State Code 36) for ₹4,20,000.
5. Billed ₹50,000 Annual Maintenance Support Services (SAC: 9983, GST: 18%) to a client in Tiruchirappalli (TN).
6. Sold 5 Graphics Cards to a walk-in retail consumer from Bangalore who requested delivery at the Chennai retail showroom counter.

Please provide:
1. Place of Supply (POS) identification for each transaction.
2. Classification: Local Intra-State vs Interstate Supply.
3. The exact Tax Ledgers to select in Tally Prime (Input/Output CGST + SGST vs IGST).
4. Calculated Tax Amounts and Total Invoice Value for each entry.
5. Explanation of why Transaction 6 is treated based on counter delivery rules under GST Section 10."
---`,
    handsOnTask: "Open Tally Prime -> Record 1 Local Purchase (F9) with CGST+SGST, 1 Interstate Purchase (F9) with IGST, 1 Local Sales (F8) with CGST+SGST, and 1 Interstate Sales (F8) with IGST. Open Tax Analysis (Alt+A) on each invoice to verify line-item tax calculation.",
    assignment: `Assignment 23: Complete Local & Interstate GST Transaction Recording
1. Open Company 'National Electronics & Gadgets' in Tally Prime.
2. Record 2 Intra-State Purchases (F9) from local Chennai vendors (CGST + SGST).
3. Record 2 Inter-State Purchases (F9) from Maharashtra and Karnataka vendors (IGST).
4. Record 3 Intra-State Sales Invoices (F8) to local registered customers and walk-in consumers.
5. Record 2 Inter-State Sales Invoices (F8) to registered debtors in Andhra Pradesh and Kerala.
6. Print/Export 1 Local Tax Invoice and 1 Interstate Tax Invoice showing the HSN Summary table.
7. Submit the invoice copies and the Tax Analysis (Alt+A) verification screenshots.`,
    quiz: [
      {
        q: "In an Intra-State sales invoice within Tamil Nadu, what happens if the billing clerk mistakenly selects the 'IGST' ledger instead of CGST/SGST?",
        opts: ["Tally detects the state match and leaves the IGST amount as ₹0.00 (blank) to prevent incorrect tax calculation", "Tally charges double tax", "Tally crashes the software", "Tally changes the company state"],
        ans: 0,
        exp: "Tally Prime contains built-in statutory validation: Selecting IGST for a local party results in ₹0.00 tax."
      },
      {
        q: "Which shortcut key opens the 'Tax Analysis' sub-screen during Sales or Purchase voucher entry in Tally Prime?",
        opts: ["Alt + A (or Alt + F10 depending on version)", "Ctrl + P", "Alt + F2", "Ctrl + Alt + V"],
        ans: 0,
        exp: "Alt + A (Tax Analysis) displays the item-wise tax breakdown, taxable values, and applicable tax percentages."
      },
      {
        q: "Which essential statutory element must be printed on every B2B GST Tax Invoice by law?",
        opts: ["HSN/SAC code summary, Seller & Buyer GSTIN, and separate CGST/SGST/IGST tax breakdowns", "Employee birthday", "Company bank login password", "Stock godown map"],
        ans: 0,
        exp: "GST law strictly mandates HSN summaries, valid GSTINs of both parties, invoice serial numbers, and tax itemization."
      },
      {
        q: "When a company in Delhi sells goods to a customer in Gurugram (Haryana), what type of tax is charged on the invoice?",
        opts: ["IGST (Integrated GST)", "CGST and UTGST", "SGST only", "VAT"],
        ans: 0,
        exp: "Supplies between two different states/UTs (Delhi to Haryana) represent inter-state trade and attract IGST."
      },
      {
        q: "How does Tally Prime handle an invoice containing two items with different GST rates (e.g., Item A at 5% and Item B at 18%)?",
        opts: ["It automatically computes 5% on Item A and 18% on Item B, aggregating the correct totals into the common CGST and SGST ledgers", "It averages the rate to 11.5%", "It rejects the invoice", "It applies 28% to both"],
        ans: 0,
        exp: "Tally calculates multi-rate invoices accurately by applying the individual GST rate assigned to each stock item."
      }
    ],
    reflection: [
      "I can record Local Purchases and Sales with automatic CGST and SGST calculations.",
      "I can record Interstate Purchases and Sales with automatic IGST calculations.",
      "I know how to use Tax Analysis (Alt+A) to verify line-item tax breakdowns.",
      "I can resolve ₹0.00 tax calculation errors in Tally invoices."
    ]
  },
  day24: {
    title: "Day 26 — GST Return Audit, GSTR-2B Reconciliation & Month-End Settlement",
    objectives: [
      "Run the 5-step month-end GST pre-filing audit inside Tally Prime (D → O → G).",
      "Locate and resolve all 'Uncertain Transactions (Corrections Needed)' until count = 0.",
      "Reconcile Tally Purchase Vouchers against portal GSTR-2B to separate Claimable vs Blocked ITC.",
      "Execute exact screen-by-screen entries for F7 Stat Adjustment (Alt + J) and F5 Stat Payment (Alt + S).",
      "Solve practical reconciliation, ITC cross-utilization, net challan, and late-penalty sums."
    ],
    explanation: `Day 26 focuses purely on hands-on execution: auditing Tally GST reports before due dates, clearing Uncertain Transactions to zero, matching your purchase register with GSTR-2B, and posting the exact F7 ITC Adjustment and F5 Bank Challan settlement vouchers.`,
    explanationSections: [
      {
        type: 'tally_path_cards',
        title: '1. 5-Step Month-End GST Audit Workflow (Tally Steps Only)',
        color: '#2563eb',
        summary: 'Follow these 5 steps every month between the 10th and 20th inside Gateway > Display More Reports > GST Reports (D → O → G):',
        cards: [
          {
            heading: 'Step 1: Zero Uncertain Tx',
            path: 'D → O → G → GSTR-1 / 3B',
            desc: 'Drill into "Uncertain Transactions (Corrections needed)" and fix all flagged bills until count = 0.',
            accent: '#dc2626'
          },
          {
            heading: 'Step 2: Export GSTR-1 JSON',
            path: 'GSTR-1 > Alt + E (JSON) by 11th',
            desc: 'Verify B2B, B2CL, B2CS & HSN Summary totals match your Sales Register, then export JSON for GST portal.',
            accent: '#2563eb'
          },
          {
            heading: 'Step 3: Match GSTR-2B ITC',
            path: 'D → O → G → B (GSTR-2B Rec)',
            desc: 'Import portal GSTR-2B JSON on 14th. Claim ITC ONLY on matched bills; hold missing supplier bills.',
            accent: '#7c3aed'
          },
          {
            heading: 'Step 4: Adjust ITC (F7)',
            path: 'Vouchers > F7 > Alt + J (Stat Adj)',
            desc: 'Offset Output IGST/CGST/SGST against Input ITC using Rule 88A so only net cash liability remains.',
            accent: '#0f766e'
          },
          {
            heading: 'Step 5: Pay & File 3B (F5)',
            path: 'Vouchers > F5 > Alt + S (by 20th)',
            desc: 'Pay PMT-06 challan online, record F5 Stat Payment in Tally, and check GSTR-3B Net Cash Payable = ₹0.',
            accent: '#059669'
          }
        ]
      },
      {
        type: 'tally_table',
        title: '2. Fixing "Uncertain Transactions" — Error-to-Fix Reference',
        path: 'GSTR-1 / GSTR-3B > Uncertain Transactions > Enter',
        subtitle: 'Tally holds incomplete bills out of your return under Uncertain Transactions. Fix them in 10 seconds:',
        color: '#d97706',
        headers: ['Error Flagged in Tally', 'Why It Happened', 'Exact Tally Fix'],
        rows: [
          ['GSTIN / UIN Invalid or Not Specified', 'Typo in 15-digit GSTIN or B2B party left blank', 'Press Enter on row → type valid 15-digit GSTIN → Ctrl + A'],
          ['HSN / SAC Code Not Specified', 'Stock item / service ledger missing HSN/SAC', 'Press Enter → enter 4/6-digit HSN/SAC & tax rate → Ctrl + A'],
          ['Mismatch in State / Place of Supply', 'Party State wrong or changed inside voucher', 'Correct Party State in Ledger Master or Voucher Details'],
          ['Tax Amount Modified Manually', 'User overrode auto-calculated CGST/SGST/IGST', 'Press Enter → Alt + A to inspect → accept Tally computed tax']
        ]
      },
      {
        type: 'tally_table',
        title: '3. GSTR-2B Reconciliation & Blocked ITC Check (D → O → G → B)',
        path: 'Display > Statutory Reports > GST Reports > GSTR-2B Reconciliation',
        subtitle: 'On the 14th of every month, match Tally F9 Purchase bills with the Government GSTR-2B statement:',
        color: '#7c3aed',
        headers: ['Reconciliation Status', 'What It Means', 'Action Before Filing GSTR-3B'],
        rows: [
          ['Reconciled / Matched ✅', 'Supplier uploaded bill & amounts match Tally', 'Claim 100% ITC in GSTR-3B Table 4'],
          ['Available Only in Books ⚠️', 'You entered F9 Purchase, supplier has NOT filed GSTR-1', 'HOLD ITC — follow up with supplier before claiming'],
          ['Available Only in Portal 🔍', 'Supplier uploaded bill missing in your Tally books', 'Enter missing F9 bill if genuine business expense'],
          ['Blocked Credit u/s 17(5) ❌', 'Personal car, food/catering, club, personal repairs', 'Cannot claim ITC even if GST paid & shown in 2B']
        ]
      },
      {
        type: 'comparison',
        title: '4. Exact Tally Screen Prompts: F7 Stat Adjustment vs F5 Stat Payment',
        leftTitle: 'F7 Journal + Alt + J (ITC Set-off Entry)',
        leftDesc: '1. Gateway > Vouchers > F7 (Journal) → Press Alt + J.\n2. Type of Duty/Tax: GST\n3. Nature of Adjustment: Decrease of Tax Liability (Set-off ITC)\n4. Debit: Output CGST / SGST / IGST A/c\n5. Credit: Input CGST / SGST / IGST A/c\n6. Save with Ctrl + A.',
        rightTitle: 'F5 Payment + Alt + S (PMT-06 Challan Entry)',
        rightDesc: '1. Gateway > Vouchers > F5 (Payment) → Press Alt + S.\n2. Tax Type: GST | Period From–To: Month Dates\n3. Payment Type: Regular (or Interest / Late Fee)\n4. Debit: Output CGST / SGST / IGST (Net Cash due)\n5. Credit: Bank Current Account\n6. Enter CPIN / CIN / Bank Name → Ctrl + A.'
      }
    ],
    demonstration: `Hands-On Month-End Audit Keystrokes (TallyPrime):
1. Check Return Health : D → O → G → R (Track GST Return Activities) → clear Uncertain Transactions to 0.
2. Reconcile GSTR-2B   : D → O → G → B → Alt + O (Import Portal JSON) → verify Matched vs Unmatched ITC.
3. Export GSTR-1       : D → O → G → 1 → Alt + E (Export) → E-Return → JSON Format → Save for 11th upload.
4. Pass F7 ITC Set-off : V → F7 → Alt + J (GST → Set-off ITC) → Dr Output Tax / Cr Input Tax → Ctrl + A.
5. Pass F5 Govt Challan: V → F5 → Alt + S (GST → Regular → Dates) → Dr Balance Tax / Cr Bank A/c → Ctrl + A.
6. Final Zero Check    : Re-open D → O → G → 3 (GSTR-3B) → verify Net Tax Payable = ₹0.00!`,
    realWorldExample: `Supreme Traders finishes April with ₹1,20,000 Output Tax in GSTR-1. Opening Tally GSTR-2B Reconciliation (D → O → G → B) shows ₹80,000 Matched ITC and 1 Missing Supplier Bill (₹6,000 held back until next month) plus 2 Missing-HSN errors fixed in 2 minutes. They offset ₹80,000 in F7 (Alt + J) and pay ₹40,000 via PMT-06 & F5 (Alt + S), leaving ₹0.00 balance in GSTR-3B.`,
    practicalSums: [
      {
        title: 'Audit Sum 1: GSTR-2B Claimable ITC vs Held & Blocked ITC',
        problem: 'In May, your Tally F9 Purchase Register shows ₹50,000 total Input GST: (a) ₹38,000 Matched in GSTR-2B, (b) ₹7,000 supplier has NOT uploaded in GSTR-2B yet, (c) ₹5,000 GST paid on staff lunch catering (Sec 17(5)). If Output GST = ₹62,000, find Net Cash GST Payable.',
        tallyPath: 'D → O → G → B (GSTR-2B Reconciliation)',
        steps: [
          'Claimable ITC = ONLY Matched eligible bills = ₹38,000.',
          'Hold ₹7,000 (missing in GSTR-2B) and Disallow ₹5,000 (Blocked Credit u/s 17(5) food/catering).',
          'Net Cash GST Payable = Output GST ₹62,000 − Claimable ITC ₹38,000 = ₹24,000.'
        ],
        answer: 'Claimable ITC = ₹38,000 | Held = ₹7,000 | Blocked = ₹5,000 | Net Cash Due = ₹24,000'
      },
      {
        title: 'Audit Sum 2: Uncertain Transactions Fix Before GSTR-1 Export',
        problem: 'Tally GSTR-1 shows "Included in Return: 12 bills (₹1,80,000 Output Tax)" and "Uncertain Transactions: 2 bills" — Bill A (₹40,000 + 18% GST, missing HSN) and Bill B (₹25,000 + 12% GST, wrong buyer GSTIN). After fixing both in Tally, what is final GSTR-1 Output Tax?',
        tallyPath: 'D → O → G → 1 > Uncertain Transactions > Enter',
        steps: [
          'Bill A Output GST (18% of ₹40,000) = ₹7,200.',
          'Bill B Output GST (12% of ₹25,000) = ₹3,000.',
          'Updated GSTR-1 Total = ₹1,80,000 + ₹7,200 + ₹3,000 = ₹1,90,200 (14 bills included, 0 uncertain).'
        ],
        answer: 'Uncertain = 0 | Final GSTR-1 Output GST = ₹1,90,200 across 14 Included Bills ✅'
      },
      {
        title: 'Audit Sum 3: Full Month-End Settlement (Rule 88A F7 + F5 Zero Balance)',
        problem: 'After reconciliation: Output IGST ₹12,000, CGST ₹22,000, SGST ₹22,000. Eligible Input ITC: IGST ₹20,000, CGST ₹10,000, SGST ₹10,000. Show F7 Journal Adjustment & F5 Bank Challan payment.',
        tallyPath: 'F7 Journal (Alt + J) → F5 Payment (Alt + S)',
        steps: [
          'Input IGST ₹20,000 offsets ₹12,000 Output IGST; remaining ₹8,000 splits ₹4,000 to CGST + ₹4,000 to SGST.',
          'Output CGST due = ₹22,000 − ₹4,000 (IGST) − ₹10,000 (CGST) = ₹8,000 | Output SGST due = ₹22,000 − ₹4,000 − ₹10,000 = ₹8,000.',
          'F7 Entry: Dr Output IGST ₹12k, CGST ₹14k, SGST ₹14k | Cr Input IGST ₹20k, CGST ₹10k, SGST ₹10k (₹40,000 offset).',
          'F5 Entry: Dr Output CGST ₹8,000 + Dr Output SGST ₹8,000 | Cr Bank A/c ₹16,000.'
        ],
        answer: 'F7 ITC Offset = ₹40,000 | F5 Cash Paid = ₹16,000 | GSTR-3B Closing Balance = ₹0'
      },
      {
        title: 'Audit Sum 4: Excess ITC Carry-Forward to Next Month',
        problem: 'In June, Output GST = ₹15,000 CGST + ₹15,000 SGST (Total ₹30,000), while Matched Input ITC = ₹22,000 CGST + ₹22,000 SGST (Total ₹44,000). How much goes in F5 Payment and what stays in Electronic Credit Ledger?',
        tallyPath: 'D → O → G → 3 (GSTR-3B)',
        steps: [
          'Input CGST ₹22,000 pays Output CGST ₹15,000 → ₹7,000 CGST credit left.',
          'Input SGST ₹22,000 pays Output SGST ₹15,000 → ₹7,000 SGST credit left.',
          'F5 Cash Payment = ₹0 (only F7 adjustment of ₹30,000 needed).'
        ],
        answer: 'Cash Paid (F5) = ₹0 | Carried Forward Credit = ₹14,000 (₹7,000 CGST + ₹7,000 SGST)'
      }
    ],
    interactiveSums: [
      {
        id: 'd26_s1',
        badge: 'Rule 88A Cross-Setoff',
        title: 'IGST Excess Split Against CGST & SGST',
        problem: 'Output Tax: IGST ₹10,000, CGST ₹15,000, SGST ₹15,000. Eligible Input ITC: IGST ₹18,000, CGST ₹5,000, SGST ₹5,000. Split excess IGST equally between CGST & SGST and find Net Cash Payable.',
        choiceLabel: '1. Which Input ITC Must Be Exhausted First?',
        options: ['Input IGST First', 'Input CGST First', 'Input SGST First'],
        correctOption: 'Input IGST First',
        fields: [
          { key: 'totalOut', label: 'Total Output Tax ₹', answer: 40000 },
          { key: 'totalIn', label: 'Total Eligible Input ITC ₹', answer: 28000 },
          { key: 'cgstCash', label: 'Net Cash CGST Payable ₹', answer: 6000 },
          { key: 'sgstCash', label: 'Net Cash SGST Payable ₹', answer: 6000 }
        ],
        steps: [
          'Total Output Tax = ₹10,000 + ₹15,000 + ₹15,000 = ₹40,000. Total Input ITC = ₹18,000 + ₹5,000 + ₹5,000 = ₹28,000.',
          'Input IGST ₹18,000 clears ₹10,000 Output IGST → ₹8,000 left splits ₹4,000 CGST + ₹4,000 SGST.',
          'Cash CGST = ₹15,000 − ₹4,000 − ₹5,000 = ₹6,000 | Cash SGST = ₹15,000 − ₹4,000 − ₹5,000 = ₹6,000.'
        ]
      },
      {
        id: 'd26_s2',
        badge: 'GSTR-2B Match & Sec 17(5)',
        title: 'Find Claimable ITC vs Cash Tax Due',
        problem: 'Output GST = ₹50,000. Tally Purchases show ₹35,000 Input GST, out of which ₹6,000 is missing in GSTR-2B and ₹4,000 is personal car repair (Blocked u/s 17(5)). Compute Claimable ITC & Net Cash Payable.',
        choiceLabel: '1. Can You Claim ITC Missing in GSTR-2B?',
        options: ['No — Claim Only Matched Eligible ITC', 'Yes — Claim All Purchase Bills'],
        correctOption: 'No — Claim Only Matched Eligible ITC',
        fields: [
          { key: 'claimable', label: 'Eligible Claimable ITC ₹', answer: 25000 },
          { key: 'net', label: 'Net Cash GST Payable ₹', answer: 25000 }
        ],
        steps: [
          'Claimable ITC = ₹35,000 − ₹6,000 (not in GSTR-2B) − ₹4,000 (blocked u/s 17(5)) = ₹25,000.',
          'Net Cash GST Payable = Output ₹50,000 − Claimable ITC ₹25,000 = ₹25,000.'
        ]
      },
      {
        id: 'd26_s3',
        badge: 'Uncertain Tx Audit',
        title: 'Update GSTR-1 Total After Fixing Flagged Bills',
        problem: 'GSTR-1 initially includes ₹90,000 Output Tax, while 1 bill worth ₹50,000 (+18% GST) is stuck in "Uncertain Transactions" due to a missing HSN code. Enter bill GST & final GSTR-1 tax.',
        choiceLabel: '1. Shortcut to Open GST Reports from Gateway?',
        options: ['D → O → G', 'F11 → F3', 'Alt + F7'],
        correctOption: 'D → O → G',
        fields: [
          { key: 'billTax', label: 'Fixed Bill Tax (18% of 50,000) ₹', answer: 9000 },
          { key: 'finalTax', label: 'Final GSTR-1 Output Tax ₹', answer: 99000 }
        ],
        steps: [
          'Once HSN is entered inside Uncertain Transactions, ₹50,000 × 18% = ₹9,000 moves to Included in Return.',
          'Final GSTR-1 Output Tax = ₹90,000 + ₹9,000 = ₹99,000 (Uncertain = 0).'
        ]
      },
      {
        id: 'd26_s4',
        badge: 'F7 Stat Adjustment • Alt+J',
        title: 'Journal Entry Values for ITC Set-Off',
        problem: 'For April, Output CGST is ₹28,000 & Output SGST is ₹28,000. Input CGST is ₹19,000 & Input SGST is ₹19,000. Enter F7 Journal Set-off Amount & Balance left for F5 Bank Payment.',
        choiceLabel: '1. Helper Key Inside F7 Journal for GST Adjustment?',
        options: ['Alt + J (Stat Adjustment)', 'Alt + S (Stat Payment)', 'Alt + A (Tax Analysis)'],
        correctOption: 'Alt + J (Stat Adjustment)',
        fields: [
          { key: 'offset', label: 'Total ITC Offset in F7 (19k+19k) ₹', answer: 38000 },
          { key: 'cash', label: 'Remaining Net Cash for F5 ₹', answer: 18000 }
        ],
        steps: [
          'F7 Entry: Dr Output CGST ₹19,000 + Dr Output SGST ₹19,000 | Cr Input CGST ₹19,000 + Cr Input SGST ₹19,000 → Total Offset = ₹38,000.',
          'Remaining Payable in F5 = (₹28,000 − ₹19,000) × 2 = ₹9,000 CGST + ₹9,000 SGST = ₹18,000.'
        ]
      },
      {
        id: 'd26_s5',
        badge: 'F5 Stat Payment • PMT-06',
        title: 'PMT-06 Challan & F5 Bank Entry Check',
        problem: 'After F7 ITC offset, your GSTR-3B Table 6.1 shows Net Cash Payable: CGST ₹11,500 + SGST ₹11,500 + IGST ₹7,000. Enter Total PMT-06 Challan & Closing Liability after F5 Payment.',
        choiceLabel: '1. Helper Key Inside F5 Payment for GST Challan?',
        options: ['Alt + S (Stat Payment)', 'Alt + J (Stat Adjustment)', 'F4 Contra'],
        correctOption: 'Alt + S (Stat Payment)',
        fields: [
          { key: 'challan', label: 'Total PMT-06 Challan Paid ₹', answer: 30000 },
          { key: 'closing', label: 'Closing GSTR-3B Payable ₹', answer: 0 }
        ],
        steps: [
          'Total PMT-06 Cash Challan = ₹11,500 + ₹11,500 + ₹7,000 = ₹30,000 paid via Bank.',
          'After posting F5 Stat Payment, GSTR-3B Net Tax Payable drops to ₹0.'
        ]
      },
      {
        id: 'd26_s6',
        badge: 'Late Fee & Carry-Forward',
        title: '4-Day Delayed Normal GSTR-3B Late Fee',
        problem: 'A regular business with taxable sales files GSTR-3B 4 days after the 20th due date (Late Fee = ₹50/day). If Output Tax = ₹20,000 and Input ITC = ₹26,000, compute Late Fee & Carried-Forward ITC.',
        choiceLabel: '1. Daily Late Fee for Non-Nil GSTR-3B?',
        options: ['₹50 per day (₹25 CGST + ₹25 SGST)', '₹20 per day', '₹0 (No Late Fee)'],
        correctOption: '₹50 per day (₹25 CGST + ₹25 SGST)',
        fields: [
          { key: 'lateFee', label: 'Total Late Fee (4 × ₹50) ₹', answer: 200 },
          { key: 'carryItc', label: 'ITC Carried Forward (26k−20k) ₹', answer: 6000 }
        ],
        steps: [
          '4 days delay × ₹50/day = ₹200 Late Fee (must be paid in cash via PMT-06).',
          'Since Input ITC (₹26,000) > Output Tax (₹20,000), Net Cash Tax = ₹0 and ₹6,000 ITC carries forward!'
        ]
      }
    ],
    aiActivity: `AI Activity: Explain a sample GST report in simple language.

Copy and paste this prompt into your AI Assistant:
---
"Act as an expert Chief Financial Officer (CFO) and GST Tax Consultant.

Here is a monthly GSTR-3B Summary Report generated from Tally Prime for a retail distribution firm 'Kiran Home Electronics':

1. Outward Taxable Supplies (Sales - Table 3.1):
   - Total Taxable Value: ₹24,00,000
   - Integrated Tax (IGST) Collected: ₹1,80,000
   - Central Tax (CGST) Collected: ₹1,26,000
   - State Tax (SGST) Collected: ₹1,26,000
   - Total Output Tax Collected from Customers: ₹4,32,000

2. Eligible Input Tax Credit (Purchases - Table 4):
   - Integrated Tax (IGST) Credit Available: ₹1,20,000
   - Central Tax (CGST) Credit Available: ₹85,000
   - State Tax (SGST) Credit Available: ₹85,000
   - Total ITC Available: ₹2,90,000

3. Other Details:
   - 2 transactions flagged in Tally Prime under 'Uncertain Transactions' due to missing HSN codes.

Please deliver:
1. Plain English Translation: Explain what these numbers mean to a non-accountant business owner.
2. Step-by-step ITC Set-off Calculation according to Indian GST law hierarchy.
3. Exact Net Cash Amount (₹) the business owner must pay via Net Banking challan.
4. Action plan to resolve the 2 'Uncertain Transactions' in Tally Prime before filing GSTR-3B.
5. The financial consequence of missing the 20th monthly filing deadline."
---`,
    handsOnTask: "Open Tally Prime -> Navigate to GSTR-1 and GSTR-3B reports. Inspect the B2B, B2CS, and Eligible ITC tables. Record an ITC set-off Journal voucher (F7) and a statutory GST payment voucher (F5) using Alt+S to clear remaining tax liability.",
    assignment: `Assignment 24: Comprehensive GST Return Audit, Reconciliation & Payment Lab
1. Open Company 'National Electronics & Gadgets' with recorded transactions.
2. Open GSTR-1:
   • Verify that all sales invoices appear under B2B and B2CS tables.
   • Ensure 'Uncertain Transactions' is 0.
   • Export GSTR-1 Summary.
3. Open GSTR-3B:
   • Note Total Outward Taxable Supplies and Total Eligible ITC.
   • Calculate Net Tax Payable for CGST, SGST, and IGST.
4. Record Journal Voucher (F7) for ITC Set-off adjustment.
5. Record Payment Voucher (F5 with Alt+S Stat Payment) paying the net tax balance by Bank cheque/online.
6. Submit the final GSTR-3B summary and the completed Payment Voucher screenshot.`,
    quiz: [
      {
        q: "Which GST report in Tally Prime summarizes all outward supplies (sales) categorized into B2B, B2C Large, B2C Small, and HSN Summary?",
        opts: ["GSTR-1", "GSTR-2A", "GSTR-3B", "GSTR-9"],
        ans: 0,
        exp: "GSTR-1 is the monthly/quarterly return for reporting all details of outward supplies (sales) of goods and services."
      },
      {
        q: "What does the 'Uncertain Transactions (Corrections needed)' count indicate in Tally Prime's GST reports?",
        opts: ["Vouchers with incomplete or invalid statutory data (e.g. missing HSN, wrong GSTIN, missing state) that must be corrected before filing", "Vouchers that were paid in cash", "Invoices printed on green paper", "Transactions above 10 Lakhs"],
        ans: 0,
        exp: "Uncertain Transactions identifies errors and statutory discrepancies that prevent vouchers from being included in tax returns."
      },
      {
        q: "According to Indian GST law, can Input Tax Credit of CGST be utilized to offset Output SGST liability?",
        opts: ["No, cross-utilization between CGST and SGST is strictly prohibited", "Yes, anytime without restriction", "Only on Sundays", "Only for export businesses"],
        ans: 0,
        exp: "Under GST law, CGST credit cannot be used to pay SGST, and SGST credit cannot be used to pay CGST."
      },
      {
        q: "Which feature helper in Tally Prime's Payment Voucher (F5) auto-populates statutory payment parameters for GST challan creation?",
        opts: ["Stat Payment (Alt + S / Autofill)", "Alt + F1", "Ctrl + Alt + R", "F12 Print"],
        ans: 0,
        exp: "Stat Payment (Alt + S) auto-fills statutory tax parameters, period dates, and payment types for tax settlement vouchers."
      },
      {
        q: "What is Table 4 in the GSTR-3B return primarily dedicated to?",
        opts: ["Eligible Input Tax Credit (ITC) available on inward purchases", "Employee payroll expenses", "Bank loan interest", "Director dividends"],
        ans: 0,
        exp: "Table 4 of GSTR-3B calculates total Eligible Input Tax Credit available from domestic and import purchases."
      }
    ],
    reflection: [
      "I can navigate and interpret GSTR-1 and GSTR-3B reports in Tally Prime.",
      "I know how to resolve Uncertain Transactions and GST mismatches.",
      "I understand the legal ITC set-off hierarchy rules.",
      "I can record statutory GST tax payments using Stat Payment (Alt+S)."
    ]
  },
  day25: {
    title: "Day 27 — 🟦 Mini Project 7: GST Trading Company Simulation",
    objectives: [
      "Synthesize all GST concepts into an end-to-end commercial trading enterprise simulation ('Bharat ElectroWorld Pvt Ltd').",
      "Configure company GST registration, statutory tax ledgers, and multi-state customer/supplier masters.",
      "Configure inventory items with multi-tier GST rates (5%, 18%, 28%) and valid HSN codes.",
      "Execute 10 mixed local and interstate purchase and sales transactions.",
      "Audit GSTR-1 and GSTR-3B reports, achieve zero error mismatches, execute ITC set-off, and pay net tax liability.",
      "Solve the AI Challenge: Classify and verify 10 complex mixed GST transactions."
    ],
    explanation: `Mini Project 7 is a comprehensive capstone simulation of 'Bharat ElectroWorld Pvt Ltd', a premier electronics and consumer durables trading company. Students set up the full statutory framework, manage local and interstate supply chains across multi-tier GST slabs (5%, 18%, 28%), audit GSTR-1/GSTR-3B returns, and execute statutory tax settlements.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Capstone Profile: Bharat ElectroWorld Pvt Ltd',
        content: '• Business Name: Bharat ElectroWorld Pvt Ltd (Wholesale & Retail Consumer Tech)\n• State of Registration: Tamil Nadu (State Code: 33) | GSTIN: 33AABCB9999K1Z4\n• Supply Network:\n  → Local Suppliers: Chennai & Coimbatore (Tamil Nadu - CGST + SGST).\n  → Interstate Suppliers: Mumbai (Maharashtra) & Bengaluru (Karnataka) - IGST.\n  → Local Buyers: Retail consumers and registered dealers in Madurai & Salem.\n  → Interstate Buyers: Registered commercial distributors in Kerala & Andhra Pradesh.',
        icon: 'Store',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'card',
        title: '2. Product Catalogue & Multi-Rate GST Matrix',
        content: '• Product 1: Optical Mouse & USB Cables -> HSN: 8473 | GST Rate: 18%\n• Product 2: 4K Smart Android TV 55" -> HSN: 8528 | GST Rate: 18%\n• Product 3: Commercial Inverter Split AC 2 Ton -> HSN: 8415 | GST Rate: 28%\n• Product 4: Solar Emergency Rechargeable Lantern -> HSN: 8513 | GST Rate: 5%\n• Tax Ledgers Required: CGST, SGST, IGST (under Duties & Taxes -> GST with 0% calculation rate).',
        icon: 'Layers',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Simulation Workflow & Deliverables',
        leftTitle: 'Part A: Transaction Execution',
        leftDesc: '1. Record 2 Local Purchases (F9) with CGST+SGST.\n2. Record 2 Interstate Purchases (F9) with IGST.\n3. Record 3 Local Sales (F8) to B2B dealers and retail cash consumers.\n4. Record 2 Interstate Sales (F8) to out-of-state dealers with IGST.\n5. Record 1 Purchase Return (Debit Note Alt+F5) with tax reversal.',
        rightTitle: 'Part B: Return Filing & Settlement',
        rightDesc: '1. Audit GSTR-1: Ensure 0 Uncertain Transactions and verify B2B vs B2CS tables.\n2. Audit GSTR-3B: Calculate Total Output Tax vs Eligible ITC.\n3. Pass Journal Entry (F7): Offset Output Tax against Input Tax Credit.\n4. Pass Payment Entry (F5 - Alt+S): Pay Net GST Liability via Bank Challan.'
      },
      {
        type: 'challenge',
        title: '4. AI Executive Challenge Objectives',
        content: '• Challenge: Classify, compute, and verify a mixed dataset of 10 complex GST transactions.\n• Tasks: Identify Place of Supply, applicable GST components, tax amounts, ITC eligibility, and error detection on simulated supplier bills.',
        icon: 'HelpCircle',
        color: '#d97706',
        bgColor: 'rgba(217, 119, 6, 0.03)'
      }
    ],
    demonstration: `Mini Project 7 Full End-to-End Simulation Walkthrough:
1. Create Company 'Bharat ElectroWorld Pvt Ltd' -> F11: State 'Tamil Nadu', GSTIN '33AABCB9999K1Z4'.
2. Create Duties & Taxes Ledgers: 'CGST', 'SGST', 'IGST'.
3. Create Stock Items with HSN codes & GST rates (Lantern 5%, Mouse 18%, TV 18%, AC 28%).
4. Record Purchases (F9):
   • Buy 20 Smart TVs @ ₹35,000 from 'Sony India Chennai' (CGST ₹63,000 + SGST ₹63,000).
   • Buy 10 Split ACs @ ₹30,000 from 'Voltas Mumbai' (IGST ₹84,000 @ 28%).
5. Record Sales (F8):
   • Sell 5 Smart TVs @ ₹45,000 to 'Madurai Digital World' (CGST ₹20,250 + SGST ₹20,250).
   • Sell 4 Split ACs @ ₹42,000 to 'Cochin Resorts Kerala' (IGST ₹47,040 @ 28%).
6. Open GSTR-1 & GSTR-3B: Zero out all Uncertain Transactions.
7. Record Journal (F7) ITC set-off and Payment (F5) net tax settlement.
8. Submit completed financial and tax audit reports.`,
    realWorldExample: `Bharat ElectroWorld scaled from a single electronics outlet to a regional supply chain network handling ₹1.5 Crore in quarterly volume. By mastering multi-rate GST invoicing, automated IGST routing, and monthly GSTR-3B reconciliation in Tally Prime, the company achieved zero tax penalties, 100% ITC claims, and seamless annual GST audits.`,
    aiActivity: `AI Challenge: Classify and verify 10 mixed GST commercial transactions.

Copy and paste this prompt into your AI Assistant:
---
"Act as a Principal GST Auditor and Senior Tax Consultant.

You are auditing the completed Mini Project 7 simulation for 'Bharat ElectroWorld Pvt Ltd' (Registered in Tamil Nadu - State Code 33).

Here is a dataset of 10 mixed commercial transactions:
1. Purchase of 20 Smart TVs (HSN 8528, 18%) from Sony India (Chennai, TN) for ₹7,00,000.
2. Purchase of 10 Split ACs (HSN 8415, 28%) from Voltas Ltd (Mumbai, Maharashtra) for ₹3,00,000.
3. Purchase of 100 Solar Lanterns (HSN 8513, 5%) from Surya Solar (Salem, TN) for ₹80,000.
4. Sale of 8 Smart TVs to 'Madurai Electronics' (Madurai, TN) for ₹3,60,000.
5. Sale of 4 Split ACs to 'Cochin Hospitality Ltd' (Kochi, Kerala) for ₹1,68,000.
6. Sale of 20 Solar Lanterns to Walk-in Cash Consumer in Chennai for ₹24,000.
7. Purchase of 50 Optical Mice (HSN 8473, 18%) from Logitech (Bengaluru, Karnataka) for ₹25,000.
8. Returned 2 defective Smart TVs back to Sony India Chennai (Debit Note) for ₹70,000.
9. Billed Annual Software License & AMC Services (SAC 9983, 18%) to an IT client in Chennai for ₹50,000.
10. Sale of 2 Split ACs to an unregistered luxury villa owner in Bengaluru (Karnataka) for ₹84,000.

Perform the Comprehensive GST Audit:
1. Classification Table: Place of Supply, Supply Type (Intra vs Inter), Tax Components (CGST+SGST vs IGST), and exact calculated Tax Amounts for each of the 10 entries.
2. Total Output Tax Liability Summary (CGST, SGST, IGST).
3. Total Eligible Input Tax Credit (ITC) Summary (after adjusting purchase return).
4. Step-by-step ITC Set-off Calculation using legal GST hierarchy.
5. Net Cash Tax Payable to the Government with bank payment challan instructions.
6. List 3 critical GST compliance risks the business owner should watch out for."
---`,
    handsOnTask: "Build company 'Bharat ElectroWorld Pvt Ltd', configure GST masters and multi-rate items, record 10 mixed local and interstate transactions, audit GSTR-1 and GSTR-3B reports with 0 mismatches, execute ITC set-off in F7, and record the statutory tax payment in F5.",
    assignment: `Mini Project 7: GST Trading Company Comprehensive Deliverables

Part 1: Statutory Master Configuration
1. F11 Company Features screenshot showing GST enabled for Tamil Nadu (GSTIN: 33AABCB9999K1Z4).
2. Master list of statutory tax ledgers: CGST, SGST, IGST.
3. Master list of 4 Stock Items with HSN codes and respective tax rates (5%, 18%, 28%).
4. Master list of 4 local and interstate Party Ledgers with valid GSTINs.

Part 2: Transaction Journal & Invoices
1. 2 Intra-State Purchase Vouchers (F9) and 2 Inter-State Purchase Vouchers (F9).
2. 3 Intra-State Sales Invoices (F8) and 2 Inter-State Sales Invoices (F8).
3. 1 Purchase Return (Debit Note Alt+F5) with GST reversal.
4. Printed/Exported copy of 1 Local Tax Invoice and 1 Interstate Tax Invoice with HSN summaries.

Part 3: Return Filing & Statutory Settlement
1. GSTR-1 Report showing B2B and B2CS breakdown with zero Uncertain Transactions.
2. GSTR-3B Report showing Outward Tax Liability and Eligible ITC.
3. Journal Voucher (F7) showing Input Tax Credit set-off against Output Liability.
4. Payment Voucher (F5 with Stat Payment) showing net tax payment to Government via Bank.
5. Completed AI Challenge Audit Report verifying all 10 transactions.`,
    quiz: [
      {
        q: "In Mini Project 7, what is the total GST rate applied when selling a Commercial Split AC (HSN 8415) to a customer in Kerala?",
        opts: ["28% IGST", "14% CGST + 14% SGST", "18% IGST", "5% UTGST"],
        ans: 0,
        exp: "Interstate supply of an air conditioner (28% tax slab) attracts 28% IGST."
      },
      {
        q: "What happens to the Input Tax Credit when a business returns defective goods to a supplier via Debit Note (Alt + F5)?",
        opts: ["Input Tax Credit is reduced/reversed proportionally by the tax amount on the returned goods", "ITC increases", "ITC remains unchanged", "Supplier pays cash penalty"],
        ans: 0,
        exp: "A purchase return (Debit Note) reverses the corresponding Input Tax Credit previously claimed on those goods."
      },
      {
        q: "In the Bharat ElectroWorld simulation, why is GSTR-3B Table 6.1 verified immediately after recording the F5 GST Payment voucher?",
        opts: ["To confirm that the net tax liability has been cleared to ₹0.00 and properly accounted for against bank funds", "To close the bank account", "To delete the company data", "To increase sales revenue"],
        ans: 0,
        exp: "Table 6.1 tracks tax payment confirmation, verifying that cash challan payments and ITC set-offs balance the period liability."
      },
      {
        q: "Which party registration type must be assigned in Tally Prime to walk-in end consumers who do not hold a GSTIN?",
        opts: ["Consumer", "Regular", "Composition", "Special Economic Zone (SEZ)"],
        ans: 0,
        exp: "End retail buyers without GST registration are classified as 'Consumer' (reported under B2CS in GSTR-1)."
      },
      {
        q: "What is the primary advantage of achieving zero 'Uncertain Transactions' in Tally Prime before filing GSTR-1 and GSTR-3B?",
        opts: ["It guarantees 100% data integrity, eliminates tax audit notices, and ensures seamless JSON/Excel export for direct portal upload", "It speeds up computer boot time", "It offers free advertising", "It removes inventory limits"],
        ans: 0,
        exp: "Zero uncertain transactions ensures error-free return filing, matching 100% with GST portal validation schemas."
      }
    ],
    reflection: [
      "I can set up and configure a complete GST-compliant trading company in Tally Prime.",
      "I can manage multi-rate inventory items (5%, 18%, 28%) with accurate HSN codes.",
      "I can execute local and interstate purchases, sales, and debit note returns.",
      "I can audit GSTR-1, GSTR-3B, execute ITC set-offs, and perform statutory tax payments.",
      "I completed Mini Project 7: GST Trading Company."
    ]
  },
  day26: {
    title: "Day 28 — TDS (Tax Deducted at Source): Nature of Payment, Entries, Challans & 26Q",
    objectives: [
      "Understand the statutory framework of Tax Deducted at Source (TDS) under the Indian Income Tax Act 1961.",
      "Master key TDS sections and threshold limits (Sec 194C, 194J, 194I, 194H).",
      "Enable TDS in Tally Prime (F11) with TAN, Deductor Type, and Nature of Payment masters.",
      "Record commercial expenses with automated TDS deductions in Journal (F7) and Purchase (F9).",
      "Generate Challan ITNS 281 for tax deposit and audit TDS Reports (Form 26Q & Form 16A).",
      "Use AI to analyze payment scenarios and determine exact TDS sections, rates, and deduction rules."
    ],
    explanation: `Tax Deducted at Source (TDS) is a direct tax mechanism introduced by the Government of India to collect income tax at the very source of income generation. Any registered person making specified payments (such as contractor fees, professional consultancy, commercial rent, or commission) must deduct a designated percentage of tax before paying the balance to the vendor, depositing the deducted tax directly with the Central Government.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. What is TDS & Core Commercial Sections',
        content: '• Principle: "Pay as you earn" — Tax is collected at the moment the expense is booked or paid, whichever is earlier.\n• Key Statutory TDS Sections:\n  1. Section 194C (Payments to Contractors & Transporters):\n     → Rate: 1% (for Individuals/HUF) | 2% (for Companies/Partnerships).\n     → Threshold: Single contract > ₹30,000 OR Aggregate in FY > ₹1,00,000.\n  2. Section 194J (Professional & Technical Fees):\n     → Rate: 10% (Professional fees, legal, medical, CA) | 2% (Technical services, BPO, software consultancy).\n     → Threshold: ₹30,000 per financial year.\n  3. Section 194I (Rent Payments):\n     → Rate: 10% (Land, Building, Furniture) | 2% (Plant & Machinery).\n     → Threshold: ₹2,40,000 per financial year.\n  4. Section 194H (Commission & Brokerage): Rate: 5% | Threshold: ₹15,000/yr.\n• Higher Rate without PAN (Section 206AA): Flat 20% deduction if the deductee fails to furnish a valid PAN!',
        icon: 'TrendingUp',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'card',
        title: '2. Enabling & Configuring TDS in Tally Prime',
        content: '• Step 1: Enable in F11 (Company Features):\n  → Under Statutory & Taxation, set "Enable Tax Deducted at Source (TDS)" = YES.\n  → Enter TAN Registration No. (e.g. CHEA12345B) & Tax Deduction and Collection Account No. (TAN).\n  → Deductor Type: Company / Individual | Deductor Branch: Chennai Main.\n• Step 2: Create TDS Nature of Payment (GOT -> Create -> TDS Nature of Payments):\n  → Name: "Fees for Professional or Technical Services"\n  → Section: 194J | Payment Code: 94J | Rate for Individual/HUF: 10% | Threshold Limit: ₹30,000.\n• Step 3: Create TDS Duty Ledger (GOT -> Create -> Ledger):\n  → Name: "TDS on Professional Fees" -> Under: Duties & Taxes -> Type: TDS -> Nature of Payment: Fees for Professional Services.',
        icon: 'Settings',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Booking Expense with Auto-TDS Deduction',
        leftTitle: 'Recording Expense in Journal (F7)',
        leftDesc: 'Example: Billed ₹1,00,000 Legal Consulting from "Advocate Rajesh & Associates" (Individual/HUF, PAN provided).\n1. Debit: Legal & Professional Fees A/c: ₹1,00,000\n2. Credit: Advocate Rajesh A/c: ₹90,000 (Net payable)\n3. Credit: TDS on Professional Fees A/c: ₹10,000 (10% under Sec 194J auto-calculated by Tally!).',
        rightTitle: 'Tax Payment to Government (F5)',
        rightDesc: 'Pathway: GOT -> Vouchers -> Payment (F5) -> Press Alt + S (Stat Payment)\n• Tax Type: TDS | Period: 01-Apr to 30-Apr | Section: 194J | Deductee Status: Non-Company.\n• Debit: TDS on Professional Fees ₹10,000 -> Credit: Bank Account.\n• Tally generates Challan ITNS 281 details for electronic BSR bank filing.'
      },
      {
        type: 'tip',
        title: '4. Statutory TDS Reports & Form 26Q',
        content: '• Form 26Q: GOT -> Display More Reports -> Statutory Reports -> TDS Reports -> Form 26Q.\n• Shows quarterly returns for all non-salary TDS deductions.\n• Form 16A: Quarterly TDS certificate issued to vendors confirming tax deposited in their PAN credit (Form 26AS/AIS).\n• Payment Due Date: 7th of the following month (e.g. April TDS must be paid by May 7th; March TDS by April 30th).',
        icon: 'FileText',
        color: '#7c3aed',
        bgColor: 'rgba(124, 58, 237, 0.03)'
      }
    ],
    demonstration: `Step-by-Step TDS Configuration & Voucher Execution in Tally Prime:
1. Enable TDS in F11: State 'Tamil Nadu', TAN 'CHEP01234C', Deductor: 'Company'.
2. Create TDS Nature of Payments:
   - 'Contract Work (194C)' -> Section 194C, Rate 1% (Ind) / 2% (Co), Threshold ₹1,00,000.
   - 'Professional Fees (194J)' -> Section 194J, Rate 10%, Threshold ₹30,000.
3. Create Duties & Taxes Ledgers:
   - 'TDS on Contractor' (Duties & Taxes -> TDS -> Contract Work 194C).
   - 'TDS on Professional Fees' (Duties & Taxes -> TDS -> Professional Fees 194J).
4. Create Vendor Master:
   - 'Apex Software Architects' -> Under 'Sundry Creditors' -> Is TDS Deductable: YES -> Deductee Type: 'Company - Resident' -> PAN: 'AAACA1234F'.
5. Record Journal Entry (F7):
   - Debit 'Software Development Expense' ₹2,00,000
   - Credit 'Apex Software Architects' (auto ₹1,96,000 net payable)
   - Credit 'TDS on Professional Fees' (auto ₹4,000 @ 2% for tech services).
6. Record Statutory Payment (F5 - Alt+S):
   - Pay ₹4,00,000 TDS liability via HDFC Bank Current A/c with Challan ITNS 281 details.`,
    realWorldExample: `Zenith Corporation hires an advertising agency for a ₹5,00,000 corporate video campaign. Because the agency is a corporate contractor under Section 194C (2% TDS), Tally automatically deducts ₹10,000 TDS, crediting the vendor for ₹4,90,000. On the 7th of next month, Zenith pays the ₹10,000 to the Income Tax Department via Challan 281 and issues Form 16A to the agency, ensuring zero penalty under Section 201.`,
    aiActivity: `AI Task: Identify the appropriate TDS treatment from given scenarios.

Copy and paste this prompt into your AI Assistant:
---
"Act as a Senior Direct Taxation Consultant and Chartered Accountant.

I am managing accounting compliance for 'OmniCorp Solutions Pvt Ltd'. Please evaluate the following 6 commercial payment scenarios and determine the exact TDS treatment:

1. Monthly office rent of ₹35,000 paid to an individual building landlord (Total annual rent: ₹4,20,000).
2. Paid ₹25,000 audit fees to a Chartered Accountant firm for quarterly internal audit.
3. Paid ₹1,50,000 to a logistics company for interstate freight transportation of goods.
4. Paid ₹80,000 website design and server maintenance fees to an individual freelance developer who did NOT provide a PAN card.
5. Paid ₹12,000 commission to a sales agent for securing a client deal.
6. Paid ₹4,00,000 technical fees to a software engineering company (Resident corporate).

For each scenario, provide:
1. Applicable Section of the Income Tax Act (e.g. 194C, 194I, 194J, 194H, 206AA).
2. Threshold Limit and whether the transaction has crossed the threshold.
3. Applicable TDS Rate (%) and calculated TDS Rupee amount.
4. Net payment amount payable to the party.
5. Exact Tally Prime ledger configuration guidelines."
---`,
    handsOnTask: "Open Tally Prime -> Enable TDS in F11 -> Create TDS Nature of Payment for Section 194J (Professional Fees) and Section 194C (Contractors) -> Create corresponding TDS tax ledgers -> Book an expense voucher with automatic TDS deduction -> Record the statutory payment (F5 - Alt+S) and inspect Form 26Q.",
    assignment: `Assignment 26: Complete TDS Master Setup, Invoicing & Return Audit Lab
1. Create company 'Apex Digital Media Enterprises' in Tally Prime and enable TDS in F11.
2. Create 3 TDS Nature of Payments: (a) 194C (Contractors), (b) 194J (Professional Fees), (c) 194I (Rent).
3. Create 3 corresponding TDS duty ledgers under Duties & Taxes.
4. Create 3 party ledgers with valid PAN details:
   • Studio Landlord (Individual - Rent)
   • Video Production Agency (Company - Contractor)
   • Legal Advisor (Individual - Professional Fees).
5. Book 3 expense vouchers demonstrating automated TDS deductions across all 3 sections.
6. Record 1 Payment Voucher (F5 with Alt+S Stat Payment) depositing TDS with Challan 281 details.
7. Open Form 26Q report and verify that all deductions appear under 'Included in Return' with 0 errors.`,
    quiz: [
      {
        q: "What is the penalty tax rate under Section 206AA if a deductee fails to provide a valid PAN card during TDS deduction?",
        opts: ["Flat 20% (or the applicable rate, whichever is higher)", "Flat 5%", "Zero tax", "50%"],
        ans: 0,
        exp: "Section 206AA mandates a higher TDS deduction of flat 20% if the deductee does not furnish a valid PAN."
      },
      {
        q: "What is the standard annual threshold limit for TDS on Rent of Land and Building under Section 194I?",
        opts: ["₹2,40,000 per financial year", "₹30,000 per year", "₹1,00,000 per year", "₹50,000 per month"],
        ans: 0,
        exp: "Under Section 194I, TDS on commercial rent applies when total payments exceed ₹2,40,000 in a financial year."
      },
      {
        q: "Which official tax challan number is used for depositing non-salary TDS payments to the Central Government?",
        opts: ["Challan ITNS 281", "Challan 280", "Challan PMT-06", "Challan GSTR-3B"],
        ans: 0,
        exp: "Challan ITNS 281 is the statutory challan for depositing Tax Deducted at Source (TDS) and Tax Collected at Source (TCS)."
      },
      {
        q: "Which quarterly TDS return in Tally Prime contains all non-salary TDS deductions (contractors, rent, professional fees)?",
        opts: ["Form 26Q", "Form 24Q", "Form 27Q", "Form 16"],
        ans: 0,
        exp: "Form 26Q is the quarterly return for all domestic non-salary TDS deductions (Form 24Q is for salaries)."
      },
      {
        q: "When booking an expense in Tally Prime Journal (F7), how does Tally determine the exact TDS rate to deduct?",
        opts: ["From the 'TDS Nature of Payment' master linked to the expense and the Deductee Type in the party ledger", "From the company state", "From the cash ledger balance", "From the invoice serial number"],
        ans: 0,
        exp: "Tally dynamically cross-references the Nature of Payment settings with the party's Deductee Type (Individual vs Company)."
      }
    ],
    reflection: [
      "I understand the statutory purpose and mechanics of TDS under the Income Tax Act.",
      "I can configure TDS Nature of Payments, tax ledgers, and PAN details in Tally Prime.",
      "I can record expense vouchers with automated TDS calculations.",
      "I know how to deposit TDS using Challan ITNS 281 and audit Form 26Q reports."
    ]
  },
  day27: {
    title: "Day 29 — TCS (Tax Collected at Source): Applicability, Sales Invoicing & Compliance",
    objectives: [
      "Understand the statutory framework of Tax Collected at Source (TCS) under Section 206C of the Income Tax Act.",
      "Learn key TCS categories (Scrap sales, Minerals, Timber, and High-value sales Sec 206C(1H)).",
      "Enable TCS in Tally Prime (F11) with TAN and Collector registration parameters.",
      "Create TCS Nature of Goods, TCS Ledgers, and configure Buyer Party masters.",
      "Record Sales Invoices with automated GST and TCS calculations.",
      "Audit TCS reports (Form 27EQ & Form 27D) and solve the AI TCS classification challenge."
    ],
    explanation: `Tax Collected at Source (TCS) is an indirect collection mechanism where the seller collects tax from the buyer at the time of sale or debit of specified goods (such as scrap, minerals, liquor, or high-turnover trade exceeding ₹50 Lakhs). In Tally Prime, TCS integrates seamlessly with Sales Invoices, calculating tax on total invoice values and compiling Form 27EQ statutory returns.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. What is TCS & Key Specified Goods (Section 206C)',
        content: '• Definition: TCS is collected by the SELLER from the BUYER at the time of sale or receipt of consideration.\n• Key TCS Categories under Section 206C:\n  1. Sale of Scrap (Sec 206C(1)): Rate: 1% | No threshold limit.\n  2. Minerals (Coal, Lignite, Iron Ore): Rate: 1%.\n  3. Timber & Tendu Leaves: Rate: 2.5% to 5%.\n  4. Sale of Any Goods exceeding ₹50 Lakhs (Sec 206C(1H)):\n     → Applicable if Seller Turnover in preceding FY > ₹10 Crore.\n     → Rate: 0.1% with PAN (1% without PAN) on turnover exceeding ₹50 Lakhs in the FY.\n  5. Foreign Remittance under LRS / Overseas Tour Packages (Sec 206C(1G)): Rate: 5% to 20%.',
        icon: 'Percent',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'card',
        title: '2. Enabling & Configuring TCS in Tally Prime',
        content: '• Step 1: Enable in F11 (Company Features):\n  → Under Statutory & Taxation, set "Enable Tax Collected at Source (TCS)" = YES.\n  → Enter TAN Registration Number & TAN (e.g. CHEA99999K).\n  → Collector Type: Company / Individual | Collector Branch: Chennai.\n• Step 2: Create TCS Nature of Goods (GOT -> Create -> TCS Nature of Goods):\n  → Name: "Sale of Scrap" | Section: 206C | Rate for Individuals & Companies: 1%.\n• Step 3: Create TCS Duty Ledger (GOT -> Create -> Ledger):\n  → Name: "TCS on Scrap Sale" -> Under: Duties & Taxes -> Type: TCS -> Nature of Goods: Sale of Scrap.',
        icon: 'Settings',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Recording Sales Invoices with GST & TCS (F8)',
        leftTitle: 'Sales Invoice Structure with TCS',
        leftDesc: 'Example: Sold 10 Tons of Industrial Metal Scrap @ ₹50,000/Ton = ₹5,00,000 to "Metro Recycling Corp" (GST 18%, TCS 1%).\n1. Item Line: Metal Scrap -> ₹5,00,000\n2. Output CGST (9%): ₹45,000\n3. Output SGST (9%): ₹45,000\n4. Sub-total Taxable + GST: ₹5,90,000\n5. TCS on Scrap (1% on ₹5,90,000): ₹5,900\n6. Total Invoice Bill Amount: ₹5,95,900!',
        rightTitle: 'TCS Deposit & Form 27EQ Return',
        rightDesc: '• Payment (F5 - Alt+S Stat Payment): Deposit collected TCS using Challan ITNS 281 by 7th of next month.\n• Form 27EQ: Quarterly statutory return containing all TCS collections.\n• Form 27D: Certificate issued by seller to buyer confirming TCS credit.'
      },
      {
        type: 'tip',
        title: '4. TDS vs TCS: The Core Difference',
        content: '• TDS is deducted by the BUYER (Payer) from the Seller/Service Provider.\n• TCS is collected by the SELLER (Receiver) from the Buyer.\n• Both use TAN and are deposited via Challan ITNS 281, but report on different quarterly returns (TDS = Form 26Q, TCS = Form 27EQ).',
        icon: 'CheckSquare',
        color: '#7c3aed',
        bgColor: 'rgba(124, 58, 237, 0.03)'
      }
    ],
    demonstration: `Executing Sales Invoice with TCS in Tally Prime:
1. Press F11 -> Set 'Enable Tax Collected at Source (TCS)' = YES.
2. Create TCS Nature of Goods: Name 'Sale of Scrap' -> Section '206C' -> Rate '1%'.
3. Create Ledger 'TCS on Scrap' -> Under 'Duties & Taxes' -> Type: 'TCS' -> Nature of Goods: 'Sale of Scrap'.
4. Create Buyer Ledger 'Tamil Nadu Metal Recyclers' -> Under 'Sundry Debtors' -> Is TCS Applicable: YES -> Buyer Type: 'Company - Resident' -> PAN: 'AABCT9988G'.
5. Create Stock Item 'Cast Iron Scrap' -> Unit: 'Kgs' -> GST 18% -> TCS Applicable: YES.
6. Open Sales Invoice (F8):
   - Party: 'Tamil Nadu Metal Recyclers'
   - Item: 'Cast Iron Scrap' -> Qty: 2,000 Kgs @ ₹60/Kg = ₹1,20,000
   - Ledger 1: 'CGST' (auto ₹10,800)
   - Ledger 2: 'SGST' (auto ₹10,800)
   - Ledger 3: 'TCS on Scrap' (auto ₹1,416 @ 1% on ₹1,41,600 gross invoice value)
   - Total Invoice: ₹1,43,016.
7. Check Display More Reports -> Statutory Reports -> TCS Reports -> Form 27EQ to verify complete collection.`,
    realWorldExample: `Apex Manufacturing dismantles old machinery and sells 50 tons of industrial iron scrap to a recycling plant for ₹20,00,000 (18% GST). On the Sales Invoice, Tally computes ₹3,60,000 GST and collects ₹23,600 (1% TCS) on the total ₹23,60,000 billing. Apex deposits the TCS via Challan 281 and issues Form 27D to the buyer, who claims the ₹23,600 as direct tax credit in their annual ITR.`,
    aiActivity: `AI Task: TCS classification challenge.

Copy and paste this prompt into your AI Assistant:
---
"Act as a Direct Tax Specialist and Tally Prime Compliance Auditor.

Evaluate the following 5 commercial sales transactions and determine the exact TCS treatment under Section 206C:

1. A manufacturing unit sells factory machine scrap for ₹3,50,000 (GST 18%) to a scrap merchant.
2. A coal mining entity sells raw lignite coal worth ₹15,00,000 (GST 5%) to a power generation company.
3. A commercial wholesale dealer with annual turnover of ₹25 Crore sells consumer electronics worth ₹65,00,000 to a single retail distributor in the current financial year.
4. An authorized luxury car dealership sells a Mercedes-Benz SUV for ₹85,00,000 to an individual buyer.
5. An authorized foreign exchange agency processes an overseas student tuition remittance of ₹12,00,000 under LRS.

For each transaction, provide:
1. Applicable Section of the Income Tax Act (e.g. 206C(1), 206C(1F), 206C(1G), 206C(1H)).
2. Threshold Limit and applicability criteria.
3. Applicable TCS Rate (%) and whether tax is calculated on base value or gross invoice (including GST).
4. Calculated TCS Amount.
5. Exact Tally Prime configuration steps for TCS Nature of Goods and Buyer Master."
---`,
    handsOnTask: "Launch Tally Prime -> Enable TCS in F11 -> Create TCS Nature of Goods for 'Sale of Scrap' -> Configure a scrap stock item and buyer ledger -> Record a sales invoice (F8) combining GST and TCS -> Record the TCS payment in F5 and review Form 27EQ.",
    assignment: `Assignment 27: TCS Setup, Invoicing & Return Filing Lab
1. Create company 'Delta Industrial Steels & Scrap Corp' in Tally Prime.
2. Enable TCS in F11 and configure company TAN details.
3. Create 2 TCS Nature of Goods: (a) Sale of Scrap (1%), (b) Sale of Goods over 50 Lakhs (0.1%).
4. Create 2 Buyer Ledgers with valid PAN details (1 Company, 1 Individual).
5. Create Stock Items: 'Industrial Copper Scrap' (HSN 7404, GST 18%, TCS Scrap) and 'Steel Billets' (GST 18%).
6. Record 2 Sales Invoices with automated GST and TCS calculation.
7. Record Payment Voucher (F5 with Stat Payment) depositing collected TCS with Challan 281 details.
8. Export Form 27EQ report and submit your verification summary.`,
    quiz: [
      {
        q: "What is the statutory TCS collection rate on the sale of industrial scrap under Section 206C(1)?",
        opts: ["1%", "5%", "10%", "0.1%"],
        ans: 0,
        exp: "Under Section 206C(1), the seller is legally required to collect 1% TCS on the sale of scrap."
      },
      {
        q: "Which quarterly statutory return in Tally Prime reports all Tax Collected at Source (TCS) transactions?",
        opts: ["Form 27EQ", "Form 26Q", "Form 24Q", "Form 16"],
        ans: 0,
        exp: "Form 27EQ is the quarterly return for reporting all Tax Collected at Source."
      },
      {
        q: "When billing sales with both GST and TCS in Tally Prime, how is the TCS amount calculated?",
        opts: ["On the gross invoice total including the GST amount", "Only on the base item value excluding GST", "Only on the cash discount", "On the company bank balance"],
        ans: 0,
        exp: "Under standard TCS rules, TCS is computed on the total invoice amount including GST."
      },
      {
        q: "What is the threshold limit under Section 206C(1H) for TCS on the sale of goods by high-turnover businesses?",
        opts: ["Aggregate sales to a single buyer exceeding ₹50 Lakhs in the financial year", "Sales exceeding ₹10,000", "Sales exceeding ₹1 Crore per invoice", "Zero threshold"],
        ans: 0,
        exp: "Section 206C(1H) mandates 0.1% TCS on sales receipts from a buyer exceeding ₹50 Lakhs in a financial year."
      },
      {
        q: "Which certificate is issued by the seller to the buyer confirming TCS collected and deposited with the government?",
        opts: ["Form 27D", "Form 16A", "Form 26AS", "Form 3CB"],
        ans: 0,
        exp: "Form 27D is the quarterly TCS certificate issued by the collector to the collectee."
      }
    ],
    reflection: [
      "I understand the difference between TDS (deducted on payments) and TCS (collected on sales).",
      "I can configure TCS Nature of Goods and statutory tax ledgers in Tally Prime.",
      "I can execute sales invoices combining GST and TCS calculations.",
      "I can audit Form 27EQ reports and generate TCS deposit challans."
    ]
  },
  day28: {
    title: "Day 30 — Payroll & Statutory Compliance: Employee Masters, Attendance, Pay Heads & Salary",
    objectives: [
      "Understand the architecture of automated Payroll management in Tally Prime.",
      "Create Employee Groups (Departments) and Employee Masters with PAN, Bank, PF, and ESI details.",
      "Configure Attendance / Production Types (Present Days, Absent, Overtime Hours).",
      "Configure Pay Heads across Earnings (Basic, HRA, DA, Conveyance) and Deductions (PF, ESI, Professional Tax).",
      "Define Employee Salary Structures and record monthly Attendance (Ctrl + F5).",
      "Process Monthly Payroll (Ctrl + F4) with AutoFill and disburse salaries via Bank (F5).",
      "Use AI to design a fully compliant corporate salary structure and audit statutory deductions."
    ],
    explanation: `Payroll in Tally Prime streamlines human resource financial operations into an automated, error-free workflow. From tracking daily attendance and overtime to calculating statutory contributions (Employee Provident Fund @ 12%, ESI @ 0.75%, and Professional Tax), Tally generates itemized payslips, bank disbursement files, and statutory compliance reports.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Payroll Architecture & Master Hierarchy',
        content: '• Master Elements in Tally Prime Payroll:\n  1. Employee Groups: Departmental classification (e.g. Sales, Software Development, Accounts, Operations).\n  2. Employee Masters: Individual staff profiles containing Date of Joining, Designation, Bank Account Number, IFSC, PAN, Aadhaar, PF UAN Number, and ESI Number.\n  3. Attendance / Production Types: Units used to measure work:\n     → "Present" (Attendance with Pay)\n     → "Leave without Pay" (Absent / Production deduction)\n     → "Overtime" (Production Type: Hours / Hrs of 60 mins).',
        icon: 'Users',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'card',
        title: '2. Configuring Pay Heads (Earnings & Deductions)',
        content: '• Pay Head Types (GOT -> Create -> Pay Heads):\n  1. Earnings for Employees:\n     • Basic Salary (Flat Rate or On Attendance - Calendar Month).\n     • House Rent Allowance / HRA (Computed: 40% or 50% of Basic).\n     • Conveyance & Special Allowance (Flat Rate).\n     • Overtime Pay (On Production: Overtime Hours).\n  2. Statutory Deductions for Employees:\n     • Employee PF @ 12% (Computed: 12% of Basic + DA, capped at ₹1,800 or actuals).\n     • Employee ESI @ 0.75% (Computed: 0.75% of Gross Salary if gross <= ₹21,000/mo).\n     • Professional Tax / PT (Slab-based deduction as per state rules, e.g. ₹200/mo).\n  3. Employer Statutory Contributions (Company Expense):\n     • Employer PF @ 12% (3.67% EPF + 8.33% EPS) + PF Admin Charges (0.5%).\n     • Employer ESI @ 3.25%.',
        icon: 'Layers',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Salary Structure & The 3-Step Monthly Payroll Cycle',
        leftTitle: 'Step 1: Define Salary Structure',
        leftDesc: 'Pathway: GOT -> Alter / Create -> Define Salary (or under Employee Master)\n• Assign Pay Heads with applicable rates (e.g. Basic: ₹30,000, HRA: 40% of Basic = ₹12,000, Conveyance: ₹2,000, PF: 12%, PT: Slab).\n• Can be assigned to an entire Employee Group or tailored per individual.',
        rightTitle: 'Steps 2 & 3: Attendance & Payroll AutoFill',
        rightDesc: '• Step 2: Record Attendance (Ctrl + F5):\n  → Enter days worked (e.g. Present: 28 Days, Absent: 2 Days, Overtime: 8 Hours).\n• Step 3: Process Payroll (Ctrl + F4) -> Press Alt + A (Payroll AutoFill):\n  → Process for: Salary | Period: 01-Apr to 30-Apr | All Employees.\n  → Tally automatically computes Gross Salary, PF, ESI, PT, and Net Salary!'
      },
      {
        type: 'tip',
        title: '4. Salary Disbursal & Pay Slip Generation',
        content: '• Salary Payment (F5 Payment -> Alt + A Payroll AutoFill): Debit "Salary Payable A/c" -> Credit "Bank Account".\n• Pay Slip: GOT -> Display More Reports -> Payroll Reports -> Pay Slips -> Single Pay Slip.\n• Prints professional payslips detailing Earnings, Deductions, Net Salary, Bank details, and Attendance records.',
        icon: 'Printer',
        color: '#7c3aed',
        bgColor: 'rgba(124, 58, 237, 0.03)'
      }
    ],
    demonstration: `Executing Complete Monthly Payroll Workflow in Tally Prime:
1. Press F11 -> Set 'Maintain Payroll' = YES and 'Enable Payroll Statutory' = YES (enter PF/ESI registration numbers).
2. Create Attendance Type: 'Present' (Attendance with pay) and 'Absent' (Leave without pay).
3. Create Pay Heads:
   - 'Basic Pay' (Earnings -> On Attendance -> Present).
   - 'HRA' (Earnings -> Computed -> 40% of Basic Pay).
   - 'Employee PF' (Employees Statutory Deduction -> PF @ 12% of Basic Pay).
   - 'Professional Tax' (Employees Statutory Deduction -> PT Slab).
   - 'Salary Payable' (Current Liabilities).
4. Create Employee 'Ravi Kumar' -> Group 'Software Engineering' -> Define Salary: Basic ₹40,000, HRA 40% (₹16,000), PF 12% (₹4,800), PT (₹200).
5. Record Attendance (Ctrl + F5): Ravi Kumar -> Present: 30 Days.
6. Record Payroll Voucher (Ctrl + F4 -> Alt + A AutoFill):
   - Gross Salary: ₹56,000 (Basic ₹40k + HRA ₹16k)
   - Deductions: ₹5,000 (PF ₹4,800 + PT ₹200)
   - Net Salary Payable: ₹51,000.
7. Record Payment (F5 -> Alt + A AutoFill): Pay ₹51,000 via HDFC Bank Current A/c.
8. Generate Ravi Kumar's Pay Slip (Display More Reports -> Payroll Reports -> Pay Slip).`,
    realWorldExample: `InfraTech Solutions employs 45 engineers. Previously, manual Excel payroll resulted in frequent PF calculation errors and delayed salary disbursements. By implementing Tally Prime Payroll with automated PF/ESI rules and biometric attendance integration, the company processed monthly payroll in under 15 minutes, generating instant electronic bank payout files and compliant Form 16 / ECR challans.`,
    aiActivity: `AI Activity: Build a sample salary structure with AI assistance and verify calculations.

Copy and paste this prompt into your AI Assistant:
---
"Act as a Senior Human Resources Director and Payroll Statutory Specialist.

I am configuring a standardized corporate payroll compensation structure for a mid-sized IT & Services company in India.

Employee Profile:
- Designation: Senior Software Engineer
- Monthly Cost to Company (CTC): ₹75,000 (Annual CTC: ₹9,00,000)
- State of Employment: Tamil Nadu (Chennai)

Please formulate a fully compliant Indian Salary Structure with:
1. Earnings Component Breakdown:
   - Basic Salary (e.g. 50% of CTC)
   - House Rent Allowance / HRA (e.g. 40% or 50% of Basic)
   - Conveyance Allowance & Special Allowance (balancing figure).
2. Statutory Deductions (Employee Share):
   - Provident Fund (PF @ 12% of Basic)
   - Employee State Insurance (ESI eligibility check)
   - Professional Tax (PT slab in Tamil Nadu).
3. Employer Statutory Contributions (Employer PF 12%, PF Admin 0.5%).
4. Monthly Net Take-Home Salary calculation.
5. Step-by-step Tally Prime Pay Head and Salary Structure configuration blueprint."
---`,
    handsOnTask: "Launch Tally Prime -> Enable Payroll in F11 -> Create 1 Employee Group and 2 Employee Masters -> Create Pay Heads for Basic, HRA, PF, and PT -> Define Salary Structures -> Record Attendance (Ctrl+F5) -> Process Payroll (Ctrl+F4 AutoFill) -> Disburse salary in F5 and print an itemized Pay Slip.",
    assignment: `Assignment 28: Multi-Department Payroll Setup & Salary Disbursal Lab
1. Create Company 'Apex Innovations IT Solutions' and enable Payroll in F11.
2. Create 2 Employee Groups: 'Engineering' and 'Sales & Marketing'.
3. Create 3 Employees with complete statutory profiles (PAN, Bank Account, PF UAN).
4. Create complete Pay Heads: Basic Pay, HRA, Special Allowance, Overtime Pay, Employee PF, Employee ESI, Professional Tax, and Salary Payable.
5. Define Salary Structure for all 3 employees with varied basic salaries.
6. Record Attendance Voucher (Ctrl + F5) for the month with 2 leaves and 10 hours overtime.
7. Process Monthly Payroll Voucher (Ctrl + F4 with AutoFill).
8. Record Salary Payment Voucher (F5 with Payroll AutoFill) disbursing net salaries by Bank.
9. Print/Export Single Pay Slips for all 3 employees and the consolidated Payroll Statement.`,
    quiz: [
      {
        q: "What is the standard employee contribution rate for Provident Fund (PF) on eligible Basic Salary in India?",
        opts: ["12%", "8.33%", "0.75%", "20%"],
        ans: 0,
        exp: "The standard statutory employee PF contribution is 12% of Basic Pay + Dearness Allowance."
      },
      {
        q: "Which shortcut key in Tally Prime opens the Attendance Voucher creation screen?",
        opts: ["Ctrl + F5", "Ctrl + F4", "Alt + F7", "F5"],
        ans: 0,
        exp: "Ctrl + F5 opens the Attendance Voucher screen in Tally Prime Payroll."
      },
      {
        q: "Which voucher type and helper shortcut is used to calculate monthly salaries for all employees in a single automated step?",
        opts: ["Payroll Voucher (Ctrl + F4) using Payroll AutoFill (Alt + A)", "Journal Voucher (F7)", "Receipt Voucher (F6)", "Sales Invoice (F8)"],
        ans: 0,
        exp: "Ctrl + F4 (Payroll Voucher) with Alt + A (Payroll AutoFill) computes salaries across all employees automatically."
      },
      {
        q: "What is the monthly gross wage ceiling for an employee to be covered under the Employee State Insurance (ESI) scheme?",
        opts: ["₹21,000 per month (₹25,000 for employees with disabilities)", "₹50,000 per month", "₹10,000 per month", "No limit"],
        ans: 0,
        exp: "Employees with gross monthly wages up to ₹21,000 are mandatorily covered under ESI."
      },
      {
        q: "Where can an HR manager view and print an itemized individual employee Pay Slip in Tally Prime?",
        opts: ["Gateway of Tally -> Display More Reports -> Payroll Reports -> Pay Slips -> Single Pay Slip", "GOT -> Balance Sheet", "GOT -> Day Book", "GOT -> Banking"],
        ans: 0,
        exp: "Single Pay Slip under Payroll Reports displays and prints the complete itemized earnings and deductions breakdown."
      }
    ],
    reflection: [
      "I can enable and configure the complete Payroll module in Tally Prime.",
      "I can create Employee Masters, Attendance Types, and statutory Pay Heads.",
      "I can define Salary Structures and record monthly Attendance.",
      "I can execute Payroll AutoFill processing, bank salary payments, and generate Pay Slips."
    ]
  },
  day29: {
    title: "Day 31 — BRS & Financial Analysis",
    objectives: [
      "Understand the mechanics of Bank Ledger configuration, Cheque Books, and e-Banking in Tally Prime.",
      "Record various bank transactions including Cheque deposits, NEFT/RTGS payments, Bank charges, and Interest.",
      "Understand why Company Bank Book balances differ from Bank Passbook / Statement balances.",
      "Perform Manual Bank Reconciliation by setting Instrument Dates and Bank Clearance Dates.",
      "Execute Auto Bank Reconciliation by importing electronic bank statements (CSV/Excel/MT940).",
      "Audit key banking and financial health reports: Bank Book, Cheque Register, Ratio Analysis, and Cash Flow.",
      "Use AI to investigate bank reconciliation discrepancies, determine root causes, and generate adjustment journal vouchers."
    ],
    explanation: `Bank Reconciliation Statement (BRS) is a vital internal financial control that reconciles the bank balance shown in a company's books of accounts (Bank Ledger) with the balance reported on the official Bank Statement/Passbook. Discrepancies commonly arise due to timing differences (unpresented cheques, uncredited deposits), direct bank transactions (bank charges, interest credited, ECS debits), and clerical posting errors. Tally Prime provides both automated e-Banking reconciliation and powerful manual reconciliation tools.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Bank Ledgers, Cheque Books & e-Payments Setup',
        content: '• Bank Account Types in Tally:\n  1. Bank Accounts (Assets): Current Account, Savings Account.\n  2. Bank OD / OCC A/c (Liabilities): Overdraft or Cash Credit facilities against collateral or hypothecation.\n• Advanced Banking Master Configuration (GOT -> Create -> Ledger):\n  → Bank Details: Select Bank Name (e.g. HDFC Bank, State Bank of India, ICICI Bank) to enable pre-configured cheque printing formats.\n  → Account Number & IFSC Code: Enables e-Payments (NEFT/RTGS/IMPS) export.\n  → Cheque Book Configuration: Define cheque number ranges (e.g., 000101 to 000200) and set auto-increment cheque numbering.\n  → e-Banking Configuration: Enable Auto Bank Reconciliation to import bank statement files directly.',
        icon: 'CreditCard',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'card',
        title: '2. Bank Transactions & The Need for BRS',
        content: '• Common Bank Transactions:\n  • Payment Voucher (F5): Cheques issued to suppliers, vendor NEFT/RTGS transfers, tax challan payments.\n  • Receipt Voucher (F6): Cheques received from customers, incoming wire transfers, UPI receivables.\n  • Contra Voucher (F4): Cash deposited into bank (Dr Bank, Cr Cash) or cash withdrawn from ATM for office use (Dr Cash, Cr Bank).\n  • Bank Charges (F5/F7): Direct account maintenance fees, cheque bounce fees, loan processing fees.\n• Why Bank Book != Bank Statement?\n  1. Cheques issued to creditors but not yet presented for payment at the bank (Unpresented Cheques).\n  2. Cheques deposited into bank but not yet cleared/credited by clearing house (Uncredited Cheques).\n  3. Direct debits by bank (bank charges, insurance ECS, loan EMIs) not yet entered in Tally.\n  4. Direct deposits by customers or interest credited by bank unknown until statement review.',
        icon: 'Sliders',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. Manual vs. Auto Bank Reconciliation in Tally Prime',
        leftTitle: 'Manual Bank Reconciliation',
        leftDesc: 'Pathway: GOT -> Banking -> Bank Reconciliation -> Select Bank Ledger.\n• Press Alt + F5 for Detailed View.\n• Tally displays all vouchers with Instrument No, Date, and a "Bank Date" column.\n• Enter the exact date each cheque cleared on the physical bank statement in the "Bank Date" column.\n• As dates are entered, Tally computes "Balance as per Company Books", "Amounts not reflected in Bank", and "Balance as per Bank".',
        rightTitle: 'Auto Bank Reconciliation (e-Banking)',
        rightDesc: 'Pathway: GOT -> Banking -> Bank Reconciliation -> Press Alt + O (Import) -> Bank Statement.\n• Supported Formats: CSV, Excel, XML, or MT940 statement downloaded from NetBanking.\n• Tally Prime automatically compares Instrument Numbers, Transaction Dates, and Amounts.\n• Matched entries are auto-reconciled with clearance dates; unmatched entries are highlighted for manual review.'
      },
      {
        type: 'tip',
        title: '4. Common Mismatches & Financial Health Reports',
        content: '• Common Errors in Banking:\n  → Transposition Error (e.g. ₹5,400 entered as ₹4,500 in Tally).\n  → Cheque Dishonour / Bounce: Customer cheque returned unpaid; requires reversal entry (Dr Customer, Cr Bank + Bank Bounce Charges).\n• Banking & Financial Reports in Tally:\n  1. Cheque Register: GOT -> Banking -> Cheque Register (audits available, issued, and cancelled cheques).\n  2. Cash / Bank Summary: Under Display More Reports -> Account Books.\n  3. Ratio Analysis (GOT -> Ratio Analysis): Working Capital, Current Ratio, Quick Ratio, Debt-Equity Ratio, and Return on Capital Employed (ROCE).\n  4. Cash Flow & Funds Flow Statement: Evaluates liquidity from Operating, Investing, and Financing activities.',
        icon: 'BarChart2',
        color: '#7c3aed',
        bgColor: 'rgba(124, 58, 237, 0.03)'
      }
    ],
    demonstration: `Executing Banking Operations & Bank Reconciliation in Tally Prime:
1. Create Bank Ledger:
   - Name: 'HDFC Bank Current Account' -> Under: 'Bank Accounts'
   - Set Bank Name: 'HDFC Bank (India)' | A/c No: '50200012345678' | IFSC: 'HDFC0001234'
   - Set 'Alter Cheque Books' = YES -> Book 1: Range 100001 to 100100 (100 Cheques).
   - Set 'Enable Auto Reconciliation' = YES.
2. Record Bank Transactions:
   - Cheque Payment (F5): Pay ₹45,000 to 'Zenith Infotech' -> Instrument No auto-populates '100001'.
   - Cheque Deposit (F6): Receive ₹80,000 from 'Kovai Traders' -> Cheque No '450912' deposited.
   - Bank Charges (F5): Debit 'Bank Charges' ₹750 -> Credit 'HDFC Bank'.
3. Perform Manual Bank Reconciliation:
   - Go to Gateway of Tally -> Banking -> Bank Reconciliation -> Select 'HDFC Bank Current Account'.
   - In the 'Bank Date' column:
     • For Zenith Infotech (Chq 100001): Enter Bank Date as '04-Apr-2026' (Cleared 2 days later).
     • For Kovai Traders (Chq 450912): Leave Bank Date BLANK (Uncredited cheque still in clearing).
   - Observe Tally's summary bar:
     • Balance as per Company Books: ₹1,50,000
     • Amounts not reflected in Bank: ₹80,000 Cr
     • Balance as per Bank: ₹2,30,000. Press Ctrl+A to save reconciliation.
4. View Financial Health: GOT -> Ratio Analysis (Check Current Ratio and Quick Ratio).`,
    realWorldExample: `A manufacturing firm closed its monthly books showing a bank ledger balance of ₹12,40,000, while their online netbanking passbook showed ₹14,15,000. Through Tally Prime's BRS, the accountant discovered: (1) ₹2,50,000 in cheques issued to raw material vendors had not yet been presented, (2) an uncredited customer cheque of ₹80,000 was in transit, and (3) the bank had auto-debited ₹5,000 quarterly locker rent. Reconciling cleared items and booking the locker fee brought both balances into exact mathematical agreement.`,
    aiActivity: `AI Task: Analyse a bank reconciliation mismatch and identify possible causes.

Copy and paste this prompt template into your AI Assistant:
---
"Act as a Senior Chartered Accountant, Chief Financial Officer (CFO), and Forensic Banking Auditor.

I am reconciling the bank account of 'Apex Technologies Pvt Ltd' for the month ended April 30, 2026.
Here is the financial data:

1. Balances:
   - Bank Balance as per Company Cash/Bank Book (Debit Balance): ₹6,84,500
   - Bank Balance as per Bank Passbook/Statement (Credit Balance): ₹8,12,200
   - Net Discrepancy Mismatch: ₹1,27,700

2. Transaction Audit Findings:
   - Finding A: Cheques issued to suppliers during April totaling ₹2,40,000, but only ₹1,15,000 were presented and cleared at the bank by April 30.
   - Finding B: Cheques received from customers totaling ₹1,85,000 deposited on April 28; bank statement shows only ₹95,000 credited (₹90,000 credited on May 3).
   - Finding C: A direct NEFT customer payment of ₹65,000 from 'CyberNet Systems' was credited directly into the bank on April 29, but no entry was recorded in Tally.
   - Finding D: Bank statement reflects debit of ₹1,800 for annual account maintenance charges and SMS alert fees, not yet recorded in Tally.
   - Finding E: Bank credited interest on fixed deposit sweep-in account of ₹4,600 on April 30, not recorded in Tally.
   - Finding F: A customer cheque for ₹22,000 deposited on April 20 was dishonoured/returned unpaid by the bank due to signature mismatch on April 26; bank levied ₹400 bounce charges. No reversal entry exists in Tally.
   - Finding G: A payment of ₹32,400 to 'Metro Logistics' was erroneously recorded in Tally's payment voucher as ₹23,400 (Transposition error of ₹9,000).

Please perform a comprehensive Bank Reconciliation analysis:
1. Classify each of the 7 findings into Timing Difference vs. Book Error vs. Direct Bank Transaction.
2. Prepare a formal, step-by-step Bank Reconciliation Statement starting with Company Book Balance (₹6,84,500) and proving it reconciles to the Bank Passbook Balance (₹8,12,200).
3. Specify the exact adjustment journal and payment vouchers that must be recorded in Tally Prime to update the books.
4. Calculate the true Adjusted Bank Book Balance."
---`,
    handsOnTask: "Create a Bank Ledger with cheque ranges in Tally Prime -> Record 5 banking transactions (deposit, supplier payment, NEFT, bank charges) -> Open Banking -> Bank Reconciliation -> Enter clearance dates -> Resolve a mismatch using the AI Activity template -> Extract Ratio Analysis.",
    assignment: `Assignment 29: Complete Banking Operations, BRS & Financial Health Lab
1. Bank Master Setup:
   - Create 'State Bank of India Current A/c' under Bank Accounts with A/c No, IFSC, Cheque Book (Cheques 5001 to 5050), and Auto Reconciliation enabled.
2. Record Bank Vouchers:
   - Contra (F4): Cash deposited into SBI A/c ₹3,00,000.
   - Payment (F5): Cheque 5001 issued to 'Premier Suppliers' for ₹65,000.
   - Payment (F5): Cheque 5002 issued to 'Global Tech Hardware' for ₹48,000.
   - Receipt (F6): Received cheque ₹95,000 from 'Vortex Enterprises' and deposited into SBI.
   - Payment (F5): Record direct bank charges of ₹850 debited by SBI.
3. Bank Reconciliation (BRS):
   - Open GOT -> Banking -> Bank Reconciliation -> Select SBI Current A/c.
   - Reconcile Cheque 5001 (Cleared on 28-Apr) and leave Cheque 5002 unpresented.
   - Reconcile customer cheque ₹95,000 with clearance date.
   - Verify that 'Balance as per Bank' matches the intended passbook position.
4. AI Mismatch Investigation:
   - Solve the 7-finding mismatch case from the AI Activity and document the required rectification journal entries.
5. Financial Ratio Analysis:
   - Navigate to GOT -> Ratio Analysis and extract: Current Ratio, Quick Ratio, Debt-Equity Ratio, and Net Profit %.`,
    quiz: [
      {
        q: "What is the primary purpose of preparing a Bank Reconciliation Statement (BRS)?",
        opts: ["To explain and reconcile the difference between the bank balance in company books and the balance in the bank passbook", "To apply for a bank loan", "To calculate employee income tax", "To format company invoices"],
        ans: 0,
        exp: "BRS reconciles differences between the company's ledger cash/bank book balance and the bank statement balance due to timing delays and unrecorded bank entries."
      },
      {
        q: "Where in Tally Prime do you access the Bank Reconciliation tool?",
        opts: ["Gateway of Tally -> Banking -> Bank Reconciliation", "Gateway of Tally -> Balance Sheet", "Gateway of Tally -> Inventory Info", "Gateway of Tally -> Display -> Day Book"],
        ans: 0,
        exp: "Bank Reconciliation is located directly under Gateway of Tally -> Banking -> Bank Reconciliation."
      },
      {
        q: "How does an 'Unpresented Cheque' (cheque issued to a supplier but not yet cleared at the bank) affect the BRS when starting from Company Book Balance?",
        opts: ["It must be added back to the Company Book Balance", "It must be deducted from the Company Book Balance", "It is ignored completely", "It is multiplied by tax rates"],
        ans: 0,
        exp: "Since the company already deducted the cheque from its book, but the bank has not yet paid it out, it must be added back to arrive at the bank statement balance."
      },
      {
        q: "What should be done in Tally Prime when a deposited customer cheque bounces / is dishonoured?",
        opts: ["Record a reversal entry debiting the Customer A/c and crediting Bank A/c along with any bank bounce charges", "Delete the company data", "Ignore the bounce", "Create a new bank"],
        ans: 0,
        exp: "A dishonoured cheque must be reversed by debiting the customer ledger (re-establishing the debt) and crediting the bank ledger."
      },
      {
        q: "Which report in Tally Prime provides an instant snapshot of Current Ratio, Quick Ratio, and Working Capital?",
        opts: ["Gateway of Tally -> Ratio Analysis", "Gateway of Tally -> Stock Summary", "Gateway of Tally -> Trial Balance", "Gateway of Tally -> Day Book"],
        ans: 0,
        exp: "Ratio Analysis under Gateway of Tally delivers key liquidity, solvency, and profitability metrics."
      }
    ],
    reflection: [
      "I understand why the company bank ledger balance differs from the bank statement.",
      "I can configure Bank Ledgers, cheque books, and e-banking features in Tally Prime.",
      "I can perform both manual bank reconciliation and auto statement reconciliation.",
      "I can use AI to audit complex bank mismatches and interpret financial health ratios."
    ]
  },
  day30: {
    title: "Day 32 — 🚀 Final Project 1: End-to-End Business Accounting",
    objectives: [
      "Execute the entire commercial accounting lifecycle for a full-scale corporate enterprise: 'Apex Global Technologies & Hardware Solutions Pvt Ltd'.",
      "Configure company features (F11) covering Multi-Godown, Order Processing, GST, TDS, and Payroll.",
      "Set up Chart of Accounts: Primary/Secondary Groups, Opening Balances, and Statutory Ledgers.",
      "Record full-cycle transactions: Capital induction, Bulk procurement, Sales orders, Invoicing, Returns, BoM Assembly, Expenses with TDS, and Payroll.",
      "Use AI as an Intelligent Accounting Assistant to audit entries, detect posting errors, and verify trial balance integrity.",
      "Analyze final financial statements (Balance Sheet, P&L, Cash Flow, GSTR-1, GSTR-3B, BRS) with AI-powered CFO insights."
    ],
    explanation: `Final Project 1 brings together all 29 days of Tally Prime and statutory accounting knowledge into a unified, professional enterprise case study. Students take full operational ownership of 'Apex Global Technologies & Hardware Solutions Pvt Ltd', setting up masters, executing the complete transaction cycle across Inventory, GST, TDS, Payroll, and Banking, and utilizing AI for error detection, variance analysis, and strategic financial decision-making.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Project Blueprint: The 7-Stage Accounting Lifecycle',
        content: '• Complete Enterprise Lifecycle:\n  1. Company Creation & Feature Matrix (F11): Multi-Godown, Bill of Materials, GSTIN, TAN (TDS), Payroll, and Price Levels.\n  2. Chart of Accounts: Establishing clean group hierarchies, opening capital balances, and supplier/customer ledgers.\n  3. Inventory & Order Pipeline: Purchase Orders -> Receipt Notes (GRN) -> Purchase Invoices -> Sales Orders -> Delivery Challans -> Tax Invoices.\n  4. Manufacturing & Assembly: Setting up BoMs and recording Manufacturing Journals for custom assembled enterprise hardware.\n  5. Statutory Deductions & Payroll: Booking vendor expenses with TDS (194C/194J) and running automated monthly staff payroll (PF/ESI/PT).\n  6. Banking & BRS: Processing payments, deposits, electronic bank reconciliation, and cash flow tracking.\n  7. Reporting & AI Auditing: Extracting Balance Sheet, P&L, GSTR-3B, TDS 26Q, and deploying AI CFO audits.',
        icon: 'Briefcase',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'card',
        title: '2. Case Study Scenario: Apex Global Technologies Pvt Ltd',
        content: '• Profile: Premier IT infrastructure supplier, computer assembly manufacturer, and enterprise consulting firm in Chennai, Tamil Nadu.\n• Capital Structure: ₹50,00,000 Initial Share Capital deposited into HDFC Bank Current A/c.\n• Infrastructure: Central Warehouse (Ambattur), Assembly Line (Guindy), and Corporate Showroom (T. Nagar).\n• Product Lines: Raw computer hardware parts, Assembled "Apex Titan Server" workstations, and Managed IT Support Contracts.\n• Compliance: GSTIN: 33AAAAA1234A1Z5 | TAN: CHEA12345B | PF & ESI Registered.',
        icon: 'Layers',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. The AI Accounting Co-Pilot Workflow',
        leftTitle: 'Stage 1: Error Detection & Audit',
        leftDesc: 'Feed draft Trial Balance & Transaction logs into AI to:\n• Identify misplaced ledger groups (e.g. expenses grouped under Current Assets).\n• Detect missing TDS deductions on professional/contractor bills exceeding statutory thresholds.\n• Flag GST rate mismatches (e.g. 18% item mapped to 12% IGST).\n• Spot unallocated cost centers or negative godown stock.',
        rightTitle: 'Stage 2: Financial Intelligence & Insights',
        rightDesc: 'Feed final Balance Sheet, P&L & Ratio Analysis into AI to:\n• Calculate Gross Profit %, Operating Margin %, and Net Profit Margin % trends.\n• Evaluate Working Capital adequacy and Debtors Collection Period.\n• Generate executive recommendations for inventory holding cost reduction and tax planning.'
      },
      {
        type: 'tip',
        title: '4. Deliverables & Presentation Standard',
        content: '• Professional Project Portfolio Deliverables:\n  1. Tally Company Backup / Final Data file.\n  2. Financial Statements: Trial Balance, Profit & Loss A/c, Balance Sheet (Vertical/Horizontal).\n  3. Statutory Tax Pack: GSTR-1, GSTR-3B, TDS Form 26Q summary, Monthly Payroll Statement.\n  4. Reconciled Bank Statement (BRS) with zero unexplained variance.\n  5. AI Financial Audit Report & Executive Management Advisory Deck.',
        icon: 'Award',
        color: '#7c3aed',
        bgColor: 'rgba(124, 58, 237, 0.03)'
      }
    ],
    demonstration: `Comprehensive Project Execution Roadmap:
1. Company Setup: Create 'Apex Global Technologies & Hardware Solutions Pvt Ltd' (Tamil Nadu). Enable GST (GSTIN: 33AAAAA1234A1Z5), TDS (TAN: CHEA12345B), Payroll, Godowns, and Orders in F11.
2. Opening Balances: Capital A/c ₹50,00,000 (Cr) | HDFC Bank Current A/c ₹45,00,000 (Dr) | Cash in Hand ₹5,00,000 (Dr).
3. Procurement & Inward: Procure ₹15,00,000 raw server components from 'Intel Tech Distributors' with 18% GST (F9 Purchase).
4. Assembly Run: Create BoM for 'Apex Titan Server' -> Record Manufacturing Journal producing 10 servers with ₹30,000 technician assembly wages allocated.
5. Sales Fulfillment: Record Sales Order from 'Cognizant Technologies' for 6 Titan Servers @ ₹1,80,000 each + 18% GST -> Issue Delivery Note -> Generate Sales Tax Invoice (F8).
6. Expense with TDS: Book Software Architecture Consulting fees of ₹1,50,000 from 'Cyber Architects LLP' with 10% TDS under Sec 194J (Journal F7).
7. Payroll Run: Process monthly payroll for 4 staff members (Gross: ₹1,80,000, PF: ₹15,600, PT: ₹800) via Payroll AutoFill (Ctrl+F4) and disburse salaries via HDFC Bank (F5).
8. BRS: Perform Bank Reconciliation for HDFC Bank Current A/c.
9. AI Audit: Export Trial Balance and P&L -> Run AI Diagnostic Prompt.`,
    realWorldExample: `In corporate enterprise deployments, junior accountants enter hundreds of daily vouchers across procurement, manufacturing, and payroll. The senior financial controller uses automated Tally reports combined with AI prompt workflows to audit debit/credit integrity, ensure zero statutory tax leakages under GST/TDS, and present boardroom-ready business health dashboards to the Managing Director.`,
    aiActivity: `AI Challenge: AI-Powered Financial Statement Audit & Executive Insights Report

Copy and paste this prompt template into your AI Assistant along with your project figures:
---
"Act as an Elite Chief Financial Officer (CFO), Statutory Auditor, and Management Consultant.

I have completed the end-to-end accounting simulation for 'Apex Global Technologies & Hardware Solutions Pvt Ltd' in Tally Prime. Here is our financial summary for the period:

1. Revenue & Cost of Goods Sold:
   - Total Sales Revenue: ₹24,80,000 (GST 18%: ₹4,46,400)
   - Cost of Raw Materials Consumed: ₹12,40,000
   - Direct Manufacturing Labor & Overheads: ₹65,000
   - Closing Stock of Finished Servers & Parts: ₹6,80,000

2. Operating Expenses & Statutory:
   - Administrative & Office Rent: ₹1,20,000
   - Professional & Legal Fees (TDS 10% deducted): ₹1,50,000
   - Staff Payroll & Employer Contributions: ₹2,10,000
   - Depreciation on Equipment: ₹45,000

3. Balance Sheet Position:
   - Shareholder Capital & Reserves: ₹50,00,000
   - Sundry Debtors (Receivables): ₹9,50,000 (₹3,00,000 overdue > 45 days)
   - Sundry Creditors (Payables): ₹5,80,000
   - Net Output GST Payable: ₹1,62,000 | TDS Payable: ₹15,000
   - Bank Balance in HDFC Current A/c: ₹32,70,000

Please execute a rigorous AI CFO Audit & Business Advisory:
1. Data Integrity & Compliance Check:
   - Verify ledger balances, tax liability calculations, and statutory deduction accuracy.
   - Highlight any potential compliance risks or audit flags.
2. Financial Health & Ratio Diagnostics:
   - Calculate Gross Margin %, Net Profit Margin %, Operating Expense Ratio, Current Ratio, Quick Ratio, and Debtor Days.
3. Strategic Business Insights & Cost Optimization:
   - Provide 4 concrete recommendations to accelerate cash collections from overdue debtors.
   - Suggest 3 inventory management optimizations to prevent cash lockup in hardware components.
4. Executive Summary for Board of Directors:
   - Write a 1-page executive briefing summarizing business performance, liquidity strength, and growth readiness."
---`,
    handsOnTask: "Build 'Apex Global Technologies Pvt Ltd' in Tally Prime -> Configure all F11 features -> Create Chart of Accounts -> Record 10 complete transactions (Procurement, BoM Assembly, Sales, TDS Expense, Payroll, Banking) -> Extract Trial Balance, P&L, Balance Sheet -> Run AI Audit Prompt.",
    assignment: `Final Project 1 Deliverable Portfolio:
1. Tally Company Creation & Features:
   - Create 'Apex Global Technologies & Hardware Solutions Pvt Ltd' with full Tamil Nadu GST, TAN, and Payroll master configurations.
2. Master Setup:
   - Create 3 Godowns, 5 Raw Material stock items, 1 Finished Server with BoM, 4 Employee Masters with Pay Heads, and statutory tax ledgers.
3. Complete 10-Voucher Commercial Cycle:
   - V1: Capital introduction ₹50 Lakhs into Bank.
   - V2: Raw material purchase ₹15 Lakhs + 18% GST on credit.
   - V3: Manufacturing Journal assembling 10 Apex Titan Servers with ₹30k overheads.
   - V4: Sales Order & Delivery Note for 6 Servers to Cognizant Technologies.
   - V5: Sales Tax Invoice ₹10,80,000 + 18% GST.
   - V6: Credit Note for 1 returned server due to wrong port specs.
   - V7: Consulting bill ₹1,50,000 with 10% TDS under Sec 194J booked in F7.
   - V8: Monthly Payroll processed (Ctrl+F4) for 4 staff with PF & PT.
   - V9: Bank payments for vendor invoice, TDS challan, and net salaries.
   - V10: Bank Reconciliation Statement (BRS) completed.
4. Reports Pack Submission:
   - Export and submit: (a) Balance Sheet, (b) Profit & Loss Statement, (c) Trial Balance, (d) GSTR-3B summary, and (e) Stock Summary.
5. AI Executive Insights:
   - Submit the completed AI CFO Audit & Strategic Recommendations report.`,
    quiz: [
      {
        q: "What is the correct sequence of establishing a new commercial accounting system in Tally Prime?",
        opts: ["Company Creation -> F11 Feature Configuration -> Groups & Ledgers -> Inventory Masters -> Transactions -> Statutory Compliance -> Financial Reports", "Transactions -> Ledgers -> Company Creation", "Balance Sheet -> Ledgers -> Vouchers", "Reports -> Payroll -> Company Creation"],
        ans: 0,
        exp: "The standard workflow moves from company creation and feature activation to masters setup, transaction processing, and final financial reporting."
      },
      {
        q: "In an end-to-end IT hardware assembly business, which voucher type converts raw components into finished servers with capitalized labor?",
        opts: ["Manufacturing Journal (Stock Journal configured for manufacturing)", "Sales Invoice (F8)", "Payment Voucher (F5)", "Contra Voucher (F4)"],
        ans: 0,
        exp: "The Manufacturing Journal automatically consumes raw materials based on the BoM and capitalizes direct labor/overheads into finished unit cost."
      },
      {
        q: "When booking a ₹2,00,000 professional IT architecture bill subject to 10% TDS under Section 194J in Journal (F7), what is the correct entry?",
        opts: ["Debit Professional Fees ₹2,00,000 | Credit Vendor A/c ₹1,80,000 | Credit TDS on Professional Fees ₹20,000", "Debit Vendor A/c ₹2,00,000 | Credit Cash ₹2,00,000", "Debit Bank ₹2,00,000 | Credit Sales ₹2,00,000", "Debit TDS ₹20,000 | Credit Professional Fees ₹20,000"],
        ans: 0,
        exp: "Expenses are debited for the gross amount (₹2,00,000), crediting net payable to vendor (₹1,80,000) and TDS liability to government (₹20,000)."
      },
      {
        q: "Which key statutory return in Tally Prime provides the summary of monthly output tax liability and Input Tax Credit (ITC) for GST filing?",
        opts: ["GSTR-3B", "GSTR-1", "Form 26Q", "Form 16A"],
        ans: 0,
        exp: "GSTR-3B is the monthly self-declaration summary return for declaring outward supplies, eligible ITC, and tax payment."
      },
      {
        q: "How does AI assist a Senior Financial Accountant when analyzing a finalized Trial Balance and Balance Sheet?",
        opts: ["By detecting classification errors, testing ratio benchmarks, identifying working capital risks, and generating strategic business insights", "By replacing physical keyboards", "By deleting old company files", "By printing receipts on paper"],
        ans: 0,
        exp: "AI acts as an intelligent co-pilot, performing deep financial audits, spotting ledger abnormalities, and generating actionable management insights."
      }
    ],
    reflection: [
      "I can independently execute the entire accounting lifecycle from company creation to financial reporting in Tally Prime.",
      "I can integrate Inventory, BoM Manufacturing, GST, TDS, and Payroll into a seamless corporate workflow.",
      "I can use AI to audit accounting entries, verify statutory accuracy, and calculate financial ratios.",
      "I can generate executive business insights and CFO-level strategic recommendations."
    ]
  },
  day31: {
    title: "🚀 Final Project 2 + Final Assessment",
    objectives: [
      "Select and independently manage an industry-specific enterprise accounting scenario in Tally Prime.",
      "Configure industry-tailored masters across Trading, Medical Store, Manufacturing, Service, or Retail business models.",
      "Record complete fiscal accounting entries, batch tracking, price levels, statutory taxes (GST/TDS), and payroll.",
      "Generate comprehensive financial reports: Trial Balance, P&L, Balance Sheet, Cash Flow, GSTR returns, and Stock Valuation.",
      "Conduct an AI-driven Forensic Accounting Audit, Scenario Stress-Testing, and Executive Business Presentation.",
      "Successfully complete the Final Course Capstone Assessment and Viva-Voce Evaluation."
    ],
    explanation: `The Final Capstone Project & Assessment is the crowning achievement of the Tally Prime mastery curriculum. Students choose from 5 diverse real-world industry domains, building a complete, audited accounting system from scratch. You will prove end-to-end competency in financial accounting, inventory control, tax compliance, payroll administration, and AI-powered business intelligence.`,
    explanationSections: [
      {
        type: 'intro',
        title: '1. Select Your Capstone Industry Domain',
        content: 'Choose 1 of the following 5 real-world industry tracks for your Capstone Portfolio:\n• Track 1: Trading Business (Horizon Consumer Durables — Wholesale & Retail distribution, multi-price levels, interstate GST, bulk volume rebates).\n• Track 2: Medical Store & Pharmacy (Lifeline MediCorp Pharmacy — Batch numbers, Mfg/Expiry dates, Drug License, HSN 5% & 12% GST, expiry returns).\n• Track 3: Manufacturing Business (Titan Precision Engineering — Raw sheet metal/castings procurement, multi-stage BoM assembly, manufacturing overheads, job costing).\n• Track 4: Service Business (Starlight Digital Media & Cloud Consulting — SAC codes, 18% GST, Section 194J/194C TDS deductions, project cost centers, retainer billing).\n• Track 5: Retail Business / Supermarket (FreshMart Supermarket & Gourmet — POS counter billing, multi-tender payment, barcode tracking, fast-moving consumer goods).',
        icon: 'Briefcase',
        color: '#2563eb',
        bgColor: 'rgba(37, 99, 235, 0.03)'
      },
      {
        type: 'card',
        title: '2. Capstone Execution Framework',
        content: '• Milestone 1: Master Setup & Policy Configuration\n  → Create company, enable relevant F11 features, configure Chart of Accounts, set opening balances.\n• Milestone 2: 15 Core Commercial Transactions\n  → Capital induction, procurement with GST, multi-godown stock movements, commercial sales, debit/credit notes, expense bookings with TDS, monthly payroll run, and bank settlement.\n• Milestone 3: Bank Reconciliation & Statutory Filings\n  → Perform BRS, reconcile uncleared cheques, generate GSTR-1, GSTR-3B, Form 26Q, and PF/ESI challans.\n• Milestone 4: Financial Statements & Ratio Analysis\n  → Extract Trial Balance, Trading & P&L A/c, Balance Sheet, Cash Flow, Stock Summary, and key Financial Ratios.',
        icon: 'Layers',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.03)'
      },
      {
        type: 'comparison',
        title: '3. AI Forensic Audit & Strategic Boardroom Briefing',
        leftTitle: 'AI Forensic Audit Review',
        leftDesc: 'Prompt AI to stress-test your numbers:\n• Audit debt-equity balance and solvency health.\n• Spot potential tax exposure under GST ITC non-reconciliation (GSTR-2B vs 3B).\n• Check inventory turnover and dead-stock holding risk.\n• Validate statutory deduction timeliness and penalty exposure.',
        rightTitle: 'Executive Insights & Board Deck',
        rightDesc: 'Deliver a structured business report:\n• Executive Summary of Profitability & Margins.\n• Working Capital Optimization Blueprint.\n• 12-Month Financial Forecasting & Growth Strategy.\n• Pricing & Product Mix Recommendations.'
      },
      {
        type: 'tip',
        title: '4. Final Assessment Rubric & Certification Standards',
        content: '• Evaluation Criteria (100 Points Total):\n  1. Company & Master Configuration Integrity: 20 pts\n  2. Transaction Accuracy & Double-Entry Correctness: 25 pts\n  3. Inventory, BoM & Batch Precision: 15 pts\n  4. GST, TDS & Statutory Tax Compliance: 15 pts\n  5. BRS & Financial Statement Reconciliation: 10 pts\n  6. AI Financial Audit & Strategic Insights Quality: 15 pts',
        icon: 'Award',
        color: '#7c3aed',
        bgColor: 'rgba(124, 58, 237, 0.03)'
      }
    ],
    demonstration: `Capstone Project Walkthrough — Choosing & Executing Your Track:
1. Track Selection: Choose your industry track (e.g., Track 1: Horizon Consumer Durables).
2. Create Company in Tally Prime: Enter registered address, GSTIN, PAN, TAN, and fiscal year.
3. Feature Enablement (F11): Enable Multi-Godown, Batch Details / BoM, Price Levels, GST, TDS, and Payroll according to track requirements.
4. Master Creation: Setup Groups, Ledgers, Stock Groups, Stock Categories, Units, Stock Items with HSN/GST rates, and Employee masters.
5. Record 15 Transactions:
   - Introduce initial capital and procure fixed assets & opening stock.
   - Record purchases from local and interstate vendors with tax calculation.
   - Execute sales orders, delivery notes, and tax invoices across retail/wholesale price tiers.
   - Record purchase and sales returns via Debit & Credit Notes.
   - Book operating expenses with TDS deduction (Sec 194C/194J/194I).
   - Process monthly staff attendance and run Payroll AutoFill.
   - Settle vendor bills, deposit tax challans, and disburse salaries via Bank.
   - Reconcile Bank Account (BRS).
6. Export Financial Reports and run the Capstone AI Audit.`,
    realWorldExample: `A certified Tally professional stepping into a Chief Accountant or Financial Controller role is expected to take complete ownership of a company's financial records from Day 1. By executing this multi-industry capstone project and defending the numbers with an AI-powered executive report, students demonstrate real-world job readiness equivalent to seasoned accounting professionals.`,
    aiActivity: `AI Activity: Capstone Multi-Industry Audit, Stress-Testing & Boardroom Presentation

Copy and paste this prompt template into your AI Assistant along with your capstone data:
---
"Act as a Managing Director of a Top-Tier Accounting Audit Firm and Chief Financial Strategist.

I am submitting my Final Capstone Accounting Project in Tally Prime.
Here are my project details:

1. Chosen Industry Track: [Insert: Trading / Medical Store / Manufacturing / Service / Retail]
2. Company Name: [Insert Company Name]
3. Core Financial Figures:
   - Total Gross Revenue: [Insert Amount]
   - Gross Profit: [Insert Amount] (Gross Margin: [%])
   - Operating Expenses: [Insert Amount]
   - Net Profit: [Insert Amount] (Net Margin: [%])
   - Total Assets: [Insert Amount] | Total Liabilities: [Insert Amount]
   - Cash & Bank Balance: [Insert Amount]
   - Closing Inventory Valuation: [Insert Amount]
   - Sundry Debtors: [Insert Amount] | Sundry Creditors: [Insert Amount]
   - Total GST Paid (Net): [Insert Amount] | Total TDS Deposited: [Insert Amount]

Please perform an exhaustive Capstone Review and Executive Presentation:
1. Multi-Dimensional Forensic Audit:
   - Critique the financial ratios (Current Ratio, Quick Ratio, Debt-Equity, Asset Turnover).
   - Identify potential financial vulnerabilities, liquidity bottlenecks, or working capital strains.
2. Industry-Specific Scenario Stress-Testing:
   - What happens to cash flows if sales decline by 15% next quarter?
   - What happens if the top 2 debtors delay payments by 60 additional days?
3. Strategic Growth & Margin Expansion Roadmap:
   - Formulate 3 actionable strategies to boost Net Profit margin by 4-6%.
   - Suggest working capital improvements to shorten the cash conversion cycle.
4. Professional Capstone Evaluation & Scorecard:
   - Grade the accounting system architecture, statutory rigor, and commercial viability on a scale of 1 to 10 with detailed evaluator remarks."
---`,
    handsOnTask: "Select your Capstone Industry Track -> Build the complete company in Tally Prime from scratch -> Record 15 diverse transactions across Inventory, GST, TDS, Payroll, and Banking -> Complete BRS -> Extract full Financial Statements -> Generate the AI Boardroom Presentation.",
    assignment: `Final Project 2 Capstone Deliverable Dossier:
1. Capstone Project Selection & Setup:
   - Declare chosen industry scenario (Trading, Medical, Manufacturing, Service, Retail).
   - Submit Company Master configuration details and Chart of Accounts hierarchy.
2. Transaction Journal (15 Transactions Minimum):
   - Submit complete Day Book containing 15 distinct transactions covering procurement, sales, stock movement/BoM/batches, debit/credit notes, TDS expense, payroll, and banking.
3. Complete Financial Statements Pack:
   - Export and submit:
     • Balance Sheet (Horizontal and Vertical format)
     • Profit & Loss Account (with Gross & Net profit breakdown)
     • Trial Balance (Detailed view)
     • Stock Summary (with valuation method and godown/batch details)
     • Bank Reconciliation Statement (reconciled to ₹0 variance)
4. Statutory Tax Compliance Pack:
   - Export and submit:
     • GSTR-1 & GSTR-3B Summary
     • TDS Form 26Q Return Summary
     • Monthly Payroll Statement & Pay Slip
5. AI Boardroom Insights Presentation:
   - Submit the complete AI Forensic Audit, Stress-Testing analysis, and Executive Strategic Roadmap.`,
    quiz: [
      {
        q: "In a Medical Store accounting setup in Tally Prime, which specific feature is critical to ensure statutory drug safety compliance?",
        opts: ["Maintain Batch-wise Details with Manufacturing and Expiry Dates", "Cost Categories", "Bill of Materials", "Foreign Currency"],
        ans: 0,
        exp: "Batch-wise details with manufacturing and expiry dates are mandatory for pharmaceutical retail and wholesale to prevent dispensing expired medications."
      },
      {
        q: "For a Service Consulting firm in Tally Prime, what master code is used instead of HSN codes to classify services under GST?",
        opts: ["SAC (Service Accounting Code)", "BAR Code", "ISBN Code", "SKU Code"],
        ans: 0,
        exp: "SAC (Service Accounting Code) is used under Indian GST law to classify and determine tax rates for services."
      },
      {
        q: "In a Multi-Tier Trading business, how do Price Levels (e.g. Retail, Wholesale, Dealer) streamline sales billing?",
        opts: ["They automatically apply agreed discount rates and pricing based on the assigned customer category during invoice entry", "They increase taxes", "They change the font color", "They lock the bank account"],
        ans: 0,
        exp: "Price levels automatically fetch the pre-negotiated rate structure for retail, wholesale, or dealer customers, eliminating manual pricing errors."
      },
      {
        q: "What is the ultimate proof of mathematical accuracy in double-entry bookkeeping before preparing the Balance Sheet?",
        opts: ["The Trial Balance, where total debits must equal total credits", "The Employee Attendance register", "The Cheque Book cover", "The Company Logo"],
        ans: 0,
        exp: "A balanced Trial Balance (Total Debits = Total Credits) verifies the mathematical equilibrium of all posted ledger transactions."
      },
      {
        q: "How does combining Tally Prime proficiency with AI data analysis empower an accounting professional in the modern workplace?",
        opts: ["It transforms traditional bookkeeping into strategic financial leadership, enabling rapid error auditing, ratio diagnostics, and executive business insights", "It eliminates the need for accounting software", "It avoids paying statutory taxes", "It prints physical cash notes"],
        ans: 0,
        exp: "Pairing Tally Prime's precise accounting engine with AI analysis enables accountants to serve as strategic financial advisors and business leaders."
      }
    ],
    reflection: [
      "I have successfully built and managed a complete industry-specific accounting system from scratch in Tally Prime.",
      "I have mastered the full spectrum of Inventory, GST, TDS, Payroll, and Bank Reconciliation.",
      "I can generate, audit, and reconcile professional financial statements and statutory tax filings.",
      "I am confident in using AI to provide forensic audits, stress-testing, and strategic CFO-level business insights."
    ]
  }
};

// Aliases for backwards compatibility and project mapping
tallyDaysData.tally_project1 = tallyDaysData.tally_project1;
tallyDaysData.tally_project2 = tallyDaysData.day10;
tallyDaysData.tally_project3 = tallyDaysData.day15;
tallyDaysData.tally_project4 = tallyDaysData.day20;
tallyDaysData.tally_project5 = tallyDaysData.day25;
tallyDaysData.tally_project6 = tallyDaysData.day30;
tallyDaysData.tally_final_project = tallyDaysData.day31;
tallyDaysData.tally_prime_module1 = tallyDaysData.day1;
tallyDaysData.tally_prime_module2 = tallyDaysData.day2;
tallyDaysData.tally_prime_module3 = tallyDaysData.day3;
tallyDaysData.tally_prime_module4 = tallyDaysData.day4;
tallyDaysData.tally_prime_project1 = tallyDaysData.tally_project1;
tallyDaysData.tally_prime_module5 = tallyDaysData.day5;
tallyDaysData.tally_prime_module6 = tallyDaysData.day6;
tallyDaysData.tally_prime_module7 = tallyDaysData.day7;
tallyDaysData.tally_prime_module8 = tallyDaysData.day8;
tallyDaysData.tally_prime_module9 = tallyDaysData.day9;
tallyDaysData.tally_prime_project2 = tallyDaysData.day10;
tallyDaysData.tally_prime_module10 = tallyDaysData.day10;
tallyDaysData.tally_prime_module11 = tallyDaysData.day11;
tallyDaysData.tally_prime_module12 = tallyDaysData.day12;
tallyDaysData.tally_prime_module13 = tallyDaysData.day13;
tallyDaysData.tally_prime_module14 = tallyDaysData.day14;
tallyDaysData.tally_prime_project3 = tallyDaysData.day15;
tallyDaysData.tally_prime_module15 = tallyDaysData.day15;
tallyDaysData.tally_prime_module16 = tallyDaysData.day16;
tallyDaysData.tally_prime_module17 = tallyDaysData.day17;
tallyDaysData.tally_prime_module18 = tallyDaysData.day18;
tallyDaysData.tally_prime_module19 = tallyDaysData.day19;
tallyDaysData.tally_prime_project4 = tallyDaysData.day20;
tallyDaysData.tally_prime_module20 = tallyDaysData.day20;
tallyDaysData.tally_prime_module21 = tallyDaysData.day21;
tallyDaysData.tally_prime_module22 = tallyDaysData.day22;
tallyDaysData.tally_prime_module23 = tallyDaysData.day23;
tallyDaysData.tally_prime_module24 = tallyDaysData.day24;
tallyDaysData.tally_prime_project5 = tallyDaysData.day25;
tallyDaysData.tally_prime_module25 = tallyDaysData.day25;
tallyDaysData.tally_prime_module26 = tallyDaysData.day26;
tallyDaysData.tally_prime_module27 = tallyDaysData.day27;
tallyDaysData.tally_prime_module28 = tallyDaysData.day28;
tallyDaysData.tally_prime_module29 = tallyDaysData.day29;
tallyDaysData.tally_prime_project6 = tallyDaysData.day30;
tallyDaysData.tally_prime_module30 = tallyDaysData.day30;
tallyDaysData.tally_prime_final_project = tallyDaysData.day31;
tallyDaysData.tally_prime_module31 = tallyDaysData.day31;
