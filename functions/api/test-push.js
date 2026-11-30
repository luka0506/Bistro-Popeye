const project = 'bistro-popeye';
const owner = 'Rizy0H4E46MgE9EjuzL62m3Ryg52';
const enc = new TextEncoder();
const b64 = bytes => btoa(String.fromCharCode(...bytes)).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_');
const json = (status,stage) => Response.json({stage},{status,headers:{'Cache-Control':'no-store'}});
export async function onRequestPost({request,env}) {
  let stage='auth';
  try {
    const idToken=request.headers.get('Authorization')?.match(/^Bearer (\S+)$/)?.[1];
    if(!idToken) return json(401,stage);
    const lookup=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=AIzaSyDCUzGht4LyEXegEBhKkiF45FEBdHXzC5U',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken})});
    if(!lookup.ok) return json(401,stage);
    const user=(await lookup.json()).users?.[0];
    if(user?.localId!==owner || !user.emailVerified) return json(403,stage);
    stage='device';
    const {token}=await request.json();
    if(typeof token!=='string'||token.length<30||token.length>4096) return json(400,stage);
    stage='secret_missing';
    if(typeof env.FIREBASE_SERVICE_ACCOUNT!=='string'||!env.FIREBASE_SERVICE_ACCOUNT.trim()) return json(503,stage);
    stage='secret_json';
    const sa=JSON.parse(env.FIREBASE_SERVICE_ACCOUNT);
    stage='secret_fields';
    if(sa.project_id!==project||!sa.private_key||!sa.client_email) return json(503,stage);
    stage='secret_key_format';
    const key=await crypto.subtle.importKey('pkcs8',Uint8Array.from(atob(sa.private_key.replace(/-----[^-]+-----|\s/g,'')),c=>c.charCodeAt(0)),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['sign']);
    const now=Math.floor(Date.now()/1000);
    const assertion=b64(enc.encode(JSON.stringify({alg:'RS256',typ:'JWT'})))+'.'+b64(enc.encode(JSON.stringify({iss:sa.client_email,scope:'https://www.googleapis.com/auth/firebase.messaging',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+300})));
    stage='secret_sign';
    const signed=assertion+'.'+b64(new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key,enc.encode(assertion))));
    stage='oauth';
    const oauth=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:signed})});
    if(!oauth.ok) return json(502,stage);
    const access=(await oauth.json()).access_token;
    stage='fcm';
    const sent=await fetch('https://fcm.googleapis.com/v1/projects/'+project+'/messages:send',{method:'POST',headers:{Authorization:'Bearer '+access,'Content-Type':'application/json'},body:JSON.stringify({message:{token,notification:{title:'Bistro Popeye',body:'Testna obavijest iz centrale.'},webpush:{fcm_options:{link:'https://ordering.bistro-popeye.pages.dev/admin'}}}})});
    return json(sent.ok?200:502,sent.ok?'sent':stage);
  } catch {return json(500,stage)}
}
