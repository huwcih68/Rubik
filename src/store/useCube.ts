import {create} from 'zustand';
import {apply,inverse,isSolved,parse,scramble,solved,validate} from '../core/engine';
export interface Turn {move:string;kind:'move'|'undo'|'redo'|'preview'}
interface Saved {state:string;history:string[];future:string[];speed:number;dark:boolean;records:{time:number,moves:number,date:string}[];favorites:string[]}
const defaults:Saved={state:solved,history:[],future:[],speed:1,dark:true,records:[],favorites:[]};
let saved=defaults;try{const x=JSON.parse(localStorage.getItem('cubelab')||'null');if(x&&!validate(x.state))saved={...defaults,...x};}catch{/* storage is optional */}
interface State extends Saved {queue:Turn[];active:Turn|null;solution:string[];status:string;error:string;auto:boolean;hints:boolean;arrows:boolean;highlight:boolean;camera:number;focusFace:string;sessionStart:number;sessionMoves:number;sessionHints:number;mode:string; enqueue:(alg:string,kind?:Turn['kind'])=>void;finish:()=>void;undo:()=>void;redo:()=>void;reset:()=>void;mix:()=>void;preview:()=>void;step:()=>void;set:(x:Partial<State>)=>void;importState:(s:string)=>void;}
export const useCube=create<State>((set,get)=>({...saved,queue:[],active:null,solution:[],status:isSolved(saved.state)?'solved':'loading',error:'',auto:false,hints:true,arrows:true,highlight:true,camera:0,focusFace:'',sessionStart:0,sessionMoves:0,sessionHints:0,mode:'free',
set:(x)=>set(x.mode&&x.mode!==get().mode?{...x,active:null,queue:[],auto:false}:x),
enqueue:(alg,kind='move')=>{try{const turns=parse(alg).map(move=>({move,kind}));const s=get();const queue=[...s.queue,...turns];set({queue:s.active?queue:queue.slice(1),active:s.active||queue[0]||null,auto:false,error:''});}catch(e){set({error:(e as Error).message});}},
finish:()=>{const s=get(),a=s.active;if(!a)return;let updates:Partial<State>={};if(a.kind!=='preview'){const next=apply(s.state,[a.move]);let history=s.history,future=s.future;if(a.kind==='undo'){history=history.slice(0,-1);future=[s.history.at(-1)!,...future];}else if(a.kind==='redo'){history=[...history,a.move];future=future.slice(1);}else{history=[...history,a.move];future=[];}const done=isSolved(next);const count=s.sessionMoves+1;updates={state:next,history,future,solution:a.move===s.solution[0]?s.solution.slice(1):[],status:done?'solved':a.move===s.solution[0]?'ready':'loading',sessionMoves:count,auto:done?false:s.auto};if(done&&s.sessionStart)updates={...updates,records:[{time:Date.now()-s.sessionStart,moves:count,date:new Date().toISOString()},...s.records].slice(0,100),sessionStart:0,auto:false};}set({...updates,active:s.queue[0]||null,queue:s.queue.slice(1)});},
undo:()=>{const s=get();if(!s.active&&s.history.length)s.enqueue(inverse([s.history.at(-1)!]).join(' '),'undo');},
redo:()=>{const s=get();if(!s.active&&s.future.length)s.enqueue(s.future[0],'redo');},
reset:()=>set({state:solved,history:[],future:[],queue:[],active:null,solution:[],status:'solved',auto:false,sessionStart:0,sessionMoves:0,error:''}),
mix:()=>{get().enqueue(scramble().join(' '));set({sessionStart:Date.now(),sessionMoves:0,sessionHints:0});},
preview:()=>{const s=get();if(!s.active&&s.solution[0])s.enqueue(s.solution[0],'preview');},
step:()=>{const s=get();if(!s.active&&s.solution[0]){s.enqueue(s.solution[0]);set({sessionHints:s.sessionHints+1});}},
importState:(state)=>{const e=validate(state);if(e){set({error:e});return;}set({state,history:[],future:[],queue:[],active:null,solution:[],status:isSolved(state)?'solved':'loading',error:'',auto:false});}
}));
useCube.subscribe(s=>{try{const {state,history,future,speed,dark,records,favorites}=s;localStorage.setItem('cubelab',JSON.stringify({state,history,future,speed,dark,records,favorites}));}catch{/* storage unavailable */}});


