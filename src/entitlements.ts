import { task05 } from './config';

let paidOverride = false;
export function isPaid() { return import.meta.env.DEV && paidOverride; }
export function setPaid(value: boolean) { if (import.meta.env.DEV) paidOverride = value; }
export function slotLimit() { return isPaid() ? task05.slots.paid : task05.slots.free; }
export function freeHeirLimit() { return task05.freeHeirs; }
export function stockNewsAllowed() { return isPaid(); }
export function businessAllowed() { return true; }
export function canCreateLife(currentLives: number) { return currentLives < slotLimit(); }

export function requestMoreGenerations(){
 setPaid(true);
 return isPaid();
}
