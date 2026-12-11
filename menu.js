(function(){
  var b=document.body,btn=document.querySelector('.menu-btn');
  if(!btn)return;
  function set(o){b.classList.toggle('menu-open',o);btn.setAttribute('aria-expanded',o)}
  btn.addEventListener('click',function(){set(!b.classList.contains('menu-open'))});
  document.querySelector('.overlay').addEventListener('click',function(){set(false)});
  document.querySelector('.close-btn').addEventListener('click',function(){set(false)});
  document.querySelectorAll('#sidebar a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  window.addEventListener('resize',function(){if(window.innerWidth>900)set(false)});
})();
