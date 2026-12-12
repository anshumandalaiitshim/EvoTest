const names=['Maximum subarray','First zero · binary search','Non-adjacent sum']
const patterns=[/kadane|maxsubarray|maximumsubarray|maxendinghere|currentmax=max\(/,/binarysearch|lowerbound|firstzero|while.{0,120}mid=.{0,80}(?:>>|\/2)/,/houserobber|nonadjacent|rob\(|prev2.{0,150}prev1/]
function add(name,pattern,goal,ref,...variants){
 names.push(name);patterns.push(pattern)
 labs.push([goal,ref,[],...variants.map(([label,why,f])=>[label,why,f])])
}
function lis(a,weak=false){
 let tails=[]
 for(let x of a){let i=tails.findIndex(y=>weak?y>x:y>=x);tails[i<0?tails.length:i]=x}
 return tails.length
}
function streak(a,ok){let n=1,b=1;for(let i=1;i<a.length;i++){n=ok(a[i-1],a[i])?n+1:1;b=Math.max(b,n)}return b}
add('Increasing subsequence',/lengthoflis|longestincreasingsubsequence|lis\(|tails.{0,150}(?:bisect|lowerbound)|(?:bisect|lowerbound).{0,150}tails/,'Length of the longest strictly increasing subsequence.',lis,
 ['Allow ties','Equal values cannot extend a strict increase.',a=>lis(a,true)],
 ['Contiguous only','A subsequence can skip elements.',a=>streak(a,(x,y)=>x<y)],
 ['Sort first','Sorting loses the original order.',a=>new Set(a).size],
 ['Reverse order','Decreasing sequences solve the opposite problem.',a=>lis([...a].reverse())])
function water(a){let l=0,r=a.length-1,h=0,s=0;while(l<=r){let x=a[l]<a[r]?a[l++]:a[r--];h=Math.max(h,x);s+=h-x}return s}
const heights=a=>a.map(Math.abs)
add('Trapping rain water',/traprain|trap\(|rainwater|leftmax.{0,150}rightmax/,'Total trapped water using absolute values as heights.',a=>water(heights(a)),
 ['One wall','Water requires a wall on both sides.',a=>{let h=0;return sum(heights(a).map(x=>(h=Math.max(h,x))-x))}],
 ['Global peak','The tallest bar cannot bound both ends.',a=>Math.max(...heights(a))*a.length-sum(heights(a))],
 ['Skip first wall','The first bar can contain a pool.',a=>water(heights(a.slice(1)))],
 ['Signed heights','Negative inputs encode positive heights.',water])
function profit(a){let m=Infinity,b=0;for(let x of a){m=Math.min(m,x);b=Math.max(b,x-m)}return b}
add('Stock profit',/maxprofit|buyandsellstock|minprice.{0,150}profit/,'Best profit from one buy followed by one sale, or zero.',profit,
 ['Ignore order','Purchase must precede the sale.',a=>Math.max(...a)-Math.min(...a)],
 ['Multiple sales','Only one transaction is allowed.',a=>pos(a.slice(1).map((x,i)=>x-a[i]))],
 ['Buy immediately','A later entry may cost less.',a=>Math.max(...a)-a[0]],
 ['Sell at end','An earlier sale can pay more.',a=>a.at(-1)-Math.min(...a)])
function pairs(a,pred){let n=0;for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)if(pred(a[j],a[i]))n++;return n}
add('Inversion count',/countinversion|inversioncount|inversions|invcount/,'Count pairs i < j with a[i] > a[j].',a=>pairs(a,(x,y)=>x>y),
 ['Count ties','Equal pairs are ordered.',a=>pairs(a,(x,y)=>x>=y)],
 ['Reverse test','Increasing pairs are already ordered.',a=>pairs(a,(x,y)=>x<y)],
 ['Adjacent only','Distant pairs also contribute.',a=>a.filter((x,i)=>x<a[i-1]).length],
 ['Unique values','Each index contributes separately.',a=>pairs([...new Set(a)],(x,y)=>x>y)])
add('Two sum',/twosum|pairwithsum|target-(?:nums|arr|x)/,'Does any pair of distinct indices sum to zero? Return 1 or 0.',a=>+a.some((x,i)=>a.indexOf(-x,i+1)>=0),
 ['Reuse index','A single zero cannot pair with itself.',a=>+a.some(x=>a.includes(-x))],
 ['Reject zero','Two zeros form a valid pair.',a=>+a.some(x=>x!==0&&a.includes(-x))],
 ['Neighbours only','The pair can be separated.',a=>+a.some((x,i)=>x===-a[i-1])],
 ['First only','Neither member needs to be first.',a=>+a.slice(1).includes(-a[0])])
function zero(a,init=1){let m=new Map([[0,init]]),s=0,n=0;for(let x of a){s+=x;let c=m.get(s)||0;n+=c;m.set(s,c+1)}return n}
add('Zero-sum subarrays',/subarraysum|zerosum|prefixsum|prefixfreq/,'Count contiguous nonempty ranges summing to zero.',zero,
 ['Missing empty prefix','The initial prefix accounts for ranges starting at index zero.',a=>zero(a,0)],
 ['Only singles','Opposite values can cancel.',a=>a.filter(x=>!x).length],
 ['Existence only','All matching ranges count.',a=>+!!zero(a)],
 ['Prefix only','Valid ranges may start later.',a=>{let s=0;return a.filter(x=>(s+=x)===0).length}])
function gcd(x,y){while(y)[x,y]=[y,x%y];return Math.abs(x)}
add('Euclidean GCD',/gcd|greatestcommondivisor|euclid|while\(b\).{0,150}a%b/,'Nonnegative greatest common divisor of all values. All zeros give zero.',a=>a.reduce(gcd,0),
 ['First pair','Later elements can reduce the divisor.',a=>gcd(a[0],a[1]||0)],
 ['Minimum','The smallest magnitude need not divide the rest.',a=>Math.min(...heights(a))],
 ['Zero stops','A zero leaves the running divisor unchanged.',a=>a.includes(0)?0:a.reduce(gcd,0)],
 ['Seed one','One forces the divisor to stay one.',a=>a.reduce(gcd,1)])
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
add('Prime counting',/isprime|countprimes|sieve|primality/,'Count prime entries, including repeated occurrences.',a=>a.filter(prime).length,
 ['Include one','One has only one positive divisor.',a=>a.filter(x=>x===1||prime(x)).length],
 ['Odd only','Two is an even prime.',a=>a.filter(x=>x%2&&prime(x)).length],
 ['Distinct only','Repeated primes count separately.',a=>new Set(a.filter(prime)).size],
 ['Absolute value','Negative numbers are excluded.',a=>heights(a).filter(prime).length])
function consecutive(a){let s=new Set(a),best=0;for(let x of s)if(!s.has(x-1)){let y=x;while(s.has(y))y++;best=Math.max(best,y-x)}return best}
const sorted=a=>[...a].sort((x,y)=>x-y)
add('Longest consecutive sequence',/longestconsecutive|currentstreak|longeststreak/,'Length of the longest set of consecutive integers in any order.',consecutive,
 ['Keep order','Reordering is allowed.',a=>streak(a,(x,y)=>y===x+1)],
 ['Break on ties','Duplicates can be ignored.',a=>streak(sorted(a),(x,y)=>y===x+1)],
 ['Count ties','Each value counts once.',a=>streak(sorted(a),(x,y)=>y<=x+1)],
 ['Ignore gaps','Missing integers break a run.',a=>new Set(a).size])
function distinct(a){let seen=new Map(),l=0,b=0;for(let i=0;i<a.length;i++){l=Math.max(l,(seen.get(a[i])??-1)+1);seen.set(a[i],i);b=Math.max(b,i-l+1)}return b}
add('Distinct sliding window',/lengthoflongestsubstring|longestdistinct|slidingwindow|lastseen/,'Longest contiguous range with no repeated values.',distinct,
 ['Global set','Distinct values may never share a valid window.',a=>new Set(a).size],
 ['Adjacent only','Separated duplicates also invalidate the window.',a=>streak(a,(x,y)=>x!==y)],
 ['Prefix only','The best window can start later.',a=>{let i=a.findIndex((x,j)=>a.indexOf(x)<j);return i<0?a.length:i}],
 ['Drop first','The first value can extend the best window.',a=>distinct(a.slice(1))])
function majority(a){let c,n=0;for(let x of a){if(!n)c=x;n+=x===c?1:-1}return + (a.filter(x=>x===c).length>a.length/2)}
add('Majority vote',/majorityelement|boyermoore|majorityvote|candidate.{0,150}votes/,'Return 1 if a value occupies more than half the array, otherwise 0.',majority,
 ['Allow half','Exactly half is insufficient.',a=>+a.some(x=>a.filter(y=>x===y).length>=a.length/2)],
 ['First candidate','A majority may begin later.',a=>+(a.filter(x=>x===a[0]).length>a.length/2)],
 ['Any repeat','Two matches can be a minority.',a=>+(new Set(a).size<a.length)],
 ['Absolute values','Opposite signs represent distinct values.',a=>majority(heights(a))])
function jumps(a){let reach=0;for(let i=0;i<=reach&&i<a.length;i++)reach=Math.max(reach,i+Math.abs(a[i]));return +(reach>=a.length-1)}
add('Jump game',/canjump|jumpgame|farthest|maxreach/,'Can you reach the last index? Each absolute value is a maximum forward jump. Return 1 or 0.',jumps,
 ['First jump only','Multiple jumps can reach the end.',a=>+(Math.abs(a[0])>=a.length-1)],
 ['Any zero blocks','A jump can clear a zero.',a=>+a.slice(0,-1).every(Boolean)],
 ['Always jump farthest','A shorter jump can avoid a dead end.',a=>{let i=0;while(i<a.length-1&&a[i])i+=Math.abs(a[i]);return +(i>=a.length-1)}],
 ['Total distance','Unreachable positions cannot help.',a=>+(sum(heights(a))>=a.length-1)])
function identify(text){
 const s=text.slice(0,30000).replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|#[^\n]*/g,'').toLowerCase().replace(/[\s_]/g,'')
 return patterns.flatMap((p,i)=>p.test(s)?[i]:[])
}
