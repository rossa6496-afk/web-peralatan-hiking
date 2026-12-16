(()=>{'use strict';
const WA='6281336801141'; // ganti nomor WhatsApp (format 62...)
const SIZES=['39','40','41','42','43','44']; // ukuran sepatu (EU)
const P=[{"id": 1, "n": "Carrier Lereng 60L Anti Air", "c": "tas", "p": 679000, "o": 799000, "e": "🎒", "t": "Diskon", "d": "Carrier 60 liter anti air dengan punggung empuk untuk pendakian 3 hari atau lebih."}, {"id": 2, "n": "Tenda Kabut Dome 2 Orang Double Layer", "c": "tenda", "p": 899000, "o": 1100000, "e": "⛺", "t": "Terlaris", "d": "Tenda dome double layer untuk 2 orang, tahan angin dan hujan."}, {"id": 3, "n": "Sepatu Jejak Waterproof", "c": "sepatu", "p": 749000, "e": "🥾", "t": "Baru", "d": "Sepatu gunung waterproof dengan sol bergerigi untuk jalur basah dan berbatu."}, {"id": 4, "n": "Trekking Pole Carbon Lipat Puncak", "c": "pole", "p": 349000, "e": "🥢", "t": "Terlaris", "d": "Trekking pole carbon 3 segmen yang ringan dan mudah dilipat."}, {"id": 5, "n": "Daypack Embun 25L Ringan", "c": "tas", "p": 289000, "e": "🎒", "d": "Daypack 25 liter ringan untuk pendakian tektok."}, {"id": 6, "n": "Tenda Kabut Ultralight 1 Orang", "c": "tenda", "p": 1250000, "e": "⛺", "d": "Tenda ultralight 1 orang yang ringkas saat dilipat."}, {"id": 7, "n": "Sepatu Jejak Trail Low Cut", "c": "sepatu", "p": 559000, "e": "🥾", "d": "Sepatu trail low cut ringan untuk jalur landai."}, {"id": 8, "n": "Jaket Fajar Windproof Ringan", "c": "jaket", "p": 329000, "e": "🧥", "d": "Jaket windproof ringan yang mudah dilipat."}, {"id": 9, "n": "Jaket Fajar Gunung Hangat", "c": "jaket", "p": 459000, "e": "🧥", "d": "Jaket hangat untuk suhu dingin di area puncak."}, {"id": 10, "n": "Trekking Pole Aluminium Puncak", "c": "pole", "p": 179000, "e": "🥢", "d": "Trekking pole aluminium kokoh dengan harga terjangkau."}, {"id": 11, "n": "Sleeping Bag Senja Polar 0°C", "c": "sleeping", "p": 329000, "e": "🛌", "d": "Sleeping bag polar yang hangat sampai sekitar 0°C."}, {"id": 12, "n": "Sleeping Bag Senja Ultralight", "c": "sleeping", "p": 459000, "e": "🛌", "d": "Sleeping bag ultralight yang ringkas saat dilipat."}];
const $=s=>document.querySelector(s),rp=n=>'Rp'+n.toLocaleString('id-ID');
const prm=new URLSearchParams(location.search);
let cat=document.querySelector('#grid')?.dataset.cat||prm.get('cat')||'all',q=(prm.get('q')||'').toLowerCase(),sort='default',cart={};
try{cart=JSON.parse(localStorage.getItem('alt-cart')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('alt-cart',JSON.stringify(cart))}catch(e){}};
const item=k=>{const[id,sz,cl]=k.split('|');return Object.assign({},P.find(x=>x.id==id),{sz:sz||undefined,cl:cl||undefined})};
const opt=x=>[x.sz?'Ukuran '+x.sz:'',x.cl?'Warna '+x.cl:''].filter(Boolean).join(' · ');
const toast=(t,link)=>{const el=$('#toast');el.innerHTML=t+(link?' <a href="keranjang.html">Lihat keranjang</a>':'');el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2600)};

// Ilustrasi produk (ganti dengan foto asli)
const COL={tas:[['#b83a6a','#8a2650'],['#586b3d','#3f4f2a'],['#2f6b8a','#1f4d66']],tenda:[['#3f8a4a','#2a6234'],['#e8731a','#b85410'],['#5d6b78','#3d4852']],sepatu:[['#9b6a3c','#6e4825'],['#4a5a44','#2f3a2a'],['#5d6b78','#3d4852']],jaket:[['#e8731a','#b85410'],['#2f6b8a','#1f4d66'],['#4a5a44','#2f3a2a']],pole:[['#c62f3a','#8f1f28'],['#e8731a','#b85410'],['#2f3a2a','#16231a']],sleeping:[['#e8731a','#b85410'],['#2f6b8a','#1f4d66'],['#586b3d','#3f4f2a']]};
const SH='<ellipse cx="60" cy="110" rx="36" ry="5" fill="#000" opacity=".13"/>';
const SHAPES={
 tas:(C,D)=>`<rect x="30" y="26" width="60" height="80" rx="24" fill="${C}"/><path d="M30 52q30 14 60 0v-8q-30 12-60 0z" fill="${D}"/><rect x="40" y="68" width="40" height="30" rx="10" fill="${D}"/><path d="M48 28q12-22 24 0" stroke="${D}" stroke-width="5" fill="none"/><rect x="46" y="76" width="28" height="3" rx="1.5" fill="${C}"/>`,
 tenda:(C,D)=>`<path d="M8 104 60 26l52 78z" fill="${C}"/><path d="M60 26 8 104h24z" fill="${D}" opacity=".45"/><path d="M60 58 44 104h32z" fill="${D}"/><path d="M60 26v78" stroke="#fff" stroke-width="2" opacity=".5"/>`,
 sepatu:(C,D)=>`<path d="M26 24h32v32q0 8 10 12l28 8q18 5 18 22v6H26z" fill="${C}"/><rect x="22" y="90" width="82" height="14" rx="7" fill="${D}"/><rect x="26" y="24" width="32" height="10" fill="${D}"/><path d="M58 60l-12-4M68 68l-12-4M78 74l-12-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
 jaket:(C,D)=>`<path d="M44 20h32l24 16 10 56-16 4-5-32v40H31V64l-5 32-16-4 10-56z" fill="${C}"/><path d="M52 20l8 14 8-14z" fill="${D}"/><path d="M60 34v72" stroke="${D}" stroke-width="3"/><rect x="36" y="76" width="18" height="6" rx="3" fill="${D}"/><rect x="66" y="76" width="18" height="6" rx="3" fill="${D}"/>`,
 pole:(C,D)=>`<g stroke-linecap="round" fill="none"><path d="M30 108 54 22" stroke="#7a828a" stroke-width="5"/><path d="M52 30l3-12" stroke="${C}" stroke-width="11"/><path d="M62 108 86 22" stroke="#7a828a" stroke-width="5"/><path d="M84 30l3-12" stroke="${C}" stroke-width="11"/><path d="M44 62l2-7M76 62l2-7" stroke="${D}" stroke-width="8"/></g>`,
 sleeping:(C,D)=>`<rect x="34" y="14" width="52" height="94" rx="26" fill="${C}"/><circle cx="60" cy="34" r="16" fill="${D}"/><path d="M60 50v54" stroke="${D}" stroke-width="3"/><path d="M38 70h44M38 86h44" stroke="${D}" stroke-width="2.5" opacity=".6"/>`};
const art=x=>{const v=COL[x.c][x.id%3];return`<svg viewBox="0 0 120 120" role="img" aria-label="${x.n}">${SH}${SHAPES[x.c](v[0],v[1])}</svg>`};

// Kartu & grid produk
// Halaman detail tiap produk. Produk baru perlu file HTML sendiri dengan nama sesuai pola ini.
const link=x=>'produk-'+x.n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.html';
// WARNA: pilihan warna untuk semua produk
const COLORS=[['Biru','#2f6fb5'],['Pink','#ec7fa9'],['Abu-abu','#8b9097'],['Hitam','#1d1f21']];
// WARNA KHUSUS PER PRODUK: produk yang tidak ada di sini memakai 4 warna di atas.
// Tulis nama warnanya saja, urutan = urutan bulatan. Nama warna yang tersedia ada di PALET.
// Foto tiap warna otomatis dicari di img/produk-{id}-{warna}.webp (lihat bagian FOTO BERGANTI WARNA).
const PALET={Biru:'#2f6fb5',Pink:'#ec7fa9','Abu-abu':'#8b9097',Hitam:'#1d1f21',Hijau:'#3f8a4a',Oranye:'#e8731a',Merah:'#c62f3a',Kuning:'#e9b824',Cokelat:'#7a5230',Putih:'#f4f4f2',Ungu:'#7a4fb0'};
const WARNA_PRODUK={
  2:['Biru','Hijau','Abu-abu','Hitam'],   // Tenda Kabut Dome 2 Orang: Pink diganti Hijau
  4:['Biru','Merah','Abu-abu','Hitam'],   // Trekking Pole Carbon Lipat Puncak: Pink diganti Merah
  6:['Biru','Hijau','Abu-abu','Hitam'],   // Tenda Kabut Ultralight 1 Orang: Pink diganti Hijau
  8:['Biru','Pink','Abu-abu','Hijau'],   // Jaket Fajar Windproof Ringan: Hitam diganti Hijau
  9:['Biru','Hijau','Abu-abu','Hitam'],   // Jaket Fajar Gunung Hangat: Pink diganti Hijau
  10:['Biru','Pink','Abu-abu','Oranye'],   // Trekking Pole Aluminium Puncak: Hitam diganti Oranye
  11:['Biru','Hijau','Abu-abu','Hitam'],   // Sleeping Bag Senja Polar 0°C: Pink diganti Hijau
  12:['Biru','Oranye','Abu-abu','Hitam'],   // Sleeping Bag Senja Ultralight: Pink diganti Oranye
};
const warnaUntuk=id=>(WARNA_PRODUK[id]||COLORS.map(c=>c[0])).map(n=>[n,PALET[n]||(COLORS.find(c=>c[0]===n)||[])[1]||'#999']);
const colorsHtml=x=>`<div class="colors" role="radiogroup" aria-label="Pilih warna ${x.n}"><span class="cl-l">Pilih warna</span>${warnaUntuk(x.id).map(([n,h])=>`<label title="${n}"><input type="radio" name="cl${x.id}" value="${n}"><span class="cl" style="--c:${h}"></span><span class="cl-n">${n}</span></label>`).join('')}</div>`;
const sizesHtml=x=>`<div class="sizes" role="radiogroup" aria-label="Pilih ukuran sepatu ${x.n}"><span class="sz-l">Pilih ukuran (EU)</span>${SIZES.map(s=>`<label><input type="radio" name="sz${x.id}" value="${s}"><span class="sz">${s}</span></label>`).join('')}</div>`;
// Foto produk: ubah ke true setelah file img/produk-1.webp sampai img/produk-12.webp ada
const FOTO_PRODUK=true;
const fb=x=>grid.dataset.art?art(x):`<span aria-hidden="true">${x.e}</span>`;
window.__fb=id=>fb(P.find(x=>x.id==id));
const thumb=x=>FOTO_PRODUK?`<img src="img/produk-${x.id}.webp" alt="${x.n}" width="800" height="800" loading="lazy" onerror="this.outerHTML=window.__fb(${x.id})">`:fb(x);
const grid=$('#grid');
function render(){
  if(!grid)return;
  let l=P.filter(x=>(cat==='all'||x.c===cat)&&x.n.toLowerCase().includes(q));const total=l.length;
  if(sort==='low')l.sort((a,b)=>a.p-b.p);if(sort==='high')l.sort((a,b)=>b.p-a.p);
  const lim=Number(grid.dataset.limit)||0;if(lim)l=l.slice(0,lim);
  grid.innerHTML=l.map(x=>`<article class="card"><a class="thumb" href="${link(x)}" aria-label="Lihat detail ${x.n}">${x.t?`<span class="tag">${x.t}</span>`:''}${thumb(x)}</a><div class="info"><h3><a href="${link(x)}">${x.n}</a></h3><span class="price">${rp(x.p)}${x.o?`<s>${rp(x.o)}</s>`:''}</span>${grid.dataset.art?`<p class="desc">${x.d}</p>`:''}<div class="btns"><a class="more" href="${link(x)}">Lihat Detail</a></div></div></article>`).join('');
  const em=$('#empty');if(em)em.hidden=total>0;
  const r=$('#result');if(r)r.textContent=total+' produk ditemukan';
  document.querySelectorAll('#chips button').forEach(b=>b.classList.toggle('on',b.dataset.cat===cat));
}
const chips=$('#chips');
if(chips)chips.addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;cat=b.dataset.cat;history.replaceState(null,'',cat==='all'?location.pathname:location.pathname+'?cat='+cat);render()});
const so=$('#sort');if(so)so.addEventListener('change',e=>{sort=e.target.value;render()});

// Akun (disimpan di browser ini): ikon di header + data pengguna untuk checkout
const AK={u:'alterra-users',s:'alterra-session',o:'alterra-orders'};
const akRead=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return {}}};
const me=(()=>{const e=localStorage.getItem(AK.s),u=akRead(AK.u);return e&&u[e]?Object.assign({e},u[e]):null})();
(()=>{
  const cartLink=document.querySelector('.icons a[href="keranjang.html"]');if(!cartLink)return;
  const a=document.createElement('a');a.className='acc';a.href='akun.html';
  a.setAttribute('aria-label',me?'Akun saya: '+me.n:'Masuk atau daftar akun');
  if(location.pathname.split('/').pop()==='akun.html')a.setAttribute('aria-current','page');
  a.innerHTML=me?'<i class="av"></i>':'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  if(me)a.querySelector('.av').textContent=(me.n||'?').trim().charAt(0).toUpperCase();
  cartLink.before(a);
})();
const saveOrder=via=>{
  if(!me)return;
  try{const all=akRead(AK.o),{t}=sums(),d=shipData();
    (all[me.e]=all[me.e]||[]).unshift({id:'ALT-'+Date.now().toString(36).toUpperCase(),t:Date.now(),via,total:t,ship:d,items:Object.entries(cart).map(([k,c])=>{const x=item(k);return{n:x.n,o:opt(x),c,p:x.p}})});
    localStorage.setItem(AK.o,JSON.stringify(all))}catch(e){}
};

// Pencarian header
const sf=$('#searchForm'),qi=$('#q');
if(q&&qi){qi.value=prm.get('q')}
$('#searchToggle').addEventListener('click',e=>{sf.hidden=!sf.hidden;e.currentTarget.setAttribute('aria-expanded',String(!sf.hidden));if(!sf.hidden)qi.focus()});

// Keranjang: kunci "id" atau "id|ukuran"
function pick(id){
  const x=P.find(p=>p.id==id);let key=String(id);
  if(x.c==='sepatu'){
    const r=document.querySelector(`input[name="sz${id}"]:checked`);
    if(!r){const g=document.querySelector(`input[name="sz${id}"]`).closest('.sizes');g.classList.add('need');setTimeout(()=>g.classList.remove('need'),900);toast('Pilih ukuran sepatu dulu.');return null}
    key+='|'+r.value;
  }else key+='|';
  if(!document.querySelector(`input[name="cl${id}"]`))return key.replace(/\|$/,'');
  const c=document.querySelector(`input[name="cl${id}"]:checked`);
  if(!c){const g=document.querySelector(`input[name="cl${id}"]`).closest('.colors');g.classList.add('need');setTimeout(()=>g.classList.remove('need'),900);toast('Pilih warna dulu.');return null}
  key+='|'+c.value;
  return key;
}
document.addEventListener('click',e=>{
  const qd=e.target.closest('[data-qd]');if(qd){const o=document.querySelector('.qty output');if(o){const n=Math.max(0,Math.min(99,(Number(o.textContent)||0)+Number(qd.dataset.qd)));o.textContent=n;const bx=qd.closest('.qty');bx.querySelector('[data-qd="-1"]').disabled=n<=0;bx.querySelector('[data-qd="1"]').disabled=n>=99}return}
  const jml=()=>{const o=document.querySelector('.qty output');return o?Math.max(0,Math.min(99,Number(o.textContent)||0)):1};
  const needQty=()=>{const r=document.querySelector('.qty-row');if(r){r.classList.add('need');setTimeout(()=>r.classList.remove('need'),900)}toast('Atur jumlah dulu (minimal 1).');};   // jumlah dari tombol + / -
  const a=e.target.closest('[data-add]');if(a){const k=pick(a.dataset.add);if(!k)return;const q=jml();if(!q){needQty();return}cart[k]=(cart[k]||0)+q;upd();toast('Ditambahkan ke keranjang.',true)}
  const b=e.target.closest('[data-buy]');if(b){const k=pick(b.dataset.buy);if(!k)return;const q=jml();if(!q){needQty();return}cart[k]=(cart[k]||0)+q;upd();location.href='keranjang.html'}
  const m=e.target.closest('[data-q]');if(m){const i=m.dataset.q.lastIndexOf(',');const k=m.dataset.q.slice(0,i),d=Number(m.dataset.q.slice(i+1));cart[k]=(cart[k]||0)+d;if(cart[k]<1)delete cart[k];upd()}
});
const zone=$('#zone');
const sums=()=>{const s=Object.entries(cart).reduce((t,[k,n])=>t+item(k).p*n,0);const sh=s&&zone?Number(zone.value):0;return{s,sh,t:s+sh}};
const thumbHtml=x=>`<span class="e"><img src="img/produk-${x.id}.webp" alt="" width="64" height="64" loading="lazy" onerror="this.parentNode.textContent='${x.e}'"></span>`;
function upd(){
  const n=Object.values(cart).reduce((a,b)=>a+b,0);$('#count').textContent=n;$('#count2').textContent=n;save();
  const it=$('#items');if(!it)return;
  const ent=Object.entries(cart);
  it.innerHTML=n?ent.map(([k,c])=>{const x=item(k);return`<li>${thumbHtml(x)}<div class="cname">${x.n}${opt(x)?`<small>${opt(x)}</small>`:''}<b>${rp(x.p)}</b><div class="q"><button data-q="${k},-1" aria-label="Kurangi">−</button><span>${c}</span><button data-q="${k},1" aria-label="Tambah">+</button></div></div><div class="ck-lt"><span>${rp(x.p*c)}</span><button class="rm" data-q="${k},-999" aria-label="Hapus ${x.n}">Hapus</button></div></li>`}).join(''):'<li class="emptyc">Keranjang masih kosong. <a href="produk.html">Pilih peralatan hiking</a></li>';
  const si=$('#sumItems');
  if(si)si.innerHTML=n?ent.map(([k,c])=>{const x=item(k);return`<li>${thumbHtml(x)}<div><b>${x.n}</b><small>${opt(x)?opt(x)+' · ':''}× ${c}</small></div><span>${rp(x.p*c)}</span></li>`}).join(''):'<li class="emptyc">Belum ada produk.</li>';
  const{s,sh,t}=sums();$('#sub').textContent=rp(s);$('#ship').textContent=zone&&!zone.value?'—':rp(sh);$('#tot').textContent=rp(t);
  const b2=$('#toStep2');if(b2)b2.disabled=!n;
}
if(zone)zone.addEventListener('change',upd);

// Data pengiriman: disimpan di perangkat bila kotak "Simpan alamat" dicentang
const v=el=>(el&&el.value||'').trim();
const fN=$('#cName'),fP=$('#cPhone'),fC=$('#cCity'),fD=$('#cDist'),fA=$('#cAddr'),fS=$('#cSave'),SK='alterra-ship2';
const shipData=()=>({n:v(fN),p:v(fP),z:zone&&zone.value&&zone.selectedIndex>=0?zone.options[zone.selectedIndex].text:'',c:v(fC),d:v(fD),a:v(fA)});
if(fN&&fP&&fA&&fC&&fD){
  try{const d=JSON.parse(localStorage.getItem(SK)||'{}');fN.value=d.n||'';fP.value=d.p||'';fC.value=d.c||'';fD.value=d.d||'';fA.value=d.a||'';
    if(d.z&&zone){const o=[...zone.options].find(o=>o.text===d.z);if(o)zone.selectedIndex=o.index}}catch(e){}
  if(me){if(!fN.value)fN.value=me.n||'';if(!fP.value)fP.value=me.p||''}
  const sv=()=>{try{if(fS&&!fS.checked){localStorage.removeItem(SK);return}localStorage.setItem(SK,JSON.stringify(shipData()))}catch(e){}};
  [fN,fP,fC,fD,fA].forEach(f=>f.addEventListener('input',()=>{f.removeAttribute('aria-invalid');sv()}));
  if(zone)zone.addEventListener('change',()=>{zone.removeAttribute('aria-invalid');sv()});
  if(fS)fS.addEventListener('change',sv);
}
const checkShip=()=>{
  if(!fN)return true;const d=shipData(),dg=d.p.replace(/\D/g,'');
  const bad=d.n.length<2?[fN,'Isi nama penerima dulu.']:(dg.length<9||dg.length>15)?[fP,'Nomor WhatsApp belum benar.']:!d.z?[zone,'Pilih provinsi dulu.']:d.c.length<2?[fC,'Isi kota atau kabupaten.']:d.d.length<2?[fD,'Isi kecamatan.']:d.a.length<8?[fA,'Tulis alamat lengkap: jalan, nomor, RT/RW.']:null;
  if(bad){bad[0].setAttribute('aria-invalid','true');bad[0].focus();toast(bad[1]);return false}
  return true;
};
// Pesan WhatsApp: langsung detail pengiriman, lalu pesanan (rapi, tanpa daftar otomatis WhatsApp)
const judul=t=>t.toLowerCase().replace(/(^|[\s.\-/])([a-z])/g,(m,a,b)=>a+b.toUpperCase());
const noHp=p=>{const d=p.replace(/\D/g,'');return /^0\d{9,13}$/.test(d)?d.replace(/^(\d{4})(\d{4})(\d+)$/,'$1-$2-$3'):p};
const msg=bayar=>{
  const{s,sh,t}=sums(),d=shipData();
  const kec=judul(d.d.replace(/^(kecamatan|kec\.?)\s+/i,'')),kota=judul(d.c);
  const baris=Object.entries(cart).map(([k,c])=>{const x=item(k),o=opt(x);return '• '+x.n+(o?'\n   '+o:'')+'\n   '+c+' x '+rp(x.p)+' = '+rp(x.p*c)}).join('\n\n');
  return '*DETAIL PENGIRIMAN*\nNama: '+d.n+'\nNo. WhatsApp: '+noHp(d.p)+'\nProvinsi: '+d.z+'\nKota/Kabupaten: '+kota+'\nKecamatan: '+kec+'\nAlamat: '+d.a
    +'\n\n*PESANAN*\n'+baris
    +'\n\n*RINCIAN BIAYA*\nSubtotal: '+rp(s)+'\nOngkir: '+rp(sh)+'\n*Total: '+rp(t)+'*'
    +(bayar?'\n\nPembayaran: '+bayar:'');
};
const wa=t=>window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank','noopener');

// QRIS (tampilan contoh)
const dlg=$('#qris');
if(dlg){let tm;
  const drawQR=seed=>{const c=$('#qr'),x=c.getContext('2d'),N=29,u=c.width/N;let s=seed||7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
    x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#111';
    const fin=(a,b)=>{x.fillRect(a*u,b*u,7*u,7*u);x.fillStyle='#fff';x.fillRect((a+1)*u,(b+1)*u,5*u,5*u);x.fillStyle='#111';x.fillRect((a+2)*u,(b+2)*u,3*u,3*u)};
    const inF=(i,j)=>(i<8&&j<8)||(i>N-9&&j<8)||(i<8&&j>N-9);
    for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(!inF(i,j)&&r()>.52)x.fillRect(i*u,j*u,u,u);
    fin(0,0);fin(N-7,0);fin(0,N-7)};
  $('#payQris').addEventListener('click',()=>{
    const{s,t}=sums();if(!s){toast('Keranjang masih kosong.');return}
    if(!checkShip())return;
    drawQR(t);$('#qAmount').textContent=rp(t);const qs=$('#qShip');if(qs){const d=shipData();qs.textContent='Kirim ke '+d.n+' · '+d.z}dlg.showModal();let sec=900;clearInterval(tm);
    const tick=()=>{$('#timer').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');if(sec--<=0){clearInterval(tm);dlg.close()}};tick();tm=setInterval(tick,1000)});
  $('#qClose').addEventListener('click',()=>{clearInterval(tm);dlg.close()});
  $('#paid').addEventListener('click',()=>{clearInterval(tm);dlg.close();saveOrder('QRIS');wa(msg('QRIS - sudah dibayar, mohon dicek'))});
  $('#payWa').addEventListener('click',()=>{if(!sums().s){toast('Keranjang masih kosong.');return}if(!checkShip())return;saveOrder('WhatsApp');wa(msg(''))});
}

// Langkah checkout: Keranjang → Alamat → Pembayaran
const panels=[1,2,3].map(i=>$('#stp'+i)),stepEls=[...document.querySelectorAll('.ck-steps li')];
if(panels[0]){
  const go=n=>{
    panels.forEach((p,i)=>p.hidden=i!==n-1);
    stepEls.forEach((li,i)=>{li.classList.toggle('on',i===n-1);li.classList.toggle('done',i<n-1);i===n-1?li.setAttribute('aria-current','step'):li.removeAttribute('aria-current')});
    if(n===3){const d=shipData();$('#recName').textContent=d.n+' · '+d.p;$('#recAddr').textContent=[d.a,'Kec. '+d.d,d.c,d.z].join(', ')}
    $('.ck-steps').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  };
  const lg=$('#ckLogin');
  if(lg){if(me){lg.textContent='Masuk sebagai '+me.n+'. Pesanan ini akan tercatat di riwayat akun Anda.'}else{lg.innerHTML='Sudah punya akun? <a href="akun.html">Masuk</a> atau <a href="akun.html?daftar=1">daftar</a> agar data terisi otomatis dan pesanan tercatat.'}}
  $('#toStep2').addEventListener('click',()=>{if(!Object.keys(cart).length){toast('Keranjang masih kosong.');return}go(2)});
  $('#backStep1').addEventListener('click',()=>go(1));
  $('#toStep3').addEventListener('click',()=>{if(!checkShip())return;go(3)});
  $('#backStep2').addEventListener('click',()=>go(2));
}

// Form kontak & newsletter
const cf=$('#cform');if(cf)cf.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(cf);wa('Halo Alterra Outdoor Gear, saya '+f.get('nama')+'.\n'+f.get('pesan'))});
const nw=$('#news');if(nw)nw.addEventListener('submit',e=>{e.preventDefault();$('#newsOk').hidden=false;nw.reset()});

// Slider hero: ganti otomatis, transisi sama untuk semua slide
const hero=$('#hero'),sl=hero?[...hero.querySelectorAll('.slide')]:[],hd=$('#hdots');
if(hd)sl.forEach(()=>hd.appendChild(document.createElement('i')));
if(sl.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  let i=0,timer;
  const go=n=>{
    i=n%sl.length;
    sl.forEach((s,k)=>{s.classList.toggle('on',k===i);const v=s.querySelector('video');if(v){k===i?v.play().catch(()=>{}):v.pause()}});
    hero.classList.toggle('dk',sl[i].dataset.dark==='1');
    if(hd)[...hd.children].forEach((d,k)=>d.classList.toggle('on',k===i));
  };
  const start=()=>{clearInterval(timer);timer=setInterval(()=>go(i+1),3000)};
  document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(timer):start());
  go(0);start();
}

// Kartu FAQ: di layar sentuh, ketuk kartu untuk membalik
if(matchMedia('(hover: none)').matches){
  document.querySelectorAll('.flip').forEach(f=>f.addEventListener('click',()=>{
    const on=f.classList.contains('on');
    document.querySelectorAll('.flip.on').forEach(x=>x.classList.remove('on'));
    if(!on)f.classList.add('on');
  }));
}

// ===== FOTO BERGANTI WARNA (KERANGKA) — halaman detail produk =====
// Cara kerja: saat pilihan warna diklik, foto utama (.pd .thumb > img) diganti.
//
// 1) NAMA OTOMATIS (tanpa perlu mengisi apa pun):
//      img/produk-{id}-{warna}.webp   contoh: img/produk-10-pink.webp
//      {warna} = huruf kecil, spasi/tanda baca jadi "-"  (Abu-abu -> abu-abu)
//
// 2) NAMA KHUSUS (opsional): isi tabel di bawah untuk produk/warna yang
//    fotonya memakai nama file lain. Yang tidak diisi tetap pakai nama otomatis.
const FOTO_WARNA={
  // id produk: { 'Nama Warna': 'lokasi/foto.webp', ... }
  // 10: { 'Biru':'img/trekking-pole-biru.webp', 'Pink':'img/trekking-pole-pink.webp' },
  // 2:  { 'Hitam':'img/tenda-dome-hitam.jpg' },
  4:  { 'Merah':'img/produk-4.webp' },   // Trekking Pole Carbon Lipat Puncak: warna Merah = foto utama (pole merah)
  2:  { 'Hijau':'img/produk-2.webp' },   // Tenda Kabut Dome 2 Orang: warna Hijau = foto utama (tenda hijau-oranye)
  8:  { 'Hijau':'img/produk-8.webp' },   // Jaket Fajar Windproof Ringan: warna Hijau = foto utama (jaket hijau)
  9:  { 'Biru':'img/produk-9.webp' },   // Jaket Fajar Gunung Hangat: warna Biru = foto utama (jaket puffer biru)
  10: { 'Oranye':'img/produk-10.webp' },   // Trekking Pole Aluminium Puncak: warna Oranye = foto utama (gagang oranye)
  11: { 'Hijau':'img/produk-11.webp' },   // Sleeping Bag Senja Polar 0°C: warna Hijau = foto utama (sleeping bag hijau)
  12: { 'Oranye':'img/produk-12.webp' },   // Sleeping Bag Senja Ultralight: warna Oranye = foto utama (sleeping bag oranye)
  7:  { 'Hitam':'img/produk-7.webp' },   // Sepatu Jejak Trail Low Cut: warna Hitam = foto utama (sepatu hitam-hijau)
  6:  { 'Hijau':'img/produk-6.webp' },   // Tenda Kabut Ultralight 1 Orang: warna Hijau = foto utama (tenda hijau)
  5:  { 'Biru':'img/produk-5.webp' },   // Daypack Embun 25L: warna Biru = foto utama (daypack biru)
  1:  { 'Biru':'img/produk-1.webp' },   // Carrier Lereng 60L: warna Biru = foto utama (carrier biru)
  3:  { 'Hitam':'img/produk-3.webp' },   // Sepatu Jejak Waterproof: warna Hitam = foto utama (sepatu hijau-hitam)
};
// 3) Tampilkan label nama warna di pojok foto? (true / false)
const LABEL_WARNA=false;

const fotoWarna=(id,warna)=>{
  const slug=warna.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  return (FOTO_WARNA[id]&&FOTO_WARNA[id][warna])||'img/produk-'+id+'-'+slug+'.webp';
};
document.addEventListener('change',e=>{
  const r=e.target;
  if(!r.matches||!r.matches('.colors input[type="radio"]'))return;
  const img=document.querySelector('.pd .thumb>img');if(!img)return;
  if(!img.dataset.def)img.dataset.def=img.getAttribute('src');   // foto utama = cadangan
  const id=r.name.replace(/^cl/,''),want=fotoWarna(id,r.value);
  const swap=src=>{
    if(img.getAttribute('src')===src)return;
    img.classList.add('swap');                                     // pudar (lihat style.css)
    setTimeout(()=>{img.src=src;img.classList.remove('swap')},180);
  };
  const t=new Image();
  t.onload=()=>swap(want);                    // foto warna ada -> tampilkan
  t.onerror=()=>swap(img.dataset.def);        // belum ada -> kembali ke foto utama
  t.src=want;
  if(LABEL_WARNA){
    let b=img.parentElement.querySelector('.cl-badge');
    if(!b){b=document.createElement('span');b.className='cl-badge';img.parentElement.appendChild(b)}
    b.textContent=r.value;
  }
});

// Terapkan WARNA_PRODUK ke halaman detail (bulatan warna dibuat ulang sesuai daftar produk)
Object.keys(WARNA_PRODUK).forEach(id=>{
  const first=document.querySelector(`input[name="cl${id}"]`),box=first&&first.closest('.colors');
  if(!box)return;
  box.querySelectorAll('label').forEach(l=>l.remove());
  box.insertAdjacentHTML('beforeend',warnaUntuk(id).map(([n,h])=>`<label title="${n}"><input type="radio" name="cl${id}" value="${n}"><span class="cl" style="--c:${h}"></span><span class="cl-n">${n}</span></label>`).join(''));
});

// hilangkan tooltip bawaan browser di pilihan warna (nama warna sudah tampil di chip)
document.querySelectorAll('.colors label[title]').forEach(l=>l.removeAttribute('title'));

// Halaman detail kategori: breadcrumb "Beranda / Kategori / Nama" diganti tombol "← Kembali ke Kategori"
(()=>{
  const bc=document.querySelector('.kd-head .crumbs')||(/kategori-[^/]+\.html$/i.test(location.pathname)?document.querySelector('.crumbs'):null);
  if(!bc)return;
  const kat=[...bc.querySelectorAll('a')].find(a=>/^Kategori$/i.test(a.textContent.trim()));
  const a=document.createElement('a');
  a.className='kembali';                                   // gaya sama dengan "← Kembali ke Produk" (style.css)
  a.href=kat?kat.getAttribute('href'):'kategori.html';
  a.textContent='\u2190 Kembali ke Kategori';
  bc.replaceWith(a);
})();

// Pilihan warna: nama warna terpilih tampil di label ("Warna: Hijau")
document.addEventListener('change',e=>{
  const r=e.target;if(!r.matches||!r.matches('.colors input[type="radio"]'))return;
  const l=r.closest('.colors').querySelector('.cl-l');if(l)l.innerHTML='Warna: <b>'+r.value+'</b>';
});

// Halaman Kategori: klik kategori (menu samping atau kartu) menampilkan produknya di halaman yang sama, tanpa pindah halaman
(()=>{
  const kx=document.querySelector('.kx'),kgrid=kx&&kx.querySelector('.kx-grid'),side=kx&&kx.querySelector('.kx-side');
  if(!kgrid||!side)return;
  const KAT={'tas-gunung':['tas','Tas Gunung'],'tenda':['tenda','Tenda'],'sepatu-gunung':['sepatu','Sepatu Gunung'],'jaket-outdoor':['jaket','Jaket Outdoor'],'trekking-pole':['pole','Trekking Pole'],'sleeping-bag':['sleeping','Sleeping Bag']};
  const slugOf=a=>{
    const m=(a.getAttribute('href')||'').match(/kategori-([a-z-]+)\.html/i);if(m&&KAT[m[1]])return m[1];
    const t=((a.querySelector('.kx-n,b,h2,h3')||a).textContent||'').trim().toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
    return KAT[t]?t:null;
  };
  const home=kgrid.innerHTML;
  window.__art=id=>art(P.find(x=>x.id==id));
  const card=x=>`<article class="card kx-prod"><a class="thumb" href="${link(x)}" aria-label="Lihat detail ${x.n}">${x.t?`<span class="tag">${x.t}</span>`:''}<img src="img/produk-${x.id}.webp" alt="${x.n}" width="800" height="800" loading="lazy" onerror="this.outerHTML=window.__art(${x.id})"></a><div class="info"><h3><a href="${link(x)}">${x.n}</a></h3><span class="price">${rp(x.p)}${x.o?`<s>${rp(x.o)}</s>`:''}</span><div class="btns"><a class="more" href="${link(x)}">Lihat Detail</a></div></div></article>`;
  function show(slug,push){
    side.querySelectorAll('a').forEach(a=>{const on=!!slug&&slugOf(a)===slug;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
    side.classList.toggle('sel',!!slug);
    if(!slug){kgrid.innerHTML=home}
    else{
      const[c,nama]=KAT[slug],l=P.filter(x=>x.c===c);
      kgrid.innerHTML=`<div class="kx-head"><div><h2>${nama}</h2><p>${l.length} produk</p></div><div class="kx-act"><button type="button" class="kx-back" data-kx-reset>Semua Kategori →</button></div></div>`+l.map(card).join('');
    }
    if(push)try{history.pushState({kx:slug||''},'',slug?'#'+slug:location.pathname+location.search)}catch(e){}
    if(matchMedia('(max-width:799px)').matches){const t=kgrid.getBoundingClientRect().top;if(t<0||t>innerHeight*.7)kgrid.scrollIntoView({block:'start',behavior:'smooth'})}
  }
  const h2=side.querySelector('h2');
  if(h2){h2.setAttribute('role','button');h2.tabIndex=0;h2.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(null,true)}})}
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const r=e.target.closest('[data-kx-reset],.kx-side h2');
    if(r&&kx.contains(r)){e.preventDefault();show(null,true);return}
    const a=e.target.closest('.kx-side a,.kx-card');if(!a||!kx.contains(a))return;
    const s=slugOf(a);if(!s)return;
    e.preventDefault();show(s,true);
  });
  window.addEventListener('popstate',()=>{const h=location.hash.slice(1);show(KAT[h]?h:null,false)});
  const h0=location.hash.slice(1);if(KAT[h0])show(h0,false);
})();

render();upd();
})();
/* ===== LOADING LOGO + ANIMASI SCROLL ===== */
(function(){
  'use strict';
  var root=document.documentElement;
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- layar loading dengan logo Alterra ---- */
  var pl=document.createElement('div');
  pl.id='pl';pl.setAttribute('role','status');pl.setAttribute('aria-label','Memuat halaman');
  pl.innerHTML='<img src="img/Logo-Alterra.webp" alt="Alterra Outdoor Gear" width="230" height="44"><div class="pl-bar"><i></i></div>';
  document.body.appendChild(pl);
  /* garis loading benar-benar terisi dari kosong sampai penuh */
  var bar=pl.querySelector('.pl-bar i'),t0=Date.now(),MIN=calm?0:550;
  function fill(){
    bar.style.transition='none';bar.style.width='0';void bar.offsetWidth;
    bar.style.transition=calm?'none':'width .85s cubic-bezier(.15,.6,.25,1)';bar.style.width='88%';
  }
  function showPl(){pl.classList.remove('hide');fill();}
  function hidePl(){
    var wait=Math.max(0,MIN-(Date.now()-t0));
    setTimeout(function(){
      bar.style.transition=calm?'none':'width .2s ease-out';bar.style.width='100%';
      setTimeout(function(){root.classList.add('pl-ready');pl.classList.add('hide');},calm?0:200);
    },wait);
  }
  fill();hidePl(); /* tampil sebentar (sekitar 0,9 detik), tanpa menunggu semua gambar selesai */
  /* tombol Back/Forward: jangan tampilkan loading yang tertinggal */
  window.addEventListener('pageshow',function(e){if(e.persisted){root.classList.add('pl-ready');pl.classList.add('hide');}});

  /* tampilkan loading lalu pindah halaman saat link di dalam situs diklik */
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
    var h=a.getAttribute('href');
    if(!h||h.charAt(0)==='#'||/^(mailto:|tel:|javascript:)/i.test(h))return;
    var u;try{u=new URL(a.href,location.href);}catch(x){return;}
    if(u.origin!==location.origin)return;
    if(u.pathname===location.pathname&&u.search===location.search)return; /* hanya pindah #bagian */
    e.preventDefault();
    showPl();
    setTimeout(function(){location.href=u.href;},calm?0:350); /* garis sempat terisi sebelum pindah */
  });

  /* ---- animasi muncul saat di-scroll ---- */
  if(calm||!('IntersectionObserver' in window))return;
  var SEL=['main h2','main .card','main .kc','main .acard','main .intro-photo','main .intro-text','main .photos img','main .story-box',
    'main .perks>*','main .needs>div','main .tests blockquote','main .stats>div','main .how2>*','main .how2-steps>li','main .ccard',
    'main .cartpg>*','main .post-body>h2','main .post-body>h3','main .cta','main .kd-other','main details','main .promo',
    'main .sumbox','.foot-in>div'].join(',');
  var io=new IntersectionObserver(function(list){
    list.forEach(function(en){
      if(!en.isIntersecting)return;
      var el=en.target;io.unobserve(el);
      el.classList.add('in');
      /* setelah selesai, lepas animasi supaya efek hover kartu tetap normal */
      var done=function(){el.classList.remove('rv','in');el.style.removeProperty('--d');};
      el.addEventListener('transitionend',function f(ev){if(ev.target!==el||ev.propertyName!=='opacity')return;el.removeEventListener('transitionend',f);done();});
      setTimeout(done,900);
    });
  },{threshold:.05,rootMargin:'0px 0px 80px 0px'});
  function scan(){
    var els=document.querySelectorAll(SEL);
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.__rv||el.closest('.head,.hero,#toast,dialog'))continue;
      el.__rv=1;
      /* jeda bertahap untuk kartu yang sebaris (maks 5 langkah) */
      var sib=el.parentNode?Array.prototype.indexOf.call(el.parentNode.children,el):0;
      el.style.setProperty('--d',Math.min(sib%4,3)*40+'ms');
      el.classList.add('rv');io.observe(el);
    }
  }
  scan();
  var raf=0,main=document.querySelector('main')||document.body;
  new MutationObserver(function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;scan();});}).observe(main,{childList:true,subtree:true});
})();

/* Footer: teks tautan menu disamakan dengan menu di navbar (Beranda, Produk, Kategori, Artikel, Kontak) */
(function(){
  var lab={},nav=document.querySelectorAll('header nav a');
  for(var i=0;i<nav.length;i++){var h=nav[i].getAttribute('href'),t=nav[i].textContent.trim();if(h&&t)lab[h]=t;}
  var fl=document.querySelectorAll('footer a');
  for(var j=0;j<fl.length;j++){
    var a=fl[j],href=a.getAttribute('href');
    if(!href||!lab[href]||a.querySelector('img,svg')||a.classList.contains('logo'))continue;
    a.textContent=lab[href];
  }
})();