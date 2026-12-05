import {useSearchParams,useParams,Link} from 'react-router-dom';
import {artists,news,business} from './data';
import {commerceCases,categoryLabels} from './content';
import {imageUrl} from './media';
import {SearchField,ResultTabs,DiscoveryCard,EmptyState} from './ui';

export function CreatorCard({artist}:{artist:typeof artists[number]}){
  const to='/creators/'+encodeURIComponent(artist.en);
  return <DiscoveryCard to={to} kicker={artist.en} title={artist.name} detail="크리에이터" metric={artist.count} media={<div className="rizz-portrait"><span aria-hidden="true">{artist.name}</span><img src={imageUrl(artist.src)} alt={artist.name} loading="lazy" decoding="async" onError={e=>{e.currentTarget.hidden=true}}/></div>}/>;
}
export function SearchPage(){
  const [params,setParams]=useSearchParams();
  const query=params.get('q')||'';
  const tab=params.get('type')||'all';
  const normalized=query.trim().toLowerCase();
  const matches=(s:string)=>s.toLowerCase().includes(normalized);
  const creators=normalized?artists.filter(a=>matches(a.name+' '+a.en)):[];
  const cases=normalized?commerceCases.filter(c=>matches(c.slice(1,3).join(' ')+' '+categoryLabels[c[0]])):[];
  const articles=normalized?news.filter(n=>matches(n.join(' '))):[];
  const businesses=normalized?business.filter(b=>matches(b.join(' '))):[];
  const total=creators.length+cases.length+articles.length+businesses.length;
  const change=(key:string,value:string)=>{const next=new URLSearchParams(params);if(value)next.set(key,value);else next.delete(key);setParams(next,{replace:true,preventScrollReset:true})};
  const groups=[{id:'all',label:'전체',count:total},{id:'creators',label:'크리에이터',count:creators.length},{id:'cases',label:'협업 사례',count:cases.length},{id:'business',label:'사업',count:businesses.length},{id:'news',label:'소식',count:articles.length}];
  const selected=groups.find(g=>g.id===tab)||groups[0];
  const show=(id:string)=>selected.id==='all'||selected.id===id;
  return <section className="e-container rizz-search-page">
    <h1>통합 검색</h1>
    <SearchField value={query} onChange={v=>change('q',v)} label="통합 검색어" placeholder="크리에이터, 브랜드, 소식 검색"/>
    {!normalized?<div className="rizz-search-suggestions"><h2>추천 검색어</h2>{['YOGO','권기동','기우쌤','세인트존스호텔','아카데미'].map(word=><button key={word} className="rizz-filter" type="button" onClick={()=>change('q',word)}>{word}</button>)}</div>:<>
      <ResultTabs items={groups} value={selected.id} onChange={v=>change('type',v)} label="검색 결과 유형"/>
      <p className="rizz-result-count" aria-live="polite">검색 결과 {selected.count}개</p>
      {!selected.count?<EmptyState onReset={()=>setParams({},{replace:true})}/>:<>
      {show('creators')&&creators.length>0&&<section className="rizz-search-group"><h2>크리에이터</h2><div className="rizz-discovery-grid">{creators.map(a=><CreatorCard key={a.name} artist={a}/>)}</div></section>}
      {show('cases')&&cases.length>0&&<section className="rizz-search-group"><h2>협업 사례</h2><div className="rizz-search-rows">{cases.map(([cat,creator,brand,quantity,amount])=><Link key={cat+creator+brand} to={'/brands?q='+encodeURIComponent(brand)+'#cases'}><div><small>{categoryLabels[cat]}</small><h3>{brand}</h3><p>{creator} · {quantity.toLocaleString('ko-KR')}건</p></div><strong>{amount}억 원 ↗</strong></Link>)}</div></section>}
      {show('business')&&businesses.length>0&&<section className="rizz-search-group"><h2>사업</h2><div className="rizz-search-rows">{businesses.map(([name,url,title,desc])=><Link key={url} to={url}><div><small>{name}</small><h3>{title}</h3><p>{desc}</p></div><span>↗</span></Link>)}</div></section>}
      {show('news')&&articles.length>0&&<section className="rizz-search-group"><h2>소식</h2><div className="rizz-search-rows">{articles.map(([date,title])=><Link key={date+title} to={'/stories?q='+encodeURIComponent(title)+'#newsroom'}><div><small>{date}</small><h3>{title}</h3></div><span>↗</span></Link>)}</div></section>}
      </>}
    </>}
  </section>;
}

export function CreatorProfile(){
 const {id}=useParams();const artist=artists.find(a=>a.en===id);
 if(!artist)return <section className="e-container rizz-search-page"><EmptyState title="크리에이터를 찾을 수 없습니다." description="전체 아티스트 목록에서 다시 확인해 주세요."/><Link to="/creators#artists" className="e-text-link">아티스트 목록 ↗</Link></section>;
 const names=[artist.name,...(artist.en==='KIDONG'?['채널주인부재중']:[])];
 const cases=commerceCases.filter(c=>names.includes(c[1]));
 return <section className="e-container rizz-search-page"><Link to="/creators#artists" className="rizz-back">← 전체 크리에이터</Link><div className="rizz-profile"><div className="rizz-portrait"><span aria-hidden="true">{artist.name}</span><img src={imageUrl(artist.src)} alt={artist.name} decoding="async" onError={e=>{e.currentTarget.hidden=true}}/></div><div><p className="e-label">RIZZ CREATOR / {artist.en}</p><h1>{artist.name}</h1><p className="rizz-profile-metric">{artist.count}</p><p className="e-small">기존 공개 아티스트 자료에 표기된 구독자 수 · 실시간 집계 아님</p><Link to="/connect?topic=brand" className="e-button">협업 문의 ↗</Link></div></div>{cases.length>0&&<section className="rizz-search-group"><h2>공개 협업 사례</h2><div className="rizz-search-rows">{cases.map(([cat,creator,brand,quantity,amount])=><Link key={cat+creator+brand} to={'/brands?q='+encodeURIComponent(brand)+'#cases'}><div><small>{categoryLabels[cat]}</small><h3>{brand}</h3><p>{quantity.toLocaleString('ko-KR')}건</p></div><strong>{amount}억 원 ↗</strong></Link>)}</div><p className="e-small">공개 과거 사례이며 향후 성과를 보장하지 않습니다.</p></section>}</section>;
}
