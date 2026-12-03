"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Download, ExternalLink, Menu, X, Database, BarChart3, FileSpreadsheet, Code2, Sparkles } from "lucide-react";
import ReactECharts from "echarts-for-react";
import profile from "@/content/profile.json";
import projects from "@/content/projects.json";
import certificates from "@/content/certifications.json";

const ParticleScene = dynamic(() => import("@/components/ParticleScene"), { ssr: false });

const basePath = "/Devanshu_Dwivedi_personal_portfolio";
const asset = (path: string) => `${basePath}${path}`;

const skills = [
  {name:"01 · Excel",group:"Advanced spreadsheet analysis",state:"Proven in projects",desc:"VLOOKUP, XLOOKUP, INDEX-MATCH, SUMIFS, COUNTIFS, Pivot Tables, Pivot Charts, Power Query, conditional formatting and data validation."},
  {name:"02 · SQL",group:"Querying & databases",state:"Proven in projects",desc:"SELECT, filtering, GROUP BY, HAVING, sorting, joins, subqueries, CTEs, window functions and indexing fundamentals."},
  {name:"03 · Statistics & Probability",group:"Analytical foundations",state:"Currently learning",desc:"Mean, median, standard deviation, correlation, regression, probability, hypothesis testing and A/B testing."},
  {name:"04 · Python",group:"Programming for analytics",state:"Proven in projects",desc:"Pandas, NumPy, Matplotlib, Seaborn and Jupyter Notebook for analysis and visualization."},
  {name:"05 · Data Cleaning & EDA",group:"Data preparation",state:"Proven in projects",desc:"Missing values, duplicates, outliers, preprocessing, exploratory analysis and trend identification."},
  {name:"06 · Power BI",group:"Business intelligence",state:"Proven in projects",desc:"Power Query, DAX, data modeling, interactive dashboards and data storytelling."},
  {name:"07 · Data Modeling & KPI",group:"Business metrics",state:"Proven in projects",desc:"Relationships, measures, KPI definition, performance tracking and forecasting fundamentals."},
  {name:"08 · Git & GitHub",group:"Version control",state:"Proven in projects",desc:"Repository management, version control, documentation and project portfolio."},
  {name:"09 · PySpark",group:"Big data processing",state:"Currently learning",desc:"Spark DataFrames, transformations and Spark SQL fundamentals."},
  {name:"10 · AWS",group:"Cloud fundamentals",state:"Currently learning",desc:"S3, IAM, EC2 and Lambda fundamentals for analytics workflows."}
];

const nav = ["Home","About","Technologies","Projects","Experience","Certifications","Contact"];

function SectionTitle({eyebrow,title,sub}:{eyebrow:string,title:string,sub?:string}) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{sub && <p>{sub}</p>}</div>;
}

function HotelCharts() {
  const cancellation = {
    backgroundColor:"transparent",
    tooltip:{trigger:"axis",backgroundColor:"#171719",borderColor:"#E11D2E",textStyle:{color:"#fff"}},
    grid:{left:48,right:22,top:34,bottom:38},
    xAxis:{type:"category",data:["City Hotel","Resort Hotel"],axisLabel:{color:"#aaa"},axisLine:{lineStyle:{color:"#444"}}},
    yAxis:{type:"value",max:40,axisLabel:{color:"#aaa",formatter:"{value}%"},splitLine:{lineStyle:{color:"#29292d"}}},
    series:[{type:"bar",data:[30.04,23.48],barWidth:48,itemStyle:{borderRadius:[8,8,0,0],color:"#E11D2E"},label:{show:true,position:"top",color:"#fff",formatter:"{c}%"} }]
  };
  const hotelMix = {
    backgroundColor:"transparent",
    tooltip:{trigger:"item",backgroundColor:"#171719",borderColor:"#E11D2E",textStyle:{color:"#fff"}},
    legend:{bottom:0,textStyle:{color:"#aaa"}},
    series:[{type:"pie",radius:["54%","78%"],center:["50%","45%"],label:{show:false},data:[
      {name:"City Hotel",value:53428,itemStyle:{color:"#E11D2E"}},
      {name:"Resort Hotel",value:33968,itemStyle:{color:"#777"}}
    ]}]
  };
  return <div className="chart-grid">
    <div className="chart-card"><div className="chart-head"><span>01 / CANCELLATION RATE</span><b>Notebook-derived</b></div><ReactECharts option={cancellation} style={{height:250}}/><p>City Hotel records a 30.04% cancellation rate versus 23.48% for Resort Hotel.</p></div>
    <div className="chart-card"><div className="chart-head"><span>02 / CLEANED BOOKINGS</span><b>Notebook-derived</b></div><ReactECharts option={hotelMix} style={{height:250}}/><p>87,396 bookings remain after 31,994 exact duplicates were removed from 119,390 source rows.</p></div>
  </div>;
}

export default function Home() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [active,setActive] = useState("Home");
  const [intro,setIntro] = useState(true);
  const [formState,setFormState] = useState("");
  const [formBusy,setFormBusy] = useState(false);
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) setActive(e.target.id); }), {rootMargin:"-35% 0px -55% 0px"});
    nav.forEach(n => {const el=document.getElementById(n.toLowerCase()); if(el) observer.observe(el);});
    return () => observer.disconnect();
  },[]);

  useEffect(() => {
    if(reduceMotion) setIntro(false);
    const timer = window.setTimeout(()=>setIntro(false), 1800);
    return ()=>window.clearTimeout(timer);
  },[reduceMotion]);

  async function submitContact(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if(!key) { setFormState("Contact form setup is pending. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY after creating your free Web3Forms key."); return; }
    setFormBusy(true); setFormState("");
    const form = new FormData(formElement);
    form.append("access_key",key);
    form.append("subject","Portfolio contact — Devanshu Dwivedi");
    form.append("from_name","Portfolio website");
    try {
      const res=await fetch("https://api.web3forms.com/submit",{method:"POST",body:form});
      const data=await res.json();
      if(data.success){setFormState("Message sent successfully. Thank you.");formElement.reset();}
      else setFormState("Message could not be sent. Please email me directly.");
    } catch { setFormState("Network error. Please email me directly."); }
    finally { setFormBusy(false); }
  }

  return <>
    {intro && <motion.div className="intro-screen" initial={{opacity:1}} animate={{opacity:0}} transition={{duration:1.15,delay:.35}} onAnimationComplete={()=>setIntro(false)}><div className="scanline"/><span>INITIALIZING DATA INTELLIGENCE SYSTEM</span><strong>DD / 001</strong><button className="skip-intro" onClick={()=>setIntro(false)}>SKIP INTRO ↗</button></motion.div>}
    <header className="site-header">
      <a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span><span>DEVANSHU DWIVEDI<small>DATA ANALYST</small></span></a>
      <nav className={menuOpen?"nav-links open":"nav-links"} aria-label="Main navigation">{nav.map(n=><a key={n} className={active===n.toLowerCase()?"active":""} href={`#${n.toLowerCase()}`} onClick={()=>setMenuOpen(false)}>{n}</a>)}</nav>
      <a className="header-cta" href="#contact">LET&apos;S CONNECT <ArrowUpRight size={14}/></a>
      <button className="menu-toggle" aria-label="Toggle menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home" ref={heroRef}>
        <div className="hero-grid-bg"/>
        <ParticleScene/>
        <div className="hero-copy">
          <span className="eyebrow"><i/> AVAILABLE FOR DATA ANALYST OPPORTUNITIES</span>
          <h1>DEVANSHU<br/><em>DWIVEDI.</em></h1>
          <h2>DATA ANALYST <span> / </span> MIS & BUSINESS INTELLIGENCE</h2>
          <p>I turn operational and business data into reliable reports, clear dashboards and decisions teams can act on.</p>
          <div className="hero-actions"><a className="button-primary" href="#projects">EXPLORE PROJECTS <ArrowUpRight size={16}/></a><a className="button-ghost" href={asset("/assets/Devanshu_Dwivedi_Resume.pdf")} target="_blank">VIEW RESUME <Download size={15}/></a></div>
          <div className="hero-tech"><span>EXCEL</span><span>SQL</span><span>POWER BI</span><span>PYTHON</span></div>
        </div>
        <div className="hero-portrait-wrap">
          <div className="portrait-orbit orbit-one"/><div className="portrait-orbit orbit-two"/>
          <div className="portrait-frame"><img src={asset("/assets/formal.webp")} alt="Devanshu Dwivedi wearing a black suit and tie" /></div>
          <div className="portrait-tag"><span className="pulse-dot"/> ANALYST PROFILE / ACTIVE</div>
          <div className="floating-chip chip-a"><Database size={16}/> DATA CLEANING</div>
          <div className="floating-chip chip-b"><BarChart3 size={16}/> BUSINESS INSIGHTS</div>
        </div>
        <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE <ArrowDown size={14}/></a>
        <div className="hero-index">01 — 07</div>
      </section>

      <section className="about section-wrap" id="about">
        <SectionTitle eyebrow="02 / IDENTITY" title="ABOUT THE ANALYST" sub="A detail-oriented analyst focused on turning business data into clear, actionable information."/>
        <div className="about-grid">
          <div className="about-copy"><p className="lead">{profile.summary}</p><p>My work spans business intelligence dashboards, exploratory data analysis and operational reporting. I enjoy understanding the question behind a dataset, checking data quality and communicating findings clearly.</p><div className="about-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a></div></div>
          <div className="identity-card"><div className="identity-top"><span>IDENTITY / VERIFIED DETAILS</span><span className="status-live">● PROFILE</span></div><div className="identity-name">DEVANSHU DWIVEDI</div><div className="identity-role">DATA ANALYST</div><div className="identity-facts"><div><small>LOCATION</small><b>{profile.location}</b></div><div><small>EDUCATION</small><b>B.Tech — Computer Science</b></div><div><small>GRADUATION</small><b>2020 – 2024</b></div><div><small>CGPA</small><b>7.06 / 10</b></div></div><a className="download-link" href={asset("/assets/Devanshu_Dwivedi_Resume.pdf")} target="_blank"><Download size={16}/> DOWNLOAD RESUME</a></div>
        </div>
        <div className="beyond-data"><div className="beyond-image"><img src={asset("/assets/casual.webp")} alt="Devanshu outdoors at sunset, looking toward the horizon"/></div><div><span className="eyebrow">OUTSIDE THE DASHBOARD</span><h3>BEYOND DATA.</h3><p>A glimpse beyond the analytical workspace.</p><span className="caption-note">Personal photo · Sunset outdoors</span></div></div>
      </section>

      <section className="skills section-wrap" id="technologies">
        <SectionTitle eyebrow="03 / TOOLKIT" title="TECHNOLOGY MATRIX" sub="Tools I have used in projects, alongside the areas I am actively developing."/>
        <div className="skill-legend"><span><i className="legend-proven"/> PROVEN IN PROJECTS</span><span><i className="legend-learning"/> CURRENTLY LEARNING</span></div>
        <div className="skills-grid">{skills.map((s,i)=><motion.article key={s.name} className="skill-module" initial={reduceMotion?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:(i%4)*.05}}><div className="skill-top"><span>MODULE / {(i+1).toString().padStart(2,"0")}</span><span className={s.state==="Proven in projects"?"proven-tag":"learning-tag"}>{s.state==="Proven in projects"?"PROVEN":"LEARNING"}</span></div><h3>{s.name}</h3><small>{s.group}</small><p>{s.desc}</p></motion.article>)}</div>
      </section>

      <section className="projects section-wrap" id="projects">
        <SectionTitle eyebrow="04 / SELECTED WORK" title="PROJECT INTELLIGENCE LAB" sub="Five selected analytics projects, supported by working repositories, dashboards and documented findings."/>
        <div className="project-list">
          <article className="project-card"><div className="project-visual"><img src="https://raw.githubusercontent.com/devanshudwivedi619/Business-Intelligence-Dashboard/main/dashboard_preview.png" alt="Original Excel business intelligence dashboard preview" loading="lazy"/><span>PROJECT / 001</span></div><div className="project-content"><span className="eyebrow">ADVANCED EXCEL · BUSINESS INTELLIGENCE</span><h3>Business Intelligence<br/>Sales Dashboard</h3><p>Interactive Excel dashboard analyzing sales performance across 2018–2021, including sales, costs, profits and transaction trends across categories, regions, shipping costs and platforms.</p><div className="tag-row">{"Advanced Excel,Pivot Tables,Pivot Charts,Slicers".split(",").map(t=><span key={t}>{t}</span>)}</div><a className="text-link" href="https://github.com/devanshudwivedi619/Business-Intelligence-Dashboard" target="_blank" rel="noreferrer">OPEN REPOSITORY <ArrowUpRight size={15}/></a></div></article>
          <article className="project-card reverse"><div className="project-visual"><img src="https://raw.githubusercontent.com/devanshudwivedi619/Sales-Customer-Analytics-Dashboard/main/Dashboard%20Preview.png" alt="Original Power BI sales and customer analytics dashboard preview" loading="lazy"/><span>PROJECT / 002</span></div><div className="project-content"><span className="eyebrow">POWER BI · CUSTOMER ANALYTICS</span><h3>Sales & Customer<br/>Analytics Dashboard</h3><p>Power Query transformations, sales/customer data modeling, DAX measures and KPI cards for sales, profit, orders and quantity, supported by seven interactive visualizations.</p><div className="tag-row">{"Power BI,DAX,Power Query,Data Modeling".split(",").map(t=><span key={t}>{t}</span>)}</div><a className="text-link" href="https://github.com/devanshudwivedi619/Sales-Customer-Analytics-Dashboard" target="_blank" rel="noreferrer">OPEN REPOSITORY <ArrowUpRight size={15}/></a><div className="mini-gallery">{["Total Sales.png","Total Profit.png","Total Orders.png","Total Quantity.png","Profit By Category.png","Payment Method Split.png","Sales By Sales Channel.png"].map(n=><a key={n} href={`https://raw.githubusercontent.com/devanshudwivedi619/Sales-Customer-Analytics-Dashboard/main/${encodeURIComponent(n).replace(/%2F/g,"/")}`} target="_blank" rel="noreferrer">{n.replace(".png","")} ↗</a>)}</div></div></article>
          <article className="project-card"><div className="project-visual hotel-visual"><div className="hotel-visual-inner"><span>119,390</span><small>ORIGINAL BOOKING RECORDS</small><div className="hotel-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div><span>PROJECT / 003</span></div><div className="project-content"><span className="eyebrow">PYTHON · EXPLORATORY DATA ANALYSIS</span><h3>Hotel Booking<br/>Demand Analysis</h3><p>Analyzed 119,390 records, removed 31,994 exact duplicates, handled missing values and explored booking patterns, cancellation behaviour, seasonal demand, hotel performance and rate trends.</p><div className="tag-row">{"Python,Pandas,NumPy,Matplotlib,Seaborn,EDA".split(",").map(t=><span key={t}>{t}</span>)}</div><a className="text-link" href="https://github.com/devanshudwivedi619/hotel-booking-demand-analysis" target="_blank" rel="noreferrer">OPEN REPOSITORY <ArrowUpRight size={15}/></a><a className="text-link" href="https://github.com/devanshudwivedi619/hotel-booking-demand-analysis/blob/main/Hotel_Booking_Demand_Analysis_Best_Version.ipynb" target="_blank" rel="noreferrer">VIEW NOTEBOOK <ArrowUpRight size={15}/></a></div></article>
          <article className="project-card reverse"><div className="project-visual"><img src="https://raw.githubusercontent.com/devanshudwivedi619/-HR-Employee-Analytics-Dashboard-Power-BI-/main/Hr%20Employee.png" alt="HR employee analytics dashboard preview" loading="lazy"/><span>PROJECT / 004</span></div><div className="project-content"><span className="eyebrow">POWER BI · HR ANALYTICS</span><h3>HR Employee<br/>Analytics Dashboard</h3><p>Analyzed 1,000+ employee records to explore attrition, department mix, job roles, experience distribution and salary patterns. Built five interactive report views to support workforce planning and retention analysis.</p><div className="tag-row">{"Power BI,DAX,Data Modeling,HR Analytics".split(",").map(t=><span key={t}>{t}</span>)}</div><a className="text-link" href="https://github.com/devanshudwivedi619/-HR-Employee-Analytics-Dashboard-Power-BI-" target="_blank" rel="noreferrer">OPEN REPOSITORY <ArrowUpRight size={15}/></a></div></article>
          <article className="project-card"><div className="project-visual"><img src="https://raw.githubusercontent.com/devanshudwivedi619/IT-Spend-Asset-Utilization-PowerBI-Dashboard/main/dashboard-overview.png" alt="IT spend and asset utilization dashboard preview" loading="lazy"/><span>PROJECT / 005</span></div><div className="project-content"><span className="eyebrow">POWER BI · IT FINANCE ANALYTICS</span><h3>IT Spend & Asset<br/>Utilization Dashboard</h3><p>Built a cost and license-utilization view covering ₹5.51 Cr in tracked IT spend, 9,025 purchased licenses and 2,778 unused licenses. The report highlights departmental spend, vendor costs, renewal risks and opportunities to reduce waste.</p><div className="tag-row">{"Power BI,DAX,Power Query,KPI Reporting".split(",").map(t=><span key={t}>{t}</span>)}</div><a className="text-link" href="https://github.com/devanshudwivedi619/IT-Spend-Asset-Utilization-PowerBI-Dashboard" target="_blank" rel="noreferrer">OPEN REPOSITORY <ArrowUpRight size={15}/></a></div></article>
        </div>
      </section>

      <section className="studio section-wrap">
        <SectionTitle eyebrow="05 / DATA STORY" title="VISUALIZATION STUDIO" sub="Selected metrics and comparisons extracted from the Hotel Booking notebook. These are project findings, not fabricated sample figures."/>
        <div className="metric-strip"><div><strong>119,390</strong><span>ORIGINAL ROWS</span></div><div><strong>31,994</strong><span>DUPLICATES REMOVED</span></div><div><strong>87,396</strong><span>CLEANED BOOKINGS</span></div><div><strong>14</strong><span>VISUALIZATIONS IN PROJECT</span></div></div>
        <HotelCharts/>
        <div className="insight-line"><Sparkles size={18}/><p><b>Notebook finding:</b> City Hotel had the highest booking volume (53,428). Online TA was the largest market segment (51,618), while August was the busiest arrival month (11,257 bookings).</p></div>
      </section>

      <section className="experience section-wrap" id="experience">
        <SectionTitle eyebrow="06 / JOURNEY" title="EXPERIENCE & EDUCATION" sub="Verified timeline using the exact dates and responsibilities from the supplied certificates and resume."/>
        <div className="timeline">
          {profile.experience.map((e,i)=><article className="timeline-item" key={e.company}><div className="timeline-dot"/><div className="timeline-date">{e.start}<br/>— {e.end}</div><div className="timeline-body"><span className="eyebrow">EXPERIENCE / 0{i+1}</span><h3>{e.role}</h3><h4>{e.company}</h4><ul>{e.responsibilities.map(x=><li key={x}>{x}</li>)}</ul>{e.performance&&<span className="performance-tag">CERTIFICATE PERFORMANCE: {e.performance}</span>}</div></article>)}
        </div>
        <div className="education-grid">{profile.education.map((e,i)=><div className="education-card" key={e.qualification}><span>EDUCATION / 0{i+1}</span><h3>{e.qualification}</h3><p>{e.institution}</p><b>{e.period||e.result}</b>{e.period&&<small>{e.result}</small>}</div>)}</div>
      </section>

      <section className="certifications section-wrap" id="certifications">
        <SectionTitle eyebrow="07 / CREDENTIALS" title="CERTIFICATES" sub="Original certificate previews supplied by the issuing organizations."/>
        <div className="cert-grid">{certificates.map(c=><article className="cert-card" key={c.title}><a className="cert-preview" href={asset(c.image)} target="_blank"><img src={asset(c.image)} alt={`${c.title} issued by ${c.issuer}`}/><span>VIEW ORIGINAL ↗</span></a><div className="cert-info"><span className="eyebrow">VERIFIED DOCUMENT</span><h3>{c.title}</h3><p>{c.issuer}</p><small>{c.period}</small><small>Issue date: {c.issueDate}</small>{c.certificateNumber&&<small>Certificate No: {c.certificateNumber}</small>}{c.role&&<small>{c.role} · Performance: {c.performance}</small>}</div></article>)}</div>
      </section>

      <section className="contact section-wrap" id="contact">
        <SectionTitle eyebrow="08 / CONNECTION" title="OPEN A SECURE CHANNEL" sub="For Data Analyst opportunities, collaboration and professional conversations."/>
        <div className="contact-grid"><div className="contact-details"><a href={`mailto:${profile.email}`}><Mail/><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><span><small>LINKEDIN</small>Connect professionally</span><ArrowUpRight/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github/><span><small>GITHUB</small>Explore repositories</span><ArrowUpRight/></a><div className="location-note"><MapPin size={17}/> {profile.location}</div></div>
          <form className="contact-form" onSubmit={submitContact}><div className="form-heading"><span>MESSAGE TERMINAL</span><span className="status-live">● READY</span></div><label>Your name<input name="name" required placeholder="Enter your name"/></label><label>Your email<input name="email" type="email" required placeholder="you@example.com"/></label><label>Message<textarea name="message" rows={4} required placeholder="Tell me about the opportunity or project..."/></label><button className="button-primary" disabled={formBusy}>{formBusy?"SENDING...":"SEND MESSAGE"} <ArrowUpRight size={16}/></button>{formState&&<p className="form-state" role="status">{formState}</p>}</form>
        </div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span><span>DEVANSHU DWIVEDI<small>DATA ANALYST</small></span></a><p>DATA IS THE LANGUAGE. INTELLIGENCE IS THE RESULT.</p><span>© {new Date().getFullYear()} DEVANSHU DWIVEDI</span></footer>
  </>;
}
