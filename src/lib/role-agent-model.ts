type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "ugc-engine",
    "name": [
      "UGC & creator engine loop",
      "UGC·크리에이터 엔진 루프"
    ],
    "steps": [
      "Scout TikTok, Reels and Shorts creators in the AI-tool niche, send the UGC brief with offer and trial access, collect posts, verify installs, pay out and boost the winners.",
      "AI 도구 니치의 TikTok·Reels·Shorts 크리에이터를 발굴해 UGC 브리프와 제안·체험 계정을 보내고, 게시물을 모아 설치를 확인한 뒤 정산하고 승자를 증폭합니다."
    ],
    "measurement": [
      "Creator posts published, installs per creator, cost per install and payout ratio",
      "크리에이터 게시물 수, 크리에이터당 설치 수, 설치당 비용, 지급 비율"
    ],
    "channels": [
      "tiktok",
      "instagram",
      "youtube"
    ]
  },
  {
    "id": "seo-ai-search",
    "name": [
      "SEO & AI-search engine loop",
      "SEO·AI 검색 엔진 루프"
    ],
    "steps": [
      "Turn the keyword map into programmatic pages and articles, distribute each piece, then ask ChatGPT and Claude the target queries to confirm NinjaChat is cited where it matters.",
      "키워드 지도를 프로그래매틱 페이지와 글로 바꿔 발행·배포하고, ChatGPT·Claude에 핵심 쿼리를 질문해 NinjaChat이 인용되는지 확인합니다."
    ],
    "measurement": [
      "Indexed programmatic pages, organic clicks, share of AI answers citing NinjaChat",
      "색인된 프로그래매틱 페이지 수, 자연 검색 클릭, NinjaChat 인용 AI 답변 비율"
    ],
    "channels": [
      "searchconsole",
      "docs",
      "chatgpt"
    ]
  },
  {
    "id": "experiment-loop",
    "name": [
      "Weekly experiment review loop",
      "주간 실험 리뷰 루프"
    ],
    "steps": [
      "Read PostHog results every week, decide kill or scale for each test against its pre-set KPI and guardrail, and write the next experiment into the backlog.",
      "매주 PostHog 결과를 읽고 사전 KPI·가드레일 기준으로 테스트마다 유지·확대 또는 중단을 결정하며 다음 실험을 백로그에 적습니다."
    ],
    "measurement": [
      "Tests launched per month, win rate, lift on the primary KPI",
      "월 실험 수, 승률, 주 KPI 개선폭"
    ],
    "channels": [
      "analytics",
      "slack",
      "product"
    ]
  },
  {
    "id": "aso-copy",
    "name": [
      "App Store & copy test loop",
      "앱스토어·카피 테스트 루프"
    ],
    "steps": [
      "Rotate App Store title, subtitle and screenshots and landing copy one variable at a time, ship the change, and keep only versions that lift installs or signup conversion.",
      "앱스토어 제목·부제·스크린샷과 랜딩 카피를 한 번에 한 변수씩 바꿔 출시하고, 설치·가입 전환을 올린 버전만 남깁니다."
    ],
    "measurement": [
      "App Store impression-to-install rate and landing signup conversion rate",
      "앱스토어 노출 대비 설치율과 랜딩 가입 전환율"
    ],
    "channels": [
      "appstore",
      "analytics",
      "product"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "baseline-audit": "experiment-loop",
  "tracking-plan": "experiment-loop",
  "ugc-brief": "ugc-engine",
  "creator-scout-pipeline": "ugc-engine",
  "creator-outreach": "ugc-engine",
  "creator-payout-pipeline": "ugc-engine",
  "ugc-posting-cadence": "ugc-engine",
  "paid-amplify-winners": "ugc-engine",
  "seo-keyword-map": "seo-ai-search",
  "programmatic-pages": "seo-ai-search",
  "content-engine": "seo-ai-search",
  "ai-answer-audit": "seo-ai-search",
  "content-distribution": "seo-ai-search",
  "aso-optimization": "aso-copy",
  "copy-tests": "aso-copy",
  "weekly-growth-review": "experiment-loop",
  "referral-loop": "experiment-loop",
  "onboarding-experiment": "experiment-loop"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
