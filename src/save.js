import { SAVE_KEY } from "./missions.js";
export function readSave(){try{const v=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");if(v&&Number.isInteger(v.mission)&&v.mission>=0&&v.mission<3)return v}catch{}return {mission:0,completed:[],volume:.35,quality:"balanced"}}
export function writeSave(v){try{localStorage.setItem(SAVE_KEY,JSON.stringify(v))}catch{}}
export function clearSave(){try{localStorage.removeItem(SAVE_KEY)}catch{}}
