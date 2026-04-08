import { useState, useRef, useEffect } from "react";
import "./App.css";
const F="'Poppins', sans-serif";
const CTA_C="#EF5350";

/* ═══════════════════════════════════════
   ICONS
   ═══════════════════════════════════════ */
const Chk=()=>(<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="10" fill="#34C759"/><path d="M6 10.5L8.5 13L14 7.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const RE=()=>(<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="#D1D5DB" strokeWidth="2"/></svg>);
const RBl=()=>(<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="#3B82F6" strokeWidth="2"/><circle cx="10" cy="10" r="5" fill="#3B82F6"/></svg>);
const RBe=()=>(<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="#D1D5DB" strokeWidth="1.5"/></svg>);
const CalI=()=>(<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="1.5" y="3" width="15" height="13.5" rx="2" stroke="#9CA3AF" strokeWidth="1.5"/><path d="M1.5 7.5H16.5" stroke="#9CA3AF" strokeWidth="1.5"/><path d="M5.25 1.5V4.5M12.75 1.5V4.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const ChR=()=>(<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3l5 5-5 5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const ChD=({open})=>(<svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{transition:"transform .2s",transform:open?"rotate(0)":"rotate(-90deg)"}}><path d="M5 8l5 5 5-5" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const XS=()=>(<svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M3 3l8 8M11 3l-8 8" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const WI=()=>(<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="#EF4444" strokeWidth="1.5"/><path d="M8 5v3M8 10v.5" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const PI=()=>(<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const ClkI=()=>(<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="#9CA3AF" strokeWidth="1"/><path d="M6 3v3l2 1.5" stroke="#9CA3AF" strokeWidth="1" strokeLinecap="round"/></svg>);
const SrI=()=>(<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="#9CA3AF" strokeWidth="1.5"/><path d="M11 11l3.5 3.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const UpArrow=()=>(<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" stroke="#FECDD3" strokeWidth="1.5"/><path d="M9 16l5-5 5 5" stroke="#E53E6B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 11v10" stroke="#E53E6B" strokeWidth="2" strokeLinecap="round"/></svg>);
const CheckGreen=()=>(<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1.5"/><path d="M9 14.5L12.5 18L19 11" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const TinyPlus=()=>(<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 1v8M1 5h8" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round"/></svg>);
const TinyX=()=>(<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 2l6 6M8 2l-6 6" stroke="#EF4444" strokeWidth="1.3" strokeLinecap="round"/></svg>);

/* ═══════════════════════════════════════
   VEHICLE SVG ICONS
   ═══════════════════════════════════════ */
const VC="#991B1B";const VC2="#B91C1C";const VCL="#DC2626";const VCH="#7F1D1D";const VCS="#FCA5A5";
const CarI=()=>(<svg width="90" height="48" viewBox="0 0 90 48" fill="none">
  <path d="M8 30c0-2 1-3 2-4l4-1h60l4 1c1 1 2 2 2 4v5a2 2 0 01-2 2H10a2 2 0 01-2-2v-5z" fill={VCL}/>
  <path d="M22 25l8-14c1.5-2.5 4-4 7-4h18c3 0 5 1.5 6.5 4l8 14" fill={VC2}/>
  <path d="M62 25l-6-12c-1-2-3-3-5-3h-4l12 15" fill={VCS} fillOpacity=".35"/>
  <path d="M30 25l-4-8c-.5-1 0-2 1-2h8l-2 10" fill="#FEE2E2" fillOpacity=".25"/>
  <rect x="10" y="30" width="14" height="3" rx="1" fill={VCH} fillOpacity=".4"/>
  <rect x="66" y="30" width="14" height="3" rx="1" fill={VCH} fillOpacity=".4"/>
  <path d="M6 32h4v2H8a2 2 0 01-2-2z" fill="#FBBF24"/>
  <path d="M80 32h4v0a2 2 0 01-2 2h-2v-2z" fill="#FBBF24"/>
  <circle cx="22" cy="38" r="7" fill="#1C1917"/><circle cx="22" cy="38" r="4.5" fill="#44403C"/><circle cx="22" cy="38" r="2" fill="#78716C"/>
  <circle cx="68" cy="38" r="7" fill="#1C1917"/><circle cx="68" cy="38" r="4.5" fill="#44403C"/><circle cx="68" cy="38" r="2" fill="#78716C"/>
  <path d="M35 13h8v1h-8z" fill="#fff" fillOpacity=".15"/>
</svg>);
const PcvI=()=>(<svg width="90" height="48" viewBox="0 0 90 48" fill="none">
  <rect x="3" y="8" width="78" height="26" rx="4" fill={VC2}/>
  <rect x="3" y="6" width="78" height="5" rx="2.5" fill={VCH}/>
  <path d="M3 32h78v3a3 3 0 01-3 3H6a3 3 0 01-3-3v-3z" fill={VCL}/>
  {[9,22,35,48,61].map(x=><rect key={x} x={x} y="13" width="10" height="14" rx="2" fill="#1E3A5F" fillOpacity=".5"/>)}
  {[9,22,35,48,61].map(x=><rect key={x+"g"} x={x+1} y="14" width="8" height="6" rx="1" fill="#93C5FD" fillOpacity=".25"/>)}
  <rect x="74" y="13" width="5" height="14" rx="2" fill={VCH}/>
  <path d="M3 34h4v2H5a2 2 0 01-2-2z" fill="#FBBF24"/>
  <path d="M77 34h4v0a2 2 0 01-2 2h-2v-2z" fill="#EF4444"/>
  <circle cx="16" cy="39" r="6" fill="#1C1917"/><circle cx="16" cy="39" r="3.5" fill="#44403C"/><circle cx="16" cy="39" r="1.5" fill="#78716C"/>
  <circle cx="68" cy="39" r="6" fill="#1C1917"/><circle cx="68" cy="39" r="3.5" fill="#44403C"/><circle cx="68" cy="39" r="1.5" fill="#78716C"/>
  <circle cx="76" cy="39" r="6" fill="#1C1917"/><circle cx="76" cy="39" r="3.5" fill="#44403C"/><circle cx="76" cy="39" r="1.5" fill="#78716C"/>
</svg>);
const GcvI=()=>(<svg width="90" height="48" viewBox="0 0 90 48" fill="none">
  <rect x="3" y="8" width="50" height="26" rx="2" fill={VC2}/>
  <rect x="5" y="10" width="46" height="22" rx="1" fill={VCH} fillOpacity=".6"/>
  <path d="M3 32h50v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4z" fill={VCL}/>
  <rect x="6" y="32" width="44" height="1" rx=".5" fill="#fff" fillOpacity=".15"/>
  <path d="M53 16h18c5 0 8 3 8 6v12H53V16z" fill={VC2}/>
  <path d="M56 18h12c3 0 5 2 5 4v4H56v-8z" fill="#1E3A5F" fillOpacity=".45"/>
  <path d="M53 32h26v4a2 2 0 01-2 2H55a2 2 0 01-2-2v-4z" fill={VCL}/>
  <path d="M77 34h4v0a2 2 0 01-2 2h-2v-2z" fill="#FBBF24"/>
  <circle cx="16" cy="40" r="6" fill="#1C1917"/><circle cx="16" cy="40" r="3.5" fill="#44403C"/><circle cx="16" cy="40" r="1.5" fill="#78716C"/>
  <circle cx="28" cy="40" r="6" fill="#1C1917"/><circle cx="28" cy="40" r="3.5" fill="#44403C"/><circle cx="28" cy="40" r="1.5" fill="#78716C"/>
  <circle cx="40" cy="40" r="6" fill="#1C1917"/><circle cx="40" cy="40" r="3.5" fill="#44403C"/><circle cx="40" cy="40" r="1.5" fill="#78716C"/>
  <circle cx="68" cy="40" r="6" fill="#1C1917"/><circle cx="68" cy="40" r="3.5" fill="#44403C"/><circle cx="68" cy="40" r="1.5" fill="#78716C"/>
</svg>);
const MscI=()=>(<svg width="90" height="52" viewBox="0 0 90 52" fill="none">
  <rect x="38" y="36" width="42" height="6" rx="3" fill="#1C1917"/>
  <rect x="35" y="38" width="48" height="4" rx="2" fill="#292524"/>
  {[38,44,50,56,62,68,74].map(x=><rect key={x} x={x} y="40" width="2" height="2" rx=".5" fill="#78716C"/>)}
  <rect x="48" y="22" width="24" height="16" rx="3" fill={VC2}/>
  <rect x="50" y="24" width="10" height="8" rx="2" fill="#1E3A5F" fillOpacity=".45"/>
  <rect x="46" y="20" width="28" height="4" rx="2" fill={VCH}/>
  <path d="M48 22l-6 8-2-2 6-8z" fill={VCL} strokeWidth="0"/>
  <path d="M42 30l-14 4-1-3 14-4z" fill={VC2}/>
  <path d="M28 34l-6 6 3 2 6-6z" fill={VCL}/>
  <circle cx="24" cy="42" r="3" fill={VC2}/>
  <path d="M22 44l-8 2v-3l8-2z" fill="#FBBF24"/>
  <circle cx="52" cy="42" r="6" fill="#1C1917"/><circle cx="52" cy="42" r="3.5" fill="#44403C"/><circle cx="52" cy="42" r="1.5" fill="#78716C"/>
  <circle cx="72" cy="42" r="6" fill="#1C1917"/><circle cx="72" cy="42" r="3.5" fill="#44403C"/><circle cx="72" cy="42" r="1.5" fill="#78716C"/>
</svg>);

const vIc = {
  "Private Car": () => <img src="/icons/car.png" className="vehicle-img" alt="Private Car" />,
  PCV: () => <img src="/icons/bus.png" className="vehicle-img" alt="PCV" />,
  GCV: () => <img src="/icons/truck.png" className="vehicle-img" alt="GCV" />,
  Misc: () => <img src="/icons/excavator.png" className="vehicle-img" alt="Misc" />
};

/* ═══════════════════════════════════════
   STATIC DATA
   ═══════════════════════════════════════ */
const stMap={PCV:["Bus","Car","Auto Rickshaw","E-Rickshaw"],GCV:["Pick Up/Delivery Van","Truck","Bulker","Dumper","Tanker","Container","Loader","Garbage Van"],Misc:["Construction Equipments","Agricultural Equipments","Ambulance","Crane","Excavators","Bulldozer","Others"]};
const busU=["School Bus","Contract Bus School","Contract Bus Staff","Route Bus"];
const mkO=["Maruti Suzuki","Hyundai","Tata","Mahindra","Toyota","Honda","Kia","MG","Volkswagen","Skoda"];
const mdM={"Maruti Suzuki":["Swift","Baleno","Brezza"],"Hyundai":["Creta","Venue","i20"],"Tata":["Nexon","Punch","Harrier"],"Mahindra":["XUV700","Thar"],"Toyota":["Innova","Fortuner"],"Honda":["City","Amaze"],"Kia":["Seltos","Sonet"],"MG":["Hector","Astor"],"Volkswagen":["Taigun","Virtus"],"Skoda":["Kushaq","Slavia"]};
const vrO=["LXI","VXI","ZXI","ZXI+","Alpha","Delta","Base","Mid","Top"];
const fuelO=["Petrol","Diesel","CNG","LPG","Electric","Hybrid"];
const rtoO=["DL01-Delhi","KA01-Bengaluru","MH01-Mumbai","GJ01-Ahmedabad","TN01-Chennai","UP01-Lucknow","MP01-Indore","PB01-Amritsar"];
const insO=["ICICI Lombard","HDFC Ergo","Bajaj Allianz","Tata AIG","New India","United India","SBI General","Reliance General","Go Digit","Acko"];
const addO=["Zero Depreciation","Engine Protector","Road Side Assistance","Key Replacement","Tyre Protector","Return to Invoice","Consumable Cover","NCB Protector"];

/* ═══════════════════════════════════════
   VAHAN SIMULATED DATABASE
   ═══════════════════════════════════════ */
const vahanDB={"UP70FW0734":{rn:"UP70FW0734",rd:"2021-09-22",mm:"September",my:2021,vt:"Private Car",st:"",su:"",gvw:0,seats:5,cc:1197,fuel:"Petrol",make:"Hyundai",model:"i10",variant:"Sportz",owner:"Individual",rto:"UP70",on:"Rajesh Kumar"},"GJ16BB0053":{rn:"GJ16BB0053",rd:"2012-04-02",mm:"March",my:2012,vt:"Private Car",st:"",su:"",gvw:0,seats:5,cc:1396,fuel:"Diesel",make:"Hyundai",model:"i20",variant:"Sportz 1.4 CRDI",owner:"Individual",rto:"GJ16",on:"Amit Patel"},"JK01AS5300":{rn:"JK01AS5300",rd:"2022-11-14",mm:"October",my:2022,vt:"Private Car",st:"",su:"",gvw:0,seats:7,cc:2184,fuel:"Diesel",make:"Mahindra",model:"Scorpio",variant:"S",owner:"Organization",rto:"JK01",on:"Kashmir Transport Pvt Ltd"},"MP09DT9721":{rn:"MP09DT9721",rd:"2024-09-23",mm:"September",my:2024,vt:"GCV",st:"Auto",su:"",gvw:995,seats:1,cc:236,fuel:"CNG",make:"Bajaj",model:"Maxima",variant:"Cargo-CNG",owner:"Individual",rto:"MP09",on:"Suresh Yadav"},"PB10HH3697":{rn:"PB10HH3697",rd:"2012-07-24",mm:"June",my:2012,vt:"GCV",st:"Tipper",su:"",gvw:8000,seats:3,cc:3455,fuel:"Diesel",make:"Swaraj",model:"Mazda",variant:"ZT 45 AB TC Tipper",owner:"Individual",rto:"PB10",on:"Gurpreet Singh"},"RJ21PA3835":{rn:"RJ21PA3835",rd:"2011-02-11",mm:"November",my:2010,vt:"PCV",st:"Bus",su:"School Bus",gvw:0,seats:32,cc:3783,fuel:"Diesel",make:"TATA",model:"LP 712",variant:"Starbus 32 seater",owner:"Organization",rto:"RJ21",on:"Rajasthan Public School"},"OD16K2494":{rn:"OD16K2494",rd:"2022-10-29",mm:"October",my:2022,vt:"GCV",st:"Pick Up/Delivery Van",su:"",gvw:3490,seats:2,cc:2523,fuel:"Diesel",make:"Mahindra",model:"Bolero Pickup",variant:"3490 GVW",owner:"Individual",rto:"OD16",on:"Manoj Sahoo"},"UP72AT6513":{rn:"UP72AT6513",rd:"2019-07-16",mm:"July",my:2019,vt:"PCV",st:"Auto Rickshaw",su:"",gvw:1,seats:4,cc:199,fuel:"Diesel",make:"Bajaj",model:"Auto",variant:"Maxima",owner:"Organization",rto:"UP72",on:"City Auto Services"},"MH38AD7635":{rn:"MH38AD7635",rd:"2024-08-30",mm:"June",my:2024,vt:"Misc",st:"Backhoe Loader",su:"",gvw:0,seats:0,cc:3532,fuel:"Diesel",make:"Mahindra",model:"Backhoe",variant:"Loader",owner:"Individual",rto:"MH38",on:"Prakash Deshmukh"},"GJ09BL4420":{rn:"GJ09BL4420",rd:"2017-11-23",mm:"October",my:2017,vt:"Private Car",st:"Car",su:"",gvw:0,seats:12,cc:2596,fuel:"Diesel",make:"Force",model:"Trax Cruiser",variant:"New N10",owner:"Organization",rto:"GJ09",on:"Gujarat Tours & Travels"},"UP32SN4546":{rn:"UP32SN4546",rd:"2023-01-21",mm:"November",my:2022,vt:"PCV",st:"Car",su:"",gvw:0,seats:7,cc:1493,fuel:"Diesel",make:"Mahindra",model:"Bolero",variant:"Neo 10",owner:"Individual",rto:"UP32",on:"Dinesh Verma"},"HR27L5246":{rn:"HR27L5246",rd:"2023-01-23",mm:"November",my:2022,vt:"Misc",st:"Agricultural Tractor",su:"",gvw:0,seats:0,cc:3065,fuel:"Diesel",make:"John deere",model:"Tractor",variant:"1550 TGR",owner:"Individual",rto:"HR27",on:"Rampal Jat"},"UP53BY0598":{rn:"UP53BY0598",rd:"2015-11-03",mm:"June",my:2015,vt:"Misc",st:"Agricultural Tractor",su:"",gvw:1,seats:1,cc:1,fuel:"Diesel",make:"ESCORTS CONSTRUCTION EQUIPMENT LTD",model:"TRX",variant:"1550 plus",owner:"Individual",rto:"UP53",on:"Shivam Tiwari"},"KA37EK2246":{rn:"KA37EK2246",rd:"2020-03-15",mm:"February",my:2020,vt:"Bike",st:"",su:"",gvw:0,seats:2,cc:124,fuel:"Petrol",make:"Honda",model:"Activa",variant:"6G DLX",owner:"Individual",rto:"KA37",on:"Venkatesh R"}};

const pad=n=>String(n).padStart(2,"0");const fmtD=d=>`${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`;const mN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

/* Cases data */
const sCfg={"Quote Requested":{tc:"#DC2626",cta:"View Progress"},"Quote Shared":{tc:"#2563EB",cta:"View Quotes"},"Docs Pending":{tc:"#DC2626",cta:"Upload Docs"},"Proposal Pending":{tc:"#DC2626",cta:"Complete Proposal"},"Payment Link Pending":{tc:"#2563EB",cta:"View Progress"},"Payment Link Shared":{tc:"#2563EB",cta:"Complete Payment"},"Payment Done":{tc:"#EA580C",cta:"View Progress"},"Booked":{tc:"#16A34A",cta:"Download Policy"}};
const showIns=["Proposal Pending","Payment Link Pending","Payment Link Shared","Payment Done","Booked"];
const showPol=["Booked"];
const casesData=[{id:1,cs:"Booked",hs:"RENEWAL",t:"30m",r:"GJ01RL5750",v:"Car - Honda Brio 1.2 S",o:"Sudhanshu Rai",g:"GID140337",cr:"Dadesagar S.",ins:"Royal Sundaram",ic:"#1E40AF",pr:"₹11809",pn:"VPC152118400104"},{id:2,cs:"Quote Requested",hs:"RENEWAL BREAKIN",t:"59m",r:"RJ21TA1387",v:"PCV - Mahindra Bolero B6",o:"Deva Ram",g:"GID265140",cr:"Lokesh Shah",ins:"Shriram General",ic:"#6D28D9",pr:"₹20756",pn:""},{id:3,cs:"Quote Shared",hs:"RENEWAL",t:"1h",r:"GJ12DA9003",v:"Car - Honda Amaze V CVT",o:"Kawal Singh",g:"GID121504",cr:"Lokesh Shah",ins:"Tata AIG",ic:"#1E3A5F",pr:"₹7104",pn:""},{id:4,cs:"Docs Pending",hs:"RENEWAL",t:"15h",r:"GJ01JK2283",v:"Bike - Honda Activa I DLX",o:"Rachanaben Patel",g:"GID181200",cr:"Makwana D.",ins:"Bajaj Allianz",ic:"#1E40AF",pr:"₹1327",pn:""},{id:5,cs:"Proposal Pending",hs:"RENEWAL",t:"16h",r:"GJ12BZ8393",v:"GCV - MAHINDRA BOLERO 1.7T",o:"Mata Prakash",g:"GID349266",cr:"Janvi T.",ins:"Chola MS",ic:"#0F766E",pr:"₹22735",pn:""},{id:6,cs:"Payment Link Pending",hs:"RENEWAL",t:"16h",r:"GJ12CM6835",v:"Misc - JCB BACKHOE 3DX",o:"Jadeja G.",g:"GID349266",cr:"Janvi T.",ins:"Shriram General",ic:"#6D28D9",pr:"₹9006",pn:""},{id:7,cs:"Payment Done",hs:"RENEWAL",t:"17h",r:"GJ01WQ5192",v:"Car - Hyundai Aura SX",o:"Hitarthkumar J.",g:"GID137591",cr:"Babariya R.",ins:"Tata AIG",ic:"#1E3A5F",pr:"₹8998",pn:""},{id:8,cs:"Payment Link Shared",hs:"RENEWAL",t:"17h",r:"GJ27V7589",v:"GCV - EICHER PRO 1110",o:"Aniruddhsinh R.",g:"GCD63742",cr:"",ins:"HDFC ERGO",ic:"#DC2626",pr:"₹31338",pn:""}];

/* ═══════════════════════════════════════
   REUSABLE COMPONENTS
   ═══════════════════════════════════════ */
function MS({options,selected,onChange,placeholder,maxItems,tagMaxChars=16}){const[o,setO]=useState(false);const ref=useRef();useEffect(()=>{const h=e=>{if(ref.current&&!ref.current.contains(e.target))setO(false);};document.addEventListener("mousedown",h);return()=>document.removeEventListener("mousedown",h);},[]);const tog=x=>{if(selected.includes(x))onChange(selected.filter(s=>s!==x));else if(!maxItems||selected.length<maxItems)onChange([...selected,x]);};return(<div ref={ref} style={{position:"relative"}}><div onClick={()=>setO(!o)} style={{width:"100%",minHeight:50,borderRadius:10,border:"1.5px solid "+(o?"#3B82F6":"#E5E7EB"),background:"#fff",padding:"8px 36px 8px 14px",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",cursor:"pointer",boxSizing:"border-box",boxShadow:o?"0 0 0 3px rgba(59,130,246,.1)":"none"}}>{selected.length===0&&<span style={{color:"#9CA3AF",fontSize:14,fontFamily:F}}>{placeholder}</span>}{selected.map(s=>(<span key={s} style={{display:"inline-flex",alignItems:"center",gap:4,padding:"3px 7px 3px 8px",borderRadius:6,background:"#EFF6FF",color:"#1E40AF",fontSize:11.5,fontWeight:500,fontFamily:F,maxWidth:"100%"}}>{s.length>tagMaxChars?s.slice(0,tagMaxChars)+"…":s}<span onClick={e=>{e.stopPropagation();onChange(selected.filter(x=>x!==s));}} style={{cursor:"pointer",display:"flex"}}><XS/></span></span>))}<span style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",pointerEvents:"none",color:"#9CA3AF",fontSize:12}}>▾</span></div>{o&&<div style={{position:"absolute",top:"100%",left:0,right:0,marginTop:4,background:"#fff",borderRadius:10,border:"1.5px solid #E5E7EB",boxShadow:"0 8px 24px rgba(0,0,0,.12)",zIndex:100,maxHeight:220,overflowY:"auto"}}>{options.map(x=>{const ch=selected.includes(x);const dis=!ch&&maxItems&&selected.length>=maxItems;return(<div key={x} onClick={()=>!dis&&tog(x)} style={{padding:"10px 14px",display:"flex",alignItems:"center",gap:10,cursor:dis?"not-allowed":"pointer",background:ch?"#F0F7FF":"#fff",opacity:dis?.5:1,borderBottom:"1px solid #F9FAFB",fontSize:13,fontFamily:F}}><div style={{width:16,height:16,borderRadius:4,border:"1.5px solid "+(ch?"#3B82F6":"#D1D5DB"),background:ch?"#3B82F6":"#fff",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{ch&&<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5L8 3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}</div>{x}</div>);})}</div>}</div>);}
function RG({l,o,s,set,nw}){return(<div style={{display:"flex",flexDirection:"column",gap:10}}><div style={{fontWeight:600,fontSize:14}}>{l}</div><div style={{display:"flex",gap:10,flexWrap:nw?"nowrap":"wrap"}}>{o.map(x=><button key={x} style={{display:"inline-flex",alignItems:"center",gap:8,padding:"7px 16px",borderRadius:999,border:"1.5px solid #E5E7EB",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:s===x?600:500,fontFamily:F,color:s===x?"#1F2937":"#4B5563",whiteSpace:"nowrap"}} onClick={()=>set(x)}>{s===x?<Chk/>:<RE/>}<span>{x}</span></button>)}</div></div>);}
function Sec({title,children}){const[o,setO]=useState(true);return(<div style={{border:"1.5px solid #E5E7EB",borderRadius:14,marginBottom:16,overflow:o?"visible":"hidden"}}><button onClick={()=>setO(!o)} style={{width:"100%",padding:"18px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",background:o?"#FAFBFC":"#fff",border:"none",cursor:"pointer",fontFamily:F,borderRadius:o?"14px 14px 0 0":"14px"}}><span style={{fontSize:16,fontWeight:700,color:"#991B1B"}}>{title}</span><ChD open={o}/></button>{o&&<div style={{padding:"4px 24px 24px"}}>{children}</div>}</div>);}
function MDate({l,v,s}){const[sh,setSh]=useState(false);const[vy,setVy]=useState(new Date().getFullYear());const[vm,setVm]=useState(new Date().getMonth());const ref=useRef();useEffect(()=>{const h=e=>{if(ref.current&&!ref.current.contains(e.target))setSh(false);};document.addEventListener("mousedown",h);return()=>document.removeEventListener("mousedown",h);},[]);const dim=new Date(vy,vm+1,0).getDate();const fd=new Date(vy,vm,1).getDay();const days=[];for(let i=0;i<fd;i++)days.push(null);for(let i=1;i<=dim;i++)days.push(i);const sel=v&&v.length===10?new Date(v.split("/").reverse().join("-")):null;const isSel=d=>sel&&d===sel.getDate()&&vm===sel.getMonth()&&vy===sel.getFullYear();return(<div ref={ref} style={{position:"relative",flex:1}}><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>{l}<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><div style={{position:"relative"}}><input style={{width:"100%",padding:"14px 40px 14px 16px",borderRadius:10,border:"1.5px solid #E5E7EB",fontSize:14,fontFamily:F,color:"#1F2937",background:"#fff",outline:"none",boxSizing:"border-box"}} placeholder="DD/MM/YYYY" value={v} onChange={e=>{let x=e.target.value.replace(/[^\d/]/g,"");if(x.length===2&&!x.includes("/"))x+="/";if(x.length===5&&x.split("/").length===2)x+="/";if(x.length<=10)s(x);}} onFocus={()=>setSh(true)}/><div style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",cursor:"pointer",display:"flex"}} onClick={()=>setSh(!sh)}><CalI/></div></div>{sh&&<div style={{position:"absolute",top:"100%",left:0,marginTop:4,background:"#fff",borderRadius:12,border:"1.5px solid #E5E7EB",boxShadow:"0 8px 24px rgba(0,0,0,.12)",padding:14,zIndex:100,width:280}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><button style={{background:"none",border:"none",fontSize:22,color:"#6B7280",cursor:"pointer"}} onClick={()=>{if(vm===0){setVm(11);setVy(vy-1);}else setVm(vm-1);}}>‹</button><span style={{fontSize:14,fontWeight:600}}>{mN[vm]} {vy}</span><button style={{background:"none",border:"none",fontSize:22,color:"#6B7280",cursor:"pointer"}} onClick={()=>{if(vm===11){setVm(0);setVy(vy+1);}else setVm(vm+1);}}>›</button></div><div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>{["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=><div key={d} style={{textAlign:"center",fontSize:11,fontWeight:600,color:"#9CA3AF",padding:4}}>{d}</div>)}</div><div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>{days.map((d,i)=><div key={i} style={{textAlign:"center",fontSize:13,padding:"6px 0",borderRadius:6,cursor:d?"pointer":"default",...(isSel(d)?{background:"#3B82F6",color:"#fff",fontWeight:600}:{color:"#374151"})}} onClick={()=>{if(d){s(fmtD(new Date(vy,vm,d)));setSh(false);}}}>{d||""}</div>)}</div></div>}</div>);}
function FDrop({label,options,value,onChange}){const[o,setO]=useState(false);const ref=useRef();useEffect(()=>{const h=e=>{if(ref.current&&!ref.current.contains(e.target))setO(false);};document.addEventListener("mousedown",h);return()=>document.removeEventListener("mousedown",h);},[]);return(<div ref={ref} style={{position:"relative"}}><button onClick={()=>setO(!o)} style={{padding:"8px 14px",borderRadius:8,border:"1px solid "+(value?"#3B82F6":"#E5E7EB"),background:value?"#EFF6FF":"#fff",fontSize:12,fontWeight:500,color:value?"#1E40AF":"#374151",cursor:"pointer",fontFamily:F,whiteSpace:"nowrap"}}>{value||label} ▾</button>{o&&<div style={{position:"absolute",top:"100%",left:0,marginTop:4,background:"#fff",borderRadius:10,border:"1.5px solid #E5E7EB",boxShadow:"0 8px 24px rgba(0,0,0,.12)",zIndex:100,minWidth:160}}><div onClick={()=>{onChange("");setO(false);}} style={{padding:"10px 14px",fontSize:13,color:"#9CA3AF",cursor:"pointer",borderBottom:"1px solid #F3F4F6"}}>All</div>{options.map(x=>(<div key={x} onClick={()=>{onChange(x);setO(false);}} style={{padding:"10px 14px",fontSize:13,cursor:"pointer",background:value===x?"#EFF6FF":"#fff",fontWeight:value===x?600:400,borderBottom:"1px solid #F9FAFB",fontFamily:F}}>{x}</div>))}</div>}</div>);}

/* ═══ Doc Upload Tile ═══ */
function DocTile({label,required,files,onChoose,onRemove,inputRef,onFileChange}){
  const has=files.length>0;
  return(<div style={{position:"relative"}}><input type="file" ref={inputRef} onChange={onFileChange} accept=".jpg,.jpeg,.png,.pdf" multiple hidden/>
    <div onClick={()=>!has&&onChoose()} style={{border:"1.5px solid "+(has?"#22C55E":"#E5E7EB"),borderRadius:12,background:has?"#F0FDF4":"#fff",padding:"20px 12px 14px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:120,cursor:has?"default":"pointer",transition:"all .2s"}} onMouseEnter={e=>{if(!has)e.currentTarget.style.borderColor="#FECDD3";e.currentTarget.style.boxShadow="0 2px 8px rgba(0,0,0,.06)";}} onMouseLeave={e=>{e.currentTarget.style.borderColor=has?"#22C55E":"#E5E7EB";e.currentTarget.style.boxShadow="none";}}>
      <div style={{marginBottom:10}}>{has?<CheckGreen/>:<UpArrow/>}</div>
      {has&&<div style={{fontSize:11,color:"#16A34A",fontWeight:600,marginBottom:6}}>Uploaded ({files.length})</div>}
      <div style={{fontSize:12,fontWeight:600,color:"#374151",textAlign:"center",lineHeight:1.3}}>{label}{required&&<span style={{color:"#EF4444"}}>*</span>}</div>
      {has&&<div style={{display:"flex",gap:8,marginTop:8}}><button onClick={e=>{e.stopPropagation();onChoose();}} style={{display:"flex",alignItems:"center",gap:3,padding:"3px 8px",borderRadius:6,border:"1px solid #D1D5DB",background:"#fff",cursor:"pointer",fontSize:10,fontWeight:500,fontFamily:F,color:"#3B82F6"}}><TinyPlus/> Add</button><button onClick={e=>{e.stopPropagation();onRemove(0);}} style={{display:"flex",alignItems:"center",gap:3,padding:"3px 8px",borderRadius:6,border:"1px solid #D1D5DB",background:"#fff",cursor:"pointer",fontSize:10,fontWeight:500,fontFamily:F,color:"#EF4444"}}><TinyX/> Remove</button></div>}
    </div>
  </div>);
}

/* ═══════════════════════════════════════
   VAHAN FETCH MODAL
   ═══════════════════════════════════════ */
function VahanModal({regNum}){
  return(<div className="vahan-overlay"><div className="vahan-modal">
    <div className="vahan-car-scene">
      <div className="vahan-road-bg"></div>
      <img src="/icons/car.png" alt="Fetching vehicle details" className="vahan-car-image"/>
      <div className="vahan-road-line"></div>
    </div>
    <div style={{fontSize:20,fontWeight:700,color:"#1F2937",marginTop:12}}>Please Wait...</div>
    <div style={{fontSize:14,color:"#6B7280",marginTop:6}}>Fetching the details for</div>
    <div style={{fontSize:20,fontWeight:700,color:"#1F2937",marginTop:4}}>{regNum}</div>
  </div></div>);
}

/* ═══════════════════════════════════════
   BIKE MODAL
   ═══════════════════════════════════════ */
function BikeModal({regNum,onClose,onContinue}){
  return(<div className="vahan-overlay"><div className="bike-modal">
    <div style={{borderBottom:"3px dashed #E5E7EB",paddingBottom:20,marginBottom:20,display:"flex",flexDirection:"column",alignItems:"center"}}>
      <svg width="100" height="70" viewBox="0 0 100 70" fill="none">
        <path d="M35 52c0-8 6-14 14-14h12l8-16h10l-4 8h6l10-16 4 2-8 14h4c8 0 14 6 14 14" stroke="#1C1917" strokeWidth="2" fill="none"/>
        <circle cx="25" cy="52" r="14" fill="none" stroke="#1C1917" strokeWidth="3"/><circle cx="25" cy="52" r="4" fill="#6B7280"/>
        <circle cx="75" cy="52" r="14" fill="none" stroke="#1C1917" strokeWidth="3"/><circle cx="75" cy="52" r="4" fill="#6B7280"/>
        <path d="M30 38l15-18c2-2 4-3 6-3h10" stroke="#DC2626" strokeWidth="3" fill="none"/>
        <path d="M42 20h16l-4 8H46z" fill="#FBBF24"/>
        <path d="M30 38l20-2v6l-18 4z" fill="#DC2626"/>
        <path d="M50 36l14 1 8-3v8l-8 4-14-4z" fill="#3B82F6"/>
        <path d="M64 34l6-8 4 2-5 9z" fill="#FBBF24"/>
      </svg>
    </div>
    <div style={{fontSize:22,fontWeight:700,color:"#1F2937",marginBottom:8}}>Heads up!</div>
    <div style={{fontSize:15,fontWeight:600,color:"#374151",marginBottom:6}}>{regNum} is a Bike</div>
    <div style={{fontSize:13,color:"#6B7280",lineHeight:1.6,marginBottom:24,maxWidth:280,textAlign:"center"}}>Bike Policies can only be created Online — not through the Offline flow.</div>
    <button onClick={onClose} style={{width:"100%",padding:"14px 0",borderRadius:10,border:"none",fontSize:15,fontWeight:700,fontFamily:F,background:CTA_C,color:"#fff",cursor:"pointer",marginBottom:14,boxShadow:"0 2px 8px rgba(239,83,80,.3)"}}>Get Online Quote for bike</button>
    <button onClick={onContinue} style={{background:"none",border:"none",color:"#3B82F6",fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:F,textDecoration:"underline"}}>Continue with different Reg Number</button>
  </div></div>);
}

/* ═══════════════════════════════════════
   MAKE LOGO
   ═══════════════════════════════════════ */
const makeLogos={"Hyundai":{bg:"#1A237E",text:"H",shape:"italic"},"Mahindra":{bg:"#D32F2F",text:"M",shape:"shield"},"Bajaj":{bg:"#0D47A1",text:"B",shape:"circle"},"TATA":{bg:"#1565C0",text:"T",shape:"circle"},"Swaraj":{bg:"#2E7D32",text:"S",shape:"circle"},"Force":{bg:"#37474F",text:"F",shape:"circle"},"John deere":{bg:"#2E7D32",text:"JD",shape:"shield"},"Honda":{bg:"#C62828",text:"H",shape:"wing"},"ESCORTS CONSTRUCTION EQUIPMENT LTD":{bg:"#1565C0",text:"E",shape:"circle"}};
function MakeLogo({make}){const cfg=makeLogos[make]||{bg:"#6B7280",text:(make||"?")[0].toUpperCase(),shape:"circle"};const isShield=cfg.shape==="shield";return(<div style={{width:56,height:56,borderRadius:isShield?8:"50%",background:cfg.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><span style={{color:"#fff",fontSize:cfg.text.length>1?16:22,fontWeight:800,fontStyle:cfg.shape==="italic"?"italic":"normal",fontFamily:F,letterSpacing:cfg.text.length>1?1:0}}>{cfg.text}</span></div>);}

/* ═══ Profile Avatar ═══ */
function ProfileAvatar(){return(<div style={{width:56,height:56,borderRadius:"50%",background:"#FEF3C7",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,border:"2px solid #FDE68A"}}><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="10" r="5" fill="#F59E0B"/><path d="M5 24c0-5 4-9 9-9s9 4 9 9" fill="#F59E0B" fillOpacity=".4"/><circle cx="14" cy="10" r="4" fill="#FBBF24"/><path d="M6 24c0-4.5 3.5-8 8-8s8 3.5 8 8" fill="#FCD34D" fillOpacity=".6"/><path d="M11 7c0 0 1-3 3-3s3 3 3 3" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round"/><circle cx="12" cy="10" r=".8" fill="#92400E"/><circle cx="16" cy="10" r=".8" fill="#92400E"/><path d="M12.5 12.5c0 0 .8 1 1.5 1s1.5-1 1.5-1" stroke="#92400E" strokeWidth=".8" strokeLinecap="round"/></svg></div>);}

/* ═══════════════════════════════════════
   VEHICLE FOUND CARD
   ═══════════════════════════════════════ */
function VehicleFoundCard({data,onEdit}){
  const mfgDisplay=`${data.my}-${String(["January","February","March","April","May","June","July","August","September","October","November","December"].indexOf(data.mm)+1).padStart(2,"0")}-01`;
  const vtColors={"Private Car":"#3B82F6","PCV":"#0EA5E9","GCV":"#6366F1","Misc":"#F59E0B"};
  const VIcon=vIc[data.vt];
  return(<div className="vahan-found-card">
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <div style={{fontSize:16,fontWeight:700,color:"#1F2937"}}>We have found your Vehicle Details</div>
        <span style={{padding:"4px 14px",borderRadius:999,fontSize:11,fontWeight:700,color:"#fff",background:vtColors[data.vt]||"#6B7280",display:"inline-flex",alignItems:"center",gap:2}}>{data.vt}</span>
        {VIcon&&<div style={{marginLeft:-4}}><VIcon/></div>}
      </div>
      <button onClick={onEdit} style={{background:"none",border:"none",color:"#3B82F6",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:F,flexShrink:0}}>Edit Details</button>
    </div>
    <div style={{display:"flex",gap:20,alignItems:"center",padding:"16px 20px",background:"#F9FAFB",borderRadius:12,border:"1px solid #E5E7EB"}}>
      <MakeLogo make={data.make}/>
      <div style={{flex:1,minWidth:0}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8,flexWrap:"wrap"}}>
          <span style={{fontSize:15,fontWeight:700,color:"#1F2937"}}>{data.rn}</span>
          <span style={{color:"#D1D5DB"}}>|</span>
          <span style={{fontSize:14,fontWeight:600,color:"#374151"}}>{data.make} {data.model} {data.variant} {data.fuel}</span>
        </div>
        <div style={{display:"flex",gap:32,flexWrap:"wrap"}}>
          <div><div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Manufacturing Date</div><div style={{fontSize:14,fontWeight:700,color:"#1F2937"}}>{mfgDisplay}</div></div>
          <div><div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Registration Date</div><div style={{fontSize:14,fontWeight:700,color:"#1F2937"}}>{data.rd}</div></div>
          <div><div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Fuel Type</div><div style={{fontSize:14,fontWeight:700,color:"#1F2937"}}>{data.fuel}</div></div>
          {data.st&&<div><div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Sub-type</div><div style={{fontSize:14,fontWeight:700,color:"#1F2937"}}>{data.st}</div></div>}
          {data.su&&<div><div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Sub-usage</div><div style={{fontSize:14,fontWeight:700,color:"#1F2937"}}>{data.su}</div></div>}
          {data.on&&<div><div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Owner Name</div><div style={{fontSize:14,fontWeight:700,color:"#1F2937"}}>{data.on}</div></div>}
          <div><div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Owner Type</div><div style={{fontSize:14,fontWeight:700,color:"#1F2937"}}>{data.owner}</div></div>
        </div>
      </div>
    </div>
  </div>);
}

/* ═══════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════ */
function Nav({page,goTo}){const items=["Home","Sell","Cases","My Renewals","Manage Leads","Score","Support"];return(<div style={{background:"#fff",borderBottom:"1px solid #E5E7EB",padding:"0 32px",display:"flex",alignItems:"center",height:60,gap:24,fontFamily:F,position:"sticky",top:0,zIndex:50}}><div style={{fontWeight:700,fontSize:18,color:"#2D3748",cursor:"pointer",display:"flex",alignItems:"center",gap:8,marginRight:16}} onClick={()=>goTo("home")}><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="6" fill="#E63946"/><rect x="10" y="7" width="3" height="14" rx="1.5" fill="#fff"/><rect x="15" y="7" width="3" height="14" rx="1.5" fill="#fff"/></svg>InsuranceDekho</div><div style={{display:"flex",gap:4,flex:1}}>{items.map(i=>(<button key={i} onClick={()=>{if(i==="Home")goTo("home");if(i==="Cases")goTo("cases");}} style={{padding:"8px 14px",border:i==="Support"?"1px solid #E5E7EB":"none",borderRadius:8,background:"transparent",fontSize:13,fontWeight:500,color:(i==="Cases"&&page==="cases")||(i==="Home"&&page==="home")?"#3B82F6":"#374151",cursor:"pointer",fontFamily:F}}>{i}</button>))}</div><div style={{display:"flex",alignItems:"center",gap:12}}><span style={{fontSize:13,color:"#6B7280"}}>Hey, Shaikh Ja...</span><div style={{width:36,height:36,borderRadius:"50%",background:"#FECDD3",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:600,color:"#9F1239"}}>SJ</div></div></div>);}

/* ═══════════════════════════════════════
   PAGE 1: HOME
   ═══════════════════════════════════════ */
function Home({goTo,setProd}){const prods=[{n:"Car",i:"🚗",c:"#EFF6FF"},{n:"Bike",i:"🏍️",c:"#F0FDF4"},{n:"Health",i:"🛡️",c:"#FEF3C7"},{n:"Life",i:"❤️",c:"#FCE7F3"},{n:"GCV",i:"🚛",c:"#ECFDF5"},{n:"PCV",i:"🚌",c:"#EFF6FF"},{n:"SME",i:"👥",c:"#FEF9C3"}];const nav=["Car","GCV","PCV"];const go=n=>{if(nav.includes(n)){setProd(n);goTo("product");}};return(<div style={{padding:"24px 32px",display:"flex",gap:24,fontFamily:F}}><div style={{flex:1}}><div style={{borderRadius:16,height:140,background:"linear-gradient(135deg,#0EA5E9,#06B6D4,#10B981)",display:"flex",alignItems:"center",padding:"0 40px",marginBottom:24,color:"#fff"}}><div><div style={{fontSize:26,fontWeight:700}}>MISSION</div><div style={{fontSize:30,fontWeight:700,color:"#FCD34D",fontStyle:"italic"}}>March!</div></div><div style={{marginLeft:"auto",textAlign:"right"}}><div style={{fontSize:15,fontWeight:600}}>Your Health Sales Can Take You to <span style={{color:"#FCD34D"}}>Phuket</span></div></div></div><div style={{background:"#fff",borderRadius:16,padding:"24px 28px",border:"1px solid #f0f0f0"}}><h2 style={{fontSize:18,fontWeight:600,margin:"0 0 20px"}}>Sell Insurance Policies</h2><div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:12}}>{prods.map(p=>(<button key={p.n} onClick={()=>go(p.n)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,padding:"18px 8px",borderRadius:12,border:"1px solid #F3F4F6",background:"#fff",cursor:nav.includes(p.n)?"pointer":"default",fontFamily:F,transition:"box-shadow .2s"}} onMouseEnter={e=>{if(nav.includes(p.n))e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,.08)";}} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}><div style={{width:48,height:48,borderRadius:12,background:p.c,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>{p.i}</div><span style={{fontSize:13,fontWeight:500}}>{p.n}</span></button>))}</div></div></div><div style={{width:300,flexShrink:0}}><div style={{background:"#fff",borderRadius:16,padding:24,border:"1px solid #f0f0f0",marginBottom:16}}><h3 style={{fontSize:16,fontWeight:600,margin:"0 0 16px"}}>Monthly Earning Summary</h3><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>{[{l:"Total Policies",v:"1807"},{l:"Total Premium",v:"₹1,62,88,780"},{l:"Renewals",v:"259 (36%)"},{l:"Partner activations",v:"319/727"}].map((s,i)=>(<div key={i}><div style={{fontSize:11,color:"#9CA3AF",marginBottom:4}}>{s.l}</div><div style={{fontSize:16,fontWeight:700}}>{s.v}</div></div>))}</div></div><div style={{background:"linear-gradient(135deg,#0F766E,#0E7490)",borderRadius:16,padding:"20px 24px",color:"#fff",display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer"}}><div><div style={{fontSize:16,fontWeight:700}}>GridPoints</div><div style={{fontSize:12,opacity:.8}}>Check your grids here</div></div><ChR/></div></div></div>);}

/* ═══════════════════════════════════════
   PAGE 2: PRODUCT
   ═══════════════════════════════════════ */
function Product({goTo,prod}){const tabs=["Car","Bike","Health","Life","GCV","PCV","SME","Investment","Travel","Pet"];const tc={Car:"#3B82F6",Bike:"#10B981",Health:"#F59E0B",Life:"#EC4899",GCV:"#6366F1",PCV:"#0EA5E9"};return(<div style={{fontFamily:F}}><div style={{background:"#fff",borderBottom:"1px solid #E5E7EB",padding:"12px 32px",display:"flex",gap:8,overflowX:"auto"}}>{tabs.map(t=>(<button key={t} style={{padding:"8px 18px",borderRadius:999,border:"none",background:t===prod?tc[t]||"#3B82F6":"transparent",color:t===prod?"#fff":"#6B7280",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:F,whiteSpace:"nowrap"}}>{t}</button>))}</div><div style={{padding:32,display:"flex",gap:24}}><div style={{flex:1}}><div style={{background:"#fff",borderRadius:16,padding:"40px 48px",border:"1px solid #f0f0f0",textAlign:"center"}}><span style={{display:"inline-block",padding:"4px 16px",borderRadius:999,background:"#F3F4F6",fontSize:13,color:"#6B7280",marginBottom:12}}>{prod} Insurance</span><h1 style={{fontSize:24,fontWeight:600,margin:"0 0 32px"}}>Get Plans from Multiple Insurers</h1><div style={{display:"flex",gap:16,maxWidth:560,margin:"0 auto"}}><input style={{flex:1,padding:"14px 18px",borderRadius:10,border:"1.5px solid #E5E7EB",fontSize:14,fontFamily:F,outline:"none"}} placeholder={`Enter ${prod.toLowerCase()} number`}/><button style={{padding:"14px 28px",borderRadius:10,border:"none",background:CTA_C,color:"#fff",fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:F,whiteSpace:"nowrap"}}>Get Vehicle Details</button></div><div style={{marginTop:20,paddingTop:16,borderTop:"1px solid #F3F4F6"}}><button style={{background:"none",border:"none",color:"#3B82F6",fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:F,textDecoration:"underline"}}>Brand New {prod.toLowerCase()}?</button></div></div></div><div style={{width:320,flexShrink:0}}><div style={{background:"linear-gradient(135deg,#1E3A5F,#2563EB)",borderRadius:16,padding:24,color:"#fff",marginBottom:16}}><span style={{display:"inline-block",padding:"3px 10px",borderRadius:999,background:"rgba(255,255,255,.2)",fontSize:11,marginBottom:8}}>✨ Try AI Magic</span><h3 style={{fontSize:16,fontWeight:700,margin:"8px 0 4px"}}>Get Plans faster with AI</h3><p style={{fontSize:12,opacity:.8,margin:0}}>Upload your RC or latest policy</p></div><div style={{background:"#fff",borderRadius:16,border:"1px solid #f0f0f0",overflow:"hidden",marginBottom:16}}><button style={{width:"100%",padding:"18px 20px",border:"none",borderBottom:"1px solid #F3F4F6",background:"#fff",display:"flex",alignItems:"center",gap:12,cursor:"pointer",fontFamily:F,fontSize:14,fontWeight:500,color:"#1F2937"}} onClick={()=>goTo("quote")}><div style={{width:36,height:36,borderRadius:10,background:"#EFF6FF",display:"flex",alignItems:"center",justifyContent:"center"}}><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="1" width="12" height="14" rx="2" stroke="#3B82F6" strokeWidth="1.5"/><path d="M5 5h6M5 8h6M5 11h3" stroke="#3B82F6" strokeWidth="1.2" strokeLinecap="round"/></svg></div><span style={{flex:1,textAlign:"left"}}>Request Offline Policy</span><ChR/></button><button style={{width:"100%",padding:"18px 20px",border:"none",background:"#fff",display:"flex",alignItems:"center",gap:12,cursor:"pointer",fontFamily:F,fontSize:14,fontWeight:500,color:"#1F2937"}}><div style={{width:36,height:36,borderRadius:10,background:"#F0FDF4",display:"flex",alignItems:"center",justifyContent:"center"}}><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v12M2 8l6 6 6-6" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div><span style={{flex:1,textAlign:"left"}}>Submit Offline Policy</span><ChR/></button></div><div style={{background:"#F1F5F9",borderRadius:16,padding:"20px 24px"}}><div style={{fontSize:14,fontWeight:600}}>Need Help?</div><div style={{fontSize:12,color:"#6B7280",marginTop:4}}>📞 +91-75511-96989</div></div></div></div></div>);}

/* ═══════════════════════════════════════
   PAGE 3: CASES
   ═══════════════════════════════════════ */
function Cases({goTo}){const[aS,setAS]=useState("Issued");const[aT,setAT]=useState("Last 7 Days");const[sr,setSr]=useState("");const[cm,setCm]=useState("");const[vt,setVt]=useState("");const catT=[{n:"Followup Leads",i:"💚",a:false},{n:"Motor",i:"🚗",a:true},{n:"Life",i:"❤️",a:false},{n:"Health",i:"🛡️",a:false},{n:"Travel",i:"✈️",a:false},{n:"Pet",i:"🐾",a:false},{n:"SME",i:"👥",a:false},{n:"MotorPPF",i:"🚘",a:false}];const sT=[{l:"All",c:163},{l:"Quotes History",c:31},{l:"Proposal Pending",c:2},{l:"Document Pending",c:4},{l:"Payment Pending",c:5},{l:"Booking Pending",c:5},{l:"Issued",c:115},{l:"Inspection",c:1}];const gHS=s=>s.includes("BREAKIN")?{bg:"#FEF3C7",c:"#92400E"}:{bg:"#EFF6FF",c:"#1E40AF"};const gIn=n=>n.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
  return(<div style={{fontFamily:F}}><div style={{background:"#fff",borderBottom:"1px solid #E5E7EB",padding:"12px 32px",display:"flex",gap:8}}>{catT.map(t=>(<button key={t.n} style={{padding:"8px 18px",borderRadius:999,border:"none",background:t.a?"#1E3A5F":"transparent",color:t.a?"#fff":"#6B7280",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:F,display:"flex",alignItems:"center",gap:6,whiteSpace:"nowrap"}}><span style={{fontSize:14}}>{t.i}</span>{t.n}</button>))}</div><div style={{padding:"20px 32px"}}><div style={{marginBottom:20}}><span style={{display:"inline-block",padding:"8px 20px",borderRadius:999,background:"#fff",border:"1px solid #E5E7EB",fontSize:14,fontWeight:600}}>Total Premium ₹ 24,252</span></div><div style={{display:"flex",gap:4,borderBottom:"2px solid #F3F4F6",marginBottom:20,overflowX:"auto"}}>{sT.map(t=>(<button key={t.l} onClick={()=>setAS(t.l)} style={{padding:"10px 16px",border:"none",background:"transparent",fontSize:13,fontWeight:aS===t.l?600:400,color:aS===t.l?"#1F2937":"#6B7280",cursor:"pointer",fontFamily:F,whiteSpace:"nowrap",borderBottom:aS===t.l?"2px solid #1F2937":"2px solid transparent",marginBottom:-2}}>{t.l} ({t.c})</button>))}</div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,gap:16,flexWrap:"wrap"}}><div style={{position:"relative",width:280}}><div style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)"}}><SrI/></div><input style={{width:"100%",padding:"10px 14px 10px 36px",borderRadius:10,border:"1.5px solid #E5E7EB",fontSize:13,fontFamily:F,outline:"none",boxSizing:"border-box"}} placeholder="Search by name, mobile, reg number" value={sr} onChange={e=>setSr(e.target.value)}/></div><div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}><FDrop label="Case Medium" options={["Online","Offline"]} value={cm} onChange={setCm}/><FDrop label="Vehicle Type" options={["Private Car","PCV","GCV","Misc","Bike"]} value={vt} onChange={setVt}/><button style={{padding:"8px 14px",borderRadius:8,border:"1px solid #E5E7EB",background:"#fff",fontSize:12,fontWeight:500,color:"#374151",cursor:"pointer",fontFamily:F}}>↓ Download</button></div></div>
    <div style={{display:"flex",gap:8,marginBottom:20}}>{["Last 7 Days","Offline","Update"].map(t=>(<button key={t} onClick={()=>setAT(t)} style={{padding:"6px 16px",borderRadius:8,border:"1px solid "+(aT===t?"#1F2937":"#E5E7EB"),background:aT===t?"#1F2937":"#fff",color:aT===t?"#fff":"#374151",fontSize:12,fontWeight:500,cursor:"pointer",fontFamily:F}}>{t}</button>))}</div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16}}>{casesData.map(ci=>{const hs=gHS(ci.hs);const sc=sCfg[ci.cs]||sCfg["Booked"];const hI=showIns.includes(ci.cs);const hP=showPol.includes(ci.cs);return(<div key={ci.id} style={{background:"#fff",borderRadius:14,border:"1px solid #F0F0F0",overflow:"hidden",display:"flex",flexDirection:"column",transition:"box-shadow .2s"}} onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,.06)"} onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}><div style={{padding:"14px 16px 10px",flex:1}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}><span style={{fontSize:10,fontWeight:700,color:hs.c,background:hs.bg,padding:"3px 8px",borderRadius:4}}>{ci.hs}</span><span style={{fontSize:10,color:"#9CA3AF",display:"flex",alignItems:"center",gap:3}}><ClkI/>{ci.t}</span></div><div style={{fontSize:15,fontWeight:700,color:"#1F2937",marginBottom:4}}>{ci.r}</div><div style={{fontSize:11,color:"#4B5563",marginBottom:3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ci.v}</div><div style={{fontSize:11,color:"#6B7280",marginBottom:2}}>Owner: {ci.o}</div><div style={{fontSize:10,color:"#9CA3AF"}}>{ci.g}</div>{ci.cr&&<div style={{fontSize:10,color:"#9CA3AF"}}>Creator: {ci.cr}</div>}</div>
      <div style={{borderTop:"1px solid #F3F4F6",padding:"12px 16px"}}>{hI&&<div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}><div style={{width:32,height:32,borderRadius:8,background:ci.ic+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:ci.ic,flexShrink:0}}>{gIn(ci.ins)}</div><div style={{minWidth:0,flex:1}}><div style={{fontSize:11,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ci.ins}</div><div style={{fontSize:10,color:"#6B7280"}}>{ci.pr}{hP&&` · ${ci.pn}`}</div></div></div>}<div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:11,fontWeight:600,color:sc.tc}}>{ci.cs}</span><button onClick={()=>goTo("quote")} style={{background:CTA_C,color:"#fff",border:"none",padding:"6px 14px",borderRadius:6,fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:F,whiteSpace:"nowrap"}}>{sc.cta}</button></div></div></div>);})}</div></div></div>);}

/* ═══════════════════════════════════════
   PAGE 4: QUOTE FORM
   ═══════════════════════════════════════ */
function Quote({goTo,backTo}){
  const S={sel:{width:"100%",height:48,borderRadius:10,padding:"0 36px 0 14px",border:"1.5px solid #E5E7EB",background:"#fff",fontSize:14,fontFamily:F,color:"#374151",cursor:"pointer",appearance:"none",WebkitAppearance:"none",outline:"none",boxSizing:"border-box"},arr:{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",pointerEvents:"none",color:"#9CA3AF",fontSize:12},inp:{width:"100%",padding:"14px 16px",borderRadius:10,border:"1.5px solid #E5E7EB",fontSize:14,fontFamily:F,color:"#1F2937",background:"#fff",outline:"none",boxSizing:"border-box"},chip:{display:"inline-flex",alignItems:"center",gap:8,padding:"7px 16px",borderRadius:999,border:"1.5px solid #E5E7EB",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:500,fontFamily:F,color:"#4B5563",whiteSpace:"nowrap"},chipA:{color:"#1F2937",fontWeight:600},nC:{padding:"7px 16px",borderRadius:999,border:"1.5px solid #E5E7EB",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:500,fontFamily:F,color:"#4B5563",whiteSpace:"nowrap"},nCA:{background:"#EAF4FD",borderColor:"#3B82F6",color:"#3B82F6",fontWeight:600},tile:{position:"relative",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"28px 12px 16px",borderRadius:12,border:"1.5px solid #E5E7EB",background:"#fff",cursor:"pointer",transition:"all .25s"},tileA:{borderColor:"#3B82F6",boxShadow:"0 0 0 3px rgba(59,130,246,.12),0 4px 16px rgba(59,130,246,.2)",background:"#F8FBFF"}};

  const[cities,setCities]=useState([]);const[partners,setPartners]=useState([]);
  useEffect(()=>{fetch("http://localhost:5000/api/partner-cities").then(r=>r.json()).then(d=>{const rows=d.data||[];setCities(rows.map(r=>({id:r.id,n:r.city_name})));}).catch(()=>{setCities([{id:1,n:"Ahmedabad"},{id:2,n:"Bengaluru"},{id:3,n:"Delhi"},{id:4,n:"Hyderabad"},{id:5,n:"Mumbai"},{id:6,n:"Pune"}]);});},[]);
  const vTypes=["Private Car","PCV","GCV","Misc"];const polExp=["< 90 days","> 90 days","No"];const ncbOp=["0%","20%","25%","35%","45%","50%"];
  const[aS,sAS]=useState("request");const[city,sCity]=useState("");const[pt,sPt]=useState("");
  useEffect(()=>{if(!city){setPartners([]);return;}fetch(`http://localhost:5000/api/partners?cityId=${city}`).then(r=>r.json()).then(d=>{const rows=d.data||[];setPartners(rows.map(r=>({id:r.id,n:r.partner_name})));}).catch(()=>{const pm={1:[{id:1,n:"Partner A"},{id:2,n:"Partner B"}],2:[{id:3,n:"Partner C"}],3:[{id:4,n:"Partner D"}],5:[{id:5,n:"Partner E"}],6:[{id:1,n:"Partner A"}]};setPartners(pm[city]||[]);});},[city]);
  const[activeTab,setActiveTab]=useState("quote");
  const[vT,sVT]=useState("Private Car");const[sub,sSub]=useState("");const[subU,sSubU]=useState("");
  const[rn,sRn]=useState("");const[bn,sBn]=useState(false);const[rto,sRto]=useState("");const[mk,sMk]=useState("");const[md,sMd]=useState("");const[vr,sVr]=useState("");const[fu,sFu]=useState("");
  const[engNo,sEngNo]=useState("");const[chNo,sChNo]=useState("");const[ccVal,sCcVal]=useState("");const[gvwVal,sGvwVal]=useState("");
  const[mfg,sMfg]=useState(fmtD(new Date()));const[pur,sPur]=useState(fmtD(new Date()));const[polT,sPolT]=useState("");const[tf,sTf]=useState("No");const[rc,sRc]=useState("");
  const[exp,sExp]=useState("No");const[cl,sCl]=useState("No");const[ncb,sNcb]=useState("");const[ow,sOw]=useState("");
  const[sIDV,sSIDV]=useState(false);const[lIDV,sLIDV]=useState(false);const[shIns,sShIns]=useState([]);const[shIdv,sShIdv]=useState("");const[shAdd,sShAdd]=useState([]);
  const[ins,sIns]=useState([{insurer:"",idv:"",addons:[]}]);
  const[vahanFetching,setVahanFetching]=useState(false);const[vahanData,setVahanData]=useState(null);const[vahanAttempted,setVahanAttempted]=useState(false);const[vahanFetchError,setVahanFetchError]=useState("");const[showBikeMdl,setShowBikeMdl]=useState(false);const[bikeRn,setBikeRn]=useState("");

  const allDocKeys=["rc","pyp","oql","cq","invoice","form29","form30","pan","aadharF","aadharB","gst"];
  const[docs,sDocs]=useState(Object.fromEntries(allDocKeys.map(k=>[k,[]])));
  const fileRefs=Object.fromEntries(allDocKeys.map(k=>[k,useRef()]));

  const hasSub=vT==="PCV"||vT==="GCV"||vT==="Misc";const subO=stMap[vT]||[];const showBus=vT==="PCV"&&sub==="Bus";const mds=mdM[mk]||[];
  const polTs=bn&&vT==="Private Car"?["1 Yr OD + 3Yr TP","3 Yr OD + 3Yr TP","3 Yr TP"]:vT==="Private Car"?["Comprehensive","Third Party","Standalone Own Damage"]:["Comprehensive","Third Party"];
  const isDirectIssuance=activeTab==="issuance";

  const getVehicleDocs=()=>{const r=[];if(bn){r.push({k:"invoice",l:"Vehicle Invoice",req:true});}else{if(!vahanData)r.push({k:"rc",l:"Registration Certificate",req:true});if(exp!=="> 90 days"&&polT!=="Third Party")r.push({k:"pyp",l:"Previous Year Policy",req:true});}if(!bn&&tf==="Yes"&&rc==="No"){r.push({k:"form29",l:"Form 29",req:true});r.push({k:"form30",l:"Form 30",req:true});}if(ow==="Organization"&&isDirectIssuance)r.push({k:"gst",l:"GST Certificate",req:true});r.push({k:"oql",l:"Online Quotes List",req:false});r.push({k:"cq",l:"Competitive Quotes",req:false});return r;};
  const vehicleDocs=getVehicleDocs();
  const kycDocs=[{k:"pan",l:"PAN Card",req:true},{k:"aadharF",l:"Aadhar Card Front",req:true},{k:"aadharB",l:"Aadhar Card Back",req:true}];

  const chgVT=v=>{sVT(v);sSub("");sSubU("");sPolT("");sMk("");sMd("");sVr("");sFu("");sEngNo("");sChNo("");sCcVal("");sGvwVal("");};
  const togBn=()=>{const n=!bn;sBn(n);sPolT("");setVahanData(null);setVahanAttempted(n);setVahanFetchError("");if(n){sTf("No");sRc("");sExp("No");sCl("No");sNcb("");}sMk("");sMd("");sVr("");sFu("");sEngNo("");sChNo("");sCcVal("");sGvwVal("");if(n){sMfg(fmtD(new Date()));sPur(fmtD(new Date()));sRto("");}};
  const handleVahanFetch=()=>{const key=rn.trim().toUpperCase();if(!key||bn){if(!key){setVahanAttempted(false);setVahanFetchError("");setVahanData(null);}return;}const rec=vahanDB[key];setVahanAttempted(true);setVahanFetchError("");setVahanData(null);setVahanFetching(true);setTimeout(()=>{setVahanFetching(false);if(!rec){setVahanData(null);setVahanFetchError("Vehicle details could not be fetched from Vaahan, kindly enter vehicle details to proceed");return;}if(rec.vt==="Bike"){setBikeRn(key);setShowBikeMdl(true);return;}setVahanData(rec);sVT(rec.vt);if(rec.st)sSub(rec.st);if(rec.su)sSubU(rec.su);if(rec.fuel)sFu(rec.fuel.charAt(0).toUpperCase()+rec.fuel.slice(1).toLowerCase());if(rec.owner)sOw(rec.owner);},2000);};
  const clearVahan=()=>{setVahanData(null);setVahanAttempted(true);setVahanFetchError("Vehicle details could not be fetched from Vaahan, kindly enter vehicle details to proceed");};
  const closeBikeMdl=()=>{setShowBikeMdl(false);sRn("");};
  const chgTf=v=>{sTf(v);if(v==="No")sRc("");};
  const addI=()=>{if(ins.length<3)sIns(p=>[...p,{insurer:"",idv:"",addons:[]}]);};const updI=(i,k,v)=>sIns(p=>p.map((x,j)=>j===i?{...x,[k]:v}:x));const rmI=i=>sIns(p=>p.filter((_,j)=>j!==i));
  const addF=(k,e)=>{const f=Array.from(e.target.files).filter(f=>["image/jpeg","image/png","application/pdf"].includes(f.type));if(f.length>0)sDocs(p=>({...p,[k]:[...p[k],...f]}));e.target.value="";};const rmF=(k,i)=>sDocs(p=>({...p,[k]:p[k].filter((_,j)=>j!==i)}));
  const [custName, sCustName] = useState("");
  const [custDob, sCustDob] = useState("");const [custMobile, sCustMobile] = useState("");const [custEmail, sCustEmail] = useState("");const [custLoan, sCustLoan] = useState("No");const [custAddr, sCustAddr] = useState("");
  const [custPin, sCustPin] = useState("");const [custCity, sCustCity] = useState("");const [custState, sCustState] = useState("");
  const fetchPincode=(pin)=>{sCustPin(pin);if(pin.length===6){fetch(`https://api.postalpincode.in/pincode/${pin}`).then(r=>r.json()).then(d=>{if(d[0]&&d[0].Status==="Success"&&d[0].PostOffice&&d[0].PostOffice.length>0){sCustCity(d[0].PostOffice[0].District);sCustState(d[0].PostOffice[0].State);}}).catch(()=>{});}else{sCustCity("");sCustState("");}};
  const [nomName, sNomName] = useState("");const [nomRelation, sNomRelation] = useState("");const [nomAge, sNomAge] = useState("");
  const [showReviseModal,setShowReviseModal]=useState(false);const [reviseTarget,setReviseTarget]=useState(null);
  const [revIdv,sRevIdv]=useState("");const [revAddons,sRevAddons]=useState([]);const [revRemarks,sRevRemarks]=useState("");
  const [showNewQuoteModal,setShowNewQuoteModal]=useState(false);
  const [nqIns,setNqIns]=useState([{insurer:"",idv:"",addons:[]}]);const [nqRemarks,sNqRemarks]=useState("");const [reviseCount,setReviseCount]=useState(0);
  const [nqSameIdv,setNqSameIdv]=useState(false);const [nqShIdv,sNqShIdv]=useState("");const [nqShAdd,setNqShAdd]=useState([]);
  const addNqI=()=>{if(nqIns.length<3)setNqIns(p=>[...p,{insurer:"",idv:"",addons:[]}]);};const updNqI=(i,k,v)=>setNqIns(p=>p.map((x,j)=>j===i?{...x,[k]:v}:x));const rmNqI=i=>setNqIns(p=>p.filter((_,j)=>j!==i));
  const submitRevise=(insName)=>{setDeclined(p=>[...p,{insurer:insName||reviseTarget,idv:revIdv?"\u20b9"+Number(revIdv).toLocaleString("en-IN"):"Requested",reason:"Revised quote requested"}]);setShowReviseModal(false);sRevIdv("");sRevAddons([]);sRevRemarks("");setReviseTarget(null);};
  const submitNewQuotes=()=>{const newD=nqIns.filter(x=>x.insurer).map(x=>({insurer:x.insurer,idv:x.idv?"\u20b9"+Number(x.idv).toLocaleString("en-IN"):"Requested",reason:"New quote requested"}));setDeclined(p=>[...p,...newD]);setShowNewQuoteModal(false);setNqIns([{insurer:"",idv:"",addons:[]}]);sNqRemarks("");setReviseCount(p=>p+1);};

  /* Submission & Stage-based timeline state */
  const[submitted,setSubmitted]=useState(false);const[ticketId,setTicketId]=useState("");const[timerSecs,setTimerSecs]=useState(0);
  const[quotes,setQuotes]=useState([]);const[declined,setDeclined]=useState([]);
  const[valErr,setValErr]=useState("");
  const[selectedQuote,setSelectedQuote]=useState(null);const[otherInsurerFlow,setOtherInsurerFlow]=useState(false);const[pliInsurer,setPliInsurer]=useState("");const[pliIdv,setPliIdv]=useState("");const[pliPremium,setPliPremium]=useState("");const[pliAddons,setPliAddons]=useState([]);
  const[stage,setStage]=useState(0);const[expandedStage,setExpandedStage]=useState(1);
  const[stageTimes,setStageTimes]=useState({});

  const getSelectedInsurers=()=>{if(sIDV)return shIns;return ins.map(x=>x.insurer).filter(Boolean);};
  const getSelectedIdv=()=>{if(sIDV)return shIdv;return ins[0]?.idv||"";};
  const getNow=()=>{const d=new Date();const mo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return`${String(d.getDate()).padStart(2,"0")}-${mo[d.getMonth()]}-${String(d.getFullYear()).slice(2)} ${d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:true})}`;};

  const validate=()=>{
    if(!city)return "Please select Partner City";
    if(!vahanData&&!bn&&!rn)return "Please enter Registration Number";
    if(!vahanData&&!mk)return "Please select Vehicle Make";
    if(!vahanData&&!md)return "Please select Vehicle Model";
    if(!vahanData&&!fu)return "Please select Fuel Type";
    if(!polT)return "Please select Policy Type";
    const selIns=getSelectedInsurers();const selIdv=getSelectedIdv();
    if(selIns.length===0)return "Please select at least one Insurer";
    if(!selIdv)return "Please enter Preferred IDV";
    if(isDirectIssuance){
      if(!custName)return "Please enter Customer Name";
      if(!custMobile||custMobile.length<10)return "Please enter valid Mobile Number";
      if(!custEmail)return "Please enter Customer Email";
      if(!custAddr)return "Please enter Customer Address";
      if(!nomName)return "Please enter Nominee Name";
      if(!nomRelation)return "Please select Nominee Relation";
      if(!nomAge)return "Please enter Nominee Age";
    }
    return "";
  };

  const generateQuotes=(selIns,selIdv)=>{
    const premiums=[30596,38991,24500,18750,27300];
    const q=selIns.map((name,i)=>{
      let reqIdv=selIdv;let reqAddons=sIDV?shAdd:[];
      if(!sIDV){const row=ins.find(x=>x.insurer===name);if(row){reqIdv=row.idv;reqAddons=row.addons||[];}}
      return{insurer:name,reqIdv:"₹"+Number(reqIdv||0).toLocaleString("en-IN"),idv:"₹"+Number(reqIdv||0).toLocaleString("en-IN"),premium:"₹"+premiums[i%premiums.length].toLocaleString("en-IN"),addons:reqAddons};
    });
    const d=selIns.length>2?[{insurer:"ICICI Lombard",idv:"₹10,00,000",reason:"Not met Insurer Guidelines - Others"}]:[];
    return{q,d};
  };

  const handleSubmit=()=>{const err=validate();if(err){setValErr(err);setTimeout(()=>setValErr(""),4000);return;}
    const tid=String(100000+Math.floor(Math.random()*900000));setTicketId(tid);setSubmitted(true);
    setStageTimes({1:getNow()});sAS("shared");setStage(1);setExpandedStage(1);setTimerSecs(35*60);};

  const advanceStage=()=>{const next=stage+1;
    if(next===2){setStage(2);setExpandedStage(2);setStageTimes(p=>({...p,2:getNow()}));}
    else if(next===3){const selIns=getSelectedInsurers();const selIdv=getSelectedIdv();const{q,d}=generateQuotes(selIns,selIdv);setQuotes(q);setDeclined(d);setStage(3);setExpandedStage(3);setStageTimes(p=>({...p,3:getNow()}));}
    else if(next===4){setStage(4);setExpandedStage(4);setStageTimes(p=>({...p,4:getNow()}));}
    else if(next===5){setStage(5);setExpandedStage(5);setStageTimes(p=>({...p,5:getNow()}));}
  };

  const handleSelectQuote=(q,isOtherInsurer=false)=>{setSelectedQuote(q);setOtherInsurerFlow(isOtherInsurer);if(isOtherInsurer){setPliInsurer("");setPliIdv("");setPliPremium("");setPliAddons([]);}sAS("request");};

  const handlePaymentLinkSubmit=()=>{
    if(otherInsurerFlow&&(!pliInsurer||!pliIdv||!pliPremium)){setValErr("Please fill Insurer Name, IDV and Required Premium");setTimeout(()=>setValErr(""),4000);return;}
    if(!custName||!custMobile||custMobile.length<10||!custEmail||!custAddr||!nomName||!nomRelation||!nomAge){setValErr("Please fill all customer and nominee details");setTimeout(()=>setValErr(""),4000);return;}
    setStage(4);setExpandedStage(4);setStageTimes(p=>({...p,4:getNow()}));sAS("shared");};

  useEffect(()=>{if(!submitted||timerSecs<=0)return;const t=setInterval(()=>setTimerSecs(p=>{if(p<=1){clearInterval(t);return 0;}return p-1;}),1000);return()=>clearInterval(t);},[submitted,timerSecs]);
  const fmtTimer=s=>{const m=Math.floor(s/60);const sec=s%60;return`${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;};

  const isPayFlow=activeTab==="issuance";
  const showVehicleForm=bn||!!vahanData||vahanAttempted;
  const showQuoteSetup=!!rn.trim()||bn;
  const paymentSummaryTitle=selectedQuote?"Payment Link proposal form":"Request Summary";
  const paymentSummaryBadge=selectedQuote?"Proceed to Pay":"Submitted";
  const selectedQuoteInsurer=otherInsurerFlow?pliInsurer:selectedQuote?.insurer;
  const selectedQuoteIdv=otherInsurerFlow?(pliIdv?"₹"+Number(pliIdv).toLocaleString("en-IN"):"—"):(selectedQuote?.reqIdv||"—");
  const selectedQuotePremium=otherInsurerFlow?(pliPremium?"₹"+Number(pliPremium).toLocaleString("en-IN"):"—"):(selectedQuote?.premium||"—");
  const selectedQuoteAddons=otherInsurerFlow?pliAddons:(selectedQuote?.addons||[]);
  const stageLabels=isPayFlow?{1:"Payment Link Requested",2:"Requested Assigned",3:"Shared Payment Link/s"}:{1:"Quote Requested",2:"Ticket Assigned",3:"Shared Quotes",4:"Payment Link Requested",5:"Shared Payment Link/s"};
  const totalStages=isPayFlow?3:selectedQuote?5:3;

  const vMake=vahanData?vahanData.make:mk;const vModel=vahanData?vahanData.model:md;const vVariant=vahanData?vahanData.variant:vr;const vFuel=vahanData?vahanData.fuel:fu;
  const vMfgDisp=vahanData?`${vahanData.mm.slice(0,3)}, ${vahanData.my}`:mfg;const vRegDisp=vahanData?vahanData.rd:pur;

  const sideSec=[{key:"request",label:"Request Details"},{key:"shared",label:"Shared Quotes / Payment Link"},{key:"payment",label:"Payment & New Policy Details"}];
  const ctaLabel=activeTab==="quote"?"Request Offline Quote":"Request Payment Link";

  return(<div style={{fontFamily:F}}>
    <div style={{display:"flex",justifyContent:"center",padding:"20px 32px 0"}}><div style={{display:"flex",background:"#eaf4fd",borderRadius:999,padding:5,gap:4}}><button onClick={()=>!submitted&&setActiveTab("quote")} style={{padding:"10px 28px",borderRadius:999,border:"none",background:activeTab==="quote"?"#3B82F6":"transparent",color:activeTab==="quote"?"#fff":"#3B82F6",fontWeight:600,fontSize:14,cursor:submitted?"default":"pointer",fontFamily:F,opacity:submitted&&activeTab!=="quote"?.5:1}}>Request Offline Quote</button><button onClick={()=>!submitted&&setActiveTab("issuance")} style={{padding:"10px 28px",borderRadius:999,border:"none",background:activeTab==="issuance"?"#3B82F6":"transparent",color:activeTab==="issuance"?"#fff":"#3B82F6",fontWeight:600,fontSize:14,cursor:submitted?"default":"pointer",fontFamily:F,opacity:submitted&&activeTab!=="issuance"?.5:1}}>Request Payment Link</button></div></div>
    <div style={{display:"flex",padding:"20px 32px",gap:0,alignItems:"flex-start"}}>
      <div style={{width:230,flexShrink:0,marginRight:24,position:"sticky",top:80}}><div style={{fontSize:11,fontWeight:600,color:"#9CA3AF",textTransform:"uppercase",letterSpacing:1,marginBottom:16}}>Motor Insurances</div>{sideSec.map(s=>(<button key={s.key} onClick={()=>sAS(s.key)} style={{display:"block",width:"100%",textAlign:"left",padding:"13px 18px",marginBottom:6,borderRadius:12,border:"none",fontSize:14,fontWeight:aS===s.key?600:500,cursor:"pointer",fontFamily:F,background:aS===s.key?"#3B82F6":"transparent",color:aS===s.key?"#fff":"#1F2937",boxShadow:aS===s.key?"0 2px 8px rgba(59,130,246,.25)":"none",transition:"all .2s"}}>{s.label}</button>))}<button onClick={()=>goTo(backTo)} style={{marginTop:20,background:"none",border:"none",color:"#3B82F6",fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:F}}>← Back</button></div>
      <div style={{flex:1,maxWidth:820}}>
        {/* Validation error toast */}
        {valErr&&<div style={{background:"#FEF2F2",border:"1.5px solid #FECACA",borderRadius:10,padding:"12px 20px",marginBottom:16,display:"flex",alignItems:"center",gap:10,animation:"vahan-fade-in .25s ease"}}><WI/><span style={{fontSize:13,fontWeight:600,color:"#DC2626"}}>{valErr}</span></div>}
        {aS==="request"&&!submitted&&<div style={{background:"#fff",padding:"32px 40px",borderRadius:16,boxShadow:"0 1px 4px rgba(0,0,0,.04)",border:"1px solid #f0f0f0"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:24}}><div style={{position:"relative"}}><select style={S.sel} value={city} onChange={e=>{sCity(e.target.value);sPt("");}}><option value="">Partner City*</option>{cities.map(c=><option key={c.id} value={c.id}>{c.n}</option>)}</select><span style={S.arr}>▾</span></div><div style={{position:"relative"}}><select style={S.sel} value={pt} onChange={e=>sPt(e.target.value)} disabled={!city}><option value="">Partner Name</option>{partners.map(p=><option key={p.id} value={p.id}>{p.n}</option>)}</select><span style={S.arr}>▾</span></div></div>
          {/* Vehicle Details */}
          <Sec title="Vehicle Details"><div style={{marginTop:8}}>{!bn&&<div><input style={S.inp} placeholder="Registration Number" value={rn} onChange={e=>{const value=e.target.value.toUpperCase();sRn(value);setVahanData(null);setVahanFetchError("");if(!value.trim())setVahanAttempted(false);}} onBlur={handleVahanFetch}/><div style={{marginTop:10,fontSize:12.5,color:"#6B7280",lineHeight:1.7}}>Enter the vehicle registration number to fetch vehicle details. If the vehicle is brand new, please click on &quot;Brand New Vehicle&quot; to proceed.</div><button type="button" style={{marginTop:10,color:"#3B82F6",fontSize:13,fontWeight:600,cursor:"pointer",background:bn?"#EFF6FF":"none",border:bn?"1.5px solid #3B82F6":"none",fontFamily:F,textDecoration:bn?"none":"underline",padding:bn?"6px 14px":0,borderRadius:8,display:"inline-flex",alignItems:"center",gap:6}} onClick={togBn}>{bn&&"✓ "}Brand New Vehicle</button></div>}<div style={{display:"flex",alignItems:"center",gap:16,marginTop:bn?10:0,flexWrap:"wrap"}}>{bn&&<><button type="button" style={{color:"#3B82F6",fontSize:13,fontWeight:600,cursor:"pointer",background:"#EFF6FF",border:"1.5px solid #3B82F6",fontFamily:F,padding:"6px 14px",borderRadius:8,display:"inline-flex",alignItems:"center",gap:6}} onClick={togBn}>✓ Brand New Vehicle</button><div style={{position:"relative",width:220}}><select style={{...S.sel,height:44,fontSize:13}} value={rto} onChange={e=>sRto(e.target.value)}><option value="">Select RTO*</option>{rtoO.map(r=><option key={r} value={r}>{r}</option>)}</select><span style={S.arr}>▾</span></div></>}</div></div>
            {!!vahanFetchError&&<div style={{marginTop:16,padding:"12px 14px",borderRadius:10,background:"#FEF2F2",border:"1px solid #FECACA",fontSize:13,fontWeight:500,color:"#DC2626"}}>{vahanFetchError}</div>}
            {showVehicleForm&&(<>{vahanData?<div style={{marginTop:18}}><VehicleFoundCard data={vahanData} onEdit={clearVahan}/></div>:<div style={{marginTop:18}}><div style={{fontWeight:600,fontSize:14,marginBottom:12}}>Select Vehicle Type<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16}}>{vTypes.map(v=>{const Ic=vIc[v];const a=vT===v;return(<button key={v} style={{...S.tile,...(a?S.tileA:{})}} onClick={()=>chgVT(v)}><div style={{position:"absolute",top:10,right:10}}>{a?<RBl/>:<RBe/>}</div><Ic/><div style={{marginTop:10,fontSize:13,fontWeight:600,color:a?"#3B82F6":"#4B5563"}}>{v}</div></button>);})}</div>{hasSub&&<div style={{display:"flex",gap:16,marginTop:14}}><div style={{position:"relative",width:"50%"}}><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Vehicle Sub-type<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><div style={{position:"relative"}}><select style={{...S.sel,height:50}} value={sub} onChange={e=>{sSub(e.target.value);sSubU("");}}><option value="">Select Sub-type</option>{subO.map(s=><option key={s} value={s}>{s}</option>)}</select><span style={S.arr}>▾</span></div></div>{showBus&&<div style={{position:"relative",width:"50%"}}><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Sub-usage Type<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><div style={{position:"relative"}}><select style={{...S.sel,height:50}} value={subU} onChange={e=>sSubU(e.target.value)}><option value="">Select Usage</option>{busU.map(u=><option key={u} value={u}>{u}</option>)}</select><span style={S.arr}>▾</span></div></div>}</div>}</div>}
            {!vahanData&&<div style={{marginTop:18}}><div style={{fontWeight:600,fontSize:14,marginBottom:14,color:bn?"#3B82F6":"#1F2937"}}>{bn?"New Vehicle Details":"Vehicle Details"}</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>{[{l:"Vehicle Make",v:mk,s:e=>{sMk(e);sMd("");sVr("");},o:mkO,d:false},{l:"Vehicle Model",v:md,s:e=>{sMd(e);sVr("");},o:mds,d:!mk},{l:"Vehicle Variant",v:vr,s:sVr,o:vrO,d:!md},{l:"Fuel Type",v:fu,s:sFu,o:fuelO,d:false}].map(f=><div key={f.l}><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>{f.l}<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><div style={{position:"relative"}}><select style={{...S.sel,height:50,color:f.v?"#1F2937":"#9CA3AF"}} value={f.v} onChange={e=>f.s(e.target.value)} disabled={f.d}><option value="">Select</option>{f.o.map(o=><option key={o} value={o}>{o}</option>)}</select><span style={S.arr}>▾</span></div></div>)}</div><div style={{display:"flex",gap:16,marginTop:16}}><MDate l="Manufacture Date" v={mfg} s={sMfg}/><MDate l="Purchase/Invoice Date" v={pur} s={sPur}/></div></div>}
            {!bn&&<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"22px 40px",marginTop:20}}><div style={{display:"flex",flexDirection:"column",gap:10}}><RG l="Is there Ownership Transfer?" o={["Yes","No"]} s={tf} set={chgTf}/>{tf==="Yes"&&<div style={{marginTop:6}}><RG l="Has the RC transfer completed?" o={["Yes","No"]} s={rc} set={sRc}/></div>}</div><RG l="Is Policy Expired?" o={polExp} s={exp} set={sExp} nw/><RG l="Has Claim been taken?" o={["Yes","No"]} s={cl} set={sCl}/>{exp!=="> 90 days"&&<div style={{display:"flex",flexDirection:"column",gap:10}}><div style={{fontWeight:600,fontSize:14}}>Previous Year NCB</div><div style={{display:"flex",gap:10,flexWrap:"nowrap"}}>{ncbOp.map(n=><button key={n} style={{...S.nC,...(ncb===n?S.nCA:{})}} onClick={()=>sNcb(n)}>{n}</button>)}</div></div>}</div>}
            <div style={{marginTop:18}}><RG l="Owner Type?" o={["Individual","Organization"]} s={ow} set={sOw}/></div></>)}
          </Sec>
          {/* Policy Preference */}
          {showQuoteSetup&&<Sec title="Policy Preference"><div style={{marginTop:8}}><div style={{fontWeight:600,fontSize:14}}>Policy Type<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:10}}>{polTs.map(p=><button key={p} style={{...S.chip,...(polT===p?S.chipA:{})}} onClick={()=>sPolT(p)}>{polT===p?<Chk/>:<RE/>}<span>{p}</span></button>)}</div></div><hr style={{border:"none",borderTop:"1px solid #F3F4F6",margin:"20px 0"}}/><div style={{fontWeight:600,fontSize:15,marginBottom:16}}>Select Insurer Preference Details</div><label style={{display:"flex",alignItems:"center",gap:8,fontSize:13,color:"#4B5563",cursor:"pointer",marginBottom:8}}><input type="checkbox" checked={sIDV} onChange={e=>{sSIDV(e.target.checked);if(e.target.checked){sShIns([]);sShIdv("");sShAdd([]);}else sIns([{insurer:"",idv:"",addons:[]}]);}} style={{width:16,height:16,accentColor:"#3B82F6"}}/>Use same IDV and Add-ons for all Insurer(s)</label>{polT!=="Third Party"&&<label style={{display:"flex",alignItems:"center",gap:8,fontSize:13,color:"#4B5563",cursor:"pointer",marginBottom:20}}><input type="checkbox" checked={lIDV} onChange={e=>sLIDV(e.target.checked)} style={{width:16,height:16,accentColor:"#3B82F6"}}/>Use lowest IDV</label>}
            {sIDV?(<div><div style={{display:"grid",gridTemplateColumns:polT==="Third Party"?"1.2fr .85fr":"1.15fr .8fr 1.25fr",gap:12}}><div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Preferred Insurer(s)</div><MS options={insO} selected={shIns} onChange={sShIns} placeholder={isDirectIssuance?"Select 1 Insurer*":"Select up to 3 Insurer(s)*"} maxItems={isDirectIssuance?1:3} tagMaxChars={12}/></div>{polT!=="Third Party"&&<div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Preferred IDV*</div><input style={{...S.inp,maxWidth:220}} placeholder="Enter IDV" value={shIdv} onChange={e=>sShIdv(e.target.value.replace(/[^\d]/g,""))}/></div>}<div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Required Add-Ons</div><MS options={addO} selected={shAdd} onChange={sShAdd} placeholder="Select Add-Ons" tagMaxChars={12}/></div></div></div>):(<div>{ins.map((x,i)=>(<div key={i} style={{marginBottom:20,paddingBottom:i<ins.length-1?20:0,borderBottom:i<ins.length-1?"1px solid #F3F4F6":"none"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><div style={{fontWeight:600,fontSize:14}}>Preferred Insurer - {i+1}</div>{ins.length>1&&<button style={{background:"none",border:"none",color:"#EF4444",fontSize:12,fontWeight:500,cursor:"pointer",fontFamily:F}} onClick={()=>rmI(i)}>Remove</button>}</div><div style={{display:"grid",gridTemplateColumns:polT==="Third Party"?"1.2fr .85fr":"1.15fr .8fr 1.25fr",gap:12}}><div style={{position:"relative"}}><select style={{...S.sel,height:50,color:x.insurer?"#1F2937":"#9CA3AF"}} value={x.insurer} onChange={e=>updI(i,"insurer",e.target.value)}><option value="">Preferred Insurer(s)*</option>{insO.map(o=><option key={o} value={o}>{o}</option>)}</select><span style={S.arr}>▾</span></div>{polT!=="Third Party"&&<input style={{...S.inp,maxWidth:220}} placeholder="Preferred IDV*" value={x.idv} onChange={e=>updI(i,"idv",e.target.value.replace(/[^\d]/g,""))}/>}<MS options={addO} selected={x.addons} onChange={v=>updI(i,"addons",v)} placeholder="Required Add-Ons" tagMaxChars={12}/></div></div>))}{!isDirectIssuance&&(ins.length<3?<button style={{display:"inline-flex",alignItems:"center",gap:6,background:"none",border:"none",color:"#3B82F6",fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:F,padding:0}} onClick={addI}><PI/> Add More Insurer</button>:<div style={{fontSize:12,color:"#EF4444",fontStyle:"italic",display:"flex",alignItems:"center",gap:6}}><WI/> Only 3 different quotations can be requested at once</div>)}</div>)}
          </Sec>}
          {/* Customer Details — only for Direct Policy Issuance */}
          {isDirectIssuance&&showQuoteSetup&&<Sec title="Customer Details"><div style={{marginTop:8}}>
            <div style={{fontSize:15,fontWeight:700,color:"#1F2937",marginBottom:16,paddingBottom:10,borderBottom:"1px solid #F3F4F6"}}>Owner Details</div>
              <div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginBottom:16}}>
                  <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Name<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Name" value={custName} onChange={e=>sCustName(e.target.value)}/></div>
                  <div><MDate l="Date of Birth" v={custDob} s={sCustDob}/></div>
                  <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Mobile No<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Mobile No" value={custMobile} onChange={e=>sCustMobile(e.target.value.replace(/[^\d]/g,"").slice(0,10))}/></div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                  <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Email<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Email" value={custEmail} onChange={e=>sCustEmail(e.target.value)}/></div>
                  <div><RG l="Loan" o={["Yes","No"]} s={custLoan} set={sCustLoan}/></div>
                </div>
                <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Address<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><textarea style={{...S.inp,minHeight:60,resize:"vertical"}} placeholder="Enter full address" value={custAddr} onChange={e=>sCustAddr(e.target.value)}/></div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginTop:16}}>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Pincode<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Pincode" value={custPin} onChange={e=>fetchPincode(e.target.value.replace(/[^\d]/g,"").slice(0,6))}/></div>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>City</div><input style={{...S.inp,background:"#F9FAFB",color:"#6B7280"}} placeholder="Auto-filled" value={custCity} readOnly/></div>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>State</div><input style={{...S.inp,background:"#F9FAFB",color:"#6B7280"}} placeholder="Auto-filled" value={custState} readOnly/></div>
                  </div>
              </div>
            <hr style={{border:"none",borderTop:"1px solid #F3F4F6",margin:"24px 0"}}/>
            <div style={{fontSize:15,fontWeight:700,color:"#1F2937",marginBottom:16,paddingBottom:10,borderBottom:"1px solid #F3F4F6"}}>Nominee Details</div>
              <div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16}}>
                  <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Nominee Name<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Nominee Name" value={nomName} onChange={e=>sNomName(e.target.value)}/></div>
                  <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Relation with insured person<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><div style={{position:"relative"}}><select style={{...S.sel,height:50,color:nomRelation?"#1F2937":"#9CA3AF"}} value={nomRelation} onChange={e=>sNomRelation(e.target.value)}><option value="">Select Relation</option>{["Husband","Wife","Father","Mother","Son","Daughter","Brother","Sister","Other"].map(r=><option key={r} value={r}>{r}</option>)}</select><span style={S.arr}>▾</span></div></div>
                  <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Nominee Age<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Age" value={nomAge} onChange={e=>sNomAge(e.target.value.replace(/[^\d]/g,"").slice(0,3))}/></div>
                </div>
              </div>
          </div></Sec>}
          {/* Documents Upload — Tile Grid */}
          {showQuoteSetup&&<Sec title="Documents Upload"><div style={{marginTop:8}}><p style={{fontSize:12,color:"#9CA3AF",marginBottom:20}}>Supported Formats : JPEG, PNG, PDF only</p>
            <div style={{marginBottom:24}}><div style={{fontSize:14,fontWeight:600,color:"#1F2937",marginBottom:14,paddingBottom:8,borderBottom:"1px solid #F3F4F6"}}>Vehicle Documents</div><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>{vehicleDocs.map(d=>(<DocTile key={d.k} label={d.l} required={d.req} files={docs[d.k]} onChoose={()=>fileRefs[d.k].current?.click()} onRemove={i=>rmF(d.k,i)} inputRef={fileRefs[d.k]} onFileChange={e=>addF(d.k,e)}/>))}</div></div>
            {isDirectIssuance&&<div style={{marginBottom:16}}><div style={{fontSize:14,fontWeight:600,color:"#1F2937",marginBottom:14,paddingBottom:8,borderBottom:"1px solid #F3F4F6"}}>KYC Documents</div><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>{kycDocs.map(d=>(<DocTile key={d.k} label={d.l} required={d.req} files={docs[d.k]} onChoose={()=>fileRefs[d.k].current?.click()} onRemove={i=>rmF(d.k,i)} inputRef={fileRefs[d.k]} onFileChange={e=>addF(d.k,e)}/>))}</div></div>}
            <p style={{fontSize:12,color:"#EF4444",lineHeight:1.6,marginTop:16}}>Required Details are not found in the attached documents. Request will be sent for manual validation.</p>
          </div></Sec>}
          {showQuoteSetup&&<div style={{textAlign:"center",marginTop:12}}><button onClick={handleSubmit} style={{padding:"14px 40px",borderRadius:10,border:"none",fontSize:15,fontWeight:600,fontFamily:F,background:CTA_C,color:"#fff",cursor:"pointer",boxShadow:"0 2px 8px rgba(239,83,80,.3)"}}>{ctaLabel}</button></div>}
        </div>}
        {/* ═══ SUMMARY VIEW (after submission) ═══ */}
        {aS==="request"&&submitted&&<div style={{background:"#fff",padding:"32px 40px",borderRadius:16,boxShadow:"0 1px 4px rgba(0,0,0,.04)",border:"1px solid #f0f0f0"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:24}}><div style={{width:28,height:28,borderRadius:"50%",background:"#DCFCE7",display:"flex",alignItems:"center",justifyContent:"center"}}><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7.5L5.5 10L11 4" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></div><div style={{fontSize:16,fontWeight:700,color:"#1F2937"}}>{paymentSummaryTitle}</div><span style={{padding:"3px 12px",borderRadius:999,fontSize:11,fontWeight:700,color:"#fff",background:selectedQuote?"#3B82F6":"#22C55E"}}>{paymentSummaryBadge}</span></div>
          {/* Vehicle summary */}
          <div style={{border:"1.5px solid #E5E7EB",borderRadius:12,padding:"20px 24px",marginBottom:16}}>
            <div style={{fontSize:14,fontWeight:700,color:"#991B1B",marginBottom:12}}>Vehicle Details</div>
            <div style={{display:"flex",gap:16,alignItems:"center"}}>
              {vahanData?<MakeLogo make={vahanData.make}/>:<div style={{width:44,height:44,borderRadius:10,background:"#F3F4F6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:800,color:"#6B7280"}}>{(vMake||"?")[0]}</div>}
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:700,marginBottom:4}}>{rn||"New Vehicle"} <span style={{color:"#6B7280",fontWeight:500}}>|</span> {vMake} {vModel} {vVariant} {vFuel}</div>
                <div style={{display:"flex",gap:28,flexWrap:"wrap",fontSize:12}}>
                  <span style={{color:"#6B7280"}}>Vehicle Type: <strong style={{color:"#1F2937"}}>{vT}</strong></span>
                  {sub&&<span style={{color:"#6B7280"}}>Sub-type: <strong style={{color:"#1F2937"}}>{sub}</strong></span>}
                  {subU&&<span style={{color:"#6B7280"}}>Sub-usage: <strong style={{color:"#1F2937"}}>{subU}</strong></span>}
                  <span style={{color:"#6B7280"}}>Mfg Date: <strong style={{color:"#1F2937"}}>{vMfgDisp}</strong></span>
                  <span style={{color:"#6B7280"}}>Reg Date: <strong style={{color:"#1F2937"}}>{vRegDisp}</strong></span>
                  <span style={{color:"#6B7280"}}>Owner: <strong style={{color:"#1F2937"}}>{ow||"—"}</strong></span>
                </div>
              </div>
            </div>
          </div>
          {/* Policy summary */}
          <div style={{border:"1.5px solid #E5E7EB",borderRadius:12,padding:"20px 24px",marginBottom:16}}>
            <div style={{fontSize:14,fontWeight:700,color:"#991B1B",marginBottom:12}}>Policy Preference</div>
            {selectedQuote?(otherInsurerFlow?(<div>
              <div style={{display:"grid",gridTemplateColumns:"1.15fr .8fr .9fr 1.25fr",gap:12}}>
                <div style={{position:"relative"}}><select style={{...S.sel,height:50,color:pliInsurer?"#1F2937":"#9CA3AF"}} value={pliInsurer} onChange={e=>setPliInsurer(e.target.value)}><option value="">Insurer Name*</option>{insO.map(o=><option key={o} value={o}>{o}</option>)}</select><span style={S.arr}>▾</span></div>
                <input style={{...S.inp,maxWidth:220}} placeholder="IDV*" value={pliIdv} onChange={e=>setPliIdv(e.target.value.replace(/[^\d]/g,""))}/>
                <input style={{...S.inp,maxWidth:220}} placeholder="Required Premium*" value={pliPremium} onChange={e=>setPliPremium(e.target.value.replace(/[^\d]/g,""))}/>
                <MS options={addO} selected={pliAddons} onChange={setPliAddons} placeholder="Required Add-Ons" tagMaxChars={12}/>
              </div>
            </div>):(<div>
              <div style={{display:"flex",gap:28,flexWrap:"wrap",fontSize:13}}>
                <span style={{color:"#6B7280"}}>Policy Type: <strong style={{color:"#1F2937"}}>{polT||"—"}</strong></span>
                <span style={{color:"#6B7280"}}>Insurer: <strong style={{color:"#1F2937"}}>{selectedQuoteInsurer||"—"}</strong></span>
                <span style={{color:"#6B7280"}}>IDV: <strong style={{color:"#1F2937"}}>{selectedQuoteIdv}</strong></span>
                <span style={{color:"#6B7280"}}>Premium: <strong style={{color:CTA_C}}>{selectedQuotePremium}</strong></span>
              </div>
              {selectedQuoteAddons&&selectedQuoteAddons.length>0&&<div style={{fontSize:13,marginTop:6,color:"#6B7280"}}>Add-Ons: <strong style={{color:"#1F2937"}}>{selectedQuoteAddons.join(", ")}</strong></div>}
            </div>)):sIDV?(<div>
              <div style={{display:"flex",gap:28,flexWrap:"wrap",fontSize:13}}>
                <span style={{color:"#6B7280"}}>Policy Type: <strong style={{color:"#1F2937"}}>{polT||"—"}</strong></span>
                <span style={{color:"#6B7280"}}>Owner Type: <strong style={{color:"#1F2937"}}>{ow||"—"}</strong></span>
              </div>
              {!bn&&<div style={{display:"flex",gap:28,flexWrap:"wrap",fontSize:13,marginTop:8}}>
                <span style={{color:"#6B7280"}}>Ownership Transfer: <strong style={{color:"#1F2937"}}>{tf}</strong></span>
                <span style={{color:"#6B7280"}}>Policy Expired: <strong style={{color:"#1F2937"}}>{exp}</strong></span>
                <span style={{color:"#6B7280"}}>Claim Taken: <strong style={{color:"#1F2937"}}>{cl}</strong></span>
                {exp!=="> 90 days"&&ncb&&<span style={{color:"#6B7280"}}>NCB: <strong style={{color:"#1F2937"}}>{ncb}</strong></span>}
              </div>}
              <hr style={{border:"none",borderTop:"1px solid #F3F4F6",margin:"12px 0"}}/>
              <div style={{display:"flex",gap:28,flexWrap:"wrap",fontSize:13}}>
                <span style={{color:"#6B7280"}}>Insurers: <strong style={{color:"#1F2937"}}>{getSelectedInsurers().join(", ")||"—"}</strong></span>
                <span style={{color:"#6B7280"}}>IDV: <strong style={{color:"#1F2937"}}>₹{Number(getSelectedIdv()||0).toLocaleString("en-IN")}</strong></span>
              </div>
              {shAdd.length>0&&<div style={{fontSize:13,marginTop:6,color:"#6B7280"}}>Add-Ons: <strong style={{color:"#1F2937"}}>{shAdd.join(", ")}</strong></div>}
            </div>):(<div>
              <div style={{display:"flex",gap:28,flexWrap:"wrap",fontSize:13}}>
                <span style={{color:"#6B7280"}}>Policy Type: <strong style={{color:"#1F2937"}}>{polT||"—"}</strong></span>
                <span style={{color:"#6B7280"}}>Owner Type: <strong style={{color:"#1F2937"}}>{ow||"—"}</strong></span>
              </div>
              {!bn&&<div style={{display:"flex",gap:28,flexWrap:"wrap",fontSize:13,marginTop:8}}>
                <span style={{color:"#6B7280"}}>Ownership Transfer: <strong style={{color:"#1F2937"}}>{tf}</strong></span>
                <span style={{color:"#6B7280"}}>Policy Expired: <strong style={{color:"#1F2937"}}>{exp}</strong></span>
                <span style={{color:"#6B7280"}}>Claim Taken: <strong style={{color:"#1F2937"}}>{cl}</strong></span>
                {exp!=="> 90 days"&&ncb&&<span style={{color:"#6B7280"}}>NCB: <strong style={{color:"#1F2937"}}>{ncb}</strong></span>}
              </div>}
              <hr style={{border:"none",borderTop:"1px solid #F3F4F6",margin:"12px 0"}}/>
              {ins.filter(x=>x.insurer).map((x,i)=>(<div key={i} style={{marginBottom:8,paddingBottom:8,borderBottom:i<ins.filter(r=>r.insurer).length-1?"1px solid #F3F4F6":"none"}}>
                <div style={{display:"flex",gap:28,flexWrap:"wrap",fontSize:13}}>
                  <span style={{color:"#6B7280"}}>Insurer {i+1}: <strong style={{color:"#1F2937"}}>{x.insurer}</strong></span>
                  <span style={{color:"#6B7280"}}>IDV: <strong style={{color:"#1F2937"}}>₹{Number(x.idv||0).toLocaleString("en-IN")}</strong></span>
                  {x.addons&&x.addons.length>0&&<span style={{color:"#6B7280"}}>Add-Ons: <strong style={{color:"#1F2937"}}>{x.addons.join(", ")}</strong></span>}
                </div>
              </div>))}
            </div>)}
          </div>
          {/* Customer Details — shown when quote is selected or issuance mode */}
          {(selectedQuote||isDirectIssuance)&&<div style={{border:"1.5px solid #E5E7EB",borderRadius:12,padding:"20px 24px",marginBottom:16}}>
            <div style={{fontSize:14,fontWeight:700,color:"#991B1B",marginBottom:16}}>Customer Details</div>
            {selectedQuote&&!isDirectIssuance?(<div>
              <div style={{fontSize:15,fontWeight:700,color:"#1F2937",marginBottom:14}}>Owner Details</div>
                <div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginBottom:16}}>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Name<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Name" value={custName} onChange={e=>sCustName(e.target.value)}/></div>
                    <div><MDate l="Date of Birth" v={custDob} s={sCustDob}/></div>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Mobile No<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Mobile No" value={custMobile} onChange={e=>sCustMobile(e.target.value.replace(/[^\d]/g,"").slice(0,10))}/></div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Email<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Email" value={custEmail} onChange={e=>sCustEmail(e.target.value)}/></div>
                    <div><RG l="Loan" o={["Yes","No"]} s={custLoan} set={sCustLoan}/></div>
                  </div>
                  <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Address<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><textarea style={{...S.inp,minHeight:60,resize:"vertical"}} placeholder="Enter full address" value={custAddr} onChange={e=>sCustAddr(e.target.value)}/></div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginTop:16}}>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Pincode<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Pincode" value={custPin} onChange={e=>fetchPincode(e.target.value.replace(/[^\d]/g,"").slice(0,6))}/></div>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>City</div><input style={{...S.inp,background:"#F9FAFB",color:"#6B7280"}} placeholder="Auto-filled" value={custCity} readOnly/></div>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>State</div><input style={{...S.inp,background:"#F9FAFB",color:"#6B7280"}} placeholder="Auto-filled" value={custState} readOnly/></div>
                  </div>
                </div>
              <hr style={{border:"none",borderTop:"1px solid #F3F4F6",margin:"24px 0"}}/>
              <div style={{fontSize:15,fontWeight:700,color:"#1F2937",marginBottom:14}}>Nominee Details</div>
                <div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16}}>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Nominee Name<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Nominee Name" value={nomName} onChange={e=>sNomName(e.target.value)}/></div>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Relation with insured person<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><div style={{position:"relative"}}><select style={{...S.sel,height:50,color:nomRelation?"#1F2937":"#9CA3AF"}} value={nomRelation} onChange={e=>sNomRelation(e.target.value)}><option value="">Select Relation</option>{["Husband","Wife","Father","Mother","Son","Daughter","Brother","Sister","Other"].map(r=><option key={r} value={r}>{r}</option>)}</select><span style={S.arr}>▾</span></div></div>
                    <div><div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Nominee Age<span style={{color:"#EF4444",marginLeft:2}}>*</span></div><input style={S.inp} placeholder="Enter Age" value={nomAge} onChange={e=>sNomAge(e.target.value.replace(/[^\d]/g,"").slice(0,3))}/></div>
                  </div>
                </div>
            </div>):(<div>
              <div style={{display:"flex",gap:28,flexWrap:"wrap",fontSize:13}}>
                <span style={{color:"#6B7280"}}>Name: <strong style={{color:"#1F2937"}}>{custName}</strong></span>
                <span style={{color:"#6B7280"}}>Mobile: <strong style={{color:"#1F2937"}}>{custMobile}</strong></span>
                <span style={{color:"#6B7280"}}>Email: <strong style={{color:"#1F2937"}}>{custEmail}</strong></span>
                <span style={{color:"#6B7280"}}>Loan: <strong style={{color:"#1F2937"}}>{custLoan}</strong></span>
              </div>
              <div style={{fontSize:13,marginTop:6,color:"#6B7280"}}>Address: <strong style={{color:"#1F2937"}}>{custAddr||"—"}</strong></div>
              {nomName&&<><hr style={{border:"none",borderTop:"1px solid #F3F4F6",margin:"12px 0"}}/><div style={{display:"flex",gap:28,flexWrap:"wrap",fontSize:13}}>
                <span style={{color:"#6B7280"}}>Nominee: <strong style={{color:"#1F2937"}}>{nomName}</strong></span>
                <span style={{color:"#6B7280"}}>Relation: <strong style={{color:"#1F2937"}}>{nomRelation}</strong></span>
                <span style={{color:"#6B7280"}}>Age: <strong style={{color:"#1F2937"}}>{nomAge}</strong></span>
              </div></>}
            </div>)}
          </div>}
          {/* Documents — editable upload tiles when quote selected, summary when issuance */}
          {(selectedQuote||isDirectIssuance)&&<div style={{border:"1.5px solid #E5E7EB",borderRadius:12,padding:"20px 24px",marginBottom:16}}>
            <div style={{fontSize:14,fontWeight:700,color:"#991B1B",marginBottom:12}}>Documents Upload</div>
            {selectedQuote&&!isDirectIssuance?(<div>
              <p style={{fontSize:12,color:"#9CA3AF",marginBottom:16}}>Supported Formats : JPEG, PNG, PDF only</p>
              <div style={{marginBottom:16}}><div style={{fontSize:13,fontWeight:600,color:"#1F2937",marginBottom:10,paddingBottom:6,borderBottom:"1px solid #F3F4F6"}}>Vehicle Documents</div><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>{vehicleDocs.map(d=>(<DocTile key={d.k} label={d.l} required={d.req} files={docs[d.k]} onChoose={()=>fileRefs[d.k].current?.click()} onRemove={i=>rmF(d.k,i)} inputRef={fileRefs[d.k]} onFileChange={e=>addF(d.k,e)}/>))}</div></div>
              <div><div style={{fontSize:13,fontWeight:600,color:"#1F2937",marginBottom:10,paddingBottom:6,borderBottom:"1px solid #F3F4F6"}}>KYC Documents</div><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>{kycDocs.map(d=>(<DocTile key={d.k} label={d.l} required={d.req} files={docs[d.k]} onChoose={()=>fileRefs[d.k].current?.click()} onRemove={i=>rmF(d.k,i)} inputRef={fileRefs[d.k]} onFileChange={e=>addF(d.k,e)}/>))}</div></div>
            </div>):(<div>
              {(()=>{const uploaded=allDocKeys.filter(k=>docs[k].length>0);return uploaded.length>0?(<div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{uploaded.map(k=>(<span key={k} style={{display:"inline-flex",alignItems:"center",gap:4,padding:"4px 12px",borderRadius:8,background:"#F0FDF4",border:"1px solid #BBF7D0",fontSize:12,fontWeight:500,color:"#16A34A"}}><Chk/>{k.toUpperCase()} ({docs[k].length})</span>))}</div>):(<div style={{fontSize:13,color:"#9CA3AF",fontStyle:"italic"}}>Documents uploaded during request.</div>);})()}
            </div>)}
          </div>}
          {/* CTA */}
          {selectedQuote&&<div style={{textAlign:"center",marginTop:16}}><button onClick={handlePaymentLinkSubmit} style={{padding:"14px 48px",borderRadius:10,border:"none",fontSize:15,fontWeight:600,fontFamily:F,background:CTA_C,color:"#fff",cursor:"pointer",boxShadow:"0 2px 8px rgba(239,83,80,.3)"}}>Request Payment Link</button></div>}
          <div style={{fontSize:12,color:"#9CA3AF",textAlign:"center",marginTop:12}}>Ticket ID: <strong>{ticketId}</strong></div>
        </div>}
        {/* ═══ SHARED QUOTES / PAYMENT LINK — STAGE TIMELINE ═══ */}
        {aS==="shared"&&<div>
          {!submitted?<div style={{background:"#fff",padding:"48px 40px",borderRadius:16,border:"1px solid #f0f0f0",textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>📋</div><h2 style={{fontSize:20,fontWeight:600,marginBottom:8}}>Shared Quotes / Payment Link</h2><p style={{color:"#9CA3AF",fontSize:14}}>Complete the Request Details section first.</p></div>
          :<div style={{background:"#fff",padding:"32px 40px",borderRadius:16,border:"1px solid #f0f0f0"}}>
            {/* Vehicle bar */}
            <div style={{padding:"12px 16px",borderRadius:10,background:"#F0F7FF",border:"1px solid #DBEAFE",display:"flex",gap:12,alignItems:"center",marginBottom:28}}>
              {vahanData?<div style={{width:32,height:32,flexShrink:0,transform:"scale(0.6)",transformOrigin:"center"}}><MakeLogo make={vahanData.make}/></div>:<div style={{width:32,height:32,borderRadius:6,background:"#E0E7FF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800,color:"#1E40AF",flexShrink:0}}>{(vMake||"?")[0]}</div>}
              <div style={{flex:1}}>
                <span style={{fontSize:13,fontWeight:700}}>{vMake} {vModel} {vVariant} {vFuel}</span>
                <div style={{display:"flex",gap:24,marginTop:2}}>
                  <span style={{fontSize:11,color:"#6B7280"}}>Manufacturing Date <strong>{vMfgDisp}</strong></span>
                  <span style={{fontSize:11,color:"#6B7280"}}>Registration Date <strong>{vRegDisp}</strong></span>
                  <span style={{fontSize:11,color:"#6B7280"}}>Registration Number <strong>{rn||"N/A"}</strong></span>
                </div>
              </div>
            </div>
            {/* Stage timeline */}
            {Array.from({length:totalStages},(_,i)=>i+1).filter(n=>n<=stage+1).map(n=>{const done=n<=stage;const isNext=n===stage+1;const isExp=expandedStage===n;const label=stageLabels[n]||"";const stTime=stageTimes[n]||"";
              return(<div key={n}>
                <div style={{display:"flex",gap:0}}>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:40,flexShrink:0}}>
                    <div style={{width:28,height:28,borderRadius:"50%",background:done?"#22C55E":"#D1D5DB",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      {done?<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6.5L4.5 9L10 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>:<div style={{width:10,height:10,borderRadius:"50%",background:"#9CA3AF"}}/>}
                    </div>
                    {n<totalStages&&n<=stage&&<div style={{width:3,flex:1,minHeight:isExp?20:16,background:"#22C55E",borderRadius:2,margin:"4px 0"}}/>}
                  </div>
                  <div style={{flex:1,paddingLeft:12,paddingBottom:isExp?20:12}}>
                    <button onClick={()=>done&&setExpandedStage(isExp?0:n)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",background:"none",border:"none",padding:0,cursor:done?"pointer":"default",fontFamily:F}}>
                      <span style={{fontSize:16,fontWeight:700,color:done?"#22C55E":"#9CA3AF"}}>{label}</span>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        {done&&stTime&&<span style={{fontSize:12,color:"#9CA3AF"}}>{stTime}</span>}
                        {done&&<svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{transition:"transform .2s",transform:isExp?"rotate(90deg)":"rotate(0)"}}><path d="M5 3l5 4-5 4" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      </div>
                    </button>
                    {/* Stage content */}
                    {isExp&&n===1&&<div style={{marginTop:12}}>
                      <div style={{fontSize:13,color:"#4B5563"}}>Thank you! Your request has been submitted to our team.</div>
                      <div style={{fontSize:13,color:"#4B5563"}}>Ticket ID for your reference: <strong>{ticketId}</strong></div>
                      <div style={{marginTop:12,padding:"14px 18px",borderRadius:10,border:"1px solid #E5E7EB",background:"#F9FAFB",display:"flex",gap:14,alignItems:"center"}}>
                        {vahanData?<MakeLogo make={vahanData.make}/>:<div style={{width:40,height:40,borderRadius:8,background:"#F3F4F6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:800,color:"#6B7280"}}>{(vMake||"?")[0]}</div>}
                        <div style={{flex:1}}>
                          <div style={{fontSize:13,fontWeight:700,marginBottom:4}}>{rn||"New Vehicle"} | {vMake} {vModel} {vVariant} {vFuel}</div>
                          <div style={{display:"flex",gap:24,flexWrap:"wrap",fontSize:11}}>
                            <span style={{color:"#6B7280"}}>Mfg: <strong>{vMfgDisp}</strong></span>
                            <span style={{color:"#6B7280"}}>Reg: <strong>{vRegDisp}</strong></span>
                            <span style={{color:"#6B7280"}}>Reg No: <strong>{rn||"N/A"}</strong></span>
                          </div>
                          <div style={{display:"flex",gap:24,fontSize:11,marginTop:2}}>
                            <span style={{color:"#6B7280"}}>Engine: <strong>{engNo||"N/A"}</strong></span>
                            <span style={{color:"#6B7280"}}>Chassis: <strong>{chNo||"N/A"}</strong></span>
                          </div>
                        </div>
                      </div>
                    </div>}
                    {isExp&&n===2&&stage===2&&<div style={{marginTop:12}}>
                      <div style={{fontSize:13,color:"#6B7280",lineHeight:1.6}}>Be patient, We have assigned a partner for fetching the quotes for you.</div>
                      <div style={{fontSize:13,color:"#6B7280",marginTop:4}}>Quotes will be shared with you in <span style={{display:"inline-flex",padding:"2px 10px",borderRadius:6,border:"1.5px solid #22C55E",color:"#22C55E",fontWeight:700,fontSize:14,fontFamily:F}}>{fmtTimer(timerSecs)}</span> minutes</div>
                    </div>}
                    {isExp&&n===3&&quotes.length>0&&!isPayFlow&&<div style={{marginTop:12}}>
                      <div style={{fontSize:14,fontWeight:700,color:"#1F2937",marginBottom:12}}>Here are your quotes</div>
                      {quotes.map((q,qi)=>(<div key={qi} style={{padding:"14px 18px",borderRadius:12,border:"1.5px solid #E5E7EB",marginBottom:10,display:"flex",alignItems:"center",gap:14}}>
                        <div style={{width:44,height:44,borderRadius:10,background:"#F3F4F6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:"#1E40AF",fontFamily:F,textAlign:"center",lineHeight:1.1}}>{q.insurer.split(" ").map(w=>w[0]).join("").slice(0,4)}</div>
                        <div style={{flex:1}}>
                          <div style={{fontSize:13,fontWeight:700,color:"#1F2937"}}>{q.insurer}</div>
                          <div style={{fontSize:11,color:"#9CA3AF",marginTop:2}}>IDV - Cover value</div>
                          <div style={{fontSize:13,fontWeight:700}}>{q.reqIdv}</div>
                        </div>
                        <div style={{display:"flex",flexDirection:"column",alignItems:"stretch",gap:5,minWidth:150}}>
                          <button onClick={()=>handleSelectQuote(q)} style={{background:CTA_C,color:"#fff",border:"none",padding:"9px 20px",borderRadius:8,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:F,display:"flex",alignItems:"center",justifyContent:"center",gap:4,width:"100%"}}>{q.premium} ›</button>
                          <button onClick={()=>{setReviseTarget(q.insurer);setShowReviseModal(true);}} style={{background:"none",border:"1.5px solid #F87171",color:"#EF4444",padding:"5px 20px",borderRadius:6,fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:F,width:"100%",textAlign:"center"}}>Revise Quote Request</button>
                          <button style={{background:"none",border:"none",color:"#3B82F6",fontSize:11,fontWeight:500,cursor:"pointer",fontFamily:F,display:"flex",alignItems:"center",justifyContent:"center",gap:4}}>📄 Quote PDF</button>
                        </div>
                      </div>))}
                      {declined.length>0&&<div style={{marginTop:16}}>
                        <div style={{fontSize:13,fontWeight:700,color:"#1F2937",marginBottom:10}}>Pending Request to be served ({declined.length})</div>
                        {declined.map((d,di)=>(<div key={di} style={{padding:"14px 18px",borderRadius:12,border:"1.5px solid #F3F4F6",marginBottom:8,display:"flex",alignItems:"center",gap:14}}>
                          <div style={{width:44,height:44,borderRadius:10,background:"#F3F4F6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:"#6B7280",fontFamily:F,textAlign:"center",lineHeight:1.1}}>{d.insurer.split(" ").map(w=>w[0]).join("").slice(0,4)}</div>
                          <div style={{flex:1}}>
                            <div style={{fontSize:13,fontWeight:600,color:"#1F2937"}}>{d.insurer}</div>
                            <div style={{display:"flex",gap:20,marginTop:4}}>
                              <div><div style={{fontSize:10,color:"#9CA3AF"}}>Decline Reason</div><div style={{fontSize:11,fontWeight:600}}>{d.reason}</div></div>
                              <div><div style={{fontSize:10,color:"#9CA3AF"}}>IDV - Cover value</div><div style={{fontSize:11,fontWeight:600}}>{d.idv}</div></div>
                            </div>
                          </div>
                          <div style={{padding:"7px 16px",borderRadius:8,background:"#6B7280",color:"#fff",fontSize:11,fontWeight:600}}>Quote Declined</div>
                        </div>))}
                      </div>}
                      {/* Revise/New quote messages */}
                      {reviseCount<3&&<div style={{marginTop:20,padding:"16px 20px",borderRadius:10,background:"#FFFBEB",border:"1px solid #FDE68A",fontSize:12,color:"#92400E",lineHeight:1.8}}>
                        <div>If shared quote(s) are not satisfactory then you can request for revised quote for {3-reviseCount} more times. <button onClick={()=>setShowNewQuoteModal(true)} style={{background:"none",border:"none",color:"#3B82F6",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:F,textDecoration:"underline",padding:0}}>Request different quote/s</button></div>
                        <hr style={{border:"none",borderTop:"1px solid #FDE68A",margin:"8px 0"}}/>
                        <div>If you already have a quote and want to request payment link in different Insurer, then click <button onClick={()=>handleSelectQuote(quotes[0],true)} style={{background:"none",border:"none",color:"#3B82F6",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:F,textDecoration:"underline",padding:0}}>Request payment link in other Insurer</button></div>
                      </div>}
                    </div>}
                    {isExp&&n===5&&<div style={{marginTop:12}}>
                      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" stroke="#F59E0B" strokeWidth="1.5"/><path d="M12 7v5l3 2" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round"/></svg><div style={{fontSize:12,color:"#6B7280"}}>Complete the payment by clicking on "Pay Now" or you can send the payment to customer by clicking on "Send Payment Link"</div></div>
                      <div style={{padding:"16px 20px",borderRadius:12,border:"1.5px solid #E5E7EB",background:"#F9FAFB",display:"flex",alignItems:"center",gap:20}}>
                        <div style={{flex:1}}><div style={{fontSize:12,color:"#9CA3AF"}}>Payable Amount</div><div style={{fontSize:24,fontWeight:700,color:"#1F2937"}}>{selectedQuotePremium||"—"}</div></div>
                        <button style={{background:CTA_C,color:"#fff",border:"none",padding:"10px 24px",borderRadius:8,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:F}}>Pay Now</button>
                        <button style={{background:"#fff",border:"1.5px solid #3B82F6",color:"#3B82F6",padding:"10px 18px",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:F}}>Send Payment Link</button>
                      </div>
                      <div style={{display:"flex",justifyContent:"space-between",marginTop:10}}>
                        <button style={{background:"none",border:"none",color:"#3B82F6",fontSize:12,fontWeight:500,cursor:"pointer",fontFamily:F}}>Having issue with the payment link?</button>
                        <button style={{background:"none",border:"none",color:"#3B82F6",fontSize:12,fontWeight:500,cursor:"pointer",fontFamily:F}}>Upload Payment Proof</button>
                      </div>
                    </div>}
                    {isNext&&!done&&<div style={{marginTop:8,fontSize:13,color:"#9CA3AF",fontStyle:"italic"}}>{n===2?"Waiting for assignment...":n===3?"Waiting for Quotes":n===4?"Waiting for payment link request...":n===5?"Waiting for payment link...":""}</div>}
                  </div>
                </div>
              </div>);
            })}
            {/* Manual advance CTA */}
            {stage<totalStages&&<div style={{textAlign:"center",marginTop:24,paddingTop:16,borderTop:"1px solid #F3F4F6"}}><button onClick={advanceStage} style={{padding:"10px 32px",borderRadius:8,border:"1.5px solid #3B82F6",background:"#EFF6FF",color:"#3B82F6",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:F}}>▶ Move to Next Stage</button></div>}
          </div>}
        </div>}
      </div>
    </div>
    {/* Revise Quote Modal */}
    {showReviseModal&&<div className="vahan-overlay"><div style={{background:"#fff",borderRadius:16,padding:"28px 32px",width:420,maxWidth:"90vw",boxShadow:"0 20px 60px rgba(0,0,0,.18)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}><div style={{fontSize:16,fontWeight:700}}>Request Revised Quote</div><button onClick={()=>setShowReviseModal(false)} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:"#6B7280"}}>×</button></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
        <div><MS options={addO} selected={revAddons} onChange={sRevAddons} placeholder="Required Add-Ons"/></div>
        <div><input style={S.inp} placeholder="Preferred IDV*" value={revIdv} onChange={e=>sRevIdv(e.target.value.replace(/[^\d]/g,""))}/></div>
      </div>
      <div style={{marginBottom:16}}><textarea style={{...S.inp,minHeight:60,resize:"vertical"}} placeholder="Remarks" value={revRemarks} onChange={e=>sRevRemarks(e.target.value)}/></div>
      <div style={{marginBottom:16}}><div style={{fontSize:13,fontWeight:600,marginBottom:8}}>Competitive Quote</div><div style={{border:"1.5px dashed #DBEAFE",borderRadius:10,padding:"20px",textAlign:"center",cursor:"pointer"}}><div style={{color:"#3B82F6",fontSize:13,fontWeight:600}}>+ Upload</div><div style={{fontSize:11,color:"#9CA3AF",marginTop:4}}>JPEG, JPG, PNG, PDF only</div></div></div>
      <button onClick={()=>submitRevise()} style={{background:CTA_C,color:"#fff",border:"none",padding:"10px 28px",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:F}}>Submit</button>
    </div></div>}
    {/* New Quote Request Modal */}
    {showNewQuoteModal&&<div className="vahan-overlay"><div style={{background:"#fff",borderRadius:16,padding:"28px 32px",width:520,maxWidth:"90vw",boxShadow:"0 20px 60px rgba(0,0,0,.18)",maxHeight:"80vh",overflowY:"auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div style={{fontSize:16,fontWeight:700}}>Request Different Quotes</div><button onClick={()=>setShowNewQuoteModal(false)} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:"#6B7280"}}>×</button></div>
      <label style={{display:"flex",alignItems:"center",gap:8,fontSize:13,color:"#4B5563",cursor:"pointer",marginBottom:16}}><input type="checkbox" checked={nqSameIdv} onChange={e=>{setNqSameIdv(e.target.checked);if(e.target.checked){sNqShIdv("");setNqShAdd([]);}}} style={{width:16,height:16,accentColor:"#3B82F6"}}/>Use same IDV and Add-ons for all Insurer(s)</label>
      {nqSameIdv?(<div style={{marginBottom:16}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
          <div><MS options={insO} selected={nqIns.filter(x=>x.insurer).map(x=>x.insurer)} onChange={v=>{setNqIns(v.map(name=>({insurer:name,idv:"",addons:[]})));}} placeholder="Select Insurer(s)*" maxItems={3}/></div>
          <div><input style={{...S.inp,height:44,padding:"10px 14px"}} placeholder="Preferred IDV*" value={nqShIdv} onChange={e=>sNqShIdv(e.target.value.replace(/[^\d]/g,""))}/></div>
          <div><MS options={addO} selected={nqShAdd} onChange={setNqShAdd} placeholder="Add-Ons"/></div>
        </div>
      </div>):(<div>
      {nqIns.map((x,i)=>(<div key={i} style={{marginBottom:16,paddingBottom:i<nqIns.length-1?16:0,borderBottom:i<nqIns.length-1?"1px solid #F3F4F6":"none"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}><div style={{fontSize:13,fontWeight:600}}>Preferred Insurer - {i+1}</div>{nqIns.length>1&&<button onClick={()=>rmNqI(i)} style={{background:"none",border:"none",color:"#EF4444",fontSize:11,cursor:"pointer",fontFamily:F}}>Remove</button>}</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
          <div style={{position:"relative"}}><select style={{...S.sel,height:44,color:x.insurer?"#1F2937":"#9CA3AF"}} value={x.insurer} onChange={e=>updNqI(i,"insurer",e.target.value)}><option value="">Insurer*</option>{insO.map(o=><option key={o} value={o}>{o}</option>)}</select><span style={S.arr}>▾</span></div>
          <input style={{...S.inp,height:44,padding:"10px 14px"}} placeholder="IDV*" value={x.idv} onChange={e=>updNqI(i,"idv",e.target.value.replace(/[^\d]/g,""))}/>
          <MS options={addO} selected={x.addons||[]} onChange={v=>updNqI(i,"addons",v)} placeholder="Add-Ons"/>
        </div>
      </div>))}
      {nqIns.length<3&&<button onClick={addNqI} style={{display:"inline-flex",alignItems:"center",gap:6,background:"none",border:"none",color:"#3B82F6",fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:F,padding:0,marginBottom:16}}><PI/> Add More Insurer</button>}
      </div>)}
      <div style={{marginBottom:16}}><textarea style={{...S.inp,minHeight:60,resize:"vertical"}} placeholder="Remarks" value={nqRemarks} onChange={e=>sNqRemarks(e.target.value)}/></div>
      <button onClick={submitNewQuotes} style={{background:CTA_C,color:"#fff",border:"none",padding:"10px 28px",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:F}}>Request Offline Quotes</button>
    </div></div>}
    {vahanFetching&&<VahanModal regNum={rn}/>}
    {showBikeMdl&&<BikeModal regNum={bikeRn} onClose={closeBikeMdl} onContinue={closeBikeMdl}/>}
  </div>);
}

/* ═══════════════════════════════════════
   ROOT APP
   ═══════════════════════════════════════ */
export default function App(){
  const[pg,setPg]=useState("home");const[prod,setProd]=useState("Car");const[qFrom,setQF]=useState("product");
  const goTo=p=>{if(p==="quote"&&pg==="cases")setQF("cases");else if(p==="quote")setQF("product");setPg(p);};
  return(<div style={{minHeight:"100vh",background:"#F4F8FB",fontFamily:F}}>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet"/>
    <Nav page={pg} goTo={goTo}/>
    {pg==="home"&&<Home goTo={goTo} setProd={setProd}/>}
    {pg==="product"&&<Product goTo={goTo} prod={prod}/>}
    {pg==="cases"&&<Cases goTo={goTo}/>}
    {pg==="quote"&&<Quote goTo={goTo} backTo={qFrom}/>}
  </div>);
}
