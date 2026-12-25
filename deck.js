let current, frameId;
const tone = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
const time = s => s.toFixed(2).padStart(5,'0');

// Print a small, deterministic topographic sleeve from this clip's envelope.
function sleeve(d) {
  const ctx=$('art').getContext('2d');
  ctx.fillStyle=tone;ctx.fillRect(0,0,440,440);
  const phase=d.id.charCodeAt(0)*.27+Number(d.id.slice(1))*.05;
  ctx.save();ctx.translate(220,223);ctx.rotate(-.36);
  ctx.lineWidth=2.4;ctx.strokeStyle='#211415';
  for(let z=0;z<50;z++) {
    ctx.beginPath();
    for(let i=0;i<144;i++) {
      const t=i/143, u=z/49;
      const v=(d.wave[Math.max(0,i-1)]+2*d.wave[i]+d.wave[Math.min(143,i+1)])/4;
      const height=Math.sin(Math.PI*t)*(38+80*v);
      const x=(t-.5)*355+30*Math.cos(3*u+phase)*Math.sin(Math.PI*t);
      const y=(u-.5)*250+height*Math.sin(t*7+phase+u*4.5)*.81;
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.stroke();
  }
  ctx.restore();
}
function progress(ratio) {
  if(!current)return;
  $('seek').value=Math.round(ratio*1000);
  $('elapsed').textContent=time(ratio*current.duration)+' / '+time(current.duration)+' s';
  const c=$('large'), ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);
  current.wave.forEach((v,i)=>{
    const h=Math.max(4,v*184);
    ctx.fillStyle=i/144<ratio?'#f4f4f2':tone;
    ctx.fillRect(i*c.width/144,94-h/2,7,h);
  });
  if(ratio>0){ctx.fillStyle='#fff';ctx.fillRect(ratio*c.width-1,0,3,188)}
}
function tick(a) {
  cancelAnimationFrame(frameId);
  function update(){if(audio!==a)return;progress(Math.min(1,a.currentTime/current.duration));if(!a.ended)frameId=requestAnimationFrame(update)}
  update();
}
function showTrack(d) {
  document.querySelector('.current')?.classList.remove('current');
  current=d;$('deck').hidden=!d;
  if(!d)return;
  $(d.id).classList.add('current');$('title').textContent=d.label;
  $('meta').textContent=d.id+' / '+d.category;
  $('ruler').replaceChildren();
  for(let i=0;i<=4;i++){
    const label=document.createElement('span');label.textContent=time(i*d.duration/4);$('ruler').append(label);
  }
  sleeve(d);progress(0);
  const idx=items.indexOf(d);$('back').disabled=idx===0;$('forward').disabled=idx===items.length-1;
}
function step(delta){
  const i=items.indexOf(current)+delta;
  if(!items[i])return;
  if(Math.floor(i/size)!==page){page=Math.floor(i/size);render()}
  play(items[i]);
}
$('mainplay').onclick=()=>audio?stop():play(current);
$('back').onclick=()=>step(-1);$('forward').onclick=()=>step(1);
$('seek').oninput=e=>{const r=e.target.value/1000;progress(r);if(audio)audio.currentTime=r*current.duration};
$('seek').onchange=e=>{if(!audio)play(current,-1,current.duration*e.target.value/1000)};
let lastVolume=80;
$('level').oninput=()=>{
  const level=Number($('level').value);if(level)lastVolume=level;
  $('mute').innerHTML=level?icons.Volume2:icons.VolumeX;$('mute').title=level?'Mute':'Unmute';
  if(audio)audio.volume=level/100;
};
$('mute').onclick=()=>{$('level').value=Number($('level').value)?0:lastVolume;$('level').oninput()};
