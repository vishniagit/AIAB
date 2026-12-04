export type Config={industry:string;size:string;systems:string;task:string;sources:string;security:string;placement:string;autonomy:string};
export type GraphNode={id:string;data:{label:string};position:{x:number;y:number};type?:string};
export type GraphEdge={id:string;source:string;target:string;animated:boolean};
export const defaults:Config;
export function validateConfig(x:unknown):Config;
export function generateArchitecture(input:Config):{config:Config;placement:string;warnings:string[];nodes:GraphNode[];edges:GraphEdge[]};
export function escapeXML(text:unknown):string;
export function graphSVG(nodes:GraphNode[],edges:GraphEdge[]):string;
