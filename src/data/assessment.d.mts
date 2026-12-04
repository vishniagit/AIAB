export const dimensions:{name:string;weight:number;questions:string[];recommendation:string}[];
export const questions:{id:string;dimension:number;text:string}[];
export type Answers=Record<string,number|null|undefined>;
export function assess(answers:Answers):{score:number|null;level:string;confidence:number;answered:number;total:number;results:{name:string;weight:number;score:number|null;known:number;total:number;recommendation:string}[]};
