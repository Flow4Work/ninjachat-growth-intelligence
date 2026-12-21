export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation & instrumentation",
    "기초 세팅 및 계측"
  ],
  [
    "UGC & creator engine",
    "UGC·크리에이터 엔진"
  ],
  [
    "SEO & AI-search engine",
    "SEO·AI 검색 엔진"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Walk through the NinjaChat app",
    "ko": "NinjaChat 앱 훑어보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Create web and iOS accounts and note models and plans.",
      "Capture signup, paywall and upgrade paths as the first notes for the funnel map."
    ],
    "stepsKo": [
      "웹·iOS 계정을 만들고 모델과 요금제를 확인한다.",
      "가입·페이월·업그레이드 경로를 퍼널 맵의 첫 메모로 남긴다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "baseline-audit",
    "phase": 0,
    "start": 1,
    "end": 6,
    "kind": "analytics",
    "en": "Baseline the funnel by channel",
    "ko": "채널별 퍼널 기준선 잡기",
    "channels": [
      "analytics",
      "searchconsole"
    ],
    "steps": [
      "Pull 90 days of visits, signups, installs and upgrades.",
      "Write one baseline table that every later experiment is measured against."
    ],
    "stepsKo": [
      "90일간 방문·가입·설치·업그레이드를 채널별로 뽑는다.",
      "이후 모든 실험의 기준이 되는 기준선 표를 하나로 정리한다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "ugc-brief",
    "phase": 1,
    "start": 6,
    "end": 14,
    "kind": "documentation",
    "en": "Write the UGC campaign brief",
    "ko": "UGC 캠페인 브리프 작성",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Draft 3-5 hook angles and a one-page do and don't list.",
      "Check every claim against the live pricing and model list before sending."
    ],
    "stepsKo": [
      "훅 앵글 3~5개와 한 장 짜리 가이드를 작성한다.",
      "발송 전에 모든 문구를 실제 요금제·모델 목록과 대조한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "tracking-plan",
    "phase": 0,
    "start": 3,
    "end": 10,
    "kind": "planning",
    "en": "Define the PostHog event plan",
    "ko": "PostHog 이벤트 계획 정의",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Name each funnel event with trigger and properties.",
      "QA that events fire end to end before any test launches."
    ],
    "stepsKo": [
      "퍼널 이벤트마다 트리거와 속성을 정한다.",
      "실험 시작 전에 이벤트가 끝까지 찍히는지 QA한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "creator-scout-pipeline",
    "phase": 1,
    "start": 10,
    "end": 22,
    "kind": "partner",
    "en": "Shortlist 100 AI-niche creators",
    "ko": "AI 계열 크리에이터 100명 숏리스트",
    "channels": [
      "tiktok",
      "instagram",
      "youtube"
    ],
    "steps": [
      "Score TikTok, Reels and Shorts creators who post AI tips.",
      "Score each on audience fit, posting cadence and past install-driving posts."
    ],
    "stepsKo": [
      "AI 앱 콘텐츠를 올리는 크리에이터에 적합도 점수를 매긴다.",
      "오디언스 적합도, 게시 빈도, 과거 설치 유도 실적으로 점수를 매긴다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ugc-brief"
    ]
  },
  {
    "id": "seo-keyword-map",
    "phase": 2,
    "start": 6,
    "end": 15,
    "kind": "research",
    "en": "Map the SEO keyword universe",
    "ko": "SEO 키워드 지도 그리기",
    "channels": [
      "searchconsole",
      "analytics"
    ],
    "steps": [
      "Collect model and use-case queries with rank and page.",
      "Tag each query with intent, current rank and the page that should own it."
    ],
    "stepsKo": [
      "모델·사용 사례 쿼리를 순위·담당 페이지와 함께 모은다.",
      "쿼리마다 의도, 현재 순위, 담당해야 할 페이지를 태깅한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-audit"
    ]
  },
  {
    "id": "creator-outreach",
    "phase": 1,
    "start": 12,
    "end": 26,
    "kind": "seeding",
    "en": "Launch creator outreach wave 1",
    "ko": "크리에이터 1차 아웃리치",
    "channels": [
      "gmail",
      "instagram"
    ],
    "steps": [
      "Send the brief and offer to the top 30 creators.",
      "Log replies, negotiated terms and confirmed post dates in one tracker."
    ],
    "stepsKo": [
      "상위 30명에게 브리프와 제안을 보낸다.",
      "응답·협의 조건·확정 게시일을 하나의 시트에 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-scout-pipeline",
      "ugc-brief"
    ]
  },
  {
    "id": "aso-optimization",
    "phase": 2,
    "start": 12,
    "end": 34,
    "kind": "conversion",
    "en": "Optimize the App Store listing",
    "ko": "앱스토어 리스팅 최적화",
    "channels": [
      "appstore",
      "analytics"
    ],
    "steps": [
      "Rewrite title, subtitle and keyword field.",
      "Redesign the first screenshots around the model lineup and price advantage."
    ],
    "stepsKo": [
      "제목·부제·키워드 필드를 다시 쓴다.",
      "모델 라인업과 가격 강점이 첫 화면에 보이도록 스크린샷을 다시 만든다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-audit"
    ]
  },
  {
    "id": "ugc-posting-cadence",
    "phase": 1,
    "start": 15,
    "end": 84,
    "kind": "video",
    "en": "Run the weekly UGC posting cadence",
    "ko": "주간 UGC 게시 운영",
    "channels": [
      "tiktok",
      "instagram",
      "youtube"
    ],
    "steps": [
      "Publish the agreed creator and owned posts each week.",
      "Tag every post by hook, format and creator so insights roll up weekly."
    ],
    "stepsKo": [
      "매주 합의한 크리에이터·자체 게시물을 올린다.",
      "훅·포맷·크리에이터별로 태그해 주간 인사이트로 집계한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ugc-brief"
    ],
    "repeatEvery": 7
  },
  {
    "id": "programmatic-pages",
    "phase": 2,
    "start": 18,
    "end": 55,
    "kind": "building",
    "en": "Ship programmatic SEO pages",
    "ko": "프로그래매틱 SEO 페이지 출시",
    "channels": [
      "docs",
      "searchconsole"
    ],
    "steps": [
      "Build one template for model and use-case pages.",
      "Generate the first batch from the keyword map and watch indexing in Search Console."
    ],
    "stepsKo": [
      "모델별·사용 사례별 페이지 템플릿을 만든다.",
      "키워드 지도에서 첫 배치를 생성하고 Search Console 색인을 본다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seo-keyword-map"
    ]
  },
  {
    "id": "creator-payout-pipeline",
    "phase": 1,
    "start": 20,
    "end": 36,
    "kind": "partner",
    "en": "Stand up the creator payout pipeline",
    "ko": "크리에이터 정산 파이프라인 구축",
    "channels": [
      "gmail",
      "slack",
      "docs"
    ],
    "steps": [
      "Draft the agreement covering rights and payment triggers.",
      "Set payout timing and track every post-to-payment step in one log."
    ],
    "stepsKo": [
      "사용권·지급 조건을 담은 계약서를 만든다.",
      "지급 시점을 정하고 게시부터 지급까지 단계를 하나의 장부로 관리한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-outreach"
    ]
  },
  {
    "id": "ai-answer-audit",
    "phase": 2,
    "start": 24,
    "end": 80,
    "kind": "monitoring",
    "en": "Track AI-search visibility",
    "ko": "AI 검색 노출 추적",
    "channels": [
      "chatgpt",
      "claude",
      "analytics"
    ],
    "steps": [
      "Ask ChatGPT and Claude the key queries and log citations.",
      "Log which competitor is cited instead whenever NinjaChat is missing."
    ],
    "stepsKo": [
      "ChatGPT·Claude에 핵심 쿼리를 물어 인용 여부를 기록한다.",
      "NinjaChat이 빠진 답변에는 대신 인용된 경쟁사를 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seo-keyword-map"
    ],
    "repeatEvery": 14
  },
  {
    "id": "content-engine",
    "phase": 2,
    "start": 22,
    "end": 60,
    "kind": "growth",
    "en": "Launch the comparison content engine",
    "ko": "비교 콘텐츠 엔진 가동",
    "channels": [
      "docs",
      "searchconsole"
    ],
    "steps": [
      "Publish NinjaChat vs Poe and best-model articles weekly.",
      "Review Search Console performance monthly and rewrite what does not rank."
    ],
    "stepsKo": [
      "NinjaChat vs Poe, 최적 모델 비교 글을 매주 발행한다.",
      "매월 Search Console 성과를 보고 순위가 안 붙는 글은 다시 쓴다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seo-keyword-map",
      "tracking-plan"
    ]
  },
  {
    "id": "copy-tests",
    "phase": 3,
    "start": 25,
    "end": 62,
    "kind": "testing",
    "en": "Run copy tests on hooks and headlines",
    "ko": "훅·헤드라인 카피 테스트",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Test one challenger against the control at 50/50 traffic.",
      "Call the winner only after 14 days and a pre-set sample size."
    ],
    "stepsKo": [
      "대조본과 도전본을 50/50 트래픽으로 비교한다.",
      "14일과 사전 표본 수를 채운 뒤에만 승자를 확정한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "aso-optimization",
      "ugc-brief"
    ],
    "repeatEvery": 14
  },
  {
    "id": "weekly-growth-review",
    "phase": 3,
    "start": 7,
    "end": 84,
    "kind": "analytics",
    "en": "Hold the weekly experiment review",
    "ko": "주간 실험 리뷰",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Read results and record kill or scale for each test.",
      "Pick the next experiment by expected impact on installs and paid conversion."
    ],
    "stepsKo": [
      "결과를 읽고 테스트마다 중단·확대를 기록한다.",
      "설치·유료 전환 기대효과 순으로 다음 실험을 고른다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-audit"
    ],
    "repeatEvery": 7
  },
  {
    "id": "referral-loop",
    "phase": 3,
    "start": 35,
    "end": 70,
    "kind": "experiment",
    "en": "Ship the invite-a-friend referral loop",
    "ko": "친구 초대 추천 루프 출시",
    "channels": [
      "product",
      "github",
      "analytics"
    ],
    "steps": [
      "Define reward, placement and abuse guards with product.",
      "Launch 50/50 against the plain upgrade screen and watch invite and signup lift."
    ],
    "stepsKo": [
      "보상·노출 위치·어뷰징 방지를 제품팀과 정한다.",
      "기존 업그레이드 화면과 50/50로 출시해 초대·가입 상승을 본다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "tracking-plan",
      "programmatic-pages"
    ]
  },
  {
    "id": "paid-amplify-winners",
    "phase": 1,
    "start": 30,
    "end": 78,
    "kind": "campaign",
    "en": "Put paid spend behind winning UGC",
    "ko": "승자 UGC에 유료 증폭",
    "channels": [
      "tiktok",
      "meta",
      "analytics"
    ],
    "steps": [
      "Shortlist posts beating median views and installs.",
      "Boost only those and cut any ad set above target cost per install."
    ],
    "stepsKo": [
      "조회·설치 중위값을 넘은 게시물만 고른다.",
      "후보만 증폭하고 설치당 비용 목표를 넘는 광고 세트는 즉시 끈다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ugc-posting-cadence",
      "creator-outreach"
    ],
    "repeatEvery": 14
  },
  {
    "id": "onboarding-experiment",
    "phase": 3,
    "start": 40,
    "end": 72,
    "kind": "experiment",
    "en": "Test a model-picker first-run flow",
    "ko": "모델 선택 첫 화면 실험",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Design the first run with product and engineering.",
      "Randomize new signups 50/50 and measure first-chat and trial-to-paid rate."
    ],
    "stepsKo": [
      "제품·엔지니어링과 첫 실행 화면을 설계한다.",
      "신규 가입자를 50/50으로 나눠 첫 대화·유료 전환율을 측정한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "tracking-plan",
      "aso-optimization"
    ]
  },
  {
    "id": "content-distribution",
    "phase": 2,
    "start": 28,
    "end": 60,
    "kind": "seeding",
    "en": "Distribute content beyond the blog",
    "ko": "블로그 밖 콘텐츠 배포",
    "channels": [
      "reddit",
      "x"
    ],
    "steps": [
      "Turn each article into a Reddit answer and an X thread.",
      "Track referral sessions per piece and drop channels that send no clicks."
    ],
    "stepsKo": [
      "각 글을 Reddit 답변과 X 스레드로 재가공한다.",
      "글별 추천 세션을 추적해 클릭이 없는 채널은 접는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seo-keyword-map",
      "ugc-brief"
    ],
    "repeatEvery": 14
  }
];

const roadmapVersion = "20261221-ninjachat-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'ninjachat-growth-strategy-v1';
    const revisionKey = 'ninjachat-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Sign up on web and iOS, walk every surface (chat, image, video, models, pricing, affiliate) and note the funnel steps a new user sees.",
    "briefKo": "웹과 iOS에 가입해 채팅·이미지·영상·모델·요금제·제휴 등 모든 화면을 둘러보고 신규 사용자가 겪는 퍼널 단계를 기록한다.",
    "kpi": "Product map and funnel notes ready on day 1",
    "kpiKo": "1일차에 제품 맵과 퍼널 메모 완성",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "baseline-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pull 90 days of visits, signups, installs, first chats and paid conversions by channel and record the pre-hire baseline for every later test.",
    "briefKo": "최근 90일 방문·가입·설치·첫 대화·유료 전환을 채널별로 뽑아 이후 모든 실험이 비교할 기준선을 기록한다.",
    "kpi": "Baseline table with visits, installs, activation and paid conversion by channel",
    "kpiKo": "채널별 방문·설치·활성화·유료 전환이 담긴 기준선 표",
    "gate": "Baseline table signed off before any experiment launches.",
    "gateKo": "실험 시작 전 기준선 표 승인.",
    "url": "/"
  },
  "ugc-brief": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write one UGC brief with 3-5 hook angles, TikTok/Reels/Shorts formats, the '50+ models in one app' message and banned claims so every creator starts from the same playbook.",
    "briefKo": "훅 앵글 3~5개, TikTok·Reels·Shorts 포맷, '한 앱에서 50+ 모델' 메시지, 금지 표현을 담은 UGC 브리프를 한 장으로 써 모든 크리에이터가 같은 기준에서 시작하게 한다.",
    "kpi": "Brief shipped and handed to the first creator cohort",
    "kpiKo": "브리프 완성 및 첫 크리에이터 그룹에 전달",
    "gate": "Brief reviewed by product so claims match current pricing and model list.",
    "gateKo": "문구가 현재 요금제·모델 목록과 일치하도록 제품팀 검토.",
    "url": "/creator-scout"
  },
  "tracking-plan": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the PostHog event schema for landing view → signup → install → first chat → paywall → subscription → referral, with a named owner and QA check.",
    "briefKo": "랜딩 조회 → 가입 → 설치 → 첫 대화 → 페이월 → 구독 → 추천까지 PostHog 이벤트 스키마와 담당자·QA 절차를 정의한다.",
    "kpi": "Event plan documented and events verified firing in PostHog",
    "kpiKo": "이벤트 계획 문서화 및 PostHog 발생 검증",
    "gate": "Events from landing to subscription verified in PostHog before week-3 tests.",
    "gateKo": "3주차 실험 전까지 랜딩~구독 이벤트 PostHog 수집 확인.",
    "url": "/"
  },
  "creator-scout-pipeline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Scan TikTok, Reels and Shorts for AI-tool creators, score them on audience fit, posting cadence and install-driving history, and load 100 into the creator scout pipeline.",
    "briefKo": "TikTok·Reels·Shorts에서 AI 도구 크리에이터를 찾아 오디언스 적합도·게시 빈도·설치 유도 이력으로 점수를 매기고 100명을 크리에이터 파이프라인에 등록한다.",
    "kpi": "100 scored creators in the pipeline, top 30 contacted first",
    "kpiKo": "점수화된 크리에이터 100명 확보, 상위 30명 우선 컨택",
    "gate": "Top-30 list approved and outreach templates ready.",
    "gateKo": "상위 30명 리스트 승인 및 아웃리치 템플릿 준비.",
    "url": "/creator-scout"
  },
  "seo-keyword-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build the keyword map for 'X model in one app', model-vs-model and use-case queries, with current rank and the page that should own each query.",
    "briefKo": "'한 앱에서 쓰는 X 모델', 모델 비교, 사용 사례 쿼리의 키워드 지도를 현재 순위와 담당 페이지까지 포함해 작성한다.",
    "kpi": "Mapped queries with intent, current rank and target page",
    "kpiKo": "의도·현재 순위·담당 페이지가 태깅된 쿼리 목록",
    "gate": "Keyword map reviewed against Search Console data.",
    "gateKo": "Search Console 데이터와 대조 검토 완료.",
    "url": "/market-research/search"
  },
  "creator-outreach": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Send personalized outreach with the UGC brief, a clear offer and trial access, and track replies, negotiated terms and posts from outreach to payout.",
    "briefKo": "UGC 브리프와 명확한 제안, 체험 계정을 담아 개인화 아웃리치를 보내고 응답·협의 조건·게시물을 아웃리치부터 지급까지 추적한다.",
    "kpi": "Replies, signed creators and live posts per 100 outreaches",
    "kpiKo": "아웃리치 100건당 응답·계약·게시 수",
    "gate": "First 10 creators signed with confirmed posting dates.",
    "gateKo": "첫 크리에이터 10명 계약 및 게시일 확정.",
    "url": "/creator-scout"
  },
  "aso-optimization": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Rewrite the App Store title, subtitle, keyword field and screenshots around the one-app message and keep testing new creative each cycle.",
    "briefKo": "앱스토어 제목·부제·키워드·스크린샷을 '한 앱에 모든 모델' 메시지로 다시 쓰고 주기마다 새 크리에이티브를 시험한다.",
    "kpi": "App Store impression-to-install rate",
    "kpiKo": "앱스토어 노출 대비 설치율",
    "gate": "New listing live and first 2 weeks of store data collected.",
    "gateKo": "새 리스팅 게시 후 2주치 스토어 데이터 확보.",
    "url": "/market-research/channels"
  },
  "ugc-posting-cadence": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run a weekly cadence of creator posts and owned edits across TikTok, Reels and Shorts so UGC volume compounds instead of arriving in spikes.",
    "briefKo": "크리에이터 게시물과 자체 편집본을 TikTok·Reels·Shorts에 매주 올려 UGC 볼륨이 일시적으로 몰리지 않고 쌓이게 한다.",
    "kpi": "Posts published per week and views per post",
    "kpiKo": "주간 게시물 수와 게시물당 조회수",
    "gate": "Cadence running for 2 consecutive weeks at agreed volume.",
    "gateKo": "합의된 물량으로 2주 연속 케이던스 유지.",
    "url": "/creator-scout"
  },
  "programmatic-pages": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Ship one template that generates per-model and per-use-case pages ('GPT-5 in one app', 'best AI for image generation') from the keyword map.",
    "briefKo": "키워드 지도에서 모델별·사용사례별 페이지('한 앱에서 쓰는 GPT-5', '이미지 생성 최적 AI')를 생성하는 템플릿 하나를 출시한다.",
    "kpi": "Pages indexed and organic clicks per page",
    "kpiKo": "색인된 페이지 수와 페이지당 자연 검색 클릭",
    "gate": "First 20 pages indexed with no thin-content flags.",
    "gateKo": "첫 20개 페이지 색인 및 저품질 콘텐츠 플래그 없음.",
    "url": "/market-research/opportunities"
  },
  "creator-payout-pipeline": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Formalize contract, usage rights, flat-fee vs bonus terms and a payment log so creators move from outreach to payout without manual chasing.",
    "briefKo": "계약서·사용권·고정비 대 보너스 조건·지급 장부를 정리해 아웃리치부터 지급까지 수작업 추적 없이 흐르게 한다.",
    "kpi": "Days from live post to payout and payout disputes",
    "kpiKo": "게시 후 지급까지 걸린 일수와 정산 분쟁 수",
    "gate": "First payout cycle completed inside the agreed SLA.",
    "gateKo": "첫 정산 주기가 합의한 기한 안에 완료.",
    "url": "/creator-scout"
  },
  "ai-answer-audit": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every two weeks ask ChatGPT, Claude and other AI search the target queries and log whether NinjaChat is cited, so AI-search visibility becomes a tracked metric.",
    "briefKo": "격주로 ChatGPT·Claude 등 AI 검색에 핵심 쿼리를 질문해 NinjaChat 인용 여부를 기록하고 AI 검색 노출을 추적 지표로 만든다.",
    "kpi": "Share of sampled AI answers citing NinjaChat",
    "kpiKo": "표본 AI 답변 중 NinjaChat을 인용한 비율",
    "gate": "First biweekly sample logged with a repeatable prompt set.",
    "gateKo": "고정 질문 세트로 첫 격주 표본 기록 완료.",
    "url": "/market-research/search"
  },
  "content-engine": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Publish comparison and use-case articles from one calendar, each linking to the matching programmatic page, so SEO covers the whole funnel not one key phrase.",
    "briefKo": "비교·사용사례 글을 하나의 캘린더로 발행하고 각 글을 맞는 프로그래매틱 페이지에 연결해 SEO가 한 키워드가 아닌 퍼널 전체를 덮게 한다.",
    "kpi": "Articles published per month and organic sessions to article pages",
    "kpiKo": "월 발행 글 수와 글 페이지 자연 검색 세션",
    "gate": "First 4 articles live and linked to programmatic pages.",
    "gateKo": "첫 글 4개 발행 및 프로그래매틱 페이지 연결 완료.",
    "url": "/market-research/opportunities"
  },
  "copy-tests": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test headlines, App Store screenshots and creator hook copy one variable at a time and keep only versions that lift install or signup conversion.",
    "briefKo": "헤드라인·앱스토어 스크린샷·크리에이터 훅 카피를 한 번에 한 변수씩 시험하고 설치·가입 전환을 올린 버전만 남긴다.",
    "kpi": "Winning variants and lift on install or signup conversion",
    "kpiKo": "승리 버전 수와 설치·가입 전환 상승폭",
    "gate": "Each test runs at least 14 days before a call.",
    "gateKo": "각 테스트는 최소 14일 후 판정.",
    "url": "/market-research/opportunities"
  },
  "weekly-growth-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Hold a weekly review where every live test gets a kill or scale decision against its pre-set KPI and guardrail, and the next experiment is queued.",
    "briefKo": "매주 리뷰에서 진행 중인 모든 테스트에 사전 KPI·가드레일 기준으로 유지·확대 또는 중단을 결정하고 다음 실험을 예약한다.",
    "kpi": "Tests reviewed on time and kill/scale decisions logged",
    "kpiKo": "제때 리뷰된 테스트 수와 유지·중단 결정 기록",
    "gate": "Weekly review notes shared with the team and decisions recorded.",
    "gateKo": "주간 리뷰 노트 공유 및 결정 사항 기록.",
    "url": "/"
  },
  "referral-loop": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Ship a referral loop with product and engineering: invite-a-friend grants bonus usage to both sides, tested against the plain upgrade flow.",
    "briefKo": "제품·엔지니어링과 추천 루프를 출시한다. 친구 초대 시 양쪽에 추가 사용량을 주고 기존 업그레이드 흐름과 비교 테스트한다.",
    "kpi": "Invite-to-signup conversion and referrals per 100 active users",
    "kpiKo": "초대 대비 가입 전환율과 활성 사용자 100명당 추천 수",
    "gate": "Feature live behind an experiment flag with guardrail metrics tracked.",
    "gateKo": "실험 플래그 뒤 출시 및 가드레일 지표 추적.",
    "url": "/market-research/opportunities"
  },
  "paid-amplify-winners": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Put paid spend behind UGC posts that already win organically, scaling winners across TikTok and Meta and cutting losers fast.",
    "briefKo": "자연 유입에서 이미 이기는 UGC 게시물에만 유료 예산을 붙여 TikTok·Meta에서 확대하고 지는 것은 빠르게 끊는다.",
    "kpi": "Paid cost per install on boosted UGC",
    "kpiKo": "증폭 UGC의 유료 설치당 비용",
    "gate": "At least 3 organic winners selected before paid spend starts.",
    "gateKo": "유료 집행 전 자연 승자 3개 이상 선정.",
    "url": "/market-research/channels"
  },
  "onboarding-experiment": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test a model-picker first-run experience against the current default chat to lift first-chat and subscription activation.",
    "briefKo": "모델 선택기 우선 첫 화면을 기존 기본 채팅 화면과 비교해 첫 대화와 구독 활성화를 올린다.",
    "kpi": "First-chat rate and trial-to-paid conversion",
    "kpiKo": "첫 대화율과 체험 대비 유료 전환율",
    "gate": "Experiment runs for a fixed period with pre-set sample size.",
    "gateKo": "사전 표본 수를 정해 정해진 기간 동안 실험.",
    "url": "/market-research/competitors"
  },
  "content-distribution": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Repurpose every article and creator post into Reddit answers, X threads and community replies that link back to the programmatic pages.",
    "briefKo": "모든 글과 크리에이터 게시물을 Reddit 답변·X 스레드·커뮤니티 댓글로 재가공해 프로그래매틱 페이지로 연결한다.",
    "kpi": "Referral sessions from Reddit and X per piece",
    "kpiKo": "게시물당 Reddit·X 추천 세션",
    "gate": "Distribution checklist applied to every published piece.",
    "gateKo": "발행 글마다 배포 체크리스트 적용.",
    "url": "/market-research/channels"
  }
};
