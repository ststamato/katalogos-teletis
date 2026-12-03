// Εμφάνιση φωτογραφίας που ανέβηκε από το κινητό
export async function onRequestGet({env,params}){
  const v=await env.KV.get('t/'+parseInt(params.n,10),'arrayBuffer');
  if(!v)return new Response('not found',{status:404});
  return new Response(v,{headers:{'content-type':'image/jpeg','cache-control':'public, max-age=31536000, immutable','access-control-allow-origin':'*'}});
}
