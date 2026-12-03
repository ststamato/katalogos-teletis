import {isOwner,json,options} from '../../../lib/owner.js';
// Ανέβασμα νέας φωτογραφίας: {i: base64 μεγάλη, t: base64 μικρογραφία}
export const onRequestOptions=options;
export async function onRequestPut({request,env,params}){
  if(!await isOwner(request))return json({error:'forbidden'},403);
  const n=String(parseInt(params.n,10));if(n==='NaN')return json({error:'bad id'},400);
  const {i,t}=await request.json();
  const bin=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
  await env.KV.put('i/'+n,bin(i));await env.KV.put('t/'+n,bin(t));
  return json({ok:true});
}
