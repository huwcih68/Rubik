import {describe,it,expect} from 'vitest';
import Cube from 'cubejs';
import {apply,faces,inverse,isSolved,moveState,normalize,parse,scramble,solved,validate} from '../core/engine';
import {solve} from '../solver/solve';
import {stage,algorithms} from '../data/lessons';
describe('integer facelet engine',()=>{
it('R identities',()=>{expect(apply(solved,'R R R R')).toBe(solved);expect(apply(solved,"R R'")).toBe(solved);expect(apply(solved,'R2 R2')).toBe(solved);});
it('all notation identities',()=>{for(const base of [...faces,'M','E','S','x','y','z',...faces.map(f=>f+'w')])for(const suffix of ['',"'",'2']){const m=base+suffix;expect(apply(solved,[m,...inverse([m])])).toBe(solved);expect(apply(solved,[m,m,m,m])).toBe(solved);expect(validate(apply(solved,[m]))).toBeNull();}});
it('matches independent cubejs outer face permutations',()=>{for(const f of faces)expect(moveState(solved,f)).toBe(new Cube().move(f).asString());});
it('wide and slice relations',()=>{expect(apply(solved,'Rw')).toBe(apply(solved,"R M'"));expect(apply(solved,'x')).toBe(apply(solved,"R M' L'"));expect(apply(solved,'y')).toBe(apply(solved,"U E' D'"));expect(apply(solved,'z')).toBe(apply(solved,"F S B'"));});
it('no drift after 6000 turns and inverse',()=>{const alg=Array.from({length:260},()=>scramble()).flat();expect(apply(apply(solved,alg),inverse(alg))).toBe(solved);});
it('notation rejects garbage',()=>{expect(()=>parse('R alert')).toThrow();});
it('detects flipped edges, twisted corners, odd parity, missing colors',()=>{let a=solved.split('');[a[7],a[19]]=[a[19],a[7]];expect(validate(a.join(''))).toMatch(/lật/);a=solved.split('');[a[8],a[9],a[20]]=[a[9],a[20],a[8]];expect(validate(a.join(''))).toMatch(/xoắn/);a=solved.split('');[a[10],a[19]]=[a[19],a[10]];expect(validate(a.join(''))).toMatch(/chẵn lẻ/);expect(validate('U'.repeat(54))).toBeTruthy();});
it('library algorithms invert correctly',()=>{for(const a of algorithms)expect(apply(apply(solved,inverse(a.alg)),a.alg)).toBe(solved);});
it('stage detection',()=>{expect(stage(solved)).toBe(7);expect(stage(apply(solved,'F'))).toBe(0);});
});
describe('verified two phase solver',()=>{
it('solves 100 independent random states without history',()=>{for(let i=0;i<100;i++){const state=Cube.random().asString();expect(validate(state)).toBeNull();expect(isSolved(apply(state,solve(state)))).toBe(true);}},120000);
it('replans after an unexpected move',()=>{const state=apply(solved,scramble());const first=solve(state)[0];const deviated=apply(state,[first,'F2']);expect(isSolved(apply(deviated,solve(deviated)))).toBe(true);});
it('solves rotations, slices and wide moves',()=>{const state=apply(solved,"M E S Rw Uw Fw x y z R U F2");expect(validate(state)).toBeNull();expect(normalize(state)).toHaveLength(54);expect(isSolved(apply(state,solve(state)))).toBe(true);});
});
