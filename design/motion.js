// スクロールに合わせた表示。tools/build.py が対象ページの末尾に埋め込む。
// 隠すのは「まだ画面の下にある要素」だけ。JavaScript が動かない場合と、
// 端末が「視差効果を減らす」設定の場合は何も隠さず、最初から全部表示する。
(function(){
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var els=[].slice.call(document.querySelectorAll('[data-mo]'));
if(!els.length){
// data-mo のないページ（トップ・/branding/）は、各セクションの塊を軽く出すだけ
document.querySelectorAll('section:not(:first-of-type)>div>*').forEach(function(e){
if(e.querySelector('form')||e.tagName==='FORM')return;
var multi=getComputedStyle(e).display==='grid'&&e.children.length>1;
(multi?[].slice.call(e.children):[e]).forEach(function(c,i){c.classList.add('rv');if(multi)c.style.setProperty('--d',(i%3)*0.08+'s');els.push(c);});});
}
function show(e){e.classList.add('in');}
function watch(list,margin){
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting||x.boundingClientRect.top<0){show(x.target);io.unobserve(x.target);}});},{rootMargin:'0px 0px '+margin+' 0px'});
list.forEach(function(e){io.observe(e);});}
els=els.filter(function(e){return e.getBoundingClientRect().top>window.innerHeight*0.92;});
els.forEach(function(e){e.classList.add('pre');});
watch(els.filter(function(e){return e.getAttribute('data-mo')!=='late';}),'-8%');
watch(els.filter(function(e){return e.getAttribute('data-mo')==='late';}),'-24%');
window.addEventListener('beforeprint',function(){els.forEach(show);});
})();
