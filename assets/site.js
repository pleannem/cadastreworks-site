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
  if(!document.documentElement.classList.contains('grey'))return;
  document.querySelectorAll('a[href$=".html"]').forEach(function(a){a.href=a.getAttribute('href')+'?theme=grey';});
})();
