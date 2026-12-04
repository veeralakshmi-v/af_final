// One-Day Prerequisite Curriculum: "Before Tally – Accounting Fundamentals"
// Covers all 11 core topics in a crisp "What is What" format using ₹ and Alpha Tech Computers (Computer Sales & Service Shop)

export const PREREQ_TOPICS = [
  {
    id: 'bt_t1',
    topicNumber: 1,
    title: 'Introduction to Accounting',
    readTime: '5 min • What is What',
    oneLineSummary: 'Accounting is simply writing down, sorting, and totaling daily money events so a shop owner always knows their real Profit, Cash, and Pending Dues.',
    whatIsWhat: [
      {
        term: 'What is Accounting?',
        meaning: 'The "Language of Business" — recording, classifying, and summarizing daily ₹ transactions into Profit & Balance reports.',
        example: 'Total Sales ₹2,20,000 − Total Expenses ₹1,65,000 = ₹55,000 Net Profit.'
      },
      {
        term: 'Why Do Businesses Need It?',
        meaning: 'Human memory fails with credit bills and GST. Accounting tracks exact profit, prevents forgotten customer dues, and helps get bank loans.',
        example: 'Seeing that Vetri School still owes ₹18,000 for 2 monitors.'
      },
      {
        term: 'What is a Business Transaction?',
        meaning: 'Any exchange of goods, services, or money measurable in ₹ that changes business finances (either immediate Cash/UPI or future Credit).',
        example: 'Paid ₹1,200 GPay for repair = Transaction ✅ | Customer only asks laptop price and leaves = NOT a Transaction ❌.'
      },
      {
        term: 'Importance of Accounting',
        meaning: 'Helps compare profitable products, cut wasteful costs, serve as legal proof in disputes, and file GST returns error-free.',
        example: 'Discovering courier fees cost ₹7,500/month and adjusting delivery rules.'
      },
      {
        term: 'Bookkeeping vs Accounting',
        meaning: 'Bookkeeping = Daily entry of bills & receipts (Stage 1). Accounting = Preparing P&L, Balance Sheet, GST & financial decisions (Stage 2).',
        example: 'Clerk entering 20 daily Tally bills = Bookkeeping; CA preparing yearly P&L = Accounting.'
      }
    ],
    diagram: {
      title: 'Topic 1 At a Glance: Bookkeeping vs Accounting',
      type: 'comparison',
      leftTitle: '📓 Bookkeeping (Daily Entry)',
      leftItems: ['Records daily bills & cash receipts', 'Done every day by billing clerk', 'Outputs Journal & Ledger records'],
      rightTitle: '📊 Accounting (Monthly / Yearly Analysis)',
      rightItems: ['Summarizes records into P&L & Balance Sheet', 'Shows Profit/Loss & GST tax payable', 'Guides owner decisions & bank loans']
    },
    shopStory: 'At Alpha Tech Computers (Ramesh’s computer shop in Tamil Nadu), ₹42,000 cash in the drawer felt great—until a supplier asked for ₹60,000 owed on credit! Accounting tracks BOTH cash in hand and pending dues so you never mistake cash for profit.',
    quickPractice: [
      { q: '1. A student asks the price of an SSD (₹2,800) and walks out without buying. Should you record it?', a: 'No — price inquiries do not exchange money or goods, so they are NOT business transactions.' },
      { q: '2. Entering 15 daily mouse & keyboard bills into Tally is Bookkeeping or Accounting?', a: 'Bookkeeping (Stage 1 daily recording).' }
    ],
    quiz: [
      { q: 'Which of the following is NOT recorded in accounting?', opts: ['Paying ₹10,000 shop rent', 'Selling a ₹35,000 laptop', 'An employee working with a polite smile (no ₹ value)', 'Paying ₹1,500 EB bill'], ans: 2, exp: 'Only events measurable in money (₹) enter accounting books.' },
      { q: 'What is the main difference between Bookkeeping and Accounting?', opts: ['Bookkeeping prepares Tax audits', 'Bookkeeping is daily transaction recording; Accounting summarizes and prepares P&L & Balance Sheet', 'They are opposite languages', 'Bookkeeping ignores cash'], ans: 1, exp: 'Bookkeeping is daily data recording; Accounting analyzes and produces financial statements.' },
      { q: 'Selling a printer for ₹14,000 where the school promises to pay next week is called:', opts: ['Not a transaction', 'A Credit Transaction (still recorded today!)', 'Personal hobby', 'Loss'], ans: 1, exp: 'Credit transactions create a right to receive money later and are recorded on the invoice date.' },
      { q: 'Which benefit explains why banks ask for Accounting reports before approving a ₹5,00,000 loan?', opts: ['To check shop wallpaper', 'To verify verified business Profit, Revenue, and Repayment capacity', 'To count shop chairs', 'To advertise phones'], ans: 1, exp: 'Financial reports give banks reliable proof of business stability.' },
      { q: 'If Alpha Tech earns ₹1,50,000 and spends ₹1,10,000, what is its Profit?', opts: ['₹2,60,000', '₹40,000', '₹1,10,000', '₹1,50,000'], ans: 1, exp: 'Profit = Total Income (₹1,50,000) minus Total Expenses (₹1,10,000) = ₹40,000.' }
    ]
  },
  {
    id: 'bt_t2',
    topicNumber: 2,
    title: 'Basic Accounting Concepts',
    readTime: '6 min • What is What',
    oneLineSummary: 'Every number in Tally belongs to one of 5 core buckets—Assets, Liabilities, Capital, Revenue, or Expenses—connected by Assets = Liabilities + Capital.',
    whatIsWhat: [
      {
        term: 'What are Assets?',
        meaning: 'Things the business OWNS (Fixed Assets kept long-term like Shop Furniture, Billing PC; Current Assets used short-term like Cash, Bank, Stock, Debtors).',
        example: '₹40,000 Billing Desk (Fixed Asset) | ₹2,00,000 Laptops for sale & ₹50,000 Cash (Current Assets).'
      },
      {
        term: 'What are Liabilities?',
        meaning: 'Money the business OWES to outsiders (Long-Term Loans + Current Liabilities due within 1 year like Suppliers/Creditors, GST Payable).',
        example: '₹2,00,000 SBI Bank Loan | ₹45,000 owed to Redington Suppliers.'
      },
      {
        term: 'What is Capital?',
        meaning: 'Owner’s own money/assets invested into the business. (Personal withdrawals taken home by owner are called "Drawings" and reduce Capital!).',
        example: 'Ramesh starts shop with ₹5,00,000 cash → Capital = ₹5,00,000.'
      },
      {
        term: 'What is Revenue / Income?',
        meaning: 'Gross money earned from selling goods or servicing laptops (plus interest/commission). Note: Loans & Owner Capital are NOT Revenue!',
        example: 'Laptop Sales ₹1,80,000 + Repair Fees ₹30,000 = ₹2,10,000 Revenue.'
      },
      {
        term: 'What are Expenses?',
        meaning: 'Day-to-day running costs spent to earn revenue (Direct Costs like Stock Purchases & Freight; Indirect Costs like Rent, Salary, Electricity).',
        example: 'Shop Rent ₹15,000/month + Staff Salary ₹20,000/month.'
      },
      {
        term: 'What is Profit & Loss?',
        meaning: 'Gross Profit = Sales − Direct Purchase Cost. Net Profit = Total Revenue − ALL Expenses (if Expenses > Revenue, it’s a Net Loss).',
        example: 'Revenue ₹2,10,000 − Total Costs ₹1,65,000 = ₹45,000 Net Profit.'
      },
      {
        term: 'What is the Accounting Equation?',
        meaning: 'The golden balance rule: Assets = Liabilities + Capital. Everything the shop owns equals money owed to outsiders + owner’s stake!',
        example: 'Assets ₹6,00,000 = Supplier Creditor ₹1,00,000 + Owner Capital ₹5,00,000.'
      }
    ],
    diagram: {
      title: 'The Golden Accounting Equation',
      type: 'equation',
      left: { label: 'ASSETS (What Shop Owns)', items: ['Cash & Bank: ₹2,60,000', 'Laptop Stock: ₹3,00,000', 'Furniture: ₹40,000'], total: '₹6,00,000' },
      rightA: { label: 'LIABILITIES (Owed Out)', items: ['Creditors: ₹1,00,000'], total: '₹1,00,000' },
      rightB: { label: 'CAPITAL (Owner Stake)', items: ['Ramesh Capital: ₹5,00,000'], total: '₹5,00,000' }
    },
    shopStory: 'Remember one trick inside Alpha Tech Computers: 5 laptops in sealed boxes for resale = Current Asset (Stock), while 1 laptop sitting permanently on the reception desk for Tally billing = Fixed Asset! And a rented shop building belongs to the landlord—so it is NOT an Asset (rent paid is an Expense).',
    quickPractice: [
      { q: '1. Shop Assets = ₹8,00,000 and Bank Loan + Creditors = ₹2,50,000. What is Owner’s Capital?', a: 'Capital = ₹8,00,000 − ₹2,50,000 = ₹5,50,000.' },
      { q: '2. Ramesh takes ₹5,000 from shop cash drawer for personal family groceries. Expense or Drawings?', a: 'Drawings (reduces Capital; never counted as a shop expense).' }
    ],
    quiz: [
      { q: 'Which equation is ALWAYS true in accounting?', opts: ['Assets + Liabilities = Capital', 'Assets = Liabilities + Capital', 'Expenses = Capital', 'Cash = Profit'], ans: 1, exp: 'What the business owns (Assets) always equals Outsider Claims (Liabilities) + Owner Equity (Capital).' },
      { q: 'Buying a ₹35,000 display glass showcase to keep in the shop for 6 years is a:', opts: ['Monthly Expense', 'Fixed Asset', 'Liability', 'Drawings'], ans: 1, exp: 'Long-term assets used in running the shop (not for resale) are Fixed Assets.' },
      { q: 'Which inflow is NOT Revenue?', opts: ['Laptop Sales', 'Service Charges earned', '₹2,00,000 Bank Loan received', 'Bank FD Interest'], ans: 2, exp: 'A Bank Loan must be repaid, so it is a Liability, not Revenue.' },
      { q: 'When the owner withdraws shop cash or stock for home personal use, what is it called?', opts: ['Salary Expense', 'Drawings', 'Creditor', 'Revenue'], ans: 1, exp: 'Personal withdrawals by the owner are recorded as Drawings (reducing Capital).' },
      { q: 'If Assets = ₹7,00,000 and Capital = ₹5,00,000, what are Liabilities?', opts: ['₹12,00,000', '₹2,00,000', '₹5,00,000', '₹7,00,000'], ans: 1, exp: 'Liabilities = Assets (₹7,00,000) − Capital (₹5,00,000) = ₹2,00,000.' }
    ]
  },
  {
    id: 'bt_t3',
    topicNumber: 3,
    title: 'Types of Accounts & Golden Rules',
    readTime: '6 min • What is What',
    oneLineSummary: 'Every ledger account fits into 1 of 3 families—Personal, Real, or Nominal—and each family follows one short Golden Rule for Debit and Credit.',
    whatIsWhat: [
      {
        term: '1. Personal Account (People & Firms)',
        meaning: 'Covers living humans (Customer Kiran), artificial organizations/banks (HDFC Bank, Lenovo India), and representative accounts (Capital, Drawings, Outstanding Salary).',
        example: 'Golden Rule: DEBIT THE RECEIVER, CREDIT THE GIVER.'
      },
      {
        term: '2. Real Account (Property & Cash)',
        meaning: 'Covers all owned properties/assets—both touchable Tangible (Cash, Furniture, Computers) and non-physical Intangible (Goodwill, Trademarks). Exception: Bank & Debtors are Personal!',
        example: 'Golden Rule: DEBIT WHAT COMES IN, CREDIT WHAT GOES OUT.'
      },
      {
        term: '3. Nominal Account (Profit & Loss Items)',
        meaning: 'Covers all Expenses & Losses (Purchases, Rent, Salary, Electricity, Discount Allowed) and Incomes & Gains (Sales, Service Fee, Discount Received). Closes on March 31 into P&L.',
        example: 'Golden Rule: DEBIT ALL EXPENSES & LOSSES, CREDIT ALL INCOMES & GAINS.'
      }
    ],
    diagram: {
      title: 'The Three Golden Rules of Accounting',
      type: 'golden_rules',
      rules: [
        { type: 'Personal Account', focus: 'People, Customers, Suppliers & Banks', dr: 'Debit the Receiver', cr: 'Credit the Giver', color: '#2563eb' },
        { type: 'Real Account', focus: 'Cash, Furniture & Physical Assets', dr: 'Debit What Comes In', cr: 'Credit What Goes Out', color: '#059669' },
        { type: 'Nominal Account', focus: 'Expenses, Purchases, Sales & Incomes', dr: 'Debit Expenses & Losses', cr: 'Credit Incomes & Gains', color: '#7c3aed' }
      ]
    },
    shopStory: 'Quick check at Alpha Tech Computers: Depositing ₹20,000 cash into SBI Bank affects SBI Bank (Personal: Receiver → Dr) and Cash (Real: Goes out → Cr). Paying ₹15,000 Rent in cash affects Rent (Nominal: Expense → Dr) and Cash (Real: Goes out → Cr)!',
    quickPractice: [
      { q: '1. Classify into Personal, Real, or Nominal: (a) HDFC Bank A/c, (b) Cash A/c, (c) Staff Salary A/c.', a: '(a) Personal (Artificial entity), (b) Real (Tangible Asset), (c) Nominal (Expense).' },
      { q: '2. Received ₹3,000 cash for laptop repair. Apply Golden Rules to pick Dr and Cr.', a: 'Cash (Real, comes in) = Dr ₹3,000 | Service Income (Nominal, income) = Cr ₹3,000.' }
    ],
    quiz: [
      { q: 'What is the Golden Rule for Real Accounts (Cash, Furniture, Equipment)?', opts: ['Debit Receiver, Credit Giver', 'Debit What Comes In, Credit What Goes Out', 'Debit Expenses, Credit Incomes', 'Debit Liabilities'], ans: 1, exp: 'Real Accounts Debit assets coming into the business and Credit assets going out.' },
      { q: 'Which type of account is "HDFC Bank Account"?', opts: ['Real Account', 'Personal Account (Artificial Person)', 'Nominal Account', 'Expense Account'], ans: 1, exp: 'Banks and registered companies are Artificial Personal Accounts.' },
      { q: 'What is the Golden Rule for Nominal Accounts?', opts: ['Debit What Comes In, Credit What Goes Out', 'Debit Expenses & Losses, Credit Incomes & Gains', 'Debit Receiver, Credit Giver', 'None'], ans: 1, exp: 'Nominal Accounts record all Expenses/Losses on Debit and Incomes/Gains on Credit.' },
      { q: 'If Alpha Tech pays ₹12,000 shop rent in cash, why is "Shop Rent A/c" Debited?', opts: ['Rent is a Real Asset', 'Rent is an Expense (Nominal Rule: Debit all expenses)', 'Rent is a Receiver person', 'Rent is Capital'], ans: 1, exp: 'Expenses belong to Nominal Accounts and are always Debited.' },
      { q: 'Which account is an Intangible Real Account?', opts: ['Shop Desk', 'Cash in Hand', 'Brand Goodwill / Trademark', 'Customer Kiran'], ans: 2, exp: 'Goodwill and Trademarks are non-physical valuable assets (Intangible Real).' }
    ]
  },
  {
    id: 'bt_t4',
    topicNumber: 4,
    title: 'Debit (Dr) and Credit (Cr)',
    readTime: '5 min • What is What',
    oneLineSummary: 'Debit (Left side) and Credit (Right side) are the two balancing halves of every entry—remember DEA (+ Debit) vs LIC (+ Credit)!',
    whatIsWhat: [
      {
        term: 'What is Debit (Dr)?',
        meaning: 'Always the LEFT side of an account. In your business books, Debit INCREASES Drawings, Expenses, and Assets (Cash, Bank, Furniture, Stock) — and reduces Liabilities/Capital.',
        example: 'Receiving ₹25,000 Cash IN = Debit Cash (Asset increased!).'
      },
      {
        term: 'What is Credit (Cr)?',
        meaning: 'Always the RIGHT side of an account. Credit INCREASES Liabilities (Loans, Creditors), Incomes (Sales), and Capital — and reduces Assets when Cash/Bank goes out.',
        example: 'Borrowing ₹1,00,000 Bank Loan = Credit Bank Loan (Liability increased!).'
      },
      {
        term: 'Why Bank SMS Feels Backwards!',
        meaning: 'When GPay enters your SBI account, Bank SMS says "Credited" because SBI owes YOU money (SBI’s Liability rose). In YOUR Tally books, your Bank Asset rose = DEBIT Bank!',
        example: 'Always think from YOUR shop’s perspective inside Tally.'
      },
      {
        term: 'Easy Cheat Code: DEA vs LIC',
        meaning: 'DEA (Drawings, Expenses, Assets): Up = Dr, Down = Cr. | LIC (Liabilities, Incomes, Capital): Up = Cr, Down = Dr. Total Dr MUST ALWAYS equal Total Cr!',
        example: 'Withdrawing ₹10,000 from Bank ATM for shop drawer = Cash Dr ₹10,000 | Bank Cr ₹10,000.'
      }
    ],
    diagram: {
      title: 'Modern Debit & Credit Rules (DEA vs LIC)',
      type: 'table',
      headers: ['Group', 'Shop Accounts Included', 'Increase (+)', 'Decrease (−)'],
      rows: [
        ['DEA', 'Drawings, Expenses (Rent/Salary), Assets (Cash/Bank/Stock)', 'DEBIT (Dr)', 'CREDIT (Cr)'],
        ['LIC', 'Liabilities (Loans/Creditors), Incomes (Sales), Capital', 'CREDIT (Cr)', 'DEBIT (Dr)']
      ]
    },
    shopStory: 'Notice the difference at Alpha Tech Computers: If Ramesh transfers ₹10,000 from SBI Bank into the shop’s cash drawer, money stayed inside the shop (`Cash Dr, SBI Bank Cr` — Contra Entry). If he takes ₹10,000 home for personal festival shopping, it is `Drawings Dr, SBI Bank Cr`!',
    quickPractice: [
      { q: '1. Repaying ₹20,000 towards Canara Bank Loan via SBI Bank — what goes up/down?', a: 'Bank Loan Liability goes DOWN → DEBIT Loan ₹20,000 | SBI Bank Asset goes DOWN → CREDIT SBI Bank ₹20,000.' },
      { q: '2. Sold keyboards for ₹2,400 via UPI. Which account is Debited and which is Credited?', a: 'Bank A/c Dr ₹2,400 (Asset +) | To Sales A/c ₹2,400 (Income +).' }
    ],
    quiz: [
      { q: 'Which side of an account page is ALWAYS the Debit (Dr) side?', opts: ['Right side', 'Left side', 'Top margin', 'Bottom'], ans: 1, exp: 'Debit (Dr) is always the Left side; Credit (Cr) is always the Right side.' },
      { q: 'Under the DEA rule, which items INCREASE on the Debit side?', opts: ['Liabilities, Incomes & Capital', 'Drawings, Expenses & Assets', 'Creditors & Sales', 'Loans & Taxes'], ans: 1, exp: 'DEA = Drawings, Expenses, Assets — all three increase with a Debit.' },
      { q: 'Under the LIC rule, how is an increase in Sales Income or Bank Loan recorded?', opts: ['Debited', 'Credited', 'Ignored', 'Subtracted'], ans: 1, exp: 'Liabilities, Incomes, and Capital (LIC) increase on the Credit side.' },
      { q: 'When cash leaves your shop drawer to pay ₹2,500 Electricity Bill, Cash A/c is:', opts: ['Debited', 'Credited (Asset decreased)', 'Doubled', 'Unchanged'], ans: 1, exp: 'Assets decrease on the Credit side.' },
      { q: 'What MUST be true in every single transaction?', opts: ['Debit is always larger than Credit', 'Total Debit ₹ equals Total Credit ₹', 'Only Credit appears', 'Only Cash is Debited'], ans: 1, exp: 'Double-entry requires equal Total Debits and Total Credits for every entry.' }
    ]
  },
  {
    id: 'bt_t5',
    topicNumber: 5,
    title: 'Journal Entries',
    readTime: '6 min • What is What',
    oneLineSummary: 'A Journal is the chronological daily diary of the shop recording both Debit and Credit in 5 clean columns before posting to Ledgers.',
    whatIsWhat: [
      {
        term: 'What is a Journal?',
        meaning: 'The Book of Original Entry (Tally’s Day Book) recording every financial event first in strict date order (01-Apr, 02-Apr...).',
        example: 'Writing events in the Journal is called "Journalizing".'
      },
      {
        term: 'Journal Entry Format (5 Columns)',
        meaning: 'Date | Particulars (Debit line ending "Dr.", indented "To [Credit]", and "(Being...)" Narration) | L.F. (Ledger page) | Debit ₹ | Credit ₹.',
        example: 'Rent A/c Dr. ₹15,000 | To Cash A/c ₹15,000 | (Being April shop rent paid).'
      },
      {
        term: 'How to Spot Cash vs Credit & Asset vs Expense',
        meaning: 'Person name WITH "Cash/UPI/Cheque" → Use Cash/Bank! Person name ALONE → Credit transaction! Expenses (Rent/Salary) → Always Debit Expense name, never landlord/staff name!',
        example: '"Paid salary ₹12,000 to Ajay in cash" → Salary A/c Dr | To Cash (NOT Ajay!).'
      },
      {
        term: 'Simple vs Compound Journal Entry',
        meaning: 'Simple Entry = 1 Debit + 1 Credit (2 accounts). Compound Entry = 3 or more accounts combined in one entry (split Cash+UPI, Cash Discount, GST) where Sum(Dr) == Sum(Cr).',
        example: 'Cash Dr ₹20,000 + Bank Dr ₹25,000 | To Sales ₹45,000 (Compound Entry!).'
      },
      {
        term: 'Narration in Journal Entries',
        meaning: 'Short explanation inside brackets `(Being ...)` quoting invoice/cheque numbers so anyone checking 6 months later knows why the entry exists.',
        example: '(Being 3 laptops purchased on credit vide Inv #LN-401).'
      }
    ],
    diagram: {
      title: 'Simple vs Compound Journal Format Example',
      type: 'journal',
      entries: [
        {
          date: '02-Apr-2026',
          drLines: [{ account: 'Shop Rent A/c  Dr.', lf: '8', amount: '₹15,000' }],
          crLines: [{ account: 'To SBI Bank A/c', lf: '2', amount: '₹15,000' }],
          narration: '(Simple Entry — Being April shop rent paid via Cheque #4021)'
        },
        {
          date: '03-Apr-2026',
          drLines: [
            { account: 'Cash A/c  Dr.', lf: '1', amount: '₹20,000' },
            { account: 'SBI Bank A/c  Dr.', lf: '2', amount: '₹25,000' }
          ],
          crLines: [{ account: 'To Sales A/c', lf: '6', amount: '₹45,000' }],
          narration: '(Compound Entry — Being laptop sold ₹20k cash + ₹25k UPI)'
        }
      ]
    },
    shopStory: 'Notice how directly this connects to Tally Prime: Every voucher you enter in Tally (F8 Sales, F9 Purchase, F5 Payment, F6 Receipt, F7 Journal) creates a chronological Journal Entry inside Tally’s Day Book—even including the exact Narration field at the bottom!',
    quickPractice: [
      { q: '1. Sold 2 printers to Lotus Hospital for ₹30,000 via Cheque. Use Lotus Hospital A/c or Bank A/c?', a: 'SBI Bank A/c Dr ₹30,000 | To Sales ₹30,000 (Because Cheque/Bank payment word is given!).' },
      { q: '2. Bought a ₹25,000 shop display counter in cash. Purchases A/c or Furniture A/c?', a: 'Furniture A/c Dr ₹25,000 | To Cash ₹25,000 (Not bought for resale!).' }
    ],
    quiz: [
      { q: 'Why is the Journal called the "Book of Original Entry"?', opts: ['Transactions are recorded here FIRST in date order before going to Ledgers', 'It is kept only in banks', 'It only stores tax bills', 'It lists staff attendance'], ans: 0, exp: 'Every transaction enters the Journal chronologically first.' },
      { q: 'What are the 5 columns of a standard Journal?', opts: ['Date, Particulars, L.F., Debit ₹, Credit ₹', 'Name, Age, Address, Phone, Total', 'Cash, Bank, Tax, Discount, Net', 'Dr, Cr, Total, Profit, Cash'], ans: 0, exp: 'Date, Particulars, Ledger Folio (L.F.), Debit ₹, and Credit ₹.' },
      { q: '"Paid ₹14,000 salary to technician Ajay via Bank." Which account is Debited?', opts: ['Ajay A/c', 'Salary A/c (Expense)', 'Bank A/c', 'Capital A/c'], ans: 1, exp: 'Paid expenses always Debit the Expense Account (Salary A/c), never the employee’s name.' },
      { q: 'What is a "Compound Journal Entry"?', opts: ['An entry affecting 3 or more accounts where Total Dr = Total Cr', 'An entry without narration', 'An entry with zero ₹ amount', 'Two separate invoices'], ans: 0, exp: 'Any single entry containing multiple Debits and/or multiple Credits is a Compound Entry.' },
      { q: 'What is "Narration" in a Journal Entry?', opts: ['The grand total', 'A short explanation in brackets like (Being rent paid via cheque #101)', 'The bank branch name', 'The GST rate'], ans: 1, exp: 'Narration briefly explains the reason and bill/cheque reference inside parentheses.' }
    ]
  },
  {
    id: 'bt_t6',
    topicNumber: 6,
    title: 'Ledger Accounts',
    readTime: '6 min • What is What',
    oneLineSummary: 'A Ledger groups scattered Journal entries by individual Account Name in a T-shape ("To" on Left, "By" on Right) so you instantly know any balance.',
    whatIsWhat: [
      {
        term: 'What is a Ledger?',
        meaning: 'The "King of Books" (Book of Final Entry). Gives every account (Cash, SBI Bank, Kiran, Sales, Rent) its own dedicated summary page.',
        example: 'Click Kiran’s Ledger in Tally → see every bill and payment for Kiran in 1 second!'
      },
      {
        term: 'Ledger T-Format (8 Columns)',
        meaning: 'Split vertically: Left (Debit "To ...") = Date, Particulars, J.F., Amount ₹. Right (Credit "By ...") = Date, Particulars, J.F., Amount ₹.',
        example: 'Never write "Cash" inside Particulars of the Cash Ledger—always write the opposite account!'
      },
      {
        term: 'Posting from Journal to Ledger',
        meaning: 'Journal Debit line → Goes to that Ledger’s LEFT (Dr) side ("To opposite A/c"). Journal Credit line → Goes to that Ledger’s RIGHT (Cr) side ("By opposite A/c").',
        example: 'Tally Prime performs this Posting automatically the instant you save any voucher!'
      },
      {
        term: 'Balancing Accounts (c/d & b/d)',
        meaning: 'Total both sides, write the bigger total on both bottoms, plug the gap on the lighter side as "Balance c/d" (carried down), and reopen next month on the heavier side as "Balance b/d" (brought down)!',
        example: 'Cash Dr ₹1,38,000 vs Cr ₹42,000 → Closing Balance = ₹96,000 Debit Balance.'
      },
      {
        term: 'The 5 Star Business Ledgers',
        meaning: 'Cash (Asset, Dr), Purchases (Cost, Dr), & Expenses (Rent/Salary, Dr) normally have Debit balances. Capital (Equity, Cr) & Sales (Income, Cr) normally have Credit balances!',
        example: 'Note: Tally Prime pre-creates Cash and Profit & Loss A/c automatically!'
      }
    ],
    diagram: {
      title: 'Standard Ledger T-Account Balancing (Cash Account)',
      type: 'ledger',
      accountName: 'Cash Account — Alpha Tech Computers',
      drRows: [
        { date: '01-Apr', particulars: 'To Capital A/c', jf: 'J1', amt: '₹1,00,000' },
        { date: '04-Apr', particulars: 'To Sales A/c', jf: 'J1', amt: '₹38,000' },
        { date: '01-May', particulars: 'To Balance b/d (Open Next Month)', jf: '-', amt: '₹96,000' }
      ],
      crRows: [
        { date: '05-Apr', particulars: 'By Shop Rent + Salary', jf: 'J2', amt: '₹42,000' },
        { date: '30-Apr', particulars: 'By Balance c/d (Closing)', jf: '-', amt: '₹96,000' }
      ],
      totalDr: '₹1,38,000 (Apr)',
      totalCr: '₹1,38,000 (Apr)'
    },
    shopStory: 'Notice the big insight for Nominal accounts (Rent, Salary, Sales, Purchases): Real & Personal Ledgers carry forward ("Balance b/d") next year, while Nominal accounts empty into Trading & P&L on March 31 and restart at ₹0 on April 1!',
    quickPractice: [
      { q: '1. In Vetri School’s Ledger, Debit side = ₹47,500 (bill) and Credit side = ₹30,000 (payment). How much does Vetri School still owe?', a: '₹17,500 Debit Balance (Asset Receivable).' },
      { q: '2. Which 2 Ledgers normally carry Credit Balances: Cash, Capital, Sales, Purchases, Rent?', a: 'Capital A/c and Sales A/c (Cash, Purchases, and Rent carry Debit balances).' }
    ],
    quiz: [
      { q: 'Which book is called the "King of Books" because it groups transactions by Account Name?', opts: ['Journal', 'Ledger', 'Receipt Pad', 'Catalogue'], ans: 1, exp: 'The Ledger organizes every account’s history and balances in one place.' },
      { q: 'On the Left (Debit) side of a Ledger, particulars traditionally start with:', opts: ['"By"', '"To"', '"From"', '"Paid"'], ans: 1, exp: 'Debit lines start with "To", and Credit lines start with "By".' },
      { q: 'What do "c/d" and "b/d" mean when balancing a Ledger?', opts: ['Cash Deposit / Bank Deposit', 'Carried Down (month-end plug) / Brought Down (next-month opening)', 'Credit / Debit only', 'Cost / Discount'], ans: 1, exp: 'Balance c/d closes the period; Balance b/d brings it forward to the next period on the heavier side.' },
      { q: 'If Supplier Redington’s Credit side is ₹1,20,000 and Debit side is ₹80,000, what does the ₹40,000 Credit Balance mean?', opts: ['Redington owes us ₹40,000', 'Alpha Tech still owes Redington ₹40,000', 'We made ₹40,000 profit', 'Cash box has ₹40,000'], ans: 1, exp: 'A supplier Credit Balance shows the remaining unpaid liability owed to them.' },
      { q: 'Which two Ledgers are automatically pre-created inside every new Tally Prime company?', opts: ['Rent & Salary', 'Cash & Profit and Loss A/c', 'Sales & Purchases', 'SBI Bank & Capital'], ans: 1, exp: 'Tally Prime creates Cash and Profit & Loss A/c automatically out of the box.' }
    ]
  },
  {
    id: 'bt_t7',
    topicNumber: 7,
    title: 'Subsidiary Books',
    readTime: '6 min • What is What',
    oneLineSummary: 'Busy shops split one giant Journal into specialized registers—Cash Book, Purchase Book, Sales Book, Return Books, and Journal Proper—just like Tally’s Voucher Registers!',
    whatIsWhat: [
      {
        term: '1. Cash Book (Cash + Bank)',
        meaning: 'Records ALL Cash, UPI, NEFT & Cheque receipts (Left/Dr) and payments (Right/Cr). Internal Cash↔Bank moves are Contra Entries ("C" / F4 in Tally). Petty Cash handles small tea/courier expenses.',
        example: 'Depositing ₹15,000 shop cash in SBI Bank = Contra Entry inside Double-Column Cash Book.'
      },
      {
        term: '2. Purchase Book (F9 Register)',
        meaning: 'Records ONLY CREDIT purchases of goods meant for resale (deduct Trade Discount first!). Cash purchases go to Cash Book; Furniture on credit goes to Journal Proper.',
        example: 'Bought 3 Lenovo laptops ₹96,000 on credit from Lenovo India → Purchase Book!'
      },
      {
        term: '3. Sales Book (F8 Register)',
        meaning: 'Records ONLY CREDIT sales of regular trading inventory. Cash/UPI sales go to Cash Book; selling old shop chairs on credit goes to Journal Proper.',
        example: 'Sold 5 monitors ₹47,500 to Vetri School on 15-day credit → Sales Book!'
      },
      {
        term: '4. Purchase Return Book (Debit Note Alt+F5)',
        meaning: 'Also called Returns Outward Book — records defective credit stock sent BACK TO suppliers using a Debit Note.',
        example: 'Returned 2 broken SSDs worth ₹5,000 to Southern IT → Debit Note.'
      },
      {
        term: '5. Sales Return Book (Credit Note Alt+F6)',
        meaning: 'Also called Returns Inward Book — records credit goods sent BACK BY customers using a Credit Note.',
        example: 'Vetri School returned 1 flickering monitor worth ₹9,500 → Credit Note.'
      },
      {
        term: '6. Journal Proper (F7 Journal)',
        meaning: 'Catches everything leftover that doesn’t involve Cash/Bank or Inventory Credit Trade: Fixed Assets bought on credit, Depreciation, Owner Drawings in goods, Bad Debts, and Error fixes!',
        example: 'Bought ₹35,000 glass counter on credit OR charged ₹4,000 Depreciation → Journal Proper!'
      }
    ],
    diagram: {
      title: 'Quick Routing Table: Which Book Gets Which Transaction?',
      type: 'table',
      headers: ['Shop Transaction', 'Subsidiary Book Used', 'Tally Equivalent'],
      rows: [
        ['Cash / UPI Sales or Rent Paid', 'Cash Book', 'F8 (Cash) / F5 Payment / F6 Receipt'],
        ['Depositing / Withdrawing Cash at Bank', 'Cash Book (Contra "C")', 'F4 Contra'],
        ['Bought Laptops on Credit (for resale)', 'Purchase Book', 'F9 Purchase'],
        ['Sold Monitors on Credit (to school)', 'Sales Book', 'F8 Sales (Party)'],
        ['Returned faulty goods TO supplier', 'Purchase Return Book (Debit Note)', 'Alt+F5 Debit Note'],
        ['Customer returned goods TO us', 'Sales Return Book (Credit Note)', 'Alt+F6 Credit Note'],
        ['Bought Shop AC on credit / Depreciation', 'Journal Proper', 'F7 Journal']
      ]
    },
    shopStory: 'Think of Subsidiary Books as dedicated shop desks: Cash Book is the Cashier Desk, Purchase Book is the Stock-In Desk, Sales Book is the Credit-Billing Desk, Return Books use Debit/Credit Notes, and Journal Proper handles special non-cash adjustments!',
    quickPractice: [
      { q: '1. Bought ₹20,000 of keyboards by immediate SBI UPI transfer. Purchase Book or Cash Book?', a: 'Cash Book (immediate Bank payment never enters the Credit Purchase Book!).' },
      { q: '2. Bought a ₹30,000 shop AC on 30-day credit. Purchase Book or Journal Proper?', a: 'Journal Proper (AC is a Fixed Asset, not stock bought for resale!).' }
    ],
    quiz: [
      { q: 'Which book acts as BOTH a Subsidiary Book AND a Ledger for cash/bank?', opts: ['Purchase Book', 'Sales Book', 'Cash Book', 'Journal Proper'], ans: 2, exp: 'The Cash Book directly records cash/bank movements and keeps the closing Cash & Bank balances.' },
      { q: 'What MUST be true for an invoice to enter the Purchase Book?', opts: ['Paid immediately in cash', 'Must be a CREDIT purchase of goods meant for resale', 'Must be office furniture', 'Must be a rent bill'], ans: 1, exp: 'Purchase Book exclusively records credit purchases of trading goods.' },
      { q: 'When returning defective credit goods back TO a supplier, which book and note are used?', opts: ['Sales Return Book & Credit Note', 'Purchase Return Book (Returns Outward) & Debit Note (Alt+F5)', 'Cash Book', 'Journal Proper'], ans: 1, exp: 'Purchase Returns go outward to suppliers using a Debit Note.' },
      { q: 'Which transactions belong in Journal Proper (F7)?', opts: ['Cash sales of mice', 'Depreciation, Bad Debts & Fixed Assets bought on credit', 'Credit sales of laptops', 'Bank deposits'], ans: 1, exp: 'Journal Proper handles residual non-cash adjustments and credit fixed asset entries.' },
      { q: 'What document do you issue when a credit customer returns a faulty monitor back IN to your shop?', opts: ['Debit Note', 'Credit Note (Alt+F6 in Sales Return Book)', 'Salary Slip', 'Loan Cheque'], ans: 1, exp: 'Sales Returns (Returns Inward) reduce the customer’s debt via a Credit Note.' }
    ]
  },
  {
    id: 'bt_t8',
    topicNumber: 8,
    title: 'Trial Balance',
    readTime: '5 min • What is What',
    oneLineSummary: 'A Trial Balance lists every Ledger’s closing Debit or Credit balance on a single date to prove Total Debits == Total Credits before preparing Financial Statements.',
    whatIsWhat: [
      {
        term: 'What is a Trial Balance?',
        meaning: 'A two-column summary statement (Debit ₹ | Credit ₹) prepared on a date ("As on 31-Mar") showing the net balance of every Ledger Account.',
        example: 'In Tally Prime: Gateway → Display More Reports → Trial Balance.'
      },
      {
        term: 'Purpose & Limitations',
        meaning: 'Verifies arithmetical accuracy and gives a 1-page summary to build Final Reports. Note: Catches one-sided/addition mistakes, though complete omissions or wrong Debit category swaps still tally!',
        example: 'Difference ÷ 2 trick spots a balance placed in the wrong Dr/Cr column immediately!'
      },
      {
        term: 'Which Items Go in Debit vs Credit Column?',
        meaning: 'DEBIT Column = Assets, Expenses, Drawings, Debtors, Purchases, Sales Return. | CREDIT Column = Capital, Liabilities, Incomes, Creditors, Sales, Purchase Return.',
        example: 'Quick match: Debtors → Debit | Creditors → Credit | Sales Return → Debit | Purchase Return → Credit.'
      }
    ],
    diagram: {
      title: 'Sample Balanced Trial Balance (Alpha Tech Computers)',
      type: 'table',
      headers: ['Ledger Account', 'Category', 'Debit (₹)', 'Credit (₹)'],
      rows: [
        ['Cash & SBI Bank', 'Current Assets', '₹2,30,000', '—'],
        ['Furniture & Tools', 'Fixed Assets', '₹60,000', '—'],
        ['Sundry Debtors', 'Customers Owing Us', '₹85,000', '—'],
        ['Purchases & Rent/Salary', 'Costs & Expenses', '₹3,60,000', '—'],
        ['Drawings A/c', 'Owner Personal Use', '₹10,000', '—'],
        ['Capital + Bank Loan', 'Equity & Liability', '—', '₹4,00,000'],
        ['Sales & Service Income', 'Revenues', '—', '₹2,90,000'],
        ['Sundry Creditors', 'Suppliers We Owe', '—', '₹55,000'],
        ['GRAND TOTAL (TALLIED ✅)', 'Balanced Both Columns', '₹7,45,000', '₹7,45,000']
      ]
    },
    shopStory: 'Notice how clean the Balance Method is: Settled customers who owe ₹0 are skipped, every active Ledger appears once in EITHER Debit OR Credit, and once both columns equal ₹7,45,000, Ramesh is cleared to generate his Profit & Loss and Balance Sheet!',
    quickPractice: [
      { q: '1. Put in Debit or Credit column: Sundry Creditors ₹30,000 | Sales Return ₹5,000 | Shop Rent ₹15,000 | Purchase Return ₹4,000.', a: 'Debit: Sales Return (₹5,000), Shop Rent (₹15,000). Credit: Creditors (₹30,000), Purchase Return (₹4,000).' },
      { q: '2. If a ₹6,000 Debit balance is wrongly typed in the Credit column, how big is the mismatch between columns?', a: '₹12,000 mismatch (Double the misplaced ₹6,000!).' }
    ],
    quiz: [
      { q: 'What is the primary purpose of a Trial Balance?', opts: ['To advertise products', 'To verify Total Debits equal Total Credits across all Ledgers before preparing Final Accounts', 'To record daily tea bills', 'To pay GST fines'], ans: 1, exp: 'Trial Balance checks mathematical equality and acts as a one-page bridge to Financial Statements.' },
      { q: 'Where do Sundry Debtors and Sundry Creditors appear in a Trial Balance?', opts: ['Both in Debit', 'Debtors in Debit; Creditors in Credit', 'Debtors in Credit; Creditors in Debit', 'Both in Credit'], ans: 1, exp: 'Debtors are Assets (Debit Balance); Creditors are Liabilities (Credit Balance).' },
      { q: 'Which column do "Sales Return" and "Drawings" take?', opts: ['Credit Column', 'Debit Column', 'Both columns', 'Excluded'], ans: 1, exp: 'Sales Return reduces Sales Credit, and Drawings reduce Capital Credit — both are Debits.' },
      { q: 'Which error CANNOT be caught just by checking if Trial Balance columns match?', opts: ['Adding the Debit column wrong', 'Omitting Credit posting of a ₹5,000 bill', 'Debiting Purchases A/c instead of Furniture A/c for a ₹25,000 shop desk (both are Debits!)', 'Typing ₹5,400 on Dr and ₹4,500 on Cr'], ans: 2, exp: 'Wrong category within the same Debit side (Error of Principle) leaves column totals equal.' },
      { q: 'Given: Cash ₹40k, Purchases ₹70k, Rent ₹10k, Capital ₹80k, Sales ₹40k. What do both Trial Balance columns total?', opts: ['₹80,000', '₹1,20,000', '₹2,40,000', '₹1,10,000'], ans: 1, exp: 'Dr (40k + 70k + 10k = ₹1,20,000) == Cr (80k + 40k = ₹1,20,000).' }
    ]
  },
  {
    id: 'bt_t9',
    topicNumber: 9,
    title: 'Financial Statements',
    readTime: '6 min • What is What',
    oneLineSummary: 'Financial Statements tell the whole annual story: Trading A/c (Gross Profit), Profit & Loss A/c (Net Profit), Balance Sheet (Assets = Liabilities + Capital), and Cash Flow!',
    whatIsWhat: [
      {
        term: '1. Trading Account (Gross Profit)',
        meaning: 'Compares Opening Stock + Net Purchases + Direct Expenses (Freight Inward) against Net Sales + Closing Stock to compute Gross Profit.',
        example: 'Net Sales ₹4,40,000 − Cost of Goods Sold ₹2,80,000 = ₹1,60,000 Gross Profit.'
      },
      {
        term: '2. Profit & Loss Account (Net Profit)',
        meaning: 'Starts with Gross Profit + Indirect Incomes (Service Fees, Commission), subtracts Indirect Expenses (Rent, Salaries, EB, Depreciation, Loan Interest) = Net Profit!',
        example: 'Gross Profit ₹1,60k + ₹32k Service/Disc − ₹1,12k Expenses = ₹80,000 Net Profit (added to Capital!).'
      },
      {
        term: '3. Balance Sheet ("As on 31st March")',
        meaning: 'Snapshot statement showing Liabilities + Closing Capital (Opening + Net Profit − Drawings) on Left == Fixed & Current Assets (incl. Closing Stock) on Right!',
        example: 'Tally Prime shows both Balance Sheet & P&L live right on the Gateway screen.'
      },
      {
        term: '4. Cash Flow Statement',
        meaning: 'Tracks real Cash & Bank movement across Operating (daily shop), Investing (buying fixed assets), and Financing (loans & capital) — ignoring non-cash Depreciation!',
        example: 'Opening Cash + Net Cash Flow = Closing Cash on Balance Sheet.'
      },
      {
        term: '5. Why Profit ≠ Cash!',
        meaning: 'You can earn high P&L Profit yet lack Bank cash if money is tied up in unpaid Credit Sales (Debtors), extra unsold Inventory, or buying Furniture! Always track BOTH.',
        example: 'Taking a ₹2L loan boosts Cash (+₹2L) without adding ₹1 of Profit.'
      }
    ],
    diagram: {
      title: 'How Trial Balance Builds Final Financial Statements',
      type: 'flow',
      steps: [
        { label: '1. Trading A/c', sub: 'Gross Profit = Sales − COGS', color: '#2563eb' },
        { label: '2. Profit & Loss A/c', sub: 'Net Profit = Gross + Fees − Shop Bills', color: '#059669' },
        { label: '3. Balance Sheet', sub: 'Assets == Liabilities + (Capital + Net Profit)', color: '#7c3aed' },
        { label: '4. Cash Flow', sub: 'Real Cash In vs Cash Out', color: '#d97706' }
      ]
    },
    shopStory: 'Think of P&L as a 12-month MOVIE ("For the year ended 31-Mar") showing how hard Alpha Tech worked all year, and the Balance Sheet as a PHOTOGRAPH ("As on 31-Mar") showing exact Cash, Stock, Debtors, and Loans standing on closing night!',
    quickPractice: [
      { q: '1. Does "Shop Rent ₹15,000" go in the Trading Account or Profit & Loss Account?', a: 'Profit & Loss Account (Debit side — Rent is an Indirect Expense).' },
      { q: '2. Alpha Tech sold ₹80,000 laptops on 60-day credit (cost ₹60,000). How much Profit vs Cash today?', a: 'Profit rises +₹20,000 immediately; Cash today = ₹0 until the customer pays!' }
    ],
    quiz: [
      { q: 'Which profit is calculated at the end of the Trading Account?', opts: ['Net Profit', 'Gross Profit (or Gross Loss)', 'Cash Balance', 'GST Credit'], ans: 1, exp: 'The Trading Account calculates Gross Profit from direct buying and selling of stock.' },
      { q: 'Where does Closing Stock (unsold laptops on March 31) appear?', opts: ['Only Cash Book', 'Trading Account Credit side AND Balance Sheet Current Assets', 'P&L Expenses', 'Loan Liability'], ans: 1, exp: 'Closing Stock is credited in Trading A/c and listed as a Current Asset on the Balance Sheet.' },
      { q: 'How do Net Profit and Drawings affect Capital on the Balance Sheet?', opts: ['Both subtracted', 'Net Profit is Added; Drawings are Subtracted', 'Drawings added; Profit subtracted', 'Neither changes Capital'], ans: 1, exp: 'Closing Capital = Opening Capital + Net Profit − Drawings.' },
      { q: 'Does non-cash Depreciation reduce Net Profit AND cost real Bank Cash?', opts: ['Reduces BOTH', 'Reduces Net Profit in P&L, but costs ₹0 physical Cash', 'Only costs Cash', 'Increases Sales'], ans: 1, exp: 'Depreciation lowers accounting Profit on P&L without spending any Cash.' },
      { q: 'Why can a profitable computer shop run low on cash?', opts: ['Its profits are stuck in unpaid Customer Credit (Debtors) or unsold Stock/Furniture purchases', 'Because profits turn negative automatically', 'Because Cash Flow equals Debt', 'Always happens to zero-profit shops'], ans: 0, exp: 'Accrual Profit counts credit sales before cash arrives; extra stock/assets consume cash.' }
    ]
  },
  {
    id: 'bt_t10',
    topicNumber: 10,
    title: 'Basic Business Transactions',
    readTime: '6 min • What is What',
    oneLineSummary: 'Master the 9 daily business transactions at Alpha Tech Computers so every voucher in Tally (F4, F5, F6, F7, F8, F9, Alt+F5, Alt+F6) feels completely natural.',
    whatIsWhat: [
      {
        term: 'Cash vs Credit Sales & Purchases',
        meaning: 'Immediate Cash/UPI/Cheque settles Cash/Bank today; Credit creates a Debtor (Sales) or Creditor (Purchases). Receipts (F6) & Payments (F5) clear those pending party balances later!',
        example: 'Receipt from Vetri School later: Bank Dr | To Vetri School Cr (NEVER Sales again!).'
      },
      {
        term: 'Debtors vs Creditors',
        meaning: 'Sundry Debtors = Customers owing US (Asset, Dr). Sundry Creditors = Suppliers we owe THEM (Liability, Cr). Unrecoverable debtor amount = Bad Debts (Loss).',
        example: 'D = Debtor = Debit/Asset | C = Creditor = Credit/Liability.'
      },
      {
        term: 'Discounts (Trade vs Cash) & Returns',
        meaning: 'Trade Discount is cut straight on bill price (NO ledger entry!). Cash Discount Allowed (Expense Dr) & Received (Gain Cr) ARE recorded. Credit Returns use Debit Note (Purchase) / Credit Note (Sales).',
        example: 'Paid ₹9,700 cash in full settlement of ₹10,000 → Discount Received Cr ₹300.'
      },
      {
        term: 'Bank Transactions & Bounced Cheques',
        meaning: 'Money entering Bank = Dr Bank; Bank Charges deducted = Bank Charges Dr | To Bank Cr. If a deposited customer cheque BOUNCES → Reverse immediately (`Customer Dr | To Bank Cr`)!',
        example: 'Monthly BRS matches Tally Bank Ledger against official Bank Statement.'
      },
      {
        term: 'Loans, Interest & Inventory Basics',
        meaning: 'Taking a Loan is Liability (Cr Loan). Monthly EMI splits into Principal (Dr Loan Liability) + Interest (Dr Expense in P&L). Closing Stock is valued at Cost OR Market Price, WHICHEVER IS LOWER!',
        example: '₹9,500 EMI = ₹7,500 Loan Principal Dr + ₹2,000 Interest Expense Dr | To Bank ₹9,500.'
      }
    ],
    diagram: {
      title: 'Tally Voucher Shortcuts for Every Daily Shop Transaction',
      type: 'table',
      headers: ['Transaction Type', 'Voucher Key', 'Quick Entry Logic'],
      rows: [
        ['Cash / Bank Deposit or ATM Cash Withdrawal', 'F4 Contra', 'Bank Dr / Cash Cr OR Cash Dr / Bank Cr'],
        ['Paying Rent, Salary, Bills, or Supplier Dues', 'F5 Payment', 'Expense or Creditor Dr | To Cash / Bank Cr'],
        ['Receiving Customer Dues or Loan/Capital Money', 'F6 Receipt', 'Cash / Bank Dr | To Debtor / Capital / Loan Cr'],
        ['Non-Cash Adjustments, Depreciation, Bad Debts', 'F7 Journal', 'Depreciation / Bad Debts Dr | To Asset / Debtor Cr'],
        ['Cash or Credit Sales Bills', 'F8 Sales', 'Cash / Bank / Debtor Dr | To Sales (+ Output GST)'],
        ['Cash or Credit Stock Purchase Bills', 'F9 Purchase', 'Purchases (+ Input GST) Dr | To Cash / Bank / Creditor'],
        ['Purchase Return / Sales Return', 'Alt+F5 / Alt+F6', 'Debit Note (Supplier) / Credit Note (Customer)']
      ]
    },
    shopStory: 'Notice how ALL 9 transaction types happen every week at Alpha Tech Computers—selling laptops by UPI (F8), buying distributors’ stock on credit (F9), depositing evening cash in SBI (F4), paying rent (F5), collecting school cheques (F6), returning 1 faulty RAM stick (Alt+F5), and splitting monthly Mudra loan EMI into Principal + Interest!',
    quickPractice: [
      { q: '1. A customer’s ₹8,000 cheque bounced at SBI Bank. What reversal entry do you pass?', a: 'Customer A/c Dr. ₹8,000 | To SBI Bank A/c ₹8,000 (restoring the customer’s pending balance).' },
      { q: '2. On March 31, unsold laptops cost ₹32,000 each, but new market price dropped to ₹28,000. Which value enters Closing Stock?', a: '₹28,000 each (Cost or Market Price, whichever is LOWER).' }
    ],
    quiz: [
      { q: 'When Vetri School pays ₹20,000 via NEFT to settle last month’s credit bill, which account is Credited?', opts: ['Sales A/c again', 'Vetri School A/c (to clear their Debtor balance)', 'Purchases A/c', 'Rent A/c'], ans: 1, exp: 'Credit Sales already recorded Sales last month; today’s F6 Receipt credits Vetri School.' },
      { q: 'Which type of discount is deducted on the bill price WITHOUT opening a discount ledger?', opts: ['Cash Discount Allowed', 'Trade Discount', 'Cash Discount Received', 'Bank Discount'], ans: 1, exp: 'Trade Discounts reduce the invoice value directly and never appear as separate ledgers.' },
      { q: 'In a ₹10,000 Loan EMI (₹8,000 Principal + ₹2,000 Interest), where does the ₹2,000 Interest go?', opts: ['Subtracted from Loan Balance', 'Profit & Loss Debit as Interest Expense', 'Sales Revenue', 'Drawings'], ans: 1, exp: 'Principal reduces the Balance Sheet Loan Liability; Interest is an Expense in P&L.' },
      { q: 'How should Closing Inventory/Stock be valued at year-end?', opts: ['Highest selling MRP', 'Cost Price or Market Price, WHICHEVER IS LOWER', 'Double purchase cost', 'Zero'], ans: 1, exp: 'Accounting Prudence requires valuing Closing Stock at lower of Cost or Net Realizable Market Value.' },
      { q: 'Which Tally Prime keys represent Payment and Receipt vouchers?', opts: ['F8 & F9', 'F5 (Payment) & F6 (Receipt)', 'F4 & F7', 'Alt+F5 & Alt+F6'], ans: 1, exp: 'F5 records Payments out; F6 records Receipts in.' }
    ]
  },
  {
    id: 'bt_t11',
    topicNumber: 11,
    title: 'Introduction to GST',
    readTime: '6 min • What is What',
    oneLineSummary: 'GST is India’s unified indirect tax (0%, 5%, 12%, 18%, 28%): charge CGST+SGST inside your state or IGST across states, track 15-digit GSTIN, and pay only Output GST minus Input Tax Credit!',
    whatIsWhat: [
      {
        term: 'What is GST & Why Introduced?',
        meaning: 'Goods & Services Tax (1 July 2017) replaced 17+ messy taxes (VAT, Excise, Service Tax, CST) to end "tax-on-tax" cascading and border delays. Collected GST belongs to Govt (NOT income!).',
        example: 'Goods use HSN codes (8471 Laptops); Services use SAC codes (9987 PC Repairs).'
      },
      {
        term: 'CGST + SGST vs IGST',
        meaning: 'Same State (Intra-State, e.g. TN → TN) splits 50/50 into CGST + SGST (9% + 9%). Different States (Inter-State, e.g. Karnataka → TN) uses single 18% IGST!',
        example: 'That is why choosing State = Tamil Nadu in Tally Company Setup is critical!'
      },
      {
        term: 'Input GST vs Output GST',
        meaning: 'Input GST = GST paid ON PURCHASES (Debit / Asset Credit). Output GST = GST collected ON SALES (Credit / Liability Payable). All live under Tally Group "Duties & Taxes".',
        example: 'Paid ₹5,400 Input GST buying laptop; collected ₹6,480 Output GST selling it.'
      },
      {
        term: 'GSTIN, Tax Invoice & Rate Slabs',
        meaning: 'GSTIN = 15 characters [2 State Code + 10 PAN + 1 + Z + Checksum]. Regular dealers issue a Tax Invoice (with HSN, Taxable Value & tax split). Tech laptops/repairs sit mainly at 18% GST (Slabs: 0, 5, 12, 18, 28%).',
        example: '33AAACA1234A1Z5 → Starts with "33" = Tamil Nadu!'
      },
      {
        term: 'Input Tax Credit (ITC)',
        meaning: 'Pay Government ONLY the difference: Net GST Payable = Output GST − Eligible Input GST (ITC)! (Requires valid Tax Invoice, business use, & supplier’s GSTR filing).',
        example: '₹6,480 Output − ₹5,400 Input ITC = Pay ONLY ₹1,080 cash to GST portal!'
      }
    ],
    diagram: {
      title: 'CGST + SGST vs IGST & Input Tax Credit Flow',
      type: 'gst_flow',
      baseAmount: '₹40,000 Laptop (18% GST = ₹7,200)',
      intra: {
        title: '🏠 Same State (TN → TN)',
        subtitle: 'Alpha Tech sells in Madurai, TN',
        taxes: ['CGST @ 9%: ₹3,600', 'SGST @ 9%: ₹3,600'],
        totalTax: 'Total Output GST: ₹7,200',
        grandTotal: 'Tax Invoice Total: ₹47,200'
      },
      inter: {
        title: '🚚 Cross-State (KA → TN)',
        subtitle: 'Alpha Tech buys from Bengaluru, KA',
        taxes: ['IGST @ 18%: ₹7,200', 'Zero CGST / SGST'],
        totalTax: 'Claimed as Input Tax Credit (ITC): ₹7,200',
        grandTotal: 'Offsets future Output GST rupee-for-rupee!'
      }
    },
    shopStory: 'With GST & ITC clear, Ramesh’s foundation is 100% complete! When he now steps into Day 1 of Tally Prime, setting up Company GSTIN (`33...`), `Duties & Taxes` ledgers (`Input/Output CGST, SGST, IGST`), and F8/F9 Tax Invoices will feel completely effortless.',
    quickPractice: [
      { q: '1. Alpha Tech (33-TN) buys ₹50,000 monitors from Mumbai (27-MH) at 18% GST. Which GST appears on the purchase bill?', a: '18% IGST = ₹9,000 (Total ₹59,000) — Inter-State supply because 33 ≠ 27!' },
      { q: '2. Month Output GST collected = ₹14,000; Valid Input GST paid = ₹10,500. How much cash GST is payable?', a: '₹14,000 − ₹10,500 = ₹3,500 Net GST Payable!' }
    ],
    quiz: [
      { q: 'Alpha Tech (Tamil Nadu) sells an 18% GST printer to a buyer in Chennai (Tamil Nadu). Which taxes apply?', opts: ['18% IGST', '9% CGST + 9% SGST', '18% CGST + 18% SGST', 'Zero tax'], ans: 1, exp: 'Intra-state supplies split the GST rate 50/50 into CGST and SGST.' },
      { q: 'What do the FIRST TWO digits of a 15-character GSTIN (like "33") tell you?', opts: ['The tax rate', 'The State Code (e.g., 33 = Tamil Nadu)', 'Shop year', 'Invoice count'], ans: 1, exp: 'Digits 1–2 identify the state; digits 3–12 hold the business PAN.' },
      { q: 'How does a registered business calculate Net GST Payable to the government?', opts: ['Output GST + Input GST', 'Output GST Collected − Eligible Input GST Paid (ITC)', 'Sales × 28%', 'Purchase Cost only'], ans: 1, exp: 'Input Tax Credit (ITC) subtracts GST already paid on purchases from Output GST collected on sales.' },
      { q: 'Which GST slab applies to most laptops, desktops, peripherals, and PC repair services?', opts: ['0%', '5%', '18% (9% CGST + 9% SGST)', '28%'], ans: 2, exp: 'Most IT hardware and computer services sit in the 18% GST slab.' },
      { q: 'Why was GST introduced to replace VAT, Excise, CST, and Service Tax?', opts: ['To increase border checkposts', 'To eliminate "Tax-on-Tax" cascading and unify India into one transparent market with seamless ITC', 'To ban printed invoices', 'Only for big factories'], ans: 1, exp: 'GST removed cascading tax-on-tax and enabled unified Input Tax Credit across states and services.' }
    ]
  }
];
