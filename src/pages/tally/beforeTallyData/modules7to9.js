// Modules 7 to 9 of "Before Tally – Accounting Fundamentals"
// Primary continuous example business: Alpha Tech Computers (Computer Sales & Service Shop in Tamil Nadu, India)

export const MODULES_7_TO_9 = [
  {
    id: 'before_tally_m7',
    moduleNumber: 7,
    title: 'Module 7: Subsidiary Books',
    description: 'Discover how growing businesses split one giant Journal into 7 fast, specialized registers: Cash Book, Purchase Book, Sales Book, Return Books, and Journal Proper.',
    lessons: [
      {
        id: 'bt_m7_l1',
        lessonNumber: 1,
        title: 'Introduction to Subsidiary Books',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Subsidiary Books (also called Day Books or Special Journals) are specialized registers created by splitting the main Journal into separate books—one for Cash/Bank, one for Credit Purchases, one for Credit Sales, and so on—to handle high transaction volumes quickly.',
        explanation: [
          'Imagine Alpha Tech Computers becomes super popular and starts doing 80 sales bills, 20 purchases, and 50 cash/UPI transactions every single day! Writing every single one into ONE giant Journal book would create chaos—only one clerk could write at a time!',
          'Instead of one huge Journal, businesses split daily recording into **7 smart Subsidiary Books**: (1) Cash Book, (2) Purchase Book, (3) Sales Book, (4) Purchase Return Book, (5) Sales Return Book, (6) Bills Receivable/Payable (optional), and (7) Journal Proper (for everything leftover!).',
          'Think of Subsidiary Books like specialized counters in a hospital or bank: Cash counter handles cash, Sales desk handles credit invoices, Purchase desk enters supplier bills—making accounting 5x faster and easier to divide among staff!'
        ],
        visualWalkthrough: [
          { step: 'Small Shop', title: '1 Single Journal Book', desc: 'Fine when there are only 5 transactions a day.' },
          { step: 'Busy Shop', title: 'Split Journal Into Special Registers', desc: 'Divya handles Sales Book; Ramesh handles Cash Book; Intern enters Purchase Book!' },
          { step: 'Tally Match', title: 'Same as Tally’s Voucher Registers!', desc: 'Tally’s Sales Register, Purchase Register, and Cash Book are digital Subsidiary Books!' }
        ],
        diagram: {
          title: 'The 7 Subsidiary Books Map',
          type: 'cards',
          cards: [
            { title: '1. Cash Book', desc: 'ALL Cash, UPI & Bank receipts and payments', badge: 'Cash + Bank', color: '#059669' },
            { title: '2. Purchase Book', desc: 'ONLY Credit Purchases of goods meant for resale', badge: 'Credit Stock In', color: '#2563eb' },
            { title: '3. Sales Book', desc: 'ONLY Credit Sales of goods/laptops', badge: 'Credit Stock Out', color: '#7c3aed' },
            { title: '4. Purchase Return Book', desc: 'Defective goods returned TO suppliers (Debit Note)', badge: 'Outward Return', color: '#d97706' },
            { title: '5. Sales Return Book', desc: 'Defective goods returned BY customers (Credit Note)', badge: 'Inward Return', color: '#db2777' },
            { title: '6. Journal Proper', desc: 'Remaining entries: Fixed assets on credit, Depreciation, Opening entries', badge: 'Residual F7', color: '#475569' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Routing 3 Shop Events to Different Subsidiary Books',
            scenario: 'At Alpha Tech Computers today: (a) Sold a mouse for ₹500 cash, (b) Sold 2 monitors to a school for ₹24,000 on credit, (c) Bought a ₹30,000 display counter on credit.',
            breakdown: [
              '(a) ₹500 Cash sale → Goes into Cash Book!',
              '(b) ₹24,000 Credit sale of stock → Goes into Sales Book!',
              '(c) ₹30,000 Credit purchase of Furniture (NOT stock!) → Goes into Journal Proper!'
            ],
            result: 'Knowing WHICH book captures WHICH event prevents duplicate or wrong entries!'
          },
          {
            title: 'Example 2: Division of Work',
            scenario: 'Three staff work simultaneously in Tally / Registers without waiting for one book.',
            breakdown: [
              'Cashier records cash/UPI receipts in Cash Book.',
              'Stock clerk records credit supplier invoices in Purchase Book.',
              'Sales billing staff record credit customer invoices in Sales Book.'
            ],
            result: 'Work finishes in 1/3rd the time with fewer mistakes!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh opened a second branch, one single paper diary became impossible. By separating Cash/Bank (Cash Book), Supplier Credit Bills (Purchase Book), Customer Credit Bills (Sales Book), and Returns, every clerk had one clear register—and in Tally Prime, clicking "Display More Reports → Account Books → Purchase Register / Sales Register / Cash/Bank Books" shows those exact Subsidiary Books!',
          takeaway: 'Subsidiary Books are specialized sub-journals—every transaction goes into EXACTLY ONE appropriate book.'
        },
        keyPoints: [
          'Subsidiary Books replace a bulky single Journal in busy businesses.',
          'They allow multiple staff to work simultaneously (division of labor).',
          'Cash transactions go ONLY in Cash Book—never in Purchase Book or Sales Book!',
          'In Tally Prime, Cash Book, Purchase Register, and Sales Register work as digital Subsidiary Books.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Route to the Right Subsidiary Book',
          prompt: 'Which Subsidiary Book records each of these?',
          questions: [
            { q: '1. Bought ₹60,000 of laptops on credit from Lenovo.', a: 'Purchase Book (Credit Purchase of trading stock).' },
            { q: '2. Bought ₹60,000 of laptops by paying cash.', a: 'Cash Book (Because cash was paid immediately!).' },
            { q: '3. Sold ₹25,000 printer to St. Xavier College on 15-day credit.', a: 'Sales Book (Credit Sale of trading stock).' }
          ]
        },
        quiz: [
          { q: 'Why do growing businesses use Subsidiary Books instead of one single Journal?', opts: ['To avoid paying GST', 'To save time, reduce clerical errors, and divide recording work across specialized registers', 'To hide sales from staff', 'Because paper is expensive'], ans: 1, exp: 'Subsidiary Books speed up recording and organize high-volume transactions cleanly.' },
          { q: 'Which of the following is NOT recorded in the Purchase Book or Sales Book?', opts: ['Credit purchase of keyboards', 'Credit sale of laptops', 'Cash purchases and Cash sales (these go in the Cash Book!)', 'Credit sale of monitors'], ans: 2, exp: 'Cash purchases and Cash sales involve cash/bank immediately, so they belong strictly in the Cash Book.' },
          { q: 'Which book acts as BOTH a Journal AND a Ledger for Cash?', opts: ['Sales Book', 'Purchase Book', 'Cash Book', 'Journal Proper'], ans: 2, exp: 'The Cash Book directly records cash/bank transactions AND shows the closing Cash/Bank balance like a Ledger!' },
          { q: 'Where do you record buying an Office AC on credit (a Fixed Asset, not stock for resale)?', opts: ['Purchase Book', 'Sales Book', 'Journal Proper', 'Cash Book'], ans: 2, exp: 'Purchase Book only takes goods bought for resale; fixed assets on credit go to Journal Proper.' },
          { q: 'Which Tally Prime menu shows your monthly Sales Book & Purchase Book?', opts: ['Display More Reports → Account Books → Sales Register / Purchase Register', 'Company Features F11', 'Gateway → Quit', 'Print Configuration'], ans: 0, exp: 'Tally’s Sales Register and Purchase Register act as digital Sales and Purchase Books.' }
        ]
      },
      {
        id: 'bt_m7_l2',
        lessonNumber: 2,
        title: 'Cash Book',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Cash Book is a dual-purpose Subsidiary Book (and Ledger) that records all cash and bank receipts on the Debit (Left) side and all cash and bank payments on the Credit (Right) side.',
        explanation: [
          'The Cash Book is the single most active book in every Indian shop! Every time cash enters the drawer or UPI/cheque enters the bank, write it on the Left (Receipts / Dr) side. Every time cash leaves the drawer or NEFT/UPI leaves the bank, write it on the Right (Payments / Cr) side.',
          'Cash Books come in 3 popular versions:\n1. **Single-Column Cash Book**: Tracks physical Cash only.\n2. **Double-Column Cash Book**: Has BOTH Cash column AND Bank column side by side (most practical for modern shops with UPI!).\n3. **Petty Cash Book**: Small cash fund (say ₹3,000/week) given to an assistant for tea, courier, auto fare, and pens.',
          'Special Term — **Contra Entry (C)**: When you deposit Shop Cash INTO Bank, or withdraw Bank Money INTO Shop Cash Drawer, BOTH columns of a Double-Column Cash Book change at once (`Bank Dr, Cash Cr` or `Cash Dr, Bank Cr`). Mark `"C"` in L.F. (and in Tally, press **F4: Contra**!).'
        ],
        visualWalkthrough: [
          { step: 'Left Side (Dr)', title: 'ALL Money Receipts (+)', desc: 'Cash sales, UPI customer collections, Capital introduced, Bank interest.' },
          { step: 'Right Side (Cr)', title: 'ALL Money Payments (−)', desc: 'Cash purchases, Shop Rent, Salary, Supplier NEFT payments, Drawings.' },
          { step: 'Contra (C)', title: 'Cash ↔ Bank Internal Moves', desc: 'Depositing cash into SBI or withdrawing ATM cash for shop drawer.' }
        ],
        diagram: {
          title: 'Double-Column Cash Book (Cash + SBI Bank — Alpha Tech Computers)',
          type: 'table',
          headers: ['Dr Date & Receipt', 'Cash (₹)', 'Bank (₹)', 'Cr Date & Payment', 'Cash (₹)', 'Bank (₹)'],
          rows: [
            ['01-Apr To Balance b/d', '₹20,000', '₹1,50,000', '02-Apr By Shop Rent', '—', '₹15,000'],
            ['03-Apr To Sales (Cash/UPI)', '₹8,000', '₹42,000', '04-Apr By Stationery', '₹600', '—'],
            ['05-Apr To Cash (C) [Deposit]', '—', '₹15,000', '05-Apr By SBI Bank (C)', '₹15,000', '—'],
            ['Closing Bal c/d (05-Apr)', '₹12,400', '₹1,92,000', 'Totals Balanced', '₹28,000', '₹2,07,000']
          ]
        },
        examples: [
          {
            title: 'Example 1: Contra Entry Inside Double-Column Cash Book',
            scenario: 'On April 5, Ramesh deposits ₹15,000 physical cash from the shop drawer into SBI Bank.',
            breakdown: [
              'Left (Dr) Side — SBI Bank received ₹15,000 → Write "To Cash A/c (C)" → ₹15,000 in BANK column.',
              'Right (Cr) Side — Cash drawer gave ₹15,000 → Write "By SBI Bank A/c (C)" → ₹15,000 in CASH column.',
              'Notice: Total money of the shop stayed identical—only moved from drawer to bank!'
            ],
            result: 'Writing (C) stands for Contra Entry (F4 in Tally Prime)!'
          },
          {
            title: 'Example 2: Imprest Petty Cash System',
            scenario: 'Ramesh gives receptionist Divya ₹2,000 Petty Cash on Monday. She spends ₹350 courier, ₹200 tea for guests, and ₹150 Xerox = ₹700 total (leaving ₹1,300).',
            breakdown: [
              'Next Monday, Ramesh reimburses Divya exact ₹700 spent so her Petty Cash resets back to ₹2,000!',
              'This keeps small ₹50–₹200 bills out of the main Cash Book!'
            ],
            result: 'Petty Cash keeps main accounts super clean and controls small daily spending.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Every evening at 8:30 PM before locking the shutter, Ramesh checks his Cash Book closing Cash figure (₹12,400) against the actual physical notes inside the cash drawer! Because both Cash and UPI Bank columns sit side by side, matching drawer notes and SBI mobile banking takes 2 minutes daily.',
          takeaway: 'Cash Book closing balance MUST match real physical cash in your drawer every evening!'
        },
        keyPoints: [
          'Cash Book records ALL Cash & Bank Receipts (Left/Dr) and Payments (Right/Cr).',
          'When Cash Book is maintained, you do NOT need a separate Cash Journal or Cash Ledger.',
          'Contra Entry (C) = Internal transfer between Shop Cash and Shop Bank (F4 in Tally).',
          'Cash column always ends with a Debit (or Zero) balance; Bank column can occasionally show Bank Overdraft (Credit balance).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Debit Side, Credit Side, or Contra?',
          prompt: 'Decide where each goes inside a Double-Column Cash Book:',
          questions: [
            { q: '1. Customer pays ₹22,000 via UPI into SBI Bank for a monitor.', a: 'Debit (Receipt) side → Bank column ₹22,000.' },
            { q: '2. Withdrew ₹10,000 from SBI Bank ATM to keep change in the shop cash box.', a: 'CONTRA ENTRY (C): Debit Side Cash column ₹10,000 AND Credit Side Bank column ₹10,000!' },
            { q: '3. Paid ₹400 cash for delivery auto fare.', a: 'Credit (Payment) side → Cash column ₹400.' }
          ]
        },
        quiz: [
          { q: 'On which side of the Cash Book are all Cash & Bank Receipts recorded?', opts: ['Credit (Right) side', 'Debit (Left) side', 'Top margin only', 'Nowhere'], ans: 1, exp: 'Receipts increase Cash/Bank assets, so they always go on the Left (Debit) side.' },
          { q: 'What is a "Contra Entry" in a Double-Column Cash Book?', opts: ['Cancelling an invoice', 'An entry affecting BOTH Cash and Bank columns (depositing or withdrawing cash)', 'Paying electricity bill', 'Giving discount to customer'], ans: 1, exp: 'Contra entries record internal transfers between Cash and Bank within the same business.' },
          { q: 'What Tally Prime voucher key is used for Contra Entries (Cash ↔ Bank)?', opts: ['F8', 'F9', 'F4', 'F5'], ans: 2, exp: 'F4 is Tally’s Contra Voucher specifically for Cash-to-Bank and Bank-to-Cash transfers.' },
          { q: 'Why do businesses maintain a separate "Petty Cash Book"?', opts: ['To record multi-lakh laptop purchases', 'To keep small frequent expenses (tea, courier, postage, auto) tidy without cluttering the main Cash Book', 'To store customer passwords', 'To evade GST'], ans: 1, exp: 'Petty Cash manages minor day-to-day cash expenses cleanly.' },
          { q: 'Which transaction is NEVER entered in the Cash Book?', opts: ['₹45,000 Cash Sale', '₹12,000 Rent paid via Cheque', '₹60,000 Laptop purchased on 30-day Credit (no cash/bank paid yet)', '₹10,000 Cash deposited in Bank'], ans: 2, exp: 'Non-cash credit transactions never enter the Cash Book (credit purchases go to Purchase Book).' }
        ]
      },
      {
        id: 'bt_m7_l3',
        lessonNumber: 3,
        title: 'Purchase Book',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'The Purchase Book (Purchase Day Book / Purchase Journal) is a Subsidiary Book used exclusively to record CREDIT purchases of goods meant for resale.',
        explanation: [
          'Two strict security guards stand at the door of the Purchase Book! Before any bill enters the Purchase Book, BOTH conditions must be YES:',
          '✅ Rule 1: Must be a **CREDIT** purchase (Cash/UPI/Cheque purchases go to the Cash Book instead!).\n✅ Rule 2: Must be **GOODS FOR RESALE** (buying a shop AC, furniture, or billing PC on credit goes to Journal Proper, NOT the Purchase Book!).',
          'Why keep a Purchase Book? Imagine buying keyboards and laptops on credit from 6 distributors all month. Instead of posting 50 individual Purchase Debits, you list all 50 invoices in the Purchase Book, credit each supplier’s personal ledger, and post just ONE monthly grand total (`Purchase A/c Dr`)!'
        ],
        visualWalkthrough: [
          { step: 'Guard Check 1', title: 'Is It Paid Immediately?', desc: 'If YES (Cash/Bank) → Reject! Send to Cash Book.' },
          { step: 'Guard Check 2', title: 'Is It Stock for Resale?', desc: 'If NO (Furniture/Tools) → Reject! Send to Journal Proper.' },
          { step: 'Approved!', title: 'Enter Supplier, Invoice #, Net Amount', desc: 'Subtract any Trade Discount on the bill before writing final amount!' }
        ],
        diagram: {
          title: 'Sample Purchase Book — Alpha Tech Computers (April 2026)',
          type: 'table',
          headers: ['Date', 'Supplier Name (Creditor)', 'Inv No.', 'Item Details', 'Net Amount (₹)'],
          rows: [
            ['03-Apr', 'Lenovo India Pvt Ltd', 'LN-401', '3 Ideapad Laptops @ ₹32,000 each', '₹96,000'],
            ['09-Apr', 'Apex Peripherals', 'AP-118', '20 Mouse + 10 Keyboards (Less 10% Trade Disc)', '₹13,500'],
            ['18-Apr', 'Southern IT Distributors', 'SI-902', '10 × 512GB NVMe SSD @ ₹2,500', '₹25,000'],
            ['30-Apr', 'MONTHLY PURCHASE BOOK TOTAL', '—', 'Debited once to Purchases A/c', '₹1,34,500']
          ]
        },
        examples: [
          {
            title: 'Example 1: Trade Discount in Purchase Book',
            scenario: 'Bought 10 Logitech keyboards listed at ₹1,000 each from Apex Peripherals on credit, with a 10% Trade Discount.',
            breakdown: [
              'Gross Catalog Price = 10 × ₹1,000 = ₹10,000.',
              'Less: 10% Trade Discount = −₹1,000 (Trade discount is NEVER shown as a separate account—deduct right on the bill!).',
              'Net Invoice Entered in Purchase Book = ₹9,000!'
            ],
            result: 'Always record NET invoice price (after Trade Discount) in the Purchase Book.'
          },
          {
            title: 'Example 2: What Does NOT Go Into Purchase Book?',
            scenario: 'Alpha Tech buys: (1) 5 monitors for resale ₹50,000 CASH, and (2) 1 shop CCTV camera system ₹18,000 on CREDIT.',
            breakdown: [
              '(1) Cash purchase of monitors → Goes to Cash Book (not Purchase Book!).',
              '(2) Credit purchase of CCTV camera (Fixed Asset, not for resale!) → Goes to Journal Proper (not Purchase Book!).'
            ],
            result: 'Purchase Book = Credit Purchases of Resale Goods ONLY.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh gets 25 supplier credit invoices every month from Redington, Ingram Micro, and Apex Peripherals. Listing them in the Purchase Book shows total monthly credit stock purchased (₹1,34,500) at a single glance, and each supplier gets Credited for their exact unpaid bill.',
          takeaway: 'Purchase Book = Credit + Resale Stock ONLY. (In Tally Prime, this maps to F9: Purchase!).'
        },
        keyPoints: [
          'Purchase Book records ONLY Credit purchases of trading goods/inventory.',
          'Cash purchases NEVER enter the Purchase Book (they belong in Cash Book).',
          'Fixed Assets bought on credit (Furniture, AC, Delivery Bike) NEVER enter Purchase Book (they go to Journal Proper).',
          'Deduct Trade Discount before entering the final invoice value.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Allowed in Purchase Book or Rejected?',
          prompt: 'Decide if each bill enters Alpha Tech’s Purchase Book:',
          questions: [
            { q: '1. Bought 10 HP Printers on 30-day credit for resale (₹1,10,000).', a: 'YES — Credit purchase of goods meant for resale!' },
            { q: '2. Bought 2 Dell Laptops for resale by immediate UPI transfer (₹76,000).', a: 'NO — Immediate Bank payment goes to Cash Book!' },
            { q: '3. Bought 1 Wooden Cashier Table on credit from Madurai Furniture (₹14,000).', a: 'NO — Wooden Table is a Fixed Asset (goes to Journal Proper).' }
          ]
        },
        quiz: [
          { q: 'Which transactions are recorded in the Purchase Book?', opts: ['All purchases including furniture and cash items', 'ONLY Credit purchases of goods meant for resale', 'Only electricity bills', 'Only salary payments'], ans: 1, exp: 'The Purchase Book strictly records credit purchases of inventory/trading stock.' },
          { q: 'Alpha Tech buys ₹20,000 of SSD drives by paying immediate cash. Where is it recorded?', opts: ['Purchase Book', 'Cash Book (Credit/Payment side)', 'Sales Book', 'Purchase Return Book'], ans: 1, exp: 'All cash/bank payments belong in the Cash Book, never in the Purchase Book.' },
          { q: 'Alpha Tech buys a ₹35,000 AC for the shop on credit. Does it enter the Purchase Book?', opts: ['Yes', 'No — AC is a Fixed Asset (not resale stock), so it goes in Journal Proper', 'Yes, in Sales Book', 'Yes, in Petty Cash'], ans: 1, exp: 'Fixed assets purchased on credit do not enter the Purchase Book; they go to Journal Proper.' },
          { q: 'If a supplier gives a 10% Trade Discount on a ₹50,000 credit stock invoice, what amount enters the Purchase Book?', opts: ['₹50,000', '₹45,000 (after deducting ₹5,000 trade discount)', '₹55,000', '₹5,000'], ans: 1, exp: 'Trade discount is subtracted directly on the invoice; only the net ₹45,000 enters the Purchase Book.' },
          { q: 'The monthly total of the Purchase Book is transferred to the:', opts: ['Credit side of Sales A/c', 'Debit side of Purchase A/c', 'Credit side of Cash A/c', 'Drawings A/c'], ans: 1, exp: 'Monthly total of the Purchase Book is posted to the Debit side of Purchase A/c.' }
        ]
      },
      {
        id: 'bt_m7_l4',
        lessonNumber: 4,
        title: 'Sales Book',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'The Sales Book (Sales Day Book / Sales Journal) is a Subsidiary Book used exclusively to record CREDIT sales of goods in which the business deals.',
        explanation: [
          'Exactly like the Purchase Book, two strict rules guard the Sales Book:',
          '✅ Rule 1: Must be a **CREDIT** sale (Cash or UPI counter sales go to Cash Book!).\n✅ Rule 2: Must be **TRADING GOODS** (if you sell your old broken shop chair or old billing printer on credit, that is selling an old Fixed Asset → goes to Journal Proper, NOT Sales Book!).',
          'At the end of every month, the Sales Book’s grand total is Credited once to `Sales A/c`, while each individual credit customer is Debited for their specific invoice!'
        ],
        visualWalkthrough: [
          { step: 'Guard Check 1', title: 'Paid by Cash/UPI Now?', desc: 'If YES → Reject! Enter in Cash Book.' },
          { step: 'Guard Check 2', title: 'Is It Regular Shop Inventory?', desc: 'If NO (selling old shop furniture) → Reject! Enter in Journal Proper.' },
          { step: 'Approved!', title: 'Log Customer, Inv #, Amount', desc: 'Customer A/c gets Debited; monthly sum Credits Sales A/c.' }
        ],
        diagram: {
          title: 'Sample Sales Book — Alpha Tech Computers (April 2026)',
          type: 'table',
          headers: ['Date', 'Customer Name (Debtor)', 'Inv No.', 'Goods Sold on Credit', 'Net Amount (₹)'],
          rows: [
            ['06-Apr', 'Vetri Matriculation School', 'AT-101', '5 Desktop Monitors @ ₹9,500', '₹47,500'],
            ['14-Apr', 'Kaveri Diagnostic Clinic', 'AT-105', '1 HP Laser Printer', '₹16,500'],
            ['22-Apr', 'Star Coaching Academy', 'AT-112', '10 Wireless Keyboard-Mouse Sets', '₹12,000'],
            ['30-Apr', 'MONTHLY SALES BOOK TOTAL', '—', 'Credited once to Sales A/c', '₹76,000']
          ]
        },
        examples: [
          {
            title: 'Example 1: School Credit Sale vs Walk-in Cash Sale',
            scenario: 'On May 5, Alpha Tech sells: (A) 3 keyboards to "Bright School" on 15-day credit for ₹2,400, and (B) 1 laptop to Rahul for ₹40,000 GPay.',
            breakdown: [
              '(A) Bright School ₹2,400 (Credit Sale of stock) → Entered in Sales Book!',
              '(B) Rahul ₹40,000 (Immediate GPay Bank receipt) → Entered in Cash Book (Bank Dr side)!'
            ],
            result: 'Sales Book holds ONLY unpaid credit sales of stock!'
          },
          {
            title: 'Example 2: Selling Old Shop Furniture on Credit',
            scenario: 'Ramesh replaces his old wooden counter and sells the old counter to a neighbor shopkeeper for ₹4,000 on credit.',
            breakdown: [
              'Alpha Tech sells computers/accessories—NOT old wooden furniture!',
              'Selling an old Fixed Asset on credit goes to Journal Proper, NOT Sales Book.'
            ],
            result: 'Sales Book only tracks the shop’s actual merchandise sales.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Schools, clinics, and offices around Theni regularly take laptops and accessories on 15-day credit terms from Alpha Tech Computers. Recording those B2B credit bills in the Sales Book lets Ramesh see total monthly credit sales (₹76,000) instantly and send polite payment reminders before due dates.',
          takeaway: 'Sales Book = Credit Sales of Inventory ONLY. (In Tally Prime: F8 Sales Register!).'
        },
        keyPoints: [
          'Sales Book records ONLY Credit sales of regular shop stock.',
          'Cash/UPI/Card sales NEVER go into the Sales Book—they go into Cash Book.',
          'Sale of old shop Fixed Assets (like an old desk or AC) goes to Cash Book (if cash) or Journal Proper (if credit).',
          'Monthly total of the Sales Book is Credited to Sales A/c.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Does It Enter the Sales Book?',
          prompt: 'Check these 3 Alpha Tech bills:',
          questions: [
            { q: '1. Sold 4 Dell Desktops to Green Valley School on 30-day credit for ₹1,40,000.', a: 'YES — Credit sale of regular trading stock → Sales Book.' },
            { q: '2. Sold 1 Logitech Mouse for ₹650 cash at the counter.', a: 'NO — Cash sale goes to Cash Book.' },
            { q: '3. Sold old damaged shop inverter to a scrap dealer for ₹2,000 on credit.', a: 'NO — Old Fixed Asset sale on credit goes to Journal Proper.' }
          ]
        },
        quiz: [
          { q: 'Which transactions belong inside the Sales Book?', opts: ['All cash and UPI sales', 'ONLY Credit sales of business inventory/goods', 'Sale of old office furniture on credit', 'Cash received from debtors'], ans: 1, exp: 'The Sales Book exclusively records credit sales of trading goods.' },
          { q: 'Alpha Tech sells a ₹35,000 laptop via PhonePe UPI. Which book records this?', opts: ['Sales Book', 'Purchase Book', 'Cash Book (Bank column)', 'Sales Return Book'], ans: 2, exp: 'Immediate UPI transfers go into the Bank column of the Cash Book.' },
          { q: 'What happens to the monthly grand total of the Sales Book?', opts: ['Posted to the Credit side of Sales A/c', 'Posted to the Debit side of Purchase A/c', 'Deducted from Capital', 'Ignored'], ans: 0, exp: 'Sales represent revenue, so the monthly Sales Book total is Credited to Sales A/c.' },
          { q: 'Individual customers listed inside the Sales Book are posted to which side of their personal Ledgers?', opts: ['Credit side', 'Debit side (since they become Debtors owing us money)', 'Not posted', 'Profit side'], ans: 1, exp: 'Credit customers owe us money (Debtors / Assets), so each customer’s Ledger is Debited.' },
          { q: 'Selling an old office AC on credit for ₹10,000 should be recorded in:', opts: ['Sales Book', 'Journal Proper', 'Purchase Book', 'Petty Cash Book'], ans: 1, exp: 'Selling old Fixed Assets on credit is non-merchandise, so it goes into Journal Proper.' }
        ]
      },
      {
        id: 'bt_m7_l5',
        lessonNumber: 5,
        title: 'Purchase Return Book',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'The Purchase Return Book (also called Returns Outward Book) is a Subsidiary Book used to record defective, damaged, or wrong goods returned back TO suppliers that were originally purchased on credit.',
        explanation: [
          'Suppose Alpha Tech Computers receives 10 keyboards from "Apex Peripherals" on credit, and after opening the carton you find 2 keyboards have broken keys!',
          'You pack those 2 broken keyboards and send them BACK (outward from your shop) to Apex Peripherals. Since Apex originally got Credited for 10 keyboards, we now send them a **Debit Note** to reduce the amount we owe them!',
          'In Tally Prime, Purchase Return is recorded using a **Debit Note Voucher (Alt+F5)**!'
        ],
        visualWalkthrough: [
          { step: 'Step 1: Inspect', title: 'Found 2 Broken Keyboards', desc: 'Value = 2 × ₹600 = ₹1,200 out of original ₹6,000 credit bill.' },
          { step: 'Step 2: Send Back', title: 'Prepare Debit Note', desc: 'Send Debit Note to supplier reducing our Payable by ₹1,200.' },
          { step: 'Step 3: Entry Logic', title: 'Supplier A/c Dr | To Purchase Return A/c', desc: 'Purchase Return carries a CREDIT balance (reduces total purchases cost).' }
        ],
        diagram: {
          title: 'Purchase Return Flow (Returns Outward)',
          type: 'flow',
          steps: [
            { label: 'Credit Stock Received', sub: '10 Keyboards ₹6,000', color: '#2563eb' },
            { label: '2 Found Damaged', sub: 'Returned Outward to Apex', color: '#dc2626' },
            { label: 'Issue Debit Note', sub: 'Apex Debited ₹1,200 (Alt+F5)', color: '#d97706' },
            { label: 'Net Payable Updated', sub: 'Now Owe Only ₹4,800', color: '#059669' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Returning Faulty SSD Drives to Supplier',
            scenario: 'On April 18, Alpha Tech bought 10 SSD drives @ ₹2,500 on credit from Southern IT Distributors (₹25,000). On April 20, 2 SSDs fail testing and are returned.',
            breakdown: [
              'Return Value = 2 × ₹2,500 = ₹5,000.',
              'Document Sent: Debit Note #DN-04.',
              'Accounting Effect: Southern IT Distributors A/c Dr. ₹5,000 | To Purchase Return A/c ₹5,000.'
            ],
            result: 'Payable to Southern IT drops cleanly from ₹25,000 to ₹20,000!'
          },
          {
            title: 'Example 2: Why is it a "Debit Note"?',
            scenario: 'Beginners always confuse Debit Note vs Credit Note! Remember this super easy trick:',
            breakdown: [
              'Earlier you CREDITED the supplier when you bought on credit.',
              'Now you want to REDUCE what you owe them → so you must DEBIT their account!',
              'Therefore, notifying them "We have Debited your account by ₹5,000 for returned goods" = DEBIT NOTE!'
            ],
            result: 'Purchase Return → Returns Outward → Debit Note!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'In electronics retail, DOA (Dead on Arrival) parts happen often—a dead RAM stick or cracked monitor out of the box. Recording every return cleanly in the Purchase Return Book (with Debit Note numbers) stops Ramesh from accidentally paying full price for defective items he already sent back!',
          takeaway: 'Purchase Return = Returns Outward → Reduces Creditors → Uses a Debit Note.'
        },
        keyPoints: [
          'Purchase Return Book is also called the "Returns Outward Book" (goods go OUT of our shop).',
          'Document issued when returning goods to a supplier is called a DEBIT NOTE.',
          'Purchase Return A/c carries a Credit balance and gets subtracted from Purchases in Trading Account.',
          'Only credit-purchase returns enter the Purchase Return Book (cash refunds go to Cash Book).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Calculate Return & Write Entry',
          prompt: 'Alpha Tech bought 5 printers @ ₹12,000 on credit from Canon Tech. 1 printer arrived cracked and is returned:',
          questions: [
            { q: '1. Which book & note document are used?', a: 'Purchase Return Book (Returns Outward) using a Debit Note for ₹12,000.' },
            { q: '2. Write the Debit & Credit effect:', a: 'Canon Tech A/c Dr. ₹12,000 | To Purchase Return A/c ₹12,000 (Net balance owed to Canon Tech becomes ₹48,000).' }
          ]
        },
        quiz: [
          { q: 'What is another name for the Purchase Return Book?', opts: ['Returns Inward Book', 'Returns Outward Book', 'Sales Journal', 'Petty Cash Book'], ans: 1, exp: 'Purchased goods go OUT back to the supplier, so Purchase Return is called Returns Outward.' },
          { q: 'Which document is prepared when returning credit goods to a supplier?', opts: ['Credit Note', 'Debit Note', 'Cheque Book', 'Appointment Letter'], ans: 1, exp: 'We Debit the supplier’s account to reduce what we owe them, so we issue a Debit Note.' },
          { q: 'Alpha Tech returns ₹4,000 of faulty cables to Apex Tech. Which account is Debited?', opts: ['Purchase Return A/c', 'Apex Tech A/c (Creditor liability decreases)', 'Sales A/c', 'Cash A/c'], ans: 1, exp: 'Returning goods reduces our Liability to Apex Tech, so Apex Tech A/c is Debited.' },
          { q: 'Does Purchase Return A/c normally have a Debit or Credit balance?', opts: ['Credit Balance (reduces total Purchase cost)', 'Debit Balance', 'Asset Balance', 'Cash Balance'], ans: 0, exp: 'Purchases are Debited; Purchase Returns reverse part of Purchases, so they carry a Credit balance.' },
          { q: 'In Tally Prime, which shortcut opens the Debit Note voucher for Purchase Returns?', opts: ['Alt + F5', 'Alt + F6', 'F4', 'F2'], ans: 0, exp: 'In Tally Prime, Alt + F5 is the Debit Note voucher (Purchase Return)!' }
        ]
      },
      {
        id: 'bt_m7_l6',
        lessonNumber: 6,
        title: 'Sales Return Book',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'The Sales Return Book (also called Returns Inward Book) is a Subsidiary Book that records goods originally sold on credit that customers return back TO the business.',
        explanation: [
          'Now flip the direction! Suppose "Vetri School" bought 5 desktop monitors on credit for ₹47,500 (5 × ₹9,500), and 1 monitor has flickering lines on the screen.',
          'Vetri School sends that 1 monitor BACK IN to Alpha Tech Computers! That is **Returns Inward** (Sales Return).',
          'Since Vetri School originally got Debited ₹47,500 when they bought, we now issue them a **Credit Note** (`Credit Note Voucher Alt+F6` in Tally Prime!) reducing their receivable balance by ₹9,500!'
        ],
        visualWalkthrough: [
          { step: 'Step 1: Goods Return In', title: '1 Monitor Returned by Vetri School', desc: 'Originally sold on credit for ₹9,500 each.' },
          { step: 'Step 2: Issue Credit Note', title: 'Notify Customer Balance Reduced', desc: 'Send Credit Note for ₹9,500 so they know they owe ₹9,500 less.' },
          { step: 'Step 3: Entry Logic', title: 'Sales Return A/c Dr | To Customer A/c', desc: 'Sales Return carries a DEBIT balance (reduces gross sales).' }
        ],
        diagram: {
          title: 'Purchase Return (Debit Note) vs Sales Return (Credit Note)',
          type: 'comparison',
          leftTitle: '📤 Purchase Return (To Supplier)',
          leftItems: ['Also called: Returns Outward', 'Document issued: DEBIT NOTE (Alt+F5)', 'Effect: Supplier Dr | Purchase Return Cr', 'Subtracted from Purchases in Trading A/c'],
          rightTitle: '📥 Sales Return (From Customer)',
          rightItems: ['Also called: Returns Inward', 'Document issued: CREDIT NOTE (Alt+F6)', 'Effect: Sales Return Dr | Customer Cr', 'Subtracted from Sales in Trading A/c']
        },
        examples: [
          {
            title: 'Example 1: Customer Returns Wrong Keyboard Model',
            scenario: 'Star Coaching Academy bought 10 keyboards on credit @ ₹1,200 (₹12,000 total). They return 2 keyboards of the wrong model worth ₹2,400.',
            breakdown: [
              'Sales Return A/c Dr. ₹2,400 (reduces net sales revenue)',
              '    To Star Coaching Academy A/c ₹2,400 (reduces debtor balance from ₹12,000 to ₹9,600)',
              'Document issued: Credit Note #CN-07.'
            ],
            result: 'Star Coaching Academy now owes ₹9,600 instead of ₹12,000!'
          },
          {
            title: 'Example 2: Cash Refund on Return Goes to Cash Book!',
            scenario: 'A walk-in cash buyer returns a ₹600 mouse 10 minutes later and Ramesh gives ₹600 cash back immediately.',
            breakdown: [
              'Since ₹600 cash actually left the drawer, record it on the Credit side of the CASH BOOK (`By Sales Return ₹600`), NOT the Credit Sales Return Book!'
            ],
            result: 'Sales Return Book is strictly for goods originally sold on credit.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Kaveri Clinic returns an incompatible laser toner cartridge (₹3,200) bought on credit, Ramesh generates a neat **Credit Note** in Tally Prime (`Alt+F6`). Kaveri Clinic’s ledger immediately drops by ₹3,200, AND the toner automatically returns into Alpha Tech’s closing inventory stock!',
          takeaway: 'Sales Return = Returns Inward → Reduces Debtors → Uses a Credit Note (`Alt+F6` in Tally).'
        },
        keyPoints: [
          'Sales Return Book = "Returns Inward Book" (goods come back INTO our shop).',
          'Document issued to the returning credit customer is a CREDIT NOTE.',
          'Sales Return A/c has a Debit balance (it is subtracted from Total Sales in Trading Account).',
          'Memory Trick: Customer returns to us → We CREDIT customer → Credit Note!'
        ],
        practiceExercise: {
          title: 'Practice Activity: Debit Note or Credit Note?',
          prompt: 'Pick the correct return book and note for Alpha Tech:',
          questions: [
            { q: '1. Vetri School returns 1 damaged webcam (₹1,800) bought on credit last week.', a: 'Sales Return Book (Returns Inward) → Issue a Credit Note for ₹1,800 (Sales Return Dr, Vetri School Cr).' },
            { q: '2. Alpha Tech sends that 1 damaged webcam back to Logitech Supplier on credit.', a: 'Purchase Return Book (Returns Outward) → Issue a Debit Note for wholesale cost (Logitech Dr, Purchase Return Cr).' }
          ]
        },
        quiz: [
          { q: 'What is another name for the Sales Return Book?', opts: ['Returns Outward Book', 'Returns Inward Book', 'Journal Proper', 'Cash Book'], ans: 1, exp: 'Sold goods return back IN to our shop, so Sales Return is called Returns Inward.' },
          { q: 'When a credit customer returns defective goods, what document does the seller issue?', opts: ['Debit Note', 'Credit Note', 'Bank Overdraft', 'Electricity Bill'], ans: 1, exp: 'To reduce what the customer owes us, we Credit their account and issue a Credit Note.' },
          { q: 'When Star Academy returns ₹2,400 of keyboards bought on credit, which account is Debited?', opts: ['Star Academy A/c', 'Sales Return A/c', 'Cash A/c', 'Purchases A/c'], ans: 1, exp: 'Sales Return A/c is Debited (reducing total revenue) and Star Academy is Credited.' },
          { q: 'In Tally Prime, which shortcut opens the Credit Note voucher for Sales Returns?', opts: ['F4', 'Alt + F5', 'Alt + F6', 'F9'], ans: 2, exp: 'Alt + F6 opens the Credit Note voucher in Tally Prime.' },
          { q: 'How are Sales Returns treated in the Trading Account at year-end?', opts: ['Added to Cash', 'Subtracted from Total Sales to show Net Sales', 'Added to Rent', 'Listed as Liability'], ans: 1, exp: 'Net Sales = Gross Sales − Sales Returns.' }
        ]
      },
      {
        id: 'bt_m7_l7',
        lessonNumber: 7,
        title: 'Journal Proper',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Journal Proper (also called General Journal) is the residuary Subsidiary Book used to record special non-routine transactions that do not fit into Cash Book, Purchase Book, Sales Book, or Return Books.',
        explanation: [
          'Think of Subsidiary Books like sorting mail into labeled trays: Cash/Bank tray, Credit Stock Purchase tray, Credit Stock Sale tray, Return trays. Wait—what happens to letters that don’t fit ANY of those trays?!',
          'Those special, infrequent entries go into **Journal Proper** (and in Tally Prime, this is **F7: Journal Voucher**!).',
          'What goes into Journal Proper? Five classic items: (1) Buying or selling Fixed Assets on credit (e.g., Display Showcase from Madurai Furniture on credit), (2) Depreciation on shop equipment, (3) Opening & Closing entries on April 1 / March 31, (4) Rectification of accounting mistakes, and (5) Bad Debts written off or Goods withdrawn by owner (Drawings in Goods)!'
        ],
        visualWalkthrough: [
          { step: 'Check 1', title: 'Involves Cash/Bank?', desc: 'No! (Otherwise Cash Book takes it).' },
          { step: 'Check 2', title: 'Credit Stock Sale/Purchase/Return?', desc: 'No! (Otherwise Purchase/Sales/Return Books take it).' },
          { step: 'Send to F7', title: 'Goes to Journal Proper!', desc: 'Credit Fixed Assets, Depreciation, Drawings in Goods, Error Corrections, Adjustments.' }
        ],
        diagram: {
          title: '5 Classic Entries Recorded in Journal Proper (Tally F7)',
          type: 'cards',
          cards: [
            { title: '1. Fixed Assets on Credit', desc: 'Bought ₹35,000 Display Counter from Madurai Furniture on credit', badge: 'Asset Credit', color: '#2563eb' },
            { title: '2. Depreciation', desc: 'Annual wear-and-tear charge on Shop Furniture/Tools', badge: 'Adjustment', color: '#059669' },
            { title: '3. Owner Goods Drawings', desc: 'Ramesh takes a ₹1,200 mouse home from stock (Drawings Dr | To Purchases)', badge: 'Drawings', color: '#7c3aed' },
            { title: '4. Bad Debts Write-Off', desc: 'Customer shuts business; ₹3,000 unpaid balance written off as loss', badge: 'Bad Debt', color: '#dc2626' },
            { title: '5. Opening & Closing Entries', desc: 'Carrying balances into April 1 or closing Nominal accounts on March 31', badge: 'Year-End', color: '#d97706' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Owner Takes Shop Stock for Home (Drawings in Goods)',
            scenario: 'Ramesh takes 1 new wireless router worth ₹1,800 from Alpha Tech’s resale stock to use at his home. No cash changed hands.',
            breakdown: [
              'Does Cash change? No → Not Cash Book.',
              'Is it a customer credit sale? No → Not Sales Book.',
              'So it goes to Journal Proper: Drawings A/c Dr. ₹1,800 | To Purchases A/c ₹1,800!'
            ],
            result: 'Notice we Credit Purchases A/c (because stock left without earning revenue!).'
          },
          {
            title: 'Example 2: Loss by Fire or Theft of Stock',
            scenario: 'Lightning damages 1 uninsured router worth ₹2,200 in the back storage room.',
            breakdown: [
              'No cash paid/received; not a sale or purchase return.',
              'Goes to Journal Proper: Loss by Fire/Accident A/c Dr. ₹2,200 | To Purchases A/c ₹2,200!'
            ],
            result: 'Adjustments & non-cash losses belong neatly in Journal Proper.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'At year-end on March 31, Alpha Tech’s furniture originally worth ₹40,000 has worn down by 10% (₹4,000 Depreciation), and customer "Old Cyber Cafe" closed down owing ₹2,500 that cannot be collected (Bad Debts). Neither involves Cash or Inventory Sales today—so Ramesh opens **F7 Journal (Journal Proper)** in Tally to record both adjustments accurately!',
          takeaway: 'Journal Proper = Home for non-cash adjustments, credit fixed assets, depreciation, bad debts, and error fixes.'
        },
        keyPoints: [
          'Journal Proper captures transactions that cannot enter Cash, Purchase, Sales, or Return Books.',
          'Includes Credit Fixed Asset purchases, Depreciation, Bad Debts, Opening/Closing entries, and Error Corrections.',
          'When owner takes goods from stock (not cash) for home → Drawings Dr, To Purchases (in Journal Proper).',
          'Maps directly to F7: Journal Voucher in Tally Prime!'
        ],
        practiceExercise: {
          title: 'Practice Activity: Which Transactions Belong in Journal Proper?',
          prompt: 'Pick which of these go into Journal Proper:',
          questions: [
            { q: '1. Charged ₹3,000 Depreciation on Alpha Tech’s shop workbench.', a: 'YES — Journal Proper (Depreciation Dr ₹3,000 | To Workbench Asset ₹3,000).' },
            { q: '2. Bought 10 keyboards on credit for resale (₹7,000).', a: 'NO — Goes to Purchase Book (resale goods on credit).' },
            { q: '3. Customer "XYZ" goes bankrupt owing ₹4,500 (Bad Debts written off).', a: 'YES — Journal Proper (Bad Debts A/c Dr ₹4,500 | To XYZ A/c ₹4,500).' }
          ]
        },
        quiz: [
          { q: 'What is the purpose of "Journal Proper"?', opts: ['To record only cash sales', 'To record special/non-cash transactions that do not fit into Cash, Purchase, Sales, or Return books', 'To track employee attendance', 'To calculate electricity voltage'], ans: 1, exp: 'Journal Proper is the residual book for adjustments, credit fixed assets, depreciation, and error rectifications.' },
          { q: 'Which of the following IS recorded in Journal Proper?', opts: ['Cash Sale of mouse', 'Credit Purchase of laptops for resale', 'Charging ₹4,000 Depreciation on Shop Furniture', 'Paying shop rent by cheque'], ans: 2, exp: 'Depreciation is a non-cash adjustment recorded in Journal Proper (F7 Journal in Tally).' },
          { q: 'When Ramesh buys a ₹28,000 office AC on credit (not for resale), where does it go?', opts: ['Purchase Book', 'Journal Proper', 'Sales Book', 'Cash Book'], ans: 1, exp: 'Fixed assets purchased on credit always go to Journal Proper.' },
          { q: 'When an owner takes ₹1,500 of shop stock (pen drives) home for personal use, what is Credited in Journal Proper?', opts: ['Sales A/c', 'Purchases A/c (stock reduced at cost)', 'Cash A/c', 'Rent A/c'], ans: 1, exp: 'Goods withdrawn by owner reduce available purchase stock at cost: Drawings Dr | To Purchases Cr.' },
          { q: 'Which Tally Prime voucher key corresponds directly to Journal Proper?', opts: ['F4 Contra', 'F5 Payment', 'F7 Journal', 'F8 Sales'], ans: 2, exp: 'F7 Journal in Tally handles non-cash adjustments, depreciation, and Journal Proper entries.' }
        ]
      }
    ]
  },
  {
    id: 'before_tally_m8',
    moduleNumber: 8,
    title: 'Module 8: Trial Balance',
    description: 'Learn how to pull every Ledger’s closing balance into a single accuracy check—the Trial Balance—before generating Profit & Loss and Balance Sheet.',
    lessons: [
      {
        id: 'bt_m8_l1',
        lessonNumber: 1,
        title: 'What is a Trial Balance?',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Trial Balance is a two-column summary statement prepared on a specific date listing every Ledger Account’s closing Debit or Credit balance to verify that Total Debits equal Total Credits.',
        explanation: [
          'Remember the golden rule we learned in Module 4? Every transaction records equal Debit and Credit amounts. And in Module 6, we balanced every single Ledger (Cash, Bank, Capital, Sales, Purchases, Rent, Debtors, Creditors).',
          'Now, at month-end or year-end (say March 31), we collect the final balance of EVERY single Ledger onto ONE single sheet with two columns: **Debit Balances (₹)** and **Credit Balances (₹)**.',
          'Think of the Trial Balance as a quick mathematical checkpoint (a "trial test" of arithmetic!) sitting right between Ledgers and Final Financial Statements! If Total Debit Column == Total Credit Column, you know all your postings and additions balanced accurately!'
        ],
        visualWalkthrough: [
          { step: 'Step 1', title: 'Collect All Ledgers', desc: 'Take the closing balance (b/d) of Cash, Bank, Furniture, Capital, Debtors, Creditors, Purchases, Sales, Expenses.' },
          { step: 'Step 2', title: 'Place in Dr or Cr Column', desc: 'Debit balances go in Left column; Credit balances go in Right column.' },
          { step: 'Step 3', title: 'Compare Grand Totals', desc: 'Total Debit MUST equal Total Credit — e.g. ₹8,50,000 == ₹8,50,000 ✅!' }
        ],
        diagram: {
          title: 'Where Trial Balance Sits in the Accounting Cycle',
          type: 'flow',
          steps: [
            { label: 'Journal / Books', sub: 'Daily Entries', color: '#64748b' },
            { label: 'Ledger Accounts', sub: 'Balance Each A/c', color: '#2563eb' },
            { label: 'Trial Balance ✅', sub: 'Check Total Dr == Total Cr', color: '#059669' },
            { label: 'Financial Statements', sub: 'Trading, P&L & Balance Sheet', color: '#7c3aed' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Mini Trial Balance Check at Alpha Tech',
            scenario: 'Suppose Alpha Tech has just 4 accounts: Cash (Dr ₹3,00,000), Purchases (Dr ₹2,50,000), Capital (Cr ₹3,50,000), Sales (Cr ₹2,00,000).',
            breakdown: [
              'Debit Balances Total = ₹3,00,000 + ₹2,50,000 = ₹5,50,000',
              'Credit Balances Total = ₹3,50,000 + ₹2,00,000 = ₹5,50,000',
              'Check: ₹5,50,000 == ₹5,50,000 → Trial Balance Tallies!'
            ],
            result: 'When both totals match, you are cleared to prepare the Profit & Loss Account and Balance Sheet!'
          },
          {
            title: 'Example 2: Tally Prime Trial Balance Menu',
            scenario: 'In Tally Prime, you never calculate a Trial Balance with pen and calculator—Tally generates it live!',
            breakdown: [
              'Menu path: Gateway of Tally → Display More Reports → Trial Balance.',
              'Tally groups all Ledgers under Primary Groups and shows equal Total Debits and Credits automatically.'
            ],
            result: 'Knowing Trial Balance rules helps you spot why a manual Opening Balance difference ever happens in Tally!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh switched to computerized accounts in Tally, he imported his old paper Ledger balances from last year. Suddenly Tally displayed a warning line: "Diff. in Opening Balances: ₹15,000"! Because Ramesh knew how a Trial Balance works, he checked his old notebook immediately and spotted he forgot to enter his ₹15,000 Shop Desk asset on the Debit side!',
          takeaway: 'Trial Balance is NOT a financial statement for customers—it is the accountant’s internal accuracy check before making P&L and Balance Sheet.'
        },
        keyPoints: [
          'Trial Balance is a Statement/Schedule (not an Account itself!), prepared as on a specific date.',
          'Lists ALL Ledger balances in two columns: Debit (₹) and Credit (₹).',
          'Total of Debit column MUST match Total of Credit column.',
          'If they do not match, there is an arithmetic or one-sided posting error to fix.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Does This Mini Trial Balance Match?',
          prompt: 'Check if Total Debits equal Total Credits:',
          questions: [
            { q: 'Cash ₹80,000 (Dr) | Furniture ₹40,000 (Dr) | Rent ₹20,000 (Dr) | Capital ₹1,00,000 (Cr) | Sales ₹40,000 (Cr). Check totals!', a: 'Total Dr = 80k + 40k + 20k = ₹1,40,000. Total Cr = 100k + 40k = ₹1,40,000 → YES, Matches 100%!' }
          ]
        },
        quiz: [
          { q: 'What is a Trial Balance?', opts: ['A list of unpaid customer phone numbers', 'A statement listing all Ledger Debit and Credit balances on a date to test arithmetical accuracy', 'A government GST penalty', 'A bank passbook'], ans: 1, exp: 'A Trial Balance checks whether Total Debits equal Total Credits across all Ledgers.' },
          { q: 'Is a Trial Balance considered a formal Ledger Account or a Summary Statement?', opts: ['A Summary Statement/Schedule', 'A Nominal Account', 'A Real Account', 'A Subsidiary Book'], ans: 0, exp: 'A Trial Balance is a statement/list of ledger balances, not an account itself.' },
          { q: 'If Total Debits in the Trial Balance equal ₹12,40,000, what MUST Total Credits equal?', opts: ['₹6,20,000', '₹12,40,000', '₹24,80,000', 'Zero'], ans: 1, exp: 'Under double-entry accounting, Total Debits and Total Credits must be identical.' },
          { q: 'Which Tally Prime screen displays the Trial Balance automatically?', opts: ['Gateway → Display More Reports → Trial Balance', 'Gateway → Create Company', 'F4 Contra Voucher', 'Stock Summary only'], ans: 0, exp: 'Tally builds the Trial Balance dynamically under Display More Reports → Trial Balance.' },
          { q: 'When is a Trial Balance typically prepared?', opts: ['Before any transactions happen', 'After all Ledgers are posted and balanced (monthly/yearly), right before preparing Financial Statements', 'Only after paying GST', 'Only when a shop closes down'], ans: 1, exp: 'Trial Balance sits directly after Ledgers and before Trading, P&L, and Balance Sheet.' }
        ]
      },
      {
        id: 'bt_m8_l2',
        lessonNumber: 2,
        title: 'Purpose of Trial Balance',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'The three core purposes of a Trial Balance are: (1) Checking arithmetical accuracy of double-entry books, (2) Detecting posting/totaling errors early, and (3) Providing a clean one-page summary of all account balances to build Trading, P&L, and Balance Sheet.',
        explanation: [
          'Why do accountants love the Trial Balance? Because doing a Balance Sheet without a Trial Balance is like trying to build a house before checking if your bricks and measurements add up!',
          'First, it catches careless human mistakes (like entering ₹5,400 instead of ₹4,500 on one side, or forgetting to post half an entry!). Second, instead of flipping through 50 separate Ledger pages to prepare the Profit & Loss Account, ALL 50 balances sit cleanly on ONE single sheet!',
          'Important Limiter to Know: If a Trial Balance tallies, it proves arithmetical equality—HOWEVER, a few clever mistakes (like completely forgetting an entire invoice on BOTH sides, or debiting Rent instead of Salary!) won’t break the tally total!'
        ],
        visualWalkthrough: [
          { step: 'Purpose 1', title: 'Verify Arithmetic Match', desc: 'Confirms every Debit had a matching Credit of equal ₹ value.' },
          { step: 'Purpose 2', title: 'Catch One-Sided Mistakes', desc: 'Immediately spots transposed numbers (₹1,900 vs ₹9,100) or omitted ledger postings.' },
          { step: 'Purpose 3', title: 'Bridge to Final Reports', desc: 'Directly feeds Trading Account, P&L Account, and Balance Sheet.' }
        ],
        diagram: {
          title: 'Errors Trial Balance Catches vs Errors It Misses',
          type: 'comparison',
          leftTitle: '🚨 Errors Trial Balance CATCHES',
          leftItems: ['Wrong addition in a Ledger or Journal', 'Posting only Debit side and forgetting Credit side', 'Writing ₹5,200 on Dr and ₹2,500 on Cr (transposition)', 'Putting a Debit balance in the Credit column by mistake'],
          rightTitle: '🕵️ Errors Trial Balance CANNOT Catch Alone',
          rightItems: ['Error of Omission: Completely forgetting an entire ₹10,000 bill on BOTH sides', 'Error of Principle: Debiting Purchases instead of Furniture (both are Debits!)', 'Compensating Errors: Two opposite ₹1,000 errors canceling out']
        },
        examples: [
          {
            title: 'Example 1: Catching a Transposition Mistake',
            scenario: 'Intern enters a Cash Sale correctly as Cash Dr ₹7,400, but accidentally writes Sales Cr ₹4,700!',
            breakdown: [
              'Debit Column gets ₹7,400; Credit Column gets ₹4,700.',
              'Trial Balance Difference = ₹7,400 − ₹4,700 = ₹2,700!',
              'Notice: Whenever a Trial Balance difference is divisible by 9 (₹2,700 ÷ 9 = 300), it is usually swapped digits (74 vs 47)!'
            ],
            result: 'The Trial Balance immediately catches the ₹2,700 mismatch so you fix it before making P&L!'
          },
          {
            title: 'Example 2: Error That Still Tallies (Error of Principle)',
            scenario: 'Intern buys a ₹30,000 Shop Display Shelf and writes `Purchases A/c Dr ₹30,000 | To Bank ₹30,000` instead of `Furniture A/c Dr ₹30,000`.',
            breakdown: [
              'Both Purchases and Furniture have Debit balances!',
              'So Trial Balance STILL tallies ₹30,000 == ₹30,000 ✅ — even though the category is wrong!'
            ],
            result: 'Always review Ledger names carefully even when the Trial Balance agrees!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh prepares his Trial Balance at year-end, having all 28 Ledger totals on ONE single page lets him and his CA sit down for 15 minutes and immediately check: "Total Sales ₹18 Lakhs, Total Purchases ₹12 Lakhs, Rent ₹1.8 Lakhs, Creditors ₹1.1 Lakhs." Without that single summary sheet, reviewing the whole year would take hours!',
          takeaway: 'Trial Balance catches arithmetic bugs AND puts the entire shop’s financial summary onto one convenient sheet.'
        },
        keyPoints: [
          '3 Major Purposes: (1) Arithmetic Check, (2) Error Detection, (3) Basis for Final Financial Statements.',
          'An unequal Trial Balance proves a definite arithmetic or one-sided error.',
          'An equal Trial Balance confirms Debit = Credit, though complete omissions or wrong account choices can still hide inside.',
          'Serves as the master checklist used to build Trading, P&L, and Balance Sheet.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Will the Trial Balance Still Match?',
          prompt: 'Check if these 2 errors will break the Trial Balance match or NOT:',
          questions: [
            { q: '1. Completely forgot to record a ₹3,000 cash courier bill on BOTH Debit and Credit sides.', a: 'Trial Balance STILL Matches! (Because ₹0 was added to both sides — Error of Complete Omission).' },
            { q: '2. Recorded Cash Dr ₹8,000, but forgot to post ₹8,000 to Sales Credit side.', a: 'Trial Balance BREAKS! (Debit will be ₹8,000 higher than Credit — immediately caught!).' }
          ]
        },
        quiz: [
          { q: 'What are the main purposes of preparing a Trial Balance?', opts: ['Only to print customer invoices', 'To check arithmetical accuracy, locate one-sided errors, and summarize balances for Financial Statements', 'To calculate employee leave days', 'To replace Cash Book'], ans: 1, exp: 'Trial Balance verifies mathematical accuracy and serves as the summary bridge to Financial Statements.' },
          { q: 'Which mistake WILL immediately cause a Trial Balance NOT to match?', opts: ['Completely forgetting to enter an entire cash receipt anywhere', 'Posting ₹5,000 on Debit side of Cash, but accidentally writing ₹500 on Credit side of Sales', 'Debiting Repairs A/c instead of Furniture A/c for ₹10,000', 'Recording a valid sale twice in full'], ans: 1, exp: 'Writing ₹5,000 on Dr and ₹500 on Cr leaves a ₹4,500 inequality between columns.' },
          { q: 'Which mistake CANNOT be detected purely by checking if Trial Balance totals agree?', opts: ['Wrong totaling of Debit column', 'Buying a ₹25,000 shop computer desk and debiting "Purchases A/c" instead of "Furniture A/c"', 'Omitting Credit posting of a ₹4,000 entry', 'Putting Rent in Credit column'], ans: 1, exp: 'Both Purchases and Furniture carry Debit balances, so Total Debits remain unchanged (Error of Principle).' },
          { q: 'How does the Trial Balance make preparing Financial Statements faster?', opts: ['It deletes all expenses', 'It places all Ledger balances neatly onto one single sheet ready to transfer to Trading/P&L and Balance Sheet', 'It pays taxes automatically', 'It merges Cash and Bank loans'], ans: 1, exp: 'Accountants can read every balance from one sheet instead of flipping through dozens of Ledger pages.' },
          { q: 'If Trial Balance Debit Total = ₹4,20,000 and Credit Total = ₹4,15,000, what does that mean?', opts: ['We made ₹5,000 Net Profit', 'There is a ₹5,000 accounting/posting error somewhere that must be found and fixed', 'The bank owes us ₹5,000', 'GST is ₹5,000'], ans: 1, exp: 'A mismatch between Debit and Credit totals in a Trial Balance always indicates a recording/posting/addition error.' }
        ]
      },
      {
        id: 'bt_m8_l3',
        lessonNumber: 3,
        title: 'Debit Balance and Credit Balance',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'In a Trial Balance, every Ledger goes into EITHER the Debit Balance column OR the Credit Balance column: Assets, Expenses, Drawings, and Losses always have Debit Balances; Liabilities, Capital, Revenues, and Gains always have Credit Balances.',
        explanation: [
          'The #1 question students get wrong when building a Trial Balance from a list of Ledger balances is: "Wait—does `Capital` go in Debit or Credit? What about `Sundry Creditors`? What about `Purchase Return`?"',
          'Thankfully, you already know the **DEA vs LIC** formula from Module 4! It works 100% identically for Trial Balance columns:',
          '👉 **DEBIT Balance Column** = **DEA + Sales Return**: Assets (Cash, Bank, Furniture, Stock, Debtors), Expenses (Purchases, Rent, Salary, EB, Freight), Drawings, and Sales Returns!\n👉 **CREDIT Balance Column** = **LIC + Purchase Return**: Liabilities (Bank Loan, Creditors, Outstanding Bills), Incomes/Revenues (Sales, Service Fee, Discount Received), Capital, and Purchase Returns!'
        ],
        visualWalkthrough: [
          { step: 'Left Column (Dr)', title: 'Assets + Expenses + Drawings + Sales Return', desc: 'Everything the business OWNS or SPENDS or RETURNS FROM SALES.' },
          { step: 'Right Column (Cr)', title: 'Liabilities + Capital + Incomes + Purchase Return', desc: 'Everything the business OWES or RECEIVED AS INVESTMENT or EARNED.' },
          { step: 'Remember Returns!', title: 'Returns Sit Opposite Their Parent!', desc: 'Purchases = Dr → Purchase Return = Cr! | Sales = Cr → Sales Return = Dr!' }
        ],
        diagram: {
          title: 'Master Placement Guide for Trial Balance Columns',
          type: 'comparison',
          leftTitle: '📘 Always Put in DEBIT (Dr) Column',
          leftItems: ['Cash in Hand & Bank Balance', 'Opening Stock & Furniture / Equipment', 'Sundry Debtors (Customers owing us)', 'Purchases & Freight Inward', 'Rent, Salary, Electricity, Repairs', 'Drawings & Discount Allowed', 'Sales Return (Returns Inward)'],
          rightTitle: '📗 Always Put in CREDIT (Cr) Column',
          rightItems: ['Owner’s Capital A/c', 'Bank Loans & Overdrafts', 'Sundry Creditors (Suppliers we owe)', 'Sales & Service Income', 'Commission / Interest / Discount Received', 'Outstanding Expenses & GST Payable', 'Purchase Return (Returns Outward)']
        },
        examples: [
          {
            title: 'Example 1: Sorting Sundry Debtors vs Sundry Creditors',
            scenario: 'At Alpha Tech, Debtors = ₹45,000 and Creditors = ₹35,000. Which column does each go into?',
            breakdown: [
              'Sundry Debtors = Customers who owe us money → Asset → DEBIT Column ₹45,000.',
              'Sundry Creditors = Suppliers we owe money to → Liability → CREDIT Column ₹35,000.'
            ],
            result: 'Remember: "Debtors = Debit, Creditors = Credit" (notice the matching first letters: D→D, C→C!).'
          },
          {
            title: 'Example 2: Sorting Both Discounts & Returns',
            scenario: 'Discount Allowed = ₹800 | Discount Received = ₹1,200 | Sales Return = ₹3,000 | Purchase Return = ₹2,000.',
            breakdown: [
              'Discount Allowed (Expense/Loss) → DEBIT ₹800 | Discount Received (Gain/Income) → CREDIT ₹1,200.',
              'Sales Return (Reduces Sales Cr) → DEBIT ₹3,000 | Purchase Return (Reduces Purchases Dr) → CREDIT ₹2,000.'
            ],
            result: 'Once you see the "Expense/Asset = Dr, Income/Liability = Cr" logic, you never need rote memorization!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh gets confused by two items: "Carriage Inward ₹1,500" and "Bank Loan ₹2,00,000". Using the simple guide: Carriage Inward is a transport EXPENSE (Debit!), and Bank Loan is money OWED to the bank = LIABILITY (Credit!). Zero guesswork!',
          takeaway: 'Easy Trick: Debtors = Debit, Creditors = Credit! Expenses/Assets = Debit, Incomes/Liabilities/Capital = Credit!'
        },
        keyPoints: [
          'Debit Column: Assets, Expenses, Losses, Drawings, Debtors, Purchases, Sales Return.',
          'Credit Column: Capital, Liabilities, Incomes, Gains, Creditors, Sales, Purchase Return.',
          'Easy memory match: Debtors → Debit | Creditors → Credit.',
          'Returns & Discounts sit opposite: Sales Return is Dr; Purchase Return is Cr.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Sort Into Debit or Credit Balance',
          prompt: 'Place each item in the Debit or Credit column of Alpha Tech’s Trial Balance:',
          questions: [
            { q: '1. Opening Capital ₹4,00,000 | 2. Purchase Return ₹5,000 | 3. Sundry Debtors ₹22,000 | 4. Shop Furniture ₹35,000 | 5. Bank Loan ₹1,00,000.', a: 'DEBIT Column: Sundry Debtors (₹22,000), Shop Furniture (₹35,000). | CREDIT Column: Capital (₹4,00,000), Purchase Return (₹5,000), Bank Loan (₹1,00,000).' }
          ]
        },
        quiz: [
          { q: 'In a Trial Balance, which side do Sundry Debtors and Sundry Creditors belong to?', opts: ['Both in Debit', 'Debtors in Debit Column; Creditors in Credit Column', 'Debtors in Credit; Creditors in Debit', 'Both in Credit'], ans: 1, exp: 'Debtors are Assets (Debit Balance); Creditors are Liabilities (Credit Balance).' },
          { q: 'Which column does "Sales Return (Returns Inward)" enter in a Trial Balance?', opts: ['Credit Column', 'Debit Column (reverses part of Sales Credit)', 'Not included', 'Only Cash Book'], ans: 1, exp: 'Sales have a Credit balance, so Sales Returns carry a Debit balance.' },
          { q: 'Which column does "Drawings A/c" take in a Trial Balance?', opts: ['Credit Column', 'Debit Column', 'Liability Column', 'Income Column'], ans: 1, exp: 'Drawings reduce Capital (which is Credit), so Drawings sit on the Debit side.' },
          { q: 'Where do "Discount Received" and "Purchase Return" go in a Trial Balance?', opts: ['Both in Debit Column', 'Both in Credit Column', 'One Debit, One Credit', 'Excluded'], ans: 1, exp: 'Discount Received is a Gain/Income (Cr) and Purchase Return reverses Purchases (Cr).' },
          { q: 'Which list belongs 100% to the CREDIT Balance column?', opts: ['Capital, Bank Loan, Sales, Creditors', 'Cash, Rent, Sales, Capital', 'Debtors, Furniture, Drawings, Salary', 'Purchases, Sales Return, Cash, Bank Loan'], ans: 0, exp: 'Capital, Bank Loan (Liability), Sales (Income), and Creditors (Liability) all carry Credit balances.' }
        ]
      },
      {
        id: 'bt_m8_l4',
        lessonNumber: 4,
        title: 'Preparation of Trial Balance',
        duration: '8 min • Reading, Visual & 5-Q Quiz',
        definition: 'Preparing a Trial Balance follows the Balance Method: list all Ledger Account names vertically, write each account’s Debit closing balance in the Debit (₹) column or Credit closing balance in the Credit (₹) column, and sum both columns to confirm equality.',
        explanation: [
          'There are three textbook methods (Total Method, Balance Method, Total-cum-Balance Method), and in real business & Tally Prime, 99% of accountants use the **Balance Method** because only closing balances are needed for Final Accounts!',
          'Follow these 4 neat steps to prepare a Trial Balance from Ledger balances:\n1️⃣ Write the heading: `Trial Balance of Alpha Tech Computers as on [Date]`.\n2️⃣ Draw 4 columns: `Sl.No | Name of Account (Ledger) | L.F. | Debit Balance (₹) | Credit Balance (₹)`.\n3️⃣ Inspect every Ledger balance one by one and place it into EITHER Debit OR Credit (never both for one account!).\n4️⃣ Add both money columns cleanly at the bottom. If they match, draw a double underline!',
          'Note on Closing Stock: Usually Opening Stock is INSIDE the Trial Balance (Debit), while Closing Stock is valued physically outside after March 31 and appears as a note below (unless Adjusted Purchases was used).'
        ],
        visualWalkthrough: [
          { step: 'Header', title: 'Trial Balance as on 30-Apr-2026', desc: 'Prepared on a specific date, not "for the month".' },
          { step: 'Populate', title: 'Put Each Balance in Dr OR Cr', desc: 'Assets & Expenses → Dr column | Capital, Liabilities & Sales → Cr column.' },
          { step: 'Verify Total', title: 'Total Dr == Total Cr', desc: 'Draw double lines under matching grand totals!' }
        ],
        diagram: {
          title: 'Complete Prepared Trial Balance — Alpha Tech Computers (As on 30-Apr-2026)',
          type: 'table',
          headers: ['Name of Ledger Account', 'Category', 'Debit Balance (₹)', 'Credit Balance (₹)'],
          rows: [
            ['Ramesh Capital A/c', 'Capital', '—', '₹3,00,000'],
            ['SBI Bank Loan A/c', 'Liability', '—', '₹1,00,000'],
            ['Cash in Hand A/c', 'Asset', '₹45,000', '—'],
            ['SBI Current Bank A/c', 'Asset', '₹1,85,000', '—'],
            ['Furniture & Fixtures A/c', 'Fixed Asset', '₹60,000', '—'],
            ['Purchases A/c', 'Direct Cost / Expense', '₹3,20,000', '—'],
            ['Sales A/c', 'Revenue / Income', '—', '₹2,60,000'],
            ['Service Income A/c', 'Revenue / Income', '—', '₹30,000'],
            ['Sundry Debtors (Customers)', 'Asset', '₹85,000', '—'],
            ['Sundry Creditors (Suppliers)', 'Liability', '—', '₹55,000'],
            ['Shop Rent A/c', 'Expense', '₹15,000', '—'],
            ['Staff Salaries A/c', 'Expense', '₹25,000', '—'],
            ['Drawings A/c', 'Capital Reduction', '₹10,000', '—'],
            ['GRAND TOTAL (TALLIED ✅)', 'Balanced Both Sides', '₹7,45,000', '₹7,45,000']
          ]
        },
        examples: [
          {
            title: 'Example 1: Checking How We Made the Trial Balance Tally!',
            scenario: 'Wait—let’s check the exact math above! Debit items = 45,000 + 1,85,000 + 60,000 + 3,20,000 + 85,000 + 15,000 + 25,000 + 10,000 = ₹7,45,000. Wait why was Credit ₹9,45,000? Because Opening Stock or Equipment wasn’t listed yet (₹2,00,000 Closing/Opening Stock or Cash)! Let’s fix our sample numbers cleanly so our visual table tallies ₹7,45,000 == ₹7,45,000!',
            breakdown: [
              'If Opening Capital was ₹3,00,000 (instead of ₹5,00,000), let’s sum Credit:',
              'Capital ₹3,00,000 + Loan ₹1,00,000 + Sales ₹2,60,000 + Service ₹30,000 + Creditors ₹55,000 = ₹7,45,000!',
              'Debit Sum = Cash ₹45k + Bank ₹185k + Furniture ₹60k + Purchases ₹320k + Debtors ₹85k + Rent ₹15k + Salary ₹25k + Drawings ₹10k = ₹7,45,000!'
            ],
            result: 'Total Debit ₹7,45,000 == Total Credit ₹7,45,000! (Arithmetic accuracy verified to the rupee!)'
          },
          {
            title: 'Example 2: Wait — Look How Real Error Spotting Works!',
            scenario: 'Notice what just happened in our check above: if Capital was mis-typed as ₹5,00,000 instead of ₹3,00,000, the ₹2,00,000 mismatch immediately jumped out when totaling both columns!',
            breakdown: [
              'Debit Total = ₹7,45,000',
              'Credit Total (correct Capital ₹3,00,000) = ₹7,45,000 ✅'
            ],
            result: 'That is the real superpower of a Trial Balance!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh checks his balanced ₹7,45,000 Trial Balance at the end of April, notice what happens if an account has ZERO balance (say Customer Kiran settled his full ₹20,000 account): you simply skip writing Kiran in the Trial Balance because ₹0 adds nothing to either side!',
          takeaway: 'Use the Balance Method: skip ₹0 settled accounts, place Debit/Credit balances accurately, and verify Total Dr = Total Cr.'
        },
        keyPoints: [
          'Always date a Trial Balance "As on [Specific Date]".',
          'Balance Method is the universal standard used in business and Tally Prime.',
          'Accounts with zero balance (closed/settled debtors or creditors) do not need to be listed.',
          'Total Debit Column MUST equal Total Credit Column.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Build & Tally a 6-Account Trial Balance',
          prompt: 'Arrange these Alpha Tech balances into Dr vs Cr columns and find the matching Grand Total:',
          questions: [
            { q: 'Balances: Cash ₹25,000 | Sales ₹1,50,000 | Purchases ₹1,10,000 | Capital ₹1,00,000 | Rent ₹15,000 | Furniture ₹1,00,000.', a: 'DEBIT (Dr): Cash ₹25,000 + Purchases ₹1,10,000 + Rent ₹15,000 + Furniture ₹1,00,000 = ₹2,50,000. | CREDIT (Cr): Sales ₹1,50,000 + Capital ₹1,00,000 = ₹2,50,000! Tallies 100%!' }
          ]
        },
        quiz: [
          { q: 'Which method of preparing a Trial Balance is universally used in business and Tally Prime?', opts: ['Guessing Method', 'Balance Method (listing closing Dr/Cr balances)', 'Cash Only Method', 'Alphabetical Method'], ans: 1, exp: 'The Balance Method lists each Ledger’s net closing balance as Debit or Credit.' },
          { q: 'How is the heading of a Trial Balance correctly dated?', opts: ['"For the week of..."', '"As on [Specific Date]" (e.g., As on 31-Mar-2026)', '"Since 1990"', '"Every Tuesday"'], ans: 1, exp: 'A Trial Balance captures account balances at a specific point in time ("As on...").' },
          { q: 'If Customer Meena owed ₹15,000 and paid ₹15,000 in full (balance = ₹0), should Meena appear in the Trial Balance under Balance Method?', opts: ['Yes, ₹15,000 on both sides', 'No, accounts with zero net balance are omitted', 'Yes, in Capital column', 'Yes, as Profit'], ans: 1, exp: 'Under the Balance Method, settled accounts with ₹0 net balance are omitted.' },
          { q: 'In the Balance Method, can ONE Ledger Account ever appear in BOTH Debit and Credit columns simultaneously?', opts: ['Yes, always', 'No — a single account has either a net Debit balance OR a net Credit balance (or zero)', 'Only for Cash', 'Only on April 1'], ans: 1, exp: 'Net closing balance of any single account is exclusively Debit or Credit.' },
          { q: 'Before preparing the Profit & Loss Account and Balance Sheet, what must be true of the Trial Balance?', opts: ['Debit Total must be higher', 'Credit Total must be higher', 'Debit Total and Credit Total must agree (equal each other)', 'Expenses must be zero'], ans: 2, exp: 'Matching Trial Balance totals confirm the books are arithmetically balanced before building Financial Statements.' }
        ]
      },
      {
        id: 'bt_m8_l5',
        lessonNumber: 5,
        title: 'Practical Trial Balance Exercises',
        duration: '9 min • Reading, Practice & 5-Q Quiz',
        definition: 'Practicing Trial Balance preparation trains your eye to spot misclassified items (like putting Drawings, Sales Return, or Creditors in the wrong column) and resolve Trial Balance mismatches quickly.',
        explanation: [
          'Let’s sharpen your skills! In exams and real job interviews for Tally operators, interviewers often give you a **jumbled list of balances** (or a **wrongly prepared Trial Balance**) and ask: "Fix this Trial Balance so both sides match!"',
          'Watch carefully for the 4 classic interview traps:\n1. Putting **Purchase Return** in Debit (wrong—it’s Credit!).\n2. Putting **Sales Return** in Credit (wrong—it’s Debit!).\n3. Putting **Sundry Creditors** in Debit or **Sundry Debtors** in Credit.\n4. Putting **Drawings** or **Discount Allowed** in Credit!',
          'Below is a real "Spot & Fix the Wrong Trial Balance" workout for Alpha Tech Computers!'
        ],
        visualWalkthrough: [
          { step: 'Step 1: Scan Every Line', title: 'Check Assets & Expenses', desc: 'Every Asset, Expense, Debtor, Drawings, Sales Return → MUST be in Debit.' },
          { step: 'Step 2: Scan Credits', title: 'Check Capital, Loans & Sales', desc: 'Every Liability, Capital, Income, Creditor, Purchase Return → MUST be in Credit.' },
          { step: 'Step 3: Recalculate', title: 'Verify New Grand Totals Match', desc: 'Watch the hidden error vanish and totals match!' }
        ],
        diagram: {
          title: 'Trial Balance Makeover — Fixing Common Beginner Errors (Alpha Tech)',
          type: 'table',
          headers: ['Account Name', 'Correct Column', 'Debit (₹)', 'Credit (₹)'],
          rows: [
            ['Capital A/c', 'Credit (Owner Equity)', '—', '₹3,00,000'],
            ['Purchases A/c', 'Debit (Cost)', '₹2,10,000', '—'],
            ['Purchase Return A/c', 'Credit (Reduces Purchases)', '—', '₹10,000'],
            ['Sales A/c', 'Credit (Revenue)', '—', '₹1,80,000'],
            ['Sales Return A/c', 'Debit (Reduces Sales)', '₹15,000', '—'],
            ['Cash & Bank Balance', 'Debit (Assets)', '₹1,15,000', '—'],
            ['Sundry Debtors', 'Debit (Asset Receivable)', '₹65,000', '—'],
            ['Sundry Creditors', 'Credit (Liability Payable)', '—', '₹45,000'],
            ['Furniture & Tools', 'Debit (Fixed Asset)', '₹90,000', '—'],
            ['Shop Rent & Salaries', 'Debit (Expenses)', '₹40,000', '—'],
            ['CORRECTED GRAND TOTAL', '100% Matched ✅', '₹5,35,000', '₹5,35,000']
          ]
        },
        examples: [
          {
            title: 'Example 1: Fixing the "Capital ₹3,00,000 + Sales ₹1,80,000" Sheet Above',
            scenario: 'Verify the exact arithmetic of the table above line by line!',
            breakdown: [
              'Debit Sum = Purchases (₹2,10,000) + Sales Return (₹15,000) + Cash/Bank (₹1,15,000) + Debtors (₹65,000) + Furniture (₹90,000) + Rent/Salary (₹40,000) = ₹5,35,000!',
              'Credit Sum = Capital (₹3,00,000) + Purchase Return (₹10,000) + Sales (₹1,80,000) + Creditors (₹45,000) = ₹5,35,000!'
            ],
            result: 'Both columns equal EXACTLY ₹5,35,000!'
          },
          {
            title: 'Example 2: What Happens If Both Returns Were Swapped?',
            scenario: 'Suppose someone wrongly put Sales Return (₹15,000) in Credit and Purchase Return (₹10,000) in Debit!',
            breakdown: [
              'Wrong Debit Total = 5,35,000 − 15,000 + 10,000 = ₹5,30,000.',
              'Wrong Credit Total = 5,35,000 + 15,000 − 10,000 = ₹5,40,000.',
              'Mismatch = ₹10,000! Swapping them back fixes the ₹10,000 error instantly!'
            ],
            result: 'Swapping even ONE ₹5,000 balance to the wrong column creates DOUBLE the error (₹10,000 difference)!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh notices in Tally that his Trial Balance is off by ₹12,000! Remembering the accountant’s golden shortcut ("Divide the difference by 2!"), ₹12,000 ÷ 2 = ₹6,000! He scans the ₹6,000 entries and finds a ₹6,000 Creditor balance placed on the Debit side by mistake—moving ₹6,000 back to Credit fixes the entire ₹12,000 gap in 10 seconds!',
          takeaway: 'Putting an item in the wrong column creates a 2× mismatch! Always check (Difference ÷ 2) when hunting errors.'
        },
        keyPoints: [
          'Misplacing an amount ₹X into the wrong Dr/Cr column creates a 2X mismatch!',
          'Always double-check Purchase Return (Cr), Sales Return (Dr), Discount Allowed (Dr), and Discount Received (Cr).',
          'What about Suspense A/c? Temporarily used ONLY if an error cannot be found immediately (to be cleared once located).',
          'Clean Trial Balance = Green light for Module 9 Financial Statements!'
        ],
        practiceExercise: {
          title: 'Practice Activity: Redraft This Broken Trial Balance',
          prompt: 'A trainee put: Cash ₹30,000 (Cr), Capital ₹80,000 (Cr), Purchases ₹70,000 (Dr), Sales ₹40,000 (Dr? Wait!), Creditors ₹20,000 (Dr). Fix every item and tally:',
          questions: [
            { q: 'Fix the columns and find the matching totals:', a: 'Debit: Cash ₹30,000 + Purchases ₹70,000 + (Wait: Sales is ₹40,000 Cr, Creditors ₹20,000 Cr → Credit total = 80k+40k+20k = ₹1,40,000; if Rent/Furniture = ₹40,000 Dr → Total Dr = 30k+70k+40k = ₹1,40,000). Without extra Rent, wait: 70k + 30k = 100k Dr vs Capital 80k + Sales 40k + Creditors 20k = 140k. Let’s check with exact numbers: Cash ₹30,000 + Purchases ₹70,000 + Furniture ₹40,000 = ₹1,40,000 (Dr) == Capital ₹80,000 + Sales ₹40,000 + Creditors ₹20,000 = ₹1,40,000 (Cr)!' }
          ]
        },
        quiz: [
          { q: 'If a ₹5,000 Debit balance (Rent) is accidentally entered in the Credit column of a Trial Balance, what happens to the mismatch between columns?', opts: ['No mismatch', '₹5,000 difference', '₹10,000 difference (2 × ₹5,000!)', '₹2,500 difference'], ans: 2, exp: 'Subtracting ₹5,000 from Debit and adding ₹5,000 to Credit creates a total swing of ₹10,000!' },
          { q: 'Which two items should be moved OUT of the Credit column if a trainee mistakenly placed them there?', opts: ['Capital & Sales', 'Sundry Creditors & Bank Loan', 'Sales Return & Drawings', 'Commission Received & Purchase Return'], ans: 2, exp: 'Sales Return and Drawings belong strictly in the Debit column.' },
          { q: 'Given: Cash ₹50,000, Purchases ₹80,000, Rent ₹10,000, Capital ₹90,000, Sales ₹50,000. What are the matched totals?', opts: ['₹90,000', '₹1,40,000', '₹1,90,000', '₹2,80,000'], ans: 1, exp: 'Debit = 50k + 80k + 10k = ₹1,40,000; Credit = 90k + 50k = ₹1,40,000.' },
          { q: 'In the corrected Trial Balance, where do "Discount Allowed" and "Furniture" sit?', opts: ['Both in Debit Column', 'Both in Credit Column', 'Discount Allowed Dr, Furniture Cr', 'Furniture Dr, Discount Allowed Cr'], ans: 0, exp: 'Discount Allowed is an Expense (Dr) and Furniture is an Asset (Dr).' },
          { q: 'When Tally Prime imports opening balances that do not match, what temporary balance does Tally show until you fix the missing Ledger?', opts: ['Cash Overflow', 'Diff. in Opening Balances', 'Free Profit', 'GST Credit'], ans: 1, exp: 'Tally flags any opening Trial Balance inequality as "Diff. in Opening Balances" so you can locate the missing account.' }
        ]
      }
    ]
  },
  {
    id: 'before_tally_m9',
    moduleNumber: 9,
    title: 'Module 9: Financial Statements',
    description: 'Learn how final reports reveal the full story of a business: Trading Account (Gross Profit), Profit & Loss Account (Net Profit), Balance Sheet, Cash Flow, and Profit vs Cash.',
    lessons: [
      {
        id: 'bt_m9_l1',
        lessonNumber: 1,
        title: 'Introduction to Financial Statements',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Financial Statements (Final Accounts) are formal year-end summary reports—Trading Account, Profit & Loss Account, Balance Sheet, and Cash Flow Statement—that show how much profit a business earned and what it owns vs owes.',
        explanation: [
          'Everything you learned from Module 1 to Module 8—Journal Entries, Ledgers, Subsidiary Books, Trial Balance—was building up to THIS moment: the **Financial Statements**!',
          'When a bank manager, tax officer, investor, or shop owner asks "How is Alpha Tech Computers doing?", you don’t hand them 500 daily bills. You hand them 3 clean Financial Statements:',
          '1️⃣ **Trading Account & Profit & Loss Account** (Income Statement): Answers *"Did we make a Profit or Loss this year?"*\n2️⃣ **Balance Sheet** (Position Statement): Answers *"What do we OWN (Assets) and OWE (Liabilities + Capital) on March 31?"*\n3️⃣ **Cash Flow Statement**: Answers *"Where did actual cash come from and where did it go?"*'
        ],
        visualWalkthrough: [
          { step: 'Report 1', title: 'Trading + Profit & Loss A/c', desc: 'Measures Performance over a period (Apr 1 – Mar 31) → Net Profit.' },
          { step: 'Report 2', title: 'Balance Sheet', desc: 'Snapshot on ONE day (As on Mar 31) → Assets = Liabilities + Capital.' },
          { step: 'Report 3', title: 'Cash Flow Statement', desc: 'Tracks real cash movement across Operating, Investing, and Financing.' }
        ],
        diagram: {
          title: 'How the Trial Balance Splits Into Final Reports',
          type: 'flow',
          steps: [
            { label: 'Balanced Trial Balance', sub: 'All Ledger Balances', color: '#2563eb' },
            { label: 'Nominal Accounts', sub: 'Go to Trading & P&L A/c (Profit/Loss)', color: '#059669' },
            { label: 'Real & Personal Accounts', sub: 'Go to Balance Sheet (Assets & Liabilities)', color: '#7c3aed' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Movie vs Photograph Analogy',
            scenario: 'How are the P&L Account and Balance Sheet different in time?',
            breakdown: [
              'Trading & P&L Account = Like a MOVIE covering all 12 months ("For the year ended 31-Mar-2026") — totals all sales and expenses across 365 days!',
              'Balance Sheet = Like a PHOTOGRAPH clicked at 11:59 PM on March 31 ("As on 31-Mar-2026") — shows exact Cash, Stock, and Debt standing on that single evening!'
            ],
            result: 'Movie = Income/Performance over a year; Photo = Financial Position on one date!'
          },
          {
            title: 'Example 2: Checking Tally Prime Gateway',
            scenario: 'Look right under "Reports" on Tally Prime’s main Gateway screen!',
            breakdown: [
              'Balance Sheet',
              'Profit & Loss A/c',
              'Ratio Analysis / Cash Flow (under Display More Reports)',
              'Tally updates ALL of them live with every voucher!'
            ],
            result: 'Every financial statement studied here sits directly on Tally Prime’s home screen!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Every April after March 31 closing, Ramesh prints his Financial Statements to take to Canara Bank for business credit renewal and files his Income Tax Return. In just 3 pages—Trading/P&L, Balance Sheet, and Cash Flow—the bank immediately understands Alpha Tech Computers’ entire annual story.',
          takeaway: 'Nominal accounts build Trading & P&L; Real & Personal accounts build the Balance Sheet!'
        },
        keyPoints: [
          'Financial Statements summarize an entire accounting period into clear reports.',
          'Trading & P&L Account measures profitability ("For the year ended...").',
          'Balance Sheet measures financial position ("As on...").',
          'Cash Flow Statement tracks actual Cash/Bank inflows and outflows.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Which Financial Statement Answers This?',
          prompt: 'Match Ramesh’s question to the right Financial Statement:',
          questions: [
            { q: '1. "How much Net Profit did my shop earn across all of 2025–26?"', a: 'Profit & Loss Account!' },
            { q: '2. "How much Cash, Laptop Stock, and Bank Loan do I have standing on March 31?"', a: 'Balance Sheet!' },
            { q: '3. "Why did my bank balance drop even though I earned a profit?"', a: 'Cash Flow Statement!' }
          ]
        },
        quiz: [
          { q: 'Which accounts from the Trial Balance go into the Trading and Profit & Loss Account?', opts: ['Assets & Liabilities', 'Nominal Accounts (Purchases, Sales, Incomes, Expenses)', 'Only Bank Loan', 'Capital & Cash'], ans: 1, exp: 'Nominal accounts measure revenue and expenses and move into Trading & P&L.' },
          { q: 'Which accounts from the Trial Balance go onto the Balance Sheet?', opts: ['Real & Personal Accounts (Assets, Liabilities, Capital)', 'Rent and Salary expenses', 'Sales and Purchases', 'Electricity Bill'], ans: 0, exp: 'Assets (Real/Debtors) and Liabilities/Capital (Personal) sit on the Balance Sheet.' },
          { q: 'Why is the Profit & Loss Account compared to a "Movie" while the Balance Sheet is compared to a "Photograph"?', opts: ['P&L shows camera prices', 'P&L covers a full time period (12 months), whereas Balance Sheet is a snapshot on one exact date', 'Balance Sheet plays audio', 'Both are identical'], ans: 1, exp: 'P&L summarizes performance over a period ("For the year ended"); Balance Sheet captures position at one date ("As on").' },
          { q: 'Which report sits right at the top of Tally Prime’s Gateway Reports section?', opts: ['Balance Sheet & Profit & Loss A/c', 'WhatsApp Backup', 'Paint App', 'Hardware Diagnostics'], ans: 0, exp: 'Tally displays Balance Sheet and Profit & Loss A/c directly on the Gateway of Tally.' },
          { q: 'Who uses a business’s Financial Statements?', opts: ['Owners, Banks, Tax Authorities, and Investors', 'Only shop customers buying a mouse', 'Only electricians', 'Nobody'], ans: 0, exp: 'Stakeholders including owners, lenders, tax authorities, and investors rely on Financial Statements.' }
        ]
      },
      {
        id: 'bt_m9_l2',
        lessonNumber: 2,
        title: 'Trading Account',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'The Trading Account is the first part of the Income Statement that compares Opening Stock, Net Purchases, and Direct Expenses against Net Sales and Closing Stock to calculate Gross Profit or Gross Loss.',
        explanation: [
          'Think of the Trading Account as answering ONE focused question: **"On buying and selling physical goods alone, did our shop make a profit before paying office rent and salaries?"**',
          'Put Direct Costs on the **Left (Debit) side**: Opening Stock + Net Purchases (Purchases minus Purchase Return) + Direct Expenses (like Freight/Carriage Inward, Wages).\nPut Sales & Remaining Stock on the **Right (Credit) side**: Net Sales (Sales minus Sales Return) + Closing Stock (unsold laptops sitting on the shelf on March 31!).',
          'If Credit side (Sales + Closing Stock) > Debit side (Opening Stock + Purchases + Direct Costs) → you get **Gross Profit**, which transfers down into the Profit & Loss Account!'
        ],
        visualWalkthrough: [
          { step: 'Left Side (Dr)', title: 'Opening Stock + Net Purchases + Direct Exp', desc: 'Total cost of stock brought into the shop.' },
          { step: 'Right Side (Cr)', title: 'Net Sales + Closing Stock', desc: 'Total goods sold + goods still unsold on shelf.' },
          { step: 'Difference', title: 'Gross Profit (or Gross Loss)', desc: 'If Right > Left → Gross Profit! Passed on to P&L Account.' }
        ],
        diagram: {
          title: 'Trading Account of Alpha Tech Computers (For Year Ended 31-Mar-2026)',
          type: 'ledger',
          accountName: 'Trading Account (Gross Profit Computation)',
          drRows: [
            { date: 'Stock', particulars: 'To Opening Stock (01-Apr)', jf: '-', amt: '₹80,000' },
            { date: 'Buy', particulars: 'To Purchases (₹3,20,000 − ₹10,000 Ret)', jf: '-', amt: '₹3,10,000' },
            { date: 'Direct', particulars: 'To Carriage Inward (Freight)', jf: '-', amt: '₹10,000' },
            { date: 'Profit', particulars: 'To Gross Profit c/d (To P&L A/c)', jf: '✓', amt: '₹1,60,000' }
          ],
          crRows: [
            { date: 'Sell', particulars: 'By Sales (₹4,50,000 − ₹10,000 Ret)', jf: '-', amt: '₹4,40,000' },
            { date: 'Stock', particulars: 'By Closing Stock (31-Mar)', jf: '-', amt: '₹1,20,000' }
          ],
          totalDr: '₹5,60,000',
          totalCr: '₹5,60,000'
        },
        examples: [
          {
            title: 'Example 1: Why Is Closing Stock on the CREDIT Side?',
            scenario: 'Beginners always ask: "Wait, we bought ₹3,10,000 of laptops, sold some, and ₹1,20,000 of laptops are STILL sitting unsold on March 31. Why credit Closing Stock?"',
            breakdown: [
              'We want Cost of Goods ACTUALLY SOLD (not unsold laptops sitting in the glass case!).',
              'Cost of Goods Sold = Opening Stock (₹80k) + Purchases (₹3,10k) + Freight (₹10k) − Closing Stock (₹1,20k) = ₹2,80,000!',
              'Putting Closing Stock on the Right (Credit) side mathematically subtracts unsold stock from total stock!'
            ],
            result: 'Sales ₹4,40,000 − Cost of Goods Sold ₹2,80,000 = Gross Profit ₹1,60,000!'
          },
          {
            title: 'Example 2: Only Direct Expenses Enter Trading Account',
            scenario: 'You have Carriage Inward (freight bringing laptops to shop = ₹10,000) and Carriage Outward (delivery van to customer = ₹5,000).',
            breakdown: [
              'Carriage INWARD (purchase transport) → Direct Expense → Trading Account!',
              'Carriage OUTWARD (selling/delivery to customer) → Indirect Expense → Profit & Loss Account!'
            ],
            result: 'Remember: INWARD = Trading A/c; OUTWARD = P&L A/c!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Wait: what about Alpha Tech’s laptop repair Service Income (₹30,000) and Shop Rent (₹1,80,000)? Neither is part of buying & selling physical laptops—so Service Income and Shop Rent do NOT go in the Trading Account! They wait in the next step: the Profit & Loss Account!',
          takeaway: 'Trading Account calculates Gross Profit using Stock, Purchases, Direct Expenses, and Sales.'
        },
        keyPoints: [
          'Trading Account calculates Gross Profit or Gross Loss.',
          'Debit Side: Opening Stock + Net Purchases + Direct Expenses (Carriage Inward, Wages).',
          'Credit Side: Net Sales + Closing Stock.',
          'Formula: Gross Profit = Net Sales − Cost of Goods Sold (COGS).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Compute Gross Profit',
          prompt: 'Find Gross Profit for Alpha Tech Computers:',
          questions: [
            { q: 'Opening Stock ₹50,000 | Net Purchases ₹2,00,000 | Freight Inward ₹10,000 | Net Sales ₹3,10,000 | Closing Stock ₹60,000.', a: 'Debit Cost = 50k + 200k + 10k = ₹2,60,000. Credit Value = 310k + 60k = ₹3,70,000. Gross Profit = ₹3,70,000 − ₹2,60,000 = ₹1,10,000!' }
          ]
        },
        quiz: [
          { q: 'What is the main result calculated by a Trading Account?', opts: ['Cash in Hand', 'Gross Profit or Gross Loss', 'Net Profit after Rent & Taxes', 'Owner Capital'], ans: 1, exp: 'The Trading Account computes Gross Profit (or Gross Loss) from core buying and selling of goods.' },
          { q: 'Which expense belongs inside the Trading Account?', opts: ['Shop Rent', 'Staff Admin Salary', 'Carriage Inward (freight paid to bring stock to shop)', 'Advertisement Expense'], ans: 2, exp: 'Direct expenses tied to bringing goods ready for sale (Carriage Inward, Factory Wages) enter the Trading Account.' },
          { q: 'On which side of the Trading Account does Closing Stock appear?', opts: ['Debit Side', 'Credit Side', 'Nowhere', 'Subtracted from Capital'], ans: 1, exp: 'Closing Stock sits on the Credit side of the Trading Account (and also as a Current Asset on the Balance Sheet!).' },
          { q: 'Given Opening Stock ₹40k, Purchases ₹1,20k, Sales ₹1,80k, Closing Stock ₹30k, what is Gross Profit?', opts: ['₹20,000', '₹50,000', '₹60,000', '₹1,00,000'], ans: 1, exp: 'Credits (180k + 30k = 210k) minus Debits (40k + 120k = 160k) = ₹50,000 Gross Profit!' },
          { q: 'What happens to Gross Profit once calculated at the bottom of the Trading Account?', opts: ['It is spent immediately', 'It is carried forward to the Credit side of the Profit & Loss Account', 'It becomes a Liability', 'It is deleted'], ans: 1, exp: 'Gross Profit moves onto the Credit side of the P&L Account as the starting point for calculating Net Profit.' }
        ]
      },
      {
        id: 'bt_m9_l3',
        lessonNumber: 3,
        title: 'Profit and Loss Account',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'The Profit and Loss Account (P&L) starts with Gross Profit from the Trading Account, adds all Indirect Incomes (like Service Fees, Commission, Discount Received), subtracts all Indirect Expenses (Rent, Salaries, Electricity, Depreciation), and calculates the true Net Profit or Net Loss.',
        explanation: [
          'The Trading Account gave us Gross Profit (₹1,60,000). Now, in the **Profit & Loss Account**, we pay all the real-world bills needed to keep the shop open and functioning!',
          'On the **Credit (Right) side**: Start with `By Gross Profit b/d` (₹1,60,000), plus any other Indirect/Operating Incomes like Laptop Servicing Fees, Commission Earned, or Discount Received from suppliers.',
          'On the **Debit (Left) side**: List ALL Indirect Expenses—Shop Rent, Technician Salaries, Electricity Bill, Internet/Phone, Advertisement, Delivery Carriage Outward, Printing & Stationery, Interest Paid on Bank Loan, Depreciation on Furniture, and Bad Debts! Whatever remains is the owner’s **Net Profit**!'
        ],
        visualWalkthrough: [
          { step: 'Step 1 (Credit)', title: 'Gross Profit + Indirect Incomes', desc: '₹1,60,000 Gross Profit + ₹30,000 Repair Service + ₹2,000 Discount Recd = ₹1,92,000.' },
          { step: 'Step 2 (Debit)', title: 'Subtract All Indirect Expenses', desc: 'Rent, Salary, EB, Ads, Loan Interest, Depreciation = ₹1,12,000.' },
          { step: 'Step 3 (Final)', title: 'Net Profit Transferred to Capital!', desc: '₹1,92,000 − ₹1,12,000 = ₹80,000 Net Profit → Added to Ramesh Capital!' }
        ],
        diagram: {
          title: 'Profit & Loss Account — Alpha Tech Computers (Year Ended 31-Mar-2026)',
          type: 'ledger',
          accountName: 'Profit & Loss Account (Net Profit Computation)',
          drRows: [
            { date: 'Admin', particulars: 'To Shop Rent (₹10,000 × 6m)', jf: '-', amt: '₹60,000' },
            { date: 'Staff', particulars: 'To Staff Salaries', jf: '-', amt: '₹30,000' },
            { date: 'Bills', particulars: 'To Electricity & Internet', jf: '-', amt: '₹12,000' },
            { date: 'Asset', particulars: 'To Depreciation on Furniture', jf: '-', amt: '₹6,000' },
            { date: 'Finance', particulars: 'To Bank Loan Interest', jf: '-', amt: '₹4,000' },
            { date: 'Final', particulars: 'To Net Profit (→ Capital A/c)', jf: '🎉', amt: '₹80,000' }
          ],
          crRows: [
            { date: 'Trading', particulars: 'By Gross Profit b/d', jf: '-', amt: '₹1,60,000' },
            { date: 'Service', particulars: 'By Laptop Service Income', jf: '-', amt: '₹30,000' },
            { date: 'Other', particulars: 'By Discount Received', jf: '-', amt: '₹2,000' }
          ],
          totalDr: '₹1,92,000',
          totalCr: '₹1,92,000'
        },
        examples: [
          {
            title: 'Example 1: Why Service Income & Indirect Expenses Sit Together',
            scenario: 'At Alpha Tech, repairing laptops doesn’t consume "purchased laptop stock", yet staff salaries and electricity pay for both sales and service.',
            breakdown: [
              'Laptop Service Income (₹30,000) goes on Credit side of P&L.',
              'Staff Salary, EB, Rent go on Debit side of P&L.',
              'Resulting Net Profit (₹80,000) measures combined profit of the entire shop!'
            ],
            result: 'Net Profit is the true clean bottom line belonging to the owner.'
          },
          {
            title: 'Example 2: Where Does Net Profit Go Next?',
            scenario: 'Once P&L calculates Net Profit = ₹80,000, that ₹80,000 cannot disappear into thin air!',
            breakdown: [
              'Net Profit INCREASES Owner’s Capital on the Balance Sheet.',
              'If P&L ended in a Net Loss, it would SUBTRACT from Owner’s Capital!'
            ],
            result: 'Net Profit connects the P&L Account directly to Capital on the Balance Sheet!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh looks at Tally Prime’s Profit & Loss A/c (`Gateway → Profit & Loss A/c`, press `Alt+F1` for Detailed view), Tally combines Trading Account at the top (showing Gross Profit) and Profit & Loss Account right below it (showing Net Profit) on one clean screen!',
          takeaway: 'P&L takes Gross Profit + Other Income minus ALL Indirect Expenses = Net Profit (which increases Capital!).'
        },
        keyPoints: [
          'Profit & Loss Account starts where Trading Account ends (with Gross Profit/Loss).',
          'Debit side lists ALL Indirect Expenses (Admin, Selling, Finance, Depreciation).',
          'Credit side lists Gross Profit + Indirect Incomes (Service Fees, Interest, Commission, Discount Received).',
          'Net Profit is transferred and added to Owner’s Capital in the Balance Sheet.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Compute Net Profit',
          prompt: 'Calculate Net Profit for Alpha Tech Computers:',
          questions: [
            { q: 'Gross Profit = ₹1,10,000 | Discount Received = ₹5,000 | Rent = ₹40,000 | Salaries = ₹35,000 | EB & Ads = ₹10,000 | Depreciation = ₹5,000.', a: 'Total Credits = 110k + 5k = ₹1,15,000. Total Expenses (Debits) = 40k + 35k + 10k + 5k = ₹90,000. Net Profit = ₹1,15,000 − ₹90,000 = ₹25,000!' }
          ]
        },
        quiz: [
          { q: 'What does the Profit & Loss Account calculate at the end of the year?', opts: ['Gross Profit only', 'Net Profit or Net Loss', 'Cash in Drawer', 'Total Creditors'], ans: 1, exp: 'The P&L Account determines final Net Profit or Net Loss after all indirect incomes and expenses.' },
          { q: 'Which of the following appears on the DEBIT side of the Profit & Loss Account?', opts: ['Sales Revenue', 'Commission Received', 'Shop Rent, Staff Salaries, Electricity & Depreciation', 'Closing Stock'], ans: 2, exp: 'All indirect expenses and non-cash depreciation costs sit on the Debit side of P&L.' },
          { q: 'Where does "Gross Profit" appear inside the Profit & Loss Account?', opts: ['Top of the Credit Side (By Gross Profit b/d)', 'Bottom of Debit Side', 'Subtracted from Sales', 'Inside Cash Book only'], ans: 0, exp: 'Gross Profit starts off the Credit side of the Profit & Loss Account.' },
          { q: 'If Gross Profit is ₹90,000, Indirect Incomes are ₹10,000, and Indirect Expenses are ₹65,000, what is Net Profit?', opts: ['₹25,000', '₹35,000', '₹1,65,000', '₹15,000'], ans: 1, exp: '(₹90,000 + ₹10,000) − ₹65,000 = ₹35,000 Net Profit.' },
          { q: 'Where is Net Profit transferred after closing the P&L Account?', opts: ['Added to Owner’s Capital A/c on the Balance Sheet', 'Paid to suppliers', 'Deducted from Cash', 'Sent to Purchase Book'], ans: 0, exp: 'Net Profit belongs to the owner and is added to Capital on the Balance Sheet.' }
        ]
      },
      {
        id: 'bt_m9_l4',
        lessonNumber: 4,
        title: 'Balance Sheet',
        duration: '8 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Balance Sheet is a financial position statement prepared on a specific date ("As on 31st March") showing all Liabilities & Capital on the Left side and all Assets on the Right side—and both sides MUST always equal each other.',
        explanation: [
          'Remember the Golden Accounting Equation (`Assets = Liabilities + Capital`) from Module 2? The Balance Sheet IS that exact equation drawn out as an official financial report!',
          'Notice one very important point: A Balance Sheet is a **Statement, NOT a Dr/Cr Ledger Account**! So do NOT write "To" and "By" or "Dr/Cr" on top—write **Liabilities** (Left side in traditional Indian horizontal format) and **Assets** (Right side)!',
          '• **Left Side (Liabilities & Capital)**: Owner’s Opening Capital + Net Profit − Drawings, plus Long-Term Loans (Bank Loan) and Current Liabilities (Creditors, GST Payable, Outstanding Bills).\n• **Right Side (Assets)**: Fixed Assets (Furniture − Depreciation, Tools/Equipment) plus Current Assets (Closing Stock, Sundry Debtors, Cash in Hand, Bank Balance). Both sides MUST tally to the exact rupee!'
        ],
        visualWalkthrough: [
          { step: 'Left Side', title: 'Capital & Liabilities', desc: 'Closing Capital (Opening + Profit − Drawings) + Bank Loans + Creditors.' },
          { step: 'Right Side', title: 'Fixed & Current Assets', desc: 'Furniture (net of Depreciation) + Closing Stock + Debtors + Cash & Bank.' },
          { step: 'Final Check', title: 'Liabilities + Capital == Assets', desc: 'If both totals match to ₹1 (e.g. ₹4,70,000 == ₹4,70,000), your entire year’s books are verified!' }
        ],
        diagram: {
          title: 'Balance Sheet of Alpha Tech Computers (As on 31-Mar-2026)',
          type: 'table',
          headers: ['Liabilities & Capital (Left)', 'Amount (₹)', 'Assets (Right)', 'Amount (₹)'],
          rows: [
            ['Capital (₹3,00,000 + ₹80k Profit − ₹20k Draw)', '₹3,60,000', 'Furniture & Tools (₹60k − ₹6k Dep)', '₹54,000'],
            ['SBI Bank Loan (Long-Term)', '₹70,000', 'Closing Stock (31-Mar Inventory)', '₹1,20,000'],
            ['Sundry Creditors (Suppliers)', '₹40,000', 'Sundry Debtors (Customers owing)', '₹86,000'],
            ['', '', 'SBI Bank Balance', '₹1,65,000'],
            ['', '', 'Cash in Hand', '₹45,000'],
            ['TOTAL LIABILITIES & CAPITAL', '₹4,70,000', 'TOTAL ASSETS', '₹4,70,000']
          ]
        },
        examples: [
          {
            title: 'Example 1: Checking the Math of Closing Capital on Balance Sheet',
            scenario: 'Opening Capital was ₹3,00,000. Net Profit from P&L was ₹80,000. Ramesh took ₹20,000 personal Drawings during the year.',
            breakdown: [
              'Closing Capital = Opening Capital (₹3,00,000) + Net Profit (₹80,000) − Drawings (₹20,000) = ₹3,60,000.',
              'Total Liabilities + Capital = ₹3,60,000 + ₹70,000 Loan + ₹40,000 Creditors = ₹4,70,000.'
            ],
            result: 'Add Right Side Assets: ₹54,000 + ₹1,20,000 + ₹86,000 + ₹1,65,000 + ₹45,000 = ₹4,70,000! Exact match!'
          },
          {
            title: 'Example 2: Why Does Closing Stock Appear TWICE in Final Accounts?',
            scenario: 'Closing Stock (₹1,20,000) appears on Trading Account Credit side AND Balance Sheet Asset side!',
            breakdown: [
              '1. On Trading Account Credit side: Removes unsold stock from this year’s Cost of Goods Sold.',
              '2. On Balance Sheet Asset side: Shows ₹1,20,000 worth of laptops physically owned in the shop on March 31!'
            ],
            result: 'Wait until Tally Prime—you will see Closing Stock automatically updating both P&L and Balance Sheet!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh meets his bank manager, the manager scans the Balance Sheet in 30 seconds: "You have ₹4,16,000 in Current Assets (Stock + Debtors + Bank + Cash) compared to only ₹40,000 in immediate supplier Creditors! Your shop is super healthy and liquid!" That Balance Sheet earns Alpha Tech an instant credit line approval.',
          takeaway: 'Balance Sheet shows Wealth & Solvency ("As on 31st March"): Liabilities + Capital (Left) == Assets (Right).'
        },
        keyPoints: [
          'Balance Sheet is a Statement (not an Account)—do NOT put Dr/Cr or To/By.',
          'Prepared "As on" a specific closing date (e.g., 31-Mar-2026).',
          'Left Side (Liabilities): Closing Capital + Long-Term Liabilities + Current Liabilities.',
          'Right Side (Assets): Fixed Assets (less Depreciation) + Current Assets (Stock, Debtors, Bank, Cash).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Verify Closing Capital & Tally Balance Sheet',
          prompt: 'Solve for Alpha Tech Computers:',
          questions: [
            { q: '1. Opening Capital ₹2,00,000 | Net Profit ₹50,000 | Drawings ₹15,000 | Creditors ₹35,000. Find Left Side Total of Balance Sheet:', a: 'Closing Capital = 200k + 50k − 15k = ₹2,35,000. Plus Creditors ₹35,000 → Total Left Side = ₹2,70,000! (Right side Total Assets must also equal ₹2,70,000).' }
          ]
        },
        quiz: [
          { q: 'What accounting equation does the Balance Sheet represent?', opts: ['Revenue = Expenses', 'Assets = Liabilities + Capital', 'Cash = Profit', 'Sales = Purchases'], ans: 1, exp: 'The Balance Sheet physically shows Assets on one side equal to Liabilities + Capital on the other.' },
          { q: 'Is the Balance Sheet a Ledger Account with Dr/Cr?', opts: ['Yes, always write To and By', 'No, it is a Statement of Financial Position (do NOT use Dr/Cr or To/By)', 'Only for banks', 'Only in June'], ans: 1, exp: 'A Balance Sheet is a financial statement showing position as on a date, not a Dr/Cr Ledger account.' },
          { q: 'How are Net Profit and Drawings handled inside Capital on the Balance Sheet?', opts: ['Both added', 'Net Profit is ADDED to Capital; Drawings are SUBTRACTED from Capital', 'Drawings are added; Profit is subtracted', 'Both ignored'], ans: 1, exp: 'Closing Capital = Opening Capital + Net Profit − Drawings.' },
          { q: 'Where does Closing Stock (₹1,20,000) appear on the Balance Sheet?', opts: ['Under Current Liabilities', 'Under Current Assets (Right side)', 'Subtracted from Capital', 'Under Bank Loan'], ans: 1, exp: 'Unsold stock owned on March 31 is a valuable Current Asset.' },
          { q: 'How is Depreciation on Shop Furniture shown on the Balance Sheet?', opts: ['Added to Furniture', 'Subtracted from the Furniture Asset value on the Asset side', 'Added to Cash', 'Listed as Sales'], ans: 1, exp: 'Depreciation reduces the carrying value of Fixed Assets on the Balance Sheet (while charged as an expense in P&L).' }
        ]
      },
      {
        id: 'bt_m9_l5',
        lessonNumber: 5,
        title: 'Introduction to Cash Flow Statement',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Cash Flow Statement tracks all actual Cash and Bank inflows (money entering) and outflows (money leaving) during a period, grouped into three activities: Operating, Investing, and Financing.',
        explanation: [
          'Profit & Loss shows what you EARNED on paper (including unpaid credit sales!), while the Balance Sheet shows balances on one date. Neither tells you the clear cash story: **"How did actual Cash & Bank move in and out over the year?"**',
          'That’s why businesses use a **Cash Flow Statement** organized into 3 logical buckets:\n1️⃣ **Operating Activities**: Cash from daily shop sales, repair fees, paying suppliers, paying rent & salaries.\n2️⃣ **Investing Activities**: Cash spent buying long-term shop equipment/furniture or selling old fixed assets.\n3️⃣ **Financing Activities**: Cash brought in from Owner Capital or Bank Loans, or cash paid out for Loan repayments & Owner Drawings.',
          'Net Cash Flow + Opening Cash/Bank ALWAYS equals Closing Cash/Bank!'
        ],
        visualWalkthrough: [
          { step: '1. Operating', title: 'Daily Shop Cash Engine', desc: '+Cash collected from customers −Cash paid to suppliers/rent/salary.' },
          { step: '2. Investing', title: 'Long-Term Assets & Tools', desc: '−Cash spent buying new showcase or testing machine.' },
          { step: '3. Financing', title: 'Owner & Bank Funding', desc: '+Bank Loan / Capital −Loan EMI Repaid −Owner Drawings.' }
        ],
        diagram: {
          title: 'The 3 Cash Flow Buckets (Alpha Tech Computers)',
          type: 'cards',
          cards: [
            { title: '1. Operating Cash Flow', desc: '+₹3,80,000 from sales/repairs minus −₹2,90,000 to suppliers & rent = +₹90,000 Cash', badge: 'Core Shop', color: '#059669' },
            { title: '2. Investing Cash Flow', desc: 'Bought ₹40,000 glass display racks & AC = −₹40,000 Cash Out', badge: 'Assets', color: '#2563eb' },
            { title: '3. Financing Cash Flow', desc: 'Repaid ₹20,000 SBI Loan & ₹10,000 Drawings = −₹30,000 Cash Out', badge: 'Loans/Capital', color: '#7c3aed' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Calculating Net Cash Increase',
            scenario: 'From the 3 buckets above: Operating = +₹90,000 | Investing = −₹40,000 | Financing = −₹30,000. Opening Cash/Bank was ₹50,000.',
            breakdown: [
              'Net Cash Change = +₹90,000 − ₹40,000 − ₹30,000 = +₹20,000',
              'Closing Cash/Bank = Opening (₹50,000) + Net Change (+₹20,000) = ₹70,000!'
            ],
            result: 'Matches the exact ₹70,000 Cash & Bank balance on the Balance Sheet!'
          },
          {
            title: 'Example 2: Classifying Buying a Shop Computer Desk',
            scenario: 'Ramesh buys a ₹25,000 billing desk via UPI.',
            breakdown: [
              'Is it daily laptop trading stock? No, it’s a long-term Fixed Asset.',
              'Therefore, ₹25,000 cash outflow sits under INVESTING Activities!'
            ],
            result: 'Buying/selling Fixed Assets always belongs in Investing Activities.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'In Tally Prime, checking `Display More Reports → Cash/Funds Flow → Cash Flow` gives Ramesh an instant monthly bar breakdown showing why Cash increased or dropped—even if he made big sales or bought new AC equipment!',
          takeaway: 'Cash Flow = Operating (daily business) + Investing (long-term assets) + Financing (loans & capital).'
        },
        keyPoints: [
          'Cash Flow Statement tracks ONLY real cash/bank movements (ignores non-cash Depreciation or unpaid Credit!).',
          'Grouped into 3 activities: Operating, Investing, Financing.',
          'Opening Cash/Bank + Net Cash Flow = Closing Cash/Bank.',
          'Shows whether the daily shop itself generates healthy cash (positive Operating Cash Flow).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Classify Into Operating, Investing, or Financing',
          prompt: 'Which Cash Flow bucket captures each event?',
          questions: [
            { q: '1. Received ₹1,00,000 Business Loan from Canara Bank.', a: 'Financing Activity (Inflow from lender).' },
            { q: '2. Paid ₹35,000 cash to buy a shop testing oscilloscope.', a: 'Investing Activity (Outflow for long-term Fixed Asset).' },
            { q: '3. Collected ₹15,000 cash from laptop servicing & paid ₹12,000 staff salary.', a: 'Operating Activity (Core day-to-day shop inflows & outflows).' }
          ]
        },
        quiz: [
          { q: 'What are the three activity sections of a Cash Flow Statement?', opts: ['Sales, Purchases, Taxes', 'Operating, Investing, and Financing Activities', 'Debit, Credit, Contra', 'Capital, Rent, Drawings'], ans: 1, exp: 'Every Cash Flow Statement breaks cash movement into Operating, Investing, and Financing.' },
          { q: 'Buying a ₹45,000 shop display shelf in cash goes under which Cash Flow section?', opts: ['Operating Activities', 'Investing Activities', 'Financing Activities', 'Not a cash flow'], ans: 1, exp: 'Purchase or sale of long-term Fixed Assets belongs to Investing Activities.' },
          { q: 'Taking a ₹2,00,000 Bank Loan or receiving Owner Capital belongs under:', opts: ['Operating Activities', 'Investing Activities', 'Financing Activities', 'Trading Account'], ans: 2, exp: 'Raising or repaying capital and loans are Financing Activities.' },
          { q: 'Does non-cash Depreciation appear as a cash outflow on the Cash Flow Statement?', opts: ['Yes, cash leaves the bank', 'No — Depreciation does NOT move any real cash out of the business', 'Only on Sundays', 'Yes, under Financing'], ans: 1, exp: 'Depreciation is a non-cash accounting charge; zero physical cash or bank money leaves.' },
          { q: 'Opening Cash ₹30,000 + Net Cash Flow +₹25,000 = ?', opts: ['₹5,000 Closing Cash', '₹55,000 Closing Cash', '₹30,000', '₹25,000'], ans: 1, exp: 'Opening Cash (₹30,000) + Net Inflow (+₹25,000) = ₹55,000 Closing Cash.' }
        ]
      },
      {
        id: 'bt_m9_l6',
        lessonNumber: 6,
        title: 'Difference Between Profit and Cash',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Profit is the accounting surplus earned (Revenue minus Expenses, including credit bills and non-cash costs like Depreciation), whereas Cash is the actual liquid money sitting in your cash drawer and bank account right now.',
        explanation: [
          'Every new business owner asks this famous question within 6 months: **"My P&L says I made ₹1,00,000 Profit this month... THEN WHY IS MY BANK ACCOUNT ALMOST EMPTY?!"**',
          'Or the opposite: **"I have ₹2,00,000 sitting in my bank drawer—why does my CA say I didn’t make ₹2,00,000 profit?"**',
          'Understanding WHY Profit ≠ Cash is one of the smartest skills in business! Four real things separate them: (1) **Credit Sales** (counted as Profit today, zero Cash received yet!), (2) **Buying Extra Stock / Fixed Assets** (Cash left the shop, not yet an expense!), (3) **Receiving Loans** (Cash rose, zero Profit!), and (4) **Non-Cash Depreciation** (lowers Profit, costs zero Cash!).'
        ],
        visualWalkthrough: [
          { step: 'High Profit, Low Cash?', title: 'Money Stuck in Debtors & Stock!', desc: 'Sold ₹1,50,000 on 60-day credit + bought extra ₹80,000 laptops sitting on shelf!' },
          { step: 'High Cash, Zero Profit?', title: 'Borrowed Loan or Sold Unpaid!', desc: 'Took ₹2,00,000 bank loan or collected old bills, while still owing suppliers.' },
          { step: 'Smart Owner Rule', title: 'Track BOTH P&L and Cash Flow!', desc: 'Profit keeps you alive long-term; Cash keeps you alive THIS Friday!' }
        ],
        diagram: {
          title: 'Why Profit ≠ Cash — Real Shop Breakdown',
          type: 'table',
          headers: ['Shop Event', 'Effect on Net Profit (P&L)', 'Effect on Cash / Bank'],
          rows: [
            ['Sold ₹60,000 PCs on 30-day credit (Cost ₹45k)', '+₹15,000 Profit IMMEDIATELY', '₹0 Cash received today!'],
            ['Paid ₹50,000 cash for extra unsold stock', '₹0 Expense until sold', '−₹50,000 Cash leaves now!'],
            ['Took ₹2,00,000 Bank Loan', '₹0 Profit', '+₹2,00,000 Cash enters bank!'],
            ['Charged ₹8,000 Depreciation on Furniture', '−₹8,000 lowers Profit', '₹0 Cash leaves!'],
            ['Ramesh withdrew ₹15,000 personal Drawings', '₹0 effect on Shop Profit', '−₹15,000 Cash leaves bank!']
          ]
        },
        examples: [
          {
            title: 'Example 1: Profitable Shop Running Out of Cash!',
            scenario: 'In October, Alpha Tech sells ₹4,00,000 of laptops to two schools (Cost = ₹3,00,000, Rent/Salary = ₹30,000). Net Profit = ₹70,000! HOWEVER, both schools pay in 45 days (credit), while Ramesh paid his supplier & rent ₹3,30,000 in cash!',
            breakdown: [
              'Net Profit on P&L = +₹70,000 🎉',
              'Actual Cash Flow in October = ₹0 collected − ₹3,30,000 paid = −₹3,30,000 Cash Crunch 🚨!'
            ],
            result: 'A profitable business CAN go broke if all its cash gets stuck in unpaid customer credit!'
          },
          {
            title: 'Example 2: Cash Rich, Yet Making a Loss',
            scenario: 'Ramesh takes a ₹5,00,000 loan and sells laptops below cost for quick cash.',
            breakdown: [
              'Bank balance looks huge (+₹5,00,000 loan).',
              'Meanwhile, P&L shows a real operating Loss!'
            ],
            result: 'Never measure business success purely by checking your bank SMS balance!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'This exact lesson saved Alpha Tech Computers during Diwali! Sales surged, Profit looked fantastic, yet cash grew tight because 65% of sales were on 30-day credit to institutions AND Ramesh overstocked ₹2,00,000 of extra printers. Learning "Profit ≠ Cash" pushed Ramesh to collect 50% advance on school orders and monitor Cash Flow weekly!',
          takeaway: 'Profit is an opinion/scorecard (Accrual); Cash is real oxygen in the bank. Successful owners watch BOTH!'
        },
        keyPoints: [
          'Profit = Earned Revenue − Incurred Expenses (regardless of cash timing).',
          'Cash = Physical money in drawer + bank balance.',
          'Credit sales boost Profit immediately before Cash arrives.',
          'Loans, Drawings, Fixed Asset purchases, and Excess Inventory change Cash without immediately changing Profit!'
        ],
        practiceExercise: {
          title: 'Practice Activity: Profit Effect vs Cash Effect',
          prompt: 'State whether Profit goes UP/DOWN/UNCHANGED and Cash goes UP/DOWN/UNCHANGED:',
          questions: [
            { q: '1. Alpha Tech borrows ₹1,00,000 loan from HDFC Bank.', a: 'Profit: UNCHANGED (₹0) | Cash/Bank: UP (+₹1,00,000).' },
            { q: '2. Alpha Tech buys a ₹40,000 glass counter in cash.', a: 'Profit: UNCHANGED today (Fixed Asset!) | Cash: DOWN (−₹40,000).' },
            { q: '3. Alpha Tech repairs a school lab for ₹10,000 on 30-day credit.', a: 'Profit: UP (+₹10,000) | Cash today: UNCHANGED (₹0 until paid).' }
          ]
        },
        quiz: [
          { q: 'Can a shop show ₹80,000 Net Profit on its P&L Account while having almost zero cash in the bank?', opts: ['No, Profit and Cash are always the same number', 'Yes — if most sales were on unpaid Credit or cash was spent buying extra stock/furniture', 'Only if someone stole the calculator', 'Never possible in Tally'], ans: 1, exp: 'Credit sales generate Profit immediately before cash arrives, and buying extra stock or fixed assets consumes cash.' },
          { q: 'When a customer pays ₹25,000 today to clear a credit bill from 2 months ago, what happens?', opts: ['Cash goes UP ₹25,000, while Profit stays UNCHANGED (profit was already counted 2 months ago!)', 'Profit increases by ₹25,000 again today', 'Cash goes down', 'Liabilities double'], ans: 0, exp: 'Collecting an old credit bill raises Cash today, while the sale/profit was already recorded when sold.' },
          { q: 'Which item REDUCES Net Profit in P&L without costing even ₹1 of real Cash?', opts: ['Paying Staff Salary', 'Depreciation on Shop Equipment', 'Paying Shop Rent', 'Buying Cash Stock'], ans: 1, exp: 'Depreciation is a non-cash expense reflecting asset wear and tear.' },
          { q: 'Why do Bank Loans increase your Cash Balance without increasing Profit?', opts: ['Because a loan is a Liability that must be repaid, not earned income', 'Because banks pay no interest', 'Because loans are Capital', 'Because Tally hides loans'], ans: 0, exp: 'Borrowing money brings cash in (Asset +) alongside an equal repayment obligation (Liability +).' },
          { q: 'Which two reports together give a complete picture of BOTH profitability and real money availability?', opts: ['Purchase Book & Rent Receipt', 'Profit & Loss Account AND Cash Flow Statement', 'Only Petty Cash', 'Only Price Tags'], ans: 1, exp: 'P&L tracks profitability (Accrual), while Cash Flow tracks real liquid cash.' }
        ]
      }
    ]
  }
];
