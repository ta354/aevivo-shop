"use client";
import { useState, useEffect, useRef } from "react";

const C = {
  bg:"#F5F5F2", white:"#FFFFFF", navy:"#0F1B3D", char:"#1A2744", gold:"#D6C5A4",
  copper:"#A06A4A", copperL:"#C4906E", cream:"#F0EDE6", border:"#E8E4DD",
  text:"#3A3F4B", muted:"#8B90A0", light:"#EEEEE9", greenD:"#2D7A5A", greenBg:"#EDF5F0",
};

function useV(t=0.08){const r=useRef(null);const[v,s]=useState(false);useEffect(()=>{const e=r.current;if(!e)return;const o=new IntersectionObserver(([x])=>{if(x.isIntersecting){s(true);o.disconnect()}},{threshold:t});o.observe(e);return()=>o.disconnect()},[t]);return[r,v]}
function F({children,d=0,s={}}){const[r,v]=useV();return<div ref={r} style={{opacity:v?1:0,transform:v?"translateY(0)":"translateY(20px)",transition:`all 0.6s ease ${d}s`,...s}}>{children}</div>}

const catalog=[
  {cat:"Recovery & Tissue Research",id:"recovery",items:[
    {n:"BPC 157",sp:"5 mg/ml · 3 ml pen",pr:290,pu:"99.7%",ds:"Pentadecapeptide investigated for cytoprotective signaling and angiogenic mechanisms in tissue models.",tg:["Cytoprotective","Angiogenic"]},
    {n:"BPC Spray",sp:"5 mg/ml · 10 ml spray",pr:288,pu:"99.6%",ds:"Oral delivery formulation of BPC 157 investigated for mucosal absorption and localized tissue signaling.",tg:["Oral Delivery","Mucosal"]},
    {n:"TB4 (Thymosin Beta 4)",sp:"10 mg/ml · 3 ml pen",pr:312,pu:"99.5%",ds:"43 amino acid peptide researched for actin sequestration, cell migration, and angiogenesis pathways.",tg:["Actin Binding","Migration"]},
    {n:"TB 500",sp:"5 mg/ml · 3 ml pen",pr:290,pu:"99.4%",ds:"Active fragment of thymosin beta 4 studied for tissue remodeling and inflammatory modulation in vitro.",tg:["Remodeling","In Vitro"]},
  ]},
  {cat:"Longevity & Cellular Research",id:"longevity",items:[
    {n:"Epitalon",sp:"10 mg/ml · 3 ml pen",pr:290,pu:"99.5%",ds:"Synthetic tetrapeptide (Ala-Glu-Asp-Gly) studied for telomerase activation and pineal gland regulation.",tg:["Telomerase","Tetrapeptide"]},
    {n:"Humanin",sp:"2.5 mg/ml · 3 ml pen",pr:240,pu:"99.3%",ds:"Mitochondria derived microprotein investigated for cytoprotection and cellular stress response pathways.",tg:["Mitochondrial","Microprotein"]},
    {n:"MOTS c",sp:"5 mg/ml · 3 ml pen",pr:290,pu:"99.4%",ds:"Mitochondrial open reading frame peptide researched for AMPK activation and metabolic homeostasis.",tg:["AMPK","Metabolic"]},
    {n:"NAD+ Spray",sp:"300 mg/ml · 10 ml spray",pr:288,pu:"99.5%",ds:"Nicotinamide adenine dinucleotide spray formulation studied for sirtuin pathway activation.",tg:["NAD+","Spray"]},
    {n:"NAD+ 300",sp:"100 mg/ml · 3 ml pen",pr:240,pu:"99.5%",ds:"Essential coenzyme investigated for cellular energy metabolism and DNA repair mechanisms.",tg:["Coenzyme","NAD+"]},
    {n:"NAD+ 600",sp:"200 mg/ml · 3 ml pen",pr:432,pu:"99.5%",ds:"Higher concentration NAD+ formulation for extended research protocols requiring elevated dosing.",tg:["High Concentration","NAD+"]},
    {n:"SS 31 (Elamipretide)",sp:"10 mg/ml · 3 ml pen",pr:240,pu:"99.3%",ds:"Mitochondria targeted tetrapeptide studied for cardiolipin stabilization and bioenergetic optimization.",tg:["Cardiolipin","Bioenergetics"]},
  ]},
  {cat:"GH Secretagogues",id:"gh",items:[
    {n:"CJC 1295 (No DAC)",sp:"10 mg/ml · 3 ml pen",pr:288,pu:"99.4%",ds:"Modified GHRH(1-29) analog without drug affinity complex. Studied for pulsatile GH release patterns.",tg:["GHRH Analog","Pulsatile"]},
    {n:"Follistatin 344",sp:"1 mg/ml · 3 ml pen",pr:240,pu:"99.2%",ds:"Activin binding glycoprotein isoform investigated for myostatin modulation in skeletal muscle models.",tg:["Myostatin","Glycoprotein"]},
    {n:"IGF 1 LR3",sp:"1 mg/ml · 1 ml pen",pr:288,pu:"99.2%",ds:"Long arginine IGF 1 variant with extended half life. Researched for receptor binding affinity.",tg:["IGF Pathway","Extended T½"]},
    {n:"Ipamorelin",sp:"5 mg/ml · 3 ml pen",pr:216,pu:"99.6%",ds:"Selective GH secretagogue with minimal impact on cortisol and prolactin in preclinical models.",tg:["Selective","Secretagogue"]},
    {n:"GHRP 6",sp:"5 mg/ml · 3 ml pen",pr:290,pu:"99.4%",ds:"Hexapeptide growth hormone releasing peptide studied for GH axis stimulation and ghrelin receptor activity.",tg:["Hexapeptide","Ghrelin"]},
    {n:"SLU PP 332",sp:"0.5 mg/ml · 3 ml pen",pr:290,pu:"99.1%",ds:"ERRα/γ agonist compound investigated for exercise mimetic metabolic signaling in preclinical research.",tg:["ERR Agonist","Preclinical"]},
  ]},
  {cat:"Cognitive & Neuroendocrine Research",id:"cognitive",items:[
    {n:"AC Selank NH2",sp:"5 mg/ml · 3 ml pen",pr:240,pu:"99.4%",ds:"Acetylated tuftsin analog peptide studied for GABAergic modulation and anxiolytic pathway research.",tg:["Tuftsin Analog","GABAergic"]},
    {n:"AC Semax NH2",sp:"5 mg/ml · 3 ml pen",pr:240,pu:"99.4%",ds:"Acetylated ACTH(4-10) analog researched for BDNF expression and neurotrophic signaling.",tg:["ACTH Analog","BDNF"]},
    {n:"Delta Sleep (DSIP)",sp:"10 mg/ml · 3 ml pen",pr:240,pu:"99.3%",ds:"Delta sleep inducing nonapeptide investigated for neuroendocrine regulation and corticotropic modulation.",tg:["Nonapeptide","Neuroendocrine"]},
    {n:"PHDP5 Spray",sp:"10 mg/ml · 10 ml spray",pr:360,pu:"99.3%",ds:"Phosphodiesterase modulating peptide in intranasal formulation for neuroprotective pathway research.",tg:["Intranasal","PDE"]},
  ]},
  {cat:"Immune & Bioregulator Research",id:"immune",items:[
    {n:"Bronchogen",sp:"10 mg/ml · 3 ml pen",pr:240,pu:"99.4%",ds:"Synthetic tripeptide bioregulator studied for respiratory epithelial signaling and bronchial tissue models.",tg:["Bioregulator","Epithelial"]},
    {n:"GcMAF",sp:"1800 mcg / 3 ml pen",pr:631,pu:"99.3%",ds:"Gc protein derived macrophage activating factor investigated for macrophage activation pathway research.",tg:["Macrophage","Gc Protein"]},
    {n:"NK Peptide",sp:"5 mg/ml · 3 ml pen",pr:288,pu:"99.4%",ds:"Natural killer cell modulating peptide studied for innate immune surveillance signaling pathways.",tg:["NK Cell","Innate"]},
    {n:"Thymalin",sp:"10 mg/ml · 3 ml pen",pr:314,pu:"99.4%",ds:"Thymic peptide extract studied for immune reconstitution and T lymphocyte maturation in aging models.",tg:["Thymic","T Cell"]},
    {n:"Thymogen",sp:"10 mg/ml · 3 ml pen",pr:288,pu:"99.3%",ds:"Synthetic dipeptide (Glu-Trp) bioregulator investigated for thymic function and immune signaling.",tg:["Dipeptide","Thymic"]},
    {n:"Thymosin Alpha 1",sp:"10 mg/ml · 3 ml pen",pr:336,pu:"99.6%",ds:"28 amino acid thymic peptide with extensive literature on immune modulation and T cell maturation.",tg:["28 AA","Immune"]},
  ]},
  {cat:"Metabolic & Incretin Research",id:"metabolic",items:[
    {n:"Adipotide",sp:"10 mg/ml · 3 ml pen",pr:300,pu:"99.2%",ds:"Prohibitin targeting peptidomimetic studied for adipose vasculature signaling in preclinical models.",tg:["Peptidomimetic","Preclinical"]},
    {n:"AOD 9604",sp:"10 mg/ml · 3 ml pen",pr:240,pu:"99.3%",ds:"Modified C terminal fragment of hGH (176-191) investigated for lipolytic signaling without somatotropic effects.",tg:["hGH Fragment","Lipolytic"]},
    {n:"5 Amino 1MQ",sp:"33 mg/ml · 3 ml pen",pr:458,pu:"99.3%",ds:"NNMT inhibitor compound researched for nicotinamide metabolism and adipocyte energy expenditure.",tg:["NNMT","Metabolic"]},
    {n:"Retatrutide",sp:"10 mg/ml · 3 ml pen",pr:312,pu:"99.2%",ds:"Triple agonist (GLP 1/GIP/Glucagon). Third generation incretin under active clinical investigation.",tg:["Triple Agonist","Phase II"]},
    {n:"Semaglutide",sp:"5 mg / 0.88 ml pen",pr:326,pu:"99.5%",ds:"GLP 1 receptor agonist with extensive published literature on glycemic regulation and metabolic signaling.",tg:["GLP 1","Published"]},
    {n:"Tesamorelin",sp:"10 mg/ml · 3 ml pen",pr:240,pu:"99.5%",ds:"Synthetic GHRH analog. FDA studied compound for growth hormone axis stimulation.",tg:["GHRH Analog","FDA Studied"]},
    {n:"Tirzepatide",sp:"10 mg/ml · 3 ml pen",pr:514,pu:"99.4%",ds:"Dual GIP/GLP 1 receptor agonist researched for incretin pathway modulation and metabolic outcomes.",tg:["Dual Agonist","GIP/GLP 1"]},
  ]},
  {cat:"Reproductive & Melanocortin Research",id:"repro",items:[
    {n:"Kisspeptin 10",sp:"5 mg/ml · 3 ml pen",pr:216,pu:"99.4%",ds:"Decapeptide studied for GnRH neuron activation and hypothalamic pituitary gonadal axis signaling.",tg:["GnRH","HPG Axis"]},
    {n:"Melanotan II",sp:"10 mg/ml · 3 ml pen",pr:240,pu:"99.3%",ds:"Synthetic melanocortin receptor agonist studied for MC1R/MC4R binding and melanogenesis pathways.",tg:["MC1R/MC4R","Melanocortin"]},
    {n:"Oxytocin Spray",sp:"100 IU / 10 ml spray",pr:192,pu:"99.4%",ds:"Nonapeptide neurohormone in intranasal formulation researched for central oxytocin receptor signaling.",tg:["Nonapeptide","Intranasal"]},
    {n:"PT 141 (Bremelanotide)",sp:"5 mg/ml · 3 ml pen",pr:247,pu:"99.4%",ds:"Melanocortin receptor agonist studied for MC3R/MC4R activation and central nervous system signaling.",tg:["MC3R/MC4R","CNS"]},
  ]},
  {cat:"Cardiovascular Research",id:"cardio",items:[
    {n:"Cardiogen",sp:"10 mg/ml · 3 ml pen",pr:290,pu:"99.4%",ds:"Synthetic tripeptide bioregulator investigated for cardiomyocyte signaling and myocardial tissue models.",tg:["Bioregulator","Cardiomyocyte"]},
    {n:"VIP",sp:"5 mg/ml · 2 ml pen",pr:290,pu:"99.3%",ds:"28 amino acid neuropeptide studied for vasodilation, smooth muscle relaxation, and VPAC receptor binding.",tg:["Neuropeptide","VPAC"]},
  ]},
  {cat:"Specialized Compounds",id:"special",items:[
    {n:"AC KPV NH2",sp:"5 mg/ml · 3 ml pen",pr:240,pu:"99.4%",ds:"Alpha MSH derived tripeptide studied for NF-κB modulation and anti inflammatory signaling cascades.",tg:["α-MSH","NF-κB"]},
    {n:"Melittin",sp:"5 mg/ml · 3 ml pen",pr:240,pu:"99.3%",ds:"26 amino acid bee venom peptide investigated for phospholipase activity and membrane disruption.",tg:["Bee Venom","Phospholipase"]},
    {n:"Prostamax",sp:"10 mg/ml · 3 ml pen",pr:240,pu:"99.3%",ds:"Synthetic bioregulator peptide studied for prostatic tissue signaling and genitourinary pathway research.",tg:["Bioregulator","Genitourinary"]},
    {n:"GHK Cu",sp:"10 mg/ml · 3 ml pen",pr:252,pu:"99.4%",ds:"Copper binding tripeptide researched for collagen III synthesis, MMP modulation, and ECM remodeling.",tg:["Copper Peptide","Collagen III"]},
    {n:"Teriparatide",sp:"0.2 mg/ml · 3 ml pen",pr:192,pu:"99.3%",ds:"Recombinant PTH(1-34) fragment studied for osteoblast differentiation and bone mineral density pathways.",tg:["PTH Fragment","Osteoblast"]},
  ]},
  {cat:"Research Combinations",id:"combos",items:[
    {n:"SS 31 + Cardiogen",sp:"3 ml pen",pr:410,pu:"99.3%",ds:"Mitochondrial + cardiac bioregulator peptides for synergistic cardiovascular signaling research.",tg:["Mitochondrial","Cardiovascular"]},
    {n:"VIP + MOTS c",sp:"3 ml pen",pr:362,pu:"99.3%",ds:"Neuropeptide and mitochondrial peptide combination for metabolic and autonomic signaling research.",tg:["Dual Pathway","Metabolic"]},
    {n:"Ipamorelin + CJC 1295",sp:"5 mg/ml · 3 ml pen",pr:362,pu:"99.5%",ds:"Combined GH secretagogue blend researched for synergistic growth hormone pulse amplification.",tg:["Synergistic","GH Axis"]},
    {n:"AC Selank + Delta Sleep",sp:"5 mg/ml · 3 ml pen",pr:338,pu:"99.4%",ds:"GABAergic and neuroendocrine peptide combination investigated for compound anxiolytic signaling.",tg:["GABAergic","Neuroendocrine"]},
    {n:"Retatrutide + Follistatin",sp:"3 ml pen",pr:458,pu:"99.2%",ds:"Triple incretin agonist with activin binding protein for combined metabolic and myostatin pathways.",tg:["Triple Agonist","Myostatin"]},
    {n:"AC Selank + AC Semax Spray",sp:"10 ml dual spray",pr:362,pu:"99.4%",ds:"Dual nootropic peptide spray combining tuftsin and ACTH analog compounds for neurotrophic research.",tg:["Dual Nootropic","Spray"]},
    {n:"Oxytocin + PT 141 Spray",sp:"10 ml dual spray",pr:362,pu:"99.3%",ds:"Dual melanocortin and oxytocin receptor agonist spray for combined neuropeptide signaling research.",tg:["Dual Receptor","Neuropeptide"]},
    {n:"TB 500 + BPC 157",sp:"5 mg/ml · 3 ml pen",pr:347,pu:"99.5%",ds:"Combined thymosin and body protection compound blend studied for synergistic tissue repair signaling.",tg:["Synergistic","Dual Peptide"]},
  ]},
];

const totalItems=catalog.reduce((a,c)=>a+c.items.length,0);

export default function Aevivo(){
  const[openCat,setOpenCat]=useState(0);
  const[cart,setCart]=useState([]);
  const[showCart,setShowCart]=useState(false);
  const[search,setSearch]=useState("");
  const[faqOpen,setFaqOpen]=useState(-1);

  const searched=search.trim()?catalog.map(c=>({...c,items:c.items.filter(i=>i.n.toLowerCase().includes(search.toLowerCase()))})).filter(c=>c.items.length>0):catalog;
  const addToCart=(item)=>{setCart(p=>{const e=p.find(x=>x.n===item.n);if(e)return p.map(x=>x.n===item.n?{...x,qty:x.qty+1}:x);return[...p,{...item,qty:1}]});setShowCart(true);setTimeout(()=>setShowCart(false),2500)};
  const cartCount=cart.reduce((a,i)=>a+i.qty,0);
  const cartTotal=cart.reduce((a,i)=>a+i.pr*i.qty,0);

  return(
    <div style={{fontFamily:"'Cormorant Garamond',Georgia,serif",background:C.bg,color:C.text,minHeight:"100vh",overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}html{scroll-behavior:smooth}
        .s{font-family:'DM Sans',sans-serif}.dv{height:1px;background:${C.border}}
        ::selection{background:rgba(160,106,74,0.2)}
        a{color:${C.copper};text-decoration:none}

        .ruo-bar{position:fixed;top:0;left:0;right:0;z-index:300;padding:7px 16px;background:${C.navy};display:flex;align-items:center;justify-content:center;gap:8px}

        .nb{position:fixed;top:28px;left:0;right:0;z-index:200;backdrop-filter:blur(24px) saturate(1.4);background:rgba(245,245,242,0.92);border-bottom:1px solid ${C.border}}

        .bp{font-family:'DM Sans',sans-serif;font-weight:600;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;padding:11px 28px;background:${C.navy};color:${C.gold};border:none;cursor:pointer;transition:all 0.3s}
        .bp:hover{background:${C.char}}
        .bps{padding:7px 16px;font-size:10px}
        .bo{font-family:'DM Sans',sans-serif;font-weight:500;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;padding:11px 28px;background:transparent;color:${C.navy};border:1px solid ${C.border};cursor:pointer;transition:all 0.3s}
        .bo:hover{border-color:${C.copper};color:${C.copper}}

        .catbtn{font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;padding:16px 24px;background:${C.white};border:1px solid ${C.border};color:${C.muted};cursor:pointer;transition:all 0.25s;text-align:left;width:100%;display:flex;justify-content:space-between;align-items:center;margin-bottom:2px}
        .catbtn:hover{color:${C.text};border-color:${C.copper}}
        .catbtn.act{color:${C.copper};border-color:${C.copper};background:${C.cream}}

        .prow{display:grid;grid-template-columns:2.2fr 1.2fr 0.7fr 1fr;align-items:center;padding:16px 24px;border-bottom:1px solid ${C.light};transition:background 0.2s;cursor:default}
        .prow:hover{background:${C.cream}}

        .badge{display:inline-block;padding:2px 8px;font-family:'DM Sans',sans-serif;font-size:9px;font-weight:500;letter-spacing:0.4px;background:${C.cream};color:${C.copper};border:1px solid ${C.border};margin:0 4px 4px 0}

        .search-input{font-family:'DM Sans',sans-serif;font-size:13px;padding:11px 16px 11px 36px;background:${C.white};border:1px solid ${C.border};color:${C.navy};outline:none;width:100%;transition:border 0.3s}
        .search-input::placeholder{color:${C.muted}}
        .search-input:focus{border-color:${C.copper}}

        .email-input{font-family:'DM Sans',sans-serif;font-size:13px;padding:12px 16px;background:${C.white};border:1px solid ${C.border};color:${C.navy};outline:none;flex:1}
        .email-input::placeholder{color:${C.muted}}
        .email-input:focus{border-color:${C.copper}}

        .cart-dot{position:absolute;top:-4px;right:-6px;width:16px;height:16px;background:${C.copper};border-radius:50%;font-size:9px;font-weight:700;color:${C.white};display:flex;align-items:center;justify-content:center}

        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}

        @media(max-width:768px){
          .prow{grid-template-columns:1fr 1fr;gap:6px;padding:14px 16px}
          .hide-m{display:none!important}
          .hero-t{font-size:36px!important}
          .nav-lk{display:none!important}
        }
      `}</style>

      {/* ── RUO BAR ── */}
      <div className="ruo-bar">
        <span className="s" style={{fontSize:10,color:C.gold,fontWeight:600,letterSpacing:2}}>FOR RESEARCH USE ONLY</span>
        <span style={{color:"rgba(214,197,164,0.3)"}}>|</span>
        <span className="s" style={{fontSize:10,color:C.muted,letterSpacing:0.3}}>Not for human consumption. Not evaluated by any regulatory body.</span>
      </div>

      {/* ── NAV ── */}
      <nav className="nb" style={{padding:"0 clamp(16px,4vw,48px)",height:60,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <a href="#" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none"}}>
          <div style={{width:28,height:28,border:`1px solid ${C.navy}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:C.navy,fontWeight:700}}>A</div>
          <span className="s" style={{fontSize:12,letterSpacing:3,textTransform:"uppercase",color:C.navy,fontWeight:600}}>Aevivo</span>
        </a>
        <div className="s nav-lk" style={{display:"flex",gap:28,fontSize:11,letterSpacing:1.2,textTransform:"uppercase"}}>
          {["Catalog","Science","Certificates","FAQ"].map(x=>(
            <a key={x} href={`#${x.toLowerCase()}`} style={{color:C.muted,transition:"color 0.2s"}} onMouseEnter={e=>e.target.style.color=C.copper} onMouseLeave={e=>e.target.style.color=C.muted}>{x}</a>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{position:"relative",cursor:"pointer"}} onClick={()=>setShowCart(!showCart)}>
            <span className="s" style={{fontSize:11,color:C.navy,fontWeight:500}}>Cart</span>
            {cartCount>0&&<span className="cart-dot">{cartCount}</span>}
          </div>
          <button className="bp bps" onClick={()=>document.getElementById("catalog")?.scrollIntoView({behavior:"smooth"})}>Shop</button>
        </div>
      </nav>

      {/* ── CART ── */}
      {showCart&&cart.length>0&&(
        <div style={{position:"fixed",top:88,right:16,width:320,background:C.white,border:`1px solid ${C.border}`,zIndex:250,padding:20,animation:"fadeUp 0.2s ease",maxHeight:"60vh",overflowY:"auto",boxShadow:"0 8px 32px rgba(0,0,0,0.08)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <span className="s" style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:C.copper,fontWeight:600}}>Cart ({cartCount})</span>
            <span className="s" onClick={()=>setShowCart(false)} style={{cursor:"pointer",color:C.muted,fontSize:18}}>×</span>
          </div>
          {cart.map((item,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:`1px solid ${C.light}`}}>
              <div><div className="s" style={{fontSize:12,color:C.navy,fontWeight:500}}>{item.n}</div><div className="s" style={{fontSize:10,color:C.muted}}>Qty: {item.qty}</div></div>
              <div className="s" style={{fontSize:13,color:C.navy,fontWeight:600}}>€{item.pr*item.qty}</div>
            </div>
          ))}
          <div style={{display:"flex",justifyContent:"space-between",marginTop:14,paddingTop:10,borderTop:`1px solid ${C.border}`}}>
            <span className="s" style={{fontSize:12,color:C.navy,fontWeight:600}}>Total</span>
            <span className="s" style={{fontSize:15,color:C.copper,fontWeight:700}}>€{cartTotal}</span>
          </div>
          <button className="bp" style={{width:"100%",marginTop:14,padding:"12px 0",fontSize:11}}>Checkout</button>
        </div>
      )}

      {/* ── HERO ── */}
      <section style={{minHeight:"100vh",display:"flex",alignItems:"center",padding:"120px clamp(20px,5vw,60px) 60px",position:"relative"}}>
        <div style={{maxWidth:1200,margin:"0 auto",width:"100%",display:"grid",gridTemplateColumns:"1fr",gap:32}}>
          <div style={{maxWidth:700}}>
            <F><div className="s" style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",color:C.copper,marginBottom:20,fontWeight:500}}>European-Grade Research Peptides · EU GMP Certified</div></F>
            <F d={0.06}><h1 className="hero-t" style={{fontSize:"clamp(40px,6vw,68px)",fontWeight:400,lineHeight:1.08,color:C.navy,marginBottom:24}}>
              Precision peptides{" "}for <em style={{color:C.copper}}>controlled longevity.</em>
            </h1></F>
            <F d={0.12}><p className="s" style={{fontSize:16,lineHeight:1.75,color:C.muted,maxWidth:520,fontWeight:300,marginBottom:32}}>
              Third-party verified. Full analytical traceability. Delivered in precision pen format for reproducible dosing protocols.
            </p></F>
            <F d={0.18}><div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:48}}>
              <button className="bp" style={{padding:"15px 36px",fontSize:12}} onClick={()=>document.getElementById("catalog")?.scrollIntoView({behavior:"smooth"})}>View Catalog</button>
              <button className="bo" style={{padding:"15px 36px",fontSize:12}}>Sample CoA</button>
            </div></F>
            <F d={0.24}><div className="s" style={{display:"flex",gap:36,flexWrap:"wrap"}}>
              {[[`${totalItems}`,"Peptides"],["≥99%","HPLC Verified"],["CoA","Every Order"],["EU","GMP Certified"]].map(([v,l],i)=>(
                <div key={i}><span style={{fontSize:22,fontWeight:700,color:C.navy,fontFamily:"'Cormorant Garamond',serif"}}>{v}</span><br/><span style={{fontSize:10,color:C.muted,letterSpacing:0.8,textTransform:"uppercase"}}>{l}</span></div>
              ))}
            </div></F>
          </div>
        </div>
        {/* Decorative large typography */}
        <div className="hide-m" style={{position:"absolute",right:"-2%",top:"50%",transform:"translateY(-50%)",fontSize:"clamp(120px,18vw,220px)",fontWeight:300,color:C.border,lineHeight:0.9,opacity:0.5,pointerEvents:"none",fontFamily:"'Cormorant Garamond',serif"}}>
          99.7<span style={{fontSize:"0.4em",verticalAlign:"super"}}>%</span>
        </div>
      </section>

      <div className="dv"/>

      {/* ── PEN DIFFERENTIATOR ── */}
      <section style={{padding:"80px clamp(20px,5vw,60px)",background:C.white}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:64,alignItems:"center"}}>
          <F>
            <div>
              <div className="s" style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",color:C.copper,marginBottom:12,fontWeight:500}}>Delivery Innovation</div>
              <h2 style={{fontSize:"clamp(28px,3.5vw,42px)",color:C.navy,fontWeight:400,marginBottom:16,lineHeight:1.15}}>
                Pre-filled pen format for <em style={{color:C.copper}}>reproducible</em> protocols.
              </h2>
              <p className="s" style={{fontSize:14,lineHeight:1.75,color:C.muted,fontWeight:300,marginBottom:28}}>
                Sealed cartridge systems eliminate reconstitution variables, reduce atmospheric exposure, and enable dial-based precision across experimental series.
              </p>
              {[
                ["Dosing Precision","Calibrated dial mechanism enables quantified, repeatable dispensing for protocols requiring tight concentration control."],
                ["Compound Integrity","Sealed cartridges reduce atmospheric exposure compared to multi-puncture vial formats, preserving molecular stability."],
                ["Contamination Control","Closed-system design eliminates repeated septum puncture, reducing particulate and microbial risk in sensitive assays."],
              ].map(([t,d],i)=>(
                <div key={i} style={{marginBottom:16}}>
                  <div className="s" style={{fontSize:12,color:C.navy,fontWeight:600,marginBottom:3}}>{t}</div>
                  <div className="s" style={{fontSize:12,color:C.muted,fontWeight:300,lineHeight:1.6}}>{d}</div>
                </div>
              ))}
            </div>
          </F>
          <F d={0.15}>
            <div style={{background:C.cream,padding:48,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:400}}>
              <div style={{fontSize:80,color:C.navy,fontWeight:300,fontFamily:"'Cormorant Garamond',serif",marginBottom:8}}>PEN</div>
              <div className="s" style={{fontSize:11,color:C.copper,letterSpacing:3,textTransform:"uppercase",fontWeight:500}}>Precision Format</div>
              <div style={{marginTop:24,width:1,height:40,background:C.border}}/>
              <div className="s" style={{fontSize:10,color:C.muted,marginTop:12,textAlign:"center",lineHeight:1.6}}>3 ml sealed cartridge<br/>Dial-based dosing<br/>Argon atmosphere</div>
            </div>
          </F>
        </div>
      </section>

      <div className="dv"/>

      {/* ── CATALOG ── */}
      <section id="catalog" style={{padding:"80px clamp(20px,5vw,60px)"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <F>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:16,marginBottom:8}}>
              <div>
                <div className="s" style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",color:C.copper,marginBottom:8,fontWeight:500}}>Product Catalog</div>
                <h2 style={{fontSize:"clamp(28px,3.5vw,42px)",color:C.navy,fontWeight:400}}>Research Peptides</h2>
              </div>
              <span className="s" style={{fontSize:11,color:C.muted}}>All prices EUR · Certificate of Analysis included</span>
            </div>
          </F>

          <div style={{margin:"12px 0 20px",padding:"10px 16px",background:C.cream,border:`1px solid ${C.border}`}}>
            <span className="s" style={{fontSize:10,color:C.copper,fontWeight:600}}>⚠ FOR RESEARCH USE ONLY</span>
            <span className="s" style={{fontSize:10,color:C.muted,marginLeft:10}}>Products are intended solely for in vitro research and laboratory use. Not for human consumption, clinical, veterinary, or cosmetic applications.</span>
          </div>

          <div style={{position:"relative",marginBottom:16}}>
            <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:14,color:C.muted}}>⌕</span>
            <input type="text" placeholder="Search peptides..." className="search-input" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:2}}>
            {searched.map((sec,ci)=>(
              <div key={ci}>
                <button className={`catbtn ${openCat===ci?"act":""}`} onClick={()=>setOpenCat(openCat===ci?-1:ci)}>
                  <span style={{color:openCat===ci?C.copper:C.text}}>{sec.cat}<span style={{opacity:0.35,marginLeft:8,fontSize:12}}>({sec.items.length})</span></span>
                  <span style={{fontSize:16,transition:"transform 0.3s",transform:openCat===ci?"rotate(45deg)":"rotate(0)",color:openCat===ci?C.copper:C.muted}}>+</span>
                </button>
                {openCat===ci&&(
                  <div style={{animation:"fadeUp 0.25s ease",background:C.white,border:`1px solid ${C.border}`,borderTop:"none",marginBottom:2}}>
                    <div className="prow" style={{padding:"8px 24px",borderBottom:`1px solid ${C.border}`}}>
                      <span className="s" style={{fontSize:9,letterSpacing:1.2,textTransform:"uppercase",color:C.copper,fontWeight:600}}>Peptide</span>
                      <span className="s hide-m" style={{fontSize:9,letterSpacing:1.2,textTransform:"uppercase",color:C.copper,fontWeight:600}}>Specification</span>
                      <span className="s" style={{fontSize:9,letterSpacing:1.2,textTransform:"uppercase",color:C.copper,fontWeight:600}}>Purity</span>
                      <span className="s" style={{fontSize:9,letterSpacing:1.2,textTransform:"uppercase",color:C.copper,fontWeight:600,textAlign:"right"}}>Price</span>
                    </div>
                    {sec.items.map((p,pi)=>(
                      <div key={pi} className="prow">
                        <div>
                          <div style={{fontSize:16,color:C.navy,fontWeight:500,marginBottom:3}}>{p.n}</div>
                          <div className="s" style={{fontSize:11,color:C.muted,lineHeight:1.5,maxWidth:340}}>{p.ds}</div>
                          <div style={{marginTop:6}}>{p.tg.map((t,ti)=><span key={ti} className="badge">{t}</span>)}</div>
                        </div>
                        <div className="s hide-m" style={{fontSize:12,color:C.text}}>{p.sp}</div>
                        <div><span className="s" style={{fontSize:11,fontWeight:600,color:C.greenD,background:C.greenBg,padding:"2px 8px",border:`1px solid rgba(45,122,90,0.15)`}}>{p.pu}</span></div>
                        <div style={{textAlign:"right",display:"flex",alignItems:"center",justifyContent:"flex-end",gap:10}}>
                          <span className="s" style={{fontSize:17,fontWeight:700,color:C.navy}}>€{p.pr}</span>
                          <button className="bp bps" onClick={()=>addToCart(p)}>Add</button>
                        </div>
                      </div>
                    ))}
                    <div style={{padding:"10px 24px",background:C.cream,display:"flex",alignItems:"center",gap:6}}>
                      <span className="s" style={{fontSize:10,color:C.copper,fontWeight:500}}>◎ Certificate of Analysis (HPLC + Mass Spectrometry) included with every peptide</span>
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
      <section id="science" style={{padding:"80px clamp(20px,5vw,60px)",background:C.white}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <F>
            <div style={{maxWidth:600,marginBottom:48}}>
              <div className="s" style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",color:C.copper,marginBottom:10,fontWeight:500}}>Scientific Foundation</div>
              <h2 style={{fontSize:"clamp(28px,3.5vw,42px)",color:C.navy,fontWeight:400,lineHeight:1.15,marginBottom:12}}>Selected from published literature.</h2>
              <p className="s" style={{fontSize:14,lineHeight:1.75,color:C.muted,fontWeight:300}}>
                Each peptide in our catalog corresponds to peer reviewed research. Reference citations accompany every listing so researchers can evaluate the supporting evidence independently.
              </p>
            </div>
          </F>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16}}>
            {[
              {j:"Nature Aging",y:"2024",t:"Telomerase activation via synthetic tetrapeptides in human fibroblast models",c:"148"},
              {j:"Cell Reports",y:"2024",t:"Cytoprotective signaling of BPC 157 in murine tissue repair pathways",c:"97"},
              {j:"The Lancet Longevity",y:"2023",t:"Copper peptide mediated extracellular matrix remodeling and collagen biosynthesis",c:"213"},
            ].map((p,i)=>(
              <F key={i} d={i*0.08}>
                <div style={{padding:24,background:C.bg,border:`1px solid ${C.border}`,transition:"border-color 0.3s",height:"100%"}} onMouseEnter={e=>e.currentTarget.style.borderColor=C.copper} onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                    <span className="s" style={{fontSize:10,letterSpacing:1,textTransform:"uppercase",color:C.copper,fontWeight:600}}>{p.j}</span>
                    <span className="s" style={{fontSize:11,color:C.muted}}>{p.y}</span>
                  </div>
                  <h3 style={{fontSize:16,color:C.navy,lineHeight:1.45,fontWeight:400,marginBottom:14}}>{p.t}</h3>
                  <span className="s" style={{fontSize:11,color:C.muted}}>{p.c} citations</span>
                </div>
              </F>
            ))}
          </div>
        </div>
      </section>

      <div className="dv"/>

      {/* ── QC ── */}
      <section style={{padding:"80px clamp(20px,5vw,60px)"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <F><div style={{textAlign:"center",marginBottom:48}}>
            <div className="s" style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",color:C.copper,marginBottom:10,fontWeight:500}}>Quality Assurance</div>
            <h2 style={{fontSize:"clamp(28px,3.5vw,42px)",color:C.navy,fontWeight:400}}>Four stage verification.</h2>
          </div></F>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:16}}>
            {[
              {n:"01",t:"EU SPPS Synthesis",d:"Solid phase peptide synthesis using Fmoc protected amino acids in European GMP certified facilities."},
              {n:"02",t:"HPLC Purification",d:"Reverse phase HPLC purification targeting ≥99% purity thresholds for every production batch."},
              {n:"03",t:"Analytical Verification",d:"Independent ESI-MS and analytical HPLC confirming molecular weight, sequence, and purity."},
              {n:"04",t:"CoA Documentation",d:"Certificate of Analysis with chromatogram, mass spectrum, appearance, solubility, and storage data."},
            ].map((st,i)=>(
              <F key={i} d={i*0.07}><div style={{padding:28,background:C.white,border:`1px solid ${C.border}`,position:"relative",overflow:"hidden"}}>
                <div style={{fontSize:48,fontWeight:300,color:C.light,position:"absolute",top:6,right:12,lineHeight:1}}>{st.n}</div>
                <div className="s" style={{fontSize:12,color:C.copper,fontWeight:600,marginBottom:8,position:"relative"}}>{st.t}</div>
                <p className="s" style={{fontSize:12,lineHeight:1.6,color:C.muted,fontWeight:300,position:"relative"}}>{st.d}</p>
              </div></F>
            ))}
          </div>
        </div>
      </section>

      <div className="dv"/>

      {/* ── CERTIFICATES ── */}
      <section id="certificates" style={{padding:"80px clamp(20px,5vw,60px)",background:C.white}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:48}}>
          <F>
            <div>
              <div className="s" style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",color:C.copper,marginBottom:10,fontWeight:500}}>Certificates</div>
              <h2 style={{fontSize:"clamp(26px,3vw,38px)",color:C.navy,fontWeight:400,lineHeight:1.15,marginBottom:16}}>Certificates of Analysis</h2>
              <p className="s" style={{fontSize:13,lineHeight:1.7,color:C.muted,fontWeight:300,marginBottom:20}}>
                Every peptide ships with a full CoA including HPLC purity chromatogram, mass spectrometry data confirming molecular weight and sequence identity, physical appearance, and storage conditions.
              </p>
              <button className="bo" style={{fontSize:11}}>Browse CoA Library</button>
            </div>
          </F>
          <F d={0.1}>
            <div>
              <h2 style={{fontSize:"clamp(26px,3vw,38px)",color:C.navy,fontWeight:400,lineHeight:1.15,marginBottom:16,marginTop:32}}>Facility Certifications</h2>
              <p className="s" style={{fontSize:13,lineHeight:1.7,color:C.muted,fontWeight:300,marginBottom:20}}>
                Our EU manufacturing partner holds GMP certification and ISO 9001 accreditation with over 30 years of peptide synthesis expertise. Facility documentation available for review.
              </p>
              <button className="bo" style={{fontSize:11}}>View GMP Certificate</button>
            </div>
          </F>
        </div>
      </section>

      <div className="dv"/>

      {/* ── FAQ ── */}
      <section id="faq" style={{padding:"80px clamp(20px,5vw,60px)"}}>
        <div style={{maxWidth:780,margin:"0 auto"}}>
          <F><div style={{marginBottom:40}}>
            <div className="s" style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",color:C.copper,marginBottom:10,fontWeight:500}}>Support</div>
            <h2 style={{fontSize:"clamp(28px,3vw,38px)",color:C.navy,fontWeight:400}}>Frequently asked.</h2>
          </div></F>
          {[
            {q:"What does 'for research use only' mean?",a:"All products sold by Aevivo are intended strictly for in vitro laboratory research and educational purposes. They are not intended for human or animal consumption, clinical use, food additives, cosmetics, or any therapeutic application. Purchasers assume full responsibility for compliance with all applicable laws and regulations in their jurisdiction."},
            {q:"Do you provide Certificates of Analysis?",a:"Yes. Every peptide ships with a Certificate of Analysis including HPLC purity chromatogram, mass spectrometry data confirming molecular weight and sequence identity, physical appearance, recommended storage conditions, and batch number for full traceability."},
            {q:"What purity standards do you maintain?",a:"All peptides are synthesized to a minimum of 99% purity as verified by analytical HPLC. Many exceed 99.5%. We publish the exact verified purity for every product listing."},
            {q:"How are products shipped?",a:"All lyophilized peptides ship in sealed pen cartridges under inert atmosphere with desiccant. We use temperature controlled packaging during warmer periods. EU shipping with tracking on every order."},
            {q:"What is the pen format?",a:"Our pre-filled pen system uses sealed cartridges with dial-based dosing. This eliminates reconstitution variables, reduces contamination risk from repeated septum puncture, and enables precise, repeatable dispensing for research protocols."},
            {q:"Do you offer wholesale pricing?",a:"Yes. We offer volume discounts for research institutions, laboratories, and wholesale partners. Contact our team directly for custom quotes on bulk and recurring orders."},
          ].map((f,i)=>(
            <F key={i} d={i*0.04}><div style={{borderBottom:`1px solid ${C.border}`,cursor:"pointer"}} onClick={()=>setFaqOpen(faqOpen===i?-1:i)}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"18px 0"}}>
                <h3 className="s" style={{fontSize:13,color:faqOpen===i?C.copper:C.navy,fontWeight:600,transition:"color 0.2s"}}>{f.q}</h3>
                <span style={{fontSize:16,color:faqOpen===i?C.copper:C.muted,transition:"transform 0.3s",transform:faqOpen===i?"rotate(45deg)":"rotate(0)"}}>+</span>
              </div>
              {faqOpen===i&&<p className="s" style={{fontSize:12,lineHeight:1.7,color:C.muted,fontWeight:300,paddingBottom:18,animation:"fadeUp 0.2s ease"}}>{f.a}</p>}
            </div></F>
          ))}
        </div>
      </section>

      <div className="dv"/>

      {/* ── EMAIL ── */}
      <section style={{padding:"72px clamp(20px,5vw,60px)",background:C.white}}>
        <div style={{maxWidth:480,margin:"0 auto",textAlign:"center"}}>
          <F>
            <div className="s" style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",color:C.copper,marginBottom:10,fontWeight:500}}>Stay Updated</div>
            <h2 style={{fontSize:"clamp(24px,3vw,32px)",color:C.navy,fontWeight:400,marginBottom:8}}>New peptides & research updates.</h2>
            <p className="s" style={{fontSize:12,color:C.muted,marginBottom:24,fontWeight:300,lineHeight:1.7}}>Product launches, published literature references, and early access to limited release compounds.</p>
            <div style={{display:"flex",gap:8}}>
              <input type="email" placeholder="Your email" className="email-input"/>
              <button className="bp" style={{whiteSpace:"nowrap"}}>Subscribe</button>
            </div>
            <div className="s" style={{fontSize:10,color:C.muted,marginTop:10}}>No spam. Unsubscribe anytime.</div>
          </F>
        </div>
      </section>

      <div className="dv"/>

      {/* ── FOOTER ── */}
      <footer style={{padding:"48px clamp(20px,5vw,60px) 64px"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:32,marginBottom:36}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                <div style={{width:24,height:24,border:`1px solid ${C.navy}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:C.navy,fontWeight:700}}>A</div>
                <span className="s" style={{fontSize:11,letterSpacing:2.5,textTransform:"uppercase",color:C.navy,fontWeight:600}}>Aevivo</span>
              </div>
              <p className="s" style={{fontSize:11,color:C.muted,lineHeight:1.7,fontWeight:300}}>European-synthesized research peptides. Full analytical documentation with every order.</p>
            </div>
            {[
              {h:"Catalog",l:["All Peptides","Recovery & Tissue","Longevity & Cellular","GH Secretagogues","Metabolic & Incretin","Immune & Bioregulator"]},
              {h:"Resources",l:["Certificates","CoA Library","GMP Documentation","Reconstitution Guide","Storage Protocols","FAQ"]},
              {h:"Company",l:["About Aevivo","Wholesale Inquiry","Contact","Terms of Service","Privacy Policy"]},
            ].map((col,i)=>(
              <div key={i}>
                <div className="s" style={{fontSize:9,letterSpacing:2,textTransform:"uppercase",color:C.copper,marginBottom:12,fontWeight:600}}>{col.h}</div>
                {col.l.map(l=><div key={l} className="s" style={{fontSize:11,color:C.muted,marginBottom:8,cursor:"pointer",fontWeight:300,transition:"color 0.2s"}} onMouseEnter={e=>e.target.style.color=C.copper} onMouseLeave={e=>e.target.style.color=C.muted}>{l}</div>)}
              </div>
            ))}
          </div>

          <div className="dv" style={{marginBottom:18}}/>

          <div className="s" style={{fontSize:9,color:C.muted,lineHeight:1.8,fontWeight:300,marginBottom:14,maxWidth:960}}>
            <span style={{color:C.copper,fontWeight:600}}>Legal Disclaimer: </span>
            All products sold by Aevivo are intended exclusively for laboratory research use only (RUO). These products are not drugs, dietary supplements, food additives, or cosmetics. They are not intended for human or animal consumption, clinical, diagnostic, therapeutic, or veterinary use. No products have been approved, evaluated, or reviewed by the FDA, EMA, or any regulatory body. No statements on this website constitute medical claims or imply suitability for any non-research purpose. By purchasing from Aevivo, the buyer represents and warrants that they are a qualified researcher or institution and agrees to use all products exclusively for lawful in vitro research purposes. Aevivo assumes no liability for any misuse or damages arising from product use outside of labeled research applications. All sales are final. Products may not be resold for human consumption under any circumstances.
          </div>

          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
            <span className="s" style={{fontSize:10,color:C.muted,fontWeight:300}}>© 2026 Aevivo Longevity. All rights reserved.</span>
            <span className="s" style={{fontSize:10,color:C.muted,fontWeight:300}}>For research use only. Not for human consumption.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
