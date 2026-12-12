function kadane(a){let end=-Infinity,best=-Infinity;for(let x of a){end=Math.max(x,end+x);best=Math.max(best,end)}return best}
function first(a){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m]<0)l=m+1;else r=m}return a[l]===0?l:-1}
function dp(a){let prev=0,best=0;for(let x of a)[prev,best]=[best,Math.max(best,prev+x)];return best}
const sum=a=>a.reduce((s,x)=>s+x,0),pos=a=>sum(a.filter(x=>x>0))
const labs=[
['Find the largest sum of a nonempty contiguous subarray.',kadane,[[1,2,3],[-2,3,1]],
['Empty subarray','Starting at zero hides the best negative sum when every element is negative.',a=>Math.max(0,kadane(a)),[-9,-7,-4,-8]],
['Skip last element','The best range can end at the final element.',a=>a.length===1?a[0]:kadane(a.slice(0,-1)),[-1,4,6]],
['Ignore gaps','Adding every positive value skips gaps inside the required contiguous range.',a=>Math.max(...a)>0?pos(a):Math.max(...a),[3,-4,5]],
['Prefix only','A negative prefix may need to be discarded.',a=>{let s=0;return Math.max(...a.map(x=>s+=x))},[-8,4]],
['Reset on negative','A small negative can connect two profitable runs.',a=>{let s=0;return Math.max(...a.map(x=>s=x<0?x:Math.max(0,s)+x))},[5,-1,5]],
['Single element','Several consecutive positives can beat the largest element.',a=>Math.max(...a),[2,4]]],
['Return the first zero’s index in a sorted array, or −1 if absent.',first,[[-1,0,1],[1,2]],
['Last match','Duplicate zeros require the leftmost match.',a=>a.lastIndexOf(0),[-1,0,0,1]],
['One-based index','Valid positions start at zero.',a=>first(a)<0?-1:first(a)+1,[0]],
['Skip first','Index zero can hold the only match.',a=>a.indexOf(0,1),[0,1]],
['Skip last','The last position must also be searched.',a=>first(a.slice(0,-1)),[-1,0]],
['Insertion point','The first positive number is not a zero.',a=>a.findIndex(x=>x>=0),[2]],
['Missing sentinel','Index zero is a valid answer and cannot signal absence.',a=>Math.max(0,first(a)),[-2]]],
['Maximise the sum of non-adjacent elements. Empty selections are allowed.',dp,[[2,1,3],[4]],
['Allow neighbours','Adjacent positives cannot both be taken.',pos,[3,4]],
['Fixed parity','Optimal picks can switch parity across a gap.',a=>Math.max(...[0,1].map(k=>pos(a.filter((x,i)=>i%2===k)))),[5,0,0,5]],
['Force selection','All negatives make an empty selection optimal.',a=>dp(a)||Math.max(...a),[-2]],
['Skip first','The first value may dominate its neighbour.',a=>dp(a.slice(1)),[4,2]],
['Skip last','The final value can improve the optimum.',a=>dp(a.slice(0,-1)),[1,4]],
['Single pick','Separated positives can be combined.',a=>Math.max(0,...a),[3,1,4]]]]
function shrink(a,bad){
for(let n=Math.floor(a.length/2);n;n=Math.floor(n/2)){
for(let i=0;i+n<=a.length;){let b=a.slice(0,i).concat(a.slice(i+n));if(b.length&&bad(b))a=b;else i++}}
return a}
function evolve(problem,size,rate,seed,initial){
const [goal,ref,,...bugs]=labs[problem],history=[],found=Array(bugs.length).fill(null)
let state=seed,rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296),pick=n=>Math.floor(rand()*n)
const normalize=a=>(problem===1?a.sort((x,y)=>x-y):a)
let population=Array.from({length:size},(_,i)=>initial?.length?[...initial[i%initial.length]]:normalize(Array.from({length:4+pick(6)},()=>1+pick(8))))
function step(){
let scores=population.map(a=>{
let expected=ref(a),fitness=0
bugs.forEach(([name,why,f],j)=>{
let delta=Math.abs(f(a)-expected)
if(!delta)return
fitness+=1+Math.min(1,delta/100)
if(!found[j]){
let input=shrink(a,b=>ref(b)!==f(b))
found[j]={name,why,generation:history.length,original:a,input,expected:ref(input),actual:f(input)}
}})
return {a,fitness}
}).sort((a,b)=>b.fitness-a.fitness)
history.push({best:scores[0].fitness,average:scores.reduce((s,x)=>s+x.fitness,0)/size,caught:found.filter(Boolean).length})
let parent=()=>scores[pick(size/3|0)].a
population=Array.from({length:size},(_,i)=>{
if(i<2)return scores[i].a
if(i===size-1&&rand()<rate)return [pick(201)-100]
let x=parent(),y=parent(),a=x.slice(0,1+pick(x.length)).concat(y.slice(pick(y.length+1))).slice(0,48)
for(let j=0;j<a.length;j++)if(rand()<rate)a[j]=[0,-a[j],pick(201)-100,a[pick(a.length)]][pick(4)]
if(a.length>1&&rand()<rate)a.splice(pick(a.length),1+pick(a.length-1))
return normalize(a)})
}
step()
return {algorithm:names[problem],problem,size,rate,seed,initial,goal,history,found,step,targets:bugs.map(b=>b[0])}}
