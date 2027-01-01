document.documentElement.classList.add('js');
const b=document.querySelector('.menu'),n=document.getElementById('nav');
b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('open')));
const f=document.getElementById('form');
if(f)f.addEventListener('submit',e=>{
  e.preventDefault();
  const d=new FormData(f),erro=document.getElementById('erro');
  if(!d.get('nome').trim()){erro.textContent='Informe seu nome.';f.nome.focus();return;}
  erro.textContent='';
  const t=`Olá, Nexxum! Sou ${d.get('nome')}.\nÁrea: ${d.get('area')||'não informada'}\nProjeto: ${d.get('tipo')}\n${d.get('msg')}`;
  location.href='https://wa.me/5514981102462?text='+encodeURIComponent(t);
});

if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -12% 0px'});
  document.querySelectorAll('main section h2,.card,.steps li,details,.check li,article .text>*').forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%4)*90+'ms';el.addEventListener('transitionend',()=>el.style.transitionDelay='',{once:true});io.observe(el);});
}

(()=>{const hero=document.querySelector('.fitas');if(!hero)return;
const c=hero.querySelector('canvas'),x=c.getContext('2d'),b=hero.querySelector('.pausa');
let w,h,t=0,last=0,id=0,visivel=true,parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
// posicao horizontal, largura, opacidade, fase, velocidade
const F=[[-.25,.035,.45,0,.55],[.12,.11,.38,1.7,.4],[.42,.2,.55,3.1,.3],[.8,.07,.4,4.6,.5],[1.05,.14,.32,5.5,.35]];
function desenha(){x.clearRect(0,0,w,h);const m=Math.max(w,420);
 F.forEach(([p,l,a,f,v])=>{const A=[],B=[];
  for(let i=0;i<=60;i++){const u=i/60,o=Math.sin(u*4.2+t*v+f)*m*.07+Math.sin(u*9-t*v*1.3+f)*m*.02,
   cx=p*w-w*.35+u*w*1.2+o,cy=h*1.15-u*h*1.3,e=m*l*Math.pow(Math.sin(Math.PI*u),.8)*(.75+.25*Math.sin(u*6+t*v*1.6+f))/2;
   A.push([cx-e,cy-e*.45]);B.push([cx+e,cy+e*.45]);}
  const g=x.createLinearGradient(0,h,w,0),s=(Math.sin(t*.35+f)+1)/2;
  g.addColorStop(0,'rgba(120,88,0,'+a*.5+')');g.addColorStop(.25+s*.5,'rgba(212,175,55,'+a+')');g.addColorStop(1,'rgba(140,105,0,'+a*.7+')');
  x.fillStyle=g;x.beginPath();A.concat(B.reverse()).forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.fill();});}
function quadro(n){if(n-last<32){id=requestAnimationFrame(quadro);return;}t+=Math.min(n-last,50)/1000;last=n;desenha();id=requestAnimationFrame(quadro);}
function atualiza(){cancelAnimationFrame(id);b.textContent=parado?'Retomar animação':'Pausar animação';b.setAttribute('aria-pressed',parado);
 if(!parado&&visivel){last=performance.now();id=requestAnimationFrame(quadro);}else desenha();}
function medir(){const r=innerWidth<700?.5:1;w=hero.clientWidth*r;h=hero.clientHeight*r;c.width=w;c.height=h;desenha();}
b.onclick=()=>{parado=!parado;atualiza();};
new ResizeObserver(medir).observe(hero);
new IntersectionObserver(es=>{visivel=es[0].isIntersecting;atualiza();}).observe(hero);
const iniciar=()=>setTimeout(()=>{medir();atualiza();},innerWidth<700?1200:0);document.readyState==='complete'?iniciar():addEventListener('load',iniciar);})();

document.querySelectorAll('.filtros button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filtros button').forEach(o=>o.setAttribute('aria-pressed',o===b));document.querySelectorAll('.proj').forEach(p=>p.hidden=b.dataset.f!=='todos'&&p.dataset.cat!==b.dataset.f);});
