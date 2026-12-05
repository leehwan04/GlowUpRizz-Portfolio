import {useEffect,useRef,useState} from 'react';
export function MotionMetric({value,suffix=''}:{value:number;suffix?:string}){
 const host=useRef<HTMLElement>(null);
 const [display,setDisplay]=useState(value);
 useEffect(()=>{
  const element=host.current;if(!element||typeof IntersectionObserver==='undefined'||typeof window.matchMedia!=='function')return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,started=false;
  const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;setDisplay(value)};
  const observer=new IntersectionObserver(entries=>{
   if(started||reduced.matches||!entries.some(e=>e.isIntersecting))return;
   started=true;observer.disconnect();
   const start=performance.now();
   const tick=(now:number)=>{const p=Math.min(1,(now-start)/950);setDisplay(Math.round(value*(1-Math.pow(1-p,3))));if(p<1)frame=requestAnimationFrame(tick);else frame=0};
   frame=requestAnimationFrame(tick);
  },{threshold:.35});
  const change=()=>{if(reduced.matches){observer.disconnect();stop()}};
  if(!reduced.matches)observer.observe(element);
  reduced.addEventListener('change',change);
  return ()=>{observer.disconnect();if(frame)cancelAnimationFrame(frame);reduced.removeEventListener('change',change)};
 },[value]);
 return <strong ref={host} className="motion-metric"><span className="rizz-sr-only">{value}{suffix}</span><span className="motion-metric-reserve" aria-hidden="true">{value}{suffix}</span><span className="motion-metric-value" aria-hidden="true">{display}{suffix}</span></strong>;
}
