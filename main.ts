f=require('fs');n=f.readdirSync('/input')[0];s=''+f.readFileSync('/input/'+n);f.writeFileSync('/output/'+n.slice(0,-3)+'.out',s.slice(s.indexOf('\n')+1).replace(/([A-Z])\1*/g,m=>m.length+m[0]))
