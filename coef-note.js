(function(){
var T={
 ar:{t:"معامل الاتساق: غير محسوب — يحتاج خريطة علاقات أولًا",d:"يُحسب المعامل من خريطة العلاقات، كما في صفحتي قواعد القيد والإجراءات التنفيذية. هذه الصفحة لا تحتوي خريطة علاقات بعد."},
 en:{t:"Consistency coefficient: not computed — it needs a relationship map first",d:"The coefficient is computed from a relationship map, as on the Listing Rules and Executive Procedures pages. This page has no map yet."},
 fr:{t:"Coefficient de cohérence : non calculé — il faut d'abord une carte des relations",d:"Le coefficient se calcule à partir d'une carte des relations, comme sur les pages des règles d'admission et des procédures. Cette page n'a pas encore de carte."}
};
function lang(){var l=document.documentElement.getAttribute('lang')||'ar';return T[l]?l:'ar'}
function box(){
 var b=document.getElementById('coefNote');if(b)return b;
 b=document.createElement('div');b.id='coefNote';
 b.style.cssText='margin:12px auto;max-width:1080px;padding:14px 16px;border:1px solid #cfdad2;border-inline-start:5px solid #28583b;border-radius:12px;background:#fff;font-family:inherit;line-height:1.8;color:#1c2b23';
 var tb=document.querySelector('.topbar');
 if(tb&&tb.parentNode)tb.parentNode.insertBefore(b,tb.nextSibling);else document.body.insertBefore(b,document.body.firstChild);
 return b;
}
function render(){
 var b=box(),c=T[lang()];
 b.setAttribute('dir',lang()==='ar'?'rtl':'ltr');
 b.innerHTML='<strong style="display:block;font-size:1.02em">'+c.t+'</strong><span style="display:block;font-size:.86em;color:#3c5548;margin-top:4px">'+c.d+'</span>';
}
function mount(){
 render();
 try{new MutationObserver(function(){render()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']})}catch(e){}
 document.addEventListener('click',function(e){
  var lb=e.target.closest?e.target.closest('[data-l],[data-lang],.lang-seg button'):null;
  if(lb)setTimeout(render,150);
 },true);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
