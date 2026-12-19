import {decodeGrid} from './Grid.mjs';

// Retry a single failed transfer, including its integrity check. Do not mount
// or count bytes until a complete, verified copy has arrived.
async function download(url,name,cache,read){
    for(let i=0;;i++){
        let status;
        try{
            const response=await fetch(url,{credentials:'same-origin',cache:i?'reload':cache});
            status=response.status;
            if(!response.ok)throw Error(name+' · HTTP '+status);
            return await read(response);
        }catch(error){
            if(i>=2 || (status>=400 && status<500 && status!==408 && status!==429))throw error;
            await new Promise(resolve=>setTimeout(resolve,500*3**i));
        }
    }
}

async function readFile(base,entry){
    const {name,file,size}=entry;
    if(!/^[a-f0-9]{64}\.bin$/.test(file) || !/^\/(?:assets\/Modrany\.|\.data\/)/.test(name) ||
        name.includes('..') || name.includes('\\') || size>100_000_000)throw Error('Neplatná cesta balíčku');
    const url=new URL(file,base);
    return download(url,name,'force-cache',response=>unpack(response,entry));
}

async function unpack(response,{name,size,bytes,grid,gzip,sha256}){
    const payload=await response.arrayBuffer();
    if(payload.byteLength!==bytes)throw Error('Neúplný soubor '+name);
    const raw=gzip?await new Response(new Blob([payload]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():payload;
    const data=grid?decodeGrid(new Uint8Array(raw)).buffer:raw;
    if(data.byteLength!==size)throw Error('Nesouhlasí velikost '+name);
    const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',data));
    if(Array.from(digest,n=>n.toString(16).padStart(2,'0')).join('')!==sha256)throw Error('Nesouhlasí obsah '+name);
    return data;
}

export async function mountWorld(engine,source,progress){
    const base=new URL(source,document.baseURI);
    if(base.origin!==location.origin && base.protocol!=='https:')throw Error('Nezabezpečený zdroj mapy');
    const entries=await download(new URL('index.json',base),'Seznam souborů','no-cache',r=>r.json());
    let current=0,done=0;
    const total=entries.reduce((n,f)=>n+f.bytes,0);
    progress(done,total);
    async function consume(){
        while(current<entries.length){
            const entry=entries[current++];
            const data=await readFile(base,entry);
            engine.copyToFS(entry.name,data);
            done+=entry.bytes;
            progress(done,total);
        }
    }
    await Promise.all(Array.from({length:4},consume));
    console.log('WORLD DATA',entries.length,done);
}
