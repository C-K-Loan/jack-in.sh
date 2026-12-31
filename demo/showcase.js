// Landing slideshows, one per themed group; each advances by itself. Chromium 84 safe.
(function(){
var groups=document.querySelectorAll('#showcase .show-group'),i;
function wire(g){
  var figs=g.querySelectorAll('figure'),count=g.querySelector('.show-count'),at=0,timer=null;
  if(figs.length<2)return;
  function go(step){figs[at].hidden=true;at=(at+step+figs.length)%figs.length;figs[at].hidden=false;count.textContent=(at+1)+' / '+figs.length;}
  function run(){clearInterval(timer);timer=setInterval(function(){go(1);},2500);}
  var j,img;for(j=1;j<figs.length;j++){img=figs[j].querySelector('img');img.loading='eager';}
  g.addEventListener('click',function(e){var s=e.target.getAttribute('data-step');if(!s)return;go(Number(s));run();});
  run();
}
for(i=0;i<groups.length;i++)wire(groups[i]);
})();
