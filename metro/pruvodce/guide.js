const select=document.querySelector('#find');
select.addEventListener('change',()=>{
    if(select.value)document.querySelector('#bod-'+select.value).scrollIntoView();
});
const viewer=document.querySelector('#viewer');
const frame=viewer.querySelector('div');
document.addEventListener('click',event=>{
    const button=event.target.closest('.scene button');
    if(!button)return;
    const photo=button.querySelector('img');
    const copy=photo.cloneNode();
    copy.loading='eager';
    frame.replaceChildren(copy);
    viewer.querySelector('#caption').textContent=photo.alt;
    viewer.showModal();
});
viewer.addEventListener('click',event=>{
    if(event.target===viewer || event.target.closest('img'))viewer.close();
});
viewer.addEventListener('close',()=>frame.replaceChildren());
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
