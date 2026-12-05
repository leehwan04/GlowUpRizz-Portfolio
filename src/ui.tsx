import type {ReactNode} from 'react';
import {Link} from 'react-router-dom';

export function SearchIcon(){return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="10.8" cy="10.8" r="7"/><path d="m16 16 5 5"/></svg>}
export function SearchField({value,onChange,label,placeholder}:{value:string;onChange:(s:string)=>void;label:string;placeholder:string}){
  return <div className="rizz-search-field"><SearchIcon/><input type="search" aria-label={label} placeholder={placeholder} value={value} onChange={e=>onChange(e.target.value)}/>{value&&<button type="button" className="rizz-icon-button" aria-label="검색어 지우기" onClick={()=>onChange('')}>×</button>}</div>;
}
export function FilterPill({selected,onClick,children,outline=false}:{selected:boolean;onClick:()=>void;children:ReactNode;outline?:boolean}){
  return <button className={'rizz-filter'+(outline?' rizz-filter-outline':'')} type="button" aria-pressed={selected} onClick={onClick}>{children}</button>;
}
export function ResultTabs({items,value,onChange,label}:{items:{id:string;label:string;count?:number}[];value:string;onChange:(s:string)=>void;label:string}){
  return <div className="rizz-result-tabs" role="group" aria-label={label}>{items.map(item=><button key={item.id} type="button" aria-pressed={item.id===value} onClick={()=>onChange(item.id)}>{item.label}{item.count!==undefined&&<small>{item.count}</small>}</button>)}</div>;
}
export function SortSelect({value,onChange,options,label='정렬'}:{value:string;onChange:(s:string)=>void;options:{id:string;label:string}[];label?:string}){
  return <label className="rizz-sort"><span className="rizz-sr-only">{label}</span><select value={value} onChange={e=>onChange(e.target.value)}>{options.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}</select></label>;
}
export function EmptyState({title='검색 결과가 없습니다.',description='다른 검색어로 다시 찾아보세요.',onReset}:{title?:string;description?:string;onReset?:()=>void}){
  return <div className="rizz-empty"><SearchIcon/><strong>{title}</strong><p>{description}</p>{onReset?<button className="rizz-recovery" type="button" onClick={onReset}>초기화</button>:<Link className="rizz-recovery" to="/">홈으로</Link>}</div>;
}
export function DiscoveryCard({to,media,kicker,title,detail,metric}:{to:string;media:ReactNode;kicker:string;title:string;detail?:string;metric?:string}){
  return <Link className="rizz-discovery-card" to={to}><div className="rizz-card-media">{media}</div><div className="rizz-card-copy"><span className="rizz-card-kicker">{kicker}</span><h3>{title}</h3>{detail&&<p>{detail}</p>}{metric&&<strong>{metric}</strong>}</div></Link>;
}
export function MerchandisingPanel({to,children,className=''}:{to:string;children:ReactNode;className?:string}){
  return <Link to={to} className={'rizz-merchandising '+className}>{children}</Link>;
}
