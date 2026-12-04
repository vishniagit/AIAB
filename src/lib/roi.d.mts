export type ROIInput={employees:number;operations:number;minutes:number;hourlyCost:number;automation:number;reviewMinutes:number;realization:number;implementation:number;aiCost:number;infrastructure:number;support:number};
export const defaultROI:ROIInput;
export function calculateROI(input:ROIInput):{hours:number;reviewHours:number;savedHours:number;potential:number;realized:number;monthlyCost:number;net:number;roi:number|null;payback:number|null;annualNet:number;cumulative:{month:number;value:number;cost:number}[]};
