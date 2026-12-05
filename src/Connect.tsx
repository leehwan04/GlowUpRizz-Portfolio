import {useEffect,useState} from 'react';
import type {FormEvent} from 'react';
import {useLocation,Link} from 'react-router-dom';

const topics=[
 {id:'artist',title:'아티스트 지원',en:'CREATOR',email:'artist@glowuprizz.com',desc:'채널 성장, 매니지먼트 및 수익화에 대한 문의',prompt:'운영 채널, 활동 분야와 원하는 지원 내용을 알려주세요.',icon:'people'},
 {id:'brand',title:'브랜드 · 광고 제휴',en:'PARTNERSHIP',email:'partner@glowuprizz.com',desc:'브랜드 캠페인, 콘텐츠 제작 및 YOGO 협업',prompt:'상품 소개, 캠페인 목표, 희망 일정과 예산 범위를 알려주세요.',icon:'business'},
 {id:'investment',title:'투자 파트너십',en:'INVESTMENT',email:'contact@glowuprizz.com',desc:'투자, 전략적 제휴 및 사업 협력',prompt:'소속, 협력 목적 및 제안 내용을 알려주세요.',icon:'chart'},
 {id:'press',title:'언론 보도',en:'PRESS',email:'contact@glowuprizz.com',desc:'취재, 인터뷰 및 기업 정보 문의',prompt:'매체명, 취재 주제 및 희망 일정을 알려주세요.',icon:'press'}
];
function TopicIcon({kind}:{kind:string}){return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{kind==='people'?<><circle cx="12" cy="7" r="3"/><path d="M5 21v-3a7 7 0 0 1 14 0v3"/></>:kind==='business'?<><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v3h4v-3"/></>:kind==='chart'?<><path d="M4 3v17h17M8 15l4-5 4 2 5-7"/></>:<><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/></>}</svg>}
const empty={name:'',company:'',email:'',phone:'',message:''};
export function Connect(){
 const {search}=useLocation();const initial=topics.find(t=>t.id===new URLSearchParams(search).get('topic'))?.id||'brand';
 const [id,setId]=useState(initial);const [form,setForm]=useState(empty);const [review,setReview]=useState(false);const [status,setStatus]=useState('');
 useEffect(()=>{setId(initial);setReview(false);setStatus('')},[initial]);
 const topic=topics.find(t=>t.id===id)||topics[1];
 const update=(key:keyof typeof empty,value:string)=>{setForm(f=>({...f,[key]:value}));setReview(false);setStatus('')};
 const subject='[홈페이지 문의] '+topic.title;
 const body=['문의 유형: '+topic.title,'이름: '+form.name,'회사명: '+(form.company||'-'),'이메일: '+form.email,'연락처: '+(form.phone||'-'),'','문의 내용',form.message].join('\n');
 async function copy(value:string,label:string){try{await navigator.clipboard.writeText(value);setStatus(label+' 복사 완료')}catch{setStatus('복사할 수 없습니다. 화면의 내용을 직접 선택해 복사해 주세요.')}}
 function preview(e:FormEvent<HTMLFormElement>){e.preventDefault();if(!form.name.trim()||!form.message.trim()){setStatus('이름과 문의 내용을 입력해 주세요.');return}setReview(true);setStatus('문의 내용을 확인해 주세요. 아직 발송되지 않았습니다.')}
 return <div className="rizz-connect">
 <section className="e-container connect-hero"><p className="e-label">GLOW UP RIZZ / CONTACT</p><h1>Let's connect<span>.</span></h1><p>새로운 콘텐츠, 새로운 비즈니스.<br/>글로우업리즈와 함께할 다음 기회를 이야기해 주세요.</p></section>
 <section className="e-container connect-main" aria-label="제휴 및 문의">
 <aside className="connect-topics"><div className="connect-heading"><span>01</span><h2>문의 분야 선택</h2></div><p>문의 목적에 맞는 담당자를 선택하세요.</p>
 <div className="connect-topic-list" role="group" aria-label="문의 분야">{topics.map(t=><button type="button" key={t.id} aria-pressed={id===t.id} onClick={()=>{setId(t.id);setReview(false);setStatus('')}}><TopicIcon kind={t.icon}/><div><small>{t.en}</small><strong>{t.title}</strong><span>{t.desc}</span></div><span className="connect-check" aria-hidden="true">{id===t.id?'✓':'↗'}</span></button>)}</div>
 <div className="connect-direct"><p className="e-label">DIRECT CONTACT</p><h3>담당 이메일</h3><a href={'mailto:'+topic.email}>{topic.email}</a><button className="rizz-filter rizz-filter-outline" type="button" onClick={()=>copy(topic.email,'이메일 주소')}>주소 복사</button><p>채용 문의는 <Link to="/careers">채용 페이지 ↗</Link>에서 확인하세요.</p></div></aside>
 <div className="connect-workspace"><div className="connect-heading"><span>02</span><h2>{topic.title}</h2></div><p className="connect-instruction">{topic.prompt}</p>
 <div className="connect-notice">이 페이지는 이메일 작성 도구입니다. 문의가 서버에 접수되지 않으며, 이메일 앱에서 직접 발송해야 합니다.</div>
 <form className="connect-form" onSubmit={preview}><div className="connect-field-grid"><label>이름 <b>*</b><input autoComplete="name" required maxLength={80} value={form.name} onChange={e=>update('name',e.target.value)} placeholder="성함"/></label><label>회사명 / 채널명<input autoComplete="organization" maxLength={100} value={form.company} onChange={e=>update('company',e.target.value)} placeholder="소속 또는 채널명"/></label><label>이메일 <b>*</b><input type="email" autoComplete="email" required maxLength={120} value={form.email} onChange={e=>update('email',e.target.value)} placeholder="example@email.com"/></label><label>연락처<input type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={e=>update('phone',e.target.value)} placeholder="선택 입력"/></label></div><label>문의 내용 <b>*</b><textarea required rows={7} maxLength={1500} value={form.message} onChange={e=>update('message',e.target.value)} placeholder={topic.prompt}/><small className="connect-counter">{form.message.length} / 1,500</small></label><p className="connect-privacy">필요한 연락 정보만 입력해 주세요. 민감한 개인정보, 계좌 정보 등은 포함하지 마세요.</p><button className="e-button connect-submit" type="submit">문의 내용 확인 <span aria-hidden="true">→</span></button></form>
 {review&&<section className="connect-review" aria-label="이메일 미리보기"><p className="e-label">03 / REVIEW</p><h3>발송 전 확인</h3><dl><dt>받는 사람</dt><dd>{topic.email}</dd><dt>제목</dt><dd>{subject}</dd></dl><pre>{body}</pre><div className="connect-review-actions"><a className="e-button" href={'mailto:'+topic.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)} onClick={()=>setStatus('이메일 앱에서 내용을 확인하고 발송해 주세요. 아직 접수되지 않았습니다.')}>이메일 앱 열기 ↗</a><button className="rizz-recovery" type="button" onClick={()=>copy(subject+'\n\n'+body,'문의 내용')}>내용 복사</button><button className="rizz-recovery" type="button" onClick={()=>{setReview(false);setStatus('')}}>수정</button></div></section>}
 <p className="connect-status" role="status">{status}</p></div></section>
 <section className="e-container connect-faq"><h2>문의하기 전 확인해 주세요.</h2><div className="v5-faq">{[['브랜드 협업 문의에는 어떤 정보를 포함하나요?','브랜드와 상품 소개, 희망 고객층, 캠페인 목표와 일정을 함께 작성하면 문의 목적을 명확히 전달할 수 있습니다.'],['아티스트 지원 문의는 어떻게 하나요?','운영하는 채널 주소와 콘텐츠 분야, 관심 있는 지원을 적어 담당 이메일로 문의해 주세요.'],['문의가 접수되었는지 어떻게 확인하나요?','이 화면에서 이메일을 작성한 것만으로는 접수되지 않습니다. 사용하는 이메일 앱에서 발송 내역을 확인해 주세요.']].map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div><div className="connect-office"><div><p className="e-label">OUR OFFICE</p><h3>글로우업리즈 주식회사</h3><p>서울시 성동구 연무장19길 6</p></div><a className="rizz-recovery" href="https://map.kakao.com/link/search/서울%20성동구%20연무장19길%206">오시는 길 ↗</a></div></section></div>;
}
