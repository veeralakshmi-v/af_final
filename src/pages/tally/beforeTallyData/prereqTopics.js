// One-Day Prerequisite Curriculum: "Before Tally – Accounting Fundamentals"
// Bilingual English + Tamil Meanings (தமிழ் பொருள்) across all 11 core "What is What" topics
// Continuous shop example: Alpha Fly Computer Education (Computer Sales & Service Shop in Tamil Nadu, India)

export const PREREQ_TOPICS = [
  {
    id: 'bt_t1',
    topicNumber: 1,
    title: 'Introduction to Accounting',
    tamilTitle: 'கணக்கியல் அறிமுகம்',
    readTime: '5 min • What is What',
    oneLineSummary: 'Accounting is simply writing down, sorting, and totaling daily money events so a shop owner always knows their real Profit, Cash, and Pending Dues.',
    keyTermsTamil: [
      { english: 'Accounting', tamil: 'கணக்கியல் (Kanakkiyal)', simpleMeaning: 'Recording & summarizing business money events to find profit/loss' },
      { english: 'Accounts', tamil: 'கணக்குகள் (Kanakkugal)', simpleMeaning: 'Individual money records for Cash, Bank, Customer, Rent, etc.' },
      { english: 'Bookkeeping', tamil: 'ஏடுகள் பராமரிப்பு / கணக்கேடு பதிவு', simpleMeaning: 'Daily writing down of every bill, sale, and cash payment' },
      { english: 'Business Transaction', tamil: 'வணிகப் பரிவர்த்தனை (Parivarthanai)', simpleMeaning: 'Any exchange of goods, services, or money measurable in ₹' },
      { english: 'Cash Transaction', tamil: 'ரொக்கப் பரிவர்த்தனை', simpleMeaning: 'Money paid or received immediately (Cash / UPI / Card)' },
      { english: 'Credit Transaction', tamil: 'கடன் பரிவர்த்தனை', simpleMeaning: 'Goods or service given today, payment promised on a later date' }
    ],
    whatIsWhat: [
      {
        term: 'What is Accounting?',
        tamilTerm: 'கணக்கியல் (Kanakkiyal)',
        meaning: 'The "Language of Business" — recording, classifying, and summarizing daily ₹ transactions into Profit & Balance reports.',
        tamilMeaning: 'வியாபாரத்தின் தினசரி பண வரவு மற்றும் செலவுகளை ஒழுங்காகப் பதிவு செய்து, லாபம் அல்லது நஷ்டத்தைக் கணக்கிடும் முறை.',
        example: 'Total Sales ₹2,20,000 − Total Expenses ₹1,65,000 = ₹55,000 Net Profit.'
      },
      {
        term: 'Why Do Businesses Need It?',
        tamilTerm: 'கணக்கியலின் அவசியம்',
        meaning: 'Human memory fails with credit bills and GST. Accounting tracks exact profit, prevents forgotten customer dues, and helps get bank loans.',
        tamilMeaning: 'யார் எவ்வளவு பணம் தர வேண்டும், எவ்வளவு லாபம் வந்தது என்பதை மறக்காமல் துல்லியமாகத் தெரிந்துகொள்ள உதவுகிறது.',
        example: 'Seeing that Vetri School still owes ₹18,000 for 2 monitors.'
      },
      {
        term: 'What is a Business Transaction?',
        tamilTerm: 'வணிகப் பரிவர்த்தனை (Business Transaction)',
        meaning: 'Any exchange of goods, services, or money measurable in ₹ that changes business finances (either immediate Cash/UPI or future Credit).',
        tamilMeaning: 'பண மதிப்புடைய பொருள் அல்லது சேவை இரண்டு நபர்களுக்கு இடையே பரிமாற்றம் செய்யப்படுவது.',
        example: 'Paid ₹1,200 GPay for repair = Transaction ✅ | Customer only asks laptop price and leaves = NOT a Transaction ❌.'
      },
      {
        term: 'Importance of Accounting',
        tamilTerm: 'கணக்கியலின் முக்கியத்துவம்',
        meaning: 'Helps compare profitable products, cut wasteful costs, serve as legal proof in disputes, and file GST returns error-free.',
        tamilMeaning: 'சரியான வியாபார முடிவுகள் எடுக்கவும், தேவையற்ற செலவுகளைக் குறைக்கவும், GST வரி சரியாகக் கட்டவும் உதவுகிறது.',
        example: 'Discovering courier fees cost ₹7,500/month and adjusting delivery rules.'
      },
      {
        term: 'Bookkeeping vs Accounting',
        tamilTerm: 'கணக்கேடு பராமரிப்பு (Bookkeeping) vs கணக்கியல் (Accounting)',
        meaning: 'Bookkeeping = Daily entry of bills & receipts (Stage 1). Accounting = Preparing P&L, Balance Sheet, GST & financial decisions (Stage 2).',
        tamilMeaning: 'Bookkeeping என்பது தினசரி பில்களைப் பதிவது மட்டும்; Accounting என்பது அவற்றைத் தொகுத்து லாப-நஷ்ட அறிக்கை தயாரிப்பது.',
        example: 'Clerk entering 20 daily Tally bills = Bookkeeping; CA preparing yearly P&L = Accounting.'
      }
    ],
    diagram: {
      title: 'Topic 1 At a Glance: Bookkeeping vs Accounting',
      type: 'comparison',
      leftTitle: '📓 Bookkeeping (கணக்கேடு பதிவு — Daily Entry)',
      leftItems: ['Records daily bills & cash receipts', 'Done every day by billing clerk', 'Outputs Journal & Ledger records'],
      rightTitle: '📊 Accounting (கணக்கியல் — Analysis & Reports)',
      rightItems: ['Summarizes records into P&L & Balance Sheet', 'Shows Profit/Loss & GST tax payable', 'Guides owner decisions & bank loans']
    },
    shopStory: 'At Alpha Fly Computer Education (Ramesh’s computer shop in Tamil Nadu), ₹42,000 cash in the drawer felt great—until a supplier asked for ₹60,000 owed on credit! Accounting tracks BOTH cash in hand and pending dues so you never mistake cash for profit.',
    quickPractice: [
      { q: '1. A student asks the price of an SSD (₹2,800) and walks out without buying. Should you record it?', a: 'No — price inquiries do not exchange money or goods, so they are NOT business transactions.' },
      { q: '2. Entering 15 daily mouse & keyboard bills into Tally is Bookkeeping or Accounting?', a: 'Bookkeeping (Stage 1 daily recording — ஏடு பராமரிப்பு).' }
    ],
    quiz: [
      { q: 'Which of the following is NOT recorded in accounting?', opts: ['Paying ₹10,000 shop rent', 'Selling a ₹35,000 laptop', 'An employee working with a polite smile (no ₹ value)', 'Paying ₹1,500 EB bill'], ans: 2, exp: 'Only events measurable in money (₹) enter accounting books.' },
      { q: 'What is the main difference between Bookkeeping and Accounting?', opts: ['Bookkeeping prepares Tax audits', 'Bookkeeping is daily transaction recording; Accounting summarizes and prepares P&L & Balance Sheet', 'They are opposite languages', 'Bookkeeping ignores cash'], ans: 1, exp: 'Bookkeeping is daily data recording; Accounting analyzes and produces financial statements.' },
      { q: 'Selling a printer for ₹14,000 where the school promises to pay next week is called:', opts: ['Not a transaction', 'A Credit Transaction (கடன் பரிவர்த்தனை — recorded today!)', 'Personal hobby', 'Loss'], ans: 1, exp: 'Credit transactions create a right to receive money later and are recorded on the invoice date.' },
      { q: 'Which benefit explains why banks ask for Accounting reports before approving a ₹5,00,000 loan?', opts: ['To check shop wallpaper', 'To verify business Profit, Revenue, and Repayment capacity', 'To count shop chairs', 'To advertise phones'], ans: 1, exp: 'Financial reports give banks reliable proof of business stability.' },
      { q: 'If Alpha Fly Computer Education earns ₹1,50,000 and spends ₹1,10,000, what is its Profit (லாபம்)?', opts: ['₹2,60,000', '₹40,000', '₹1,10,000', '₹1,50,000'], ans: 1, exp: 'Profit = Total Income (₹1,50,000) minus Total Expenses (₹1,10,000) = ₹40,000.' }
    ]
  },
  {
    id: 'bt_t2',
    topicNumber: 2,
    title: 'Basic Accounting Concepts',
    tamilTitle: 'அடிப்படைக் கணக்கியல் கருத்துக்கள்',
    readTime: '6 min • What is What',
    oneLineSummary: 'Every number in Tally belongs to one of 5 core buckets—Assets, Liabilities, Capital, Revenue, or Expenses—connected by Assets = Liabilities + Capital.',
    keyTermsTamil: [
      { english: 'Assets', tamil: 'சொத்துக்கள் (Sothukkal)', simpleMeaning: 'Valuable things owned by the shop (Cash, Bank, Stock, Furniture)' },
      { english: 'Fixed Assets / Current Assets', tamil: 'நிலையான சொத்துக்கள் / நடப்புச் சொத்துக்கள்', simpleMeaning: 'Long-term shop equipment vs short-term cash, stock & debtors' },
      { english: 'Liabilities', tamil: 'பொறுப்புகள் / கடன்கள் (Poruppugal)', simpleMeaning: 'Money owed by the business to outsiders (Bank loan, Suppliers)' },
      { english: 'Capital', tamil: 'முதல் / மூலதனம் (Muthal)', simpleMeaning: 'Owner’s own money/assets invested into starting & running the shop' },
      { english: 'Drawings', tamil: 'எடுப்புகள் (Eduppugal)', simpleMeaning: 'Cash or goods withdrawn by the owner for personal/home use' },
      { english: 'Revenue / Income', tamil: 'வருமானம் / வரவு (Varumanam)', simpleMeaning: 'Earnings from sales, repair fees, commission, or bank interest' },
      { english: 'Expenses', tamil: 'செலவுகள் (Selavugal)', simpleMeaning: 'Running costs paid to operate (Purchases, Rent, Salary, EB)' },
      { english: 'Profit & Loss', tamil: 'லாபம் மற்றும் நஷ்டம் (Laabam & Nashtam)', simpleMeaning: 'Surplus when Revenue > Expenses (Profit), or deficit (Loss)' },
      { english: 'Accounting Equation', tamil: 'கணக்கியல் சமன்பாடு (Samanpaadu)', simpleMeaning: 'Always balanced formula: Assets = Liabilities + Capital' }
    ],
    whatIsWhat: [
      {
        term: 'What are Assets?',
        tamilTerm: 'சொத்துக்கள் (Assets)',
        meaning: 'Things the business OWNS (Fixed Assets kept long-term like Shop Furniture, Billing PC; Current Assets used short-term like Cash, Bank, Stock, Debtors).',
        tamilMeaning: 'வியாபாரத்திற்குச் சொந்தமான மதிப்புமிக்க பொருட்கள் மற்றும் பணம் (ரொக்கம், வங்கி இருப்பு, சரக்கு, மேசை-நாற்காலி).',
        example: '₹40,000 Billing Desk (Fixed Asset) | ₹2,00,000 Laptops for sale & ₹50,000 Cash (Current Assets).'
      },
      {
        term: 'What are Liabilities?',
        tamilTerm: 'பொறுப்புகள் / கடன்கள் (Liabilities)',
        meaning: 'Money the business OWES to outsiders (Long-Term Loans + Current Liabilities due within 1 year like Suppliers/Creditors, GST Payable).',
        tamilMeaning: 'கடை வெளியாட்களுக்கு (வங்கி, சப்ளையர்கள், அரசு GST) திருப்பித் தர வேண்டிய கடன் மற்றும் பாக்கித் தொகைகள்.',
        example: '₹2,00,000 SBI Bank Loan | ₹45,000 owed to Redington Suppliers.'
      },
      {
        term: 'What is Capital?',
        tamilTerm: 'முதல் / மூலதனம் (Capital)',
        meaning: 'Owner’s own money/assets invested into the business. (Personal withdrawals taken home by owner are called "Drawings" / எடுப்புகள் and reduce Capital!).',
        tamilMeaning: 'உரிமையாளர் வியாபாரத்தைத் தொடங்கவும் நடத்தவும் உள்ளே போட்ட சொந்தப் பணம் மற்றும் சொத்துக்கள்.',
        example: 'Ramesh starts shop with ₹5,00,000 cash → Capital = ₹5,00,000.'
      },
      {
        term: 'What is Revenue / Income?',
        tamilTerm: 'வருமானம் (Revenue / Income)',
        meaning: 'Gross money earned from selling goods or servicing laptops (plus interest/commission). Note: Loans & Owner Capital are NOT Revenue!',
        tamilMeaning: 'பொருட்கள் விற்பனை மற்றும் சேவைகள் மூலம் கடைக்குக் கிடைக்கும் மொத்த சம்பாத்தியம்.',
        example: 'Laptop Sales ₹1,80,000 + Repair Fees ₹30,000 = ₹2,10,000 Revenue.'
      },
      {
        term: 'What are Expenses?',
        tamilTerm: 'செலவுகள் (Expenses)',
        meaning: 'Day-to-day running costs spent to earn revenue (Direct Costs like Stock Purchases & Freight; Indirect Costs like Rent, Salary, Electricity).',
        tamilMeaning: 'வருமானம் ஈட்டவும் கடையை நடத்தவும் தினமும்/மாதமும் செய்யும் செலவுகள் (வாடகை, சம்பளம், மின்சாரக் கட்டணம்).',
        example: 'Shop Rent ₹15,000/month + Staff Salary ₹20,000/month.'
      },
      {
        term: 'What is Profit and Loss?',
        tamilTerm: 'லாபம் மற்றும் நஷ்டம் (Profit & Loss)',
        meaning: 'Gross Profit = Sales − Direct Purchase Cost. Net Profit = Total Revenue − ALL Expenses (if Expenses > Revenue, it’s a Net Loss).',
        tamilMeaning: 'வருமானம் செலவை விட அதிகமாக இருந்தால் லாபம் (Profit); செலவு அதிகமாக இருந்தால் நஷ்டம் (Loss).',
        example: 'Revenue ₹2,10,000 − Total Costs ₹1,65,000 = ₹45,000 Net Profit.'
      },
      {
        term: 'What is the Accounting Equation?',
        tamilTerm: 'கணக்கியல் சமன்பாடு (Accounting Equation)',
        meaning: 'The golden balance rule: Assets = Liabilities + Capital. Everything the shop owns equals money owed to outsiders + owner’s stake!',
        tamilMeaning: 'சொத்துக்கள் = பொறுப்புகள் + முதல். கடையின் மொத்த சொத்து மதிப்பு எப்போதும் கடன் மற்றும் முதலின் கூட்டுத்தொகைக்குச் சமம்.',
        example: 'Assets ₹6,00,000 = Supplier Creditor ₹1,00,000 + Owner Capital ₹5,00,000.'
      }
    ],
    diagram: {
      title: 'The Golden Accounting Equation (கணக்கியல் சமன்பாடு)',
      type: 'equation',
      left: { label: 'ASSETS / சொத்துக்கள்', items: ['Cash & Bank: ₹2,60,000', 'Laptop Stock: ₹3,00,000', 'Furniture: ₹40,000'], total: '₹6,00,000' },
      rightA: { label: 'LIABILITIES / பொறுப்புகள்', items: ['Creditors: ₹1,00,000'], total: '₹1,00,000' },
      rightB: { label: 'CAPITAL / முதல்', items: ['Ramesh Capital: ₹5,00,000'], total: '₹5,00,000' }
    },
    shopStory: 'Remember one trick inside Alpha Fly Computer Education: 5 laptops in sealed boxes for resale = Current Asset (Stock / சரக்கு இருப்பு), while 1 laptop sitting permanently on the reception desk for Tally billing = Fixed Asset (நிலையான சொத்து)! And a rented shop building belongs to the landlord—so it is NOT an Asset (rent paid is an Expense).',
    quickPractice: [
      { q: '1. Shop Assets = ₹8,00,000 and Bank Loan + Creditors = ₹2,50,000. What is Owner’s Capital (முதல்)?', a: 'Capital = ₹8,00,000 − ₹2,50,000 = ₹5,50,000.' },
      { q: '2. Ramesh takes ₹5,000 from shop cash drawer for personal family groceries. Expense (செலவு) or Drawings (எடுப்புகள்)?', a: 'Drawings (எடுப்புகள் — reduces Capital; never counted as a shop expense).' }
    ],
    quiz: [
      { q: 'Which equation is ALWAYS true in accounting?', opts: ['Assets + Liabilities = Capital', 'Assets = Liabilities + Capital (சொத்து = பொறுப்பு + முதல்)', 'Expenses = Capital', 'Cash = Profit'], ans: 1, exp: 'Assets always equal Liabilities plus Owner Equity (Capital).' },
      { q: 'Buying a ₹35,000 display glass showcase to keep in the shop for 6 years is a:', opts: ['Monthly Expense', 'Fixed Asset (நிலையான சொத்து)', 'Liability', 'Drawings'], ans: 1, exp: 'Long-term assets used in running the shop (not for resale) are Fixed Assets.' },
      { q: 'Which inflow is NOT Revenue (வருமானம்)?', opts: ['Laptop Sales', 'Service Charges earned', '₹2,00,000 Bank Loan received', 'Bank FD Interest'], ans: 2, exp: 'A Bank Loan must be repaid, so it is a Liability, not Revenue.' },
      { q: 'When the owner withdraws shop cash or stock for home personal use, what is it called?', opts: ['Salary Expense', 'Drawings (எடுப்புகள்)', 'Creditor', 'Revenue'], ans: 1, exp: 'Personal withdrawals by the owner are recorded as Drawings (reducing Capital).' },
      { q: 'If Assets = ₹7,00,000 and Capital = ₹5,00,000, what are Liabilities (பொறுப்புகள்)?', opts: ['₹12,00,000', '₹2,00,000', '₹5,00,000', '₹7,00,000'], ans: 1, exp: 'Liabilities = Assets (₹7,00,000) − Capital (₹5,00,000) = ₹2,00,000.' }
    ]
  },
  {
    id: 'bt_t3',
    topicNumber: 3,
    title: 'Types of Accounts & Golden Rules',
    tamilTitle: 'கணக்குகளின் வகைகள் & பொன்விதிகள்',
    readTime: '6 min • What is What',
    oneLineSummary: 'Every ledger account fits into 1 of 3 families—Personal, Real, or Nominal—and each family follows one short Golden Rule for Debit and Credit.',
    keyTermsTamil: [
      { english: 'Account', tamil: 'கணக்கு (Kanakku)', simpleMeaning: 'A dedicated summary record for one person, asset, expense, or income' },
      { english: 'Personal Account', tamil: 'ஆள்சார் கணக்கு (Aalsaar Kanakku)', simpleMeaning: 'Accounts of people, customers, suppliers, banks, & Capital' },
      { english: 'Real Account', tamil: 'சொத்துக் கணக்கு (Sothu Kanakku)', simpleMeaning: 'Tangible & intangible business property (Cash, Furniture, Equipment)' },
      { english: 'Nominal Account', tamil: 'பெயரளவு கணக்கு (Peyaralavu Kanakku)', simpleMeaning: 'All Expenses, Losses, Incomes, and Gains (Rent, Salary, Sales)' },
      { english: 'Golden Rules', tamil: 'கணக்கியலின் பொன்விதிகள் (Ponvithigal)', simpleMeaning: 'The 3 classic rules deciding Debit vs Credit' },
      { english: 'Receiver / Giver', tamil: 'பெறுபவர் / தருபவர்', simpleMeaning: 'Personal Account rule: Debit Receiver, Credit Giver' }
    ],
    whatIsWhat: [
      {
        term: '1. Personal Account (People & Firms)',
        tamilTerm: 'ஆள்சார் கணக்கு (Personal Account)',
        meaning: 'Covers living humans (Customer Kiran), artificial organizations/banks (HDFC Bank, Lenovo India), and representative accounts (Capital, Drawings, Outstanding Salary).',
        tamilMeaning: 'மனிதர்கள், வாடிக்கையாளர்கள், சப்ளையர்கள், நிறுவனங்கள் மற்றும் வங்கிகள் தொடர்பான கணக்கு. விதி: பெறுபவரைப் பற்று செய்; தருபவரை வரவு செய்.',
        example: 'Golden Rule: DEBIT THE RECEIVER, CREDIT THE GIVER.'
      },
      {
        term: '2. Real Account (Property & Cash)',
        tamilTerm: 'சொத்துக் கணக்கு (Real Account)',
        meaning: 'Covers all owned properties/assets—both touchable Tangible (Cash, Furniture, Computers) and non-physical Intangible (Goodwill, Trademarks). Exception: Bank & Debtors are Personal!',
        tamilMeaning: 'ரொக்கம் மற்றும் கடையின் அசையும்/அசையா சொத்துக்கள் (பணம், மேசை, கணினி, நற்பெயர்). விதி: உள்வருவதைப் பற்று செய்; வெளிச்செல்வதை வரவு செய்.',
        example: 'Golden Rule: DEBIT WHAT COMES IN, CREDIT WHAT GOES OUT.'
      },
      {
        term: '3. Nominal Account (Profit & Loss Items)',
        tamilTerm: 'பெயரளவு கணக்கு (Nominal Account)',
        meaning: 'Covers all Expenses & Losses (Purchases, Rent, Salary, Electricity, Discount Allowed) and Incomes & Gains (Sales, Service Fee, Discount Received). Closes on March 31 into P&L.',
        tamilMeaning: 'எல்லா செலவுகள், நஷ்டங்கள், வருமானங்கள் மற்றும் லாபங்கள் தொடர்பான கணக்கு. விதி: செலவுகளைப் பற்று செய்; வருமானங்களை வரவு செய்.',
        example: 'Golden Rule: DEBIT ALL EXPENSES & LOSSES, CREDIT ALL INCOMES & GAINS.'
      }
    ],
    diagram: {
      title: 'The Three Golden Rules of Accounting (கணக்கியலின் பொன்விதிகள்)',
      type: 'golden_rules',
      rules: [
        { type: 'Personal (ஆள்சார் கணக்கு)', focus: 'People, Customers, Suppliers & Banks', dr: 'பெறுபவரைப் பற்று (Debit the Receiver)', cr: 'தருபவரை வரவு (Credit the Giver)', color: '#2563eb' },
        { type: 'Real (சொத்துக் கணக்கு)', focus: 'Cash, Furniture & Physical Assets', dr: 'உள்வருவதைப் பற்று (Debit What Comes In)', cr: 'வெளிச்செல்வதை வரவு (Credit What Goes Out)', color: '#059669' },
        { type: 'Nominal (பெயரளவு கணக்கு)', focus: 'Expenses, Purchases, Sales & Incomes', dr: 'செலவு/நஷ்டத்தைப் பற்று (Debit Expenses)', cr: 'வருமானம்/லாபத்தை வரவு (Credit Incomes)', color: '#7c3aed' }
      ]
    },
    shopStory: 'Quick check at Alpha Fly Computer Education: Depositing ₹20,000 cash into SBI Bank affects SBI Bank (Personal: Receiver → Dr) and Cash (Real: Goes out → Cr). Paying ₹15,000 Rent in cash affects Rent (Nominal: Expense → Dr) and Cash (Real: Goes out → Cr)!',
    quickPractice: [
      { q: '1. Classify into Personal (ஆள்சார்), Real (சொத்து), or Nominal (பெயரளவு): (a) HDFC Bank A/c, (b) Cash A/c, (c) Staff Salary A/c.', a: '(a) Personal / ஆள்சார், (b) Real / சொத்து, (c) Nominal / பெயரளவு.' },
      { q: '2. Received ₹3,000 cash for laptop repair. Apply Golden Rules to pick Dr and Cr.', a: 'Cash (Real, உள்வருவது) = Dr ₹3,000 | Service Income (Nominal, வருமானம்) = Cr ₹3,000.' }
    ],
    quiz: [
      { q: 'What is the Golden Rule for Real Accounts (சொத்துக் கணக்கு)?', opts: ['Debit Receiver, Credit Giver', 'Debit What Comes In, Credit What Goes Out (உள்வருவதைப் பற்று, வெளிச்செல்வதை வரவு)', 'Debit Expenses, Credit Incomes', 'Debit Liabilities'], ans: 1, exp: 'Real Accounts Debit assets coming into the business and Credit assets going out.' },
      { q: 'Which type of account is "HDFC Bank Account"?', opts: ['Real Account', 'Personal Account / ஆள்சார் கணக்கு (Artificial Person)', 'Nominal Account', 'Expense Account'], ans: 1, exp: 'Banks and registered companies are Artificial Personal Accounts.' },
      { q: 'What is the Golden Rule for Nominal Accounts (பெயரளவு கணக்கு)?', opts: ['Debit What Comes In, Credit What Goes Out', 'Debit Expenses & Losses, Credit Incomes & Gains', 'Debit Receiver, Credit Giver', 'None'], ans: 1, exp: 'Nominal Accounts record all Expenses/Losses on Debit and Incomes/Gains on Credit.' },
      { q: 'If Alpha Fly Computer Education pays ₹12,000 shop rent in cash, why is "Shop Rent A/c" Debited?', opts: ['Rent is a Real Asset', 'Rent is an Expense (Nominal Rule: Debit all expenses)', 'Rent is a Receiver person', 'Rent is Capital'], ans: 1, exp: 'Expenses belong to Nominal Accounts and are always Debited.' },
      { q: 'Which account is an Intangible Real Account?', opts: ['Shop Desk', 'Cash in Hand', 'Brand Goodwill / Trademark (நற்பெயர்)', 'Customer Kiran'], ans: 2, exp: 'Goodwill and Trademarks are non-physical valuable assets (Intangible Real).' }
    ]
  },
  {
    id: 'bt_t4',
    topicNumber: 4,
    title: 'Debit (Dr) and Credit (Cr)',
    tamilTitle: 'பற்று (Debit) மற்றும் வரவு (Credit)',
    readTime: '5 min • What is What',
    oneLineSummary: 'Debit (பற்று - Left side) and Credit (வரவு - Right side) are the two balancing halves of every entry—remember DEA (+ Debit) vs LIC (+ Credit)!',
    keyTermsTamil: [
      { english: 'Debit (Dr)', tamil: 'பற்று (Patru)', simpleMeaning: 'Left side of an account; increases Assets, Expenses & Drawings' },
      { english: 'Credit (Cr)', tamil: 'வரவு (Varavu)', simpleMeaning: 'Right side of an account; increases Liabilities, Incomes & Capital' },
      { english: 'Balance', tamil: 'இருப்பு (Iruppu)', simpleMeaning: 'Net difference remaining between Total Debit and Total Credit' },
      { english: 'Contra Entry', tamil: 'எதிர் பதிவு (Ethir Pathivu)', simpleMeaning: 'Internal money transfer between Shop Cash and Shop Bank (F4 in Tally)' }
    ],
    whatIsWhat: [
      {
        term: 'What is Debit (Dr)?',
        tamilTerm: 'பற்று என்றால் என்ன? (Patru)',
        meaning: 'Always the LEFT side of an account. In your business books, Debit INCREASES Drawings, Expenses, and Assets (Cash, Bank, Furniture, Stock) — and reduces Liabilities/Capital.',
        tamilMeaning: 'கணக்கின் இடது பக்கம். நம் வியாபாரத்தில் சொத்துக்கள் (ரொக்கம், வங்கி, சரக்கு) மற்றும் செலவுகள் அதிகரித்தால் பற்று (Dr) செய்ய வேண்டும்.',
        example: 'Receiving ₹25,000 Cash IN = Debit Cash (Asset increased!).'
      },
      {
        term: 'What is Credit (Cr)?',
        tamilTerm: 'வரவு என்றால் என்ன? (Varavu)',
        meaning: 'Always the RIGHT side of an account. Credit INCREASES Liabilities (Loans, Creditors), Incomes (Sales), and Capital — and reduces Assets when Cash/Bank goes out.',
        tamilMeaning: 'கணக்கின் வலது பக்கம். பொறுப்புகள் (கடன்), வருமானம் (விற்பனை) மற்றும் முதல் அதிகரித்தால் வரவு (Cr) செய்ய வேண்டும்.',
        example: 'Borrowing ₹1,00,000 Bank Loan = Credit Bank Loan (Liability increased!).'
      },
      {
        term: 'Why Bank SMS Feels Backwards!',
        tamilTerm: 'வங்கி SMS ஏன் மாற்றி வருகிறது?',
        meaning: 'When GPay enters your SBI account, Bank SMS says "Credited" because SBI owes YOU money (SBI’s Liability rose). In YOUR Tally books, your Bank Asset rose = DEBIT Bank!',
        tamilMeaning: 'வங்கி நமக்குத் தர வேண்டிய பணம் என்பதால் வங்கி தன் கணக்கில் "Credited" என அனுப்புகிறது. ஆனால் நம் கடையில் அது நம் சொத்து என்பதால் Tally-ல் "Debit Bank" எனப் பதிகிறோம்.',
        example: 'Always think from YOUR shop’s perspective inside Tally.'
      },
      {
        term: 'Easy Cheat Code: DEA vs LIC',
        tamilTerm: 'எளிய சூத்திரம்: DEA (+பற்று) vs LIC (+வரவு)',
        meaning: 'DEA (Drawings, Expenses, Assets): Up = Dr, Down = Cr. | LIC (Liabilities, Incomes, Capital): Up = Cr, Down = Dr. Total Dr MUST ALWAYS equal Total Cr!',
        tamilMeaning: 'எடுப்பு, செலவு, சொத்து கூடினால் பற்று (Dr); கடன், வருமானம், முதல் கூடினால் வரவு (Cr). எப்போதும் பற்று = வரவு சமமாக இருக்க வேண்டும்!',
        example: 'Withdrawing ₹10,000 from Bank ATM for shop drawer = Cash Dr ₹10,000 | Bank Cr ₹10,000.'
      }
    ],
    diagram: {
      title: 'Modern Debit (பற்று) & Credit (வரவு) Rules',
      type: 'table',
      headers: ['Group', 'Shop Accounts Included', 'Increase (+)', 'Decrease (−)'],
      rows: [
        ['DEA', 'Drawings (எடுப்பு), Expenses (செலவு), Assets (சொத்து)', 'DEBIT (பற்று - Dr)', 'CREDIT (வரவு - Cr)'],
        ['LIC', 'Liabilities (கடன்), Incomes (வருமானம்), Capital (முதல்)', 'CREDIT (வரவு - Cr)', 'DEBIT (பற்று - Dr)']
      ]
    },
    shopStory: 'Notice the difference at Alpha Fly Computer Education: If Ramesh transfers ₹10,000 from SBI Bank into the shop’s cash drawer, money stayed inside the shop (`Cash Dr, SBI Bank Cr` — Contra Entry). If he takes ₹10,000 home for personal festival shopping, it is `Drawings Dr, SBI Bank Cr`!',
    quickPractice: [
      { q: '1. Repaying ₹20,000 towards Canara Bank Loan via SBI Bank — what goes up/down?', a: 'Bank Loan Liability goes DOWN → DEBIT Loan ₹20,000 | SBI Bank Asset goes DOWN → CREDIT SBI Bank ₹20,000.' },
      { q: '2. Sold keyboards for ₹2,400 via UPI. Which account is Debited (பற்று) and which is Credited (வரவு)?', a: 'Bank A/c Dr ₹2,400 (Asset +) | To Sales A/c ₹2,400 (Income +).' }
    ],
    quiz: [
      { q: 'Which side of an account page is ALWAYS the Debit (பற்று - Dr) side?', opts: ['Right side', 'Left side', 'Top margin', 'Bottom'], ans: 1, exp: 'Debit (Dr) is always the Left side; Credit (Cr) is always the Right side.' },
      { q: 'Under the DEA rule, which items INCREASE on the Debit (பற்று) side?', opts: ['Liabilities, Incomes & Capital', 'Drawings, Expenses & Assets', 'Creditors & Sales', 'Loans & Taxes'], ans: 1, exp: 'DEA = Drawings, Expenses, Assets — all three increase with a Debit.' },
      { q: 'Under the LIC rule, how is an increase in Sales Income or Bank Loan recorded?', opts: ['Debited', 'Credited (வரவு)', 'Ignored', 'Subtracted'], ans: 1, exp: 'Liabilities, Incomes, and Capital (LIC) increase on the Credit side.' },
      { q: 'When cash leaves your shop drawer to pay ₹2,500 Electricity Bill, Cash A/c is:', opts: ['Debited', 'Credited (Asset decreased)', 'Doubled', 'Unchanged'], ans: 1, exp: 'Assets decrease on the Credit side.' },
      { q: 'What MUST be true in every single transaction?', opts: ['Debit is always larger than Credit', 'Total Debit ₹ equals Total Credit ₹ (பற்று = வரவு)', 'Only Credit appears', 'Only Cash is Debited'], ans: 1, exp: 'Double-entry requires equal Total Debits and Total Credits for every entry.' }
    ]
  },
  {
    id: 'bt_t5',
    topicNumber: 5,
    title: 'Journal Entries',
    tamilTitle: 'குறிப்பேடு & குறிப்பேட்டுப் பதிவுகள்',
    readTime: '6 min • What is What',
    oneLineSummary: 'A Journal (குறிப்பேடு) is the chronological daily diary of the shop recording both Debit and Credit in 5 clean columns before posting to Ledgers.',
    keyTermsTamil: [
      { english: 'Journal', tamil: 'குறிப்பேடு (Kurippedu)', simpleMeaning: 'Book of Original Entry recording daily transactions in date order' },
      { english: 'Journal Entry', tamil: 'குறிப்பேட்டுப் பதிவு (Kurippeddu Pathivu)', simpleMeaning: 'Each recorded Debit + Credit block inside the Journal' },
      { english: 'Journalizing', tamil: 'குறிப்பேட்டில் பதிதல்', simpleMeaning: 'The process of writing a transaction into the Journal' },
      { english: 'Simple Journal Entry', tamil: 'எளிய குறிப்பேட்டுப் பதிவு', simpleMeaning: 'Entry affecting only 2 accounts (1 Debit + 1 Credit)' },
      { english: 'Compound Journal Entry', tamil: 'கூட்டுக் குறிப்பேட்டுப் பதிவு', simpleMeaning: 'Entry affecting 3+ accounts together (Total Dr = Total Cr)' },
      { english: 'Narration', tamil: 'விளக்கக் குறிப்பு (Vilakka Kurippu)', simpleMeaning: 'Short explanation inside brackets (Being...) below an entry' },
      { english: 'Ledger Folio (L.F.)', tamil: 'பேரேட்டுப் பக்க எண்', simpleMeaning: 'Page number where the account is posted in the Ledger' }
    ],
    whatIsWhat: [
      {
        term: 'What is a Journal?',
        tamilTerm: 'குறிப்பேடு (Journal)',
        meaning: 'The Book of Original Entry (Tally’s Day Book) recording every financial event first in strict date order (01-Apr, 02-Apr...).',
        tamilMeaning: 'நடக்கும் அனைத்துப் பணப் பரிவர்த்தனைகளையும் தேதி வாரியாக முதலில் எழுதும் "முதல் பதிவு ஏடு" (Tally-ல் Day Book).',
        example: 'Writing events in the Journal is called "Journalizing".'
      },
      {
        term: 'Journal Entry Format (5 Columns)',
        tamilTerm: 'குறிப்பேட்டுப் பதிவு வடிவம் (Format)',
        meaning: 'Date | Particulars (Debit line ending "Dr.", indented "To [Credit]", and "(Being...)" Narration) | L.F. (Ledger page) | Debit ₹ | Credit ₹.',
        tamilMeaning: 'தேதி | விவரம் (முதலில் பற்று, கீழே "To" என வரவு, அடைப்புக்குறியில் விளக்கக் குறிப்பு) | பேரேட்டுப் பக்க எண் (L.F.) | பற்று (₹) | வரவு (₹).',
        example: 'Rent A/c Dr. ₹15,000 | To Cash A/c ₹15,000 | (Being April shop rent paid).'
      },
      {
        term: 'How to Spot Cash vs Credit & Expenses Easily',
        tamilTerm: 'ரொக்கம், கடன் மற்றும் செலவுகளை எளிதாகக் கண்டுபிடிக்கும் முறை',
        meaning: '1) If "Cash", "UPI", or "Cheque" is mentioned (even with a person\'s name), money is paid or received right now — so use Cash or Bank A/c. 2) If ONLY a person or shop name is given (no Cash/Bank), it is a Credit transaction — so use that Person\'s name. 3) For expenses like Rent or Salary, always Debit the Expense name (Salary A/c or Rent A/c), never the staff or landlord\'s personal name.',
        tamilMeaning: '1) "Cash / UPI / Cheque" என இருந்தால் பணம் உடனே கொடுக்கப்பட்டது/பெறப்பட்டது — எனவே Cash அல்லது Bank கணக்கைப் பயன்படுத்தவும். 2) நபர் அல்லது கடையின் பெயர் மட்டும் இருந்தால் (Cash இல்லாமல்), அது கடன் பரிவர்த்தனை — அந்த நபரின் பெயரைப் பயன்படுத்தவும். 3) வாடகை, சம்பளம் போன்ற செலவுகளுக்கு எப்போதும் செலவின் பெயரையே (Salary / Rent A/c) பற்று செய்யவும்; ஆளின் பெயரை எழுத வேண்டாம்.',
        example: 'Sold to Kumar for Cash → Cash A/c | Sold to Kumar (no cash mentioned) → Kumar A/c (Credit) | Paid ₹12,000 salary to Ajay in cash → Salary A/c Dr, Cash A/c Cr (NOT Ajay!).'
      },
      {
        term: 'Simple vs Compound Journal Entry',
        tamilTerm: 'எளிய பதிவு vs கூட்டுப் பதிவு',
        meaning: 'Simple Entry = 1 Debit + 1 Credit (2 accounts). Compound Entry = 3 or more accounts combined in one entry (split Cash+UPI, Cash Discount, GST) where Sum(Dr) == Sum(Cr).',
        tamilMeaning: '2 கணக்குகள் மட்டும் வந்தால் எளிய பதிவு (Simple Entry); 3 அல்லது அதற்கு மேற்பட்ட கணக்குகள் ஒரே நாளில் இணைந்து வந்தால் கூட்டுப் பதிவு (Compound Entry).',
        example: 'Cash Dr ₹20,000 + Bank Dr ₹25,000 | To Sales ₹45,000 (Compound Entry!).'
      },
      {
        term: 'Narration in Journal Entries',
        tamilTerm: 'விளக்கக் குறிப்பு (Narration)',
        meaning: 'Short explanation inside brackets `(Being ...)` quoting invoice/cheque numbers so anyone checking 6 months later knows why the entry exists.',
        tamilMeaning: 'ஒரு பதிவு எதற்காகப் போடப்பட்டது (பில் எண் / காசோலை எண்) என்பதைப் பதிவுக்குக் கீழ் "(Being...)" எனச் சுருக்கமாக எழுதுவது.',
        example: '(Being 3 laptops purchased on credit vide Inv #LN-401).'
      }
    ],
    diagram: {
      title: 'Simple (எளிய) vs Compound (கூட்டு) Journal Entry Format',
      type: 'journal',
      entries: [
        {
          date: '02-Apr-2026',
          drLines: [{ account: 'Shop Rent A/c (வாடகை) Dr.', lf: '8', amount: '₹15,000' }],
          crLines: [{ account: 'To SBI Bank A/c', lf: '2', amount: '₹15,000' }],
          narration: '(Simple Entry — Being April shop rent paid via Cheque #4021)'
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
    shopStory: 'Notice how directly this connects to Tally Prime: Every voucher you enter in Tally (F8 Sales, F9 Purchase, F5 Payment, F6 Receipt, F7 Journal) creates a chronological Journal Entry inside Tally’s Day Book—even including the exact Narration field at the bottom!',
    quickPractice: [
      { q: '1. Sold 2 printers to Lotus Hospital for ₹30,000 via Cheque. Use Lotus Hospital A/c or Bank A/c?', a: 'SBI Bank A/c Dr ₹30,000 | To Sales ₹30,000 (Because Cheque/Bank payment word is given!).' },
      { q: '2. Bought a ₹25,000 shop display counter in cash. Purchases A/c or Furniture A/c?', a: 'Furniture A/c Dr ₹25,000 | To Cash ₹25,000 (Fixed Asset, not bought for resale!).' }
    ],
    quiz: [
      { q: 'Why is the Journal (குறிப்பேடு) called the "Book of Original Entry"?', opts: ['Transactions are recorded here FIRST in date order before going to Ledgers', 'It is kept only in banks', 'It only stores tax bills', 'It lists staff attendance'], ans: 0, exp: 'Every transaction enters the Journal chronologically first.' },
      { q: 'What are the 5 columns of a standard Journal?', opts: ['Date, Particulars, L.F., Debit ₹, Credit ₹', 'Name, Age, Address, Phone, Total', 'Cash, Bank, Tax, Discount, Net', 'Dr, Cr, Total, Profit, Cash'], ans: 0, exp: 'Date, Particulars, Ledger Folio (L.F.), Debit ₹, and Credit ₹.' },
      { q: '"Paid ₹14,000 salary to technician Ajay via Bank." Which account is Debited?', opts: ['Ajay A/c', 'Salary A/c / சம்பளம் (Expense)', 'Bank A/c', 'Capital A/c'], ans: 1, exp: 'Paid expenses always Debit the Expense Account (Salary A/c), never the employee’s name.' },
      { q: 'What is a "Compound Journal Entry (கூட்டுப் பதிவு)"?', opts: ['An entry affecting 3 or more accounts where Total Dr = Total Cr', 'An entry without narration', 'An entry with zero ₹ amount', 'Two separate invoices'], ans: 0, exp: 'Any single entry containing multiple Debits and/or multiple Credits is a Compound Entry.' },
      { q: 'What is "Narration (விளக்கக் குறிப்பு)" in a Journal Entry?', opts: ['The grand total', 'A short explanation in brackets like (Being rent paid via cheque #101)', 'The bank branch name', 'The GST rate'], ans: 1, exp: 'Narration briefly explains the reason and bill/cheque reference inside parentheses.' }
    ]
  },
  {
    id: 'bt_t6',
    topicNumber: 6,
    title: 'Ledger Accounts',
    tamilTitle: 'பேரேட்டுக் கணக்குகள் (Peredu)',
    readTime: '6 min • What is What',
    oneLineSummary: 'A Ledger (பேரேடு) groups scattered Journal entries by individual Account Name in a T-shape ("To" on Left, "By" on Right) so you instantly know any balance.',
    keyTermsTamil: [
      { english: 'Ledger', tamil: 'பேரேடு (Peredu — King of Books)', simpleMeaning: 'Book grouping all transactions of each account on its own page' },
      { english: 'Posting', tamil: 'எடுத்தெழுதுதல் / பேரேட்டில் பதிதல்', simpleMeaning: 'Copying Debit & Credit lines from the Journal into Ledger Accounts' },
      { english: 'Balancing', tamil: 'இருப்பு கட்டுதல் (Iruppu Kattuthal)', simpleMeaning: 'Finding net closing difference between Debit and Credit totals' },
      { english: 'Balance c/d', tamil: 'இருப்பு கீழ் கொண்டு செல்லப்பட்டது (Carried Down)', simpleMeaning: 'Closing balance plugged at month/year end' },
      { english: 'Balance b/d', tamil: 'இருப்பு கீழ் கொண்டு வரப்பட்டது (Brought Down)', simpleMeaning: 'Opening balance brought forward on Day 1 of next period' },
      { english: 'Cash / Capital / Sales / Purchase A/c', tamil: 'ரொக்க / முதல் / விற்பனை / கொள்முதல் கணக்கு', simpleMeaning: 'The 5 everyday core ledgers created in every business & Tally' }
    ],
    whatIsWhat: [
      {
        term: 'What is a Ledger?',
        tamilTerm: 'பேரேடு (Ledger)',
        meaning: 'The "King of Books" (Book of Final Entry). Gives every account (Cash, SBI Bank, Kiran, Sales, Rent) its own dedicated summary page.',
        tamilMeaning: '"கணக்கு ஏடுகளின் அரசன்". குறிப்பேட்டில் சிதறியுள்ள பதிவுகளை ரொக்கம், விற்பனை, வாடிக்கையாளர் எனத் தனித்தனி பக்கத்தில் தொகுத்து வைக்கும் ஏடு.',
        example: 'Click Kiran’s Ledger in Tally → see every bill and payment for Kiran in 1 second!'
      },
      {
        term: 'Ledger T-Format (8 Columns)',
        tamilTerm: 'பேரேட்டின் "T" வடிவம்',
        meaning: 'Split vertically: Left (Debit "To ...") = Date, Particulars, J.F., Amount ₹. Right (Credit "By ...") = Date, Particulars, J.F., Amount ₹.',
        tamilMeaning: 'இடது பக்கம் பற்று ("To" எனத் தொடங்கும்) மற்றும் வலது பக்கம் வரவு ("By" எனத் தொடங்கும்) என இரண்டு சம பகுதிகளாக இருக்கும்.',
        example: 'Never write "Cash" inside Particulars of the Cash Ledger—always write the opposite account!'
      },
      {
        term: 'Posting from Journal to Ledger',
        tamilTerm: 'குறிப்பேட்டிலிருந்து எடுத்தெழுதுதல் (Posting)',
        meaning: 'Journal Debit line → Goes to that Ledger’s LEFT (Dr) side ("To opposite A/c"). Journal Credit line → Goes to that Ledger’s RIGHT (Cr) side ("By opposite A/c").',
        tamilMeaning: 'குறிப்பேட்டில் பற்று செய்த கணக்கை அதன் பேரேட்டில் இடது பக்கத்திலும், வரவு செய்த கணக்கை அதன் பேரேட்டில் வலது பக்கத்திலும் எழுதுவது.',
        example: 'Tally Prime performs this Posting automatically the instant you save any voucher!'
      },
      {
        term: 'Balancing Accounts (c/d & b/d)',
        tamilTerm: 'கணக்கை இருப்பு கட்டுதல் (Balancing)',
        meaning: 'Total both sides, write the bigger total on both bottoms, plug the gap on the lighter side as "Balance c/d" (carried down), and reopen next month on the heavier side as "Balance b/d" (brought down)!',
        tamilMeaning: 'இரு பக்கத்தையும் கூட்டி வித்தியாசத்தைக் கண்டுபிடித்து (c/d), அடுத்த மாதத்தின் தொடக்க இருப்பாக (b/d) எடுத்துச் செல்வது.',
        example: 'Cash Dr ₹1,38,000 vs Cr ₹42,000 → Closing Balance = ₹96,000 Debit Balance.'
      },
      {
        term: 'The 5 Star Business Ledgers',
        tamilTerm: '5 முக்கிய கணக்குகள் (ரொக்கம், முதல், விற்பனை, கொள்முதல், செலவு)',
        meaning: 'Cash (Asset, Dr), Purchases (Cost, Dr), & Expenses (Rent/Salary, Dr) normally have Debit balances. Capital (Equity, Cr) & Sales (Income, Cr) normally have Credit balances!',
        tamilMeaning: 'ரொக்கம், கொள்முதல், செலவுகள் எப்போதும் பற்று இருப்பையும்; முதல் மற்றும் விற்பனை எப்போதும் வரவு இருப்பையும் காட்டும்.',
        example: 'Note: Tally Prime pre-creates Cash and Profit & Loss A/c automatically!'
      }
    ],
    diagram: {
      title: 'Standard Ledger Balancing / பேரேடு இருப்பு கட்டுதல் (Cash Account)',
      type: 'ledger',
      accountName: 'Cash Account (ரொக்கக் கணக்கு) — Alpha Fly Computer Education',
      drRows: [
        { date: '01-Apr', particulars: 'To Capital A/c (முதல்)', jf: 'J1', amt: '₹1,00,000' },
        { date: '04-Apr', particulars: 'To Sales A/c (விற்பனை)', jf: 'J1', amt: '₹38,000' },
        { date: '01-May', particulars: 'To Balance b/d (தொடக்க இருப்பு)', jf: '-', amt: '₹96,000' }
      ],
      crRows: [
        { date: '05-Apr', particulars: 'By Rent + Salary (செலவு)', jf: 'J2', amt: '₹42,000' },
        { date: '30-Apr', particulars: 'By Balance c/d (இறுதி இருப்பு)', jf: '-', amt: '₹96,000' }
      ],
      totalDr: '₹1,38,000 (Apr)',
      totalCr: '₹1,38,000 (Apr)'
    },
    shopStory: 'Notice the big insight for Nominal accounts (Rent, Salary, Sales, Purchases): Real & Personal Ledgers carry forward ("Balance b/d") next year, while Nominal accounts empty into Trading & P&L on March 31 and restart at ₹0 on April 1!',
    quickPractice: [
      { q: '1. In Vetri School’s Ledger, Debit side = ₹47,500 (bill) and Credit side = ₹30,000 (payment). How much does Vetri School still owe?', a: '₹17,500 Debit Balance (Asset Receivable — நமக்கு வரவேண்டிய பாக்கி).' },
      { q: '2. Which 2 Ledgers normally carry Credit Balances: Cash, Capital, Sales, Purchases, Rent?', a: 'Capital A/c (முதல்) and Sales A/c (விற்பனை).' }
    ],
    quiz: [
      { q: 'Which book is called the "King of Books" (பேரேடு)?', opts: ['Journal', 'Ledger', 'Receipt Pad', 'Catalogue'], ans: 1, exp: 'The Ledger organizes every account’s history and balances in one place.' },
      { q: 'On the Left (Debit) side of a Ledger, particulars traditionally start with:', opts: ['"By"', '"To"', '"From"', '"Paid"'], ans: 1, exp: 'Debit lines start with "To", and Credit lines start with "By".' },
      { q: 'What do "c/d" and "b/d" mean when balancing a Ledger?', opts: ['Cash Deposit / Bank Deposit', 'Carried Down (month-end plug) / Brought Down (next-month opening)', 'Credit / Debit only', 'Cost / Discount'], ans: 1, exp: 'Balance c/d closes the period; Balance b/d brings it forward to the next period on the heavier side.' },
      { q: 'If Supplier Redington’s Credit side is ₹1,20,000 and Debit side is ₹80,000, what does the ₹40,000 Credit Balance mean?', opts: ['Redington owes us ₹40,000', 'Alpha Fly Computer Education still owes Redington ₹40,000 (நாம் தரவேண்டிய பாக்கி)', 'We made ₹40,000 profit', 'Cash box has ₹40,000'], ans: 1, exp: 'A supplier Credit Balance shows the remaining unpaid liability owed to them.' },
      { q: 'Which two Ledgers are automatically pre-created inside every new Tally Prime company?', opts: ['Rent & Salary', 'Cash & Profit and Loss A/c', 'Sales & Purchases', 'SBI Bank & Capital'], ans: 1, exp: 'Tally Prime creates Cash and Profit & Loss A/c automatically out of the box.' }
    ]
  },
  {
    id: 'bt_t7',
    topicNumber: 7,
    title: 'Subsidiary Books',
    tamilTitle: 'துணை ஏடுகள் (Thunai Edugal)',
    readTime: '6 min • What is What',
    oneLineSummary: 'Busy shops split one giant Journal into 8 specialized Subsidiary Books—Cash, Purchase, Sales, Purchase Returns, Sales Returns, Bills Receivable, Bills Payable, and Journal Proper!',
    keyTermsTamil: [
      { english: 'Subsidiary Books', tamil: 'துணை ஏடுகள் (Thunai Edugal)', simpleMeaning: '8 specialized sub-journals dividing high-volume daily recording' },
      { english: 'Cash Book', tamil: 'ரொக்க ஏடு (Rokka Edu)', simpleMeaning: 'Records all cash and bank receipts and payments (Single, Double, Triple column & Petty Cash)' },
      { english: 'Purchase Book', tamil: 'கொள்முதல் ஏடு (Kolmuthal Edu)', simpleMeaning: 'Records ONLY credit purchases of goods meant for resale' },
      { english: 'Sales Book', tamil: 'விற்பனை ஏடு (Virpanai Edu)', simpleMeaning: 'Records ONLY credit sales of goods' },
      { english: 'Purchase Returns (Return Outward) Book', tamil: 'கொள்முதல் திருப்ப ஏடு (பற்றுக் குறிப்பு)', simpleMeaning: 'Tracks goods sent back to suppliers, usually supported by a Debit Note (Alt+F5)' },
      { english: 'Sales Returns (Return Inward) Book', tamil: 'விற்பனைத் திருப்ப ஏடு (வரவுக் குறிப்பு)', simpleMeaning: 'Tracks goods returned by customers, usually supported by a Credit Note (Alt+F6)' },
      { english: 'Bills Receivable Book', tamil: 'பெறத்தக்க மாற்றுச்சீட்டு ஏடு', simpleMeaning: 'Records bills of exchange or promissory notes drawn in the business’s favor' },
      { english: 'Bills Payable Book', tamil: 'செலுத்தத்தக்க மாற்றுச்சீட்டு ஏடு', simpleMeaning: 'Records bills of exchange or promissory notes the business accepts to pay later' },
      { english: 'Journal Proper', tamil: 'உரிய குறிப்பேடு (Uriya Kurippedu)', simpleMeaning: 'Catch-all book for asset credit buy/sell, opening/closing entries, depreciation & bad debts' }
    ],
    whatIsWhat: [
      {
        term: '1. Cash Book',
        tamilTerm: 'ரொக்க ஏடு (Cash Book)',
        meaning: 'Records all cash and bank receipts and payments (available in single, double, triple column, and petty cash formats). Internal Cash↔Bank transfers are Contra Entries (F4 in Tally).',
        tamilMeaning: 'அனைத்து ரொக்க மற்றும் வங்கி வரவு-செலவுகளைப் பதியும் முக்கிய ஏடு (ஒற்றை, இரட்டை, மூன்று நிரல் மற்றும் சில்லறை ரொக்க ஏடு வடிவங்களில் இருக்கும்).',
        example: 'Depositing ₹15,000 cash into SBI Bank (Contra) or paying ₹150 courier charges (Petty Cash).'
      },
      {
        term: '2. Purchase Book',
        tamilTerm: 'கொள்முதல் ஏடு (Purchase Book)',
        meaning: 'Records only credit purchases of goods meant for resale (not cash purchases or fixed assets).',
        tamilMeaning: 'விற்பனைக்காகக் "கடனுக்கு" வாங்கும் சரக்குகளை மட்டும் பதியும் ஏடு (ரொக்கக் கொள்முதல் மற்றும் நிலையான சொத்துக்கள் இதில் வராது).',
        example: 'Bought 3 Lenovo laptops ₹96,000 on credit for resale → Purchase Book (F9 in Tally).'
      },
      {
        term: '3. Sales Book',
        tamilTerm: 'விற்பனை ஏடு (Sales Book)',
        meaning: 'Records only credit sales of goods (not cash sales or asset sales).',
        tamilMeaning: 'வாடிக்கையாளர்களுக்குக் "கடனுக்கு" விற்கும் சரக்குகளை மட்டும் பதியும் ஏடு (ரொக்க விற்பனை மற்றும் சொத்து விற்பனை இதில் வராது).',
        example: 'Sold 5 monitors ₹47,500 to Vetri School on 15-day credit → Sales Book (F8 Party in Tally).'
      },
      {
        term: '4. Purchase Returns (Return Outward) Book',
        tamilTerm: 'கொள்முதல் திருப்ப ஏடு (பற்றுக் குறிப்பு)',
        meaning: 'Tracks goods sent back to suppliers, usually supported by a debit note (Alt+F5 in Tally).',
        tamilMeaning: 'சப்ளையருக்குத் திருப்பி அனுப்பப்படும் சரக்குகளைப் பதியும் ஏடு; இதற்குப் பற்றுக் குறிப்பு (Debit Note) ஆதாரமாக இருக்கும்.',
        example: 'Returned 2 defective SSDs worth ₹5,000 back to supplier → Purchase Returns Book (Debit Note).'
      },
      {
        term: '5. Sales Returns (Return Inward) Book',
        tamilTerm: 'விற்பனைத் திருப்ப ஏடு (வரவுக் குறிப்பு)',
        meaning: 'Tracks goods returned by customers, usually supported by a credit note (Alt+F6 in Tally).',
        tamilMeaning: 'வாடிக்கையாளர்கள் திருப்பிக் கொடுக்கும் சரக்குகளைப் பதியும் ஏடு; இதற்கு வரவுக் குறிப்பு (Credit Note) ஆதாரமாக இருக்கும்.',
        example: 'Vetri School returned 1 damaged monitor worth ₹9,500 → Sales Returns Book (Credit Note).'
      },
      {
        term: '6. Bills Receivable Book',
        tamilTerm: 'பெறத்தக்க மாற்றுச்சீட்டு ஏடு (Bills Receivable)',
        meaning: 'Records bills of exchange or promissory notes drawn in the business’s favor (written promises from customers to pay on a future due date).',
        tamilMeaning: 'வியாபாரத்திற்குப் பணம் வரவேண்டிய மாற்றுச்சீட்டுகள் (Bills of Exchange) மற்றும் கடன் உறுதிப் பத்திரங்களைப் (Promissory Notes) பதியும் ஏடு.',
        example: 'Received a 60-day Bills Receivable signed by Vetri School for ₹40,000 laptop order.'
      },
      {
        term: '7. Bills Payable Book',
        tamilTerm: 'செலுத்தத்தக்க மாற்றுச்சீட்டு ஏடு (Bills Payable)',
        meaning: 'Records bills of exchange or promissory notes the business accepts to pay later (written promises given to suppliers for future payment).',
        tamilMeaning: 'வியாபாரம் பிறருக்கு (சப்ளையர்களுக்கு) பின்னாளில் பணம் செலுத்த ஒப்புக்கொண்ட மாற்றுச்சீட்டுகள் மற்றும் உறுதிப் பத்திரங்களைப் பதியும் ஏடு.',
        example: 'Accepted a 45-day Bills Payable for ₹80,000 owed to Redington Distributors.'
      },
      {
        term: '8. Journal Proper',
        tamilTerm: 'உரிய குறிப்பேடு (Journal Proper)',
        meaning: 'A catch-all book for transactions that do not fit elsewhere, such as credit purchase/sale of assets, opening/closing entries, depreciation, and bad debts (F7 Journal in Tally).',
        tamilMeaning: 'மேற்கண்ட ஏடுகளில் பொருந்தாத பதிவுகள்—கடனுக்கு சொத்து வாங்குதல்/விற்றல், தொடக்க/இறுதிப் பதிவுகள், தேய்மானம் மற்றும் வாராக்கடன் போன்றவற்றைப் பதியும் ஏடு.',
        example: 'Bought ₹35,000 shop counter on credit, passed opening entry, or recorded ₹4,000 depreciation → Journal Proper.'
      }
    ],
    diagram: {
      title: 'Quick Routing Table: All 8 Subsidiary Books (துணை ஏடுகள்)',
      type: 'table',
      headers: ['Shop Transaction', 'Subsidiary Book (துணை ஏடு)', 'Tally Equivalent'],
      rows: [
        ['Cash / UPI Sales or Rent Paid (Single/Double/Triple/Petty)', '1. Cash Book (ரொக்க ஏடு)', 'F8 (Cash) / F5 Payment / F6 Receipt / F4 Contra'],
        ['Bought Laptops on Credit (for resale)', '2. Purchase Book (கொள்முதல் ஏடு)', 'F9 Purchase'],
        ['Sold Monitors on Credit (to school)', '3. Sales Book (விற்பனை ஏடு)', 'F8 Sales (Party)'],
        ['Returned faulty goods TO supplier (Debit Note)', '4. Purchase Returns Book (Return Outward)', 'Alt+F5 Debit Note'],
        ['Customer returned goods TO us (Credit Note)', '5. Sales Returns Book (Return Inward)', 'Alt+F6 Credit Note'],
        ['Bill of exchange / promissory note in our favor', '6. Bills Receivable Book (பெறத்தக்க மாற்றுச்சீட்டு)', 'Bill-wise Receivables / F7 Journal'],
        ['Bill of exchange / promissory note accepted to pay later', '7. Bills Payable Book (செலுத்தத்தக்க மாற்றுச்சீட்டு)', 'Bill-wise Payables / F7 Journal'],
        ['Credit buy/sell of assets, Opening/Closing, Depreciation, Bad Debts', '8. Journal Proper (உரிய குறிப்பேடு)', 'F7 Journal']
      ]
    },
    shopStory: 'Think of the 8 Subsidiary Books at Alpha Fly Computer Education as specialized registers: Cash Book tracks all cash/bank moves, Purchase & Sales Books track credit stock trade, Return Books handle Debit/Credit Notes, Bills Receivable & Bills Payable track written payment promises, and Journal Proper handles assets on credit, opening/closing entries, depreciation, and bad debts!',
    quickPractice: [
      { q: '1. Bought ₹20,000 of keyboards by immediate SBI UPI transfer. Purchase Book or Cash Book?', a: 'Cash Book (ரொக்க ஏடு — immediate Bank payment never enters the Credit Purchase Book!).' },
      { q: '2. Bought a ₹30,000 shop AC on 30-day credit. Purchase Book or Journal Proper?', a: 'Journal Proper (உரிய குறிப்பேடு — AC is a Fixed Asset, not stock bought for resale!).' }
    ],
    quiz: [
      { q: 'Which book acts as BOTH a Subsidiary Book AND a Ledger for cash/bank?', opts: ['Purchase Book', 'Sales Book', 'Cash Book (ரொக்க ஏடு)', 'Journal Proper'], ans: 2, exp: 'The Cash Book directly records cash/bank movements and keeps the closing Cash & Bank balances.' },
      { q: 'What MUST be true for an invoice to enter the Purchase Book (கொள்முதல் ஏடு)?', opts: ['Paid immediately in cash', 'Must be a CREDIT purchase of goods meant for resale', 'Must be office furniture', 'Must be a rent bill'], ans: 1, exp: 'Purchase Book exclusively records credit purchases of trading goods.' },
      { q: 'When returning defective credit goods back TO a supplier, which book and note are used?', opts: ['Sales Return Book & Credit Note', 'Purchase Return Book (கொள்முதல் திருப்ப ஏடு) & Debit Note (Alt+F5)', 'Cash Book', 'Journal Proper'], ans: 1, exp: 'Purchase Returns go outward to suppliers using a Debit Note.' },
      { q: 'Which transactions belong in Journal Proper (F7)?', opts: ['Cash sales of mice', 'Depreciation (தேய்மானம்), Bad Debts & Fixed Assets bought on credit', 'Credit sales of laptops', 'Bank deposits'], ans: 1, exp: 'Journal Proper handles residual non-cash adjustments and credit fixed asset entries.' },
      { q: 'What document do you issue when a credit customer returns a faulty monitor back IN to your shop?', opts: ['Debit Note', 'Credit Note (வரவுக் குறிப்பு — Alt+F6)', 'Salary Slip', 'Loan Cheque'], ans: 1, exp: 'Sales Returns (Returns Inward) reduce the customer’s debt via a Credit Note.' }
    ]
  },
  {
    id: 'bt_t8',
    topicNumber: 8,
    title: 'Trial Balance',
    tamilTitle: 'இருப்பாய்வு (Iruppaivu)',
    readTime: '5 min • What is What',
    oneLineSummary: 'A Trial Balance (இருப்பாய்வு) lists every Ledger’s closing Debit or Credit balance on a single date to prove Total Debits == Total Credits before preparing Financial Statements.',
    keyTermsTamil: [
      { english: 'Trial Balance', tamil: 'இருப்பாய்வு (Iruppaivu)', simpleMeaning: '2-column summary sheet verifying Total Debits equal Total Credits' },
      { english: 'Debit Balance', tamil: 'பற்று இருப்பு (Patru Iruppu)', simpleMeaning: 'Normal closing balance for Assets, Expenses, Debtors & Sales Return' },
      { english: 'Credit Balance', tamil: 'வரவு இருப்பு (Varavu Iruppu)', simpleMeaning: 'Normal closing balance for Capital, Liabilities, Sales & Creditors' },
      { english: 'Arithmetical Accuracy', tamil: 'கணக்கீட்டுத் துல்லியம்', simpleMeaning: 'Confirming both sides match mathematically with zero missing postings' }
    ],
    whatIsWhat: [
      {
        term: 'What is a Trial Balance?',
        tamilTerm: 'இருப்பாய்வு என்றால் என்ன? (Trial Balance)',
        meaning: 'A two-column summary statement (Debit ₹ | Credit ₹) prepared on a date ("As on 31-Mar") showing the net balance of every Ledger Account.',
        tamilMeaning: 'அனைத்துப் பேரேட்டுக் கணக்குகளின் இறுதி பற்று மற்றும் வரவு இருப்புகளை ஒரே தாளில் பட்டியலிட்டு இரண்டும் சமமாக உள்ளதா எனச் சரிபார்க்கும் அறிக்கை.',
        example: 'In Tally Prime: Gateway → Display More Reports → Trial Balance.'
      },
      {
        term: 'Purpose & Limitations',
        tamilTerm: 'இருப்பாய்வின் நோக்கம் & வரம்புகள்',
        meaning: 'Verifies arithmetical accuracy and gives a 1-page summary to build Final Reports. Note: Catches one-sided/addition mistakes, though complete omissions or wrong Debit category swaps still tally!',
        tamilMeaning: 'கணக்குப் பதிவுகளில் கூட்டல் மற்றும் ஒரு பக்கப் பிழைகளைக் கண்டறிய உதவுகிறது. ஆனால் ஒரு பில் முழுவதுமாக விடுபட்டால் இருப்பாய்விலும் சமமாகவே காட்டும்.',
        example: 'Difference ÷ 2 trick spots a balance placed in the wrong Dr/Cr column immediately!'
      },
      {
        term: 'Which Items Go in Debit vs Credit Column?',
        tamilTerm: 'பற்று இருப்பு vs வரவு இருப்பு பிரிவு',
        meaning: 'DEBIT Column = Assets, Expenses, Drawings, Debtors, Purchases, Sales Return. | CREDIT Column = Capital, Liabilities, Incomes, Creditors, Sales, Purchase Return.',
        tamilMeaning: 'பற்று (Dr): சொத்து, செலவு, எடுப்பு, கடனாளிகள், கொள்முதல், விற்பனைத் திருப்பம். | வரவு (Cr): முதல், பொறுப்பு, வருமானம், கடனீந்தோர், விற்பனை, கொள்முதல் திருப்பம்.',
        example: 'Quick match: Debtors → Debit | Creditors → Credit | Sales Return → Debit | Purchase Return → Credit.'
      }
    ],
    diagram: {
      title: 'Sample Balanced Trial Balance / இருப்பாய்வு (Alpha Fly Computer Education)',
      type: 'table',
      headers: ['Ledger Account', 'Category', 'Debit / பற்று (₹)', 'Credit / வரவு (₹)'],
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
      { q: '1. Put in Debit (பற்று) or Credit (வரவு) column: Sundry Creditors ₹30,000 | Sales Return ₹5,000 | Shop Rent ₹15,000 | Purchase Return ₹4,000.', a: 'Debit: Sales Return (₹5,000), Shop Rent (₹15,000). Credit: Creditors (₹30,000), Purchase Return (₹4,000).' },
      { q: '2. If a ₹6,000 Debit balance is wrongly typed in the Credit column, how big is the mismatch between columns?', a: '₹12,000 mismatch (Double the misplaced ₹6,000!).' }
    ],
    quiz: [
      { q: 'What is the primary purpose of a Trial Balance (இருப்பாய்வு)?', opts: ['To advertise products', 'To verify Total Debits equal Total Credits across all Ledgers before preparing Final Accounts', 'To record daily tea bills', 'To pay GST fines'], ans: 1, exp: 'Trial Balance checks mathematical equality and acts as a one-page bridge to Financial Statements.' },
      { q: 'Where do Sundry Debtors and Sundry Creditors appear in a Trial Balance?', opts: ['Both in Debit', 'Debtors in Debit; Creditors in Credit', 'Debtors in Credit; Creditors in Debit', 'Both in Credit'], ans: 1, exp: 'Debtors are Assets (Debit Balance); Creditors are Liabilities (Credit Balance).' },
      { q: 'Which column do "Sales Return" and "Drawings" take?', opts: ['Credit Column', 'Debit Column (பற்று)', 'Both columns', 'Excluded'], ans: 1, exp: 'Sales Return reduces Sales Credit, and Drawings reduce Capital Credit — both are Debits.' },
      { q: 'Which error CANNOT be caught just by checking if Trial Balance columns match?', opts: ['Adding the Debit column wrong', 'Omitting Credit posting of a ₹5,000 bill', 'Debiting Purchases A/c instead of Furniture A/c for a ₹25,000 shop desk (both are Debits!)', 'Typing ₹5,400 on Dr and ₹4,500 on Cr'], ans: 2, exp: 'Wrong category within the same Debit side (Error of Principle) leaves column totals equal.' },
      { q: 'Given: Cash ₹40k, Purchases ₹70k, Rent ₹10k, Capital ₹80k, Sales ₹40k. What do both Trial Balance columns total?', opts: ['₹80,000', '₹1,20,000', '₹2,40,000', '₹1,10,000'], ans: 1, exp: 'Dr (40k + 70k + 10k = ₹1,20,000) == Cr (80k + 40k = ₹1,20,000).' }
    ]
  },
  {
    id: 'bt_t9',
    topicNumber: 9,
    title: 'Financial Statements',
    tamilTitle: 'நிதிநிலை அறிக்கைகள் (Financial Statements)',
    readTime: '6 min • What is What',
    oneLineSummary: 'Financial Statements tell the whole annual story: Trading A/c (Gross Profit), Profit & Loss A/c (Net Profit), Balance Sheet (Assets = Liabilities + Capital), and Cash Flow!',
    keyTermsTamil: [
      { english: 'Financial Statements', tamil: 'நிதிநிலை அறிக்கைகள் (Nithinilai Arikkai)', simpleMeaning: 'Final year-end reports showing Profit/Loss & Wealth' },
      { english: 'Trading Account', tamil: 'வியாபாரக் கணக்கு (Viyaabaara Kanakku)', simpleMeaning: 'Calculates Gross Profit from Stock, Purchases, Direct Expenses & Sales' },
      { english: 'Profit & Loss Account', tamil: 'லாப நஷ்டக் கணக்கு (Laaba Nashta Kanakku)', simpleMeaning: 'Calculates Net Profit after all Indirect shop expenses & incomes' },
      { english: 'Balance Sheet', tamil: 'இருப்புநிலைக் குறிப்பு (Iruppunilai Kurippu)', simpleMeaning: 'Position statement on March 31: Liabilities + Capital == Assets' },
      { english: 'Cash Flow Statement', tamil: 'ரொக்க ஓட்ட அறிக்கை (Rokka Otta Arikkai)', simpleMeaning: 'Tracks actual Cash & Bank inflows and outflows across 3 activities' },
      { english: 'Direct vs Indirect Expenses', tamil: 'நேரடிச் செலவுகள் vs மறைமுகச் செலவுகள்', simpleMeaning: 'Purchase/freight costs (Trading A/c) vs Rent/Salary/EB (P&L A/c)' }
    ],
    whatIsWhat: [
      {
        term: '1. Trading Account (Gross Profit)',
        tamilTerm: 'வியாபாரக் கணக்கு (Trading Account)',
        meaning: 'Compares Opening Stock + Net Purchases + Direct Expenses (Freight Inward) against Net Sales + Closing Stock to compute Gross Profit.',
        tamilMeaning: 'தொடக்கச் சரக்கு, கொள்முதல் மற்றும் நேரடிச் செலவுகளை விற்பனை + இறுதிச் சரக்குடன் ஒப்பிட்டு "மொத்த லாபம் (Gross Profit)" காணும் கணக்கு.',
        example: 'Net Sales ₹4,40,000 − Cost of Goods Sold ₹2,80,000 = ₹1,60,000 Gross Profit.'
      },
      {
        term: '2. Profit & Loss Account (Net Profit)',
        tamilTerm: 'லாப நஷ்டக் கணக்கு (P&L Account)',
        meaning: 'Starts with Gross Profit + Indirect Incomes (Service Fees, Commission), subtracts Indirect Expenses (Rent, Salaries, EB, Depreciation, Loan Interest) = Net Profit!',
        tamilMeaning: 'மொத்த லாபத்தில் வாடகை, சம்பளம், மின்சாரம், தேய்மானம் போன்ற மறைமுகச் செலவுகளைக் கழித்து உண்மையான "நிகர லாபம் (Net Profit)" காணும் கணக்கு.',
        example: 'Gross Profit ₹1,60k + ₹32k Service/Disc − ₹1,12k Expenses = ₹80,000 Net Profit (added to Capital!).'
      },
      {
        term: '3. Balance Sheet ("As on 31st March")',
        tamilTerm: 'இருப்புநிலைக் குறிப்பு (Balance Sheet)',
        meaning: 'Snapshot statement showing Liabilities + Closing Capital (Opening + Net Profit − Drawings) on Left == Fixed & Current Assets (incl. Closing Stock) on Right!',
        tamilMeaning: 'ஒரு குறிப்பிட்ட தேதியில் கடையின் மொத்த பொறுப்புகள் (இடது பக்கம்) மற்றும் மொத்த சொத்துக்கள் (வலது பக்கம்) ஆகியவற்றின் சமநிலை அறிக்கை.',
        example: 'Tally Prime shows both Balance Sheet & P&L live right on the Gateway screen.'
      },
      {
        term: '4. Cash Flow Statement',
        tamilTerm: 'ரொக்க ஓட்ட அறிக்கை (Cash Flow Statement)',
        meaning: 'Tracks real Cash & Bank movement across Operating (daily shop), Investing (buying fixed assets), and Financing (loans & capital) — ignoring non-cash Depreciation!',
        tamilMeaning: 'உண்மையான ரொக்கப் பணம் எங்கிருந்து வந்தது, எங்கே செலவானது என்பதைக் காட்டும் அறிக்கை.',
        example: 'Opening Cash + Net Cash Flow = Closing Cash on Balance Sheet.'
      },
      {
        term: '5. Why Profit ≠ Cash!',
        tamilTerm: 'லாபமும் ரொக்கமும் ஏன் ஒன்றல்ல?',
        meaning: 'You can earn high P&L Profit yet lack Bank cash if money is tied up in unpaid Credit Sales (Debtors), extra unsold Inventory, or buying Furniture! Always track BOTH.',
        tamilMeaning: 'கடனுக்கு விற்றால் லாபம் கூடும், ஆனால் கையில் ரொக்கம் வராது! அதேபோல் வங்கிக் கடன் வாங்கினால் ரொக்கம் கூடும், ஆனால் அது லாபம் ஆகாது.',
        example: 'Taking a ₹2L loan boosts Cash (+₹2L) without adding ₹1 of Profit.'
      }
    ],
    diagram: {
      title: 'How Trial Balance Builds Final Financial Statements (நிதிநிலை அறிக்கைகள்)',
      type: 'flow',
      steps: [
        { label: '1. Trading A/c (வியாபாரம்)', sub: 'Gross Profit = Sales − COGS', color: '#2563eb' },
        { label: '2. P&L A/c (லாப நஷ்டம்)', sub: 'Net Profit = Gross − Shop Bills', color: '#059669' },
        { label: '3. Balance Sheet (இருப்புநிலை)', sub: 'Assets == Liabilities + Capital', color: '#7c3aed' },
        { label: '4. Cash Flow (ரொக்க ஓட்டம்)', sub: 'Real Cash In vs Cash Out', color: '#d97706' }
      ]
    },
    shopStory: 'Think of P&L as a 12-month MOVIE ("For the year ended 31-Mar") showing how hard Alpha Fly Computer Education worked all year, and the Balance Sheet as a PHOTOGRAPH ("As on 31-Mar") showing exact Cash, Stock, Debtors, and Loans standing on closing night!',
    quickPractice: [
      { q: '1. Does "Shop Rent ₹15,000" go in the Trading Account or Profit & Loss Account?', a: 'Profit & Loss Account (லாப நஷ்டக் கணக்கு Debit side — Rent is an Indirect Expense).' },
      { q: '2. Alpha Fly Computer Education sold ₹80,000 laptops on 60-day credit (cost ₹60,000). How much Profit vs Cash today?', a: 'Profit rises +₹20,000 immediately; Cash today = ₹0 until the customer pays!' }
    ],
    quiz: [
      { q: 'Which profit is calculated at the end of the Trading Account (வியாபாரக் கணக்கு)?', opts: ['Net Profit', 'Gross Profit (மொத்த லாபம்)', 'Cash Balance', 'GST Credit'], ans: 1, exp: 'The Trading Account calculates Gross Profit from direct buying and selling of stock.' },
      { q: 'Where does Closing Stock (இறுதிச் சரக்கு) on March 31 appear?', opts: ['Only Cash Book', 'Trading Account Credit side AND Balance Sheet Current Assets', 'P&L Expenses', 'Loan Liability'], ans: 1, exp: 'Closing Stock is credited in Trading A/c and listed as a Current Asset on the Balance Sheet.' },
      { q: 'How do Net Profit and Drawings affect Capital on the Balance Sheet (இருப்புநிலைக் குறிப்பு)?', opts: ['Both subtracted', 'Net Profit is Added; Drawings are Subtracted', 'Drawings added; Profit subtracted', 'Neither changes Capital'], ans: 1, exp: 'Closing Capital = Opening Capital + Net Profit − Drawings.' },
      { q: 'Does non-cash Depreciation reduce Net Profit AND cost real Bank Cash?', opts: ['Reduces BOTH', 'Reduces Net Profit in P&L, but costs ₹0 physical Cash', 'Only costs Cash', 'Increases Sales'], ans: 1, exp: 'Depreciation lowers accounting Profit on P&L without spending any Cash.' },
      { q: 'Why can a profitable computer shop run low on cash?', opts: ['Its profits are stuck in unpaid Customer Credit (Debtors) or unsold Stock/Furniture purchases', 'Because profits turn negative automatically', 'Because Cash Flow equals Debt', 'Always happens to zero-profit shops'], ans: 0, exp: 'Accrual Profit counts credit sales before cash arrives; extra stock/assets consume cash.' }
    ]
  },
  {
    id: 'bt_t10',
    topicNumber: 10,
    title: 'Basic Business Transactions',
    tamilTitle: 'அடிப்படை வணிகப் பரிவர்த்தனைகள்',
    readTime: '6 min • What is What',
    oneLineSummary: 'Master the 9 daily business transactions at Alpha Fly Computer Education so every voucher in Tally (F4, F5, F6, F7, F8, F9, Alt+F5, Alt+F6) feels completely natural.',
    keyTermsTamil: [
      { english: 'Cash Sales / Credit Sales', tamil: 'ரொக்க விற்பனை / கடன் விற்பனை', simpleMeaning: 'Selling for instant Cash/UPI vs selling for later collection' },
      { english: 'Cash Purchases / Credit Purchases', tamil: 'ரொக்கக் கொள்முதல் / கடன் கொள்முதல்', simpleMeaning: 'Buying stock with instant payment vs supplier credit' },
      { english: 'Receipts / Payments', tamil: 'பெறுதல்கள் (வரவு) / செலுத்துதல்கள் (செலவு)', simpleMeaning: 'F6 Money coming IN vs F5 Money going OUT' },
      { english: 'Debtors', tamil: 'கடனாளிகள் (Kadanaaligal)', simpleMeaning: 'Customers who owe money TO us (Current Asset)' },
      { english: 'Creditors', tamil: 'கடனீந்தோர் (Kadaneendhor)', simpleMeaning: 'Suppliers to whom WE owe money (Current Liability)' },
      { english: 'Bad Debts', tamil: 'வாராக்கடன் (Vaaraakkadan)', simpleMeaning: 'Uncollectible customer balance written off as a loss' },
      { english: 'Discount (Trade / Cash)', tamil: 'தள்ளுபடி (வியாபார / ரொக்க தள்ளுபடி)', simpleMeaning: 'Price reduction on invoice (unrecorded) vs early-pay waiver (recorded)' },
      { english: 'Loan & Interest', tamil: 'கடன் மற்றும் வட்டி (Kadan & Vatti)', simpleMeaning: 'EMI split: Principal lowers Loan Liability + Interest is P&L Expense' },
      { english: 'Stock / Inventory', tamil: 'சரக்கு இருப்பு (Sarakku Iruppu)', simpleMeaning: 'Unsold goods meant for resale (valued lower of Cost or Market Price)' }
    ],
    whatIsWhat: [
      {
        term: 'Cash vs Credit Sales & Purchases',
        tamilTerm: 'ரொக்க / கடன் விற்பனை மற்றும் கொள்முதல்',
        meaning: 'Immediate Cash/UPI/Cheque settles Cash/Bank today; Credit creates a Debtor (Sales) or Creditor (Purchases). Receipts (F6) & Payments (F5) clear those pending party balances later!',
        tamilMeaning: 'உடனடிப் பணம்/UPI என்றால் Cash/Bank; பின்னால் பணம் தருவதாக இருந்தால் நபர் பெயர் (Debtor/Creditor). பின்பு பணம் பெறும்போது F6 Receipt போட வேண்டும்.',
        example: 'Receipt from Vetri School later: Bank Dr | To Vetri School Cr (NEVER Sales again!).'
      },
      {
        term: 'Debtors vs Creditors',
        tamilTerm: 'கடனாளிகள் (Debtors) vs கடனீந்தோர் (Creditors)',
        meaning: 'Sundry Debtors = Customers owing US (Asset, Dr). Sundry Creditors = Suppliers we owe THEM (Liability, Cr). Unrecoverable debtor amount = Bad Debts (Loss).',
        tamilMeaning: 'நமக்குப் பணம் தர வேண்டிய வாடிக்கையாளர்கள் = கடனாளிகள் (சொத்து). நாம் பணம் தர வேண்டிய சப்ளையர்கள் = கடனீந்தோர் (பொறுப்பு).',
        example: 'D = Debtor = Debit/Asset | C = Creditor = Credit/Liability.'
      },
      {
        term: 'Discounts (Trade vs Cash) & Returns',
        tamilTerm: 'தள்ளுபடி & சரக்குத் திருப்பம்',
        meaning: 'Trade Discount is cut straight on bill price (NO ledger entry!). Cash Discount Allowed (Expense Dr) & Received (Gain Cr) ARE recorded. Credit Returns use Debit Note (Purchase) / Credit Note (Sales).',
        tamilMeaning: 'வியாபாரத் தள்ளுபடி (Trade Discount) கணக்கில் வராது. ரொக்கத் தள்ளுபடி (Cash Discount) லாப-நஷ்டத்தில் வரும்.',
        example: 'Paid ₹9,700 cash in full settlement of ₹10,000 → Discount Received Cr ₹300.'
      },
      {
        term: 'Bank Transactions & Bounced Cheques',
        tamilTerm: 'வங்கிப் பரிவர்த்தனைகள் & காசோலைத் திரும்புதல் (Bounce)',
        meaning: 'Money entering Bank = Dr Bank; Bank Charges deducted = Bank Charges Dr | To Bank Cr. If a deposited customer cheque BOUNCES → Reverse immediately (`Customer Dr | To Bank Cr`)!',
        tamilMeaning: 'வங்கியில் பணம் வந்தால் பற்று, கட்டணம் பிடித்தால் செலவு. காசோலை Bounce ஆனால் மீண்டும் வாடிக்கையாளர் பெயரில் பற்று வைக்க வேண்டும்.',
        example: 'Monthly BRS matches Tally Bank Ledger against official Bank Statement.'
      },
      {
        term: 'Loans, Interest & Inventory Basics',
        tamilTerm: 'கடன், வட்டி மற்றும் சரக்கு இருப்பு (Stock)',
        meaning: 'Taking a Loan is Liability (Cr Loan). Monthly EMI splits into Principal (Dr Loan Liability) + Interest (Dr Expense in P&L). Closing Stock is valued at Cost OR Market Price, WHICHEVER IS LOWER!',
        tamilMeaning: 'EMI கட்டும்போது அசல் (Principal) கடன் தொகையைக் குறைக்கும்; வட்டி (Interest) P&L செலவாகும். இறுதிச் சரக்கு அடக்க விலை அல்லது சந்தை விலையில் எது குறைவோ அதில் மதிப்பிடப்படும்.',
        example: '₹9,500 EMI = ₹7,500 Loan Principal Dr + ₹2,000 Interest Expense Dr | To Bank ₹9,500.'
      }
    ],
    diagram: {
      title: 'Tally Voucher Shortcuts for Every Daily Shop Transaction',
      type: 'table',
      headers: ['Transaction Type (பரிவர்த்தனை)', 'Voucher Key', 'Quick Entry Logic'],
      rows: [
        ['Cash / Bank Deposit or ATM Cash Withdrawal (எதிர் பதிவு)', 'F4 Contra', 'Bank Dr / Cash Cr OR Cash Dr / Bank Cr'],
        ['Paying Rent, Salary, Bills, or Suppliers (செலுத்துதல்)', 'F5 Payment', 'Expense or Creditor Dr | To Cash / Bank Cr'],
        ['Receiving Customer Dues or Loan/Capital (பெறுதல்)', 'F6 Receipt', 'Cash / Bank Dr | To Debtor / Capital / Loan Cr'],
        ['Non-Cash Adjustments, Depreciation, Bad Debts', 'F7 Journal', 'Depreciation / Bad Debts Dr | To Asset / Debtor Cr'],
        ['Cash or Credit Sales Bills (விற்பனை)', 'F8 Sales', 'Cash / Bank / Debtor Dr | To Sales (+ Output GST)'],
        ['Cash or Credit Stock Purchase Bills (கொள்முதல்)', 'F9 Purchase', 'Purchases (+ Input GST) Dr | To Cash / Bank / Creditor'],
        ['Purchase Return / Sales Return (திருப்பம்)', 'Alt+F5 / Alt+F6', 'Debit Note (Supplier) / Credit Note (Customer)']
      ]
    },
    shopStory: 'Notice how ALL 9 transaction types happen every week at Alpha Fly Computer Education—selling laptops by UPI (F8), buying distributors’ stock on credit (F9), depositing evening cash in SBI (F4), paying rent (F5), collecting school cheques (F6), returning 1 faulty RAM stick (Alt+F5), and splitting monthly Mudra loan EMI into Principal + Interest!',
    quickPractice: [
      { q: '1. A customer’s ₹8,000 cheque bounced at SBI Bank. What reversal entry do you pass?', a: 'Customer A/c Dr. ₹8,000 | To SBI Bank A/c ₹8,000 (restoring the customer’s pending balance).' },
      { q: '2. On March 31, unsold laptops cost ₹32,000 each, but new market price dropped to ₹28,000. Which value enters Closing Stock?', a: '₹28,000 each (Cost or Market Price, whichever is LOWER).' }
    ],
    quiz: [
      { q: 'When Vetri School pays ₹20,000 via NEFT to settle last month’s credit bill, which account is Credited?', opts: ['Sales A/c again', 'Vetri School A/c (to clear their Debtor balance)', 'Purchases A/c', 'Rent A/c'], ans: 1, exp: 'Credit Sales already recorded Sales last month; today’s F6 Receipt credits Vetri School.' },
      { q: 'Which type of discount (தள்ளுபடி) is deducted on the bill price WITHOUT opening a discount ledger?', opts: ['Cash Discount Allowed', 'Trade Discount (வியாபாரத் தள்ளுபடி)', 'Cash Discount Received', 'Bank Discount'], ans: 1, exp: 'Trade Discounts reduce the invoice value directly and never appear as separate ledgers.' },
      { q: 'In a ₹10,000 Loan EMI (₹8,000 Principal + ₹2,000 Interest), where does the ₹2,000 Interest go?', opts: ['Subtracted from Loan Balance', 'Profit & Loss Debit as Interest Expense (வட்டி செலவு)', 'Sales Revenue', 'Drawings'], ans: 1, exp: 'Principal reduces the Balance Sheet Loan Liability; Interest is an Expense in P&L.' },
      { q: 'How should Closing Inventory/Stock (இறுதிச் சரக்கு) be valued at year-end?', opts: ['Highest selling MRP', 'Cost Price or Market Price, WHICHEVER IS LOWER', 'Double purchase cost', 'Zero'], ans: 1, exp: 'Accounting Prudence requires valuing Closing Stock at lower of Cost or Net Realizable Market Value.' },
      { q: 'Which Tally Prime keys represent Payment (செலுத்துதல்) and Receipt (பெறுதல்) vouchers?', opts: ['F8 & F9', 'F5 (Payment) & F6 (Receipt)', 'F4 & F7', 'Alt+F5 & Alt+F6'], ans: 1, exp: 'F5 records Payments out; F6 records Receipts in.' }
    ]
  },
  {
    id: 'bt_t11',
    topicNumber: 11,
    title: 'Introduction to GST',
    tamilTitle: 'GST அறிமுகம் (சரக்கு மற்றும் சேவை வரி)',
    readTime: '6 min • What is What',
    oneLineSummary: 'GST is India’s unified indirect tax (0%, 5%, 12%, 18%, 28%): charge CGST+SGST inside your state or IGST across states, track 15-digit GSTIN, and pay only Output GST minus Input Tax Credit!',
    keyTermsTamil: [
      { english: 'GST', tamil: 'சரக்கு மற்றும் சேவை வரி (Sarakku matrum Sevai Vari)', simpleMeaning: 'One Nation One Tax (1 July 2017) replacing VAT, Excise & Service Tax' },
      { english: 'CGST & SGST', tamil: 'மத்திய வரி & மாநில வரி', simpleMeaning: 'Split 50/50 on same-state sales (e.g. 9% + 9% inside Tamil Nadu)' },
      { english: 'IGST', tamil: 'ஒருங்கிணைந்த சரக்கு மற்றும் சேவை வரி', simpleMeaning: 'Single full-rate tax on cross-state sales (e.g. Karnataka → Tamil Nadu)' },
      { english: 'Input GST', tamil: 'உள்ளீட்டு வரி (Ulleettu Vari)', simpleMeaning: 'GST paid when buying stock/services (Asset Credit)' },
      { english: 'Output GST', tamil: 'வெளியீட்டு வரி (Veliyettu Vari)', simpleMeaning: 'GST collected on sales bills (Payable to Government)' },
      { english: 'Input Tax Credit (ITC)', tamil: 'உள்ளீட்டு வரி வரவு', simpleMeaning: 'Net GST Payable = Output GST − Eligible Input GST paid' },
      { english: 'GSTIN', tamil: 'ஜி.எஸ்.டி அடையாள எண்', simpleMeaning: '15-character ID: 2 State digits + 10 PAN + Entity + Z + Check' },
      { english: 'Tax Invoice', tamil: 'வரி விலைப்பட்டியல் / வரி ரசீது', simpleMeaning: 'Official GST bill showing GSTIN, HSN/SAC & tax breakup' }
    ],
    whatIsWhat: [
      {
        term: 'What is GST & Why Introduced?',
        tamilTerm: 'GST என்றால் என்ன? ஏன் வந்தது?',
        meaning: 'Goods & Services Tax (1 July 2017) replaced 17+ messy taxes (VAT, Excise, Service Tax, CST) to end "tax-on-tax" cascading and border delays. Collected GST belongs to Govt (NOT income!).',
        tamilMeaning: 'பழைய VAT, Excise, Service Tax போன்ற பல வரிகளை நீக்கி "வரி மேல் வரி" சுமையை ஒழித்த இந்தியாவின் ஒரே மறைமுக வரி முறை.',
        example: 'Goods use HSN codes (8471 Laptops); Services use SAC codes (9987 PC Repairs).'
      },
      {
        term: 'CGST + SGST vs IGST',
        tamilTerm: 'மத்திய (CGST) + மாநில (SGST) vs ஒருங்கிணைந்த வரி (IGST)',
        meaning: 'Same State (Intra-State, e.g. TN → TN) splits 50/50 into CGST + SGST (9% + 9%). Different States (Inter-State, e.g. Karnataka → TN) uses single 18% IGST!',
        tamilMeaning: 'ஒரே மாநிலத்திற்குள் விற்றால் வரி பாதியாகப் பிரிந்து CGST + SGST ஆகும்; வேறு மாநிலத்தில் வாங்கி/விற்றால் IGST ஆகும்.',
        example: 'That is why choosing State = Tamil Nadu in Tally Company Setup is critical!'
      },
      {
        term: 'Input GST vs Output GST',
        tamilTerm: 'உள்ளீட்டு வரி (Input) vs வெளியீட்டு வரி (Output)',
        meaning: 'Input GST = GST paid ON PURCHASES (Debit / Asset Credit). Output GST = GST collected ON SALES (Credit / Liability Payable). All live under Tally Group "Duties & Taxes".',
        tamilMeaning: 'சரக்கு வாங்கும்போது நாம் கட்டும் வரி = Input GST. விற்கும்போது வாடிக்கையாளரிடம் வசூலிக்கும் வரி = Output GST.',
        example: 'Paid ₹5,400 Input GST buying laptop; collected ₹6,480 Output GST selling it.'
      },
      {
        term: 'GSTIN, Tax Invoice & Rate Slabs',
        tamilTerm: 'GSTIN எண், வரி ரசீது & வரி விகிதங்கள்',
        meaning: 'GSTIN = 15 characters [2 State Code + 10 PAN + 1 + Z + Checksum]. Regular dealers issue a Tax Invoice (with HSN, Taxable Value & tax split). Tech laptops/repairs sit mainly at 18% GST (Slabs: 0, 5, 12, 18, 28%).',
        tamilMeaning: '15 இலக்க GSTIN எண்ணில் முதல் 2 எண் மாநிலக் குறியீடு (தமிழ்நாடு = 33), அடுத்த 10 எழுத்து PAN எண். கணினிப் பொருட்களுக்குப் பெரும்பாலும் 18% GST.',
        example: '33AAACA1234A1Z5 → Starts with "33" = Tamil Nadu!'
      },
      {
        term: 'Input Tax Credit (ITC)',
        tamilTerm: 'உள்ளீட்டு வரி வரவு (Input Tax Credit)',
        meaning: 'Pay Government ONLY the difference: Net GST Payable = Output GST − Eligible Input GST (ITC)! (Requires valid Tax Invoice, business use, & supplier’s GSTR filing).',
        tamilMeaning: 'விற்பனையில் வசூலித்த வரியிலிருந்து (Output), கொள்முதலில் ஏற்கனவே கட்டிய வரியைக் (Input) கழித்து மீதித் தொகையை மட்டும் அரசுக்குச் செலுத்தும் சலுகை.',
        example: '₹6,480 Output − ₹5,400 Input ITC = Pay ONLY ₹1,080 cash to GST portal!'
      }
    ],
    diagram: {
      title: 'CGST + SGST vs IGST & Input Tax Credit (ITC) Flow',
      type: 'gst_flow',
      baseAmount: '₹40,000 Laptop (18% GST = ₹7,200)',
      intra: {
        title: '🏠 Same State (ஒரே மாநிலம்: TN → TN)',
        subtitle: 'Alpha Fly Computer Education sells in Madurai, TN',
        taxes: ['CGST @ 9%: ₹3,600', 'SGST @ 9%: ₹3,600'],
        totalTax: 'Total Output GST: ₹7,200',
        grandTotal: 'Tax Invoice Total: ₹47,200'
      },
      inter: {
        title: '🚚 Cross-State (வேறு மாநிலம்: KA → TN)',
        subtitle: 'Alpha Fly Computer Education buys from Bengaluru, KA',
        taxes: ['IGST @ 18%: ₹7,200', 'Zero CGST / SGST'],
        totalTax: 'Claimed as Input Tax Credit (ITC): ₹7,200',
        grandTotal: 'Offsets future Output GST rupee-for-rupee!'
      }
    },
    shopStory: 'With GST & ITC clear, Ramesh’s foundation is 100% complete! When he now steps into Day 1 of Tally Prime, setting up Company GSTIN (`33...`), `Duties & Taxes` ledgers (`Input/Output CGST, SGST, IGST`), and F8/F9 Tax Invoices will feel completely effortless.',
    quickPractice: [
      { q: '1. Alpha Fly Computer Education (33-TN) buys ₹50,000 monitors from Mumbai (27-MH) at 18% GST. Which GST appears on the purchase bill?', a: '18% IGST = ₹9,000 (Total ₹59,000) — Inter-State supply because 33 ≠ 27!' },
      { q: '2. Month Output GST collected = ₹14,000; Valid Input GST paid = ₹10,500. How much cash GST is payable?', a: '₹14,000 − ₹10,500 = ₹3,500 Net GST Payable!' }
    ],
    quiz: [
      { q: 'Alpha Fly Computer Education (Tamil Nadu) sells an 18% GST printer to a buyer in Chennai (Tamil Nadu). Which taxes apply?', opts: ['18% IGST', '9% CGST + 9% SGST', '18% CGST + 18% SGST', 'Zero tax'], ans: 1, exp: 'Intra-state supplies split the GST rate 50/50 into CGST and SGST.' },
      { q: 'What do the FIRST TWO digits of a 15-character GSTIN (like "33") tell you?', opts: ['The tax rate', 'The State Code (e.g., 33 = Tamil Nadu)', 'Shop year', 'Invoice count'], ans: 1, exp: 'Digits 1–2 identify the state; digits 3–12 hold the business PAN.' },
      { q: 'How does a registered business calculate Net GST Payable to the government?', opts: ['Output GST + Input GST', 'Output GST Collected − Eligible Input GST Paid (ITC)', 'Sales × 28%', 'Purchase Cost only'], ans: 1, exp: 'Input Tax Credit (ITC) subtracts GST already paid on purchases from Output GST collected on sales.' },
      { q: 'Which GST slab applies to most laptops, desktops, peripherals, and PC repair services?', opts: ['0%', '5%', '18% (9% CGST + 9% SGST)', '28%'], ans: 2, exp: 'Most IT hardware and computer services sit in the 18% GST slab.' },
      { q: 'Why was GST introduced to replace VAT, Excise, CST, and Service Tax?', opts: ['To increase border checkposts', 'To eliminate "Tax-on-Tax" cascading and unify India into one transparent market with seamless ITC', 'To ban printed invoices', 'Only for big factories'], ans: 1, exp: 'GST removed cascading tax-on-tax and enabled unified Input Tax Credit across states and services.' }
    ]
  }
];
