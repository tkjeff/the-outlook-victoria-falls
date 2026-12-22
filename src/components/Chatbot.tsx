"use client";
import { useEffect, useRef, useState } from "react";
const needs = ["Book a suite", "Check rates", "Rooms and facilities", "Dining", "Location and transfers", "Activities at the Falls"];
const suites = ["Executive Suite", "Twin Suite", "Garden Suite", "Any available suite"];
const guests = ["1 guest", "2 guests", "3-4 guests", "5+ / whole villa"];
const dining = ["Breakfast only", "Add lunch", "Add dinner", "Breakfast, lunch and dinner"];
const transfers = ["Airport transfer needed", "No transfer", "Not sure yet"];
export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Hello, welcome to The White House Of Victoria Falls." }, { from: "bot", text: "How can we help you today?" }]);
  const [d, setD] = useState({ need: "", dates: "", guests: "", suite: "", dining: "", transfer: "", name: "", phone: "" });
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const t = setTimeout(() => setOpen(true), 2000); return () => clearTimeout(t); }, []);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing, open]);
  const questions = ["", "Lovely. What are your check-in and check-out dates?", "How many guests will be staying?", "Which suite do you prefer?", "Breakfast is included. Would you like lunch or dinner added?", "Do you need an airport transfer? We are 16 miles from Victoria Falls Airport.", "What name should we put the enquiry under?", "Last one, your WhatsApp number so the villa can reply with rates and availability?", "Perfect. Here is your enquiry, tap below to send it on WhatsApp."];
  const answer = (value: string) => {
    const v = value.trim(); if (!v || typing) return;
    const keys = ["need", "dates", "guests", "suite", "dining", "transfer", "name", "phone"];
    setD({ ...d, [keys[step]]: v });
    setMsgs(m => [...m, { from: "user", text: v }]); setInput(""); setTyping(true);
    const next = step + 1;
    setTimeout(() => { setTyping(false); setStep(next); setMsgs(m => [...m, { from: "bot", text: questions[next] }]); }, 850);
  };
  const finish = () => {
    const text = encodeURIComponent("Hello The White House Of Victoria Falls, new enquiry\nLooking for: " + d.need + "\nDates: " + d.dates + "\nGuests: " + d.guests + "\nSuite: " + d.suite + "\nDining: " + d.dining + "\nTransfer: " + d.transfer + "\nName: " + d.name + "\nWhatsApp: " + d.phone);
    window.open("https://wa.me/263784307443?text=" + text, "_blank");
  };
  const chips = step === 0 ? needs : step === 2 ? guests : step === 3 ? suites : step === 4 ? dining : step === 5 ? transfers : [];
  if (!open) return <button onClick={() => setOpen(true)} className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-emerald-500 py-2 pl-2 pr-5 font-bold text-white green-flicker"><span className="relative grid h-11 w-11 place-items-center rounded-full bg-emerald-950">W<span className="ring-pulse absolute inset-0 rounded-full border-2 border-emerald-300" /></span>Book Your Stay<span className="h-2.5 w-2.5 rounded-full bg-white" /></button>;
  return <div style={{ width: "min(94vw, 390px)", height: "min(86vh, 590px)" }} className="bot-slide-up fixed bottom-5 right-5 z-50 flex flex-col overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl ring-1 ring-emerald-200">
    <div className="relative overflow-hidden bg-emerald-950 p-4 text-white">
      <img src="/images/falls.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="relative flex items-center gap-3">
        <div className="green-flicker relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-500 font-display text-xl">W<span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-emerald-950 bg-emerald-300" /></div>
        <div className="min-w-0 flex-1"><b className="block truncate">{"White " + "House Assistant"}</b><p className="text-xs text-emerald-100">Online - replies instantly</p></div>
        <button onClick={() => setOpen(false)} className="rounded-full bg-white/15 px-3 py-1 text-lg leading-none">-</button>
      </div>
      <div className="relative mt-4 h-1.5 overflow-hidden rounded-full bg-white/20"><div className="h-full rounded-full bg-emerald-400 transition-all duration-500" style={{ width: Math.min(100, (step / 8) * 100) + "%" }} /></div>
      <p className="relative mt-2 text-xs text-emerald-100">{step >= 8 ? "Ready to send" : "Step " + (step + 1) + " of 8"}</p>
    </div>
    <div className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-emerald-50 to-white p-4 text-sm">
      {msgs.map((m, i) => m.from === "bot"
        ? <div key={i} className="msg-in flex gap-2"><span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">W</span><div className="max-w-xs rounded-2xl rounded-tl-sm bg-white p-3 leading-6 text-slate-900 shadow-sm ring-1 ring-slate-100">{m.text}</div></div>
        : <div key={i} className="msg-in ml-auto w-fit max-w-xs rounded-2xl rounded-tr-sm bg-emerald-600 p-3 leading-6 text-white shadow-sm">{m.text}</div>)}
      {typing && <div className="flex gap-2"><span className="mt-1 grid h-7 w-7 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">W</span><div className="flex gap-1 rounded-2xl rounded-tl-sm bg-white p-3 shadow-sm"><span className="typing-dot h-2 w-2 rounded-full bg-emerald-500" /><span className="typing-dot h-2 w-2 rounded-full bg-emerald-500" style={{ animationDelay: ".15s" }} /><span className="typing-dot h-2 w-2 rounded-full bg-emerald-500" style={{ animationDelay: ".3s" }} /></div></div>}
      {!typing && chips.length > 0 && <div className="grid grid-cols-2 gap-2 pl-9">{chips.map(o => <button key={o} onClick={() => answer(o)} className="rounded-2xl border border-emerald-300 bg-white px-3 py-2.5 text-left font-semibold text-emerald-900 shadow-sm transition hover:bg-emerald-600 hover:text-white">{o}</button>)}</div>}
      {!typing && step >= 8 && <div className="msg-in ml-9 rounded-2xl bg-emerald-950 p-4 text-white shadow-lg"><p className="text-xs font-bold tracking-widest text-emerald-300">YOUR ENQUIRY</p><p className="mt-2 leading-7">{d.need}<br />Dates: {d.dates}<br />{d.guests} - {d.suite}<br />Dining: {d.dining}<br />{d.transfer}<br />{d.name} - {d.phone}</p><button onClick={finish} className="green-flicker mt-4 w-full rounded-full bg-emerald-500 py-3 font-bold text-white">Send Enquiry on WhatsApp</button></div>}
      <div ref={bottomRef} />
    </div>
    {step < 8 && <div className="flex items-center gap-2 border-t bg-white p-3"><input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && answer(input)} placeholder={step === 1 ? "Example 12 Dec to 15 Dec" : "Type your answer..."} className="min-w-0 flex-1 rounded-full bg-slate-100 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-emerald-400" /><button onClick={() => answer(input)} className="green-flicker grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-500 text-lg font-bold text-white">&gt;</button></div>}
    <p className="bg-white pb-2 text-center text-xs text-slate-400">Demo assistant by SamuEl Holdings.Ai</p>
  </div>;
}
