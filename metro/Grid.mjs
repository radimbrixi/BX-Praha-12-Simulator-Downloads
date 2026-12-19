// Reversible 32-bit delta and byte planes. This works on original bits,
// including the grid header. It never rounds coordinates or heights.
export function encodeGrid(bytes){
    if(bytes.length%4)throw Error('Neúplná mřížka');
    const n=bytes.length/4,out=new Uint8Array(bytes.length);
    const words=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
    let prev=0;
    for(let i=0;i<n;i++){
        const value=words.getInt32(i*4,true),diff=(value-prev)|0;
        const code=(diff<<1)^(diff>>31);
        for(let k=0;k<4;k++)out[i+k*n]=code>>>(8*k);
        prev=value;
    }
    return out;
}
export function decodeGrid(bytes){
    if(bytes.length%4)throw Error('Neúplná mřížka');
    const n=bytes.length/4,out=new Uint8Array(bytes.length),view=new DataView(out.buffer);
    let prev=0;
    for(let i=0;i<n;i++){
        const code=bytes[i]|(bytes[i+n]<<8)|(bytes[i+2*n]<<16)|(bytes[i+3*n]<<24);
        prev=(prev+((code>>>1)^-(code&1)))|0;
        view.setInt32(i*4,prev,true);
    }
    return out;
}
