import {useEffect,useState} from 'react';
import {MotionMetric} from './MotionMetric';
import type {ReactNode} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {artists,business,media,milestones,news,team} from './data';
import {imageUrl} from './media';
import {SectionIntro,LocalNav,ActionPanel,Values,ServiceDetails,GrowthStories,CaseCatalogue,FAQ,Guides,AudiencePaths} from './ContentExperience';
import {guides} from './content';
import {SearchField,SortSelect,ResultTabs,EmptyState,SearchIcon,MerchandisingPanel} from './ui';
import {CreatorCard} from './SearchPage';

const links=[['Discover','/'],['Creators','/creators'],['Business','/brands'],['Journal','/stories'],['About','/company']];
export function Logo({dark=false}:{dark?:boolean}){return <Link to="/" className="e-logo" aria-label="글로우업리즈 홈"><img src={dark?'/assets/logo-dark.png':'/assets/logo-light.png'} alt="GLOW UP RIZZ" width={394} height={217}/></Link>}
export function EditorialHeader(){
  const {pathname,hash}=useLocation();
  const [open,setOpen]=useState(false);
  useEffect(()=>{setOpen(false)},[pathname,hash]);
  useEffect(()=>{
    if(!open)return;
    const mobile=window.matchMedia('(max-width: 650px)');
    if(!mobile.matches){setOpen(false);return;}
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);document.getElementById('mag-menu-toggle')?.focus()}};
    const resize=()=>{if(!mobile.matches)setOpen(false)};
    window.addEventListener('keydown',key);
    mobile.addEventListener('change',resize);
    return ()=>{
      document.body.style.overflow=previousOverflow;
      window.removeEventListener('keydown',key);
      mobile.removeEventListener('change',resize);
    };
  },[open]);
  const shortcuts=[['아티스트','/creators#artists'],['매니지먼트','/creators#support'],['YOGO','/brands#yogo'],['아카데미','/academy'],['공간','/property'],['F&B','/seogyodak-2']];
  return (
    <header className={'e-header mag-refined'+(open?' mag-menu-open':'')}>
      <div className="e-container">
        <div className="mag-primary">
          <div className="mag-brand"><Logo dark/><span className="mag-brand-note">CREATOR CULTURE<br/> &amp; BUSINESS</span></div>
          <nav className="mag-nav" aria-label="주 메뉴">
            {links.map(([label,url])=><NavLink key={url} to={url} end={url==='/'}>{label}</NavLink>)}
          </nav>
          <div className="mag-utility">
            <Link className="mag-recruit" to="/careers">채용</Link><Link className="rizz-icon-button rizz-header-search" to="/search" aria-label="통합 검색" onClick={()=>setOpen(false)}><SearchIcon/></Link>
            <Link className="mag-contact" to="/connect" onClick={()=>setOpen(false)}>제휴 · 문의 <span aria-hidden="true">↗</span></Link>
            <button id="mag-menu-toggle" className="mag-toggle" type="button" aria-expanded={open} aria-controls="mag-mobile-menu" onClick={()=>setOpen(v=>!v)} aria-label={open?'메뉴 닫기':'메뉴 열기'}><span/><span/></button>
          </div>
        </div>
        <div className="mag-secondary">
          <span className="mag-secondary-label">EXPLORE</span>
          <nav className="mag-subnav" aria-label="바로가기">
            {shortcuts.map(([label,url])=><Link key={url} to={url} aria-current={pathname+hash===url?'location':undefined}>{label}</Link>)}
          </nav>
        </div>
        <nav id="mag-mobile-menu" className="mag-mobile-menu" aria-label="전체 메뉴" hidden={!open}>
          <div className="mag-mobile-main">
            {links.map(([label,url])=><NavLink key={url} to={url} end={url==='/'} onClick={()=>setOpen(false)}>{label}<span aria-hidden="true">↗</span></NavLink>)}
          </div>
          <div className="mag-mobile-explore">
            <p>EXPLORE</p>
            <div>{shortcuts.map(([label,url])=><Link key={url} to={url} onClick={()=>setOpen(false)} aria-current={pathname+hash===url?'location':undefined}>{label}</Link>)}</div>
          </div>
          <div className="mag-mobile-bottom"><Link to="/careers" onClick={()=>setOpen(false)}>채용 <span aria-hidden="true">↗</span></Link></div>
        </nav>
      </div>
    </header>
  );
}
export function EditorialFooter(){
  const groups=[
    {label:'Explore',items:[['Discover','/'],['Creators','/creators'],['Business','/brands'],['Journal','/stories']]},
    {label:'Company',items:[['기업 소개','/company'],['채용','/careers'],['아카데미','/academy'],['공간 사업','/property']]}
  ];
  const goTop=()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  return <footer className="rizz-footer">
    <div className="e-container">
      <div className="rizz-footer-cta">
        <div><p>LET’S GLOW TOGETHER.</p><h2>다음 이야기를 함께 만들어요.</h2></div>
        <Link className="rizz-footer-contact" to="/connect">제휴 · 문의 <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="rizz-footer-main">
        <div className="rizz-footer-company">
          <Logo dark/>
          <strong>글로우업리즈 주식회사</strong>
          <address>서울시 성동구 연무장19길 6<br/><a href="mailto:contact@glowuprizz.com">contact@glowuprizz.com</a><br/>개인정보보호 책임자: 윤승준</address>
        </div>
        <nav className="rizz-footer-links" aria-label="하단 메뉴">{groups.map(group=><div key={group.label}><h3>{group.label}</h3>{group.items.map(([label,to])=><Link key={to} to={to}>{label}</Link>)}</div>)}</nav>
        <button className="rizz-footer-top" type="button" onClick={goTop} aria-label="맨 위로 이동"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button>
      </div>
      <div className="rizz-footer-legal"><div><span>© GLOW UP RIZZ INC.</span><span className="rizz-footer-preview">비공식 리디자인 시안</span></div><a href="https://www.glowuprizz.com" target="_blank" rel="noopener noreferrer">기존 웹사이트 ↗</a></div>
    </div>
  </footer>;
}
function Photo({src,alt,eager=false}:{src:string;alt:string;eager?:boolean}){const [failed,setFailed]=useState(false);useEffect(()=>setFailed(false),[src]);return <div className="e-photo"><span aria-hidden="true">{alt}</span>{!failed&&<img src={imageUrl(src)} alt={alt} loading={eager?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)}/>}</div>}
function Section({children,theme='',id}:{children:ReactNode;theme?:string;id?:string}){return <section id={id} className={'e-section '+theme}><div className="e-container">{children}</div></section>}
function Title({label,children,extra}:{label:string;children:ReactNode;extra?:ReactNode}){return <div className="e-title"><div><p className="e-label">{label}</p><h2>{children}</h2></div>{extra}</div>}
function PageTop({label,title,desc}:{label:string;title:ReactNode;desc:string}){return <Section theme="e-page-top"><p className="e-label">{label}</p><h1>{title}</h1><p className="e-lead">{desc}</p></Section>}
function TextLink({to,children}:{to:string;children:ReactNode}){return <Link className="e-text-link" to={to}>{children}<span>↗</span></Link>}
function LineItems({items}:{items:string[][]}){return <div className="e-line-items">{items.map(([title,body],i)=><div key={title}><span className="e-index">{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{body}</p></div>)}</div>}
function ArtistList({items}:{items:typeof artists}){return <div className="e-artist-list">{items.map(a=><article key={a.name}><CreatorCard artist={a}/></article>)}</div>}
function Proof({includeArtists=true}:{includeArtists?:boolean}){return <div className={'e-proof'+(includeArtists?'':' e-proof-three')}>{includeArtists&&<div><MotionMetric value={artists.length}/><span>시안에 수록된 아티스트</span></div>}<div><MotionMetric value={343} suffix="억"/><span>YOGO 거래액</span></div><div><MotionMetric value={88} suffix="만"/><span>YOGO 주문 건수</span></div><div><MotionMetric value={481}/><span>YOGO 진행 건수</span></div></div>}
function NewsList({items}:{items:string[][]}){return <div className="e-news-list">{items.map(([date,title])=><article key={date+title}><time>{date}</time><h3>{title}</h3></article>)}</div>}
export function EditorialHome(){const [slide,setSlide]=useState(0);const features=[{src:media.hero,alt:'글로우업리즈',label:'01 / BRAND STORY',title:'WE WILL GLOW YOU UP.',desc:'크리에이터의 매력이 새로운 비즈니스가 되는 곳.',to:'/company'},{src:artists[0].src,alt:artists[0].name,label:'02 / CREATOR SPOTLIGHT',title:'크리에이터가 만드는 새로운 가능성.',desc:'글로우업리즈와 함께하는 아티스트를 만나보세요.',to:'/creators'},{src:media.office,alt:'글로우업리즈 성수 사옥',label:'03 / OUR SPACE',title:'성수에서 시작하는 이야기.',desc:'콘텐츠, 사람, 비즈니스가 만나는 공간.',to:'/company'}];const f=features[slide];return <><section className="mag-discover e-container"><div className="mag-kicker"><h1>Discover RIZZ</h1><span>사람과 콘텐츠, 그 사이의 가능성.</span></div><div className="rizz-home-tabs" role="group" aria-label="추천 콘텐츠 선택">{['브랜드 스토리','크리에이터','우리의 공간'].map((label,i)=><button key={label} type="button" aria-pressed={slide===i} onClick={()=>setSlide(i)}>{label}</button>)}</div><div className="mag-mosaic"><article className="mag-feature"><div className="mag-feature-media"><MerchandisingPanel to={f.to} className="mag-slide-image"><Photo key={f.src} src={f.src} alt={f.alt} eager/></MerchandisingPanel><div className="mag-carousel"><button aria-label="이전 콘텐츠" onClick={()=>setSlide((slide+features.length-1)%features.length)}>←</button><span aria-live="polite">0{slide+1} / 0{features.length}</span><button aria-label="다음 콘텐츠" onClick={()=>setSlide((slide+1)%features.length)}>→</button></div></div><Link key={f.src} to={f.to} className="mag-feature-copy mag-slide-copy"><span className="mag-tag">{f.label}</span><h2>{f.title}</h2><p>{f.desc}</p><span className="mag-arrow">↗</span></Link></article><div className="mag-mosaic-side"><Link to="/creators" className="mag-story"><Photo src={artists[5].src} alt={artists[5].name} eager/><div><span className="mag-tag">CREATOR EDIT</span><h2>나만의 매력, 더 큰 무대로.</h2><p>글로우업리즈 크리에이터 라인업</p></div></Link><Link to="/brands#cases" className="mag-story mag-stat-story"><div className="mag-stat-art"><span>YOGO / COMMERCE</span><strong>343<span>억</span></strong><small>2025.06 기준 거래액</small></div><div><span className="mag-tag">BUSINESS INSIGHT</span><h2>콘텐츠가 비즈니스가 될 때</h2><p>YOGO 커머스 성과와 협업 사례</p></div></Link></div></div></section><Section theme="v5-overview"><Title label="WHAT WE DO">콘텐츠에서 시작하는<br/>지속 가능한 비즈니스.</Title><SectionIntro>글로우업리즈는 크리에이터의 창작 활동을 지원하는 MCN을 중심으로 브랜드 협업, 커머스, 교육 등 다양한 사업을 연결합니다. 창작자가 자신의 이야기에 집중하고 브랜드가 고객과 새로운 방식으로 만날 수 있도록 돕습니다.</SectionIntro><AudiencePaths/></Section><Section theme="mag-creator-section"><Title label="RIZZ PEOPLE" extra={<TextLink to="/creators">전체 아티스트</TextLink>}>지금 주목할 크리에이터</Title><ArtistList items={[artists[0],artists[5],artists[2],artists[3],artists[6],artists[7]]}/></Section><Section theme="v5-home-results"><Title label="BUSINESS IN NUMBERS" extra={<TextLink to="/brands#cases">협업 사례 보기</TextLink>}>성과로 보는 콘텐츠 비즈니스</Title><Proof includeArtists={false}/><p className="e-small">YOGO 공개 실적 · 2025년 6월 기준</p></Section><Section theme="mag-journal-section"><Title label="RIZZ JOURNAL" extra={<TextLink to="/stories">소식 더보기</TextLink>}>글로우업리즈의 새로운 소식</Title><div className="mag-journal-grid">{news.slice(0,4).map(([date,title],i)=><Link to="/stories" className="mag-news" key={date+title}><span className="mag-news-number">0{i+1}</span><div><span className="mag-tag">NEWS · {date}</span><h3>{title}</h3></div><span>↗</span></Link>)}</div></Section><Section theme="mag-business-section"><Title label="OUR BUSINESS" extra={<TextLink to="/company#business">사업 전체 보기</TextLink>}>매력을 가치로 연결합니다.</Title><div className="mag-business-grid">{business.map(([title,url,headline,desc,n],i)=><Link key={url} to={i===0?'/creators':i===1?'/brands':url}><span className="mag-tag">{n} / BUSINESS</span><h3>{title}</h3><strong>{headline}</strong><p>{desc}</p><span>↗</span></Link>)}</div></Section><Section theme="v5-guide-section"><Title label="RIZZ GUIDE">처음 만나는 글로우업리즈</Title><Guides/></Section><Section theme="mag-join"><div><p className="e-label">LET'S WORK TOGETHER</p><h2>새로운 기회를 찾고 있나요?</h2><p>크리에이터 지원부터 브랜드 파트너십까지.</p></div><Link to="/connect" className="e-button">함께하기 ↗</Link></Section></>}
export function Company(){return <><PageTop label="01 / COMPANY" title={<>창작이 만드는<br/>새로운 가능성.</>} desc="아티스트의 매력이 지속 가능한 비즈니스로 성장할 수 있도록."/><div className="e-container"><LocalNav items={[['기업 철학','mission'],['사업 영역','business'],['구성원','people'],['연혁','history'],['오시는 길','location']]}/></div><Section id="mission"><div className="e-editorial-split"><Photo src={media.office} alt="성수 사옥"/><div><p className="e-label">OUR MISSION</p><h2>WE WILL<br/>GLOW YOU UP.</h2><p className="e-lead">아티스트가 자유롭게 창작할 수 있는 환경을 지원하고, 창의성을 바탕으로 장기적인 가치와 성장 기회를 만듭니다.</p></div></div></Section><Section theme="v5-values"><Title label="OUR APPROACH">우리가 지향하는 세 가지 가치</Title><Values/></Section><Section id="business" theme="e-soft"><Title label="BUSINESS PORTFOLIO">다섯 가지 사업,<br/>하나의 방향.</Title><SectionIntro>콘텐츠를 중심으로 성장한 비즈니스는 상품, 교육, 공간과 식음 영역으로 확장됩니다. 각 사업이 담당하는 역할과 연결점을 소개합니다.</SectionIntro><div className="e-business-list">{business.map(([t,u,h,d,n],i)=><Link key={u} to={i===0?'/creators':i===1?'/brands':u}><span>{n}</span><div><h3>{t}</h3><p>{h} · {d}</p></div><span>↗</span></Link>)}</div></Section><Section id="people"><Title label="PEOPLE">함께 만드는 사람들.</Title><LineItems items={team}/></Section><Section theme="e-soft" id="history"><Title label="MILESTONES">걸어온 길.</Title><div className="e-timeline">{milestones.map(([d,t])=><article key={d+t}><time>{d}</time><h3>{t}</h3></article>)}</div></Section><Section id="location"><Title label="OUR SPACE">성수에서 만나요.</Title><div className="e-space"><Photo src={media.office2} alt="사옥 내부"/><Photo src={media.location} alt="RIZZ 위치"/></div><p>서울 성동구 연무장19길 6 RIZZ</p><a className="e-button" href="https://map.kakao.com/link/search/서울%20성동구%20연무장19길%206">오시는 길 ↗</a></Section></>}
export function Creators(){const {search}=useLocation();const initial=new URLSearchParams(search).get('q')||'';const [q,setQ]=useState(initial);useEffect(()=>setQ(initial),[initial]);const [sort,setSort]=useState('default');const items=artists.filter(a=>(a.name+' '+a.en).toLowerCase().includes(q.trim().toLowerCase()));if(sort==='name')items.sort((a,b)=>a.name.localeCompare(b.name,'ko'));return <><PageTop label="02 / FOR CREATORS" title={<>나만의 매력,<br/>더 큰 가능성.</>} desc="기획과 제작부터 매니지먼트, 수익화까지 창작의 다음 단계를 함께합니다."/><div className="e-container"><LocalNav items={[['아티스트','artists'],['지원 프로그램','support'],['성장 사례','results'],['자주 묻는 질문','creator-faq']]}/></div><Section id="artists"><Title label="THE RIZZ LINEUP" extra={<Link className="e-button" to="/connect?topic=artist">아티스트 지원 ↗</Link>}>크리에이터를 만나세요.</Title><div className="rizz-list-controls"><SearchField value={q} onChange={setQ} label="아티스트 검색" placeholder="이름 또는 영문명 검색"/><div className="rizz-list-toolbar"><span aria-live="polite">전체 {items.length}명</span><SortSelect value={sort} onChange={setSort} options={[{id:'default',label:'기본 순서'},{id:'name',label:'이름순'}]}/></div></div>{items.length?<ArtistList items={items}/>:<EmptyState onReset={()=>setQ('')}/>}<p className="e-small">구독자 수는 기존 사이트에 표기된 값입니다.</p></Section><Section theme="e-soft" id="support"><Title label="WHAT WE DO">창작의 모든 단계에 필요한 지원.</Title><SectionIntro>채널을 어떻게 성장시킬지, 어떤 브랜드와 협업할지, 나의 콘텐츠를 어떻게 사업으로 확장할지 고민하는 크리에이터를 위한 지원을 소개합니다.</SectionIntro><ServiceDetails/><ActionPanel title="내 채널에 맞는 지원이 궁금하다면" description="운영 채널과 관심 분야를 알려주세요. 지원 가능 여부와 세부 협업 조건은 담당자에게 확인할 수 있습니다." to="/connect?topic=artist" label="아티스트 지원 문의"/></Section><Section id="results"><Title label="CREATOR STORIES">숫자 너머의 성장 이야기.</Title><GrowthStories/><p className="e-small">출처: <a href="https://www.glowuprizz.com/voice-artist">공개 아티스트 성장 사례 ↗</a> · 개별 사례이며 동일한 결과를 보장하지 않습니다.</p></Section><Section id="creator-faq" theme="e-soft"><Title label="CREATOR FAQ">지원 전 궁금한 점</Title><FAQ items={guides.creator}/></Section><Section theme="e-dark"><Title label="NEXT STEP">당신의 이야기를<br/>들려주세요.</Title><Link to="/connect?topic=artist" className="e-button e-white">아티스트 문의 ↗</Link></Section></>}
export function Brands(){return <><PageTop label="03 / FOR BRANDS" title={<>콘텐츠가<br/>비즈니스가 되는 순간.</>} desc="브랜드와 크리에이터를 연결하는 콘텐츠 커머스 플랫폼, YOGO."/><div className="e-container"><LocalNav items={[['YOGO','yogo'],['협업 방식','collaboration'],['성과 사례','cases'],['파트너','partners'],['자주 묻는 질문','brand-faq']]}/></div><Section theme="e-dark" id="yogo"><Title label="YOGO PERFORMANCE">숫자로 보는 YOGO.</Title><Proof includeArtists={false}/><p className="e-small">기존 사이트 2025년 6월 기준</p></Section><Section id="collaboration"><Title label="HOW IT WORKS">콘텐츠가 구매로 이어지는 구조.</Title><SectionIntro>상품과 서비스를 가진 브랜드, 이를 콘텐츠로 소개하는 아티스트, 콘텐츠에서 새로운 상품을 발견하는 고객. YOGO는 세 주체를 연결하는 콘텐츠 커머스 모델입니다.</SectionIntro><LineItems items={[['Brand','판매 수익을 배분하는 방식으로 아티스트와 협업합니다.'],['Artist','콘텐츠 제작과 판매를 통해 수익 기회를 넓힙니다.'],['Viewer','콘텐츠에서 발견한 상품과 서비스를 구매할 수 있습니다.'],['성과형 커머스','판매 연동 정산 방식의 협업 모델'],['아티스트 매칭','크리에이터와 브랜드 특성에 맞는 협업'],['파트너십','브랜드 광고 및 비즈니스 기회']]}/></Section><Section theme="e-soft" id="cases"><Title label="SELECTED CASES">협업 성과를 직접 살펴보세요.</Title><SectionIntro>여행·숙박부터 식품, 뷰티, 리빙까지 다양한 분야에서 공개된 캠페인 결과입니다. 분야별로 탐색하거나 원하는 브랜드와 크리에이터의 사례를 찾아볼 수 있습니다.</SectionIntro><CaseCatalogue/></Section><Section id="partners"><Title label="PARTNER NETWORK">함께 성장하는 브랜드.</Title><LineItems items={[['Business','비즈니스'],['Tour','여행 및 숙박'],['Life','라이프스타일'],['Beauty & Fashion','뷰티 및 패션'],['Food & Dining','식품 및 외식']]}/><h2 className="e-subheading">파트너의 이야기</h2><LineItems items={[['세인트존스','김헌성 대표'],['유탑 호텔','최정원 본부장'],['더짱터','문봉영 회장'],['스시준','이준엽 대표'],['더드림핑','맹정환 대표']]}/><ActionPanel title="브랜드에 맞는 협업을 시작하세요." description="상품 소개, 캠페인 목표, 희망 일정과 고객층을 정리해 보내주시면 협업 논의를 시작할 수 있습니다." to="/connect?topic=brand" label="브랜드 파트너십 문의"/></Section><Section id="brand-faq" theme="e-soft"><Title label="PARTNERSHIP FAQ">협업 전 궁금한 점</Title><FAQ items={guides.brand}/></Section></>}
export function Stories(){const {search}=useLocation();const initial=new URLSearchParams(search).get('q')||'';const [q,setQ]=useState(initial);useEffect(()=>setQ(initial),[initial]);const [year,setYear]=useState('all');const {hash}=useLocation();const [tab,setTab]=useState(hash==='#events'?'events':'all');useEffect(()=>{if(hash==='#events')setTab('events');else if(hash==='#newsroom')setTab('all')},[hash]);const events=[['2025.06','채널주인부재중 팬미팅'],['2025.05','크리에이터 네트워킹 파티']];const items=(tab==='events'?events:news).filter(x=>(year==='all'||x[0].startsWith(year))&&x.join(' ').toLowerCase().includes(q.trim().toLowerCase()));return <><PageTop label="04 / INSIGHTS" title={<>지금 우리가<br/>만들어가는 이야기.</>} desc="글로우업리즈의 새로운 소식과 행사, 성장 기록을 만나보세요."/><Section theme="v5-guide-section"><Title label="EDITORIAL GUIDE">콘텐츠 비즈니스 이해하기</Title><Guides/></Section><Section theme="e-soft"><Title label="LATEST NEWS">최근의 주요 움직임</Title><div className="v5-value-grid">{[['2026.08.04','크리에이터 네트워크','두 번째 TOP-TIER PRIVATE PARTY 개최 소식'],['2026.07.31','기업 성장','2026년 혁신 프리미어 1000 선정 소식'],['2026.06.02','커머스 협력','소도몰과 온·오프라인 커머스 모델 협력 소식']].map(([d,t,c])=><article key={d}><span>{d}</span><h3>{t}</h3><p>{c}</p><a className="e-small" href="https://www.glowuprizz.com/news">공개 소식 확인 ↗</a></article>)}</div></Section><Section id="events"><Title label="NEWSROOM">뉴스 및 이벤트 아카이브</Title><div id="newsroom" className="rizz-list-controls"><ResultTabs items={[{id:'all',label:'뉴스'},{id:'events',label:'이벤트'}]} value={tab} onChange={setTab} label="소식 유형"/><SearchField value={q} onChange={setQ} label="소식 검색" placeholder="제목 또는 날짜 검색"/><div className="rizz-list-toolbar"><span>연도별 보기</span><SortSelect value={year} onChange={setYear} label="연도" options={[{id:'all',label:'전체 연도'},{id:'2026',label:'2026년'},{id:'2025',label:'2025년'}]}/></div></div><p className="v5-count" aria-live="polite">{items.length}개 소식</p>{items.length?<NewsList items={items}/>:<EmptyState onReset={()=>{setQ('');setYear('all')}}/>}<p className="e-small"><a href="https://www.glowuprizz.com/news">기존 사이트 보도 원문 ↗</a></p></Section></>}

export function OtherBusiness({kind}:{kind:'academy'|'property'|'food'}){
  const copy={
    academy:{label:'ACADEMY',title:'경험을 다음 세대의 성장으로.',desc:'유튜브 기획, 채널 성장, 수익화, 브랜딩과 사업화까지. 실제 크리에이터의 경험에서 콘텐츠 비즈니스를 배웁니다.',img:media.academy},
    property:{label:'PROPERTY',title:'공간에서 발견하는 가능성.',desc:'글로우업리즈의 부동산 개발 사업과 공간을 소개합니다.',img:media.property},
    food:{label:'F&B',title:'일상과 만나는 식음 사업.',desc:'콘텐츠와 브랜드 비즈니스를 식음 영역으로 확장하는 사업 분야입니다. 세부 사업 및 운영 브랜드는 별도 문의해 주세요.',img:''}
  }[kind];
  return <><PageTop label={copy.label} title={copy.title} desc={copy.desc}/>
    {kind==='academy'?<>
      <Section><div className="e-editorial-split"><Photo src={copy.img} alt="아카데미 강사진"/><div><p className="e-label">LEARN FROM EXPERIENCE</p><h2>콘텐츠가 비즈니스가 되기까지.</h2><p className="v5-intro">채널주인부재중 운영자이자 글로우업리즈 대표의 콘텐츠 제작과 사업 운영 경험을 바탕으로 기획과 수익화의 연결점을 살펴봅니다.</p><a className="e-text-link" href="https://www.glowuprizz.com/academy">공식 아카데미 안내 ↗</a></div></div></Section>
      <Section theme="e-soft"><Title label="LEARNING AREAS">어떤 내용을 다루나요?</Title><div className="v5-value-grid">{[['01 / CONTENT','콘텐츠 기획','채널의 방향과 시청자가 관심을 가질 주제를 구체화하는 관점.'],['02 / GROWTH','채널 성장과 수익화','콘텐츠 운영을 지속하고 수익 모델을 탐색하는 관점.'],['03 / BRAND','브랜드와 사업 확장','콘텐츠의 영향력을 협업, 브랜드 및 사업 기회로 연결하는 관점.']].map(([l,t,d])=><article key={l}><span>{l}</span><h3>{t}</h3><p>{d}</p></article>)}</div><p className="e-small">공개된 교육 방향을 주제별로 정리한 소개입니다. 실제 강의 일정, 강사진, 수강료는 공식 안내를 확인해 주세요.</p></Section>
    </>:kind==='property'?<Section><div className="e-editorial-split"><Photo src={copy.img} alt="RIZZ PROPERTY"/><div><p className="e-label">RIZZ PROPERTY</p><h2>공간 비즈니스</h2><p className="v5-intro">공개된 부동산 개발 사업 자료를 통해 사업 영역과 참고 프로젝트를 확인할 수 있습니다. 개별 프로젝트의 세부 조건은 담당자에게 문의해 주세요.</p><a className="e-text-link" href="https://www.glowuprizz.com/property">프로젝트 자료 확인 ↗</a></div></div></Section>:<Section><Title label="FOOD & BEVERAGE">식음 브랜드와 커머스</Title><SectionIntro>식품 분야에서 진행된 크리에이터와 브랜드의 커머스 사례는 비즈니스 페이지에서 확인할 수 있습니다. 식음 자체 사업의 운영 브랜드나 매장 정보와는 구분됩니다.</SectionIntro><ActionPanel title="식품 분야 협업 사례" description="YOGO를 통한 식품 및 외식 분야의 공개 협업 결과를 살펴보세요." to="/brands#cases" label="커머스 사례 보기"/></Section>}
    <Section theme="e-soft"><ActionPanel title="사업 및 파트너십 문의" description="사업 소개와 협업 가능 여부에 대해 담당자에게 문의해 주세요." to="/connect?topic=brand" label="문의하기"/></Section>
  </>;
}
export function EditorialNotFound(){return <Section><EmptyState title="페이지를 찾을 수 없습니다." description="주소를 확인하거나 홈으로 돌아가 주세요."/></Section>}
