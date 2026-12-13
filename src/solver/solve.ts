import Cube from 'cubejs';
import {apply,isSolved,normalize,validate} from '../core/engine';
let ready=false;
export function solve(state:string){const error=validate(state);if(error)throw Error(error);if(isSolved(state))return [];if(!ready){Cube.initSolver();ready=true;}const alg=Cube.fromString(normalize(state)).solve().trim().split(/\s+/).filter(Boolean);if(!isSolved(apply(state,alg)))throw Error('Bộ giải trả về chuỗi chưa được kiểm chứng.');return alg;}
