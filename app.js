(function(){
const D = window.HTBW, P = D.proj, NS = "http://www.w3.org/2000/svg";
const xy = (lat,lon) => [(lon-P.W)*P.kx*P.sc, (P.N-lat)*P.sc];
const el = (tag, attrs={}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const THUMBS = /[?&]look=thumbs\b/.test(location.search) || D.look === 'thumbs';
if (THUMBS) document.body.classList.add('look-thumbs');
const art = j => THUMBS ? 'img/thumb-' + j.slug + '.jpg' : 'img/' + j.slug + '.jpg';
const fallbackArt = "this.onerror=null;this.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 2 3\\'><rect width=\\'2\\' height=\\'3\\' fill=\\'%231d3a46\\'/></svg>')";
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- reel ----------
const reel = document.getElementById('reel');
const snd = document.getElementById('reelSound');
snd.onclick = () => { if (reel.muted) { reel.muted = false; reel.currentTime = 0; reel.play().catch(()=>{}); snd.textContent = 'Mute'; snd.setAttribute('aria-label','Mute'); } else { reel.muted = true; snd.textContent = 'Sound on ♪'; snd.setAttribute('aria-label','Turn sound on'); } };
// The promo reel isn't in this repo (its music is licensed separately); it streams from the live site.
const REEL_URL = 'https://howthebayworks.com/reel.mp4';
reel.addEventListener('loadeddata', () => { reel.parentElement.classList.add('has-video'); reel.play().catch(()=>{}); }, {once:true});
reel.src = REEL_URL;

// ---------- map ----------
const svg = document.getElementById('map');
const defs = el('defs', {}, svg);
const pat = el('pattern', {id:'waves', width:14, height:9, patternUnits:'userSpaceOnUse'}, defs);
el('path', {d:'M0 6 Q3.5 3 7 6 T14 6', fill:'none', stroke:'#3f8286', 'stroke-width':1.1}, pat);
el('rect', {width:P.w, height:P.h, fill:'#2f6f73'}, svg);
el('rect', {width:P.w, height:P.h, fill:'url(#waves)'}, svg);
el('path', {d: window.HTBW_LAND, class:'land'}, svg);
// bridges
const line = (a,b,cls) => { const [x1,y1]=xy(...a),[x2,y2]=xy(...b); el('line',{x1,y1,x2,y2,class:cls},svg); };
line([37.8106,-122.4770],[37.8262,-122.4795],'bridge');
line([37.7885,-122.3900],[37.8100,-122.3690],'bridge bb');
line([37.8150,-122.3590],[37.8250,-122.3160],'bridge bb');
// labels
const lab = (t,lat,lon,cls='') => { const [x,y]=xy(lat,lon); const e = el('text',{x,y,class:'maplabel '+cls,'text-anchor':'middle'},svg); e.textContent=t; };
lab('Pacific Ocean',37.745,-122.575,'water'); lab('San Francisco',37.735,-122.455); lab('Oakland',37.818,-122.262); lab('Marin',37.912,-122.560); lab('San Francisco Bay',37.722,-122.300,'water'); lab('Berkeley',37.872,-122.272);
// label placement per job
const LBL = {'road-zipper':[-26,-20,'end',1],'cargo-crane':[26,0,'start',0],'presort':[26,0,'start',0],'grip-school':[-26,-16,'end',0],'bay-pilot':[0,40,'middle',1],'under-the-street':[24,22,'start',0]};
const pop = document.getElementById('pop');
let active = null;
function openPop(j, x, y){
  if (active) active.classList.remove('on');
  const wrap = svg.getBoundingClientRect(), s = wrap.width / P.w;
  pop.innerHTML = '<button class="x" aria-label="Close">×</button>' + (j.slug ? '<img src="'+art(j)+'" alt="" onerror="'+fallbackArt+'">' : '') +
    '<h3>'+esc(j.title)+'</h3><div class="where">'+esc(j.where)+'</div><p>'+esc(j.hook || j.blurb)+'</p>' +
    (j.slug ? '<div class="row"><a class="btn small" href="'+j.play+'">Play</a>'+(j.desktop?'<span class="chip">Best on desktop</span>':'')+'<a href="#job-'+j.slug+'" data-real="'+j.slug+'" style="font-size:14px">The real job ↑</a></div>'
            : '<div class="row"><a class="btn small" href="#vote" data-v="'+j.id+'">Vote for this one</a></div>');
  pop.hidden = false;
  let px = x*s + 30, py = y*s - 120;
  if (px + 310 > wrap.width) px = x*s - 330;
  py = Math.max(8, Math.min(py, wrap.height - pop.offsetHeight - 8));
  pop.style.left = px+'px'; pop.style.top = py+'px';
  pop.querySelector('.x').onclick = () => { pop.hidden = true; if (active) active.classList.remove('on'); };
  const rj = pop.querySelector('[data-real]'); if (rj) rj.onclick = e => { e.preventDefault(); openReal(rj.dataset.real); };
  const v = pop.querySelector('[data-v]'); if (v) v.onclick = () => { pop.hidden = true; };
}
D.next.forEach(n => {
  const [x,y] = xy(n.lat,n.lon);
  if (D.jobs.some(j => { const [a,b] = xy(j.lat,j.lon); return Math.hypot(a-x,b-y) < 48; })) return; // too crowded; vote list still has it
  const g = el('g',{class:'ghostpin',transform:'translate('+x+','+y+')',tabindex:0},svg);
  el('circle',{r:12},g); el('text',{},g).textContent='?';
  el('title',{},g).textContent = n.title + ' (next job?)';
  g.onclick = () => openPop(n,x,y);
});
D.jobs.forEach(j => {
  const [x,y] = xy(j.lat,j.lon); const g = el('g',{class:'pin',transform:'translate('+x+','+y+')',tabindex:0,role:'button','aria-label':j.title},svg);
  el('circle',{r:18,class:'o'},g); el('text',{},g).textContent = j.n;
  const [dx,dy,anc,w] = LBL[j.slug]; const t = el('text',{x:dx,y:dy+5,'text-anchor':anc,class:'lbl'+(w?' w':'')},g); t.textContent = j.title;
  const go = () => { openPop(j,x,y); g.classList.add('on'); active = g; };
  g.onclick = go; g.onkeydown = e => { if (e.key==='Enter') go(); };
});
svg.addEventListener('click', e => { if (e.target === svg || e.target.tagName==='rect' || e.target.classList.contains('land')) { pop.hidden = true; if (active) active.classList.remove('on'); } });

// ---------- cards (with inline real-job facts) ----------
const thumb = j => THUMBS
  ? '<a class="thumb" href="'+j.play+'" aria-label="Play '+esc(j.title)+'"><img src="'+art(j)+'" alt="'+esc(j.title)+' gameplay" loading="lazy" onerror="'+fallbackArt+'"><video muted loop playsinline preload="none" data-src="clips/'+j.slug+'.mp4"></video><span class="playbadge">▶ Play</span></a>'
  : '<a href="'+j.play+'"><img class="art" src="'+art(j)+'" alt="'+esc(j.title)+' poster" loading="lazy" onerror="'+fallbackArt+'"></a>';
document.getElementById('cards').innerHTML = D.jobs.map(j =>
 '<article class="card" id="job-'+j.slug+'">' + thumb(j) +
 '<div class="body"><div class="num">No. '+j.n+'</div><h3>'+esc(j.title)+'</h3><div class="where">'+esc(j.where)+'</div><p>'+esc(j.hook)+'</p>' +
 '<div class="row"><a class="btn" href="'+j.play+'">Play</a>'+(j.desktop?'<span class="chip">Best on desktop</span>':'')+'</div>' +
 '<details class="realjob"><summary>How the real job works</summary><div class="emp">'+esc(j.employer)+'</div><ul>'+j.facts.map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul>' +
 (j.astra ? '<a class="astra" href="'+j.astra+'">See it on Astra Games, with the prompt →</a>' : '') +
 '</details></div></article>').join('');
if (THUMBS) {
  const start = v => { if (!v.src) v.src = v.dataset.src; v.play().then(() => v.closest('.thumb').classList.add('playing')).catch(()=>{}); };
  const stop = v => { v.pause(); v.closest('.thumb').classList.remove('playing'); };
  const thumbs = [...document.querySelectorAll('.thumb')];
  if (matchMedia('(hover: hover)').matches) {
    thumbs.forEach(t => { const v = t.querySelector('video'); t.closest('.card').addEventListener('mouseenter', () => { v.currentTime = 0; start(v); }); t.closest('.card').addEventListener('mouseleave', () => stop(v)); });
  } else {
    // touch: play whichever thumb is most in view
    const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector('video'); e.intersectionRatio > 0.7 ? start(v) : stop(v); }), {threshold:[0,0.7,1]});
    thumbs.forEach(t => io.observe(t));
  }
}
function openReal(slug){ const c = document.getElementById('job-'+slug); if (!c) return; c.querySelector('details').open = true; c.scrollIntoView({behavior:'smooth', block:'start'}); pop.hidden = true; }
const hm = location.hash.match(/^#(?:job|real)-(.+)$/); if (hm) setTimeout(() => openReal(hm[1]), 50);

// ---------- vote ----------
const VL = document.getElementById('voteList'), note = document.getElementById('voteNote');
const KEY = 'htbw-vote';
let counts = null;
function renderVotes(){
  const mine = localStorage.getItem(KEY); const total = counts ? Object.values(counts).reduce((a,b)=>a+b,0) : 0;
  VL.innerHTML = D.next.map(n => { const c = counts ? (counts[n.id]||0) : 0; const pct = total ? Math.round(100*c/total) : 0;
    return '<button class="vopt'+(mine===n.id?' mine':'')+'" data-id="'+n.id+'"><span class="bar" style="width:'+(mine&&total?pct:0)+'%"></span><span><b>'+esc(n.title)+'</b><small>'+esc(n.where)+'</small><span class="d">'+esc(n.blurb)+'</span></span><span class="pct">'+(mine&&total?pct+'%':'')+'</span></button>'; }).join('');
  VL.querySelectorAll('.vopt').forEach(b => b.onclick = () => vote(b.dataset.id));
}
async function load(){ if (!D.voteApi) return; try { const r = await fetch(D.voteApi); if (r.ok) counts = (await r.json()).counts; } catch(e){} }
let voting = false;
async function vote(id){
  if (voting) return;
  if (localStorage.getItem(KEY)) { note.textContent = 'You already voted. One job per person.'; return; }
  if (D.voteApi) {
    let ok = false; voting = true;
    try { const r = await fetch(D.voteApi, {method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({id})}); ok = r.ok; if (ok) counts = (await r.json()).counts; } catch(e){}
    voting = false;
    if (!ok) { note.textContent = "Couldn't send that just now. Try again in a minute?"; return; }
  }
  localStorage.setItem(KEY, id);
  note.textContent = "Noted. We'll build the winner.";
  renderVotes();
}
load().then(renderVotes);

// ---------- write-in ----------
const WF = document.getElementById('writein'), wiNote = document.getElementById('wiNote'), WKEY = 'htbw-writein';
WF.onsubmit = async e => {
  e.preventDefault();
  const txt = WF.job.value.trim().slice(0,120); if (!txt) return;
  const sent = JSON.parse(localStorage.getItem(WKEY) || '[]');
  if (sent.length >= 3) { wiNote.textContent = "That's three. We read every one, promise."; return; }
  let ok = false;
  if (D.voteApi) { try { const r = await fetch(D.voteApi, {method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({suggest: txt})}); ok = r.ok; } catch(e){} }
  if (!ok) { wiNote.textContent = "Couldn't send that just now. Try again in a minute?"; return; }
  sent.push(txt); localStorage.setItem(WKEY, JSON.stringify(sent));
  WF.job.value = ''; wiNote.textContent = 'Got it: "' + txt + '". If enough people want it, we build it.';
};
})();
