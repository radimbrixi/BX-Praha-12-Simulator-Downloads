const select=document.querySelector('#find');
select.addEventListener('change',()=>{
    if(select.value)document.querySelector('#bod-'+select.value).scrollIntoView();
});
if(self===top)document.querySelector('#standalone').hidden=false;
else{
    // Do not change the parent URL or insert a browser-history entry on every jump.
    document.addEventListener('click',event=>{
        const link=event.target.closest('a[href^="#"]');
        if(!link)return;
        const dest=document.getElementById(link.hash.slice(1));
        if(dest){event.preventDefault();dest.scrollIntoView();}
    });
    let sent=false;
    const reading=()=>{
        if(sent)return;
        sent=true;
        parent.postMessage('bx-guide-reading',location.origin);
    };
    for(const event of ['pointerdown','keydown','wheel','touchstart','scroll'])
        window.addEventListener(event,reading,{once:true,passive:true});
}
