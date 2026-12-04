export function contactConfig(){
 const policyUrl=process.env.CONTACT_POLICY_URL||'',policyVersion=process.env.CONTACT_POLICY_VERSION||'';
 let validUrl=false;try{validUrl=new URL(policyUrl).protocol==='https:'}catch{}
 const enabled=process.env.CONTACT_ENABLED==='true'&&!!process.env.DATABASE_URL&&!!process.env.CONTACT_OPERATOR&&!!policyVersion&&validUrl&&!!process.env.SITE_URL&&((process.env.CONTACT_RATE_SECRET||'').length>=32);
 return {enabled,policyUrl:enabled?policyUrl:'',policyVersion:enabled?policyVersion:'',operator:enabled?process.env.CONTACT_OPERATOR||'':''}
}
