import {isOwner,json,options} from '../../lib/owner.js';
// Η κατάσταση του καταλόγου (κατηγορίες, σειρά, διαγραφές, νέες φωτογραφίες)
export const onRequestOptions=options;
export async function onRequestGet({env}){return json((await env.KV.get('state'))||'null')}
export async function onRequestPut({request,env}){
  if(!await isOwner(request))return json({error:'forbidden'},403);
  const body=await request.text();
  try{const s=JSON.parse(body);if(!s||!Array.isArray(s.f))throw 0}catch(e){return json({error:'bad state'},400)}
  await env.KV.put('state',body);
  return json({ok:true});
}
