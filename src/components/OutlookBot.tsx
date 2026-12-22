"use client";
import { useEffect, useRef, useState } from "react";
type Msg={from:"bot"|"user";text:string};
const WA="263774944122";
const rooms=["Economy $110","Standard $113","Deluxe $113","Luxury Suite $187","Family $344","Not sure, advise me"];
export default function OutlookBot(){
const [open,setOpen]=useState(false);
const [msgs,setMsgs]=useState<Msg[]>([]);
const [input,setInput]=useState("");
const [typing,setTyping]=useState(false);
const [step,setStep]=useState("start");
const [data,setData]=useState<any>({});
const endRef=useRef<HTMLDivElement>(null);
useEffect(()=>{endRef.current?.scrollIntoView({behavior:"smooth"})},[msgs,typing,open]);
useEffect(()=>{const t=setTimeout(()=>setOpen(true),2000);return()=>clearTimeout(t)},[]);
useEffect(()=>{if(open&&msgs.length===0)bot("Welcome to The Outlook, Victoria Falls. I am your AI reservations assistant.\n\nWhat are you looking for today?")},[open]);
function bot(text:string){setTyping(true);setTimeout(()=>{setTyping(false);setMsgs(m=>[...m,{from:"bot",text}])},700)}
function user(text:string){setMsgs(m=>[...m,{from:"user",text}])}
async function ai(q:string){
setTyping(true);
try{
const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q})});
const j=await r.json();
setTyping(false);
setMsgs(m=>[...m,{from:"bot",text:j.reply||j.answer||"Our team can confirm that on WhatsApp. Shall I help you book?"}]);
}catch{setTyping(false);setMsgs(m=>[...m,{from:"bot",text:"I can help with rooms from $110, PAY 3 STAY 4, dining, spa and activities. Want to book?"}])}
}
function choose(v:string){
user(v);
if(step==="start"){
if(v.includes("Book")){setStep("room");bot("Perfect. Which room suits you?\nEconomy $110, Standard/Deluxe $113, Luxury Suite $187, Family $344 per night from.");return}
if(v.includes("Offer")){bot("Best value: PAY 3 STAY 4 from $127/night, Bed & Breakfast from $110, Weekend Getaway from $400, Honeymoon from $1,320.\n\nShall I check dates for an offer?");setStep("offer");return}
if(v.includes("Activit")){bot("Top experiences: Guided Falls Tour, Zambezi Sunset Cruise, Dinner Cruise, Game Drive, Boma Drum Show and Chobe Day Safari.\n\nWant a room plus activities package?");setStep("offer");return}
ai(v);return;
}
if(step==="offer"){
if(v.toLowerCase().includes("yes")||v.includes("Book")){setStep("room");bot("Great. Which room shall I reserve?");return}
ai(v);return;
}
if(step==="room"){setData((d:any)=>({...d,room:v}));setStep("dates");bot("Excellent choice: "+v+".\n\nWhat are your check-in and check-out dates? Example: 12 Dec to 15 Dec");return}
if(step==="dates"){setData((d:any)=>({...d,dates:v}));setStep("guests");bot("How many guests, and any children? Example: 2 adults, 1 child");return}
if(step==="guests"){setData((d:any)=>({...d,guests:v}));setStep("name");bot("Almost ready to confirm. What is your full name?");return}
if(step==="name"){setData((d:any)=>({...d,name:v}));setStep("phone");bot("Thank you "+v+". What WhatsApp number should reservations confirm on?");return}
if(step==="phone"){
const d={...data,phone:v};setData(d);setStep("done");
bot("Ready for confirmation:\n\nRoom: "+d.room+"\nDates: "+d.dates+"\nGuests: "+d.guests+"\nName: "+d.name+"\nPhone: "+v+"\n\nTap Send to Reservations below and our team confirms availability and final price. No payment now.");
return}
ai(v);
}
function send(){if(!input.trim())return;const v=input.trim();setInput("");choose(v)}
const quick=
step==="start"?["Book a room","View offers","Rooms & prices","Activities","Restaurant & spa"]:
step==="offer"?["Yes, book now","Tell me more"]:
step==="room"?rooms:
step==="done"?["Book another room","Ask a question"]:[];
const summary="Hello The Outlook Reservations, I am "+(data.name||"")+". Room: "+(data.room||"")+". Dates: "+(data.dates||"")+". Guests: "+(data.guests||"")+". My WhatsApp: "+(data.phone||"")+". Please confirm availability and final price.";
return(<>
<style>{`
@keyframes flick{0%,100%{box-shadow:0 0 0 0 rgba(0,200,83,.7)}50%{box-shadow:0 0 0 16px rgba(0,200,83,0)}}
@keyframes pop{from{opacity:0;transform:translateY(24px) scale(.97)}to{opacity:1;transform:none}}
@keyframes dot{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}
.ob-launch{position:fixed;right:20px;bottom:20px;z-index:999;background:#00a651;color:#fff;border:none;border-radius:999px;padding:16px 22px;font-weight:900;cursor:pointer;animation:flick 1.6s infinite;font-size:15px}
.ob-panel{position:fixed;right:18px;bottom:86px;z-index:999;width:min(400px,calc(100vw - 24px));height:min(620px,calc(100dvh - 110px));background:#f4f1ea;border-radius:24px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35);display:flex;flex-direction:column;animation:pop .35s ease}
.ob-head{background:linear-gradient(135deg,#2b241c,#9c7c4c);color:#fff;padding:18px}
.ob-body{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}
.ob-msg{max-width:84%;padding:12px 15px;border-radius:18px;line-height:1.55;white-space:pre-line;font-size:14.5px}
.ob-bot{background:#fff;color:#14231d;border-bottom-left-radius:5px;align-self:flex-start;box-shadow:0 4px 14px rgba(0,0,0,.07)}
.ob-user{background:#9c7c4c;color:#fff;border-bottom-right-radius:5px;align-self:flex-end}
.ob-quick{display:flex;flex-wrap:wrap;gap:8px;padding:0 14px 10px}
.ob-quick button{border:1.5px solid #9c7c4c;color:#9c7c4c;background:#fff;border-radius:999px;padding:9px 14px;font-weight:700;cursor:pointer}
.ob-quick button:hover{background:#9c7c4c;color:#fff}
.ob-input{display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid #e5e0d5}
.ob-input input{flex:1;border:1px solid #ddd;border-radius:999px;padding:13px 16px;outline:none;color:#111;background:#fff}
.ob-send{background:#c9a24b;border:none;border-radius:999px;padding:0 20px;font-weight:900;cursor:pointer;color:#071f17}
.ob-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#9c7c4c;margin-right:4px;animation:dot 1s infinite}
`}</style>
{open&&<div className="ob-panel">
<div className="ob-head">
<div style={{display:"flex",justifyContent:"space-between",alignItems:"start"}}>
<div><b style={{fontFamily:"Georgia,serif",fontSize:20,letterSpacing:1}}>THE OUTLOOK</b><div style={{opacity:.85,fontSize:13}}>AI Reservations - Online now</div></div>
<button onClick={()=>setOpen(false)} style={{background:"none",border:"none",color:"#fff",fontSize:24,cursor:"pointer"}}>x</button>
</div>
<div style={{marginTop:10,fontSize:12.5,color:"#e3c06a",fontWeight:700}}>Rooms from $110 - PAY 3 STAY 4 - Book direct</div>
</div>
<div className="ob-body">
{msgs.map((m,i)=><div key={i} className={"ob-msg "+(m.from==="bot"?"ob-bot":"ob-user")}>{m.text}</div>)}
{typing&&<div className="ob-msg ob-bot"><span className="ob-dot"/><span className="ob-dot" style={{animationDelay:".15s"}}/><span className="ob-dot" style={{animationDelay:".3s"}}/></div>}
<div ref={endRef}/>
</div>
{step==="done"&&<div style={{padding:"0 14px 10px"}}><a href={"https://wa.me/"+WA+"?text="+encodeURIComponent(summary)} target="_blank" style={{display:"block",textAlign:"center",background:"#00a651",color:"#fff",padding:15,borderRadius:999,fontWeight:900,textDecoration:"none"}}>Send to Reservations on WhatsApp</a></div>}
<div className="ob-quick">{quick.map(q=><button key={q} onClick={()=>choose(q)}>{q}</button>)}</div>
<div className="ob-input">
<input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask anything or type your answer..."/>
<button className="ob-send" onClick={send}>Send</button>
</div>
<div style={{textAlign:"center",fontSize:11,padding:"0 0 8px",color:"#888",background:"#fff"}}>Powered by SamuEl Holdings.Ai</div>
</div>}
<button className="ob-launch" onClick={()=>setOpen(!open)}>{open?"Close":"AI Reservations"}</button>
</>);}

