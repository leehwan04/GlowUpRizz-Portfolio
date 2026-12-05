// Public recruitment snapshot, checked 2026-11-26 KST.
export const recruitmentList='https://www.saramin.co.kr/zf_user/company-info/view-inner-recruit?csn=SzEvVDZNdW5XcnM2S3dvcFpEajREQT09';
export const officialRecruitment='https://www.glowuprizz.com/career-1-2-1';
export const benefitSources=[
 {label:'글로우업리즈 · 공식 채용 안내',url:officialRecruitment},
 {label:'사람인 · 콘텐츠 마케터 공고',url:'https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=55484635'},
 {label:'사람인 · 콘텐츠 PD 과거 공고',url:'https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=52741135'},
 {label:'리멤버 · 콘텐츠 PD 공고',url:'https://career.rememberapp.co.kr/job/posting/353820'}
];
export const benefits=[
 {icon:'meal',label:'DAILY',title:'일상의 에너지를 채워요',items:['점심 식사 및 야근 시 저녁 식사 지원','과자·커피·음료 스낵바','수요일 식사시간 연장']},
 {icon:'book',label:'GROWTH',title:'배우고 성장하는 환경',items:['입사 초기 업무 교육','책 구매 비용 지원 및 도서 제공','워크숍 운영']},
 {icon:'space',label:'WORKPLACE',title:'일에 집중할 수 있는 공간',items:['성수 사옥과 업무 공간','업무용 노트북 (공고 기준)','무료 사내 헬스장 및 안마의자 휴게실']},
 {icon:'time',label:'REST',title:'재충전할 수 있도록',items:['연차·반차·여름 휴가 (공고 기준)','생일 반차','출산휴가 및 육아휴직 (공고 기준)']},
 {icon:'people',label:'CULTURE',title:'자율성을 존중하는 문화',items:['수평적 소통과 닉네임 호칭','자율적인 복장과 휴가 사용','강제 회식 지양, 반려동물 동반 출근']},
 {icon:'gift',label:'REWARDS',title:'함께하는 순간을 기념해요',items:['입사 환영 키트','명절·크리스마스 및 임신·출산 선물','3년 근속 포상 및 전 직원 퇴직연금']}
];
export const recruitmentUpdated='2026-11-26';
export const jobCategories=[['all','전체'],['creative','콘텐츠·마케팅'],['business','커머스·영업'],['operations','경영지원'],['education','교육·CS']] as const;
export type Job={id:string;title:string;category:string;experience:string;deadline:string;keywords:string[];url:string;requirements?:string[];preferred?:string[];steps?:string[];hours?:string;salary?:string;employment?:string};
const verifiedLinks:Record<string,string>={"55302482":"https://m.saramin.co.kr/job-search/view?rec_idx=55302482&searchword=%EB%AC%B4%EB%B9%84%EA%B3%A0&t_category=search&t_content=connect_recruit","55497249":"https://m.saramin.co.kr/job-search/view?rec_idx=55497249&searchType=search&searchword=%ED%8E%B8%EC%A7%91&t_category=search&t_content=connect_recruit","55537031":"https://m.saramin.co.kr/job-search/view?rec_idx=55537031&searchType=search&searchword=%ED%8E%B8%EC%A7%91&t_category=search&t_content=connect_recruit","55585675":"https://m.saramin.co.kr/job-search/view?rec_idx=55585675&searchType=search&searchword=%EC%9E%90%EB%A7%89&t_category=search&t_content=connect_recruit","55585692":"https://m.saramin.co.kr/job-search/view?cn=curation&cns=list&rec_idx=55585692&referNonce=&t_category=m_curation&t_content=generic"};
const make=(id:string,title:string,category:string,experience:string,deadline:string,keywords:string[],extra:Partial<Job>={}):Job=>({id,title,category,experience,deadline,keywords,url:verifiedLinks[id]||('https://www.saramin.co.kr/zf_user/jobs/relay/view?rec_idx='+id),...extra});
export const jobs:Job[]=[
make('55406466','강의 고객상담 CS','education','경력무관','2026-11-26',['고객 상담','CS관리','SNS·마케팅'],{employment:'정규직 외'}),
make('55430909','HR팀','operations','경력무관','2026-11-28',['HRD·HRM','온보딩','면접 및 인력관리'],{employment:'정규직 외'}),
make('55484635','카피라이터·콘텐츠마케터','creative','경력무관','2026-12-04',['마케팅 기획','디지털·브랜드 마케팅','콘텐츠 마케팅'],{employment:'정규직 외'}),
make('55483778','경영전략 비서·업무지원','operations','경력무관','2026-12-04',['비서','문서 작성','사무행정'],{employment:'정규직 외'}),
make('55483693','경영전략PM','operations','경력무관','2026-12-04',['사업·전략 기획','프로젝트 관리','데이터 분석'],{employment:'정규직 외'}),
make('55497249','쇼핑 플랫폼 커머스MD','business','경력무관','2026-12-05',['이커머스','상품 운영','판매 데이터'],{employment:'정규직·계약직',salary:'면접 후 결정',hours:'09:30~18:30',requirements:['이커머스 운영에 대한 관심과 기본적인 데이터 관리 능력','브랜드 등 협업 파트너와 소통하며 프로모션 일정을 관리할 수 있는 역량'],preferred:['쇼핑몰 관리 도구 및 상품·주문 운영 경험','커머스 실무 또는 업무 자동화 경험']}),
make('55537031','브랜드 MD','business','경력무관','2026-12-10',['상품 관리','브랜드 제안','판매 분석'],{employment:'정규직·계약직',salary:'면접 후 결정',requirements:['이커머스 상품 운영, 외부 바이어 협상 경험','판매 분석과 플랫폼별 운영 정책 이해'],preferred:['크리에이터·라이브커머스 경험','PB 가격 기획, 입점 유치, 스프레드시트 활용'],steps:['서류전형','1차면접','과제 평가','2차면접','최종합격']}),
make('55585675','온라인강의 평생교육사','education','경력무관','2026-12-16',['교육 운영','일정 관리','강사·수강생 소통'],{employment:'정규직·계약직',salary:'면접 후 결정',requirements:['일정 및 교육 운영 사항 관리','강사·수강생 소통과 업무 문서화 역량'],preferred:['평생교육사 자격 또는 교육기관 운영 경험','온라인 강의 운영, 일정·정산 관리 경험']}),
make('55585692','유튜브콘텐츠 광고영업','business','경력 3년 이상','2026-12-16',['광고 영업','브랜디드 콘텐츠','광고주 제안'],{employment:'정규직·계약직',salary:'면접 후 결정',requirements:['유튜브 콘텐츠 광고 영업 경력','광고주 제안 및 디지털 콘텐츠 이해','프로젝트 일정 관리 역량'],preferred:['PPL·인플루언서 광고 영업 경험','광고주 발굴, 계약 및 후속 제안 경험'],steps:['서류전형','1차면접','2차면접','최종합격']}),
make('55302482','유튜브 콘텐츠 PD (기획 및 편집)','creative','신입·경력','2026-12-18',['영상 기획','촬영·편집','유튜브 콘텐츠'],{employment:'정규직·계약직',salary:'면접 후 결정',hours:'09:30~18:30',requirements:['Premiere Pro 영상 편집 능력','유튜브 콘텐츠 이해 및 과제 수행 가능','제작 일정 준수'],preferred:['유튜브 채널 성장 경험','콘텐츠 트렌드 활용 및 IP 수익화 경험'],steps:['서류전형','과제제출','1차면접','2차면접','최종합격']})
];
export function isJobOpen(job:Job,now=Date.now()){return now<Date.parse(job.deadline+'T23:59:00+09:00')+60000}
export function jobDeadlineLabel(job:Job){return job.deadline.replaceAll('-','.')}

// Calendar-day difference in Korea, not a rounded 24-hour duration.
function koreanDay(time:number){return Math.floor((time+9*60*60*1000)/86400000)}
export function deadlineState(expiresAt:number,now:number){
 if(!Number.isFinite(expiresAt)||expiresAt<=now)return {label:'마감',tone:'closed',remaining:'접수 종료'};
 const days=Math.max(0,koreanDay(expiresAt-1)-koreanDay(now));
 return {label:days===0?'오늘 마감':'채용 중',tone:days===0?'urgent':'open',remaining:days===0?'D-DAY':'D-'+days};
}
export function snapshotDeadlineState(job:Job,now:number){
 const state=deadlineState(Date.parse(job.deadline+'T00:00:00+09:00')+86400000,now);
 if(state.tone==='closed')return state;
 return {...state,label:state.tone==='urgent'?'오늘 마감 예정':'접수기간 중',tone:state.tone==='urgent'?'urgent':'unverified'};
}
