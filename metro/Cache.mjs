// CacheStorage is optional (private windows, disk quotas, disabled site data).
// Isolate each installation and never touch player saves or other sites' caches.
export async function openAssets(base,group){
    try{return await globalThis.caches.open('bx-praha12-'+group+'-'+base.href)}
    catch{return null}
}
export async function digest(data){
    const sha=new Uint8Array(await crypto.subtle.digest('SHA-256',data));
    return Array.from(sha,n=>n.toString(16).padStart(2,'0')).join('');
}
let runtime;
export async function loadArchive(url,expected){
    // Gzip siblings keep the same names across releases. Match the packed build
    // hash even if the host still has an older response in its HTTP cache.
    const cache=await (runtime??=openAssets(new URL('./',import.meta.url),'runtime'));
    if(!cache)return fetch(url);
    try{
        const hit=await cache.match(url);
        if(hit){
            const payload=await hit.arrayBuffer();
            if(await digest(payload)===expected)return new Response(payload);
            await cache.delete(url);
        }
    }catch{}
    // The engine can keep streaming the first download while it is saved.
    const res=await fetch(url,{cache:'no-cache'});
    if(res.ok && !res.headers.get('Content-Type')?.startsWith('text/html')){
        try{cache.put(url,res.clone()).catch(()=>{})}catch{}
    }
    return res;
}
