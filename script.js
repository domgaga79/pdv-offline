const phrases=["Do caixa ao controle total.","Venda mesmo sem internet.","Estoque, caixa e prazo em um só lugar.","Seu comércio sempre em movimento."];
let pi=0,ci=0,del=false;const typed=document.getElementById('typed');
function typeLoop(){const s=phrases[pi]; if(!del){ci++;typed.textContent=s.slice(0,ci);if(ci===s.length){del=true;return setTimeout(typeLoop,1500)}}else{ci--;typed.textContent=s.slice(0,ci);if(ci===0){del=false;pi=(pi+1)%phrases.length}}setTimeout(typeLoop,del?34:60)} typeLoop();
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on')}),{threshold:.1});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
