const samples=['kadane','binary_search','house_robber','lengthOfLIS','trapRainWater','maxProfit','inversion_count','twoSum','subarraySum','gcd','isPrime','longestConsecutive','lengthOfLongestSubstring','majorityElement','canJump']
for(let p=0;p<labs.length;p++){
 if(!identify(samples[p]).includes(p))throw Error(samples[p])
 let seen=new Set
 for(let seed=1;seed<=8;seed++){
 let e=evolve(p,48,.15,seed);for(let i=0;i<40;i++)e.step()
 e.found.forEach((m,j)=>{if(!m)return;seen.add(j);if(!m.input.length||m.expected===m.actual||labs[p][1](m.input)!==m.expected||labs[p][3+j][2](m.input)!==m.actual)throw Error(m.name)})
 }
 console.log(names[p],seen.size,labs[p].length-3)
}
