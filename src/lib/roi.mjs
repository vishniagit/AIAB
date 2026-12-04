/** Operations and review time are total per month / per automated operation respectively. */
export const defaultROI={employees:10,operations:2000,minutes:12,hourlyCost:1500,automation:60,reviewMinutes:2,realization:50,implementation:400000,aiCost:30000,infrastructure:10000,support:20000};
export function calculateROI(input){
 const values=Object.fromEntries(Object.keys(defaultROI).map(key=>[key,Number(input[key])]));
 for(const [key,value] of Object.entries(values))if(!Number.isFinite(value)||value<0)throw new RangeError('Invalid '+key);
 if(values.automation>100||values.realization>100)throw new RangeError('Percentage must be 0–100');
 const hours=values.operations*values.minutes/60;
 const reviewHours=values.operations*(values.automation/100)*values.reviewMinutes/60;
 const savedHours=hours*values.automation/100-reviewHours;
 const potential=savedHours*values.hourlyCost;
 const realized=potential*values.realization/100;
 const monthlyCost=values.aiCost+values.infrastructure+values.support;
 const net=realized-monthlyCost;
 const roi=values.implementation>0?(net*12-values.implementation)/values.implementation*100:null;
 const payback=net>0?values.implementation/net:null;
 const annualNet=net*12-values.implementation;
 const cumulative=Array.from({length:13},(_,month)=>({month,value:net*month-values.implementation,cost:values.implementation+monthlyCost*month}));
 if([hours,reviewHours,savedHours,potential,realized,monthlyCost,net,annualNet,...cumulative.flatMap(x=>[x.value,x.cost]),...(roi===null?[]:[roi]),...(payback===null?[]:[payback])].some(x=>!Number.isFinite(x)))throw new RangeError('Calculation overflow');
 return {hours,reviewHours,savedHours,potential,realized,monthlyCost,net,roi,payback,annualNet,cumulative};
}
