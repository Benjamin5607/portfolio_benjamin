/* Project descriptions & featured stack details — EN/KO/ZH/JA */
const PROJECT_I18N = {
  model_JekyllHyde: {
    desc: {
      en: "Jekyll and Hyde dual-persona LLM platform with install package. Self-hosted chat with Gemma 2 2B + LoRA, MCP, and domain packs.",
      ko: "Jekyll/Hyde 듀얼 페르소나 LLM 플랫폼(install package). Gemma 2 2B + LoRA 자체 호스팅, MCP·도메인 팩 지원.",
      zh: "Jekyll/Hyde 双人格 LLM 平台（含安装包）。Gemma 2 2B + LoRA 自托管，支持 MCP 与领域包。",
      ja: "Jekyll/Hyde デュアルペルソナ LLM プラットフォーム（インストールパッケージ付き）。Gemma 2 2B + LoRA セルフホスト、MCP・ドメインパック対応。",
    },
    stackDetail: {
      en: ["Python · Gemma 2 2B + LoRA fine-tuning", "Self-hosted LLM inference", "MCP (Model Context Protocol) integration", "Domain-specific agent packs", "Release v1.2.1 install zip distribution"],
      ko: ["Python · Gemma 2 2B + LoRA 파인튜닝", "자체 호스팅 LLM 추론", "MCP(Model Context Protocol) 연동", "도메인별 에이전트 팩", "v1.2.1 install zip 배포"],
      zh: ["Python · Gemma 2 2B + LoRA 微调", "自托管 LLM 推理", "MCP 协议集成", "领域专用 Agent 包", "v1.2.1 安装 zip 分发"],
      ja: ["Python · Gemma 2 2B + LoRA ファインチューニング", "セルフホスト LLM 推論", "MCP 統合", "ドメイン別エージェントパック", "v1.2.1 install zip 配布"],
    },
  },
  Sereme_Hypatia: {
    desc: {
      en: "AI mind consulting. Full-stack TypeScript app with Vite, React 19, Express, and Google Gemini API.",
      ko: "AI 마인드 컨설팅. Vite + React 19 + Express + Google Gemini API 풀스택 TypeScript 앱.",
      zh: "AI 心理咨询。Vite + React 19 + Express + Google Gemini API 全栈 TypeScript 应用。",
      ja: "AI マインドコンサルティング。Vite + React 19 + Express + Google Gemini API のフルスタック TypeScript アプリ。",
    },
    stackDetail: {
      en: ["TypeScript · Vite build toolchain", "React 19 frontend", "Express backend server", "Google Gemini API (AI Studio)", "Full-stack dev server pattern"],
      ko: ["TypeScript · Vite 빌드", "React 19 프론트엔드", "Express 백엔드", "Google Gemini API (AI Studio)", "풀스택 dev server 패턴"],
      zh: ["TypeScript · Vite 构建", "React 19 前端", "Express 后端", "Google Gemini API", "全栈开发服务器模式"],
      ja: ["TypeScript · Vite ビルド", "React 19 フロントエンド", "Express バックエンド", "Google Gemini API", "フルスタック dev server パターン"],
    },
  },
  zerro_ai_landing: {
    desc: {
      en: "Zerro AI — Workspace OS + Dev Studio. Web IDE, Windows desktop, Swarm, Legal/L10n, Ops (/ops), NVIDIA NIM nano-omni default with live-catalog self-heal, CLI diagnose-and-recover automation, Dev Studio work environment, runnable API Hub, SDK 0.1.9.",
      ko: "Zerro AI — Workspace OS + Dev Studio. 웹 IDE, Windows 데스크톱, Swarm, Legal/L10n, Ops (/ops), NVIDIA NIM nano-omni 기본 + 라이브 카탈로그 자가 수리, CLI 원인분석 복구 자동화, Dev Studio 작업 환경, 실행 가능한 API Hub, SDK 0.1.9.",
      zh: "Zerro AI — Workspace OS + Dev Studio。Web IDE、Windows 桌面、Swarm、Legal/L10n、Ops (/ops)、NVIDIA NIM 默认 nano-omni 与在线目录自愈、CLI 诊断恢复自动化、Dev Studio 工作环境、可运行 API Hub、SDK 0.1.9。",
      ja: "Zerro AI — Workspace OS + Dev Studio。Web IDE、Windows デスクトップ、Swarm、Legal/L10n、Ops (/ops)、NVIDIA NIM 既定 nano-omni とライブカタログ自己修復、CLI 診断リカバリ自動化、Dev Studio 作業環境、実行可能な API Hub、SDK 0.1.9。",
    },
    stackDetail: {
      en: [
        "Dev Studio — agent-first pastel-mint IDE (web + Electron desktop)",
        "NVIDIA NIM default nvidia/nemotron-3-nano-omni-30b-a3b-reasoning (EOL ids rewrite + live catalog heal)",
        "Swarm Engine — Auto failover / MAX · smoke:nvidia / smoke:full",
        "Legal Research + Localization plugin workstations · Ops Admin /ops",
        "Competitive P0–P3 MVP · Supabase RAG · MCP-ready tool hub",
        "Live: zerroai.space · Ops: zerroai.space/ops · Install: benjamin5607.github.io/zerro_ai_landing/dev-studio.html",
      ],
      ko: [
        "Dev Studio — 에이전트 중심 파스텔 민트 IDE (웹 + Electron 데스크톱)",
        "NVIDIA NIM 기본 nvidia/nemotron-3-nano-omni-30b-a3b-reasoning (EOL ID 재작성 + 라이브 카탈로그 수리)",
        "Swarm Engine — Auto 폴백 / MAX · smoke:nvidia / smoke:full",
        "Legal Research + Localization 플러그인 · Ops Admin /ops",
        "Competitive P0–P3 MVP · Supabase RAG · MCP 도구 허브",
        "Live: zerroai.space · Ops: zerroai.space/ops · 설치: benjamin5607.github.io/zerro_ai_landing/dev-studio.html",
      ],
      zh: [
        "Dev Studio — Agent 优先粉彩薄荷绿 IDE（Web + Electron）",
        "NVIDIA NIM 默认 nvidia/nemotron-3-nano-omni-30b-a3b-reasoning（EOL ID 重写 + 在线目录自愈）",
        "Swarm Engine — Auto 故障转移 / MAX · smoke:nvidia / smoke:full",
        "Legal Research + Localization 插件工作站 · Ops Admin /ops",
        "Competitive P0–P3 MVP · Supabase RAG · MCP 工具中心",
        "Live: zerroai.space · Ops: zerroai.space/ops · 安装页: benjamin5607.github.io/zerro_ai_landing/dev-studio.html",
      ],
      ja: [
        "Dev Studio — エージェント中心パステルミント IDE（Web + Electron）",
        "NVIDIA NIM 既定 nvidia/nemotron-3-nano-omni-30b-a3b-reasoning（EOL ID 書き換え + ライブカタログ修復）",
        "Swarm Engine — Auto フェイルオーバー / MAX · smoke:nvidia / smoke:full",
        "Legal Research + Localization プラグイン · Ops Admin /ops",
        "Competitive P0–P3 MVP · Supabase RAG · MCP ツールハブ",
        "Live: zerroai.space · Ops: zerroai.space/ops · インストール: benjamin5607.github.io/zerro_ai_landing/dev-studio.html",
      ],
    },
  },
  space_manger: {
    desc: {
      en: "Real-time space data games: ISS supply mission and SpaceX tycoon sim.",
      ko: "실시간 우주 데이터 게임: ISS 보급 미션 및 SpaceX 타이쿤 시뮬레이션.",
      zh: "实时太空数据游戏：ISS 补给任务与 SpaceX 大亨模拟。",
      ja: "リアルタイム宇宙データゲーム：ISS 補給ミッションと SpaceX タイクーンシミュレーション。",
    },
    stackDetail: {
      en: ["TypeScript · React 18 + Vite 6", "Leaflet map integration", "wheretheiss.at ISS API", "SpaceX tycoon simulation module", "Offline fallback when APIs fail"],
      ko: ["TypeScript · React 18 + Vite 6", "Leaflet 지도", "wheretheiss.at ISS API", "SpaceX 타이쿤 시뮬레이션", "API 장애 시 offline fallback"],
      zh: ["TypeScript · React 18 + Vite 6", "Leaflet 地图", "wheretheiss.at ISS API", "SpaceX 大亨模拟", "API 故障离线回退"],
      ja: ["TypeScript · React 18 + Vite 6", "Leaflet マップ", "wheretheiss.at ISS API", "SpaceX タイクーンシミュレーション", "API 障害時 offline fallback"],
    },
  },
  country_janggi: {
    desc: {
      en: "Country Janggi — 3D national-unit janggi with Hunyuan meshes and hanja piece labels.",
      ko: "Country Janggi — Hunyuan 3D 메시와 한자 기물 라벨의 3D 국가 단위 장기.",
      zh: "Country Janggi — 含 Hunyuan 3D 网格与汉字棋子标签的 3D 国家单位象棋。",
      ja: "Country Janggi — Hunyuan 3D メッシュと漢字駒ラベルの 3D 国家単位将棋。",
    },
    stackDetail: {
      en: ["TypeScript · Vite + React 18", "Three.js · React Three Fiber (R3F)", "chess.js · @sashite/qi game logic", "Hunyuan 3D mesh · GLB asset pipeline", "Python asset processing scripts"],
      ko: ["TypeScript · Vite + React 18", "Three.js · React Three Fiber", "chess.js · @sashite/qi", "Hunyuan 3D · GLB 에셋 파이프라인", "Python 에셋 처리"],
      zh: ["TypeScript · Vite + React 18", "Three.js · R3F", "chess.js · @sashite/qi", "Hunyuan 3D · GLB 资源管线", "Python 资源处理"],
      ja: ["TypeScript · Vite + React 18", "Three.js · R3F", "chess.js · @sashite/qi", "Hunyuan 3D · GLB パイプライン", "Python アセット処理"],
    },
  },
  global_culture_risk_dashboard: {
    desc: {
      en: "Groq-driven culture/risk data generation pipeline with HTML dashboard visualization.",
      ko: "Groq 기반 문화/리스크 데이터 생성 파이프라인 및 HTML 대시보드 시각화.",
      zh: "Groq 驱动的文化/风险数据生成管道与 HTML 仪表板可视化。",
      ja: "Groq ベースの文化/リスクデータ生成パイプラインと HTML ダッシュボード可視化。",
    },
    stackDetail: {
      en: ["HTML dashboard frontend", "Python data pipeline", "Groq LLM API", "Culture/risk data generation scripts", "Public figures · groups · trends analysis"],
      ko: ["HTML 대시보드", "Python 데이터 파이프라인", "Groq LLM API", "문화/리스크 데이터 생성", "Public figures · groups · trends 분석"],
      zh: ["HTML 仪表板", "Python 数据管道", "Groq LLM API", "文化/风险数据生成", "公众人物 · 群体 · 趋势分析"],
      ja: ["HTML ダッシュボード", "Python パイプライン", "Groq LLM API", "文化/リスクデータ生成", "Public figures · groups · trends 分析"],
    },
  },
  traveleditor: {
    desc: {
      en: "Next.js 16 + React 19 + Tailwind 4 + Leaflet AI travel editor. Groq API, GitHub Pages static export.",
      ko: "Next.js 16 + React 19 + Tailwind 4 + Leaflet AI 여행 편집기. Groq API, GitHub Pages 정적 export.",
      zh: "Next.js 16 + React 19 + Tailwind 4 + Leaflet AI 旅行编辑器。Groq API，GitHub Pages 静态导出。",
      ja: "Next.js 16 + React 19 + Tailwind 4 + Leaflet AI 旅行エディター。Groq API、GitHub Pages 静的 export。",
    },
  },
  zerro_coder_test: {
    desc: {
      en: "Zerro autonomous agent QA smoke test (Create React App).",
      ko: "Zerro 자율 에이전트 QA 스모크 테스트(Create React App).",
      zh: "Zerro 自主 Agent QA 冒烟测试（Create React App）。",
      ja: "Zerro 自律エージェント QA スモークテスト（Create React App）。",
    },
  },
  ai_agent_emily: {
    desc: {
      en: "Emily PM Agent — Streamlit + Groq bilingual (KO/EN) agent for project management, Notion tasks, and SNS thread generation.",
      ko: "Emily PM Agent — Streamlit + Groq KO/EN PM 에이전트. Notion 태스크, PM 방법론, SNS 스레드 생성.",
      zh: "Emily PM Agent — Streamlit + Groq 双语 PM Agent。Notion 任务、PM 方法论、SNS 帖子生成。",
      ja: "Emily PM Agent — Streamlit + Groq バイリンガル PM エージェント。Notion タスク、PM 方法論、SNS スレッド生成。",
    },
    stackDetail: {
      en: ["Python · Streamlit agent UI", "Groq API · LLM inference", "Notion API — task & project sync", "KO/EN bilingual PM methodologies", "SNS thread auto-generation"],
      ko: ["Python · Streamlit 에이전트 UI", "Groq API · LLM 추론", "Notion API — 태스크·프로젝트 동기화", "KO/EN PM 방법론", "SNS 스레드 자동 생성"],
      zh: ["Python · Streamlit Agent UI", "Groq API", "Notion API 任务同步", "中韩双语 PM 方法论", "SNS 帖子自动生成"],
      ja: ["Python · Streamlit エージェント UI", "Groq API", "Notion API タスク同期", "KO/EN PM 方法論", "SNS スレッド自動生成"],
    },
  },
  ai_agent_mina: {
    desc: {
      en: "Lobster Chat Center — Multi-agent Streamlit hub with Groq + Gemini, Discord reporting, and Notion/GitHub/Slack/Sheets tool hooks.",
      ko: "Lobster Chat Center — Groq + Gemini 멀티에이전트 Streamlit 허브. Discord, Notion/GitHub/Slack/Sheets 도구 연동.",
      zh: "Lobster Chat Center — Groq + Gemini 多 Agent Streamlit 中心。Discord、Notion/GitHub/Slack/Sheets 工具钩子。",
      ja: "Lobster Chat Center — Groq + Gemini マルチエージェント Streamlit ハブ。Discord、Notion/GitHub/Slack/Sheets 連携。",
    },
    stackDetail: {
      en: ["Python · Streamlit multi-agent UI", "Groq API + Google Gemini API", "Multi-agent roster management", "Discord webhook reporting", "Tool hooks: Notion · GitHub · Slack · Google Sheets · crawler · Pixabay"],
      ko: ["Python · Streamlit 멀티에이전트 UI", "Groq API + Google Gemini API", "멀티에이전트 로스터 관리", "Discord webhook 리포팅", "도구: Notion · GitHub · Slack · Sheets · 크롤러 · Pixabay"],
      zh: ["Python · Streamlit 多 Agent UI", "Groq + Gemini API", "多 Agent 名册管理", "Discord webhook", "工具: Notion · GitHub · Slack · Sheets · 爬虫 · Pixabay"],
      ja: ["Python · Streamlit マルチエージェント UI", "Groq + Gemini API", "マルチエージェントロスター", "Discord webhook", "ツール: Notion · GitHub · Slack · Sheets · クローラー · Pixabay"],
    },
  },
  ai_agent_mina_automation: {
    desc: {
      en: "LOBSTER AGENT automation: moviepy + gTTS, DuckDuckGo, SNS/Notion/Slack workflows.",
      ko: "LOBSTER AGENT 자동화: moviepy + gTTS, DuckDuckGo, SNS/Notion/Slack 워크플로우.",
      zh: "LOBSTER AGENT 自动化：moviepy + gTTS，DuckDuckGo，SNS/Notion/Slack 工作流。",
      ja: "LOBSTER AGENT 自動化：moviepy + gTTS、DuckDuckGo、SNS/Notion/Slack ワークフロー。",
    },
  },
  AI_Red_Kernel_bot: {
    desc: {
      en: "Node.js + Groq RedKernel persona bot with Moltbook integration.",
      ko: "Node.js + Groq RedKernel 페르소나 봇, Moltbook 연동.",
      zh: "Node.js + Groq RedKernel 人格 Bot，Moltbook 集成。",
      ja: "Node.js + Groq RedKernel ペルソナ Bot、Moltbook 連携。",
    },
  },
  "AI-Sports-Bot": {
    desc: {
      en: "Groq + Tweepy sports AI bot. Google News/ESPN RSS RAG, Discord webhooks.",
      ko: "Groq + Tweepy 스포츠 AI 봇. Google News/ESPN RSS RAG, Discord webhook.",
      zh: "Groq + Tweepy 体育 AI Bot。Google News/ESPN RSS RAG，Discord webhook。",
      ja: "Groq + Tweepy スポーツ AI Bot。Google News/ESPN RSS RAG、Discord webhook。",
    },
  },
  promptsister: {
    desc: {
      en: "Prompt generator — role-based builder (Team Manager, HRBP, Ops). Tailwind + marked.js.",
      ko: "프롬프트 생성기 — 역할 기반 빌더(Team Manager, HRBP, Ops). Tailwind + marked.js.",
      zh: "Prompt 生成器 — 角色化构建器。Tailwind + marked.js。",
      ja: "プロンプト生成 — ロールベースビルダー。Tailwind + marked.js。",
    },
  },
  emily_pantheon: {
    desc: {
      en: "Emily's AI Pantheon — Flutter Web multi-experience AI agent: tarot, feng shui, and saju fortune telling.",
      ko: "Emily's AI Pantheon — Flutter Web AI Pantheon. 타로, 풍수, 사주 운세 AI 체험.",
      zh: "Emily's AI Pantheon — Flutter Web 多体验 AI：塔罗、风水、四柱推命。",
      ja: "Emily's AI Pantheon — Flutter Web マルチ体験 AI：タロット、風水、四柱推命。",
    },
    stackDetail: {
      en: ["Dart · Flutter Web build", "Multi-persona AI experiences (tarot, feng shui, saju)", "animate · flip cards · cached images packages", "GitHub Pages deployment · /emily_pantheon/", "Emily agent family ecosystem"],
      ko: ["Dart · Flutter Web 빌드", "멀티 페르소나 AI 체험(타로, 풍수, 사주)", "animate · flip cards · cached images", "GitHub Pages · /emily_pantheon/", "Emily 에이전트 패밀리 생태계"],
      zh: ["Dart · Flutter Web", "多人格 AI 体验（塔罗、风水、四柱）", "animate · flip cards · cached images", "GitHub Pages 部署", "Emily Agent 家族生态"],
      ja: ["Dart · Flutter Web", "マルチペルソナ AI 体験（タロット、風水、四柱）", "animate · flip cards · cached images", "GitHub Pages デプロイ", "Emily エージェントファミリー"],
    },
  },
  AI_start_up_database: {
    desc: {
      en: "Groq + Notion startup signal pipeline. Notion DB sync, optional Ghost CMS.",
      ko: "Groq + Notion 스타트업 시그널 파이프라인. Notion DB 동기화, Ghost CMS 옵션.",
      zh: "Groq + Notion 创业信号管道。Notion DB 同步，可选 Ghost CMS。",
      ja: "Groq + Notion スタートアップシグナルパイプライン。Notion DB 同期、Ghost CMS オプション。",
    },
  },
  global_slang_dictionary: {
    desc: {
      en: "Multilingual slang research DB (14 langs). Crawl + LLM analysis, Google Sheets.",
      ko: "다국어 슬랭 연구 DB(14개 언어). 크롤링 + LLM 분석, Google Sheets.",
      zh: "多语言俚语研究数据库（14 种语言）。爬取 + LLM 分析，Google Sheets。",
      ja: "多言語スラング研究 DB（14言語）。クロール + LLM 分析、Google Sheets。",
    },
  },
  "global-risk-war-room": {
    desc: {
      en: "Streamlit + Groq Global Risk Radar v3.0 control tower.",
      ko: "Streamlit + Groq Global Risk Radar v3.0 컨트롤 타워.",
      zh: "Streamlit + Groq Global Risk Radar v3.0 控制塔。",
      ja: "Streamlit + Groq Global Risk Radar v3.0 コントロールタワー。",
    },
  },
  slang_dictionary: {
    desc: {
      en: "Flask + Groq slang dictionary. HTML front-end, Flutter pubspec included.",
      ko: "Flask + Groq 슬랭 사전. HTML 프론트, Flutter pubspec 포함.",
      zh: "Flask + Groq 俚语词典。HTML 前端，含 Flutter pubspec。",
      ja: "Flask + Groq スラング辞書。HTML フロント、Flutter pubspec 付き。",
    },
  },
  korean_war: {
    desc: {
      en: "Korean War browser strategy simulation 1945–1953. 30 scenarios, grid tactics.",
      ko: "한국전쟁 브라우저 전략 시뮬레이션(1945–1953). 30 시나리오, 그리드 전술.",
      zh: "朝鲜战争浏览器策略模拟（1945–1953）。30 个场景，网格战术。",
      ja: "朝鮮戦争ブラウザ戦略シミュレーション（1945–1953）。30 シナリオ、グリッド戦術。",
    },
  },
  halal_plane: {
    desc: {
      en: "Halal Plane PWA — AI-powered travel companion for Muslim travelers with Amina AI (Groq), halal place finder, GPS, and world map.",
      ko: "Halal Plane PWA — Amina AI(Groq) 기반 무슬림 여행 동반 앱. 할랄 장소 검색, GPS, 월드맵.",
      zh: "Halal Plane PWA — Amina AI(Groq) 穆斯林旅行伴侣。清真地点、GPS、世界地图。",
      ja: "Halal Plane PWA — Amina AI(Groq) ムスリム旅行者向けコンパニオン。ハラールスポット、GPS、ワールドマップ。",
    },
    stackDetail: {
      en: ["HTML · JavaScript PWA (installable)", "Groq API — Amina AI travel guide persona", "Leaflet · GPS geolocation · world map", "Halal restaurants · cafes · mosques database", "Digital passport · offline-capable design", "Live: benjamin5607.github.io/halal_plane"],
      ko: ["HTML · JavaScript PWA(설치 가능)", "Groq API — Amina AI 여행 가이드 페르소나", "Leaflet · GPS · 월드맵", "할랄 레스토랑 · 카페 · 모스크 DB", "디지털 여권 · offline 설계", "Live: benjamin5607.github.io/halal_plane"],
      zh: ["HTML · JavaScript PWA", "Groq API — Amina AI 旅行向导", "Leaflet · GPS · 世界地图", "清真餐厅 · 咖啡馆 · 清真寺", "数字护照 · 离线设计", "Live: benjamin5607.github.io/halal_plane"],
      ja: ["HTML · JavaScript PWA", "Groq API — Amina AI 旅行ガイド", "Leaflet · GPS · ワールドマップ", "ハラールレストラン · カフェ · モスク", "デジタルパスポート · オフライン対応", "Live: benjamin5607.github.io/halal_plane"],
    },
  },
  drunken_plane: {
    desc: {
      en: "Single-page PWA with Leaflet, dark/gold theme.",
      ko: "Leaflet 단일 페이지 PWA, dark/gold 테마.",
      zh: "Leaflet 单页 PWA，深色/金色主题。",
      ja: "Leaflet シングルページ PWA、dark/gold テーマ。",
    },
  },
  officewar: {
    desc: {
      en: "12-stage office shoot-'em-up. Crunch narrative, KO/EN, sprite art.",
      ko: "12스테이지 오피스 슈팅. Crunch 내러티브, KO/EN, 스프라이트.",
      zh: "12 关办公室射击游戏。加班叙事，中韩双语，精灵图。",
      ja: "12 ステージオフィスシューティング。Crunch ナラティブ、KO/EN、スプライト。",
    },
  },
  saigon_class: {
    desc: {
      en: "Saigon Class single-page app, Vietnam theme, mobile UI.",
      ko: "Saigon Class 단일 페이지 앱, 베트남 테마, 모바일 UI.",
      zh: "Saigon Class 单页应用，越南主题，移动 UI。",
      ja: "Saigon Class シングルページアプリ、ベトナムテーマ、モバイル UI。",
    },
  },
  jumadeung_cinema: {
    desc: {
      en: "Interactive cinema v5: multi-act branching story, SVG assets.",
      ko: "인터랙티브 시네마 v5: 멀티 액트 분기 스토리, SVG 에셋.",
      zh: "互动影院 v5：多幕分支故事，SVG 资源。",
      ja: "インタラクティブシネマ v5：マルチアクト分岐ストーリー、SVG アセット。",
    },
  },
  "AI-Teacher-Assistant": {
    desc: {
      en: "K-Tutor Studio: Node server, Tesseract OCR, PDF/Mammoth/XLSX, YouTube transcript API.",
      ko: "K-Tutor Studio: Node server, Tesseract OCR, PDF/Mammoth/XLSX, YouTube transcript API.",
      zh: "K-Tutor Studio：Node 服务器、Tesseract OCR、PDF/Mammoth/XLSX、YouTube 字幕 API。",
      ja: "K-Tutor Studio：Node server、Tesseract OCR、PDF/Mammoth/XLSX、YouTube transcript API。",
    },
  },
  "ai-teacher-assistant-global-edition": {
    desc: {
      en: "Global AI Teacher Assistant (English UI). Tesseract, pdf.js, mammoth, xlsx.",
      ko: "글로벌 AI Teacher Assistant(영문 UI). Tesseract, pdf.js, mammoth, xlsx.",
      zh: "全球版 AI Teacher Assistant（英文 UI）。Tesseract、pdf.js、mammoth、xlsx。",
      ja: "グローバル AI Teacher Assistant（英語 UI）。Tesseract、pdf.js、mammoth、xlsx。",
    },
  },
  ai_tutorial: {
    desc: {
      en: "AI Tutorial hub + course modules, localized TOC (kids → advanced).",
      ko: "AI Tutorial 허브 + 코스 모듈, 다국어 TOC(Kids → Advanced).",
      zh: "AI 教程中心 + 课程模块，本地化目录（儿童→高级）。",
      ja: "AI Tutorial ハブ + コースモジュール、多言語 TOC（Kids → Advanced）。",
    },
  },
  quartile_coaching: {
    desc: {
      en: "React 19 + Vite 8 SLA vs quota coaching dashboard. Chart.js, Dexie, gh-pages.",
      ko: "React 19 + Vite 8 SLA vs quota 코칭 대시보드. Chart.js, Dexie, gh-pages.",
      zh: "React 19 + Vite 8 SLA 与配额教练仪表板。Chart.js、Dexie、gh-pages。",
      ja: "React 19 + Vite 8 SLA vs quota コーチングダッシュボード。Chart.js、Dexie、gh-pages。",
    },
  },
  readme_generator: {
    desc: {
      en: "Groq Llama 3.1 README generator + code review. CLI + Streamlit UI.",
      ko: "Groq Llama 3.1 README 생성 + 코드 리뷰. CLI + Streamlit UI.",
      zh: "Groq Llama 3.1 README 生成 + 代码审查。CLI + Streamlit UI。",
      ja: "Groq Llama 3.1 README 生成 + コードレビュー。CLI + Streamlit UI。",
    },
  },
  lazy_assignment: {
    desc: {
      en: "Groq vision food image captioning. structured_restaurant_data.json output.",
      ko: "Groq vision 음식 이미지 캡셔닝. structured_restaurant_data.json 출력.",
      zh: "Groq 视觉食物图像标注。structured_restaurant_data.json 输出。",
      ja: "Groq vision 食品画像キャプション。structured_restaurant_data.json 出力。",
    },
  },
  Daedongyeojido: {
    desc: {
      en: "K-Travel auto-curation web — Next.js, Playwright scraper, Gemini i18n pipeline.",
      ko: "K-Travel 자동 큐레이션 웹 — Next.js, Playwright 스크래퍼, Gemini i18n 파이프라인.",
      zh: "K-Travel 自动策展网站 — Next.js、Playwright 爬虫、Gemini 多语言流水线。",
      ja: "K-Travel 自動キュレーション Web — Next.js、Playwright スクレイパー、Gemini i18n パイプライン。",
    },
    stackDetail: {
      en: ["Next.js K-Travel curation app", "Playwright data collection", "Gemini multilingual pipeline", "Live demo on Vercel"],
      ko: ["Next.js K-Travel 큐레이션 앱", "Playwright 데이터 수집", "Gemini 다국어 파이프라인", "Vercel 라이브 데모"],
      zh: ["Next.js K-Travel 策展应用", "Playwright 数据采集", "Gemini 多语言流水线", "Vercel 在线演示"],
      ja: ["Next.js K-Travel キュレーションアプリ", "Playwright データ収集", "Gemini 多言語パイプライン", "Vercel ライブデモ"],
    },
  },
  "ai-music-producer": {
    desc: {
      en: "Zero-cost AI music planning studio with producer, lyricist, and MR director personas.",
      ko: "프로듀서·작사가·MR 감독 페르소나의 0코스트 AI 음악 기획 스튜디오.",
      zh: "制作人、作词、MR 导演三人设的零成本 AI 音乐策划工作室。",
      ja: "プロデューサー・作詞・MR 監督ペルソナのゼロコスト AI 音楽企画スタジオ。",
    },
    stackDetail: {
      en: ["3 agent personas: producer, lyricist, MR director", "Copy-ready prompts for ChatGPT, Claude, Gemini, Suno/Udio", "localStorage project save and JSON export", "GitHub Pages live studio"],
      ko: ["프로듀서·작사가·MR 감독 3인 에이전트", "ChatGPT·Claude·Gemini·Suno/Udio용 실전 프롬프트", "localStorage 저장 + JSON 내보내기", "GitHub Pages 라이브 스튜디오"],
      zh: ["制作人、作词、MR 导演三人设", "面向 ChatGPT、Claude、Gemini、Suno/Udio 的可复制提示", "localStorage 保存与 JSON 导出", "GitHub Pages 在线工作室"],
      ja: ["プロデューサー・作詞・MR 監督の3エージェント", "ChatGPT・Claude・Gemini・Suno/Udio 向け実用プロンプト", "localStorage 保存と JSON 書き出し", "GitHub Pages ライブスタジオ"],
    },
  },
  project_mcp: {
    desc: {
      en: "RAG case bank for Cisco public AI and security architectures, drafting RACI, WBS, and risk plans.",
      ko: "Cisco 공개 AI·보안 아키텍처를 PM 관점으로 검색하고 RACI, WBS, 리스크 계획을 초안하는 RAG 케이스 뱅크.",
      zh: "以项目管理视角检索 Cisco 公开 AI 与安全架构，并起草 RACI、WBS 与风险计划的 RAG 案例库。",
      ja: "Cisco 公開の AI・セキュリティ構成を PM 視点で検索し、RACI・WBS・リスク計画を起草する RAG ケースバンク。",
    },
    stackDetail: {
      en: ["Next.js case library, ask, compare, one-pager", "Supabase pgvector + local index", "PMI process groups and knowledge areas", "Live demo on Vercel"],
      ko: ["Next.js 케이스 라이브러리, ask, compare, one-pager", "Supabase pgvector + 로컬 인덱스", "PMI 프로세스 그룹과 지식 영역", "Vercel 라이브 데모"],
      zh: ["Next.js 案例库、提问、对比、一页纸", "Supabase pgvector 与本地索引", "PMI 过程组与知识领域", "Vercel 在线演示"],
      ja: ["Next.js ケースライブラリ、ask、compare、one-pager", "Supabase pgvector とローカル索引", "PMI プロセス群と知識エリア", "Vercel ライブデモ"],
    },
  },
  zerro_l10n: {
    desc: {
      en: "Zerro AI Localization TMS — AI-native CAT with catalog, TM, glossary, and QA.",
      ko: "Zerro AI 로컬라이제이션 TMS — 카탈로그, TM, 용어집, QA를 갖춘 AI-native CAT.",
      zh: "Zerro AI 本地化 TMS — 含目录、翻译记忆、术语库与质检的 AI 原生 CAT。",
      ja: "Zerro AI ローカライズ TMS — カタログ、TM、用語集、QA を備えた AI ネイティブ CAT。",
    },
  },
  "bigtech-rotk-ai-romance": {
    desc: {
      en: "IT BigTech PM strategy simulator. Vite + React, Vercel-ready.",
      ko: "IT 빅테크 PM 전략 시뮬레이터. Vite + React, Vercel 배포.",
      zh: "IT 大厂 PM 战略模拟器。Vite + React，可部署于 Vercel。",
      ja: "IT ビッグテック PM 戦略シミュレーター。Vite + React、Vercel 対応。",
    },
  },
};

function getProjectDesc(name, lang) {
  const entry = PROJECT_I18N[name];
  return entry?.desc?.[lang] || entry?.desc?.en || "";
}

function getProjectStackDetail(name, lang) {
  const entry = PROJECT_I18N[name];
  return entry?.stackDetail?.[lang] || entry?.stackDetail?.en || [];
}
