(function(){
  var t=document.querySelector('.menu-toggle'),n=document.querySelector('.nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);t.textContent=o?'Close':'Menu';});}
  var y=document.getElementById('year');if(y){y.textContent=new Date().getFullYear();}
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
    els.forEach(function(e){io.observe(e);});
  } else {els.forEach(function(e){e.classList.add('in');});}
})();
(function(){
  function rev(s){return s.split('').reverse().join('');}
  document.querySelectorAll('a.js-email').forEach(function(a){
    var addr=rev(a.getAttribute('data-u'))+'@'+rev(a.getAttribute('data-d'));
    var s=a.getAttribute('data-s');
    a.href='mailto:'+addr+(s?'?subject='+encodeURIComponent(s):'');
    if(!a.hasAttribute('data-keep-label')){a.textContent=addr;}
  });
})();
