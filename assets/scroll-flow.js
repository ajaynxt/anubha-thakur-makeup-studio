(()=>{if(!("IntersectionObserver" in window))return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)");if(reduce.matches)return;
const mobile=matchMedia("(max-width:720px)").matches;
const rules=[
["heading",".section-heading,.heading,.reviews-heading,.at-destination-heading,main .cta>h2,main .section .wrap>h2"],
["photo",".intro-visual,.bridal-carousel-media,.beauty-break-image,.artist-photo,.studio-map-frame,.wall>.tile"],
["copy",".intro-copy,.bridal-carousel-copy,.beauty-break-copy,.artist-copy,.studio-map-copy,.compact-price-preview,.contact-copy,.local-seo-copy,.at-other-services,.at-travel-policy,.portfolio-view-controls,main .section .wrap>p,main .cta>p"],
["card",".service-card,.process-step,.look-choice,.coverage-grid>article,.at-location-grid>article,main .card,main .row,.seo-faq-grid>div,.portfolio-look-group,.reviews-grid,#reel-track,.reel-cover-grid"],
["form",".booking-form"]];
const candidates=new Map();for(const [kind,selector] of rules)document.querySelectorAll("main "+selector.split(",").map(s=>s.trim().replace(/^main /,"")).join(",main ")).forEach(el=>{if(!candidates.has(el))candidates.set(el,kind)});
const chosen=[...candidates.keys()].filter(el=>{let p=el.parentElement;while(p&&p.tagName!=="MAIN"){if(candidates.has(p))return false;p=p.parentElement}return true});
const armed=new Set();
function finish(el){observer.unobserve(el);armed.delete(el);el.classList.remove("flow-wait","flow-in","at-flow-v2");el.removeAttribute("data-flow-kind");el.removeAttribute("data-flow-side");el.style.removeProperty("--flow-delay")}
function show(el,delay=0,instant=false){if(!armed.has(el)||el.classList.contains("flow-in"))return;if(instant){finish(el);return}observer.unobserve(el);el.style.setProperty("--flow-delay",delay+"ms");el.classList.add("flow-in");const onEnd=e=>{if(e.target===el&&e.propertyName==="opacity"){el.removeEventListener("transitionend",onEnd);finish(el)}};el.addEventListener("transitionend",onEnd);setTimeout(()=>{el.removeEventListener("transitionend",onEnd);finish(el)},1050+delay)}
const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left);let previousTop=-9999,stagger=0;for(const e of visible){const top=e.boundingClientRect.top;if(Math.abs(top-previousTop)>80)stagger=0;const delay=Math.min(stagger*(mobile?45:80),mobile?90:240);show(e.target,delay,top<-150);previousTop=top;stagger++}},{rootMargin:"0px 0px -4% 0px",threshold:0});
for(const el of chosen){const r=el.getBoundingClientRect();if(!r.width||!r.height||r.top<innerHeight*.94)continue;el.dataset.flowKind=candidates.get(el);if(el.matches(".intro-visual,.beauty-break-image,.artist-photo,.bridal-carousel-copy,.studio-map-copy"))el.dataset.flowSide="left";if(el.matches(".intro-copy,.beauty-break-copy,.artist-copy,.bridal-carousel-media,.studio-map-frame"))el.dataset.flowSide="right";el.classList.add("at-flow-v2","flow-wait");armed.add(el);observer.observe(el)}
document.addEventListener("focusin",e=>{const el=e.target.closest(".flow-wait");if(el)show(el,0,true)});
function exposePassed(){for(const el of armed){const r=el.getBoundingClientRect();if(r.bottom<0)finish(el)}}
window.addEventListener("hashchange",()=>requestAnimationFrame(exposePassed));window.addEventListener("pageshow",exposePassed);reduce.addEventListener("change",e=>{if(e.matches)for(const el of [...armed])finish(el)});
})();