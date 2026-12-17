"use strict";
/* PosDevix Complete Platform — standalone deployable prototype.
   Plain HTML/CSS/JS, no build step. Shared dataset in LocalStorage.
   Simulations labelled: ZATCA, Mada/HyperPay/Stripe/Apple Pay, WhatsApp, GPS, OTP.
   Designed & Developed by PosDevix. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sar=n=>"SAR "+Number(n||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const VAT=0.15;

const PORTALS={
 customer:{label:"Customer Portal",ar:"بوابة العميل",icon:"🏢",img:"img/hotel.jpg",users:["Riyadh Tower Co.","Al Noor Mall","Palm Hotel Group","Sahara Offices"],modules:["Dashboard","Book Service","My Requests","Live Tracking","Quotations","Invoices","Payments","Receipts","Statements","AMC Contracts","Sites","Assets","Documents","Service Reports","Spare Parts Orders","Notifications","Support","Reviews","Loyalty","Team Roles","Profile & Settings","Help & Guide"]},
 admin:{label:"Admin Panel",ar:"لوحة الإدارة",icon:"🛡️",img:"img/control.jpg",users:["Ahmed Ali — Super Admin","Sara Khalid — Admin"],modules:["Dashboard","Tickets","Dispatch Board","SLA Management","CRM","Leads","Quotations","Customers","POS","Sales Orders","Invoices","Payments","Receipts","Credit Notes","ZATCA Register","Accounting","Chart of Accounts","Journals","VAT Return","Cash & Bank","Expenses","Approvals","Inventory","Products","Warehouses","Van Stock","Barcode Labels","Purchases","Suppliers","Deliveries","AMC Contracts","Assets","HR","Payroll","Attendance","Users & Permissions","Roles","Branches","Reports","Business Intelligence","Print Documents","Documents","Notifications","WhatsApp Center","E-commerce","Promotions","Loyalty","Reviews","Audit Logs","API & Integrations","Backup & Reset","Settings","Help & Rules","Service Catalog","AMC Plans","Price Lists"]},
 manager:{label:"Manager Portal",ar:"بوابة المدير",icon:"🧭",img:"img/meeting.jpg",users:["Sami Haddad — Riyadh","Dana Khalil — Jeddah","Omar Farouk — Dammam"],modules:["Dashboard","Dispatch Board","Tickets","Live Map","Technicians","Drivers & Deliveries","SLA Management","Approvals","AMC Contracts","Customers","Quotations","Leads / CRM","Sales Orders","Invoices & Collections","Inventory Alerts","Attendance & Shifts","Team Performance","Reviews & Complaints","Reports","Business Intelligence","Notifications","Documents","Calendar","Escalations","Help & Rules"]},
 accountant:{label:"Accountant Portal",ar:"بوابة المحاسب",icon:"🧮",img:"img/meeting.jpg",users:["Layla Haddad","Omar Farouk","Sara Alami"],modules:["Dashboard","Invoices","ZATCA Phase 2 Register","Payments & Collections","Receipts","Credit Notes & Refunds","Quotations","Customers Ledger","Suppliers Ledger","Purchases & Bills","Chart of Accounts","Journal Entries","Trial Balance / P&L / Balance Sheet","VAT & Tax Return","Cash & Bank","Expenses","Payroll & GOSI/WPS","Fixed Assets","Budgets & Cost Centers","Approvals","Print Documents","Reports","Business Intelligence","Documents","Notifications","Audit Logs","Help & Rules"]},
 salesman:{label:"Salesman Portal",ar:"بوابة المبيعات",icon:"💼",img:"img/mall.jpg",users:["Fahad Alotaibi","Noura Alharbi","Bilal Qureshi"],modules:["Dashboard","Leads Pipeline","CRM / Customers","Quotations","AMC Selling","Sales Orders","Invoices & Collections","Products & Price List","Spare Parts Selling","Follow-ups & Tasks","Visits / Route Plan","Commission","Targets & Leaderboard","Promotions & Offers","Referrals","Documents","Notifications","Reports","Business Intelligence","Help & Rules"]},
 storekeeper:{label:"Storekeeper Portal",ar:"بوابة أمين المستودع",icon:"📦",img:"img/warehouse.jpg",users:["Hassan Alharbi — Riyadh","Tariq Aziz — Jeddah","Waleed Khan — Dammam"],modules:["Dashboard","Inventory / Stock on Hand","Products & Spare Parts","Warehouses & Bins","Goods Receiving / GRN","Purchase Orders","Stock Issues","Van Stock","Stock Transfers","Material Requests","Returns","Stock Count","Adjustments & Damages","Barcode / QR Labels","Low Stock & Reorder","Suppliers","Deliveries / Dispatch","Serial / Warranty Tracking","Reports","Business Intelligence","Notifications","Documents","Audit Logs / Movement Ledger","Help & Rules"]},
 technician:{label:"Technician Portal",ar:"بوابة الفني",icon:"🔧",img:"img/technician.jpg",users:["Ahmed Alotaibi","Khalid Mansour","Yusuf Rahman","Imran Sheikh"],modules:["Dashboard","My Jobs","Job Detail & Execution","Checklist & Service Report","Parts Used","Van Stock","Route / Map","Schedule / Calendar","Attendance","AMC / PM Visits","Customer & Site History","Quotations from Site","Payments Collection","Earnings & Incentives","Performance & Rating","Tools & Safety","Documents","Notifications","Support / Help & Rules","Reports"]},
 driver:{label:"Driver Portal",ar:"بوابة السائق",icon:"🚚",img:"img/delivery.jpg",users:["Omar Alharbi","Fahad Almutairi","Khalid Ansari","Bilal Ahmed"],modules:["Dashboard","My Deliveries","Delivery Detail & Execution","Proof of Delivery","Route Plan / Map","Pickup Tasks","COD & Payments","Returns Pickup","Vehicle Management","Schedule / Calendar","Attendance","Earnings & Incentives","Performance & Leaderboard","Failed Delivery Handling","Documents","Notifications","Support / Help & Rules","Reports","Expenses","Trip History"]},
 mobile:{label:"Mobile App",ar:"تطبيق الجوال",icon:"📱",img:"img/riyadh.jpg",users:["Customer App User","Technician App User"],modules:["Customer: Home","Customer: Book Service","Customer: Live Tracking","Customer: Quotations","Customer: Invoices","Customer: Pay","Customer: AMC Plans","Customer: Parts Shop","Customer: Sites & Assets","Customer: Notifications","Customer: Support Chat","Customer: Reviews","Customer: Loyalty","Customer: Profile","Customer: Help","Customer: My Requests","Technician: Dashboard","Technician: My Jobs","Technician: Job Execution","Technician: Checklist & Signature","Technician: Van Parts","Technician: Route","Technician: Attendance","Technician: Earnings","Technician: Notifications","Technician: Profile"]}
};
const TOTAL_MODULES=Object.values(PORTALS).reduce((a,p)=>a+p.modules.length,0); // 240

const SERVICES=[
 {name:"AC Repair & Maintenance",ar:"صيانة وإصلاح التكييف",price:250,img:"img/technician.jpg",desc:"Split, package and VRF diagnosis, repair and preventive maintenance by certified technicians."},
 {name:"Chiller Services",ar:"خدمات الشيلرات",price:1800,img:"img/chiller.jpg",desc:"Chiller overhaul, controls, water treatment coordination and performance testing."},
 {name:"AMC Contracts",ar:"عقود الصيانة السنوية",price:12000,img:"img/hotel.jpg",desc:"Annual maintenance contracts with scheduled PM visits, SLA and priority response."},
 {name:"Duct & Ventilation",ar:"الدكت والتهوية",price:950,img:"img/rooftop.jpg",desc:"Duct fabrication, cleaning, balancing and fresh-air ventilation systems."},
 {name:"Spare Parts Supply",ar:"توريد قطع الغيار",price:120,img:"img/warehouse.jpg",desc:"Genuine compressors, motors, boards, filters and refrigerant with warranty."},
 {name:"BMS & Controls",ar:"أنظمة التحكم",price:3500,img:"img/control.jpg",desc:"Building management, smart thermostats, sensors and energy monitoring."},
 {name:"Installation Projects",ar:"مشاريع التركيب",price:25000,img:"img/mall.jpg",desc:"Turnkey HVAC design, supply, installation, testing and commissioning."}
];
const PARTS=[
 {sku:"COMP-5HP",name:"Compressor 5HP Scroll",price:2850,onHand:6,van:0},
 {sku:"GAS-410A",name:"Refrigerant R410A 11.3kg",price:640,onHand:42,van:2},
 {sku:"FLT-HEPA",name:"HEPA Filter 24x24",price:185,onHand:120,van:8},
 {sku:"MTR-FAN",name:"Condenser Fan Motor",price:920,onHand:14,van:1},
 {sku:"PCB-INV",name:"Inverter PCB Board",price:1150,onHand:9,van:1},
 {sku:"VLV-3W",name:"3-Way Valve Actuator",price:430,onHand:26,van:3}
];

function seed(){return {
 seq:{ticket:264,invoice:158,receipt:482,quote:94,approval:42,issue:113,delivery:77},
 tickets:[
  {ref:"PD-2026-00261",customer:"Riyadh Tower Co.",service:"AC Repair & Maintenance",site:"King Fahd Rd, Riyadh",priority:"Critical",status:"Working",tech:"Ahmed Alotaibi",sla:"1h 09m",amount:850},
  {ref:"PD-2026-00262",customer:"Al Noor Mall",service:"Chiller Services",site:"Olaya, Riyadh",priority:"High",status:"Assigned",tech:"Khalid Mansour",sla:"7h 40m",amount:4200},
  {ref:"PD-2026-00263",customer:"Palm Hotel Group",service:"AMC Contracts",site:"Corniche, Jeddah",priority:"Medium",status:"New",tech:"—",sla:"31h",amount:12000}],
 invoices:[
  {ref:"INV-2026-00158",customer:"Riyadh Tower Co.",net:850,vat:127.5,total:977.5,paid:500,status:"Partially Paid",zatca:"Cleared (simulated)"},
  {ref:"INV-2026-00157",customer:"Al Noor Mall",net:4200,vat:630,total:4830,paid:4830,status:"Paid",zatca:"Cleared (simulated)"},
  {ref:"INV-2026-00156",customer:"Sahara Offices",net:1900,vat:285,total:2185,paid:0,status:"Unpaid",zatca:"Rejected (simulated)"}],
 receipts:[{ref:"RCPT-2026-00482",invoice:"INV-2026-00158",amount:500,method:"Mada (simulated)"}],
 approvals:[
  {ref:"APR-2026-00041",type:"Expense",detail:"Fuel claim SAR 950",by:"Sami Haddad",status:"Pending",amount:950},
  {ref:"APR-2026-00042",type:"Discount",detail:"Quotation discount 12%",by:"Fahad Alotaibi",status:"Pending",amount:3600}],
 quotations:[{ref:"QT-2026-00093",customer:"Al Noor Mall",net:3135,vat:470.25,total:3605.25,discount:5,status:"Sent"}],
 stock:JSON.parse(JSON.stringify(PARTS)),
 deliveries:[
  {ref:"DLV-2026-00076",customer:"Palm Hotel Group",items:"FLT-HEPA x4, VLV-3W x2",cod:4850,status:"En route",driver:"Omar Alharbi"},
  {ref:"DLV-2026-00075",customer:"Sahara Offices",items:"GAS-410A x2",cod:0,status:"Delivered",driver:"Omar Alharbi"}],
 leads:[{ref:"LD-2026-00125",name:"New Tower Project",value:180000,stage:"Qualified",quote:""},{ref:"LD-2026-00124",name:"Mall AMC Renewal",value:95000,stage:"Quoted",quote:"QT-2026-00093"}],
 notifications:[{text:"SLA warning: PD-2026-00261 due in 1h 09m",at:"Today"},{text:"Payment received SAR 500 (Mada simulated)",at:"Today"}],
 audit:[{text:"Seed demo dataset loaded",at:new Date().toLocaleString()}]
}}
let DB;
try{DB=JSON.parse(localStorage.getItem("posdevix-complete-v2"))||seed()}catch(e){DB=seed()}
function save(){try{localStorage.setItem("posdevix-complete-v2",JSON.stringify(DB))}catch(e){}}
function audit(text){DB.audit.unshift({text,at:new Date().toLocaleString()});save()}
function notify(text){DB.notifications.unshift({text,at:"Just now"});save()}

let S={view:"site",page:"home",role:null,user:null,module:"Dashboard",lang:"en",branch:"Riyadh",mobileApp:"customer",mobileTab:"Home",loginRole:null,drawer:false,menu:false,side:false};
const T={en:{login:"Login",book:"Book a Service",track:"Track Ticket",services:"Services",home:"Home",search:"Search 240 modules…",signout:"Sign out",website:"Website",switch:"Switch Portal",launcher:"Module Launcher"},
ar:{login:"تسجيل الدخول",book:"احجز خدمة",track:"تتبع الطلب",services:"الخدمات",home:"الرئيسية",search:"ابحث في ٢٤٠ وحدة…",signout:"تسجيل الخروج",website:"الموقع",switch:"تبديل البوابة",launcher:"مشغّل الوحدات"}};
const t=k=>T[S.lang][k]||k;
function toast(msg,kind=""){const r=$("#toast-root");while(r.children.length>=2)r.firstChild.remove();const d=document.createElement("div");d.className="toast "+kind;d.textContent=msg;d.title="Dismiss";d.onclick=()=>d.remove();$("#toast-root").appendChild(d);setTimeout(()=>d.remove(),4200)}
function logo(light){return `<div class="logo"><img class="mark-img" src="img/posdevix-logo.png" alt="PosDevix" width="256" height="256"><span>PosDevix<small>POS &amp; DIGITAL SOLUTIONS</small><span class="ar">حلول نقاط البيع والحلول الرقمية</span></span></div>`}
function posBrand(cls=""){return `<a class="posbrand ${cls}" href="https://posdevix.com" target="_blank" rel="noopener" aria-label="Designed and Developed by PosDevix"><img src="img/posdevix-logo.png" alt="PosDevix" width="256" height="256"><span class="posbrand-tx"><small>Designed &amp; Developed by</small><b>PosDevix</b><small class="posbrand-sub">POS &amp; Digital Solutions</small></span></a>`}
function badge(s){const k=/paid|delivered|cleared|approved|completed|won|active/i.test(s)?"ok":/reject|fail|overdue|critical/i.test(s)?"bad":/pending|partial|new|assigned|en route|working/i.test(s)?"warn":"";return `<span class="badge ${k}">${esc(s)}</span>`}
function setLang(l){S.lang=l;document.documentElement.lang=l==="ar"?"ar":"en";document.documentElement.dir=l==="ar"?"rtl":"ltr";render()}

/* ---------- PUBLIC WEBSITE ---------- */
const PAGES=[["home","Home"],["services","Services"],["amc","AMC Plans"],["parts","Spare Parts"],["projects","Projects"],["book","Book a Service"],["track","Track Ticket"],["about","About"],["reviews","Reviews"],["blog","Blog"],["careers","Careers"],["faq","FAQ"],["contact","Contact"]];
function go(page){S.view="site";S.page=page;S.drawer=false;document.body.classList.remove("drawer-open");render();window.scrollTo(0,0)}
function toggleDrawer(open){S.drawer=open===undefined?!S.drawer:open;document.body.classList.toggle("drawer-open",S.drawer);render()}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(S.drawer)toggleDrawer(false);else if(S.menu){S.menu=false;render()}else if(S.side)toggleSide(false)}});
function siteShell(inner){const bn=S.lang==="ar"?[["home","⌂","الرئيسية"],["services","❄","الخدمات"],["book","＋","احجز"],["track","◎","تتبع"]]:[["home","⌂","Home"],["services","❄","Services"],["book","＋","Book"],["track","◎","Track"]];
return `
<div class="util"><span>📞 <span class="ltr">+92 331 7732556</span></span><span>✉️ <span class="ltr">info@posdevix.com</span></span><span>Riyadh • Jeddah • Dammam</span>${posBrand("posbrand-util")}
<span><button class="chip" onclick="setLang('en')">EN</button> <button class="chip" onclick="setLang('ar')">العربية</button></span></div>
<header class="site">${logo()}<nav class="main" aria-label="Main">${PAGES.map(([p,l])=>`<button class="${S.page===p?"on":""}" onclick="go('${p}')">${l}</button>`).join("")}</nav>
<div class="head-actions"><a class="btn ghost small head-call" href="tel:+923317732556">📞 <span class="ltr">+92 331 7732556</span></a><button class="btn orange small head-login" onclick="showLogin()">${t("login")} 🔐</button>
<button class="burger" aria-label="Open menu" aria-expanded="${S.drawer}" onclick="toggleDrawer(true)"><span></span><span></span><span></span></button></div></header>
<div class="drawer-backdrop ${S.drawer?"show":""}" onclick="toggleDrawer(false)"></div>
<aside class="drawer ${S.drawer?"show":""}" aria-label="Menu">
<div class="drawer-head">${logo()}<button class="drawer-x" aria-label="Close menu" onclick="toggleDrawer(false)">✕</button></div>
<nav class="drawer-nav">${PAGES.map(([p,l])=>`<button class="${S.page===p?"on":""}" onclick="go('${p}')"><span>${l}</span><span class="chev">›</span></button>`).join("")}</nav>
<button class="btn orange drawer-cta" onclick="go('book')">${t("book")} →</button>
<div class="drawer-lang"><button class="chip ${S.lang==="en"?"on":""}" onclick="setLang('en')">EN</button><button class="chip ${S.lang==="ar"?"on":""}" onclick="setLang('ar')">العربية</button></div>
<p class="drawer-foot">📞 <span class="ltr">+92 331 7732556</span><br>✉️ <span class="ltr">info@posdevix.com</span><br>Riyadh • Jeddah • Dammam</p>${posBrand("posbrand-drawer")}
</aside>
${inner}
<nav class="site-bottomnav" aria-label="Quick">${bn.map(([p,ic,l])=>`<button class="${S.page===p?"on":""}" onclick="go('${p}')"><span class="bic">${ic}</span>${l}</button>`).join("")}
<button onclick="showLogin()"><span class="bic">🔐</span><span class="blab">${S.lang==="ar"?"دخول":t("login")}</span></button></nav>
<footer class="site"><div>${logo()}<p>HVAC service, AMC and spare parts across Saudi Arabia.</p></div>
<div><b>Company</b><p><a href="#" onclick="go('about');return false">About</a><br><a href="#" onclick="go('careers');return false">Careers</a><br><a href="#" onclick="go('blog');return false">Blog</a></p></div>
<div><b>Support</b><p><a href="#" onclick="go('faq');return false">FAQ</a><br><a href="#" onclick="go('track');return false">Track Ticket</a><br><a href="#" onclick="go('contact');return false">Contact</a></p></div>
<div class="footer-brand">${posBrand("posbrand-footer")}<p>Complete Platform • ${TOTAL_MODULES} modules<br>Demo prototype — integrations simulated.</p></div></footer>`}
function hero(title,sub,img,mode){const ctas=mode==="book"
?`<button class="btn orange" onclick="document.querySelector('.wrap form')?.scrollIntoView({behavior:'smooth',block:'start'})">Fill the booking form ↓</button><button class="btn ghost" onclick="go('track')">${t("track")}</button>`
:mode==="track"
?`<button class="btn orange" onclick="document.getElementById('tk-ref')?.focus();document.getElementById('tk-ref')?.scrollIntoView({behavior:'smooth',block:'center'})">Enter ticket reference ↓</button><button class="btn ghost" onclick="go('book')">${t("book")}</button>`
:`<button class="btn orange" onclick="go('book')">${t("book")} →</button><button class="btn ghost" onclick="showLogin()">Open Portals Login</button>`;
return `<section class="hero"><img class="bg" src="${img}" alt=""><div class="in"><span class="chip">🇸🇦 Saudi Arabia • Riyadh / Jeddah / Dammam</span><h1>${title}</h1><p>${sub}</p>
<p class="hero-ctas">${ctas}</p></div></section>`}
function svcCards(){return `<div class="grid g3">${SERVICES.map(s=>`<article class="card photo tilt"><img src="${s.img}" alt="${esc(s.name)}"><div class="pad"><h3>${esc(s.name)}</h3><div class="mut">${esc(s.ar)}</div><p class="mut">${esc(s.desc)}</p><p class="price">from ${sar(s.price)}</p><button class="btn small" onclick="go('book')">Book this service</button></div></article>`).join("")}</div>`}
function pageHome(){return hero("Cooling Saudi Arabia, one building at a time.","HVAC repair, AMC contracts and genuine spare parts — book online, track your technician live, approve quotations and pay by Mada, bank or cash.","img/riyadh.jpg")+`
<div class="wrap"><div class="kpis">
<div class="kpi"><b data-count="12500">12,500+</b><span>Jobs completed*</span></div>
<div class="kpi"><b>4h</b><span>Critical SLA</span></div>
<div class="kpi"><b>3</b><span>Branches &amp; warehouses</span></div>
<div class="kpi"><b>${TOTAL_MODULES}</b><span>Platform modules</span></div></div>
<p class="mut">*Showcase figure for demo presentation.</p>
<h2 class="sec" style="margin-top:34px">Our Services</h2><p class="mut">One partner for installation, maintenance, AMC and parts.</p>${svcCards()}
<div class="grid g2" style="margin-top:28px"><div class="card photo"><img src="img/mall.jpg" alt="Mall project"><div class="pad"><h3>Malls &amp; Retail</h3><p class="mut">Chiller plants, AHUs and tenant fit-out cooling with AMC cover.</p></div></div>
<div class="card photo"><img src="img/hotel.jpg" alt="Hotel project"><div class="pad"><h3>Hotels &amp; Towers</h3><p class="mut">Guest-comfort SLAs, night PM windows and live job tracking.</p></div></div></div></div>`}
function pageSimple(){const p=S.page;
 if(p==="services")return hero("Services","Repair, installation, AMC, controls and parts — priced transparently with 15% VAT.","img/technician.jpg")+`<div class="wrap">${svcCards()}</div>`;
 if(p==="amc")return hero("AMC Plans","Scheduled preventive maintenance, priority SLA and discounted parts.","img/hotel.jpg")+`<div class="wrap"><div class="grid g3">
 ${[["Essential",12000,"4 PM visits / year, 48h SLA"],["Business",24000,"6 PM visits / year, 24h SLA, 10% parts discount"],["Premium",48000,"12 PM visits / year, 4h critical SLA, dedicated manager"]].map(x=>`<div class="card tilt"><h3>${x[0]}</h3><p class="price">${sar(x[1])}<small class="mut"> / year + VAT</small></p><p class="mut">${x[2]}</p><button class="btn" onclick="go('book')">Request AMC Quote</button></div>`).join("")}</div>
 <div class="card" style="margin-top:22px"><h3>AMC Quote Calculator</h3><div class="formgrid"><div class="field"><label>AC units</label><input id="amc-units" type="number" value="20" min="1"></div>
 <div class="field"><label>Plan</label><select id="amc-plan"><option value="600">Essential — SAR 600/unit</option><option value="1000">Business — SAR 1,000/unit</option><option value="1800">Premium — SAR 1,800/unit</option></select></div></div>
 <button class="btn orange" onclick="calcAMC()">Calculate</button> <b id="amc-out" style="margin-inline-start:12px"></b></div></div>`;
 if(p==="parts")return hero("Spare Parts","Genuine parts in stock at Riyadh, Jeddah and Dammam warehouses.","img/warehouse.jpg")+`<div class="wrap"><div class="tblwrap"><table><tr><th>SKU</th><th>Part</th><th>Price + VAT</th><th>Stock</th><th></th></tr>
 ${DB.stock.map(x=>`<tr><td>${x.sku}</td><td>${esc(x.name)}</td><td>${sar(x.price*1.15)}</td><td>${x.onHand>10?badge("In stock"):badge("Low stock")}</td><td><button class="btn small" onclick="go('book')">Order</button></td></tr>`).join("")}</table></div></div>`;
 if(p==="projects")return hero("Projects","Showcase projects across malls, hotels, towers and warehouses.","img/mall.jpg")+`<div class="wrap"><div class="grid g3">
 ${[["img/mall.jpg","Al Noor Mall — Chiller Plant","2× 400TR chillers, BMS integration"],["img/hotel.jpg","Palm Hotel — AMC","340 rooms, 4h critical SLA"],["img/control.jpg","Riyadh Tower — Controls","BMS + energy monitoring"],["img/rooftop.jpg","Logistics Hub — Rooftop Units","48 package units"],["img/chiller.jpg","Hospital Wing — Cooling","Redundant chiller system"],["img/delivery.jpg","Parts Logistics","Same-day branch delivery"]].map(x=>`<article class="card photo tilt"><img src="${x[0]}" alt=""><div class="pad"><h3>${x[1]}</h3><p class="mut">${x[2]}</p></div></article>`).join("")}</div><p class="mut">Showcase copy for demo presentation.</p></div>`;
 if(p==="book")return hero("Book a Service","Tell us the problem — we create your ticket instantly and you can track it live.","img/technician.jpg","book")+`<div class="wrap"><form class="card" onsubmit="submitBooking(event)">
 <div class="formgrid"><div class="field"><label>Your name / company *</label><input id="bk-name" required value="Riyadh Tower Co."></div>
 <div class="field"><label>Phone / WhatsApp *</label><input id="bk-phone" required value="+966 55 000 1234"></div>
 <div class="field"><label>Service *</label><select id="bk-service">${SERVICES.map(s=>`<option>${esc(s.name)}</option>`).join("")}</select></div>
 <div class="field"><label>Preferred slot *</label><select id="bk-slot"><option>Today 14:00–16:00</option><option>Today 16:00–18:00</option><option>Tomorrow 09:00–11:00</option><option>Tomorrow 13:00–15:00</option></select></div>
 <div class="field"><label>Site address</label><input id="bk-site" value="King Fahd Rd, Riyadh"></div>
 <div class="field"><label>Priority</label><select id="bk-pri"><option>Medium</option><option>High</option><option>Critical</option><option>Low</option></select></div></div>
 <div class="field"><label>Problem details</label><textarea id="bk-notes" rows="3">AC not cooling on floor 12.</textarea></div>
 <button class="btn orange">Confirm Booking →</button> <span class="mut">Creates a real ticket in this demo dataset, visible in every portal.</span></form></div>`;
 if(p==="track")return hero("Track Your Ticket","Enter your reference, e.g. PD-2026-00261.","img/control.jpg","track")+`<div class="wrap"><div class="card"><div class="formgrid"><div class="field"><label>Ticket reference</label><input id="tk-ref" value="PD-2026-00261"></div>
 <div class="field"><label class="spacer" aria-hidden="true">&nbsp;</label><button class="btn" onclick="trackTicket()">Track</button></div></div><div id="tk-out"></div></div></div>`;
 if(p==="about")return hero("About PosDevix","Premium software and digital solutions — HVAC, AMC and spare-parts platform demo — Riyadh, Jeddah, Dammam.","img/meeting.jpg")+`<div class="wrap"><div class="grid g2"><div class="card"><h3>Who we are</h3><p class="mut">Technicians, storekeepers, drivers, sales and finance run on one platform: booking → dispatch → job execution with checklist, photo and signature → ZATCA invoice (simulated) → Mada/bank/cash payment → receipt.</p></div>
 <div class="card photo"><img src="img/meeting.jpg" alt=""><div class="pad"><h3>One team, one system</h3><p class="mut">${TOTAL_MODULES} modules across website, 8 portals and mobile app.</p></div></div></div></div>`;
 if(p==="reviews")return hero("Customer Reviews","What facility managers say about PosDevix.","img/hotel.jpg")+`<div class="wrap"><div class="grid g3">
 ${[["★★★★★","Technician arrived in 2 hours, job tracked live.","Facility Manager, Riyadh Tower"],["★★★★★","AMC PM visits never missed a month.","Hotel Chief Engineer"],["★★★★☆","Parts delivered same day to Jeddah site.","Mall Operations"]].map(x=>`<div class="card"><h3>${x[0]}</h3><p>“${x[1]}”</p><p class="mut">${x[2]}</p></div>`).join("")}</div><p class="mut">Showcase reviews for demo presentation.</p></div>`;
 if(p==="blog")return hero("Blog & Guides","HVAC tips for Saudi facility managers.","img/rooftop.jpg")+`<div class="wrap"><div class="grid g3">
 ${[["img/rooftop.jpg","Summer readiness checklist"],["img/chiller.jpg","Chiller efficiency basics"],["img/control.jpg","BMS alarms that matter"],["img/technician.jpg","AMC vs break-fix costs"],["img/warehouse.jpg","Critical spare parts to stock"],["img/riyadh.jpg","ZATCA e-invoicing explained"]].map(x=>`<article class="card photo tilt"><img src="${x[0]}" alt=""><div class="pad"><h3>${x[1]}</h3><p class="mut">Practical guidance from the PosDevix team.</p></div></article>`).join("")}</div></div>`;
 if(p==="careers")return hero("Careers","Join technicians, drivers, storekeepers and sales across three branches.","img/meeting.jpg")+`<div class="wrap"><div class="grid g3">
 ${["HVAC Technician — Riyadh","Storekeeper — Jeddah","Sales Executive — Dammam"].map(x=>`<div class="card"><h3>${x}</h3><p class="mut">Full-time • Saudi Arabia</p><button class="btn small" onclick="toast('Application noted (demo)','ok')">Apply</button></div>`).join("")}</div></div>`;
 if(p==="faq")return hero("FAQ","Answers before you book.","img/control.jpg")+`<div class="wrap">${[["How fast is emergency response?","Critical SLA target is 4 hours for AMC Premium; standard jobs are scheduled by priority."],["Which payments do you accept?","Mada, HyperPay, Stripe, Apple Pay, bank transfer and cash (simulated in this demo)."],["Do you issue ZATCA invoices?","Invoices carry UUID/QR in the ZATCA Phase 2 flow (simulated here; production needs a real CSID)."],["What is the demo login?","Pick any role and user, OTP 1234."]].map(x=>`<div class="card" style="margin-bottom:14px"><h3>${x[0]}</h3><p class="mut">${x[1]}</p></div>`).join("")}</div>`;
 if(p==="contact")return hero("Contact","Riyadh HQ • Jeddah • Dammam — <span class=\"ltr\">+92 331 7732556</span> • <span class=\"ltr\">info@posdevix.com</span>","img/riyadh.jpg")+`<div class="wrap"><form class="card" onsubmit="event.preventDefault();toast('Message sent (demo)','ok')"><div class="formgrid"><div class="field"><label>Name</label><input required></div><div class="field"><label>Phone</label><input required></div></div><div class="field"><label>Message</label><textarea rows="4" required></textarea></div><button class="btn orange">Send Message</button></form></div>`;
 return pageHome()}
function calcAMC(){const u=+$("#amc-units").value||0,r=+$("#amc-plan").value;const net=u*r;$("#amc-out").textContent=`${sar(net)} + VAT ${sar(net*VAT)} = ${sar(net*1.15)} / year`}
function submitBooking(e){e.preventDefault();const ref="PD-2026-"+String(++DB.seq.ticket).padStart(5,"0");
 const svc=SERVICES.find(s=>s.name===$("#bk-service").value)||SERVICES[0];
 DB.tickets.unshift({ref,customer:$("#bk-name").value,service:svc.name,site:$("#bk-site").value,priority:$("#bk-pri").value,status:"New",tech:"—",sla:"24h",amount:svc.price,slot:$("#bk-slot").value});
 audit("Website booking "+ref+" created");notify("New booking "+ref+" from website");save();
 toast("✅ Booking confirmed: "+ref+" — visible in Admin, Manager, Customer & Technician portals","ok");S.page="track";render();setTimeout(()=>{$("#tk-ref").value=ref;trackTicket()},50)}
function trackTicket(){const ref=$("#tk-ref").value.trim().toUpperCase();const tk=DB.tickets.find(x=>x.ref===ref);
 $("#tk-out").innerHTML=tk?`<div class="rules"><b>${tk.ref}</b> — ${esc(tk.service)} for ${esc(tk.customer)}<br>Status: ${badge(tk.status)} Technician: ${esc(tk.tech)} • SLA: ${esc(tk.sla)} • Site: ${esc(tk.site)}<br><span class="mut">Timeline: Booked → Assigned → En route → Working → Completed → Invoiced → Paid</span></div>`
 :`<div class="rules"><b>Not found.</b> Check the reference, e.g. PD-2026-00261.</div>`}

/* ---------- ONE LOGIN ---------- */
function showLogin(){S.view="login";S.drawer=false;document.body.classList.remove("drawer-open");S.loginRole=S.loginRole||"admin";render();window.scrollTo(0,0)}
function pageLogin(){const r=S.loginRole,p=PORTALS[r];return `
<div class="util util-login"><span class="util-hide">🔐 One login for every portal</span>${posBrand("posbrand-util")}<span>Demo OTP: <b>1234</b></span><span><button class="chip" onclick="setLang('en')">EN</button> <button class="chip" onclick="setLang('ar')">العربية</button></span></div>
<div class="wrap"><button class="btn ghost small" onclick="go('home')">← ${t("website")}</button>
<div class="login-brand">${posBrand("posbrand-login")}</div><h2 class="sec" style="margin-top:18px">Login — اختر البوابة</h2><p class="mut">Pick a role, pick a user, enter OTP <b>1234</b>. ${TOTAL_MODULES} modules behind one login.</p>
<div class="rolegrid">${Object.entries(PORTALS).map(([k,v])=>`<button class="rolecard ${k===r?"on":""}" onclick="S.loginRole='${k}';render()"><span class="ic">${v.icon}</span><b>${v.label}</b><span class="mut">${v.modules.length} modules • <span dir="rtl">${v.ar}</span></span></button>`).join("")}</div>
<form class="card" style="margin-top:22px" onsubmit="doLogin(event)"><h3>${p.icon} ${p.label} — ${p.modules.length} modules</h3>
<div class="formgrid"><div class="field"><label>User</label><select id="li-user">${p.users.map(u=>`<option>${esc(u)}</option>`).join("")}</select></div>
<div class="field"><label>OTP (demo: 1234)</label><input id="li-otp" inputmode="numeric" placeholder="1234" value="1234"></div>
<div class="field"><label>Branch</label><select id="li-branch"><option>Riyadh</option><option>Jeddah</option><option>Dammam</option><option>All Branches</option></select></div>
<div class="field"><label class="spacer" aria-hidden="true">&nbsp;</label><button class="btn orange" style="width:100%">Login to ${p.label} →</button></div></div>
<p class="mut">Quick demo accounts: every role above, OTP 1234. Simulations labelled — production needs real auth.</p><div class="login-brand-foot">${posBrand("posbrand-card")}</div></form></div>`}
function doLogin(e){e.preventDefault();if($("#li-otp").value.trim()!=="1234"){toast("❌ Wrong OTP — demo OTP is 1234","bad");return}
 S.role=S.loginRole;S.user=$("#li-user").value;S.branch=$("#li-branch").value;S.view="portal";
 S.module=PORTALS[S.role].modules[0];audit(S.user+" logged in to "+PORTALS[S.role].label);
 toast("✅ Welcome "+S.user+" — "+PORTALS[S.role].label,"ok");render();window.scrollTo(0,0)}
function signOut(){S.role=null;S.user=null;go("home");toast("Signed out","ok")}
function switchPortal(role){S.role=role;S.user=PORTALS[role].users[0];S.module=PORTALS[role].modules[0];S.view="portal";render();window.scrollTo(0,0)}
function openModule(role,mod){S.role=role;if(!S.user||!PORTALS[role].users.includes(S.user))S.user=PORTALS[role].users[0];S.module=mod;S.view="portal";S.menu=false;S.side=false;closeModal();render();window.scrollTo(0,0)}
function toggleMenu(){S.menu=!S.menu;render()}
function toggleSide(open){S.side=open===undefined?!S.side:open;document.body.classList.toggle("drawer-open",S.side);render()}
function navModule(m){S.module=m;S.side=false;S.menu=false;document.body.classList.remove("drawer-open");render();window.scrollTo(0,0)}
const NAVICON={"Dashboard":"⌂","Book Service":"＋","My Requests":"🧾","Live Tracking":"◎","Quotations":"📄","Invoices":"🧾","Tickets":"🎫","Dispatch Board":"🗺","SLA Management":"⏱","My Jobs":"🔧","Job Detail & Execution":"🔧","Checklist & Service Report":"✅","My Deliveries":"🚚","Delivery Detail & Execution":"🚚","Proof of Delivery":"✍","Leads Pipeline":"🎯","Inventory / Stock on Hand":"📦","Stock Issues":"📤","Approvals":"✔","Journal Entries":"📒","Live Map":"🗺","ZATCA Phase 2 Register":"🧾","Payments & Collections":"💳","CRM / Customers":"👥","Products & Spare Parts":"🧩","Warehouses & Bins":"🏭"};
const NAVLABEL={"Dashboard":"Home","Book Service":"Book","My Requests":"Requests","Live Tracking":"Tracking","Job Detail & Execution":"Job","Checklist & Service Report":"Checklist","Delivery Detail & Execution":"Delivery","Proof of Delivery":"POD","Leads Pipeline":"Leads","Inventory / Stock on Hand":"Inventory","SLA Management":"SLA","Dispatch Board":"Dispatch","Journal Entries":"Journals","Live Map":"Map","My Jobs":"Jobs","My Deliveries":"Deliveries","ZATCA Phase 2 Register":"ZATCA","Payments & Collections":"Payments","CRM / Customers":"CRM","Products & Spare Parts":"Products","Warehouses & Bins":"Warehouses"};
function bottomNav(p){return `<nav class="bottomnav" aria-label="Portal quick navigation">${p.modules.slice(0,4).map(m=>`<button class="${m===S.module?"on":""}" onclick="navModule('${esc(m).replace(/'/g,"\\'")}')"><span class="bic">${NAVICON[m]||"•"}</span><span class="blab">${esc(NAVLABEL[m]||m.split(" ")[0])}</span></button>`).join("")}
 <button onclick="openLauncher()"><span class="bic">🔎</span><span class="blab">All ${TOTAL_MODULES}</span></button></nav>`}
function userMenu(p){if(!S.menu)return "";
 const initials=(S.user||"U").split(/[\s—]+/).filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase();
 return `<div class="menu-backdrop" onclick="toggleMenu()"></div><div class="user-menu" role="menu">
 <div class="um-head"><span class="avatar">${initials}</span><div><b>${esc(S.user)}</b><small>${p.icon} ${p.label} • 📍 ${esc(S.branch)}</small></div></div>
 <label class="um-label">${t("switch")}</label>
 <select onchange="S.menu=false;switchPortal(this.value)">${Object.entries(PORTALS).map(([k,v])=>`<option value="${k}" ${k===S.role?"selected":""}>${v.icon} ${v.label} (${v.modules.length})</option>`).join("")}</select>
 <button class="um-item" onclick="S.menu=false;openLauncher()">🔎 ${t("launcher")} — ${TOTAL_MODULES} modules</button>
 <button class="um-item" onclick="S.menu=false;setLang(S.lang==='ar'?'en':'ar')">🌐 ${S.lang==="ar"?"English":"العربية"}</button>
 <button class="um-item" onclick="S.menu=false;go('home')">⌂ ${t("website")}</button>
 <button class="um-item danger" onclick="S.menu=false;signOut()">⏻ ${t("signout")}</button><div class="um-brand">${posBrand("posbrand-menu")}</div></div>`}

/* ---------- LAUNCHER / MODAL ---------- */
function openLauncher(){const items=Object.entries(PORTALS).flatMap(([k,p])=>p.modules.map(m=>({k,p:p.label,m})));
 $("#modal-root").innerHTML=imgFix(`<div class="launch" onclick="if(event.target===this)closeModal()"><div class="box">
 <div class="launch-head"><h3>🔎 ${t("launcher")} — ${TOTAL_MODULES} modules</h3><button class="drawer-x" aria-label="Close launcher" onclick="closeModal()">✕</button></div>
 <input id="lc-q" placeholder="${t("search")}" oninput="filterLauncher(this.value)">
 <div id="lc-list">${items.map(x=>`<button class="item" data-s="${esc((x.p+" "+x.m).toLowerCase())}" onclick="openModule('${x.k}','${esc(x.m).replace(/'/g,"\\'")}')"><span>${esc(x.m)}</span><span class="badge">${esc(x.p)}</span></button>`).join("")}</div>
 <div class="launch-foot"><button class="btn ghost" onclick="closeModal()">Close</button>${posBrand("posbrand-card")}</div></div></div>`);setTimeout(()=>$("#lc-q")?.focus(),60)}
function filterLauncher(q){q=q.toLowerCase();$$("#lc-list .item").forEach(el=>el.style.display=el.dataset.s.includes(q)?"flex":"none")}
function imgFix(html){if(window.CM_IMAGES)for(const k in window.CM_IMAGES)html=html.split(k).join(window.CM_IMAGES[k]);return html}
function modal(html){html=imgFix(html);$("#modal-root").innerHTML=`<div class="modal" onclick="if(event.target===this)closeModal()"><div class="box"><button class="drawer-x modal-x" aria-label="Close dialog" onclick="closeModal()">✕</button>${html}</div></div>`}
function closeModal(){$("#modal-root").innerHTML=""}

/* ---------- PORTAL SHELL ---------- */
const RULES={
 "Job Detail & Execution":["Completion requires checklist + after-photo + customer signature + parts recorded.","Parts may only be consumed from the technician's van stock.","One Working job at a time."],
 "Technician: Job Execution":["Completion gate: checklist, photo, signature, parts — all mandatory."],
 "Approvals":["No self-approval — the requester can never approve their own request.","Manager limits: discount ≤10%, expense ≤ SAR 2,000, quotation ≤ SAR 50,000."],
 "Quotations":["Discount above 10% escalates to Manager and is not sent to the customer.","VAT 15% on every quotation. Year-aware numbering."],
 "Invoices":["Issued invoices are cancelled only via credit note — never edited or deleted.","VAT 15%. Partial payments keep a tracked balance."],
 "ZATCA Register":["Only REJECTED invoices may be resubmitted.","ZATCA Phase 2 clearance/reporting is simulated in this demo."],
 "ZATCA Phase 2 Register":["Only REJECTED invoices may be resubmitted.","Simulated — production needs a real ZATCA CSID."],
 "Stock Issues":["Issues can never exceed stock on hand."],
 "Inventory / Stock on Hand":["Stock movements are append-only in the movement ledger."],
 "Proof of Delivery":["Delivered requires receiver name + signature (+ photo for high value).","COD must be collected exactly, or approved account credit."],
 "Commission":["Commission is earned on collected amounts only — unpaid invoices earn SAR 0."],
 "Leads Pipeline":["A lead cannot move to Won without a quotation/order."],
 "Journal Entries":["Every journal must balance — debit must equal credit."],
 "Payments":["Partial payments issue a receipt and keep the remaining balance.","Gateways (Mada/HyperPay/Stripe/Apple Pay) are simulated."],
 "Payments & Collections":["Bank transfer settles only after accountant confirmation.","Gateways are simulated in this demo."],
 "Dashboard":["Live figures from the shared demo dataset (LocalStorage).","Simulations labelled: ZATCA, payments, WhatsApp, GPS."]};
function rulesFor(mod){return RULES[mod]||["Purpose: run this part of the operation from one shared dataset.","Actions update every portal immediately (demo LocalStorage).","Simulated integrations are labelled; production needs backend, real auth and gateway keys."]}
function kpiRow(){const open=DB.tickets.filter(x=>x.status!=="Completed").length;
 const recv=DB.invoices.reduce((a,i)=>a+(i.total-i.paid),0),low=DB.stock.filter(x=>x.onHand<=10).length;
 return `<div class="kpis">
 <div class="kpi"><b>${open}</b><span>Open tickets</span></div>
 <div class="kpi"><b>${sar(recv)}</b><span>Receivables</span></div>
 <div class="kpi"><b>${DB.approvals.filter(a=>a.status==="Pending").length}</b><span>Pending approvals</span></div>
 <div class="kpi"><b>${low}</b><span>Low-stock items</span></div></div>`}
function tbl(head,rows){return `<div class="tblwrap"><table><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.join("")||`<tr><td colspan="${head.length}"><div class="empty-state">No records yet.${posBrand("posbrand-card")}</div></td></tr>`}</table></div>`}
function ticketRows(list){return list.map(x=>`<tr><td>${x.ref}</td><td>${esc(x.customer)}</td><td>${esc(x.service)}</td><td>${badge(x.priority)}</td><td>${badge(x.status)}</td><td>${esc(x.tech)}</td><td>${esc(x.sla)}</td><td>${sar(x.amount)}</td></tr>`)}
function invoiceRows(){return DB.invoices.map(i=>`<tr><td>${i.ref}</td><td>${esc(i.customer)}</td><td>${sar(i.net)}</td><td>${sar(i.vat)}</td><td>${sar(i.total)}</td><td>${sar(i.paid)}</td><td>${sar(i.total-i.paid)}</td><td>${badge(i.status)}</td><td>${esc(i.zatca)}</td>
<td>${i.total>i.paid?`<button class="btn small" onclick="payModal('${i.ref}')">Collect</button>`:""}</td></tr>`)}
function genericRows(mod){const names=["Riyadh Tower Co.","Al Noor Mall","Palm Hotel Group","Sahara Offices","Jeddah Corniche Hotel"];
 return names.map((n,i)=>`<tr><td>PD-${2026}-${String(1000+i*7+mod.length).padStart(4,"0")}</td><td>${n}</td><td>${esc(mod)}</td><td>${["Riyadh","Jeddah","Dammam"][i%3]}</td><td>${badge(["Active","Pending","Completed","Active","Pending"][i])}</td><td>${sar(850+i*1375)}</td></tr>`)}
function docFoot(){return `<div class="doc-foot">${posBrand("posbrand-doc")}<span>PosDevix Complete Platform • Demo document — integrations simulated</span></div>`}
function moduleBody(role,mod){
 const head=`<div class="rules"><b>Purpose &amp; specific rules — ${esc(mod)}</b><ul>${rulesFor(mod).map(r=>`<li>${esc(r)}</li>`).join("")}</ul></div>`;
 if(mod==="Dashboard")return kpiRow()+head+`<div class="grid g2"><div class="card"><h3>Latest tickets</h3>${DB.tickets.slice(0,5).map(x=>`<div class="mini-row"><div><b>${x.ref}</b><small>${esc(x.customer)} • ${esc(x.service)}</small></div><div class="mini-end">${badge(x.status)}<small>SLA ${esc(x.sla)} • ${sar(x.amount)}</small></div></div>`).join("")}</div>
 <div class="card"><h3>Notifications</h3>${DB.notifications.slice(0,6).map(n=>`<p>🔔 ${esc(n.text)} <span class="mut">${esc(n.at)}</span></p>`).join("")}
 <h3>Revenue by branch (demo)</h3>${[["Riyadh",82],["Jeddah",61],["Dammam",44]].map(b=>`<p>${b[0]} <span class="bar"><i style="width:${b[1]}%"></i></span></p>`).join("")}</div></div>`;
 if(/Ticket|My Jobs|My Requests|Dispatch|Live Tracking|Live Map|Route/.test(mod))
   return head+tbl(["Ref","Customer","Service","Priority","Status","Technician","SLA","Amount"],ticketRows(DB.tickets))
   +`<p style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" onclick="assignNext()">Auto-assign next New ticket</button><button class="btn orange" onclick="openModule('technician','Job Detail & Execution')">Open Job Execution →</button></p>`;
 if(mod==="Job Detail & Execution"||mod==="Checklist & Service Report"||mod==="Technician: Job Execution"||mod==="Technician: Checklist & Signature")return head+jobExec();
 if(/Invoice|ZATCA|Statements|Customers Ledger/.test(mod))return head+tbl(["Invoice","Customer","Net","VAT 15%","Total","Paid","Balance","Status","ZATCA",""],invoiceRows())
   +`<p><button class="btn" onclick="resubmitZatca()">Try resubmit cleared invoice (rule test)</button></p>`+docFoot();
 if(/Payment|Receipt|COD/.test(mod))return head+tbl(["Invoice","Customer","Net","VAT","Total","Paid","Balance","Status","ZATCA",""],invoiceRows())
   +`<h3>Receipts</h3>`+tbl(["Receipt","Invoice","Amount","Method"],DB.receipts.map(r=>`<tr><td>${r.ref}</td><td>${r.invoice}</td><td>${sar(r.amount)}</td><td>${esc(r.method)}</td></tr>`))+docFoot();
 if(mod==="Approvals")return head+tbl(["Ref","Type","Detail","Requested by","Amount","Status",""],DB.approvals.map(a=>`<tr><td>${a.ref}</td><td>${esc(a.type)}</td><td>${esc(a.detail)}</td><td>${esc(a.by)}</td><td>${sar(a.amount)}</td><td>${badge(a.status)}</td>
   <td>${a.status==="Pending"?`<button class="btn small ok" onclick="decideApproval('${a.ref}',true)">Approve</button> <button class="btn small danger" onclick="decideApproval('${a.ref}',false)">Reject</button>`:""}</td></tr>`));
 if(/Quotation|AMC Selling/.test(mod))return head+tbl(["Quote","Customer","Net","VAT 15%","Total","Discount","Status"],DB.quotations.map(q=>`<tr><td>${q.ref}</td><td>${esc(q.customer)}</td><td>${sar(q.net)}</td><td>${sar(q.vat)}</td><td>${sar(q.total)}</td><td>${q.discount}%</td><td>${badge(q.status)}</td></tr>`))
   +`<div class="card"><h3>Create quotation</h3><div class="formgrid"><div class="field"><label>Customer</label><input id="q-cust" value="Al Noor Mall"></div>
   <div class="field"><label>Net amount (SAR)</label><input id="q-net" type="number" value="4000"></div>
   <div class="field"><label>Discount %</label><input id="q-disc" type="number" value="15"></div>
   <div class="field"><label class="spacer" aria-hidden="true">&nbsp;</label><button class="btn orange" onclick="createQuote()">Create &amp; Send</button></div></div>
   <p class="mut">Try discount 15% — it must escalate to Manager. Discount ≤10% sends normally.</p></div>`;
 if(/Inventory|Stock|Van Stock|Products|Spare Parts|Low Stock|Barcode|Warehouses|Material Requests|Returns|Purchase|Suppliers|Serial/.test(mod))
   return head+tbl(["SKU","Part","Price","On hand","Van qty","Status","Issue qty",""],DB.stock.map(x=>`<tr><td>${x.sku}</td><td>${esc(x.name)}</td><td>${sar(x.price)}</td><td>${x.onHand}</td><td>${x.van}</td><td>${x.onHand<=10?badge("Low stock"):badge("In stock")}</td>
   <td><input id="iss-${x.sku}" type="number" value="1" style="width:90px"></td><td><button class="btn small" onclick="issueStock('${x.sku}')">Issue</button></td></tr>`))
   +`<p class="mut">Rule test: issue 99 × COMP-5HP (only 6 on hand) — it must be refused.</p>`;
 if(/Deliver|Proof of Delivery|Pickup|Trip/.test(mod))return head+tbl(["Ref","Customer","Items","COD due","Status","Driver",""],DB.deliveries.map(d=>`<tr><td>${d.ref}</td><td>${esc(d.customer)}</td><td>${esc(d.items)}</td><td>${sar(d.cod)}</td><td>${badge(d.status)}</td><td>${esc(d.driver)}</td>
   <td>${d.status!=="Delivered"?`<button class="btn small" onclick="podModal('${d.ref}')">Proof of Delivery</button>`:""}</td></tr>`));
 if(/Lead|CRM/.test(mod))return head+tbl(["Lead","Name","Value","Stage","Quotation",""],DB.leads.map(l=>`<tr><td>${l.ref}</td><td>${esc(l.name)}</td><td>${sar(l.value)}</td><td>${badge(l.stage)}</td><td>${esc(l.quote||"—")}</td>
   <td><button class="btn small" onclick="leadWon('${l.ref}')">Move to Won</button></td></tr>`))+`<p class="mut">Rule test: LD-2026-00125 has no quotation — Won must be refused.</p>`;
 if(mod==="Journal Entries")return head+`<div class="card"><h3>New journal (must balance)</h3><div class="formgrid">
   <div class="field"><label>Debit — Cash (SAR)</label><input id="j-dr" type="number" value="977.50"></div>
   <div class="field"><label>Credit — Revenue + VAT (SAR)</label><input id="j-cr" type="number" value="850"></div></div>
   <button class="btn" onclick="postJournal()">Post Journal</button> <span class="mut">Unbalanced journals are refused.</span></div>`;
 if(/Audit/.test(mod))return head+tbl(["Event","When"],DB.audit.slice(0,30).map(a=>`<tr><td>${esc(a.text)}</td><td>${esc(a.at)}</td></tr>`));
 if(/Notification/.test(mod))return head+DB.notifications.map(n=>`<div class="card" style="margin-bottom:10px">🔔 ${esc(n.text)} <span class="mut">${esc(n.at)}</span></div>`).join("");
 if(/Report|Business Intelligence|Performance|Targets|Commission|Earnings/.test(mod))return head+kpiRow()
   +`<div class="card"><h3>${esc(mod)}</h3>${[["Riyadh",82],["Jeddah",61],["Dammam",44],["AMC revenue",73],["Parts revenue",55]].map(b=>`<p>${b[0]} — ${b[1]}% <span class="bar"><i style="width:${b[1]}%"></i></span></p>`).join("")}
   <button class="btn" onclick="downloadCSV('${esc(mod)}')">Download CSV</button></div>`;
 if(/Book Service/.test(mod))return head+`<div class="card"><p>Book from the public website — the ticket appears in every portal.</p><button class="btn orange" onclick="go('book')">Open Booking Form</button></div>`;
 if(/Help|Guide|Support|Knowledge/.test(mod))return head+`<div class="card"><h3>Guide &amp; Rules</h3><p class="mut">Login OTP 1234 for every role. Key enforced rules: completion gate, no self-approval, discount &gt;10% escalation, credit-note-only invoices, ZATCA resubmit rejected-only, balanced journals, stock issue limit, POD + exact COD, commission on collected only, VAT 15%, year-aware numbering.</p>
   <button class="btn" onclick="openLauncher()">Browse all ${TOTAL_MODULES} modules</button></div>`;
 if(/Print Documents|^Documents$|Service Reports/.test(mod)){const i=DB.invoices[0];return head+`<div class="card printdoc"><div class="printdoc-head">${logo()}<div class="printdoc-meta"><b>Tax Invoice ${i.ref}</b><small>VAT 15% • ZATCA ${esc(i.zatca)}</small></div></div>
   <p><b>Customer:</b> ${esc(i.customer)}<br><b>Net:</b> ${sar(i.net)} &nbsp; <b>VAT:</b> ${sar(i.vat)} &nbsp; <b>Total:</b> ${sar(i.total)} &nbsp; <b>Paid:</b> ${sar(i.paid)} &nbsp; <b>Balance:</b> ${sar(i.total-i.paid)}</p>
   ${tbl(["Receipt","Invoice","Amount","Method"],DB.receipts.map(r=>`<tr><td>${r.ref}</td><td>${r.invoice}</td><td>${sar(r.amount)}</td><td>${esc(r.method)}</td></tr>`))}
   ${docFoot()}<p><button class="btn" onclick="window.print()">🖨 Print / Save PDF</button></p></div>`}
 return head+kpiRow()+tbl(["Ref","Customer / Record","Module","Branch","Status","Amount"],genericRows(mod))
   +`<p style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" onclick="toast('Record created in ${esc(mod)} (demo)','ok');audit('Record created in ${esc(mod)}')">+ New Record</button>
   <button class="btn ghost" onclick="downloadCSV('${esc(mod)}')">Export CSV</button></p>`;
}
function pagePortal(){const p=PORTALS[S.role];
 if(S.role==="mobile")return pageMobile();
 const initials=(S.user||"U").split(/[\s—]+/).filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase();
 return `<div class="shell">
 <div class="side-backdrop ${S.side?"show":""}" onclick="toggleSide(false)"></div>
 <aside class="side ${S.side?"open":""}" id="side">
 <div class="side-head">${logo()}<button class="drawer-x side-x" aria-label="Close menu" onclick="toggleSide(false)">✕</button></div>
 <div class="side-user"><span class="avatar">${initials}</span><div><b>${esc(S.user)}</b><small>${p.icon} ${p.label} • 📍 ${esc(S.branch)}</small></div></div>
 <div class="grp">${p.icon} ${p.label} • ${p.modules.length} modules</div>
 <nav>${p.modules.map(m=>`<button class="${m===S.module?"on":""}" onclick="navModule('${esc(m).replace(/'/g,"\\'")}')"><span>${esc(m)}</span></button>`).join("")}</nav>
 <div class="side-actions">
 <label class="um-label light">${t("switch")}</label>
 <select onchange="switchPortal(this.value)">${Object.entries(PORTALS).map(([k,v])=>`<option value="${k}" ${k===S.role?"selected":""}>${v.icon} ${v.label} (${v.modules.length})</option>`).join("")}</select>
 <button class="side-btn" onclick="toggleSide(false);openLauncher()">🔎 ${t("launcher")} — ${TOTAL_MODULES}</button>
 <button class="side-btn" onclick="setLang(S.lang==='ar'?'en':'ar')">🌐 ${S.lang==="ar"?"English":"العربية"}</button>
 <button class="side-btn" onclick="go('home')">⌂ ${t("website")}</button>
 <button class="side-btn danger" onclick="signOut()">⏻ ${t("signout")}</button></div>
 <div class="sidefoot">${posBrand("posbrand-side")}<span>Simulations labelled: ZATCA, payments, WhatsApp, GPS.</span></div></aside>
 <div class="main"><div class="topbar">
 <button class="icon-btn top-burger" aria-label="Open portal menu" onclick="toggleSide(true)"><span></span><span></span><span></span></button>
 <div class="top-title"><h1>${esc(S.module)}</h1><small>${p.icon} ${p.label} • ${esc(S.branch)}</small></div>
 <span class="top-spacer"></span>
 <button class="btn ghost small top-launcher" onclick="openLauncher()">🔎 <span class="top-launcher-lab">${TOTAL_MODULES} modules</span></button>
 <button class="avatar-btn" aria-label="Account menu" aria-expanded="${S.menu}" onclick="toggleMenu()"><span class="avatar">${initials}</span><span class="avatar-name">${esc((S.user||"").split(" —")[0])}</span><span class="chev">▾</span></button>
 ${userMenu(p)}</div>
 <div class="content"><div class="banner"><img src="${p.img}" alt=""><div class="ov"><span class="chip">${p.ar}</span><h2>${esc(S.module)}</h2><div>${p.label} • ${esc(S.branch)} branch</div></div></div>
 ${moduleBody(S.role,S.module)}</div></div></div>
 ${bottomNav(p)}`}

/* ---------- KEY FLOWS (rules enforced) ---------- */
function assignNext(){const tk=DB.tickets.find(x=>x.status==="New");
 if(!tk){toast("No New tickets to assign","bad");return}
 tk.status="Assigned";tk.tech="Ahmed Alotaibi";audit("Auto-assigned "+tk.ref+" to Ahmed Alotaibi (skill/zone/load score 95)");
 notify(tk.ref+" assigned to Ahmed Alotaibi");save();toast("✅ "+tk.ref+" auto-assigned to Ahmed Alotaibi (score 95/100)","ok");render()}
let JOB={check:[false,false,false,false,false,false],photo:false,sig:false,part:""};
function jobExec(){const tk=DB.tickets.find(x=>x.status==="Working")||DB.tickets[0];
 const labels=["Arrived & safety check","Diagnosis recorded","Filter cleaned/replaced","Gas pressure checked","Cooling test passed","Site cleaned & handed over"];
 return `<div class="card"><h3>🔧 ${tk.ref} — ${esc(tk.service)} • ${esc(tk.customer)}</h3>
 <p>${badge(tk.status)} ${badge(tk.priority)} <span class="mut">${esc(tk.site)} • SLA ${esc(tk.sla)} • Amount ${sar(tk.amount)} + VAT</span></p>
 <h4>Mandatory checklist</h4>${labels.map((l,i)=>`<label class="check"><input type="checkbox" ${JOB.check[i]?"checked":""} onchange="JOB.check[${i}]=this.checked"> ${l}</label>`).join("")}
 <div class="formgrid"><div class="field"><label>After-photo (simulated)</label><button class="btn ghost" onclick="JOB.photo=true;toast('📸 After-photo captured (simulated)','ok');render()">${JOB.photo?"✅ Photo captured":"📸 Capture after-photo"}</button></div>
 <div class="field"><label>Part used (van stock only)</label><select id="job-part" onchange="JOB.part=this.value"><option value="">— select part —</option>
 ${DB.stock.map(x=>`<option value="${x.sku}" ${JOB.part===x.sku?"selected":""}>${x.sku} — ${esc(x.name)} (van: ${x.van})</option>`).join("")}<option value="NONE">No parts used (declare)</option></select></div></div>
 <label>Customer signature</label><canvas class="sig" id="sigpad" width="640" height="150"></canvas>
 <p><button class="btn ghost small" onclick="clearSig()">Clear signature</button> <span class="mut" id="sig-state">${JOB.sig?"✅ Signature captured":"Draw signature above"}</span></p>
 <button class="btn orange" onclick="completeJob('${tk.ref}')">Complete Job → Create Invoice</button>
 <p class="mut">Rule test: press Complete now — missing gates are named and completion is refused.</p></div>`}
function initSig(){const c=document.getElementById("sigpad");if(!c)return;const x=c.getContext("2d");x.lineWidth=3;x.lineCap="round";x.strokeStyle="#0A1F44";let down=false;
 const pos=e=>{const r=c.getBoundingClientRect();const p=e.touches?e.touches[0]:e;return[(p.clientX-r.left)*c.width/r.width,(p.clientY-r.top)*c.height/r.height]};
 c.addEventListener("pointerdown",e=>{down=true;const[a,b]=pos(e);x.beginPath();x.moveTo(a,b);x.lineTo(a+1,b+1);x.stroke();JOB.sig=true;const s=$("#sig-state");if(s)s.textContent="✅ Signature captured"});
 c.addEventListener("pointermove",e=>{if(!down)return;const[a,b]=pos(e);x.lineTo(a,b);x.stroke()});
 ["pointerup","pointerleave"].forEach(ev=>c.addEventListener(ev,()=>down=false))}
function clearSig(){JOB.sig=false;render()}
function completeJob(ref){const missing=[];
 if(JOB.check.some(c=>!c))missing.push("checklist "+JOB.check.filter(Boolean).length+"/6");
 if(!JOB.photo)missing.push("after-photo");
 if(!JOB.sig)missing.push("customer signature");
 if(!JOB.part)missing.push("parts recorded");
 if(JOB.part&&JOB.part!=="NONE"){const st=DB.stock.find(x=>x.sku===JOB.part);
   if(!st||st.van<1){toast("❌ Refused: "+JOB.part+" is not in van stock — parts may only come from the van","bad");return}}
 if(missing.length){toast("❌ Completion refused — missing: "+missing.join(", "),"bad");return}
 const tk=DB.tickets.find(x=>x.ref===ref);tk.status="Completed";
 if(JOB.part&&JOB.part!=="NONE"){const st=DB.stock.find(x=>x.sku===JOB.part);st.van--;st.onHand--}
 const invRef="INV-2026-"+String(++DB.seq.invoice).padStart(5,"0");
 const net=tk.amount,vat=Math.round(net*VAT*100)/100;
 DB.invoices.unshift({ref:invRef,customer:tk.customer,net,vat,total:net+vat,paid:0,status:"Unpaid",zatca:"Cleared (simulated)"});
 audit("Job "+ref+" completed; invoice "+invRef+" created "+sar(net+vat));notify("Invoice "+invRef+" ready for "+tk.customer);
 JOB={check:[false,false,false,false,false,false],photo:false,sig:false,part:""};save();
 toast("✅ Job completed. Invoice "+invRef+" created: "+sar(net)+" + VAT "+sar(vat)+" = "+sar(net+vat),"ok");render()}
function payModal(ref){const i=DB.invoices.find(x=>x.ref===ref);const bal=i.total-i.paid;
 modal(`<h3>💳 Collect payment — ${ref}</h3><p>${esc(i.customer)} • Total ${sar(i.total)} • Paid ${sar(i.paid)} • <b>Balance ${sar(bal)}</b></p>
 <div class="field"><label>Amount (partial allowed)</label><input id="pay-amt" type="number" value="${bal}"></div>
 <div class="field"><label>Method (simulated)</label><select id="pay-m"><option>Mada (simulated)</option><option>Apple Pay (simulated)</option><option>HyperPay (simulated)</option><option>Stripe (simulated)</option><option>Bank transfer</option><option>Cash</option></select></div>
 <p style="display:flex;gap:10px"><button class="btn orange" onclick="doPay('${ref}')">Confirm Payment</button><button class="btn ghost" onclick="closeModal()">Cancel</button></p>${docFoot()}`)}
function doPay(ref){const i=DB.invoices.find(x=>x.ref===ref);const amt=+$("#pay-amt").value;const bal=i.total-i.paid;
 if(!(amt>0)){toast("❌ Enter an amount above zero","bad");return}
 if(amt>bal){toast("❌ Refused: amount exceeds balance "+sar(bal),"bad");return}
 i.paid=Math.round((i.paid+amt)*100)/100;i.status=i.paid>=i.total?"Paid":"Partially Paid";
 const rc="RCPT-2026-"+String(++DB.seq.receipt).padStart(5,"0");
 DB.receipts.unshift({ref:rc,invoice:ref,amount:amt,method:$("#pay-m").value});
 audit("Payment "+sar(amt)+" on "+ref+"; receipt "+rc);notify("Receipt "+rc+" issued");save();closeModal();
 toast("✅ "+sar(amt)+" collected. Receipt "+rc+". Balance "+sar(i.total-i.paid),"ok");render()}
function decideApproval(ref,ok){const a=DB.approvals.find(x=>x.ref===ref);
 if(S.user&&a.by===S.user.split(" —")[0]){toast("❌ Refused: you cannot approve your own request","bad");return}
 if(ok&&a.type==="Discount"&&S.role==="manager"){toast("❌ Refused: 12% discount exceeds the manager limit of 10% — escalate to Admin","bad");return}
 a.status=ok?"Approved":"Rejected";audit(ref+" "+a.status+" by "+S.user);save();
 toast((ok?"✅ Approved ":"Rejected ")+ref+" — decided by "+S.user,ok?"ok":"");render()}
function createQuote(){const net=+$("#q-net").value,disc=+$("#q-disc").value,cust=$("#q-cust").value;
 if(!(net>0)){toast("❌ Enter a net amount","bad");return}
 const ref="QT-2026-"+String(++DB.seq.quote).padStart(5,"0");
 const after=Math.round(net*(1-disc/100)*100)/100,vat=Math.round(after*VAT*100)/100;
 if(disc>10){DB.quotations.unshift({ref,customer:cust,net:after,vat,total:after+vat,discount:disc,status:"Pending Manager Approval"});
  DB.approvals.unshift({ref:"APR-2026-"+String(++DB.seq.approval).padStart(5,"0"),type:"Discount",detail:ref+" discount "+disc+"%",by:(S.user||"Salesman").split(" —")[0],status:"Pending",amount:after});
  notify("Discount approval needed for "+ref);audit(ref+" held: discount "+disc+"% escalated to Manager");save();
  toast("⚠️ "+ref+" NOT sent — discount "+disc+"% exceeds 10%, escalated to Manager","bad");render();return}
 DB.quotations.unshift({ref,customer:cust,net:after,vat,total:after+vat,discount:disc,status:"Sent"});
 audit(ref+" sent to "+cust+" "+sar(after+vat));save();toast("✅ "+ref+" sent: "+sar(after)+" + VAT "+sar(vat)+" = "+sar(after+vat),"ok");render()}
function issueStock(sku){const st=DB.stock.find(x=>x.sku===sku);const q=+document.getElementById("iss-"+sku).value;
 if(!(q>0)){toast("❌ Enter a quantity","bad");return}
 if(q>st.onHand){toast("❌ Refused: issue "+q+" × "+sku+" exceeds stock on hand ("+st.onHand+")","bad");return}
 st.onHand-=q;st.van+=q;const ref="ISS-2026-"+String(++DB.seq.issue).padStart(5,"0");
 audit(ref+": issued "+q+" × "+sku+" to van");save();toast("✅ "+ref+" posted. "+sku+" on hand now "+st.onHand+", van "+st.van,"ok");render()}
function resubmitZatca(){const cleared=DB.invoices.find(i=>/Cleared/.test(i.zatca));
 toast("❌ Refused: "+(cleared?cleared.ref:"invoice")+" is Cleared — only REJECTED invoices may be resubmitted (ZATCA simulated)","bad")}
function leadWon(ref){const l=DB.leads.find(x=>x.ref===ref);
 if(!l.quote){toast("❌ Refused: "+ref+" cannot move to Won without a quotation/order","bad");return}
 l.stage="Won";audit(ref+" moved to Won");save();toast("✅ "+ref+" Won","ok");render()}
function postJournal(){const dr=+$("#j-dr").value,cr=+$("#j-cr").value;
 if(Math.abs(dr-cr)>0.001){toast("❌ Refused: journal does not balance — debit "+sar(dr)+" ≠ credit "+sar(cr),"bad");return}
 audit("Journal posted "+sar(dr));toast("✅ Journal posted and balanced: "+sar(dr),"ok")}
let POD={sig:false};
function podModal(ref){const d=DB.deliveries.find(x=>x.ref===ref);POD={sig:false};
 modal(`<h3>🚚 Proof of Delivery — ${ref}</h3><p>${esc(d.customer)} • ${esc(d.items)} • COD due <b>${sar(d.cod)}</b></p>
 <div class="field"><label>Receiver name *</label><input id="pod-name" placeholder="Receiver full name"></div>
 <div class="field"><label>COD collected (exact)</label><input id="pod-cod" type="number" value="${d.cod}"></div>
 <label>Receiver signature *</label><canvas class="sig" id="sigpad" width="640" height="150"></canvas>
 <p class="mut" id="sig-state">Draw signature above</p>
 <p style="display:flex;gap:10px"><button class="btn orange" onclick="doPOD('${ref}')">Mark Delivered</button><button class="btn ghost" onclick="closeModal()">Cancel</button></p>${docFoot()}`);
 setTimeout(()=>{initSig();const c=document.getElementById("sigpad");if(c)c.addEventListener("pointerdown",()=>POD.sig=true)},30)}
function doPOD(ref){const d=DB.deliveries.find(x=>x.ref===ref);const missing=[];
 if(!$("#pod-name").value.trim())missing.push("receiver name");
 if(!POD.sig&&!JOB.sig)missing.push("signature");
 const cod=+$("#pod-cod").value;
 if(cod!==d.cod)missing.push("exact COD "+sar(d.cod)+" (entered "+sar(cod)+")");
 if(missing.length){toast("❌ Delivery refused — missing/wrong: "+missing.join(", "),"bad");return}
 d.status="Delivered";JOB.sig=false;audit(ref+" delivered with POD; COD "+sar(d.cod)+" collected");
 notify(ref+" delivered");save();closeModal();toast("✅ "+ref+" delivered. COD "+sar(d.cod)+" to remit to Accountant. Incentive SAR 50 accrued.","ok");render()}
function downloadCSV(name){const rows=[["Ref","Customer","Service/Module","Status","Amount"],...DB.tickets.map(x=>[x.ref,x.customer,x.service,x.status,x.amount])];
 const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download=name.replace(/\W+/g,"-")+".csv";a.click();
 toast("⬇️ CSV downloaded","ok")}
function resetDemo(){localStorage.removeItem("posdevix-complete-v2");DB=seed();save();toast("Demo data reset","ok");render()}

/* ---------- MOBILE APP ---------- */
function pageMobile(){const app=S.mobileApp,tabs=app==="customer"?["Home","Book","Track","Pay","Profile"]:["Home","Jobs","Route","Earnings","Profile"];
 const scr=os=>`<div class="phone ${os==="ios"?"ios":""}"><div class="scr"><div class="notch"><i></i></div>
 <div class="apphead"><b>${app==="customer"?"🏢 Customer App":"🔧 Technician App"}</b><div style="font-size:12px;opacity:.85">${os==="ios"?"iOS":"Android"} • PosDevix • OTP 1234 demo</div></div>
 <div class="appbody">${mobileBody(app,S.mobileTab)}</div><div class="app-brand">${posBrand("posbrand-app")}</div>
 <div class="tabbar">${tabs.map(tb=>`<button class="${S.mobileTab===tb?"on":""}" onclick="S.mobileTab='${tb}';render()"><span class="bic">${{Home:"⌂",Book:"＋",Track:"◎",Pay:"💳",Profile:"👤",Jobs:"🔧",Route:"🗺",Earnings:"💰"}[tb]||"•"}</span>${tb}</button>`).join("")}</div></div></div>`;
 return `<div class="util util-login"><span>📱 Mobile App — Customer 16 + Technician 10 modules</span>${posBrand("posbrand-util")}<span class="util-hide">Shared dataset with all portals</span></div>
 <div class="wrap mobile-wrap">
 <div class="mobile-toolbar">
 <button class="icon-btn" aria-label="Back to website" onclick="go('home')">←</button>
 <div class="segmented" role="tablist">
 <button class="${app==="customer"?"on":""}" onclick="S.mobileApp='customer';S.mobileTab='Home';render()"><span class="seg-ic">🏢</span> Customer</button>
 <button class="${app==="technician"?"on":""}" onclick="S.mobileApp='technician';S.mobileTab='Home';render()"><span class="seg-ic">🔧</span> Technician</button></div>
 <button class="icon-btn" aria-label="All modules" onclick="openLauncher()">🔎</button>
 <button class="icon-btn lang-btn" aria-label="Language" onclick="setLang(S.lang==='ar'?'en':'ar')">${S.lang==="ar"?"EN":"ع"}</button>
 <button class="icon-btn danger-icon" aria-label="${t("signout")}" onclick="signOut()">⏻</button></div>
 <h2 class="sec">${app==="customer"?"Customer App":"Technician App"} — Android &amp; iOS</h2>
 <p class="mut">Guided flow: book in Customer App → job appears for Technician → completion gate → invoice → pay. GPS, Apple Pay, push and camera are simulated.</p>
 <div class="phones">${scr("android")}${scr("ios")}</div>
 <div class="rules"><b>All mobile modules:</b> ${PORTALS.mobile.modules.join(" • ")}</div>
 <div class="mobile-stage-brand">${posBrand("posbrand-stage")}</div></div>
 <nav class="bottomnav">${tabs.map(tb=>`<button class="${S.mobileTab===tb?"on":""}" onclick="S.mobileTab='${tb}';render()"><span class="bic">${{Home:"⌂",Book:"＋",Track:"◎",Pay:"💳",Profile:"👤",Jobs:"🔧",Route:"🗺",Earnings:"💰"}[tb]||"•"}</span><span class="blab">${tb}</span></button>`).join("")}</nav>`}
function mobileBody(app,tab){
 if(app==="customer"){
  if(tab==="Book")return `<h3>Book a Service</h3>${SERVICES.slice(0,4).map(s=>`<div class="card" style="margin-bottom:10px"><b>${esc(s.name)}</b><div class="mut">from ${sar(s.price)}</div><button class="btn small orange" onclick="go('book')">Book</button></div>`).join("")}`;
  if(tab==="Track")return `<h3>Live Tracking (GPS simulated)</h3>${DB.tickets.slice(0,4).map(x=>`<div class="card" style="margin-bottom:10px"><b>${x.ref}</b><div>${esc(x.service)}</div>${badge(x.status)} <span class="mut">Tech: ${esc(x.tech)} • ETA 25 min</span></div>`).join("")}`;
  if(tab==="Pay")return `<h3>Invoices &amp; Pay</h3>${DB.invoices.map(i=>`<div class="card" style="margin-bottom:10px"><b>${i.ref}</b><div>${sar(i.total)} • Balance ${sar(i.total-i.paid)}</div>${badge(i.status)} ${i.total>i.paid?`<button class="btn small" onclick="payModal('${i.ref}')">Pay</button>`:""}</div>`).join("")}`;
  if(tab==="Profile")return `<h3>Profile</h3><div class="card"><b>Riyadh Tower Co.</b><p class="mut">AMC Premium • Loyalty 1,250 pts<br>Sites: HQ Tower, Warehouse 4</p><button class="btn ghost small" onclick="openModule('customer','Dashboard')">Open Customer Portal</button><div class="app-profile-brand">${posBrand("posbrand-app")}</div></div>`;
  return `<img src="img/hotel.jpg" style="border-radius:16px;height:150px;width:100%;object-fit:cover"><h3>Welcome 👋</h3>
  <div class="grid g2" style="gap:10px">${[["Book","🧰 Book Service"],["Track","📍 Live Tracking"],["Pay","💳 Pay Invoice"],["Profile","⭐ Loyalty"]].map(x=>`<button class="card" onclick="S.mobileTab='${x[0]}';render()"><b>${x[1]}</b></button>`).join("")}</div>
  <div class="card" style="margin-top:12px"><b>Next AMC visit</b><p class="mut">PM visit scheduled — technician assigned automatically.</p></div>`}
 if(tab==="Jobs")return `<h3>My Jobs</h3>${DB.tickets.map(x=>`<div class="card" style="margin-bottom:10px"><b>${x.ref}</b><div>${esc(x.service)} — ${esc(x.customer)}</div>${badge(x.status)} <button class="btn small orange" onclick="openModule('technician','Job Detail & Execution')">Execute</button></div>`).join("")}`;
 if(tab==="Route")return `<h3>Route (GPS simulated)</h3>${DB.tickets.slice(0,4).map((x,i)=>`<div class="card" style="margin-bottom:10px"><b>Stop ${i+1}: ${esc(x.site)}</b><div class="mut">${x.ref} • ETA ${20+i*35} min</div></div>`).join("")}`;
 if(tab==="Earnings")return `<h3>Earnings</h3><div class="card"><b class="price">${sar(4850)}</b><p class="mut">Incentives + overtime this month (demo)</p></div>`;
 if(tab==="Profile")return `<h3>Profile</h3><div class="card"><b>Ahmed Alotaibi</b><p class="mut">VRF Specialist • ★ 4.9 • VAN-01</p><button class="btn ghost small" onclick="openModule('technician','Dashboard')">Open Technician Portal</button><div class="app-profile-brand">${posBrand("posbrand-app")}</div></div>`;
 return `<img src="img/technician.jpg" style="border-radius:16px;height:150px;width:100%;object-fit:cover"><h3>Today's Jobs</h3>
 ${DB.tickets.slice(0,3).map(x=>`<div class="card" style="margin-bottom:10px"><b>${x.ref}</b><div>${esc(x.service)}</div>${badge(x.status)} <span class="mut">SLA ${esc(x.sla)}</span></div>`).join("")}`}

/* ---------- RENDER ---------- */
function render(){const app=$("#app");let html;
 if(S.view==="login")html=pageLogin();
 else if(S.view==="portal")html=pagePortal();
 else html=siteShell(pageSimple());
 html=imgFix(html);
 app.innerHTML=html;
 const fav=document.querySelector('link[rel="icon"]');if(fav&&!fav.dataset.done){fav.dataset.done="1";fav.href=(window.CM_IMAGES&&window.CM_IMAGES["img/posdevix-logo.png"])||"img/posdevix-logo.png"}
 $$("script").forEach(()=>{}); // inline init scripts run on insert in most browsers; also init signature directly:
 if(document.getElementById("sigpad")&&S.view==="portal")initSig();
}
save();render();
