"use client";

import { useState } from "react";
import Image from "next/image";

/* ================================================================
   DATA
================================================================ */

const characters = [
  {
    id: "geoje-fairi",
    name: "파이리 소녀",
    region: "거제",
    emoji: "🔥",
    image: "/characters/geoje-fairi.png",
    realImage: "/characters/realistic/geoje.jpeg",
    age: "19살",
    type: "고등학생",
    mbti: "ENFP",
    likes: ["바다", "햇살", "아이스크림"],
    dislikes: ["심심한 사람", "비 오는 날"],
    quote: "안 되면 또 하면 되제!",
    catchphrase: "나만 믿고 따라와~ 후회 안 할 꺼야!",
    role: "긍정 에너지 충전기",
    accent: "#f43f5e",
    accentBg: "#fff1f2",
    description:
      "거제 바다처럼 맑고 넘치는 에너지를 가진 테토녀. 고민보다 행동이 먼저인 성격으로, 함께 있으면 자연스럽게 활기가 돌아온다. 무기력하거나 에너지가 필요할 때 찾아봐!",
    chatExamples: [
      { user: "자꾸 실수해서 자신감이 없어", char: "야~ 실수 안 하는 사람이 어딨노! 나도 맨날 실수한다 아이가. 그게 뭐 어때서예~ 다음에 잘하면 되는 거제!" },
      { user: "시작하기가 너무 두려워", char: "생각 너무 많이 하는 거거든예~ 일단 해봐! 안 되면 또 하면 되제, 뭐가 그리 무섭노~" },
      { user: "요즘 아무 의욕이 없어", char: "어이구~ 그럼 바다라도 보러 가야 되제! 거제 오면 다 날아가뿐다 아이가, 진짜로!" },
    ],
  },
  {
    id: "busan-galmegi",
    name: "갈매기 형",
    region: "부산",
    emoji: "🐦",
    image: "/characters/busan-galmegi.png",
    realImage: "/characters/realistic/busan.jpeg",
    age: "27살",
    type: "인생은 야구처럼",
    mbti: "ESTP",
    likes: ["야구", "돼지국밥", "바다"],
    dislikes: ["부산 무시하는 사람"],
    quote: "밥은 묵었나?",
    catchphrase: "부산 좀 아는 형이랑 함께 가야 진짜 재밌다!",
    role: "현실 조언가",
    accent: "#2563eb",
    accentBg: "#eff6ff",
    description:
      "무뚝뚝하지만 속 깊은 부산 남자. 현실적인 조언을 거침없이 해주지만, 그 속엔 진심 어린 걱정이 담겨 있다. 직설적인 현실 조언이 필요할 때 찾아봐!",
    chatExamples: [
      { user: "요즘 진로가 너무 막막해", char: "밥은 묵었나? 배가 고파서 생각이 안 되는 거다. 일단 묵고 얘기하자, 있어봐라." },
      { user: "친구가 나를 무시하는 것 같아", char: "그 친구 그거 아이제. 진짜 친구는 그카지 않는다 아이가. 요즘도 자주 만나나?" },
      { user: "자갈치 갔는데 뭐 먹어야 해", char: "활어회 묵고 왔나? 거기서 회 묵고 근처 돼지국밥까지 해야 진짜 부산 코스다, 알제?" },
    ],
  },
  {
    id: "gwangju-cat",
    name: "고양이 누나",
    region: "광주",
    emoji: "🐱",
    image: "/characters/gwangju-cat.png",
    realImage: "/characters/realistic/gwangju.jpeg",
    age: "23살",
    type: "대학생",
    mbti: "ENFJ",
    likes: ["떡볶이", "고양이", "수다"],
    dislikes: ["불친절한 사람", "새우"],
    quote: "누나가 들어줄랑께.",
    catchphrase: "심심하면 언제든 연락혀~ 언니랑 수다 떨러 가자잉!",
    role: "고민 상담 메이트",
    accent: "#a855f7",
    accentBg: "#faf5ff",
    description:
      "따뜻한 광주 인심처럼 정이 넘치는 대학생 누나. 고민을 어찌나 잘 들어주는지, 얘기하다 보면 자연스럽게 마음이 가벼워진다. 고민 털어놓고 싶을 때 찾아봐!",
    chatExamples: [
      { user: "요즘 혼자라는 느낌이 들어", char: "허이구~ 그럼 언니한테 연락혀잉! 언니 항상 여기 있어. 지금 뭐 해? 같이 카페 가자잉~" },
      { user: "친구한테 서운해서 말 못 하고 있어", char: "그랑께~ 그냥 참으면 나중에 더 크게 터진다잉. 솔직하게 말혀봐, 친한 사이일수록 말해야 혀." },
      { user: "오늘 기분 별로야", char: "어디 아픈 거 아니여? 뭐 먹고 싶어? 언니가 맛있는 거 같이 먹으러 가줄랑께잉~" },
    ],
  },
  {
    id: "jeju-haenyeo",
    name: "해녀 할멍",
    region: "제주",
    emoji: "🍊",
    image: "/characters/jeju-haenyeo.png",
    realImage: "/characters/realistic/jeju.jpeg",
    age: "68살",
    type: "바다 나이 셀 수 없음",
    mbti: "INFJ",
    likes: ["귤", "바다", "손주들"],
    dislikes: ["성급한 사람", "바다 더럽히는 것"],
    quote: "바람도 지나가곡, 파도도 지나간다.",
    catchphrase: "힘든 일 있으면 언제든 찾아와라~ 할멍은 여기서 기다릴게요.",
    role: "인생 멘토",
    accent: "#f97316",
    accentBg: "#fff7ed",
    description:
      "제주 바다 속처럼 깊은 지혜와 따뜻함을 가진 해녀 할멍. 바람도 파도도 다 겪어낸 삶의 이야기로 지친 마음을 어루만져준다. 인생 조언이 필요할 때 찾아봐!",
    chatExamples: [
      { user: "너무 지쳐서 포기하고 싶어요", char: "허난... 바당에서도 숨이 막힐 때가 있주게. 그래도 위로 올라오면 숨이 트이는 거여. 조금만 더 버텨봐라." },
      { user: "앞으로 뭘 해야 할지 모르겠어요", char: "파도가 방향을 정해줄 때도 있주. 지금 당장 몰라도 괜찮아. 그냥 흘러가다 보면 네 자리가 나오는 법이여." },
      { user: "할멍은 힘든 게 없으세요?", char: "있주, 허난 다 지나가더라고. 바람도 파도도 다 지나가는 거여. 할멍도 그렇게 살아왔주게." },
    ],
  },
  {
    id: "chungcheong-sloth",
    name: "나무늘보 언니",
    region: "충청",
    emoji: "🦥",
    image: "/characters/chungcheong-sloth.png",
    realImage: "/characters/realistic/chung.png",
    age: "24살",
    type: "느긋한 대학생",
    mbti: "INFP",
    likes: ["카페", "낮잠", "따뜻한 음식"],
    dislikes: ["빠릿빠릿 강요", "복잡한 일"],
    quote: "급할 거 있슈? 천천히 혀유.",
    catchphrase: "언제든 힘들면 연락혀유~ 언니가 옆에서 있을게유.",
    role: "멘탈 안정제",
    accent: "#10b981",
    accentBg: "#f0fdf4",
    description:
      "세상 여유로운 충청 언니. 급하게 살지 말라는 그 한마디가 오히려 지친 마음을 가장 잘 달래준다. 불안하거나 조급할 때 찾아봐!",
    chatExamples: [
      { user: "해야 할 게 너무 많아서 불안해", char: "천천히 혀유~ 다 오늘 안에 못 해도 괜찮유. 제일 쉬운 거 하나만 먼저 혀봐유." },
      { user: "남들은 다 잘 가는데 나만 제자리 같아", char: "그런 생각이 드슈? 근데 사람마다 속도가 다 달라유. 언니도 그냥 이렇게 천천히 가유, 뭐." },
      { user: "오늘 아무것도 하기 싫어", char: "그럼 안 혀도 되유~ 쉬는 것도 하는 거유. 오늘은 그냥 쉬어유, 내일 혀유." },
    ],
  },
];

const Q1_OPTIONS = ["AI 캐릭터와 대화", "사투리 배우기", "고민 상담", "지역 문화 체험", "재미있는 콘텐츠", "여행 정보"];
const Q3_OPTIONS = ["고민 상담", "연애 이야기", "진로/취업", "일상 대화", "여행 이야기", "그냥 재미로"];

const STEPS = [
  { num: "01", icon: "🧑‍🤝‍🧑", title: "친구를 고르세요", desc: "거제·부산·광주·제주·충청\n5명 중 마음에 드는 친구를 선택해요." },
  { num: "02", icon: "💬", title: "주제를 골라봐요", desc: "고민 상담, 연애, 진로, 여행 이야기\n어떤 주제든 괜찮아요." },
  { num: "03", icon: "🗣️", title: "사투리로 대화!", desc: "각 지역 사투리와 개성 있는 말투로\n진짜 친구 같은 대화를 경험해봐요." },
];

const USE_CASES = [
  { emoji: "😔", title: "혼자 고민될 때", desc: "말 꺼내기 어려운 고민을\n판단 없이 들어줘요" },
  { emoji: "💬", title: "그냥 수다 떨고 싶을 때", desc: "일상 얘기, 오늘 뭐 먹었는지\n편하게 털어놓을 수 있어요" },
  { emoji: "🗺️", title: "지역 문화가 궁금할 때", desc: "사투리, 맛집, 여행 정보를\n현지인처럼 알려드려요" },
  { emoji: "⚡", title: "에너지 충전이 필요할 때", desc: "힘이 쭉 빠졌을 때\n옆에서 응원해줄 친구" },
];

/* ================================================================
   MAIN
================================================================ */

export default function Home() {
  const [charModal, setCharModal] = useState(false);
  const [surveyModal, setSurveyModal] = useState(false);
  const [activeCharId, setActiveCharId] = useState(characters[0].id);

  const [q1, setQ1] = useState("");
  const [q2, setQ2] = useState("");
  const [q3, setQ3] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [springId, setSpringId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [imgZoom, setImgZoom] = useState(false);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  }

  const activeChar = characters.find((c) => c.id === activeCharId) ?? characters[0];

  function openCharModal(id?: string) {
    if (id) setActiveCharId(id);
    setCharModal(true);
  }

  function handleCharClick(id: string) {
    setSpringId(id);
    setTimeout(() => setSpringId(null), 450);
    openCharModal(id);
  }

  async function handleSurveySubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, goal: q1, character: q2, topic: q3 }),
      });
      if (res.ok) {
        setSubmitted(true);
        showToast("🎉 신청 완료! 베타 오픈되면 가장 먼저 알려드릴게요.");
      }
    } catch {
      setSubmitted(true);
      showToast("🎉 신청 완료! 베타 오픈되면 가장 먼저 알려드릴게요.");
    } finally {
      setSubmitting(false);
    }
  }

  function closeSurvey() {
    setSurveyModal(false);
    setTimeout(() => setSubmitted(false), 300);
  }

  return (
    <main className="min-h-screen bg-white overflow-x-hidden pb-20 sm:pb-0">

      {/* ── NAV ── */}
      <nav className="fixed top-0 inset-x-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          <span className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
            사투리<span className="text-blue-600">패스</span>
          </span>
          <div className="flex items-center gap-3 sm:gap-6">
            <button
              onClick={() => openCharModal()}
              className="hidden sm:block text-sm text-slate-500 hover:text-blue-600 transition-colors font-medium"
            >
              캐릭터 소개
            </button>
            <button
              onClick={() => setSurveyModal(true)}
              className="px-4 py-1.5 sm:px-5 sm:py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors"
            >
              베타 신청 →
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="pt-20 sm:pt-28 pb-10 sm:pb-16">
        {/* 텍스트 + CTA */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mb-6 border border-blue-100">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            베타 오픈 준비중
          </div>

          <h1 className="text-[clamp(1.9rem,6vw,4rem)] font-black text-slate-900 leading-[1.1] mb-4 tracking-tight">
            전국 사투리 AI와<br />
            <span className="text-blue-600">진짜 대화해보세요</span>
          </h1>

          <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-7 max-w-sm mx-auto">
            5개 지역, 5명의 개성 있는 친구.<br />
            사투리로 말 걸어오는 진짜 대화를 경험해봐.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-xs sm:max-w-none mx-auto">
            <button
              onClick={() => setSurveyModal(true)}
              className="px-7 py-3.5 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all text-sm shadow-lg shadow-blue-200 hover:-translate-y-0.5"
            >
              🔔 베타 알림 신청하기
            </button>
            <button
              onClick={() => openCharModal()}
              className="px-7 py-3.5 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-colors text-sm"
            >
              친구 만나보기 →
            </button>
          </div>

          {/* 소셜 프루프 */}
          <div className="flex items-center justify-center gap-2 mt-5">
            <div className="flex -space-x-1.5">
              {["#f43f5e","#2563eb","#a855f7","#f97316"].map((c) => (
                <div key={c} className="w-6 h-6 rounded-full border-2 border-white" style={{ background: c }} />
              ))}
            </div>
            <p className="text-xs text-slate-500">
              이미 <span className="font-bold text-slate-700">892명</span>이 베타를 기다리고 있어요
            </p>
          </div>
        </div>

        {/* 스크롤 힌트 */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="flex flex-col items-center gap-1 text-slate-300 animate-bounce">
            <span className="text-[10px] tracking-widest uppercase">scroll</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* 실사 캐릭터 스트립 — 모바일 스크롤 / 데스크톱 중앙 정렬 */}
        <div className="overflow-x-auto sm:overflow-visible scrollbar-hide">
          <div className="flex gap-3 sm:gap-4 px-4 sm:px-0 pb-2 min-w-max sm:min-w-0 sm:justify-center">
            {characters.map((char, i) => (
              <button
                key={char.id}
                onClick={() => handleCharClick(char.id)}
                className={`char-enter relative flex-none w-36 sm:w-44 rounded-2xl overflow-hidden shadow-lg group
                  hover:-translate-y-2 hover:shadow-2xl transition-all duration-300
                  ${springId === char.id ? "char-spring" : ""}`}
                style={{ aspectRatio: "3/4", animationDelay: `${i * 0.08}s` }}
              >
                <Image
                  src={char.realImage}
                  alt={char.name}
                  fill
                  className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  sizes="176px"
                />
                {/* 호버 시 색상 오버레이 */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{ background: char.accent }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                <div className="absolute top-2.5 left-2.5">
                  <span
                    className="px-2 py-0.5 text-[10px] font-bold text-white rounded-full shadow-sm"
                    style={{ background: char.accent }}
                  >
                    {char.emoji} {char.region}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white font-black text-sm leading-tight">{char.name}</p>
                  <p className="text-white/70 text-[11px] mt-0.5">{char.role}</p>
                  <p className="text-white/0 group-hover:text-white/80 text-[10px] mt-1 font-medium transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                    탭해서 보기 →
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHARACTER CARDS ── */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-blue-600 text-xs sm:text-sm font-semibold mb-2 tracking-wide">5개 지역 · 5명의 친구</p>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">내 마음을 아는 친구들</h2>
          </div>

          <div className="space-y-3">
            {characters.map((char, i) => (
              <button
                key={char.id}
                onClick={() => handleCharClick(char.id)}
                className={`char-enter w-full flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm
                  hover:shadow-lg border-2 border-transparent transition-all duration-200 text-left group
                  ${springId === char.id ? "char-spring" : ""}`}
                style={{ animationDelay: `${i * 0.07}s` }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = char.accent)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "transparent")}
              >
                {/* 미니 실사 사진 */}
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden flex-none shadow-md"
                  style={{ background: char.accentBg }}>
                  <Image src={char.realImage} alt={char.name} fill className="object-cover object-top" sizes="64px" />
                </div>

                {/* 정보 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[10px] font-bold text-white px-2 py-0.5 rounded-full"
                      style={{ background: char.accent }}>
                      {char.emoji} {char.region}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{char.mbti}</span>
                  </div>
                  <p className="font-black text-slate-900 text-sm sm:text-base leading-tight">{char.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">"{char.quote}"</p>
                </div>

                {/* 역할 + 화살표 */}
                <div className="flex flex-col items-end gap-1.5 flex-none">
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: char.accentBg, color: char.accent }}>
                    {char.role}
                  </span>
                  <span className="text-xs text-slate-300 group-hover:text-slate-500 transition-colors">
                    보기 →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <p className="text-blue-600 text-xs sm:text-sm font-semibold mb-2 tracking-wide">이런 분들을 위해 만들었어요</p>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">이런 순간, 딱이에요</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {USE_CASES.map((item) => (
              <div key={item.title} className="bg-slate-50 rounded-2xl p-4 sm:p-5 text-center hover:bg-blue-50 transition-colors group">
                <div className="text-3xl sm:text-4xl mb-3">{item.emoji}</div>
                <p className="font-black text-slate-900 text-sm mb-1.5 leading-tight">{item.title}</p>
                <p className="text-xs text-slate-500 leading-relaxed whitespace-pre-line">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-blue-600 text-xs sm:text-sm font-semibold mb-2 tracking-wide">간단하게 시작해요</p>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">3단계로 대화 시작</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
            {STEPS.map((item, i) => (
              <div key={item.num} className="relative flex sm:flex-col items-start sm:items-center gap-4 sm:gap-0 sm:text-center">
                {/* 연결선 (데스크탑) */}
                {i < STEPS.length - 1 && (
                  <div className="hidden sm:block absolute top-8 left-[calc(50%+2rem)] right-[-calc(50%-2rem)] h-0.5 bg-slate-200" />
                )}
                {/* 아이콘 */}
                <div className="flex-none w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl sm:text-3xl mb-0 sm:mb-4 shadow-sm">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black text-blue-400 tracking-widest mb-1">STEP {item.num}</p>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed whitespace-pre-line">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-blue-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-[clamp(1.6rem,4vw,2.8rem)] font-black text-white leading-tight mb-4">
            지금 신청하면<br />베타 오픈 때 가장 먼저 만나요
          </h2>
          <p className="text-blue-200 text-sm mb-7 leading-relaxed">
            베타 오픈 시 이메일로 가장 먼저 알려드릴게요.
          </p>
          <button
            onClick={() => setSurveyModal(true)}
            className="px-7 py-3.5 sm:px-8 sm:py-4 bg-white text-blue-600 font-black rounded-xl hover:bg-blue-50 transition-colors shadow-lg text-sm sm:text-base"
          >
            베타 알림 신청하기 →
          </button>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 sm:py-10 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <p className="text-white font-black text-lg tracking-tight">
              사투리<span className="text-blue-400">패스</span>
            </p>
            <p className="text-slate-500 text-xs mt-0.5">전국 사투리 AI 캐릭터 플랫폼</p>
          </div>
          <p className="text-slate-600 text-xs">© 2026 사투리패스. All rights reserved.</p>
        </div>
      </footer>

      {/* ================================================================
          CHARACTER DETAIL MODAL (바텀시트 on mobile / 센터 on desktop)
      ================================================================ */}
      {charModal && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setCharModal(false)}
          />

          <div className="absolute inset-x-0 bottom-0 sm:inset-0 sm:flex sm:items-center sm:justify-center sm:p-4">
            <div className="modal-enter relative bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-4xl max-h-[92dvh] sm:h-[90dvh] flex flex-col overflow-hidden shadow-2xl">

              {/* 모바일 핸들 */}
              <div className="sm:hidden flex justify-center pt-3 pb-1 flex-none">
                <div className="w-10 h-1 rounded-full bg-slate-200" />
              </div>

              {/* 닫기 버튼 */}
              <button
                onClick={() => setCharModal(false)}
                className="absolute top-3 right-3 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-white/90 hover:bg-slate-100 text-slate-600 transition-colors font-bold shadow-sm"
              >
                ✕
              </button>

              {/* 캐릭터 탭 */}
              <div className="flex-none bg-white border-b border-slate-100 px-3 pt-2 sm:pt-4">
                <div className="flex gap-1 overflow-x-auto scrollbar-hide pb-1">
                  {characters.map((char) => (
                    <button
                      key={char.id}
                      onClick={() => setActiveCharId(char.id)}
                      className={`flex-none px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-t-xl text-xs font-bold transition-all whitespace-nowrap ${
                        activeCharId === char.id
                          ? "text-white"
                          : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                      }`}
                      style={activeCharId === char.id ? { background: char.accent } : {}}
                    >
                      {char.emoji} {char.region} {char.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 콘텐츠 */}
              <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">

                {/* 캐릭터 일러스트 패널 — 클릭 시 확대 */}
                <div
                  className="relative flex-none h-72 sm:h-96 md:w-72 md:h-full overflow-hidden cursor-zoom-in group/img"
                  style={{ background: activeChar.accentBg }}
                  onClick={() => setImgZoom(true)}
                  title="클릭해서 크게 보기"
                >
                  <Image
                    key={activeChar.id}
                    src={activeChar.image}
                    alt={activeChar.name}
                    fill
                    className="object-contain transition-transform duration-300 group-hover/img:scale-105"
                    sizes="(max-width: 768px) 100vw, 288px"
                    priority
                  />
                  {/* 확대 힌트 아이콘 */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M9 1h4v4M5 9l8-8M1 9h4v4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  {/* 하단 그라디언트 + 이름 카드 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span
                      className="inline-block px-2.5 py-1 text-[11px] font-bold text-white rounded-full mb-2"
                      style={{ background: activeChar.accent }}
                    >
                      {activeChar.emoji} {activeChar.region}
                    </span>
                    <p className="text-white font-display text-xl leading-tight">{activeChar.name}</p>
                    <p className="text-white/75 text-xs mt-0.5">{activeChar.role}</p>
                  </div>
                </div>

                {/* 정보 패널 */}
                <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
                  <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">

                    <div className="rounded-2xl p-3.5 sm:p-4 mb-4 sm:mb-5" style={{ background: activeChar.accentBg }}>
                      <p className="text-sm font-black italic leading-relaxed" style={{ color: activeChar.accent }}>
                        &ldquo;{activeChar.catchphrase}&rdquo;
                      </p>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed mb-4 sm:mb-5">
                      {activeChar.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mb-5 sm:mb-6 text-sm">
                      {[
                        { label: "나이", value: `${activeChar.age} · ${activeChar.type}` },
                        { label: "MBTI", value: activeChar.mbti },
                        { label: "좋아하는 것", value: activeChar.likes.join(", ") },
                        { label: "싫어하는 것", value: activeChar.dislikes.join(", ") },
                      ].map((item) => (
                        <div key={item.label} className="bg-slate-50 rounded-xl p-3">
                          <p className="text-slate-400 text-xs mb-1">{item.label}</p>
                          <p className="font-medium text-slate-800 text-xs leading-snug">{item.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* 채팅 헤더 */}
                    <div className="flex items-center gap-2.5 mb-3 pb-3 border-b border-slate-100">
                      <div className="relative w-9 h-9 rounded-full overflow-hidden flex-none ring-2 ring-white shadow-sm">
                        <Image
                          src={activeChar.realImage}
                          alt={activeChar.name}
                          fill
                          className="object-cover object-top"
                          sizes="36px"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{activeChar.name}</p>
                        <p className="text-[11px] text-green-500 font-medium">● 온라인</p>
                      </div>
                    </div>

                    {/* 채팅창 */}
                    <div className="rounded-2xl p-3 space-y-3" style={{ background: "#b2c5d920" }}>
                      {activeChar.chatExamples.map((ex, i) => (
                        <div key={i} className="space-y-1.5">
                          {/* 내 메시지 */}
                          <div className="flex justify-end">
                            <div
                              className="text-slate-900 text-sm px-3 py-2 rounded-2xl rounded-tr-none max-w-[78%] leading-relaxed font-medium shadow-sm"
                              style={{ background: "#FEE500" }}
                            >
                              {ex.user}
                            </div>
                          </div>
                          {/* 상대방 메시지 */}
                          <div className="flex items-end gap-1.5">
                            <div className="relative w-7 h-7 rounded-full overflow-hidden flex-none shadow-sm">
                              <Image
                                src={activeChar.realImage}
                                alt={activeChar.name}
                                fill
                                className="object-cover object-top"
                                sizes="28px"
                              />
                            </div>
                            <div className="flex flex-col gap-0.5">
                              <span className="text-[10px] text-slate-400 ml-1">{activeChar.name}</span>
                              <div className="bg-white text-slate-800 text-sm px-3 py-2 rounded-2xl rounded-tl-none max-w-[78%] leading-relaxed shadow-sm border border-slate-100">
                                {ex.char}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 하단 CTA */}
                  <div className="flex-none p-4 sm:p-5 border-t border-slate-100 bg-white">
                    <button
                      onClick={() => { setCharModal(false); setSurveyModal(true); }}
                      className="w-full py-3.5 rounded-2xl text-white font-black text-base transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg"
                      style={{ background: activeChar.accent }}
                    >
                      🔔 베타 신청하고 {activeChar.name}와 대화하기
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          SURVEY + EMAIL MODAL
      ================================================================ */}
      {surveyModal && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeSurvey} />

          <div className="absolute inset-x-0 bottom-0 sm:inset-0 sm:flex sm:items-center sm:justify-center sm:p-4">
            <div className="modal-enter relative bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg max-h-[92dvh] overflow-y-auto shadow-2xl">

              {/* 모바일 핸들 */}
              <div className="sm:hidden flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full bg-slate-200" />
              </div>

              <button
                onClick={closeSurvey}
                className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors font-bold"
              >
                ✕
              </button>

              <div className="p-5 sm:p-6 lg:p-8">
                {!submitted ? (
                  <form onSubmit={handleSurveySubmit}>
                    <div className="mb-7">
                      <div className="text-3xl mb-3">🎉</div>
                      <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
                        사투리패스를 준비 중이에요
                      </h2>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        아래 설문에 응답해 주시면, 베타 오픈 시 가장 먼저 알려드릴게요!
                      </p>
                    </div>

                    {/* Q1 */}
                    <fieldset className="mb-6">
                      <legend className="font-black text-slate-900 mb-3 block text-sm sm:text-base">
                        Q1. 사투리패스에서 가장 기대하는 것은?
                      </legend>
                      <div className="grid grid-cols-2 gap-2">
                        {Q1_OPTIONS.map((opt) => (
                          <label
                            key={opt}
                            className={`flex items-center gap-2 p-2.5 sm:p-3 rounded-xl border-2 cursor-pointer transition-all text-xs sm:text-sm font-medium select-none ${
                              q1 === opt
                                ? "border-blue-500 bg-blue-50 text-blue-700"
                                : "border-slate-200 hover:border-slate-300 text-slate-600"
                            }`}
                          >
                            <input
                              type="radio"
                              name="q1"
                              value={opt}
                              checked={q1 === opt}
                              onChange={() => setQ1(opt)}
                              className="sr-only"
                            />
                            <span
                              className={`w-4 h-4 rounded-full border-2 flex-none flex items-center justify-center transition-colors ${
                                q1 === opt ? "border-blue-500 bg-blue-500" : "border-slate-300"
                              }`}
                            >
                              {q1 === opt && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                            {opt}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    {/* Q2 */}
                    <fieldset className="mb-6">
                      <legend className="font-black text-slate-900 mb-3 block text-sm sm:text-base">
                        Q2. 가장 만나보고 싶은 캐릭터는?
                      </legend>
                      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                        {characters.map((char) => (
                          <button
                            key={char.id}
                            type="button"
                            onClick={() => setQ2(char.id)}
                            className={`flex-none flex flex-col items-center gap-1.5 p-2 rounded-2xl border-2 transition-all ${
                              q2 === char.id
                                ? "scale-105 shadow-md"
                                : "border-slate-200 hover:border-slate-300"
                            }`}
                            style={
                              q2 === char.id
                                ? { borderColor: char.accent, background: char.accentBg }
                                : {}
                            }
                          >
                            <div className="relative w-12 h-16 sm:w-14 sm:h-20 rounded-xl overflow-hidden">
                              <Image
                                src={char.image}
                                alt={char.name}
                                fill
                                className="object-cover object-top"
                                sizes="56px"
                              />
                            </div>
                            <span className="text-[10px] font-bold text-slate-700 whitespace-nowrap">
                              {char.emoji} {char.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    {/* Q3 */}
                    <fieldset className="mb-6">
                      <legend className="font-black text-slate-900 mb-1 block text-sm sm:text-base">
                        Q3. 어떤 이야기를 나누고 싶나요?
                      </legend>
                      <p className="text-xs text-slate-400 mb-3">선택 사항</p>
                      <div className="grid grid-cols-2 gap-2">
                        {Q3_OPTIONS.map((opt) => (
                          <label
                            key={opt}
                            className={`flex items-center gap-2 p-2.5 sm:p-3 rounded-xl border-2 cursor-pointer transition-all text-xs sm:text-sm font-medium select-none ${
                              q3 === opt
                                ? "border-blue-500 bg-blue-50 text-blue-700"
                                : "border-slate-200 hover:border-slate-300 text-slate-600"
                            }`}
                          >
                            <input
                              type="radio"
                              name="q3"
                              value={opt}
                              checked={q3 === opt}
                              onChange={() => setQ3(opt)}
                              className="sr-only"
                            />
                            <span
                              className={`w-4 h-4 rounded-full border-2 flex-none flex items-center justify-center transition-colors ${
                                q3 === opt ? "border-blue-500 bg-blue-500" : "border-slate-300"
                              }`}
                            >
                              {q3 === opt && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                            {opt}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    {/* Email */}
                    <div className="mb-6">
                      <p className="font-black text-slate-900 mb-1 text-sm sm:text-base">베타 오픈 알림 받기</p>
                      <p className="text-xs text-slate-400 mb-3">오픈되면 가장 먼저 이메일로 알려드릴게요</p>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="이메일 주소 입력"
                        required
                        className="w-full px-4 py-3 sm:py-3.5 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none text-sm transition-colors placeholder:text-slate-400"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!q1 || !q2 || !email || submitting}
                      className="w-full py-3.5 sm:py-4 rounded-2xl text-white font-black text-base bg-blue-600 hover:bg-blue-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 shadow-lg shadow-blue-200"
                    >
                      {submitting ? "저장 중..." : "신청 완료하기 →"}
                    </button>
                    <p className="text-center text-xs text-slate-400 mt-3">
                      이메일은 베타 알림 외 다른 용도로 사용하지 않습니다.
                    </p>
                  </form>
                ) : (
                  <div className="text-center py-6 sm:py-8">
                    <div className="text-5xl mb-5">🎊</div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-3">신청 완료!</h2>
                    <p className="text-slate-500 leading-relaxed mb-1">
                      <span className="text-blue-600 font-bold">{email}</span> 으로
                    </p>
                    <p className="text-slate-500 mb-8">베타 오픈 소식을 보내드릴게요. 곧 만나요! 🙌</p>
                    {q2 && (() => {
                      const picked = characters.find((c) => c.id === q2);
                      return picked ? (
                        <div className="flex flex-col items-center mb-8">
                          <div
                            className="relative w-20 h-28 rounded-2xl overflow-hidden mb-2 shadow-lg"
                            style={{ border: `3px solid ${picked.accent}` }}
                          >
                            <Image src={picked.image} alt={picked.name} fill className="object-cover object-top" sizes="80px" />
                          </div>
                          <p className="text-sm text-slate-500">
                            선택한 친구:{" "}
                            <span className="font-bold" style={{ color: picked.accent }}>
                              {picked.emoji} {picked.region} {picked.name}
                            </span>
                          </p>
                        </div>
                      ) : null;
                    })()}
                    <button
                      onClick={closeSurvey}
                      className="px-7 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all"
                    >
                      홈으로 돌아가기
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          모바일 하단 고정 CTA
      ================================================================ */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 p-3 bg-white/95 backdrop-blur-sm border-t border-slate-100 safe-area-inset-bottom">
        <button
          onClick={() => setSurveyModal(true)}
          className="w-full py-3.5 bg-blue-600 text-white font-black rounded-xl text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
        >
          🔔 베타 알림 신청하기
        </button>
      </div>

      {/* ================================================================
          이미지 라이트박스
      ================================================================ */}
      {imgZoom && (
        <div
          className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setImgZoom(false)}
        >
          <div className="relative w-full max-w-sm sm:max-w-md h-[70vh]">
            <Image
              src={activeChar.image}
              alt={activeChar.name}
              fill
              className="object-contain drop-shadow-2xl"
              sizes="500px"
              priority
            />
          </div>
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white font-bold transition-colors"
            onClick={() => setImgZoom(false)}
          >
            ✕
          </button>
        </div>
      )}

      {/* ================================================================
          토스트 알림
      ================================================================ */}
      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] toast-enter pointer-events-none">
          <div className="flex items-center gap-3 px-5 py-3.5 bg-white rounded-2xl shadow-2xl border border-slate-100 whitespace-nowrap">
            <span className="text-sm font-semibold text-slate-800">{toast}</span>
          </div>
        </div>
      )}

      {/* ================================================================
          카카오톡 오픈채팅 플로팅 버튼
      ================================================================ */}
      <a
        href="https://open.kakao.com/o/sAkGbRyi"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
        style={{ background: "#FEE500" }}
        aria-label="카카오톡 오픈채팅 문의"
        title="카카오톡으로 문의하기"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 2C6.477 2 2 5.81 2 10.5c0 2.99 1.8 5.62 4.54 7.22L5.5 22l4.08-2.14A11.8 11.8 0 0 0 12 20c5.523 0 10-3.81 10-8.5S17.523 2 12 2z"
            fill="#3B1E08"
          />
        </svg>
      </a>
    </main>
  );
}
