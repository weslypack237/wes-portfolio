/* =====================================================================
   EDIT YOUR PROJECTS HERE. Each { ... } block is one project card.
   image     -> preview picture. Either a web link ("https://…/shot.png")
                or a file next to this page ("images/notebank.png").
   liveUrl   -> shows a "View Project" link.   sourceUrl -> shows "View Code".
   Leave any of them as "" and that item simply does not appear.
   To DELETE a project, remove its whole { ... }, block.
   To ADD one, copy a block, paste it, and change the text.
   ===================================================================== */
const PROJECTS=[
 {id:"notebank",title:"NoteBank",category:"Educational Technology",filter:"Web Development",description:"A student-focused platform concept for accessing academic notes, with course management, payment review, receipts and a student library.",technologies:["PHP","MySQL","JavaScript","HTML","CSS"],status:"Project",
  image:"", liveUrl:"", sourceUrl:""},
 {id:"novapay",title:"NovaPay",category:"Fintech / Product Concept",filter:"UI/UX",description:"A virtual-card and digital-wallet platform concept exploring wallet funding, card management and a premium user experience.",technologies:[],status:"Concept / Prototype",
  image:"", liveUrl:"", sourceUrl:""},
 {id:"vaultline",title:"Vaultline",category:"Fintech / Web",filter:"Web Development",description:"A financial-services website project focused on presenting a modern virtual-card experience.",technologies:[],status:"Project",
  image:"", liveUrl:"https://vaultlinecard.com/", sourceUrl:""},
 {id:"lmui",title:"LMUI Scholarships",category:"Education / Web",filter:"Web Development",description:"Scholarship website project with account creation and student-facing interface elements.",technologies:[],status:"Project",
  image:"", liveUrl:"", sourceUrl:""},
 {id:"beauty",title:"Beauty Lab Management System",category:"Business Software",filter:"Software",description:"Database-driven management system project for beauty-lab operations.",technologies:[],status:"Project",
  image:"", liveUrl:"", sourceUrl:""},
 {id:"tourism",title:"Tourism Website",category:"Web Development",filter:"Web Development",description:"Collaborative tourism website project. My contribution focused on the homepage and CSS.",technologies:[],status:"Group Project",
  image:"", liveUrl:"", sourceUrl:""},
 {id:"swifthire",title:"SwiftHire Buea",category:"Recruitment / Product Concept",filter:"UI/UX",description:"Recruitment platform concept intended to connect job seekers and employers.",technologies:[],status:"Concept",
  image:"", liveUrl:"", sourceUrl:""},
 {id:"ecom",title:"E-commerce Platform",category:"E-commerce",filter:"Web Development",description:"E-commerce project exploring product purchasing and automated order receipt emails.",technologies:[],status:"Project",
  image:"", liveUrl:"", sourceUrl:""},
 {id:"metaverse",title:"Immersive Metaverse Retail Experience",category:"3D / Experiment",filter:"3D Experiments",description:"Immersive retail experience prototype exploring 3D web environments.",technologies:["A-Frame","Three.js","JavaScript"],status:"Prototype / Experiment",
  image:"", liveUrl:"", sourceUrl:""}
]; 
const SKILLS=["HTML","CSS","JavaScript","PHP","MySQL","WordPress","Git / GitHub","Three.js"];
const SERVICES=[["Full-Stack Development","End-to-end web applications, from interface to database."],["Frontend Development","Responsive, accessible interfaces built with care."],["Backend Development","Server-side logic, authentication and integrations."],["Database Development","Clear schemas and reliable data handling."],["E-commerce Development","Product, cart and order flows with receipts."],["WordPress Development","Custom WordPress sites that are easy to manage."],["UI/UX Implementation","Turning designs into polished, working screens."],["3D Web Experiences","Interactive 3D scenes for the browser."]];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const WA="https://wa.me/237652238804";
/* theme */
const root=document.documentElement,tb=$("#th");
function setTheme(t,save){root.dataset.theme=t;tb.setAttribute("aria-label",t==="dark"?"Switch to light theme":"Switch to dark theme");$("#thp").setAttribute("d",t==="dark"?"M12 4V2m0 20v-2M4 12H2m20 0h-2M5.6 5.6 4.2 4.2m15.6 15.6-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z":"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z");if(save){try{localStorage.setItem("wd-theme-v2",t)}catch(e){}}if(window.applyTheme)window.applyTheme()}
try{const s=localStorage.getItem("wd-theme-v2");if(s==="dark")setTheme("dark")}catch(e){}
tb.onclick=()=>setTheme(root.dataset.theme==="dark"?"light":"dark",true);
/* nav */
const hd=$("#hd"),nav=$("#nav"),bg=$("#bg");
addEventListener("scroll",()=>hd.classList.toggle("sc",scrollY>30),{passive:true});
function menu(o){nav.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);bg.setAttribute("aria-label",o?"Close menu":"Open menu");document.body.style.overflow=o?"hidden":""}
bg.onclick=()=>menu(!nav.classList.contains("open"));
$$("nav a").forEach(a=>a.onclick=()=>menu(false));
addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
const links=$$("nav a"),secs=links.map(a=>$(a.getAttribute("href")));
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id;links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+id))}}),{rootMargin:"-45% 0px -50% 0px"}).observe&&secs.forEach(s=>{});
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-45% 0px -50% 0px"});
secs.forEach(s=>s&&spy.observe(s));
/* render */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pg=$("#pg"),flt=$("#flt");
const cats=["All",...new Set(PROJECTS.map(p=>p.filter))];
flt.innerHTML=cats.map((c,i)=>`<button class="${i?"":"on"}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
pg.innerHTML=PROJECTS.map((p,i)=>`<article class="pc" data-c="${esc(p.filter)}" style="--i:${i}"><div class="thumb">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" style="width:100%;height:100%;object-fit:cover">`:`<i aria-hidden="true">${esc(p.title[0])}</i><em>Preview coming soon</em>`}</div><div class="pb"><span class="cat">${esc(p.category)}</span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>${p.technologies.length?`<div class="tags">${p.technologies.map(t=>`<span>${esc(t)}</span>`).join("")}</div>`:""}<div class="pf"><span class="st">${esc(p.status)}</span><span>${p.liveUrl?`<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">View Project</a>`:""}${p.sourceUrl?` <a href="${esc(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">View Code</a>`:""}</span></div></div></article>`).join("");
flt.onclick=e=>{const b=e.target.closest("button");if(!b)return;$$("#flt button").forEach(x=>x.classList.toggle("on",x===b));let n=0;$$(".pc").forEach(c=>{const show=b.dataset.c==="All"||c.dataset.c===b.dataset.c;c.classList.toggle("hide",!show);if(show){c.style.setProperty("--i",n++);c.style.animation="none";c.offsetHeight;c.style.animation=""}})};
const ini=n=>n.split(/[ /]+/).filter(Boolean).map(w=>w[0]).join("").slice(0,2);
$("#sk").innerHTML=SKILLS.map((s,i)=>`<div class="rv" style="--i:${i}"><b>${esc(ini(s))}</b>${esc(s)}</div>`).join("");
$("#sv").innerHTML=SERVICES.map((s,i)=>`<article><span class="n">0${i+1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></article>`).join("");
$("#yr").textContent=new Date().getFullYear();
$("#top").onclick=()=>scrollTo({top:0});
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
$$(".rv").forEach(el=>io.observe(el));
/* form -> WhatsApp */
const fm=$("#fm");
fm.onsubmit=e=>{e.preventDefault();let ok=true;
 [["#fn",v=>v.trim()],["#fe",v=>/^\S+@\S+\.\S+$/.test(v.trim())],["#fs",v=>v.trim()],["#fmsg",v=>v.trim()]].forEach(([s,t])=>{const i=$(s),g=t(i.value);i.parentElement.classList.toggle("bad",!g);if(!g)ok=false});
 if(!ok){fm.querySelector(".bad input,.bad textarea").focus();return}
 const m=`Hello Elong, I’m ${$("#fn").value.trim()} (${$("#fe").value.trim()}).\nSubject: ${$("#fs").value.trim()}\n\n${$("#fmsg").value.trim()}`;
 window.open(WA+"?text="+encodeURIComponent(m),"_blank","noopener,noreferrer")};
/* 3D hero */
(function(){
 const cv=$("#cv"),st=$("#stage"),still=matchMedia("(prefers-reduced-motion:reduce)").matches,small=innerWidth<700;
 if(!window.THREE)return;
 let r;try{r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:!small})}catch(e){return}
 st.classList.add("gl");r.setPixelRatio(Math.min(devicePixelRatio,small?1.5:2));
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,1,.1,50);cam.position.set(0,.5,9.5);cam.lookAt(0,-.1,0);
 const gold=new THREE.MeshStandardMaterial({color:0xb99a5b,metalness:1,roughness:.25});
 const glass=new THREE.MeshStandardMaterial({color:0xf4f1ea,metalness:.2,roughness:.05,transparent:true,opacity:.42,side:THREE.DoubleSide});
 const g=new THREE.Group();g.position.y=.3;sc.add(g);
 const gem=new THREE.Mesh(new THREE.OctahedronGeometry(1.4,0),glass);gem.scale.y=1.25;g.add(gem);
 const edg=new THREE.LineBasicMaterial({color:0xb99a5b});const ed=new THREE.LineSegments(new THREE.EdgesGeometry(gem.geometry),edg);ed.scale.copy(gem.scale);g.add(ed);
 const core=new THREE.Mesh(new THREE.OctahedronGeometry(.5,0),gold);g.add(core);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.2,.03,12,160),gold);ring.rotation.set(1.25,.2,.3);g.add(ring);
 const podM=new THREE.MeshStandardMaterial({color:0xeee9df,roughness:.6});
 const pod=new THREE.Mesh(new THREE.CylinderGeometry(2.1,2.3,.35,64),podM);pod.position.y=-2.2;sc.add(pod);
 const pt=new THREE.Mesh(new THREE.TorusGeometry(2.1,.025,8,100),gold);pt.rotation.x=Math.PI/2;pt.position.y=-2.02;sc.add(pt);
 sc.add(new THREE.AmbientLight(0xffffff,.7));
 const k=new THREE.DirectionalLight(0xfff1d6,1.5);k.position.set(4,5,5);sc.add(k);
 const f=new THREE.DirectionalLight(0xaabbff,.6);f.position.set(-5,-1,3);sc.add(f);
 function size(){const w=cv.clientWidth,h=cv.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 size();addEventListener("resize",size);
 let tx=0,vis=true;
 if(!small)addEventListener("pointermove",e=>{tx=(e.clientX/innerWidth-.5)*.8},{passive:true});
 new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(cv);
 window.applyTheme=()=>{const d=root.dataset.theme==="dark";glass.color.set(d?0x8e96aa:0xf4f1ea);glass.opacity=d?.3:.42;podM.color.set(d?0x1e1e1e:0xeee9df);gold.color.set(d?0xd9c493:0xb99a5b);edg.color.set(d?0xc8b58a:0xb99a5b);if(still)r.render(sc,cam)};
 window.applyTheme();
 if(still){g.rotation.y=.6;r.render(sc,cam);return}
 const t0=performance.now();
 (function loop(){requestAnimationFrame(loop);if(!vis||document.hidden)return;const t=(performance.now()-t0)/1000;
  g.rotation.y+=(t*.4+tx-g.rotation.y)*.05;core.rotation.y=-t*.8;ring.rotation.z=.3+t*.25;g.position.y=.3+Math.sin(t*.9)*.12;r.render(sc,cam)})();
})();
