(()=>{'use strict';
const K={u:'alterra-users',s:'alterra-session',o:'alterra-orders'},$=s=>document.querySelector(s);
const rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return {}}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const rp=n=>'Rp'+Number(n).toLocaleString('id-ID');
const hash=async(pw,salt)=>{const t=salt+':'+pw;
  if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  return 'f'+btoa(unescape(encodeURIComponent(t)))};
const salt=()=>Math.random().toString(36).slice(2)+Date.now().toString(36);
const okEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const okHp=p=>{const d=p.replace(/\D/g,'');return d.length>=9&&d.length<=15};
const say=(el,t,bad)=>{el.textContent=t;el.classList.toggle('bad',!!bad)};
const auth=$('#akAuth'),me=$('#akMe');
const tab=w=>{const up=w==='up';$('#formIn').hidden=up;$('#formUp').hidden=!up;
  $('#tabIn').setAttribute('aria-selected',String(!up));$('#tabUp').setAttribute('aria-selected',String(up));
  say($('#msgIn'),'');say($('#msgUp'),'')};
$('#tabIn').addEventListener('click',()=>tab('in'));$('#tabUp').addEventListener('click',()=>tab('up'));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.go)));
const cur=()=>{const e=localStorage.getItem(K.s),u=rd(K.u);return e&&u[e]?Object.assign({e},u[e]):null};
function view(){
  const u=cur();auth.hidden=!!u;me.hidden=!u;if(!u)return;
  $('#meAv').textContent=(u.n||'?').trim().charAt(0).toUpperCase();$('#meName').textContent=u.n;$('#meEmail').textContent=u.e;
  $('#meN').value=u.n||'';$('#meP').value=u.p||'';
  const ol=$('#orders'),list=(rd(K.o)[u.e]||[]);ol.innerHTML='';
  if(!list.length){const li=document.createElement('li');li.className='emptyc';li.innerHTML='Belum ada pesanan. <a href="produk.html">Pilih peralatan hiking</a>';ol.appendChild(li);return}
  list.forEach(o=>{
    const li=document.createElement('li'),d=new Date(o.t);
    const tgl=d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})+' · '+d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace(':','.')+' WIB';
    const top=document.createElement('div');top.className='o-top';
    const id=document.createElement('b');id.textContent=o.id;const st=document.createElement('span');st.className='o-st';st.textContent='Dikirim via '+o.via;
    top.append(id,st);
    const dt=document.createElement('small');dt.textContent=tgl;
    const it=document.createElement('p');it.textContent=o.items.map(x=>x.n+(x.o?' ('+x.o+')':'')+' ×'+x.c).join(', ');
    const tt=document.createElement('p');tt.className='o-tot';tt.textContent='Total '+rp(o.total);
    li.append(top,dt,it,tt);ol.appendChild(li)});
}
$('#formUp').addEventListener('submit',async e=>{
  e.preventDefault();const m=$('#msgUp'),n=$('#upName').value.trim(),em=$('#upEmail').value.trim().toLowerCase(),p=$('#upPhone').value.trim(),pw=$('#upPass').value;
  if(n.length<2)return say(m,'Isi nama lengkap dulu.',1);
  if(!okEmail(em))return say(m,'Format email belum benar.',1);
  if(!okHp(p))return say(m,'Nomor WhatsApp belum benar.',1);
  if(pw.length<6)return say(m,'Kata sandi minimal 6 karakter.',1);
  const us=rd(K.u);if(us[em])return say(m,'Email ini sudah terdaftar. Silakan masuk.',1);
  const sl=salt();us[em]={n,p,s:sl,h:await hash(pw,sl)};
  if(!wr(K.u,us))return say(m,'Penyimpanan browser tidak tersedia, akun gagal dibuat.',1);
  localStorage.setItem(K.s,em);location.href=new URLSearchParams(location.search).get('next')||'akun.html';
});
$('#formIn').addEventListener('submit',async e=>{
  e.preventDefault();const m=$('#msgIn'),em=$('#inEmail').value.trim().toLowerCase(),pw=$('#inPass').value,u=rd(K.u)[em];
  if(!okEmail(em)||!pw)return say(m,'Isi email dan kata sandi.',1);
  if(!u||(await hash(pw,u.s))!==u.h)return say(m,'Email atau kata sandi salah.',1);
  localStorage.setItem(K.s,em);location.href='akun.html';
});
$('#formMe').addEventListener('submit',e=>{
  e.preventDefault();const m=$('#msgMe'),u=cur(),n=$('#meN').value.trim(),p=$('#meP').value.trim();
  if(n.length<2)return say(m,'Nama belum diisi.',1);
  if(!okHp(p))return say(m,'Nomor WhatsApp belum benar.',1);
  const us=rd(K.u);us[u.e].n=n;us[u.e].p=p;wr(K.u,us);say(m,'Perubahan tersimpan.');view();
  const a=document.querySelector('.icons .acc .av');if(a)a.textContent=n.charAt(0).toUpperCase();
});
$('#logout').addEventListener('click',()=>{localStorage.removeItem(K.s);location.href='akun.html'});
if(new URLSearchParams(location.search).get('daftar'))tab('up');
view();
})();