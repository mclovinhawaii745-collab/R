import fs from "fs";
const script = JSON.parse(fs.readFileSync("scripts/script.json","utf8"));
// speech segments detected with ffmpeg silencedetect
const segs=[[0,2.06],[2.53,3.39],[3.88,4.81],[5.30,10.14],[10.62,11.86],[12.33,16.07],[16.51,19.33],[19.79,20.47],[20.90,22.34],[22.83,27.09],[27.53,29.67],[30.07,33.26],[33.71,34.66],[35.01,36.41],[36.83,39.20],[39.64,43.39],[43.79,45.15],[45.60,51.11],[51.55,54.29],[54.76,58.16],[58.61,60.72],[61.10,63.40],[63.86,69.48],[69.90,73.44],[73.78,75.47],[75.95,79.83],[80.29,82.31],[82.97,85.61],[86.17,87.14],[87.56,89.16],[89.46,91.0]];
const head=segs.slice(0,3);segs.splice(0,3);
const total=segs.reduce((a,s)=>a+s[1]-s[0],0);
const toTime=(speechT)=>{let r=speechT;for(const [a,b] of segs){const d=b-a;if(r<=d)return a+r;r-=d;}return segs.at(-1)[1];};
const words=[];
script.forEach((sc,si)=>sc.lines.forEach((line,li)=>{
  line.split(/\s+/).forEach(w=>{const hl=w.includes("*");const clean=w.replace(/\*/g,"");words.push({scene:si,line:li,text:clean,hl,w:clean.replace(/[^\p{L}\p{N}]/gu,"").length+1.5});});
}));
const intro=words.filter(x=>x.scene===0);const rest=words.filter(x=>x.scene!==0);
intro.forEach((x,i)=>{const [a,b]=i===0?head[0]:(i<intro.length-2?head[1]:head[2]);x.start=a;x.end=b;});
const hs=intro.slice(1,-2);hs.forEach((x,i)=>{x.start=+(head[1][0]+(head[1][1]-head[1][0])*i/hs.length).toFixed(2);x.end=+(head[1][0]+(head[1][1]-head[1][0])*(i+1)/hs.length).toFixed(2);});
const cp=intro.slice(-2);cp.forEach((x,i)=>{x.start=+(head[2][0]+(head[2][1]-head[2][0])*i/2).toFixed(2);x.end=+(head[2][0]+(head[2][1]-head[2][0])*(i+1)/2).toFixed(2);});
const W=rest.reduce((a,x)=>a+x.w,0);let c=0;
for(const x of rest){x.start=+toTime(c/W*total).toFixed(2);c+=x.w;x.end=+toTime(c/W*total).toFixed(2);}
// handle multi-word highlights: "*a b*" -> markers on each word
let open=false;
script.forEach((sc,si)=>sc.lines.forEach((line,li)=>{
  const raw=line.split(/\s+/);const ws=words.filter(x=>x.scene===si&&x.line===li);
  raw.forEach((r,i)=>{const starts=r.startsWith("*"),ends=r.endsWith("*");if(starts)open=true;ws[i].hl=open;if(ends)open=false;});
}));
const scenes=script.map((sc,si)=>{const ws=words.filter(x=>x.scene===si);return{id:sc.scene,start:ws[0].start-(si===0?0:0.25),end:si===script.length-1?91.3:words.filter(x=>x.scene===si+1)[0].start-0.25};});
scenes[0].start=0;
fs.writeFileSync("src/timings.json",JSON.stringify({duration:91.32,scenes,words:words.map(({text,hl,start,end,scene,line})=>({t:text,hl,s:start,e:end,sc:scene,l:line}))},null,1));
console.log(scenes);
