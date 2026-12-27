/* Plays a short silent clip behind every card that shows a price. Clips: /videos/cards/ */
(function(){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData);
  // first match wins, so packages come before single services
  var map=[[/baroness|boat/i,'boat'],[/wedding|full day|half day|celebration/i,'wedding'],[/launch|corporate/i,'launch'],[/christmas/i,'club'],[/karaoke/i,'club'],[/formal|full floor|mini party|premium dj|premium ·/i,'dance'],[/content|photograph|videograph|overnight|weekend|^the day/i,'content'],[/book the night/i,'party'],[/360 photo booth and dj|reception|dj|hour party/i,'dj'],[/360/i,'booth'],[/booth|mini pack/i,'party']];
  var css='.cv{position:relative!important;isolation:isolate;overflow:hidden;background:#0b0b0f!important;color:#fff!important}'+
  '.cv-bg{position:absolute;inset:0;z-index:-1;background:#0b0b0f center/cover;pointer-events:none}'+
  '.cv-bg video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .5s}.cv-bg video.on{opacity:1}'+
  '.cv-bg:after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(8,8,8,.6),rgba(8,8,8,.74))}'+
  '.price.cv{min-height:190px;display:flex;flex-direction:column;justify-content:flex-end}.price.cv small{opacity:.95}.price.cv .amt{color:#e0bd78}.price.cv .cv-bg,.price.cv video{background-position:center 25%;object-position:center 25%}'+
  '.pricing-tier.cv{border-color:#0b0b0f}.pricing-tier.cv .tier-tagline,.pricing-tier.cv .tier-features,.pricing-tier.cv .tier-compare{color:#fffffff0}.pricing-tier.cv .tier-check{color:#d8b26a}.pricing-tier.cv .tier-price{color:#d8b26a}'+
  '.pricing-tier.cv .tier-cta{background:#d8b26a;border-color:#d8b26a;color:#080808}'+
  '.info-block.cv p,.info-block.cv li{color:#fffffff0}.info-block.cv p.font-anton{color:#d8b26a}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var seen=[];
  function play(v){var p=v.play();if(p&&p.catch)p.catch(function(){});}
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target.querySelector('video');if(!v)return;v._vis=e.isIntersecting;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;play(v);}else v.pause();});},{rootMargin:'120px 0px'}):null;
  function add(card){
    if(card.querySelector(':scope > .cv-bg'))return;
    var h=card.querySelector('h2,h3,small'),t=((h&&h.textContent)||'').trim(),k='party';
    for(var i=0;i<map.length;i++)if(map[i][0].test(t)){k=map[i][1];break;}
    var b=document.createElement('div');b.className='cv-bg';b.setAttribute('aria-hidden','true');b.style.backgroundImage='url(/videos/cards/'+k+'.jpg)';
    if(!still&&io){var v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='none';v.tabIndex=-1;v.dataset.src='/videos/cards/'+k+'.mp4';v.addEventListener('playing',function(){v.classList.add('on');});b.appendChild(v);seen.push(v);}
    card.classList.add('cv');card.appendChild(b);if(io)io.observe(b);
  }
  function run(){document.querySelectorAll('.info-block-dark,.pricing-tier,.price').forEach(function(c){if(/\$\s*\d/.test(c.textContent))add(c);});}
  // phones in Low Power Mode block autoplay until the first tap
  ['touchend','click'].forEach(function(n){document.addEventListener(n,function(){seen.forEach(function(v){if(v._vis&&v.paused)play(v);});},{passive:true});});
  function start(){run();var q;new MutationObserver(function(){clearTimeout(q);q=setTimeout(run,150);}).observe(document.body,{childList:true,subtree:true});}
  // the homepage is a React page: wait until it has finished loading
  if(document.readyState==='complete')setTimeout(start,400);else addEventListener('load',function(){setTimeout(start,400);});
})();
