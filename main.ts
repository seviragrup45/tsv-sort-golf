import fs from "fs"
let n=fs.readdirSync("/input")[0],a=(fs.readFileSync("/input/"+n)+"").split("\n"),m={},g=s=>m[s]??=s.split("\t")[1].replace(/\d+/g,t=>t.padStart(99,0))
a.pop()
fs.writeFileSync("/output/"+n.slice(0,-2)+"out",a.sort((x,y)=>g(x)<g(y)?-1:g(x)>g(y)).join("\n")+"\n")