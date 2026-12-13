import Cube from 'cubejs';
export type Vec = [number,number,number];
export const faces = ['U','R','F','D','L','B'] as const;
export const colors:Record<string,string>={U:'#f2f0e7',R:'#e94d50',F:'#00ba7a',D:'#f4ce42',L:'#ff8c35',B:'#3789f0'};
export const names:Record<string,string>={U:'trên',R:'phải',F:'trước',D:'dưới',L:'trái',B:'sau',M:'giữa dọc',E:'giữa ngang',S:'giữa trước',x:'toàn khối theo R',y:'toàn khối theo U',z:'toàn khối theo F'};
export const solved = faces.map(f=>f.repeat(9)).join('');
export const normals:Vec[]=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
export const slots=faces.flatMap((face,f)=>Array.from({length:9},(_,i)=>{
 const r=Math.floor(i/3),c=i%3;
 const p:Vec= f===0?[c-1,1,r-1]:f===1?[1,1-r,1-c]:f===2?[c-1,1-r,1]:f===3?[c-1,-1,1-r]:f===4?[-1,1-r,c-1]:[1-c,1-r,-1];
 return {p,n:normals[f],face,index:f*9+i};
}));
export function rotate(v:Vec,axis:number,q:number):Vec {let a=[...v] as Vec;for(let i=0;i<((q%4)+4)%4;i++){const b=[...a] as Vec;b[(axis+1)%3]=-a[(axis+2)%3];b[(axis+2)%3]=a[(axis+1)%3];a=b;}return a;}
export function parse(alg:string):string[]{const tokens=alg.trim().replaceAll('’',"'").split(/\s+/).filter(Boolean);for(const t of tokens)if(!/^([URFDLB]w?|[MESxyz])(['2])?$/.test(t))throw Error(`Ký hiệu không hợp lệ: ${t}`);return tokens;}
export function spec(move:string){const base=move.replace(/['2]/g,'');const f=base[0];const axis='RL Mx'.includes(f)?0:'UDEy'.includes(f)?1:2;const sign='RUFxyzS'.includes(f)?-1:1;const layer='RUF'.includes(f)?1:-1;const wide=base.endsWith('w');const all='xyz'.includes(f);const middle='MES'.includes(f);const q=sign*(move.endsWith('2')?2:move.endsWith("'")?-1:1);return {axis,q,select:(p:Vec)=>all||middle?p[axis]===0||all:wide?p[axis]*layer>=0:p[axis]===layer};}
const key=(p:Vec,n:Vec)=>p.join(',')+'|'+n.join(',');
const lookup=new Map(slots.map(s=>[key(s.p,s.n),s.index]));
export function moveState(state:string,move:string){const {axis,q,select}=spec(move);const out=state.split('');for(const s of slots){if(select(s.p))out[lookup.get(key(rotate(s.p,axis,q),rotate(s.n,axis,q)))!]=state[s.index];}return out.join('');}
export function apply(state:string,alg:string|string[]){return (typeof alg==='string'?parse(alg):alg).reduce(moveState,state);}
export function inverse(alg:string|string[]){return (typeof alg==='string'?parse(alg):alg).slice().reverse().map(m=>m.endsWith('2')?m:m.endsWith("'")?m.slice(0,-1):m+"'");}
export const isSolved=(s:string)=>faces.every((_,f)=>s.slice(f*9,f*9+9)===s[f*9+4].repeat(9));
export function normalize(s:string){const centers=faces.map((_,i)=>s[i*9+4]);return [...s].map(c=>faces[centers.indexOf(c)]??'?').join('');}
const parity=(a:number[])=>a.reduce((n,x,i)=>n+a.slice(i+1).filter(y=>y<x).length,0)%2;
const orientations=new Set<string>();const todo=[solved];while(todo.length){const s=todo.pop()!;const k=faces.map((_,i)=>s[i*9+4]).join('');if(orientations.has(k))continue;orientations.add(k);for(const m of ['x','y','z'])todo.push(moveState(s,m));}
export function validate(s:string):string|null{
 if(s.length!==54||[...s].some(c=>!faces.includes(c as typeof faces[number])))return 'Cần nhập đủ 54 ô với 6 màu Rubik.';
 for(const f of faces)if([...s].filter(c=>c===f).length!==9)return `Màu ${names[f]} phải có đúng 9 ô.`;
 if(!orientations.has(faces.map((_,i)=>s[i*9+4]).join('')))return 'Các màu tâm không đúng quy ước đối diện hoặc thứ tự.';
 const n=normalize(s),c=Cube.fromString(n);
 if(new Set(c.cp).size!==8||new Set(c.ep).size!==12||c.asString()!==n)return 'Viên cạnh hoặc góc trùng, thiếu, hoặc thứ tự màu trên viên không hợp lệ.';
 if(c.co.reduce((a,b)=>a+b,0)%3)return 'Một góc bị xoắn: tổng hướng góc không chia hết cho 3.';
 if(c.eo.reduce((a,b)=>a+b,0)%2)return 'Một cạnh bị lật: số cạnh lật phải chẵn.';
 if(parity(c.cp)!==parity(c.ep))return 'Hoán vị cạnh và góc khác tính chẵn lẻ. Kiểm tra hai viên bị đổi chỗ.';
 return null;
}
export function scramble(n=23){let last='';return Array.from({length:n},()=>{let f:string;do{f=faces[Math.floor(Math.random()*6)];}while(f===last);last=f;return f+['',"'",'2'][Math.floor(Math.random()*3)];});}
export function explain(m:string){if(!m)return 'Cả sáu mặt đã đồng màu. Bạn đã hoàn thành khối Rubik.';return `Xoay ${names[m[0]]}${m.includes('w')?' và tầng giữa':''} ${m.endsWith('2')?'180°':`90° ${m.endsWith("'")?'ngược':'thuận'} chiều kim đồng hồ`} khi nhìn trực diện vào mặt đó.`;}
