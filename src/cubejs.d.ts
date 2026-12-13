declare module 'cubejs' {
 export default class Cube { static initSolver():void; static fromString(s:string):Cube; static random():Cube; static inverse(s:string):string; cp:number[];co:number[];ep:number[];eo:number[]; asString():string;solve():string;move(s:string):Cube;isSolved():boolean; }
}
