
/* =====================================================================
   দেশভিত্তিক ডেটা: এই ফাইলই সাইটের "ব্যাকএন্ড"।
   এখানে বদলালে দেশের পেজ, সার্চ এবং লেটারহেড PDF চেকলিস্ট, সব নিজে আপডেট হয়।

   নতুন দেশ যোগ করতে নিচের যেকোনো একটা { ... } ব্লক কপি করে পেস্ট করুন।
   visas: student (স্টুডেন্ট), tourist (ট্যুরিস্ট/ভিজিট), business, immigration
   region: na (উত্তর আমেরিকা), eu (ইউরোপ), as (এশিয়া), me (মধ্যপ্রাচ্য), oc (ওশেনিয়া)
   iso: দুই অক্ষরের দেশের কোড (পতাকার জন্য), lat/lon: ম্যাপের জন্য
   req: প্রতিটি লাইন ["বাংলা", "English"]
   ===================================================================== */
window.COUNTRIES = [
  {
    id: "usa", iso: "us", region: "na", lat: 37.1, lon: -95.7,
    name: ["আমেরিকা", "USA"],
    visas: ["student", "tourist", "business"],
    time: ["৬০–৯০ দিন", "60–90 days"],
    req: [
      ["সর্বনিম্ন ৬ মাস মেয়াদের মূল পাসপোর্ট (পুরাতন পাসপোর্ট থাকলে সহ)", "Original passport valid for at least 6 months (plus any old passports)"],
      ["ছবি: ২ কপি (২x২ ইঞ্চি, সাদা ব্যাকগ্রাউন্ড, ডিজিটাল ও প্রিন্ট কপি)", "Photos: 2 copies (2x2 inch, white background, digital and printed)"],
      ["আবেদনকারীর জাতীয় পরিচয়পত্র (NID) অথবা জন্ম নিবন্ধনের কপি", "Applicant's National ID (NID) or birth registration copy"],
      ["বাবা ও মায়ের জাতীয় পরিচয়পত্র (NID)-এর কপি", "Copies of father's and mother's National ID (NID)"],
      ["ভ্যালিড মোবাইল নম্বর ও ব্যক্তিগত ইমেইল এড্রেস", "Valid mobile number and personal email address"],
      ["শিক্ষাগত যোগ্যতার সকল সার্টিফিকেট ও মার্কশিট (স্টুডেন্টদের জন্য)", "All educational certificates and mark sheets (for students)"],
      ["ব্যাংক স্টেটমেন্ট (গত ৬ মাসের) ও ব্যাংক সলভেন্সি সার্টিফিকেট", "Bank statement (last 6 months) and bank solvency certificate"],
      ["পুলিশ ক্লিয়ারেন্স সার্টিফিকেট (জরুরি ক্ষেত্রে প্রযোজ্য)", "Police clearance certificate (where applicable)"],
    ]
  },
  {
    id: "canada", iso: "ca", region: "na", lat: 56.1, lon: -106.3,
    name: ["কানাডা", "Canada"],
    visas: ["student", "tourist", "immigration"],
    time: ["৪৫–৯০ দিন", "45–90 days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদ) ও সকল পুরাতন পাসপোর্ট", "Original passport (valid at least 6 months) and all old passports"],
      ["ছবি: ২ কপি (৩৫/৪৫ মিমি, সাদা ব্যাকগ্রাউন্ড, ল্যাব প্রিন্ট)", "Photos: 2 copies (35x45 mm, white background, lab print)"],
      ["আবেদনকারী, পিতা ও মাতার NID কার্ডের পরিষ্কার স্ক্যান কপি", "Clear scanned copies of NID cards of applicant, father and mother"],
      ["সকল শিক্ষাগত সনদপত্র, মার্কশিট ও প্রশংসাপত্র", "All academic certificates, mark sheets and testimonials"],
      ["IELTS / PTE / TOEFL টেস্ট স্কোরকার্ড (যদি থাকে)", "IELTS / PTE / TOEFL score card (if available)"],
      ["স্পন্সরের ব্যাংক স্টেটমেন্ট (৬ মাস), সলভেন্সি ও ইনকাম সোর্স প্রুফ", "Sponsor's bank statement (6 months), solvency and income source proof"],
      ["পুলিশ ক্লিয়ারেন্স সার্টিফিকেট (অরিজিনাল কপি)", "Police clearance certificate (original copy)"],
    ]
  },
  {
    id: "uk", iso: "gb", region: "eu", lat: 54, lon: -2,
    name: ["যুক্তরাজ্য", "United Kingdom"],
    visas: ["student", "tourist"],
    time: ["১৫–৩০ দিন", "15–30 days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদসহ)", "Original passport (valid at least 6 months)"],
      ["ছবি: ৩৫/৪৫ মিমি পাসপোর্ট সাইজ ছবি (সাদা ব্যাকগ্রাউন্ড)", "Passport-size photos 35x45 mm (white background)"],
      ["আবেদনকারী ও পিতামাতার NID / জন্ম সনদ", "NID / birth certificate of applicant and parents"],
      ["শিক্ষাগত যোগ্যতার সকল সনদপত্র (সনদ, মার্কশিট, টেস্টিমোনিয়াল)", "All academic documents (certificates, mark sheets, testimonials)"],
      ["IELTS / MOI বা ইংরেজি দক্ষতার সনদ", "IELTS / MOI or other English proficiency proof"],
      ["২৮ দিনের মেচিউরড ব্যাংক সলভেন্সি ও স্টেটমেন্ট", "28-day matured bank solvency and statement"],
      ["টিবি (TB) টেস্ট সার্টিফিকেট ও পুলিশ ক্লিয়ারেন্স", "TB test certificate and police clearance"],
    ]
  },
  {
    id: "germany", iso: "de", region: "eu", lat: 51.2, lon: 10.4,
    name: ["জার্মানি", "Germany"],
    visas: ["tourist", "business"],
    time: ["১৫–১৭ কর্মদিবস", "15–17 working days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদ) এবং সকল পূর্বের পাসপোর্টের কপি", "Original passport (valid at least 6 months) and copies of all previous passports"],
      ["ছবি: ২ কপি (৩৫x৪৫ মিমি সাইজ, সাদা ব্যাকগ্রাউন্ড, ল্যাব প্রিন্ট)", "Photos: 2 copies (35x45 mm, white background, lab print)"],
      ["জাতীয় পরিচয়পত্র (NID) / স্মার্ট কার্ড এবং ম্যারেজ সার্টিফিকেট ও নিকাহনামা (বিবাহিতদের ক্ষেত্রে)", "NID / smart card, plus marriage certificate and Nikahnama (if married)"],
      ["ব্যক্তিগত ও কোম্পানির ব্যাংক স্টেটমেন্ট (বিগত ৬ মাসের) এবং ব্যাংক সলভেন্সি সার্টিফিকেট", "Personal and company bank statements (last 6 months) and bank solvency certificate"],
      ["চাকরিজীবীদের ক্ষেত্রে: অফিস NOC / সরকারি চাকরিজীবীদের GO Letter, স্যালারি স্লিপ, আইডি ও ভিজিটিং কার্ড", "If employed: office NOC (GO letter for government employees), salary slip, ID card and visiting card"],
      ["ব্যবসায়ীদের ক্ষেত্রে: হালনাগাদ ট্রেড লাইসেন্স, কোম্পানির ব্যাংক সলভেন্সি, ভিজিটিং কার্ড ও ব্ল্যাঙ্ক প্যাড", "If a business owner: updated trade license, company bank solvency, visiting card and blank letterhead pad"],
      ["ট্যাক্স ও সম্পদ: ই-টিন (e-TIN), বিগত ৩ বছরের ট্যাক্স রিটার্ন পেপার এবং অ্যাসেট ভ্যালুয়েশন ও সামারি", "Tax and assets: e-TIN, last 3 years' tax return papers, asset valuation and summary"],
      ["অবসরপ্রাপ্তদের ক্ষেত্রে: রিটায়ারমেন্ট সার্টিফিকেট / পেনশন বই এবং অন্যান্য আর্থিক প্রমাণাদি", "If retired: retirement certificate / pension book and other financial proof"],
    ]
  },
  {
    id: "austria", iso: "at", region: "eu", lat: 47.5, lon: 14.5,
    name: ["অস্ট্রিয়া", "Austria"],
    visas: ["tourist"],
    time: ["১৫–১৭ কর্মদিবস", "15–17 working days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদ) এবং সকল পূর্বের পাসপোর্টের কপি", "Original passport (valid at least 6 months) and copies of all previous passports"],
      ["ছবি: ২ কপি (৩৫x৪৫ মিমি সাইজ, সাদা ব্যাকগ্রাউন্ড, ল্যাব প্রিন্ট)", "Photos: 2 copies (35x45 mm, white background, lab print)"],
      ["জাতীয় পরিচয়পত্র (NID) / স্মার্ট কার্ড এবং ম্যারেজ সার্টিফিকেট ও নিকাহনামা (প্রযোজ্য ক্ষেত্রে)", "NID / smart card, plus marriage certificate and Nikahnama (where applicable)"],
      ["ব্যক্তিগত ও কোম্পানির ব্যাংক স্টেটমেন্ট (বিগত ৬ মাসের) এবং সলভেন্সি সার্টিফিকেট", "Personal and company bank statements (last 6 months) and solvency certificate"],
      ["চাকরিজীবীদের ক্ষেত্রে: অফিস NOC / সরকারি চাকরিজীবীদের GO Letter, স্যালারি সার্টিফিকেট, আইডি ও ভিজিটিং কার্ড", "If employed: office NOC (GO letter for government employees), salary certificate, ID card and visiting card"],
      ["ব্যবসায়ীদের ক্ষেত্রে: হালনাগাদ ট্রেড লাইসেন্স, কোম্পানির ব্যাংক সলভেন্সি, ভিজিটিং কার্ড ও ব্ল্যাঙ্ক প্যাড", "If a business owner: updated trade license, company bank solvency, visiting card and blank letterhead pad"],
      ["ট্যাক্স ও সম্পত্তি: ই-টিন (e-TIN), বিগত ৩ বছরের ট্যাক্স রিটার্ন পেপার এবং অ্যাসেট ভ্যালুয়েশন ও সামারি", "Tax and property: e-TIN, last 3 years' tax return papers, asset valuation and summary"],
      ["অবসরপ্রাপ্তদের ক্ষেত্রে: রিটায়ারমেন্ট সার্টিফিকেট / পেনশন বই এবং অন্যান্য আর্থিক প্রমাণাদি", "If retired: retirement certificate / pension book and other financial proof"],
    ]
  },
  {
    id: "france", iso: "fr", region: "eu", lat: 46.6, lon: 2.4,
    name: ["ফ্রান্স", "France"],
    visas: ["tourist"],
    time: ["১৫–১৭ কর্মদিবস", "15–17 working days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদ) এবং সকল পূর্বের পাসপোর্টের কপি", "Original passport (valid at least 6 months) and copies of all previous passports"],
      ["ছবি: ২ কপি (৩৫x৪৫ মিমি সাইজ, সাদা ব্যাকগ্রাউন্ড, ল্যাব প্রিন্ট)", "Photos: 2 copies (35x45 mm, white background, lab print)"],
      ["জাতীয় পরিচয়পত্র (NID) / স্মার্ট কার্ড এবং ম্যারেজ সার্টিফিকেট ও নিকাহনামা (বিবাহিতদের ক্ষেত্রে)", "NID / smart card, plus marriage certificate and Nikahnama (if married)"],
      ["ব্যক্তিগত ও কোম্পানির ব্যাংক স্টেটমেন্ট (বিগত ৬ মাসের) এবং ব্যাংক সলভেন্সি সার্টিফিকেট", "Personal and company bank statements (last 6 months) and bank solvency certificate"],
      ["চাকরিজীবীদের ক্ষেত্রে: অফিস NOC / সরকারি চাকরিজীবীদের GO Letter, স্যালারি স্লিপ, আইডি ও ভিজিটিং কার্ড", "If employed: office NOC (GO letter for government employees), salary slip, ID card and visiting card"],
      ["ব্যবসায়ীদের ক্ষেত্রে: হালনাগাদ ট্রেড লাইসেন্স, কোম্পানির ব্যাংক সলভেন্সি, ভিজিটিং কার্ড ও ব্ল্যাঙ্ক প্যাড", "If a business owner: updated trade license, company bank solvency, visiting card and blank letterhead pad"],
      ["ট্যাক্স ও সম্পদ: ই-টিন (e-TIN), বিগত ৩ বছরের ট্যাক্স রিটার্ন পেপার এবং অ্যাসেট ভ্যালুয়েশন ও সামারি", "Tax and assets: e-TIN, last 3 years' tax return papers, asset valuation and summary"],
      ["অবসরপ্রাপ্তদের ক্ষেত্রে: রিটায়ারমেন্ট সার্টিফিকেট / পেনশন বই এবং অন্যান্য আর্থিক প্রমাণাদি", "If retired: retirement certificate / pension book and other financial proof"],
    ]
  },
  {
    id: "greece", iso: "gr", region: "eu", lat: 39, lon: 22,
    name: ["গ্রীস", "Greece"],
    visas: ["tourist"],
    time: ["১৫–১৭ কর্মদিবস", "15–17 working days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদ) এবং সকল পূর্বের পাসপোর্টের কপি", "Original passport (valid at least 6 months) and copies of all previous passports"],
      ["ছবি: ২ কপি (৩৫x৪৫ মিমি সাইজ, সাদা ব্যাকগ্রাউন্ড, ল্যাব প্রিন্ট)", "Photos: 2 copies (35x45 mm, white background, lab print)"],
      ["জাতীয় পরিচয়পত্র (NID) / স্মার্ট কার্ড এবং ম্যারেজ সার্টিফিকেট ও নিকাহনামা (বিবাহিতদের ক্ষেত্রে)", "NID / smart card, plus marriage certificate and Nikahnama (if married)"],
      ["ব্যক্তিগত ও কোম্পানির ব্যাংক স্টেটমেন্ট (বিগত ৬ মাসের) এবং ব্যাংক সলভেন্সি সার্টিফিকেট", "Personal and company bank statements (last 6 months) and bank solvency certificate"],
      ["চাকরিজীবীদের ক্ষেত্রে: অফিস NOC / সরকারি চাকরিজীবীদের GO Letter, স্যালারি স্লিপ, আইডি ও ভিজিটিং কার্ড", "If employed: office NOC (GO letter for government employees), salary slip, ID card and visiting card"],
      ["ব্যবসায়ীদের ক্ষেত্রে: হালনাগাদ ট্রেড লাইসেন্স, কোম্পানির ব্যাংক সলভেন্সি, ভিজিটিং কার্ড ও ব্ল্যাঙ্ক প্যাড", "If a business owner: updated trade license, company bank solvency, visiting card and blank letterhead pad"],
      ["ট্যাক্স ও সম্পদ: ই-টিন (e-TIN), বিগত ৩ বছরের ট্যাক্স রিটার্ন পেপার এবং অ্যাসেট ভ্যালুয়েশন ও সামারি", "Tax and assets: e-TIN, last 3 years' tax return papers, asset valuation and summary"],
      ["অবসরপ্রাপ্তদের ক্ষেত্রে: রিটায়ারমেন্ট সার্টিফিকেট / পেনশন বই এবং অন্যান্য আর্থিক প্রমাণাদি", "If retired: retirement certificate / pension book and other financial proof"],
    ]
  },
  {
    id: "bulgaria", iso: "bg", region: "eu", lat: 42.7, lon: 25.5,
    name: ["বুলগেরিয়া", "Bulgaria"],
    visas: ["tourist"],
    time: ["১৫–১৭ কর্মদিবস", "15–17 working days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদ) এবং সকল পূর্বের পাসপোর্টের কপি", "Original passport (valid at least 6 months) and copies of all previous passports"],
      ["ছবি: ২ কপি (৩৫x৪৫ মিমি সাইজ, সাদা ব্যাকগ্রাউন্ড, ল্যাব প্রিন্ট)", "Photos: 2 copies (35x45 mm, white background, lab print)"],
      ["জাতীয় পরিচয়পত্র (NID) / স্মার্ট কার্ড এবং ম্যারেজ সার্টিফিকেট ও নিকাহনামা (বিবাহিতদের ক্ষেত্রে)", "NID / smart card, plus marriage certificate and Nikahnama (if married)"],
      ["ব্যক্তিগত ও কোম্পানির ব্যাংক স্টেটমেন্ট (বিগত ৬ মাসের) এবং ব্যাংক সলভেন্সি সার্টিফিকেট", "Personal and company bank statements (last 6 months) and bank solvency certificate"],
      ["চাকরিজীবীদের ক্ষেত্রে: অফিস NOC / সরকারি চাকরিজীবীদের GO Letter, স্যালারি স্লিপ, আইডি ও ভিজিটিং কার্ড", "If employed: office NOC (GO letter for government employees), salary slip, ID card and visiting card"],
      ["ব্যবসায়ীদের ক্ষেত্রে: হালনাগাদ ট্রেড লাইসেন্স, কোম্পানির ব্যাংক সলভেন্সি, ভিজিটিং কার্ড ও ব্ল্যাঙ্ক প্যাড", "If a business owner: updated trade license, company bank solvency, visiting card and blank letterhead pad"],
      ["ট্যাক্স ও সম্পদ: ই-টিন (e-TIN), বিগত ৩ বছরের ট্যাক্স রিটার্ন পেপার এবং অ্যাসেট ভ্যালুয়েশন ও সামারি", "Tax and assets: e-TIN, last 3 years' tax return papers, asset valuation and summary"],
      ["অবসরপ্রাপ্তদের ক্ষেত্রে: রিটায়ারমেন্ট সার্টিফিকেট / পেনশন বই এবং অন্যান্য আর্থিক প্রমাণাদি", "If retired: retirement certificate / pension book and other financial proof"],
    ]
  },
  {
    id: "albania", iso: "al", region: "eu", lat: 41.1, lon: 20.1,
    name: ["আলবেনিয়া", "Albania"],
    visas: ["tourist"],
    time: ["১৫–২০ কর্মদিবস", "15–20 working days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদ) এবং সকল পূর্বের পাসপোর্টের কপি", "Original passport (valid at least 6 months) and copies of all previous passports"],
      ["ছবি: ২ কপি (৩৫x৪৫ মিমি সাইজ, সাদা ব্যাকগ্রাউন্ড, ল্যাব প্রিন্ট)", "Photos: 2 copies (35x45 mm, white background, lab print)"],
      ["জাতীয় পরিচয়পত্র (NID) / স্মার্ট কার্ড এবং ম্যারেজ সার্টিফিকেট ও নিকাহনামা (বিবাহিতদের ক্ষেত্রে)", "NID / smart card, plus marriage certificate and Nikahnama (if married)"],
      ["ব্যক্তিগত ও কোম্পানির ব্যাংক স্টেটমেন্ট (বিগত ৬ মাসের) এবং ব্যাংক সলভেন্সি সার্টিফিকেট", "Personal and company bank statements (last 6 months) and bank solvency certificate"],
      ["চাকরিজীবীদের ক্ষেত্রে: অফিস NOC / সরকারি চাকরিজীবীদের GO Letter, স্যালারি স্লিপ, আইডি ও ভিজিটিং কার্ড", "If employed: office NOC (GO letter for government employees), salary slip, ID card and visiting card"],
      ["ব্যবসায়ীদের ক্ষেত্রে: হালনাগাদ ট্রেড লাইসেন্স, কোম্পানির ব্যাংক সলভেন্সি, ভিজিটিং কার্ড ও ব্ল্যাঙ্ক প্যাড", "If a business owner: updated trade license, company bank solvency, visiting card and blank letterhead pad"],
      ["ট্যাক্স ও সম্পদ: ই-টিন (e-TIN), বিগত ৩ বছরের ট্যাক্স রিটার্ন পেপার এবং অ্যাসেট ভ্যালুয়েশন ও সামারি", "Tax and assets: e-TIN, last 3 years' tax return papers, asset valuation and summary"],
      ["অবসরপ্রাপ্তদের ক্ষেত্রে: রিটায়ারমেন্ট সার্টিফিকেট / পেনশন বই এবং অন্যান্য আর্থিক প্রমাণাদি", "If retired: retirement certificate / pension book and other financial proof"],
    ]
  },
  {
    id: "montenegro", iso: "me", region: "eu", lat: 42.7, lon: 19.4,
    name: ["মন্টিনিগ্রো", "Montenegro"],
    visas: ["tourist"],
    time: ["১৫–২৫ কর্মদিবস", "15–25 working days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদ) এবং সকল পূর্বের পাসপোর্টের কপি", "Original passport (valid at least 6 months) and copies of all previous passports"],
      ["ছবি: ২ কপি (৩৫x৪৫ মিমি সাইজ, সাদা ব্যাকগ্রাউন্ড, ল্যাব প্রিন্ট)", "Photos: 2 copies (35x45 mm, white background, lab print)"],
      ["জাতীয় পরিচয়পত্র (NID) / স্মার্ট কার্ড এবং ম্যারেজ সার্টিফিকেট ও নিকাহনামা (বিবাহিতদের ক্ষেত্রে)", "NID / smart card, plus marriage certificate and Nikahnama (if married)"],
      ["ব্যক্তিগত ও কোম্পানির ব্যাংক স্টেটমেন্ট (বিগত ৬ মাসের) এবং ব্যাংক সলভেন্সি সার্টিফিকেট", "Personal and company bank statements (last 6 months) and bank solvency certificate"],
      ["চাকরিজীবীদের ক্ষেত্রে: অফিস NOC / সরকারি চাকরিজীবীদের GO Letter, স্যালারি স্লিপ, আইডি ও ভিজিটিং কার্ড", "If employed: office NOC (GO letter for government employees), salary slip, ID card and visiting card"],
      ["ব্যবসায়ীদের ক্ষেত্রে: হালনাগাদ ট্রেড লাইসেন্স, কোম্পানির ব্যাংক সলভেন্সি, ভিজিটিং কার্ড ও ব্ল্যাঙ্ক প্যাড", "If a business owner: updated trade license, company bank solvency, visiting card and blank letterhead pad"],
      ["ট্যাক্স ও সম্পদ: ই-টিন (e-TIN), বিগত ৩ বছরের ট্যাক্স রিটার্ন পেপার এবং অ্যাসেট ভ্যালুয়েশন ও সামারি", "Tax and assets: e-TIN, last 3 years' tax return papers, asset valuation and summary"],
      ["অবসরপ্রাপ্তদের ক্ষেত্রে: রিটায়ারমেন্ট সার্টিফিকেট / পেনশন বই এবং অন্যান্য আর্থিক প্রমাণাদি", "If retired: retirement certificate / pension book and other financial proof"],
    ]
  },
  {
    id: "serbia", iso: "rs", region: "eu", lat: 44, lon: 21,
    name: ["সার্বিয়া", "Serbia"],
    visas: ["tourist"],
    time: ["১৫–২৫ কর্মদিবস", "15–25 working days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদ) এবং সকল পূর্বের পাসপোর্টের কপি", "Original passport (valid at least 6 months) and copies of all previous passports"],
      ["ছবি: ২ কপি (৩৫x৪৫ মিমি সাইজ, সাদা ব্যাকগ্রাউন্ড, ল্যাব প্রিন্ট)", "Photos: 2 copies (35x45 mm, white background, lab print)"],
      ["জাতীয় পরিচয়পত্র (NID) / স্মার্ট কার্ড এবং ম্যারেজ সার্টিফিকেট ও নিকাহনামা (বিবাহিতদের ক্ষেত্রে)", "NID / smart card, plus marriage certificate and Nikahnama (if married)"],
      ["ব্যক্তিগত ও কোম্পানির ব্যাংক স্টেটমেন্ট (বিগত ৬ মাসের) এবং ব্যাংক সলভেন্সি সার্টিফিকেট", "Personal and company bank statements (last 6 months) and bank solvency certificate"],
      ["চাকরিজীবীদের ক্ষেত্রে: অফিস NOC / সরকারি চাকরিজীবীদের GO Letter, স্যালারি স্লিপ, আইডি ও ভিজিটিং কার্ড", "If employed: office NOC (GO letter for government employees), salary slip, ID card and visiting card"],
      ["ব্যবসায়ীদের ক্ষেত্রে: হালনাগাদ ট্রেড লাইসেন্স, কোম্পানির ব্যাংক সলভেন্সি, ভিজিটিং কার্ড ও ব্ল্যাঙ্ক প্যাড", "If a business owner: updated trade license, company bank solvency, visiting card and blank letterhead pad"],
      ["ট্যাক্স ও সম্পদ: ই-টিন (e-TIN), বিগত ৩ বছরের ট্যাক্স রিটার্ন পেপার এবং অ্যাসেট ভ্যালুয়েশন ও সামারি", "Tax and assets: e-TIN, last 3 years' tax return papers, asset valuation and summary"],
      ["অবসরপ্রাপ্তদের ক্ষেত্রে: রিটায়ারমেন্ট সার্টিফিকেট / পেনশন বই এবং অন্যান্য আর্থিক প্রমাণাদি", "If retired: retirement certificate / pension book and other financial proof"],
    ]
  },
  {
    id: "japan", iso: "jp", region: "as", lat: 36.2, lon: 138.2,
    name: ["জাপান", "Japan"],
    visas: ["student", "tourist"],
    time: ["২০–৪৫ দিন", "20–45 days"],
    req: [
      ["মূল পাসপোর্ট (৬ মাস মেয়াদসহ)", "Original passport (valid 6 months)"],
      ["ছবি: ২x২ ইঞ্চি ম্যাট পেপার ছবি (সাদা ব্যাকগ্রাউন্ড)", "Matte-paper photos, 2x2 inch (white background)"],
      ["আবেদনকারী ও পিতা-মাতার NID কার্ডের কপি", "NID copies of applicant and parents"],
      ["এসএসসি/এইচএসসি/ডিগ্রি সার্টিফিকেট ও মার্কশিট", "SSC / HSC / degree certificates and mark sheets"],
      ["জাপানি ভাষা পরীক্ষার সনদ (NAT / JLPT / J-Cert - প্রযোজ্য ক্ষেত্রে)", "Japanese language certificate (NAT / JLPT / J-Cert, where applicable)"],
      ["স্পন্সরের ব্যাংক স্টেটমেন্ট (৬ মাস) ও কর পরিশোধের সনদ", "Sponsor's bank statement (6 months) and tax payment certificate"],
    ]
  },
  {
    id: "malaysia", iso: "my", region: "as", lat: 4.2, lon: 102,
    name: ["মালয়েশিয়া", "Malaysia"],
    visas: ["student", "tourist"],
    time: ["৭–১৫ দিন", "7–15 days"],
    req: [
      ["মূল পাসপোর্টের স্ক্যান কপি (নূন্যতম ১ বছর মেয়াদ)", "Scanned copy of original passport (at least 1 year validity)"],
      ["ছবি: ৩৫/৪৫ মিমি সাইজের ডিজিটাল কপি (সাদা ব্যাকগ্রাউন্ড)", "Digital photo 35x45 mm (white background)"],
      ["আবেদনকারীর NID কার্ড অথবা জন্ম নিবন্ধন সার্টিফিকেট", "Applicant's NID card or birth registration certificate"],
      ["শিক্ষাগত যোগ্যতার সকল সার্টিফিকেট ও মার্কশিট", "All educational certificates and mark sheets"],
      ["ইমেইল এড্রেস ও সচল কন্টাক্ট নম্বর", "Email address and a working contact number"],
    ]
  },
  {
    id: "thailand", iso: "th", region: "as", lat: 15.8, lon: 101,
    name: ["থাইল্যান্ড", "Thailand"],
    visas: ["tourist"],
    time: ["৫–৭ কর্মদিবস", "5–7 working days"],
    req: [
      ["মূল পাসপোর্ট (সর্বনিম্ন ৬ মাস মেয়াদ) এবং সকল পূর্বের পাসপোর্ট", "Original passport (valid at least 6 months) and all previous passports"],
      ["ছবি: ২ কপি (৩৫x৪৫ মিমি সাইজ, সাদা ব্যাকগ্রাউন্ড, ল্যাব প্রিন্ট)", "Photos: 2 copies (35x45 mm, white background, lab print)"],
      ["জাতীয় পরিচয়পত্র (NID) অথবা স্মার্ট কার্ডের পরিষ্কার ফটোকপি", "Clear photocopy of NID or smart card"],
      ["ব্যাংক স্টেটমেন্ট (বিগত ৬ মাসের) এবং ব্যাংক সলভেন্সি সার্টিফিকেট", "Bank statement (last 6 months) and bank solvency certificate"],
      ["চাকরিজীবীদের ক্ষেত্রে: অফিস NOC, স্যালারি স্লিপ/সার্টিফিকেট, আইডি ও ভিজিটিং কার্ড", "If employed: office NOC, salary slip / certificate, ID card and visiting card"],
      ["ব্যবসায়ীদের ক্ষেত্রে: হালনাগাদ ট্রেড লাইসেন্স, কোম্পানির ব্যাংক সলভেন্সি ও ভিজিটিং কার্ড", "If a business owner: updated trade license, company bank solvency and visiting card"],
      ["শিক্ষার্থীদের ক্ষেত্রে: স্টুডেন্ট আইডি কার্ড, ছুটির অনুমোদন পত্র ও স্পন্সর ডকুমেন্টস", "If a student: student ID card, leave approval letter and sponsor documents"],
      ["অবসরপ্রাপ্ত/অন্যান্য: রিটায়ারমেন্ট বই/পেনশন সার্টিফিকেট, TIN ও ট্যাক্স পেপার (যদি থাকে)", "Retired / others: retirement book / pension certificate, TIN and tax papers (if available)"],
    ]
  },
];
