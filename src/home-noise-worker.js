/* Homepage-only CPU renderer. Smooth scalar reconstruction, no GPU context. */
(() => {
  'use strict';
  const seed = 173;
  const cache = new Map();
  const palettes = {
    light: ['83d3c9','b7bde8','97c9e2','bae2cd','a3dfd5','8bcfd7','83d3c9'],
    dark: ['83d3c9','b7bde8','97c9e2','bae2cd','a3dfd5','8bcfd7','83d3c9']
  };
  for (const theme in palettes) palettes[theme] = palettes[theme].map(hex =>
    [0,2,4].map(i => parseInt(hex.slice(i,i+2),16)));
  let contexts, pixels, fields, rows, size=0, output=0;
  const clamp = value => Math.max(0, Math.min(1, value));
  const fade = t => t*t*t*(t*(t*6-15)+10);
  function lattice(x,y,z) {
    const key = z*262144 + (y+256)*512 + x+256;
    if (cache.has(key)) return cache.get(key);
    let n = (Math.imul(x,374761393) + Math.imul(y,668265263) +
      Math.imul(seed,1442695041) + Math.imul(z,1597334677)) >>> 0;
    n = Math.imul(n ^ (n >>> 13),1274126177) >>> 0;
    const value = ((n ^ (n >>> 16)) >>> 0) / 4294967295 * 2 - 1;
    cache.set(key,value);
    return value;
  }
  function noise(x,y,z) {
    const ix=Math.floor(x), iy=Math.floor(y), iz=Math.floor(z);
    const sx=fade(x-ix), sy=fade(y-iy), sz=fade(z-iz);
    const plane = depth => {
      const a=lattice(ix,iy,depth), b=lattice(ix+1,iy,depth);
      const c=lattice(ix,iy+1,depth), d=lattice(ix+1,iy+1,depth);
      return (a+(b-a)*sx)*(1-sy)+(c+(d-c)*sx)*sy;
    };
    const a=plane(iz);
    return a+(plane(iz+1)-a)*sz;
  }
  function fbm(x,y,t) {
    return (noise(x,y,t) + .38*noise(x*2.03+17.2,y*2.03-8.1,t*1.13) +
      .12*noise(x*4.13-5.6,y*4.13+23.4,t*1.31)) / 1.5;
  }
  // Catmull-Rom reconstructs the scalar field BEFORE palette mapping. Scaling a
  // colored 64px image cannot recover curved color boundaries between samples.
  function cubic(a,b,c,d,t) {
    return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
  }
  self.onmessage = ({data}) => {
    if (data.type === 'init') {
      contexts=(data.canvases || [data.canvas]).map(canvas => {
        canvas.width=640; canvas.height=640;
        const context=canvas.getContext('2d',{alpha:false});
        if (!context) throw new Error('Canvas2D unavailable');
        return context;
      });
      return;
    }
    const started=performance.now();
    if (size !== data.size) {
      size=data.size; output=640;
      pixels=contexts[0].createImageData(output,output);
      fields=new Float32Array(size*size*2);
      rows=new Float32Array(output*size*2);
    }
    const palette=palettes[data.theme];
    const t=data.time*.025;
    for (let y=0; y<size; y++) for (let x=0; x<size; x++) {
      const u=x/(size-1)*3, v=y/(size-1)*3;
      const qx=fbm(u+3.8,v-1.2,t), qy=fbm(u-8.7,v+6.4,t);
      const rx=fbm(u+1.5*qx+12.4,v+1.5*qy+2.8,t);
      const ry=fbm(u+1.5*qx-4.6,v+1.5*qy+19.3,t);
      const phase=clamp(.5+.92*fbm(u+1.8*rx,v+1.8*ry,t));
      let weight=data.fullField ? 1 : clamp(1.8-y/(size-1)*2+.25*qy);
      weight=weight*weight*(3-2*weight);
      const offset=(y*size+x)*2;
      fields[offset]=phase; fields[offset+1]=weight;
    }
    // Separable cubic interpolation: two small fields, one bounded output;
    // never allocate at viewport size or multiply by devicePixelRatio.
    for(let y=0;y<size;y++) for(let x=0;x<output;x++) {
      const sx=x/(output-1)*(size-1), ix=Math.floor(sx), tx=sx-ix;
      const a=(y*size+Math.max(0,ix-1))*2, b=(y*size+ix)*2;
      const c=(y*size+Math.min(size-1,ix+1))*2, d=(y*size+Math.min(size-1,ix+2))*2;
      const offset=(y*output+x)*2;
      for(let ch=0;ch<2;ch++) rows[offset+ch]=cubic(fields[a+ch],fields[b+ch],fields[c+ch],fields[d+ch],tx);
    }
    for(let y=0;y<output;y++) {
      const sy=y/(output-1)*(size-1), iy=Math.floor(sy), ty=sy-iy;
      const a=Math.max(0,iy-1)*output*2, b=iy*output*2;
      const c=Math.min(size-1,iy+1)*output*2, d=Math.min(size-1,iy+2)*output*2;
      for(let x=0;x<output;x++) {
        const i=x*2;
        const phase=clamp(cubic(rows[a+i],rows[b+i],rows[c+i],rows[d+i],ty));
        const weight=clamp(cubic(rows[a+i+1],rows[b+i+1],rows[c+i+1],rows[d+i+1],ty));
        const position=phase*6, index=Math.min(Math.floor(position),5);
        let blend=position-index; blend=blend*blend*(3-2*blend);
        const offset=(y*output+x)*4;
        for (let channel=0; channel<3; channel++) {
          const color=palette[index][channel]+(palette[index+1][channel]-palette[index][channel])*blend;
          pixels.data[offset+channel]=Math.round(palette[0][channel]+(color-palette[0][channel])*weight);
        }
        pixels.data[offset+3]=255;
      }
    }
    contexts[data.buffer || 0].putImageData(pixels,0,0);
    if (cache.size > 8192) cache.clear();
    self.postMessage({id:data.id,ms:performance.now()-started,size,output,time:data.time,theme:data.theme,buffer:data.buffer || 0});
  };
})();
