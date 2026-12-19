import {digest} from './Cache.mjs';

// Link the game's exact sources once on its own context. Keep the results
// until their first use. Never bind a program or change rendering state.
export async function preparePrograms(canvas,hash,signal,trace=false){
    if(!/^[a-f0-9]{64}$/.test(hash) || signal.aborted)return;
    const gl=canvas.getContext('webgl2');
    const ext=gl?.getExtension('KHR_parallel_shader_compile');
    if(!ext)return;
    const start=performance.now();
    const res=await fetch('./programs-'+hash+'.bin',{cache:'force-cache',signal});
    if(!res.ok)return;
    const bytes=await res.arrayBuffer();
    if(signal.aborted || await digest(bytes)!==hash)return;
    const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const {lines,shaders,pairs}=await new Response(stream).json();
    if(signal.aborted||gl.isContextLost()||gl.bxPrograms)return;
    const active=new Map(),ready=new Map();
    const sourceId=new Map(shaders.map((ids,i)=>[ids.map(j=>lines[j]).join('\n'),i]));
    const ids=new WeakMap(),attached=new WeakMap();
    let hits=0,misses=0,valid=0;
    gl.bxPrograms={
        source(s,src){ids.set(s,sourceId.get(src))},
        attach(p,s){
            const list=attached.get(p)??[];
            list.push(s);attached.set(p,list);
        },
        take(p){
            const list=attached.get(p);
            if(list?.length!==2)return;
            const key=[gl.VERTEX_SHADER,gl.FRAGMENT_SHADER].map(t=>ids.get(list.find(s=>s.bxType===t))).join(',');
            const listForKey=ready.get(key);
            if(!listForKey?.length){misses++;return}
            const program=listForKey.pop();
            if(!listForKey.length)ready.delete(key);
            hits++;
            if(trace && (hits===1||hits%50===0))console.log('WORLD REUSED',hits,'misses',misses);
            return program;
        }
    };
    function release(){
        for(const group of ready.values())for(const p of group)gl.deleteProgram(p);
        ready.clear();
        delete gl.bxPrograms;
        if(trace)console.log('WORLD PROGRAM END',hits,misses);
    }
    // Discard unused variants after the initial tour or on context loss.
    // Once handed to Godot a program is owned only by the engine.
    canvas.addEventListener('webglcontextlost',release,{once:true});
    signal.addEventListener('abort',()=>setTimeout(release,10*60*1000),{once:true});
    const limit=Math.max(2,Math.min(8,Math.floor((navigator.hardwareConcurrency||4)/2)));
    let count=0,done=0;
    function submit(pair){
        const program=gl.createProgram();
        if(!program)throw Error('WebGL program');
        active.set(program,pair.join(','));
        for(const [type,key] of [[gl.VERTEX_SHADER,pair[0]],[gl.FRAGMENT_SHADER,pair[1]]]){
            const shader=gl.createShader(type);
            if(!shader)throw Error('WebGL shader');
            try{
                gl.shaderSource(shader,shaders[key].map(i=>lines[i]).join('\n'));
                gl.compileShader(shader);
                gl.attachShader(program,shader);
            }finally{gl.deleteShader(shader)}
        }
        gl.linkProgram(program);
    }
    try{
        while(!signal.aborted && !gl.isContextLost() && (active.size||count<pairs.length)){
            for(const [p,key] of active){
                if(!gl.getProgramParameter(p,ext.COMPLETION_STATUS_KHR))continue;
                if(gl.getProgramParameter(p,gl.LINK_STATUS)){
                    const group=ready.get(key)??[];
                    group.push(p);
                    ready.set(key,group);
                    valid++;
                }else gl.deleteProgram(p);
                active.delete(p);done++;
            }
            const until=performance.now()+4;
            while(active.size<limit && count<pairs.length && performance.now()<until)
                submit(pairs[count++]);
            if(active.size || count<pairs.length)await new Promise(resolve=>setTimeout(resolve,35));
        }
    }finally{
        for(const p of active.keys())gl.deleteProgram(p);
        if(trace)console.log('WORLD PROGRAMS',done,pairs.length,'valid',valid,'parallel',limit,'ms',Math.round(performance.now()-start));
    }
}
