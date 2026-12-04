// Modules 1 to 3 of "Before Tally – Accounting Fundamentals"
// Primary continuous example business: Alpha Tech Computers (Computer Sales & Service Shop in Tamil Nadu, India)

export const MODULES_1_TO_3 = [
  {
    id: 'before_tally_m1',
    moduleNumber: 1,
    title: 'Module 1: Introduction to Accounting',
    description: 'Start from zero! Understand what accounting means in simple everyday words, why every shop and company needs it, and how bookkeeping differs from accounting.',
    lessons: [
      {
        id: 'bt_m1_l1',
        lessonNumber: 1,
        title: 'What is Accounting?',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Accounting is the systematic process of recording, classifying, and summarizing money-related business events so an owner clearly knows whether the business made a profit or loss and how much money it owns or owes.',
        explanation: [
          'Imagine you open a small computer sales and service shop. Every day, money comes in when you sell a mouse or repair a laptop, and money goes out when you buy keyboards, pay shop rent, or pay electricity bills.',
          'If you try to remember all these numbers in your head, you will quickly forget who paid you, who still owes you ₹15,000, and whether you actually earned a profit at the end of the month.',
          'Accounting solves this problem. It is often called the "Language of Business" because it translates daily shop activity into clear reports using four easy steps: Recording (writing down), Classifying (grouping similar items), Summarizing (finding totals), and Interpreting (making smart decisions).'
        ],
        visualWalkthrough: [
          { step: 'Step 1: Record', title: 'Write Down Every Rupee Event', desc: 'Whenever cash is received or paid, write it down immediately with date and amount.' },
          { step: 'Step 2: Classify', title: 'Sort Into Clear Buckets', desc: 'Group all laptop sales together, all rent payments together, and all repair income together.' },
          { step: 'Step 3: Summarize', title: 'Calculate Monthly Totals', desc: 'Compare Total Income (₹2,50,000) minus Total Expenses (₹1,80,000) = ₹70,000 Profit!' },
          { step: 'Step 4: Decide', title: 'Plan Better for Next Month', desc: 'See which items earn the most profit and control unnecessary costs.' }
        ],
        diagram: {
          title: 'The 4-Step Accounting Cycle in Everyday Life',
          type: 'flow',
          steps: [
            { label: '1. Recording', sub: 'Note ₹45,000 Laptop Sale', color: '#2563eb' },
            { label: '2. Classifying', sub: 'Group into Sales & Expenses', color: '#7c3aed' },
            { label: '3. Summarizing', sub: 'Prepare Profit & Loss Report', color: '#059669' },
            { label: '4. Interpreting', sub: 'Check Profit = ₹70,000', color: '#d97706' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Monthly Tally Check at Alpha Tech Computers',
            scenario: 'In April, Alpha Tech Computers collects ₹1,80,000 from selling laptops/accessories and ₹40,000 from laptop servicing. They spend ₹1,30,000 buying parts/stock, ₹15,000 for shop rent, and ₹20,000 for staff salary.',
            breakdown: [
              'Total Money Earned (Income) = ₹1,80,000 + ₹40,000 = ₹2,20,000',
              'Total Money Spent (Costs & Expenses) = ₹1,30,000 + ₹15,000 + ₹20,000 = ₹1,65,000',
              'Net Profit = ₹2,20,000 − ₹1,65,000 = ₹55,000'
            ],
            result: 'Without accounting, the owner might think ₹2,20,000 is all profit. Accounting proves the true profit is ₹55,000.'
          },
          {
            title: 'Example 2: Personal Pocket-Money vs Shop Accounting',
            scenario: 'Karthik gets ₹5,000 monthly allowance. He spends ₹1,200 on bus pass, ₹800 on food, and ₹1,500 on books. He tracks it in a diary.',
            breakdown: [
              'Total Received = ₹5,000',
              'Total Spent = ₹1,200 + ₹800 + ₹1,500 = ₹3,500',
              'Savings Remaining = ₹1,500'
            ],
            result: 'That same habit—done formally with rules for a business—is Accounting!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh starts Alpha Tech Computers in Theni, Tamil Nadu. On Day 1, he looks at his cash drawer and sees ₹25,000. Two weeks later, the drawer has ₹42,000, yet his supplier calls asking for ₹60,000 for 2 laptops supplied on credit! Because Ramesh had not maintained accounts, he thought he was rich with ₹42,000 cash—not realizing he actually owed ₹60,000. Learning accounting fixes this blind spot completely.',
          takeaway: 'Cash in the drawer is NOT the same as Profit. Accounting tracks both what you have and what you owe.'
        },
        keyPoints: [
          'Accounting only records events that can be measured in money (₹).',
          'Non-monetary things (like staff friendliness or hard work) are valuable, but are NOT recorded in accounts.',
          'Accounting acts as the permanent memory of a business.',
          'Tally Prime is the software tool that automates this exact accounting process.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Identify What Belongs in Accounting',
          prompt: 'Read the 3 events below from Alpha Tech Computers and decide which ones will be recorded in the accounting books (and why).',
          questions: [
            { q: '1. Sold a wireless keyboard to a student for ₹750 cash.', a: 'YES — Recorded! It involves a clear money value of ₹750.' },
            { q: '2. Technician Suresh worked very hard and smiled politely at customers.', a: 'NO — Not recorded! Honesty and politeness cannot be measured in Rupees (₹).' },
            { q: '3. Paid ₹4,500 towards shop electricity bill via UPI.', a: 'YES — Recorded! It is a financial expense of ₹4,500.' }
          ]
        },
        quiz: [
          { q: 'Which of the following best describes Accounting in simple words?', opts: ['Guessing how much cash is in the pocket', 'Systematic recording, sorting, and summarizing of money transactions', 'Designing computer hardware', 'Writing marketing advertisements'], ans: 1, exp: 'Accounting systematically records, classifies, and summarizes monetary transactions to find profit/loss and financial health.' },
          { q: 'Why is Accounting called the "Language of Business"?', opts: ['It is spoken only in banks', 'It communicates financial results like profit, loss, and assets clearly to owners and banks', 'It uses computer programming syntax', 'It is taught only in foreign universities'], ans: 1, exp: 'Just like a language communicates ideas, accounting communicates a business’s financial story clearly.' },
          { q: 'Which event at Alpha Tech Computers CANNOT be recorded in accounting books?', opts: ['Paying ₹12,000 shop rent', 'Buying 5 SSD drives for ₹15,000', 'The shop owner winning the "Best Local Smile" award without cash prize', 'Receiving ₹1,500 for laptop Windows installation'], ans: 2, exp: 'Only events measurable in money (₹) can be recorded in accounting.' },
          { q: 'What is the correct sequence of basic accounting steps?', opts: ['Summarizing → Recording → Classifying', 'Recording → Classifying → Summarizing → Interpreting', 'Interpreting → Paying Tax → Recording', 'Spending → Borrowing → Guessing'], ans: 1, exp: 'Accounting flows logically: Record daily events → Classify into accounts → Summarize into reports → Interpret results.' },
          { q: 'If Alpha Tech Computers earns ₹1,00,000 and spends ₹72,000, what does accounting show as profit?', opts: ['₹1,72,000', '₹1,00,000', '₹28,000', '₹72,000'], ans: 2, exp: 'Profit = Total Income (₹1,00,000) minus Total Expenses (₹72,000) = ₹28,000.' }
        ]
      },
      {
        id: 'bt_m1_l2',
        lessonNumber: 2,
        title: 'Why Do Businesses Need Accounting?',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Businesses need accounting to track exact profit or loss, remember who owes them money, comply with GST and Income Tax laws, prevent theft or errors, and get bank loans.',
        explanation: [
          'A very small roadside tea stall might survive by checking its cash box at night. But as soon as a shop deals with suppliers, credit customers, staff salaries, GST bills, and bank transfers, memory fails.',
          'Without proper accounting, a shop owner cannot answer basic questions like: "How much did I earn this month?", "Did customer Arun pay his ₹8,000 balance?", "Do I have enough money to buy 10 new laptops?", or "How much GST should I pay the government?"',
          'Proper accounting protects the business from hidden losses, late-fee penalties, and customer disputes.'
        ],
        visualWalkthrough: [
          { step: 'Reason 1', title: 'Know True Profit or Loss', desc: 'Find out whether selling laptops & repairing PCs is actually making money.' },
          { step: 'Reason 2', title: 'Remember Receivables & Payables', desc: 'Track every rupee owed BY customers and owed TO suppliers.' },
          { step: 'Reason 3', title: 'Tax & Legal Compliance', desc: 'File GST returns and Income Tax accurately without penalties.' },
          { step: 'Reason 4', title: 'Loan Approval', desc: 'Banks ask for financial statements before approving a ₹5,00,000 business loan.' }
        ],
        diagram: {
          title: 'What Happens With vs Without Accounting?',
          type: 'comparison',
          leftTitle: '❌ Without Accounting',
          leftItems: ['No idea of actual monthly profit', 'Forget credit money owed by customers', 'Overpay or miss GST deadlines (penalties)', 'Banks reject business expansion loans'],
          rightTitle: '✅ With Accounting',
          rightItems: ['Exact monthly profit/loss clarity', 'Instant list of pending customer dues', 'Smooth, accurate GST filing in Tally', 'Trusted financial reports for bank loans']
        },
        examples: [
          {
            title: 'Example 1: Preventing Forgotten Customer Credit',
            scenario: 'Alpha Tech Computers repaired 3 office desktops for "Vetri Travels" worth ₹9,500 on credit. Two months later, without accounts, nobody remembers the ₹9,500 bill.',
            breakdown: [
              'Recorded Credit Sale = ₹9,500',
              'With Accounting: System flags "Vetri Travels — ₹9,500 Pending for 60 days".',
              'Without Accounting: Owner loses ₹9,500 quietly.'
            ],
            result: 'Accounting acts as a cash-protection shield so earned money is never lost.'
          },
          {
            title: 'Example 2: Applying for a Bank Overdraft / Mudra Loan',
            scenario: 'Ramesh wants a ₹5,00,000 bank loan to stock gaming laptops before Diwali. The bank manager asks for the last 1 year Profit & Loss report.',
            breakdown: [
              'Bank checks annual turnover (Sales): ₹24,00,000',
              'Bank checks net profit: ₹4,20,000',
              'Loan gets approved based on verified numbers.'
            ],
            result: 'Good accounting builds financial trust with banks and investors.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'During the year-end festival season, Alpha Tech Computers sees huge crowds. Ramesh feels happy because ₹3,00,000 enters his UPI account in 10 days. Later, when he sits down to check bills, he discovers he sold several RAM sticks below purchase cost by mistake and forgot to collect ₹18,000 for two printer repairs. Starting proper accounting helps him catch pricing mistakes early.',
          takeaway: 'High sales do NOT always mean high profit. Businesses need accounting to control costs and collect every rupee owed.'
        },
        keyPoints: [
          'Human memory cannot safely manage dozens of daily cash, UPI, and credit transactions.',
          'Government authorities require accurate GST and Income Tax records.',
          'Accounting detects errors, employee cash leakage, and stock shortages early.',
          'Clear financial records help attract partners, investors, and low-interest bank loans.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Match the Business Problem to the Accounting Need',
          prompt: 'Think how accounting solves each situation at Alpha Tech Computers:',
          questions: [
            { q: '1. Ramesh forgets whether he paid ₹32,000 to his Delhi wholesaler last Tuesday.', a: 'Ledger & Cash/Bank records immediately show exact payment date, UPI ref, and remaining balance.' },
            { q: '2. Income Tax officer asks how Ramesh earned ₹6,00,000 this year.', a: 'Profit & Loss Statement provides legal proof of revenue, expenses, and net taxable income.' }
          ]
        },
        quiz: [
          { q: 'Which of the following is a primary reason businesses maintain accounts?', opts: ['To avoid speaking to customers', 'To find exact profit or loss and track what is owed', 'To decorate the office wall', 'To delete old invoices'], ans: 1, exp: 'Businesses use accounting primarily to measure profit/loss and keep accurate records of receivables and payables.' },
          { q: 'When a shop owner wants a ₹5,00,000 bank loan, what does the bank ask for first?', opts: ['The shop wallpaper color', 'Accounting statements (Profit & Loss and Balance Sheet)', 'Personal school report cards', 'The number of chairs in the shop'], ans: 1, exp: 'Banks require formal financial statements to verify the business earns enough to repay the loan.' },
          { q: 'What happens if a computer shop forgets to record credit repairs worth ₹12,000?', opts: ['Profit automatically doubles', 'The business risks losing ₹12,000 because nobody follows up with the customer', 'Tally creates the cash automatically', 'GST becomes zero'], ans: 1, exp: 'Unrecorded credit transactions directly lead to lost cash when customers are not reminded.' },
          { q: 'How does accounting help with government taxes like GST?', opts: ['It hides sales from the government', 'It tracks tax collected on sales and tax paid on purchases accurately', 'It cancels taxes permanently', 'It calculates electricity units'], ans: 1, exp: 'Accounting maintains exact Input and Output GST figures so returns are filed accurately on time.' },
          { q: 'Can human memory replace formal accounting in a growing computer shop?', opts: ['Yes, always', 'No, memory fails with multiple credit bills, expenses, and taxes', 'Only on weekends', 'Only if there is no electricity'], ans: 1, exp: 'Memory is unreliable for multi-party financial records, dates, and tax compliance.' }
        ]
      },
      {
        id: 'bt_m1_l3',
        lessonNumber: 3,
        title: 'What is a Business Transaction?',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'A business transaction is any economic event between two parties involving an exchange of goods, services, or money that changes the financial position of the business.',
        explanation: [
          'Every time something of money value is exchanged in your shop, a business transaction takes place. Notice the word "exchange": something comes in, and something goes out!',
          'For example, when a customer pays ₹35,000 and takes a Dell laptop, the business receives ₹35,000 cash and gives out a laptop. Both sides have a clear ₹ value.',
          'Transactions are mainly of two types: Cash Transactions (money paid or received immediately via cash/UPI/card) and Credit Transactions (goods/services exchanged today, money promised on a future date).'
        ],
        visualWalkthrough: [
          { step: 'Check 1', title: 'Is There Two-Way Exchange?', desc: 'Goods/service moves one way; money (or promise to pay) moves the other.' },
          { step: 'Check 2', title: 'Is It Measured in ₹?', desc: 'A clear monetary amount like ₹1,200 or ₹48,000 must exist.' },
          { step: 'Check 3', title: 'Does It Change Business Finances?', desc: 'Cash, stock, income, or debt must increase or decrease.' }
        ],
        diagram: {
          title: 'Two Types of Business Transactions',
          type: 'comparison',
          leftTitle: '💵 Cash Transaction',
          leftItems: ['Money paid/received IMMEDIATELY', 'Includes Cash, UPI, Debit Card, Bank transfer', 'Example: Customer buys SSD for ₹2,800 via GPay'],
          rightTitle: '📅 Credit Transaction',
          rightItems: ['Goods/services given NOW, payment LATER', 'Creates a Debtor (customer) or Creditor (supplier)', 'Example: Bought 5 monitors for ₹50,000 due in 15 days']
        },
        examples: [
          {
            title: 'Example 1: Cash Transaction (Service Fee)',
            scenario: 'Customer Priya pays ₹1,200 via PhonePe immediately after her laptop hinges are repaired at Alpha Tech Computers.',
            breakdown: [
              'What came IN to business? ₹1,200 in Bank/UPI.',
              'What was given OUT? Laptop repair service worth ₹1,200.',
              'Settlement: Immediate → Cash/Bank Transaction.'
            ],
            result: 'A valid business transaction of ₹1,200.'
          },
          {
            title: 'Example 2: Event That Is NOT a Transaction',
            scenario: 'A college student walks into Alpha Tech Computers, asks for the price of an HP laptop (₹48,000), says "I will think about it", and leaves without buying.',
            breakdown: [
              'Did cash or bank balance change? No.',
              'Did stock leave the shop? No.',
              'Was any promise or invoice created? No.'
            ],
            result: 'A price inquiry or quotation is NOT a business transaction, so zero accounting entry is made.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'On Monday morning: (1) Ramesh receives a supplier price brochure by email. (2) He orders 4 printers on credit for ₹48,000 and receives them at the shop. (3) He hires a new junior technician at ₹12,000/month starting next month. Only event (2) changes the shop’s stock and liability today—so ONLY event (2) is recorded as a business transaction today!',
          takeaway: 'Merely placing an enquiry, receiving a quote, or signing an employment letter for future work is not yet a financial transaction.'
        },
        keyPoints: [
          'Every business transaction involves at least two sides (receiving & giving).',
          'Cash transactions include physical cash, UPI, NEFT, cheque, and card payments.',
          'Credit transactions create an obligation to pay or receive money later—they are ALSO recorded immediately!',
          'Enquiries, quotations, and price discussions without exchange are NOT transactions.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Transaction or Not?',
          prompt: 'Classify each event at Alpha Tech Computers as Cash Transaction, Credit Transaction, or NOT a Transaction:',
          questions: [
            { q: '1. Sold an HDMI cable for ₹350 cash.', a: 'Cash Transaction (₹350 received right away).' },
            { q: '2. Supplied 2 office UPS units worth ₹7,000 to a local clinic; they will pay next Friday.', a: 'Credit Transaction (goods delivered now, payment promised later).' },
            { q: '3. Sent a PDF quotation of ₹90,000 for 2 computers to a school.', a: 'NOT a Transaction yet (no exchange of goods or money has taken place).' }
          ]
        },
        quiz: [
          { q: 'Which of the following IS a business transaction?', opts: ['Checking the price of a laptop on Amazon', 'Paying ₹8,000 shop rent by bank transfer', 'Receiving a supplier catalogue', 'Thinking about buying a new printer next year'], ans: 1, exp: 'Paying ₹8,000 rent involves an actual monetary exchange affecting the business cash/bank balance.' },
          { q: 'When Alpha Tech Computers sells a laptop for ₹40,000 and the customer pays next month, what kind of transaction is it?', opts: ['No transaction', 'Credit transaction', 'Personal hobby', 'Illegal transaction'], ans: 1, exp: 'When goods/services are exchanged now and payment is promised later, it is a Credit Transaction.' },
          { q: 'Are UPI payments (GPay / PhonePe) treated as cash/bank transactions or credit transactions?', opts: ['Credit transactions', 'Immediate Cash/Bank transactions', 'Not recorded at all', 'Barter transactions'], ans: 1, exp: 'Since money transfers immediately into the bank account, UPI/card payments are immediate settlement transactions.' },
          { q: 'A customer asks "How much does SSD upgrade cost?" and walks out. What should you enter in Tally?', opts: ['₹3,000 Sale', '₹3,000 Expense', 'Nothing — a price inquiry is not a business transaction', '₹3,000 Loan'], ans: 2, exp: 'No goods, services, or money were exchanged, so there is no accounting transaction.' },
          { q: 'What MUST be true for an event to qualify as a business transaction?', opts: ['It must happen on a Monday', 'It must have a money value and change the financial position of the business', 'It must involve only ₹100 notes', 'It must be done by a bank manager'], ans: 1, exp: 'Every accounting transaction must be measurable in money and alter assets, liabilities, capital, income, or expenses.' }
        ]
      },
      {
        id: 'bt_m1_l4',
        lessonNumber: 4,
        title: 'Importance of Accounting in Business',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Accounting is important because it gives owners reliable financial numbers for decision-making, cost control, legal proof, tax filing, and measuring growth year after year.',
        explanation: [
          'Think of running a business like driving a car at night: accounting is your dashboard showing speed, fuel level, and warning lights. Without a dashboard, you are driving blind.',
          'With systematic accounting, a shop owner knows which products bring the highest profit (for instance, laptop repairs may have a 60% profit margin while printers only have 8%), where expenses are leaking, and whether the shop is healthier than last year.',
          'Accounting also acts as legal evidence in court if a customer disputes an unpaid invoice or if a supplier sends a duplicate bill.'
        ],
        visualWalkthrough: [
          { step: '1. Decision Making', title: 'Compare Product Profits', desc: 'See whether repairs, laptops, or accessories earn more margin.' },
          { step: '2. Cost Control', title: 'Spot High Expenses', desc: 'Notice if courier charges or electricity bills suddenly doubled.' },
          { step: '3. Tax & Audit Readiness', title: 'Clean Compliance', desc: 'Avoid government fines during GST audits.' },
          { step: '4. Legal Evidence', title: 'Court-Accepted Proof', desc: 'Systematic books prove invoices and payments during disputes.' }
        ],
        diagram: {
          title: '5 Pillars of Accounting Importance',
          type: 'cards',
          cards: [
            { title: 'Smart Decisions', desc: 'Know what to stock more of based on real profit margins.', badge: 'Strategy', color: '#2563eb' },
            { title: 'Cost Reduction', desc: 'Spot wasteful monthly expenses early.', badge: 'Control', color: '#059669' },
            { title: 'Growth Comparison', desc: 'Compare 2025 profit vs 2026 profit clearly.', badge: 'Tracking', color: '#7c3aed' },
            { title: 'Tax Compliance', desc: 'Accurate GST & Income Tax calculation.', badge: 'Legal', color: '#d97706' },
            { title: 'Fraud Prevention', desc: 'Daily cash matching catches missing cash.', badge: 'Security', color: '#dc2626' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Choosing Where to Invest Money',
            scenario: 'At year end, Ramesh checks Alpha Tech Computers’ accounts. Selling branded keyboards earned ₹18,000 net profit, while laptop servicing earned ₹95,000 profit with almost zero stock cost.',
            breakdown: [
              'Accessory Sales Profit = ₹18,000',
              'Service Income Profit = ₹95,000',
              'Decision: Hire 1 more service technician and expand repair desk!'
            ],
            result: 'Accounting data directly guides profitable business expansion.'
          },
          {
            title: 'Example 2: Resolving a Supplier Dispute',
            scenario: 'Supplier "Metro Tech" claims Ramesh owes ₹25,000 for an April invoice. Ramesh checks his accounting ledger and finds NEFT Ref #88412 dated 18-Apr.',
            breakdown: [
              'Recorded Invoice: ₹25,000',
              'Recorded Bank Payment: ₹25,000 (18-Apr)',
              'Closing Balance Due: ₹0'
            ],
            result: 'Accounting protects the shop from paying the same bill twice!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh started, he spent money whenever needed without reviewing monthly totals. After 6 months of keeping proper accounts, he noticed courier and local delivery bike charges were costing ₹7,500/month—almost eating half the profit of small accessories! He adjusted free-delivery rules to orders above ₹2,000 and immediately saved ₹4,500 every month.',
          takeaway: 'What gets measured in accounting gets improved. Small leaks sink big profits unless accounts expose them.'
        },
        keyPoints: [
          'Accounting replaces guesswork with real Rupee facts.',
          'Helps track year-over-year growth (e.g., Q1 vs Q2 sales).',
          'Protects businesses from duplicate billing and cash theft.',
          'Essential for partnerships—ensures transparent profit sharing between partners.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Use Accounting to Make a Shop Decision',
          prompt: 'Read the numbers for Alpha Tech Computers and answer:',
          questions: [
            { q: '1. Product A gives ₹400 profit per unit (5 units sold/month). Product B gives ₹1,500 profit per unit (10 units sold/month). Which deserves priority display?', a: 'Product B (₹15,000 total monthly profit vs ₹2,000 for Product A).' },
            { q: '2. Your cash book says ₹14,500 should be in the cash box, but counting shows ₹12,500. How did accounting help?', a: 'It alerted you to a ₹2,000 shortage immediately so you can check missing receipts or mistakes today!' }
          ]
        },
        quiz: [
          { q: 'How does accounting act like a car dashboard for a business owner?', opts: ['It plays music in the shop', 'It gives real-time warning signs and performance numbers like profit and cash balance', 'It drives delivery vans', 'It repairs broken keyboards'], ans: 1, exp: 'Just as a dashboard shows fuel and speed, accounting shows cash health, expenses, and profitability.' },
          { q: 'A supplier says you did not pay ₹15,000, but you already paid via NEFT. Which benefit of accounting helps here?', opts: ['Evidence & Payment Proof', 'Marketing design', 'Employee hiring', 'GST rate fixation'], ans: 0, exp: 'Accounting records date, mode, and amount of payments, serving as clear evidence against duplicate claims.' },
          { q: 'If two partners start a computer shop together, why is accounting especially important?', opts: ['To hide profits from one partner', 'To ensure fair, transparent calculation of each partner’s profit share', 'To avoid opening a bank account', 'To print colorful posters'], ans: 1, exp: 'Clear books eliminate suspicion and calculate exact capital and profit shares fairly.' },
          { q: 'Why did checking monthly expense accounts save Ramesh ₹4,500/month?', opts: ['He saw high delivery costs in his accounts and fixed the rule', 'He turned off all computers permanently', 'He stopped selling laptops', 'The government gifted him ₹4,500'], ans: 0, exp: 'Cost control is a major importance of accounting—identifying silent leaks early.' },
          { q: 'Which statement is TRUE about accounting?', opts: ['Only billion-dollar companies need accounting', 'Every business—small shop or large company—needs accounting to survive and grow', 'Accounting is optional for GST businesses', 'Accounting causes business losses'], ans: 1, exp: 'Every business benefits from accounting clarity, cost control, and legal compliance.' }
        ]
      },
      {
        id: 'bt_m1_l5',
        lessonNumber: 5,
        title: 'Difference Between Bookkeeping and Accounting',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Bookkeeping is the daily recording of financial transactions (writing down bills and receipts), while Accounting goes further to summarize, analyze, prepare Profit & Loss and Balance Sheets, and interpret business health.',
        explanation: [
          'Beginners often think Bookkeeping and Accounting are the exact same word. They are closely connected, like two stages of a relay race!',
          'Bookkeeping is Stage 1 (Clerical & Daily): Recording every purchase bill, sales receipt, and expense voucher cleanly every day. You can compare bookkeeping to collecting raw ingredients and chopping vegetables.',
          'Accounting is Stage 2 (Analytical & Reporting): Taking those recorded entries, preparing the Trial Balance, Profit & Loss Account, Balance Sheet, calculating GST/taxes, and advising the owner. Accounting is cooking the full meal and tasting it!'
        ],
        visualWalkthrough: [
          { step: 'Stage 1', title: 'Bookkeeping (Daily Recording)', desc: 'Write down today’s ₹500 mouse sale, ₹1,200 repair fee, and ₹400 courier bill.' },
          { step: 'Handoff', title: 'Clean Data Flows Forward', desc: 'All daily records are organized into proper accounts.' },
          { step: 'Stage 2', title: 'Accounting (Reporting & Analysis)', desc: 'Summarize the full month into Trial Balance, P&L Report, GST return, and Profit insights.' }
        ],
        diagram: {
          title: 'Bookkeeping vs Accounting — Side-by-Side Comparison',
          type: 'table',
          headers: ['Feature', 'Bookkeeping (Stage 1)', 'Accounting (Stage 2)'],
          rows: [
            ['Main Job', 'Recording daily money transactions', 'Summarizing, reporting & analyzing finances'],
            ['When Done?', 'Every single day', 'Monthly, quarterly, or yearly'],
            ['Skill Needed', 'Basic data entry & rule knowledge', 'Analytical thinking & financial reporting'],
            ['Final Output', 'Journal & Ledger books', 'Profit & Loss A/c, Balance Sheet, Tax reports'],
            ['Decision Making', 'Does not make business decisions', 'Helps owner make major financial decisions']
          ]
        },
        examples: [
          {
            title: 'Example 1: Inside Alpha Tech Computers',
            scenario: 'Front-desk assistant Divya enters 15 daily bills into Tally (mouse, keyboard, service receipts). At month-end, senior accountant Karthik checks depreciation, calculates net profit of ₹62,000, and prepares GST filings.',
            breakdown: [
              'Divya’s daily bill entry = Bookkeeping',
              'Karthik’s month-end profit analysis & GST reporting = Accounting'
            ],
            result: 'Bookkeeping feeds accurate raw data into Accounting.'
          },
          {
            title: 'Example 2: School Exam Analogy',
            scenario: 'Writing down your marks for every single weekly test in a notebook is Bookkeeping. Calculating your overall percentage, finding weak subjects, and planning your final rank strategy is Accounting.',
            breakdown: [
              'Recording individual marks = Bookkeeping',
              'Generating report card & insights = Accounting'
            ],
            result: 'Accounting is broader—it includes bookkeeping plus analysis.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh hired a billing clerk who accurately typed every single receipt every evening—great bookkeeping! However, nobody ever prepared a monthly Profit & Loss summary until an accountant stepped in, noticed stock was sitting unsold for 4 months, and calculated the exact profit margin. Now both Bookkeeping and Accounting work hand-in-hand at Alpha Tech Computers.',
          takeaway: 'Without good bookkeeping, accounting reports will be wrong. Without accounting, bookkeeping numbers sit unused.'
        },
        keyPoints: [
          'Bookkeeping is the first step; Accounting starts where bookkeeping ends.',
          'Bookkeeping focuses strictly on accurate daily recording of transactions.',
          'Accounting converts recorded data into financial statements (P&L, Balance Sheet).',
          'In Tally Prime, entering daily vouchers is bookkeeping, while Tally automatically generates accounting reports!'
        ],
        practiceExercise: {
          title: 'Practice Activity: Bookkeeping or Accounting?',
          prompt: 'Identify whether each task at Alpha Tech Computers is Bookkeeping or Accounting:',
          questions: [
            { q: '1. Recording today’s cash sale of a ₹1,800 laptop charger.', a: 'Bookkeeping (daily recording of a transaction).' },
            { q: '2. Preparing the annual Balance Sheet and calculating ₹95,000 net profit for bank loan review.', a: 'Accounting (summarizing & financial reporting).' },
            { q: '3. Writing down ₹600 paid for shop cleaning supplies in the Cash Book.', a: 'Bookkeeping (daily cash recording).' }
          ]
        },
        quiz: [
          { q: 'Which of the following is the primary task of Bookkeeping?', opts: ['Giving bank loans', 'Recording daily financial transactions accurately', 'Deciding next year’s company expansion', 'Auditing big corporations'], ans: 1, exp: 'Bookkeeping focuses on accurately recording daily transactions in journals and ledgers.' },
          { q: 'Which statement correctly explains the relationship between Bookkeeping and Accounting?', opts: ['They are completely unrelated', 'Bookkeeping is the recording base; Accounting summarizes and analyzes that data', 'Accounting happens before transactions occur', 'Bookkeeping is only for banks'], ans: 1, exp: 'Accounting starts where bookkeeping ends, turning raw records into useful financial reports.' },
          { q: 'Preparing a Profit & Loss Account and Balance Sheet belongs to:', opts: ['Bookkeeping only', 'Accounting', 'Marketing', 'Hardware repair'], ans: 1, exp: 'Financial statements like P&L and Balance Sheet are prepared in Accounting.' },
          { q: 'If Divya enters 20 daily customer invoices into Tally Prime every evening, she is mainly performing:', opts: ['Bookkeeping', 'Tax Auditing', 'Software Coding', 'Company Liquidation'], ans: 0, exp: 'Recording daily vouchers/invoices is the core of bookkeeping.' },
          { q: 'Who usually uses Accounting reports to make business decisions?', opts: ['Only school teachers', 'Business owners, managers, banks, and tax authorities', 'Only courier drivers', 'Nobody'], ans: 1, exp: 'Owners, banks, and tax authorities rely on summarized accounting reports for decisions.' }
        ]
      }
    ]
  },
  {
    id: 'before_tally_m2',
    moduleNumber: 2,
    title: 'Module 2: Basic Accounting Concepts',
    description: 'Master the 7 core pillars of business money: Assets, Liabilities, Capital, Revenue, Expenses, Profit & Loss, and the Golden Accounting Equation.',
    lessons: [
      {
        id: 'bt_m2_l1',
        lessonNumber: 1,
        title: 'What are Assets?',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Assets are valuable things or resources owned and controlled by a business that help it earn money now or in the future.',
        explanation: [
          'Look around a shop or office and ask: "What items belong to this business and help it operate?" Computers, cash in the drawer, money in the shop bank account, display shelves, laptops kept for sale, and money customers owe the shop—ALL of these are Assets!',
          'In simple words: Assets = What the business OWNS (or has a right to receive).',
          'Assets are commonly grouped into two easy types: Fixed Assets (kept for long-term use, more than 1 year, like shop furniture, AC, testing workbench, billing computer) and Current Assets (cash or items quickly converted to cash within 1 year, like Cash, Bank Balance, Stock of laptops for sale, and Debtors).'
        ],
        visualWalkthrough: [
          { step: 'Question 1', title: 'Does the Business Own/Control It?', desc: 'Only things owned by the shop count as shop assets (not rented building!).' },
          { step: 'Question 2', title: 'Does It Have ₹ Value?', desc: 'Must have measurable monetary value, e.g., ₹35,000 workbench.' },
          { step: 'Check Type', title: 'Fixed vs Current Asset', desc: 'Billing PC (used 5 years) = Fixed Asset. Laptops to sell today = Current Asset (Stock).' }
        ],
        diagram: {
          title: 'Two Main Types of Assets at Alpha Tech Computers',
          type: 'comparison',
          leftTitle: '🏢 Fixed Assets (Long-Term Use > 1 Year)',
          leftItems: ['Shop Billing Computer (₹40,000)', 'Display Glass Racks & Counters (₹55,000)', 'Repair Soldering & Testing Kit (₹25,000)', 'Air Conditioner & CCTV Camera (₹38,000)'],
          rightTitle: '💵 Current Assets (Cash or Used Within 1 Year)',
          rightItems: ['Cash in Shop Drawer (₹18,000)', 'Shop Bank Account Balance (₹1,40,000)', 'Stock of Laptops/Keyboards for Sale (₹3,20,000)', 'Money Customers Owe Us / Debtors (₹45,000)']
        },
        examples: [
          {
            title: 'Example 1: Same Computer — Fixed Asset vs Stock?',
            scenario: 'Alpha Tech Computers has 6 laptops in the shop. 1 laptop stays permanently on the reception desk for billing in Tally. The other 5 laptops are sealed in boxes waiting to be sold to customers.',
            breakdown: [
              '1 Reception Billing Laptop → Fixed Asset (used to run business, not for resale)',
              '5 Sealed Laptops for Sale → Current Asset / Inventory (Stock)'
            ],
            result: 'Purpose matters! What you KEEP to run the shop is a Fixed Asset; what you BUY TO RESELL is Inventory/Stock.'
          },
          {
            title: 'Example 2: Unpaid Customer Money is Also an Asset!',
            scenario: 'Customer "Arjun Clinic" bought a ₹30,000 desktop on credit and promised to pay in 10 days.',
            breakdown: [
              'Even though cash is not in hand yet, the legal right to receive ₹30,000 belongs to the shop.',
              'Customers who owe us money are called Sundry Debtors → Current Asset!'
            ],
            result: 'Money receivable in the near future is a valuable Current Asset.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh lists what his shop owns on Sunday: ₹15,000 cash in the drawer, ₹90,000 in SBI Current Account, ₹2,50,000 worth of laptops/SSDs for sale, ₹30,000 glass display shelves, ₹22,000 repair tools, and ₹12,000 owed by customer Arjun Clinic. Notice that his shop building is RENTED (₹15,000/month), so the building itself is NOT his asset!',
          takeaway: 'Owned resources = Assets. Rented property belongs to the landlord, so it is NOT listed as your asset.'
        },
        keyPoints: [
          'Simple memory trick: Asset = "What Business Owns".',
          'Cash, Bank Balance, Stock/Inventory, Debtors, Furniture, and Equipment are all Assets.',
          'Fixed Assets stay for years; Current Assets rotate into cash within 12 months.',
          'Rented buildings or leased cars are NOT assets of the shop (rent paid is an expense).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Spot the Assets',
          prompt: 'Which of these items at Alpha Tech Computers are Assets? Also label Fixed vs Current:',
          questions: [
            { q: '1. ₹45,000 balance in the shop’s HDFC Current Account.', a: 'Asset — Current Asset (liquid money available anytime).' },
            { q: '2. Shop glass counter and display shelves bought for ₹60,000.', a: 'Asset — Fixed Asset (used in the shop for many years).' },
            { q: '3. ₹1,20,000 bank loan taken by the shop.', a: 'NOT an Asset! A loan must be repaid, so it is a Liability.' }
          ]
        },
        quiz: [
          { q: 'What is the simplest definition of an Asset?', opts: ['Money you owe to suppliers', 'Valuable resources owned by a business to help earn income', 'Monthly electricity bills', 'Owner’s personal clothes'], ans: 1, exp: 'Assets are resources owned by a business that bring present or future economic benefit.' },
          { q: 'Which of the following is a Fixed Asset for Alpha Tech Computers?', opts: ['Shop electricity bill', '10 USB pen drives meant for resale', 'The ₹35,000 repair testing workbench kept permanently in the shop', 'Supplier invoice due next week'], ans: 2, exp: 'Long-term equipment kept to operate the business (not resold) is a Fixed Asset.' },
          { q: 'Why is a rented shop building NOT recorded as the shop’s Asset?', opts: ['Because the shop does not own the building', 'Because buildings have zero value', 'Because Tally bans building accounts', 'Because rent is paid monthly'], ans: 0, exp: 'Only owned property qualifies as a business asset; a rented building belongs to the landlord.' },
          { q: 'If customer "Kiran" owes Alpha Tech Computers ₹8,500 for a monitor, what is that ₹8,500 receivable?', opts: ['An Expense', 'A Liability', 'A Current Asset (Debtor)', 'Capital'], ans: 2, exp: 'Money that customers legally owe the business is a Current Asset (Sundry Debtor).' },
          { q: 'Which list contains ONLY Assets?', opts: ['Cash, Bank Loan, Rent Expense', 'Cash, Stock of Laptops, Shop Furniture, Debtors', 'Salary Paid, GST Payable, Electricity Bill', 'Bank Loan, Creditors, Capital'], ans: 1, exp: 'Cash, Stock, Furniture, and Debtors are all resources owned or receivable by the business.' }
        ]
      },
      {
        id: 'bt_m2_l2',
        lessonNumber: 2,
        title: 'What are Liabilities?',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Liabilities are financial obligations or debts that a business owes to outsiders—such as suppliers, banks, or the government—and must pay back in the future.',
        explanation: [
          'Just as a business owns things (Assets), almost every business also owes money to someone. In simple terms: Liabilities = What the business OWES to others.',
          'When you buy 5 laptops on 30-day credit from a wholesaler, you own the laptops (Asset), AND you owe ₹1,50,000 to the wholesaler (Liability) until you pay it off.',
          'Just like assets, liabilities are divided into Long-Term Liabilities (repaid over more than 1 year, like a 3-year Bank Loan) and Current Liabilities (paid within 1 year, like Creditors, GST Payable, and Outstanding Electricity Bills).'
        ],
        visualWalkthrough: [
          { step: 'Core Idea', title: 'Obligation to Outsiders', desc: 'Any money you must legally pay out in the future is a Liability.' },
          { step: 'Long-Term', title: 'Over 1 Year to Repay', desc: 'Example: ₹4,00,000 SBI Business Loan payable over 36 months.' },
          { step: 'Current', title: 'Due Within 1 Year', desc: 'Example: ₹75,000 owed to Lenovo Distributor in 30 days.' }
        ],
        diagram: {
          title: 'Common Liabilities at Alpha Tech Computers',
          type: 'comparison',
          leftTitle: '🏦 Long-Term Liabilities (> 1 Year)',
          leftItems: ['SBI Mudra / Business Term Loan (₹3,00,000)', 'Equipment Finance Loan over 24 months (₹80,000)'],
          rightTitle: '⏳ Current Liabilities (Due < 1 Year)',
          rightItems: ['Sundry Creditors — Suppliers owed (₹95,000)', 'GST Payable to Government (₹14,000)', 'Unpaid / Outstanding Staff Salary (₹12,000)', 'Bank Overdraft (short-term)']
        },
        examples: [
          {
            title: 'Example 1: Credit Purchase from Distributor',
            scenario: 'Alpha Tech Computers buys ₹85,000 worth of Seagate hard disks from "Southern IT Distributors" on 15 days credit.',
            breakdown: [
              'Stock Received = ₹85,000 (Asset increases)',
              'Amount Payable to Southern IT Distributors = ₹85,000 (Liability / Creditor increases)',
              'Once paid 15 days later, the Liability drops to ₹0.'
            ],
            result: 'Unpaid supplier bills are called Creditors — a classic Current Liability.'
          },
          {
            title: 'Example 2: Collected GST is a Liability!',
            scenario: 'You collect ₹5,400 as GST from a laptop buyer on behalf of the Indian Government.',
            breakdown: [
              'That ₹5,400 is NOT your shop’s income!',
              'You are holding it temporarily and must pay it to the GST portal next month.',
              'Therefore, GST Payable is a Current Liability.'
            ],
            result: 'Always remember: collected tax belongs to the government until remitted.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'To expand the shop, Ramesh takes a ₹2,00,000 loan from Canara Bank. The same week, he buys ₹60,000 of HP printers on credit from Apex Agencies, and his March electricity bill of ₹3,200 has arrived and is still unpaid on March 31. All three—₹2,00,000 Bank Loan, ₹60,000 to Apex Agencies, and ₹3,200 Outstanding Electricity—are the shop’s Liabilities totaling ₹2,63,200.',
          takeaway: 'Any unpaid bill, loan, or tax owed to outsiders is a Liability.'
        },
        keyPoints: [
          'Simple memory trick: Asset = "What You Own", Liability = "What You Owe".',
          'Suppliers you owe money to are called Sundry Creditors (Liability).',
          'Loans from banks or friends are Liabilities.',
          'Unpaid expenses at month-end (Outstanding Salary/Rent) are also Current Liabilities.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Classify Assets vs Liabilities',
          prompt: 'Look at each item in Alpha Tech Computers and mark Asset or Liability:',
          questions: [
            { q: '1. ₹2,50,000 Loan taken from Indian Bank for 3 years.', a: 'Liability (Long-Term Liability — must be repaid to the bank).' },
            { q: '2. ₹42,000 due to supplier "Chennai Peripherals" for keyboards.', a: 'Liability (Current Liability — Sundry Creditor).' },
            { q: '3. ₹28,000 cash kept in the shop safe.', a: 'Asset (Current Asset — Cash owned by the shop).' }
          ]
        },
        quiz: [
          { q: 'What is the simplest meaning of a Liability?', opts: ['Cash profit kept in the bank', 'Money or debts that the business owes to outsiders', 'Laptops displayed in glass shelves', 'Free customer warranty'], ans: 1, exp: 'Liabilities represent amounts owed by the business to outsiders (creditors, banks, tax dept).' },
          { q: 'Which of the following is a Current Liability?', opts: ['3-year Bank Loan', 'Shop Billing Computer', '₹35,000 payable to supplier within 30 days', 'Cash in Bank'], ans: 2, exp: 'Supplier payables (Sundry Creditors) due within a year are Current Liabilities.' },
          { q: 'If Alpha Tech Computers collects ₹3,600 GST from a customer, is that ₹3,600 Revenue or a Liability?', opts: ['Personal Income', 'Liability (GST Payable to Government)', 'Fixed Asset', 'Capital'], ans: 1, exp: 'GST collected on sales must be remitted to the government, making it a Current Liability.' },
          { q: 'Suppliers to whom the business owes money for credit purchases are called:', opts: ['Sundry Debtors', 'Sundry Creditors', 'Fixed Assets', 'Drawings'], ans: 1, exp: 'Creditors are suppliers we owe money to; Debtors are customers who owe us money.' },
          { q: 'March technician salary of ₹15,000 is unpaid as of March 31. What is this "Outstanding Salary"?', opts: ['Asset', 'Current Liability', 'Revenue', 'Profit'], ans: 1, exp: 'Any expense incurred but not yet paid is an unpaid obligation — a Current Liability.' }
        ]
      },
      {
        id: 'bt_m2_l3',
        lessonNumber: 3,
        title: 'What is Capital?',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Capital (Owner’s Equity) is the money, goods, or assets invested by the owner into the business to start and run it.',
        explanation: [
          'In accounting, there is a golden idea called the "Business Entity Concept": the shop and the owner are treated as two separate persons!',
          'When Ramesh puts ₹5,00,000 of his personal savings into Alpha Tech Computers to open the shop, from the shop’s viewpoint, the shop owes that ₹5,00,000 back to Ramesh. That investment is called Capital.',
          'What happens if Ramesh takes ₹10,000 cash out of the shop drawer for his personal family grocery shopping? In accounting, money or goods taken by the owner for personal use is called "Drawings"—which reduces Capital!'
        ],
        visualWalkthrough: [
          { step: 'Investment (+)', title: 'Owner Brings Money or Assets', desc: 'Ramesh invests ₹5,00,000 cash + ₹50,000 personal laptop = ₹5,50,000 Capital.' },
          { step: 'Business Profit (+)', title: 'Profits Grow Capital', desc: 'If the shop earns ₹80,000 profit, Capital grows to ₹6,30,000.' },
          { step: 'Drawings (−)', title: 'Personal Withdrawals Reduce Capital', desc: 'If Ramesh takes ₹20,000 for home use, Capital drops by ₹20,000.' }
        ],
        diagram: {
          title: 'How Owner’s Capital Changes Over Time',
          type: 'flow',
          steps: [
            { label: 'Opening Capital', sub: 'Owner invests ₹5,00,000', color: '#2563eb' },
            { label: '+ Net Profit', sub: 'Shop earns +₹80,000', color: '#059669' },
            { label: '− Drawings', sub: 'Home withdrawal −₹20,000', color: '#dc2626' },
            { label: 'Closing Capital', sub: 'Net Equity = ₹5,60,000', color: '#7c3aed' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Starting Alpha Tech Computers',
            scenario: 'Ramesh opens the shop with ₹4,00,000 in the business bank account, ₹50,000 cash, and transfers his own ₹50,000 computer table to the shop.',
            breakdown: [
              'Bank Balance Contributed = ₹4,00,000',
              'Cash Contributed = ₹50,000',
              'Furniture Contributed = ₹50,000',
              'Total Capital = ₹5,00,000'
            ],
            result: 'Capital is not only cash—any personal asset brought into the business adds to Capital!'
          },
          {
            title: 'Example 2: Owner’s Personal Withdrawal (Drawings)',
            scenario: 'Ramesh takes 1 new wireless mouse worth ₹900 from the shop shelf for his son’s school homework, plus ₹5,000 cash for home rent.',
            breakdown: [
              'Cash taken for personal use = ₹5,000',
              'Goods taken for personal use = ₹900',
              'Total Drawings = ₹5,900 (reduces Ramesh’s Capital in the shop)'
            ],
            result: 'Taking shop cash or stock for home use is recorded as Drawings, never as a shop expense.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'In his first month, Ramesh used the shop UPI QR code to pay his personal home electricity bill (₹2,500) and his daughter’s school fees (₹8,000). Initially he wondered why shop profit looked lower than expected. When shown how Drawings work, he separated those ₹10,500 under "Drawings" instead of shop expenses—immediately showing the shop’s true profit accurately!',
          takeaway: 'Never mix personal home expenses into business expenses. Track personal withdrawals separately as Drawings.'
        },
        keyPoints: [
          'Business and Owner are separate accounting entities.',
          'Capital = Owner’s investment in the business (also called Equity or Net Worth).',
          'Profits increase Capital; Losses and Drawings decrease Capital.',
          'Drawings = Cash or goods withdrawn by the owner for personal (non-business) use.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Calculate Closing Capital',
          prompt: 'Calculate Ramesh’s Closing Capital for Alpha Tech Computers:',
          questions: [
            { q: '1. Opening Capital: ₹3,00,000 | Fresh Cash Invested: ₹50,000 | Year Profit: ₹1,10,000 | Personal Drawings: ₹30,000. What is Closing Capital?', a: '₹3,00,000 + ₹50,000 + ₹1,10,000 − ₹30,000 = ₹4,30,000!' },
            { q: '2. Ramesh takes a ₹1,200 pen drive from shop stock to gift his cousin. Is it Shop Expense or Drawings?', a: 'Drawings (personal gift is not a business expense).' }
          ]
        },
        quiz: [
          { q: 'What is "Capital" in accounting?', opts: ['Only the capital city of a country', 'The money or assets invested by the owner into the business', 'Loan borrowed from SBI Bank', 'Electricity bill paid by the shop'], ans: 1, exp: 'Capital represents the owner’s investment/stake in the business.' },
          { q: 'According to the Business Entity Concept, how are the owner and the shop treated?', opts: ['As the exact same person', 'As two separate entities for accounting purposes', 'Only banks are entities', 'Only government offices are entities'], ans: 1, exp: 'Accounting treats the business separately from the owner so personal money and business money never get mixed.' },
          { q: 'When Ramesh withdraws ₹10,000 from the shop bank account to buy groceries for his home, what is it called?', opts: ['Salary Expense', 'Drawings', 'Revenue', 'Stock'], ans: 1, exp: 'Money or goods withdrawn by the owner for personal use are called Drawings.' },
          { q: 'How does Business Profit affect Capital?', opts: ['It increases Capital', 'It decreases Capital', 'It converts Capital into Debt', 'It has zero effect'], ans: 0, exp: 'Profits belong to the owner, so net profit increases Capital.' },
          { q: 'Ramesh starts his shop with ₹2,00,000 cash and a ₹40,000 personal desk. What is his initial Capital?', opts: ['₹2,00,000', '₹40,000', '₹2,40,000', '₹1,60,000'], ans: 2, exp: 'Both cash (₹2,00,000) and assets (₹40,000 desk) brought in by the owner form Capital = ₹2,40,000.' }
        ]
      },
      {
        id: 'bt_m2_l4',
        lessonNumber: 4,
        title: 'What is Revenue / Income?',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Revenue (often called Turnover or Sales) is the gross money earned by a business from selling goods or providing services to customers, plus secondary earnings like commission or bank interest.',
        explanation: [
          'Every business exists to earn Revenue! At Alpha Tech Computers, money earned from selling laptops, keyboards, and printers is Sales Revenue. Money earned from formatting PCs, removing viruses, and repairing screens is Service Income.',
          'Important distinction for beginners: Revenue is the TOTAL amount billed/earned BEFORE subtracting expenses. (Wait until we subtract expenses—what remains is Profit!)',
          'Also remember: Revenue is earned when the sale or service is completed, whether paid immediately in cash OR billed on credit!'
        ],
        visualWalkthrough: [
          { step: 'Direct Revenue', title: 'Core Shop Sales & Service Fees', desc: 'Selling laptops (₹90,000) + Repair charges (₹15,000).' },
          { step: 'Indirect Income', title: 'Secondary / Side Earnings', desc: 'Bank FD interest (₹1,200), referral commission (₹2,000), scrap cardboard sale (₹400).' },
          { step: 'Total Revenue', title: 'Sum of Earned Inflows (Excl. Loans & Capital)', desc: 'Note: Owner’s Capital and Bank Loans are NOT revenue!' }
        ],
        diagram: {
          title: 'Sources of Revenue vs Non-Revenue Inflows',
          type: 'comparison',
          leftTitle: '✅ IS Revenue / Income',
          leftItems: ['Laptop & Printer Sales (₹1,80,000)', 'Laptop Servicing & OS Setup Fees (₹32,000)', 'Commission Earned from Broadband Referral (₹2,500)', 'Savings/FD Bank Interest (₹800)'],
          rightTitle: '❌ NOT Revenue (Just Cash Inflow)',
          rightItems: ['₹2,00,000 Bank Loan Received (It’s a Liability!)', '₹1,00,000 Fresh Owner Capital (It’s Equity!)', '₹18,000 GST Collected on Bills (Payable to Govt)']
        },
        examples: [
          {
            title: 'Example 1: Separating Loan from Revenue',
            scenario: 'On Tuesday, Alpha Tech Computers received ₹45,000 from selling a laptop, ₹2,000 for laptop screen fitting, and ₹1,00,000 as a loan from Ramesh’s brother.',
            breakdown: [
              'Laptop Sale = ₹45,000 (Revenue)',
              'Screen Fitting Service = ₹2,000 (Income)',
              'Loan from brother = ₹1,00,000 (NOT Revenue — it must be repaid → Liability)'
            ],
            result: 'Total Revenue earned on Tuesday = ₹47,000 (NOT ₹1,47,000!).'
          },
          {
            title: 'Example 2: Credit Sale Counts as Revenue Now',
            scenario: 'Alpha Tech Computers upgrades RAM in 5 school computers on March 28 for ₹12,500. The school promises to pay on April 5.',
            breakdown: [
              'Service was completed on March 28.',
              'Therefore, March Revenue = ₹12,500 (even though cash arrives in April).'
            ],
            result: 'Under modern accounting (Accrual Concept), revenue is recognized when earned, not just when cash arrives.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'At the end of June, Divya happily tells Ramesh: "Sir, our sales revenue this month is ₹2,10,000!" Ramesh checks carefully and discovers ₹50,000 inside that ₹2,10,000 was actually money Ramesh deposited from his personal FD, and ₹20,000 was GST tax collected from buyers! Removing those two, the shop’s true Revenue is ₹1,40,000.',
          takeaway: 'Never count Owner Capital, Loans, or Collected GST inside your business Revenue.'
        },
        keyPoints: [
          'Direct Revenue comes from main operations (Sales + Service Fees).',
          'Indirect Income comes from side activities (Commission, Interest, Discount Received).',
          'Loans borrowed and Owner Capital are NOT Revenue.',
          'Revenue is NOT the same as Profit (Expenses haven’t been deducted yet!).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Find the True Revenue',
          prompt: 'Calculate Alpha Tech Computers’ total Revenue from this week’s cash inflows:',
          questions: [
            { q: 'Items: Cash Sales ₹40,000 | Credit Sales ₹25,000 | Laptop Repair Fees ₹8,000 | Bank Loan ₹50,000 | Bank Interest ₹500. What is Total Revenue?', a: '₹40,000 + ₹25,000 + ₹8,000 + ₹500 = ₹73,500! (Bank Loan ₹50,000 is excluded because it is a Liability).' }
          ]
        },
        quiz: [
          { q: 'Which of the following is Revenue for a computer sales & service shop?', opts: ['Taking a ₹2,00,000 bank loan', 'Earning ₹3,500 by repairing two laptops', 'Owner bringing ₹50,000 personal cash', 'Paying ₹10,000 shop rent'], ans: 1, exp: 'Money earned from core sales or servicing operations is Revenue.' },
          { q: 'If Alpha Tech Computers delivers ₹20,000 of accessories on credit today and gets paid next month, when is the Revenue recorded?', opts: ['Today, when the sale is completed', 'Only next year', 'Never', 'Half today and half next year'], ans: 0, exp: 'Revenue is recognized when goods/services are delivered (Accrual Principle).' },
          { q: 'Which cash inflow is NOT Revenue?', opts: ['Cash Sales of keyboards', 'Annual maintenance service fee', 'Bank Loan credited to shop account', 'Commission earned'], ans: 2, exp: 'A Bank Loan must be repaid, so it is a Liability, not earned Revenue.' },
          { q: 'Is Revenue the exact same thing as Profit?', opts: ['Yes, always identical', 'No — Profit is what remains AFTER subtracting expenses from Revenue', 'Profit is always bigger than Revenue', 'Revenue means expenses'], ans: 1, exp: 'Revenue is gross inflow before costs; Profit = Revenue minus Expenses.' },
          { q: 'Earning ₹1,200 interest from the shop’s business Fixed Deposit is an example of:', opts: ['Fixed Asset', 'Indirect Income', 'Liability', 'Drawings'], ans: 1, exp: 'Bank interest is secondary/non-core income, classified as Indirect Income.' }
        ]
      },
      {
        id: 'bt_m2_l5',
        lessonNumber: 5,
        title: 'What are Expenses?',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Expenses are the costs incurred by a business in its day-to-day operations in order to earn revenue—such as purchasing goods for resale, shop rent, salaries, electricity, and internet bills.',
        explanation: [
          'To earn money, a business must first spend money! You cannot sell laptops without buying them from wholesalers, and you cannot keep the shop open without paying rent, Wi-Fi, electricity, and technician wages.',
          'Just like Revenue, Expenses come in two types: Direct Expenses (costs directly tied to buying or preparing goods for sale, like Purchase of Laptops, Freight/Transport charges to bring stock to the shop) and Indirect Expenses (general office/shop running costs like Shop Rent, Staff Salary, Electricity, Printing & Stationery, Marketing Flyers).',
          'Important: Buying a ₹40,000 billing computer is an ASSET (lasts 5 years), whereas paying a ₹1,500 monthly internet bill is an EXPENSE (consumed right away in that month).'
        ],
        visualWalkthrough: [
          { step: 'Check Benefit Life', title: 'Used Up Quickly vs Multi-Year?', desc: 'Electricity (used this month) = Expense. AC Unit (used 5 years) = Asset.' },
          { step: 'Direct Expense', title: 'Linked to Stock/Purchases', desc: 'Cost of goods bought + delivery freight inward.' },
          { step: 'Indirect Expense', title: 'Shop Running & Admin Costs', desc: 'Rent, Salaries, Telephone/Wi-Fi, Tea/Coffee for visitors.' }
        ],
        diagram: {
          title: 'Expense vs Asset — How Beginners Tell Them Apart',
          type: 'comparison',
          leftTitle: '💸 Expense (Consumed Short-Term)',
          leftItems: ['Shop Monthly Rent: ₹15,000', 'Technician Monthly Salary: ₹14,000', 'Electricity & Internet Bill: ₹3,500', 'Courier Delivery Charges: ₹800'],
          rightTitle: '🏢 Asset (Lasts Many Years)',
          rightItems: ['Purchase of Shop Furniture: ₹45,000', 'Purchase of Split AC: ₹36,000', 'Oscilloscope Repair Machine: ₹25,000', 'Shop Inverter & Battery: ₹18,000']
        },
        examples: [
          {
            title: 'Example 1: Monthly Running Expenses of Alpha Tech Computers',
            scenario: 'During July, the shop pays: Rent ₹15,000, Staff Salary ₹22,000, EB Bill ₹2,800, Wi-Fi ₹1,200, and Freight to bring laptops from Chennai ₹1,500.',
            breakdown: [
              'Direct Expense: Freight Inward = ₹1,500',
              'Indirect Expenses: Rent (₹15,000) + Salary (₹22,000) + EB (₹2,800) + Wi-Fi (₹1,200) = ₹41,000',
              'Total Operating Expenses = ₹42,500'
            ],
            result: 'Knowing Direct vs Indirect expenses is essential later in Tally for Trading vs P&L Accounts!'
          },
          {
            title: 'Example 2: Unpaid Expense Still Counts This Month!',
            scenario: 'March technician salary of ₹15,000 is unpaid on March 31 (will be paid on April 3).',
            breakdown: [
              'The technician already worked in March to help the shop earn March income.',
              'So ₹15,000 is recorded as March Salary Expense (and Outstanding Salary Liability until paid).'
            ],
            result: 'Expenses are recorded in the period they belong to, even if paid slightly later.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh buys a new ₹32,000 Split AC for the service room AND pays ₹2,400 for this month’s electricity bill. When learning accounting, he discovers a huge rule: the ₹32,000 AC is NOT subtracted as an expense in one month—it goes onto the Balance Sheet as a Fixed Asset! Only the ₹2,400 EB bill is an expense right away.',
          takeaway: 'Money spent on short-term running costs = Expense. Money spent buying long-life property/equipment = Asset.'
        },
        keyPoints: [
          'Expenses are costs spent to generate Revenue.',
          'Direct Expenses relate to purchases/production (Freight Inward, Wages).',
          'Indirect Expenses relate to office, selling & admin (Rent, Salary, Ads, EB).',
          'Owner’s personal spending (Drawings) is NOT a business expense.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Classify Expense vs Asset',
          prompt: 'Label each payment at Alpha Tech Computers as Direct Expense, Indirect Expense, or Fixed Asset:',
          questions: [
            { q: '1. ₹1,200 lorry transport charge to bring 10 computer monitors to the shop.', a: 'Direct Expense (Freight Inward — directly tied to bringing goods for sale).' },
            { q: '2. ₹1,800 spent on Instagram ads to promote laptop servicing.', a: 'Indirect Expense (Advertisement / Selling expense).' },
            { q: '3. ₹28,000 spent buying a heavy-duty glass display showcase.', a: 'Fixed Asset (long-term furniture used for many years).' }
          ]
        },
        quiz: [
          { q: 'Which of the following is an Expense rather than an Asset?', opts: ['Cash in bank', 'Monthly shop rent of ₹15,000', 'Display glass showcase bought for 5 years', '10 laptops kept for resale'], ans: 1, exp: 'Monthly shop rent is consumed during the month to operate the shop, making it an Indirect Expense.' },
          { q: 'Transport / freight charges paid to bring laptops from the distributor to your shop are classified as:', opts: ['Direct Expense', 'Indirect Income', 'Capital', 'Liability'], ans: 0, exp: 'Costs directly incurred in bringing goods to the place of sale are Direct Expenses.' },
          { q: 'Ramesh spends ₹40,000 buying a shop billing desk that will last 8 years. Is it an Expense or a Fixed Asset?', opts: ['Monthly Expense', 'Fixed Asset', 'Drawings', 'Revenue'], ans: 1, exp: 'Long-term durable items used to operate the business are Fixed Assets.' },
          { q: 'If staff salary for March is paid on April 2, which month’s Profit & Loss should include that salary expense?', opts: ['March', 'December', 'Never record it', 'April next year'], ans: 0, exp: 'Expenses belong to the period in which the service/benefit was received (March).' },
          { q: 'Which of these is an Indirect Expense for Alpha Tech Computers?', opts: ['Electricity bill & Facebook Ads', 'Owner’s family movie tickets', 'Bank Loan principal repayment', 'Cash deposited into SBI'], ans: 0, exp: 'Electricity and advertising are Indirect Expenses of running and promoting the shop.' }
        ]
      },
      {
        id: 'bt_m2_l6',
        lessonNumber: 6,
        title: 'What is Profit and Loss?',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Profit is the surplus remaining when Total Revenue exceeds Total Expenses. Loss occurs when Total Expenses exceed Total Revenue over a specific period.',
        explanation: [
          'This is the scorecard every business owner cares about most! Every month or year, accounting compares how much money came IN from operations (Revenue) vs how much cost went OUT to run operations (Expenses).',
          'Formula: Profit or Loss = Total Revenue − Total Expenses.',
          'Also, businesses look at two levels of profit: Gross Profit (Sales minus Cost of Goods Sold & Direct Expenses — showing how profitable the products themselves are) and Net Profit (Gross Profit minus all Indirect shop expenses like Rent, Salary, Electricity — showing the owner’s final clean earning!).'
        ],
        visualWalkthrough: [
          { step: 'Step 1', title: 'Calculate Total Revenue', desc: 'Sales + Service Income (e.g., ₹2,50,000).' },
          { step: 'Step 2', title: 'Subtract Purchase & Direct Costs', desc: '₹2,50,000 − ₹1,60,000 Cost of Goods = ₹90,000 Gross Profit.' },
          { step: 'Step 3', title: 'Subtract Shop Running Expenses', desc: '₹90,000 − ₹45,000 (Rent/Salary/EB) = ₹45,000 Net Profit!' }
        ],
        diagram: {
          title: 'From Total Sales to Final Net Profit',
          type: 'flow',
          steps: [
            { label: 'Sales + Service', sub: '₹2,50,000', color: '#2563eb' },
            { label: '− Purchase Cost', sub: '−₹1,60,000', color: '#f59e0b' },
            { label: '= Gross Profit', sub: '₹90,000', color: '#089691' },
            { label: '− Rent/Salary/EB', sub: '−₹45,000', color: '#dc2626' },
            { label: '= Net Profit', sub: '₹45,000 🎉', color: '#059669' }
          ]
        },
        examples: [
          {
            title: 'Example 1: A Profitable Month (August)',
            scenario: 'In August, Alpha Tech Computers sells laptops & accessories for ₹3,00,000 and collects ₹30,000 for repairs. Cost of laptops/parts sold = ₹2,20,000. Shop rent, salaries, and EB = ₹52,000.',
            breakdown: [
              'Total Revenue = ₹3,00,000 + ₹30,000 = ₹3,30,000',
              'Gross Profit = ₹3,30,000 − ₹2,20,000 = ₹1,10,000',
              'Net Profit = ₹1,10,000 − ₹52,000 = ₹58,000'
            ],
            result: 'Net Profit = ₹58,000! (Owner’s Capital increases by ₹58,000).'
          },
          {
            title: 'Example 2: A Slow Month Resulting in Loss (May Lock / Off-Season)',
            scenario: 'In a slow month, total revenue is only ₹95,000. Stock cost is ₹70,000, and fixed shop rent + salaries + EB total ₹48,000.',
            breakdown: [
              'Total Revenue = ₹95,000',
              'Total Costs & Expenses = ₹70,000 + ₹48,000 = ₹1,18,000',
              'Net Result = ₹95,000 − ₹1,18,000 = −₹23,000'
            ],
            result: 'Net Loss = ₹23,000 (because total expenses exceeded revenue by ₹23,000).'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh buys a Lenovo laptop for ₹38,000 and sells it for ₹43,000. He thinks, "Awesome, I made ₹5,000 profit!" His accountant smiles and explains: "₹5,000 is your Gross Profit on that laptop. Once you pay your daily share of ₹15,000 rent, ₹20,000 salaries, and ₹3,000 electricity, your actual Net Profit is around ₹2,200." Understanding both numbers stops Ramesh from giving too much discount!',
          takeaway: 'Never give discounts based only on Gross Profit—always remember Net Profit has to pay Rent, Salaries, and Bills!'
        },
        keyPoints: [
          'If Revenue > Expenses → Net Profit.',
          'If Expenses > Revenue → Net Loss.',
          'Gross Profit = Sales − Direct Cost of Goods Sold.',
          'Net Profit = Gross Profit + Other Income − Indirect Expenses.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Find Gross Profit & Net Profit',
          prompt: 'Calculate Gross Profit and Net Profit for Alpha Tech Computers:',
          questions: [
            { q: '1. Sales = ₹2,00,000 | Cost of Goods Sold = ₹1,45,000 | Rent & Salaries = ₹35,000. Find Gross Profit & Net Profit.', a: 'Gross Profit = ₹2,00,000 − ₹1,45,000 = ₹55,000. Net Profit = ₹55,000 − ₹35,000 = ₹20,000.' },
            { q: '2. Sales = ₹80,000 | Cost of Goods Sold = ₹65,000 | Rent & Salaries = ₹25,000. Profit or Loss?', a: 'Gross Profit = ₹15,000, Net Loss = ₹10,000 (₹15,000 − ₹25,000 = −₹10,000).' }
          ]
        },
        quiz: [
          { q: 'What is the basic formula for Profit or Loss?', opts: ['Assets + Liabilities', 'Total Revenue − Total Expenses', 'Cash + Bank Loan', 'Sales × 18%'], ans: 1, exp: 'Profit or Loss is calculated by subtracting Total Expenses from Total Revenue.' },
          { q: 'If Alpha Tech Computers earns ₹1,50,000 and total expenses are ₹1,62,000, the business has a:', opts: ['Net Profit of ₹12,000', 'Net Loss of ₹12,000', 'Zero Profit', 'Gross Profit of ₹3,12,000'], ans: 1, exp: 'Since expenses (₹1,62,000) are higher than revenue (₹1,50,000), there is a Net Loss of ₹12,000.' },
          { q: 'What is "Gross Profit"?', opts: ['Revenue minus only Indirect Rent', 'Sales Revenue minus Cost of Goods Sold & Direct Expenses', 'Cash kept in pocket', 'Total Bank Balance'], ans: 1, exp: 'Gross Profit measures core trading margin: Sales minus direct cost of items sold.' },
          { q: 'Why shouldn’t a shopkeeper give a ₹4,000 discount on a laptop that only has ₹5,000 Gross Profit?', opts: ['Because ₹1,000 left may not cover shop rent, electricity, and staff salary, leading to Net Loss', 'Because discounts are illegal', 'Because laptops cannot be discounted', 'Because Gross Profit means Liability'], ans: 0, exp: 'Indirect expenses like rent and salaries still must be paid out of Gross Profit to reach Net Profit.' },
          { q: 'Which of these increases the owner’s Capital at year-end?', opts: ['Net Loss', 'Net Profit', 'Buying furniture on credit', 'Taking a bank loan'], ans: 1, exp: 'Net Profit belongs to the owner and increases Closing Capital.' }
        ]
      },
      {
        id: 'bt_m2_l7',
        lessonNumber: 7,
        title: 'What is the Accounting Equation?',
        duration: '8 min • Reading, Visual & 5-Q Quiz',
        definition: 'The Accounting Equation states that at every single moment in a business: Assets = Liabilities + Capital. What the business owns must always equal who supplied the money for it (Outsiders + Owner).',
        explanation: [
          'This single equation—Assets = Liabilities + Capital—is the foundation of ALL modern accounting and Tally Prime!',
          'Think about it logically: Suppose you see ₹7,00,000 worth of cash, stock, and furniture inside Alpha Tech Computers (Assets = ₹7,00,000). Where did all that stuff come from? There are only two possible sources in the universe: either the Owner put money in (Capital), OR outsiders lent money/credit (Liabilities)!',
          'For example, if Ramesh put ₹5,00,000 (Capital) and borrowed ₹2,00,000 from the bank (Liability), then total Assets MUST be ₹7,00,000! Every transaction keeps both sides of the equation 100% balanced like a weighing scale.'
        ],
        visualWalkthrough: [
          { step: 'Event 1', title: 'Ramesh Invests ₹5,00,000 Cash', desc: 'Assets (Cash +₹5,00,000) = Liabilities (₹0) + Capital (+₹5,00,000).' },
          { step: 'Event 2', title: 'Buys ₹1,00,000 Laptops on Credit', desc: 'Assets (Cash ₹5L + Stock ₹1L = ₹6L) = Liabilities (₹1L) + Capital (₹5L).' },
          { step: 'Event 3', title: 'Buys ₹40,000 Desk for Cash', desc: 'Assets (Cash −₹40K, Furniture +₹40K → still ₹6L!) = Liabilities (₹1L) + Capital (₹5L).' }
        ],
        diagram: {
          title: 'The Golden Balance Scale: Assets = Liabilities + Capital',
          type: 'equation',
          left: { label: 'ASSETS (What Business Owns)', items: ['Cash: ₹4,60,000', 'Laptop Stock: ₹1,00,000', 'Furniture: ₹40,000'], total: '₹6,00,000' },
          rightA: { label: 'LIABILITIES (Owed to Outsiders)', items: ['Supplier Creditor: ₹1,00,000'], total: '₹1,00,000' },
          rightB: { label: 'CAPITAL (Owner’s Stake)', items: ['Ramesh Capital: ₹5,00,000'], total: '₹5,00,000' }
        },
        examples: [
          {
            title: 'Example 1: Finding Missing Capital',
            scenario: 'On March 31, Alpha Tech Computers has total Assets of ₹8,50,000 and owes ₹2,50,000 in Liabilities (Bank Loan + Creditors). What is Ramesh’s Capital?',
            breakdown: [
              'Formula: Assets = Liabilities + Capital',
              '₹8,50,000 = ₹2,50,000 + Capital',
              'Capital = ₹8,50,000 − ₹2,50,000 = ₹6,00,000'
            ],
            result: 'Ramesh’s Capital (Net Worth) in the shop is ₹6,00,000!'
          },
          {
            title: 'Example 2: Paying Off a Supplier Liability',
            scenario: 'Continuing from above (Assets ₹8,50,000 = Liabilities ₹2,50,000 + Capital ₹6,00,000), Ramesh pays ₹50,000 cash to clear a supplier bill.',
            breakdown: [
              'Cash Asset decreases by ₹50,000 → New Assets = ₹8,00,000',
              'Creditor Liability decreases by ₹50,000 → New Liabilities = ₹2,00,000',
              'Check Equation: ₹8,00,000 = ₹2,00,000 + ₹6,00,000 ✅'
            ],
            result: 'Both sides dropped by ₹50,000, so the equation stays 100% balanced!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh opens Tally Prime later and checks the "Balance Sheet" report, he will notice the left side (Liabilities + Capital) and right side (Assets) always have the EXACT SAME grand total to the last rupee. That magic isn’t luck—it is because every single voucher obeys Assets = Liabilities + Capital!',
          takeaway: 'If your Balance Sheet doesn’t tally, it means one side of the Accounting Equation was entered wrong.'
        },
        keyPoints: [
          'Core Formula: Assets = Liabilities + Capital.',
          'Derived Formula: Capital = Assets − Liabilities (Owner’s Net Worth).',
          'Derived Formula: Liabilities = Assets − Capital.',
          'Every transaction changes at least two items so the equation ALWAYS stays equal.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Solve the Accounting Equation',
          prompt: 'Find the missing value using Assets = Liabilities + Capital:',
          questions: [
            { q: '1. Assets = ₹4,50,000 | Capital = ₹3,20,000 | Liabilities = ?', a: 'Liabilities = ₹4,50,000 − ₹3,20,000 = ₹1,30,000.' },
            { q: '2. Alpha Tech buys a ₹30,000 printer on credit. Does the total of Assets increase, decrease, or stay same?', a: 'Assets increase by ₹30,000 (Stock/Equipment) AND Liabilities increase by ₹30,000 (Creditor) — both sides balance!' }
          ]
        },
        quiz: [
          { q: 'Which is the correct Accounting Equation?', opts: ['Assets + Liabilities = Capital', 'Assets = Liabilities + Capital', 'Capital = Assets + Liabilities', 'Revenue = Assets − Capital'], ans: 1, exp: 'Assets always equal Liabilities plus Owner’s Capital.' },
          { q: 'If Alpha Tech Computers has Assets of ₹10,00,000 and Liabilities of ₹3,50,000, what is Capital?', opts: ['₹13,50,000', '₹6,50,000', '₹3,50,000', '₹10,00,000'], ans: 1, exp: 'Capital = Assets (₹10,00,000) − Liabilities (₹3,50,000) = ₹6,50,000.' },
          { q: 'When an owner invests ₹1,00,000 cash into the shop, which two items increase?', opts: ['Cash (Asset) and Capital', 'Rent Expense and Liability', 'Bank Loan and Stock', 'Sales and Drawings'], ans: 0, exp: 'Cash asset rises by ₹1,00,000 and Owner’s Capital rises by ₹1,00,000.' },
          { q: 'If the business pays ₹25,000 cash to repay part of its Bank Loan, what happens?', opts: ['Only Assets decrease', 'Both Cash (Asset) and Bank Loan (Liability) decrease by ₹25,000', 'Capital increases', 'Expenses double'], ans: 1, exp: 'Both sides drop by ₹25,000, keeping the equation balanced.' },
          { q: 'Why does a Tally Balance Sheet always show equal totals on both sides?', opts: ['Because Tally rounds off numbers', 'Because every transaction keeps Assets = Liabilities + Capital balanced', 'Because expenses are ignored', 'Only on March 31'], ans: 1, exp: 'Double-entry accounting ensures the Accounting Equation holds true after every entry.' }
        ]
      }
    ]
  },
  {
    id: 'before_tally_m3',
    moduleNumber: 3,
    title: 'Module 3: Types of Accounts',
    description: 'Understand the 3 Golden Account Categories—Personal, Real, and Nominal—and learn the Three Golden Rules of Accounting with step-by-step computer shop examples.',
    lessons: [
      {
        id: 'bt_m3_l1',
        lessonNumber: 1,
        title: 'Introduction to Types of Accounts',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'An Account is a summarized record of all transactions relating to a particular person, asset, expense, or income. Under the traditional Indian system, all accounts fall into three types: Personal, Real, and Nominal.',
        explanation: [
          'Suppose Alpha Tech Computers had 500 transactions this year. If everything was dumped into one list, finding "How much cash is left?" or "How much rent did we pay?" would take hours!',
          'So accounting creates a separate "Account" (like a labeled folder) for each item: Cash Account, Shop Rent Account, HDFC Bank Account, Supplier Lenovo Account, Sales Account.',
          'To know which rule applies to each folder, all accounts in the business world are classified into just 3 simple families: Personal (People/Companies), Real (Things/Property), and Nominal (Expenses/Incomes).'
        ],
        visualWalkthrough: [
          { step: 'Family 1', title: 'Personal Accounts', desc: 'People, Customers, Suppliers, Companies, Banks (e.g., Ramesh Capital, SBI Bank, Kiran).' },
          { step: 'Family 2', title: 'Real Accounts', desc: 'Assets & Property you can touch or value (e.g., Cash, Furniture, Laptops, Building).' },
          { step: 'Family 3', title: 'Nominal Accounts', desc: 'Expenses, Losses, Incomes & Gains (e.g., Rent, Salary, Electricity, Sales, Repair Income).' }
        ],
        diagram: {
          title: 'The 3 Families of Accounts',
          type: 'cards',
          cards: [
            { title: '1. Personal Account', desc: 'People, Businesses & Banks (Customers, Suppliers, Owner, SBI)', badge: 'WHO', color: '#2563eb' },
            { title: '2. Real Account', desc: 'Cash, Furniture, Equipment, Stock, Land & Patents', badge: 'WHAT WE OWN', color: '#059669' },
            { title: '3. Nominal Account', desc: 'Salaries, Rent, Sales, Purchases, Interest, Discounts', badge: 'PROFIT & LOSS', color: '#7c3aed' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Classifying 3 Everyday Shop Accounts',
            scenario: 'Pick three ledger names inside Alpha Tech Computers: "HDFC Bank A/c", "Cash A/c", and "Shop Rent A/c".',
            breakdown: [
              'HDFC Bank A/c → Banking institution (artificial person) → Personal Account',
              'Cash A/c → Tangible asset/currency → Real Account',
              'Shop Rent A/c → Monthly expense → Nominal Account'
            ],
            result: 'Every single account in Tally fits neatly into one of these 3 types!'
          },
          {
            title: 'Example 2: Customer Name vs Product',
            scenario: 'Customer "Rohan Electronics" buys a ₹32,000 printer on credit.',
            breakdown: [
              '"Rohan Electronics A/c" = Name of a customer firm → Personal Account',
              '"Sales A/c" = Revenue earned by the shop → Nominal Account'
            ],
            result: 'Notice how one transaction involves two different types of accounts!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh sets up Tally Prime later, he creates Ledgers like Cash, Canara Bank, Capital, Office Rent, Sales, Purchases, and TechZone Suppliers. Before clicking Create in Tally, knowing whether a ledger is Personal, Real, or Nominal tells him both its Group AND whether to Debit or Credit it!',
          takeaway: 'Ask: Is it a Person/Company? (Personal) | Is it Cash/Property? (Real) | Is it an Expense or Income? (Nominal).'
        },
        keyPoints: [
          'Every business event affects at least two accounts.',
          'Traditional Accounting groups ALL accounts into Personal, Real, or Nominal.',
          'Personal = Persons/Companies; Real = Property/Cash; Nominal = Expenses/Losses/Incomes/Gains.',
          'Classifying the account correctly is Step 1 before applying Debit and Credit.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Sort Into Personal, Real, or Nominal',
          prompt: 'Classify these 3 accounts from Alpha Tech Computers:',
          questions: [
            { q: '1. Technician Salary Account', a: 'Nominal Account (it is an expense).' },
            { q: '2. Furniture & Display Shelves Account', a: 'Real Account (it is tangible property/asset).' },
            { q: '3. Apex Computers (Supplier) Account', a: 'Personal Account (it is a business firm).' }
          ]
        },
        quiz: [
          { q: 'Under Traditional Accounting, how many main types of accounts exist?', opts: ['Two', 'Three (Personal, Real, Nominal)', 'Five', 'Ten'], ans: 1, exp: 'All accounts are grouped into three types: Personal, Real, and Nominal.' },
          { q: 'What is a "Ledger Account" in simple words?', opts: ['A single summary folder tracking all transactions of one person or item', 'A calculator button', 'A GST fine', 'An internet password'], ans: 0, exp: 'An account groups all transactions related to a specific item (like Cash or Rent) in one place.' },
          { q: 'Which category does "Cash Account" belong to?', opts: ['Personal Account', 'Real Account', 'Nominal Account', 'None'], ans: 1, exp: 'Cash is tangible property/asset, so it is a Real Account.' },
          { q: 'Which category does "Electricity Expense Account" belong to?', opts: ['Personal Account', 'Real Account', 'Nominal Account', 'Capital Account'], ans: 2, exp: 'Expenses and incomes belong to Nominal Accounts.' },
          { q: 'Which category does "SBI Bank Account" belong to?', opts: ['Personal Account (Artificial Person)', 'Real Account', 'Nominal Account', 'Liability Account only'], ans: 0, exp: 'Banks and companies are artificial legal persons, so their accounts are Personal Accounts.' }
        ]
      },
      {
        id: 'bt_m3_l2',
        lessonNumber: 2,
        title: 'Personal Account',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Personal Accounts relate to human beings, companies, firms, organizations, banks, or capital/drawings representing the owner.',
        explanation: [
          'Whenever an account has the name of a person, customer, supplier, company, school, hospital, or bank, it is a Personal Account.',
          'Accountants group Personal Accounts into 3 easy subtypes: Natural Personal (real humans like "Suresh", "Anitha"), Artificial Personal (registered companies, schools, banks like "HDFC Bank", "Dell India Pvt Ltd", "St. Mary’s School"), and Representative Personal (accounts representing amounts owed to or paid ahead for people, like "Outstanding Salary A/c", "Prepaid Rent A/c", "Capital A/c", "Drawings A/c").',
          'Memory shortcut: Personal = Anyone who can receive or give money, sign contracts, or owe/be owed a balance!'
        ],
        visualWalkthrough: [
          { step: 'Subtype 1', title: 'Natural Personal', desc: 'Living humans: Customer Karthik A/c, Supplier Mani A/c.' },
          { step: 'Subtype 2', title: 'Artificial Personal', desc: 'Companies, Banks, Institutions: Lenovo India, Canara Bank, City Hospital.' },
          { step: 'Subtype 3', title: 'Representative Personal', desc: 'Ramesh Capital A/c, Drawings A/c, Outstanding Salary A/c, Prepaid Rent A/c.' }
        ],
        diagram: {
          title: '3 Types of Personal Accounts (with Shop Examples)',
          type: 'cards',
          cards: [
            { title: 'Natural Personal', desc: 'Customer Arun A/c, Technician Vijay A/c', badge: 'Humans', color: '#2563eb' },
            { title: 'Artificial Personal', desc: 'HDFC Bank A/c, HP India Pvt Ltd, Vetri College', badge: 'Firms / Banks', color: '#059669' },
            { title: 'Representative Personal', desc: 'Ramesh Capital A/c, Drawings A/c, Outstanding Rent A/c', badge: 'On Behalf Of', color: '#7c3aed' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Bank Account is Personal (NOT Real!)',
            scenario: 'Many students think "Bank Account" is a Real Account because money is inside it. Why is HDFC Bank A/c a Personal Account?',
            breakdown: [
              'Cash in your hand is currency (Real Account).',
              'HDFC Bank is a registered banking company holding your money and owing it to you.',
              'Therefore, HDFC Bank A/c = Artificial Personal Account!'
            ],
            result: 'Always remember: Cash = Real Account; Bank = Personal Account.'
          },
          {
            title: 'Example 2: Outstanding Salary Account',
            scenario: 'On March 31, Alpha Tech Computers has not yet paid ₹12,000 salary to technician Ajay.',
            breakdown: [
              '"Salary A/c" alone = Expense (Nominal Account).',
              '"Outstanding Salary A/c" represents the amount owed TO Ajay → Representative Personal Account!'
            ],
            result: 'Adding "Outstanding" or "Prepaid" turns an expense into a Representative Personal Account!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Alpha Tech Computers deals with customer "Neha Boutique" (credit sale), supplier "Redington Distributors" (credit purchase), "SBI Current Account" (UPI receipts), and "Ramesh Capital Account". Even though only Neha is named after an individual person, ALL four represent people or legal entities—so ALL four are Personal Accounts!',
          takeaway: 'Any person, shop, company, institution, bank, Capital, Drawings, or Outstanding/Prepaid account is a Personal Account.'
        },
        keyPoints: [
          'Personal Accounts cover humans AND organizations (banks, suppliers, schools, companies).',
          'Owner’s Capital A/c and Drawings A/c are Personal Accounts (representing the owner).',
          'Outstanding/Prepaid accounts represent money owed to/from people → Representative Personal.',
          'Remember: Bank Account = Personal Account.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Identify the Personal Subtype',
          prompt: 'Which Personal Account subtype is each of these?',
          questions: [
            { q: '1. ICICI Bank Current Account', a: 'Artificial Personal Account (created by law as a banking company).' },
            { q: '2. Customer Meena Account', a: 'Natural Personal Account (an individual human).' },
            { q: '3. Prepaid Shop Insurance Account', a: 'Representative Personal Account (represents advance paid to insurer).' }
          ]
        },
        quiz: [
          { q: 'Which of the following is an Artificial Personal Account?', opts: ['Cash Account', 'Furniture Account', 'Canara Bank Account', 'Rent Account'], ans: 2, exp: 'Banks, companies, and institutions are artificial legal persons.' },
          { q: 'Which Personal Account subtype represents the business owner’s investment?', opts: ['Capital Account (Representative Personal)', 'Real Account', 'Nominal Account', 'Sales Account'], ans: 0, exp: 'Capital Account represents the owner’s stake in the business and is a Personal Account.' },
          { q: '"Outstanding Electricity Bill A/c" (unpaid bill owed to TNEB) is what type of account?', opts: ['Real Account', 'Nominal Account', 'Representative Personal Account', 'Fixed Asset'], ans: 2, exp: 'Adding Outstanding/Prepaid links the expense to a person/company owed, making it Representative Personal.' },
          { q: 'Which list contains ONLY Personal Accounts?', opts: ['Customer Ravi, Redington Pvt Ltd, HDFC Bank, Capital', 'Cash, Rent, Furniture, Sales', 'Laptops, Salary, Electricity, Cash', 'Purchase, Sales, Stationery, Cash'], ans: 0, exp: 'Ravi, Redington, HDFC Bank, and Capital all represent people or legal organizations.' },
          { q: 'True or False: Cash Account is a Personal Account.', opts: ['True', 'False — Cash is a Real Account'], ans: 1, exp: 'Cash is a physical asset (Real Account), whereas Bank is an institution (Personal Account).' }
        ]
      },
      {
        id: 'bt_m3_l3',
        lessonNumber: 3,
        title: 'Real Account',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Real Accounts relate to all assets and properties owned by the business—whether physical items you can touch (like Cash, Furniture, Laptops) or non-physical rights with business value (like Goodwill, Software Licenses).',
        explanation: [
          'If you can point at something owned by Alpha Tech Computers and say "We own this property or cash", that is a Real Account!',
          'There are two subtypes: Tangible Real Accounts (things you can see and touch: Cash, Building, Furniture, Machinery, Computers, Stock) and Intangible Real Accounts (valuable business assets you cannot physically touch: Goodwill/brand reputation, Trademarks, Patents, Copyrights, Paid Software Licenses).',
          'Key Exception Remembered Earlier: Debtors and Bank Balances are assets on the Balance Sheet, YET under Traditional 3-type classification, Customer Names and Banks are Personal Accounts, NOT Real Accounts!'
        ],
        visualWalkthrough: [
          { step: 'Tangible Real', title: 'Physical Things You Can Touch', desc: 'Cash, Furniture, Computers, Printers, Land, Stock.' },
          { step: 'Intangible Real', title: 'Valuable Non-Physical Rights', desc: 'Tally Prime Paid License, Brand Logo Trademark, Goodwill.' },
          { step: 'Watch Out!', title: 'Not Bank or Customer Names', desc: 'Bank & Debtors are Assets, but classified as Personal Accounts.' }
        ],
        diagram: {
          title: 'Tangible vs Intangible Real Accounts',
          type: 'comparison',
          leftTitle: '🪑 Tangible Real Accounts (Touchable)',
          leftItems: ['Cash in Hand (₹25,000)', 'Display Counters & Chairs (₹45,000)', 'Repair Testing Equipment (₹30,000)', 'Land & Shop Building (if owned)'],
          rightTitle: '✨ Intangible Real Accounts (Non-Physical Value)',
          rightItems: ['Goodwill (Shop’s trusted reputation)', 'Alpha Tech Registered Trademark/Logo', 'Official Software Licenses / Patents']
        },
        examples: [
          {
            title: 'Example 1: Buying Shop Furniture with Cash',
            scenario: 'Alpha Tech Computers buys a ₹18,000 glass cabinet and pays ₹18,000 cash.',
            breakdown: [
              'Furniture Account → Physical asset → Real Account',
              'Cash Account → Physical currency → Real Account',
              'Both accounts in this transaction are Real Accounts!'
            ],
            result: 'One Real Asset (Furniture) comes in; another Real Asset (Cash) goes out.'
          },
          {
            title: 'Example 2: Buying Registered Trademark / Software',
            scenario: 'Ramesh pays ₹12,000 to legally register the "Alpha Tech" logo trademark for 10 years.',
            breakdown: [
              'Can you touch a Trademark? No.',
              'Does the business own it with long-term value? Yes!',
              'Trademark Account = Intangible Real Account.'
            ],
            result: 'Valuable legal rights owned long-term are Intangible Real Accounts.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh buys a ₹22,000 Official Tally Prime Gold License and a ₹15,000 wooden repair table, both are owned for multi-year business use. The wooden table is a Tangible Real Account, and the paid Tally software license/ownership right is an Intangible Real Account.',
          takeaway: 'Real Accounts cover Cash, Physical Property, and Valuable Intangible Rights (except Bank and Debtors, which are Personal).'
        },
        keyPoints: [
          'Real Accounts = Assets/Properties (Cash, Furniture, Equipment, Land, Patents, Goodwill).',
          'Tangible Real = Physical objects you can touch and see.',
          'Intangible Real = Valuable legal rights/reputation (Goodwill, Patents, Trademarks).',
          'Bank and Debtors are Personal Accounts—do NOT call them Real Accounts.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Tangible vs Intangible Real',
          prompt: 'Identify whether each Real Account is Tangible or Intangible:',
          questions: [
            { q: '1. Cash in Shop Safe Account', a: 'Tangible Real Account (notes and coins can be seen and touched).' },
            { q: '2. Shop Brand Goodwill Account', a: 'Intangible Real Account (valuable reputation, cannot be touched).' },
            { q: '3. Lenovo Testing Laptop Account', a: 'Tangible Real Account (physical computer equipment).' }
          ]
        },
        quiz: [
          { q: 'What do Real Accounts primarily represent?', opts: ['Only monthly expenses', 'Assets and properties owned by the business', 'Salaries paid to staff', 'Names of suppliers'], ans: 1, exp: 'Real Accounts relate to tangible and intangible assets/properties of a business.' },
          { q: 'Which of the following is an Intangible Real Account?', opts: ['Cash', 'Furniture', 'Goodwill / Trademark', 'Bank Loan'], ans: 2, exp: 'Goodwill and Trademarks have real financial value even though they have no physical form.' },
          { q: 'Which of these is a Tangible Real Account?', opts: ['Office Desk & Chairs', 'Shop Rent', 'HDFC Bank', 'Technician Salary'], ans: 0, exp: 'Office furniture is physical property that can be touched.' },
          { q: 'If Alpha Tech Computers buys a ₹30,000 printer for office use by paying cash, both accounts affected are:', opts: ['Personal Accounts', 'Real Accounts', 'Nominal Accounts', 'Capital Accounts'], ans: 1, exp: 'Both Printer (Equipment) and Cash are Tangible Real Accounts.' },
          { q: 'Which account is NOT a Real Account?', opts: ['Cash Account', 'Machinery Account', 'Customer Priya Account', 'Building Account'], ans: 2, exp: 'Customer Priya Account is a Personal Account.' }
        ]
      },
      {
        id: 'bt_m3_l4',
        lessonNumber: 4,
        title: 'Nominal Account',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Nominal Accounts relate to all business expenses, losses, incomes, and gains. They exist only for one accounting year to calculate Profit or Loss.',
        explanation: [
          'The word "Nominal" means "in name only". Unlike Cash or a Shop Table that stays in the shop forever, you cannot hold "Rent" or "Salary" or "Discount" in your hands!',
          'Nominal Accounts record why money was earned or spent during the year: Expenses (Rent, Salary, Purchases, Electricity, Repairs), Losses (Loss by Fire, Loss on Sale of Old PC), Incomes (Sales, Service Fee, Commission Received), and Gains (Discount Received, Profit on Sale of Furniture).',
          'At the end of the financial year (March 31), ALL Nominal Accounts are emptied into the Trading and Profit & Loss Account to find out Net Profit or Loss, and they reset to ₹0 on April 1!'
        ],
        visualWalkthrough: [
          { step: 'Side A', title: 'Expenses & Losses', desc: 'Purchases, Rent, Salaries, Wi-Fi Bill, Discount Allowed, Loss by Theft.' },
          { step: 'Side B', title: 'Incomes & Gains', desc: 'Sales, Laptop Repair Charges, Commission Earned, Bank Interest.' },
          { step: 'Year-End', title: 'Transferred to Profit & Loss', desc: 'Closed on March 31 to calculate Profit; resets to ₹0 on April 1!' }
        ],
        diagram: {
          title: 'What Goes Into Nominal Accounts?',
          type: 'comparison',
          leftTitle: '📤 Expenses & Losses (Cost Side)',
          leftItems: ['Purchases A/c (Buying laptops to resell)', 'Shop Rent A/c (₹15,000)', 'Staff Salaries A/c (₹22,000)', 'Electricity & Ads A/c (₹4,000)', 'Discount Allowed to Customers (₹500)'],
          rightTitle: '📥 Incomes & Gains (Earning Side)',
          rightItems: ['Sales A/c (Selling laptops & parts)', 'Laptop Service Income A/c', 'Commission Received A/c', 'Discount Received from Suppliers', 'Interest Received A/c']
        },
        examples: [
          {
            title: 'Example 1: Paying Shop Electricity Bill',
            scenario: 'Alpha Tech Computers pays ₹2,800 cash for the monthly electricity bill.',
            breakdown: [
              'Electricity Bill A/c → Expense → Nominal Account',
              'Cash A/c → Tangible Currency → Real Account'
            ],
            result: 'One Nominal Account (Expense) and one Real Account (Cash) are involved!'
          },
          {
            title: 'Example 2: Purchases & Sales Are Nominal Accounts!',
            scenario: 'Beginners often ask: "Are Purchases and Sales Real or Nominal?" In traditional rules, Purchases (cost of goods bought for resale) and Sales (revenue from selling goods) are treated as Nominal Accounts because they go directly into the Trading Account to compute Gross Profit!',
            breakdown: [
              'Purchases A/c → Cost of stock bought → Nominal Account',
              'Sales A/c → Revenue earned → Nominal Account'
            ],
            result: 'Remember: Purchases, Sales, Purchase Return, Sales Return → all go to Trading Account (Nominal).'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Between April 2025 and March 2026, Alpha Tech Computers spent ₹1,80,000 on Rent and earned ₹4,80,000 from Service Fees. On March 31, 2026, both accounts are totaled in the Profit & Loss Account to calculate yearly profit. On April 1, 2026, the new year starts fresh at ₹0 for Rent and ₹0 for Service Fees—while Cash and Furniture (Real Accounts) carry forward!',
          takeaway: 'Real & Personal balances carry forward next year. Nominal accounts measure ONE year’s income and expenses, then reset.'
        },
        keyPoints: [
          'Nominal Accounts = Expenses, Losses, Incomes, and Gains.',
          'Purchases A/c and Sales A/c are Nominal Accounts (revenues/costs).',
          'Nominal accounts never sit on the Balance Sheet—they build the Profit & Loss Account.',
          'Adding "Outstanding" or "Prepaid" converts a Nominal expense into a Personal Account.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Spot the Nominal Accounts',
          prompt: 'From this list, pick which ones are Nominal Accounts:',
          questions: [
            { q: 'List: (a) Staff Salary A/c, (b) Shop Furniture A/c, (c) Repair Service Income A/c, (d) Customer Rajesh A/c, (e) Advertisement Expense A/c.', a: 'Nominal Accounts are: (a) Staff Salary A/c, (c) Repair Service Income A/c, and (e) Advertisement Expense A/c. (Furniture is Real; Rajesh is Personal).' }
          ]
        },
        quiz: [
          { q: 'Nominal Accounts record which of the following?', opts: ['Cash and Land', 'Expenses, Losses, Incomes, and Gains', 'Customer and Supplier balances only', 'Owner’s Capital'], ans: 1, exp: 'All costs, losses, revenues, and gains are recorded in Nominal Accounts.' },
          { q: 'Which of these is a Nominal Account?', opts: ['HDFC Bank A/c', 'Cash A/c', 'Shop Rent Paid A/c', 'Delivery Scooter A/c'], ans: 2, exp: 'Shop Rent Paid is a business expense, so it is a Nominal Account.' },
          { q: 'What happens to Nominal Account balances on March 31 (financial year-end)?', opts: ['They are carried forward forever like Cash', 'They are transferred to Trading / Profit & Loss Account to calculate profit and reset for the new year', 'They are deleted by mistake', 'They become Bank Loans'], ans: 1, exp: 'Nominal accounts measure profit/loss for one period and close into Trading/P&L at year-end.' },
          { q: 'Are "Discount Allowed" and "Discount Received" Nominal Accounts?', opts: ['Yes — one is an Expense/Loss, the other is a Gain/Income', 'No — they are Real Assets', 'No — they are Personal Accounts', 'Only if GST applies'], ans: 0, exp: 'Discounts given reduce income (expense/loss) and discounts received save money (gain)—both are Nominal.' },
          { q: 'If Alpha Tech Computers earns ₹2,500 by fixing a laptop, "Service Income A/c" is a:', opts: ['Personal Account', 'Real Account', 'Nominal Account', 'Liability'], ans: 2, exp: 'Service Income is revenue earned, which is a Nominal Account.' }
        ]
      },
      {
        id: 'bt_m3_l5',
        lessonNumber: 5,
        title: 'Three Golden Rules of Accounting',
        duration: '8 min • Reading, Visual & 5-Q Quiz',
        definition: 'The Three Golden Rules of Accounting are the classic rules used to decide which account gets Debited (Dr) and which account gets Credited (Cr) in every transaction based on Personal, Real, or Nominal type.',
        explanation: [
          'This is the single most famous lesson in all of Accounting! Every accountant in India memorizes these three short rhymes for life because they unlock every journal entry and Tally voucher:',
          '1️⃣ Personal Account Rule: "Debit the Receiver, Credit the Giver." (Who received value from you? Debit them. Who gave value to you? Credit them.)',
          '2️⃣ Real Account Rule: "Debit What Comes In, Credit What Goes Out." (Did Cash or Furniture enter your shop? Debit it. Did Cash or an Asset leave your shop? Credit it.)',
          '3️⃣ Nominal Account Rule: "Debit All Expenses and Losses, Credit All Incomes and Gains." (Paid rent/salary? Debit it. Earned sales/service fees? Credit it.)'
        ],
        visualWalkthrough: [
          { step: 'Rule 1: Personal', title: 'Debit the Receiver | Credit the Giver', desc: 'Use for Customers, Suppliers, Banks, and Capital.' },
          { step: 'Rule 2: Real', title: 'Debit What Comes In | Credit What Goes Out', desc: 'Use for Cash, Furniture, Equipment, Assets.' },
          { step: 'Rule 3: Nominal', title: 'Debit Expenses & Losses | Credit Incomes & Gains', desc: 'Use for Rent, Salary, Purchases, Sales, Service Income.' }
        ],
        diagram: {
          title: 'The Three Golden Rules Chart',
          type: 'golden_rules',
          rules: [
            { type: 'Personal Account', focus: 'People, Firms & Banks', dr: 'Debit the Receiver', cr: 'Credit the Giver', color: '#2563eb' },
            { type: 'Real Account', focus: 'Cash & Physical Assets', dr: 'Debit What Comes In', cr: 'Credit What Goes Out', color: '#059669' },
            { type: 'Nominal Account', focus: 'Expenses & Incomes', dr: 'Debit Expenses & Losses', cr: 'Credit Incomes & Gains', color: '#7c3aed' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Applying Real + Nominal Rule (Paying Rent)',
            scenario: 'Alpha Tech Computers pays ₹15,000 cash as shop rent.',
            breakdown: [
              'Account 1: Shop Rent A/c (Nominal — Expense) → Debit all expenses → DEBIT Shop Rent ₹15,000.',
              'Account 2: Cash A/c (Real — Asset) → Credit what goes out → CREDIT Cash ₹15,000.'
            ],
            result: 'Rent A/c Dr. ₹15,000 | To Cash A/c ₹15,000'
          },
          {
            title: 'Example 2: Applying Personal + Nominal Rule (Credit Purchase)',
            scenario: 'Alpha Tech Computers buys laptops worth ₹60,000 on credit from "Apex IT Distributors".',
            breakdown: [
              'Account 1: Purchases A/c (Nominal — Purchase cost) → DEBIT Purchases ₹60,000.',
              'Account 2: Apex IT Distributors A/c (Personal — Giver of laptops) → Credit the Giver → CREDIT Apex IT Distributors ₹60,000.'
            ],
            result: 'Purchases A/c Dr. ₹60,000 | To Apex IT Distributors ₹60,000'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh taped a laminated printout of the Three Golden Rules right above his shop billing monitor. Whenever a new intern asks, "Sir, should I Debit Cash or Credit Cash when paying our supplier?", Ramesh simply points at Rule 2: "Did cash come IN or go OUT of our shop?" "Went out, sir!" "Then Credit Cash!" It works 100% of the time.',
          takeaway: 'Memorize the 3 Golden Rules word-for-word—they make Debit & Credit effortless.'
        },
        keyPoints: [
          'Personal: Debit the Receiver, Credit the Giver.',
          'Real: Debit What Comes In, Credit What Goes Out.',
          'Nominal: Debit All Expenses & Losses, Credit All Incomes & Gains.',
          'Every transaction affects TWO accounts—always Debit one and Credit the other.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Complete the Golden Rules',
          prompt: 'Apply the Golden Rules to pick Debit vs Credit:',
          questions: [
            { q: '1. Cash comes into the shop (Real Account). Debit or Credit?', a: 'DEBIT — Real Rule: Debit what comes in.' },
            { q: '2. Paid ₹1,500 Electricity Expense (Nominal Account). Debit or Credit?', a: 'DEBIT — Nominal Rule: Debit all expenses and losses.' },
            { q: '3. Received laptops from supplier "KPN Tech" on credit (Personal Account). Is KPN Tech Debited or Credited?', a: 'CREDITED — Personal Rule: Credit the giver.' }
          ]
        },
        quiz: [
          { q: 'What is the Golden Rule for a Real Account?', opts: ['Debit the receiver, Credit the giver', 'Debit what comes in, Credit what goes out', 'Debit all expenses, Credit all incomes', 'Debit profit, Credit cash'], ans: 1, exp: 'For Real Accounts (assets like Cash and Furniture), Debit what comes in and Credit what goes out.' },
          { q: 'What is the Golden Rule for a Nominal Account?', opts: ['Debit the giver, Credit the receiver', 'Debit what goes out, Credit what comes in', 'Debit all expenses & losses, Credit all incomes & gains', 'Debit liabilities only'], ans: 2, exp: 'Nominal Accounts Debit all expenses & losses, and Credit all incomes & gains.' },
          { q: 'What is the Golden Rule for a Personal Account?', opts: ['Debit the Receiver, Credit the Giver', 'Debit what comes in, Credit what goes out', 'Debit all incomes', 'Credit all expenses'], ans: 0, exp: 'Personal Accounts Debit whoever receives value and Credit whoever gives value.' },
          { q: 'If Alpha Tech Computers receives ₹2,000 Cash for laptop servicing, why is Cash Debited?', opts: ['Because Cash is Nominal', 'Because Cash is a Real Account coming IN to the business', 'Because Cash is the giver', 'Because Rent was paid'], ans: 1, exp: 'Cash is a Real Account and cash is coming into the business → Debit what comes in!' },
          { q: 'In that same ₹2,000 service transaction, why is "Service Income A/c" Credited?', opts: ['Because Service Income is a Nominal Account representing Income/Gain', 'Because Service Income goes out', 'Because it is a Personal debtor', 'Because it is a Liability'], ans: 0, exp: 'Nominal Rule: Credit all incomes and gains.' }
        ]
      },
      {
        id: 'bt_m3_l6',
        lessonNumber: 6,
        title: 'Practical Examples of Golden Rules',
        duration: '8 min • Reading, Visual & 5-Q Quiz',
        definition: 'Applying the Golden Rules in real business situations requires a repeatable 3-step habit: (1) Find the 2 accounts affected, (2) Classify each as Personal/Real/Nominal, and (3) Apply the matching rule.',
        explanation: [
          'Knowing the Golden Rules by heart is great, but applying them quickly to mixed business situations takes practice! Let’s use a simple 3-step method on Alpha Tech Computers’ real transactions.',
          'Whenever you see any transaction—whether starting the business, depositing money in the bank, selling on credit, or paying expenses—pause for 5 seconds and run the 3-step checklist.',
          'Below we walk through 6 realistic computer shop scenarios so you build complete confidence before diving deeper into Debit, Credit, and Journal Entries.'
        ],
        visualWalkthrough: [
          { step: 'Step 1', title: 'Spot the 2 Accounts', desc: 'Example: Bought Desk ₹12,000 cash → Furniture A/c & Cash A/c.' },
          { step: 'Step 2', title: 'Tag Personal / Real / Nominal', desc: 'Furniture = Real (Asset) | Cash = Real (Asset).' },
          { step: 'Step 3', title: 'Apply the Golden Rule', desc: 'Furniture came IN (Dr) | Cash went OUT (Cr).' }
        ],
        diagram: {
          title: '6 Computer Shop Transactions Solved With Golden Rules',
          type: 'table',
          headers: ['Transaction', 'Account 1 (Dr)', 'Account 2 (Cr)', 'Rules Applied'],
          rows: [
            ['Started shop with ₹5,00,000 cash', 'Cash A/c (Real: Comes In)', 'Capital A/c (Personal: Giver)', 'Real + Personal'],
            ['Paid ₹15,000 shop rent in cash', 'Rent A/c (Nominal: Expense)', 'Cash A/c (Real: Goes Out)', 'Nominal + Real'],
            ['Sold mouse for ₹800 cash', 'Cash A/c (Real: Comes In)', 'Sales A/c (Nominal: Income)', 'Real + Nominal'],
            ['Sold ₹40,000 PC to Kiran on credit', 'Kiran A/c (Personal: Receiver)', 'Sales A/c (Nominal: Income)', 'Personal + Nominal'],
            ['Deposited ₹30,000 cash in SBI Bank', 'SBI Bank A/c (Personal: Receiver)', 'Cash A/c (Real: Goes Out)', 'Personal + Real'],
            ['Paid ₹20,000 to supplier Apex via Bank', 'Apex A/c (Personal: Receiver)', 'Bank A/c (Personal: Giver)', 'Personal + Personal']
          ]
        },
        examples: [
          {
            title: 'Example 1: Depositing Cash into SBI Bank (₹30,000)',
            scenario: 'Ramesh takes ₹30,000 cash from the shop drawer and deposits it into Alpha Tech’s SBI Current Account.',
            breakdown: [
              'Step 1 (2 Accounts): SBI Bank A/c and Cash A/c.',
              'Step 2 (Types): SBI Bank = Personal Account | Cash = Real Account.',
              'Step 3 (Rules): SBI Bank RECEIVES the money → Debit the Receiver (SBI Bank). Cash GOES OUT of the drawer → Credit what goes out (Cash).'
            ],
            result: 'Debit: SBI Bank A/c ₹30,000 | Credit: Cash A/c ₹30,000'
          },
          {
            title: 'Example 2: Receiving Cash from Credit Customer Kiran (₹40,000)',
            scenario: 'Kiran, who bought a ₹40,000 PC on credit earlier, comes to the shop today and pays ₹40,000 cash.',
            breakdown: [
              'Step 1 (2 Accounts): Cash A/c and Kiran A/c.',
              'Step 2 (Types): Cash = Real Account | Kiran = Personal Account.',
              'Step 3 (Rules): Cash COMES IN → Debit Cash ₹40,000. Kiran is the GIVER of cash → Credit Kiran ₹40,000.'
            ],
            result: 'Debit: Cash A/c ₹40,000 | Credit: Kiran A/c ₹40,000 (Kiran’s balance becomes ₹0!)'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Let’s follow one full day at Alpha Tech Computers: Morning 10 AM, Ramesh pays ₹500 cash for printer paper (Stationery Dr, Cash Cr). At 12 PM, he repairs a student’s laptop and collects ₹1,500 via GPay into SBI Bank (SBI Bank Dr, Service Income Cr). At 4 PM, he pays ₹10,000 via Bank transfer to his RAM supplier "Apex IT" (Apex IT Dr, SBI Bank Cr). Every single transaction follows the exact same 3-step logic!',
          takeaway: 'Never guess Debit or Credit—always walk through Account → Type → Golden Rule.'
        },
        keyPoints: [
          'Every transaction can have two identical types (Real + Real) or mixed types (Personal + Nominal).',
          'When depositing cash into Bank: Bank receives (Dr), Cash leaves drawer (Cr).',
          'When paying a supplier via Bank: Supplier receives (Dr), Bank gives (Cr).',
          'Practicing 10–15 shop transactions builds lifelong accounting intuition.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Solve 3 Shop Transactions Step-by-Step',
          prompt: 'Find which account is Debited and which is Credited:',
          questions: [
            { q: '1. Bought a display showcase for ₹25,000 via SBI Bank transfer.', a: 'Display Furniture A/c (Real — Comes In) = DEBIT ₹25,000 | SBI Bank A/c (Personal — Giver) = CREDIT ₹25,000.' },
            { q: '2. Received ₹1,800 commission cash from Airtel Broadband referral.', a: 'Cash A/c (Real — Comes In) = DEBIT ₹1,800 | Commission Received A/c (Nominal — Income) = CREDIT ₹1,800.' },
            { q: '3. Paid technician Vijay ₹14,000 salary in cash.', a: 'Salary A/c (Nominal — Expense) = DEBIT ₹14,000 | Cash A/c (Real — Goes Out) = CREDIT ₹14,000.' }
          ]
        },
        quiz: [
          { q: 'When Alpha Tech Computers deposits ₹20,000 cash into HDFC Bank, which account is Debited?', opts: ['Cash A/c', 'HDFC Bank A/c (Receiver)', 'Sales A/c', 'Capital A/c'], ans: 1, exp: 'HDFC Bank is a Personal Account receiving the cash → Debit the Receiver.' },
          { q: 'Alpha Tech buys a ₹12,000 printer for shop office use in cash. Which accounts are involved and what is Credited?', opts: ['Printer A/c & Cash A/c — Cash A/c is Credited', 'Purchases A/c & Bank — Purchases is Credited', 'Rent A/c & Cash A/c — Rent is Credited', 'Printer A/c & Sales A/c — Printer is Credited'], ans: 0, exp: 'Both are Real Accounts; Printer comes in (Dr) and Cash goes out (Cr).' },
          { q: 'Customer "Arjun" pays ₹10,000 cash to settle his pending credit bill. Why is Arjun Credited?', opts: ['Because Arjun is an Expense', 'Because Arjun is a Personal Account and the Giver of ₹10,000', 'Because Arjun is a Real Asset', 'Because Sales increased'], ans: 1, exp: 'Arjun is giving ₹10,000 today; Personal Rule says Credit the Giver.' },
          { q: 'When Ramesh invests ₹3,00,000 cash to open the shop, what is Credited?', opts: ['Cash A/c', 'Ramesh’s Capital A/c (Personal — Giver)', 'Rent A/c', 'Drawings A/c'], ans: 1, exp: 'Ramesh is the Giver of ₹3,00,000 to the separate business entity, so Capital A/c is Credited.' },
          { q: 'Paid ₹2,200 cash for shop electricity bill. Which is the correct pair?', opts: ['Debit Cash, Credit Electricity', 'Debit Electricity Expense (Nominal), Credit Cash (Real)', 'Debit Bank, Credit Electricity', 'Debit Capital, Credit Cash'], ans: 1, exp: 'Electricity is an Expense (Debit all expenses) and Cash goes out (Credit what goes out).' }
        ]
      }
    ]
  }
];
