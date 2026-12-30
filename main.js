const $=sel=>document.querySelector(sel), all=sel=>[...document.querySelectorAll(sel)];
const icons={
 mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
 paper:'<path d="M5 3a1 1 0 0 1 1-1h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z M13 2v6h6M8 12h8m-8 4h6"/>',
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 chart:'<path d="M3 3v18h18M8 16v-5m5 5V5m5 11V8" stroke-width="2.2"/>',
 play:'<path fill="currentColor" stroke-width="2.7" d="M6.5 4 20 12 6.5 20Z"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
 replay:'<path d="M4 10a8.2 8.2 0 1 1 .65 6.4M4 4v6h6"/>',
 files:'<path d="M8 2h7l5 5v12H8zM15 2v5h5M11 11h6m-6 4h4M4 6v16h12"/>',
 grid:'<rect x="2.5" y="2.5" width="7.5" height="7.5" rx="1.4"/><rect x="14" y="2.5" width="7.5" height="7.5" rx="1.4"/><rect x="2.5" y="14" width="7.5" height="7.5" rx="1.4"/><rect x="14" y="14" width="7.5" height="7.5" rx="1.4"/>',
 pin:'<path d="M20.2 10c0 5.7-8.2 12.4-8.2 12.4S3.8 15.7 3.8 10a8.2 8.2 0 1 1 16.4 0Z"/><circle cx="12" cy="10" r="3.1"/>',
 search:'<circle cx="10.5" cy="10.5" r="8"/><path d="m16.5 16.5 5.5 5.5M7 11l2.3 2.3 4.8-5.2"/>'};
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65">'+icons[name]+'</svg>';
all('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const menu=$('#menu'),links=$('#links');
function toggle(open){links.classList.toggle('shown',open);menu.setAttribute('aria-expanded',open);menu.innerHTML=icon(open?'close':'menu')}
menu.onclick=()=>toggle(!links.classList.contains('shown'));document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function nav(){let active=0;all('nav a').forEach((el,i)=>{if($(el.hash).getBoundingClientRect().top<innerHeight*.33)active=i});
if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)active=all('nav a').length-1;
all('nav a').forEach((a,i)=>a.classList.toggle('active',i===active))}
window.addEventListener('scroll',nav,{passive:true});nav();
const dlg=$('dialog');
all('.figure-open').forEach(b=>b.onclick=()=>{dlg.showModal();dlg.scrollTop=0});
dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}};
const bib=$('#cite').textContent, prose='Hossain, M. S., L. Li, J. A. Perkins, J. Meyer, J. Clary, and R. Gomez. 2027. “'+$('#title').textContent+'.” Poster accepted for the 106th Transportation Research Board Annual Meeting, Washington, D.C. TRBAM-27-06861.';

let copyTimer,copyText="Copy BibTeX";
const label=$('#copy span');
all('.cite-controls [aria-pressed]').forEach((btn,i)=>btn.onclick=()=>{
 clearTimeout(copyTimer);pressed('.cite-controls [aria-pressed]',i);
 $('#cite').textContent=i?prose:bib;$('#cite').classList.toggle('prose',!!i);
 label.textContent=copyText=i?'Copy citation':'Copy BibTeX'
});
$('#copy').onclick=async()=>{
 clearTimeout(copyTimer);
 try{await navigator.clipboard.writeText($('#cite').textContent);label.textContent='Copied'}
 catch{const range=document.createRange();range.selectNodeContents($('#cite'));window.getSelection().removeAllRanges();window.getSelection().addRange(range);label.textContent='Text selected'}
 copyTimer=setTimeout(()=>label.textContent=copyText,2300)
};
const samples=[
 {code:'Red Light Running',text:'The amber sedan entered the intersection against a red light and struck the white car. The driver of the sedan stated that she was <mark>reading a text message</mark> as she approached the signal.',options:['Speeding','Distracted Driving','Visual Obstruction'],key:1,why:'Reading a text suggests distracted driving. The officer recorded the red light violation, but the narrative adds a second detail worth reviewing.'},
 {code:'Distracted Driving',text:'The driver looked down at the navigation screen just before striking the stopped vehicle. He told the officer he had been <mark>traveling 50 mph in a 35 mph zone</mark>.',options:['Speeding','Red Light Running','No additional factor'],key:0,why:'The reported speed exceeded the posted limit. Speeding is worth reviewing alongside distracted driving.'},
 {code:'Failure to Yield',text:'The pickup turned left across the path of an oncoming car. The driver stated that <mark>she saw the car but thought she had time to turn</mark>.',options:['Visual Obstruction','Distracted Driving','No additional factor'],key:2,why:'The narrative supports failure to yield, which is already recorded. It gives no evidence of distraction or an obstructed view.'}];
const pressed=(sel,k)=>all(sel).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));
function sample(i){
 const s=samples[i];pressed('.cases button',i);$('#codes').innerHTML='<span>'+s.code+'</span>';$('#story').innerHTML=s.text;$('#story').classList.remove('show');$('#answers').replaceChildren();$('#feedback').textContent='';$('#nextcase').hidden=true;
 s.options.forEach((op,j)=>{let b=document.createElement('button');b.textContent=op;$('#answers').append(b);b.onclick=()=>{
 all('#answers button').forEach((el,k)=>{el.className=k===s.key?'correct':k===j?'wrong':'';el.classList.toggle('chosen',k===j);el.setAttribute('aria-pressed',k===j)});
 $('#story').classList.add('show');$('#feedback').innerHTML='<strong>'+(j===s.key?'Correct. ':'Reference answer • '+s.options[s.key]+'. ')+'</strong>'+s.why;$('#nextcase').hidden=false;
 }});
 $('#nextcase').textContent=i===2?'Start again':'Next example';$('#nextcase').onclick=()=>{sample((i+1)%3);$('.cases [aria-pressed=true]').focus({preventScroll:true});$('.cases').scrollIntoView({block:'center'})}
}
all('.cases button').forEach((b,i)=>b.onclick=()=>sample(i));sample(0);
// Table 3. Only the evaluated budgets in the operational range are selectable.
const data=[[5,46,45,15.20,6.76,5.01],[10,92,86,29.05,15.20,10.03],[20,183,162,54.73,28.04,19.90],[30,275,229,77.36,40.54,29.95],[40,366,276,93.24,54.39,39.93]];
$('#compare').innerHTML=['Confidence ranking','Uncertainty ranking','Random review'].map(label=>'<div class="row"><span>'+label+'<strong></strong></span><div class="track"><div></div></div></div>').join('');
function budget(i){
 let [,n,k,c,u,r]=data[i];pressed('.budget button',i);$('#share').textContent=c.toFixed(2)+'%';$('#summary').textContent='The '+n+' highest-ranked reports contained '+k+' of the 296 additional factors. Random selection covered about '+Math.round(r*2.96)+' on average.';
 all('.row').forEach((e,j)=>{let v=[c,u,r][j].toFixed(2)+'%';e.querySelector('strong').textContent=v;e.querySelector('.track div').style.width=v})
}
data.forEach(([v],i)=>{let b=document.createElement('button');b.textContent=v+'%';b.onclick=()=>budget(i);$('.budget .choices').append(b)});budget(2);
const points=[[458,244,404,'53.28','82.43'],[157,133,157,'84.71','44.93'],[93,85,93,'91.40','28.72']];
function mode(i){
 let [n,m,h,p,r]=points[i];pressed('#modes button',i);
 $('#explain').textContent=(i?'The team set a '+(i===1?'80':'90')+'% precision target on validation data. Suggestions had to meet both the factor threshold and the additional cutoff.':'Each factor has its own threshold, chosen on validation data. This setting finds the most factors and sends the most suggestions for review.').replace('a 80','an 80');
 $('#issued').textContent=n+' suggestions across '+h+' reports';$('#matched').textContent=m+' matched the reference';$('#other').textContent=(n-m)+' unmatched';
 $('#dots').innerHTML=Array.from({length:458},(_,j)=>'<span class="'+(j<m?'':j<n?'miss':'off')+'"></span>').join('');
 $('#scores').innerHTML='<span>Precision <b>'+p+'%</b></span><span>Recall <b>'+r+'%</b></span>'
}
all('#modes button').forEach((b,i)=>b.onclick=()=>mode(i));mode(0);
// The hand-built intersection uses a 68 m orthographic field of view.
// Ground coordinates match the projection of the 3D street render.
const canvas=$('#traffic'),ctx=canvas.getContext('2d'),seek=$('#seek'),play=$('#play');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let time=reduce.matches?1:.18,playing=!reduce.matches,prev=0,visible=true,frame;
const cars=['white','amber'].map(x=>{let image=new Image();image.src=x+'.png';return image});
const xy=(x,y,z=0)=>[500+(.8*x+.6*y)*1000/68,500+(.6*x-.8*y)*.83205*1000/68-z*.5547*1000/68];
function glow(X,Y,r,col,opacity){
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=opacity;
 let g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');ctx.fillStyle=g;ctx.fillRect(X-r,Y-r,2*r,2*r);ctx.restore()
}
function stroke(from,to,color,width,dash=[]){
 ctx.beginPath();ctx.moveTo(...from);ctx.lineTo(...to);ctx.lineWidth=width;ctx.strokeStyle=color;ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([])
}
function ring(pt,r,color,w){
 ctx.beginPath();ctx.ellipse(...pt,r,.832*r,0,0,Math.PI*2);ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke()
}
function draw(){
 let t=time,scale=canvas.width/1000;
 ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,1000,1000);
 seek.value=100*t;seek.style.background='linear-gradient(to right,#ffbd32 '+t*100+'%,#5b6875 '+t*100+'%)';
 let meet=xy(1.8,1.8),d=4.2+14.3*(1-t);
 for(let i=0;i<4;i++){
  for(let lane of [1.8,5.4]){
   let a=i*Math.PI/2;let pos=xy(10.15*Math.cos(a)-lane*Math.sin(a),10.15*Math.sin(a)+lane*Math.cos(a),i%2?4.86:5.62);
   glow(...pos,10,i%2?'#14efba':'#ff2b0e',.54)
  }
 }
 let colors=['#46e2ff','#ffb51d'];
 let tracks=[v=>xy(1.8,1.8-v),v=>xy(1.8+v,1.8)];
 for(let i=0;i<2;i++){
  let col=colors[i],at=tracks[i],p=at(d),tail=at(29),g=ctx.createLinearGradient(...tail,...p);
  g.addColorStop(0,col+'00');g.addColorStop(1,col);
  ctx.save();ctx.lineCap='round';ctx.shadowBlur=15;ctx.shadowColor=col;
  stroke(tail,p,g,5);stroke(tail,p,g,2);stroke(p,meet,col,2,[5,6]);ctx.restore()
 }
 glow(...meet,42,'#ff9c0d',.44);
 ring(meet,30,'#ffbe3877',1.7);ring(meet,20,'#ffbc32',2);ring(meet,6,'#ffce54',5);
 for(let i=0;i<2;i++){
  let col=colors[i],at=tracks[i],p=at(d),car=cars[i],ang=i?.558:-.838;
  glow(...at(d-2.95),37,'#b4e7ff',.47);glow(...at(d+2.45),20,'#ff4117',.5);
  ctx.save();ctx.translate(...p);ctx.rotate(ang);ctx.shadowColor='#000e';ctx.shadowBlur=14;ctx.fillStyle='#0009';ctx.fillRect(-31,-13,60,27);ctx.shadowBlur=0;
  for(let s of [-1,1])for(let l of [-1,1]){
   let pt=[s*41,l*25];stroke([pt[0]-s*10,pt[1]],pt,col,2);stroke([pt[0],pt[1]-l*9],pt,col,2)
  }
  ctx.restore();
  if(car.naturalWidth)ctx.drawImage(car,p[0]-58.825,p[1]-58.825,117.65,117.65);
 }
}
function animate(ts){
 if(prev)time=Math.min(1,time+Math.min(100,ts-prev)/8500);
 prev=ts;draw();
 if(time>=1){togglePlay(false);return}
 if(visible&&playing)frame=requestAnimationFrame(animate);
}
function togglePlay(next){
 cancelAnimationFrame(frame);prev=0;playing=next;
 if(playing&&time>=1)time=0;
 if(playing&&visible)frame=requestAnimationFrame(animate);
 play.innerHTML=icon(playing?'pause':'play');play.setAttribute('aria-label',playing?'Pause animation':time>=1?'Replay animation':'Play animation');
}
seek.oninput=()=>{time=Number(seek.value)/100;togglePlay(false);draw()};
play.onclick=()=>togglePlay(!playing);$('#replay').onclick=()=>{time=0;togglePlay(true)};
cars.forEach(c=>c.onload=draw);draw();togglePlay(playing);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;togglePlay(playing)}).observe(canvas);
reduce.addEventListener('change',e=>{if(e.matches){time=1;togglePlay(false);draw()}});
