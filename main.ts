import{readdirSync as ls,readFileSync as rd,writeFileSync as wr}from"fs";
const name=ls("/input")[0];
const rows=rd("/input/"+name,"utf8").split("\n").filter(Boolean);
const digit=(c)=>c>="0"&&c<="9";
function compare(a,b){
  let i=0,j=0;
  while(i<a.length&&j<b.length){
    if(digit(a[i])&&digit(b[j])){
      let x=i,y=j;
      while(x<a.length&&digit(a[x]))x++;
      while(y<b.length&&digit(b[y]))y++;
      const ra=a.slice(i,x).replace(/^0+/,""),rb=b.slice(j,y).replace(/^0+/,"");
      if(ra.length-rb.length)return ra.length-rb.length;
      if(ra!=rb)return ra<rb?-1:1;
      i=x;j=y;
    }else{
      if(a[i]!=b[j])return a[i]<b[j]?-1:1;
      i++;j++;
    }
  }return (i<a.length)-(j<b.length);
}
const keyed=rows.map(r=>[r.split("\t")[1]??"",r]);
keyed.sort((p,q)=>compare(p[0],q[0]));
wr("/output/"+name.replace(/in$/,"out"),keyed.map(p=>p[1]).join("\n")+"\n");
