// 2-Day Beginner Prerequisite Curriculum: "Before Tally – Accounting Fundamentals"
// Ultra-simple English + Tamil meanings (தமிழ் பொருள்) for complete beginners
// Continuous example: Alpha Fly Computer Education (Computer Shop in Tamil Nadu)

export const PREREQ_TOPICS = [
  {
    id: 'bt_t1',
    topicNumber: 1,
    title: 'Introduction to Accounting',
    tamilTitle: 'கணக்கியல் அறிமுகம்',
    readTime: '3 min • Simple Basics',
    oneLineSummary: 'Accounting means writing down all money coming in and going out so you always know your real profit.',
    whatIsWhat: [
      {
        term: 'What is Accounting?',
        tamilTerm: 'கணக்கியல் (Kanakkiyal)',
        meaning: 'Writing down daily sales and expenses in an organized way to find out if your business made a Profit or Loss.',
        tamilMeaning: 'தினசரி வியாபார வரவு செலவுகளை ஒழுங்காக எழுதி, லாபமா நஷ்டமா என்று கண்டுபிடிக்கும் முறை.',
        example: 'Total Sales ₹50,000 − Total Expenses ₹35,000 = ₹15,000 Profit.'
      },
      {
        term: 'Bookkeeping vs Accounting',
        tamilTerm: 'ஏடுகள் பராமரிப்பு vs கணக்கியல்',
        meaning: 'Bookkeeping (ஏடுகள் பராமரிப்பு) is writing daily bills (Cash, Sales, Bills). Accounting summarizes them into Profit & Balance reports.',
        tamilMeaning: 'தினசரி பில்களை எழுதுவது ஏடுகள் பராமரிப்பு (Bookkeeping). மாத முடிவில் லாப-நஷ்டம் பார்ப்பது கணக்கியல் (Accounting).',
        example: 'Writing each bill daily = Bookkeeping | Checking monthly profit = Accounting.'
      },
      {
        term: 'What is a Business Transaction?',
        tamilTerm: 'வணிகப் பரிவர்த்தனை',
        meaning: 'Any activity involving money (₹) — buying goods, selling items, or paying bills (either Cash now or Credit later).',
        tamilMeaning: 'பணம் (₹) சம்பந்தப்பட்ட எந்த ஒரு கொடுக்கல் வாங்கலும் பரிவர்த்தனை ஆகும்.',
        example: 'Sold a mouse for ₹500 = Transaction ✅ | Customer just asks price = NOT a Transaction ❌.'
      }
    ],
    diagram: {
      title: 'How Accounting Works in 3 Simple Steps',
      type: 'flow',
      steps: [
        { label: '1. Daily Bills (Bookkeeping)', sub: 'Write every sale & expense', color: '#2563eb' },
        { label: '2. Group by Account', sub: 'Cash, Rent, Sales, Customers', color: '#059669' },
        { label: '3. Find Profit (Accounting)', sub: 'Know real profit & pending dues', color: '#7c3aed' }
      ]
    },
    shopStory: 'At Alpha Fly Computer Education, writing down every sale and expense prevents forgetting who still owes ₹18,000 for laptops.',
    workedExamples: [
      {
        title: 'Sum 1: Find Monthly Profit or Loss',
        problem: 'In April, Alpha Fly Computer Education earned ₹65,000 from laptop sales and ₹15,000 from computer repair fees. Total expenses were: Shop Rent ₹12,000, Assistant Salary ₹18,000, and Electricity Bill ₹2,000. Find the Profit or Loss.',
        steps: [
          'Step 1 (Total Income): ₹65,000 (Sales) + ₹15,000 (Repair Fees) = ₹80,000',
          'Step 2 (Total Expenses): ₹12,000 (Rent) + ₹18,000 (Salary) + ₹2,000 (EB) = ₹32,000',
          'Step 3 (Profit = Income − Expenses): ₹80,000 − ₹32,000 = ₹48,000'
        ],
        answer: 'Net Profit = ₹48,000',
        tamilNote: 'மொத்த வருமானம் ₹80,000 − மொத்த செலவு ₹32,000 = நிகர லாபம் ₹48,000.'
      },
      {
        title: 'Sum 2: Identify Which Events are Business Transactions',
        problem: 'Check which of these 3 events should be entered in accounts: (a) Paid ₹8,000 cash for printer ink, (b) Customer asked laptop price ₹42,000 and left, (c) Sold 1 monitor for ₹9,500 on UPI.',
        steps: [
          '(a) Paid ₹8,000 cash for ink → Money paid & goods received → Transaction ✅',
          '(b) Price enquiry only → No money or goods exchanged → NOT a Transaction ❌',
          '(c) Sold monitor ₹9,500 via UPI → Goods given & bank money received → Transaction ✅'
        ],
        answer: 'Only (a) and (c) are recorded in accounting (Total ₹17,500).',
        tamilNote: 'பணம் அல்லது சரக்கு கைமாறும் (a) மற்றும் (c) மட்டுமே கணக்கில் பதியப்படும்.'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: Shop sold keyboards for ₹2,000 cash. Is this a Business Transaction?', a: 'Yes ✅ Because money (₹2,000) and goods changed hands.' },
      { q: 'Sum 2: Monthly Total Sales = ₹95,000 and Total Shop Expenses = ₹68,000. Calculate the Profit.', a: 'Profit = ₹95,000 − ₹68,000 = ₹27,000.' },
      { q: 'Sum 3: A shop earned ₹30,000 in repairs, but paid ₹34,000 for rent & spare parts. Did it make Profit or Loss?', a: 'Loss of ₹4,000 (because Expenses ₹34,000 > Income ₹30,000).' }
    ]
  },
  {
    id: 'bt_t2',
    topicNumber: 2,
    title: 'Basic Accounting Concepts',
    tamilTitle: 'அடிப்படைக் கணக்கியல் சொற்கள்',
    readTime: '4 min • Simple Basics',
    oneLineSummary: 'Every business number belongs to 5 simple groups: Assets, Liabilities, Capital, Income, and Expenses.',
    whatIsWhat: [
      {
        term: 'Assets (What the Shop Owns)',
        tamilTerm: 'சொத்துக்கள் (Assets)',
        meaning: 'Valuable things owned by the shop — like Cash, Bank money, Laptops for sale (Stock), and Shop Furniture.',
        tamilMeaning: 'கடைக்குச் சொந்தமான பணம் மற்றும் மதிப்புள்ள பொருட்கள் (ரொக்கம், வங்கிப் பணம், சரக்கு, மேசை-நாற்காலி).',
        example: 'Cash ₹40,000 + Laptops ₹2,00,000 + Desk ₹20,000 = Assets.'
      },
      {
        term: 'Liabilities (Money the Shop Owes)',
        tamilTerm: 'பொறுப்புகள் / கடன்கள் (Liabilities)',
        meaning: 'Money the shop must pay back to outsiders — like Bank Loans or unpaid Supplier bills.',
        tamilMeaning: 'கடை வெளியாட்களுக்கு (வங்கி அல்லது சப்ளையர்) திருப்பித் தர வேண்டிய கடன் தொகை.',
        example: 'SBI Bank Loan ₹1,00,000 + Pending Supplier Bill ₹30,000 = Liabilities.'
      },
      {
        term: 'Capital (Owner’s Own Money)',
        tamilTerm: 'முதல் / மூலதனம் (Capital)',
        meaning: 'The owner’s own money put in to start and run the shop. (Money taken home by the owner for personal use is Drawings / எடுப்புகள்).',
        tamilMeaning: 'உரிமையாளர் கடையைத் தொடங்கப் போட்ட சொந்தப் பணம் "முதல்". வீட்டுச் செலவுக்கு எடுத்தால் "எடுப்புகள்".',
        example: 'Owner invests ₹5,00,000 to open the shop = Capital.'
      },
      {
        term: 'Income & Expenses → Profit or Loss',
        tamilTerm: 'வருமானம், செலவு & லாபம் / நஷ்டம்',
        meaning: 'Income (வருமானம்) is money earned from sales or repairs. Expenses (செலவுகள்) are running costs like Rent and Salary. Income − Expenses = Profit!',
        tamilMeaning: 'விற்பனை மூலம் வருவது வருமானம். வாடகை, சம்பளம் போன்றவை செலவு. வருமானம் அதிகமானால் லாபம்; செலவு அதிகமானால் நஷ்டம்.',
        example: 'Sales ₹80,000 − Rent & Salary ₹55,000 = ₹25,000 Profit.'
      }
    ],
    diagram: {
      title: 'The Simple Balance Formula (கணக்கியல் சமன்பாடு)',
      type: 'equation',
      left: { label: 'ASSETS / சொத்துக்கள்', items: ['Cash & Bank: ₹2,60,000', 'Stock & Furniture: ₹3,40,000'], total: '₹6,00,000' },
      rightA: { label: 'LIABILITIES / கடன்', items: ['Supplier Dues: ₹1,00,000'], total: '₹1,00,000' },
      rightB: { label: 'CAPITAL / முதல்', items: ['Owner Money: ₹5,00,000'], total: '₹5,00,000' }
    },
    shopStory: 'Easy rule at Alpha Fly Computer Education: Assets = Liabilities + Capital. Everything the shop owns equals outside loans + owner’s money.',
    workedExamples: [
      {
        title: 'Sum 1: Accounting Equation (Find Missing Capital)',
        problem: 'Alpha Fly Computer Education has Cash ₹50,000, SBI Bank ₹1,20,000, Laptop Stock ₹2,80,000, and Shop Furniture ₹50,000. The shop has an SBI Loan of ₹1,40,000 and Supplier Dues of ₹60,000. Calculate Owner’s Capital.',
        steps: [
          'Step 1 (Total Assets): ₹50,000 + ₹1,20,000 + ₹2,80,000 + ₹50,000 = ₹5,00,000',
          'Step 2 (Total Liabilities): ₹1,40,000 (Loan) + ₹60,000 (Supplier Dues) = ₹2,00,000',
          'Step 3 (Capital = Assets − Liabilities): ₹5,00,000 − ₹2,00,000 = ₹3,00,000'
        ],
        answer: 'Owner’s Capital = ₹3,00,000 (Check: ₹2,00,000 + ₹3,00,000 = ₹5,00,000 ✅)',
        tamilNote: 'மொத்த சொத்துக்கள் ₹5,00,000 − மொத்த கடன்கள் ₹2,00,000 = முதல் (Capital) ₹3,00,000.'
      },
      {
        title: 'Sum 2: Closing Capital After Profit & Drawings',
        problem: 'Ramesh started with ₹4,00,000 Capital on 1st April. During the year he earned ₹90,000 Net Profit and withdrew ₹25,000 cash for home use (Drawings). Find Closing Capital.',
        steps: [
          'Step 1 (Add Profit to Capital): ₹4,00,000 + ₹90,000 = ₹4,90,000',
          'Step 2 (Subtract Drawings): ₹4,90,000 − ₹25,000 = ₹4,65,000'
        ],
        answer: 'Closing Capital = ₹4,65,000',
        tamilNote: 'தொடக்க முதல் ₹4,00,000 + லாபம் ₹90,000 − எடுப்புகள் ₹25,000 = இறுதி முதல் ₹4,65,000.'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: Shop has ₹5,00,000 Assets and ₹1,50,000 Bank Loan. What is Owner’s Capital?', a: '₹5,00,000 − ₹1,50,000 = ₹3,50,000 Capital.' },
      { q: 'Sum 2: Owner’s Capital is ₹2,50,000 and Supplier Liabilities are ₹75,000. What must Total Assets be?', a: 'Assets = ₹2,50,000 + ₹75,000 = ₹3,25,000.' },
      { q: 'Sum 3: Classify Cash ₹30,000, Bank Loan ₹80,000, and Monthly Shop Rent ₹10,000 as Asset, Liability, or Expense.', a: 'Cash = Asset | Bank Loan = Liability | Shop Rent = Expense.' }
    ]
  },
  {
    id: 'bt_t3',
    topicNumber: 3,
    title: 'Types of Accounts & Golden Rules',
    tamilTitle: 'கணக்குகளின் வகைகள் & பொன்விதிகள்',
    readTime: '3 min • Simple Basics',
    oneLineSummary: 'Every account falls into just 3 simple types: People (Personal), Things (Real), and Expenses/Income (Nominal).',
    whatIsWhat: [
      {
        term: '1. Personal Account (People & Banks)',
        tamilTerm: 'ஆள்சார் கணக்கு (Personal Account)',
        meaning: 'Accounts of people, customers, suppliers, companies, and banks. Rule: Debit the Receiver, Credit the Giver.',
        tamilMeaning: 'மனிதர்கள், வாடிக்கையாளர்கள், சப்ளையர்கள் மற்றும் வங்கி கணக்குகள். விதி: பெறுபவரைப் பற்று செய்; தருபவரை வரவு செய்.',
        example: 'Paid ₹10,000 to Kumar → Kumar is Receiver (Debit Kumar).'
      },
      {
        term: '2. Real Account (Cash & Property)',
        tamilTerm: 'சொத்துக் கணக்கு (Real Account)',
        meaning: 'Physical things the shop owns like Cash, Computers, and Furniture. Rule: Debit what comes in, Credit what goes out.',
        tamilMeaning: 'ரொக்கம் மற்றும் கடையின் பொருட்கள்/சொத்துக்கள். விதி: உள்வருவதைப் பற்று செய்; வெளிச்செல்வதை வரவு செய்.',
        example: 'Cash received ₹5,000 → Cash comes in (Debit Cash).'
      },
      {
        term: '3. Nominal Account (Expenses & Income)',
        tamilTerm: 'பெயரளவு கணக்கு (Nominal Account)',
        meaning: 'All Expenses (Rent, Salary, EB) and Incomes (Sales, Service Fee). Rule: Debit Expenses, Credit Incomes.',
        tamilMeaning: 'வாடகை, சம்பளம் போன்ற செலவுகள் மற்றும் விற்பனை வருமானம். விதி: செலவுகளைப் பற்று செய்; வருமானங்களை வரவு செய்.',
        example: 'Paid ₹12,000 Shop Rent → Rent is an Expense (Debit Rent).'
      }
    ],
    diagram: {
      title: '3 Golden Rules at a Glance (பொன்விதிகள்)',
      type: 'golden_rules',
      rules: [
        { type: 'Personal (நபர்கள் / வங்கி)', focus: 'People, Customers, Suppliers, Banks', dr: 'பெறுபவரைப் பற்று (Debit Receiver)', cr: 'தருபவரை வரவு (Credit Giver)', color: '#2563eb' },
        { type: 'Real (ரொக்கம் / சொத்து)', focus: 'Cash, Furniture, Equipment', dr: 'உள்வருவதைப் பற்று (Debit Comes In)', cr: 'வெளிச்செல்வதை வரவு (Credit Goes Out)', color: '#059669' },
        { type: 'Nominal (செலவு / வருமானம்)', focus: 'Rent, Salary, Sales, Service Fee', dr: 'செலவைப் பற்று (Debit Expenses)', cr: 'வருமானத்தை வரவு (Credit Incomes)', color: '#7c3aed' }
      ]
    },
    shopStory: 'Paying ₹15,000 Rent in cash: Rent is an Expense (Debit Rent) and Cash goes out (Credit Cash). Simple!',
    workedExamples: [
      {
        title: 'Sum 1: Apply Golden Rules to Supplier Payment',
        problem: 'Alpha Fly Computer Education paid ₹18,000 to Lenovo Distributors via SBI Bank transfer. Identify Account Type, Debit, and Credit using the 3 Golden Rules.',
        steps: [
          'Account 1: Lenovo Distributors → Personal Account (Receiver) → Rule: Debit the Receiver → DEBIT Lenovo Distributors ₹18,000',
          'Account 2: SBI Bank → Personal/Bank Account (Giver) → Rule: Credit the Giver → CREDIT SBI Bank ₹18,000'
        ],
        answer: 'Debit: Lenovo Distributors ₹18,000 | Credit: SBI Bank ₹18,000',
        tamilNote: 'பணம் பெறுபவர் Lenovo (பற்று), பணம் தரும் வங்கி SBI (வரவு).'
      },
      {
        title: 'Sum 2: Classify 3 Accounts & Pick Debit/Credit',
        problem: 'Bought an Office Desk for ₹14,000 cash AND received ₹5,000 cash as Computer Repair Service Income.',
        steps: [
          'Transaction A (Desk ₹14,000 cash): Furniture (Real - Comes In → Dr ₹14,000) | Cash (Real - Goes Out → Cr ₹14,000)',
          'Transaction B (Service Fee ₹5,000 cash): Cash (Real - Comes In → Dr ₹5,000) | Service Income (Nominal - Income → Cr ₹5,000)'
        ],
        answer: 'Desk → Furniture Dr / Cash Cr ₹14,000 | Service → Cash Dr / Service Income Cr ₹5,000',
        tamilNote: 'மேசை உள்வருவதால் பற்று; பழுதுபார்க்கும் வருமானம் வரவு.'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: Paid ₹3,000 Cash for Electricity Bill. Which account is Debited & why?', a: 'Electricity Expense A/c is Debited (Nominal Rule: Debit all Expenses & Losses).' },
      { q: 'Sum 2: Received ₹12,000 cash from customer Kumar. Name the Real Account and Personal Account.', a: 'Cash = Real Account (Comes in → Debit) | Kumar = Personal Account (Giver → Credit).' },
      { q: 'Sum 3: Bought Printer for ₹16,000 cash. Under which Golden Rule is Printer debited?', a: 'Real Account Rule: "Debit What Comes In" (Printer comes into the shop).' }
    ]
  },
  {
    id: 'bt_t4',
    topicNumber: 4,
    title: 'Debit (Dr) and Credit (Cr)',
    tamilTitle: 'பற்று (Debit) மற்றும் வரவு (Credit)',
    readTime: '3 min • Simple Basics',
    oneLineSummary: 'Every transaction has a Left side (Debit / பற்று) and an equal Right side (Credit / வரவு).',
    whatIsWhat: [
      {
        term: 'What is Debit (Dr)?',
        tamilTerm: 'பற்று (Debit - Left Side)',
        meaning: 'Debit simply means the LEFT side of an account. Assets and Expenses increase when you Debit them.',
        tamilMeaning: 'கணக்கின் இடது பக்கம். சொத்துக்கள் (ரொக்கம், வங்கி) மற்றும் செலவுகள் அதிகரித்தால் பற்று (Dr) செய்ய வேண்டும்.',
        example: 'Received ₹20,000 Cash → Debit Cash (Cash increased).'
      },
      {
        term: 'What is Credit (Cr)?',
        tamilTerm: 'வரவு (Credit - Right Side)',
        meaning: 'Credit simply means the RIGHT side of an account. Sales Income, Capital, and Loans increase when you Credit them.',
        tamilMeaning: 'கணக்கின் வலது பக்கம். விற்பனை வருமானம், முதல் மற்றும் கடன் அதிகரித்தால் வரவு (Cr) செய்ய வேண்டும்.',
        example: 'Sold laptops for ₹20,000 → Credit Sales (Income increased).'
      },
      {
        term: 'Super Simple Shortcut: DEA vs LIC',
        tamilTerm: 'எளிய சூத்திரம்: DEA (+பற்று) vs LIC (+வரவு)',
        meaning: 'DEA (Drawings, Expenses, Assets) go UP on Debit. LIC (Liabilities, Income, Capital) go UP on Credit. Both sides must always equal!',
        tamilMeaning: 'எடுப்பு, செலவு, சொத்து கூடினால் பற்று (Dr). கடன், வருமானம், முதல் கூடினால் வரவு (Cr). எப்போதும் பற்று = வரவு சமம்!',
        example: 'Deposited ₹10,000 cash in SBI Bank → Debit SBI Bank (up) | Credit Cash (down).'
      }
    ],
    diagram: {
      title: 'Easy Debit & Credit Cheat Sheet',
      type: 'table',
      headers: ['Rule', 'Accounts Included', 'When It Increases (+)', 'When It Decreases (−)'],
      rows: [
        ['DEA', 'Drawings, Expenses, Assets (Cash, Bank)', 'DEBIT (பற்று - Dr)', 'CREDIT (வரவு - Cr)'],
        ['LIC', 'Liabilities (Loans), Income (Sales), Capital', 'CREDIT (வரவு - Cr)', 'DEBIT (பற்று - Dr)']
      ]
    },
    shopStory: 'In every bill at Alpha Fly Computer Education, Total Debit ₹ always equals Total Credit ₹.',
    workedExamples: [
      {
        title: 'Sum 1: Use DEA vs LIC Rule on Bank Deposit & Loan',
        problem: '(a) Deposited ₹25,000 cash into SBI Bank. (b) Took ₹1,00,000 Business Loan deposited into SBI Bank. Identify Debit and Credit.',
        steps: [
          '(a) SBI Bank (Asset) increases → Debit ₹25,000 | Cash (Asset) decreases → Credit ₹25,000',
          '(b) SBI Bank (Asset) increases → Debit ₹1,00,000 | Bank Loan (Liability - LIC) increases → Credit ₹1,00,000'
        ],
        answer: '(a) Bank Dr ₹25,000 / Cash Cr ₹25,000  |  (b) Bank Dr ₹1,00,000 / Bank Loan Cr ₹1,00,000',
        tamilNote: 'DEA சொத்து கூடினால் பற்று (Dr); LIC கடன் கூடினால் வரவு (Cr).'
      },
      {
        title: 'Sum 2: Find Net Cash Balance from Debit & Credit Totals',
        problem: 'Cash Debits (Inflows): ₹1,00,000 Capital + ₹35,000 Sales + ₹15,000 Customer Receipt. Cash Credits (Outflows): ₹40,000 Purchases + ₹12,000 Rent + ₹8,000 Salary.',
        steps: [
          'Step 1 (Total Cash Debit): ₹1,00,000 + ₹35,000 + ₹15,000 = ₹1,50,000',
          'Step 2 (Total Cash Credit): ₹40,000 + ₹12,000 + ₹8,000 = ₹60,000',
          'Step 3 (Remaining Cash): ₹1,50,000 − ₹60,000 = ₹90,000'
        ],
        answer: 'Closing Cash Balance = ₹90,000 (Debit Balance)',
        tamilNote: 'மொத்த வரவு ₹1,50,000 − மொத்த செலவு ₹60,000 = கையிருப்பு ரொக்கம் ₹90,000.'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: Bought ₹2,000 office stationery by Cash. Which is Dr and which is Cr?', a: 'Stationery Expense Dr ₹2,000 (DEA increase) | Cash A/c Cr ₹2,000 (Asset decrease).' },
      { q: 'Sum 2: Paid ₹15,000 to Supplier Dell India via SBI Bank. Which decreases: Asset or Liability?', a: 'Both decrease! Supplier Liability decreases (Debit Dell India ₹15,000) and SBI Bank Asset decreases (Credit SBI Bank ₹15,000).' },
      { q: 'Sum 3: Sales Income increases by ₹40,000 (LIC). Should Sales be Debited or Credited?', a: 'Credited (LIC: Liabilities, Income, Capital increase on Credit).' }
    ]
  },
  {
    id: 'bt_t5',
    topicNumber: 5,
    title: 'Journal Entries',
    tamilTitle: 'குறிப்பேடு & குறிப்பேட்டுப் பதிவுகள்',
    readTime: '4 min • Simple Basics',
    oneLineSummary: 'A Journal is the shop’s daily notebook writing Date, Debit account, Credit account, and a short note for every transaction.',
    whatIsWhat: [
      {
        term: 'What is a Journal Entry?',
        tamilTerm: 'குறிப்பேட்டுப் பதிவு (Journal Entry)',
        meaning: 'Recording each daily transaction by writing the Debit account first ("Dr."), the Credit account below ("To ..."), and a brief reason ("Being...") called Narration.',
        tamilMeaning: 'தினசரி பரிவர்த்தனைகளை தேதி வாரியாக முதலில் பற்று (Dr), கீழே வரவு (To), அதன் கீழ் சிறிய விளக்கம் என எழுதும் முதல் பதிவு.',
        example: 'Rent A/c Dr. ₹15,000 | To Cash A/c ₹15,000 | (Being April rent paid).'
      },
      {
        term: 'How to Spot Cash vs Credit & Expenses Easily',
        tamilTerm: 'ரொக்கம், கடன் மற்றும் செலவுகளை எளிதாகக் கண்டுபிடிக்கும் முறை',
        meaning: '1) If "Cash", "UPI", or "Cheque" is mentioned, use Cash or Bank A/c. 2) If ONLY a person or shop name is given (no Cash/Bank), it is Credit — use that Person’s name. 3) For Rent or Salary, always Debit the Expense name (Salary/Rent A/c), never the person’s name.',
        tamilMeaning: '1) "Cash / UPI / Cheque" என இருந்தால் Cash அல்லது Bank கணக்கைப் பயன்படுத்தவும். 2) நபர் பெயர் மட்டும் இருந்தால் (Cash இல்லாமல்), அது கடன் — அந்த நபரின் பெயரைப் பயன்படுத்தவும். 3) வாடகை, சம்பளம் போன்ற செலவுகளுக்குச் செலவின் பெயரையே (Salary / Rent A/c) பற்று செய்யவும்.',
        example: 'Paid ₹12,000 salary to Ajay in cash → Salary A/c Dr, Cash A/c Cr (NOT Ajay!).'
      },
      {
        term: 'Simple vs Compound Entry',
        tamilTerm: 'எளிய பதிவு vs கூட்டுப் பதிவு',
        meaning: 'Simple Entry = 1 Debit + 1 Credit (2 accounts). Compound Entry = 3 or more accounts in one entry (for example, paying half Cash and half UPI) where Total Dr = Total Cr.',
        tamilMeaning: '2 கணக்குகள் மட்டும் வந்தால் எளிய பதிவு. ஒரே பில்லில் 3 அல்லது அதற்கு மேற்பட்ட கணக்குகள் வந்தால் கூட்டுப் பதிவு.',
        example: 'Cash Dr ₹10,000 + Bank Dr ₹15,000 | To Sales ₹25,000 (Compound Entry).'
      }
    ],
    diagram: {
      title: 'How a Journal Entry Looks (குறிப்பேட்டுப் பதிவு)',
      type: 'journal',
      entries: [
        {
          date: '02-Apr-2026',
          drLines: [{ account: 'Shop Rent A/c (வாடகை) Dr.', lf: '8', amount: '₹15,000' }],
          crLines: [{ account: 'To SBI Bank A/c', lf: '2', amount: '₹15,000' }],
          narration: '(Simple Entry — Being shop rent paid via UPI)'
        },
        {
          date: '03-Apr-2026',
          drLines: [
            { account: 'Cash A/c (ரொக்கம்) Dr.', lf: '1', amount: '₹20,000' },
            { account: 'SBI Bank A/c (வங்கி) Dr.', lf: '2', amount: '₹25,000' }
          ],
          crLines: [{ account: 'To Sales A/c (விற்பனை)', lf: '6', amount: '₹45,000' }],
          narration: '(Compound Entry — Being laptop sold ₹20k cash + ₹25k UPI)'
        }
      ]
    },
    shopStory: 'In Tally Prime, every Sales (F8), Purchase (F9), or Payment (F5) screen you save automatically creates a Journal Entry in the Day Book!',
    workedExamples: [
      {
        title: 'Sum 1: Pass 3 Daily Shop Journal Entries',
        problem: 'Journalize: (1) Started business with Cash ₹3,00,000. (2) Bought mouse & keyboards for Cash ₹18,000. (3) Sold 1 Laptop on credit to Priya ₹32,000.',
        steps: [
          'Entry 1: Cash A/c Dr. ₹3,00,000  |  To Capital A/c ₹3,00,000  (Being business started with cash)',
          'Entry 2: Purchase A/c Dr. ₹18,000  |  To Cash A/c ₹18,000  (Being cash purchases made)',
          'Entry 3: Priya A/c Dr. ₹32,000  |  To Sales A/c ₹32,000  (Being credit sale made to Priya)'
        ],
        answer: 'Total Journal Value = ₹3,50,000 (Dr = Cr in every entry ✅)',
        tamilNote: 'நபர் பெயர் மட்டும் வந்தால் (Priya) அது கடன் விற்பனை; Cash/UPI வந்தால் Cash/Bank எழுதவும்.'
      },
      {
        title: 'Sum 2: Compound Entry (Part Cash + Part Credit / UPI)',
        problem: 'Bought 2 Desktops worth ₹60,000 from HP World: paid ₹25,000 Cash immediately and balance ₹35,000 payable later on credit.',
        steps: [
          'Step 1 (Goods Bought): Debit Purchase A/c = ₹60,000',
          'Step 2 (Cash Paid): Credit Cash A/c = ₹25,000',
          'Step 3 (Balance Due ₹60,000 − ₹25,000): Credit HP World A/c = ₹35,000'
        ],
        answer: 'Purchase A/c Dr ₹60,000 | To Cash ₹25,000 | To HP World ₹35,000',
        tamilNote: 'மொத்த கொள்முதல் ₹60,000 = ரொக்கம் ₹25,000 + கடன் (HP World) ₹35,000.'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: Sold a printer to Lotus Hospital for ₹15,000 by Cheque. Use Lotus Hospital A/c or Bank A/c?', a: 'Bank A/c Dr ₹15,000 | To Sales A/c ₹15,000 (because "by Cheque" means immediate bank payment!).' },
      { q: 'Sum 2: Paid ₹14,000 salary to staff member Ravi in Cash. Should we Debit Ravi A/c or Salary A/c?', a: 'Debit Salary A/c ₹14,000 | Credit Cash A/c ₹14,000 (always Debit the Expense name, never the staff name!).' },
      { q: 'Sum 3: Owner withdrew ₹6,000 cash from shop for family expenses. Pass the Journal Entry.', a: 'Drawings A/c Dr ₹6,000 | To Cash A/c ₹6,000.' }
    ]
  },
  {
    id: 'bt_t6',
    topicNumber: 6,
    title: 'Ledger Accounts',
    tamilTitle: 'பேரேட்டுக் கணக்குகள் (Peredu)',
    readTime: '3 min • Simple Basics',
    oneLineSummary: 'A Ledger collects all entries of ONE account (like Cash, SBI Bank, or Rent) on a single page so you see its final balance.',
    whatIsWhat: [
      {
        term: 'What is a Ledger & Posting?',
        tamilTerm: 'பேரேடு & எடுத்தெழுதுதல் (Ledger & Posting)',
        meaning: 'A Ledger gives every account its own T-shaped page (Left = Debit "To", Right = Credit "By"). Copying entries from Journal to Ledger is called Posting. Tally does this automatically!',
        tamilMeaning: 'ஒவ்வொரு கணக்கிற்கும் (ரொக்கம், வாடகை, வாடிக்கையாளர்) தனித்தனிப் பக்கம் ஒதுக்குவது பேரேடு. குறிப்பேட்டிலிருந்து இதில் எழுதுவது Posting.',
        example: 'Open Cash Ledger in Tally → see all Cash in and Cash out in one place.'
      },
      {
        term: 'Balancing (c/d and b/d)',
        tamilTerm: 'இருப்பு கட்டுதல் (Closing & Opening Balance)',
        meaning: 'Find the difference between Debit total and Credit total at month-end. Closing balance is written "Balance c/d" and starts next month as "Balance b/d".',
        tamilMeaning: 'மாத இறுதியில் பற்றுக்கும் வரவுக்கும் உள்ள வித்தியாசம் "இறுதி இருப்பு (c/d)". அடுத்த மாதத் தொடக்கத்தில் அது "தொடக்க இருப்பு (b/d)" ஆகும்.',
        example: 'Cash In ₹1,38,000 − Cash Out ₹42,000 = ₹96,000 Closing Cash Balance.'
      },
      {
        term: '5 Everyday Business Ledgers',
        tamilTerm: '5 முக்கிய கணக்குகள்',
        meaning: 'Cash, Purchases, and Expenses usually have a Debit balance. Capital and Sales usually have a Credit balance. (Tally pre-creates Cash & P&L A/c automatically).',
        tamilMeaning: 'ரொக்கம், கொள்முதல், செலவுகள் பற்று இருப்பிலும்; முதல் மற்றும் விற்பனை வரவு இருப்பிலும் இருக்கும்.',
        example: 'Cash balance = Debit | Sales total = Credit.'
      }
    ],
    diagram: {
      title: 'Simple Cash Ledger (ரொக்கப் பேரேடு)',
      type: 'ledger',
      accountName: 'Cash Account — Alpha Fly Computer Education',
      drRows: [
        { date: '01-Apr', particulars: 'To Capital (பணம் உள்ளே)', jf: '-', amt: '₹1,00,000' },
        { date: '04-Apr', particulars: 'To Sales (விற்பனை)', jf: '-', amt: '₹38,000' },
        { date: '01-May', particulars: 'To Balance b/d (தொடக்க இருப்பு)', jf: '-', amt: '₹96,000' }
      ],
      crRows: [
        { date: '05-Apr', particulars: 'By Rent & Salary (செலவு)', jf: '-', amt: '₹42,000' },
        { date: '30-Apr', particulars: 'By Balance c/d (இறுதி இருப்பு)', jf: '-', amt: '₹96,000' }
      ],
      totalDr: '₹1,38,000',
      totalCr: '₹1,38,000'
    },
    shopStory: 'With Ledgers in Tally, clicking any customer name instantly shows how much they still owe Alpha Fly Computer Education.',
    workedExamples: [
      {
        title: 'Sum 1: Balance Vetri School (Customer) Ledger',
        problem: 'Vetri School had an Opening Balance of ₹10,000 Dr. On 05-Apr we sold printers for ₹35,000 on credit. On 10-Apr Vetri School returned 1 printer worth ₹5,000 and paid ₹22,000 by UPI. Find closing balance due.',
        steps: [
          'Step 1 (Total Receivable - Dr Side): ₹10,000 (Opening) + ₹35,000 (Sales) = ₹45,000',
          'Step 2 (Total Reductions - Cr Side): ₹5,000 (Sales Return) + ₹22,000 (UPI Received) = ₹27,000',
          'Step 3 (Closing Balance c/d): ₹45,000 − ₹27,000 = ₹18,000 Debit'
        ],
        answer: 'Vetri School Closing Balance = ₹18,000 Dr (still receivable)',
        tamilNote: 'மொத்த வரவேண்டியது ₹45,000 − திருப்பம் & வரவு ₹27,000 = இன்னும் வரவேண்டிய பாக்கி ₹18,000.'
      },
      {
        title: 'Sum 2: Find Monthly Bank Ledger Closing Balance',
        problem: 'SBI Bank opened with ₹80,000 Dr. Shop deposited ₹45,000 cash, received ₹25,000 UPI from sales, and paid ₹32,000 to supplier & ₹15,000 rent.',
        steps: [
          'Step 1 (Debit Side Total): ₹80,000 + ₹45,000 + ₹25,000 = ₹1,50,000',
          'Step 2 (Credit Side Total): ₹32,000 + ₹15,000 = ₹47,000',
          'Step 3 (Balance c/d): ₹1,50,000 − ₹47,000 = ₹1,03,000 Dr'
        ],
        answer: 'Closing SBI Bank Balance = ₹1,03,000 (starts next month as Balance b/d)',
        tamilNote: 'வங்கி வரவு ₹1,50,000 − வங்கி செலவு ₹47,000 = வங்கி இருப்பு ₹1,03,000.'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: Cash Ledger received ₹50,000 and paid out ₹35,000. What is the remaining Cash balance?', a: '₹15,000 Debit Balance (Cash in hand).' },
      { q: 'Sum 2: Supplier Acer India Credit side = ₹90,000 (Purchases) and Debit side = ₹55,000 (Paid). How much do we still owe Acer India?', a: '₹90,000 − ₹55,000 = ₹35,000 Credit Balance payable.' },
      { q: 'Sum 3: Does a Customer Ledger normally close with a Debit or Credit balance?', a: 'Debit Balance (asset / receivable from customer).' }
    ]
  },
  {
    id: 'bt_t7',
    topicNumber: 7,
    title: 'Subsidiary Books',
    tamilTitle: 'துணை ஏடுகள் (8 Books)',
    readTime: '4 min • Simple Basics',
    oneLineSummary: 'Instead of putting everything in one notebook, shops split entries into 8 simple Subsidiary Books.',
    whatIsWhat: [
      {
        term: '1. Cash Book',
        tamilTerm: 'ரொக்க ஏடு (Cash Book)',
        meaning: 'Records all cash and bank receipts and payments (available in single, double, triple column, and petty cash formats).',
        tamilMeaning: 'அனைத்து ரொக்க மற்றும் வங்கி வரவு-செலவுகளைப் பதியும் ஏடு (ஒற்றை, இரட்டை, மூன்று நிரல் மற்றும் சில்லறை ரொக்க ஏடு).',
        example: 'Cash sales, bank deposits, and small tea/courier expenses.'
      },
      {
        term: '2. Purchase Book',
        tamilTerm: 'கொள்முதல் ஏடு (Purchase Book)',
        meaning: 'Records only credit purchases of goods meant for resale (not cash purchases or fixed assets).',
        tamilMeaning: 'விற்பனைக்காகக் "கடனுக்கு" வாங்கும் சரக்குகளை மட்டும் பதியும் ஏடு (ரொக்கக் கொள்முதல் மற்றும் சொத்துக்கள் வராது).',
        example: 'Bought 3 laptops on credit for resale → Purchase Book.'
      },
      {
        term: '3. Sales Book',
        tamilTerm: 'விற்பனை ஏடு (Sales Book)',
        meaning: 'Records only credit sales of goods (not cash sales or asset sales).',
        tamilMeaning: 'வாடிக்கையாளர்களுக்குக் "கடனுக்கு" விற்கும் சரக்குகளை மட்டும் பதியும் ஏடு (ரொக்க விற்பனை வராது).',
        example: 'Sold 5 monitors on credit to a school → Sales Book.'
      },
      {
        term: '4. Purchase Returns (Return Outward) Book',
        tamilTerm: 'கொள்முதல் திருப்ப ஏடு (பற்றுக் குறிப்பு)',
        meaning: 'Tracks goods sent back to suppliers, usually supported by a debit note.',
        tamilMeaning: 'சப்ளையருக்குத் திருப்பி அனுப்பப்படும் சரக்குகளைப் பதியும் ஏடு (பற்றுக் குறிப்பு / Debit Note).',
        example: 'Returned 2 faulty SSDs back to supplier → Purchase Returns Book.'
      },
      {
        term: '5. Sales Returns (Return Inward) Book',
        tamilTerm: 'விற்பனைத் திருப்ப ஏடு (வரவுக் குறிப்பு)',
        meaning: 'Tracks goods returned by customers, usually supported by a credit note.',
        tamilMeaning: 'வாடிக்கையாளர்கள் திருப்பிக் கொடுக்கும் சரக்குகளைப் பதியும் ஏடு (வரவுக் குறிப்பு / Credit Note).',
        example: 'Customer returned 1 damaged monitor → Sales Returns Book.'
      },
      {
        term: '6. Bills Receivable Book',
        tamilTerm: 'பெறத்தக்க மாற்றுச்சீட்டு ஏடு',
        meaning: 'Records bills of exchange or promissory notes drawn in the business’s favor.',
        tamilMeaning: 'வியாபாரத்திற்குப் பணம் வரவேண்டிய மாற்றுச்சீட்டுகள் மற்றும் உறுதிப் பத்திரங்களைப் பதியும் ஏடு.',
        example: 'Signed payment promise received from a credit buyer for ₹40,000.'
      },
      {
        term: '7. Bills Payable Book',
        tamilTerm: 'செலுத்தத்தக்க மாற்றுச்சீட்டு ஏடு',
        meaning: 'Records bills of exchange or promissory notes the business accepts to pay later.',
        tamilMeaning: 'நாம் பிறருக்குப் பின்னாளில் பணம் செலுத்த ஒப்புக்கொண்ட மாற்றுச்சீட்டுகளைப் பதியும் ஏடு.',
        example: 'Signed payment promise given to a supplier for ₹80,000.'
      },
      {
        term: '8. Journal Proper',
        tamilTerm: 'உரிய குறிப்பேடு (Journal Proper)',
        meaning: 'A catch-all book for transactions that don’t fit elsewhere, such as credit purchase/sale of assets, opening/closing entries, depreciation, and bad debts.',
        tamilMeaning: 'மற்ற ஏடுகளில் வராத பதிவுகள்—கடனுக்கு சொத்து வாங்குதல்/விற்றல், தொடக்க/இறுதிப் பதிவு, தேய்மானம், வாராக்கடன் போன்றவற்றைப் பதியும் ஏடு.',
        example: 'Bought shop AC on credit or recorded ₹4,000 depreciation → Journal Proper.'
      }
    ],
    diagram: {
      title: 'Quick Guide: All 8 Subsidiary Books',
      type: 'table',
      headers: ['Transaction', 'Which Book?'],
      rows: [
        ['Cash / Bank / Petty Cash', '1. Cash Book'],
        ['Credit Purchase of stock', '2. Purchase Book'],
        ['Credit Sales of stock', '3. Sales Book'],
        ['Goods returned TO supplier', '4. Purchase Returns Book (Debit Note)'],
        ['Goods returned BY customer', '5. Sales Returns Book (Credit Note)'],
        ['Written promise to RECEIVE money', '6. Bills Receivable Book'],
        ['Written promise to PAY money', '7. Bills Payable Book'],
        ['Assets on credit, Depreciation, Bad Debts', '8. Journal Proper']
      ]
    },
    shopStory: 'In Tally Prime, different Voucher Keys (F4, F5, F6, F7, F8, F9, Alt+F5, Alt+F6) automatically sort entries into these registers!',
    workedExamples: [
      {
        title: 'Sum 1: Prepare Credit Sales Book Total',
        problem: 'From these April entries, pick ONLY items belonging in Sales Book and find the total: (1) Sold 3 laptops on credit to Meera Academy ₹90,000, (2) Cash sales ₹15,000, (3) Sold old shop furniture on credit ₹8,000, (4) Sold 10 keyboards on credit to Mani ₹12,000.',
        steps: [
          '(1) Credit sale of stock (laptops) to Meera Academy → Sales Book ✅ ₹90,000',
          '(2) Cash sales ₹15,000 → Cash Book ❌ (excluded from Sales Book)',
          '(3) Old furniture sold on credit ₹8,000 → Journal Proper ❌ (Asset, not stock!)',
          '(4) Credit sale of stock (keyboards) to Mani → Sales Book ✅ ₹12,000'
        ],
        answer: 'Total Credit Sales Book = ₹90,000 + ₹12,000 = ₹1,02,000',
        tamilNote: 'விற்பனை ஏட்டில் (Sales Book) சரக்குகளைக் கடனுக்கு விற்ற ₹90,000 + ₹12,000 = ₹1,02,000 மட்டுமே வரும்.'
      },
      {
        title: 'Sum 2: Sort 4 Everyday Entries into the 8 Subsidiary Books',
        problem: 'Where do these go? (a) Returned ₹6,000 faulty SSDs to supplier, (b) Paid ₹400 auto fare in cash, (c) Charged ₹3,000 depreciation on computers, (d) Customer returned ₹4,500 speaker.',
        steps: [
          '(a) Returned to supplier → Purchase Returns (Return Outward) Book (Debit Note)',
          '(b) Small ₹400 cash fare → Petty Cash Book / Cash Book',
          '(c) Depreciation ₹3,000 → Journal Proper',
          '(d) Returned by customer → Sales Returns (Return Inward) Book (Credit Note)'
        ],
        answer: '(a) Purchase Return | (b) Cash Book | (c) Journal Proper | (d) Sales Return',
        tamilNote: 'சப்ளையருக்கு திருப்பம் = Purchase Return | வாடிக்கையாளர் திருப்பம் = Sales Return.'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: Bought a ₹30,000 shop AC on credit (not for resale). Purchase Book or Journal Proper?', a: 'Journal Proper (because AC is a shop asset, not stock for resale!).' },
      { q: 'Sum 2: Bought 10 boxes of mouse on credit ₹12,000 for resale, and later returned 2 boxes worth ₹2,400. What is Net Purchase?', a: 'Net Credit Purchase = ₹12,000 − ₹2,400 = ₹9,600 (Recorded via Purchase Book & Purchase Return Book).' },
      { q: 'Sum 3: Customer signed a ₹25,000 Promissory Note to pay after 60 days. Which Subsidiary Book records it?', a: 'Bills Receivable Book.' }
    ]
  },
  {
    id: 'bt_t8',
    topicNumber: 8,
    title: 'Trial Balance',
    tamilTitle: 'இருப்பாய்வு (Iruppaivu)',
    readTime: '3 min • Simple Basics',
    oneLineSummary: 'A Trial Balance is a 2-column checklist proving Total Debits equal Total Credits before making final reports.',
    whatIsWhat: [
      {
        term: 'What is a Trial Balance?',
        tamilTerm: 'இருப்பாய்வு என்றால் என்ன?',
        meaning: 'A simple sheet listing all Debit balances on the Left and all Credit balances on the Right to verify both totals match.',
        tamilMeaning: 'எல்லாப் பேரேட்டுக் கணக்குகளின் பற்று மற்றும் வரவு இருப்புகளை ஒரே பட்டியலில் போட்டு இரண்டும் சமமாக உள்ளதா எனச் சரிபார்க்கும் தாள்.',
        example: 'Total Debit = ₹7,45,000 | Total Credit = ₹7,45,000 (Matched ✅).'
      },
      {
        term: 'Which Items Go in Debit vs Credit?',
        tamilTerm: 'பற்று vs வரவு பிரிவு',
        meaning: 'Debit Column = Assets, Expenses, Debtors, Purchases. Credit Column = Capital, Liabilities, Sales, Creditors.',
        tamilMeaning: 'பற்று (Debit): சொத்து, செலவு, கடனாளிகள், கொள்முதல். வரவு (Credit): முதல், கடன், விற்பனை, கடனீந்தோர்.',
        example: 'Cash & Rent → Debit | Capital & Sales → Credit.'
      }
    ],
    diagram: {
      title: 'Simple Trial Balance Example (இருப்பாய்வு)',
      type: 'table',
      headers: ['Account', 'Debit / பற்று (₹)', 'Credit / வரவு (₹)'],
      rows: [
        ['Cash, Bank & Stock', '₹3,75,000', '—'],
        ['Purchases & Expenses (Rent/Salary)', '₹3,70,000', '—'],
        ['Owner Capital & Supplier Dues', '—', '₹4,55,000'],
        ['Sales & Service Income', '—', '₹2,90,000'],
        ['TOTAL (MUST MATCH ✅)', '₹7,45,000', '₹7,45,000']
      ]
    },
    shopStory: 'In Tally Prime, Trial Balance stays balanced automatically—helping you quickly spot if any expense or sale was entered in the wrong ledger.',
    workedExamples: [
      {
        title: 'Sum 1: Prepare & Tally a 6-Account Trial Balance',
        problem: 'Arrange into Debit & Credit columns: Capital ₹2,00,000, Cash ₹65,000, Purchases ₹1,40,000, Sales ₹1,10,000, Shop Rent ₹25,000, Creditors ₹40,000, Furniture ₹1,20,000.',
        steps: [
          'Debit Side (Assets + Purchases + Expenses): Cash ₹65,000 + Purchases ₹1,40,000 + Rent ₹25,000 + Furniture ₹1,20,000 = ₹3,50,000',
          'Credit Side (Capital + Sales + Creditors): Capital ₹2,00,000 + Sales ₹1,10,000 + Creditors ₹40,000 = ₹3,50,000'
        ],
        answer: 'Debit Total = ₹3,50,000  |  Credit Total = ₹3,50,000 (Tallied ✅)',
        tamilNote: 'பற்று (சொத்து, கொள்முதல், செலவு) ₹3,50,000 = வரவு (முதல், விற்பனை, கடன்) ₹3,50,000.'
      },
      {
        title: 'Sum 2: Find the Missing Capital Amount to Balance Trial Balance',
        problem: 'In a Trial Balance: Total Debits (Cash + Bank + Stock + Expenses) = ₹4,20,000. Known Credits are Sales ₹1,80,000 and Creditors ₹40,000. Find Missing Owner’s Capital.',
        steps: [
          'Step 1 (Known Credit Total): ₹1,80,000 + ₹40,000 = ₹2,20,000',
          'Step 2 (Missing Capital = Total Debit − Known Credit): ₹4,20,000 − ₹2,20,000 = ₹2,00,000'
        ],
        answer: 'Missing Capital Balance = ₹2,00,000 (Credit)',
        tamilNote: 'மொத்த பற்று ₹4,20,000 − தெரிந்த வரவு ₹2,20,000 = விடுபட்ட முதல் (Capital) ₹2,00,000.'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: Does "Sales Income" appear in the Debit column or Credit column of a Trial Balance?', a: 'Credit column (வரவு பக்கம்).' },
      { q: 'Sum 2: Trial Balance shows Debtors ₹45,000, Rent ₹15,000, Purchases ₹80,000, Capital ₹1,00,000, Sales ₹?. What must Sales be to tally?', a: 'Total Debits = 45,000 + 15,000 + 80,000 = ₹1,40,000 → Sales = ₹1,40,000 − ₹1,00,000 = ₹40,000 Cr.' },
      { q: 'Sum 3: Under which column do "Sundry Creditors" and "Bank Loan" appear in a Trial Balance?', a: 'Credit column (because both are Liabilities).' }
    ]
  },
  {
    id: 'bt_t9',
    topicNumber: 9,
    title: 'Financial Statements',
    tamilTitle: 'நிதிநிலை அறிக்கைகள்',
    readTime: '4 min • Simple Basics',
    oneLineSummary: 'At the end of the year, every shop checks 3 main reports: Profit & Loss, Balance Sheet, and Cash Flow.',
    whatIsWhat: [
      {
        term: '1. Trading & Profit & Loss Account',
        tamilTerm: 'வியாபார & லாப நஷ்டக் கணக்கு',
        meaning: 'Trading Account checks Gross Profit (Sales minus cost of items sold). Profit & Loss Account subtracts shop expenses (Rent, Salary, EB) to show your final Net Profit.',
        tamilMeaning: 'விற்பனையிலிருந்து சரக்கு அடக்க விலையைக் கழித்து மொத்த லாபமும், அதிலிருந்து வாடகை-சம்பளம் கழித்து நிகர லாபமும் காணும் அறிக்கை.',
        example: 'Gross Profit ₹1,60,000 − Shop Expenses ₹80,000 = ₹80,000 Net Profit.'
      },
      {
        term: '2. Balance Sheet ("As on 31st March")',
        tamilTerm: 'இருப்புநிலைக் குறிப்பு (Balance Sheet)',
        meaning: 'Shows what the shop owns (Assets) on one side and what it owes (Liabilities + Capital + Profit) on the other side — both sides always balance!',
        tamilMeaning: 'கடையின் மொத்த சொத்துக்களையும், மொத்த பொறுப்புகள் + முதலையும் காட்டும் சமநிலை அறிக்கை.',
        example: 'Assets ₹6,80,000 = Liabilities + Capital ₹6,80,000.'
      },
      {
        term: '3. Cash Flow & Why Profit ≠ Cash',
        tamilTerm: 'ரொக்க ஓட்டம் & லாபம் ≠ ரொக்கம்',
        meaning: 'Cash Flow tracks real Cash in and out. Profit and Cash are different: selling on credit gives Profit now, but Cash arrives only when the customer pays!',
        tamilMeaning: 'கையில் உண்மையாக எவ்வளவு ரொக்கம் வந்தது-போனது என்பதைக் காட்டும் அறிக்கை. கடனுக்கு விற்றால் லாபம் கூடும், ஆனால் கையில் பணம் உடனே வராது.',
        example: 'Sold ₹50,000 laptop on credit = Profit goes up, Cash today is still ₹0.'
      }
    ],
    diagram: {
      title: 'How Final Financial Statements Connect',
      type: 'flow',
      steps: [
        { label: '1. Trading A/c (வியாபாரம்)', sub: 'Gross Profit = Sales − Purchase Cost', color: '#2563eb' },
        { label: '2. P&L A/c (லாப நஷ்டம்)', sub: 'Net Profit = Gross Profit − Expenses', color: '#059669' },
        { label: '3. Balance Sheet (இருப்புநிலை)', sub: 'Assets = Liabilities + Capital', color: '#7c3aed' },
        { label: '4. Cash Flow (ரொக்க ஓட்டம்)', sub: 'Real Cash In vs Cash Out', color: '#d97706' }
      ]
    },
    shopStory: 'Tally Prime calculates your Profit & Loss and Balance Sheet live on the Gateway screen—no manual calculation needed!',
    workedExamples: [
      {
        title: 'Sum 1: Trading Account & Profit & Loss Calculation',
        problem: 'Alpha Fly Computer Education has: Sales ₹4,50,000, Opening Stock ₹50,000, Purchases ₹2,60,000, Direct Wages ₹20,000, Closing Stock ₹60,000, Shop Rent ₹36,000, Staff Salary ₹54,000. Find Gross Profit & Net Profit.',
        steps: [
          'Step 1 (Cost of Goods Sold): Opening ₹50,000 + Purchases ₹2,60,000 + Wages ₹20,000 − Closing Stock ₹60,000 = ₹2,70,000',
          'Step 2 (Gross Profit = Sales − COGS): ₹4,50,000 − ₹2,70,000 = ₹1,80,000',
          'Step 3 (Net Profit = Gross Profit − Indirect Expenses): ₹1,80,000 − (₹36,000 + ₹54,000) = ₹90,000'
        ],
        answer: 'Gross Profit = ₹1,80,000  |  Net Profit = ₹90,000',
        tamilNote: 'மொத்த லாபம் ₹1,80,000 − (வாடகை + சம்பளம் ₹90,000) = நிகர லாபம் ₹90,000.'
      },
      {
        title: 'Sum 2: Verify Balance Sheet & Why Profit ≠ Cash',
        problem: 'Using Net Profit ₹90,000 above: Capital is ₹3,00,000, Creditors ₹50,000. Assets are Furniture ₹1,40,000, Stock ₹60,000, Debtors ₹1,20,000, Cash/Bank ₹1,20,000. Does Balance Sheet tally?',
        steps: [
          'Liabilities Side: Capital ₹3,00,000 + Net Profit ₹90,000 + Creditors ₹50,000 = ₹4,40,000',
          'Assets Side: Furniture ₹1,40,000 + Stock ₹60,000 + Debtors ₹1,20,000 + Cash/Bank ₹1,20,000 = ₹4,40,000',
          'Profit vs Cash Check: Profit is ₹90,000, while Cash/Bank is ₹1,20,000 because Capital & Credit sales/purchases differ from Cash flow.'
        ],
        answer: 'Balance Sheet Tallies at ₹4,40,000 = ₹4,40,000 ✅',
        tamilNote: 'பொறுப்புகள் & முதல் ₹4,40,000 = மொத்த சொத்துக்கள் ₹4,40,000 (சமம் ✅).'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: Does Shop Rent go in Trading Account or Profit & Loss Account?', a: 'Profit & Loss Account (as an indirect office/shop expense).' },
      { q: 'Sum 2: Sales = ₹2,00,000, Cost of Goods Sold = ₹1,30,000, Shop Expenses = ₹45,000. Find Gross Profit and Net Profit.', a: 'Gross Profit = ₹70,000 | Net Profit = ₹25,000.' },
      { q: 'Sum 3: A shop earned ₹50,000 profit by selling all laptops on 30-day credit. How much cash did it collect today?', a: '₹0 cash today (Profit ≠ Cash until customers actually pay!).' }
    ]
  },
  {
    id: 'bt_t10',
    topicNumber: 10,
    title: 'Basic Business Transactions',
    tamilTitle: 'அடிப்படை வணிகப் பரிவர்த்தனைகள்',
    readTime: '4 min • Simple Basics',
    oneLineSummary: 'Learn the everyday terms you will enter in Tally: Cash vs Credit, Debtors vs Creditors, Discounts, Bank, Loans, and Stock.',
    whatIsWhat: [
      {
        term: 'Cash vs Credit, Receipts & Payments',
        tamilTerm: 'ரொக்கம் vs கடன், பெறுதல் & செலுத்துதல்',
        meaning: 'Cash Sales/Purchases settle immediately in Cash or UPI. Credit Sales/Purchases mean payment happens later — recorded using Receipt (F6) when money comes in or Payment (F5) when paid.',
        tamilMeaning: 'உடனே பணம் என்றால் Cash/Bank; பின்னால் பணம் என்றால் கடன் (Credit). பின்பு பணம் பெறும்போது F6, தரும்போது F5.',
        example: 'Collecting ₹10,000 from a customer later → F6 Receipt.'
      },
      {
        term: 'Debtors vs Creditors',
        tamilTerm: 'கடனாளிகள் (Debtors) vs கடனீந்தோர் (Creditors)',
        meaning: 'Debtors = Customers who owe money TO our shop. Creditors = Suppliers to whom OUR shop owes money.',
        tamilMeaning: 'நமக்குப் பணம் தர வேண்டிய வாடிக்கையாளர்கள் = கடனாளிகள் (Debtors). நாம் பணம் தர வேண்டிய சப்ளையர்கள் = கடனீந்தோர் (Creditors).',
        example: 'Vetri School owes us ₹18,000 (Debtor) | We owe Lenovo ₹40,000 (Creditor).'
      },
      {
        term: 'Discounts, Returns, Bank, Loans & Stock',
        tamilTerm: 'தள்ளுபடி, திருப்பம், வங்கி, கடன் & சரக்கு',
        meaning: 'Discounts reduce bill value. Returns happen when faulty goods go back. Bank entries track cheques/UPI. Loans track borrowed money + interest. Stock is unsold goods kept for sale.',
        tamilMeaning: 'தள்ளுபடி = விலைக் குறைப்பு; திருப்பம் = பழுதான சரக்கைத் திருப்புதல்; சரக்கு (Stock) = விற்பனைக்காகக் கடையில் உள்ள பொருட்கள்.',
        example: 'EMI ₹10,000 = ₹8,000 Loan Principal + ₹2,000 Interest Expense.'
      }
    ],
    diagram: {
      title: 'Everyday Tally Voucher Keys',
      type: 'table',
      headers: ['Shop Activity', 'Tally Key'],
      rows: [
        ['Cash deposit/withdrawal between Cash & Bank', 'F4 Contra'],
        ['Paying Rent, Salary, or Suppliers', 'F5 Payment'],
        ['Receiving Cash/UPI from Customers', 'F6 Receipt'],
        ['Sales Bill (Cash or Credit)', 'F8 Sales'],
        ['Purchase Bill (Cash or Credit)', 'F9 Purchase']
      ]
    },
    shopStory: 'Knowing Debtors vs Creditors and F4–F9 makes entering daily bills in Tally Prime super easy!',
    workedExamples: [
      {
        title: 'Sum 1: Calculate Final Bill After Trade Discount & Cash Settlement',
        problem: 'Alpha Fly Computer Education buys 2 Laptops listed at ₹30,000 each (Total ₹60,000). Supplier gives 10% Trade Discount on invoice and an extra ₹1,000 Cash Discount for immediate UPI payment. Find Invoice Value & Cash Paid.',
        steps: [
          'Step 1 (List Price): 2 × ₹30,000 = ₹60,000',
          'Step 2 (Less 10% Trade Discount): ₹60,000 − ₹6,000 = ₹54,000 (Invoice / Purchase Price)',
          'Step 3 (Less Cash Discount for instant pay): ₹54,000 − ₹1,000 = ₹53,000 Paid by UPI'
        ],
        answer: 'Purchase Value = ₹54,000 | Net Paid = ₹53,000 | Discount Received = ₹1,000',
        tamilNote: 'Trade Discount ₹6,000 பில்லிலேயே கழியும் (₹54,000); உடனே செலுத்தியதால் ₹1,000 Cash Discount லாபம்.'
      },
      {
        title: 'Sum 2: Loan Interest & Principal Split Sum',
        problem: 'Shop took a ₹1,20,000 Bank Loan at 10% yearly interest. Monthly EMI paid is ₹11,000 (₹10,000 Principal + ₹1,000 Interest). What is the Remaining Loan Balance after 1 EMI?',
        steps: [
          'Step 1 (Interest Expense - P&L): ₹1,000 is recorded as Indirect Expense (Bank Loan Interest)',
          'Step 2 (Principal Reduction - Balance Sheet): ₹1,20,000 − ₹10,000 = ₹1,10,000'
        ],
        answer: 'Remaining Loan Liability = ₹1,10,000 | Interest Expense = ₹1,000',
        tamilNote: '₹11,000 EMI-ல் ₹10,000 கடனைக் குறைக்கும்; ₹1,000 வட்டிச் செலவில் (Expense) சேரும்.'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: If you must pay ₹25,000 to a laptop supplier next week, is the supplier a Debtor or Creditor?', a: 'Creditor (கடனீந்தோர் — supplier we owe money to).' },
      { q: 'Sum 2: Customer Ravi owes ₹12,000 and pays ₹11,500 in full settlement (₹500 Discount Allowed). How much Cash is received and how much Discount Expense?', a: 'Cash Received = ₹11,500 (F6 Receipt) | Discount Allowed = ₹500 Expense.' },
      { q: 'Sum 3: Opening Stock = 10 keyboards, Bought = 25 keyboards, Sold = 18 keyboards. How many keyboards remain in Closing Stock?', a: '10 + 25 − 18 = 17 keyboards.' }
    ]
  },
  {
    id: 'bt_t11',
    topicNumber: 11,
    title: 'Introduction to GST',
    tamilTitle: 'GST அறிமுகம் (சரக்கு மற்றும் சேவை வரி)',
    readTime: '4 min • Simple Basics',
    oneLineSummary: 'GST is India’s single indirect tax on goods and services — CGST + SGST inside your state, or IGST across states.',
    whatIsWhat: [
      {
        term: 'What is GST & Why Introduced?',
        tamilTerm: 'GST என்றால் என்ன? ஏன் வந்தது?',
        meaning: 'Goods & Services Tax (launched July 2017) replaced many old taxes (VAT, Service Tax) with One Nation One Tax so goods move easily across India without double taxing.',
        tamilMeaning: 'பழைய பல வரிகளை நீக்கி நாடு முழுவதும் ஒரே வரி முறையாகக் கொண்டு வரப்பட்ட சரக்கு மற்றும் சேவை வரி.',
        example: 'Most laptops and repairs have 18% GST (common slabs: 0%, 5%, 12%, 18%, 28%).'
      },
      {
        term: 'CGST + SGST vs IGST',
        tamilTerm: 'CGST + SGST (உள்மாநிலம்) vs IGST (வெளிமாநிலம்)',
        meaning: 'Same State (Tamil Nadu → Tamil Nadu) splits GST 50/50 into CGST + SGST (9% + 9%). Different States (Karnataka → Tamil Nadu) charges one combined IGST (18%).',
        tamilMeaning: 'தமிழ்நாட்டிற்குள் விற்றால் வரி பாதியாகப் பிரிந்து CGST + SGST ஆகும். வேறு மாநிலத்திற்கு விற்றால் முழு வரியும் IGST ஆகும்.',
        example: '₹10,000 sale in Madurai (18% GST) = ₹900 CGST + ₹900 SGST.'
      },
      {
        term: 'Input GST, Output GST & Input Tax Credit (ITC)',
        tamilTerm: 'உள்ளீட்டு வரி (Input), வெளியீட்டு வரி (Output) & ITC',
        meaning: 'Input GST = tax you pay when buying stock. Output GST = tax you collect when selling. You pay the Govt only the difference: Output GST − Input GST (ITC)!',
        tamilMeaning: 'வாங்கும்போது கட்டும் வரி Input GST; விற்கும்போது வாங்கும் வரி Output GST. இரண்டின் வித்தியாசத்தை மட்டும் அரசுக்குக் கட்டினால் போதும் (ITC).',
        example: 'Collected ₹1,800 Output GST − Paid ₹1,000 Input GST = Pay only ₹800 to Govt!'
      },
      {
        term: 'GSTIN & Tax Invoice',
        tamilTerm: 'GSTIN எண் & வரி ரசீது (Tax Invoice)',
        meaning: 'GSTIN is a 15-character registration ID (first 2 digits show State, e.g., 33 for Tamil Nadu). A Tax Invoice is the official bill showing GSTIN and tax breakup.',
        tamilMeaning: '15 இலக்க GSTIN எண்ணில் முதல் 2 எண் மாநிலக் குறியீடு (தமிழ்நாடு = 33). GST எண் & வரி விவரம் உள்ள பில் Tax Invoice.',
        example: '33AAACA1234A1Z5 → Starts with "33" (Tamil Nadu).'
      }
    ],
    diagram: {
      title: 'Simple GST Comparison: Same State vs Cross-State',
      type: 'gst_flow',
      baseAmount: '₹40,000 Laptop (18% GST = ₹7,200)',
      intra: {
        title: '🏠 Same State (TN → TN)',
        subtitle: 'Alpha Fly Computer Education sells in Tamil Nadu',
        taxes: ['CGST @ 9%: ₹3,600', 'SGST @ 9%: ₹3,600'],
        totalTax: 'Total GST: ₹7,200',
        grandTotal: 'Final Bill Total: ₹47,200'
      },
      inter: {
        title: '🚚 Cross-State (KA → TN)',
        subtitle: 'Bought from Bengaluru, Karnataka',
        taxes: ['IGST @ 18%: ₹7,200', 'No CGST / SGST'],
        totalTax: 'Saved as Input Tax Credit: ₹7,200',
        grandTotal: 'Reduces your future Output GST!'
      }
    },
    shopStory: 'You are now ready! In Tally Prime Day 3, you will install Tally and create your first Company with Tamil Nadu selected for automatic GST.',
    workedExamples: [
      {
        title: 'Sum 1: Intra-State Tax Invoice Calculation (TN → TN)',
        problem: 'Alpha Fly Computer Education (Theni, TN) sells a Laptop worth ₹50,000 to a customer in Madurai (TN) with 18% GST. Calculate CGST, SGST, and Total Invoice Value.',
        steps: [
          'Step 1 (Same State → Split 18% GST 50/50): 9% CGST + 9% SGST',
          'Step 2 (CGST @ 9%): ₹50,000 × 9% = ₹4,500',
          'Step 3 (SGST @ 9%): ₹50,000 × 9% = ₹4,500',
          'Step 4 (Final Bill): ₹50,000 + ₹4,500 + ₹4,500 = ₹59,000'
        ],
        answer: 'CGST = ₹4,500 | SGST = ₹4,500 | Total Bill = ₹59,000',
        tamilNote: 'தமிழ்நாட்டிற்குள் விற்பதால் 18% GST பாதியாகப் பிரிந்து 9% CGST (₹4,500) + 9% SGST (₹4,500) ஆகும்.'
      },
      {
        title: 'Sum 2: Inter-State Purchase + Input Tax Credit (ITC) Payable Sum',
        problem: 'Shop bought 2 Monitors from Bengaluru (Karnataka) for ₹20,000 with 18% IGST. Later sold them in Tamil Nadu for ₹30,000 with 18% GST (9% CGST + 9% SGST). Find Net GST Payable to Government.',
        steps: [
          'Step 1 (Input GST paid on Purchase from KA): 18% IGST on ₹20,000 = ₹3,600 (ITC Credit)',
          'Step 2 (Output GST collected on Sale in TN): 9% CGST ₹2,700 + 9% SGST ₹2,700 = ₹5,400',
          'Step 3 (Net GST Payable = Output GST − Input ITC): ₹5,400 − ₹3,600 = ₹1,800'
        ],
        answer: 'Net GST Payable to Govt = ₹1,800 (₹3,600 already adjusted via ITC ✅)',
        tamilNote: 'விற்பனையில் வாங்கிய ₹5,400 வரியிலிருந்து வாங்கும்போது கட்டிய ₹3,600 (ITC) கழித்து மீதி ₹1,800 மட்டும் அரசுக்குக் கட்ட வேண்டும்.'
      }
    ],
    quickPractice: [
      { q: 'Sum 1: Shop collected ₹5,000 GST on sales and already paid ₹3,200 GST on purchases. How much GST is payable to the Government?', a: '₹5,000 − ₹3,200 = ₹1,800!' },
      { q: 'Sum 2: Sold ₹10,000 router within Tamil Nadu at 18% GST. Calculate CGST, SGST, and Total Bill.', a: 'CGST (9%) = ₹900, SGST (9%) = ₹900, Total Bill = ₹11,800.' },
      { q: 'Sum 3: Sold ₹25,000 server from Tamil Nadu to Kerala at 18% GST. Does CGST/SGST apply or IGST? Calculate the tax amount.', a: 'IGST (18%) applies (Cross-state) = ₹25,000 × 18% = ₹4,500 (Total Bill ₹29,500).' }
    ]
  }
];
