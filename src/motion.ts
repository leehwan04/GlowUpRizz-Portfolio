import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';

type Kind='heading'|'card'|'split'|'image'|'hero';
type Track={element:HTMLElement;kind:Kind;index:number;animation:Animation;last:number};
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const ease=(n:number)=>1-Math.pow(1-clamp(n),3);
const rules:[string,Kind][]=[
 ['.mag-kicker,.e-page-top h1,.career-hero-copy,.connect-hero h1','hero'],
 ['.e-title,.career-section-head,.connect-faq > h2','heading'],
 ['.mag-mosaic-side .mag-story,.e-artist-list > article,.mag-journal-grid > a,.mag-business-grid > a,.e-proof > div,.e-cases > article,.e-timeline > article,.e-business-list > a,.e-news-list > article,.e-line-items > div,.v5-audience > article,.v5-value-grid > article,.v5-service-grid > article,.v5-growth > article,.v5-guide-grid > a,.career-principles > article,.career-benefit-grid > article,.career-steps > article,.career-jobs > a','card'],
 ['.e-editorial-split > *,.career-art,.career-checklist,.career-end,.mag-join > .e-container','split'],
 ['.mag-feature-media .e-photo img,.mag-story .e-photo img,.e-editorial-split .e-photo img,.e-space .e-photo img,.rizz-card-media .rizz-portrait img,.career-art .career-orbit','image']
];
/** Scroll-linked animation, progressive enhancement and no scroll hijacking. */
export function useSiteMotion(){
 const {pathname}=useLocation();
 useEffect(()=>{
  if(typeof IntersectionObserver==='undefined'||typeof MutationObserver==='undefined'||typeof Element.prototype.animate!=='function'||typeof window.matchMedia!=='function')return;
  const main=document.getElementById('main');if(!main)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=window.matchMedia('(max-width: 650px)');
  const tracks=new Map<HTMLElement,Track>();
  const active=new Set<Track>();
  const entrance=new Set<Animation>();
  let frame=0,scanFrame=0,enabled=false;
  const height=()=>window.innerHeight||document.documentElement.clientHeight;
  const makeFrames=(kind:Kind,index:number,element:HTMLElement):Keyframe[]=>{
   const compact=mobile.matches;
   if(kind==='image'){
    const shift=Math.min(compact?12:32,element.offsetHeight*.055);
    return [{translate:'0 '+(-shift)+'px',scale:'1.13'},{translate:'0 '+shift+'px',scale:'1.13'}];
   }
   if(kind==='heading'||kind==='hero')return [{opacity:.25,transform:'translateY('+(compact?24:48)+'px)'},{opacity:1,transform:'translateY(0)'}];
   if(kind==='split')return [{opacity:.35,transform:compact?'translateY(26px)':'translate('+((index%2===0)?-30:30)+'px, 18px)'},{opacity:1,transform:'translate(0,0)'}];
   return [{opacity:.28,transform:'translateY('+(compact?24:42)+'px) scale(.985)'},{opacity:1,transform:'translateY(0) scale(1)'}];
  };
  const setProgress=(track:Track,p:number)=>{if(Math.abs(p-track.last)<.002)return;track.animation.currentTime=p*1000;track.last=p};
  const update=()=>{
   frame=0;if(!enabled||reduced.matches)return;
   const vh=height();
   const focused=document.activeElement;
   // Read every visible rect before applying animation writes.
   const samples=[...active].map(track=>({track,rect:track.element.getBoundingClientRect()}));
   for(const {track,rect} of samples){
    if(track.kind!=='image'&&focused&&track.element.contains(focused)){setProgress(track,1);continue}
    if(track.kind==='image'){setProgress(track,clamp((vh-rect.top)/(vh+rect.height)));continue}
    // Animation transforms affect bounds; use the untransformed bottom estimate
    // via offsetHeight and a small, capped stagger, keeping large sections readable.
    const range=Math.min(vh*.40,Math.max(130,track.element.offsetHeight*.5));
    const stagger=track.kind==='card'?Math.min(track.index%4,3)*(mobile.matches?9:18):0;
    const offset=(1-track.last)*(track.kind==='card'?(mobile.matches?24:42):track.kind==='split'?(mobile.matches?26:18):(mobile.matches?24:48));
    const p=clamp((vh*.98-(rect.top-offset)-stagger)/range);
    setProgress(track,ease(p));
    // Once fully revealed, stop tracking the element. Reverse scroll remains
    // linked for imagery, not text, so content never becomes hidden again.
    if(p>=.995){track.animation.cancel();active.delete(track);observer.unobserve(track.element);tracks.delete(track.element);seen.add(track.element)}
   }
  };
  const schedule=()=>{if(enabled&&!frame)frame=requestAnimationFrame(update)};
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){const track=tracks.get(entry.target as HTMLElement);if(!track)continue;if(entry.isIntersecting)active.add(track);else active.delete(track)}
   schedule();
  },{rootMargin:'100px 0px 100px 0px'});
  const seen=new WeakSet<HTMLElement>();
  const scan=()=>{
   scanFrame=0;if(!enabled)return;
   for(const [element,track] of tracks){if(!main.contains(element)){track.animation.cancel();observer.unobserve(element);active.delete(track);tracks.delete(element)}}
   for(const [selector,kind] of rules){
    main.querySelectorAll<HTMLElement>(selector).forEach((element,index)=>{
     if(tracks.has(element)||seen.has(element)||element.closest('form')||element.closest('[hidden]'))return;
     const rect=element.getBoundingClientRect();
     if(!rect.width||!rect.height)return;
     // Above-fold items stay readable. The hero gets one brief entrance.
     if(kind!=='image'&&rect.top<height()*.75){
      seen.add(element);
      if(kind==='hero'&&rect.bottom>0&&!element.contains(document.activeElement)){
       const a=element.animate(makeFrames(kind,index,element),{duration:650,easing:'cubic-bezier(.22,1,.36,1)'});
       entrance.add(a);a.onfinish=()=>{entrance.delete(a);a.cancel()};
      }
      return;
     }
     const animation=element.animate(makeFrames(kind,index,element),{duration:1000,fill:'both',easing:'linear'});
     animation.pause();animation.currentTime=kind==='image'?500:1000;
     const track={element,kind,index,animation,last:kind==='image'?.5:1};
     tracks.set(element,track);observer.observe(element);
    });
   }
   schedule();
  };
  const queueScan=()=>{if(enabled&&!scanFrame)scanFrame=requestAnimationFrame(scan)};
  const mutations=new MutationObserver(queueScan);
  const focus=()=>{for(const track of tracks.values()){if(track.kind!=='image'&&track.element.contains(document.activeElement))setProgress(track,1)}schedule()};
  const stop=()=>{
   enabled=false;observer.disconnect();mutations.disconnect();
   if(frame)cancelAnimationFrame(frame);if(scanFrame)cancelAnimationFrame(scanFrame);frame=0;scanFrame=0;
   for(const t of tracks.values())t.animation.cancel();
   tracks.clear();active.clear();entrance.forEach(a=>a.cancel());entrance.clear();
  };
  const start=()=>{if(reduced.matches||enabled)return;enabled=true;scan();mutations.observe(main,{childList:true,subtree:true})};
  const onPreference=()=>{if(reduced.matches)stop();else start()};
  const onResize=()=>{stop();start()};
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  main.addEventListener('focusin',focus);
  reduced.addEventListener('change',onPreference);mobile.addEventListener('change',onResize);
  start();
  return ()=>{stop();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);main.removeEventListener('focusin',focus);reduced.removeEventListener('change',onPreference);mobile.removeEventListener('change',onResize)};
 },[pathname]);
}

export function useHeaderScroll(){
 useEffect(()=>{
  const header=document.querySelector<HTMLElement>('.mag-refined');
  if(!header)return;
  let frame=0;const update=()=>{frame=0;header.classList.toggle('is-scrolled',window.scrollY>24)};
  const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
  update();window.addEventListener('scroll',onScroll,{passive:true});
  return ()=>{window.removeEventListener('scroll',onScroll);if(frame)cancelAnimationFrame(frame);header.classList.remove('is-scrolled')};
 },[]);
}
