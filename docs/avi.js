<!DOCTYPE html><html lang="ht"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Avi itilizatè yo</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js"></script>
  <script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-database.js"></script>
  <script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-auth.js"></script>
<link rel="stylesheet" href="tyle.css"><style>
.box{background:var(--card);border-radius:16px;padding:16px;margin-bottom:12px}
.stars button{background:none;border:0;font-size:34px;color:#c9ced6;padding:4px}.stars button.on{color:#f5a623}
textarea{width:100%;box-sizing:border-box;min-height:90px;padding:10px;border:1px solid #ccd3dd;border-radius:10px;font:inherit}
.send{width:100%;padding:13px;border:0;border-radius:10px;background:#24439a;color:#fff;font-weight:700;margin-top:8px}
p{white-space:pre-wrap;overflow-wrap:anywhere;margin:6px 0 0}</style></head><body><main class="container">
<a href="home.html">‹ Akèy</a><h1>Avi itilizatè yo</h1>
<div class="box"><strong id="avg">Ap chaje…</strong></div>
<form class="box" id="f"><label for="t">Bay nòt ou ak avi ou</label><div class="stars" id="s"></div>
<textarea id="t" maxlength="500" placeholder="Kisa ou renmen? Kisa nou ta dwe amelyore?"></textarea>
<button class="send">Pibliye avi a</button><p id="msg" role="status"></p></form><div id="list"></div></main>
<script>
const firebaseConfig = {
    apiKey: "AIzaSyDxN2jYclFAeSh9tMvkoeZCTsFvWNQYOzA",
    authDomain: "ns4supportplus.firebaseapp.com",
    projectId: "ns4supportplus",
    storageBucket: "ns4supportplus.firebasestorage.app",
    messagingSenderId: "1072291248908",
    appId: "1:1072291248908:web:711d01129b833847c5a729",
    measurementId: "G-DEYNQ8GQ9B"
};
firebase.initializeApp(firebaseConfig);const db=firebase.database(),$=i=>document.getElementById(i);let note=0,user=null;
function stars(n){note=n;[...$('s').children].forEach((b,i)=>b.classList.toggle('on',i<n))}
for(let i=1;i<=5;i++){const b=document.createElement('button');b.type='button';b.textContent='★';b.setAttribute('aria-label',i+' zetwal');b.onclick=()=>stars(i);$('s').append(b)}
function el(tag,txt){const e=document.createElement(tag);e.textContent=txt;return e}
firebase.auth().onAuthStateChanged(u=>{user=u;if(!u){$('msg').textContent='Konekte pou bay avi ou.';$('avg').textContent='Konekte pou wè avi yo.';return}
db.ref('avi').on('value',s=>{const a=Object.entries(s.val()||{}).sort((x,y)=>y[1].date-x[1].date);
$('avg').textContent=a.length?'★ '+(a.reduce((t,x)=>t+x[1].note,0)/a.length).toFixed(1)+' sou 5 ('+a.length+' avi)':'Poko gen avi. Se ou ki ka premye!';
$('list').replaceChildren(...a.map(([id,v])=>{const d=el('div','');d.className='box';d.append(el('strong',v.non),el('div','★'.repeat(v.note)+'☆'.repeat(5-v.note)),el('p',v.teks||''),el('small',new Date(v.date).toLocaleDateString('fr-FR')));if(id===u.uid){stars(v.note);$('t').value=v.teks||''}return d}))},
()=>$('avg').textContent='Avi yo pa ka chaje. Verifye koneksyon ou.')});
$('f').onsubmit=e=>{e.preventDefault();const say=m=>$('msg').textContent=m;if(!user)return say('Konekte anvan.');if(!note)return say('Chwazi zetwal yo anvan.');
let p={};try{p=JSON.parse(localStorage.getItem('ns4_user'))||{}}catch(x){}
db.ref('avi/'+user.uid).set({non:String(p.name||p.nom||user.displayName||'Elèv NS4').slice(0,40),note,teks:$('t').value.trim(),date:firebase.database.ServerValue.TIMESTAMP}).then(()=>say('Avi a pibliye.'),()=>say('Avi a pa pase. Eseye ankò.'))};
</script><script src="nav.js"></script></body></html>