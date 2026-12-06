const fs=require("fs");
const wrap=(bg,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="230" fill="${bg}"/>${body}</svg>`;
const C={
 "a-relevo":["A · Relevo","Two halves of one circle, one hands over to the other",wrap("#e51d52",
  `<g fill="none" stroke-width="148"><path d="M478 238a214 214 0 0 0 0 428" stroke="#fff"/><path d="M546 358a214 214 0 0 1 0 428" stroke="#fff"/></g>`)],
 "b-testigo":["B · Testigo","Two batons mid-pass",wrap("#e51d52",
  `<g stroke-linecap="round" stroke-width="164" fill="none"><path d="M262 626L548 340" stroke="#fff"/><path d="M476 684L762 398" stroke="#484848"/></g>`)],
 "c-monograma":["C · Monogram","A solid R whose leg is the baton",wrap("#e51d52",
  `<g transform="translate(-18 0)"><path fill="#fff" d="M292 232H570a185 185 0 0 1 0 370H442V792H292ZM442 362V472H564a55 55 0 0 0 0-110Z"/><path fill="#ffd3d9" d="M486 634H648L768 792H604Z"/></g>`)]
};
for(const [n,[,,s]] of Object.entries(C))fs.writeFileSync(n+".svg",s);
const cards=Object.values(C).map(([t,d,s])=>`<figure><div class="big">${s}</div><figcaption><b>${t}</b><span>${d}</span></figcaption><div class="small"><i style="width:64px">${s}</i><i style="width:40px">${s}</i><i style="width:24px">${s}</i></div></figure>`).join("");
fs.writeFileSync("sheet.html",`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fff;font:16px/1.4 "Segoe UI",sans-serif;color:#2b2b2b;width:1200px;height:600px;display:grid;grid-template-columns:repeat(3,1fr);gap:32px;padding:40px;box-sizing:border-box}figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:20px}.big{width:320px}svg{display:block;width:100%;height:auto}figcaption{text-align:center}figcaption b{display:block;font-size:20px}figcaption span{color:#484848}.small{display:flex;gap:20px;align-items:center}i{display:block}</style>${cards}`);
