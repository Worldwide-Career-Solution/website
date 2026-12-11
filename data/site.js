
/* =====================================================================
   সাইটের মূল তথ্য: ফোন, ইমেইল, ঠিকানা, সার্ভিস, ট্যুর, ফর্ম।
   এখানে বদলালে পুরো সাইট (হেডার, ফুটার, কন্টাক্ট, WhatsApp, PDF) আপডেট হবে।
   প্রতিটি লেখা ["বাংলা", "English"] আকারে।
   দেশের তথ্য আলাদা ফাইলে: data/countries.js
   ===================================================================== */
window.SITE = {
  name: ["ওয়ার্ল্ডওয়াইড ক্যারিয়ার সলিউশন", "Worldwide Career Solution"],
  short: "WCS",
  domain: "www.worldwidecareersolution.com",
  tagline: ["পৃথিবী অপেক্ষা করছে, চলুন পৌঁছে দিই।", "The world is waiting. Let's get you there."],

  /* WhatsApp: ফর্মের সব তথ্য এই নম্বরে যায় (দেশ কোড সহ, + ছাড়া) */
  whatsapp: "8801408200200",

  /* ফোন নম্বর: প্রতিটির নিজস্ব কল ও WhatsApp বাটন থাকবে */
  phones: [
    { num: "+8801408200200", show: "+880 1408-200200" },
    { num: "+8801940904090", show: "+880 1940-904090" }
  ],
  email: "worldwidecareersolution@gmail.com",
  facebook: "https://www.facebook.com/WorldwideCareerSolutions",
  address: [
    "৬৮/৬৯ গ্রিন রোড, কনসেপ্ট টাওয়ার (২য় তলা), শপ ২২৫/২২৬, ঢাকা-১২০৫",
    "68/69 Green Road, Concept Tower (2nd floor), Shop 225/226, Dhaka-1205, Bangladesh"
  ],
  mapLink: "https://www.google.com/maps/search/?api=1&query=68%2F69+Concept+Tower+Panthapath+Dhaka",

  /* মেনুর পেজগুলো। suggest:1 হলে অন্য পেজের নিচে "আরও দেখুন" এ আসবে */
  pages: [
    { id: "student",  href: "student-visa.html",  icon: "graduation-cap",   suggest: 1, title: ["স্টুডেন্ট ভিসা", "Student Visa"],            text: ["পড়াশোনার জন্য বিদেশ যাত্রা", "Study abroad, guided end to end"] },
    { id: "tourist",  href: "tourist-visa.html",  icon: "passport",         suggest: 1, title: ["ট্যুরিস্ট ভিসা", "Tourist Visa"],            text: ["ভ্রমণ ও ভিজিটের ভিসা", "Visit and travel visas"] },
    { id: "air",      href: "air-tickets.html",   icon: "plane-departure",  suggest: 1, title: ["এয়ার টিকেট", "Air Tickets"],                 text: ["সাশ্রয়ী ফ্লাইট বুকিং", "Affordable flight booking"] },
    { id: "tours",    href: "tour-packages.html", icon: "umbrella-beach",   suggest: 1, title: ["ট্যুর প্যাকেজ", "Tour Packages"],            text: ["ফ্যামিলি ও গ্রুপ ট্যুর", "Family and group tours"] },
    { id: "docs",     href: "documentation.html", icon: "clipboard-check",  suggest: 0, title: ["ডকুমেন্টেশন ও কনসালটেন্সি", "Documentation & Consultancy"], text: ["কাগজপত্র প্রস্তুতি ও পরামর্শ", "Paperwork and expert advice"] },
    { id: "forms",    href: "forms.html",         icon: "file-signature",   suggest: 0, title: ["ফর্ম ও চেকলিস্ট", "Forms & Checklists"],    text: ["লেটারহেডে PDF ডাউনলোড", "Letterhead PDFs to download"] },
    { id: "about",    href: "about.html",         icon: "circle-info",      suggest: 0, title: ["আমাদের সম্পর্কে", "About Us"],              text: ["আমরা কারা", "Who we are"] },
    { id: "contact",  href: "contact.html",       icon: "headset",          suggest: 0, title: ["যোগাযোগ", "Contact"],                       text: ["কল, WhatsApp বা অফিসে আসুন", "Call, WhatsApp or visit"] }
  ],

  /* ট্যুর প্যাকেজ */
  tours: [
    { iso: "th", name: ["থাইল্যান্ড", "Thailand"],   cities: "Bangkok · Pattaya · Phuket",
      text: ["এয়ার টিকেট, হোটেল বুকিং ও সাইটসিইং সহ প্যাকেজ সাপোর্ট।", "Air tickets, hotel booking and sightseeing support in one package."],
      tags: [["এয়ার টিকেট", "Air ticket"], ["হোটেল", "Hotel"], ["সাইটসিইং", "Sightseeing"]] },
    { iso: "my", name: ["মালয়েশিয়া", "Malaysia"],  cities: "Kuala Lumpur · Genting · Langkawi",
      text: ["দ্রুত ই-ভিসা প্রসেসিং ও ফ্যামিলির জন্য কাস্টমাইজড প্যাকেজ।", "Fast e-visa processing and packages tailored for families."],
      tags: [["ই-ভিসা", "e-Visa"], ["ফ্যামিলি", "Family"], ["কাস্টম প্ল্যান", "Custom plan"]] },
    { iso: "sg", name: ["সিঙ্গাপুর", "Singapore"],  cities: "Marina Bay · Sentosa Island",
      text: ["প্রিমিয়াম হোটেল রিজার্ভেশন ও গাইড সাপোর্ট।", "Premium hotel reservations and guide support."],
      tags: [["প্রিমিয়াম হোটেল", "Premium hotel"], ["গাইড", "Guide"]] }
  ],

  /* ডকুমেন্টেশন ও কনসালটেন্সি */
  docs: [
    { icon: "clipboard-check", t: ["কাগজপত্র যাচাই", "Document check"],            d: ["ভিসা আবেদনের আগে সব কাগজ মিলিয়ে দেখা।", "We verify every paper before you apply."] },
    { icon: "file-lines",      t: ["ফাইল গোছানো", "File preparation"],              d: ["দূতাবাসের চাহিদা অনুযায়ী ফাইল সাজিয়ে দেওয়া।", "Your file arranged the way embassies expect."] },
    { icon: "file-signature",  t: ["স্পন্সর ও কভার লেটার", "Sponsor & cover letters"], d: ["প্রয়োজনীয় চিঠির খসড়া ও ফরম্যাটিং।", "Drafting and formatting of the letters you need."] },
    { icon: "graduation-cap",  t: ["স্টুডেন্ট কনসালটেন্সি", "Student consultancy"], d: ["দেশ, বিশ্ববিদ্যালয় ও কোর্স নির্বাচনে পরামর্শ।", "Advice on choosing country, university and course."] },
    { icon: "eye",             t: ["চূড়ান্ত রিভিউ", "Final review"],               d: ["জমা দেওয়ার আগে পুরো ফাইলের শেষ পরীক্ষা।", "One last look at the whole file before submission."] }
  ],

  /* আমাদের সম্পর্কে: তিনটি মূল কথা */
  values: [
    { icon: "headset",        t: ["সরাসরি কথা", "Straight talk"],  d: ["কী লাগবে, কত সময় লাগবে, শুরুতেই পরিষ্কার জানাই।", "What you need and how long it takes, clear from day one."] },
    { icon: "clipboard-check", t: ["গোছানো কাগজ", "Tidy paperwork"], d: ["প্রতিটি দেশের জন্য আলাদা চেকলিস্ট, লেটারহেডে প্রস্তুত।", "A separate checklist for every country, ready on letterhead."] },
    { icon: "globe",          t: ["শুরু থেকে শেষ", "Start to finish"], d: ["কনসালটেন্সি, ভিসা, টিকেট আর ট্যুর, সবই এক জায়গায়।", "Consultancy, visa, tickets and tours in one place."] }
  ],

  /* ===================================================================
     ফর্ম ও এগ্রিমেন্ট: লেটারহেডে প্রিন্টের জন্য।
     নতুন ফর্ম যোগ করতে একটা { ... } ব্লক কপি করে blocks বদলান।
     blocks এর ধরন:
       fields  : লেবেল + লাইন (cols: ১ বা ২)
       check   : টিক বক্স অপশন
       text    : সাধারণ অনুচ্ছেদ
       heading : উপশিরোনাম
       clauses : নম্বর দেওয়া ধারা
       table   : ছক (rows: সারির সংখ্যা)
       sign    : স্বাক্ষরের লাইন
       space   : ফাঁকা জায়গা (h)
     =================================================================== */
  forms: [
    { id: "client-info", icon: "clipboard-check",
      title: ["ক্লায়েন্ট ইনফরমেশন ফর্ম", "Client Information Form"],
      desc: ["আবেদনকারীর প্রাথমিক তথ্য ও পরামর্শের জন্য", "Applicant details for first consultation"],
      blocks: [
        { t: "fields", cols: 2, items: [["পূর্ণ নাম", "Full name"], ["জন্ম তারিখ", "Date of birth"], ["পিতার নাম", "Father's name"], ["মাতার নাম", "Mother's name"], ["মোবাইল / WhatsApp", "Mobile / WhatsApp"], ["ইমেইল", "Email"], ["পাসপোর্ট নম্বর", "Passport number"], ["পেশা", "Occupation"]] },
        { t: "fields", cols: 1, items: [["বর্তমান ঠিকানা", "Present address"], ["সর্বশেষ শিক্ষাগত যোগ্যতা", "Highest education"]] },
        { t: "fields", cols: 2, items: [["গন্তব্য দেশ", "Destination country"], ["কাঙ্ক্ষিত যাত্রার সময়", "Preferred travel time"]] },
        { t: "check", label: ["সার্ভিসের ধরন", "Service required"], options: [["স্টুডেন্ট ভিসা", "Student visa"], ["ট্যুরিস্ট ভিসা", "Tourist visa"], ["এয়ার টিকেট", "Air ticket"], ["ট্যুর প্যাকেজ", "Tour package"], ["ডকুমেন্টেশন", "Documentation"]] },
        { t: "fields", cols: 1, items: [["অতিরিক্ত তথ্য / মন্তব্য", "Additional notes"], ["", ""]] },
        { t: "sign", items: [["আবেদনকারীর স্বাক্ষর", "Applicant's signature"], ["কর্তৃপক্ষের স্বাক্ষর", "Authorized signature"]] }
      ] },

    { id: "doc-receipt", icon: "passport",
      title: ["পাসপোর্ট ও ডকুমেন্ট রিকুইজিশন ফর্ম", "Passport & Document Requisition Form"],
      desc: ["জমা নেওয়া ও ফেরত দেওয়া কাগজের হিসাব", "Record of documents received and returned"],
      blocks: [
        { t: "fields", cols: 2, items: [["আবেদনকারীর নাম", "Applicant's name"], ["পাসপোর্ট নম্বর", "Passport number"], ["ইস্যুর তারিখ", "Date of issue"], ["মেয়াদ শেষের তারিখ", "Date of expiry"], ["মোবাইল", "Mobile"], ["গন্তব্য দেশ", "Destination country"]] },
        { t: "heading", text: ["গ্রহণ করা ডকুমেন্টের তালিকা", "Documents received"] },
        { t: "table", cols: [["ক্রম", "No."], ["ডকুমেন্টের নাম", "Document"], ["অরিজিনাল / কপি", "Original / Copy"], ["মন্তব্য", "Remarks"]], widths: [0.1, 0.45, 0.22, 0.23], rows: 7 },
        { t: "fields", cols: 2, items: [["গ্রহণের তারিখ", "Date received"], ["ফেরত দেওয়ার তারিখ", "Date returned"]] },
        { t: "sign", items: [["জমাদানকারীর স্বাক্ষর", "Submitted by"], ["গ্রহণকারীর স্বাক্ষর", "Received by"]] }
      ] },

    { id: "service-agreement", icon: "file-signature",
      title: ["সার্ভিস এগ্রিমেন্ট", "Service Agreement"],
      desc: ["ক্লায়েন্ট ও প্রতিষ্ঠানের মধ্যে সেবার চুক্তিপত্র", "Agreement between client and company"],
      blocks: [
        { t: "fields", cols: 2, items: [["চুক্তির তারিখ", "Date of agreement"], ["ক্লায়েন্টের নাম", "Client's name"], ["ঠিকানা", "Address"], ["মোবাইল", "Mobile"], ["সার্ভিসের ধরন", "Service type"], ["গন্তব্য দেশ", "Destination country"], ["সম্মত সার্ভিস ফি", "Agreed service fee"], ["পরিশোধের পদ্ধতি", "Payment method"]] },
        { t: "heading", text: ["শর্তাবলি", "Terms"] },
        { t: "clauses", items: [
          ["ক্লায়েন্ট সত্য ও সম্পূর্ণ তথ্য এবং প্রয়োজনীয় সব কাগজপত্র সময়মতো প্রদান করবেন।", "The client will provide true and complete information and all required documents on time."],
          ["প্রতিষ্ঠান ফাইল প্রস্তুত, কাগজ যাচাই ও আবেদন জমার ক্ষেত্রে পেশাদার সহায়তা দেবে।", "The company will give professional support in preparing the file, checking documents and submitting the application."],
          ["ভিসা মঞ্জুর বা প্রত্যাখ্যানের সিদ্ধান্ত সংশ্লিষ্ট দূতাবাস বা কর্তৃপক্ষের। প্রতিষ্ঠান ভিসা প্রাপ্তির নিশ্চয়তা দেয় না।", "The visa decision rests solely with the embassy or authority. The company does not guarantee visa approval."],
          ["দূতাবাস বা সরকারি ফি আলাদা এবং সাধারণত অফেরতযোগ্য।", "Embassy and government fees are separate and are generally non-refundable."],
          ["সার্ভিস ফি ফেরতের শর্ত উভয় পক্ষের সম্মতিতে নিচে বা সংযুক্তিতে লিখিত থাকবে।", "Conditions for refund of the service fee, if any, are written below or attached with mutual consent."]
        ] },
        { t: "fields", cols: 1, items: [["বিশেষ শর্ত (যদি থাকে)", "Special conditions (if any)"], ["", ""]] },
        { t: "sign", items: [["ক্লায়েন্টের স্বাক্ষর", "Client's signature"], ["প্রতিষ্ঠানের পক্ষে", "For the company"]] }
      ] },

    { id: "money-receipt", icon: "file-lines",
      title: ["মানি রিসিট", "Money Receipt"],
      desc: ["টাকা গ্রহণের রশিদ", "Receipt for payment received"],
      blocks: [
        { t: "fields", cols: 2, items: [["রিসিট নম্বর", "Receipt no."], ["তারিখ", "Date"]] },
        { t: "fields", cols: 1, items: [["প্রাপ্তিস্বীকার: জনাব / জনাবা", "Received from Mr. / Ms."], ["টাকার পরিমাণ (অঙ্কে)", "Amount (in figures)"], ["টাকার পরিমাণ (কথায়)", "Amount (in words)"], ["বাবদ (সার্ভিসের বিবরণ)", "On account of (service)"]] },
        { t: "check", label: ["পরিশোধের মাধ্যম", "Payment mode"], options: [["নগদ", "Cash"], ["ব্যাংক", "Bank"], ["বিকাশ / নগদ", "bKash / Nagad"], ["অন্যান্য", "Other"]] },
        { t: "fields", cols: 2, items: [["মোট ফি", "Total fee"], ["বাকি", "Balance due"]] },
        { t: "sign", items: [["গ্রহণকারীর স্বাক্ষর ও সিল", "Received by (sign & seal)"], ["প্রদানকারীর স্বাক্ষর", "Paid by"]] }
      ] },

    { id: "authorization", icon: "stamp",
      title: ["অথরাইজেশন লেটার", "Authorization Letter"],
      desc: ["ক্লায়েন্টের পক্ষে কাগজ জমা বা সংগ্রহের অনুমতি", "Permission to submit or collect documents on behalf"],
      blocks: [
        { t: "fields", cols: 2, items: [["তারিখ", "Date"], ["পাসপোর্ট নম্বর", "Passport number"]] },
        { t: "text", text: ["আমি নিচে স্বাক্ষরকারী, আমার ভিসা আবেদন সংক্রান্ত কাগজপত্র জমা দেওয়া, গ্রহণ করা এবং এ বিষয়ে যোগাযোগ করার জন্য ওয়ার্ল্ডওয়াইড ক্যারিয়ার সলিউশন এবং তাদের প্রতিনিধিকে অনুমতি প্রদান করছি।", "I, the undersigned, authorize Worldwide Career Solution and its representative to submit and receive documents and to communicate on my behalf regarding my visa application."] },
        { t: "fields", cols: 1, items: [["আবেদনকারীর নাম", "Applicant's name"], ["প্রতিনিধির নাম", "Representative's name"], ["প্রতিনিধির NID / পরিচয়", "Representative's ID"], ["অনুমতির উদ্দেশ্য", "Purpose"]] },
        { t: "sign", items: [["আবেদনকারীর স্বাক্ষর", "Applicant's signature"], ["প্রতিনিধির স্বাক্ষর", "Representative's signature"]] }
      ] }
  ]
};
