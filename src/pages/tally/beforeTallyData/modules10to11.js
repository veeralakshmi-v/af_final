// Modules 10 and 11 of "Before Tally – Accounting Fundamentals"
// Primary continuous example business: Alpha Tech Computers (Computer Sales & Service Shop in Tamil Nadu, India)

export const MODULES_10_TO_11 = [
  {
    id: 'before_tally_m10',
    moduleNumber: 10,
    title: 'Module 10: Basic Business Transactions',
    description: 'Master all 9 everyday shop transactions in detail: Cash vs Credit Sales & Purchases, Receipts & Payments, Debtors & Creditors, Trade vs Cash Discounts, Returns, Banking, Loans & Inventory.',
    lessons: [
      {
        id: 'bt_m10_l1',
        lessonNumber: 1,
        title: 'Cash Sales and Credit Sales',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Cash Sales occur when a customer pays immediately at the time of buying (via Cash, UPI, Debit Card, or Cheque), while Credit Sales occur when goods/services are handed over today with payment promised on a later date.',
        explanation: [
          'Every day at Alpha Tech Computers, sales happen in two ways! When a college student walks in, buys a ₹1,200 wireless mouse, and scans your GPay QR code on the spot—that is a **Cash/Bank Sale**.',
          'When "Vetri Matriculation School" orders 5 laptops worth ₹1,75,000, signs the delivery bill, and agrees to pay within 15 days—that is a **Credit Sale**!',
          'Both count as Revenue immediately (`Sales A/c Cr`)! The difference is strictly on the **Debit side**: Immediate payment Debits `Cash A/c` or `Bank A/c`, whereas Credit Sale Debits the **Customer’s Name** (creating a Debtor!).'
        ],
        visualWalkthrough: [
          { step: 'Cash / UPI Sale', title: 'Paid Immediately at Counter', desc: 'Cash/Bank A/c Dr. | To Sales A/c (No customer debt created!).' },
          { step: 'Credit Sale', title: 'Goods Today, Money Later', desc: '[Customer Name] A/c Dr. | To Sales A/c (Tracks receivable!).' },
          { step: 'Tally Voucher', title: 'F8: Sales Voucher', desc: 'Party A/c Name = "Cash" (or Bank) for Cash Sales; Party A/c Name = "Vetri School" for Credit Sales!' }
        ],
        diagram: {
          title: 'Cash Sales vs Credit Sales Side-by-Side',
          type: 'comparison',
          leftTitle: '💵 Cash / UPI / Card Sales',
          leftItems: ['Instant money in Drawer or Bank', 'Zero default/non-payment risk', 'Entry: Cash/Bank A/c Dr | To Sales A/c', 'Example: ₹42,000 Laptop sold via UPI'],
          rightTitle: '📅 Credit Sales (B2B / Institutional)',
          rightItems: ['Customer promises payment in 7–30 days', 'Creates Sundry Debtor (Current Asset)', 'Entry: Customer A/c Dr | To Sales A/c', 'Example: ₹1,75,000 sold to Vetri School on 15-day credit']
        },
        examples: [
          {
            title: 'Example 1: Cash Sale of Computer Accessories',
            scenario: 'Customer Prakash buys a laptop cooling pad (₹900) and USB hub (₹600) paying ₹1,500 cash.',
            breakdown: [
              'Cash A/c (Asset +) Dr. ₹1,500',
              '    To Sales A/c (Revenue +) ₹1,500',
              '(Note: Even if Prakash’s name is printed on the bill for warranty, since he paid cash, DO NOT debit Prakash!)'
            ],
            result: 'Cash drawer increases immediately by ₹1,500.'
          },
          {
            title: 'Example 2: Split Sale (Advance Paid Now + Balance Credit)',
            scenario: 'Kaveri Clinic buys a ₹28,000 printer: pays ₹10,000 by GPay today and ₹18,000 due in 10 days.',
            breakdown: [
              'SBI Bank A/c Dr. ₹10,000 (cash/UPI part)',
              'Kaveri Clinic A/c Dr. ₹18,000 (credit balance)',
              '    To Sales A/c ₹28,000 (full revenue earned!)'
            ],
            result: 'Kaveri Clinic shows ₹18,000 receivable balance cleanly!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Walk-in retail buyers pay 100% by Cash/UPI (Cash Sales), while nearby schools, offices, and clinics expect 15–30 days credit (Credit Sales). By tracking Credit Sales cleanly in Tally’s Bills Receivable report (`Display → Statements of Accounts → Outstandings → Receivables`), Ramesh knows to the rupee who owes him and when each bill falls due.',
          takeaway: 'Cash Sale = Money today (Dr Cash/Bank) | Credit Sale = Promise to pay (Dr Customer Name).'
        },
        keyPoints: [
          'BOTH Cash Sales and Credit Sales increase Revenue (`To Sales A/c`) right on the invoice date.',
          'UPI, Debit Card, and Cheque receipts are immediate settlements (Debit Bank A/c, NOT the customer).',
          'Credit Sales create Sundry Debtors on the Asset side of the Balance Sheet.',
          'Always track due dates on Credit Sales so profit doesn’t get trapped in unpaid bills!'
        ],
        practiceExercise: {
          title: 'Practice Activity: Pass Entries for Sales',
          prompt: 'Write the Journal Entries for Alpha Tech Computers:',
          questions: [
            { q: '1. Sold 1 Dell Monitor to Arjun for ₹11,500 via PhonePe (into SBI Bank).', a: 'SBI Bank A/c Dr. ₹11,500 | To Sales A/c ₹11,500 (Immediate Bank settlement).' },
            { q: '2. Sold 2 HP Printers to Lotus Hospital for ₹32,000 on 20 days credit.', a: 'Lotus Hospital A/c Dr. ₹32,000 | To Sales A/c ₹32,000 (Credit sale creating Debtor).' }
          ]
        },
        quiz: [
          { q: 'When Alpha Tech sells a keyboard for ₹800 via Google Pay into SBI Bank, what kind of sale is it and what is Debited?', opts: ['Credit Sale — Debit Customer', 'Immediate Bank/Cash Sale — Debit SBI Bank A/c ₹800', 'Debit Purchases', 'Debit Sales'], ans: 1, exp: 'UPI transfers settle immediately into your Bank Account → SBI Bank A/c Dr.' },
          { q: 'When selling ₹50,000 of desktops to a school on 30-day credit, which account is Debited?', opts: ['Cash A/c', 'School’s Account (Debtor)', 'Sales A/c', 'Creditors A/c'], ans: 1, exp: 'On a credit sale, the customer becomes a Debtor (Asset) and is Debited.' },
          { q: 'Is Revenue (`Sales A/c Cr`) recorded on a Credit Sale before cash is collected?', opts: ['No, wait until cash arrives', 'Yes, Revenue is recorded immediately when the goods/invoice are delivered', 'Only half is recorded', 'Never recorded'], ans: 1, exp: 'Sales revenue is recognized at the point of delivery/invoicing, regardless of cash timing.' },
          { q: 'Customer pays ₹5,000 cash now and promises ₹15,000 next month for a ₹20,000 monitor. What is Sales A/c Credited for?', opts: ['₹5,000', '₹15,000', '₹20,000 (Total sale value)', '₹10,000'], ans: 2, exp: 'Total sales revenue earned is ₹20,000 (Cash Dr ₹5,000 + Customer Dr ₹15,000 = Sales Cr ₹20,000).' },
          { q: 'Which Tally Prime voucher shortcut records Sales (both Cash and Credit)?', opts: ['F4', 'F5', 'F8', 'F9'], ans: 2, exp: 'F8 is Tally Prime’s Sales Voucher for both cash and credit sales.' }
        ]
      },
      {
        id: 'bt_m10_l2',
        lessonNumber: 2,
        title: 'Cash Purchases and Credit Purchases',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Cash Purchases occur when goods bought for resale are paid for immediately via Cash, UPI, Cheque, or NEFT. Credit Purchases occur when stock is received from suppliers today with payment promised later.',
        explanation: [
          'To sell laptops, SSDs, and keyboards, Alpha Tech Computers first buys them from wholesale distributors in Chennai or Bengaluru!',
          'In **Cash Purchases**, Ramesh pays immediately (`Purchases A/c Dr | To Cash/Bank A/c`). In **Credit Purchases**, the distributor gives 15–30 days to pay (`Purchases A/c Dr | To Supplier Name A/c`, creating a Creditor Liability!).',
          'Important reminder: We ONLY Debit `Purchases A/c` for items bought to RESELL! If Ramesh buys a cash register desk or testing oscilloscope for shop use, Debit `Furniture A/c` or `Equipment A/c`, never `Purchases A/c`.'
        ],
        visualWalkthrough: [
          { step: 'Cash Purchase', title: 'Paid Instantly to Wholesaler', desc: 'Purchases A/c Dr. | To Cash/Bank A/c (No debt owed!).' },
          { step: 'Credit Purchase', title: 'Stock Today, Pay in 30 Days', desc: 'Purchases A/c Dr. | To [Supplier Name] A/c (Creditor Liability created!).' },
          { step: 'Tally Voucher', title: 'F9: Purchase Voucher', desc: 'Enter Supplier Invoice No. & Date inside F9 Purchase.' }
        ],
        diagram: {
          title: 'Cash Purchases vs Credit Purchases',
          type: 'comparison',
          leftTitle: '💸 Cash / Bank Purchases',
          leftItems: ['Paid immediately (Cash, UPI, NEFT, Cheque)', 'Reduces Cash or Bank balance immediately', 'Entry: Purchases A/c Dr | To Cash/Bank A/c', 'Recorded in Cash Book'],
          rightTitle: '📦 Credit Purchases',
          rightItems: ['Bought on 15/30/45-day supplier credit', 'Creates Sundry Creditor (Current Liability)', 'Entry: Purchases A/c Dr | To Supplier Name A/c', 'Recorded in Purchase Book (F9)']
        },
        examples: [
          {
            title: 'Example 1: Credit Purchase of Laptops from Redington',
            scenario: 'Alpha Tech buys 3 HP laptops @ ₹34,000 each from Redington India on 30-day credit (Total = ₹1,02,000).',
            breakdown: [
              'Purchases A/c (Cost +) Dr. ₹1,02,000',
              '    To Redington India A/c (Creditor Liability +) ₹1,02,000'
            ],
            result: 'Stock enters the shop today while ₹1,02,000 is payable in 30 days.'
          },
          {
            title: 'Example 2: Cash Purchase of Accessories',
            scenario: 'Ramesh buys 15 laptop bags for resale at ₹400 each (₹6,000 total) and pays cash on the spot.',
            breakdown: [
              'Purchases A/c (Cost +) Dr. ₹6,000',
              '    To Cash A/c (Asset −) ₹6,000'
            ],
            result: 'Cash goes out immediately; no Creditor is created.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When buying urgent spare parts like ₹1,800 laptop batteries from a local spare hub, Ramesh pays cash/UPI (Cash Purchase). When buying big ₹2,00,000 bulk batches of laptops from authorized distributors, he uses 30-day credit (Credit Purchase) so he can sell the laptops FIRST and pay the distributor comfortably out of the sales collection!',
          takeaway: 'Credit purchases give a shop breathing room to sell inventory before cash leaves the bank.'
        },
        keyPoints: [
          'BOTH Cash Purchases and Credit Purchases Debit `Purchases A/c`.',
          'Cash Purchases Credit `Cash/Bank A/c`; Credit Purchases Credit `[Supplier Name] A/c`.',
          'Use `Purchases A/c` ONLY for trading inventory/resale items.',
          'In Tally Prime, F9 Purchase records supplier invoices cleanly with bill-by-bill due dates.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Journalize Purchases',
          prompt: 'Write the Journal Entries for Alpha Tech Computers:',
          questions: [
            { q: '1. Purchased 20 SSD drives for resale from Ingram Micro on credit for ₹50,000.', a: 'Purchases A/c Dr. ₹50,000 | To Ingram Micro A/c ₹50,000.' },
            { q: '2. Purchased 10 mouse pads for resale for ₹1,500 via SBI UPI.', a: 'Purchases A/c Dr. ₹1,500 | To SBI Bank A/c ₹1,500.' }
          ]
        },
        quiz: [
          { q: 'In a Credit Purchase of 5 laptops worth ₹1,50,000 from Dell India, which account is Credited?', opts: ['Cash A/c', 'Dell India A/c (Creditor)', 'Sales A/c', 'Purchases A/c'], ans: 1, exp: 'Because payment has not been made yet, Dell India is the Giver / Creditor and is Credited.' },
          { q: 'When buying 25 USB cables for resale by paying ₹2,500 cash immediately, which account is Debited?', opts: ['Furniture A/c', 'Purchases A/c', 'Cash A/c', 'Supplier A/c'], ans: 1, exp: 'Goods bought for resale always Debit Purchases A/c.' },
          { q: 'Which Tally Prime voucher shortcut records Purchase invoices?', opts: ['F4', 'F5', 'F8', 'F9'], ans: 3, exp: 'F9 is Tally Prime’s Purchase Voucher.' },
          { q: 'Alpha Tech buys a ₹35,000 AC for the shop waiting room on credit from CoolAir Enterprises. Should you Debit "Purchases A/c"?', opts: ['Yes, always', 'No — Debit "Air Conditioner A/c" (Fixed Asset), NOT Purchases A/c', 'Yes, if paid in 30 days', 'Credit Sales A/c'], ans: 1, exp: 'Purchases A/c is strictly for items intended for resale, not fixed assets.' },
          { q: 'What balance does `Purchases A/c` carry in the Trial Balance?', opts: ['Credit Balance', 'Debit Balance', 'Liability Balance', 'Zero always'], ans: 1, exp: 'Purchases represent the cost of goods bought, carrying a Debit balance.' }
        ]
      },
      {
        id: 'bt_m10_l3',
        lessonNumber: 3,
        title: 'Receipts and Payments',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Receipt is any money actually received into Cash or Bank (e.g., cash sales, customer debt collection, service fees), while a Payment is any money actually paid out from Cash or Bank (e.g., paying suppliers, rent, salaries, or bills).',
        explanation: [
          'In everyday shop life, two actions happen constantly at the cash counter and on mobile banking apps: money coming IN (**Receipts**) and money going OUT (**Payments**)!',
          'Important Distinction: A "Sales Bill" says *we earned ₹40,000* (even if unpaid). A "**Receipt**" specifically means *₹40,000 Cash/UPI actually arrived into our drawer or bank today*! Notice Tally gives Receipt its own dedicated key: **F6: Receipt**!',
          'Similarly, a "Purchase Bill" says *we owe ₹40,000*. A "**Payment**" specifically means *₹40,000 Cash/NEFT actually left our drawer or bank today*! And Tally gives Payment its own dedicated key: **F5: Payment**!'
        ],
        visualWalkthrough: [
          { step: 'Receipt (F6)', title: 'Cash / Bank IN (+) → Dr Cash/Bank', desc: 'Collecting pending bill from Vetri School, receiving loan, receiving service cash.' },
          { step: 'Payment (F5)', title: 'Cash / Bank OUT (−) → Cr Cash/Bank', desc: 'Paying Redington NEFT, paying Rent, paying EB Bill, paying Staff Salary.' },
          { step: 'Proof Docs', title: 'Receipt Voucher vs Payment Voucher', desc: 'Always match every Payment/Receipt against its invoice ("Against Ref" in Tally!).' }
        ],
        diagram: {
          title: 'Receipts (F6) vs Payments (F5) in Tally & Accounting',
          type: 'comparison',
          leftTitle: '📥 Receipts (Money Coming IN)',
          leftItems: ['Cash/Bank A/c is DEBITED', 'Tally Shortcut: F6 Receipt', 'Examples: Owner Capital received, Vetri School pays ₹47,500 bill, Commission received', 'Increases liquidity in Cash/Bank'],
          rightTitle: '📤 Payments (Money Going OUT)',
          rightItems: ['Cash/Bank A/c is CREDITED', 'Tally Shortcut: F5 Payment', 'Examples: Paying Redington ₹96,000 via NEFT, Paying Rent ₹15,000, Paying Salary', 'Decreases Cash/Bank balance']
        },
        examples: [
          {
            title: 'Example 1: Collecting Against an Old Credit Invoice (Receipt)',
            scenario: 'Vetri School bought ₹47,500 monitors on April 6. On April 20, Vetri School sends ₹47,500 via NEFT to SBI Bank.',
            breakdown: [
              'Action: Receipt of money (F6 in Tally)!',
              'SBI Bank A/c (Asset +) Dr. ₹47,500',
              '    To Vetri School A/c (Debtor cleared −) ₹47,500'
            ],
            result: 'Notice: Do NOT Credit Sales A/c again! Sales was already Credited on April 6—today we Credit Vetri School!'
          },
          {
            title: 'Example 2: Paying a Supplier Bill & Shop Rent (Payments)',
            scenario: 'On May 1, Ramesh pays ₹50,000 to Redington Distributors via NEFT and ₹15,000 rent via cheque.',
            breakdown: [
              'Payment 1: Redington Distributors A/c Dr. ₹50,000 | To SBI Bank A/c ₹50,000.',
              'Payment 2: Shop Rent A/c Dr. ₹15,000 | To SBI Bank A/c ₹15,000.'
            ],
            result: 'In every Payment, Cash or Bank MUST be Credited!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'A classic rookie mistake happens when a credit customer pays 10 days later: a new clerk enters it as a second Sales entry (`Bank Dr, Sales Cr`), accidentally DOUBLING revenue and paying double GST! Learning that later collections are **Receipts (`Bank Dr, Customer Cr`)** keeps Sales, Customer balance, and GST 100% accurate.',
          takeaway: 'Rule: Receipt from Debtor Credits the CUSTOMER (not Sales!). Payment to Creditor Debits the SUPPLIER (not Purchases!).'
        },
        keyPoints: [
          'Every Receipt Debits Cash or Bank; every Payment Credits Cash or Bank.',
          'Collecting cash later from a credit customer Credits the Customer A/c (never Sales again!).',
          'Paying cash later to a credit supplier Debits the Supplier A/c (never Purchases again!).',
          'In Tally Prime: F6 = Receipt, F5 = Payment.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Pick Receipt (F6) or Payment (F5) & Entry',
          prompt: 'Identify Receipt vs Payment and write the Journal Entry:',
          questions: [
            { q: '1. Paid ₹2,800 shop electricity bill in cash.', a: 'PAYMENT (F5): Electricity Expense A/c Dr. ₹2,800 | To Cash A/c ₹2,800.' },
            { q: '2. Received ₹16,500 via NEFT from Kaveri Clinic for last month’s printer bill.', a: 'RECEIPT (F6): SBI Bank A/c Dr. ₹16,500 | To Kaveri Clinic A/c ₹16,500 (Credit Kaveri Clinic, NOT Sales!).' }
          ]
        },
        quiz: [
          { q: 'Customer "Lotus Hospital" owes ₹32,000 from last month’s credit bill and pays ₹32,000 via Bank today. What should you Credit?', opts: ['Sales A/c again', 'Lotus Hospital A/c (to clear their debt)', 'Rent A/c', 'Purchases A/c'], ans: 1, exp: 'Sales was already recorded when billed; today’s receipt clears Lotus Hospital’s Debtor balance.' },
          { q: 'In every Receipt transaction, which side does Cash or Bank take?', opts: ['Credit side', 'Debit side (money is coming IN)', 'Both sides', 'Neither side'], ans: 1, exp: 'Receiving money increases Cash/Bank Assets → Debit!' },
          { q: 'Which Tally Prime voucher shortcut is used for Receipts (receiving cash/bank)?', opts: ['F4', 'F5', 'F6', 'F9'], ans: 2, exp: 'F6 is Receipt Voucher; F5 is Payment Voucher.' },
          { q: 'When paying an old supplier bill of ₹25,000 via cheque, which account is Debited?', opts: ['Purchases A/c again', 'The Supplier’s Account (Creditor)', 'SBI Bank A/c', 'Sales A/c'], ans: 1, exp: 'Purchases was already debited when goods arrived; payment reduces our Liability to the Supplier (Dr Supplier).' },
          { q: 'Which Tally Prime voucher shortcut is used for Payments (paying cash/cheque)?', opts: ['F4', 'F5', 'F6', 'F8'], ans: 1, exp: 'F5 opens the Payment Voucher in Tally Prime.' }
        ]
      },
      {
        id: 'bt_m10_l4',
        lessonNumber: 4,
        title: 'Debtors and Creditors',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Debtors (Sundry Debtors / Accounts Receivable) are customers who owe money to the business for credit sales, whereas Creditors (Sundry Creditors / Accounts Payable) are suppliers to whom the business owes money for credit purchases.',
        explanation: [
          'Two words sound super similar in accounting—**Debtor** vs **Creditor**—and every beginner mixes them up once or twice! Let’s lock the difference into memory forever:',
          '👉 **DEBTOR** ("D" for **Debit / Due TO US**): A customer who bought laptops/service from Alpha Tech on credit and has NOT paid yet. We are waiting to RECEIVE money from them → **Current Asset** (`Sundry Debtors` in Tally)!',
          '👉 **CREDITOR** ("C" for **Credit / Claim ON US**): A distributor/supplier from whom Alpha Tech bought laptops/parts on credit and has NOT paid yet. We MUST PAY money to them → **Current Liability** (`Sundry Creditors` in Tally)!'
        ],
        visualWalkthrough: [
          { step: 'Customer Buys on Credit', title: 'They Owe US → DEBTOR', desc: 'Debit Balance | Current Asset | Tally Group: Sundry Debtors.' },
          { step: 'We Buy on Credit', title: 'We Owe THEM → CREDITOR', desc: 'Credit Balance | Current Liability | Tally Group: Sundry Creditors.' },
          { step: 'Memory Lock', title: 'D = Debit/Asset | C = Credit/Liability', desc: 'Debtors pay US cash later; We pay Creditors cash later!' }
        ],
        diagram: {
          title: 'Sundry Debtors vs Sundry Creditors at Alpha Tech Computers',
          type: 'comparison',
          leftTitle: '🙋 Sundry Debtors (Customers Owing Us)',
          leftItems: ['How created? Credit Sales / Credit Repairs', 'Nature: Current Asset (Debit Balance)', 'Examples: Vetri School (₹47,500), Kaveri Clinic (₹16,500)', 'Cleared when: Customer pays us (Receipt F6)'],
          rightTitle: '🏭 Sundry Creditors (Suppliers We Owe)',
          rightItems: ['How created? Credit Purchases', 'Nature: Current Liability (Credit Balance)', 'Examples: Redington India (₹96,000), Apex Peripherals (₹13,500)', 'Cleared when: We pay supplier (Payment F5)']
        },
        examples: [
          {
            title: 'Example 1: Managing Credit Risk with Debtors & Creditors',
            scenario: 'Suppose Alpha Tech has ₹1,50,000 in Sundry Debtors (due in 15 days) and ₹90,000 in Sundry Creditors (due in 30 days).',
            breakdown: [
              'Debtors (₹1,50,000 Receivable) > Creditors (₹90,000 Payable).',
              'If Debtors pay on time in 15 days, Ramesh easily pays Creditors on Day 30 with ₹60,000 surplus left over!'
            ],
            result: 'Tracking Debtors vs Creditors keeps shop cash flow stress-free.'
          },
          {
            title: 'Example 2: Can the Same Person Be Both Debtor and Creditor?',
            scenario: 'Suppose "SmartTech Hub" buys a ₹30,000 laptop from us on credit AND later sells us ₹10,000 worth of rare RAM chips on credit!',
            breakdown: [
              'As buyer from us → Debtor for ₹30,000.',
              'As seller to us → Creditor for ₹10,000.',
              'Net Settlement: SmartTech simply pays us the ₹20,000 difference!'
            ],
            result: 'In real trade, B2B computer shops often buy and sell parts from each other!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When creating ledgers in Tally Prime, picking the wrong Group ("Sundry Creditors" instead of "Sundry Debtors") puts a customer’s unpaid bill on the Liabilities side of the Balance Sheet by mistake! Knowing immediately that Customer = `Sundry Debtors` and Supplier = `Sundry Creditors` prevents wrong Balance Sheets in Tally.',
          takeaway: 'Customer who owes you = Sundry Debtor (Asset, Dr). Supplier you owe = Sundry Creditor (Liability, Cr).'
        },
        keyPoints: [
          'Debtors = Customers owing money to the business (Current Asset, Debit balance).',
          'Creditors = Suppliers owed money by the business (Current Liability, Credit balance).',
          'In Tally Prime, use Group "Sundry Debtors" for customers and "Sundry Creditors" for vendors.',
          'Bad Debts = Money from a Debtor that turns uncollectible (a loss).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Identify Debtor or Creditor (and Tally Group)',
          prompt: 'Classify each party for Alpha Tech Computers:',
          questions: [
            { q: '1. Apex Peripherals (supplied 20 keyboards to us on 30-day credit).', a: 'Sundry Creditor (Current Liability — Credit Balance).' },
            { q: '2. Star Coaching Academy (took 10 monitors from us on 15-day credit).', a: 'Sundry Debtor (Current Asset — Debit Balance).' }
          ]
        },
        quiz: [
          { q: 'Who is a "Sundry Debtor"?', opts: ['A supplier to whom we owe money', 'A customer who bought on credit and owes money TO our business', 'The shop landlord', 'The bank manager'], ans: 1, exp: 'Debtors are customers who owe money to the business for credit sales.' },
          { q: 'Who is a "Sundry Creditor"?', opts: ['A supplier/vendor to whom our business owes money for credit purchases', 'A customer paying cash', 'An employee receiving salary', 'Owner’s drawings'], ans: 0, exp: 'Creditors are suppliers/vendors we owe money to.' },
          { q: 'How are Debtors and Creditors shown on the Balance Sheet?', opts: ['Both as Liabilities', 'Debtors under Current Assets; Creditors under Current Liabilities', 'Debtors under Liabilities; Creditors under Assets', 'Both as Expenses'], ans: 1, exp: 'Debtors bring cash IN (Current Assets); Creditors require paying cash OUT (Current Liabilities).' },
          { q: 'Which Tally Prime Group should you choose when creating a Ledger for a new Credit Supplier?', opts: ['Sundry Debtors', 'Sundry Creditors', 'Direct Expenses', 'Sales Accounts'], ans: 1, exp: 'All credit vendors/suppliers go under "Sundry Creditors" in Tally.' },
          { q: 'If customer "Raju" refuses to pay his ₹4,000 debt and disappears permanently, what is that uncollectible debt called?', opts: ['Goodwill', 'Bad Debts (Expense/Loss)', 'Capital', 'Discount Received'], ans: 1, exp: 'Irrecoverable money owed by a debtor is written off as Bad Debts.' }
        ]
      },
      {
        id: 'bt_m10_l5',
        lessonNumber: 5,
        title: 'Discounts',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'In accounting, Trade Discount is an instant price reduction on list price for bulk/dealer buying (never recorded separately in books), whereas Cash Discount is an incentive given or received for prompt/early bill payment (always recorded as Discount Allowed or Discount Received).',
        explanation: [
          'Every Indian business deals with TWO completely different kinds of Discounts—and knowing which one gets recorded vs hidden is a classic accounting rule!',
          '1️⃣ **Trade Discount (Wholesale / List Reduction)**: Supplier’s price tag says ₹10,000, dealer gets 10% off (pays ₹9,000). **Rule**: Deduct right on the bill and record ONLY ₹9,000! Do NOT open any "Trade Discount A/c" in your Ledger!',
          '2️⃣ **Cash Discount (Early Payment Reward)**: Customer owes ₹10,000 and pays today instead of waiting 30 days—so Ramesh takes ₹9,700 and waives ₹300! **Rule**: ALWAYS record Cash Discount in books!\n   • Giving discount to customer = **Discount Allowed A/c (Debit / Expense)**\n   • Receiving discount from supplier = **Discount Received A/c (Credit / Gain)**!'
        ],
        visualWalkthrough: [
          { step: 'Trade Discount', title: 'Deducted on Bill Price — NO Ledger Entry!', desc: 'List ₹20,000 − 10% Trade Disc = Record ₹18,000 directly as Sale/Purchase.' },
          { step: 'Cash Discount Allowed', title: 'We Waive ₹ for Fast Customer Pay', desc: 'Cash Dr ₹9,700 + Discount Allowed Dr ₹300 | To Customer ₹10,000.' },
          { step: 'Cash Discount Received', title: 'Supplier Waives ₹ for Fast Our Pay', desc: 'Supplier Dr ₹20,000 | To Bank ₹19,500 + To Discount Received ₹500.' }
        ],
        diagram: {
          title: 'Trade Discount vs Cash Discount — Complete Difference',
          type: 'table',
          headers: ['Feature', 'Trade Discount', 'Cash Discount'],
          rows: [
            ['Why Given?', 'Bulk purchase / Dealer catalog margin', 'Prompt or immediate settlement of payment'],
            ['Shown in Books / Ledger?', 'NO! Deducted directly on invoice price', 'YES! Recorded as Discount Allowed / Received'],
            ['When Calculated?', 'At the moment of Purchase / Sale', 'At the moment of Payment / Receipt'],
            ['GST Base', 'GST charged AFTER deducting Trade Discount', 'Usually post-sale settlement unless agreed in invoice']
          ]
        },
        examples: [
          {
            title: 'Example 1: Both Trade Discount & Cash Discount Together!',
            scenario: 'Ramesh buys 10 keyboards listed at ₹1,000 each (₹10,000) with 10% Trade Discount, AND pays cash today earning an extra ₹300 Cash Discount!',
            breakdown: [
              'Step 1 (Invoice Amount after Trade Discount): ₹10,000 − 10% (₹1,000) = ₹9,000! (Forget ₹10,000—record Purchase at ₹9,000!).',
              'Step 2 (Cash Discount at Payment): Less ₹300 Cash Discount → Net Cash Paid = ₹8,700!',
              'Entry: Purchases A/c Dr. ₹9,000 | To Cash A/c ₹8,700 | To Discount Received A/c ₹300!'
            ],
            result: 'Notice Trade Discount (₹1,000) is NOT in the journal entry, while Cash Discount (₹300) IS!'
          },
          {
            title: 'Example 2: Discount Allowed to Credit Customer',
            scenario: 'Vetri School owes ₹20,000. Principal pays ₹19,500 via NEFT immediately in full settlement, getting ₹500 Cash Discount.',
            breakdown: [
              'SBI Bank A/c Dr. ₹19,500',
              'Discount Allowed A/c (Expense/Loss) Dr. ₹500',
              '    To Vetri School A/c ₹20,000'
            ],
            result: 'Discount Allowed goes to P&L Debit side; Discount Received goes to P&L Credit side!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When distributors publish MRP ₹45,000 for a laptop and give Alpha Tech a 12% dealer Trade Discount, Ramesh’s purchase bill prints ₹39,600 right at the top. Then, if Ramesh pays within 48 hours, the distributor gives another 1% Cash Discount (₹396), which Ramesh records cleanly under `Discount Received (Indirect Income)` in Tally!',
          takeaway: 'Never put Trade Discount in Ledgers! Always record Cash Discount (Allowed = Dr, Received = Cr).'
        },
        keyPoints: [
          'Trade Discount is NEVER recorded in a separate Ledger account—just subtract it from list price.',
          'Cash Discount IS ALWAYS recorded in Ledger accounts.',
          'Discount Allowed (given to customers) = Expense/Loss → DEBIT (P&L Debit).',
          'Discount Received (got from suppliers) = Gain/Income → CREDIT (P&L Credit).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Handle Trade vs Cash Discounts',
          prompt: 'Solve both discounts for Alpha Tech:',
          questions: [
            { q: '1. Sold 1 printer (List Price ₹15,000) less 10% Trade Discount on credit to Clinic. What amount is entered in Sales?', a: '₹13,500 (₹15,000 − ₹1,500 Trade Discount). Clinic Dr ₹13,500 | To Sales ₹13,500.' },
            { q: '2. Paid ₹29,200 cash to Apex Peripherals in full settlement of a ₹30,000 debt. Write the entry.', a: 'Apex Peripherals A/c Dr. ₹30,000 | To Cash A/c ₹29,200 | To Discount Received A/c ₹800!' }
          ]
        },
        quiz: [
          { q: 'Which type of discount is NEVER recorded in a separate Ledger account in the books?', opts: ['Cash Discount Allowed', 'Trade Discount (deducted straight from catalog/invoice price)', 'Cash Discount Received', 'Settlement Discount'], ans: 1, exp: 'Trade discount reduces the invoice value directly and does not get its own Ledger account.' },
          { q: 'Alpha Tech receives ₹9,600 cash from customer Kiran in full settlement of his ₹10,000 balance. What is the ₹400 difference?', opts: ['Discount Allowed A/c (Debited ₹400 as Expense)', 'Discount Received A/c (Credited ₹400)', 'Trade Discount', 'Sales Return'], ans: 0, exp: 'Waiving ₹400 for our debtor’s prompt payment is Discount Allowed (Nominal Expense → Debit).' },
          { q: 'When paying a supplier ₹49,000 to settle a ₹50,000 bill, how is the ₹1,000 Cash Discount recorded?', opts: ['Debited to Discount Allowed', 'Credited to Discount Received A/c (Gain/Income)', 'Ignored like Trade Discount', 'Debited to Cash'], ans: 1, exp: 'Paying ₹1,000 less to our creditor is a Gain → Credit Discount Received A/c.' },
          { q: 'Listed price of 10 routers = ₹20,000 with 10% Trade Discount. At what value do you record Purchases?', opts: ['₹20,000', '₹18,000 (after ₹2,000 Trade Discount)', '₹22,000', '₹2,000'], ans: 1, exp: 'Record purchases/sales at the net price after subtracting Trade Discount: ₹20,000 − ₹2,000 = ₹18,000.' },
          { q: 'Where do `Discount Allowed` and `Discount Received` go in Final Financial Statements?', opts: ['Both go to Balance Sheet', 'Discount Allowed → P&L Debit | Discount Received → P&L Credit', 'Both ignored', 'Trading Account only'], ans: 1, exp: 'Cash discounts affect Net Profit in the Profit & Loss Account.' }
        ]
      },
      {
        id: 'bt_m10_l6',
        lessonNumber: 6,
        title: 'Purchase Returns and Sales Returns',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Purchase Returns (Returns Outward) occur when goods bought are sent back to suppliers due to defects/mismatch, reducing Purchases and Creditors; Sales Returns (Returns Inward) occur when customers return goods back to us, reducing Sales and Debtors.',
        explanation: [
          'In Module 7, we saw which books hold Returns. Now let’s master the exact **Journal & Cash/Credit Treatment** of Returns in daily business transactions!',
          'Notice what happens depending on whether the original bill was Credit or Cash:\n• **Credit Purchase Return**: We don’t get cash—instead, the supplier’s pending balance drops (`Supplier A/c Dr | To Purchase Return A/c`, via Debit Note).\n• **Credit Sales Return**: We don’t pay cash—instead, the customer’s pending balance drops (`Sales Return A/c Dr | To Customer A/c`, via Credit Note).',
          'And what if a walk-in cash customer returns a defective mouse and gets cash back on the spot? Then `Sales Return A/c Dr | To Cash A/c`!'
        ],
        visualWalkthrough: [
          { step: 'Purchase Return', title: 'Send Back to Supplier', desc: 'Supplier A/c Dr. | To Purchase Return A/c (Net Purchases = Purchases − Purchase Return).' },
          { step: 'Sales Return', title: 'Customer Sends Back to Us', desc: 'Sales Return A/c Dr. | To Customer A/c (Net Sales = Sales − Sales Return).' },
          { step: 'Trading Impact', title: 'Exact True Margin', desc: 'Returns ensure profit is NOT overstated on returned items!' }
        ],
        diagram: {
          title: 'Complete Summary of Purchase Returns & Sales Returns',
          type: 'table',
          headers: ['Return Scenario', 'Journal Entry', 'Note Issued', 'Effect on Trading A/c'],
          rows: [
            ['Returned ₹6,000 defective RAM to Apex (Credit)', 'Apex A/c Dr ₹6,000 | To Purchase Return ₹6,000', 'Debit Note (Alt+F5)', 'Reduces Cost of Purchases'],
            ['Vetri School returned ₹9,500 monitor (Credit)', 'Sales Return Dr ₹9,500 | To Vetri School ₹9,500', 'Credit Note (Alt+F6)', 'Reduces Gross Sales Revenue'],
            ['Walk-in buyer returned ₹500 mouse for Cash refund', 'Sales Return Dr ₹500 | To Cash A/c ₹500', 'Cash Refund Voucher', 'Reduces Sales & Cash']
          ]
        },
        examples: [
          {
            title: 'Example 1: Net Purchases & Net Sales Calculation',
            scenario: 'In June: Total Purchases = ₹2,50,000, Purchase Returns = ₹15,000. Total Sales = ₹3,40,000, Sales Returns = ₹20,000.',
            breakdown: [
              'Net Purchases = ₹2,50,000 − ₹15,000 = ₹2,35,000',
              'Net Sales = ₹3,40,000 − ₹20,000 = ₹3,20,000'
            ],
            result: 'Trading Account uses Net Purchases (₹2,35,000) and Net Sales (₹3,20,000) so stock & profit stay accurate!'
          },
          {
            title: 'Example 2: Why Not Just Delete the Original Invoice?',
            scenario: 'Beginners ask: "Why not just delete or edit the original Sales bill when a customer returns 1 monitor?"',
            breakdown: [
              'In GST and accounting law, an issued invoice number cannot vanish silently!',
              'You keep the original invoice intact AND record a separate Credit Note (Sales Return) referencing that original invoice.'
            ],
            result: 'Audit trail stays 100% legal and traceable!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When a brand-new laptop screen has a dead pixel 2 days after sale to "Star Coaching Academy", Ramesh never alters last Tuesday’s GST invoice. Instead, he creates a clean Credit Note (`Sales Return`) in Tally and issues a Debit Note (`Purchase Return`) when returning that defective laptop back to Lenovo India for replacement/credit!',
          takeaway: 'Never delete historical bills when goods come back—always issue proper Return entries (Credit Note / Debit Note).'
        },
        keyPoints: [
          'Purchase Return = Returns Outward (Credit balance, subtracted from Purchases).',
          'Sales Return = Returns Inward (Debit balance, subtracted from Sales).',
          'Never delete an issued GST invoice—always record returns using Debit/Credit Notes.',
          'Returns reduce both inventory/revenue AND the corresponding Debtor/Creditor balance.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Pass Return Entries & Find Net Amounts',
          prompt: 'Answer both tasks for Alpha Tech:',
          questions: [
            { q: '1. Sold 4 keyboards on credit to TechLab for ₹4,000. TechLab returns 1 keyboard worth ₹1,000. Write the return entry and Net balance due.', a: 'Sales Return A/c Dr. ₹1,000 | To TechLab A/c ₹1,000 (Net balance TechLab owes = ₹3,000).' },
            { q: '2. Bought 5 routers @ ₹2,000 from NetGear India on credit. Returned 2 routers. Write the return entry.', a: 'NetGear India A/c Dr. ₹4,000 | To Purchase Return A/c ₹4,000.' }
          ]
        },
        quiz: [
          { q: 'Why should an accountant record a Sales Return instead of deleting the original invoice?', opts: ['Deleting takes too long', 'Legal/GST rules require an unbroken invoice audit trail; returns must be recorded separately via Credit Note', 'Tally cannot delete anything', 'To pay extra tax'], ans: 1, exp: 'Preserving original invoices and logging returns preserves legal/GST compliance and accurate inventory history.' },
          { q: 'If Purchases = ₹1,80,000 and Purchase Returns = ₹12,000, what are Net Purchases?', opts: ['₹1,92,000', '₹1,68,000', '₹12,000', '₹1,80,000'], ans: 1, exp: 'Net Purchases = Purchases (₹1,80,000) − Purchase Returns (₹12,000) = ₹1,68,000.' },
          { q: 'A walk-in customer returns a ₹700 headset and receives ₹700 cash refund right away. What is the entry?', opts: ['Sales Return A/c Dr ₹700 | To Cash A/c ₹700', 'Cash Dr ₹700 | To Sales Return ₹700', 'Customer Dr ₹700 | To Sales ₹700', 'Purchase Return Dr ₹700 | To Cash ₹700'], ans: 0, exp: 'Sales Return reduces revenue (Dr) and Cash leaves the drawer (Cr).' },
          { q: 'Which account is Credited when Alpha Tech returns ₹8,000 of damaged monitors to Supplier HP India?', opts: ['HP India A/c', 'Purchase Return A/c', 'Sales Return A/c', 'Rent A/c'], ans: 1, exp: 'HP India is Debited (reducing debt) and Purchase Return A/c is Credited.' },
          { q: 'Sales Return is subtracted from Gross Sales on which side of the Trading Account?', opts: ['Debit side', 'Credit side (Gross Sales − Sales Return = Net Sales)', 'Balance Sheet Liabilities', 'Nowhere'], ans: 1, exp: 'Sales sit on the Credit side of Trading Account, and Sales Returns are deducted right underneath them.' }
        ]
      },
      {
        id: 'bt_m10_l7',
        lessonNumber: 7,
        title: 'Bank Transactions',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Bank transactions include depositing cash into the business bank account, withdrawing cash for shop use, receiving UPI/NEFT/RTGS/cheque payments from customers, paying suppliers/bills electronically, and handling bank charges or bounced cheques.',
        explanation: [
          'Modern Indian shops do 70%+ of their transactions through Bank Accounts (UPI, QR codes, NEFT, IMPS, Debit Cards, Cheques) rather than physical paper cash!',
          'Every time money enters your shop’s Bank Account → **Bank A/c is DEBITED** (Asset increases!). Every time money leaves your shop’s Bank Account → **Bank A/c is CREDITED** (Asset decreases!).',
          'Watch out for **3 Real-World Bank Scenarios**:\n1. **Cash Deposited / Withdrawn for Shop** (Contra Entry): `Bank Dr, Cash Cr` or `Cash Dr, Bank Cr`.\n2. **Bank Charges / SMS Alert Fee**: If SBI deducts ₹295 quarterly bank fee automatically → `Bank Charges A/c Dr ₹295 | To SBI Bank A/c ₹295`!\n3. **Cheque Dishonored (Bounced)**: If customer Arun gave a ₹10,000 cheque (you Debited Bank ₹10k), and 2 days later it BOUNCES → Reverse it! `Arun A/c Dr ₹10,000 | To Bank A/c ₹10,000` (Arun owes ₹10,000 again!).'
        ],
        visualWalkthrough: [
          { step: 'Money IN Bank', title: 'UPI / NEFT / Cheque Received', desc: 'Bank A/c Dr. | To Customer / Sales / Cash.' },
          { step: 'Money OUT Bank', title: 'NEFT Paid / Charges Deducted', desc: 'Supplier / Expense / Bank Charges Dr. | To Bank A/c.' },
          { step: 'Cheque Bounce!', title: 'Reverse Immediately!', desc: 'If cheque bounces, Debit Customer back and Credit Bank!' }
        ],
        diagram: {
          title: '5 Everyday Bank Transactions at Alpha Tech Computers',
          type: 'table',
          headers: ['Bank Event', 'Journal Entry', 'Why?'],
          rows: [
            ['Deposited ₹30,000 shop cash in SBI', 'SBI Bank Dr ₹30k | To Cash ₹30k', 'Bank rises (+Dr), Cash box drops (−Cr)'],
            ['Withdrew ₹10,000 ATM cash for shop change', 'Cash Dr ₹10k | To SBI Bank ₹10k', 'Shop Cash rises (+Dr), Bank drops (−Cr)'],
            ['Customer paid ₹15,000 via GPay/NEFT', 'SBI Bank Dr ₹15k | To Customer ₹15k', 'Bank asset rises, Debtor clears'],
            ['Bank deducted ₹350 quarterly SMS/fee', 'Bank Charges Dr ₹350 | To SBI Bank ₹350', 'Bank Charge is Expense (Dr)'],
            ['Customer Kiran’s ₹12,000 cheque bounced', 'Kiran Dr ₹12k | To SBI Bank ₹12k', 'Reverses failed receipt; Kiran owes ₹12k again!']
          ]
        },
        examples: [
          {
            title: 'Example 1: Handling a Bounced (Dishonored) Cheque',
            scenario: 'On May 2, Kiran gave a ₹12,000 cheque (`SBI Bank Dr ₹12,000 | To Kiran ₹12,000`). On May 5, SBI returns the cheque unpaid due to insufficient funds.',
            breakdown: [
              'May 5 Reversal Entry: Kiran A/c Dr. ₹12,000 | To SBI Bank A/c ₹12,000.',
              'Result: SBI Bank balance drops back by ₹12,000, and Kiran’s ledger shows ₹12,000 pending due again!'
            ],
            result: 'Never forget to reverse a bounced cheque—otherwise your Bank ledger won’t match your real Bank Statement!'
          },
          {
            title: 'Example 2: Bank Interest Credited by SBI',
            scenario: 'On June 30, SBI Bank deposits ₹650 interest into Alpha Tech’s account.',
            breakdown: [
              'SBI Bank A/c (Asset +) Dr. ₹650',
              '    To Bank Interest Received A/c (Indirect Income +) ₹650'
            ],
            result: 'Receiving bank interest raises Bank balance (Dr) and records Income (Cr).'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'At month-end, Ramesh downloads his SBI Bank PDF Statement and matches it line by line against Tally’s SBI Bank Ledger (called **Bank Reconciliation / BRS**!). He discovers SBI silently deducted ₹177 for NEFT charges and ₹295 for debit card annual fee! Passing `Bank Charges Dr | To SBI Bank Cr` makes Tally match SBI’s exact closing balance to the last paisa!',
          takeaway: 'Every UPI, NEFT, cheque, bank fee, and interest item must be recorded so your Tally Bank Ledger matches your real Bank Statement.'
        },
        keyPoints: [
          'In your business books: Money entering Bank = DEBIT Bank; Money leaving Bank = CREDIT Bank.',
          'Cash-to-Bank and Bank-to-Cash transfers inside the business are Contra Entries (F4 in Tally).',
          'Bank Charges deducted by the bank are Indirect Expenses (`Bank Charges Dr | To Bank Cr`).',
          'A Dishonored/Bounced Cheque must be reversed (`Debtor Dr | To Bank Cr`) immediately.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Record 3 Bank Transactions',
          prompt: 'Write the Journal Entries for Alpha Tech’s SBI Bank A/c:',
          questions: [
            { q: '1. SBI Bank deducted ₹250 as IMPS transfer charges.', a: 'Bank Charges A/c Dr. ₹250 | To SBI Bank A/c ₹250.' },
            { q: '2. Deposited ₹40,000 counter cash into SBI Bank.', a: 'SBI Bank A/c Dr. ₹40,000 | To Cash A/c ₹40,000 (Contra Entry!).' },
            { q: '3. Received ₹8,000 cheque from Vetri School (deposited immediately) — and 3 days later it bounced.', a: 'Deposit: SBI Bank Dr ₹8,000 | To Vetri School ₹8,000. | Bounce: Vetri School Dr ₹8,000 | To SBI Bank ₹8,000.' }
          ]
        },
        quiz: [
          { q: 'When Alpha Tech receives ₹25,000 via NEFT from a customer, how is the shop’s Bank A/c recorded?', opts: ['Credited ₹25,000', 'Debited ₹25,000 (Bank Asset increased)', 'Debited Cash', 'Not recorded'], ans: 1, exp: 'Money entering the business bank account increases the Bank Asset → Debit Bank A/c.' },
          { q: 'If SBI Bank deducts ₹300 as quarterly service charges from the shop’s account, what is the entry?', opts: ['SBI Bank Dr ₹300 | To Cash ₹300', 'Bank Charges A/c Dr ₹300 | To SBI Bank A/c ₹300', 'Sales Dr ₹300 | To Bank ₹300', 'Bank Interest Dr ₹300 | To Bank ₹300'], ans: 1, exp: 'Bank Charges is an Indirect Expense (Dr) paid out of Bank (Cr).' },
          { q: 'A customer’s ₹10,000 cheque that was deposited yesterday bounces today. What entry reverses it?', opts: ['Customer A/c Dr ₹10,000 | To Bank A/c ₹10,000', 'Bank A/c Dr ₹10,000 | To Customer A/c ₹10,000', 'Cash Dr ₹10,000 | To Sales ₹10,000', 'Write it off as Capital'], ans: 0, exp: 'Reversing a bounced cheque reduces Bank back down (Cr Bank) and restores the customer’s debt (Dr Customer).' },
          { q: 'What happens to a Bank Ledger when you withdraw ₹15,000 cash from an ATM for shop expenses?', opts: ['Bank A/c is Debited ₹15,000', 'Cash A/c is Debited ₹15,000 and Bank A/c is Credited ₹15,000', 'Drawings A/c is Debited ₹15,000', 'Rent is Debited'], ans: 1, exp: 'Withdrawing cash for business drawer moves money from Bank (Cr) into Cash (Dr).' },
          { q: 'Why do businesses compare their Tally Bank Ledger against their official Bank Statement every month?', opts: ['To check GST rates', 'To perform Bank Reconciliation (catch missed bank fees, interest, or pending cheques)', 'To change passwords', 'To print new logos'], ans: 1, exp: 'Bank Reconciliation ensures Tally’s bank balance agrees accurately with the real bank statement.' }
        ]
      },
      {
        id: 'bt_m10_l8',
        lessonNumber: 8,
        title: 'Loans and Interest',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Loan Taken is borrowed money creating a Liability to repay principal, while Loan Interest Paid is the extra fee charged for using borrowed money (an Indirect Expense in P&L). Splitting EMI payments into Principal + Interest is vital in accounting!',
        explanation: [
          'Suppose Alpha Tech Computers takes a ₹2,00,000 Business Loan from Canara Bank at 12% interest per year. When ₹2,00,000 enters the bank, is it Profit? **NO!** `Canara Bank A/c Dr ₹2,00,000 | To Canara Bank Loan A/c ₹2,00,000` (Liability!).',
          'Now comes the golden beginner lesson: Suppose every month you pay ₹9,500 EMI—say ₹7,500 repays the actual Loan Principal, and ₹2,000 is the Bank’s Interest fee!',
          'You MUST NEVER put the entire ₹9,500 as an Expense (and never put all ₹9,500 against the Loan balance!). Instead, split it cleanly:\n• **Principal part (₹7,500)** → Reduces the Loan Liability (`Bank Loan A/c Dr ₹7,500`)\n• **Interest part (₹2,000)** → Indirect Expense in P&L (`Interest on Loan A/c Dr ₹2,000`)!'
        ],
        visualWalkthrough: [
          { step: '1. Taking Loan', title: 'Borrow ₹2,00,000 from Bank', desc: 'Bank A/c Dr. ₹2,00,000 | To Bank Loan A/c ₹2,00,000 (Liability +).' },
          { step: '2. Monthly EMI Split', title: 'Principal (₹7,500) + Interest (₹2,000)', desc: 'Bank Loan Dr ₹7,500 + Interest Expense Dr ₹2,000 | To Bank ₹9,500!' },
          { step: '3. Where Each Goes', title: 'Balance Sheet vs P&L', desc: 'Remaining Loan sits on Balance Sheet; Interest Expense lowers Profit in P&L!' }
        ],
        diagram: {
          title: 'How Loan Principal & Interest Split in Accounting',
          type: 'journal',
          entries: [
            {
              date: '01-Apr-2026',
              drLines: [{ account: 'SBI Current Bank A/c  Dr.', lf: '2', amount: '₹2,00,000' }],
              crLines: [{ account: 'To Business Term Loan A/c (Liability)', lf: '15', amount: '₹2,00,000' }],
              narration: '(Being Mudra business loan received from Canara Bank)'
            },
            {
              date: '01-May-2026',
              drLines: [
                { account: 'Business Term Loan A/c (Principal)  Dr.', lf: '15', amount: '₹7,500' },
                { account: 'Interest on Loan A/c (P&L Expense)  Dr.', lf: '16', amount: '₹2,000' }
              ],
              crLines: [{ account: 'To SBI Current Bank A/c', lf: '2', amount: '₹9,500' }],
              narration: '(Being Month 1 EMI paid — ₹7,500 principal + ₹2,000 interest)'
            }
          ]
        },
        examples: [
          {
            title: 'Example 1: Calculating Remaining Loan After Month 1 EMI',
            scenario: 'Original Loan = ₹2,00,000. First EMI paid = ₹9,500 (₹7,500 principal + ₹2,000 interest).',
            breakdown: [
              'Original Liability = ₹2,00,000',
              'Minus Principal repaid = −₹7,500 (Notice: ₹2,000 Interest went to P&L, NOT subtracted from Loan!)',
              'Remaining Loan Owed = ₹1,92,500!'
            ],
            result: 'Splitting EMI keeps the exact remaining loan balance matching the bank’s Loan Schedule!'
          },
          {
            title: 'Example 2: What About Loan Given TO an Employee & Interest Received?',
            scenario: 'Suppose technician Vijay borrows a ₹10,000 advance from the shop (`Employee Advance A/c` — Asset) or Ramesh invests surplus cash in a ₹1,00,000 Fixed Deposit earning ₹600 interest.',
            breakdown: [
              'Loan/Advance GIVEN to staff → Asset (`Staff Advance Dr | To Cash/Bank Cr`).',
              'Interest RECEIVED on FD → Indirect Income (`Bank Dr | To Interest Received Cr`).'
            ],
            result: 'Loan Taken = Liability; Loan Given = Asset | Interest Paid = Expense; Interest Received = Income.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh first paid ₹9,500 EMI every month, he debited the whole ₹9,500 to "Bank Loan A/c" for 6 months! At year-end, his Tally Loan balance showed ₹57,000 paid off when the bank statement showed only ₹45,000 principal reduced (the other ₹12,000 was interest!). Splitting Principal vs Interest gave him BOTH an accurate Loan Liability AND a legal ₹12,000 tax-deductible Interest Expense!',
          takeaway: 'Every EMI has TWO parts: Principal (reduces Loan Liability on Balance Sheet) + Interest (Expense in P&L)!'
        },
        keyPoints: [
          'Receiving a Loan is NOT Income—it is a Liability (`Bank Dr | To Loan A/c Cr`).',
          'Repaying Loan Principal reduces the Liability (`Loan A/c Dr`) without affecting P&L Profit.',
          'Interest on Loan is an Indirect Expense (`Interest Dr`) that reduces Net Profit on P&L.',
          'Splitting EMI into Principal + Interest matches bank loan schedules and maximizes legal tax deductions.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Split a Monthly Loan EMI',
          prompt: 'Alpha Tech pays a monthly loan EMI of ₹12,000 via SBI Bank, of which ₹9,800 is Principal and ₹2,200 is Interest:',
          questions: [
            { q: '1. Write the Compound Journal Entry for this EMI.', a: 'Bank Loan A/c Dr. ₹9,800 + Interest on Loan A/c Dr. ₹2,200 | To SBI Bank A/c ₹12,000!' },
            { q: '2. If the Loan balance before this EMI was ₹1,50,000, what is the new Loan Liability?', a: '₹1,50,000 − ₹9,800 = ₹1,40,200!' }
          ]
        },
        quiz: [
          { q: 'When a business receives ₹3,00,000 as a Bank Loan, where does that ₹3,00,000 sit?', opts: ['Sales Income in P&L', 'Liabilities (Loans) on the Balance Sheet', 'Direct Expenses', 'Drawings'], ans: 1, exp: 'Borrowed loans create a repayment obligation (Liability) on the Balance Sheet.' },
          { q: 'Out of a ₹10,000 monthly loan EMI, ₹8,200 goes toward Principal and ₹1,800 is Interest. Which part enters the Profit & Loss Account as an Expense?', opts: ['₹10,000', '₹8,200', '₹1,800 (the Interest portion)', '₹0'], ans: 2, exp: 'Only the Interest portion (₹1,800) is an Expense in P&L; Principal repayment (₹8,200) lowers the Loan Liability.' },
          { q: 'What happens if you mistakenly put an entire ₹10,000 EMI into "Loan A/c" without splitting Interest?', opts: ['Profit looks falsely higher AND Tally’s Loan balance won’t match the bank’s closing loan balance', 'Nothing happens', 'Bank lowers your interest rate', 'GST doubles'], ans: 0, exp: 'Missing Interest Expense overstates profit and understates remaining loan balance.' },
          { q: 'Which side of a Ledger does "Interest Paid on Loan" take vs "Interest Received on FD"?', opts: ['Interest Paid = Debit (Expense) | Interest Received = Credit (Income)', 'Both Debit', 'Both Credit', 'Interest Paid = Credit | Interest Received = Debit'], ans: 0, exp: 'Interest Paid is an expense (Dr), whereas Interest Received is an income/gain (Cr).' },
          { q: 'If Alpha Tech gives a ₹5,000 salary advance/loan to technician Ajay, how is "Ajay Loan/Advance A/c" classified?', opts: ['Current Asset (Ajay owes it back / deducted from future pay)', 'Expense immediately', 'Liability', 'Revenue'], ans: 0, exp: 'Advances given to employees are recoverable assets until adjusted or repaid.' }
        ]
      },
      {
        id: 'bt_m10_l9',
        lessonNumber: 9,
        title: 'Stock and Inventory Basics',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'Stock (Inventory) refers to the unsold goods lying in the shop on a given date meant for future sale. Opening Stock is inventory held at the start of the period (Apr 1); Closing Stock is unsold inventory remaining at the end (Mar 31), valued at Cost or Market Price whichever is lower.',
        explanation: [
          'Look around Alpha Tech Computers’ shelves: 8 Laptops, 15 Keyboards, 12 SSDs, 5 Printers! In accounting and Tally Prime, keeping track of BOTH quantity (how many pieces?) and Rupee value (worth how much ₹?) is called **Inventory Management**.',
          'Three vital Inventory terms you’ll use daily in Tally:\n1. **Opening Stock**: Unsold items carried over from last year’s closing on April 1.\n2. **Stock Inward / Outward**: Purchases & Sales Returns add stock IN; Sales & Purchase Returns move stock OUT.\n3. **Closing Stock**: Unsold items remaining at month/year-end—remember: **Closing Stock of March 31 automatically becomes Opening Stock of April 1!**',
          'Conservative Valuation Rule (Prudence): Value Closing Stock at **Cost Price OR Market Value (Net Realizable Value), WHICHEVER IS LOWER**! Example: If an old printer model cost you ₹12,000, but today’s market price dropped to ₹9,500—value it at ₹9,500 so you don’t inflate profit!'
        ],
        visualWalkthrough: [
          { step: 'Start (Apr 1)', title: 'Opening Stock', desc: '10 Keyboards @ ₹500 = ₹5,000.' },
          { step: '+ Inward − Outward', title: '+30 Bought, −28 Sold', desc: '10 + 30 − 28 = 12 Keyboards remaining on shelf!' },
          { step: 'End (Mar 31)', title: 'Closing Stock (Lower of Cost/Market)', desc: '12 × ₹500 = ₹6,000 → Goes to Trading Credit & Balance Sheet Asset!' }
        ],
        diagram: {
          title: 'Stock Movement Formula (Alpha Tech Keyboards)',
          type: 'flow',
          steps: [
            { label: 'Opening Stock', sub: '10 pcs (₹5,000)', color: '#64748b' },
            { label: '+ Purchases', sub: '+30 pcs (₹15,000)', color: '#2563eb' },
            { label: '− Goods Sold', sub: '−28 pcs Sold', color: '#d97706' },
            { label: '= Closing Stock', sub: '12 pcs Left (₹6,000 ✅)', color: '#059669' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Applying "Cost or Market Value, Whichever is Lower"',
            scenario: 'On March 31, Alpha Tech has 2 older-generation laptops in stock. Purchase Cost was ₹32,000 each, while a new model launch dropped market value to ₹28,000 each.',
            breakdown: [
              'Cost Price = 2 × ₹32,000 = ₹64,000',
              'Market Value = 2 × ₹28,000 = ₹56,000',
              'Accounting Prudence Rule: Pick the LOWER value → Value Closing Stock at ₹56,000!'
            ],
            result: 'Prevents showing fake profits on outdated computer models!'
          },
          {
            title: 'Example 2: Stock Item vs Fixed Asset Reminder',
            scenario: 'Why do 5 Laptops in boxes count as Inventory (`Stock Summary` in Tally), while 1 Reception Billing Desktop sits in `Fixed Assets`?',
            breakdown: [
              '5 Boxed Laptops → Held for resale → Inventory / Current Asset!',
              '1 Reception Desktop → Kept for office billing → Fixed Asset!'
            ],
            result: 'In Tally Prime, "Gateway → Stock Summary" tracks every resale item by Quantity, Rate, and Value!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh creates Stock Items in Tally (`HP 15s Laptop`, `Logitech M221 Mouse`, `Samsung 500GB SSD`) with Units (`Nos` / `Pcs`) and GST HSN codes. Whenever he records a Purchase (F9) or Sales (F8) invoice, Tally automatically counts stock IN and OUT—alerting him immediately if stock hits zero so he never sells what isn’t on the shelf!',
          takeaway: 'Opening Stock + Purchases − Cost of Goods Sold = Closing Stock (valued at Cost or Market Price, whichever is LOWER).'
        },
        keyPoints: [
          'Inventory / Stock = Goods held strictly for resale (Current Asset).',
          'Closing Stock of Year 1 (March 31) = Opening Stock of Year 2 (April 1).',
          'Closing Stock is always valued at Cost Price OR Net Realizable (Market) Value, WHICHEVER IS LOWER.',
          'Tally Prime’s "Stock Summary" tracks Quantity, Average Cost Rate, and Total Stock Value automatically.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Compute Closing Units & Value',
          prompt: 'Solve both stock questions for Alpha Tech Computers:',
          questions: [
            { q: '1. Opening Stock: 5 SSDs | Purchased during May: 20 SSDs | Returned to supplier: 2 defective SSDs | Sold: 16 SSDs. How many SSDs remain in Closing Stock?', a: '5 + 20 − 2 − 16 = 7 SSDs remaining!' },
            { q: '2. If each SSD cost ₹2,400, and market price rose to ₹2,800, at what value per unit should Closing Stock be valued?', a: '₹2,400 each (Lower of Cost ₹2,400 vs Market ₹2,800 → 7 × ₹2,400 = ₹16,800)!' }
          ]
        },
        quiz: [
          { q: 'How is Closing Stock valued according to fundamental accounting principles?', opts: ['Always at highest selling price', 'At Cost Price or Market Value, WHICHEVER IS LOWER', 'Always at ₹0', 'At double the purchase price'], ans: 1, exp: 'Under the Prudence/Conservatism principle, Closing Stock is valued at Cost or Market Price, whichever is lower.' },
          { q: 'What does March 31 Closing Stock become on April 1 of the next financial year?', opts: ['Bank Loan', 'Opening Stock', 'Shop Rent', 'Creditors'], ans: 1, exp: 'Unsold inventory at year-end rolls straight over as Opening Stock on Day 1 of the next year.' },
          { q: 'Opening Stock 10 monitors + Purchased 25 monitors − Sold 30 monitors = ?', opts: ['5 monitors Closing Stock', '35 monitors', '65 monitors', '0 monitors'], ans: 0, exp: '10 + 25 − 30 = 5 unsold monitors remaining.' },
          { q: 'Which of these items inside Alpha Tech Computers counts as Inventory (Stock)?', opts: ['50 USB keyboards stocked on shelves for customer resale', 'The shop’s glass entrance door', 'The owner’s personal wristwatch', 'Monthly internet subscription'], ans: 0, exp: 'Only items held for resale in ordinary business operations are Inventory/Stock.' },
          { q: 'Which report on Tally Prime’s Gateway displays real-time Closing Stock quantities and values?', opts: ['Stock Summary', 'Contra Register', 'Trial Balance only', 'Day Book only'], ans: 0, exp: 'Gateway of Tally → Stock Summary shows live quantity, rate, and value of every stock item.' }
        ]
      }
    ]
  },
  {
    id: 'before_tally_m11',
    moduleNumber: 11,
    title: 'Module 11: Introduction to GST',
    description: 'Everything you need before starting GST billing in Tally Prime! Learn Why GST exists, CGST/SGST vs IGST, Input vs Output GST, GSTIN, Tax Invoices, Rates, and Input Tax Credit (ITC).',
    lessons: [
      {
        id: 'bt_m11_l1',
        lessonNumber: 1,
        title: 'What is GST?',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'GST (Goods and Services Tax) is India’s unified, destination-based indirect tax levied on the supply of almost all goods and services across the country, collected by businesses on behalf of the government.',
        explanation: [
          'Launched on **1st July 2017**, GST follows the motto **"One Nation, One Tax, One Market"** across all Indian states and Union Territories.',
          'Think carefully about WHO pays GST vs WHO collects GST: When a customer buys a ₹40,000 laptop plus 18% GST (₹7,200) at Alpha Tech Computers for ₹47,200 total, the CUSTOMER pays that ₹7,200 tax! Alpha Tech simply **collects** ₹7,200 as an agent of the Government and passes it onward!',
          'That’s why GST is called an **Indirect Tax** (paid indirectly through shops on goods/services you buy—unlike Income Tax, which is a Direct Tax paid directly on your own annual profit!). Also remember: GST is **NOT an expense and NOT income** for a GST-registered shop!'
        ],
        visualWalkthrough: [
          { step: 'Step 1: Price + GST', title: 'Laptop ₹40,000 + 18% GST (₹7,200)', desc: 'Total Tax Invoice = ₹47,200.' },
          { step: 'Step 2: Shop Role', title: 'Business Collects Tax for Govt', desc: '₹40,000 = Shop Revenue | ₹7,200 = GST Liability (Govt Money!).' },
          { step: 'Step 3: Credit Offset', title: 'Pay Only Value-Added Tax!', desc: 'Subtract GST already paid on wholesale purchase before remitting net balance!' }
        ],
        diagram: {
          title: 'How GST Moves From Customer → Shop → Government',
          type: 'flow',
          steps: [
            { label: 'Buyer Pays Bill', sub: '₹40,000 + ₹7,200 GST = ₹47,200', color: '#2563eb' },
            { label: 'Alpha Tech Keeps Price', sub: '₹40,000 = Sales Revenue', color: '#059669' },
            { label: 'GST Liability Held', sub: '₹7,200 Output GST Payable', color: '#d97706' },
            { label: 'Remit Net to Govt', sub: 'Output GST − Input GST Paid', color: '#7c3aed' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Selling a Laptop vs Repairing a Laptop',
            scenario: 'GST applies to BOTH physical Goods (selling a ₹30,000 monitor) AND Services (₹1,000 laptop repair fee)!',
            breakdown: [
              'Monitor Sale (Goods — HSN 8528): ₹30,000 + 18% GST (₹5,400) = ₹35,400.',
              'Laptop Repair (Service — SAC 9987): ₹1,000 + 18% GST (₹180) = ₹1,180.'
            ],
            result: 'Goods use HSN codes; Services use SAC codes — both operate under the same GST system!'
          },
          {
            title: 'Example 2: Direct Tax (Income Tax) vs Indirect Tax (GST)',
            scenario: 'Compare the two taxes Ramesh hears about:',
            breakdown: [
              'Income Tax (Direct Tax): Paid out of Ramesh’s own net profit—you cannot pass it onto customers!',
              'GST (Indirect Tax): Added on top of the customer’s bill, collected from buyer, and remitted to GST portal!'
            ],
            result: 'GST is collected on bills and deposited with the government.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When a student asks Ramesh, "Sir, why did my ₹1,000 repair bill become ₹1,180?" Ramesh explains politely: "₹1,000 comes to Alpha Tech for the repair, and ₹180 (18% GST) goes directly to the Government GST portal under our GSTIN!" Understanding this stops beginners from ever mistaking collected GST for shop profit.',
          takeaway: 'GST = Indirect Destination Tax on Goods & Services. Collected GST belongs to the Government, NOT the shop.'
        },
        keyPoints: [
          'GST = Goods and Services Tax (introduced in India on 1 July 2017).',
          'It is an Indirect Tax collected from buyers and paid to the government.',
          'GST is destination-based (tax revenue goes to the state where the goods/services are consumed).',
          'For a registered business, GST collected is a Current Liability—NOT business revenue!'
        ],
        practiceExercise: {
          title: 'Practice Activity: Separate Shop Revenue vs GST Liability',
          prompt: 'Alpha Tech sells a printer for ₹15,000 + 18% GST (₹2,700) = ₹17,700 total cash received:',
          questions: [
            { q: '1. How much enters Sales A/c (Revenue)?', a: '₹15,000 ONLY!' },
            { q: '2. How much is Government GST Liability (Output GST)?', a: '₹2,700 (leaving Cash Dr ₹17,700 = Sales ₹15,000 + GST Payable ₹2,700).' }
          ]
        },
        quiz: [
          { q: 'What does GST stand for, and when was it launched in India?', opts: ['General Sales Tax — 2005', 'Goods and Services Tax — 1st July 2017', 'Government Service Tariff — 2020', 'Gross Stock Tax — 1995'], ans: 1, exp: 'India rolled out Goods and Services Tax (GST) nationwide on 1 July 2017.' },
          { q: 'Why is GST called an "Indirect Tax"?', opts: ['Because it is paid secretly', 'Because the business collects it on invoices from the customer and passes it on to the government', 'Because it only applies to laptops', 'Because only salaried people pay it'], ans: 1, exp: 'Indirect taxes are billed to customers on goods/services and remitted by sellers.' },
          { q: 'If Alpha Tech sells an SSD for ₹3,000 + ₹540 GST = ₹3,540, how much is actual Sales Revenue?', opts: ['₹3,540', '₹3,000', '₹540', '₹2,460'], ans: 1, exp: 'Only the taxable base value (₹3,000) is Sales Revenue; ₹540 is Output GST Liability.' },
          { q: 'Which code system classifies Goods vs Services under GST?', opts: ['PIN & OTP', 'HSN for Goods and SAC for Services', 'PAN & IFSC', 'TAN & MICR'], ans: 1, exp: 'HSN (Harmonized System of Nomenclature) identifies goods; SAC (Services Accounting Code) identifies services.' },
          { q: 'True or False: GST is "Destination-Based", meaning tax goes to the state where the goods are finally consumed.', opts: ['True', 'False — it always goes to the factory state'], ans: 0, exp: 'GST is a destination-based consumption tax.' }
        ]
      },
      {
        id: 'bt_m11_l2',
        lessonNumber: 2,
        title: 'Why Was GST Introduced?',
        duration: '5 min • Reading, Visual & 5-Q Quiz',
        definition: 'GST was introduced to replace India’s complicated web of multiple Central & State taxes (VAT, Service Tax, Excise Duty, CST, Octroi) with one unified digital system—eliminating "tax-on-tax" (the cascading effect) and highway checkpost delays.',
        explanation: [
          'Before July 2017, running a computer shop in India was a tax headache! A laptop made in a factory paid Central Excise Duty, then when sold inside Tamil Nadu paid State VAT, when sold across states paid CST (with zero tax credit!), and repairing a laptop charged Service Tax—plus separate Octroi/Entry taxes at state borders!',
          'Even worse was the **Cascading Effect (Tax-on-Tax)**: Because Excise Duty couldn’t always be adjusted against VAT, or Service Tax couldn’t offset VAT smoothly, buyers ended up paying tax ON TOP of earlier tax!',
          'GST solved ALL of this in one clean sweep: 17+ older taxes merged into ONE transparent tax with seamless online **Input Tax Credit (ITC)** across goods AND services from manufacturer right down to your shop!'
        ],
        visualWalkthrough: [
          { step: 'Before 2017 ❌', title: '17+ Separate Taxes + Tax-on-Tax', desc: 'Excise + VAT + CST + Service Tax + Octroi checkposts delaying trucks for days!' },
          { step: 'The Breakthrough', title: 'One Unified GST Network', desc: 'Single online GST portal + seamless credit from factory → distributor → shop!' },
          { step: 'Result ✅', title: 'Lower Hidden Costs & Faster Trade', desc: 'No cascading tax-on-tax and goods move smoothly across all Indian states.' }
        ],
        diagram: {
          title: 'Pre-GST Regime vs GST Regime',
          type: 'comparison',
          leftTitle: '📜 Before GST (Pre-2017)',
          leftItems: ['Multiple taxes: VAT, Service Tax, Excise, CST, Entry Tax', 'Cascading Effect ("Tax on Tax" raised prices)', 'Cross-state CST gave ZERO tax credit', 'Trucks waited hours at state checkposts', 'Separate returns & inspections for every tax'],
          rightTitle: '🚀 After GST (Unified System)',
          rightItems: ['One Tax: Replaced 17+ indirect taxes & cesses', 'Seamless Input Tax Credit eliminates Tax-on-Tax', 'Interstate IGST gives 100% credit smoothly', 'No state border Octroi checkposts — faster delivery', 'One single transparent online GST Portal']
        },
        examples: [
          {
            title: 'Example 1: Eliminating "Tax-on-Tax" (Cascading Effect)',
            scenario: 'Suppose a wholesale distributor sells a ₹10,000 monitor to Alpha Tech after paying ₹1,800 earlier tax. Without credit (old CST system), Alpha Tech’s cost becomes ₹11,800, adds ₹2,000 margin → ₹13,800, and charges 18% tax AGAIN on ₹13,800 (which charges tax on the ₹1,800 tax!).',
            breakdown: [
              'Old Way (Tax-on-Tax): Customer paid tax on the earlier ₹1,800 tax!',
              'GST Way: Alpha Tech takes back the ₹1,800 as Input Credit, so base cost stays ₹10,000 + ₹2,000 margin = ₹12,000, and tax applies ONLY on true value added!'
            ],
            result: 'GST lowers unfair hidden tax inflation for everyday customers!'
          },
          {
            title: 'Example 2: Seamless Goods + Service Credit for a Computer Shop',
            scenario: 'Alpha Tech pays 18% GST on BOTH stock purchases AND shop internet/courier services.',
            breakdown: [
              'Before 2017: Service Tax on internet couldn’t easily cancel out State VAT on laptop sales.',
              'Under GST: GST paid on laptop purchases AND GST paid on shop broadband/courier combine smoothly into one Input Tax Credit!'
            ],
            result: 'One unified tax pool simplifies accounting dramatically in Tally Prime.'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh orders Dell laptops from a Bengaluru wholesaler (Karnataka) into Theni (Tamil Nadu), before GST the truck waited at the Hosur border checkpost AND Ramesh lost 2% CST forever as an extra cost! Under GST + E-Way Bill, trucks drive non-stop across borders and Ramesh recovers 100% of his interstate IGST as Input Credit!',
          takeaway: 'GST replaced 17+ messy taxes, ended "Tax-on-Tax" cascading, and unified all of India into one seamless market.'
        },
        keyPoints: [
          'Old taxes merged into GST: VAT, Service Tax, Central Excise, CST, Luxury Tax, Entertainment Tax, Octroi.',
          'Cascading Effect = Paying "Tax on Tax" — eliminated by seamless GST Input Tax Credit.',
          'Cross-state purchases no longer lose tax credit (IGST replaces non-creditable CST).',
          'Digitized compliance through one central portal (gst.gov.in) & Tally Prime.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Check Your "Why GST?" Understanding',
          prompt: 'Answer these 2 practical questions:',
          questions: [
            { q: '1. Name 3 older taxes that were replaced by GST.', a: 'State VAT, Central Excise Duty, Service Tax (and CST / Octroi).' },
            { q: '2. What does "Cascading Effect of Taxes" mean in simple words?', a: 'Paying tax on top of an earlier tax ("tax-on-tax"), which artificially inflated prices before GST.' }
          ]
        },
        quiz: [
          { q: 'What major problem did the pre-GST tax system suffer from, known as the "Cascading Effect"?', opts: ['Zero taxes', 'Paying "Tax on Tax" because earlier taxes could not always be credited', 'Too few forms', 'Free shipping'], ans: 1, exp: 'Cascading means charging tax on a price that already includes an uncredited previous tax.' },
          { q: 'Which of these older Indian taxes were subsumed (merged) into GST?', opts: ['Income Tax & Stamp Duty', 'VAT, Service Tax, Central Excise & CST', 'Property Tax only', 'Vehicle Challans'], ans: 1, exp: 'GST merged major indirect taxes like VAT, Service Tax, Excise Duty, and CST.' },
          { q: 'What major benefit did GST bring for computer shops buying stock from other states (e.g., Bengaluru to Tamil Nadu)?', opts: ['Extra border taxes', 'No border checkpost delays and 100% Input Tax Credit on IGST', 'Double CST penalty', 'Cash-only payments'], ans: 1, exp: 'GST eliminated state entry checkposts and made interstate tax fully creditable via IGST.' },
          { q: 'Under GST, can a computer shop use GST paid on business services (like internet/advertising) to offset GST collected on laptop sales?', opts: ['No, goods and services stay separate', 'Yes — GST unifies goods and services under one single credit pool', 'Only once a decade', 'Only for stationery'], ans: 1, exp: 'GST allows seamless cross-utilization between Input GST on goods and services.' },
          { q: 'Which tax was NOT replaced by GST and is still filed separately on business profit?', opts: ['VAT', 'Service Tax', 'Income Tax (Direct Tax)', 'CST'], ans: 2, exp: 'Income Tax is a Direct Tax on income/profit, separate from Indirect GST.' }
        ]
      },
      {
        id: 'bt_m11_l3',
        lessonNumber: 3,
        title: 'Types of GST – CGST, SGST and IGST',
        duration: '7 min • Reading, Visual & 5-Q Quiz',
        definition: 'GST has three primary components: CGST (Central GST) + SGST (State GST) are split 50/50 on Intra-State sales (within the same state), while IGST (Integrated GST) is charged 100% as a single tax on Inter-State sales (between two different states).',
        explanation: [
          'Why are there three names—CGST, SGST, and IGST—if it’s "One Tax"? Because India is a federal country where BOTH the Central Government (New Delhi) and State Governments (like Tamil Nadu) share tax revenue!',
          'Let’s make it crystal clear with one simple rule: Check the **Seller’s State** vs **Buyer’s State (Place of Supply)**!\n\n🟢 **CASE 1: Intra-State (SAME State — e.g., Theni to Madurai, both in Tamil Nadu)**: Split the GST rate cleanly in HALF! On an 18% laptop, charge **9% CGST** (Central share) + **9% SGST** (State share) = 18% Total!\n\n🔵 **CASE 2: Inter-State (DIFFERENT States — e.g., Bengaluru/Karnataka to Theni/Tamil Nadu, or Imports)**: Never split it! Charge **18% IGST** (Integrated GST) as one single line!',
          '(Note: For Union Territories without a legislature like Chandigarh or Ladakh, UTGST replaces SGST alongside CGST!)'
        ],
        visualWalkthrough: [
          { step: 'Check States', title: 'Seller State == Buyer State?', desc: 'Look at the first 2 digits of GSTIN or Billing/Delivery State.' },
          { step: 'Same State → CGST + SGST', title: '50% + 50% Split', desc: '18% GST → 9% CGST + 9% SGST (Tamil Nadu to Tamil Nadu).' },
          { step: 'Different State → IGST', title: '100% Single Tax Line', desc: '18% GST → 18% IGST (Karnataka to Tamil Nadu).' }
        ],
        diagram: {
          title: 'CGST + SGST vs IGST Decision Flow (Alpha Tech — Tamil Nadu)',
          type: 'gst_flow',
          baseAmount: '₹40,000 Laptop (18% GST Rate)',
          intra: {
            title: '🏠 Intra-State (Same State: TN → TN)',
            subtitle: 'Sold to customer in Madurai, Tamil Nadu',
            taxes: ['CGST (9%): ₹3,600', 'SGST (9%): ₹3,600'],
            totalTax: 'Total GST: ₹7,200 (18%)',
            grandTotal: 'Invoice Total: ₹47,200'
          },
          inter: {
            title: '🚚 Inter-State (Cross-State: KA → TN)',
            subtitle: 'Bought from wholesaler in Bengaluru, Karnataka',
            taxes: ['IGST (18%): ₹7,200', 'Zero CGST / SGST'],
            totalTax: 'Total GST: ₹7,200 (18%)',
            grandTotal: 'Invoice Total: ₹47,200'
          }
        },
        examples: [
          {
            title: 'Example 1: Selling Locally in Theni, Tamil Nadu (Intra-State)',
            scenario: 'Alpha Tech Computers (Tamil Nadu) sells an HP Printer for ₹10,000 (18% GST) to Kaveri Clinic in Theni (Tamil Nadu).',
            breakdown: [
              'Same State (TN → TN) → Apply CGST + SGST!',
              'Base Value = ₹10,000',
              'CGST @ 9% = ₹900',
              'SGST @ 9% = ₹900',
              'Total Tax Invoice = ₹11,800!'
            ],
            result: 'Total tax is STILL ₹1,800 (18%), split equally ₹900 Central + ₹900 State!'
          },
          {
            title: 'Example 2: Buying From Bengaluru, Karnataka (Inter-State)',
            scenario: 'Alpha Tech (Tamil Nadu) buys 2 Dell Laptops for ₹60,000 (18% GST) from Ingram Micro in Bengaluru (Karnataka).',
            breakdown: [
              'Different States (Karnataka → Tamil Nadu) → Apply IGST!',
              'Base Value = ₹60,000',
              'IGST @ 18% = ₹10,800',
              'Total Tax Invoice = ₹70,800!'
            ],
            result: 'Wait—did you pay MORE tax on Inter-State? NO! 9% + 9% = 18%, and IGST = 18% — exact same ₹ rate!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Remember back in Day 1 of Tally Prime why setting "State: Tamil Nadu" during Company Creation was marked CRITICAL? Because Tally compares your Company State (`Tamil Nadu`) against every Customer/Supplier’s State automatically—choosing CGST+SGST for Tamil Nadu bills and IGST for Karnataka/Kerala bills!',
          takeaway: 'Same State = CGST + SGST (split 50/50) | Different States = IGST (full rate). Never mix both on the same item!'
        },
        keyPoints: [
          'Intra-State (Within same state) → CGST (half) + SGST (half).',
          'Inter-State (Across two different states) → IGST (full rate).',
          'Total tax percentage NEVER increases on IGST (18% IGST == 9% CGST + 9% SGST).',
          'In Union Territories (e.g., Puducherry has own legislature → SGST; Chandigarh/Lakshadweep → UTGST).'
        ],
        practiceExercise: {
          title: 'Practice Activity: Pick CGST+SGST or IGST & Calculate',
          prompt: 'Alpha Tech is registered in Tamil Nadu. Compute exact tax lines:',
          questions: [
            { q: '1. Sold ₹20,000 desktop (18% GST) to Vetri School in Dindigul, Tamil Nadu.', a: 'Intra-State (TN → TN): CGST 9% = ₹1,800 + SGST 9% = ₹1,800 | Total = ₹23,600.' },
            { q: '2. Bought ₹50,000 laptops (18% GST) from Mumbai, Maharashtra wholesaler.', a: 'Inter-State (MH → TN): IGST 18% = ₹9,000 | Total = ₹59,000.' }
          ]
        },
        quiz: [
          { q: 'Alpha Tech (Tamil Nadu) sells laptops to a college in Chennai (Tamil Nadu) at 18% GST. Which taxes are charged?', opts: ['18% IGST only', '9% CGST + 9% SGST', '18% CGST + 18% SGST', 'Zero tax'], ans: 1, exp: 'Both seller and buyer are in Tamil Nadu (Intra-State), so 18% splits into 9% CGST + 9% SGST.' },
          { q: 'Alpha Tech (Tamil Nadu) buys keyboards from a dealer in Bengaluru (Karnataka) at 18% GST. Which tax appears on the bill?', opts: ['9% CGST + 9% SGST', '18% IGST', '9% IGST + 9% SGST', 'UTGST'], ans: 1, exp: 'Crossing state borders (Karnataka → Tamil Nadu) makes it Inter-State, attracting 18% IGST.' },
          { q: 'Does an Inter-State purchase at 18% IGST cost MORE tax than a local 9% CGST + 9% SGST purchase?', opts: ['Yes, double tax', 'No — 18% IGST is the exact same 18% total tax rate as 9% + 9%', 'Yes, 36%', 'Half tax'], ans: 1, exp: 'IGST equals CGST + SGST combined, so total tax rate remains identical.' },
          { q: 'Who receives the SGST share when a customer in Tamil Nadu buys a printer?', opts: ['Tamil Nadu State Government', 'Maharashtra Government', 'Only private banks', 'Courier company'], ans: 0, exp: 'SGST stands for State GST, going to the consuming state’s government.' },
          { q: 'What does "I" in IGST stand for?', opts: ['Income', 'Integrated (Integrated Goods and Services Tax)', 'International', 'Internal'], ans: 1, exp: 'IGST stands for Integrated Goods and Services Tax for inter-state and import/export supplies.' }
        ]
      },
      {
        id: 'bt_m11_l4',
        lessonNumber: 4,
        title: 'Input GST and Output GST',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'Input GST is the GST a business PAYS when purchasing goods or business services from suppliers (an Asset/Tax Credit receivable from the government), while Output GST is the GST a business COLLECTS from customers on sales invoices (a Liability payable to the government).',
        explanation: [
          'Students often get stuck thinking: "When is GST an Asset (Debit) vs when is GST a Liability (Credit)?" Looking at **Input vs Output GST** solves that in 3 seconds!',
          '👉 **INPUT GST (Paid on Purchases)**: When Alpha Tech buys stock from suppliers, you pay GST INWARD. Because you can claim that tax back from the government (Input Tax Credit!), Input GST is like a **prepaid tax wallet / Asset** → **DEBITED** when buying (`Input CGST Dr`, `Input SGST Dr`, or `Input IGST Dr`)!',
          '👉 **OUTPUT GST (Collected on Sales)**: When Alpha Tech sells a laptop or repairs a PC, you collect GST OUTWARD from the customer. Because you owe that money to the government, Output GST is a **Current Liability** → **CREDITED** when selling (`Output CGST Cr`, `Output SGST Cr`, or `Output IGST Cr`)!'
        ],
        visualWalkthrough: [
          { step: 'Buying Stock (F9)', title: 'Pay Supplier → INPUT GST', desc: 'Purchases Dr ₹10,000 + Input CGST Dr ₹900 + Input SGST Dr ₹900 | To Supplier ₹11,800.' },
          { step: 'Selling Stock (F8)', title: 'Charge Customer → OUTPUT GST', desc: 'Customer Dr ₹14,160 | To Sales ₹12,000 + Output CGST Cr ₹1,080 + Output SGST Cr ₹1,080.' },
          { step: 'Month-End Settlement', title: 'Output GST minus Input GST', desc: '₹2,160 Collected − ₹1,800 Already Paid = Pay only ₹360 net to Govt!' }
        ],
        diagram: {
          title: 'Input GST vs Output GST Comparison',
          type: 'comparison',
          leftTitle: '📥 INPUT GST (On Purchases & Expenses)',
          leftItems: ['Paid BY our business TO suppliers', 'Nature: Current Asset / Tax Credit (Debit Balance)', 'Recorded in F9 Purchase vouchers', 'Example: Paid ₹1,800 GST buying a ₹10,000 monitor'],
          rightTitle: '📤 OUTPUT GST (On Sales & Services)',
          rightItems: ['Collected BY our business FROM customers', 'Nature: Current Liability Payable to Govt (Credit Balance)', 'Recorded in F8 Sales vouchers', 'Example: Collected ₹2,160 GST selling that monitor for ₹12,000']
        },
        examples: [
          {
            title: 'Example 1: Recording Input GST on Laptop Purchase',
            scenario: 'Alpha Tech buys 1 laptop from Tamil Nadu supplier "TechWorld" for ₹30,000 + 18% GST (9% CGST ₹2,700 + 9% SGST ₹2,700) on credit.',
            breakdown: [
              'Purchases A/c Dr. ₹30,000',
              'Input CGST A/c Dr. ₹2,700',
              'Input SGST A/c Dr. ₹2,700',
              '    To TechWorld A/c ₹35,400'
            ],
            result: 'Notice Purchase Cost stayed ₹30,000! The ₹5,400 Input GST sits separately waiting to reduce your tax bill!'
          },
          {
            title: 'Example 2: Recording Output GST on Laptop Sale',
            scenario: 'Alpha Tech sells that laptop to a local customer for ₹36,000 + 18% GST (9% CGST ₹3,240 + 9% SGST ₹3,240) via SBI Bank UPI.',
            breakdown: [
              'SBI Bank A/c Dr. ₹42,480',
              '    To Sales A/c ₹36,000',
              '    To Output CGST A/c ₹3,240',
              '    To Output SGST A/c ₹3,240'
            ],
            result: 'Output GST collected = ₹6,480. Net GST due to govt = ₹6,480 − ₹5,400 = ₹1,080 (which is 18% of your ₹6,000 profit margin!).'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh opened his shop’s monthly GST ledgers in Tally, using separate `Input CGST / SGST / IGST` and `Output CGST / SGST / IGST` ledgers (all grouped under `Duties & Taxes`) made his monthly GSTR-3B tax payment crystal clear: Output Credit Balance minus Input Debit Balance = exact cheque/challan amount payable to the government!',
          takeaway: 'Input GST = GST paid on buying (Asset / Dr) | Output GST = GST collected on selling (Liability / Cr).'
        },
        keyPoints: [
          'Input GST arises on taxable Purchases & Business Expenses (Debited).',
          'Output GST arises on taxable Sales & Services (Credited).',
          'In Tally Prime, ALL GST ledgers live under the Group "Duties & Taxes".',
          'Net GST Payable = Output GST Collected − Input GST Paid.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Pass GST Purchase & Sale Entries',
          prompt: 'Write the GST entries for Alpha Tech Computers (both local TN transactions at 18% = 9% + 9%):',
          questions: [
            { q: '1. Purchased SSDs on credit from Apex TN for ₹10,000 + 9% CGST + 9% SGST.', a: 'Purchases Dr ₹10,000, Input CGST Dr ₹900, Input SGST Dr ₹900 | To Apex TN ₹11,800.' },
            { q: '2. Sold those SSDs for Cash ₹14,000 + 9% CGST + 9% SGST.', a: 'Cash A/c Dr ₹16,520 | To Sales ₹14,000, To Output CGST ₹1,260, To Output SGST ₹1,260.' }
          ]
        },
        quiz: [
          { q: 'What is "Input GST"?', opts: ['GST collected from customers on sales', 'GST paid by the business on purchases of goods and business services', 'A penalty fine', 'Income tax on salary'], ans: 1, exp: 'Input GST is the tax paid inward on purchases/expenses that can be claimed as credit.' },
          { q: 'What is "Output GST"?', opts: ['GST collected by the business on sales/services payable to the government', 'GST paid to suppliers', 'Electricity bill tax', 'Bank loan interest'], ans: 0, exp: 'Output GST is tax charged to customers on outgoing sales invoices.' },
          { q: 'In a Purchase Journal Entry, Input CGST/SGST accounts are:', opts: ['Credited', 'Debited (Tax Credit Asset)', 'Ignored', 'Subtracted from Rent'], ans: 1, exp: 'Input GST represents an Asset/receivable credit, so it is Debited on purchases.' },
          { q: 'If Alpha Tech paid ₹4,500 Input GST on purchases and collected ₹6,000 Output GST on sales, how much net GST must it pay to the government?', opts: ['₹10,500', '₹6,000', '₹1,500 (₹6,000 Output − ₹4,500 Input)', '₹4,500'], ans: 2, exp: 'Net GST Payable = Output GST (₹6,000) minus Input GST (₹4,500) = ₹1,500.' },
          { q: 'Under which Primary Group in Tally Prime are all GST ledgers created?', opts: ['Indirect Expenses', 'Duties & Taxes', 'Sundry Debtors', 'Fixed Assets'], ans: 1, exp: 'Tally groups all Input and Output GST ledgers under "Duties & Taxes".' }
        ]
      },
      {
        id: 'bt_m11_l5',
        lessonNumber: 5,
        title: 'GSTIN',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'GSTIN (Goods and Services Tax Identification Number) is a unique 15-digit PAN-based identification number assigned to every GST-registered business in India.',
        explanation: [
          'Whenever you see a printed bill in an Indian electronics shop or supermarket, look near the shop name at the top: you will spot a 15-character code like **`33AAACA1234A1Z5`**! That is the shop’s **GSTIN**.',
          'Every single character in that 15-digit GSTIN carries real meaning! You can actually decode where ANY business is located and its PAN number just by reading its GSTIN:',
          '• **Digits 1–2**: **State Code** (e.g., `33` = Tamil Nadu, `29` = Karnataka, `27` = Maharashtra, `07` = Delhi)!\n• **Digits 3–12**: The business/owner’s **10-character PAN Card number**!\n• **Digit 13**: Entity number (1st registration in that state = `1`, 2nd branch = `2`).\n• **Digit 14**: Always **`Z`** by default.\n• **Digit 15**: **Check Code** (error-detection digit/letter).'
        ],
        visualWalkthrough: [
          { step: 'First 2 Digits', title: '33 → State Code (Tamil Nadu)', desc: 'Instantly tells you Intra-State vs Inter-State!' },
          { step: 'Middle 10 Chars', title: 'AAACA1234A → PAN Number', desc: 'Links GST directly to the owner/company’s Income Tax PAN.' },
          { step: 'Last 3 Chars', title: '1 Z 5 → Entity + Z + Checksum', desc: 'Verifies GSTIN format is genuine (no typos!).' }
        ],
        diagram: {
          title: 'Anatomy of a 15-Digit GSTIN: 33 AAACA1234A 1 Z 5',
          type: 'table',
          headers: ['Position', 'Sample Value', 'What It Represents'],
          rows: [
            ['Digits 1–2', '33', 'State Code (33 = Tamil Nadu, 29 = Karnataka, 27 = Maharashtra)'],
            ['Digits 3–12', 'AAACA1234A', '10-Character Income Tax PAN of the Business'],
            ['Digit 13', '1', 'Number of GST registrations held by this PAN in the state'],
            ['Digit 14', 'Z', 'Default alphabet "Z" reserved by GSTN'],
            ['Digit 15', '5', 'Security Check Digit (prevents fake/typo GSTINs)']
          ]
        },
        examples: [
          {
            title: 'Example 1: Decoding a Supplier’s GSTIN to Pick CGST vs IGST!',
            scenario: 'Alpha Tech Computers (`33...` Tamil Nadu) receives a purchase bill from a distributor whose GSTIN starts with `29ABCDE5678F1Z2`.',
            breakdown: [
              'Alpha Tech starts with `33` (Tamil Nadu).',
              'Supplier starts with `29` (Karnataka).',
              'Since `33 ≠ 29`, it is an INTER-STATE bill → Must carry IGST!'
            ],
            result: 'Reading just the first 2 digits of a GSTIN instantly tells you whether to charge CGST+SGST or IGST!'
          },
          {
            title: 'Example 2: B2B vs B2C Buyers',
            scenario: 'Student Arun buys a ₹35,000 laptop for college (no GSTIN). Vetri School buys 5 laptops (`33AABCV9988K1Z1`).',
            breakdown: [
              'Arun = B2C (Business to Consumer — unregistered buyer, no GSTIN needed).',
              'Vetri School = B2B (Business to Business — enter their GSTIN on the bill so they can claim Input Tax Credit!).'
            ],
            result: 'Entering the customer’s GSTIN in Tally puts the invoice into B2B GSTR-1 automatically!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'When Ramesh opens his Company F11 GST settings in Tally Prime and types `33AAACA1234A1Z5`, Tally immediately checks Digit 1–2 (`33` matches Tamil Nadu!) AND validates the 15-digit checksum! If Ramesh accidentally mistypes 14 digits or swaps two letters, Tally catches the bad GSTIN immediately before filing GSTR-1!',
          takeaway: 'GSTIN = 15 characters = [2 State Code] + [10 PAN] + [1 Entity] + [Z] + [1 Check].'
        },
        keyPoints: [
          'Every GSTIN is exactly 15 alphanumeric characters long.',
          'First 2 digits identify the Indian State (`33` Tamil Nadu, `29` Karnataka, `27` Maharashtra, `07` Delhi).',
          'Digits 3 to 12 hold the business’s exact 10-character PAN.',
          'Only GST-registered dealers charge GST and issue Tax Invoices with a valid GSTIN.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Decode These Two GSTINs',
          prompt: 'Look at GSTIN A: `33BBBBB1111C1Z9` and GSTIN B: `27CCCCC2222D1Z3`:',
          questions: [
            { q: '1. What is the PAN inside GSTIN A, and how many total characters must any GSTIN have?', a: 'PAN = BBBBB1111C (characters 3–12). Every valid GSTIN has 15 characters.' },
            { q: '2. If GSTIN A (`33` Tamil Nadu) bills GSTIN B (`27` Maharashtra), should they charge CGST+SGST or IGST?', a: 'IGST (since State Codes 33 and 27 are different!).' }
          ]
        },
        quiz: [
          { q: 'How many total characters are in a valid Indian GSTIN?', opts: ['10 characters', '12 characters', '15 alphanumeric characters', '18 characters'], ans: 2, exp: 'Every Indian GSTIN is strictly 15 alphanumeric characters long.' },
          { q: 'What do the FIRST TWO digits of a GSTIN (e.g., "33" for Tamil Nadu) indicate?', opts: ['Shop opening year', 'State Code', 'GST tax rate', 'Invoice serial number'], ans: 1, exp: 'Digits 1–2 represent the Indian State/UT census code (e.g., 33 = Tamil Nadu).' },
          { q: 'Which 10-character document is embedded inside digits 3 to 12 of a GSTIN?', opts: ['Aadhaar Number', 'PAN (Permanent Account Number)', 'Passport Number', 'Mobile Number'], ans: 1, exp: 'Digits 3–12 contain the taxpayer’s 10-character PAN.' },
          { q: 'Why do B2B business customers ask Alpha Tech to print their GSTIN on the sales invoice?', opts: ['For decoration', 'So they can claim Input Tax Credit (ITC) on their purchase', 'To avoid warranty', 'To double the bill'], ans: 1, exp: 'Only when the buyer’s GSTIN is printed and uploaded in GSTR-1 can they claim ITC.' },
          { q: 'Seller GSTIN begins with "33" and Buyer GSTIN begins with "33". What type of supply is this?', opts: ['Inter-State (IGST)', 'Intra-State (CGST + SGST)', 'Export only', 'Tax-free'], ans: 1, exp: 'Matching state codes mean Intra-State supply → CGST + SGST.' }
        ]
      },
      {
        id: 'bt_m11_l6',
        lessonNumber: 6,
        title: 'Tax Invoice',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'A Tax Invoice is the mandatory official GST billing document issued by a regular GST-registered seller listing seller/buyer details, GSTIN, invoice number, HSN/SAC codes, taxable value, CGST/SGST or IGST breakup, and final total.',
        explanation: [
          'Not every piece of paper handed at a counter is a valid GST **Tax Invoice**! Under GST law, regular registered dealers MUST issue a proper **Tax Invoice** containing mandatory fields so the transaction is legal and eligible for Input Tax Credit.',
          'Meanwhile, small unregistered shops or Composition Scheme dealers (who aren’t allowed to charge GST separately to customers) issue a **Bill of Supply** instead of a Tax Invoice!',
          'What MUST appear on Alpha Tech Computers’ Tax Invoice? (1) Title "TAX INVOICE", (2) Seller Name, Address & GSTIN, (3) Unique Consecutive Invoice Number & Date, (4) Customer Name, State & GSTIN (for B2B), (5) Item Description + HSN/SAC Code + Qty + Rate, (6) Taxable Value, (7) Separate CGST/SGST or IGST %, and (8) Grand Total + Signature/QR!'
        ],
        visualWalkthrough: [
          { step: 'Header', title: '"TAX INVOICE" + Shop GSTIN + Inv #', desc: 'Unique sequential invoice number (max 16 chars) + Date.' },
          { step: 'Line Items', title: 'Item + HSN/SAC + Qty + Taxable Value', desc: 'Shows base price BEFORE tax clearly.' },
          { step: 'Tax Breakup', title: 'CGST 9% + SGST 9% (or IGST 18%)', desc: 'Plus Grand Total in figures & words + Authorized Signatory.' }
        ],
        diagram: {
          title: 'Sample GST Tax Invoice — Alpha Tech Computers',
          type: 'table',
          headers: ['Sl | Item (HSN Code)', 'Qty × Rate', 'Taxable Val', 'CGST (9%)', 'SGST (9%)', 'Line Total'],
          rows: [
            ['1. Lenovo Laptop (HSN 8471)', '1 × ₹35,000', '₹35,000', '₹3,150', '₹3,150', '₹41,300'],
            ['2. Laptop Service (SAC 9987)', '1 × ₹1,000', '₹1,000', '₹90', '₹90', '₹1,180'],
            ['TAX INVOICE TOTALS', 'Inv #AT/26-27/014', '₹36,000', '₹3,240', '₹3,240', '₹42,480']
          ]
        },
        examples: [
          {
            title: 'Example 1: Tax Invoice vs Bill of Supply',
            scenario: 'Compare Alpha Tech Computers (Regular GST Dealer charging 18% GST) vs a small Composition Bookstore selling exempt school textbooks.',
            breakdown: [
              'Alpha Tech Computers → Issues TAX INVOICE (shows CGST/SGST breakup; buyer can claim ITC!).',
              'Composition / Exempt Seller → Issues BILL OF SUPPLY (cannot collect GST separately!).'
            ],
            result: 'Never confuse Tax Invoice with Bill of Supply—only a Tax Invoice passes on Input Tax Credit!'
          },
          {
            title: 'Example 2: Triplicate Rule for Goods vs Duplicate for Services',
            scenario: 'How many copies of a paper Tax Invoice are prepared under GST rules?',
            breakdown: [
              'For Supply of GOODS: 3 Copies — Original for Recipient (Buyer), Duplicate for Transporter, Triplicate for Supplier!',
              'For Supply of SERVICES: 2 Copies — Original for Recipient, Duplicate for Supplier (no transporter needed!).'
            ],
            result: 'Tally Prime lets you choose Original / Duplicate / Triplicate print titles right in Print Config!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'One day a business customer asks for a "Kacha estimate slip without tax" instead of a Tax Invoice to save 18%. Ramesh politely refuses and explains: printing an official Tally Tax Invoice protects BOTH sides—Alpha Tech stays 100% GST compliant, AND the business buyer actually recovers the 18% GST back as Input Tax Credit anyway!',
          takeaway: 'A valid Tax Invoice protects both seller compliance and buyer Input Tax Credit (ITC) rights.'
        },
        keyPoints: [
          'Tax Invoice is issued by Regular GST dealers for taxable goods/services.',
          'Bill of Supply is issued for exempt goods or by Composition dealers (no GST charged).',
          'Mandatory fields: Tax Invoice title, GSTIN, Sequential Inv No., Date, HSN/SAC, Taxable Value, Separate GST breakup.',
          'Goods invoices follow Triplicate (Buyer, Transporter, Seller); Service invoices follow Duplicate.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Spot Missing Tax Invoice Requirements',
          prompt: 'Check these 2 practical questions:',
          questions: [
            { q: '1. A registered supplier sends you a slip reading "Rough Estimate — ₹50,000 (Inclusive)" without their GSTIN or tax breakup. Can you claim ITC on it?', a: 'NO — You can ONLY claim ITC against a valid Tax Invoice showing supplier GSTIN, invoice number, HSN, and separate GST amount!' },
            { q: '2. For selling physical computers with delivery transport, how many invoice copies apply?', a: 'Three (Triplicate): Original for Buyer, Duplicate for Transporter, Triplicate for Seller.' }
          ]
        },
        quiz: [
          { q: 'When a Regular GST-registered dealer sells taxable laptops, which billing document MUST they issue?', opts: ['Bill of Supply', 'Tax Invoice', 'Proforma Slip only', 'Salary Slip'], ans: 1, exp: 'Taxable supplies by regular registered dealers require a formal GST Tax Invoice.' },
          { q: 'Which document is issued instead of a Tax Invoice when selling tax-exempt goods or by a Composition dealer?', opts: ['Debit Note', 'Bill of Supply', 'Cheque', 'Passport'], ans: 1, exp: 'Exempt supplies and Composition dealers issue a Bill of Supply (without charging separate GST).' },
          { q: 'For the sale of physical GOODS, what are the 3 standard copies of a Tax Invoice?', opts: ['Original for Buyer, Duplicate for Transporter, Triplicate for Seller', 'All 3 for Bank', 'Only 1 copy exists', 'Buyer, Landlord, Bank'], ans: 0, exp: 'GST rules specify Triplicate copies for goods (Buyer, Transporter, Supplier) and Duplicate for services.' },
          { q: 'Can a B2B buyer claim Input Tax Credit using a rough estimate slip that lacks GSTIN and tax breakup?', opts: ['Yes, always', 'No — a valid Tax Invoice containing GSTIN, Inv #, HSN/SAC & tax breakup is legally mandatory', 'Only on Sundays', 'Yes, with a phone call'], ans: 1, exp: 'ITC is strictly denied unless supported by a valid GST Tax Invoice.' },
          { q: 'In a Tax Invoice, what is "Taxable Value"?', opts: ['The grand total including GST', 'The net base value of goods/services AFTER trade discount and BEFORE adding GST', 'Only the tax amount', 'Shop rent'], ans: 1, exp: 'GST percentage is multiplied onto the Taxable Value to calculate CGST/SGST/IGST.' }
        ]
      },
      {
        id: 'bt_m11_l7',
        lessonNumber: 7,
        title: 'GST Rates',
        duration: '6 min • Reading, Visual & 5-Q Quiz',
        definition: 'India’s GST structure organizes goods and services into standard rate slabs—0% (Exempt/Essential), 5%, 12%, 18%, and 28% (plus 3% special rate for gold/jewelry)—so items of daily need cost less while electronics and luxuries follow higher slabs.',
        explanation: [
          'Not every product has the same GST percentage! The GST Council groups every good and service into clean slabs based on HSN/SAC codes:',
          '• **0% (Exempt)**: Fresh milk, vegetables, unpackaged grains, printed books, healthcare/school tuition.\n• **5% Slab**: Daily household essentials, packaged basics, economy train/bus transport, small solar equipment.\n• **12% Slab**: Processed foods, certain medical tools, some mobile/computer accessories or bags (check current HSN schedule!).\n• **18% Slab (THE MOST COMMON TECH SLAB!)**: Almost all **Laptops, Desktops, Monitors, Printers, SSDs, Keyboards, Software Licenses, & Computer Repair Services** carry **18% GST** (9% CGST + 9% SGST)!\n• **28% Slab**: Luxury goods, cars, AC units, large high-end TVs (>32 inches), tobacco/aerated drinks.',
          'Pro Tip: Always check the exact HSN code inside Tally / GST Portal because some items (like 19" vs 32"+ monitors or UPS units) can sit in 18% vs 28%!'
        ],
        visualWalkthrough: [
          { step: '0% Exempt', title: 'Fresh Food, Books & Education', desc: 'Zero GST charged on basic necessities.' },
          { step: '5% & 12%', title: 'Essential Goods & Mid-Slabs', desc: 'Lower tax on everyday essentials and certain bags/components.' },
          { step: '18% Tech Hub!', title: 'Laptops, PCs, Software & Repairs', desc: 'Alpha Tech’s #1 most used rate: 9% CGST + 9% SGST (or 18% IGST).' },
          { step: '28% Luxury', title: 'Air Conditioners, Cars, High-End Luxury', desc: 'Shop Split AC bought at 28% GST!' }
        ],
        diagram: {
          title: 'India GST Rate Slabs & Alpha Tech Computers Examples',
          type: 'table',
          headers: ['GST Slab', 'CGST + SGST Split', 'Typical Items / Examples'],
          rows: [
            ['0% (Exempt)', '0% + 0%', 'Printed books, fresh food, education tuition'],
            ['5%', '2.5% + 2.5%', 'Essential packed grains, tea/coffee, economy transport'],
            ['12%', '6% + 6%', 'Processed food, specified components/medical gear'],
            ['18% (Main IT)', '9% + 9%', 'Laptops, Desktops, Keyboards, SSDs, Printers, Software, PC Repairs'],
            ['28%', '14% + 14%', 'Air Conditioners (AC), Luxury Cars, Dishwashers, >32" Monitors/TVs']
          ]
        },
        examples: [
          {
            title: 'Example 1: Multi-Rate Invoice Calculation!',
            scenario: 'Suppose in one invoice Alpha Tech buys a Laptop (₹30,000 @ 18% GST) AND a Shop Split AC (₹35,000 @ 28% GST).',
            breakdown: [
              'Laptop GST (18% of ₹30,000) = ₹5,400 (₹2,700 CGST + ₹2,700 SGST)',
              'Split AC GST (28% of ₹35,000) = ₹9,800 (₹4,900 CGST + ₹4,900 SGST)',
              'Total GST on Bill = ₹5,400 + ₹9,800 = ₹15,200!'
            ],
            result: 'In Tally Prime, setting different GST rates at the Stock Item / HSN level calculates multi-slab bills automatically!'
          },
          {
            title: 'Example 2: Reverse-Calculating Base Value From an "Inclusive of GST" Price!',
            scenario: 'Walk-in buyer asks: "Give me a rounded ₹1,180 bill inclusive of 18% GST for laptop servicing!" What is your base Service Income and what is the GST?',
            breakdown: [
              'Formula: Base Taxable Value = Total Price ÷ (1 + GST%/100)',
              'Base Service Value = ₹1,180 ÷ 1.18 = ₹1,000!',
              'GST (18%) = ₹1,180 − ₹1,000 = ₹180 (₹90 CGST + ₹90 SGST)!'
            ],
            result: 'Never calculate 18% OF ₹1,180—always divide by 1.18 when tax is already included!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Almost 90% of Alpha Tech Computers’ sales—Laptops (HSN 8471), Printers (HSN 8443), Keyboards/Mice, RAM/SSDs, and Computer Repairs (SAC 9987)—fall squarely in the **18% GST slab**! Meanwhile, when Ramesh bought his shop’s Split AC, the invoice carried **28% GST**. Knowing GST slabs ensures every stock item in Tally gets the right HSN and rate!',
          takeaway: 'Most IT hardware & repair services fall at 18% GST (9% + 9%), while ACs/luxury electronics attract 28%.'
        },
        keyPoints: [
          'Core GST Slabs in India: 0%, 5%, 12%, 18%, 28% (plus 3% for gold/precious metals).',
          'Laptops, computers, peripherals, software, and repair services generally sit in the 18% slab.',
          'Each slab splits equally for Intra-State (e.g., 18% = 9% CGST + 9% SGST; 28% = 14% + 14%).',
          'To extract base value from an 18% tax-inclusive MRP, divide by 1.18 (NOT multiply by 0.82!).'
        ],
        practiceExercise: {
          title: 'Practice Activity: GST Slab Calculations',
          prompt: 'Solve both quick math checks:',
          questions: [
            { q: '1. Base Price of 1 Gaming Monitor = ₹20,000 (18% GST) locally in TN. Compute CGST, SGST & Total.', a: 'CGST 9% = ₹1,800 | SGST 9% = ₹1,800 | Total Invoice = ₹23,600.' },
            { q: '2. A customer pays ₹2,360 TOTAL (inclusive of 18% GST) for a wireless router. What is Base Price and GST amount?', a: 'Base Price = ₹2,360 ÷ 1.18 = ₹2,000! GST = ₹360 (₹180 CGST + ₹180 SGST).' }
          ]
        },
        quiz: [
          { q: 'Which GST slab applies to most computers, laptops, peripherals, and IT repair services in India?', opts: ['0%', '5%', '18% (9% CGST + 9% SGST)', '28%'], ans: 2, exp: 'IT hardware (HSN 8471) and IT repair/software services primarily sit in the 18% GST slab.' },
          { q: 'What are the standard primary GST rate slabs for general goods & services in India?', opts: ['1%, 2%, 3%, 4%', '0%, 5%, 12%, 18%, 28%', '10%, 20%, 30%, 40%', 'Only 15%'], ans: 1, exp: 'India uses 0%, 5%, 12%, 18%, and 28% as its main rate slabs.' },
          { q: 'For an Intra-State supply in the 28% slab (like a shop Air Conditioner), how does the rate split?', opts: ['28% CGST only', '14% CGST + 14% SGST', '18% CGST + 10% SGST', '28% IGST'], ans: 1, exp: 'Every Intra-State slab splits 50/50 between CGST (14%) and SGST (14%).' },
          { q: 'A customer pays ₹5,900 TOTAL (inclusive of 18% GST). How do you find the pre-tax Base Value correctly?', opts: ['Multiply ₹5,900 × 0.82', 'Divide ₹5,900 ÷ 1.18 (= ₹5,000 base + ₹900 GST)', 'Subtract ₹1,800', 'Divide by 2'], ans: 1, exp: 'Since Total = Base × 1.18, Base = Total ÷ 1.18 = ₹5,000.' },
          { q: 'Can one single GST Tax Invoice contain items from BOTH 12% and 18% GST slabs?', opts: ['No, two shops needed', 'Yes — each item’s HSN/rate calculates separately on the same invoice (Tally handles this automatically)', 'Only for exports', 'Never'], ans: 1, exp: 'GST invoices compute tax line-by-line or slab-by-slab based on each item’s HSN rate.' }
        ]
      },
      {
        id: 'bt_m11_l8',
        lessonNumber: 8,
        title: 'Input Tax Credit (ITC)',
        duration: '8 min • Reading, Visual & 5-Q Quiz',
        definition: 'Input Tax Credit (ITC) is the mechanism allowing a GST-registered business to subtract the GST it already paid on business purchases/expenses (Input GST) from the GST it collected on customer sales (Output GST), paying ONLY the net difference to the government!',
        explanation: [
          'Congratulations on reaching the final lesson before starting Tally Prime! **Input Tax Credit (ITC)** is the beating heart of GST—it’s the entire reason "GST removes Tax-on-Tax"!',
          'Look at the golden formula:\n**Net GST Payable to Government = Output GST Collected − Eligible Input GST Paid (ITC)**!',
          'Think of it like this: When Alpha Tech buys a laptop from a distributor, Alpha Tech pays ₹5,400 Input GST. When Alpha Tech sells that laptop to a customer, Alpha Tech collects ₹6,480 Output GST. Should Ramesh pay ₹6,480 AGAIN to the government? **NO!** The government ALREADY received ₹5,400 from his distributor! So Ramesh claims ₹5,400 ITC and transfers ONLY the **₹1,080 net difference** (`₹6,480 − ₹5,400`) on the GST portal!',
          'When Is ITC **ALLOWED**? Must be used for business, have a valid **Tax Invoice**, goods/services actually received, supplier filed their **GSTR-1** (shows in your GSTR-2B), and you filed **GSTR-3B**. Personal items (like buying a family TV or personal restaurant food) get ZERO ITC!'
        ],
        visualWalkthrough: [
          { step: '1. Output Collected', title: 'Customer Sales GST: ₹6,480', desc: 'Owed to Government (Liability).' },
          { step: '2. Minus Input Paid (ITC)', title: 'Less Wholesale Purchase GST: −₹5,400', desc: 'Already paid to supplier (Asset Credit claimed!).' },
          { step: '3. Net Payable Paid', title: 'Pay ONLY ₹1,080 Cash to Portal!', desc: '6,480 − 5,400 = ₹1,080! You only pay tax on YOUR value added (profit)!' }
        ],
        diagram: {
          title: 'How Input Tax Credit (ITC) Works Step-by-Step',
          type: 'flow',
          steps: [
            { label: 'Bought Laptop (₹30,000)', sub: 'Paid Input GST = ₹5,400 (ITC)', color: '#2563eb' },
            { label: 'Sold Laptop (₹36,000)', sub: 'Collected Output GST = ₹6,480', color: '#059669' },
            { label: 'ITC Set-Off Entry', sub: 'Output ₹6,480 − Input ₹5,400', color: '#7c3aed' },
            { label: 'Net Tax Paid to Govt', sub: 'Only ₹1,080 Paid via PMT-06! ✅', color: '#d97706' }
          ]
        },
        examples: [
          {
            title: 'Example 1: Computing Monthly Net GST Payable Using ITC',
            scenario: 'In July, Alpha Tech Computers has: Output CGST = ₹9,000, Output SGST = ₹9,000. Eligible Input CGST (from stock + internet bills) = ₹6,500, Input SGST = ₹6,500.',
            breakdown: [
              'Net CGST Payable = ₹9,000 − ₹6,500 = ₹2,500',
              'Net SGST Payable = ₹9,000 − ₹6,500 = ₹2,500',
              'Total Cash Paid via GST Challan = ₹5,000 (instead of ₹18,000!)'
            ],
            result: 'Alpha Tech legally saved ₹13,000 cash outflow thanks to proper ITC records!'
          },
          {
            title: 'Example 2: What If Input GST > Output GST in a Heavy Buying Month?',
            scenario: 'In October (Diwali stocking), Alpha Tech buys ₹5,00,000 stock (Input GST ₹90,000) and sells ₹3,00,000 so far (Output GST ₹54,000).',
            breakdown: [
              'Output GST (₹54,000) is fully wiped out by Input GST → Cash GST Payable = ₹0!',
              'Unclaimed Excess ITC = ₹90,000 − ₹54,000 = ₹36,000 carried forward in Electronic Credit Ledger for November!'
            ],
            result: 'Nothing is wasted—excess ITC automatically rolls forward to reduce next month’s tax!'
          }
        ],
        businessScenario: {
          shopName: 'Alpha Tech Computers (Computer Sales & Service Shop)',
          story: 'Ramesh also discovers **Blocked Credit (Section 17(5))**: while he CAN claim ITC on laptops, server racks, shop rent GST, and business internet, he CANNOT claim ITC on personal groceries, restaurant lunches for staff, or a personal scooter—even if he shares the shop GSTIN! Knowing both ITC math and eligible rules makes him 100% ready to enter Tally Prime Day 1!',
          takeaway: 'ITC = Output GST minus Eligible Input GST. You are now 100% ready to launch Tally Prime Practical Modules!'
        },
        keyPoints: [
          'Net GST Payable = Output GST Collected − Input Tax Credit (ITC) Available.',
          '4 Conditions for ITC: Valid Tax Invoice, Goods/Services Received, Supplier Paid & Filed Return (GSTR-2B match), Used for Business.',
          'IGST Credit can first offset IGST, then CGST/SGST (note: CGST credit CANNOT pay SGST, and SGST credit CANNOT pay CGST!).',
          'Excess ITC carries forward automatically to future months in the Electronic Credit Ledger.'
        ],
        practiceExercise: {
          title: 'Practice Activity: Final GST ITC Challenge!',
          prompt: 'Solve Alpha Tech Computers’ monthly GST settlement:',
          questions: [
            { q: '1. Output CGST ₹12,600 & Output SGST ₹12,600. Input CGST ₹9,000 & Input SGST ₹9,000. How much cash must Ramesh pay for CGST and SGST?', a: 'CGST Payable = 12,600 − 9,000 = ₹3,600 | SGST Payable = 12,600 − 9,000 = ₹3,600 → Total Cash Payable = ₹7,200!' },
            { q: '2. Can Input CGST credit be used to pay Output SGST liability?', a: 'NO — CGST credit can pay CGST (or IGST), and SGST credit can pay SGST (or IGST), NEVER CGST against SGST!' }
          ]
        },
        quiz: [
          { q: 'What is "Input Tax Credit (ITC)" in simple words?', opts: ['A penalty from the GST officer', 'Subtracting GST already paid on business purchases from GST collected on customer sales before paying the government', 'A bank loan from SBI', 'A type of customer discount'], ans: 1, exp: 'ITC lets registered businesses deduct Input GST paid on purchases from Output GST collected on sales.' },
          { q: 'Alpha Tech collected ₹18,000 Output GST and has ₹14,500 eligible Input GST. What is Net GST payable in cash?', opts: ['₹32,500', '₹18,000', '₹3,500', '₹14,500'], ans: 2, exp: 'Net Payable = ₹18,000 Output − ₹14,500 Input = ₹3,500.' },
          { q: 'What happens if Input GST (₹25,000) is HIGHER than Output GST (₹16,000) in a month?', opts: ['The ₹9,000 excess disappears forever', 'You pay ₹0 cash this month, and ₹9,000 excess ITC carries forward to next month', 'Government pays penalty', 'Both add to Sales'], ans: 1, exp: 'Unused ITC stays in your Electronic Credit Ledger to offset next month’s Output GST.' },
          { q: 'Which condition is MANDATORY to legally claim Input Tax Credit?', opts: ['You must hold a valid Tax Invoice and goods/services must be received for business use (reflected in supplier’s return)', 'Must pay only in physical coins', 'Must buy from another country', 'No invoice is required'], ans: 0, exp: 'Valid Tax Invoice, receipt of goods/services, business purpose, and GSTR-2B reflection are core ITC rules.' },
          { q: 'Under GST cross-utilization rules, which credit adjustment is strictly NOT allowed?', opts: ['Using Input CGST to pay Output CGST', 'Using Input SGST to pay Output SGST', 'Using Input CGST credit to pay Output SGST (and vice versa)', 'Using Input IGST to pay Output IGST'], ans: 2, exp: 'Central tax (CGST) credit and State tax (SGST) credit can NEVER be cross-utilized against each other!' }
        ]
      }
    ]
  }
];
