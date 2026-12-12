const $=id=>document.getElementById(id),v=id=>+$ (id).value
for(let x=0;x<480;x+=6){
let y=Math.sin(x/39)*35
$('dna').innerHTML+='<g opacity="'+(.2+.8*x/480)+'"><path stroke="#8875db" d="M'+x+' '+(45-y)+'v'+2*y+'"/><circle cx="'+x+'" cy="'+(45-y)+'" r="2.8" fill="#57ebc1"/><circle cx="'+x+'" cy="'+(45+y)+'" r="2.8" fill="#b098ff"/></g>'}
let run,timer,end,paused=false
function draw(){
let c=$('plot'),w=c.clientWidth,h=260
c.width=w*2;c.height=h*2
let ctx=c.getContext('2d');ctx.scale(2,2)
let x=i=>33+(w-48)*i/end,y=f=>230-f*18
ctx.font='11px monospace';ctx.fillStyle='#9ca2bd'
for(let i=0;i<=12;i+=3){ctx.fillText(i,5,y(i)+4);ctx.fillRect(32,y(i),w-46,.25)}
for(let i=0;i<=end;i+=Math.ceil(end/5))ctx.fillText(i,x(i)-7,251)
for(let [k,col] of [['average','#b098ff'],['best','#57ebc1']]){
ctx.beginPath();let X,Y
run.history.forEach((r,i)=>ctx.lineTo(X=x(i),Y=y(r[k])))
ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.stroke()
ctx.lineTo(X,230);ctx.lineTo(33,230)
let g=ctx.createLinearGradient(0,Y,0,230);g.addColorStop(0,col+'35');g.addColorStop(1,col+'00');ctx.fillStyle=g;ctx.fill()
ctx.beginPath();ctx.arc(X,Y,4,0,7);ctx.fillStyle=col;ctx.fill()}}
function render(){
compareRun()
$('heading').textContent=run.algorithm+' · Counterexamples'
let n=run.history.length-1,r=run.history[n]
$('state').textContent=timer?'● Running':paused?'Paused':'✓ Complete'
$('stats').innerHTML=['Generation','Cases tested','Best fitness','Bugs found'].map((s,i)=>'<article><small>'+s+'</small><b>'+[n+' / '+end,((n+1)*run.size).toLocaleString(),r.best.toFixed(2),r.caught+' / '+run.targets.length][i]+'</b></article>').join('')
run.found.forEach((m,i)=>{
let d=$('rows').children[i]
if(d.innerHTML&&(!m||d.dataset.ready))return
d.innerHTML='<summary><span>'+run.targets[i]+'</span>'+(m?'<em>Gen '+m.generation+'</em><code>['+m.input.join(', ')+']</code>':'<span>—</span><small>Undetected</small>')+'</summary><p>'+labs[run.problem][3+i][1]+'</p>'+(m?'<p>Expected <em>'+m.expected+'</em> &nbsp; Actual <code>'+m.actual+'</code></p><p>Original array <code>['+m.original.join(', ')+']</code></p>':'')
if(m)d.dataset.ready=1})
draw()}
function reset(){
let a=$('initial').value.trim(),p=$('problem').selectedIndex
let arrays=a?a.split('\n').map(s=>s.trim().split(/\s+/).map(x=>/^-?\d+$/.test(x)?+x:NaN)):[]
if(arrays.length>v('size')||arrays.some(b=>b.length>48||b.some((x,i)=>!(Math.abs(x)<=100)||p===1&&x<b[i-1]))){
$('error').textContent='Check array limits, sorting and population size.';return false}
$('error').textContent=''
end=v('limit');run=evolve(p,v('size'),v('rate')/100,v('seed'),arrays)
$('rows').innerHTML='<details></details>'.repeat(run.targets.length)
return true}
function lock(on){$('replay').disabled=on;$('detect').disabled=on;document.querySelectorAll('input,textarea,select').forEach(el=>el.disabled=on)}
$('config').onsubmit=e=>{
e.preventDefault()
if(timer){clearInterval(timer);timer=null;paused=true;lock(false);$('start').textContent='▶ Resume';render();return}
if(!paused&&!reset())return
paused=false;lock(true);$('start').textContent='Ⅱ Pause'
timer=setInterval(()=>{run.step()
if(run.history.length>end){clearInterval(timer);timer=null;lock(false);$('start').textContent='▶ Run again'}render()},Math.min(145,12000/end))
render()}
$('config').oninput=e=>{if(e.target.id==='snippet')return;paused=false;$('start').textContent='▶ Start evolution';$('percent').textContent=v('rate')+'%';$('goal').textContent=labs[$('problem').selectedIndex][0];$('state').textContent='Previous run'}
$('exporter').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...run,generations:end},null,2)],{type:'application/json'}));a.download='evotest-'+run.seed+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
$('problem').replaceChildren(...names.map(name=>new Option(name)))
$('detect').onclick=()=>{
const ids=identify($('snippet').value)
$('matches').textContent=ids.length?'Suggested suites. Select one and start evolution.':'No clear match. Select a problem manually.'
for(const id of ids){
const b=document.createElement('button')
b.type='button';b.textContent=names[id]
b.onclick=()=>{if(timer)return;$('problem').selectedIndex=id;$('problem').dispatchEvent(new Event('input',{bubbles:true}));$('matches').textContent='Selected '+names[id]+'. Runs use built-in code.'}
$('matches').append(document.createElement('br'),b)
}}
for(const row of benchmark)$('trial').add(new Option(names[row.problem]+' · seed '+row.seed))
function compareRun(){
 const ref=benchmark[$('trial').selectedIndex]
 const same=ref.problem===run.problem&&ref.seed===run.seed&&run.size===48&&run.rate===.15&&end===40&&!run.initial.length
 const match=same&&run.history.every((r,i)=>r.caught===ref.history[i].caught&&Math.abs(r.best-ref.history[i].best)<1e-8&&Math.abs(r.average-ref.history[i].average)<1e-8)
 $('comparison').textContent='Recorded detections · '+ref.history[0].caught+' → '+ref.history[40].caught+' of '+(labs[ref.problem].length-3)+'   /   '+(!same?'Replay to compare this run.':match?'Fitness and detection counts match through generation '+(run.history.length-1):'Results differ from the saved record.')
}
$('trial').onchange=compareRun
$('replay').onclick=()=>{
 const ref=benchmark[$('trial').selectedIndex]
 paused=false
 $('problem').selectedIndex=ref.problem
 $('seed').value=ref.seed
 $('size').value=48
 $('rate').value=15
 $('limit').value=40
 $('initial').value=''
 $('problem').dispatchEvent(new Event('input',{bubbles:true}))
 $('config').requestSubmit()
}
reset();$('goal').textContent=run.goal;for(let i=0;i<end;i++)run.step();render();window.onresize=draw
