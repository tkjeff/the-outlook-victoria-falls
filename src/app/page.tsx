"use client";
import { useEffect, useState } from "react";
const WA="263774944122";
const slides=["/images/falls.jpg","/images/pool.jpg","/images/exterior.jpg","/images/dining.jpg","/images/garden-room.jpg"];
const rooms=[
["Economy Room","20-21 m2 - Sleeps 2","$110","/images/double.jpg"],
["Standard Twin / Double","26-27 m2 - Sleeps 2","$113","/images/twin.jpg"],
["Deluxe Twin / Double","28-29 m2 - Sleeps 2","$113","/images/garden-room.jpg"],
["Luxury Suite","30-31 m2 - Sleeps 2","$187","/images/exterior.jpg"],
["Family Room","32-33 m2 - Sleeps 4","$344","/images/dining.jpg"]];
const offers=[["Bed & Breakfast Flexible","from $110 / night"],["PAY 3 STAY 4 SPECIAL","from $127 / night"],["Room Only Non-Refundable","from $114 / night"],["Weekend Getaway Voucher","from $400"],["Romantic / Honeymoon Voucher","from $1,320"]];
const attractions=["Guided Tour of the Falls","Zambezi Sunset Cruise","Zambezi Dinner Cruise","Game Drive","The Boma Dinner & Drum Show","Chobe Full-Day Safari","Cultural Village Tour","The Big Tree"];
export default function Home(){
const [i,setI]=useState(0);
useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),3500);return()=>clearInterval(t)},[]);
return(<main style={{background:"#04101f",color:"#fff",fontFamily:"Arial",overflowX:"hidden"}}>
<style>{".card{transition:.35s}.card:hover{transform:translateY(-8px);box-shadow:0 0 35px rgba(0,229,255,.45)}"}</style>
<section style={{minHeight:"100vh",position:"relative",display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",padding:24}}>
<img src={slides[i]} alt="The Outlook" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
<div style={{position:"absolute",inset:0,background:"linear-gradient(rgba(2,12,27,.35),rgba(2,12,27,.92))"}}/>
<div style={{position:"relative",maxWidth:980}}>
<p style={{letterSpacing:5,color:"#00e5ff",fontWeight:700}}>OUTLOOK AFRICA LODGES - VICTORIA FALLS</p>
<h1 style={{fontSize:"clamp(44px,8vw,92px)",margin:"12px 0",lineHeight:1}}>THE OUTLOOK<br/><span style={{color:"#f5c542"}}>@ VICTORIA FALLS</span></h1>
<p style={{fontSize:20}}>42 beautifully appointed rooms. World-class elegance, minutes from The Smoke That Thunders.</p>
<p style={{color:"#00e5ff",fontWeight:700}}>Rooms from $110/night - PAY 3 STAY 4 - Best price booking direct</p>
<a href="#rooms" style={{display:"inline-block",background:"#00c853",color:"#fff",padding:"15px 28px",borderRadius:999,fontWeight:800,textDecoration:"none",margin:8}}>View Rooms & Rates</a>
<a href={"https://wa.me/"+WA} target="_blank" style={{display:"inline-block",border:"2px solid #f5c542",color:"#f5c542",padding:"13px 28px",borderRadius:999,fontWeight:800,textDecoration:"none",margin:8}}>WhatsApp Reservations</a>
</div></section>
<section style={{maxWidth:1150,margin:"auto",padding:"70px 22px"}}>
<h2 style={{fontSize:40,color:"#f5c542"}}>Our Story</h2>
<p style={{fontSize:18,lineHeight:1.8}}>The Outlook is the dream of Hamilton and Chenai, with over 15 years in tourism and hospitality. After opening The Little Outlook in 2023, they created The Outlook @ Victoria Falls, a luxurious sanctuary blending elegance with the beauty of Victoria Falls.</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:16}}>
{["42 Rooms","Restaurant & Bar","Swimming Pool","Spa & Wellness","Free Wi-Fi","Air Conditioning","Secured Parking","Family Friendly"].map(x=><div key={x} className="card" style={{background:"rgba(255,255,255,.07)",border:"1px solid rgba(0,229,255,.35)",borderRadius:18,padding:20,textAlign:"center",fontWeight:700}}>{x}</div>)}
</div></section>
<section id="rooms" style={{maxWidth:1150,margin:"auto",padding:"30px 22px 70px"}}>
<h2 style={{fontSize:40,color:"#f5c542"}}>Rooms & Rates</h2>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:20}}>
{rooms.map(r=><article key={r[0]} className="card" style={{background:"rgba(255,255,255,.06)",borderRadius:22,overflow:"hidden"}}>
<img src={r[3]} alt={r[0]} style={{width:"100%",height:210,objectFit:"cover"}}/>
<div style={{padding:20}}><h3>{r[0]}</h3><p>{r[1]}</p><p style={{fontSize:26,color:"#00e5ff",fontWeight:900}}>from {r[2]} / night</p>
<a target="_blank" href={"https://wa.me/"+WA+"?text="+encodeURIComponent("Hello The Outlook, I want "+r[0]+" from "+r[2]+"/night. Please check availability.")} style={{display:"inline-block",background:"#00c853",color:"#fff",padding:"11px 20px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>Book This Room</a>
</div></article>)}
</div></section>
<section style={{background:"#06233f",padding:"65px 22px"}}><div style={{maxWidth:1150,margin:"auto"}}>
<h2 style={{fontSize:40,color:"#f5c542"}}>Offers & Promotions</h2>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:16}}>
{offers.map(o=><div key={o[0]} className="card" style={{background:"rgba(0,229,255,.08)",border:"1px solid rgba(0,229,255,.4)",borderRadius:18,padding:22}}><h3>{o[0]}</h3><p style={{color:"#00e5ff",fontWeight:800,fontSize:19}}>{o[1]}</p></div>)}
</div>
<h2 style={{fontSize:36,color:"#f5c542"}}>Attractions We Can Arrange</h2>
<div style={{display:"flex",flexWrap:"wrap",gap:12}}>{attractions.map(a=><span key={a} style={{border:"1px solid #f5c542",color:"#ffe082",padding:"10px 16px",borderRadius:999}}>{a}</span>)}</div>
</div></section>
<section style={{maxWidth:900,margin:"auto",padding:"70px 22px",textAlign:"center"}}>
<h2 style={{fontSize:38,color:"#f5c542"}}>545 Reynard Road, Victoria Falls</h2>
<p style={{fontSize:18,lineHeight:1.8}}>Reservations: +263 774 944 122<br/>reservations@theoutlook.co.zw<br/>Book direct for best prices.</p>
<p style={{opacity:.65}}>Demo concept by SamuEl Holdings.Ai - Invest, Grow, Prosper</p>
</section>
<Chatbot/></main>);}
function Chatbot(){
const [open,setOpen]=useState(false);
const [step,setStep]=useState(0);
const [data,setData]=useState<any>({});
const [input,setInput]=useState("");
const [ai,setAi]=useState("");
useEffect(()=>{const t=setTimeout(()=>setOpen(true),2000);return()=>clearTimeout(t)},[]);
const qs=[
["want","Welcome to The Outlook @ Victoria Falls. How can we help you today? Rooms, offers, restaurant, spa, or activities?"],
["property","The Outlook or The Little Outlook?"],
["dates","What are your check-in and check-out dates?"],
["guests","How many guests, adults and children?"],
["room","Which room? Economy $110, Standard $113, Deluxe $113, Luxury Suite $187, Family $344, or recommend for me?"],
["extras","Add breakfast, PAY 3 STAY 4, airport transfer, Falls tour, cruise, game drive, spa, or none?"],
["name","Your full name please?"],
["phone","Your WhatsApp number please?"]];
async function askAI(){
if(!input.trim())return;
setAi("Thinking...");
try{
const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:input,context:"The Outlook Victoria Falls, 42 rooms, 545 Reynard Road, +263774944122. Economy $110, Standard $113, Deluxe $113, Luxury Suite $187, Family $344. Pay3Stay4 $127, B&B $110, Room Only $114-127. Restaurant, pool, spa, Wi-Fi, parking. Falls tour, cruises, game drive, Boma, Chobe. Collect dates, guests, room, name, WhatsApp. Never invent availability."})});
const j=await r.json();
setAi(j.reply||j.answer||"Continue below, reservations will confirm on WhatsApp.");
}catch{setAi("AI connecting. Continue below, reservations will confirm.");}
}
function next(){
if(!input.trim())return;
const nd={...data,[qs[step][0]]:input};
setData(nd);setInput("");
if(step<qs.length-1){setStep(step+1);return;}
const msg="Hello The Outlook Reservations, I am ready to book.\n\nI want: "+nd.want+"\nProperty: "+nd.property+"\nDates: "+nd.dates+"\nGuests: "+nd.guests+"\nRoom: "+nd.room+"\nExtras: "+nd.extras+"\nName: "+nd.name+"\nWhatsApp: "+input+"\n\nPlease confirm availability, total and payment details.";
window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank");
}
return(<>
<style>{"@keyframes flicker{0%,100%{box-shadow:0 0 18px #00e676}50%{box-shadow:0 0 42px #00e676}}"}</style>
{!open&&<button onClick={()=>setOpen(true)} style={{position:"fixed",right:20,bottom:20,zIndex:99,background:"#00c853",color:"#fff",border:"none",borderRadius:999,padding:"16px 22px",fontWeight:900,cursor:"pointer",animation:"flicker 1.4s infinite"}}>Book / Ask AI</button>}
{open&&<div style={{position:"fixed",right:18,bottom:18,zIndex:99,width:"min(360px,92vw)",background:"#061826",border:"2px solid #00e676",borderRadius:22,padding:18,boxShadow:"0 0 40px rgba(0,230,118,.55)"}}>
<div style={{display:"flex",justifyContent:"space-between"}}><b style={{color:"#69f0ae"}}>The Outlook AI Reservations</b><button onClick={()=>setOpen(false)} style={{background:"none",border:"none",color:"#fff",fontSize:20,cursor:"pointer"}}>x</button></div>
<p style={{lineHeight:1.55}}>{qs[step][1]}</p>
{ai&&<p style={{background:"rgba(0,230,118,.12)",padding:12,borderRadius:12}}>{ai}</p>}
<input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&next()} placeholder="Type here..." style={{width:"100%",boxSizing:"border-box",padding:13,borderRadius:12,border:"1px solid #00e676",color:"#111"}}/>
<div style={{display:"flex",gap:10,marginTop:12}}>
<button onClick={next} style={{flex:1,background:"#00c853",color:"#fff",border:"none",padding:13,borderRadius:999,fontWeight:900,cursor:"pointer"}}>{step===qs.length-1?"Send to WhatsApp":"Continue"}</button>
<button onClick={askAI} style={{flex:1,background:"transparent",color:"#69f0ae",border:"1px solid #00e676",padding:13,borderRadius:999,fontWeight:900,cursor:"pointer"}}>Ask AI</button>
</div>
<small style={{opacity:.7}}>Step {step+1}/{qs.length} - +263 774 944 122</small>
</div>}
</>);
}
