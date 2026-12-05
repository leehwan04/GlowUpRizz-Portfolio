import {Link} from 'react-router-dom';
import {Benefits,JobBoard} from './RecruitmentExperience';
const principles=[
 ['01','좋은 질문에서 시작합니다.','시청자와 고객, 함께 일하는 사람의 관점에서 문제를 발견합니다.'],
 ['02','아이디어를 결과로 연결합니다.','기획에서 실행까지, 결과를 바탕으로 다음 시도를 발전시킵니다.'],
 ['03','서로의 가능성을 확장합니다.','다른 전문성을 가진 사람과 협업하며 새로운 연결점을 찾아갑니다.']
];
export function Careers(){
 return <div className="career-page">
   <section className="e-container career-hero">
    <div className="career-hero-copy"><p className="career-eyebrow">GLOW UP RIZZ / CAREERS</p><h1>Make it<br/>matter<span>.</span></h1><p className="career-hero-lead">콘텐츠를 넘어, 새로운 가치를 만드는 일.</p><p>사람의 매력을 발견하고 비즈니스의 가능성을 연결하는 일.<br className="career-desktop-break"/> 당신의 경험이 다음 이야기의 출발점이 됩니다.</p><div className="career-hero-actions"><a className="e-button" href="#career-jobs">채용 공고 보기 ↓</a><a className="career-inline" href="#career-benefits">복리후생 알아보기 ↓</a></div></div>
    <div className="career-art" aria-hidden="true"><div className="career-art-top"><span>THE NEXT<br/>POSSIBILITY.</span><span>RIZZ / 01</span></div><div className="career-orbit"><div/><div/><div/><strong>CREATE<br/>CONNECT<br/>GROW<span>.</span></strong></div><div className="career-art-bottom"><span>CREATOR CULTURE<br/>&amp; BUSINESS</span><img src="/assets/logo-light.png" alt=""/></div></div>
   </section>
   <nav className="e-container career-nav" aria-label="채용 페이지 탐색"><a href="#career-jobs">채용 공고</a><a href="#career-benefits">복리후생</a><a href="#career-direction">일의 방향</a><a href="#career-faq">FAQ</a></nav>
   <JobBoard/><Benefits/>
   <section id="career-direction" className="career-section e-container"><div className="career-section-head"><p className="career-eyebrow">OUR DIRECTION</p><h2>우리가 함께 만들고 싶은 일.</h2><p>콘텐츠를 중심으로 사람과 비즈니스를 연결합니다.</p></div><div className="career-principles">{principles.map(([n,title,desc])=><article key={n}><span>{n} /</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
   <section id="career-faq" className="career-section e-container"><div className="career-section-head"><p className="career-eyebrow">QUESTIONS</p><h2>자주 묻는 질문</h2></div><div className="v5-faq">{[['어디에서 지원할 수 있나요?','채용 공고 상세 화면의 사람인으로 지원하기 버튼을 눌러 입사지원해 주세요.'],['신입도 지원할 수 있나요?','각 공고에 표시된 경력과 자격 요건을 확인해 주세요. 경력무관 또는 신입·경력 공고도 있습니다.'],['포트폴리오가 필요한가요?','공고마다 제출 서류가 다릅니다. 사람인 공고에서 필요한 서류를 확인해 주세요.'],['채용 관련 문의는 어디로 하나요?','채용 관련 문의는 recruit@glowuprizz.com으로 보내주세요.']].map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
   <section className="e-container career-end"><div><p className="career-eyebrow">YOUR NEXT STORY</p><h2>다음 가능성을<br/>함께 만들어가요.</h2></div><div><a className="e-button e-white" href="#career-jobs">채용 공고 보기 ↑</a><Link className="career-end-link" to="/company">글로우업리즈 알아보기 ↗</Link></div></section>
 </div>;
}
