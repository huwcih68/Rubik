import {solve} from './solve';
self.onmessage=(event:MessageEvent<{id:number,state:string}>)=>{const {id,state}=event.data;try{self.postMessage({id,state,moves:solve(state)});}catch(e){self.postMessage({id,state,error:(e as Error).message});}};
