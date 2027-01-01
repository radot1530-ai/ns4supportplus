(function(){
const E=[['quiz.html','Fè quiz','Klike isit la, chwazi yon matyè, epi reponn kesyon yo. Ou ka pataje tou ak bouton Pataje a.'],
['vocab.html','Nòt vokabilè ak videyo kou','Louvri kat sa a pou li nòt yo, gade videyo yo epi pataje kou yo.'],
['exam.html','Modèl egzamen','Pratike sou ansyen sijè BAC.'],
['defi.html','Defi semèn nan','Fè misyon yo chak semèn.'],
['fòmil.html','Fòmilè','Jwenn fòmil Matematik ak Fizik yo.']];
let i=0,box,cur;
const css=document.createElement('style');css.textContent='.gid-on{outline:4px solid #f5a623;outline-offset:3px;box-shadow:0 0 0 100vmax rgba(10,20,50,.7);position:relative;z-index:9998}.gid-block{position:fixed;inset:0;z-index:9999}.gid{position:absolute;left:12px;right:12px;max-width:440px;margin:auto;background:#fff;color:#1c2740;border-radius:16px;padding:16px}.gid button{border:0;border-radius:10px;padding:11px 18px;margin:8px 8px 0 0;font-weight:700}.gid .go{background:#24439a;color:#fff}';document.head.append(css);
function end(){cur&&cur.classList.remove('gid-on');box&&box.remove();box=null;try{localStorage.setItem('ns4_gid','1')}catch(e){}}
function show(){cur&&cur.classList.remove('gid-on');const s=E[i];cur=[...document.querySelectorAll('.feature-card')].find(c=>c.getAttribute('onclick').includes(s[0]));if(!cur)return end();
cur.scrollIntoView({block:'center'});cur.classList.add('gid-on');
box.innerHTML='<div class="gid" role="dialog"><b>👉 '+s[1]+'</b><div>'+s[2]+'</div><button class="go">'+(i<E.length-1?'Kontinye':'Mwen konprann')+'</button><button class="skip">Sote gid la</button></div>';
const d=box.firstChild,r=cur.getBoundingClientRect();if(r.top>innerHeight/2)d.style.bottom=(innerHeight-r.top+14)+'px';else d.style.top=(r.bottom+14)+'px';
d.querySelector('.go').onclick=()=>++i<E.length?show():end();d.querySelector('.skip').onclick=end}
window.startGid=function(){end();i=0;box=document.createElement('div');box.className='gid-block';document.body.append(box);show()};
let seen;try{seen=localStorage.getItem('ns4_gid')}catch(e){}
if(!seen)addEventListener('load',()=>setTimeout(startGid,1200));
})();