const fs=require("fs");
const c=512,R=216,W=120,rad=d=>d*Math.PI/180,f=n=>n.toFixed(1);
const P=a=>[c+R*Math.cos(rad(a)),c+R*Math.sin(rad(a))];
function arrow(a0,a1,col){
  const [x0,y0]=P(a0),[x1,y1]=P(a1),tx=-Math.sin(rad(a1)),ty=Math.cos(rad(a1)),nx=Math.cos(rad(a1)),ny=Math.sin(rad(a1));
  const half=124,len=132,bx=x1-tx*8,by=y1-ty*8;
  const head=`M${f(bx+nx*half)} ${f(by+ny*half)}L${f(bx+tx*len)} ${f(by+ty*len)}L${f(bx-nx*half)} ${f(by-ny*half)}Z`;
  return `<path d="M${f(x0)} ${f(y0)}A${R} ${R} 0 0 1 ${f(x1)} ${f(y1)}" fill="none" stroke="${col}" stroke-width="${W}" stroke-linecap="round"/><path d="${head}" fill="${col}" stroke="${col}" stroke-width="24" stroke-linejoin="round"/>`;
}
const mark=arrow(118,226,"#ffffff")+arrow(298,406,"#ffd3d9");
const icon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="230" fill="#e51d52"/>${mark}</svg>`;
const mask=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#e51d52"/><g transform="translate(512 512) scale(.76) translate(-512 -512)">${mark}</g></svg>`;
fs.writeFileSync("arrows-flat.svg",icon);fs.writeFileSync("arrows-flat-maskable.svg",mask);
const old=fs.readFileSync("../../app/icons/icon.svg","utf8");
const row=s=>`<div class="r"><div style="width:300px">${s}</div><i style="width:96px">${s}</i><i style="width:48px">${s}</i><i style="width:24px">${s}</i></div>`;
fs.writeFileSync("arrows-sheet.html",`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fff;width:1000px;height:760px;padding:30px;box-sizing:border-box;font:16px "Segoe UI",sans-serif;color:#2b2b2b}.r{display:flex;align-items:center;gap:32px;margin-bottom:24px}svg{display:block;width:100%;height:auto}i{display:block}p{margin:0 0 8px}</style><p>Before</p>${row(old)}<p>After: flat</p>${row(icon)}`);
