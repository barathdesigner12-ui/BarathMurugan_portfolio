(function(){
var d=document,l=d.getElementById('loader'),busy=false;if(!l)return;
var ss;try{ss=window.sessionStorage}catch(e){ss={getItem:function(){return null},setItem:function(){}}}
var x=ss.getItem('bm-x'),y=ss.getItem('bm-y');
if(x&&y){l.style.setProperty('--x',x);l.style.setProperty('--y',y)}
if(ss.getItem('bm-seen'))l.classList.add('fast');ss.setItem('bm-seen','1');
d.addEventListener('click',function(e){
  var a=e.target.closest('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
  var h=a.getAttribute('href');if(!/^[\w-]+\.html$/.test(h))return;
  e.preventDefault();if(busy)return;busy=true;
  var px=e.clientX,py=e.clientY;if(!px&&!py){var b=a.getBoundingClientRect();px=b.left+b.width/2;py=b.top+b.height/2}
  var X=px+'px',Y=py+'px';l.style.setProperty('--x',X);l.style.setProperty('--y',Y);ss.setItem('bm-x',X);ss.setItem('bm-y',Y);
  d.documentElement.classList.add('leaving');l.classList.remove('fast');l.classList.add('leaving');
  setTimeout(function(){location.href=h},620);
});
window.addEventListener('pageshow',function(e){if(e.persisted){busy=false;d.documentElement.classList.remove('leaving');l.classList.remove('leaving')}});
})();
