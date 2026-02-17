import { useState, useMemo } from "react";

/* ─── Brand ──────────────────────────────────────────────────── */
const B = {
  blue:"#0050E6", blueDark:"#0040B8", blueLight:"#E8F0FD", blueMid:"#BFCFFA",
  white:"#FFFFFF", gray50:"#F8F9FC", gray100:"#EEF1F8", gray200:"#DDE2EE",
  gray400:"#9AA3BB", gray600:"#5A6580", gray900:"#1A2033",
  green:"#0E9B6A", greenBg:"#E6F7F2", amber:"#C07C00", amberBg:"#FEF3CD",
  purple:"#5B21B6", purpleBg:"#EDE9FE",
  red:"#C43830",
};

/* ─── Service taxonomy ───────────────────────────────────────── */
const SERVICE_GROUPS = {
  Connections:  ["Salesforce","NetSuite","HubSpot","Stripe","Zendesk","Shopify","SAP","Workday","Jira","Postgres"],
  Destinations: ["Snowflake","BigQuery","Redshift","Databricks","Azure Synapse","Pinecone"],
  Activations:  ["Salesforce","HubSpot","Marketo","Klaviyo","Braze","Attentive"],
};

const PLAN_TYPES    = ["Enterprise","Business","Starter"];
const ACCT_TYPES    = ["Sales-Led","OLP"];
const SALES_MOTIONS = ["Strategic","Enterprise","Commercial","SMB"];
const PRICING_METRICS = ["Consumption","ELA"];

/* ─── Mock data ──────────────────────────────────────────────── */
const mkSvc = (arr, conn) => ({ arr, conn });

const MOCK_DATA = [
  { id:1, name:"Acme Corp", accountType:"Sales-Led", salesMotion:"Enterprise", plan:"Enterprise", pricingMetric:"Consumption",
    arr:180000, totalServiceArr:24000, totalConnections:42,
    services:{ Salesforce:mkSvc(9200,8), Snowflake:mkSvc(6100,12), Stripe:mkSvc(4200,5), HubSpot:mkSvc(3100,4), Postgres:mkSvc(1400,6) },
    backstage:"#", zendesk:"#", salesforce:"#",
    contacts:[
      { id:"c1a", name:"Jordan Lee",  email:"jordan.lee@acme.com",   role:"Account Administrator", logins30d:64,  optIn:"2024-10-12", engagement:"Active Customer" },
      { id:"c1b", name:"Priya Nair",  email:"priya.nair@acme.com",   role:"Account Analyst",       logins30d:38,  optIn:"2024-11-02", engagement:"Active Customer" },
      { id:"c1c", name:"Tom Okafor",  email:"tom.okafor@acme.com",   role:"Manage Destination",    logins30d:12,  optIn:"2025-01-15", engagement:"Trial"          },
    ]
  },
  { id:2, name:"Globex Systems", accountType:"OLP", salesMotion:"Commercial", plan:"Business", pricingMetric:"Consumption",
    arr:52000, totalServiceArr:8400, totalConnections:18,
    services:{ NetSuite:mkSvc(4800,7), BigQuery:mkSvc(2400,6), HubSpot:mkSvc(1200,5) },
    backstage:"#", zendesk:"#", salesforce:"#",
    contacts:[
      { id:"c2a", name:"Sam Rivera",  email:"sam.rivera@globex.com", role:"Account Administrator", logins30d:22, optIn:"2025-02-01", engagement:"Trial" },
    ]
  },
  { id:3, name:"Initech", accountType:"Sales-Led", salesMotion:"Strategic", plan:"Enterprise", pricingMetric:"ELA",
    arr:420000, totalServiceArr:58000, totalConnections:89,
    services:{ Salesforce:mkSvc(18000,22), Databricks:mkSvc(12000,18), Marketo:mkSvc(9500,10), SAP:mkSvc(8200,15), Snowflake:mkSvc(7100,14), HubSpot:mkSvc(3200,10) },
    backstage:"#", zendesk:"#", salesforce:"#",
    contacts:[
      { id:"c3a", name:"Wei Zhang",   email:"wei.zhang@initech.com",  role:"Account Administrator", logins30d:148, optIn:"2024-08-30", engagement:"Active Customer" },
      { id:"c3b", name:"Aisha Patel", email:"aisha.patel@initech.com",role:"Account Analyst",       logins30d:97,  optIn:"2024-09-14", engagement:"Active Customer" },
      { id:"c3c", name:"Chris D.",    email:"chris.d@initech.com",    role:"Destination Creator",   logins30d:55,  optIn:"2024-12-05", engagement:"Trial"          },
    ]
  },
  { id:4, name:"Umbrella Analytics", accountType:"OLP", salesMotion:"SMB", plan:"Starter", pricingMetric:"Consumption",
    arr:12000, totalServiceArr:1800, totalConnections:6,
    services:{ Shopify:mkSvc(1200,4), Stripe:mkSvc(600,2) },
    backstage:"#", zendesk:"#", salesforce:"#",
    contacts:[
      { id:"c4a", name:"Dana Wu",     email:"dana@umbrella.io",      role:"Account Administrator", logins30d:8,  optIn:"2025-01-22", engagement:"Trial" },
    ]
  },
  { id:5, name:"Wayne Enterprises", accountType:"Sales-Led", salesMotion:"Strategic", plan:"Enterprise", pricingMetric:"ELA",
    arr:890000, totalServiceArr:112000, totalConnections:156,
    services:{ Salesforce:mkSvc(38000,45), NetSuite:mkSvc(22000,30), SAP:mkSvc(18000,28), Snowflake:mkSvc(14000,22), Workday:mkSvc(12000,15), Marketo:mkSvc(8000,16) },
    backstage:"#", zendesk:"#", salesforce:"#",
    contacts:[
      { id:"c5a", name:"Bruce K.",    email:"bruce.k@wayne.com",     role:"Account Administrator", logins30d:320, optIn:"2024-07-11", engagement:"Active Customer" },
      { id:"c5b", name:"Lucius Fox",  email:"l.fox@wayne.com",       role:"Account Analyst",       logins30d:210, optIn:"2024-07-15", engagement:"Active Customer" },
      { id:"c5c", name:"Alfred E.",   email:"alfred@wayne.com",      role:"Manage Destination",    logins30d:88,  optIn:"2024-09-01", engagement:"Active Customer" },
      { id:"c5d", name:"Barbara G.",  email:"barbara.g@wayne.com",   role:"Account Reviewer",      logins30d:44,  optIn:"2025-01-30", engagement:"Trial"          },
    ]
  },
  { id:6, name:"Dunder Mifflin", accountType:"OLP", salesMotion:"Commercial", plan:"Business", pricingMetric:"Consumption",
    arr:38000, totalServiceArr:5200, totalConnections:14,
    services:{ HubSpot:mkSvc(2800,8), Zendesk:mkSvc(2400,6) },
    backstage:"#", zendesk:"#", salesforce:"#",
    contacts:[
      { id:"c6a", name:"Michael S.",  email:"mscott@dundermifflin.com", role:"Account Administrator", logins30d:18, optIn:"2025-02-10", engagement:"Trial" },
      { id:"c6b", name:"Dwight S.",   email:"dschrute@dundermifflin.com",role:"Account Billing",      logins30d:31, optIn:"2025-02-10", engagement:"Trial" },
    ]
  },
  { id:7, name:"Massive Dynamic", accountType:"Sales-Led", salesMotion:"Enterprise", plan:"Enterprise", pricingMetric:"ELA",
    arr:245000, totalServiceArr:32000, totalConnections:67,
    services:{ Databricks:mkSvc(11000,20), BigQuery:mkSvc(9500,18), Salesforce:mkSvc(7200,14), Shopify:mkSvc(4300,15) },
    backstage:"#", zendesk:"#", salesforce:"#",
    contacts:[
      { id:"c7a", name:"Nina Sharp",  email:"n.sharp@massive.com",   role:"Account Administrator", logins30d:201, optIn:"2024-10-01", engagement:"Active Customer" },
      { id:"c7b", name:"Peter B.",    email:"p.bishop@massive.com",  role:"Destination Creator",   logins30d:87,  optIn:"2024-10-15", engagement:"Active Customer" },
    ]
  },
  { id:8, name:"Pied Piper", accountType:"OLP", salesMotion:"SMB", plan:"Business", pricingMetric:"Consumption",
    arr:19500, totalServiceArr:2900, totalConnections:9,
    services:{ Redshift:mkSvc(1600,5), Stripe:mkSvc(800,2), HubSpot:mkSvc(500,2) },
    backstage:"#", zendesk:"#", salesforce:"#",
    contacts:[
      { id:"c8a", name:"Richard H.",  email:"rhendriks@piedpiper.com",role:"Account Administrator", logins30d:14, optIn:"2024-12-20", engagement:"Trial" },
    ]
  },
  { id:9, name:"Stark Industries", accountType:"Sales-Led", salesMotion:"Strategic", plan:"Enterprise", pricingMetric:"ELA",
    arr:1200000, totalServiceArr:180000, totalConnections:220,
    services:{ Salesforce:mkSvc(52000,65), NetSuite:mkSvc(38000,48), Databricks:mkSvc(30000,40), Marketo:mkSvc(28000,35), Snowflake:mkSvc(20000,32), Braze:mkSvc(12000,0) },
    backstage:"#", zendesk:"#", salesforce:"#",
    contacts:[
      { id:"c9a", name:"Tony S.",     email:"tony@stark.com",        role:"Account Administrator", logins30d:440, optIn:"2024-06-01", engagement:"Active Customer" },
      { id:"c9b", name:"Pepper P.",   email:"pepper@stark.com",      role:"Account Analyst",       logins30d:320, optIn:"2024-06-05", engagement:"Active Customer" },
      { id:"c9c", name:"Happy H.",    email:"happy@stark.com",       role:"Manage Destination",    logins30d:90,  optIn:"2024-08-12", engagement:"Active Customer" },
    ]
  },
  { id:10, name:"Soylent Corp", accountType:"OLP", salesMotion:"Commercial", plan:"Starter", pricingMetric:"Consumption",
    arr:27000, totalServiceArr:3800, totalConnections:11,
    services:{ BigQuery:mkSvc(2100,6), HubSpot:mkSvc(1000,3), Zendesk:mkSvc(700,2) },
    backstage:"#", zendesk:"#", salesforce:"#",
    contacts:[
      { id:"c10a", name:"Claire R.",  email:"claire.r@soylent.co",   role:"Account Reviewer",      logins30d:21, optIn:"2025-02-14", engagement:"Trial" },
    ]
  },
];

/* ─── Helpers ────────────────────────────────────────────────── */
const fmtCurrency = n => !n ? "—" : n >= 1000000 ? `$${(n/1000000).toFixed(1)}M` : `$${(n/1000).toFixed(0)}K`;

const EngBadge = ({s}) => {
  const map = {
    "Active Customer": { bg:"#E6F7F2", c:"#0E9B6A" },
    "Trial":           { bg:"#EDE9FE", c:"#5B21B6" },
  };
  const {bg,c} = map[s] || { bg:"#EEF1F8", c:"#5A6580" };
  return <span style={{background:bg,color:c,border:`1px solid ${c}28`,borderRadius:12,padding:"2px 9px",fontSize:11,fontWeight:700,fontFamily:"'IBM Plex Mono',monospace"}}>{s}</span>;
};

const ROLE_STYLES = {
  "Account Administrator": { bg:"#EDE9FE", color:"#5B21B6" },
  "Account Analyst":       { bg:"#E0F2FE", color:"#0369A1" },
  "Account Reviewer":      { bg:"#F0FDF4", color:"#166534" },
  "Account Billing":       { bg:"#FEF3E2", color:"#92400E" },
  "Destination Creator":   { bg:"#FFF1F2", color:"#9F1239" },
  "Manage Destination":    { bg:"#F1F5F9", color:"#334155" },
};
const RoleBadge = ({r}) => {
  const s = ROLE_STYLES[r] || { bg:"#EEF1F8", color:"#5A6580" };
  return <span style={{background:s.bg,color:s.color,borderRadius:4,padding:"2px 8px",fontSize:11,fontWeight:600,fontFamily:"'IBM Plex Mono',monospace",whiteSpace:"nowrap"}}>{r}</span>;
};

const PricingBadge = ({m}) => (
  <span style={{background:m==="ELA"?"#E8F0FD":"#F0FDF4",color:m==="ELA"?"#0050E6":"#0E9B6A",border:`1px solid ${m==="ELA"?"#BFCFFA":"#86EFAC"}`,borderRadius:4,padding:"2px 8px",fontSize:11,fontWeight:700,fontFamily:"'IBM Plex Mono',monospace"}}>{m}</span>
);

const Avatar = ({name}) => {
  const initials = name.split(" ").map(w=>w[0]).slice(0,2).join("");
  const hue = (name.charCodeAt(0)*37+(name.charCodeAt(1)||0)*13)%360;
  return <div style={{width:28,height:28,borderRadius:"50%",background:`hsl(${hue},50%,88%)`,color:`hsl(${hue},50%,32%)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0,fontFamily:"'IBM Plex Mono',monospace"}}>{initials}</div>;
};

const SortTh = ({col,label,right,sortCol,sortDir,onSort,highlight}) => (
  <th onClick={()=>onSort(col)} style={{padding:"10px 14px",fontSize:11,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase",color:highlight?"#0050E6":sortCol===col?"#0050E6":"#5A6580",textAlign:right?"right":"left",cursor:"pointer",userSelect:"none",whiteSpace:"nowrap",borderBottom:"2px solid #DDE2EE",background:highlight?"#E8F0FD":"#F8F9FC",fontFamily:"'IBM Plex Mono',monospace",transition:"background 0.2s"}}>
    {label}{sortCol===col?(sortDir==="asc"?" ↑":" ↓"):""}
  </th>
);

const ServiceChip = ({label, active, onClick}) => (
  <button onClick={onClick} style={{background:active?"#0050E6":"#FFFFFF",color:active?"#FFFFFF":"#5A6580",border:`1px solid ${active?"#0050E6":"#DDE2EE"}`,borderRadius:20,padding:"4px 12px",fontSize:12,cursor:"pointer",fontFamily:"'IBM Plex Mono',monospace",fontWeight:active?600:400,transition:"all 0.13s",whiteSpace:"nowrap"}}>{label}</button>
);

/* ─── Main ───────────────────────────────────────────────────── */
export default function FivetranInsider() {
  const [activeGroup, setActiveGroup]             = useState(null);
  const [selectedService, setSelectedService]     = useState(null);
  const [selectedPlan, setSelectedPlan]           = useState("All");
  const [selectedType, setSelectedType]           = useState("All");
  const [selectedSalesMotion, setSelectedSalesMotion] = useState("All");
  const [selectedStatus, setSelectedStatus]       = useState("All");
  const [selectedPricing, setSelectedPricing]     = useState("All");
  const [searchQuery, setSearchQuery]             = useState("");
  const [expandedAccounts, setExpandedAccounts]   = useState(new Set());
  const [selectedContacts, setSelectedContacts]   = useState(new Set());
  const [showEmailModal, setShowEmailModal]       = useState(false);
  const [sortCol, setSortCol]                     = useState("arr");
  const [sortDir, setSortDir]                     = useState("desc");
  const [detailContact, setDetailContact]         = useState(null);

  const selectGroup   = grp => { if(activeGroup===grp){setActiveGroup(null);setSelectedService(null);}else{setActiveGroup(grp);setSelectedService(null);}};
  const selectService = svc => setSelectedService(p=>p===svc?null:svc);
  const clearFilters  = ()  => { setActiveGroup(null); setSelectedService(null); };
  const handleSort    = col => { if(sortCol===col) setSortDir(d=>d==="asc"?"desc":"asc"); else{setSortCol(col);setSortDir("desc");}};
  const toggleExpand  = id  => setExpandedAccounts(s=>{const n=new Set(s);n.has(id)?n.delete(id):n.add(id);return n;});
  const toggleContact = cid => setSelectedContacts(s=>{const n=new Set(s);n.has(cid)?n.delete(cid):n.add(cid);return n;});

  const filtered = useMemo(()=>MOCK_DATA.filter(r=>{
    if (selectedService && !r.services[selectedService]) return false;
    if (selectedPlan!=="All" && r.plan!==selectedPlan) return false;
    if (selectedType!=="All" && r.accountType!==selectedType) return false;
    if (selectedSalesMotion!=="All" && r.salesMotion!==selectedSalesMotion) return false;
    if (selectedPricing!=="All" && r.pricingMetric!==selectedPricing) return false;
    if (selectedStatus!=="All" && !r.contacts.some(c=>c.engagement===selectedStatus)) return false;
    const q=searchQuery.toLowerCase();
    if (q && !r.name.toLowerCase().includes(q) && !r.contacts.some(c=>c.name.toLowerCase().includes(q)||c.email.toLowerCase().includes(q))) return false;
    return true;
  }).sort((a,b)=>{
    let av=a[sortCol], bv=b[sortCol];
    if(selectedService){
      if(sortCol==="totalServiceArr"){av=a.services[selectedService]?.arr||0;bv=b.services[selectedService]?.arr||0;}
      if(sortCol==="totalConnections"){av=a.services[selectedService]?.conn||0;bv=b.services[selectedService]?.conn||0;}
    }
    const v=sortDir==="asc"?1:-1;
    return av<bv?-v:av>bv?v:0;
  }),[selectedService,selectedPlan,selectedType,selectedSalesMotion,selectedStatus,selectedPricing,searchQuery,sortCol,sortDir]);

  const allContacts         = filtered.flatMap(r=>r.contacts);
  const selectedContactData = MOCK_DATA.flatMap(r=>r.contacts.map(c=>({...c,accountName:r.name}))).filter(c=>selectedContacts.has(c.id));
  const totalARR            = filtered.reduce((s,r)=>s+r.arr,0);
  const totalContacts       = filtered.reduce((s,r)=>s+r.contacts.length,0);
  const activeContacts      = allContacts.filter(c=>c.engagement==="Active Customer").length;

  const svcArrLabel = selectedService ? `${selectedService} ARR` : "Svc ARR";
  const connLabel   = selectedService ? `${selectedService} Conn.` : "Connections";
  const getDisplayServiceArr = row => selectedService ? row.services[selectedService]?.arr : row.totalServiceArr;
  const getDisplayConn       = row => selectedService ? row.services[selectedService]?.conn : row.totalConnections;

  return (
    <div style={{minHeight:"100vh",background:"#F8F9FC",color:"#1A2033",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap" rel="stylesheet"/>

      {/* Nav */}
      <div style={{background:"#FFFFFF",borderBottom:"1px solid #DDE2EE",padding:"0 32px",position:"sticky",top:0,zIndex:30,boxShadow:"0 1px 6px rgba(0,80,230,0.08)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",height:58,maxWidth:1600,margin:"0 auto"}}>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <span style={{fontWeight:800,fontSize:16,color:"#1A2033",letterSpacing:"-0.01em"}}>Fivetran</span>
            <span style={{color:"#DDE2EE",margin:"0 2px",fontSize:18}}>|</span>
            <span style={{fontWeight:700,fontSize:15,color:"#0050E6"}}>Insider Program</span>
            <span style={{background:"#E8F0FD",color:"#0050E6",border:"1px solid #BFCFFA",borderRadius:4,padding:"2px 8px",fontSize:11,fontWeight:700,fontFamily:"'IBM Plex Mono',monospace"}}>INTERNAL · PM</span>
          </div>
          <span style={{color:"#9AA3BB",fontSize:12,fontFamily:"'IBM Plex Mono',monospace"}}>Last synced: Today 09:42 AM</span>
        </div>
      </div>

      <div style={{padding:"28px 32px",maxWidth:1600,margin:"0 auto"}}>
        {/* Stats */}
        <div style={{display:"flex",gap:14,marginBottom:28}}>
          {[
            {label:"Opted-In Accounts", val:filtered.length,       sub:`of ${MOCK_DATA.length} total`},
            {label:"Total Contacts",    val:totalContacts,         sub:"individual people"},
            {label:"Active Customers",  val:activeContacts,        sub:"engaged recently"},
            {label:"Filtered ARR",      val:fmtCurrency(totalARR), sub:"in view"},
            {label:"Selected",          val:selectedContacts.size, sub:"ready to email", hi:true},
          ].map(({label,val,sub,hi})=>(
            <div key={label} style={{flex:1,background:"#FFFFFF",border:`1px solid ${hi&&selectedContacts.size>0?"#0050E6":"#DDE2EE"}`,borderRadius:10,padding:"16px 20px",boxShadow:"0 1px 3px rgba(0,0,0,0.05)",transition:"border 0.2s"}}>
              <div style={{color:"#9AA3BB",fontSize:11,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:6,fontFamily:"'IBM Plex Mono',monospace",fontWeight:500}}>{label}</div>
              <div style={{fontSize:26,fontWeight:800,color:hi&&selectedContacts.size>0?"#0050E6":"#1A2033",letterSpacing:"-0.02em"}}>{val}</div>
              <div style={{color:"#9AA3BB",fontSize:11,marginTop:3,fontFamily:"'IBM Plex Mono',monospace"}}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Filter Panel */}
        <div style={{background:"#FFFFFF",border:"1px solid #DDE2EE",borderRadius:12,marginBottom:18,boxShadow:"0 1px 3px rgba(0,0,0,0.04)",overflow:"hidden"}}>
          <div style={{display:"flex",borderBottom:"1px solid #DDE2EE"}}>
            {Object.keys(SERVICE_GROUPS).map(grp=>{
              const isActive=activeGroup===grp;
              return (
                <button key={grp} onClick={()=>selectGroup(grp)} style={{flex:1,padding:"13px 0",background:isActive?"#E8F0FD":"#FFFFFF",border:"none",borderRight:"1px solid #DDE2EE",color:isActive?"#0050E6":"#5A6580",fontWeight:isActive?700:500,fontSize:13,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all 0.15s",display:"flex",alignItems:"center",justifyContent:"center",gap:8,borderBottom:isActive?"2px solid #0050E6":"2px solid transparent"}}>
                  <span style={{fontSize:16}}>{grp==="Connections"?"⚡":grp==="Destinations"?"🏗️":"🎯"}</span>
                  {grp}
                  {isActive&&selectedService&&SERVICE_GROUPS[grp].includes(selectedService)&&(
                    <span style={{background:"#0050E6",color:"#FFFFFF",borderRadius:20,padding:"1px 8px",fontSize:11,fontWeight:700,fontFamily:"'IBM Plex Mono',monospace"}}>{selectedService}</span>
                  )}
                </button>
              );
            })}
          </div>
          {activeGroup&&(
            <div style={{padding:"14px 20px",display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",background:"#E8F0FD"}}>
              <span style={{color:"#0050E6",fontSize:11,textTransform:"uppercase",letterSpacing:"0.07em",fontFamily:"'IBM Plex Mono',monospace",fontWeight:600,marginRight:4}}>Filter by</span>
              {SERVICE_GROUPS[activeGroup].map(svc=>(
                <ServiceChip key={svc} label={svc} active={selectedService===svc} onClick={()=>selectService(svc)}/>
              ))}
              {selectedService&&<button onClick={clearFilters} style={{marginLeft:4,background:"transparent",color:"#C43830",border:"1px solid #C4383030",borderRadius:20,padding:"4px 10px",fontSize:12,cursor:"pointer",fontFamily:"'IBM Plex Mono',monospace"}}>✕ Clear</button>}
            </div>
          )}
          <div style={{padding:"14px 20px",display:"flex",gap:14,flexWrap:"wrap",alignItems:"center",borderTop:activeGroup?"1px solid #DDE2EE":"none"}}>
            {[
              {label:"Sales Motion", val:selectedSalesMotion, opts:["All",...SALES_MOTIONS],         set:setSelectedSalesMotion},
              {label:"Plan",         val:selectedPlan,        opts:["All",...PLAN_TYPES],             set:setSelectedPlan},
              {label:"Type",         val:selectedType,        opts:["All",...ACCT_TYPES],             set:setSelectedType},
              {label:"Status",       val:selectedStatus,      opts:["All","Trial","Active Customer"], set:setSelectedStatus},
              {label:"Pricing",      val:selectedPricing,     opts:["All",...PRICING_METRICS],        set:setSelectedPricing},
            ].map(({label,val,opts,set})=>(
              <label key={label} style={{display:"flex",alignItems:"center",gap:6}}>
                <span style={{color:"#9AA3BB",fontSize:11,fontFamily:"'IBM Plex Mono',monospace",textTransform:"uppercase",letterSpacing:"0.06em",whiteSpace:"nowrap"}}>{label}</span>
                <select value={val} onChange={e=>set(e.target.value)} style={{background:"#FFFFFF",border:"1px solid #DDE2EE",color:"#1A2033",borderRadius:7,padding:"5px 10px",fontSize:12,fontFamily:"'IBM Plex Mono',monospace",cursor:"pointer",outline:"none"}}>
                  {opts.map(o=><option key={o}>{o}</option>)}
                </select>
              </label>
            ))}
            <div style={{flex:1,minWidth:200,position:"relative"}}>
              <span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"#9AA3BB",fontSize:13,pointerEvents:"none"}}>🔍</span>
              <input placeholder="Search accounts or contacts…" value={searchQuery} onChange={e=>setSearchQuery(e.target.value)}
                style={{width:"100%",background:"#FFFFFF",border:"1px solid #DDE2EE",borderRadius:7,padding:"6px 12px 6px 30px",fontSize:12,fontFamily:"'IBM Plex Mono',monospace",outline:"none",color:"#1A2033",boxSizing:"border-box"}}/>
            </div>
          </div>
        </div>

        {selectedService&&(
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14,background:"#E8F0FD",border:"1px solid #BFCFFA",borderRadius:8,padding:"10px 16px"}}>
            <span style={{fontSize:14}}>🔍</span>
            <span style={{fontSize:13,color:"#0050E6",fontWeight:600}}>Showing accounts with <strong>{selectedService}</strong> · SVC ARR and Connections reflect {selectedService}-specific values</span>
            <button onClick={clearFilters} style={{marginLeft:"auto",background:"#FFFFFF",border:"1px solid #BFCFFA",color:"#0050E6",borderRadius:6,padding:"4px 12px",fontSize:12,cursor:"pointer",fontWeight:600,fontFamily:"'IBM Plex Mono',monospace"}}>Clear</button>
          </div>
        )}

        {/* Toolbar */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:16}}>
            <div style={{fontSize:13,color:"#5A6580"}}>
              <span style={{color:"#1A2033",fontWeight:700}}>{filtered.length}</span> accounts · <span style={{color:"#1A2033",fontWeight:700}}>{totalContacts}</span> contacts
              {selectedContacts.size>0&&<> · <span style={{color:"#0050E6",fontWeight:700}}>{selectedContacts.size} selected</span></>}
            </div>
            {filtered.length>0&&(()=>{
              const allFilteredContactIds = filtered.flatMap(r=>r.contacts.map(c=>c.id));
              const allSelected = allFilteredContactIds.length>0 && allFilteredContactIds.every(id=>selectedContacts.has(id));
              return (
                <button
                  onClick={()=>{
                    if(allSelected){
                      setSelectedContacts(s=>{const n=new Set(s);allFilteredContactIds.forEach(id=>n.delete(id));return n;});
                    } else {
                      setSelectedContacts(s=>new Set([...s,...allFilteredContactIds]));
                      setExpandedAccounts(new Set(filtered.map(r=>r.id)));
                    }
                  }}
                  style={{display:"flex",alignItems:"center",gap:6,background:allSelected?"#E8F0FD":"#FFFFFF",border:`1px solid ${allSelected?"#0050E6":"#DDE2EE"}`,color:allSelected?"#0050E6":"#5A6580",borderRadius:7,padding:"5px 14px",fontSize:12,cursor:"pointer",fontWeight:600,fontFamily:"'IBM Plex Mono',monospace",transition:"all 0.15s"}}
                >
                  <span style={{fontSize:14,lineHeight:1}}>{allSelected?"☑":"☐"}</span>
                  {allSelected ? `Deselect All (${allFilteredContactIds.length})` : `Select All ${allFilteredContactIds.length} Contacts`}
                </button>
              );
            })()}
          </div>
          {selectedContacts.size>0&&(
            <button onClick={()=>setShowEmailModal(true)} style={{background:"#0050E6",color:"#FFFFFF",border:"none",borderRadius:8,padding:"9px 20px",fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:8,boxShadow:"0 2px 10px #0050E640",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
              ✉ Generate Email · {selectedContacts.size} Contact{selectedContacts.size!==1?"s":""}
            </button>
          )}
        </div>

        {/* Table */}
        <div style={{background:"#FFFFFF",border:"1px solid #DDE2EE",borderRadius:12,overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead>
                <tr>
                  <th style={{width:44,padding:"10px 14px",borderBottom:"2px solid #DDE2EE",background:"#F8F9FC"}}/>
                  <SortTh col="name"             label="Account"      sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                  <SortTh col="salesMotion"      label="Sales Motion" sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                  <SortTh col="accountType"      label="Type"         sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                  <SortTh col="plan"             label="Plan"         sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                  <th style={{padding:"10px 14px",fontSize:11,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase",color:"#5A6580",borderBottom:"2px solid #DDE2EE",background:"#F8F9FC",fontFamily:"'IBM Plex Mono',monospace"}}>Pricing</th>
                  <SortTh col="arr"              label="ARR"    right sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                  <SortTh col="totalServiceArr"  label={svcArrLabel} right sortCol={sortCol} sortDir={sortDir} onSort={handleSort} highlight={!!selectedService}/>
                  <SortTh col="totalConnections" label={connLabel}   right sortCol={sortCol} sortDir={sortDir} onSort={handleSort} highlight={!!selectedService}/>
                  <th style={{padding:"10px 14px",fontSize:11,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase",color:"#5A6580",textAlign:"center",borderBottom:"2px solid #DDE2EE",background:"#F8F9FC",fontFamily:"'IBM Plex Mono',monospace",whiteSpace:"nowrap"}}>Contacts</th>
                  <th style={{padding:"10px 14px",fontSize:11,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase",color:"#5A6580",borderBottom:"2px solid #DDE2EE",background:"#F8F9FC",fontFamily:"'IBM Plex Mono',monospace"}}>Links</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row,i)=>{
                  const isOpen   = expandedAccounts.has(row.id);
                  const selCount = row.contacts.filter(c=>selectedContacts.has(c.id)).length;
                  const dispArr  = getDisplayServiceArr(row);
                  const dispConn = getDisplayConn(row);
                  return (
                    <>
                      <tr key={row.id}
                        style={{background:i%2===0?"#FFFFFF":"#F8F9FC",cursor:"pointer"}}
                        onMouseEnter={e=>e.currentTarget.style.background="#E8F0FD"}
                        onMouseLeave={e=>e.currentTarget.style.background=i%2===0?"#FFFFFF":"#F8F9FC"}
                      >
                        <td style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8",textAlign:"center"}}>
                          <button onClick={()=>toggleExpand(row.id)} style={{background:"none",border:"none",cursor:"pointer",color:"#0050E6",fontSize:18,lineHeight:1,fontWeight:700,padding:0,width:22,height:22,borderRadius:4,display:"inline-flex",alignItems:"center",justifyContent:"center",transition:"transform 0.18s",transform:isOpen?"rotate(90deg)":"rotate(0deg)"}}>›</button>
                        </td>
                        <td onClick={()=>toggleExpand(row.id)} style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8"}}>
                          <div style={{fontWeight:700,fontSize:14,color:"#1A2033"}}>{row.name}</div>
                          {selCount>0&&<div style={{fontSize:11,color:"#0050E6",fontFamily:"'IBM Plex Mono',monospace",marginTop:2}}>{selCount}/{row.contacts.length} selected</div>}
                        </td>
                        <td style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8",fontSize:13,color:"#5A6580"}}>{row.salesMotion}</td>
                        <td style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8"}}>
                          <span style={{background:row.accountType==="Sales-Led"?"#FFF8E7":"#E8F7F0",color:row.accountType==="Sales-Led"?"#C07C00":"#0E9B6A",border:`1px solid ${row.accountType==="Sales-Led"?"#F5C84228":"#52C89728"}`,borderRadius:5,padding:"2px 8px",fontSize:11,fontWeight:700,fontFamily:"'IBM Plex Mono',monospace"}}>{row.accountType}</span>
                        </td>
                        <td style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8",fontSize:13,color:"#5A6580"}}>{row.plan}</td>
                        <td style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8"}}><PricingBadge m={row.pricingMetric}/></td>
                        <td style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8",fontWeight:700,fontSize:13,color:"#0E9B6A",textAlign:"right",fontFamily:"'IBM Plex Mono',monospace"}}>{fmtCurrency(row.arr)}</td>
                        <td style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8",fontSize:13,fontWeight:selectedService?700:500,color:selectedService?"#0050E6":"#5A6580",textAlign:"right",fontFamily:"'IBM Plex Mono',monospace",background:selectedService?"#E8F0FD60":"transparent"}}>
                          {fmtCurrency(dispArr)}
                        </td>
                        <td style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8",fontSize:13,fontWeight:selectedService?700:500,color:selectedService?"#0050E6":"#5A6580",textAlign:"right",fontFamily:"'IBM Plex Mono',monospace",background:selectedService?"#E8F0FD60":"transparent"}}>
                          {dispConn??<span style={{color:"#DDE2EE"}}>—</span>}
                        </td>
                        <td style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8",textAlign:"center"}}>
                          <span style={{background:"#E8F0FD",color:"#0050E6",borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700,fontFamily:"'IBM Plex Mono',monospace"}}>{row.contacts.length}</span>
                        </td>
                        <td style={{padding:"12px 14px",borderBottom:"1px solid #EEF1F8"}}>
                          <div style={{display:"flex",gap:6}}>
                            {[["BS","#5B21B6"],["ZD","#C07C00"],["SF","#0050E6"]].map(([l,c])=>(
                              <a key={l} href="#" onClick={e=>{e.preventDefault();e.stopPropagation();}} style={{background:"#F8F9FC",border:"1px solid #DDE2EE",color:c,borderRadius:5,padding:"2px 8px",fontSize:11,fontWeight:700,textDecoration:"none",fontFamily:"'IBM Plex Mono',monospace"}}>{l}↗</a>
                            ))}
                          </div>
                        </td>
                      </tr>
                      {isOpen&&row.contacts.map(c=>{
                        const isSel=selectedContacts.has(c.id);
                        return (
                          <tr key={c.id} style={{background:isSel?"#EBF3FF":"#FFFFFF",borderLeft:`3px solid ${isSel?"#0050E6":"#DDE2EE"}`}}>
                            <td style={{padding:"9px 14px",borderBottom:"1px solid #EEF1F8"}}>
                              <div style={{width:20,height:16,borderLeft:"2px dashed #BFCFFA",borderBottom:"2px dashed #BFCFFA",marginLeft:10,marginTop:-4,borderRadius:"0 0 0 4px"}}/>
                            </td>
                            <td colSpan={3} style={{padding:"9px 14px",borderBottom:"1px solid #EEF1F8"}}>
                              <div style={{display:"flex",alignItems:"center",gap:10}}>
                                <input type="checkbox" checked={isSel} onChange={()=>toggleContact(c.id)} style={{accentColor:"#0050E6",cursor:"pointer",width:14,height:14,flexShrink:0}}/>
                                <Avatar name={c.name}/>
                                <div>
                                  <button onClick={()=>setDetailContact({...c,accountName:row.name})} style={{background:"none",border:"none",padding:0,cursor:"pointer",fontWeight:700,fontSize:13,color:"#1A2033",fontFamily:"'Plus Jakarta Sans',sans-serif",textDecoration:"underline",textDecorationColor:"#0050E640"}}>{c.name}</button>
                                  <div style={{fontSize:11,color:"#9AA3BB",fontFamily:"'IBM Plex Mono',monospace",marginTop:1}}>{c.email}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{padding:"9px 14px",borderBottom:"1px solid #EEF1F8"}}><RoleBadge r={c.role}/></td>
                            <td colSpan={3} style={{padding:"9px 14px",borderBottom:"1px solid #EEF1F8",fontSize:12,textAlign:"right",fontFamily:"'IBM Plex Mono',monospace"}}>
                              <span style={{color:"#9AA3BB"}}>30d logins </span><span style={{color:"#0050E6",fontWeight:700}}>{c.logins30d}</span>
                            </td>
                            <td style={{padding:"9px 14px",borderBottom:"1px solid #EEF1F8",fontSize:11,color:"#9AA3BB",fontFamily:"'IBM Plex Mono',monospace",whiteSpace:"nowrap"}}>Opted in {c.optIn}</td>
                            <td style={{borderBottom:"1px solid #EEF1F8",width:"100%"}}/>
                            <td style={{padding:"9px 14px",borderBottom:"1px solid #EEF1F8",textAlign:"right",whiteSpace:"nowrap"}}>
                              <button onClick={()=>{setSelectedContacts(s=>{const n=new Set(s);n.add(c.id);return n;});setShowEmailModal(true);}} style={{background:"#FFFFFF",border:"1px solid #0050E6",color:"#0050E6",borderRadius:6,padding:"5px 14px",fontSize:11,cursor:"pointer",fontWeight:600,fontFamily:"'IBM Plex Mono',monospace",whiteSpace:"nowrap"}}>✉ Email</button>
                            </td>
                          </tr>
                        );
                      })}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length===0&&(
            <div style={{padding:56,textAlign:"center"}}>
              <div style={{fontSize:36,marginBottom:12,opacity:0.2}}>◎</div>
              <div style={{color:"#9AA3BB",fontSize:15,fontWeight:600}}>No accounts match these filters</div>
            </div>
          )}
        </div>
      </div>

      {/* Contact Detail Drawer */}
      {detailContact&&(
        <div style={{position:"fixed",inset:0,background:"rgba(26,32,51,0.35)",zIndex:50,display:"flex",justifyContent:"flex-end"}} onClick={()=>setDetailContact(null)}>
          <div style={{width:400,height:"100vh",background:"#FFFFFF",overflowY:"auto",boxShadow:"-8px 0 40px rgba(0,80,230,0.14)"}} onClick={e=>e.stopPropagation()}>
            <div style={{background:"#0050E6",padding:"28px 28px 24px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
                <div style={{background:"rgba(255,255,255,0.18)",borderRadius:"50%",width:52,height:52,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:800,color:"#FFFFFF",fontFamily:"'IBM Plex Mono',monospace"}}>
                  {detailContact.name.split(" ").map(w=>w[0]).slice(0,2).join("")}
                </div>
                <button onClick={()=>setDetailContact(null)} style={{background:"rgba(255,255,255,0.18)",border:"none",color:"#FFFFFF",borderRadius:"50%",width:32,height:32,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
              </div>
              <div style={{fontWeight:800,fontSize:20,color:"#FFFFFF",letterSpacing:"-0.01em",marginBottom:4}}>{detailContact.name}</div>
              <div style={{color:"rgba(255,255,255,0.6)",fontSize:12,fontFamily:"'IBM Plex Mono',monospace",marginTop:4}}>{detailContact.email}</div>
            </div>
            <div style={{padding:"24px 28px"}}>
              <div style={{display:"flex",gap:8,marginBottom:20}}><RoleBadge r={detailContact.role}/></div>
              <div style={{color:"#9AA3BB",fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",fontFamily:"'IBM Plex Mono',monospace",marginBottom:10,fontWeight:600}}>Details</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24}}>
                {[["Account",detailContact.accountName],["Opt-In Date",detailContact.optIn],["Logins (30d)",detailContact.logins30d],["Access Role",detailContact.role]].map(([k,v])=>(
                  <div key={k} style={{background:"#F8F9FC",borderRadius:8,padding:"12px 14px",border:"1px solid #EEF1F8"}}>
                    <div style={{color:"#9AA3BB",fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:4,fontFamily:"'IBM Plex Mono',monospace"}}>{k}</div>
                    <div style={{fontWeight:700,fontSize:14,color:"#1A2033"}}>{v}</div>
                  </div>
                ))}
              </div>
              <button onClick={()=>{setSelectedContacts(s=>{const n=new Set(s);n.add(detailContact.id);return n;});setDetailContact(null);setShowEmailModal(true);}}
                style={{width:"100%",background:"#0050E6",color:"#FFFFFF",border:"none",borderRadius:8,padding:"12px",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
                ✉ Generate Email for {detailContact.name.split(" ")[0]}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Email Modal */}
      {showEmailModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(26,32,51,0.45)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",padding:32}}>
          <div style={{background:"#FFFFFF",borderRadius:16,padding:"32px",width:"100%",maxWidth:560,boxShadow:"0 24px 80px rgba(0,80,230,0.16)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <div>
                <div style={{fontWeight:800,fontSize:20,color:"#1A2033",letterSpacing:"-0.02em"}}>Generate Outreach Email</div>
                <div style={{color:"#9AA3BB",fontSize:13,marginTop:2,fontFamily:"'IBM Plex Mono',monospace"}}>{selectedContactData.length} contact{selectedContactData.length!==1?"s":""} selected</div>
              </div>
              <button onClick={()=>setShowEmailModal(false)} style={{background:"#F8F9FC",border:"1px solid #DDE2EE",color:"#5A6580",borderRadius:"50%",width:34,height:34,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
            </div>
            <div style={{background:"#E8F0FD",border:"1px solid #BFCFFA",borderRadius:8,padding:14,marginBottom:16}}>
              <div style={{color:"#0050E6",fontSize:11,textTransform:"uppercase",letterSpacing:"0.07em",fontFamily:"'IBM Plex Mono',monospace",marginBottom:8,fontWeight:600}}>To</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                {selectedContactData.map(c=>(
                  <div key={c.id} style={{display:"flex",alignItems:"center",gap:6,background:"#FFFFFF",border:"1px solid #BFCFFA",borderRadius:6,padding:"4px 8px"}}>
                    <Avatar name={c.name}/>
                    <div>
                      <div style={{fontSize:12,fontWeight:700,color:"#1A2033"}}>{c.name}</div>
                      <div style={{fontSize:10,color:"#9AA3BB",fontFamily:"'IBM Plex Mono',monospace"}}>{c.email}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{color:"#5A6580",fontSize:11,textTransform:"uppercase",letterSpacing:"0.07em",fontFamily:"'IBM Plex Mono',monospace",marginBottom:5,fontWeight:600}}>Subject</div>
              <input defaultValue="You're invited: Fivetran Insider Program" style={{width:"100%",background:"#F8F9FC",border:"1px solid #DDE2EE",borderRadius:7,padding:"9px 12px",fontSize:13,color:"#1A2033",fontFamily:"'IBM Plex Mono',monospace",outline:"none",boxSizing:"border-box"}}/>
            </div>
            <div style={{marginBottom:20}}>
              <div style={{color:"#5A6580",fontSize:11,textTransform:"uppercase",letterSpacing:"0.07em",fontFamily:"'IBM Plex Mono',monospace",marginBottom:5,fontWeight:600}}>Body</div>
              <textarea rows={8} defaultValue={`Hi [First Name],\n\nI noticed you recently opted in to our Insider Program — thank you!\n\nAs a Fivetran Insider, we'd love to:\n• Get your direct feedback on features you care about\n• Invite you to early research sessions\n• Keep you looped in on our roadmap${selectedService?`\n\nWe're especially interested in your experience with ${selectedService}.`:""}\n\nWould you have 30 minutes for a quick conversation with our product team?\n\nWarm regards,\n[Your Name] · Fivetran Product`}
                style={{width:"100%",background:"#F8F9FC",border:"1px solid #DDE2EE",borderRadius:7,padding:"9px 12px",fontSize:12,color:"#1A2033",fontFamily:"'IBM Plex Mono',monospace",outline:"none",resize:"vertical",boxSizing:"border-box"}}/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setShowEmailModal(false)} style={{flex:1,background:"#FFFFFF",border:"1px solid #DDE2EE",color:"#5A6580",borderRadius:8,padding:"11px",fontSize:13,cursor:"pointer",fontFamily:"'IBM Plex Mono',monospace"}}>Cancel</button>
              <button style={{flex:2,background:"#0050E6",color:"#FFFFFF",border:"none",borderRadius:8,padding:"11px",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Send via Email Client →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
