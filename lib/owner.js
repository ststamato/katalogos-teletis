export const OWNER_HASH="f5667a5004e532342668d2155abbf7726ae3610bfa9590952cc8c53144ff5835";
export const CORS={'access-control-allow-origin':'*','access-control-allow-methods':'GET,PUT,OPTIONS','access-control-allow-headers':'content-type,x-owner-key'};
export async function isOwner(req){
  const k=req.headers.get('x-owner-key')||'';
  const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(k));
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')===OWNER_HASH;
}
export const json=(v,s=200)=>new Response(typeof v=='string'?v:JSON.stringify(v),{status:s,headers:{...CORS,'content-type':'application/json','cache-control':'no-store'}});
export const options=()=>new Response(null,{headers:CORS});
