const $=(()=>{const o=new Uint32Array(256);for(let s=0;s<256;s++){let r=s;for(let a=0;a<8;a++)r=r&1?3988292384^r>>>1:r>>>1;o[s]=r>>>0}return o})();function b(o){let s=4294967295;for(let r=0;r<o.length;r++)s=$[(s^o[r])&255]^s>>>8;return(s^4294967295)>>>0}const x=33;export function buildZip(o){const s=new TextEncoder,r=[],a=[];let U=0;for(const u of o){const l=s.encode(u.name),t=b(u.data),i=u.data.length,e=new DataView(new ArrayBuffer(30));e.setUint32(0,67324752,!0),e.setUint16(4,20,!0),e.setUint16(6,2048,!0),e.setUint16(8,0,!0),e.setUint16(10,0,!0),e.setUint16(12,x,!0),e.setUint32(14,t,!0),e.setUint32(18,i,!0),e.setUint32(22,i,!0),e.setUint16(26,l.length,!0),r.push(new Uint8Array(e.buffer),l,u.data);const n=new DataView(new ArrayBuffer(46));n.setUint32(0,33639248,!0),n.setUint16(4,20,!0),n.setUint16(6,20,!0),n.setUint16(8,2048,!0),n.setUint16(10,0,!0),n.setUint16(12,0,!0),n.setUint16(14,x,!0),n.setUint32(16,t,!0),n.setUint32(20,i,!0),n.setUint32(24,i,!0),n.setUint16(28,l.length,!0),n.setUint32(42,U,!0),a.push(new Uint8Array(n.buffer),l),U+=30+l.length+i}const f=a.reduce((u,l)=>u+l.length,0),c=new DataView(new ArrayBuffer(22));return c.setUint32(0,101010256,!0),c.setUint16(8,o.length,!0),c.setUint16(10,o.length,!0),c.setUint32(12,f,!0),c.setUint32(16,U,!0),new Blob([...r,...a,new Uint8Array(c.buffer)],{type:"application/zip"})}const y=14400,g=595.28;export function buildPdf(o){const s=new TextEncoder,r=[],a=[];let U=0;const f=t=>{const i=typeof t=="string"?s.encode(t):t;r.push(i),U+=i.length},c=(t,i,e)=>{a[t]=U,f(`${t} 0 obj
${i}
`),e&&(f(`stream
`),f(e),f(`
endstream
`)),f(`endobj
`)};f(`%PDF-1.4
`),c(1,"<< /Type /Catalog /Pages 2 0 R >>"),c(2,`<< /Type /Pages /Count ${o.length} /Kids [${o.map((t,i)=>`${3+i*3} 0 R`).join(" ")}] >>`),o.forEach((t,i)=>{const e=3+i*3,n=t.ptWidth||g,d=Math.min(1,y/(n*t.h/t.w)),h=(n*d).toFixed(2),w=(n*d*t.h/t.w).toFixed(2),p=s.encode(`q ${h} 0 0 ${w} 0 0 cm /Im0 Do Q`);c(e,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${h} ${w}] /Resources << /XObject << /Im0 ${e+2} 0 R >> >> /Contents ${e+1} 0 R >>`),c(e+1,`<< /Length ${p.length} >>`,p),c(e+2,`<< /Type /XObject /Subtype /Image /Width ${t.w} /Height ${t.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${t.jpeg.length} >>`,t.jpeg)});const u=3+o.length*3,l=U;f(`xref
0 ${u}
0000000000 65535 f 
`);for(let t=1;t<u;t++)f(`${String(a[t]).padStart(10,"0")} 00000 n 
`);return f(`trailer
<< /Size ${u} /Root 1 0 R >>
startxref
${l}
%%EOF
`),new Blob(r,{type:"application/pdf"})}
