// The canvas is cross-origin isolated for threaded audio. Only the player
// gets an ephemeral, credentialless context. It never runs in the game page.
const host='https://www.youtube-nocookie.com';
export function createCinema(canvas){
    let frame,state='idle',muted,listener,timer,ready=false;
    const send=(event,func,args=[])=>frame?.contentWindow?.postMessage(
        JSON.stringify({event,func,args,id:'cinema',channel:'widget'}),host);
    const command=(name,...args)=>send('command',name,args);
    function focusGame(){
        if(!document.hidden && document.activeElement===frame)canvas.focus({preventScroll:true});
    }
    function onBlur(){
        // A click on a cross-origin control moves keyboard focus to the frame.
        // Return it after the control receives the click, including on resume.
        const current=frame;
        setTimeout(()=>{if(current && current===frame)focusGame()},0);
    }
    function closeScreen(){
        if(!frame)return;
        clearInterval(timer);
        window.removeEventListener('message',listener);
        window.removeEventListener('blur',onBlur);
        window.removeEventListener('focus',focusGame);
        const old=frame;
        frame=null;state='idle';ready=false;
        old.remove();
        if(!document.hidden)canvas.focus({preventScroll:true});
    }
    function update(x,y,width,height,silent){
        if(!frame)return;
        const rect=canvas.getBoundingClientRect();
        const sx=rect.width/canvas.width,sy=rect.height/canvas.height;
        Object.assign(frame.style,{left:(rect.left+x*sx)+'px',top:(rect.top+y*sy)+'px',
            width:(width*sx)+'px',height:(height*sy)+'px'});
        if(muted!==silent && ready)command(silent?'mute':'unMute');
        muted=silent;
    }
    function open(id,x,y,width,height,silent){
        closeScreen();
        if(!/^[a-zA-Z0-9_-]{11}$/.test(id)){state='error';return;}
        state='loading';
        const player=frame=document.createElement('iframe');
        player.id='cinema';
        player.title='Kino Modřany';
        player.tabIndex=-1;
        player.setAttribute('credentialless','');
        player.allow='autoplay; encrypted-media';
        player.referrerPolicy='strict-origin-when-cross-origin';
        player.style.cssText='position:fixed;z-index:1;border:0;background:#050913';
        update(x,y,width,height,silent);
        const url=new URL('/embed/'+id,host);
        url.search=new URLSearchParams({enablejsapi:1,origin:location.origin,autoplay:1,
            mute:silent?1:0,controls:1,playsinline:1,fs:0,rel:0,disablekb:1,hl:'cs'});
        player.src=url.href;
        listener=e=>{
            if(frame!==player || e.source!==player.contentWindow || e.origin!==host)return;
            let data;
            try{data=typeof e.data==='string'?JSON.parse(e.data):e.data}catch{return}
            if(!data || state==='error')return;
            if(data.event==='onError'){state='error';return;}
            if(data.event==='onAutoplayBlocked'){state='blocked';return;}
            if(!ready && (data.event==='onReady' || data.event==='initialDelivery')){
                ready=true;
                clearInterval(timer);
                for(const name of ['onStateChange','onError','onAutoplayBlocked'])command('addEventListener',name);
                command(muted?'mute':'unMute');
                command('playVideo');
                state='ready';
            }
            const code=data.event==='onStateChange'?data.info:data.info?.playerState;
            if(code===0)state='ended';
            if(code===1)state='playing';
            if(code===2)state='paused';
        };
        window.addEventListener('message',listener);
        window.addEventListener('blur',onBlur);
        window.addEventListener('focus',focusGame);
        player.addEventListener('error',()=>{if(frame===player)state='error'});
        document.body.append(player);
        timer=setInterval(()=>send('listening'),250);
    }
    return {open,update,closeScreen,status:()=>state,togglePlayback(){
        if(ready)command(state==='playing'?'pauseVideo':'playVideo');
    }};
}
