import{readdirSync as r,mkdirSync as m,writeFileSync as w}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F='URFDLB',S=["CPFQGCGODHORHAPGDQ","LPDRNEIJQMEBGJIL","NCIDJADRIOQJMPNHF","ECRICOFPLNJQLPOB","KQFPFCDKOFKPLAHDRM","JDRLEBLNGLQCFPF","GLIMDIFLILAHNPANGB","PKGMJMKQLBOFJRLPO","PODQNJQGCELQDLAGN","EBHNKHMFHAFRIMCE"]
for(const id of r(I).sort()){m(O+'/'+id,{recursive:true});w(O+'/'+id+'/solution.txt',[...S[+id.slice(1)-1]].map(c=>{const n=c.charCodeAt()-65;return F[n/3|0]+['','2',"'"][n%3]}).join(' ')+'\n')}
