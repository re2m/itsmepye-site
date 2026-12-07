// Single source for Things / Notes items, used by the home page and the listing pages.
// Newest first. `summary` is the one-line teaser shown in "최근 업데이트" on the home page.
export interface Entry {
	title: string;
	href: string;
	image: string;
	imageAlt?: string;
	summary: string;
	label: string;
	/** First published / last meaningfully updated (YYYY-MM-DD), shown on the note or Thing intro page. */
	published?: string;
	updated?: string;
}

export const categories = {
	things: {
		title: "Things",
		tagline: ["작은 불편을 발견하고", "해결하는 실험실"],
		blurb: "직접 만든 서비스와 도구",
		href: "/things",
		image: "/images/thumbs/goal.svg",
	},
	notes: {
		title: "Notes",
		tagline: ["누구나 호기심을", "쓸모있는 것으로 만들 수 있는 도구"],
		blurb: "직접 해보고 정리한 가이드",
		href: "/notes",
		image: "/images/thumbs/diary.svg",
	},
} as const;

export const things: Entry[] = [
	{ title: "1분 안에 수제 송편 만들기", href: "/things/ricecake/intro", published: "2026-11-23", updated: "2026-12-03", image: "/images/thumbs/ricecake.svg", label: "서비스", summary: "재료와 모양을 골라 나만의 송편을 빚고, 직접 만든 송편과 함께 마음을 전해보세요." },
	{ title: "나만의 목표 시스템 만들기", href: "/things/goal/intro", published: "2026-11-13", updated: "2026-12-03", image: "/images/thumbs/goal.svg", label: "서비스", summary: "노트 2권과 펜 2자루로 만들던 목표 시스템을 3분 만에 질문에 답하면서 완성해요." },
];

export const notes: Entry[] = [
	{ title: "트래픽을 매출로 바꾸는 유저 세그먼트 퍼널 설계", href: "/notes/ltv-funnel", published: "2026-12-03", image: "/images/thumbs/ltv-funnel.svg", label: "마케팅", summary: "트래픽은 늘었는데 매출은 그대로일 때, 유저를 관심도와 구매 가능성으로 나눠 퍼널을 다시 설계해요." },
	{ title: "적은 예산으로 위닝 광고 소재 찾는 6단계", href: "/notes/winning-creative", published: "2026-12-03", image: "/images/thumbs/winning-creative.svg", label: "마케팅", summary: "소재를 더 만들지 않고, 고객이 이미 보낸 신호를 읽어 위닝 소재를 찾는 6단계예요." },
	{ title: "1인 마케터가 팀 리드가 될 때 바꿔야 할 4가지 습관", href: "/notes/marketing-lead", published: "2026-12-03", image: "/images/thumbs/marketing-lead.svg", label: "마케팅", summary: "혼자 다 하던 마케터가 팀을 맡았을 때 필요한 우선순위, 소통, 판단, 기록 습관을 정리했어요." },
	{ title: "마케팅 시작 전 던질 3가지 질문", href: "/notes/marketing-first-questions", published: "2026-12-03", image: "/images/thumbs/marketing-first-questions.svg", label: "마케팅", summary: "광고 지표보다 고객 행동부터. 마케팅을 실행하기 전에 던질 질문과 일의 순서예요." },
	{ title: "비개발자를 위한 토스 미니앱 출시 가이드북", href: "/notes/appintoss", published: "2026-11-18", image: "/images/thumbs/appintoss.svg", label: "가이드북", summary: "개발 지식 없이 AI와 함께 토스 미니앱을 기획하고, 디자인하고, 출시하기까지 4단계." },
	{ title: "1시간 만에 360도 회전 3D 요소 만들기", href: "/notes/3dedit", published: "2026-11-18", updated: "2026-12-07", image: "/images/thumbs/3dedit.svg", label: "TIP", summary: "디자인 비전공자도 1시간이면 360도 회전하는 Clay 3D 요소를 만들 수 있어요." },
	{ title: "클로드로 카카오톡 자동 발송 설정하는 방법", href: "/notes/kakaochat", published: "2026-11-18", updated: "2026-12-07", image: "/images/thumbs/kakaochat.svg", label: "TIP", summary: "클로드에게 \"카카오톡으로 보내줘\" 한마디면 주식 현황, 할 일, 뉴스 요약이 도착해요." },
	{ title: "나만의 다이어리 만드는 방법", href: "/notes/tip-diary", published: "2026-11-18", updated: "2026-11-19", image: "/images/thumbs/diary.svg", label: "TIP", summary: "판형부터 내지, 표지, 제본, 발주까지. 1년 내내 애정하며 쓸 다이어리를 직접 만들어요." },
];
