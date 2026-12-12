const fs=require('fs'),assert=require('assert')
const saved=JSON.parse(fs.readFileSync('EvoTest-data/runs.json'))
const code=['core','library','benchmark'].map(x=>fs.readFileSync(x+'.js','utf8')).join('\n')
new Function('saved','assert',code+`
assert.equal(benchmark.length,120)
let total=0
benchmark.forEach(({problem,seed,history},i)=>{
 const e=evolve(problem,48,.15,seed)
 for(let j=0;j<40;j++)e.step()
 assert.deepStrictEqual(e.history,history)
 assert.deepStrictEqual(e.history,saved[i].history)
 assert.deepStrictEqual(JSON.parse(JSON.stringify(e.found)),saved[i].found)
 total+=e.found.filter(Boolean).length
})
assert.equal(total,528)
console.log('120 runs verified. All 528 candidate and seed combinations detected.')
`)(saved,assert)
