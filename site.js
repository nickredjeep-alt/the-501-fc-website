
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const btn=document.querySelector('[data-menu]');
if(btn){
  btn.addEventListener('click',()=>{
    const links=document.querySelector('.links');
    links.style.display=links.style.display==='flex'?'none':'flex';
    if(links.style.display==='flex'){
      links.style.position='absolute';
      links.style.top='82px';
      links.style.left='12px';
      links.style.right='12px';
      links.style.flexDirection='column';
      links.style.alignItems='stretch';
      links.style.padding='16px';
      links.style.background='#08131f';
      links.style.border='1px solid rgba(255,255,255,.08)';
      links.style.borderRadius='18px';
    }
  })
}
const reg=document.querySelector('#registration-form');
if(reg){
  reg.addEventListener('submit',e=>{
    e.preventDefault();
    const msg=document.querySelector('#success-message');
    if(msg){ msg.classList.add('show-success'); msg.scrollIntoView({behavior:'smooth',block:'nearest'}); }
  })
}
