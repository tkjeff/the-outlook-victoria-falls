"use client";
import { useEffect, useState } from "react";
import OutlookBot from "../components/OutlookBot";
const WA="263774944122";
const slides=["/images/falls.jpg","/images/pool.jpg","/images/exterior.jpg","/images/dining.jpg"];
const rooms=[
["Economy Room","20-21 m2","Sleeps 2","$110","/images/double.jpg","Smart, comfortable and perfect for solo travellers or couples exploring the Falls."],
["Standard Twin / Double","26-27 m2","Sleeps 2","$113","/images/twin.jpg","Extra space, garden calm and everything you need after a day of adventure."],
["Deluxe Twin / Double","28-29 m2","Sleeps 2","$113","/images/garden-room.jpg","A touch more elegance, opening towards the gardens and pool."],
["Luxury Suite","30-31 m2","Sleeps 2","$187","/images/exterior.jpg","Our finest suite experience for guests who want Victoria Falls in style."],
["Family Room","32-33 m2","Sleeps 4","$344","/images/dining.jpg","Space for the whole family, with breakfast and memories included."]];
const offers=[
["PAY 3 STAY 4","Stay longer, explore more. Fourth night on us.","from $127 / night","/images/pool.jpg"],
["Bed & Breakfast","Wake up to breakfast before the Falls.","from $110 / night","/images/dining.jpg"],
["Weekend Getaway","A refreshing short break for couples.","from $400","/images/garden-room.jpg"],
["Romantic / Honeymoon","Celebrate love in unforgettable style.","from $1,320","/images/falls.jpg"]];
export default function Home(){
const [i,setI]=useState(0);
useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),4500);return()=>clearInterval(t)},[]);
return(<main>
<header className="nav">
<div className="logo">THE <span>OUTLOOK</span></div>
<nav>
<a href="#story">Our Story</a><a href="#rooms">Rooms</a><a href="#offers">Offers</a><a href="#experiences">Experiences</a><a href="#gallery">Gallery</a>
<a className="btn" href={"https://wa.me/"+WA} target="_blank">Book Now</a>
</nav></header>

<section className="hero">
<img className="bg" src={slides[i]} alt="The Outlook Victoria Falls"/>
<div className="hero-inner">
<p className="eyebrow">Outlook Africa Lodges - Victoria Falls, Zimbabwe</p>
<h1>Where the Falls<br/>become a feeling.</h1>
<p>42 beautifully appointed rooms, warm Zimbabwean hospitality and the thunder of Victoria Falls minutes away. Book direct for our best rates.</p>
<p style={{color:"#e3c06a",fontWeight:800}}>Rooms from $110/night - PAY 3 STAY 4 - Breakfast available</p>
<a className="btn" href="#rooms">Explore Rooms</a>{" "}
<a className="btn btn-outline" href={"https://wa.me/"+WA+"?text="+encodeURIComponent("Hello The Outlook, please help me book.")} target="_blank">WhatsApp Reservations</a>
</div></section>

<div className="booking">
<div><small>Check In</small><b>Select dates</b></div>
<div><small>Guests</small><b>2 Adults</b></div>
<div><small>Property</small><b>The Outlook</b></div>
<div><small>Best Rate</small><b>From $110 / night</b></div>
<div style={{display:"flex",alignItems:"center"}}><a className="btn btn-green" href={"https://wa.me/"+WA+"?text="+encodeURIComponent("Hello The Outlook, check availability for my dates please.")} target="_blank">Check Availability</a></div>
</div>

<section id="story" className="section"><div className="split">
<img src="/images/pool.jpg" alt="Pool at The Outlook"/>
<div>
<p className="eyebrow">Our Story</p>
<h2>Built by Hamilton & Chenai, loved by travellers.</h2>
<p className="lead">With over 15 years in tourism and hospitality, Hamilton and Chenai first opened The Little Outlook in 2023. Its success became The Outlook @ Victoria Falls, a grander sanctuary blending world-class elegance with the awe-inspiring beauty of the Falls.</p>
<p className="lead"><b>42 rooms - Restaurant & Bar - Pool - Spa & Wellness - Free Wi-Fi - Secured Parking</b></p>
<a className="btn" href="#experiences">Discover Experiences</a>
</div></div></section>

<section id="rooms" className="section" style={{paddingTop:20}}>
<p className="eyebrow">Accommodation</p><h2>Rooms & Suites</h2>
<p className="lead">Clean, comfortable and calm, with air conditioning, Wi-Fi and family-friendly options. Direct booking means best price and immediate confirmation.</p>
<div className="grid">
{rooms.map(r=><article key={r[0]} className="card">
<img src={r[4]} alt={r[0]}/>
<div className="card-body">
<small style={{letterSpacing:2,color:"#8a7a55",fontWeight:700}}>{r[1]} - {r[2]}</small>
<h3>{r[0]}</h3><p style={{lineHeight:1.7,color:"#46554d"}}>{r[5]}</p>
<p className="price">{r[3]} <small>/ night from</small></p>
<a className="btn btn-green" target="_blank" href={"https://wa.me/"+WA+"?text="+encodeURIComponent("Hello The Outlook, I want "+r[0]+" from "+r[3]+"/night. Please check my dates.")}>Book This Room</a>
</div></article>)}
</div></section>

<section id="offers" className="dark"><div className="section">
<p className="eyebrow">Offers & Promotions</p><h2>Stay longer. Pay less. Experience more.</h2>
<div className="grid">
{offers.map(o=><article key={o[0]} className="card">
<img src={o[3]} alt={o[0]}/>
<div className="card-body"><h3>{o[0]}</h3><p style={{lineHeight:1.7,color:"#46554d"}}>{o[1]}</p>
<p className="price">{o[2]}</p>
<a className="btn" target="_blank" href={"https://wa.me/"+WA+"?text="+encodeURIComponent("Hello The Outlook, I want the "+o[0]+" offer "+o[2]+".")}>Claim Offer</a>
</div></article>)}
</div></div></section>

<section id="experiences" className="section"><div className="split">
<div>
<p className="eyebrow">Restaurant - Spa - Attractions</p>
<h2>Days of thunder, evenings of calm.</h2>
<p className="lead">Start with breakfast, tour the Falls with an expert guide, cruise the Zambezi at sunset, then return for dinner, drinks and spa wellness.</p>
<div>
{["Guided Tour of the Falls","Zambezi Sunset Cruise","Zambezi Dinner Cruise","Game Drive","The Boma Drum Show","Chobe Day Safari","Cultural Village","The Big Tree","Spa & Wellness","Restaurant & Bar"].map(x=><span key={x} className="pill" style={{color:"#0b2e24"}}>{x}</span>)}
</div></div>
<img src="/images/dining.jpg" alt="Dining at The Outlook"/>
</div></section>

<section id="gallery" className="section" style={{paddingTop:20}}>
<p className="eyebrow">Gallery</p><h2>Moments at The Outlook</h2>
<div className="gallery">
{["falls","pool","exterior","dining","garden-room","double","twin"].map(x=><img key={x} src={"/images/"+x+".jpg"} alt="The Outlook Victoria Falls"/>)}
</div></section>

<section className="dark"><div className="section" style={{textAlign:"center"}}>
<p className="eyebrow">545 Reynard Road, Victoria Falls</p>
<h2>Your Falls story starts here.</h2>
<p className="lead" style={{margin:"auto"}}>Reservations +263 774 944 122 - reservations@theoutlook.co.zw</p><br/>
<a className="btn" href={"https://wa.me/"+WA} target="_blank">Book Direct on WhatsApp</a>
</div></section>

<footer className="footer">
<div className="logo">THE <span>OUTLOOK</span></div>
<p>Outlook Africa Lodges - The Outlook & The Little Outlook</p>
<p style={{opacity:.6}}>Upgrade concept demo by SamuEl Holdings.Ai - Invest, Grow, Prosper</p>
</footer>
<OutlookBot/>
</main>);}
