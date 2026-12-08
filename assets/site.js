{
const $=id=>document.getElementById(id)||document.createElement('div');

const svc=[
 ['Campaign Video','1× · 20–30 sec · landscape 16:9','A cinematic brand film that carries the mood, identity and key message of the brand.','Website · campaign launch · brand presentation'],
 ['Social Media Reel','1× · 15 sec · portrait 9:16','A short, high-impact edit made for vertical viewing and fast social discovery.','Instagram Reels · TikTok · YouTube Shorts'],
 ['Product Shots / Lookbook','Format & quantity agreed','Curated stills of products, styling and collection details. Shot list, photo count and retouching agreed before production.','Online store · social posts · lookbook'],
 ['Behind the Scenes','Short clips · quantity agreed','Real moments from the shoot — preparation, teamwork, details and quick social edits.','Stories · Reels · brand personality']];
$('idx').innerHTML=svc.map((s,i)=>`<div class="it"><span class="n">0${i+1}</span><h3>${s[0]}<span class="sp">${s[1]}</span></h3><p>${s[2]}</p><span class="fo">${s[3]}</span></div>`).join('');

const steps=[['Discover','Understand the brand, products and creative goals.'],['Plan','Agree on concept, references, shot list and schedule.'],['Shoot','Capture campaign, social, product and BTS footage.'],['Deliver','Edit and deliver final assets for the approved channels.']];
$('steps').innerHTML=steps.map((s,i)=>`<div class="st"><span class="n">N°${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');

const team=[
 ['Jesse L','Model & Makeup Artist',[['Model','https://www.instagram.com/keningi1ek_'],['Makeup','https://www.instagram.com/jcl_makeup']]],
 ['Jinn','Model, PR & Art Director',[['Model profile','https://www.instagram.com/jin_ngan']]],
 ['Vee','Photographer & Hairstylist',[['Photography','https://www.behance.net/amishakhaleeda'],['Hair','https://www.instagram.com/99percenthairbyvee']]],
 ['Kovy','Videographer',[['Films — see Work','work.html']]],
 ['Nicholas','Second Photographer & Videographer',[['Showreel','https://youtu.be/Sigvn4bL2t4']]]];
$('tm').innerHTML=team.map(t=>`<li><span class="nm">${t[0]}</span><span class="rl">${t[1]}</span><div class="lk">${t[2].map(l=>`<a href="${l[1]}"${!/^https?:/.test(l[1])?'':' target="_blank" rel="noopener"'}>${l[0]}</a>`).join('')}</div></li>`).join('');

const L=(file,title,sub,w)=>({src:'file',file,title,sub,w});
const work=[
 {tag:'Fashion campaign — 2026',name:'Elegantée',credit:'Batique’ Space · New Year campaign',vids:[L('elegantee-campaign','Campaign film','40 sec · 16:9',1),L('elegantee-reel-01','Reel 01','28 sec · 9:16'),L('elegantee-reel-02','Reel 02','16 sec · 9:16'),L('elegantee-bts-01','Behind the scenes 01','15 sec · 9:16'),L('elegantee-bts-02','Behind the scenes 02','26 sec · 9:16')]},
 {tag:'Fashion campaign',name:'Stephanie’s Collection',credit:'Film by Kovy',vids:[L('stephanie-film','Collection film','40 sec · 16:9',1),L('stephanie-reel','Collection reel','29 sec · 9:16')]},
 {tag:'Music — live performance',name:'Asam Girl',credit:'Film by Kovy · Live at Second Wave',vids:[L('asam-girl','Performance video','59 sec · 16:9',1),L('asam-girl-reel','Performance reel','49 sec · 9:16')]},
 {tag:'Showreel',name:'Nicholas',credit:'Second photographer & videographer',vids:[{src:'yt',id:'Sigvn4bL2t4',title:'Showreel',sub:'YouTube',w:1}]}];
const thumb=v=>v.src==='file'?`videos/${v.file}.jpg`:v.src==='yt'?`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`:'';
const all=[];
$('wk').innerHTML=work.map((p,pi)=>`<div class="pj"><div class="pjh"><div><small>${p.tag}</small><h3>${p.name}</h3></div><p>${p.credit}</p></div><div class="strip" id="s${pi}">${p.vids.map(v=>{all.push(v);return `<button class="vid${v.w?' w':''}" data-i="${all.length-1}" aria-label="Play ${p.name} — ${v.title}"><img src="${thumb(v)}" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="pl"></span><span class="t"><b>${v.title}</b>${v.sub}</span></button>`}).join('')}</div>${p.vids.length>1?`<div class="nav2"><button data-s="${pi}" data-d="-1" aria-label="Previous">←</button><button data-s="${pi}" data-d="1" aria-label="Next">→</button></div>`:''}</div>`).join('');
const dl=$('dl'),frm=$('frm'),dbar=$('dbar');
$('wk').addEventListener('click',e=>{
 const n=e.target.closest('.nav2 button');if(n){const s=$('s'+n.dataset.s);s.scrollBy({left:n.dataset.d*s.clientWidth*.8,behavior:'smooth'});return}
 const b=e.target.closest('.vid');if(!b)return;const v=all[b.dataset.i];
 const src=`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`;
  frm.className='frm'+(v.w?'':' v');frm.innerHTML=v.src==='file'?`<video src="videos/${v.file}.mp4" poster="videos/${v.file}.jpg" controls autoplay playsinline controlslist="nodownload" disablepictureinpicture></video>`:`<iframe src="${src}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen title="${v.title}"></iframe>`;
 dbar.textContent=v.title;
 dl.showModal()});
const close=()=>{dl.close()};
dl.addEventListener('close',()=>{frm.innerHTML=''});
$('dx').addEventListener('click',close);
dl.addEventListener('click',e=>{if(e.target.classList.contains('dlg'))close()});

const needs=['Campaign video','Social reel','Product shots','BTS clips','Full package'];
$('needs').innerHTML=needs.map(n=>`<label><input type="checkbox" value="${n}"><span>${n}</span></label>`).join('');

const f=$('f'),out=$('out'),msg=$('msg'),cp=$('copy');
const v=id=>$(id).value.trim();
f.addEventListener('submit',e=>{e.preventDefault();
 if(!v('n')||!v('b')){msg.textContent='Please add your name and brand.';return}
 const pick=[...f.querySelectorAll('#needs input:checked')].map(x=>x.value);
 out.textContent=`Hi Batique’ Space,\n\nI’m ${v('n')} from ${v('b')}${v('ig')?' ('+v('ig')+')':''}.\nWe’re interested in: ${pick.length?pick.join(', '):'a brand content shoot'}.\nIdeal timing: ${v('t')}.${v('d')?'\n\nAbout the project: '+v('d'):''}\n\nLooking forward to hearing from you.`;
 out.hidden=false;cp.hidden=false;msg.textContent='Your enquiry is ready — copy it and send it to us.'});
cp.addEventListener('click',()=>{navigator.clipboard.writeText(out.textContent).then(()=>{msg.textContent='Copied.'},()=>{msg.textContent='Select the text above to copy it.'})});

const hd=$('hd');
const onScroll=()=>{if(!hd.dataset.fixed)hd.classList.toggle('solid',scrollY>innerHeight*.6)};onScroll();addEventListener('scroll',onScroll,{passive:true});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

}
