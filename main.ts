import fs from"fs"
let f=fs.readdirSync("/input")[0],r=(fs.readFileSync("/input/"+f)+"").split("\n"),c={},k=x=>c[x]??=x.split("\t")[1].replace(/\d+/g,m=>m.padStart(99,0))
r.pop()
fs.writeFileSync("/output/"+f.slice(0,-2)+"out",r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join("\n")+"\n")
