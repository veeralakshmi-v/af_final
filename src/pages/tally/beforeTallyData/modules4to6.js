// Modules 4 to 6 of "Before Tally – Accounting Fundamentals"
// Primary continuous example business: Alpha Tech Computers (Computer Sales & Service Shop in Tamil Nadu, India)

export const MODULES_4_TO_6 = [
  {
    id: 'before_tally_m4',
    moduleNumber: 4,
    title: 'Module 4: Debit and Credit',
    description: 'Remove all confusion around Dr and Cr forever! Understand what Debit and Credit really mean, how they differ, and apply Modern & Traditional rules effortlessly.',
    lessons: [
      {
        id: 'bt_m4_l1',
        lessonNumber: 1,
        title: 'What is Debit (Dr)?',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Debit (abbreviated as Dr) simply refers to an entry recorded on the LEFT side of an accounting ledger or T-account. It represents value received, an increase in assets/expenses, or a decrease in liabilities/capital/income.',
        explanation: [
          'The biggest myth beginners believe is that "Debit means minus" and "Credit means plus"! Forget that myth right now—because in accounting, Debit is actually a PLUS for Cash, Assets, and Expenses!',
          'Why did you see "Debited" SMS alerts from your bank when you spent money? That is because the bank keeps books from THE BANK’S point of view! Your money sitting in SBI is a Liability for SBI (they owe it to you), so when you withdraw ₹2,000, SBI reduces its liability—which is a Debit in the bank’s books!',
          'Inside your OWN business (Alpha Tech Computers): whenever Cash comes in, you buy Stock/Furniture, you pay an Expense (Rent/Salary), or a Customer owes you money—that side is DEBIT (Left side)!'
        ],
        visualWalkthrough: [
          { step: 'Myth Busted', title: 'Debit ≠ Always Subtract', desc: 'In your shop books, Debit INCREASES Assets (Cash, Stock) and Expenses (Rent, Salary).' },
          { step: 'Position', title: 'Always the LEFT Side', desc: 'In any T-shaped account page, Dr is always printed on the top-left corner.' },
          { step: 'Shop Check', title: 'When to Debit?', desc: 'Cash enters drawer (+), Shop buys desk (+), Paid EB bill (+), Customer owes us (+).' }
        ],
        diagram: {
          title: 'Visualizing Debit (Dr) on a T-Account Page',
          type: 't_account',
          accountName: 'Cash Account (In Alpha Tech Computers Books)',
          drItems: [
            { date: '01-Apr', desc: 'To Capital (Owner put ₹5,00,000 IN)', amt: '₹5,00,000' },
            { date: '03-Apr', desc: 'To Sales (Laptop sold for cash IN)', amt: '₹42,000' },
            { date: '05-Apr', desc: 'To Service Income (Repair cash IN)', amt: '₹2,500' }
          ],
          crItems: [
            { date: '04-Apr', desc: 'By Rent (Cash went OUT)', amt: '₹15,000' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Cash Inflow Increases Asset → Debit!',
            scenario: 'Alpha Tech Computers receives ₹3,500 cash for formatting 3 office desktops.',
            breakdown: [
              'Cash is an Asset for the shop.',
              'Cash increased by ₹3,500.',
              'Increase in Asset = DEBIT → Cash A/c Dr ₹3,500.'
            ],
            result: 'Receiving cash IN your shop is a Debit in your Cash Account!'
          },
          {
            title: 'Example 2: Paying Shop Rent Increases Expense → Debit!',
            scenario: 'Ramesh pays ₹15,000 shop rent by cheque.',
            breakdown: [
              'Rent is an Expense.',
              'Rent expense increased for the month.',
              'Increase in Expense = DEBIT → Rent A/c Dr ₹15,000.'
            ],
            result: 'Both Asset increases and Expense increases sit on the Debit (Left) side!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When a customer scans Alpha Tech’s QR code and pays ₹1,200 for a keyboard, Ramesh’s phone buzzes: "Your A/c Credited by ₹1,200." Yet in Tally, Ramesh records "SBI Bank A/c Dr ₹1,200"! Why? Because the bank SMS shows the bank’s ledger (bank owes Ramesh ₹1,200 more), whereas Tally shows Alpha Tech’s ledger (Asset Bank Balance increased = Debit!).',
          takeaway: 'Bank SMS uses the Bank’s perspective; Tally uses YOUR Business perspective where Asset + = Debit.'
        },
        keyPoints: [
          'Dr stands for "Debit" (from Latin "Debere" — what is owed/due).',
          'Debit is ALWAYS written on the Left side of an account.',
          'Debit INCREASES Assets and Expenses.',
          'Debit DECREASES Liabilities, Capital, and Incomes.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Spot Which Accounts Are Debited',
          prompt: 'Identify which account gets Debited (Dr) in these 2 Alpha Tech transactions:',
          questions: [
            { q: '1. Bought a new ₹18,000 office chair for cash.', a: 'Furniture A/c is Debited (Asset Furniture increased / came in).' },
            { q: '2. Paid ₹2,500 for shop Wi-Fi internet bill.', a: 'Internet Expense A/c is Debited (Expense increased).' }
          ]
        },
        quiz: [
          { q: 'Which side of an account page is the Debit (Dr) side?', opts: ['Top side', 'Left side', 'Right side', 'Bottom margin'], ans: 1, exp: 'In accounting everywhere in the world, Debit (Dr) is always the Left side of an account.' },
          { q: 'Does "Debit" always mean subtracting money?', opts: ['Yes, always', 'No — Debit INCREASES Assets and Expenses in business books', 'Only for rent', 'Only on Sundays'], ans: 1, exp: 'Debit increases Assets (like Cash & Stock) and Expenses, while decreasing Liabilities and Capital.' },
          { q: 'When Alpha Tech Computers receives ₹5,000 cash from a customer, Cash A/c is:', opts: ['Credited', 'Debited', 'Ignored', 'Deleted'], ans: 1, exp: 'Cash (an Asset) increased and came in, so Cash A/c is Debited.' },
          { q: 'Why does a Bank SMS say "Your account is Credited" when money arrives, while your own Tally entry Debits Bank A/c?', opts: ['Because the SMS uses the Bank’s books (liability to you rose), while Tally uses your books (your bank asset rose)', 'Because SMS is always wrong', 'Because Tally uses backwards math', 'Because banks only use Nominal accounts'], ans: 0, exp: 'Banks record deposits as Liabilities (Credited when increased); businesses record bank balance as an Asset (Debited when increased).' },
          { q: 'Which two categories ALWAYS increase on the Debit side?', opts: ['Liabilities & Capital', 'Assets & Expenses', 'Incomes & Loans', 'Creditors & Sales'], ans: 1, exp: 'Remember the DEA rule: Drawings, Expenses, and Assets increase with a Debit!' }
        ]
      },
      {
        id: 'bt_m4_l2',
        lessonNumber: 2,
        title: 'What is Credit (Cr)?',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Credit (abbreviated as Cr) is an entry recorded on the RIGHT side of an account. It represents value given out, a decrease in assets/expenses, or an increase in liabilities, capital, and incomes.',
        explanation: [
          'Just as Debit is the Left side, Credit (Cr) is ALWAYS the Right side of every ledger account!',
          'In your business books, when do you Credit an account? Two simple situations: (1) When an Asset leaves the shop (Cash goes out when paying a bill, or Bank balance drops when transferring NEFT), OR (2) When Incomes, Liabilities, or Capital go UP (making a Sale, taking a Bank Loan, owing a Supplier, or owner putting Capital in)!',
          'Think of it like giving & funding: Credit shows the SOURCE of funds (Sales income, Supplier credit, Owner Capital, Loan) OR cash/assets leaving!'
        ],
        visualWalkthrough: [
          { step: 'Position', title: 'Always the RIGHT Side', desc: 'In any T-account or Ledger, Cr sits on the right-hand side.' },
          { step: 'Income & Debt (+)', title: 'Increases Income, Capital & Liabilities', desc: 'Laptop Sales (+), Service Income (+), Bank Loan (+), Supplier Payable (+).' },
          { step: 'Asset Going Out (−)', title: 'Decreases Assets', desc: 'Cash paid out (−) or Bank cheque issued (−) goes on Credit side.' }
        ],
        diagram: {
          title: 'Visualizing Credit (Cr) on a Sales Account Page',
          type: 't_account',
          accountName: 'Sales Account (Revenue — Alpha Tech Computers)',
          drItems: [
            { date: '10-Apr', desc: 'To Sales Return (1 faulty mouse returned)', amt: '₹600' }
          ],
          crItems: [
            { date: '03-Apr', desc: 'By Cash (Laptop sold)', amt: '₹42,000' },
            { date: '06-Apr', desc: 'By Kiran A/c (Monitor sold on credit)', amt: '₹14,000' },
            { date: '08-Apr', desc: 'By SBI Bank (Keyboard via UPI)', amt: '₹1,200' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Earning Sales Income → Credit!',
            scenario: 'Alpha Tech Computers sells a brand-new Dell laptop for ₹48,000 cash.',
            breakdown: [
              'Sales A/c = Income / Revenue.',
              'Income increased by ₹48,000.',
              'Increase in Income = CREDIT → Credit Sales A/c ₹48,000 (while Debit Cash ₹48,000).'
            ],
            result: 'Revenue earned ALWAYS sits on the Credit side!'
          },
          {
            title: 'Example 2: Cash Going Out Decreases Asset → Credit!',
            scenario: 'Alpha Tech Computers pays ₹3,000 cash for shop electricity.',
            breakdown: [
              'Cash is an Asset.',
              'Cash balance dropped by ₹3,000.',
              'Decrease in Asset = CREDIT → Credit Cash A/c ₹3,000 (while Debit Electricity ₹3,000).'
            ],
            result: 'Whenever cash or bank money leaves the shop, Cash/Bank is Credited!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh buys ₹75,000 worth of SSDs from "Metro IT Wholesalers" on 30-day credit. Metro IT Wholesalers gave the goods, so Alpha Tech’s Liability to Metro IT goes UP by ₹75,000. Since Liabilities increase on the Credit side, Metro IT Wholesalers is Credited ₹75,000 in Alpha Tech’s books!',
          takeaway: 'Credit increases Liabilities, Capital, and Incomes—and records Cash/Assets going out.'
        },
        keyPoints: [
          'Cr stands for "Credit" (from Latin "Credere" — to trust/entrust).',
          'Credit is ALWAYS written on the Right side of an account.',
          'Credit INCREASES Liabilities, Capital, and Incomes/Revenue.',
          'Credit DECREASES Assets (like Cash going out) and Expenses.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Spot Which Account is Credited',
          prompt: 'Identify which account gets Credited (Cr) in these Alpha Tech events:',
          questions: [
            { q: '1. Earned ₹1,500 by fixing a customer’s laptop screen.', a: 'Service Income A/c is Credited (Income increased).' },
            { q: '2. Paid ₹10,000 cash to supplier Apex Tech.', a: 'Cash A/c is Credited (Cash Asset decreased / went out).' }
          ]
        },
        quiz: [
          { q: 'Which side of a ledger account is the Credit (Cr) side?', opts: ['Left side', 'Right side', 'Top header', 'Center line'], ans: 1, exp: 'Credit (Cr) is always recorded on the Right side of an account.' },
          { q: 'Credit INCREASES which group of accounts?', opts: ['Assets & Expenses', 'Liabilities, Capital & Incomes', 'Drawings & Cash', 'Rent & Salary'], ans: 1, exp: 'Remember CLIC: Credit increases Liabilities, Incomes, and Capital!' },
          { q: 'When Alpha Tech Computers earns ₹45,000 from selling a computer, Sales A/c is:', opts: ['Debited', 'Credited', 'Set to zero', 'Deleted'], ans: 1, exp: 'Sales is an Income/Revenue, and income increases are always Credited.' },
          { q: 'When cash leaves the shop to pay ₹12,000 shop rent, Cash A/c is:', opts: ['Debited', 'Credited', 'Unchanged', 'Doubled'], ans: 1, exp: 'Cash (Real Asset) is going out / decreasing, so Cash A/c is Credited.' },
          { q: 'Borrowing ₹1,50,000 from Canara Bank creates a Liability. How is the Loan A/c recorded?', opts: ['Debited ₹1,50,000', 'Credited ₹1,50,000', 'Not recorded', 'Marked as Expense'], ans: 1, exp: 'Liabilities increase on the Credit side, so Bank Loan A/c is Credited.' }
        ]
      },
      {
        id: 'bt_m4_l3',
        lessonNumber: 3,
        title: 'Difference Between Debit and Credit',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Debit (Dr) and Credit (Cr) are the two opposite sides of double-entry accounting: Debit sits on the Left (tracking assets/expenses received), while Credit sits on the Right (tracking funds/income/liabilities given), and Total Debits must ALWAYS equal Total Credits.',
        explanation: [
          'Think of Debit and Credit like the two wings of an airplane or the two sides of a coin—you can NEVER have one without the other!',
          'In every business transaction, whatever Rupee amount goes into the Debit column MUST appear equally in the Credit column. If you buy a ₹30,000 printer for cash, Debit = ₹30,000 and Credit = ₹30,000.',
          'The core difference lies in WHAT goes UP and WHAT goes DOWN on each side. Understanding this table prevents 99% of beginner mistakes in Tally.'
        ],
        visualWalkthrough: [
          { step: 'Difference 1', title: 'Left (Dr) vs Right (Cr)', desc: 'Dr is always the left column/side; Cr is always the right column/side.' },
          { step: 'Difference 2', title: 'DEA vs LIC Effect', desc: 'Dr raises Drawings/Expenses/Assets. Cr raises Liabilities/Incomes/Capital.' },
          { step: 'Golden Harmony', title: 'Total Dr = Total Cr Always', desc: 'If ₹50,000 is Debited in an entry, ₹50,000 MUST be Credited.' }
        ],
        diagram: {
          title: 'Debit (Dr) vs Credit (Cr) — Complete Comparison',
          type: 'table',
          headers: ['Comparison Point', 'Debit (Dr)', 'Credit (Cr)'],
          rows: [
            ['Side in Account / T-Format', 'Left Side', 'Right Side'],
            ['In Accounting Voucher Entry', 'Usually listed first ("By / Dr")', 'Listed below with "To / Cr"'],
            ['Assets (Cash, Furniture, Stock)', 'INCREASES (+)', 'DECREASES (−)'],
            ['Expenses (Rent, Salary, EB)', 'INCREASES (+)', 'DECREASES (−)'],
            ['Liabilities (Loans, Creditors)', 'DECREASES (−)', 'INCREASES (+)'],
            ['Capital (Owner’s Investment)', 'DECREASES (−)', 'INCREASES (+)'],
            ['Revenue / Income (Sales, Fees)', 'DECREASES (−)', 'INCREASES (+)']
          ]
        },
        examples: [
          {
            title: 'Example 1: One Transaction Shows Both Sides Equally',
            scenario: 'Alpha Tech Computers pays ₹14,000 salary to technician Ajay via SBI Bank.',
            breakdown: [
              'Debit Side: Salary Expense A/c (Expense increased) → ₹14,000 Dr',
              'Credit Side: SBI Bank A/c (Asset Bank balance decreased) → ₹14,000 Cr',
              'Check Balance: ₹14,000 Dr == ₹14,000 Cr!'
            ],
            result: 'Debit tracks WHERE the money went (Salary cost); Credit tracks WHERE it came from (SBI Bank).'
          },
          {
            title: 'Example 2: Same Cash Account Can Have Both Dr & Cr!',
            scenario: 'At 11 AM, cash ₹2,000 comes in from repair. At 4 PM, cash ₹500 goes out for tea & snacks.',
            breakdown: [
              '11 AM: Cash goes on DEBIT side (+₹2,000).',
              '4 PM: Cash goes on CREDIT side (−₹500).',
              'Net Cash Remaining = ₹2,000 − ₹500 = ₹1,500 Debit Balance!'
            ],
            result: 'Debit and Credit work together inside every account to show the exact running balance.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh first used a paper notebook, he only wrote "+₹5,000 sales" in one single column and often missed whether money came as cash, UPI, or credit. With Debit & Credit, every entry forces both questions: What came IN / what cost happened (Dr)? AND Where did the money come from / what went OUT (Cr)? Errors drop to zero!',
          takeaway: 'Every Rupee Debited MUST have an equal Rupee Credited elsewhere.'
        },
        keyPoints: [
          'Debit = Left Side | Credit = Right Side.',
          'Debit raises Assets, Drawings & Expenses.',
          'Credit raises Liabilities, Incomes & Capital.',
          'For every transaction, Total Debit ₹ ALWAYS equals Total Credit ₹.'
        ],
        practiceExercise: {
          title: 'Practice Activity: True or False?',
          prompt: 'Decide if each statement about Debit and Credit is True or False:',
          questions: [
            { q: '1. In a single transaction, Total Debit can be ₹5,000 while Total Credit is ₹4,500.', a: 'FALSE — Total Debit MUST always equal Total Credit (₹5,000 = ₹5,000).' },
            { q: '2. Credit decreases an Asset account like Cash.', a: 'TRUE — Assets decrease when Credited (e.g., paying cash out).' },
            { q: '3. Debit increases Shop Rent Expense.', a: 'TRUE — Expenses always increase on the Debit side.' }
          ]
        },
        quiz: [
          { q: 'What is ALWAYS true in every double-entry transaction?', opts: ['Debit is greater than Credit', 'Total Debit Amount equals Total Credit Amount', 'Credit is written on the left', 'Only Cash is affected'], ans: 1, exp: 'The fundamental rule of double entry is that Total Debits always equal Total Credits.' },
          { q: 'Which statement correctly contrasts Debit and Credit for Assets?', opts: ['Debit decreases Assets; Credit increases Assets', 'Debit increases Assets; Credit decreases Assets', 'Both increase Assets', 'Neither affects Assets'], ans: 1, exp: 'For Assets (Cash, Stock, Furniture), Debit means + and Credit means −.' },
          { q: 'Which statement correctly contrasts Debit and Credit for Liabilities (like Bank Loan)?', opts: ['Debit increases Liabilities; Credit decreases Liabilities', 'Credit increases Liabilities; Debit decreases Liabilities', 'Both decrease Liabilities', 'Liabilities have no Debit/Credit'], ans: 1, exp: 'Liabilities increase with Credit and decrease when repaid with Debit.' },
          { q: 'In a T-Account, where do you record an increase in Sales Income?', opts: ['Left side (Debit)', 'Right side (Credit)', 'Bottom only', 'Outside the page'], ans: 1, exp: 'Incomes increase on the Right (Credit) side.' },
          { q: 'If you pay ₹8,000 cash for a shop desk, which side does Cash A/c take?', opts: ['Debit side (+)', 'Credit side (−)', 'Neither', 'Both'], ans: 1, exp: 'Cash went out, so Asset Cash decreased → Credit side!' }
        ]
      },
      {
        id: 'bt_m4_l4',
        lessonNumber: 4,
        title: 'Rules of Debit and Credit',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'There are two ways to determine Debit and Credit: the Traditional Approach (3 Golden Rules: Personal, Real, Nominal) and the Modern Approach (5 Accounting Equation Categories: Assets, Liabilities, Capital, Revenue, Expenses).',
        explanation: [
          'Good news: BOTH methods give the EXACT SAME answer! Think of them like using Celsius or Fahrenheit—two ways to check the exact same temperature!',
          'Most beginners love the Modern "DEALER" or "DEA / LIC" memory trick because it connects directly to Module 2 (Assets, Liabilities, Capital, Expenses, Revenue):',
          '👉 **DEA Group (Drawings, Expenses, Assets)**: Increase = DEBIT (+), Decrease = CREDIT (−).',
          '👉 **LIC Group (Liabilities, Income/Revenue, Capital)**: Increase = CREDIT (+), Decrease = DEBIT (−).'
        ],
        visualWalkthrough: [
          { step: 'Group 1: DEA', title: 'Drawings, Expenses, Assets', desc: 'Go UP → DEBIT (Dr) | Go DOWN → CREDIT (Cr).' },
          { step: 'Group 2: LIC', title: 'Liabilities, Incomes, Capital', desc: 'Go UP → CREDIT (Cr) | Go DOWN → DEBIT (Dr).' },
          { step: 'Verify', title: 'Matches Golden Rules 100%!', desc: 'Whether you use Golden Rules or Modern Rules, the Journal Entry is identical.' }
        ],
        diagram: {
          title: 'The Modern Rules Cheat-Sheet (DEA vs LIC)',
          type: 'table',
          headers: ['Account Category', 'Examples in Computer Shop', 'When It Increases (+)', 'When It Decreases (−)'],
          rows: [
            ['Assets (A)', 'Cash, Bank, Furniture, Stock, Debtors', 'DEBIT (Dr)', 'CREDIT (Cr)'],
            ['Expenses (E)', 'Rent, Salary, EB, Purchases', 'DEBIT (Dr)', 'CREDIT (Cr)'],
            ['Drawings (D)', 'Owner personal cash/stock taken', 'DEBIT (Dr)', 'CREDIT (Cr)'],
            ['Liabilities (L)', 'Bank Loan, Creditors, GST Payable', 'CREDIT (Cr)', 'DEBIT (Dr)'],
            ['Incomes / Revenue (I)', 'Sales, Service Fee, Commission', 'CREDIT (Cr)', 'DEBIT (Dr)'],
            ['Capital (C)', 'Owner’s Business Investment', 'CREDIT (Cr)', 'DEBIT (Dr)']
          ]
        },
        examples: [
          {
            title: 'Example 1: Using Modern Rules on a Laptop Sale (₹45,000 Cash)',
            scenario: 'Sold a laptop for ₹45,000 cash.',
            breakdown: [
              'Cash (Asset) went UP → Assets increase = DEBIT ₹45,000.',
              'Sales (Income) went UP → Incomes increase = CREDIT ₹45,000.'
            ],
            result: 'Cash A/c Dr ₹45,000 | To Sales A/c ₹45,000 (Exact match with Golden Rules!)'
          },
          {
            title: 'Example 2: Repaying a Bank Loan (₹20,000 via SBI)',
            scenario: 'Alpha Tech transfers ₹20,000 from SBI Bank to repay part of its Bank Loan.',
            breakdown: [
              'Bank Loan (Liability) went DOWN → Liabilities decrease = DEBIT ₹20,000.',
              'SBI Bank Balance (Asset) went DOWN → Assets decrease = CREDIT ₹20,000.'
            ],
            result: 'Bank Loan A/c Dr ₹20,000 | To SBI Bank A/c ₹20,000'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'One intern prefers Traditional Golden Rules ("Debit what comes in"), while another intern prefers Modern DEA/LIC Rules ("Asset increases = Debit"). Ramesh tests both interns on 10 shop bills—and both get the exact same 10 journal entries! Having both tools makes you unstoppable.',
          takeaway: 'Remember DEA (+ Dr) and LIC (+ Cr)—just two 3-letter words handle every accounting rule!'
        },
        keyPoints: [
          'DEA = Drawings, Expenses, Assets → Increase is Debit, Decrease is Credit.',
          'LIC = Liabilities, Incomes, Capital → Increase is Credit, Decrease is Debit.',
          'Traditional Rules & Modern Rules ALWAYS lead to the same answer.',
          'This exact logic is what Tally Prime uses internally for every Balance Sheet & P&L report.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Apply Modern Rules (DEA vs LIC)',
          prompt: 'Use + or − rules for these 3 Alpha Tech changes:',
          questions: [
            { q: '1. Shop Furniture (Asset) increases by ₹25,000. Debit or Credit?', a: 'DEBIT (Assets are in DEA: Increase = Dr).' },
            { q: '2. Supplier Payable / Creditor (Liability) decreases by ₹15,000 because you paid them. Debit or Credit?', a: 'DEBIT (Liabilities are in LIC: Decrease = Dr).' },
            { q: '3. Service Income increases by ₹4,000. Debit or Credit?', a: 'CREDIT (Incomes are in LIC: Increase = Cr).' }
          ]
        },
        quiz: [
          { q: 'In the Modern Rules shortcut "DEA vs LIC", what does DEA stand for?', opts: ['Debt, Equity, Audit', 'Drawings, Expenses, Assets (Increase = Debit)', 'Discount, Entry, Account', 'Deposit, Earn, Add'], ans: 1, exp: 'DEA = Drawings, Expenses, Assets — all three increase with a Debit.' },
          { q: 'Under Modern Rules, when a Liability (like Bank Loan) DECREASES because you paid it off, you:', opts: ['Debit the Liability', 'Credit the Liability', 'Ignore it', 'Debit Capital'], ans: 0, exp: 'Liabilities increase on Credit and decrease on Debit.' },
          { q: 'Under Modern Rules, an increase in Revenue (Sales) is always:', opts: ['Debited', 'Credited', 'Subtracted', 'Halved'], ans: 1, exp: 'Revenue/Income is in the LIC group: Increase = Credit.' },
          { q: 'Do Traditional Golden Rules and Modern Accounting Rules ever give opposite journal entries?', opts: ['Yes, half the time', 'No, both systems ALWAYS produce the exact same Debit and Credit', 'Only for GST bills', 'Only in Leap Years'], ans: 1, exp: 'Both frameworks describe the exact same double-entry logic from two angles.' },
          { q: 'When Ramesh takes ₹5,000 cash for personal use (Drawings increases), Drawings A/c is:', opts: ['Debited', 'Credited', 'Not recorded', 'Marked as Income'], ans: 0, exp: 'Drawings belong to DEA: an increase in Drawings is Debited (reducing net Capital).' }
        ]
      },
      {
        id: 'bt_m4_l5',
        lessonNumber: 5,
        title: 'Practical Debit and Credit Examples',
        duration: '8 min • Reading, Visual & 5-Q Quiz',
        definition: 'Mastering Debit and Credit means confidently analyzing real multi-type transactions—including bank transfers, credit bills, owner drawings, loans, and expenses—without hesitating.',
        explanation: [
          'Now let’s put everything from Modules 1–4 together on 6 realistic transactions from a typical week at Alpha Tech Computers!',
          'Notice how for each transaction, we identify: (1) Which two accounts change, (2) Whether each goes UP (+) or DOWN (−), and (3) Exact Debit & Credit with Rupee amount.',
          'Practice reading through each line slowly—by the end of this lesson, you will be 100% ready to write formal Journal Entries in Module 5!'
        ],
        visualWalkthrough: [
          { step: 'Checklist 1', title: 'Find Two Accounts', desc: 'Every rupee leaves one account and enters another.' },
          { step: 'Checklist 2', title: 'Check + / − & Type', desc: 'Use Asset/Expense (+Dr) and Liability/Income/Capital (+Cr).' },
          { step: 'Checklist 3', title: 'Verify Equal Totals', desc: 'Confirm Debit ₹ = Credit ₹ before saving.' }
        ],
        diagram: {
          title: 'Alpha Tech Computers — Week 1 Debit & Credit Workbook',
          type: 'table',
          headers: ['Shop Transaction', 'Debited (Dr) & Why', 'Credited (Cr) & Why'],
          rows: [
            ['1. Bought 2 laptops on credit from Lenovo India (₹70,000)', 'Purchases A/c (+Expense/Stock) ₹70,000', 'Lenovo India (+Liability/Giver) ₹70,000'],
            ['2. Sold 1 laptop for ₹42,000 via UPI to SBI Bank', 'SBI Bank A/c (+Asset) ₹42,000', 'Sales A/c (+Income) ₹42,000'],
            ['3. Paid ₹70,000 to Lenovo India via SBI Bank', 'Lenovo India (−Liability) ₹70,000', 'SBI Bank A/c (−Asset) ₹70,000'],
            ['4. Paid ₹1,800 cash for printer ink & stationery', 'Printing & Stationery (+Expense) ₹1,800', 'Cash A/c (−Asset) ₹1,800'],
            ['5. Ramesh withdrew ₹8,000 cash for home festival', 'Drawings A/c (+Drawings) ₹8,000', 'Cash A/c (−Asset) ₹8,000'],
            ['6. Repaired 4 office PCs for Vetri College on credit (₹6,000)', 'Vetri College (+Asset/Debtor) ₹6,000', 'Service Income A/c (+Income) ₹6,000']
          ]
        },
        examples: [
          {
            title: 'Example 1: Credit Service Followed by Payment Later',
            scenario: 'On May 10, Alpha Tech repairs Vetri College’s lab PCs for ₹6,000 on credit. On May 20, Vetri College transfers ₹6,000 to SBI Bank.',
            breakdown: [
              'May 10 (Billing): Vetri College (Debtor Asset +) Dr ₹6,000 | Service Income (Income +) Cr ₹6,000.',
              'May 20 (Receipt): SBI Bank (Asset +) Dr ₹6,000 | Vetri College (Debtor Asset −) Cr ₹6,000.',
              'Notice: Vetri College gets Dr ₹6,000 on May 10 and Cr ₹6,000 on May 20 → Net balance = ₹0!'
            ],
            result: 'Once paid, Vetri College’s balance cleanly cancels out to zero!'
          },
          {
            title: 'Example 2: Withdrawing Cash from Bank for Shop Petty Cash',
            scenario: 'Ramesh withdraws ₹10,000 from SBI Bank ATM to keep in the shop cash drawer for daily expenses.',
            breakdown: [
              'Notice: This is NOT Drawings (money stayed inside the business!).',
              'Shop Cash in Hand (Asset +) → DEBIT Cash A/c ₹10,000.',
              'SBI Bank Balance (Asset −) → CREDIT SBI Bank A/c ₹10,000.'
            ],
            result: 'Moving money from Bank to Shop Drawer is Cash Dr, Bank Cr (called a Contra Entry in Tally!).'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Look at Example 2 above: when Ramesh withdrew ₹10,000 from SBI ATM to put into the shop drawer, initially he worried "Did my shop lose money?" No! His Bank Asset dropped by ₹10,000 (Cr) and his Cash Drawer Asset rose by ₹10,000 (Dr). Meanwhile, if he had spent that ₹10,000 for family shopping instead, it would be Drawings Dr ₹10,000!',
          takeaway: 'Ask WHERE the money went: Shop Cash Box = Cash Dr | Home/Personal = Drawings Dr.'
        },
        keyPoints: [
          'Bank-to-Cash or Cash-to-Bank transfers inside business only move assets (Cash vs Bank).',
          'Credit purchase creates a Creditor (Cr); paying them later Debits that Creditor to zero.',
          'Credit sale/service creates a Debtor (Dr); collecting later Credits that Debtor to zero.',
          'Always verify: Did I put money in for the business or take it for home?'
        ],
        practiceExercise: {
          title: 'Practice Activity: Complete Dr & Cr for 3 Transactions',
          prompt: 'Write the Debit account and Credit account with ₹ amount:',
          questions: [
            { q: '1. Withdrew ₹15,000 from SBI Bank for office cash drawer.', a: 'Dr: Cash A/c ₹15,000 | Cr: SBI Bank A/c ₹15,000.' },
            { q: '2. Paid ₹2,500 cash for shop electricity bill.', a: 'Dr: Electricity Expense A/c ₹2,500 | Cr: Cash A/c ₹2,500.' },
            { q: '3. Received ₹12,000 via UPI from customer Kiran against last week’s bill.', a: 'Dr: Bank A/c ₹12,000 | Cr: Kiran A/c ₹12,000.' }
          ]
        },
        quiz: [
          { q: 'Alpha Tech withdraws ₹5,000 from HDFC Bank to put into the shop cash box. Which is correct?', opts: ['Dr Drawings ₹5,000 | Cr Bank ₹5,000', 'Dr Cash A/c ₹5,000 | Cr HDFC Bank A/c ₹5,000', 'Dr Bank ₹5,000 | Cr Cash ₹5,000', 'Dr Expense ₹5,000 | Cr Bank ₹5,000'], ans: 1, exp: 'Cash in shop increases (Dr Cash) and Bank balance decreases (Cr Bank); this is an internal transfer, not Drawings.' },
          { q: 'If Ramesh takes ₹5,000 from the shop cash box for his personal family dinner, which account is Debited?', opts: ['Shop Rent A/c', 'Drawings A/c', 'Sales A/c', 'Cash A/c'], ans: 1, exp: 'Personal withdrawals by the owner always Debit Drawings A/c (and Credit Cash/Bank).' },
          { q: 'When Alpha Tech buys ₹40,000 of HP printers on credit from "Surya Tech", what happens when Alpha Tech pays Surya Tech 10 days later?', opts: ['Surya Tech is Credited again', 'Surya Tech A/c is Debited ₹40,000 (clearing the liability) and Bank/Cash is Credited', 'Sales is Debited', 'Capital is Credited'], ans: 1, exp: 'Paying a creditor reduces the Liability, so the Creditor account is Debited to zero.' },
          { q: 'Sold ₹3,000 worth of mouse pads for GPay (Bank). What is Debited and Credited?', opts: ['Dr Bank A/c ₹3,000 | Cr Sales A/c ₹3,000', 'Dr Sales A/c ₹3,000 | Cr Bank A/c ₹3,000', 'Dr Cash A/c ₹3,000 | Cr Stock A/c ₹3,000', 'Dr Customer A/c ₹3,000 | Cr Rent ₹3,000'], ans: 0, exp: 'Bank balance rises (Dr Bank) and Revenue Sales rises (Cr Sales).' },
          { q: 'Why do both sides of every accounting entry have equal Rupee values?', opts: ['Just a design preference', 'Because every transaction is a balanced exchange of equal value under Double Entry', 'To increase GST', 'Because calculators only hold equal numbers'], ans: 1, exp: 'Double-entry bookkeeping records both the receiving aspect and giving aspect at the exact same ₹ value.' }
        ]
      }
    ]
  },
  {
    id: 'before_tally_m5',
    moduleNumber: 5,
    title: 'Module 5: Journal Entries',
    description: 'Learn how daily business transactions are recorded in chronological order using proper Journal Entry format, Simple & Compound entries, and Narrations.',
    lessons: [
      {
        id: 'bt_m5_l1',
        lessonNumber: 1,
        title: 'What is a Journal?',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Journal is the primary book of original entry where all business transactions are recorded for the first time in chronological (date-by-date) order with both Debit and Credit aspects.',
        explanation: [
          'The word "Journal" comes from the French word "Jour", meaning "Day" — literally a Daily Diary of the business!',
          'Whenever anything happens at Alpha Tech Computers—a sale, a purchase, rent payment, bank deposit—it is first recorded in the Journal in exact date and time order before being copied to individual Ledger accounts.',
          'The process of writing a transaction into the Journal is called "Journalizing", and each recorded transaction is called a "Journal Entry". In Tally Prime, every Voucher you enter creates a Journal Entry behind the scenes!'
        ],
        visualWalkthrough: [
          { step: 'Step 1', title: 'Transaction Happens', desc: 'A receipt, bill, or invoice is generated at the shop counter.' },
          { step: 'Step 2', title: 'Book of Original Entry', desc: 'Recorded first inside the Journal in exact Date order (01-Apr, 02-Apr, 03-Apr).' },
          { step: 'Step 3', title: 'Complete Dual Record', desc: 'Shows BOTH Debit and Credit together plus a short note (Narration) explaining why.' }
        ],
        diagram: {
          title: 'Where the Journal Fits in Accounting',
          type: 'flow',
          steps: [
            { label: 'Bills & Receipts', sub: 'Invoice / UPI Slip', color: '#64748b' },
            { label: 'Journal Book', sub: 'First Entry by Date (Dr & Cr)', color: '#2563eb' },
            { label: 'Ledger Accounts', sub: 'Sorted by Account Name', color: '#059669' },
            { label: 'Trial Balance & Reports', sub: 'Profit & Balance Sheet', color: '#7c3aed' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Alpha Tech’s Daily Shop Diary vs Journal',
            scenario: 'On April 1, 2026: (a) Ramesh puts ₹5,00,000 into SBI Bank. (b) Pays ₹15,000 shop rent by cheque.',
            breakdown: [
              'Recorded in Date order (01-Apr): Entry 1 first, Entry 2 next.',
              'Unlike rough notes, the Journal cleanly lists the Debited account, Credited account, exact ₹, and reason.'
            ],
            result: 'Anyone reading the Journal can trace every rupee of April 1 in 10 seconds!'
          },
          {
            title: 'Example 2: Tally Prime Connection',
            scenario: 'When you press F7 (Journal), F8 (Sales), F9 (Purchase), or F5 (Payment) in Tally Prime, Tally creates a clean Journal Entry inside its Day Book.',
            breakdown: [
              'Paper Accounting: Written in the "Journal" book.',
              'Tally Prime: Displayed inside "Day Book" (Gateway of Tally → Day Book).'
            ],
            result: 'Learning Journal Entries means you already understand 80% of Tally vouchers!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Before learning accounting, Ramesh wrote sales on loose sticky notes that got blown away by the fan! Moving to a chronological Journal means every bill has a permanent home by date, making tax audits and daily closing effortless.',
          takeaway: 'Journal = Book of Prime (Original) Entry arranged strictly by date.'
        },
        keyPoints: [
          'Journal is called the "Book of Original Entry" or "Book of Prime Entry".',
          'Transactions are recorded strictly in date order (chronological order).',
          'Every entry captures BOTH Debit and Credit in one place.',
          'The act of recording in a Journal is called Journalizing.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Journal Basics Check',
          prompt: 'Answer these quick beginner checks:',
          questions: [
            { q: '1. Why is the Journal arranged in chronological (date) order instead of alphabetical order?', a: 'Because transactions occur day by day, making it easy to verify daily cash, invoices, and events in real time.' },
            { q: '2. In Tally Prime, where do all daily journalized vouchers appear together by date?', a: 'In the Day Book!' }
          ]
        },
        quiz: [
          { q: 'Why is the Journal called the "Book of Original Entry"?', opts: ['Because it is printed on expensive paper', 'Because every business transaction is recorded here FIRST before posting to ledgers', 'Because it contains only the original company license', 'Because it ignores credit sales'], ans: 1, exp: 'Transactions are first entered chronologically into the Journal before going to Ledgers.' },
          { q: 'How are transactions ordered inside a Journal?', opts: ['By customer height', 'Chronologically by Date', 'From biggest ₹ to smallest ₹', 'Alphabetically by item name'], ans: 1, exp: 'Journal comes from "Jour" (day) — entries are recorded strictly in date order.' },
          { q: 'What is the process of recording a transaction in a Journal called?', opts: ['Auditing', 'Journalizing', 'Depreciating', 'Invoicing'], ans: 1, exp: 'Recording an entry in the Journal is called Journalizing.' },
          { q: 'Does a single Journal Entry show both Debit and Credit aspects?', opts: ['Yes, both Dr and Cr appear together with equal ₹ amounts', 'No, only Debit appears', 'No, only Credit appears', 'Only at year-end'], ans: 0, exp: 'A complete Journal Entry always shows both the Debited and Credited accounts in one block.' },
          { q: 'What is the Tally Prime equivalent report of a chronological Journal listing?', opts: ['Day Book', 'Stock Aging', 'GST Portal', 'Payroll Slip'], ans: 0, exp: 'Tally’s Day Book lists all daily recorded vouchers chronologically.' }
        ]
      },
      {
        id: 'bt_m5_l2',
        lessonNumber: 2,
        title: 'Journal Entry Format',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'The standard Journal Entry format has 5 vertical columns: Date, Particulars (Account names + Narration), Ledger Folio (L.F.), Debit Amount (₹), and Credit Amount (₹).',
        explanation: [
          'Just like a ruled school register has neat columns, a Journal uses a 5-column layout so nothing ever looks messy:',
          '1. Date: Year, Month, and Day of the transaction.\n2. Particulars: First line shows the Debited account ending with "Dr." On the second line, indented slightly to the right, write "To [Credited Account]". Below that in brackets `( ... )` write the Narration (short reason).\n3. L.F. (Ledger Folio): Page number of the Ledger book where the entry was copied (Tally fills this automatically!).\n4. Debit (₹): Amount aligned on the first line.\n5. Credit (₹): Matching amount aligned on the second line.',
          'Look closely at how clean and readable this format is in the visual table below!'
        ],
        visualWalkthrough: [
          { step: 'Line 1 (Debit)', title: 'Cash A/c  ... Dr.', desc: 'Write Debited account flush left with "Dr." and put ₹ in Debit column.' },
          { step: 'Line 2 (Credit)', title: '    To Sales A/c', desc: 'Indent slightly, start with "To", put same ₹ in Credit column.' },
          { step: 'Line 3 (Narration)', title: '(Being laptop sold for cash)', desc: 'Short explanation inside brackets starting with "Being...".' }
        ],
        diagram: {
          title: 'Standard 5-Column Journal Entry Format (Alpha Tech Computers)',
          type: 'journal',
          entries: [
            {
              date: '01-Apr-2026',
              drLines: [{ account: 'Cash A/c  Dr.', lf: '1', amount: '₹5,00,000' }],
              crLines: [{ account: 'To Capital A/c', lf: '2', amount: '₹5,00,000' }],
              narration: '(Being business started by Ramesh with ₹5,00,000 cash)'
            },
            {
              date: '02-Apr-2026',
              drLines: [{ account: 'Shop Rent A/c  Dr.', lf: '8', amount: '₹15,000' }],
              crLines: [{ account: 'To Cash A/c', lf: '1', amount: '₹15,000' }],
              narration: '(Being April shop rent paid in cash)'
            }
          ]
        },
        examples: [
          {
            title: 'Example 1: Formatting a Keyboard Cash Sale (₹850)',
            scenario: 'On April 5, Alpha Tech sells a Logitech keyboard for ₹850 cash.',
            breakdown: [
              'Date: 05-Apr-2026',
              'Line 1 (Dr): Cash A/c Dr. | Debit Col: ₹850',
              'Line 2 (Cr):     To Sales A/c | Credit Col: ₹850',
              'Line 3: (Being keyboard sold for cash vide Bill #104)'
            ],
            result: 'Notice how Debit amount sits ONLY in Debit column, and Credit amount sits ONLY in Credit column!'
          },
          {
            title: 'Example 2: What is the "L.F." Column?',
            scenario: 'Students always ask what "L.F." stands for in Journal books.',
            breakdown: [
              'L.F. = Ledger Folio (page number in the big Ledger register).',
              'If Cash A/c is on page 1 of your Ledger register, you write "1" in L.F. for instant lookup.',
              'In Tally Prime, software links ledgers digitally—no page numbers needed!'
            ],
            result: 'L.F. is simply a cross-reference page index connecting Journal and Ledger.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh opens an official GST invoice audit or hands records to his Chartered Accountant, structured Journal columns immediately prove professionalism. Even better—if you understand the 5-column layout, Tally’s "Double Entry Mode" (F12 → Use Cr/Dr instead of To/By) displays the exact same structure on screen!',
          takeaway: 'Top line = Debit ("Dr"), Second indented line = Credit ("To"), Brackets = Narration.'
        },
        keyPoints: [
          'Five columns: Date | Particulars | L.F. | Debit (₹) | Credit (₹).',
          'Debit account always appears BEFORE Credit account in Journal format.',
          '"To" is traditionally prefixed before the Credited account.',
          'Never put both numbers in the same Debit/Credit column on one line!'
        ],
        practiceExercise: {
          title: 'Practice Activity: Spot Formatting Mistakes',
          prompt: 'Find what is wrong in this messy Journal Entry: "To Cash A/c ₹1,200 | Repair Expense ₹1,200 (wrote on Debit line for both)".',
          questions: [
            { q: 'Fix the entry properly:', a: 'Date: Today | Line 1: Repair Expense A/c Dr. ₹1,200 (in Debit col) | Line 2: To Cash A/c ₹1,200 (in Credit col) | (Being repair expense paid in cash).' }
          ]
        },
        quiz: [
          { q: 'How many standard columns are in a traditional Journal?', opts: ['2 columns', '3 columns', '5 columns (Date, Particulars, L.F., Debit ₹, Credit ₹)', '10 columns'], ans: 2, exp: 'A standard Journal has 5 columns: Date, Particulars, L.F., Debit Amount, and Credit Amount.' },
          { q: 'What does "L.F." stand for in a Journal?', opts: ['Last Figure', 'Ledger Folio (page number in the Ledger)', 'Late Fee', 'Local Fund'], ans: 1, exp: 'L.F. means Ledger Folio—recording the page number where that account appears in the Ledger.' },
          { q: 'Which account is written FIRST in a Journal Entry?', opts: ['The Credited account', 'The Debited account (ending with "Dr.")', 'Whichever is smaller', 'Capital always'], ans: 1, exp: 'In standard Journal format, the Debit line always appears first, followed by the indented "To [Credit]" line.' },
          { q: 'What word traditionally begins the Credit line in Particulars?', opts: ['"From"', '"To"', '"By"', '"For"'], ans: 1, exp: 'In traditional Journal Entries, the credited line starts indented with "To [Account Name]".' },
          { q: 'Where is the short explanation "(Being cash paid for rent)" written?', opts: ['In the L.F. column', 'Inside the Particulars column right under the Credit line (called Narration)', 'On the back of the book', 'In the Credit ₹ column'], ans: 1, exp: 'Narration appears in parentheses inside Particulars right below the Credit line.' }
        ]
      },
      {
        id: 'bt_m5_l3',
        lessonNumber: 3,
        title: 'How to Identify Debit and Credit',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'To identify Debit and Credit in any transaction without errors, use a systematic 4-step method: (1) Read the event carefully, (2) Pick the two accounts affected, (3) Identify their types/direction (+/-), and (4) Apply Golden or Modern Rules.',
        explanation: [
          'The #1 hurdle beginners face is reading a sentence like "Purchased laptop from Dell Traders for ₹38,000 by cheque" and freezing up: "Wait... which account is Dr and which is Cr?!"',
          'Never guess! Follow our 4-Step Identification Detective Method every single time:',
          '🔍 Step 1: Identify CASH/BANK vs CREDIT (Look for words like "Cash", "Cheque/UPI/Bank", OR a Person’s name with NO payment word = Credit!).\n🔍 Step 2: Name the exact 2 Accounts.\n🔍 Step 3: Classify each (Asset/Expense vs Liability/Income/Capital OR Personal/Real/Nominal).\n🔍 Step 4: Match the rule → Write Dr first, Cr second!'
        ],
        visualWalkthrough: [
          { step: 'Clue 1: Payment Mode', title: 'Cash vs Cheque/UPI vs Person Name', desc: '"Sold to Rahul for CASH" → Cash Sale (ignore Rahul!). "Sold to Rahul" (no cash mentioned) → Credit Sale (use Rahul A/c!).' },
          { step: 'Clue 2: Goods vs Asset', title: 'Stock for Resale vs Shop Equipment', desc: 'Laptop bought TO RESELL = Purchases A/c. Table bought TO USE = Furniture A/c!' },
          { step: 'Clue 3: Apply DEA / LIC', title: 'Lock Dr & Cr Confidently', desc: 'Verify Debit ₹ = Credit ₹.' }
        ],
        diagram: {
          title: 'Cash vs Credit Clue Decoder (Don’t Fall Into This Trap!)',
          type: 'table',
          headers: ['Sentence in Exam / Real Life', 'Cash or Credit?', 'Accounts Used'],
          rows: [
            ['Sold mouse to Ravi for ₹600', 'CREDIT (Person named, no cash word)', 'Ravi A/c (Dr) & Sales A/c (Cr)'],
            ['Sold mouse to Ravi for ₹600 CASH', 'CASH ("Cash" overrides person name)', 'Cash A/c (Dr) & Sales A/c (Cr)'],
            ['Sold mouse for ₹600 via GPay/Cheque', 'BANK (Digital/Cheque = Bank A/c)', 'Bank A/c (Dr) & Sales A/c (Cr)'],
            ['Bought 5 laptops for resale (₹1,50,000)', 'STOCK / RESALE (Use Purchases)', 'Purchases A/c (Dr) & Cash/Creditor (Cr)'],
            ['Bought 1 display rack for shop (₹15,000)', 'FIXED ASSET (Not for resale!)', 'Furniture A/c (Dr) & Cash/Bank (Cr)']
          ]
        },
        examples: [
          {
            title: 'Example 1: The Famous "Name + Cash" Trap',
            scenario: '"Sold a printer to Dr. Suresh for ₹14,000 cash." Beginners often Debit Suresh by mistake!',
            breakdown: [
              'Clue Check: The word "cash" IS mentioned! Dr. Suresh paid on the spot—he owes us ₹0.',
              'So DO NOT open a Suresh A/c! Use Cash A/c and Sales A/c.',
              'Cash came in (Asset +) = Dr ₹14,000 | Sales earned (Income +) = Cr ₹14,000.'
            ],
            result: 'Cash A/c Dr ₹14,000 | To Sales A/c ₹14,000'
          },
          {
            title: 'Example 2: Purchase of Shop AC vs Purchase of Laptops to Resell',
            scenario: 'Ramesh buys: (A) ₹32,000 AC for the shop via Bank, and (B) ₹90,000 HP laptops to sell to customers on credit from Redington.',
            breakdown: [
              '(A) AC is NOT for resale → Fixed Asset → Air Conditioner A/c Dr ₹32,000 | To Bank A/c ₹32,000.',
              '(B) Laptops ARE for resale → Trading goods → Purchases A/c Dr ₹90,000 | To Redington A/c ₹90,000.'
            ],
            result: 'Use "Purchases" ONLY for goods meant for resale; use the Asset’s own name for shop equipment!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh trained his nephew to enter shop vouchers, the nephew entered "Salary to Rajesh: Rajesh A/c Dr, Cash Cr"! Why was that wrong? Because Rajesh was paid for his work—Salary is an EXPENSE! You never debit an employee’s personal name for monthly salary—you Debit "Salary A/c" (Nominal Expense)! Remember this classic clue: for expenses paid (Rent to Landlord, Salary to Staff), ALWAYS use the Expense name ("Rent A/c", "Salary A/c"), NOT the landlord’s or staff’s name!',
          takeaway: 'For Expenses paid right away (Rent, Salary, EB), Debit the Expense Name—never the person’s name!'
        },
        keyPoints: [
          'If "Cash" or "Cheque/UPI" is stated alongside a customer/supplier name → Record Cash/Bank, NOT the person’s name!',
          'If ONLY a person/company name is stated (no cash/bank word) → It is a Credit transaction (use their name).',
          'Paid expenses (e.g., "Paid ₹15,000 rent to landlord Murugan") → Debit Rent A/c, NOT Murugan A/c!',
          'Bought goods to resell = Purchases A/c; Bought furniture/tools to use = Asset’s name.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Beat the 3 Common Beginner Traps',
          prompt: 'Pick the exact Debit & Credit accounts for these tricky shop transactions:',
          questions: [
            { q: '1. Paid ₹12,000 salary to technician Vikram in cash.', a: 'Salary A/c Dr ₹12,000 | To Cash A/c ₹12,000 (Never Debit Vikram A/c for salary!).' },
            { q: '2. Purchased keyboards from Logitech Agency for ₹18,000 cash.', a: 'Purchases A/c Dr ₹18,000 | To Cash A/c ₹18,000 ("cash" is stated, so ignore Logitech Agency!).' },
            { q: '3. Sold a monitor to Kaveri Hospital for ₹11,000.', a: 'Kaveri Hospital A/c Dr ₹11,000 | To Sales A/c ₹11,000 (No payment word → Credit Sale!).' }
          ]
        },
        quiz: [
          { q: '"Sold 2 laptops to Metro College for ₹80,000 cash." Which account is Debited?', opts: ['Metro College A/c', 'Cash A/c', 'Sales A/c', 'Purchases A/c'], ans: 1, exp: 'Because "cash" is explicitly mentioned, Cash came in immediately → Debit Cash A/c.' },
          { q: '"Paid ₹18,000 shop rent to landlord Selvam by cheque." Which account is Debited?', opts: ['Selvam A/c', 'Rent A/c (Expense)', 'Bank A/c', 'Capital A/c'], ans: 1, exp: 'Expenses paid are always recorded under the Expense account (Rent A/c), never the landlord’s personal name.' },
          { q: '"Bought 10 printers from Canon Distributors for ₹1,10,000." (No cash/bank word given). What type of transaction is this?', opts: ['Cash Purchase', 'Credit Purchase (Credit Canon Distributors)', 'Asset Sale', 'Drawings'], ans: 1, exp: 'When a supplier name is stated without cash/bank payment words, it is a Credit Purchase.' },
          { q: 'Alpha Tech buys a ₹40,000 shop reception counter for cash. Which account is Debited?', opts: ['Purchases A/c', 'Furniture A/c', 'Rent A/c', 'Cash A/c'], ans: 1, exp: 'A reception counter is kept for shop use (not resold), so Debit Furniture A/c!' },
          { q: '"Received ₹5,000 from customer Arun via GPay." What is Credited?', opts: ['Bank A/c', 'Arun A/c', 'Sales A/c', 'Cash A/c'], ans: 1, exp: 'Bank balance increased (Dr Bank), and Arun gave the money against his credit balance (Cr Arun).' }
        ]
      },
      {
        id: 'bt_m5_l4',
        lessonNumber: 4,
        title: 'Simple Journal Entries',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Simple Journal Entry is a journal entry in which ONLY TWO accounts are affected—exactly one account is Debited and exactly one account is Credited for the same Rupee amount.',
        explanation: [
          'Nearly 80% of daily shop entries in Tally are Simple Journal Entries! One Debit, One Credit—clean, quick, and direct.',
          'Think of it as a 1-to-1 exchange: Rent goes up (1 Dr), Cash goes down (1 Cr). Or Cash goes up (1 Dr), Sales goes up (1 Cr).',
          'Mastering Simple Journal Entries first gives you the speed and confidence to handle multi-line Compound Journal Entries next.'
        ],
        visualWalkthrough: [
          { step: 'Structure', title: '1 Debit Account + 1 Credit Account', desc: 'Exact 1-to-1 Rupee balance between the two lines.' },
          { step: 'Read', title: 'Identify Incoming & Outgoing Value', desc: 'E.g., Stationery bought ₹700 → Stationery (Dr) & Cash (Cr).' },
          { step: 'Format', title: 'Date + Dr + To Cr + Narration', desc: 'Keep amounts aligned properly in Debit & Credit columns.' }
        ],
        diagram: {
          title: '4 Everyday Simple Journal Entries at Alpha Tech Computers',
          type: 'journal',
          entries: [
            {
              date: '05-Apr-2026',
              drLines: [{ account: 'Purchases A/c  Dr.', lf: '3', amount: '₹45,000' }],
              crLines: [{ account: 'To Apex IT Suppliers A/c', lf: '9', amount: '₹45,000' }],
              narration: '(Being 50 SSD drives purchased on credit vide Inv #AT-12)'
            },
            {
              date: '06-Apr-2026',
              drLines: [{ account: 'SBI Bank A/c  Dr.', lf: '4', amount: '₹1,800' }],
              crLines: [{ account: 'To Service Income A/c', lf: '11', amount: '₹1,800' }],
              narration: '(Being laptop OS & antivirus service charge received via UPI)'
            },
            {
              date: '07-Apr-2026',
              drLines: [{ account: 'Electricity Expense A/c  Dr.', lf: '12', amount: '₹2,600' }],
              crLines: [{ account: 'To Cash A/c', lf: '1', amount: '₹2,600' }],
              narration: '(Being shop TNEB electricity bill paid in cash)'
            },
            {
              date: '08-Apr-2026',
              drLines: [{ account: 'Drawings A/c  Dr.', lf: '5', amount: '₹5,000' }],
              crLines: [{ account: 'To SBI Bank A/c', lf: '4', amount: '₹5,000' }],
              narration: '(Being cash withdrawn from bank by Ramesh for personal home use)'
            }
          ]
        },
        examples: [
          {
            title: 'Example 1: Cash Sale of Laptop Accessories',
            scenario: 'On April 10, Alpha Tech sells a laptop cooling pad and bag combo for ₹1,950 cash.',
            breakdown: [
              'Debit: Cash A/c ₹1,950 (Cash came in)',
              'Credit: Sales A/c ₹1,950 (Revenue earned)',
              'Accounts affected: 2 (Cash & Sales) → Simple Journal Entry!'
            ],
            result: 'Cash A/c Dr ₹1,950 / To Sales A/c ₹1,950'
          },
          {
            title: 'Example 2: Buying Shop Furniture on Credit',
            scenario: 'Alpha Tech buys 3 customer waiting chairs from "Madurai Furnitures" on credit for ₹9,000.',
            breakdown: [
              'Debit: Furniture A/c ₹9,000 (Fixed Asset increased)',
              'Credit: Madurai Furnitures A/c ₹9,000 (Creditor liability increased)',
              'Accounts affected: 2 (Furniture & Madurai Furnitures) → Simple Journal Entry!'
            ],
            result: 'Furniture A/c Dr ₹9,000 / To Madurai Furnitures A/c ₹9,000'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'During a quiet afternoon, Ramesh records 6 simple transactions: selling a mouse for cash, paying the courier ₹150, depositing ₹20,000 in SBI, paying his broadband bill ₹999, collecting ₹3,500 credit payment from a student, and buying ₹12,000 of cables on credit. Every single one needs just 1 Debit and 1 Credit line!',
          takeaway: 'Most routine shop transactions are Simple Journal Entries (1 Debit + 1 Credit).'
        },
        keyPoints: [
          'Simple Journal Entry affects ONLY 2 accounts total (1 Dr, 1 Cr).',
          'Both lines always carry the exact same Rupee number.',
          'Ideal for single bills, single expense payments, and basic deposits.',
          'Always follow the standard Dr → To Cr → (Being...) sequence.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Write 2 Simple Journal Entries',
          prompt: 'Draft Simple Journal Entries for these Alpha Tech events:',
          questions: [
            { q: '1. April 12: Received ₹4,000 commission via SBI Bank.', a: 'SBI Bank A/c Dr. ₹4,000 | To Commission Received A/c ₹4,000 (Being commission received via bank).' },
            { q: '2. April 13: Paid ₹1,200 cash for courier delivery charges.', a: 'Courier Expense A/c Dr. ₹1,200 | To Cash A/c ₹1,200 (Being courier charges paid in cash).' }
          ]
        },
        quiz: [
          { q: 'How many accounts are affected in a Simple Journal Entry?', opts: ['One account only', 'Exactly two accounts (1 Debit and 1 Credit)', 'Three or more accounts', 'Ten accounts'], ans: 1, exp: 'A Simple Journal Entry involves exactly one Debited account and one Credited account.' },
          { q: 'Which of the following is a Simple Journal Entry?', opts: ['Rent Dr ₹15,000, Salary Dr ₹20,000, To Cash ₹35,000', 'Cash A/c Dr ₹2,500 | To Service Income A/c ₹2,500', 'Cash Dr ₹10,000, Bank Dr ₹30,000, To Sales ₹40,000', 'Stock Dr ₹10,000, GST Dr ₹1,800, To Bank ₹11,800'], ans: 1, exp: 'Only option B has 1 Debit and 1 Credit.' },
          { q: 'Alpha Tech pays ₹1,500 cash for shop advertisement flyers. What is the Simple Entry?', opts: ['Cash Dr ₹1,500 | To Advertisement ₹1,500', 'Advertisement Expense A/c Dr ₹1,500 | To Cash A/c ₹1,500', 'Sales Dr ₹1,500 | To Cash ₹1,500', 'Capital Dr ₹1,500 | To Cash ₹1,500'], ans: 1, exp: 'Advertisement is an Expense (Dr), and Cash leaves the shop (Cr).' },
          { q: 'In a Simple Journal Entry, can the Debit Rupee amount ever differ from the Credit Rupee amount?', opts: ['Yes, if discounted', 'No — Debit ₹ must ALWAYS equal Credit ₹', 'Yes, on month-end', 'Only for bank transfers'], ans: 1, exp: 'Every double-entry record requires equal Debit and Credit amounts.' },
          { q: 'Depositing ₹25,000 cash into SBI Bank creates which Simple Entry?', opts: ['Cash Dr ₹25,000 | To SBI Bank ₹25,000', 'SBI Bank A/c Dr ₹25,000 | To Cash A/c ₹25,000', 'Capital Dr ₹25,000 | To Cash ₹25,000', 'SBI Bank Dr ₹25,000 | To Sales ₹25,000'], ans: 1, exp: 'SBI Bank receives the deposit (Dr) and Cash leaves the drawer (Cr).' }
        ]
      },
      {
        id: 'bt_m5_l5',
        lessonNumber: 5,
        title: 'Compound Journal Entries',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Compound Journal Entry is a single journal entry that affects THREE or more accounts—having multiple Debits and one Credit, one Debit and multiple Credits, or multiple Debits and multiple Credits—where Total Debit still equals Total Credit.',
        explanation: [
          'Suppose on the 1st of the month, Ramesh pays three shop bills at once from his SBI Bank account: Rent ₹15,000, Staff Salary ₹20,000, and Wi-Fi Bill ₹1,200 (Total paid = ₹36,200).',
          'You COULD write three separate entries—OR you can save time and keep related items together using ONE clean Compound Journal Entry!',
          'Another huge real-life use is Split Payments (a customer pays ₹20,000 Cash + ₹25,000 GPay for one ₹45,000 laptop!) or GST Bills (Purchases ₹10,000 + Input GST ₹1,800 = Supplier ₹11,800!). As long as SUM(Debit) = SUM(Credit), the entry is 100% valid!'
        ],
        visualWalkthrough: [
          { step: 'Pattern A', title: 'Multiple Debits → 1 Credit', desc: 'Rent Dr ₹15,000 + Salary Dr ₹20,000 → To Bank ₹35,000.' },
          { step: 'Pattern B', title: '1 Debit → Multiple Credits', desc: 'Customer pays ₹19,500 Cash + ₹500 Discount Allowed → Wait, that’s Pattern A! Pattern B: Cash Dr ₹5,00,000? Or Capital: Cash Dr + Bank Dr → To Capital (Pattern A). Pattern B: Purchase Dr ₹10,000 → To Cash ₹4,000 + To Creditor ₹6,000!' },
          { step: 'Golden Rule', title: 'Sum of Debits MUST Equal Sum of Credits', desc: 'Always add both columns to make sure they match!' }
        ],
        diagram: {
          title: '2 Real Compound Journal Entries at Alpha Tech Computers',
          type: 'journal',
          entries: [
            {
              date: '01-May-2026',
              drLines: [
                { account: 'Shop Rent A/c  Dr.', lf: '8', amount: '₹15,000' },
                { account: 'Staff Salary A/c  Dr.', lf: '9', amount: '₹20,000' },
                { account: 'Internet Expense A/c  Dr.', lf: '12', amount: '₹1,200' }
              ],
              crLines: [{ account: 'To SBI Bank A/c', lf: '4', amount: '₹36,200' }],
              narration: '(Being May rent, salaries, and Wi-Fi paid via SBI Bank transfers)'
            },
            {
              date: '03-May-2026',
              drLines: [
                { account: 'Cash A/c  Dr.', lf: '1', amount: '₹20,000' },
                { account: 'SBI Bank A/c  Dr.', lf: '4', amount: '₹25,000' }
              ],
              crLines: [{ account: 'To Sales A/c', lf: '6', amount: '₹45,000' }],
              narration: '(Being HP laptop sold for ₹45,000 — ₹20,000 Cash + ₹25,000 UPI)'
            }
          ]
        },
        examples: [
          {
            title: 'Example 1: Customer Pays Half Cash, Half Credit',
            scenario: 'Alpha Tech sells a ₹30,000 Desktop PC to "Star Tuition". Star Tuition pays ₹18,000 via UPI today and promises ₹12,000 next week.',
            breakdown: [
              'SBI Bank A/c (Asset +) Dr. ₹18,000',
              'Star Tuition A/c (Debtor +) Dr. ₹12,000',
              'To Sales A/c (Revenue +) ₹30,000',
              'Check Total: ₹18,000 + ₹12,000 = ₹30,000 Dr == ₹30,000 Cr ✅'
            ],
            result: 'Compound entries handle partial payments cleanly in one single entry!'
          },
          {
            title: 'Example 2: Collecting Cash with Discount Allowed',
            scenario: 'Customer Kiran owes ₹10,000. He pays ₹9,800 cash to settle in full, and Ramesh allows ₹200 discount.',
            breakdown: [
              'Cash A/c (Asset +) Dr. ₹9,800',
              'Discount Allowed A/c (Expense/Loss +) Dr. ₹200',
              'To Kiran A/c (Debtor cleared −) ₹10,000'
            ],
            result: 'Total Debits (₹9,800 + ₹200 = ₹10,000) equal Credit (₹10,000)!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh started Alpha Tech Computers on April 1, he didn’t just bring cash—he brought ₹2,00,000 cash, ₹3,00,000 bank deposit, and ₹50,000 stock of keyboards! Instead of writing three separate capital entries, his accountant entered ONE Compound Opening Entry: Cash Dr ₹2,00,000 + Bank Dr ₹3,00,000 + Stock Dr ₹50,000 → To Capital A/c ₹5,50,000!',
          takeaway: 'Any time 3 or more accounts appear in one event—use a Compound Journal Entry and verify totals match.'
        },
        keyPoints: [
          'Compound Entry = 3 or more accounts in a single journal entry.',
          'Can have 2+ Debits & 1 Credit, 1 Debit & 2+ Credits, or 2+ of both.',
          'Common uses: Split payments (Cash + UPI), Cash Discount settlements, Starting business with multiple assets, GST invoices.',
          'Golden rule still applies: Sum of all Debit amounts = Sum of all Credit amounts.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Build a Compound Journal Entry',
          prompt: 'Write a Compound Journal Entry for Alpha Tech Computers:',
          questions: [
            { q: '1. Bought ₹40,000 worth of monitors from LG Distributors: paid ₹15,000 immediately by SBI Bank and remaining ₹25,000 on credit.', a: 'Purchases A/c Dr. ₹40,000 | To SBI Bank A/c ₹15,000 | To LG Distributors A/c ₹25,000 (Dr ₹40,000 = Cr ₹15,000 + ₹25,000).' }
          ]
        },
        quiz: [
          { q: 'What makes a Journal Entry a "Compound Journal Entry"?', opts: ['It uses two colors of ink', 'It involves three or more accounts (multiple Debits and/or multiple Credits) in a single entry', 'It has zero narration', 'It is written only at year-end'], ans: 1, exp: 'A Compound Journal Entry affects 3 or more accounts within one combined entry.' },
          { q: 'Customer Arun owes ₹5,000, pays ₹4,850 cash, and gets ₹150 discount in full settlement. Which entry is correct?', opts: ['Cash Dr ₹4,850, Discount Allowed Dr ₹150 | To Arun ₹5,000', 'Cash Dr ₹5,000 | To Arun ₹4,850, To Discount ₹150', 'Arun Dr ₹5,000 | To Cash ₹4,850, To Sales ₹150', 'Cash Dr ₹4,850 | To Arun ₹4,850'], ans: 0, exp: 'Cash received (₹4,850) + Discount expense (₹150) are Debited; Arun’s full ₹5,000 debt is Credited.' },
          { q: 'In a Compound Journal Entry with 3 Debits (₹10,000, ₹15,000, ₹5,000) and 1 Credit, what MUST the Credit amount be?', opts: ['₹15,000', '₹30,000', '₹10,000', '₹5,000'], ans: 1, exp: 'Total Debits (10k + 15k + 5k = ₹30,000) must equal Total Credits (₹30,000).' },
          { q: 'Ramesh starts business with Cash ₹1,00,000 and Shop Furniture ₹50,000. What is this entry?', opts: ['Simple Entry', 'Compound Journal Entry (Cash Dr ₹1,00,000, Furniture Dr ₹50,000 | To Capital ₹1,50,000)', 'Contra Entry only', 'Invalid entry'], ans: 1, exp: 'Three accounts (Cash, Furniture, Capital) are affected together → Compound Entry.' },
          { q: 'Can you use Tally Prime’s F7 Journal or F8 Sales to enter Compound GST/split-payment bills?', opts: ['Yes, Tally supports multi-line Debits and Credits seamlessly', 'No, Tally only allows 2 lines', 'Only in Excel', 'Only once a year'], ans: 0, exp: 'Tally vouchers natively support multiple Debit and Credit lines as compound entries.' }
        ]
      },
      {
        id: 'bt_m5_l6',
        lessonNumber: 6,
        title: 'Narration in Journal Entries',
        duration: '5 min • Reading, Visual & 5-Q Quiz',
        definition: 'Narration is a short, clear, one-sentence explanation written inside brackets directly below a Journal Entry (usually starting with "Being...") that describes why the transaction took place and cites any bill or cheque number.',
        explanation: [
          'Imagine looking at a Journal Entry 8 months later: "Repairs & Maintenance A/c Dr. ₹4,500 | To Cash A/c ₹4,500." Without a note, you will wonder: "Wait—what did we repair for ₹4,500? Was it our AC, our delivery bike, or the glass door?"',
          'That is why every proper Journal Entry ends with a **Narration** inside parentheses `(Being ...)`! It provides instant human context for you, your staff, and your tax auditor.',
          'In Tally Prime, every voucher screen has a "Narration:" box right at the bottom before saving (`Ctrl+A`). Writing crisp narrations with Invoice/Cheque numbers turns messy accounts into audit-ready books!'
        ],
        visualWalkthrough: [
          { step: 'Start With "Being..."', title: 'Standard Professional Style', desc: 'Example: (Being April shop rent paid to landlord via Cheque #40219).' },
          { step: 'Include Key Proof', title: 'Add Bill / Invoice / UPI Ref', desc: 'Mention Inv #AT-105 or UPI Ref so you can trace receipts fast.' },
          { step: 'Keep It Short', title: '1 Clear Sentence', desc: 'No long essays—just Who, What, and How Paid!' }
        ],
        diagram: {
          title: 'Weak Narration vs Strong Professional Narration',
          type: 'comparison',
          leftTitle: '❌ Weak / Unhelpful Narrations',
          leftItems: ['"(Paid cash)" — Paid cash for WHAT?', '"(Bill)" — Whose bill? Which number?', '"(Done)" — Tells an auditor nothing!', 'Leaving Tally Narration box completely blank'],
          rightTitle: '✅ Strong Audit-Ready Narrations',
          rightItems: ['"(Being Dell laptops purchased on credit vide Inv #RD-882)"', '"(Being March technician salary paid to Ajay & Vijay via NEFT)"', '"(Being laptop screen repair fee collected via GPay Ref #9104)"', '"(Being cash deposited into SBI Current Account)"']
        },
        examples: [
          {
            title: 'Example 1: Credit Purchase Narration',
            scenario: 'Bought 5 keyboards from Logitech Distributors on credit via Invoice #LD-204 for ₹6,000.',
            breakdown: [
              'Purchases A/c Dr. ₹6,000',
              '    To Logitech Distributors A/c ₹6,000',
              'Narration: (Being 5 keyboards purchased on credit vide Invoice #LD-204)'
            ],
            result: 'Includes quantity, payment terms (credit), and exact invoice number!'
          },
          {
            title: 'Example 2: Bank Cheque Payment Narration',
            scenario: 'Paid ₹15,000 rent by Cheque No. 550211.',
            breakdown: [
              'Shop Rent A/c Dr. ₹15,000',
              '    To SBI Bank A/c ₹15,000',
              'Narration: (Being May month shop rent paid vide Cheque No. 550211)'
            ],
            result: 'Cheque number inside the narration helps immediately during Bank Reconciliation!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'During annual tax filing, Ramesh’s auditor questioned a ₹22,000 "Office Expense" entry from six months earlier. Because Ramesh had typed "(Being 2-year official Tally Prime software license & setup fee paid via UPI #77210)" in Tally’s Narration field, the auditor smiled and passed it immediately—no digging through old paper files needed!',
          takeaway: 'A 10-second Narration in Tally saves hours of stressful searching during audits and bank checks.'
        },
        keyPoints: [
          'Narration is written inside brackets ( ... ) right below each Journal Entry.',
          'Traditionally begins with the word "Being..." (or "For...").',
          'Always include helpful reference details: Invoice No., Cheque No., Month, or UPI Ref.',
          'Never leave Narration blank for unusual, large, or adjustment entries in Tally.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Write Clean Narrations',
          prompt: 'Turn these two facts into crisp accounting Narrations:',
          questions: [
            { q: '1. Sold 1 Asus Laptop for ₹46,000 cash on Bill #AT-41.', a: '(Being 1 Asus Laptop sold for cash vide Bill #AT-41)' },
            { q: '2. Transferred ₹25,000 via NEFT #9981 to Redington India against Inv #RD-50.', a: '(Being part payment made to Redington India via NEFT #9981 against Inv #RD-50)' }
          ]
        },
        quiz: [
          { q: 'What is a "Narration" in a Journal Entry?', opts: ['The grand total at the bottom of the page', 'A brief explanation inside brackets below the entry describing the transaction', 'The name of the bank', 'The GST tax percentage'], ans: 1, exp: 'Narration briefly explains why and how the transaction occurred (e.g., bill or cheque details).' },
          { q: 'Which phrase traditionally begins a Journal Narration?', opts: ['"Therefore..."', '"Being..."', '"Finally..."', '"Total..."'], ans: 1, exp: 'Accountants traditionally begin narrations with "Being..." (e.g., Being rent paid...).' },
          { q: 'Why should you write Invoice Numbers or Cheque Numbers in Tally’s Narration box?', opts: ['To use up keyboard keys', 'To trace the exact bill or bank transaction quickly during reconciliation or audits', 'To increase profit', 'Because Tally crashes without numbers'], ans: 1, exp: 'Including reference numbers makes verification, disputes, and BRS super fast.' },
          { q: 'Which of these is the BEST Narration for a rent payment?', opts: ['"(Rent)"', '"(Cash gone)"', '"(Being April shop rent paid via SBI Cheque #10244)"', '"(Money)"'], ans: 2, exp: 'It clearly mentions the month, purpose, and cheque number.' },
          { q: 'Where does Narration sit inside the standard Journal Entry format?', opts: ['In the L.F. column', 'Inside the Particulars column right below the Credit line', 'In the Debit ₹ column', 'On the cover page'], ans: 1, exp: 'Narration appears directly underneath the "To [Credit Account]" line inside Particulars.' }
        ]
      },
      {
        id: 'bt_m5_l7',
        lessonNumber: 7,
        title: 'Practical Journal Entry Exercises',
        duration: '9 min • Reading, Practice & 5-Q Quiz',
        definition: 'Practical Journal Entry mastery means reading a full sequence of real business events for a month and accurately preparing balanced, properly formatted Simple & Compound Journal Entries with Narrations.',
        explanation: [
          'Now it’s time to wear your Junior Accountant hat! Let’s walk through a realistic 5-day startup week of Alpha Tech Computers from scratch.',
          'Read each transaction carefully, watch out for Cash vs Credit clues, Fixed Assets vs Purchases, and Personal Drawings vs Shop Expenses.',
          'Try solving the practice transactions yourself BEFORE checking the worked solution!'
        ],
        visualWalkthrough: [
          { step: 'Step 1: Read Date', title: 'Keep Events Chronological', desc: 'Start with Day 1 capital, then purchases, sales, and expenses.' },
          { step: 'Step 2: Apply Clues', title: 'Check Person Name vs Cash/Bank', desc: 'Is it paid today or owed for later? Resold item or fixed asset?' },
          { step: 'Step 3: Check Totals', title: 'Verify Total Debits = Total Credits', desc: 'Every completed entry must balance to the rupee.' }
        ],
        diagram: {
          title: 'Alpha Tech Computers — Solved Startup Week Journal Book',
          type: 'journal',
          entries: [
            {
              date: '01-Jun-2026',
              drLines: [{ account: 'Cash A/c  Dr.', lf: '1', amount: '₹1,00,000' }, { account: 'SBI Bank A/c  Dr.', lf: '2', amount: '₹4,00,000' }],
              crLines: [{ account: 'To Ramesh Capital A/c', lf: '3', amount: '₹5,00,000' }],
              narration: '(Being Alpha Tech Computers started with ₹1L cash and ₹4L bank)'
            },
            {
              date: '02-Jun-2026',
              drLines: [{ account: 'Furniture & Fixtures A/c  Dr.', lf: '4', amount: '₹35,000' }],
              crLines: [{ account: 'To SBI Bank A/c', lf: '2', amount: '₹35,000' }],
              narration: '(Being glass display counter purchased via SBI UPI)'
            },
            {
              date: '03-Jun-2026',
              drLines: [{ account: 'Purchases A/c  Dr.', lf: '5', amount: '₹1,20,000' }],
              crLines: [{ account: 'To Redington Distributors A/c', lf: '6', amount: '₹1,20,000' }],
              narration: '(Being 4 laptops bought for resale on 30-day credit)'
            },
            {
              date: '04-Jun-2026',
              drLines: [{ account: 'Cash A/c  Dr.', lf: '1', amount: '₹38,000' }],
              crLines: [{ account: 'To Sales A/c', lf: '7', amount: '₹38,000' }],
              narration: '(Being 1 laptop sold for cash vide Bill #AT-001)'
            },
            {
              date: '05-Jun-2026',
              drLines: [{ account: 'Redington Distributors A/c  Dr.', lf: '6', amount: '₹1,18,000' }],
              crLines: [{ account: 'To SBI Bank A/c', lf: '2', amount: '₹1,18,000' }],
              narration: '(Being part payment paid to Redington via NEFT)'
            }
          ]
        },
        examples: [
          {
            title: 'Example 1: Tracing Redington’s Balance After June 5',
            scenario: 'On June 3, we bought ₹1,20,000 on credit from Redington. On June 5, we paid ₹1,18,000 via Bank.',
            breakdown: [
              'June 3: Redington Credited ₹1,20,000 (we owe ₹1,20,000).',
              'June 5: Redington Debited ₹1,18,000 (debt reduced by ₹1,18,000).',
              'Remaining Balance Owed = ₹1,20,000 − ₹1,18,000 = ₹2,000!'
            ],
            result: 'Journal entries automatically lead straight to exact vendor balances in Ledger!'
          },
          {
            title: 'Example 2: Checking Total Cash in Hand After June 4',
            scenario: 'Started with ₹1,00,000 cash on June 1. Collected ₹38,000 cash sale on June 4.',
            breakdown: [
              'June 1 Cash Debit: ₹1,00,000',
              'June 4 Cash Debit: ₹38,000',
              'Current Cash in Drawer = ₹1,38,000!'
            ],
            result: 'Notice SBI Bank paid for Furniture and Redington, leaving physical cash untouched at ₹1,38,000.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh completes his first week of clean journalizing! Total Debits across the 5 entries = ₹5,00,000 + ₹35,000 + ₹1,20,000 + ₹38,000 + ₹1,18,000 = ₹8,11,000. Total Credits = ₹8,11,000! Even better, Ramesh realizes every single one of those 5 entries matches Tally’s Receipt (F6), Payment (F5), Purchase (F9), and Sales (F8) vouchers.',
          takeaway: 'If your Journal Entries are accurate, entering them in Tally Prime takes seconds.'
        },
        keyPoints: [
          'Double-check Cash vs Bank (UPI/Cheque/NEFT = Bank A/c, never Cash A/c!).',
          'Check resale intent: Laptops to sell = Purchases; Showcase counter = Furniture.',
          'Check total Debit = total Credit on every entry before moving on.',
          'Practice makes Debit/Credit instant second nature!'
        ],
        practiceExercise: {
          title: 'Practice Activity: Your Turn to Journalize 3 Transactions!',
          prompt: 'Write the complete Journal Entries (Dr, To Cr, and Narration) before clicking Reveal Answer:',
          questions: [
            { q: '1. June 6: Sold 2 keyboards to Bright Academy on credit for ₹1,600.', a: 'Bright Academy A/c Dr. ₹1,600 | To Sales A/c ₹1,600 (Being 2 keyboards sold on credit to Bright Academy).' },
            { q: '2. June 7: Paid ₹14,000 technician salary and ₹2,000 electricity bill together via SBI Bank.', a: 'Staff Salary A/c Dr. ₹14,000 + Electricity Expense A/c Dr. ₹2,000 | To SBI Bank A/c ₹16,000 (Being salary & EB paid via SBI Bank).' },
            { q: '3. June 8: Bright Academy paid ₹1,600 via GPay into SBI Bank to clear their June 6 bill.', a: 'SBI Bank A/c Dr. ₹1,600 | To Bright Academy A/c ₹1,600 (Being payment received from Bright Academy via GPay).' }
          ]
        },
        quiz: [
          { q: 'On June 2, Alpha Tech bought a ₹35,000 display counter via UPI. Which account is Debited?', opts: ['Purchases A/c', 'Furniture & Fixtures A/c', 'UPI A/c', 'Sales A/c'], ans: 1, exp: 'A shop display counter is a Fixed Asset (Furniture & Fixtures), not goods for resale.' },
          { q: 'Paid ₹12,000 salary + ₹3,000 rent together in Cash. What is the Credit line?', opts: ['To Rent ₹3,000', 'To Cash A/c ₹15,000', 'To Salary ₹12,000', 'To Bank ₹15,000'], ans: 1, exp: 'Total Cash going out is ₹12,000 + ₹3,000 = ₹15,000, so Cash A/c is Credited ₹15,000.' },
          { q: 'If Alpha Tech received ₹4,000 via PhonePe/GPay for laptop repair, which Asset increases?', opts: ['Physical Cash in Drawer', 'Shop Bank A/c', 'Furniture A/c', 'Creditors'], ans: 1, exp: 'UPI/GPay transfers deposit directly into the business Bank Account.' },
          { q: 'Customer "Raja" bought ₹8,000 UPS on credit, and pays ₹7,800 cash in full settlement next week. What is the ₹200 difference?', opts: ['Discount Allowed A/c (Debit ₹200)', 'Discount Received A/c (Credit ₹200)', 'Extra Profit', 'GST'], ans: 0, exp: 'Allowing ₹200 off to our customer is an expense/loss → Discount Allowed A/c Dr ₹200.' },
          { q: 'What is the total of Debits if June 1–5 Journal Entries have equal Dr and Cr columns summing to ₹8,11,000 on Dr side?', opts: ['₹4,05,500', '₹8,11,000 on Cr side too', '₹16,22,000', 'Cannot know'], ans: 1, exp: 'Since every entry balances Debit = Credit, the total of Credit column must also equal ₹8,11,000.' }
        ]
      }
    ]
  },
  {
    id: 'before_tally_m6',
    moduleNumber: 6,
    title: 'Module 6: Ledger Accounts',
    description: 'See how scattered daily Journal Entries are neatly sorted into dedicated Ledger T-Accounts, balanced at month-end, and used directly inside Tally Prime!',
    lessons: [
      {
        id: 'bt_m6_l1',
        lessonNumber: 1,
        title: 'What is a Ledger?',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Ledger is the principal book of final entry that contains a separate, grouped page ("Account") for every individual person, asset, liability, expense, and income so you can instantly see the net balance of any item.',
        explanation: [
          'The Journal records everything in date order—like a mixed photo gallery showing yesterday’s rent, today’s mouse sale, and tomorrow’s bank deposit all mixed together.',
          'Imagine customer Kiran walks in and asks: "Sir, how much total balance do I owe Alpha Tech Computers today?" Searching through 400 Journal pages by date would take all afternoon!',
          'That’s why we copy each item from the Journal into its own dedicated **Ledger Account** (like a separate folder for Cash, a separate folder for Kiran, a separate folder for Shop Rent). Because all final reports come from here, the Ledger is called the **"King of All Books"**!'
        ],
        visualWalkthrough: [
          { step: 'Problem', title: 'Journal is Mixed by Date', desc: 'Kiran’s purchases and payments are scattered across April, May, and June.' },
          { step: 'Solution', title: 'Ledger Groups by Account', desc: 'All transactions involving Kiran sit together on ONE "Kiran Ledger Page"!' },
          { step: 'Result', title: 'Instant Balance Check', desc: 'See Kiran’s exact pending due (₹12,000) or Cash balance in 2 seconds!' }
        ],
        diagram: {
          title: 'Journal vs Ledger — Why We Need Both',
          type: 'comparison',
          leftTitle: '📓 Journal (Daily Diary)',
          leftItems: ['Grouped by DATE', 'Book of Original (First) Entry', 'Records full transaction story + narration', 'Hard to tell total Cash or Rent at a glance'],
          rightTitle: '📚 Ledger (Sorted Account Folders)',
          rightItems: ['Grouped by ACCOUNT NAME (Cash, Sales, Kiran)', 'Book of Final Entry ("King of Books")', 'Shows running total & closing balance', 'Directly builds Trial Balance & P&L!']
        },
        examples: [
          {
            title: 'Example 1: Checking How Much Rent Was Paid All Year',
            scenario: 'Ramesh paid ₹15,000 rent every month for 12 months. In the Journal, those 12 payments are buried among 1,000 other entries.',
            breakdown: [
              'In the "Shop Rent A/c" Ledger, ALL 12 ₹15,000 lines sit one below another!',
              'Total Rent for the year = 12 × ₹15,000 = ₹1,80,000 instantly!'
            ],
            result: 'Ledger gives instant totals for any single expense, income, customer, or supplier.'
          },
          {
            title: 'Example 2: Tally Prime Ledgers',
            scenario: 'In Tally Prime, "Create Ledger" (Cash, SBI Bank, Sales, Redington, Rent) IS creating these Ledger folders!',
            breakdown: [
              'Every time you save a voucher in Tally, Tally updates the Ledger balances automatically in milliseconds.',
              'Menu check: Gateway of Tally → Display More Reports → Account Books → Ledger!'
            ],
            result: 'Understanding manual Ledgers makes Tally’s Ledger menu 100% transparent!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Customer "Vetri College" buys keyboards in April, monitors in May, pays ₹10,000 in June, and buys a UPS in July. When the Principal calls on August 1 asking for their exact balance, Ramesh clicks "Vetri College Ledger" instead of hunting through 100 daily bills—and reads off the exact ₹8,400 due in 3 seconds flat!',
          takeaway: 'Journal records transactions by DATE; Ledger organizes them by ACCOUNT to reveal balances.'
        },
        keyPoints: [
          'Ledger is called the "Book of Final Entry" or "King of Books".',
          'Every unique account (Cash, Bank, Rent, Sales, Customer X) has its own Ledger page.',
          'Ledger collects all scattered Journal items for that specific account in one place.',
          'Ledgers provide the closing balances needed for the Trial Balance and Financial Statements.'
        ],
        practiceExercise: {
          title: 'Practice Activity: When Do You Check Journal vs Ledger?',
          prompt: 'Pick whether you would open the Journal (Day Book) or a Ledger Account:',
          questions: [
            { q: '1. You want to see everything that happened at the shop yesterday (May 14).', a: 'Journal / Day Book (organized by Date).' },
            { q: '2. You want to know how much money Alpha Tech still owes supplier "Apex Tech" across the whole year.', a: 'Apex Tech’s Ledger Account (organized by Account).' }
          ]
        },
        quiz: [
          { q: 'Which book is famously called the "King of Books" or Book of Final Entry?', opts: ['Cash Receipt Pad', 'Ledger', 'Invoice Book', 'Price List'], ans: 1, exp: 'The Ledger is the principal book of final entry from which all financial statements are prepared.' },
          { q: 'What is the main difference between a Journal and a Ledger?', opts: ['Journal classifies by Account; Ledger records by Date', 'Journal records chronologically by Date; Ledger classifies by Account Name', 'Ledger has no amounts', 'Journal is only for taxes'], ans: 1, exp: 'Journal is chronological (by date); Ledger is analytical (by individual account).' },
          { q: 'Where should you look to find out how much total money customer "Kiran" currently owes Alpha Tech?', opts: ['Kiran’s Ledger Account', 'Shop Rent Ledger', 'Only the electricity meter', 'Purchases Book'], ans: 0, exp: 'Kiran’s Ledger Account shows all his bills, payments, and net unpaid balance.' },
          { q: 'Does Cash have its own Ledger Account?', opts: ['Yes, Cash A/c is one of the most important Ledgers (pre-created in Tally!)', 'No, Cash never uses a Ledger', 'Only on March 31', 'Only for loans'], ans: 0, exp: 'Every account, including Cash, has a Ledger Account (and Tally pre-creates Cash & Profit/Loss!).' },
          { q: 'In Tally Prime, which report screen displays an individual customer or expense Ledger?', opts: ['Account Books → Ledger', 'Inventory → Stock Aging', 'Company Creation', 'Keyboard Shortcuts'], ans: 0, exp: 'Gateway of Tally → Display More Reports → Account Books → Ledger shows any Ledger’s full history.' }
        ]
      },
      {
        id: 'bt_m6_l2',
        lessonNumber: 2,
        title: 'Ledger Account Format',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'A standard Ledger Account uses a classic "T-shape" divided into two identical halves: the LEFT half is the Debit (Dr) side ("To ...") and the RIGHT half is the Credit (Cr) side ("By ..."), each having Date, Particulars, J.F., and Amount (₹) columns.',
        explanation: [
          'Notice how symmetrical a Ledger page looks! Draw a big capital **"T"** down the middle of a page:',
          '• **Top Center**: Write the Account Name (e.g., `Cash Account`), with `Dr.` on the far top-left corner and `Cr.` on the far top-right corner.\n• **Left Half (Debit Side)**: Columns for Date | Particulars (starts with `To ...`) | J.F. (Journal Folio) | Amount (₹).\n• **Right Half (Credit Side)**: Identical columns for Date | Particulars (starts with `By ...`) | J.F. (Journal Folio) | Amount (₹).',
          'Notice the small wording habit: In a Ledger, Debit side entries begin with **"To"**, and Credit side entries begin with **"By"**!'
        ],
        visualWalkthrough: [
          { step: 'Top Header', title: 'Dr.       Account Title       Cr.', desc: 'Always label the ledger name cleanly at center and Dr/Cr at corners.' },
          { step: 'Left Side (Dr)', title: 'Date | To Particulars | J.F. | ₹', desc: 'All Debit entries for this account sit on the left side.' },
          { step: 'Right Side (Cr)', title: 'Date | By Particulars | J.F. | ₹', desc: 'All Credit entries for this account sit on the right side.' }
        ],
        diagram: {
          title: 'Standard 8-Column "T-Shape" Ledger Format',
          type: 'ledger',
          accountName: 'Cash Account (Alpha Tech Computers)',
          drRows: [
            { date: '01-Apr', particulars: 'To Capital A/c', jf: 'J1', amt: '₹1,00,000' },
            { date: '04-Apr', particulars: 'To Sales A/c', jf: 'J1', amt: '₹38,000' }
          ],
          crRows: [
            { date: '05-Apr', particulars: 'By Shop Rent A/c', jf: 'J2', amt: '₹15,000' },
            { date: '06-Apr', particulars: 'By Balance c/d', jf: '-', amt: '₹1,23,000' }
          ],
          totalDr: '₹1,38,000',
          totalCr: '₹1,38,000'
        },
        examples: [
          {
            title: 'Example 1: Understanding "To" and "By" in Ledger',
            scenario: 'In the Cash Account above, why does the left side say "To Capital A/c" and the right side say "By Shop Rent A/c"?',
            breakdown: [
              'Inside Cash Ledger, you NEVER write "Cash" in Particulars—you write the OPPOSITE account that caused Cash to change!',
              'Left (Dr) uses "To [Opposite Account]" → e.g. To Capital A/c.',
              'Right (Cr) uses "By [Opposite Account]" → e.g. By Shop Rent A/c.'
            ],
            result: 'Why did Cash enter? Because of Capital ("To Capital"). Why did Cash leave? Paid for Rent ("By Shop Rent").'
          },
          {
            title: 'Example 2: What is "J.F." in the Ledger?',
            scenario: 'Journal had "L.F." (Ledger Folio). Ledger has "J.F."!',
            breakdown: [
              'J.F. = Journal Folio (page number of the Journal where the original entry came from).',
              'If an entry came from Journal page 2, J.F. says "2" or "J2".'
            ],
            result: 'L.F. points forward to the Ledger; J.F. points back to the Journal!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh opens SBI Bank Ledger in Tally Prime, he sees the exact same split logic: every UPI receipt from customers appears in the Debit column, and every NEFT payment to Lenovo or rent appears in the Credit column—with the net bank balance automatically calculated at the bottom!',
          takeaway: 'Think "T-Shape": Left = Debit ("To"), Right = Credit ("By"), J.F. links back to the Journal.'
        },
        keyPoints: [
          'A Ledger Account has two equal sides shaped like a capital T: Left (Dr) and Right (Cr).',
          'Each side has 4 columns: Date, Particulars, J.F., and Amount (₹) → 8 columns total.',
          'Debit entries inside a Ledger start with "To"; Credit entries start with "By".',
          'J.F. stands for Journal Folio (page number in the Journal).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Check Ledger Format Rules',
          prompt: 'Answer these 2 quick layout checks:',
          questions: [
            { q: '1. You are writing on the Credit (Right) side of SBI Bank Ledger. Should it start with "To" or "By"?', a: '"By" (e.g., By Purchases A/c).' },
            { q: '2. Inside the Shop Rent Ledger, what name do you write in Particulars when rent is paid in cash?', a: 'Write the opposite account: "To Cash A/c" (never write "To Shop Rent" inside Shop Rent Ledger!).' }
          ]
        },
        quiz: [
          { q: 'How many total columns are in a classic T-shaped Ledger Account (both sides combined)?', opts: ['4 columns', '5 columns', '8 columns (4 on Dr side + 4 on Cr side)', '12 columns'], ans: 2, exp: 'Both Debit and Credit sides contain Date, Particulars, J.F., and Amount = 8 columns total.' },
          { q: 'What does "J.F." stand for inside a Ledger Account?', opts: ['Joint Fund', 'Journal Folio (Journal page number)', 'July First', 'Job Form'], ans: 1, exp: 'J.F. points back to the page number of the Journal where the entry originated.' },
          { q: 'On the Debit (Left) side of a Ledger Account, entries traditionally begin with:', opts: ['"By"', '"To"', '"From"', '"Paid"'], ans: 1, exp: 'Ledger Debit entries start with "To [Account]" and Credit entries start with "By [Account]".' },
          { q: 'Inside the "Cash A/c" Ledger, which word should NEVER appear in the Particulars column?', opts: ['"To Sales A/c"', '"By Rent A/c"', '"Cash A/c" (you always write the opposite account!)', '"To Balance b/d"'], ans: 2, exp: 'An account always records the name of the corresponding/opposite account, never its own name.' },
          { q: 'On which side of a Ledger Account does "Cr." sit?', opts: ['Top-Left', 'Top-Right', 'Bottom-Left', 'Center'], ans: 1, exp: 'Dr. sits on the top-left; Cr. sits on the top-right.' }
        ]
      },
      {
        id: 'bt_m6_l3',
        lessonNumber: 3,
        title: 'Posting from Journal to Ledger',
        duration: '8 min • Reading, Visual & 5-Q Quiz',
        definition: 'Posting is the process of transferring Debit and Credit entries from the Journal into their respective individual Ledger Accounts.',
        explanation: [
          'Once you write a Journal Entry, how do you copy it into Ledgers? Follow this super simple 3-step Posting Rule:',
          '1️⃣ For the **DEBITED Account** in the Journal: Open that account’s Ledger, go to its **DEBIT (Left) side**, and write `"To [Credited Account Name]"` with the ₹ amount.\n2️⃣ For the **CREDITED Account** in the Journal: Open that account’s Ledger, go to its **CREDIT (Right) side**, and write `"By [Debited Account Name]"` with the ₹ amount.',
          'Wait—read that again because it is pure gold: **Debit goes to Debit side ("To opposite account"); Credit goes to Credit side ("By opposite account")!**'
        ],
        visualWalkthrough: [
          { step: 'Original Journal', title: 'Rent A/c Dr ₹15,000 | To Cash ₹15,000', desc: 'Rent is Debited; Cash is Credited.' },
          { step: 'Post Line 1', title: 'Open Rent A/c → Go to LEFT (Dr) Side', desc: 'Write: "To Cash A/c | ₹15,000".' },
          { step: 'Post Line 2', title: 'Open Cash A/c → Go to RIGHT (Cr) Side', desc: 'Write: "By Rent A/c | ₹15,000".' }
        ],
        diagram: {
          title: 'How One Journal Entry Splits Into Two Ledgers',
          type: 'flow',
          steps: [
            { label: 'Journal Entry', sub: 'Furniture Dr ₹25,000 | To SBI Bank ₹25,000', color: '#2563eb' },
            { label: '→ Furniture Ledger (Dr Side)', sub: '02-Apr: To SBI Bank A/c | ₹25,000', color: '#059669' },
            { label: '→ SBI Bank Ledger (Cr Side)', sub: '02-Apr: By Furniture A/c | ₹25,000', color: '#7c3aed' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Posting a Cash Sale (₹38,000)',
            scenario: 'Journal Entry: `Cash A/c Dr. ₹38,000 | To Sales A/c ₹38,000`. How do we post it?',
            breakdown: [
              'Cash was Debited → Open Cash A/c → Left (Dr) side → Write "To Sales A/c ₹38,000".',
              'Sales was Credited → Open Sales A/c → Right (Cr) side → Write "By Cash A/c ₹38,000".'
            ],
            result: 'Notice: Cash increases on Left (Dr); Sales income increases on Right (Cr)!'
          },
          {
            title: 'Example 2: Posting a Compound Journal Entry',
            scenario: 'Journal Entry: `Cash A/c Dr. ₹9,800, Discount Allowed Dr. ₹200 | To Kiran A/c ₹10,000`.',
            breakdown: [
              'In Cash A/c (Dr side): Write "To Kiran A/c ₹9,800".',
              'In Discount Allowed A/c (Dr side): Write "To Kiran A/c ₹200".',
              'In Kiran A/c (Cr side): Write "By Cash A/c ₹9,800" AND "By Discount Allowed A/c ₹200" (Total = ₹10,000!).'
            ],
            result: 'Notice how in Kiran’s Ledger, BOTH counterpart debit items total ₹10,000 on the Credit side!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh posts Monday’s 5 Journal entries manually, Cash A/c receives 3 Debit lines (sales & repairs) and 2 Credit lines (stationery & rent), while Sales A/c, Rent A/c, and Stationery A/c each get their matching side. In Tally Prime, the moment you press Ctrl+A on a voucher, Tally executes this exact Posting into all ledgers instantaneously!',
          takeaway: 'Rule of Posting: Debited account gets posted on its LEFT (Dr) side; Credited account gets posted on its RIGHT (Cr) side.'
        },
        keyPoints: [
          'Posting = Copying entries from the Journal into individual Ledger Accounts.',
          'Debited account in Journal → Post to Debit side ("To [other account]").',
          'Credited account in Journal → Post to Credit side ("By [other account]").',
          'In Compound Entries, break counterpart lines carefully so totals stay exact.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Post This Journal Entry',
          prompt: 'Given Journal Entry: `09-Jun: TechZone Suppliers A/c Dr. ₹20,000 | To SBI Bank A/c ₹20,000`. Explain both postings:',
          questions: [
            { q: '1. Where do you post in TechZone Suppliers A/c?', a: 'Left (Debit) side of TechZone Suppliers A/c: "To SBI Bank A/c ₹20,000".' },
            { q: '2. Where do you post in SBI Bank A/c?', a: 'Right (Credit) side of SBI Bank A/c: "By TechZone Suppliers A/c ₹20,000".' }
          ]
        },
        quiz: [
          { q: 'What is "Posting" in accounting?', opts: ['Mailing letters to customers', 'Transferring transactions from the Journal into individual Ledger Accounts', 'Posting ads on Instagram', 'Printing GST stickers'], ans: 1, exp: 'Posting means transferring Debit and Credit lines from Journal entries into their respective Ledger accounts.' },
          { q: 'Journal Entry: `Rent A/c Dr. ₹15,000 | To Cash A/c ₹15,000`. In Cash A/c Ledger, how is this posted?', opts: ['Debit side: To Rent A/c ₹15,000', 'Credit side: By Rent A/c ₹15,000', 'Credit side: By Cash A/c ₹15,000', 'Not posted to Cash A/c'], ans: 1, exp: 'Cash A/c was Credited in the Journal, so post on Cash A/c’s Credit (Right) side as "By Rent A/c".' },
          { q: 'In that same entry (`Rent Dr ₹15,000 | To Cash ₹15,000`), how is it posted in Rent A/c Ledger?', opts: ['Debit side: To Cash A/c ₹15,000', 'Credit side: By Cash A/c ₹15,000', 'Debit side: To Rent A/c ₹15,000', 'Only in Trial Balance'], ans: 0, exp: 'Rent A/c was Debited, so go to Rent A/c’s Debit (Left) side and write "To Cash A/c ₹15,000".' },
          { q: 'If 2 accounts are affected in a Simple Journal Entry, how many Ledger accounts receive a posting?', opts: ['One', 'Two', 'Four', 'Zero'], ans: 1, exp: 'One Debit Ledger and one Credit Ledger—each receives its corresponding posting.' },
          { q: 'Does Tally Prime automate Journal-to-Ledger Posting?', opts: ['No, you must type Ledgers manually twice', 'Yes — saving any Voucher automatically posts to all affected Ledgers immediately', 'Only on Sundays', 'Only for GST bills'], ans: 1, exp: 'Tally Prime performs instant double-entry posting behind the scenes the moment a voucher is saved.' }
        ]
      },
      {
        id: 'bt_m6_l4',
        lessonNumber: 4,
        title: 'Balancing of Ledger Accounts',
        duration: '8 min • Reading, Visual & 5-Q Quiz',
        definition: 'Balancing a Ledger Account means adding up both the Debit side and Credit side at the end of a period, finding the difference between the heavier and lighter sides, and inserting "Balance c/d" (carried down) so both sides match—revealing the net closing balance.',
        explanation: [
          'At month-end (say April 30), Ramesh wants to know: "Okay, ₹1,38,000 Cash came in, and ₹42,000 Cash went out—how much cash MUST be in the drawer right now?"',
          'How do accountants balance a T-Account cleanly in 4 tiny steps?\n1️⃣ Add the Left (Debit) total and Right (Credit) total on rough paper.\n2️⃣ Pick the BIGGER total (say ₹1,38,000) and write that bigger total at the bottom of BOTH sides!\n3️⃣ Find the shortage on the smaller side (`₹1,38,000 − ₹42,000 = ₹96,000`) and write **"By Balance c/d ₹96,000"** (c/d = carried down) on that smaller side so it adds up to ₹1,38,000!\n4️⃣ Carry that balance to May 1 on the **OPPOSITE** (heavier!) side as **"To Balance b/d ₹96,000"** (b/d = brought down)!',
          'Wait — pay close attention to Step 4! Because Debit (₹1,38,000) was heavier than Credit (₹42,000), Cash has a **DEBIT BALANCE of ₹96,000** (`To Balance b/d` on May 1 sits on the Debit side!).'
        ],
        visualWalkthrough: [
          { step: 'Step 1: Add Both Sides', title: 'Dr Total = ₹1,38,000 | Cr Total = ₹42,000', desc: 'Debit side is heavier by ₹96,000!' },
          { step: 'Step 2: Balance c/d', title: 'Write ₹96,000 on Lighter Side', desc: 'On April 30 Cr side, write "By Balance c/d ₹96,000" so both sides total ₹1,38,000.' },
          { step: 'Step 3: Balance b/d', title: 'Open Next Month on Heavier Side', desc: 'On May 1 Dr side, write "To Balance b/d ₹96,000" — a ₹96,000 Debit Balance!' }
        ],
        diagram: {
          title: 'Balancing Cash Account (April 30 → May 1 Opening)',
          type: 'ledger',
          accountName: 'Cash Account — Balancing Example',
          drRows: [
            { date: '01-Apr', particulars: 'To Capital A/c', jf: 'J1', amt: '₹1,00,000' },
            { date: '04-Apr', particulars: 'To Sales A/c', jf: 'J1', amt: '₹38,000' },
            { date: '01-May', particulars: 'To Balance b/d (Next Month Open)', jf: '-', amt: '₹96,000' }
          ],
          crRows: [
            { date: '05-Apr', particulars: 'By Shop Rent A/c', jf: 'J2', amt: '₹15,000' },
            { date: '18-Apr', particulars: 'By Salary A/c', jf: 'J3', amt: '₹27,000' },
            { date: '30-Apr', particulars: 'By Balance c/d (Difference)', jf: '-', amt: '₹96,000' }
          ],
          totalDr: '₹1,38,000 (Apr)',
          totalCr: '₹1,38,000 (Apr)'
        },
        examples: [
          {
            title: 'Example 1: Debit Balance (Cash or Customer Debtor)',
            scenario: 'Customer Vetri College Ledger has ₹40,000 on Debit side (credit sales) and ₹25,000 on Credit side (payments made).',
            breakdown: [
              'Heavier side = Debit (₹40,000). Difference = ₹15,000.',
              'Put "By Balance c/d ₹15,000" on Credit side to make both totals ₹40,000.',
              'Bring down on Next Month Debit side: "To Balance b/d ₹15,000".',
              'Meaning: Vetri College has a Debit Balance → They owe us ₹15,000!'
            ],
            result: 'Debit > Credit = Debit Balance (Asset / Receivable / Expense)!'
          },
          {
            title: 'Example 2: Credit Balance (Supplier Creditor or Sales)',
            scenario: 'Supplier Apex IT Ledger has ₹80,000 on Credit side (credit purchases) and ₹50,000 on Debit side (payments made to them).',
            breakdown: [
              'Heavier side = Credit (₹80,000). Difference = ₹30,000.',
              'Put "To Balance c/d ₹30,000" on Debit side to make both totals ₹80,000.',
              'Bring down on Next Month Credit side: "By Balance b/d ₹30,000".',
              'Meaning: Apex IT has a Credit Balance → We still owe them ₹30,000!'
            ],
            result: 'Credit > Debit = Credit Balance (Liability / Capital / Income)!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Notice what happens if a Ledger’s Debit side is ₹50,000 and Credit side is ALSO ₹50,000 (like when customer Kiran pays his full ₹50,000 bill): Difference = ₹0! We say the account is "Nil / Settled" and needs no Balance c/d!',
          takeaway: 'Always remember: If Dr side is heavier → Debit Balance (`To Balance b/d`). If Cr side is heavier → Credit Balance (`By Balance b/d`).'
        },
        keyPoints: [
          '"c/d" = carried down (written at end of period on the smaller side to make totals equal).',
          '"b/d" = brought down (written at start of next period on the opposite/heavier side!).',
          'Debit Balance means Total Debits > Total Credits (typical of Assets & Expenses).',
          'Credit Balance means Total Credits > Total Debits (typical of Liabilities, Capital & Incomes).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Find Closing Balance & Type',
          prompt: 'Calculate the closing balance (c/d) and say whether it is a Debit Balance or Credit Balance:',
          questions: [
            { q: '1. SBI Bank Ledger: Debit Total = ₹3,20,000 | Credit Total = ₹1,95,000.', a: '₹1,25,000 Debit Balance! (Put By Balance c/d ₹1,25,000 on April 30 Cr side → To Balance b/d ₹1,25,000 on May 1 Dr side).' },
            { q: '2. Redington Suppliers Ledger: Debit Total = ₹60,000 | Credit Total = ₹95,000.', a: '₹35,000 Credit Balance! (Put To Balance c/d ₹35,000 on Dr side → By Balance b/d ₹35,000 on Cr side; we owe Redington ₹35,000).' }
          ]
        },
        quiz: [
          { q: 'What do "c/d" and "b/d" stand for when balancing a Ledger?', opts: ['Cash Deposit / Bank Deposit', 'Carried Down / Brought Down', 'Credit Debit / Balance Due', 'Count Daily / Bill Daily'], ans: 1, exp: '"c/d" means carried down (closing balance) and "b/d" means brought down (next period opening balance).' },
          { q: 'If the Debit side of Furniture A/c totals ₹65,000 and Credit side is ₹0, what kind of balance does it have?', opts: ['₹65,000 Credit Balance', '₹65,000 Debit Balance', 'Zero Balance', 'Liability Balance'], ans: 1, exp: 'When Debit total exceeds Credit total, the account has a Debit Balance.' },
          { q: 'Where is "By Balance c/d" written while closing an account whose Debit side is heavier?', opts: ['On the lighter (Credit) side so both totals match', 'On the Debit side again', 'Only in the Journal', 'Not written'], ans: 0, exp: 'Balance c/d always plugs the difference on the lighter side so both totals are equal.' },
          { q: 'When balancing Supplier "HP India" Ledger (Dr = ₹40,000, Cr = ₹1,00,000), what does the ₹60,000 Credit Balance mean?', opts: ['HP India owes us ₹60,000', 'Alpha Tech still owes HP India ₹60,000', 'We made ₹60,000 profit', 'Cash box has ₹60,000'], ans: 1, exp: 'A supplier Credit Balance means we owe that supplier money (Current Liability).' },
          { q: 'Are Nominal Accounts (like Rent and Salary) usually carried down as "b/d" to the next financial year?', opts: ['Yes, forever', 'No — on March 31, Nominal accounts close into Trading / P&L Account and restart at ₹0 on April 1', 'Only Salary carries forward', 'Only Sales carries forward'], ans: 1, exp: 'Only Real and Personal accounts carry forward (c/d → b/d) across years; Nominal accounts close to P&L.' }
        ]
      },
      {
        id: 'bt_m6_l5',
        lessonNumber: 5,
        title: 'Cash Account, Capital Account, Sales Account, Purchase Account and Expense Accounts',
        duration: '8 min • Reading, Visual & 5-Q Quiz',
        definition: 'These five core Ledger Accounts—Cash, Capital, Sales, Purchases, and Expenses—form the daily backbone of almost every trading and service business, each behaving with a predictable normal balance.',
        explanation: [
          'Before you ever touch Tally Prime, you should know these 5 "All-Star" Ledgers inside and out because you will use them every single day:',
          '1. **Cash Account (Asset / Real)**: Money coming in sits on Debit; money going out sits on Credit. Always shows a Debit balance (you can’t spend negative cash from a box!).\n2. **Capital Account (Personal / Equity)**: Owner’s money invested sits on Credit; Drawings reduce it. Always shows a Credit balance.\n3. **Sales Account (Nominal / Revenue)**: Every sale increases it on Credit. Shows a Credit balance (transferred to Trading A/c).\n4. **Purchase Account (Nominal / Cost)**: Every purchase of goods for resale increases it on Debit. Shows a Debit balance (transferred to Trading A/c).\n5. **Expense Accounts (Nominal — Rent, Salary, EB)**: Every payment sits on Debit. Always show Debit balances (transferred to P&L A/c).'
        ],
        visualWalkthrough: [
          { step: '1. Cash A/c', title: 'Normal Balance: DEBIT', desc: 'Increases on Dr (receipts), decreases on Cr (payments).' },
          { step: '2. Capital & Sales', title: 'Normal Balance: CREDIT', desc: 'Investments and Sales revenues always build on the Cr side.' },
          { step: '3. Purchases & Expenses', title: 'Normal Balance: DEBIT', desc: 'Cost of stock bought and shop bills always build on the Dr side.' }
        ],
        diagram: {
          title: 'The 5 Essential Business Ledgers Cheat-Sheet',
          type: 'table',
          headers: ['Ledger Name', 'Account Category', 'Goes Up On', 'Normal Balance', 'Where It Goes at Year-End'],
          rows: [
            ['Cash Account', 'Real (Current Asset)', 'Debit (Left)', 'Debit Balance', 'Balance Sheet (Asset)'],
            ['Capital Account', 'Personal (Equity)', 'Credit (Right)', 'Credit Balance', 'Balance Sheet (Liability/Equity)'],
            ['Sales Account', 'Nominal (Direct Income)', 'Credit (Right)', 'Credit Balance', 'Trading Account (Credit)'],
            ['Purchase Account', 'Nominal (Direct Cost)', 'Debit (Left)', 'Debit Balance', 'Trading Account (Debit)'],
            ['Expense Accounts (Rent/Salary)', 'Nominal (Indirect Expense)', 'Debit (Left)', 'Debit Balance', 'Profit & Loss Account (Debit)']
          ]
        },
        examples: [
          {
            title: 'Example 1: Cash Account vs Purchase Account Together',
            scenario: 'Alpha Tech buys ₹30,000 of Logitech mice for cash.',
            breakdown: [
              'Purchase A/c (Nominal Cost +) → Debit side: "To Cash A/c ₹30,000".',
              'Cash A/c (Asset −) → Credit side: "By Purchase A/c ₹30,000".'
            ],
            result: 'Purchases normally builds up on the Debit side; Cash goes down on the Credit side!'
          },
          {
            title: 'Example 2: Why Tally Pre-Creates Cash & P&L, While We Create Sales/Purchases/Rent',
            scenario: 'When you create a new company in Tally Prime, two ledgers already exist out of the box: Cash and Profit & Loss A/c.',
            breakdown: [
              'Then the very first 4 Ledgers you create in Tally are: Ramesh Capital A/c (Capital Account), Sales A/c (Sales Accounts), Purchase A/c (Purchase Accounts), and Shop Rent A/c (Indirect Expenses)!'
            ],
            result: 'Every single concept in this lesson maps 1-to-1 to Tally Prime Group names!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Look at Alpha Tech Computers after Month 1: Cash A/c shows ₹96,000 Debit balance (cash in drawer). Capital A/c shows ₹5,00,000 Credit balance (Ramesh’s investment). Purchase A/c shows ₹1,60,000 Debit total. Sales A/c shows ₹2,10,000 Credit total. Rent & Salary Expense A/cs show ₹35,000 Debit total. From just these 5 accounts, Ramesh already sees his entire shop health clearly!',
          takeaway: 'Remember: Cash, Purchases, and Expenses = Debit Balances | Capital and Sales = Credit Balances.'
        },
        keyPoints: [
          'Cash A/c always has a Debit (or Zero) balance—never negative cash!',
          'Capital A/c and Sales A/c always carry Credit balances.',
          'Purchase A/c and Expense A/cs always carry Debit balances.',
          'Purchase A/c is ONLY for items meant for resale (not office furniture!).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Identify the Normal Balance of Each Star Ledger',
          prompt: 'Look at Alpha Tech’s 5 accounts and fill in Debit or Credit Balance:',
          questions: [
            { q: '1. Sales A/c (Total ₹4,50,000) → Normal Balance?', a: 'Credit Balance (Revenue always sits on Credit).' },
            { q: '2. Purchase A/c (Total ₹3,10,000) → Normal Balance?', a: 'Debit Balance (Purchase cost always sits on Debit).' },
            { q: '3. Shop Rent A/c (Total ₹1,80,000) → Normal Balance?', a: 'Debit Balance (Expenses always sit on Debit).' }
          ]
        },
        quiz: [
          { q: 'Which of these core Ledgers ALWAYS has a Credit Balance?', opts: ['Cash A/c & Purchase A/c', 'Capital A/c & Sales A/c', 'Shop Rent A/c & Cash A/c', 'Electricity A/c & Purchases'], ans: 1, exp: 'Capital (Equity) and Sales (Revenue) always grow on the Credit side.' },
          { q: 'Which group of core Ledgers normally shows Debit Balances?', opts: ['Capital, Sales, Bank Loan', 'Cash, Purchases, and Expense Accounts', 'Sales and Commission Received', 'Creditors and Capital'], ans: 1, exp: 'Assets (Cash), Costs (Purchases), and Expenses (Rent/Salary) carry Debit balances.' },
          { q: 'When Alpha Tech buys 10 laptops to resell to customers, which Ledger increases on Debit?', opts: ['Furniture A/c', 'Purchase A/c', 'Sales A/c', 'Capital A/c'], ans: 1, exp: 'Goods bought for resale always Debit the Purchase A/c.' },
          { q: 'Why can a physical Cash Account NEVER show a Credit (negative) balance?', opts: ['Because you cannot spend more physical currency out of a drawer than what is inside it', 'Because Tally bans Cash entries', 'Because Cash is Nominal', 'Because Sales are Credited'], ans: 0, exp: 'You cannot take ₹5,000 out of a drawer containing ₹3,000—physical Cash can only be positive (Dr) or zero!' },
          { q: 'Which two Ledgers are automatically pre-created inside Tally Prime whenever you create a new company?', opts: ['Rent & Salary', 'Cash & Profit and Loss A/c', 'Sales & Purchase', 'Capital & SBI Bank'], ans: 1, exp: 'Tally Prime automatically provides Cash and Profit & Loss A/c out of the box.' }
        ]
      }
    ]
  }
];
