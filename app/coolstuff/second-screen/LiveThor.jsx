"use client";
import {useState,useEffect,useRef} from "react";
import {createPortal} from "react-dom";
import Link from "next/link";
import {Bungee} from "next/font/google";
import ThemedBackground from "@/app/components/template/theme/ThemedBackground";
import {SplitHeading} from "@/app/components/motion/PointerEffect";
import {aboutMeRc as rc} from "@/app/components/sections/about-me/config/aboutMeConfig";
import {PACKS} from "./demo-data";
import "./second-screen.css";

const face=Bungee({subsets:["latin"],weight:"400"});
const games=["wario","lady","wars"];
const files=["koyote-wario-treasure-terminal","koyote-lady-sia-royal-chronicle","star-wars-episode-iii-companion"];
const bindings=["KeyX",null,"ShiftRight","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyZ",null,"KeyA","KeyS"];
const base=`
:host{display:block;position:absolute;inset:0;color:white;background:#151227;font:14px/1.15 Arial;isolation:isolate}
*{box-sizing:border-box;position:relative;min-width:0;flex-shrink:0}
box,column,row,pages,list,button,bar{display:flex;flex-direction:column}
row{flex-direction:row}
button{align-items:center;justify-content:center;border:0;padding:0;background:none;color:inherit;font:inherit}
[role=button],button{cursor:pointer;touch-action:manipulation}
[role=button]:hover,button:hover{filter:brightness(1.25)}
text{display:block;white-space:pre-line}
img{display:block;object-fit:contain;image-rendering:pixelated}
list{overflow:auto;min-height:0}
bar>i{display:block;background:var(--sky,cyan);height:100%}
.screen,#screen{width:100%;height:100%;overflow:auto}
`;
function selectors(css){
 return css.replace(/([^{}]+)\{/g,(_,rule)=>rule.replace(/(^|[\s,>])(text|box|row|column|pages|list|bar|image)(?=[\s.,:#>]|$)/g,(_,pre,tag)=>pre+(tag==="image"?"img":"gba-"+tag))+"{");
}
function Widget({n,d,assets,send,page}){
 const val=x=>typeof x==="string"&&x.startsWith("$")?x.slice(1).split(".").reduce((a,b)=>a?.[b],d):x;
 const fmt=x=>typeof x==="string"?x.replace(/\{([\w.]+)\}/g,(_,key)=>val("$"+key)??""):x;
 if(!n?.type||n.visibleIf&&!val(n.visibleIf))return null;
 const Tag=n.type==="image"?"img":n.type==="button"?"button":"gba-"+n.type;
 const cn=[n.class,...Object.keys(n.classIf||{}).filter(k=>val(n.classIf[k]))].filter(Boolean).join(" ");
 const props={id:n.id,className:cn,style:Object.fromEntries(Object.entries(n.bindStyle||{}).map(([k,v])=>[k.replace(/-([a-z])/g,(_,c)=>c.toUpperCase()),fmt(val(v))]))};
 if(n.onClick){
  props["aria-label"]=n.onClick.args?.[0]?.toString()||n.onClick.call;props.role="button";props.tabIndex=0;
  props.onClick=e=>{e.stopPropagation();send({action:JSON.parse(JSON.stringify(n.onClick),(k,v)=>fmt(v))})};
  if(Tag!=="button")props.onKeyDown=e=>{if(e.key==="Enter"||e.key===" ")props.onClick(e)};
 }
 if(Tag==="img"){
  const src=assets[val(n.src)];
  return src?<img {...props} alt="" src={src}/>:null;
 }
 const child=(x,i,data=d)=><Widget key={i} n={x} d={data} assets={assets} send={send} page={page}/>;
 let inner=n.children?.map((x,i)=>child(x,i))??fmt(n.text);
 if(n.type==="pages")inner=child(n.pages.find(p=>p.name===(page||n.initial))?.child,page);
 if(n.type==="list"){
  const items=val(n.items);
  inner=Array.isArray(items)&&items.length?items.map((item,i)=>child(n.template,i,{...d,...item,item,index:i})):typeof n.empty==="string"?n.empty:child(n.empty,0);
 }
 if(n.type==="bar")inner=<i style={{width:Math.max(0,Math.min(100,val(n.value)*100/(val(n.maxKey)||100)))+"%"}}/>;
 return <Tag {...props}>{inner}</Tag>;
}
function Panel({model,send}){
 const el=useRef(null),[root,setRoot]=useState(null);
 useEffect(()=>{
  const host=el.current;
  setRoot(host.shadowRoot||host.attachShadow({mode:"open"}));
  const ro=new ResizeObserver(()=>host.style.transform="scale("+host.parentElement.clientWidth/538+")");
  ro.observe(host.parentElement);return ()=>ro.disconnect();
 },[]);
 return <div className="duo-panel" ref={el}>{root&&model.layout&&createPortal(<><style>{model.css}</style><Widget n={model.layout} d={model.data} assets={model.assets} send={send} page={model.page}/></>,root)}</div>;
}
export default function SecondScreenShowcase(){
 const [index,choose]=useState(0),[retry,retryNow]=useState(0),[model,update]=useState({}),[status,label]=useState("Connecting"),[paused,pause]=useState(false),[sound,mute]=useState(false),[zoom,enlarge]=useState(false);
 const screen=useRef(null),socket=useRef(null),audio=useRef(null),held=useRef(0);
 const pack=PACKS[index];
 function send(data){if(socket.current?.readyState===1)socket.current.send(JSON.stringify(data))}
 const presses=useRef({});
 function key(i,on){
  if(on)presses.current[i]=performance.now();
  const time=presses.current[i];
  if(!on&&performance.now()-time<65){
   setTimeout(()=>{if(presses.current[i]===time)key(i,false)},66);return;
  }
  held.current=on?held.current|(1<<i):held.current&~(1<<i);send({keys:held.current})
 }
 useEffect(()=>{
  if(!["127.0.0.1","localhost"].includes(location.hostname)){label("Local only");return}
  let active=true,next=0;
  const ws=new WebSocket("ws://127.0.0.1:8766/"+games[index]);
  ws.binaryType="arraybuffer";ws.onopen=()=>ws.send(JSON.stringify({sound:audio.current?.state==="running"}));socket.current=ws;held.current=0;pause(false);update({});label("Connecting");
  const ctx=screen.current.getContext("2d");
  ctx.clearRect(0,0,240,160);
  let state={data:{},assets:{}},started=false;
  ws.onmessage=e=>{
   if(!active)return;
   if(typeof e.data==="string"){
    const m=JSON.parse(e.data);
    if(m.error){label(m.error);return}
    if(m.layout){
     state.layout=m.layout;
     state.css=selectors(base+m.css.replaceAll(":root",":host").replaceAll(":pressed",":active").replace(/url\(["']?assets\/fonts\/([^"')]+)["']?\)/g,(_,name)=>"url("+m.fonts[name]+")"))+"*{scrollbar-width:none}#screen>.ready{position:absolute;inset:0} .backdrop{pointer-events:none;object-fit:fill}";
    }
    Object.assign(state.data,m.data);Object.assign(state.assets,m.images);state.page=m.page;update({...state});return;
   }
   if(!started){label("Live");started=true}
   const size=new DataView(e.data).getUint32(0,true);
   createImageBitmap(new Blob([e.data.slice(4+size)],{type:"image/png"})).then(img=>{
    if(active)ctx.drawImage(img,0,0);
    img.close();
   }).finally(()=>{if(active&&ws.readyState===1)ws.send('{"ack":true}')});
   const ac=audio.current;
   if(ac?.state==="running"&&size>0){
    const pcm=new Int16Array(e.data,4,size/2),buf=ac.createBuffer(2,pcm.length/2,65536);
    for(let c=0;c<2;c++){const ch=buf.getChannelData(c);for(let i=0;i<ch.length;i++)ch[i]=pcm[2*i+c]/32768}
    const src=ac.createBufferSource();src.buffer=buf;src.connect(ac.destination);
    if(next<ac.currentTime||next>ac.currentTime+.3)next=ac.currentTime+.05;
    src.start(next);next+=buf.duration;
   }
  };
  ws.onclose=()=>{if(active)label("Offline")};
  const input=e=>{
   if(e.code==="Escape")enlarge(false);
   if(e.ctrlKey||e.metaKey||e.altKey)return;
   const i=bindings.indexOf(e.code);if(i<0)return;
   if(e.code==="Enter"&&e.target.closest?.("button,a")&&e.target.matches(":focus-visible"))return;
   e.preventDefault();if(!e.repeat)key(i,e.type==="keydown");
  };
  const clear=()=>{held.current=0;send({keys:0})};
  window.addEventListener("keydown",input);window.addEventListener("keyup",input);window.addEventListener("blur",clear);
  return ()=>{active=false;ws.close();window.removeEventListener("keydown",input);window.removeEventListener("keyup",input);window.removeEventListener("blur",clear)};
 },[index,retry]);
 useEffect(()=>()=>{audio.current?.close()},[]);
 const live=status==="Live";
 return <main className={"duo "+rc.section}>
 <ThemedBackground/><div className={rc.background.wrapper}><div className={rc.background.grid}/></div>
 <div className={rc.rail.wrapper}><span className={rc.rail.dotActive}/><span className={rc.rail.lineTop}/><span className={rc.rail.text}>Koyote Lab · GBA Duo</span><span className={rc.rail.lineBottom}/><span className={rc.rail.dotInactive}/></div>
 <section className="duo-grid">
 <div className="duo-copy">
 <Link href="/coolstuff#lab-projects" className="duo-back">← KOYOTE LAB</Link>
 <SplitHeading as="h1" style={face.style} className="duo-title">Second<br/><span className="text-[#39D2E6]">Screen</span><span className="text-[#FF2A8A]">.</span></SplitHeading>
 <div className={rc.text.divider}/>
 <p className={rc.text.paragraph}>Play on top. Tap the companion below to explore <span className="animate-rainbow-text font-semibold">{pack.title}</span> as the game runs.</p>
 <div className="duo-games">{PACKS.map((p,i)=><button key={p.id} aria-pressed={i===index} onClick={e=>{choose(i);e.currentTarget.blur()}}><b>0{i+1}</b>{p.game}<span>{i===index?"●":"○"}</span></button>)}</div>
 <p className="duo-hint">Arrow keys to move · Z / X for A / B · A / S for L / R<br/>Enter to start · Right Shift to select</p>
 <a className="duo-link" download href={"/second-screen/"+files[index]+"-"+pack.version+".zip"}>Download pack v{pack.version} ↓</a>
 <p className="duo-hint">Local session · Switching games resets progress.</p>
 </div>
 <div className="duo-play">
 <div className="duo-thor">
 <div className="duo-top"><canvas ref={screen} width="240" height="160" aria-label={pack.game}/>{!live&&<strong>{status}</strong>}</div>
 <div className={zoom?"duo-bottom expanded":"duo-bottom"}><Panel model={model} send={send}/>{zoom&&<button className="duo-close" onClick={()=>enlarge(false)}>Close ×</button>}</div>
 {[[4,17,71,"Up"],[5,17,79,"Down"],[6,12,75,"Left"],[7,22,75,"Right"],[8,86,63,"A"],[0,81,67,"B"]].map(([i,x,y,title])=><button key={i} className="duo-hit" aria-label={title} style={{left:x+"%",top:y+"%"}} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);key(i,true)}} onLostPointerCapture={()=>key(i,false)}/>)}
 </div>
 <div className="duo-tools">
 {live?<><button onClick={e=>{send({paused:!paused});pause(!paused);e.currentTarget.blur()}}>{paused?"▶ Resume":"Ⅱ Pause"}</button>
 <button onClick={()=>{audio.current??=new AudioContext();if(sound)audio.current.suspend();else audio.current.resume();send({sound:!sound});mute(!sound)}}>{sound?"Mute":"Sound on"}</button>
 <button onClick={()=>enlarge(true)}>Enlarge ↗</button>
 <button onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);key(3,true)}} onLostPointerCapture={()=>key(3,false)}>Start</button></>:<button onClick={()=>retryNow(n=>n+1)}>Reconnect</button>}
 </div>
 </div>
 </section>
 <footer className="duo-footer"><a href="https://cocoon-shell.com/">Thor frame · Cocoon Shell</a> / <a href="https://gbaduo.com/packs">GBA Duo packs</a> / mGBA</footer>
 </main>
}
