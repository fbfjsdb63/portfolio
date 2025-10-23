// Minimal JS: reveal on scroll + smooth scroll for anchor links
(function(){
  'use strict';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function revealOnScroll(){
    const els = document.querySelectorAll('.fade-in');
    const h = window.innerHeight;
    els.forEach(el=>{
      const r = el.getBoundingClientRect();
      if(r.top < h - 80){ el.classList.add('show'); }
    });
  }
  if(!prefersReduced.matches){
    window.addEventListener('scroll', revealOnScroll, {passive:true});
    window.addEventListener('load', revealOnScroll);
  } else {
    document.querySelectorAll('.fade-in').forEach(e=>e.classList.add('show'));
  }
  // smooth anchor scroll for header links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
    })
  });
})();
