{
const $=id=>document.getElementById(id)||document.createElement('div');

const L=(file,title,sub,w)=>({src:'file',file,title,sub,w});
const thumb=v=>v.src==='file'?`videos/${v.file}.jpg`:`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
const all=[];
const vbtn=v=>{all.push(v);return `<button class="vid${v.w?' w':''}" data-i="${all.length-1}" aria-label="Play ${v.title}"><img src="${thumb(v)}" alt="" loading="lazy"><span class="pl"></span><span class="t"><b>${v.title}</b>${v.sub}</span></button>`};
const LB=[5,5];
const lbHTML=()=>LB.map((n,k)=>`<div class="cv" data-n="${n}"><div class="pan">${Array.from({length:n},(_,i)=>`<img src="lookbook/elegantee/look${k+1}-${i+1}.jpg" alt="Ba-tique x Elegantée lookbook frame ${i+1}" loading="lazy">`).join('')}</div><div class="tx"><small>Lookbook</small><h4>Ba-tique × Elegantée</h4><div class="strip2 bn"><img src="lookbook/elegantee/look${k+1}-strip.jpg" alt="" loading="lazy"><span class="win" style="width:${100/n}%"></span></div><p class="tip">Swipe the photo or drag along the strip to move through the spread</p></div></div>`).join('');
const syncWin=pan=>{const cv=pan.closest('.cv'),w=cv.querySelector('.win');const max=pan.scrollWidth-pan.clientWidth;const n=+cv.dataset.n;w.style.left=(max>0?pan.scrollLeft/max:0)*(100-100/n)+'%'};
document.addEventListener('scroll',e=>{if(e.target.classList&&e.target.classList.contains('pan'))syncWin(e.target)},true);
const scrub=(strip,x,smooth)=>{const cv=strip.closest('.cv'),pan=cv.querySelector('.pan'),n=+cv.dataset.n,r=strip.getBoundingClientRect();let f=(x-r.left)/r.width-0.5/n;f=Math.max(0,Math.min(1,f/(1-1/n)));pan.scrollTo({left:f*(pan.scrollWidth-pan.clientWidth),behavior:smooth?'smooth':'auto'})};
let drag=null;
document.addEventListener('pointerdown',e=>{const s=e.target.closest('.strip2');if(!s)return;drag=s;s.setPointerCapture(e.pointerId);scrub(s,e.clientX,true)});
document.addEventListener('pointermove',e=>{if(drag)scrub(drag,e.clientX,false)});
document.addEventListener('pointerup',()=>{drag=null});document.addEventListener('pointercancel',()=>{drag=null});
const svc=[
 ['Campaign Video','1× · 20–30 sec · landscape 16:9','A cinematic brand film that carries the mood, identity and key message of the brand.','Website · campaign launch · brand presentation',[L('stephanie-film','Fashion collection film','40 sec · 16:9',1),L('asam-girl','Live performance film','59 sec · 16:9',1)]],
 ['Social Media Reel','1× · 15 sec · portrait 9:16','A short, high-impact edit made for vertical viewing and fast social discovery.','Instagram Reels · TikTok · YouTube Shorts',[L('elegantee-reel-01','Product reel','28 sec · 9:16'),L('elegantee-reel-02','Styling reel','16 sec · 9:16'),L('stephanie-reel','Collection reel','29 sec · 9:16'),L('asam-girl-reel','Performance reel','49 sec · 9:16')]],
 ['Product Shots / Lookbook','Format & quantity agreed','Curated stills of products, styling and collection details. Shot list, photo count and retouching agreed before production.','Online store · social posts · lookbook','lb'],
 ['Behind the Scenes','Short clips · quantity agreed','Real moments from the shoot: preparation, teamwork, details and quick social edits.','Stories · Reels · brand personality',[L('elegantee-bts-01','On set','15 sec · 9:16'),L('elegantee-bts-02','Studio moments','26 sec · 9:16')]]];
$('idx').innerHTML=svc.map((s,i)=>`<div class="it"><h3>${s[0]}<span class="sp">${s[1]}</span></h3><p>${s[2]}</p><span class="fo">${s[3]}</span><div class="ex"><p class="exn">Examples only. For reference, not actual client deliverables.</p>${s[4]==='lb'?lbHTML():s[4].length?`<div class="strip" id="s${i}">${s[4].map(vbtn).join('')}</div>${s[4].length>1?`<div class="nav2"><button data-s="${i}" data-d="-1" aria-label="Previous">←</button><button data-s="${i}" data-d="1" aria-label="Next">→</button></div>`:''}`:`<p class="soon">Examples coming soon.</p>`}</div></div>`).join('');

const steps=[['Discover','Understand the brand, products and creative goals.'],['Plan','Agree on concept, references, shot list and schedule.'],['Shoot','Capture campaign, social, product and BTS footage.'],['Deliver','Edit and deliver final assets for the approved channels.']];
$('steps').innerHTML=steps.map((s,i)=>`<div class="st"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');

const team=[
 ['Vee','Photographer & Hairstylist',[['Photography','https://www.behance.net/amishakhaleeda'],['Hair','https://www.instagram.com/99percenthairbyvee']]],
 ['Jesse L','Model & Makeup Artist',[['Model','https://www.instagram.com/keningi1ek_'],['Makeup','https://www.instagram.com/jcl_makeup']]],
 ['Jinn','Model, PR & Art Director',[['Model profile','https://www.instagram.com/jin_ngan']]],
 ['Kovy','Videographer',[['Portfolio','services.html']]],
 ['Nicholas','Second Photographer & Videographer',[['Showreel','https://youtu.be/Sigvn4bL2t4']]],
 ['Ann','Makeup Artist & Hairstylist',[['Instagram','https://www.instagram.com/glam4yourstyle'],['KIRA Project','']]]];
const PH={'Jesse L':'team/jesse.jpg','Kovy':'team/kovy-v2.jpg','Nicholas':'team/nicholas.jpg'};
const card=(t,cls)=>`<article class="mc">${PH[t[0]]?`<div class="pf ph" role="img" aria-label="${t[0]}" style="background-image:url(${PH[t[0]]})"></div>`:`<div class="pf" role="img" aria-label="Portrait coming soon"></div>`}<div><span class="rl">${t[1]}</span><h3 class="nm">${t[0]}</h3><div class="lk">${t[2].map(l=>l[1]?`<a href="${l[1]}"${/^https?:/.test(l[1])?' target="_blank" rel="noopener"':''}>${l[0]}</a>`:`<span class="tag">${l[0]}</span>`).join('')}</div></div></article>`;
$('tm').innerHTML=team.filter(t=>t[0]!=='Ann').map(t=>card(t,'pk')).join('');
const KIRA=['Jesse L','Vee','Ann'];
$('tmk').innerHTML=KIRA.map(n=>team.find(t=>t[0]===n)).filter(Boolean).map(t=>card(t,'st')).join('');

const dl=$('dl'),frm=$('frm'),dbar=$('dbar');
document.addEventListener('click',e=>{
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
 out.hidden=false;cp.hidden=false;msg.textContent='Your enquiry is ready. Copy it and send it to us.'});
cp.addEventListener('click',()=>{navigator.clipboard.writeText(out.textContent).then(()=>{msg.textContent='Copied.'},()=>{msg.textContent='Select the text above to copy it.'})});

const hd=$('hd');
const setH=()=>document.documentElement.style.setProperty('--hdh',hd.offsetHeight+'px');setH();addEventListener('resize',setH);
const onScroll=()=>{if(!hd.dataset.fixed)hd.classList.toggle('solid',scrollY>innerHeight*.6)};onScroll();addEventListener('scroll',onScroll,{passive:true});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

}
