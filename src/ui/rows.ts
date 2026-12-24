import type {Save} from '../life';
import type {tabs} from '../data/interface';
export type Tab=keyof typeof tabs;
export type Actions=Record<string,()=>void>;
export type Row={key:string,tab:Tab,group:string,icon:string,category:string,title:string,description:(s:Save)=>string,badge:(s:Save)=>string,unlocked:(s:Save)=>boolean,open:(actions:Actions,s:Save)=>void};
export const rows:Row[]=[];
export const summary=(_s:Save,_t:Tab)=>'';
