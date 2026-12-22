export type Item = { name: string; desc: string; price: string; badge?: string };
export const websites: Item[] = [
  { name: "Landing Page", desc: "1 page + WhatsApp button", price: "$80 once" },
  { name: "Business Website", desc: "5 pages", price: "$150 once" },
  { name: "Premium Website", desc: "10+ pages + Booking", price: "$250 once" },
  { name: "Online Shop", desc: "Cart + EcoCash / PayNow", price: "$400 + $20/mo" },
  { name: "Domain", desc: "Client pays", price: "$20/year" },
];
export const chatbots: Item[] = [
  { name: "Regular Bot", desc: "Answers FAQs, captures name + number", price: "$80 once" },
  { name: "AI Bot - Answer", desc: "Real AI, answers any question", price: "$250 + $40/mo" },
  { name: "AI Bot - Closer", desc: "Books, qualifies, closes deals", price: "$400 + $75/mo", badge: "BEST SELLER" },
  { name: "AI Bot - Pro", desc: "Shona/English + Reports + Memory", price: "$600 + $120/mo" },
];
export const software: Item[] = [
  { name: "Booking System", desc: "Clinic / Salon / Lodge", price: "$350 - $600" },
  { name: "School / Church System", desc: "Fees - Attendance - Students", price: "$500 - $900" },
  { name: "Business Dashboard", desc: "Sales - Clients - Stock view", price: "$600 - $1,200" },
  { name: "Mobile App (Android)", desc: "Simple app for your customers", price: "$800 - $1,500" },
  { name: "Full Custom Software", desc: "Quote per project", price: "$1,500+" },
];
export const pos: Item[] = [
  { name: "Simple POS", desc: "Sell - Receipt - Stock", price: "$300 + $25/mo" },
  { name: "POS + Staff + Stock", desc: "Multi-till", price: "$500 + $40/mo" },
  { name: "POS + Online Shop", desc: "Synced stock", price: "$800 + $50/mo" },
  { name: "POS Hardware", desc: "Printer, Scanner, Drawer", price: "$250 - $400" },
];
export const extras: Item[] = [
  { name: "Logo Design", desc: "Professional logo", price: "$40" },
  { name: "WhatsApp Catalogue Setup", desc: "Products on WhatsApp", price: "$30" },
  { name: "Google Business Profile", desc: "Show on Google Maps", price: "$30 once" },
  { name: "Flyer / Poster", desc: "Marketing design", price: "$20" },
  { name: "Monthly Maintenance", desc: "Updates - Fixes - Backups", price: "$30/mo" },
];
export const packages: Item[] = [
  { name: "Starter Package", desc: "Website + Regular Bot", price: "$230 once" },
  { name: "Business Package", desc: "Premium Website + AI Closer Bot - Save $100", price: "$550 + $75/mo", badge: "BEST VALUE" },
  { name: "Full Shop Package", desc: "Online Shop + POS", price: "$1,200 + $50/mo" },
];
