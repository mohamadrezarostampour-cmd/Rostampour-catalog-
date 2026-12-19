(function(){
  var O=['','forest','sapphire','terracotta'];
  function label(){var b=document.getElementById('palBtn');if(!b||!window.RPPal)return;var p=RPPal.get();b.innerHTML='🎨'+(p?'<span class="pal-dot"></span>':'');b.title=p?RPPal.names[p]:'تم اصلی';}
  window.RPcycle=function(){var c=RPPal.get(),n=O[(O.indexOf(c)+1)%O.length];RPPal.set(n);label();
    var t=n?RPPal.names[n]:'تم اصلی (قرمز)';try{if(typeof toast==='function')toast(t)}catch(e){}};
  document.addEventListener('DOMContentLoaded',label);window.addEventListener('load',label);
})();
