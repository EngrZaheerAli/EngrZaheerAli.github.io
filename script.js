const d=document.querySelector('dialog'),big=d.querySelector('img');
document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');big.src=i.src;big.alt=i.alt;d.showModal()});
d.onclick=e=>{if(e.target!==big)d.close()};