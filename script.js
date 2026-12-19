(function(){
  var top=document.querySelector('.top');
  function onScroll(){top.classList.toggle('solid',window.scrollY>40)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // reveal on scroll
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        var c=e.target.querySelector&&e.target.querySelector('[data-count]');
        if(c)count(c);
        io.unobserve(e.target);
      }
    });
  },{threshold:.15});
  document.querySelectorAll('.reveal').forEach(function(el,i){
    el.style.transitionDelay=(i%4)*70+'ms';io.observe(el);
  });
  // price rows
  var rows=document.querySelectorAll('.list li');
  rows.forEach(function(el){el.classList.add('reveal');io.observe(el)});

  function count(el){
    var to=+el.dataset.count,n=0;
    var t=setInterval(function(){n++;el.textContent=n;if(n>=to)clearInterval(t)},120);
  }

  // filters
  var tabs=document.querySelectorAll('.tabs button');
  tabs.forEach(function(b){
    b.addEventListener('click',function(){
      tabs.forEach(function(x){x.classList.remove('on')});b.classList.add('on');
      var f=b.dataset.f,k=0;
      rows.forEach(function(r){
        var show=f==='all'||r.dataset.c===f;
        r.classList.toggle('off',!show);
        if(show){r.style.opacity=0;r.style.transform='translateY(14px)';
          (function(r,d){setTimeout(function(){r.style.opacity=1;r.style.transform='none'},40+d*45)})(r,k++);}
        var n=r.querySelector('.n');
      });
      var i=0;rows.forEach(function(r){if(!r.classList.contains('off'))r.querySelector('.n').textContent=('0'+(++i)).slice(-2)});
    });
  });

  // soft cursor glow (desktop)
  var blob=document.querySelector('.blob');
  if(matchMedia('(hover:hover)').matches){
    window.addEventListener('mousemove',function(e){blob.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{passive:true});
  }

  // hero arches parallax (px-based, no page scaling)
  var arches=document.querySelector('.arches');
  window.addEventListener('scroll',function(){arches.style.transform='translateY('+Math.min(window.scrollY*.25,160)+'px)'},{passive:true});
  // dock: active section
  var dl=document.querySelectorAll('.dock a[data-s]');
  var so=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting)dl.forEach(function(a){a.classList.toggle('on',a.dataset.s===e.target.id)});
  })},{rootMargin:'-45% 0px -50% 0px'});
  ['about','price','visit'].forEach(function(id){so.observe(document.getElementById(id))});
})();
