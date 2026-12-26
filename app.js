document.querySelectorAll('.p button').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.closest('.p').classList.toggle('open')));
document.querySelectorAll('[data-i]').forEach(a=>['mouseenter','focus'].forEach(e=>a.addEventListener(e,()=>document.getElementById('proof').src=a.dataset.i)));
