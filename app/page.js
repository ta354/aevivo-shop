"use client";
import { useState, useEffect, useRef } from "react";

/* ─── PALETTE ─── */
const C = {
  bg:"#050910",n:"#0a1020",cd:"#0d1428",ch:"#111a34",
  g:"#c4a265",gl:"#dbc596",gd:"rgba(196,162,101,0.07)",gb:"rgba(196,162,101,0.15)",gg:"rgba(196,162,101,0.25)",
  cr:"#f0eadd",w:"#f8f7f4",t:"#c5cada",m:"#6d7590",
  gn:"#5cb97a",gnD:"rgba(92,185,122,0.1)",
};

/* ─── HOOKS ─── */
function useVis(th=0.08){const r=useRef(null);const[v,s]=useState(false);useEffect(()=>{const el=r.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){s(true);o.disconnect()}},{threshold:th});o.observe(el);return()=>o.disconnect()},[th]);return[r,v]}
function Fade({children,delay=0,style={}}){const[r,v]=useVis();return<div ref={r} style={{opacity:v?1:0,transform:v?"translateY(0)":"translateY(22px)",transition:`all 0.65s ease ${delay}s`,...style}}>{children}</div>}

/* ─── ALL 53 PRODUCTS ─── */
const catalog = [
  { cat:"Recovery & Tissue Research", id:"recovery", items:[
    {name:"BPC 157",spec:"5 mg/ml · 3 ml · 15 mg total",price:290,desc:"Pentadecapeptide sequence studied for cytoprotective signaling and angiogenic mechanisms in tissue models.",tags:["Cytoprotective","Angiogenic"]},
    {name:"BPC Spray",spec:"5 mg/ml · 10 ml · 50 mg total",price:288,desc:"Oral delivery formulation of BPC 157 investigated for mucosal absorption and localized tissue signaling.",tags:["Oral Delivery","Mucosal"]},
    {name:"TB4 (Thymosin Beta 4)",spec:"10 mg/ml · 3 ml · 30 mg total",price:312,desc:"43 amino acid peptide researched for actin sequestration, cell migration, and angiogenesis pathways.",tags:["Actin Binding","Migration"]},
    {name:"TB 500",spec:"5 mg/ml · 3 ml · 15 mg total",price:290,desc:"Active fragment of thymosin beta 4 studied for tissue remodeling and inflammatory modulation in vitro.",tags:["Remodeling","In Vitro"]},
  ]},
  { cat:"Longevity & Cellular Research", id:"longevity", items:[
    {name:"Epitalon",spec:"10 mg/ml · 3 ml · 30 mg total",price:290,desc:"Synthetic tetrapeptide (Ala-Glu-Asp-Gly) studied for telomerase activation and pineal gland regulation.",tags:["Telomerase","Tetrapeptide"]},
    {name:"Humanin",spec:"2.5 mg/ml · 3 ml · 7.5 mg total",price:240,desc:"Mitochondria derived microprotein investigated for cytoprotection and cellular stress response pathways.",tags:["Mitochondrial","Microprotein"]},
    {name:"MOTS c",spec:"5 mg/ml · 3 ml · 15 mg total",price:290,desc:"Mitochondrial open reading frame peptide researched for AMPK activation and metabolic homeostasis.",tags:["AMPK","Mitochondrial"]},
    {name:"NAD+ Spray",spec:"300 mg/ml · 10 ml · 3 g total",price:288,desc:"Nicotinamide adenine dinucleotide in spray formulation. Studied for sirtuin pathway activation.",tags:["NAD+","Spray Delivery"]},
    {name:"NAD+ 300",spec:"100 mg/ml · 3 ml · 300 mg total",price:240,desc:"Essential coenzyme investigated for cellular energy metabolism and DNA repair mechanisms.",tags:["Coenzyme","NAD+"]},
    {name:"NAD+ 600",spec:"200 mg/ml · 3 ml · 600 mg total",price:432,desc:"Higher concentration NAD+ formulation for extended research protocols requiring elevated dosing.",tags:["High Concentration","NAD+"]},
    {name:"SS 31 (Elamipretide)",spec:"10 mg/ml · 3 ml · 30 mg total",price:240,desc:"Mitochondria targeted tetrapeptide studied for cardiolipin stabilization and bioenergetic optimization.",tags:["Cardiolipin","Bioenergetics"]},
  ]},
  { cat:"GH Secretagogues & Performance Research", id:"performance", items:[
    {name:"CJC 1295 (No DAC)",spec:"10 mg/ml · 3 ml · 30 mg total",price:288,desc:"Modified GHRH(1-29) analog without drug affinity complex. Studied for pulsatile GH release patterns.",tags:["GHRH Analog","Pulsatile"]},
    {name:"Follistatin 344",spec:"1 mg/ml · 3 ml · 3 mg total",price:240,desc:"Activin binding glycoprotein isoform investigated for myostatin modulation in skeletal muscle models.",tags:["Myostatin","Glycoprotein"]},
    {name:"IGF 1 LR3",spec:"1 mg/ml · 1 ml · 1 mg total",price:288,desc:"Long arginine IGF 1 variant with extended half life. Researched for receptor binding affinity and signaling.",tags:["IGF Pathway","Extended T½"]},
    {name:"Ipamorelin",spec:"5 mg/ml · 3 ml · 15 mg total",price:216,desc:"Selective GH secretagogue with minimal impact on cortisol and prolactin in preclinical models.",tags:["Selective","GH Secretagogue"]},
    {name:"GHRP 6",spec:"5 mg/ml · 3 ml · 15 mg total",price:290,desc:"Hexapeptide growth hormone releasing peptide studied for GH axis stimulation and ghrelin receptor activity.",tags:["Hexapeptide","Ghrelin"]},
    {name:"SLU PP 332",spec:"0.5 mg/ml · 3 ml · 1.5 mg total",price:290,desc:"ERRα/γ agonist compound investigated for exercise mimetic metabolic signaling in preclinical research.",tags:["ERR Agonist","Preclinical"]},
  ]},
  { cat:"Cognitive & Neuroendocrine Research", id:"cognitive", items:[
    {name:"AC Selank NH2",spec:"5 mg/ml · 3 ml · 15 mg total",price:240,desc:"Acetylated tuftsin analog peptide studied for GABAergic modulation and anxiolytic pathway research.",tags:["Tuftsin Analog","GABAergic"]},
    {name:"AC Semax NH2",spec:"5 mg/ml · 3 ml · 15 mg total",price:240,desc:"Acetylated synthetic ACTH(4-10) analog researched for BDNF expression and neurotrophic signaling.",tags:["ACTH Analog","BDNF"]},
    {name:"Delta Sleep (DSIP)",spec:"10 mg/ml · 3 ml · 30 mg total",price:240,desc:"Delta sleep inducing nonapeptide investigated for neuroendocrine regulation and corticotropic modulation.",tags:["Nonapeptide","Neuroendocrine"]},
    {name:"PHDP5 Spray",spec:"10 mg/ml · 10 ml · 100 mg total",price:360,desc:"Phosphodiesterase modulating peptide in intranasal formulation. Studied for neuroprotective pathway research.",tags:["Intranasal","PDE Modulation"]},
  ]},
  { cat:"Immune & Bioregulator Research", id:"immune", items:[
    {name:"Bronchogen",spec:"10 mg/ml · 3 ml · 30 mg total",price:240,desc:"Synthetic tripeptide bioregulator studied for respiratory epithelial signaling and bronchial tissue models.",tags:["Bioregulator","Epithelial"]},
    {name:"GcMAF",spec:"1800 mcg / 3 ml",price:631,desc:"Gc protein derived macrophage activating factor. Investigated for macrophage activation pathway research.",tags:["Macrophage","Gc Protein"]},
    {name:"NK Peptide",spec:"5 mg/ml · 3 ml · 15 mg total",price:288,desc:"Natural killer cell modulating peptide studied for innate immune surveillance signaling pathways.",tags:["NK Cell","Innate Immunity"]},
    {name:"Thymalin",spec:"10 mg/ml · 3 ml · 30 mg total",price:314,desc:"Thymic peptide extract studied for immune reconstitution and T lymphocyte maturation in aging models.",tags:["Thymic Extract","T Cell"]},
    {name:"Thymogen",spec:"10 mg/ml · 3 ml · 30 mg total",price:288,desc:"Synthetic dipeptide (Glu-Trp) bioregulator investigated for thymic function and immune signaling.",tags:["Dipeptide","Thymic"]},
    {name:"Thymosin Alpha 1",spec:"10 mg/ml · 3 ml · 30 mg total",price:336,desc:"28 amino acid thymic peptide with extensive clinical literature on immune modulation and T cell maturation.",tags:["28 AA","Immune Modulation"]},
  ]},
  { cat:"Metabolic & Incretin Research", id:"metabolic", items:[
    {name:"Adipotide",spec:"10 mg/ml · 3 ml · 30 mg total",price:300,desc:"Prohibitin targeting peptidomimetic studied for adipose vasculature signaling in preclinical models.",tags:["Peptidomimetic","Preclinical"]},
    {name:"AOD 9604",spec:"10 mg/ml · 3 ml · 30 mg total",price:240,desc:"Modified C terminal fragment of hGH (176-191) investigated for lipolytic signaling without somatotropic effects.",tags:["hGH Fragment","Lipolytic"]},
    {name:"5 Amino 1MQ",spec:"33 mg/ml · 3 ml · 100 mg total",price:458,desc:"NNMT inhibitor compound researched for nicotinamide metabolism and adipocyte energy expenditure pathways.",tags:["NNMT Inhibitor","Metabolic"]},
    {name:"Retatrutide",spec:"10 mg/ml · 3 ml · 30 mg total",price:312,desc:"Triple agonist (GLP 1/GIP/Glucagon receptor). Third generation incretin compound under active clinical investigation.",tags:["Triple Agonist","Phase II"]},
    {name:"Semaglutide",spec:"5 mg / 0.88 ml",price:326,desc:"GLP 1 receptor agonist with extensive published literature on glycemic regulation and metabolic signaling.",tags:["GLP 1","Published"]},
    {name:"Tesamorelin",spec:"10 mg/ml · 3 ml · 30 mg total",price:240,desc:"Synthetic GHRH analog. FDA approved compound studied for growth hormone axis stimulation.",tags:["GHRH Analog","FDA Studied"]},
    {name:"Tirzepatide",spec:"10 mg/ml · 3 ml · 30 mg total",price:514,desc:"Dual GIP/GLP 1 receptor agonist researched for incretin pathway modulation and metabolic outcomes.",tags:["Dual Agonist","GIP/GLP 1"]},
  ]},
  { cat:"Reproductive & Melanocortin Research", id:"reproductive", items:[
    {name:"Kisspeptin 10",spec:"5 mg/ml · 3 ml · 15 mg total",price:216,desc:"Decapeptide studied for GnRH neuron activation and hypothalamic pituitary gonadal axis signaling.",tags:["GnRH","HPG Axis"]},
    {name:"Melanotan II",spec:"10 mg/ml · 3 ml · 30 mg total",price:240,desc:"Synthetic melanocortin receptor agonist studied for MC1R/MC4R binding and melanogenesis pathways.",tags:["MC1R/MC4R","Melanocortin"]},
    {name:"Oxytocin Spray",spec:"100 IU / 10 ml",price:192,desc:"Nonapeptide neurohormone in intranasal formulation. Researched for central oxytocin receptor signaling.",tags:["Nonapeptide","Intranasal"]},
    {name:"PT 141 (Bremelanotide)",spec:"5 mg/ml · 3 ml · 15 mg total",price:247,desc:"Melanocortin receptor agonist studied for MC3R/MC4R activation and central nervous system signaling.",tags:["MC3R/MC4R","CNS Signaling"]},
  ]},
  { cat:"Cardiovascular Research", id:"cardiovascular", items:[
    {name:"Cardiogen",spec:"10 mg/ml · 3 ml · 30 mg total",price:290,desc:"Synthetic tripeptide bioregulator investigated for cardiomyocyte signaling and myocardial tissue models.",tags:["Bioregulator","Cardiomyocyte"]},
    {name:"VIP (Vasoactive Intestinal Peptide)",spec:"5 mg/ml · 2 ml · 10 mg total",price:290,desc:"28 amino acid neuropeptide studied for vasodilation, smooth muscle relaxation, and VPAC receptor binding.",tags:["Neuropeptide","VPAC Receptor"]},
  ]},
  { cat:"Specialized Compounds", id:"specialized", items:[
    {name:"AC KPV NH2",spec:"5 mg/ml · 3 ml · 15 mg total",price:240,desc:"Alpha MSH derived tripeptide studied for NF κB modulation and anti inflammatory signaling cascades.",tags:["α MSH Derived","NF κB"]},
    {name:"Melittin",spec:"5 mg/ml · 3 ml · 15 mg total",price:240,desc:"26 amino acid bee venom peptide investigated for phospholipase activity and membrane disruption research.",tags:["Bee Venom","Phospholipase"]},
    {name:"Prostamax",spec:"10 mg/ml · 3 ml · 30 mg total",price:240,desc:"Synthetic bioregulator peptide studied for prostatic tissue signaling and genitourinary pathway research.",tags:["Bioregulator","Genitourinary"]},
    {name:"GHK Cu (Skin Glow)",spec:"10 mg/ml · 3 ml · 30 mg total",price:252,desc:"Copper binding tripeptide researched for collagen III synthesis, metalloproteinase modulation, and ECM remodeling.",tags:["Copper Peptide","Collagen III"]},
    {name:"Teriparatide",spec:"0.2 mg/ml · 3 ml · 0.6 mg total",price:192,desc:"Recombinant PTH(1-34) fragment studied for osteoblast differentiation and bone mineral density pathways.",tags:["PTH Fragment","Osteoblast"]},
  ]},
  { cat:"Research Combinations", id:"stacks", items:[
    {name:"SS 31 + Cardiogen",spec:"10 mg/ml · 3 ml · 30 mg total",price:410,desc:"Combined mitochondrial and cardiac bioregulator peptides for synergistic cardiovascular signaling research.",tags:["Mitochondrial","Cardiovascular"]},
    {name:"VIP + MOTS c",spec:"10 mg/ml · 3 ml · 30 mg total",price:362,desc:"Neuropeptide and mitochondrial peptide combination studied for metabolic and autonomic signaling interactions.",tags:["Dual Pathway","Metabolic"]},
    {name:"Ipamorelin + CJC 1295",spec:"5 mg/ml · 3 ml · 15 mg total",price:362,desc:"Combined GH secretagogue blend researched for synergistic growth hormone pulse amplification patterns.",tags:["Synergistic","GH Axis"]},
    {name:"AC Selank + Delta Sleep",spec:"5 mg/ml · 3 ml · 15 mg total",price:338,desc:"GABAergic and neuroendocrine peptide combination investigated for compound anxiolytic signaling.",tags:["GABAergic","Neuroendocrine"]},
    {name:"Retatrutide + Follistatin",spec:"10.4 mg/ml · 3 ml · 31.2 mg total",price:458,desc:"Triple incretin agonist with activin binding protein. Studied for combined metabolic and myostatin pathways.",tags:["Triple Agonist","Myostatin"]},
    {name:"AC Selank + AC Semax Spray",spec:"5 mg/ml + 5 mg/ml · 10 ml total",price:362,desc:"Dual nootropic peptide spray formulation combining tuftsin and ACTH analog compounds for neurotrophic research.",tags:["Dual Nootropic","Spray"]},
    {name:"Oxytocin + PT 141 Spray",spec:"0.05 mg/ml + 2.56 mg/ml · 10 ml total",price:362,desc:"Dual melanocortin and oxytocin receptor agonist spray. Studied for combined neuropeptide signaling pathways.",tags:["Dual Receptor","Neuropeptide"]},
    {name:"TB 500 + BPC 157",spec:"5 mg/ml · 3 ml · 15 mg total",price:347,desc:"Combined thymosin and body protection compound blend studied for synergistic tissue repair signaling.",tags:["Synergistic","Dual Peptide"]},
  ]},
];

/* ─── MAIN COMPONENT ─── */
export default function Aevivo(){
  const[openCat,setOpenCat]=useState(0);
  const[filter,setFilter]=useState("All");
  const[cart,setCart]=useState([]);
  const[showCart,setShowCart]=useState(false);
  const[showBanner,setShowBanner]=useState(true);
  const[search,setSearch]=useState("");

  const allCats=["All",...catalog.map(c=>c.cat)];
  const filtered=filter==="All"?catalog:catalog.filter(c=>c.cat===filter);
  const searched=search.trim()?catalog.map(c=>({...c,items:c.items.filter(i=>i.name.toLowerCase().includes(search.toLowerCase()))})).filter(c=>c.items.length>0):filtered;
  const totalItems=catalog.reduce((a,c)=>a+c.items.length,0);

  const addToCart=(item)=>{
    setCart(prev=>{const ex=prev.find(x=>x.name===item.name);if(ex)return prev.map(x=>x.name===item.name?{...x,qty:x.qty+1}:x);return[...prev,{...item,qty:1}]});
    setShowCart(true);
    setTimeout(()=>setShowCart(false),2000);
  };
  const cartTotal=cart.reduce((a,i)=>a+i.price*i.qty,0);
  const cartCount=cart.reduce((a,i)=>a+i.qty,0);

  return(
    <div style={{fontFamily:"'Cormorant Garamond',Georgia,serif",background:C.bg,color:C.t,minHeight:"100vh",overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:smooth}
        .s{font-family:'DM Sans',sans-serif}
        .g{color:${C.g}}
        .dv{height:1px;background:linear-gradient(90deg,transparent,${C.gb},transparent)}

        .nb{position:fixed;top:0;left:0;right:0;z-index:200;backdrop-filter:blur(28px) saturate(1.5);background:rgba(5,9,16,0.9);border-bottom:1px solid ${C.gb}}

        .bp{font-family:'DM Sans',sans-serif;font-weight:600;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;padding:11px 28px;background:linear-gradient(135deg,${C.g},#b8933e);color:${C.bg};border:none;cursor:pointer;transition:all 0.3s;border-radius:1px}
        .bp:hover{box-shadow:0 6px 24px ${C.gg};transform:translateY(-1px)}
        .bps{padding:7px 16px;font-size:10px}
        .bo{font-family:'DM Sans',sans-serif;font-weight:500;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;padding:11px 28px;background:transparent;color:${C.g};border:1px solid ${C.gb};cursor:pointer;transition:all 0.3s;border-radius:1px}
        .bo:hover{border-color:${C.g};background:${C.gd}}

        .catbtn{font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;padding:16px 24px;background:${C.cd};border:1px solid transparent;color:${C.m};cursor:pointer;transition:all 0.3s;text-align:left;width:100%;display:flex;justify-content:space-between;align-items:center;border-radius:1px}
        .catbtn:hover{color:${C.t};background:${C.ch}}
        .catbtn.active{color:${C.g};border-color:${C.gb};background:${C.gd}}

        .prow{display:grid;grid-template-columns:2.5fr 1.2fr 0.8fr 1fr;align-items:center;padding:18px 24px;border-bottom:1px solid rgba(196,162,101,0.05);transition:background 0.2s;cursor:pointer}
        .prow:hover{background:${C.ch}}

        .badge{display:inline-block;padding:2px 8px;font-family:'DM Sans',sans-serif;font-size:9.5px;font-weight:500;letter-spacing:0.5px;border-radius:1px;margin-right:6px;margin-bottom:4px}

        .disclaimer-bar{position:fixed;top:0;left:0;right:0;z-index:300;padding:8px 16px;background:rgba(196,162,101,0.08);border-bottom:1px solid ${C.gb};display:flex;align-items:center;justify-content:center;gap:12px}

        .trust-card{text-align:center;padding:28px 16px;border:1px solid rgba(196,162,101,0.06);background:${C.cd};border-radius:1px;transition:all 0.3s}
        .trust-card:hover{border-color:${C.gb};transform:translateY(-2px)}

        .hx{position:absolute;inset:0;opacity:0.02;background-image:radial-gradient(ellipse 500px 800px at 20% 45%,${C.g},transparent),radial-gradient(ellipse 400px 600px at 80% 55%,rgba(70,100,180,0.4),transparent)}
        .mg{position:absolute;inset:0;opacity:0.012;background-size:48px 48px;background-image:linear-gradient(to right,${C.g} 1px,transparent 1px),linear-gradient(to bottom,${C.g} 1px,transparent 1px)}

        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        .no{position:fixed;inset:0;pointer-events:none;z-index:9999;opacity:0.018;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}

        ::selection{background:rgba(196,162,101,0.3)}
        .search-input{font-family:'DM Sans',sans-serif;font-size:13px;padding:10px 16px 10px 36px;background:${C.cd};border:1px solid ${C.gb};color:${C.cr};outline:none;width:100%;border-radius:1px;transition:border-color 0.3s}
        .search-input::placeholder{color:${C.m}}
        .search-input:focus{border-color:${C.g}}
        .email-input{font-family:'DM Sans',sans-serif;font-size:14px;padding:13px 18px;background:${C.cd};border:1px solid ${C.gb};color:${C.cr};outline:none;flex:1;border-radius:1px}
        .email-input::placeholder{color:${C.m}}
        .email-input:focus{border-color:${C.g}}

        .cart-badge{position:absolute;top:-6px;right:-8px;width:18px;height:18px;background:${C.g};border-radius:50%;font-size:10px;font-weight:700;color:${C.bg};display:flex;align-items:center;justify-content:center}

        @media(max-width:768px){
          .prow{grid-template-columns:1fr 1fr;gap:6px;padding:14px 16px}
          .hide-m{display:none!important}
          .hero-t{font-size:34px!important}
          .nav-links{display:none!important}
        }
      `}</style>

      <div className="no"/>

      {/* ── RUO TOP BANNER ── */}
      {showBanner&&<div className="disclaimer-bar">
        <span className="s" style={{fontSize:10.5,color:C.m,letterSpacing:0.3,textAlign:"center"}}>
          <span style={{color:C.g,fontWeight:600}}>FOR RESEARCH USE ONLY</span>
          <span style={{margin:"0 8px",opacity:0.3}}>|</span>
          All products are intended exclusively for in vitro laboratory research. Not for human consumption. Not evaluated by the FDA.
        </span>
        <button onClick={()=>setShowBanner(false)} className="s" style={{background:"none",border:"none",color:C.m,cursor:"pointer",fontSize:14,padding:"0 4px",lineHeight:1}}>×</button>
      </div>}

      {/* ── NAV ── */}
      <nav className="nb" style={{top:showBanner?32:0,padding:"0 clamp(16px,4vw,40px)",height:64,display:"flex",alignItems:"center",justifyContent:"space-between",transition:"top 0.3s"}}>
        <a href="#" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none"}}>
          <div style={{width:28,height:28,border:`1px solid ${C.g}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:C.g,fontWeight:700}}>A</div>
          <span className="s" style={{fontSize:12,letterSpacing:3,textTransform:"uppercase",color:C.cr,fontWeight:600}}>Aevivo</span>
        </a>
        <div className="s nav-links" style={{display:"flex",gap:28,fontSize:11,letterSpacing:1.2,textTransform:"uppercase"}}>
          {["Catalog","Science","Quality","FAQ"].map(x=>(
            <a key={x} href={`#${x.toLowerCase()}`} style={{color:C.m,textDecoration:"none",transition:"color 0.2s"}} onMouseEnter={e=>e.target.style.color=C.g} onMouseLeave={e=>e.target.style.color=C.m}>{x}</a>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          <div style={{position:"relative",cursor:"pointer"}} onClick={()=>setShowCart(!showCart)}>
            <span className="s" style={{fontSize:11,color:C.cr,letterSpacing:1,textTransform:"uppercase",fontWeight:500}}>Cart</span>
            {cartCount>0&&<span className="cart-badge">{cartCount}</span>}
          </div>
          <button className="bp bps" onClick={()=>document.getElementById("catalog")?.scrollIntoView({behavior:"smooth"})}>Shop</button>
        </div>
      </nav>

      {/* ── CART FLYOUT ── */}
      {showCart&&cart.length>0&&(
        <div style={{position:"fixed",top:showBanner?96:64,right:16,width:320,background:C.n,border:`1px solid ${C.gb}`,zIndex:250,padding:20,animation:"fadeUp 0.25s ease",borderRadius:2,maxHeight:"60vh",overflowY:"auto"}}>
          <div className="s" style={{fontSize:11,letterSpacing:1.5,textTransform:"uppercase",color:C.g,fontWeight:600,marginBottom:16}}>Your Cart ({cartCount})</div>
          {cart.map((item,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:`1px solid rgba(196,162,101,0.06)`}}>
              <div>
                <div className="s" style={{fontSize:13,color:C.cr,fontWeight:500}}>{item.name}</div>
                <div className="s" style={{fontSize:11,color:C.m}}>Qty: {item.qty}</div>
              </div>
              <div className="s" style={{fontSize:14,color:C.cr,fontWeight:600}}>€{item.price*item.qty}</div>
            </div>
          ))}
          <div style={{display:"flex",justifyContent:"space-between",marginTop:16,paddingTop:12,borderTop:`1px solid ${C.gb}`}}>
            <span className="s" style={{fontSize:13,color:C.cr,fontWeight:600}}>Total</span>
            <span className="s" style={{fontSize:16,color:C.g,fontWeight:700}}>€{cartTotal}</span>
          </div>
          <button className="bp" style={{width:"100%",marginTop:16,padding:"12px 0",fontSize:11}}>Checkout</button>
        </div>
      )}

      {/* ── HERO ── */}
      <section style={{position:"relative",minHeight:"100vh",display:"flex",alignItems:"center",overflow:"hidden",paddingTop:showBanner?32:0}}>
        <div className="hx"/><div className="mg"/>
        <div style={{position:"absolute",top:"14%",right:"10%",width:90,height:90,border:`1px solid ${C.gb}`,borderRadius:"50%",animation:"fl 7s ease-in-out infinite",opacity:0.4}}>
          <div style={{position:"absolute",inset:16,border:`1px solid ${C.gb}`,borderRadius:"50%"}}/>
        </div>

        <div style={{maxWidth:1200,margin:"0 auto",padding:"140px clamp(20px,5vw,60px) 80px",position:"relative",zIndex:2}}>
          <div style={{maxWidth:740}}>
            <Fade>
              <div className="s" style={{display:"inline-flex",alignItems:"center",gap:8,padding:"5px 14px",background:C.gnD,border:`1px solid rgba(92,185,122,0.2)`,marginBottom:24}}>
                <div style={{width:5,height:5,background:C.gn,borderRadius:"50%"}}/>
                <span style={{fontSize:11,color:C.gn,fontWeight:500}}>Free EU shipping on all orders</span>
              </div>
            </Fade>

            <Fade delay={0.06}>
              <div className="s" style={{fontSize:10.5,letterSpacing:3,textTransform:"uppercase",color:C.g,marginBottom:16,fontWeight:500}}>Research Grade · Lab Tested · Certificate of Analysis</div>
            </Fade>

            <Fade delay={0.12}>
              <h1 className="hero-t" style={{fontSize:"clamp(38px,5.5vw,62px)",fontWeight:400,lineHeight:1.1,color:C.cr,marginBottom:24}}>
                Precision Peptides.
                <br/>
                <span style={{fontStyle:"italic",color:C.g}}>Verified</span> Purity.
              </h1>
            </Fade>

            <Fade delay={0.18}>
              <p className="s" style={{fontSize:16,lineHeight:1.75,color:C.m,maxWidth:540,fontWeight:300,marginBottom:32}}>
                {totalItems} research compounds synthesized under GMP conditions. Every batch independently verified via HPLC and mass spectrometry. Full Certificate of Analysis included with every order.
              </p>
            </Fade>

            <Fade delay={0.24}>
              <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:44}}>
                <button className="bp" style={{padding:"15px 38px",fontSize:12}} onClick={()=>document.getElementById("catalog")?.scrollIntoView({behavior:"smooth"})}>Browse Catalog</button>
                <button className="bo" style={{padding:"15px 38px",fontSize:12}}>View Sample CoA</button>
              </div>
            </Fade>

            <Fade delay={0.3}>
              <div className="s" style={{display:"flex",gap:28,flexWrap:"wrap"}}>
                {[["≥99%","HPLC Verified"],["GMP","Certified Labs"],["CoA","Every Order"],[`${totalItems}`,"Compounds"]].map(([v,l],i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:17,fontWeight:700,color:C.g}}>{v}</span>
                    <span style={{fontSize:10.5,color:C.m,letterSpacing:0.6,textTransform:"uppercase"}}>{l}</span>
                  </div>
                ))}
              </div>
            </Fade>
          </div>
        </div>
      </section>

      <div className="dv"/>

      {/* ── TRUST BAR ── */}
      <section style={{padding:"56px clamp(20px,5vw,60px)",background:C.n}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16}}>
          {[
            {v:"≥99%",l:"Purity Standard",s:"HPLC verified every batch"},
            {v:"CoA",l:"Every Order",s:"HPLC + Mass Spec data"},
            {v:"GMP",l:"Manufacturing",s:"ISO 9001 certified facilities"},
            {v:`${totalItems}`,l:"Compounds",s:"Research grade catalog"},
          ].map((t,i)=>(
            <Fade key={i} delay={i*0.06}><div className="trust-card">
              <div style={{fontSize:30,fontWeight:600,color:C.cr,marginBottom:2,fontFamily:"'Cormorant Garamond',serif"}}>{t.v}</div>
              <div className="s" style={{fontSize:12,fontWeight:600,color:C.cr,letterSpacing:0.6,textTransform:"uppercase",marginBottom:2}}>{t.l}</div>
              <div className="s" style={{fontSize:11,color:C.m,fontWeight:300}}>{t.s}</div>
            </div></Fade>
          ))}
        </div>
      </section>

      <div className="dv"/>

      {/* ── CATALOG ── */}
      <section id="catalog" style={{padding:"72px clamp(20px,5vw,60px)"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <Fade>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:16,marginBottom:8}}>
              <div>
                <div className="s g" style={{fontSize:10.5,letterSpacing:3.5,textTransform:"uppercase",marginBottom:10,fontWeight:500}}>Product Catalog</div>
                <h2 style={{fontSize:"clamp(26px,3.5vw,40px)",color:C.cr,fontWeight:400}}>Research Peptides</h2>
              </div>
              <div className="s" style={{fontSize:11,color:C.m}}>All prices EUR · For research use only</div>
            </div>
          </Fade>

          {/* RUO Notice */}
          <div style={{margin:"12px 0 20px",padding:"10px 16px",background:"rgba(196,162,101,0.05)",border:`1px solid ${C.gb}`}}>
            <span className="s" style={{fontSize:10.5,color:C.g,fontWeight:600}}>⚠ RESEARCH USE ONLY</span>
            <span className="s" style={{fontSize:10.5,color:C.m,marginLeft:10}}>Products sold on this site are intended solely for in vitro research and laboratory use. Not for human consumption, clinical, veterinary, or cosmetic applications.</span>
          </div>

          {/* Search */}
          <div style={{position:"relative",marginBottom:20}}>
            <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:14,color:C.m}}>⌕</span>
            <input type="text" placeholder="Search compounds..." className="search-input" value={search} onChange={e=>{setSearch(e.target.value);if(e.target.value)setFilter("All")}}/>
          </div>

          {/* Category filter pills */}
          {!search&&<div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:20}}>
            {allCats.map(c=>(
              <button key={c} className="s" onClick={()=>{setFilter(c);setOpenCat(0)}} style={{
                fontSize:11,padding:"6px 14px",background:filter===c?C.gd:"transparent",
                border:`1px solid ${filter===c?C.gb:"transparent"}`,color:filter===c?C.g:C.m,
                cursor:"pointer",transition:"all 0.2s",borderRadius:1
              }}>{c==="All"?`All (${totalItems})`:c}</button>
            ))}
          </div>}

          {/* Accordion */}
          <div style={{display:"flex",flexDirection:"column",gap:3}}>
            {searched.map((section,ci)=>(
              <div key={ci}>
                <button className={`catbtn ${openCat===ci?"active":""}`} onClick={()=>setOpenCat(openCat===ci?-1:ci)}>
                  <span>{section.cat}<span style={{opacity:0.35,marginLeft:8,fontSize:12}}>({section.items.length})</span></span>
                  <span style={{fontSize:16,transition:"transform 0.3s",transform:openCat===ci?"rotate(45deg)":"rotate(0)",color:openCat===ci?C.g:C.m}}>+</span>
                </button>

                {openCat===ci&&(
                  <div style={{animation:"fadeUp 0.3s ease",background:C.cd,border:`1px solid ${C.gb}`,borderTop:"none"}}>
                    {/* Header */}
                    <div className="prow" style={{padding:"8px 24px",cursor:"default",borderBottom:`1px solid ${C.gb}`}}>
                      <span className="s" style={{fontSize:9.5,letterSpacing:1.2,textTransform:"uppercase",color:C.g,fontWeight:600}}>Compound</span>
                      <span className="s hide-m" style={{fontSize:9.5,letterSpacing:1.2,textTransform:"uppercase",color:C.g,fontWeight:600}}>Specification</span>
                      <span className="s" style={{fontSize:9.5,letterSpacing:1.2,textTransform:"uppercase",color:C.g,fontWeight:600}}>Tags</span>
                      <span className="s" style={{fontSize:9.5,letterSpacing:1.2,textTransform:"uppercase",color:C.g,fontWeight:600,textAlign:"right"}}>Price</span>
                    </div>

                    {section.items.map((p,pi)=>(
                      <div key={pi} className="prow">
                        <div>
                          <div style={{fontSize:16,color:C.cr,fontWeight:500,marginBottom:3}}>{p.name}</div>
                          <div className="s" style={{fontSize:11,color:C.m,lineHeight:1.55,maxWidth:360}}>{p.desc}</div>
                        </div>
                        <div className="s hide-m" style={{fontSize:12,color:C.t,lineHeight:1.4}}>{p.spec}</div>
                        <div>
                          {p.tags.map((tag,ti)=>(
                            <span key={ti} className="badge" style={{background:"rgba(196,162,101,0.06)",color:C.m,border:`1px solid rgba(196,162,101,0.1)`}}>{tag}</span>
                          ))}
                        </div>
                        <div style={{textAlign:"right",display:"flex",alignItems:"center",justifyContent:"flex-end",gap:10}}>
                          <span className="s" style={{fontSize:17,fontWeight:700,color:C.cr}}>€{p.price}</span>
                          <button className="bp bps" onClick={()=>addToCart(p)}>Add</button>
                        </div>
                      </div>
                    ))}

                    <div style={{padding:"10px 24px",background:"rgba(196,162,101,0.04)",display:"flex",alignItems:"center",gap:6}}>
                      <span className="s" style={{fontSize:10.5,color:C.g}}>◎</span>
                      <span className="s" style={{fontSize:10.5,color:C.m}}>Certificate of Analysis (HPLC + Mass Spectrometry) included with every compound</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="dv"/>

      {/* ── SCIENCE ── */}
      <section id="science" style={{padding:"72px clamp(20px,5vw,60px)",background:C.n}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <Fade>
            <div className="s g" style={{fontSize:10.5,letterSpacing:3.5,textTransform:"uppercase",marginBottom:10,fontWeight:500}}>Scientific Foundation</div>
            <h2 style={{fontSize:"clamp(26px,3.5vw,40px)",color:C.cr,fontWeight:400,marginBottom:6}}>Backed by Published Literature</h2>
            <div style={{width:48,height:1,background:`linear-gradient(90deg,${C.g},transparent)`,marginBottom:16}}/>
            <p className="s" style={{fontSize:14,lineHeight:1.75,color:C.m,maxWidth:580,fontWeight:300,marginBottom:48}}>
              Each compound is selected based on published peer reviewed research. We provide reference citations alongside product listings so researchers can evaluate the supporting evidence independently.
            </p>
          </Fade>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16}}>
            {[
              {j:"Nature Aging",y:"2024",t:"Telomerase activation via synthetic tetrapeptides in human fibroblast models",c:"148"},
              {j:"Cell Reports",y:"2024",t:"Cytoprotective signaling of BPC 157 in murine tissue repair pathways",c:"97"},
              {j:"The Lancet Longevity",y:"2023",t:"Copper peptide mediated extracellular matrix remodeling and collagen biosynthesis",c:"213"},
            ].map((p,i)=>(
              <Fade key={i} delay={i*0.08}>
                <div style={{padding:24,background:C.cd,border:`1px solid rgba(196,162,101,0.06)`,transition:"border-color 0.3s",height:"100%"}} onMouseEnter={e=>e.currentTarget.style.borderColor=C.gb} onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(196,162,101,0.06)"}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                    <span className="s g" style={{fontSize:10,letterSpacing:1,textTransform:"uppercase",fontWeight:600}}>{p.j}</span>
                    <span className="s" style={{fontSize:11,color:C.m}}>{p.y}</span>
                  </div>
                  <h3 style={{fontSize:15,color:C.cr,lineHeight:1.5,fontWeight:400,marginBottom:14}}>{p.t}</h3>
                  <div className="s" style={{fontSize:11,color:C.m}}>{p.c} citations</div>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      <div className="dv"/>

      {/* ── QC ── */}
      <section id="quality" style={{padding:"72px clamp(20px,5vw,60px)"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <Fade><div style={{textAlign:"center",marginBottom:48}}>
            <div className="s g" style={{fontSize:10.5,letterSpacing:3.5,textTransform:"uppercase",marginBottom:10,fontWeight:500}}>Quality Assurance</div>
            <h2 style={{fontSize:"clamp(26px,3.5vw,40px)",color:C.cr,fontWeight:400,marginBottom:6}}>Four Stage Verification</h2>
            <div style={{width:48,height:1,background:`linear-gradient(90deg,transparent,${C.g},transparent)`,margin:"0 auto 16px"}}/>
            <p className="s" style={{fontSize:14,color:C.m,maxWidth:480,margin:"0 auto",fontWeight:300,lineHeight:1.7}}>Every compound undergoes synthesis, purification, analysis, and documentation before release.</p>
          </div></Fade>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:14}}>
            {[
              {n:"01",t:"SPPS Synthesis",d:"Solid phase peptide synthesis using Fmoc protected amino acids under GMP controlled conditions."},
              {n:"02",t:"HPLC Purification",d:"Reverse phase HPLC purification targeting ≥99% purity thresholds for every production batch."},
              {n:"03",t:"Analytical Verification",d:"Independent ESI MS and analytical HPLC confirming molecular weight, sequence, and purity."},
              {n:"04",t:"CoA Documentation",d:"Certificate of Analysis with chromatogram, mass spectrum, appearance, solubility, and storage data."},
            ].map((st,i)=>(
              <Fade key={i} delay={i*0.07}><div style={{padding:28,background:C.cd,border:`1px solid rgba(196,162,101,0.05)`,position:"relative",overflow:"hidden"}}>
                <div style={{fontSize:44,fontWeight:600,color:C.gd,position:"absolute",top:6,right:10,lineHeight:1}}>{st.n}</div>
                <div className="s g" style={{fontSize:12,fontWeight:600,marginBottom:8,position:"relative"}}>{st.t}</div>
                <p className="s" style={{fontSize:12,lineHeight:1.6,color:C.m,fontWeight:300,position:"relative"}}>{st.d}</p>
              </div></Fade>
            ))}
          </div>
        </div>
      </section>

      <div className="dv"/>

      {/* ── WHY AEVIVO ── */}
      <section style={{padding:"72px clamp(20px,5vw,60px)",background:C.n}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <Fade><div style={{textAlign:"center",marginBottom:48}}>
            <div className="s g" style={{fontSize:10.5,letterSpacing:3.5,textTransform:"uppercase",marginBottom:10,fontWeight:500}}>Why Aevivo</div>
            <h2 style={{fontSize:"clamp(26px,3.5vw,40px)",color:C.cr,fontWeight:400}}>The Aevivo Standard</h2>
          </div></Fade>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:16}}>
            {[
              {t:"Third Party Verified",d:"Every batch tested independently. HPLC and mass spectrometry data included with every shipment."},
              {t:"Transparent Documentation",d:"Full CoA with raw chromatograms and spectra. No vague purity claims. Verify our standards yourself."},
              {t:"GMP Manufacturing",d:"ISO 9001 certified facilities ensure batch to batch consistency across our entire compound catalog."},
              {t:"EU Based Shipping",d:"Temperature controlled packaging with tracking. Orders processed within 48 hours of placement."},
              {t:"Research Support",d:"Published literature references for every compound. Reconstitution and storage guidance available."},
              {t:"Secure Packaging",d:"Lyophilized products sealed under inert atmosphere with desiccant. Argon sealed vials for stability."},
            ].map((x,i)=>(
              <Fade key={i} delay={i*0.05}><div style={{padding:28,background:C.cd,border:`1px solid rgba(196,162,101,0.05)`,transition:"border-color 0.3s"}} onMouseEnter={e=>e.currentTarget.style.borderColor=C.gb} onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(196,162,101,0.05)"}>
                <h3 className="s" style={{fontSize:13,color:C.cr,marginBottom:8,fontWeight:600,letterSpacing:0.3}}>{x.t}</h3>
                <p className="s" style={{fontSize:12.5,lineHeight:1.65,color:C.m,fontWeight:300}}>{x.d}</p>
              </div></Fade>
            ))}
          </div>
        </div>
      </section>

      <div className="dv"/>

      {/* ── FAQ ── */}
      <section id="faq" style={{padding:"72px clamp(20px,5vw,60px)"}}>
        <div style={{maxWidth:780,margin:"0 auto"}}>
          <Fade><div style={{textAlign:"center",marginBottom:40}}>
            <div className="s g" style={{fontSize:10.5,letterSpacing:3.5,textTransform:"uppercase",marginBottom:10,fontWeight:500}}>Support</div>
            <h2 style={{fontSize:"clamp(26px,3vw,36px)",color:C.cr,fontWeight:400}}>Frequently Asked</h2>
          </div></Fade>
          {[
            {q:"What does 'for research use only' mean?",a:"All products sold by Aevivo are intended strictly for in vitro laboratory research and educational purposes. They are not intended for human or animal consumption, clinical use, food additives, cosmetics, or any therapeutic application. Purchasers assume full responsibility for compliance with all applicable laws and regulations in their jurisdiction."},
            {q:"Do you provide Certificates of Analysis?",a:"Yes. Every product ships with a Certificate of Analysis that includes HPLC purity chromatogram, mass spectrometry data confirming molecular weight and sequence identity, physical appearance, recommended storage conditions, and batch number for traceability."},
            {q:"What purity standards do you maintain?",a:"All compounds are synthesized to a minimum of 99% purity as verified by analytical HPLC. Many exceed 99.5%. We publish the exact verified purity for every product."},
            {q:"How are products shipped?",a:"All lyophilized compounds ship in sealed vials with desiccant under inert atmosphere. We use temperature controlled packaging during warmer periods. EU shipping with full tracking on every order."},
            {q:"Do you offer wholesale pricing?",a:"Yes. We offer volume discounts for research institutions, laboratories, and wholesale partners. Contact our team for custom quotes on bulk and recurring orders."},
            {q:"Can I return or exchange products?",a:"Due to the nature of research compounds and quality control requirements, all sales are final. If you receive a damaged or incorrect product, contact us within 48 hours of delivery for resolution."},
          ].map((f,i)=>(
            <Fade key={i} delay={i*0.04}><div style={{padding:"20px 0",borderBottom:`1px solid rgba(196,162,101,0.06)`}}>
              <h3 className="s" style={{fontSize:13,color:C.cr,fontWeight:600,marginBottom:8}}>{f.q}</h3>
              <p className="s" style={{fontSize:12.5,lineHeight:1.7,color:C.m,fontWeight:300}}>{f.a}</p>
            </div></Fade>
          ))}
        </div>
      </section>

      <div className="dv"/>

      {/* ── EMAIL ── */}
      <section style={{padding:"72px clamp(20px,5vw,60px)",background:C.n,textAlign:"center"}}>
        <div style={{maxWidth:500,margin:"0 auto"}}>
          <Fade>
            <div className="s g" style={{fontSize:10.5,letterSpacing:3.5,textTransform:"uppercase",marginBottom:12,fontWeight:500}}>Stay Updated</div>
            <h2 style={{fontSize:"clamp(24px,3vw,32px)",color:C.cr,fontWeight:400,marginBottom:10}}>New Compounds & Research Updates</h2>
            <p className="s" style={{fontSize:13,color:C.m,marginBottom:28,fontWeight:300,lineHeight:1.7}}>New product announcements, published research references, and early access to limited release compounds.</p>
            <div style={{display:"flex",gap:8}}>
              <input type="email" placeholder="Your email address" className="email-input"/>
              <button className="bp">Subscribe</button>
            </div>
            <div className="s" style={{fontSize:10,color:C.m,marginTop:10}}>No spam. Unsubscribe anytime.</div>
          </Fade>
        </div>
      </section>

      <div className="dv"/>

      {/* ── FOOTER ── */}
      <footer style={{padding:"48px clamp(20px,5vw,60px) 72px",background:C.bg}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:32,marginBottom:36}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                <div style={{width:24,height:24,border:`1px solid ${C.g}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:C.g,fontWeight:700}}>A</div>
                <span className="s" style={{fontSize:11,letterSpacing:2.5,textTransform:"uppercase",color:C.cr,fontWeight:600}}>Aevivo</span>
              </div>
              <p className="s" style={{fontSize:11,color:C.m,lineHeight:1.7,fontWeight:300}}>Research grade peptides. GMP synthesis. Full analytical documentation.</p>
            </div>
            {[
              {h:"Catalog",l:["All Compounds","Recovery & Tissue","Longevity & Cellular","GH Secretagogues","Cognitive & Neuro","Immune & Bioregulator","Metabolic & Incretin"]},
              {h:"Resources",l:["CoA Library","Research References","Reconstitution Guide","Storage Protocols","FAQ"]},
              {h:"Company",l:["About Aevivo","Wholesale Inquiry","Contact","Terms of Service","Privacy Policy"]},
            ].map((col,i)=>(
              <div key={i}>
                <div className="s" style={{fontSize:9.5,letterSpacing:2,textTransform:"uppercase",color:C.g,marginBottom:12,fontWeight:600}}>{col.h}</div>
                {col.l.map(l=><div key={l} className="s" style={{fontSize:11.5,color:C.m,marginBottom:8,cursor:"pointer",fontWeight:300}}>{l}</div>)}
              </div>
            ))}
          </div>

          <div className="dv" style={{marginBottom:18}}/>

          <div className="s" style={{fontSize:9.5,color:C.m,lineHeight:1.8,fontWeight:300,marginBottom:16,maxWidth:960}}>
            <span style={{color:C.g,fontWeight:600}}>Legal Disclaimer: </span>
            All products sold by Aevivo are intended exclusively for laboratory research use only (RUO). These products are not drugs, dietary supplements, food additives, or cosmetics. They are not intended for human or animal consumption, clinical, diagnostic, therapeutic, or veterinary use. No products have been approved, evaluated, or reviewed by the FDA, EMA, or any regulatory body. No statements on this website constitute medical claims or imply suitability for any non research purpose. By purchasing from Aevivo, the buyer represents and warrants that they are a qualified researcher or institution and agrees to use all products exclusively for lawful in vitro research purposes. Aevivo assumes no liability for any misuse, direct or consequential damages arising from product use outside of labeled research applications. All sales are final. Products may not be resold for human consumption under any circumstances.
          </div>

          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
            <span className="s" style={{fontSize:10.5,color:C.m,fontWeight:300}}>© 2026 Aevivo. All rights reserved.</span>
            <span className="s" style={{fontSize:10.5,color:C.m,fontWeight:300}}>All products labeled for research use only. Not for human consumption.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
