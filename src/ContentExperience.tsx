import {useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {useEffect} from 'react';
import {SearchField,FilterPill,SortSelect,EmptyState} from './ui';
import {commerceCases,categoryLabels,services,growthStories,companyValues,editorialNotes} from './content';
import {artists} from './data';
import {imageUrl} from './media';

export function SectionIntro({children}:{children:string}){return <p className="v5-intro">{children}</p>}
export function LocalNav({items}:{items:[string,string][]}){return <nav className="v5-local-nav" aria-label="페이지 내 탐색">{items.map(([title,id])=><a key={id} href={'#'+id}>{title}</a>)}</nav>}
export function ActionPanel({title,description,to,label}:{title:string;description:string;to:string;label:string}){return <div className="v5-action"><div><h3>{title}</h3><p>{description}</p></div><Link className="e-button" to={to}>{label} ↗</Link></div>}
export function Values(){return <div className="v5-value-grid">{companyValues.map(([label,title,body])=><article key={label}><span>{label}</span><h3>{title}</h3><p>{body}</p></article>)}</div>}
export function ServiceDetails(){return <div className="v5-service-grid">{services.map(s=><article key={s.label}><span className="mag-tag">{s.label}</span><h3>{s.title}</h3><p>{s.body}</p><ul>{s.points.map(p=><li key={p}>{p}</li>)}</ul></article>)}</div>}
export function GrowthStories(){return <div className="v5-growth">{growthStories.map(s=><article key={s.name}><div className="v5-growth-image"><img src={imageUrl(artists[s.artistIndex].src)} alt={s.name} loading="lazy" onError={e=>{e.currentTarget.hidden=true}}/><span>{s.name}</span></div><div className="v5-growth-body"><span className="mag-tag">CREATOR STORY</span><h3>{s.title}</h3><p>{s.body}</p><div className="v5-growth-stats"><div><strong>{s.growth}</strong><small>{s.growthLabel}</small></div><div><strong>{s.metric}</strong><small>{s.metricLabel}</small></div></div></div></article>)}</div>}
export function CaseCatalogue(){
  const {search}=useLocation();const initial=new URLSearchParams(search).get('q')||'';
  const [category,setCategory]=useState('All');const [query,setQuery]=useState(initial);const [sort,setSort]=useState('default');const [limit,setLimit]=useState(12);
  useEffect(()=>{setQuery(initial);setCategory('All');setLimit(12)},[initial]);
  const reset=()=>{setCategory('All');setQuery('');setSort('default');setLimit(12)};
  const rows=commerceCases.filter(c=>(category==='All'||c[0]===category)&&c.slice(1,3).join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  if(sort==='amount')rows.sort((a,b)=>b[4]-a[4]);if(sort==='quantity')rows.sort((a,b)=>b[3]-a[3]);
  return <div className="v5-catalogue rizz-catalogue">
    <SearchField value={query} onChange={v=>{setQuery(v);setLimit(12)}} label="협업 사례 검색" placeholder="크리에이터 또는 브랜드 검색"/>
    <div className="rizz-filter-row" role="group" aria-label="사업 분야">{Object.entries(categoryLabels).map(([id,label])=><FilterPill key={id} selected={category===id} onClick={()=>{setCategory(id);setLimit(12)}}>{label}</FilterPill>)}{(query||category!=='All'||sort!=='default')&&<FilterPill outline selected={false} onClick={reset}>초기화 ×</FilterPill>}</div>
    <div className="rizz-list-toolbar"><span aria-live="polite">전체 {rows.length}개 사례</span><SortSelect value={sort} onChange={v=>{setSort(v);setLimit(12)}} label="사례 정렬" options={[{id:'default',label:'기본 순서'},{id:'amount',label:'거래액 높은 순'},{id:'quantity',label:'수량 높은 순'}]}/></div>
    <div className="rizz-case-grid">{rows.slice(0,limit).map(([cat,creator,brand,quantity,amount,...rest])=><article key={cat+creator+brand} className="rizz-case-card">
      <div className="rizz-case-metric"><span>{categoryLabels[cat]}</span><strong>{amount}<small>억 원</small></strong><span>공개 거래액</span></div>
      <div className="rizz-case-copy"><span className="rizz-card-kicker">{creator}</span><h3>{brand}</h3><b>{quantity.toLocaleString('ko-KR')}건</b><p>{rest[0]||'판매 수량'}</p></div>
    </article>)}</div>
    {rows.length===0&&<EmptyState onReset={reset}/>}
    {limit<rows.length&&<button className="rizz-recovery v5-more" type="button" onClick={()=>setLimit(n=>n+12)}>사례 더 보기 ({Math.min(limit,rows.length)} / {rows.length}) ↓</button>}
    <p className="e-small">출처: <a href="https://www.glowuprizz.com/reference">글로우업리즈 공개 커머스 사례 ↗</a> · 사례별 기간 및 세부 계약 조건은 공개되지 않았으며 향후 성과를 보장하지 않습니다.</p>
  </div>;
}
export function FAQ({items}:{items:string[][]}){return <div className="v5-faq">{items.map(([question,answer])=><details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>}
export function Guides(){return <div className="v5-guide-grid">{editorialNotes.map((item,i)=><Link key={item.title} to={item.to}><span className="v5-guide-index">0{i+1}</span><span className="mag-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.summary}</p><span className="v5-guide-arrow">↗</span></Link>)}</div>}
export function AudiencePaths(){return <div className="v5-audience"><article><span className="mag-tag">FOR CREATORS</span><h3>좋아하는 일을<br/>오래 할 수 있도록.</h3><p>채널 성장, 제작 환경, 광고와 커머스, 나만의 브랜드까지. 창작의 다음 단계에서 필요한 지원을 만나보세요.</p><Link to="/creators#support">크리에이터 지원 알아보기 ↗</Link></article><article><span className="mag-tag">FOR BRANDS</span><h3>고객과 만나는<br/>새로운 방법.</h3><p>브랜드와 크리에이터의 이야기가 실제 구매 경험으로 이어지는 콘텐츠 커머스와 협업 사례를 살펴보세요.</p><Link to="/brands#cases">브랜드 협업 사례 보기 ↗</Link></article></div>}
