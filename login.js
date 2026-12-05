(function(){
 /* compact SHA-256 (works on http/file without crypto.subtle) */
 function sha256(str){
  const K=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
  let H=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
  const bytes=new TextEncoder().encode(str),l=bytes.length,n=((l+9+63)>>6)<<6,buf=new Uint8Array(n);buf.set(bytes);buf[l]=0x80;
  const dv=new DataView(buf.buffer);dv.setUint32(n-4,(l*8)>>>0,false);dv.setUint32(n-8,Math.floor(l*8/4294967296),false);
  const W=new Uint32Array(64),R=(x,k)=>(x>>>k)|(x<<(32-k));
  for(let o=0;o<n;o+=64){for(let i=0;i<16;i++)W[i]=dv.getUint32(o+i*4,false);
   for(let i=16;i<64;i++){const a=W[i-15],b=W[i-2];W[i]=(W[i-16]+(R(a,7)^R(a,18)^(a>>>3))+W[i-7]+(R(b,17)^R(b,19)^(b>>>10)))>>>0}
   let [a,b,c,d,e,f,g,h]=H;
   for(let i=0;i<64;i++){const t1=(h+(R(e,6)^R(e,11)^R(e,25))+((e&f)^(~e&g))+K[i]+W[i])>>>0,t2=((R(a,2)^R(a,13)^R(a,22))+((a&b)^(a&c)^(b&c)))>>>0;h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0}
   H[0]+=a;H[1]+=b;H[2]+=c;H[3]+=d;H[4]+=e;H[5]+=f;H[6]+=g;H[7]+=h}
  return Array.from(H).map(x=>('00000000'+x.toString(16)).slice(-8)).join('')}
 const OK='e8091a570619538dbf76f06ea2914beb2f21f2005afe91f4fd19fcc539087a60';
 const h=(u,p)=>sha256('rcat1|'+u.trim().toLowerCase()+'|'+p);
 function authed(){try{return localStorage.getItem('rcat_auth')===OK||sessionStorage.getItem('rcat_auth')===OK}catch(e){return false}}
 const ov=document.getElementById('login'),m=document.getElementById('app');
 function show(){document.body.classList.remove('locked')}
 document.querySelectorAll('.ltitle span').forEach((s,i)=>s.style.setProperty('--i',i));
 if(authed()){show();return}
 document.body.classList.add('locked');
 document.getElementById('lgo').onclick=go;document.getElementById('lp').onkeydown=e=>{if(e.key==='Enter')go()};
 function go(){const u=document.getElementById('lu').value,p=document.getElementById('lp').value,msg=document.getElementById('lmsg');
  if(h(u,p)===OK){try{(document.getElementById('lr').checked?localStorage:sessionStorage).setItem('rcat_auth',OK)}catch(e){}show()}else{msg.textContent='نام کاربری یا رمز عبور نادرست است'}}
 window.RCLogout=()=>{try{localStorage.removeItem('rcat_auth');sessionStorage.removeItem('rcat_auth')}catch(e){}location.reload()};
})();
