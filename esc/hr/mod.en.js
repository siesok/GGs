// نفس الوحدة، والنصوص بتختار اللغة لحالها
const m=await import('./mod.js'+new URL(import.meta.url).search);export const init=m.init;
