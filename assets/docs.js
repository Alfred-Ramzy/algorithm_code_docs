// Search filter on index
document.addEventListener('DOMContentLoaded',()=>{
  const search=document.getElementById('search');
  if(search){
    search.addEventListener('input',e=>{
      const q=e.target.value.trim().toLowerCase();
      document.querySelectorAll('.card').forEach(c=>{
        const t=c.innerText.toLowerCase();
        c.style.display=t.includes(q)?'':'none';
      });
    });
  }
  // Collapsible sections
  document.querySelectorAll('.collapsible-head').forEach(h=>{
    h.addEventListener('click',()=>h.parentElement.classList.toggle('open'));
  });
  // Copy code buttons
  document.querySelectorAll('pre').forEach(pre=>{
    const btn=document.createElement('button');
    btn.className='copy-btn';btn.textContent='Copy';
    btn.onclick=()=>{
      navigator.clipboard.writeText(pre.querySelector('code').innerText);
      btn.textContent='Copied!';
      setTimeout(()=>btn.textContent='Copy',1500);
    };
    pre.appendChild(btn);
  });
  // Back to top
  const top=document.getElementById('topBtn');
  if(top){
    window.addEventListener('scroll',()=>{
      top.classList.toggle('visible',window.scrollY>400);
    });
    top.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
  }
});
