/* Robotics-Worldwide Radar Frontend */

const I18N = {
  ko: {
    tabFeed: "피드",
    tabGlobe: "3D 지구본",
    tabEda: "통계 · EDA",
    btnSync: "동기화",
    btnBackfill: "과거수집",
    btnAbout: "출처·안내",
    aboutTitle: "원본 출처 및 사이트 안내",
    aboutHtml: `
      <div class="about-section">
        <h4>📬 원본 메일링 리스트: robotics-worldwide</h4>
        <p>이 사이트의 모든 공고는 전 세계 로보틱스 연구 커뮤니티의 공식 대표 메일링 리스트인 <strong>robotics-worldwide</strong> (<code>robotics-worldwide@lists.kit.edu</code>)에 게시되는 공개 메일에서 수집됩니다.</p>
        <p>이 메일링 리스트는 독일 <strong>Karlsruhe Institute of Technology (KIT)</strong>의 Sympa 메일링 리스트 서버에서 호스팅되며, 글로벌 로보틱스 커뮤니티 모더레이터들에 의해 운영·검수됩니다. 학회 CFP, 워크숍, 박사·포닥·교원 채용, 저널 특집호, 대회·수상, 오픈소스 소식이 올라옵니다.</p>
        <div class="about-links">
          <a class="drawer-link-btn" href="https://www.lists.kit.edu/sympa/info/robotics-worldwide" target="_blank" rel="noopener">↗ 공식 안내 페이지 (KIT)</a>
          <a class="drawer-link-btn" href="https://www.lists.kit.edu/sympa/subscribe/robotics-worldwide" target="_blank" rel="noopener">✉ 메일링 리스트 구독하기</a>
          <a class="drawer-link-btn" href="https://www.lists.kit.edu/sympa/arc/robotics-worldwide" target="_blank" rel="noopener">🗂 공식 아카이브</a>
        </div>
      </div>
      <div class="about-section">
        <h4>🛰 Robotics-Worldwide Radar 소개</h4>
        <p>본 사이트는 <strong>APRL @ DGIST (김기섭)</strong>가 로보틱스 연구자들이 방대한 메일링 리스트 공고를 한눈에 탐색할 수 있도록 만든 독립적인 오픈소스 시각화 대시보드입니다.</p>
        <p>매일 1회 자동 동기화되며, 원문 내용을 변경하지 않고 세부 분류(Taxonomy), 3D 지구본 위치 매핑, 통계·EDA, 가독성 정돈(원문 토글 제공)을 지원합니다.</p>
        <div class="about-links">
          <a class="drawer-link-btn" href="https://github.com/gisbi-kim/robotics-worldwide-radar" target="_blank" rel="noopener">↗ GitHub 저장소</a>
          <a class="drawer-link-btn" href="https://team-aprl.github.io/" target="_blank" rel="noopener">↗ APRL @ DGIST</a>
        </div>
      </div>
    `,
    kpiTotal: "전체 공고",
    kpi7d: "최근 7일",
    kpiDeadlines: "예정 마감일",
    kpiCountries: "매핑 국가",
    filters: "필터",
    reset: "초기화",
    taxonomyTitle: "세부 분류 (L1 / L2)",
    allCategories: "전체 분류",
    deadlineTitle: "마감일",
    all: "전체",
    upcoming: "예정",
    soon21: "21일 이내",
    timeframeTitle: "기간",
    countryTitle: "국가",
    allCountries: "전체 국가",
    topicsTitle: "연구 토픽",
    searchPlaceholder: "제목, 기관, 토픽, 도시, 본문 검색... (/ 키)",
    sortNewest: "정렬: 최신순",
    sortDeadline: "정렬: 마감 임박순",
    colDate: "날짜",
    colTax: "분류",
    colAnn: "공고 제목 · 토픽",
    colLoc: "위치 · 기관",
    colDl: "마감일",
    itemsUnit: "건",
    noResults: "조건에 맞는 공고가 없습니다.",
    rotateOn: "⟳ 회전: 켜짐",
    rotateOff: "⟳ 회전: 꺼짐",
    globeUpcoming: "⏰ 마감 예정만",
    globeJobsAcademic: "학계·학위",
    globeJobsIndustry: "산업계 채용",
    segAcademic: "학계·학위",
    segIndustry: "산업계",
    segCfp: "학회·저널",
    resetView: "⌖ 시점 초기화",
    allHotspotsBtn: "← 전체 핫스팟",
    hotspotsTitle: (n) => `글로벌 핫스팟 (${n}건 매핑)`,
    hotspotsSub: "막대를 누르면 지역·종류별 공고가, 아래 국가를 누르면 해당 국가 전체 공고가 열립니다",
    countryPostsSub: (n) => `이 국가의 공고 ${n}건`,
    clickPinHint: "막대를 눌러 공고 보기",
    edaTimelineTitle: "주간 카테고리별 공고 추이",
    edaTimelineSub: "전체 수집 기간 주간 카테고리별 공고 발생량",
    edaTaxTitle: "세부 분류 분포 (L1 · L2)",
    edaTaxSub: "클릭하면 해당 분류 피드로 바로 이동",
    edaDlTitle: "마감 임박 보드",
    edaDlSub: "다가오는 CFP · 채용 · 어워드 · 서머스쿨",
    edaTopicsTitle: "상위 연구 토픽",
    edaTopicsSub: "막대를 클릭하면 해당 토픽으로 필터링",
    edaCountriesTitle: "상위 국가 분포",
    edaCountriesSub: "공고 발생 국가별 건수 (클릭하여 필터링)",
    edaHmTitle: "알림 도착 시간대 히트맵 (KST)",
    edaHmSub: "요일 × 시간대별(한국시간) 메일링 리스트 알림 도착 패턴",
    noDeadlines: "예정된 마감일이 없습니다.",
    days: ["월", "화", "수", "목", "금", "토", "일"],
    metaReceived: "수신 시각",
    metaSender: "발신자",
    metaLocation: "위치",
    metaOrg: "기관 / 학회",
    openInSlack: "# Slack에서 열기",
    unspecified: "미지정",
    syncedAt: (t) => `최종 동기화 ${t}`,
    themeToDark: "☾ 다크",
    themeToLight: "☀ 라이트",
    historyTitle: "수집 이력",
    historySub: "매일 자동 수집된 실행 기록과 신규 공고 내역을 확인할 수 있습니다.",
    backToFeed: "← 피드로 돌아가기",
    syncRunsTitle: "자동 수집 실행 로그",
    syncRunsSub: "실행 시각, 신규 수집 건수, 카테고리별 분포 및 수집된 공고 목록",
    dailyArrivalsTitle: "일자별 신규 공고 (최근 1년)",
    dailyArrivalsSub: "최근 1년간 날짜별로 도착한 공고 요약 · 하루 내 유형별 정렬 (클릭하여 원문 보기)",
    noSyncRuns: "아직 기록된 수집 로그가 없습니다.",
    newFetched: (n) => `+${n}건 신규`,
    totalAfter: (n) => `누적 ${n}건`,
    showingTopItems: (shown, total) => `신규 ${total}건 중 최신 ${shown}건 표시`,
    copyLink: "링크 복사",
    linkCopied: "공유 링크가 클립보드에 복사되었습니다!",
    bodyLabel: "공고 본문",
    bodyFormatted: "정돈 보기",
    bodyRaw: "원문",
    polishedNote: "✦ 줄바꿈·링크 자동 정돈 (내용 변경 없음)",
    polishedNoteTip: "메일의 줄바꿈·불릿·링크 표시만 읽기 쉽게 정돈했으며 원문 내용은 변경하지 않았습니다.",
    rawNote: "원본 플레인 텍스트",
    legalDisclaimer: "법적 고지 / 기밀 안내 접어두기",
    perPage: (n) => `${n}건씩`,
    pageRange: (a, b, total) => `${a.toLocaleString()}–${b.toLocaleString()} / 총 ${total.toLocaleString()}건`,
    prevPage: "‹ 이전",
    nextPage: "다음 ›",
  },
  en: {
    tabFeed: "Feed",
    tabGlobe: "3D Globe",
    tabEda: "EDA & Stats",
    btnSync: "Sync",
    btnBackfill: "Backfill",
    btnAbout: "About",
    aboutTitle: "About & Original Source",
    aboutHtml: `
      <div class="about-section">
        <h4>📬 Original Mailing List: robotics-worldwide</h4>
        <p>All announcements displayed here originate from <strong>robotics-worldwide</strong> (<code>robotics-worldwide@lists.kit.edu</code>), the primary moderated global mailing list for the robotics research community.</p>
        <p>It is hosted by the <strong>Karlsruhe Institute of Technology (KIT)</strong> via Sympa and moderated by volunteers from the international robotics community, distributing conference CFPs, workshops, PhD/Postdoc/faculty openings, journal special issues, competitions, awards, and open-source releases.</p>
        <div class="about-links">
          <a class="drawer-link-btn" href="https://www.lists.kit.edu/sympa/info/robotics-worldwide" target="_blank" rel="noopener">↗ Official List Info (KIT)</a>
          <a class="drawer-link-btn" href="https://www.lists.kit.edu/sympa/subscribe/robotics-worldwide" target="_blank" rel="noopener">✉ Subscribe to Mailing List</a>
          <a class="drawer-link-btn" href="https://www.lists.kit.edu/sympa/arc/robotics-worldwide" target="_blank" rel="noopener">🗂 Official Archive</a>
        </div>
      </div>
      <div class="about-section">
        <h4>🛰 About Robotics-Worldwide Radar</h4>
        <p>This site is an independent open-source visual radar and EDA dashboard maintained by <strong>APRL @ DGIST (Giseop Kim)</strong> to help researchers browse, filter, and map robotics-worldwide announcements.</p>
        <p>Announcements are synced daily and enriched with fine-grained taxonomy, geolocation on a 3D globe, deadline tracking, and readability formatting (with untouched raw text always available).</p>
        <div class="about-links">
          <a class="drawer-link-btn" href="https://github.com/gisbi-kim/robotics-worldwide-radar" target="_blank" rel="noopener">↗ GitHub Repository</a>
          <a class="drawer-link-btn" href="https://team-aprl.github.io/" target="_blank" rel="noopener">↗ APRL @ DGIST</a>
        </div>
      </div>
    `,
    kpiTotal: "Total Announcements",
    kpi7d: "Last 7 Days",
    kpiDeadlines: "Upcoming Deadlines",
    kpiCountries: "Countries Mapped",
    filters: "Filters",
    reset: "Reset",
    taxonomyTitle: "Taxonomy (L1 / L2)",
    allCategories: "All Categories",
    deadlineTitle: "Deadline",
    all: "All",
    upcoming: "Upcoming",
    soon21: "≤ 21d",
    timeframeTitle: "Timeframe",
    countryTitle: "Country",
    allCountries: "All Countries",
    topicsTitle: "Research Topics",
    searchPlaceholder: "Search title, institution, topic, city, body... (press /)",
    sortNewest: "Sort: Newest",
    sortDeadline: "Sort: Deadline Soonest",
    colDate: "Date",
    colTax: "Taxonomy",
    colAnn: "Announcement & Topics",
    colLoc: "Location / Org",
    colDl: "Deadline",
    itemsUnit: "items",
    noResults: "No matching announcements found.",
    rotateOn: "⟳ Rotate: ON",
    rotateOff: "⟳ Rotate: OFF",
    globeUpcoming: "⏰ Open Deadlines",
    globeJobsAcademic: "Academic Jobs",
    globeJobsIndustry: "Industry Jobs",
    segAcademic: "Academic",
    segIndustry: "Industry",
    segCfp: "CFP / Events",
    resetView: "⌖ Reset View",
    allHotspotsBtn: "← All Hotspots",
    hotspotsTitle: (n) => `Global Hotspots (${n} mapped)`,
    hotspotsSub: "Select a bar for local posts by category or a country below for all its posts.",
    countryPostsSub: (n) => `${n} announcement(s) from this country`,
    clickPinHint: "Click bar to view posts",
    edaTimelineTitle: "Weekly Announcement Volume by Category",
    edaTimelineSub: "Full-history weekly announcement volume by category",
    edaTaxTitle: "Fine-Grained Taxonomy (L1 & L2)",
    edaTaxSub: "Click any category or subcategory to filter Feed",
    edaDlTitle: "Upcoming Deadlines Board",
    edaDlSub: "Upcoming CFPs · Jobs · Awards · Summer Schools",
    edaTopicsTitle: "Top Research Topics",
    edaTopicsSub: "Click any bar to filter Feed by topic",
    edaCountriesTitle: "Top Countries",
    edaCountriesSub: "Announcements by country (click to filter)",
    edaHmTitle: "Posting Activity Heatmap (KST)",
    edaHmSub: "Day-of-week × hour-of-day (KST) arrival pattern",
    noDeadlines: "No upcoming deadlines detected.",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    metaReceived: "Received",
    metaSender: "Sender",
    metaLocation: "Location",
    metaOrg: "Institution / Venue",
    openInSlack: "# Open in Slack",
    unspecified: "Unspecified",
    syncedAt: (t) => `Last synced ${t}`,
    themeToDark: "☾ Dark",
    themeToLight: "☀ Light",
    historyTitle: "Sync History",
    historySub: "Daily automated collection runs and newly captured announcements.",
    backToFeed: "← Back to Feed",
    syncRunsTitle: "Automated Sync Runs",
    syncRunsSub: "Timestamp, new items fetched, category breakdown, and captured posts",
    dailyArrivalsTitle: "Daily Arrivals (Last 1 Year)",
    dailyArrivalsSub: "Announcements grouped by date over the last 1 year, sorted by category within each day (click to inspect)",
    noSyncRuns: "No sync runs recorded yet.",
    newFetched: (n) => `+${n} new`,
    totalAfter: (n) => `${n} total`,
    showingTopItems: (shown, total) => `Showing latest ${shown} of ${total} new items`,
    copyLink: "Copy link",
    linkCopied: "Shareable link copied to clipboard!",
    bodyLabel: "Announcement Body",
    bodyFormatted: "Polished",
    bodyRaw: "Raw",
    polishedNote: "✦ Auto-formatted (text unaltered)",
    polishedNoteTip: "Line wraps, bullets, and links are normalized for readability without changing the original wording.",
    rawNote: "Original plain text",
    legalDisclaimer: "Legal / Confidentiality Disclaimer",
    perPage: (n) => `${n} / page`,
    pageRange: (a, b, total) => `${a.toLocaleString()}–${b.toLocaleString()} of ${total.toLocaleString()}`,
    prevPage: "‹ Prev",
    nextPage: "Next ›",
  },
};

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "ko" || urlLang === "en") return urlLang;

  const saved = localStorage.getItem("rw_lang");
  if (saved === "ko" || saved === "en") return saved;

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Seoul" || tz === "ROK") return "ko";
  } catch {}
  const navLangs = [navigator.language, ...(navigator.languages || [])].filter(Boolean);
  if (navLangs.some((l) => String(l).toLowerCase().startsWith("ko"))) return "ko";
  return "en";
}

async function maybeDetectKoreaByIp() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("lang") || localStorage.getItem("rw_lang") || state.lang === "ko") return;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2500);
    const res = await fetch("https://api.country.is/", { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.country === "KR" && !localStorage.getItem("rw_lang")) {
      applyLanguage("ko", false);
    }
  } catch {}
}

const state = {
  view: "feed",
  mode: "static", // auto-detected: "api" (local server.py) or "static" (GitHub Pages)
  allPosts: [],
  allPostsByTs: new Map(),
  rawGlobeData: null,
  syncLog: [],
  theme: localStorage.getItem("rw_theme") || "light",
  lang: detectInitialLang(),
  bodyMode: "polished",
  selectedTs: null,
  lastStatus: null,
  feedItems: [],
  taxonomy: {},
  stats: null,
  globeData: null,
  globeBars: [],
  globeInstance: null,
  globeAutoRotate: true,
  globeL1: "",
  globeUpcoming: false,
  globeLoc: "", // "" (All Hotspots), "country:<Country>", or a local category bar
  edaTopicSeg: "all",
  charts: {},
  filters: {
    q: "",
    l1: "",
    l2: "",
    topic: "",
    country: "",
    deadline: "",
    days: 0,
    sort: "newest",
  },
  page: 1,
  pageSize: Number(localStorage.getItem("rw_page_size") || "100") || 100,
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function countryFlag(cc) {
  if (!cc || cc.length !== 2 || cc === "EU") return "🌐";
  return cc.toUpperCase().replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

const COUNTRY_NAME_TO_CC = {
  "United States": "US", "United Kingdom": "GB", "Germany": "DE", "Canada": "CA",
  "Italy": "IT", "France": "FR", "Australia": "AU", "Netherlands": "NL",
  "South Korea": "KR", "Switzerland": "CH", "Spain": "ES", "Japan": "JP",
  "Sweden": "SE", "China": "CN", "Austria": "AT", "Denmark": "DK",
  "Belgium": "BE", "Finland": "FI", "Singapore": "SG", "Portugal": "PT",
  "Norway": "NO", "Greece": "GR", "Croatia": "HR", "Ireland": "IE",
  "Israel": "IL", "Hong Kong": "HK", "Taiwan": "TW", "Brazil": "BR",
  "India": "IN", "Poland": "PL", "Czechia": "CZ", "Hungary": "HU",
  "Estonia": "EE", "Cyprus": "CY", "Luxembourg": "LU", "New Zealand": "NZ",
  "Saudi Arabia": "SA", "UAE": "AE", "Turkey": "TR", "Mexico": "MX",
  "Chile": "CL", "Europe": "EU",
};

function flagForCountry(countryName) {
  if (!countryName) return "";
  const cc = COUNTRY_NAME_TO_CC[countryName] || state.preview?.country_codes[countryName];
  if (cc) return countryFlag(cc);
  const found = (state.allPosts || []).find((p) => p.country === countryName && p.country_code);
  return countryFlag(found?.country_code || "");
}

function l1Color(l1) {
  if (state.theme === "light") {
    const lightMap = {
      Jobs: "#0284c7",
      Meetings: "#7c3aed",
      Journals: "#059669",
      News: "#d97706",
      Software: "#e11d48",
    };
    return lightMap[l1] || "#475569";
  }
  return state.taxonomy[l1]?.color || "#94a3b8";
}

function t(key) {
  return (I18N[state.lang] || I18N.ko)[key] ?? key;
}

function l1Display(l1) {
  const meta = state.taxonomy[l1];
  if (!meta) return l1;
  return state.lang === "ko" ? meta.ko : l1;
}

function l2Display(l1, l2) {
  const meta = state.taxonomy[l1];
  if (!meta) return l2;
  return state.lang === "ko" ? (meta.subcategories?.[l2] || l2) : l2;
}

function applyLanguage(lang, persist = true) {
  state.lang = lang;
  document.documentElement.lang = lang;
  if (persist) localStorage.setItem("rw_lang", lang);
  $$(".lang-opt").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  $$("[data-i18n]").forEach((el) => {
    const val = t(el.dataset.i18n);
    if (typeof val === "string") el.textContent = val;
  });
  $("#searchInput").placeholder = t("searchPlaceholder");
  $("#btnToggleRotate").textContent = state.globeAutoRotate ? t("rotateOn") : t("rotateOff");
  const gUp = $("#btnGlobeUpcoming");
  if (gUp) {
    gUp.textContent = t("globeUpcoming");
    gUp.classList.toggle("active", state.globeUpcoming);
  }
  $("#btnResetGlobe").textContent = t("resetView");
  $("#btnInspectorReset").textContent = t("allHotspotsBtn");
  const psSel = $("#pageSizeSelect");
  if (psSel) {
    Array.from(psSel.options).forEach((opt) => {
      opt.textContent = t("perPage")(Number(opt.value));
    });
    psSel.value = String(state.pageSize);
  }
  const themeBtn = $("#btnTheme");
  if (themeBtn) themeBtn.textContent = state.theme === "light" ? t("themeToDark") : t("themeToLight");
  const aboutBody = $("#aboutModalBody");
  if (aboutBody) aboutBody.innerHTML = t("aboutHtml");
  if (state.lastStatus) renderSyncStatus(state.lastStatus);
  syncUrlState(false);
  if (state.stats) {
    renderFilterRail(state.stats);
    loadFeed();
    if (state.view === "eda") renderEDA();
    if (state.view === "history") renderHistory();
    if (state.view === "globe" && state.globeData) {
      renderGlobeControls();
      restoreGlobeSelection();
    }
    if (state.selectedTs) openDetailDrawer(state.selectedTs);
  }
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("rw_theme", theme);
  const btn = $("#btnTheme");
  if (btn) btn.textContent = theme === "light" ? t("themeToDark") : t("themeToLight");
  if (state.globeInstance) {
    state.globeInstance
      .pointColor((d) => l1Color(d.category))
      .globeImageUrl(
        theme === "light"
          ? "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          : "https://unpkg.com/three-globe/example/img/earth-night.jpg"
      )
      .backgroundColor(theme === "light" ? "#dbe4f0" : "#04070f")
      .atmosphereColor(theme === "light" ? "#0284c7" : "#38bdf8");
    const stage = $(".globe-stage");
    if (stage) stage.style.background = theme === "light" ? "#dbe4f0" : "#04070f";
  }
  if (state.stats) {
    renderFilterRail(state.stats);
    loadFeed();
    if (state.view === "eda") renderEDA();
    if (state.view === "globe" && state.globeData) {
      renderGlobeControls();
      restoreGlobeSelection();
    }
  }
}

function daysUntil(isoDate) {
  if (!isoDate) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(isoDate + "T00:00:00");
  return Math.round((target - today) / 86400000);
}

function deadlineBadge(isoDate) {
  if (!isoDate) return `<span style="color:var(--text-muted)">—</span>`;
  const d = daysUntil(isoDate);
  if (d < 0) return `<span class="deadline-pill dl-past">${isoDate.slice(5)}</span>`;
  if (d <= 14) return `<span class="deadline-pill dl-urgent">D-${d} · ${isoDate.slice(5)}</span>`;
  if (d <= 30) return `<span class="deadline-pill dl-soon">D-${d} · ${isoDate.slice(5)}</span>`;
  return `<span class="deadline-pill dl-normal">${isoDate.slice(5)}</span>`;
}

function formatShortDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}/${mm}/${dd}`;
}

function showToast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(el._timer);
  el._timer = setTimeout(() => (el.hidden = true), 4500);
}

async function api(path, opts = {}) {
  const res = await fetch(path, opts);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// ---------------------------------------------------------------------------
// URL State Sync (shareable deep links for view, filters, post, and lang)
// ---------------------------------------------------------------------------
let _suppressUrlSync = false;

function syncUrlState(push = false) {
  if (_suppressUrlSync) return;
  const params = new URLSearchParams();
  if (state.view && state.view !== "feed") params.set("view", state.view);
  const f = state.filters;
  if (f.l1) params.set("l1", f.l1);
  if (f.l2) params.set("l2", f.l2);
  if (f.topic) params.set("topic", f.topic);
  if (f.country) params.set("country", f.country);
  if (f.deadline) params.set("deadline", f.deadline);
  if (f.days) params.set("days", String(f.days));
  if (f.sort && f.sort !== "newest") params.set("sort", f.sort);
  if (f.q) params.set("q", f.q);
  if (state.page > 1) params.set("page", String(state.page));
  if (state.pageSize !== 100) params.set("size", String(state.pageSize));
  if (state.view === "globe" && state.globeL1) params.set("gl1", state.globeL1);
  if (state.view === "globe" && state.globeUpcoming) params.set("gdl", "1");
  if (state.view === "globe" && state.globeLoc) params.set("gloc", state.globeLoc);
  if (state.selectedTs) params.set("post", state.selectedTs);
  if (state.lang && state.lang !== "en") params.set("lang", state.lang);

  const qs = params.toString();
  const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  const currentUrl = `${window.location.pathname}${window.location.search}`;
  if (nextUrl === currentUrl) return;
  if (push) {
    window.history.pushState(null, "", nextUrl);
  } else {
    window.history.replaceState(null, "", nextUrl);
  }
}

function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "en" || urlLang === "ko") {
    state.lang = urlLang;
  }
  const v = params.get("view");
  state.view = ["feed", "globe", "eda", "history"].includes(v) ? v : "feed";
  state.filters = {
    q: params.get("q") || "",
    l1: params.get("l1") || "",
    l2: params.get("l2") || "",
    topic: params.get("topic") || "",
    country: params.get("country") || "",
    deadline: params.get("deadline") || "",
    days: Number(params.get("days") || "0") || 0,
    sort: params.get("sort") === "deadline" ? "deadline" : "newest",
  };
  state.globeL1 = params.get("gl1") || "";
  state.globeUpcoming = params.get("gdl") === "1";
  state.globeLoc = params.get("gloc") || "";
  state.selectedTs = params.get("post") || null;
  state.page = Math.max(1, Number(params.get("page") || "1") || 1);
  const urlSize = Number(params.get("size") || "0");
  if ([50, 100, 200, 500].includes(urlSize)) state.pageSize = urlSize;
  $("#searchInput").value = state.filters.q;
  if ($("#pageSizeSelect")) $("#pageSizeSelect").value = String(state.pageSize);
}

function goHome() {
  state.filters = { q: "", l1: "", l2: "", topic: "", country: "", deadline: "", days: 0, sort: "newest" };
  state.page = 1;
  state.globeL1 = "";
  state.globeUpcoming = false;
  state.globeLoc = "";
  $("#searchInput").value = "";
  closeDetailDrawer(false);
  switchView("feed", false);
  syncFilterChipsUI();
  if (state.stats) renderFilterRail(state.stats);
  loadFeed(false);
  syncUrlState(true);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------------------------------------------------------------------------
// View switching
// ---------------------------------------------------------------------------
function switchView(view, updateUrl = true) {
  state.view = view;
  $$(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  $("#syncMeta").classList.toggle("active", view === "history");
  $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${view}`));

  if (view === "globe") {
    initOrUpdateGlobe();
  } else if (view === "eda") {
    renderEDA();
  } else if (view === "history") {
    renderHistory();
  }
  if (updateUrl) syncUrlState(true);
}

// ---------------------------------------------------------------------------
// Loaders (auto-supports both GitHub Pages static JSON and local /api server)
// ---------------------------------------------------------------------------
// Share in-flight requests across rapid clicks. Failed loads can be retried.
const resources = new Map();
function once(key, load) {
  if (!resources.has(key)) {
    resources.set(key, load().catch(error => {
      resources.delete(key);
      console.error(error);
      showToast(state.lang === "ko" ? "불러오지 못했습니다. 다시 시도해 주세요." : "Loading failed. Please retry.");
      return false;
    }));
  }
  return resources.get(key);
}

function loadLibrary(name, src) {
  return once(name, () => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => window[name] ? resolve(true) : reject(new Error(name));
    script.onerror = () => reject(new Error(src));
    document.head.append(script);
  }));
}

function ensurePosts() {
  return once("posts", async () => {
    const message = state.lang === "ko" ? "전체 공고를 불러오는 중…" : "Loading all announcements…";
    const timer = setTimeout(() => showToast(message), 250);
    const posts = await api("./data/posts.json").finally(() => {
      clearTimeout(timer);
      if ($("#toast").textContent === message) $("#toast").hidden = true;
    });
    state.allPosts = posts;
    state.allPostsByTs = new Map(posts.map(p => [p.ts, p]));
    state.preview = null;
    return true;
  });
}

function canUsePreview() {
  const f = state.filters;
  return state.preview && state.page === 1 && state.pageSize <= 100 &&
    f.sort === "newest" && !f.q && !f.l1 && !f.l2 && !f.topic &&
    !f.country && !f.deadline && !f.days;
}

async function detectMode() {
  if (location.hostname.endsWith(".github.io")) return "static";
  try {
    const res = await fetch("/api/status", { cache: "no-store" });
    if (res.ok) {
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) return "api";
    }
  } catch {}
  return "static";
}

function filterStaticPosts() {
  const f = state.filters;
  const q = (f.q || "").toLowerCase();
  const todayStr = new Date().toISOString().slice(0, 10);
  const soonStr = new Date(Date.now() + 21 * 86400000).toISOString().slice(0, 10);
  const cutoffTs = f.days > 0 ? (Date.now() - f.days * 86400000) / 1000 : 0;

  let items = state.allPosts.filter((p) => {
    if (f.l1 && p.l1_category !== f.l1) return false;
    if (f.l2 && p.l2_subcategory !== f.l2) return false;
    if (f.topic && !(p.topics || []).includes(f.topic)) return false;
    if (f.country && p.country !== f.country) return false;
    if (f.deadline === "upcoming" && (!p.deadline || p.deadline < todayStr)) return false;
    if (f.deadline === "soon" && (!p.deadline || p.deadline < todayStr || p.deadline > soonStr)) return false;
    if (cutoffTs && p.ts_float < cutoffTs) return false;
    if (q) {
      const hay = `${p.title} ${p.institution} ${p.country} ${p.city} ${p.sender} ${(p.topics || []).join(" ")} ${p.body || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (f.sort === "deadline") {
    items = [...items].sort((a, b) => {
      const aOk = a.deadline && a.deadline >= todayStr;
      const bOk = b.deadline && b.deadline >= todayStr;
      if (aOk !== bOk) return aOk ? -1 : 1;
      if (aOk && bOk && a.deadline !== b.deadline) return a.deadline.localeCompare(b.deadline);
      return b.ts_float - a.ts_float;
    });
  }
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
  if (state.page > totalPages) state.page = totalPages;
  const start = (state.page - 1) * state.pageSize;
  return { total, items: items.slice(start, start + state.pageSize) };
}

function matchesGlobeFilter(p, l1Filter) {
  if (!l1Filter) return true;
  if (l1Filter === "Jobs:academic") return p.l1_category === "Jobs" && p.l2_subcategory !== "Industry / Engineer";
  if (l1Filter === "Jobs:industry") return p.l1_category === "Jobs" && p.l2_subcategory === "Industry / Engineer";
  return p.l1_category === l1Filter;
}

function groupGlobeByCountry(data) {
  const countries = new Map();
  let total_mapped = 0;
  for (const c of data.clusters) {
    // Region-only announcements have no country to pin.
    if (!c.country || c.country_code === "EU" || c.country === "Europe") continue;
    let group = countries.get(c.country);
    if (!group) {
      group = {
        country: c.country, country_code: c.country_code, label: c.country,
        lat: c.lat, lng: c.lng, total: 0, by_l1: {}, posts: [],
      };
      countries.set(c.country, group);
    }
    // Prefer the country coordinates, falling back to the busiest city.
    if (!c.city) {
      group.lat = c.lat;
      group.lng = c.lng;
    }
    group.total += c.total;
    total_mapped += c.total;
    for (const [category, count] of Object.entries(c.by_l1)) {
      group.by_l1[category] = (group.by_l1[category] || 0) + count;
    }
    for (const post of c.posts) group.posts.push({ ...post, _city: c.city });
  }
  const clusters = [...countries.values()].sort((a, b) => b.total - a.total);
  for (const group of clusters) {
    group.posts.sort((a, b) => Number(b.ts) - Number(a.ts));
  }
  return { total_mapped, clusters };
}

// Multiple campuses in one city can have slightly different coordinates.
function mergeCityLocations(clusters) {
  const cities = new Map();
  for (const c of clusters) {
    if (!cities.has(c.label)) cities.set(c.label, { ...c, total: 0, by_l1: {}, posts: [] });
    const city = cities.get(c.label);
    city.posts.push(...c.posts);
    city.total += c.total;
    for (const [category, count] of Object.entries(c.by_l1)) {
      city.by_l1[category] = (city.by_l1[category] || 0) + count;
      if (city.by_l1[category] > (city.by_l1[city.dominant_l1] || 0)) city.dominant_l1 = category;
    }
  }
  for (const city of cities.values()) city.posts.sort((a, b) => Number(b.ts) - Number(a.ts));
  return [...cities.values()].sort((a, b) => b.total - a.total);
}

// Keep nearby category bars side by side, centered on the source coordinate.
function locationBars(locations) {
  const order = Object.keys(state.taxonomy);
  return locations.flatMap((location) => {
    const categories = Object.keys(location.by_l1).sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const scale = Math.max(0.25, Math.cos(location.lat * Math.PI / 180));
    return categories.map((category, i) => ({
      location, category, total: location.by_l1[category],
      key: `bar:${location.label}:${category}`,
      lat: location.lat,
      lng: location.lng + (i - (categories.length - 1) / 2) * 0.76 / scale,
    }));
  });
}

function filterStaticGlobe(l1Filter, upcomingOnly) {
  if (!l1Filter && !upcomingOnly) return state.rawGlobeData;
  const todayStr = new Date().toISOString().slice(0, 10);
  const clusters = [];
  let totalMapped = 0;
  for (const c of state.rawGlobeData.clusters) {
    const posts = c.posts.filter((p) => {
      if (!matchesGlobeFilter(p, l1Filter)) return false;
      if (upcomingOnly && (!p.deadline || p.deadline < todayStr)) return false;
      return true;
    });
    if (!posts.length) continue;
    totalMapped += posts.length;
    const by_l1 = {};
    for (const p of posts) by_l1[p.l1_category] = (by_l1[p.l1_category] || 0) + 1;
    const dominant_l1 = Object.entries(by_l1).sort((a, b) => b[1] - a[1])[0][0];
    clusters.push({
      ...c,
      total: posts.length,
      by_l1,
      dominant_l1,
      posts,
    });
  }
  clusters.sort((a, b) => b.total - a.total);
  return { total_mapped: totalMapped, clusters };
}

async function loadBootstrap() {
  state.mode = await detectMode();
  const isStatic = state.mode === "static";
  $("#btnSync").hidden = isStatic;
  $("#btnBackfill").hidden = isStatic;

  if (isStatic) {
    const status = await api("./data/status.json");
    state.preview = status.preview;
    // Older exports still work, including local static mirrors.
    if (!state.preview) {
      const [taxonomy, stats] = await Promise.all([
        api("./data/taxonomy.json"), api("./data/stats.json"),
      ]);
      Object.assign(state, { taxonomy, stats });
    } else {
      state.taxonomy = state.preview.taxonomy;
      state.stats = state.preview.stats;
    }
    const stats = state.stats;
    renderKPIs(stats.kpis);
    renderSyncStatus(status);
    renderFilterRail(stats);
    await loadFeed();
  } else {
    const [taxonomy, stats, status] = await Promise.all([
      api("/api/taxonomy"),
      api("/api/stats"),
      api("/api/status"),
    ]);
    state.taxonomy = taxonomy;
    state.stats = stats;
    renderKPIs(stats.kpis);
    renderSyncStatus(status);
    renderFilterRail(stats);
    await loadFeed();
    connectSSE();
  }
  if (state.view === "eda") renderEDA();
  if (state.view === "globe") initOrUpdateGlobe();
  if (state.view === "history") renderHistory();
  if (state.selectedTs) {
    openDetailDrawer(state.selectedTs, false);
  }
}

function renderKPIs(kpis) {
  $("#kpiTotal").textContent = kpis.total.toLocaleString();
  $("#kpi7d").textContent = kpis.last_7d.toLocaleString();
  $("#kpiDeadlines").textContent = kpis.upcoming_deadlines.toLocaleString();
  $("#kpiCountries").textContent = `${kpis.countries} (${kpis.mapped})`;
}

function formatFullDateTime(iso) {
  const dt = new Date(iso);
  const yyyy = dt.getFullYear();
  const mo = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  const hh = String(dt.getHours()).padStart(2, "0");
  const mm = String(dt.getMinutes()).padStart(2, "0");
  return state.lang === "ko"
    ? `${yyyy}년 ${mo}월 ${dd}일 ${hh}:${mm}`
    : `${yyyy}-${mo}-${dd} ${hh}:${mm}`;
}

function renderSyncStatus(status) {
  state.lastStatus = status;
  if (status.last_sync_at) {
    $("#syncMeta").textContent = t("syncedAt")(formatFullDateTime(status.last_sync_at));
  } else {
    $("#syncMeta").textContent = status.status;
  }
}

// ---------------------------------------------------------------------------
// Filter Rail & Feed
// ---------------------------------------------------------------------------
function renderFilterRail(stats) {
  // Taxonomy tree
  const tree = $("#taxonomyTree");
  let html = `
    <button class="tax-l1-btn ${!state.filters.l1 && !state.filters.l2 ? "active" : ""}" data-l1="" data-l2="">
      <span class="tax-left"><span class="dot" style="background:#cbd5e1"></span><span>${esc(t("allCategories"))}</span></span>
      <span class="count-pill">${stats.kpis.total}</span>
    </button>
  `;
  for (const [l1, meta] of Object.entries(state.taxonomy)) {
    const count = stats.l1_counts[l1] || 0;
    const isL1Active = state.filters.l1 === l1 && !state.filters.l2;
    html += `
      <button class="tax-l1-btn ${isL1Active ? "active" : ""}" data-l1="${esc(l1)}" data-l2="">
        <span class="tax-left"><span class="dot" style="background:${l1Color(l1)}"></span><span>${esc(l1Display(l1))}</span></span>
        <span class="count-pill">${count}</span>
      </button>
      <div class="tax-l2-list">
    `;
    const subCounts = stats.l2_counts[l1] || {};
    for (const [l2] of Object.entries(meta.subcategories)) {
      const sc = subCounts[l2] || 0;
      const isL2Active = state.filters.l2 === l2;
      html += `
        <button class="tax-l2-btn ${isL2Active ? "active" : ""}" data-l1="${esc(l1)}" data-l2="${esc(l2)}" title="${esc(l2)}">
          <span class="tax-left"><span>${esc(l2Display(l1, l2))}</span></span>
          <span class="count-pill">${sc}</span>
        </button>
      `;
    }
    html += `</div>`;
  }
  tree.innerHTML = html;
  tree.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filters.l1 = btn.dataset.l1;
      state.filters.l2 = btn.dataset.l2;
      state.page = 1;
      renderFilterRail(state.stats);
      loadFeed();
    });
  });

  // Country dropdown
  const sel = $("#countrySelect");
  const curCountry = state.filters.country;
  sel.innerHTML = `<option value="">🌐 ${esc(t("allCountries"))} (${stats.kpis.countries})</option>` +
    stats.countries.map(([c, n]) => `<option value="${esc(c)}" ${c === curCountry ? "selected" : ""}>${flagForCountry(c)} ${esc(c)} (${n})</option>`).join("");

  // Topic chips
  const topicBox = $("#topicChips");
  topicBox.innerHTML = stats.topics.map(([t, n]) => `
    <button class="chip ${state.filters.topic === t ? "active" : ""}" data-topic="${esc(t)}">${esc(t)} <span style="opacity:.6">${n}</span></button>
  `).join("");
  topicBox.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filters.topic = state.filters.topic === btn.dataset.topic ? "" : btn.dataset.topic;
      state.page = 1;
      renderFilterRail(state.stats);
      loadFeed();
    });
  });
}

function renderActiveFilterPills() {
  const f = state.filters;
  const pills = [];
  if (f.l1) pills.push({ label: `Category: ${f.l1}`, clear: () => { f.l1 = ""; f.l2 = ""; } });
  if (f.l2) pills.push({ label: `Subcategory: ${f.l2}`, clear: () => { f.l2 = ""; } });
  if (f.topic) pills.push({ label: `Topic: ${f.topic}`, clear: () => { f.topic = ""; } });
  if (f.country) pills.push({ label: `Country: ${flagForCountry(f.country)} ${f.country}`, clear: () => { f.country = ""; } });
  if (f.deadline) pills.push({ label: `Deadline: ${f.deadline}`, clear: () => { f.deadline = ""; } });
  if (f.days) pills.push({ label: `Last ${f.days}d`, clear: () => { f.days = 0; } });
  if (f.q) pills.push({ label: `Query: "${f.q}"`, clear: () => { f.q = ""; $("#searchInput").value = ""; } });

  const box = $("#activeFilters");
  box.innerHTML = pills.map((p, i) => `<span class="active-pill">${esc(p.label)} <button data-idx="${i}">×</button></span>`).join("");
  box.querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", () => {
      pills[Number(b.dataset.idx)].clear();
      state.page = 1;
      syncFilterChipsUI();
      renderFilterRail(state.stats);
      loadFeed();
    });
  });
}

function syncFilterChipsUI() {
  $$("#deadlineChips .chip").forEach((c) => c.classList.toggle("active", c.dataset.deadline === state.filters.deadline));
  $$("#daysChips .chip").forEach((c) => c.classList.toggle("active", Number(c.dataset.days) === state.filters.days));
  $("#countrySelect").value = state.filters.country;
  $("#sortSelect").value = state.filters.sort;
  $("#btnClearSearch").hidden = !state.filters.q;
}

async function loadFeed(updateUrl = true) {
  renderActiveFilterPills();
  if (updateUrl) syncUrlState(false);
  let data;
  if (state.mode === "static") {
    if (canUsePreview()) {
      data = { total: state.stats.kpis.total, items: state.preview.items.slice(0, state.pageSize) };
    } else {
      if (!await ensurePosts()) return;
      data = filterStaticPosts();
    }
  } else {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(state.filters)) {
      if (v !== "" && v !== 0 && v !== null) params.set(k, String(v));
    }
    params.set("limit", String(state.pageSize));
    params.set("offset", String((state.page - 1) * state.pageSize));
    data = await api(`/api/posts?${params.toString()}`);
  }
  state.feedItems = data.items || [];
  $("#resultCount").textContent = `${data.total.toLocaleString()} ${t("itemsUnit")}`;
  renderPagination(data.total);

  const tbody = $("#feedBody");
  if (!data.items.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">${esc(t("noResults"))}</td></tr>`;
    return;
  }

  tbody.innerHTML = data.items.map((item) => {
    const color = l1Color(item.l1_category);
    const locStr = item.city && item.country
      ? `${countryFlag(item.country_code)} ${esc(item.city)}, ${esc(item.country)}`
      : item.country
        ? `${countryFlag(item.country_code)} ${esc(item.country)}`
        : `<span style="color:var(--text-muted)">—</span>`;
    const topicsHtml = (item.topics || []).slice(0, 3).map((t) => `<span class="topic-tag">${esc(t)}</span>`).join("");
    const selClass = state.selectedTs === item.ts ? "selected-row" : "";
    return `
      <tr data-ts="${esc(item.ts)}" class="${selClass}">
        <td class="col-date">${formatShortDate(item.created_at)}</td>
        <td>
          <div class="tax-stack">
            <span class="l1-badge" style="background:${color}22; color:${color}; border:1px solid ${color}44">${esc(l1Display(item.l1_category))}</span>
            <span class="l2-sub" title="${esc(l2Display(item.l1_category, item.l2_subcategory))}">${esc(l2Display(item.l1_category, item.l2_subcategory))}</span>
          </div>
        </td>
        <td>
          <div class="post-title" title="${esc(item.title)}">${esc(item.title)}</div>
          ${topicsHtml ? `<div class="topic-row">${topicsHtml}</div>` : ""}
        </td>
        <td>
          <div class="loc-main">${locStr}</div>
          ${item.institution ? `<div class="loc-org">${esc(item.institution)}</div>` : ""}
        </td>
        <td>${deadlineBadge(item.deadline)}</td>
      </tr>
    `;
  }).join("");

  tbody.querySelectorAll("tr[data-ts]").forEach((tr) => {
    tr.addEventListener("click", () => openDetailDrawer(tr.dataset.ts));
  });
}

function renderPagination(total) {
  const bar = $("#paginationBar");
  if (!bar) return;
  if (!total) {
    bar.innerHTML = "";
    return;
  }
  const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
  const cur = Math.min(state.page, totalPages);
  const start = (cur - 1) * state.pageSize + 1;
  const end = Math.min(total, cur * state.pageSize);

  const pages = [];
  const addPage = (p) => { if (!pages.includes(p)) pages.push(p); };
  addPage(1);
  for (let p = Math.max(2, cur - 2); p <= Math.min(totalPages - 1, cur + 2); p++) addPage(p);
  if (totalPages > 1) addPage(totalPages);

  let btns = `<button class="page-btn" data-p="${cur - 1}" ${cur <= 1 ? "disabled" : ""}>${esc(t("prevPage"))}</button>`;
  let prev = 0;
  for (const p of pages) {
    if (prev && p - prev > 1) btns += `<span class="page-ellipsis">…</span>`;
    btns += `<button class="page-btn ${p === cur ? "active" : ""}" data-p="${p}">${p}</button>`;
    prev = p;
  }
  btns += `<button class="page-btn" data-p="${cur + 1}" ${cur >= totalPages ? "disabled" : ""}>${esc(t("nextPage"))}</button>`;

  bar.innerHTML = `
    <span class="pagination-info">${esc(t("pageRange")(start, end, total))}</span>
    <div class="pagination-controls">${btns}</div>
  `;
  bar.querySelectorAll(".page-btn[data-p]").forEach((b) => {
    b.addEventListener("click", () => {
      const nextP = Number(b.dataset.p);
      if (nextP < 1 || nextP > totalPages || nextP === state.page) return;
      state.page = nextP;
      loadFeed();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

// ---------------------------------------------------------------------------
// Detail Drawer & Polished Email Formatter
// ---------------------------------------------------------------------------
function shortUrlLabel(rawUrl) {
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.replace(/^www\./, "");
    const path = u.pathname.replace(/\/$/, "");
    if (!path || path === "") return host;
    const shortPath = path.length > 26 ? path.slice(0, 24) + "…" : path;
    return `${host}${shortPath}`;
  } catch {
    return rawUrl.length > 36 ? rawUrl.slice(0, 34) + "…" : rawUrl;
  }
}

function formatInlineRich(text) {
  // 1. Pre-normalize angle-bracket duplicate URLs & mailto patterns before escaping
  let s = String(text || "");
  // Deduplicate "<https://foo>, https://foo" or "<https://foo> https://foo"
  s = s.replace(/<(https?:\/\/[^>\s]+)>[,\s]*\1/gi, "$1");
  // Turn "Word<https://...>" into "Word <https://...>" so word & link separate cleanly
  s = s.replace(/([^\s<])<(https?:\/\/[^>\s]+)>/gi, "$1 $2");
  s = s.replace(/<(https?:\/\/[^>\s]+)>/gi, "$1");
  // Deduplicate "email@x.com <mailto:email@x.com>"
  s = s.replace(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\s*<mailto:\1>/gi, "$1");
  s = s.replace(/<mailto:([^>\s]+)>/gi, "$1");
  // Remove mailing list boilerplate artifacts like "[robotics-worldwide]"
  s = s.replace(/\s+\*/g, " *");

  // 2. Escape HTML
  s = esc(s);

  // 3. Bold *text* (only clean single-line emphasis, avoiding stray asterisks)
  s = s.replace(/(^|[\s(])\*([^*\n]{2,90}?)\*(?=[\s.,;:!?)}\]]|$)/g, "$1<strong>$2</strong>");

  // 4. Replace URLs with clean inline pill links
  s = s.replace(/(https?:\/\/[^\s<>"')]+)/gi, (match) => {
    const clean = match.replace(/[.,;:!?)]+$/, "");
    const trail = match.slice(clean.length);
    return `<a class="inline-link" href="${clean}" target="_blank" rel="noopener" title="${clean}">${esc(shortUrlLabel(clean))} ↗</a>${trail}`;
  });

  // 5. Replace email addresses with mailto links (avoid touching already-linked hrefs)
  s = s.replace(/(^|[\s(>:])([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g, (m, pre, addr) => {
    return `${pre}<a class="inline-mail" href="mailto:${addr}">✉ ${addr}</a>`;
  });

  return s;
}

function formatEmailBodyHtml(rawBody) {
  if (!rawBody) return `<p style="color:var(--text-muted)">(No body text)</p>`;
  let text = rawBody.replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/\u00a0/g, " ");

  // Strip mailing list footer ("___...\nrobotics-worldwide mailing list...")
  text = text.replace(/\n_{10,}\s*\n[\s\S]*robotics-worldwide[\s\S]*$/i, "").trim();

  // Fix orphaned bullet lines: "  *\n\n    Bullet text" -> "• Bullet text"
  text = text.replace(/^[ \t]*([•*+\-–—])[ \t]*\n(?:[ \t]*\n)*[ \t]+(?=\S)/gm, "• ");

  // Split off legal confidentiality disclaimers at the end into a collapsible block
  let disclaimer = "";
  const discMatch = text.match(/\n{1,3}((?:Le informazioni trasmesse|The information transmitted is intended only|CONFIDENTIALITY NOTICE|This e-?mail(?: message)? (?:and any attachments )?(?:is|are) intended only)[\s\S]+)$/i);
  if (discMatch && discMatch.index > 200) {
    disclaimer = discMatch[1].trim();
    text = text.slice(0, discMatch.index).trim();
  }

  // Split off email signature ("-- \n" or "-----\n")
  let signature = "";
  const sigMatch = text.match(/\n(?:-- ?|-{6,})\s*\n([\s\S]{10,900})$/);
  if (sigMatch && sigMatch.index > 180) {
    signature = sigMatch[1].trim();
    text = text.slice(0, sigMatch.index).trim();
  }

  const lines = text.split("\n");
  const blocks = [];
  let paraBuf = [];
  let listBuf = [];

  const flushPara = () => {
    if (!paraBuf.length) return;
    const joined = paraBuf.join(" ").replace(/\s{2,}/g, " ").trim();
    if (joined) blocks.push({ type: "p", text: joined });
    paraBuf = [];
  };
  const flushList = () => {
    if (!listBuf.length) return;
    blocks.push({ type: "ul", items: listBuf });
    listBuf = [];
  };

  const isBullet = (l) => /^\s*(?:[•*+–—]|-(?=\s+)|\d{1,2}[.)](?=\s+))\s+(.+)$/.exec(l);
  const isDivider = (l) => /^\s*[-=_*]{5,}\s*$/.test(l);
  const isHeading = (l) => {
    const t = l.trim();
    if (t.length < 3 || t.length > 72) return false;
    if (/https?:\/\//i.test(t)) return false;
    if (/^(dear|hi|hello|best|kind|regards|sincerely|cheers|thank)/i.test(t)) return false;
    // Ends with colon (e.g., "Important Dates:", "Technical Scope:", "How to Apply:")
    if (t.endsWith(":") && t.split(/\s+/).length <= 8) return true;
    // Short ALL CAPS heading
    if (/^[A-Z0-9\s&/\-]{4,50}$/.test(t) && /[A-Z]{3}/.test(t)) return true;
    return false;
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushPara();
      // Keep list open across a single blank line if the next non-empty line is also a bullet
      const nextNonEmpty = lines.slice(i + 1).find((x) => x.trim().length > 0);
      if (!nextNonEmpty || !isBullet(nextNonEmpty)) {
        flushList();
      }
      continue;
    }

    if (isDivider(trimmed)) {
      flushPara();
      flushList();
      blocks.push({ type: "hr" });
      continue;
    }

    const bm = isBullet(rawLine);
    if (bm) {
      flushPara();
      listBuf.push(bm[1].trim());
      continue;
    }

    // Continuation line of an active bullet item (indented or wrapped short line)
    if (listBuf.length && !isHeading(trimmed) && (/^\s{2,}/.test(rawLine) || listBuf[listBuf.length - 1].length < 85)) {
      const prev = listBuf[listBuf.length - 1];
      if (!/[.!?]$/.test(prev) || /^\s{2,}/.test(rawLine)) {
        listBuf[listBuf.length - 1] = `${prev} ${trimmed}`;
        continue;
      }
    }

    flushList();

    if (isHeading(trimmed)) {
      flushPara();
      blocks.push({ type: "h4", text: trimmed.replace(/:$/, "") });
      continue;
    }

    // Greeting / sign-off standalone lines stay their own paragraph
    if (/^(dear |hello |hi |best regards|kind regards|warm regards|sincerely|cheers|best,)/i.test(trimmed) && trimmed.length < 75) {
      flushPara();
      blocks.push({ type: "p", text: trimmed });
      continue;
    }

    // Unwrap soft 72-char email wraps into smooth flowing paragraphs
    paraBuf.push(trimmed);
    // If line is very short and ends with sentence punctuation, likely an intentional paragraph break
    if (trimmed.length < 52 && /[.!?]$/.test(trimmed)) {
      flushPara();
    }
  }
  flushPara();
  flushList();

  let html = blocks
    .map((b) => {
      if (b.type === "h4") return `<h4 class="email-heading">${formatInlineRich(b.text)}</h4>`;
      if (b.type === "hr") return `<hr class="email-hr" />`;
      if (b.type === "ul") {
        return `<ul class="email-list">${b.items.map((it) => `<li>${formatInlineRich(it)}</li>`).join("")}</ul>`;
      }
      return `<p>${formatInlineRich(b.text)}</p>`;
    })
    .join("");

  if (signature) {
    const sigHtml = signature
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => formatInlineRich(l))
      .join("<br />");
    html += `<div class="email-sig">${sigHtml}</div>`;
  }

  if (disclaimer) {
    html += `<details class="email-disclaimer"><summary>${esc(t("legalDisclaimer"))}</summary><p style="margin-top:6px">${esc(disclaimer)}</p></details>`;
  }

  return html;
}

function linkify(text) {
  return esc(text).replace(/(https?:\/\/[^\s<]+)/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
}

async function openDetailDrawer(ts, updateUrl = true) {
  state.selectedTs = ts;
  if (updateUrl) syncUrlState(true);
  $$("#feedBody tr").forEach((tr) => tr.classList.toggle("selected-row", tr.dataset.ts === ts));
  if (state.mode === "static" && !await ensurePosts()) return;
  if (state.selectedTs !== ts) return;
  const post = state.mode === "static"
    ? state.allPostsByTs.get(ts)
    : await api(`/api/posts/${encodeURIComponent(ts)}`);
  if (!post) return;
  const color = l1Color(post.l1_category);

  $("#drawerBadges").innerHTML = `
    <span class="l1-badge" style="background:${color}22; color:${color}; border:1px solid ${color}44">${esc(l1Display(post.l1_category))}</span>
    <span class="l1-badge" style="background:var(--subtle-fill); color:var(--text)">${esc(l2Display(post.l1_category, post.l2_subcategory))}</span>
    ${post.deadline ? deadlineBadge(post.deadline) : ""}
  `;

  const locDisplay = post.city && post.country
    ? `${countryFlag(post.country_code)} ${post.city}, ${post.country}`
    : post.country ? `${countryFlag(post.country_code)} ${post.country}` : t("unspecified");

  const linksHtml = [
    ...(post.urls || []).map((u) => {
      let host = u;
      try { host = new URL(u).hostname.replace(/^www\./, ""); } catch {}
      return `<a class="drawer-link-btn" href="${esc(u)}" target="_blank" rel="noopener">↗ ${esc(host)}</a>`;
    }),
    post.permalink ? `<a class="drawer-link-btn" href="${esc(post.permalink)}" target="_blank" rel="noopener">${esc(t("openInSlack"))}</a>` : "",
  ].join("");

  $("#drawerContent").innerHTML = `
    <h2 class="drawer-title">${esc(post.title)}</h2>
    <div class="drawer-meta-grid">
      <div><div class="drawer-meta-label">${esc(t("metaReceived"))}</div><div>${new Date(post.created_at).toLocaleString(state.lang === "ko" ? "ko-KR" : "en-US")}</div></div>
      <div><div class="drawer-meta-label">${esc(t("metaSender"))}</div><div>${esc(post.sender || t("unspecified"))}</div></div>
      <div><div class="drawer-meta-label">${esc(t("metaLocation"))}</div><div>${esc(locDisplay)}</div></div>
      <div><div class="drawer-meta-label">${esc(t("metaOrg"))}</div><div>${esc(post.institution || "—")}</div></div>
    </div>
    ${post.topics?.length ? `<div class="topic-row">${post.topics.map((t) => `<span class="topic-tag">${esc(t)}</span>`).join("")}</div>` : ""}
    ${linksHtml ? `<div class="drawer-links">${linksHtml}</div>` : ""}
    <div class="drawer-body-head">
      <div class="drawer-body-left">
        <span class="drawer-body-label">${esc(t("bodyLabel"))}</span>
        <span class="polished-note" id="polishedNote" title="${esc(t("polishedNoteTip"))}">${esc(state.bodyMode === "raw" ? t("rawNote") : t("polishedNote"))}</span>
      </div>
      <div class="body-mode-toggle">
        <button class="body-mode-btn ${state.bodyMode === "polished" ? "active" : ""}" data-bmode="polished">${esc(t("bodyFormatted"))}</button>
        <button class="body-mode-btn ${state.bodyMode === "raw" ? "active" : ""}" data-bmode="raw">${esc(t("bodyRaw"))}</button>
      </div>
    </div>
    <div class="drawer-body-text ${state.bodyMode === "raw" ? "is-raw" : ""}" id="drawerBodyBox">
      ${state.bodyMode === "raw" ? linkify(post.body || "(No body text)") : formatEmailBodyHtml(post.body)}
    </div>
  `;

  $("#drawerContent").querySelectorAll(".body-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bodyMode = btn.dataset.bmode;
      $("#drawerContent").querySelectorAll(".body-mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.bmode === state.bodyMode));
      const note = $("#polishedNote");
      if (note) note.textContent = state.bodyMode === "raw" ? t("rawNote") : t("polishedNote");
      const box = $("#drawerBodyBox");
      box.classList.toggle("is-raw", state.bodyMode === "raw");
      box.innerHTML = state.bodyMode === "raw" ? linkify(post.body || "(No body text)") : formatEmailBodyHtml(post.body);
    });
  });

  $("#detailDrawer").hidden = false;
  document.body.classList.add("drawer-open");
}

function closeDetailDrawer(updateUrl = true) {
  state.selectedTs = null;
  $$("#feedBody tr.selected-row").forEach((tr) => tr.classList.remove("selected-row"));
  $("#detailDrawer").hidden = true;
  document.body.classList.remove("drawer-open");
  if (updateUrl) syncUrlState(true);
}

// ---------------------------------------------------------------------------
// 3D Globe View
// ---------------------------------------------------------------------------
async function initOrUpdateGlobe() {
  if (!state.stats) return;
  const [library, data] = await Promise.all([
    loadLibrary("Globe", "https://unpkg.com/globe.gl@2.35.1/dist/globe.gl.min.js"),
    state.mode === "static" ? once("globe", () => api("./data/globe.json")) : true,
  ]);
  if (!library || !data || state.view !== "globe") return;
  if (state.mode === "static") state.rawGlobeData = data;
  if (state.mode === "static") {
    state.globeData = filterStaticGlobe(state.globeL1, state.globeUpcoming);
  } else {
    const p = new URLSearchParams();
    if (state.globeL1) p.set("l1", state.globeL1);
    if (state.globeUpcoming) p.set("upcoming", "1");
    const qs = p.toString() ? `?${p.toString()}` : "";
    state.globeData = await api(`/api/globe${qs}`);
  }
  const locations = mergeCityLocations(state.globeData.clusters);
  state.globeBars = locationBars(locations);
  state.globeData = groupGlobeByCountry(state.globeData);
  const gUp = $("#btnGlobeUpcoming");
  if (gUp) {
    gUp.textContent = t("globeUpcoming");
    gUp.classList.toggle("active", state.globeUpcoming);
  }
  renderGlobeControls();
  restoreGlobeSelection();

  const container = $("#globeContainer");
  if (!state.globeInstance && typeof Globe !== "undefined") {
    const isLight = state.theme === "light";
    const stage = $(".globe-stage");
    if (stage) stage.style.background = isLight ? "#dbe4f0" : "#04070f";
    const g = Globe()(container)
      .globeImageUrl(
        isLight
          ? "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          : "https://unpkg.com/three-globe/example/img/earth-night.jpg"
      )
      .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
      .backgroundColor(isLight ? "#dbe4f0" : "#04070f")
      .atmosphereColor(isLight ? "#0284c7" : "#38bdf8")
      .atmosphereAltitude(0.18)
      .pointLat("lat")
      .pointLng("lng")
      .pointColor((d) => l1Color(d.category))
      .pointAltitude((d) => Math.min(0.38, 0.025 + Math.sqrt(d.total) * 0.046))
      .pointRadius((d) => Math.min(0.35, 0.23 + Math.sqrt(d.total) * 0.035))
      .pointLabel(({ location, category, total }) => `
        <div style="background:#0b1120ee;padding:8px 10px;border-radius:8px;font-size:12px;color:white">
          <strong>${countryFlag(location.country_code)} ${esc(location.label)}</strong>
          <div><span style="color:${l1Color(category)}">●</span> ${esc(l1Display(category))} · ${total}</div>
          <small>${esc(t("clickPinHint"))}</small>
        </div>`)
      .onPointClick((bar) => {
        const { lat, lng } = bar.location;
        g.pointOfView({ lat, lng, altitude: 1.1 }, 750);
        renderGlobeBarPosts(bar, true);
      })
      .ringLat("lat")
      .ringLng("lng")
      .ringColor((d) => () => l1Color(d.dominant_l1))
      .ringMaxRadius((d) => 2.2 + Math.min(3, d.total * 0.3))
      .ringPropagationSpeed(1.4)
      .ringRepeatPeriod(1800);

    g.controls().autoRotate = state.globeAutoRotate;
    g.controls().autoRotateSpeed = 0.45;
    g.pointOfView({ lat: 36, lng: 20, altitude: 2.15 }, 0);
    state.globeInstance = g;

    const resize = () => {
      if (state.view === "globe") {
        g.width(container.clientWidth);
        g.height(container.clientHeight);
      }
    };
    window.addEventListener("resize", resize);
    setTimeout(resize, 60);
  }

  if (state.globeInstance) {
    state.globeInstance.width(container.clientWidth).height(container.clientHeight);
    state.globeInstance.pointsData(state.globeBars);
    // Rings on top 15 most active / recent clusters
    state.globeInstance.ringsData(locations.slice(0, 15));
  }
}

function renderGlobeControls() {
  const opts = [
    { key: "", label: t("all") },
    { key: "Jobs:academic", label: t("globeJobsAcademic") },
    { key: "Jobs:industry", label: t("globeJobsIndustry") },
    ...Object.keys(state.taxonomy)
      .filter((k) => k !== "Jobs")
      .map((k) => ({ key: k, label: l1Display(k) })),
  ];
  const box = $("#globeCatFilters");
  box.innerHTML = opts.map((o) => `
    <button class="chip ${state.globeL1 === o.key ? "active" : ""}" data-gl1="${esc(o.key)}">${esc(o.label)}</button>
  `).join("");
  box.querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", () => {
      state.globeL1 = b.dataset.gl1;
      syncUrlState(false);
      initOrUpdateGlobe();
    });
  });

  $("#globeLegend").innerHTML = Object.entries(state.taxonomy).map(([k]) => `
    <span class="legend-item"><span class="dot" style="background:${l1Color(k)}"></span>${esc(l1Display(k))}</span>
  `).join("");
}

function restoreGlobeSelection() {
  if (!state.globeData) return;
  if (!state.globeLoc) {
    renderGlobeHotspots(false);
    return;
  }
  const country = state.globeData.clusters.find((c) =>
    state.globeLoc === `country:${c.country}` || state.globeLoc === c.country
  );
  if (country) return renderGlobeCountryPosts(country, false);
  const bar = state.globeBars.find((b) => b.key === state.globeLoc);
  if (bar) return renderGlobeBarPosts(bar, false);
  const legacy = state.globeBars.find((b) => b.location.label === state.globeLoc);
  if (legacy) return renderGlobeCountryPosts(legacy.location, false);
  state.globeLoc = "";
  renderGlobeHotspots(false);
}

function renderGlobeHotspots(updateUrl = false) {
  state.globeLoc = "";
  if (updateUrl) syncUrlState(true);
  $("#inspectorTitle").textContent = t("hotspotsTitle")(state.globeData.total_mapped);
  $("#inspectorSub").textContent = t("hotspotsSub");
  $("#btnInspectorReset").hidden = true;

  const body = $("#inspectorBody");
  body.innerHTML = state.globeData.clusters.map((c, idx) => {
    const cats = Object.entries(c.by_l1).map(([k, v]) => `<span style="color:${l1Color(k)}">${esc(k)} ${v}</span>`).join(" · ");
    return `
      <div class="hotspot-item" data-idx="${idx}">
        <div class="hotspot-top">
          <span>${countryFlag(c.country_code)} ${esc(c.label)}</span>
          <span class="count-pill">${c.total}</span>
        </div>
        <div class="hotspot-cats">${cats}</div>
      </div>
    `;
  }).join("");

  body.querySelectorAll(".hotspot-item").forEach((el) => {
    el.addEventListener("click", () => {
      const c = state.globeData.clusters[Number(el.dataset.idx)];
      if (state.globeInstance) {
        state.globeInstance.pointOfView({ lat: c.lat, lng: c.lng, altitude: 1.35 }, 750);
      }
      renderGlobeCountryPosts(c, true);
    });
  });
}

function renderGlobeBarPosts(bar, updateUrl) {
  const { location, category } = bar;
  state.globeLoc = bar.key;
  if (updateUrl) syncUrlState(true);
  const posts = location.posts.filter((p) => p.l1_category === category);
  $("#inspectorTitle").textContent = `${countryFlag(location.country_code)} ${location.label}`;
  const sub = $("#inspectorSub");
  sub.textContent = `${l1Display(category)} (${posts.length})`;
  const country = state.globeData.clusters.find((c) => c.country === location.country);
  if (country && country.total > posts.length) {
    const link = document.createElement("button");
    link.className = "link-btn";
    link.textContent = state.lang === "ko" ? `${country.country} 전체 보기 (${country.total}건)` : `All in ${country.country} (${country.total})`;
    link.onclick = () => renderGlobeCountryPosts(country, true);
    sub.append(" · ", link);
  }
  renderGlobePosts(posts);
}

function renderGlobeCountryPosts(cluster, updateUrl) {
  state.globeLoc = `country:${cluster.country}`;
  if (updateUrl) syncUrlState(true);
  $("#inspectorTitle").textContent = `${countryFlag(cluster.country_code)} ${cluster.country}`;
  $("#inspectorSub").textContent = t("countryPostsSub")(cluster.posts.length);
  renderGlobePosts(cluster.posts);
}

function renderGlobePosts(posts) {
  $("#btnInspectorReset").hidden = false;

  const body = $("#inspectorBody");
  body.innerHTML = posts.map((p) => {
    const color = l1Color(p.l1_category);
    const subPlace = [p._city, p.institution].filter(Boolean).join(" · ");
    return `
      <div class="globe-post-item" data-ts="${esc(p.ts)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px">
          <span class="l1-badge" style="background:${color}22;color:${color};border:1px solid ${color}44">${esc(l1Display(p.l1_category))} · ${esc(l2Display(p.l1_category, p.l2_subcategory))}</span>
          <span class="col-date">${formatShortDate(p.created_at)}</span>
        </div>
        <div style="font-weight:600;font-size:12.5px;color:var(--title-color);margin-bottom:4px">${esc(p.title)}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--text-muted)">
          <span>${esc(subPlace)}</span>
          ${p.deadline ? deadlineBadge(p.deadline) : ""}
        </div>
      </div>
    `;
  }).join("");

  body.querySelectorAll(".globe-post-item").forEach((el) => {
    el.addEventListener("click", () => openDetailDrawer(el.dataset.ts));
  });
}

// ---------------------------------------------------------------------------
// EDA & Statistics View
// ---------------------------------------------------------------------------
async function renderEDA() {
  if (!state.stats) return;
  if (!await loadLibrary("Chart", "https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js")) return;
  if (state.view !== "eda") return;
  const stats = state.stats;
  const l1Order = Object.keys(state.taxonomy);

  // Destroy existing charts cleanly
  Object.values(state.charts).forEach((ch) => ch.destroy());
  state.charts = {};

  const isLight = state.theme === "light";
  const gridColor = isLight ? "rgba(15,23,42,0.08)" : "rgba(255,255,255,0.06)";
  const tickColor = isLight ? "#475569" : "#94a3b8";
  const labelColor = isLight ? "#0f172a" : "#e2e8f0";

  // 1. Weekly Timeline Stacked Bar
  const weeks = stats.timeline.map((w) => w.week.slice(5));
  state.charts.timeline = new Chart($("#chartTimeline"), {
    type: "bar",
    data: {
      labels: weeks,
      datasets: l1Order.map((l1) => ({
        label: l1Display(l1),
        data: stats.timeline.map((w) => w.counts[l1] || 0),
        backgroundColor: l1Color(l1) + "cc",
        borderRadius: 3,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: tickColor, boxWidth: 11, font: { size: 11 } } } },
      scales: {
        x: { stacked: true, ticks: { color: tickColor }, grid: { display: false } },
        y: { stacked: true, ticks: { color: tickColor }, grid: { color: gridColor } },
      },
    },
  });

  // 2. Taxonomy L1 & L2 Breakdown
  const total = Math.max(1, stats.kpis.total);
  $("#edaTaxonomyBreakdown").innerHTML = l1Order.map((l1) => {
    const col = l1Color(l1);
    const cnt = stats.l1_counts[l1] || 0;
    const pct = ((cnt / total) * 100).toFixed(1);
    const subs = Object.entries(stats.l2_counts[l1] || {}).sort((a, b) => b[1] - a[1]);
    return `
      <div class="eda-tax-group">
        <div class="eda-tax-bar-row" data-jump-l1="${esc(l1)}">
          <span><span class="dot" style="display:inline-block;background:${col};margin-right:6px"></span>${esc(l1Display(l1))}</span>
          <span style="font-family:var(--font-mono);color:${col}">${cnt} (${pct}%)</span>
        </div>
        <div class="eda-bar-track"><div class="eda-bar-fill" style="width:${pct}%;background:${col}"></div></div>
        <div class="eda-sub-chips">
          ${subs.map(([l2, sc]) => `<button class="chip" data-jump-l1="${esc(l1)}" data-jump-l2="${esc(l2)}">${esc(l2Display(l1, l2))} <b>${sc}</b></button>`).join("")}
        </div>
      </div>
    `;
  }).join("");

  $("#edaTaxonomyBreakdown").querySelectorAll("[data-jump-l1]").forEach((el) => {
    el.addEventListener("click", () => {
      state.filters.l1 = el.dataset.jumpL1;
      state.filters.l2 = el.dataset.jumpL2 || "";
      renderFilterRail(state.stats);
      switchView("feed");
      loadFeed();
    });
  });

  // 3. Upcoming Deadlines Board
  const dlBox = $("#edaDeadlinesList");
  if (!stats.upcoming_deadlines.length) {
    dlBox.innerHTML = `<div style="color:var(--text-muted);padding:16px">No upcoming deadlines detected.</div>`;
  } else {
    dlBox.innerHTML = stats.upcoming_deadlines.map((d) => `
      <div class="dl-row" data-ts="${esc(d.ts)}">
        <div style="min-width:0;flex:1">
          <div class="dl-row-title">${esc(d.title)}</div>
          <div class="dl-row-meta">${esc(d.l1_category)} · ${esc(d.l2_subcategory)}${d.country ? ` · ${esc(d.country)}` : ""}</div>
        </div>
        ${deadlineBadge(d.deadline)}
      </div>
    `).join("");
    dlBox.querySelectorAll(".dl-row").forEach((r) => r.addEventListener("click", () => openDetailDrawer(r.dataset.ts)));
  }

  // 4. Top Topics Horizontal Bar (segmented: all / academic / industry / cfp)
  const seg = state.edaTopicSeg || "all";
  const topTopics = (stats.topics_by_segment && stats.topics_by_segment[seg]) || stats.topics;
  $$("#edaTopicSegChips .chip").forEach((c) => c.classList.toggle("active", c.dataset.tseg === seg));
  const segColors = { all: "#38bdf8bb", academic: "#0284c7cc", industry: "#0d9488cc", cfp: "#8b5cf6cc" };
  const topicsCanvas = $("#chartTopics");
  topicsCanvas.parentElement.style.height = `${Math.max(320, topTopics.length * 25)}px`;
  state.charts.topics = new Chart(topicsCanvas, {
    type: "bar",
    data: {
      labels: topTopics.map(([t]) => t),
      datasets: [{ data: topTopics.map(([, n]) => n), backgroundColor: segColors[seg] || "#38bdf8bb", borderRadius: 4 }],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: tickColor }, grid: { color: gridColor } },
        y: { ticks: { color: labelColor, font: { size: 11 }, autoSkip: false }, grid: { display: false } },
      },
      onClick: (_, els) => {
        if (!els.length) return;
        state.filters.topic = topTopics[els[0].index][0];
        if (seg === "industry") {
          state.filters.l1 = "Jobs";
          state.filters.l2 = "Industry / Engineer";
        } else if (seg === "academic") {
          state.filters.l1 = "Jobs";
          state.filters.l2 = "";
        } else if (seg === "cfp") {
          state.filters.l1 = "Meetings";
          state.filters.l2 = "";
        }
        state.page = 1;
        renderFilterRail(state.stats);
        switchView("feed");
        loadFeed();
      },
    },
  });

  // 5. Top Countries Horizontal Bar (show top 25 countries with dynamic height)
  const topCountries = stats.countries.slice(0, 25);
  const countriesCanvas = $("#chartCountries");
  countriesCanvas.parentElement.style.height = `${Math.max(320, topCountries.length * 24)}px`;
  state.charts.countries = new Chart(countriesCanvas, {
    type: "bar",
    data: {
      labels: topCountries.map(([c]) => `${flagForCountry(c)} ${c}`),
      datasets: [{ data: topCountries.map(([, n]) => n), backgroundColor: "#a78bfabb", borderRadius: 4 }],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: tickColor }, grid: { color: gridColor } },
        y: { ticks: { color: labelColor, font: { size: 11 }, autoSkip: false }, grid: { display: false } },
      },
      onClick: (_, els) => {
        if (!els.length) return;
        state.filters.country = topCountries[els[0].index][0];
        renderFilterRail(state.stats);
        syncFilterChipsUI();
        switchView("feed");
        loadFeed();
      },
    },
  });

  // 6. Day x Hour Heatmap (KST)
  const days = t("days");
  const maxVal = Math.max(1, ...stats.heatmap.flat());
  let hm = `<div class="hm-grid"><div></div>`;
  for (let h = 0; h < 24; h++) hm += `<div class="hm-label">${String(h).padStart(2, "0")}</div>`;
  for (let d = 0; d < 7; d++) {
    hm += `<div class="hm-day">${days[d]}</div>`;
    for (let h = 0; h < 24; h++) {
      const v = stats.heatmap[d][h];
      const alpha = v ? (0.18 + (v / maxVal) * 0.82).toFixed(2) : 0;
      const bg = v
        ? (isLight ? `rgba(2, 132, 199, ${alpha})` : `rgba(56, 189, 248, ${alpha})`)
        : (isLight ? "rgba(15, 23, 42, 0.04)" : "rgba(255,255,255,0.035)");
      const txtColor = v && Number(alpha) > 0.55 ? "#ffffff" : "var(--text-dim)";
      hm += `<div class="hm-cell" style="background:${bg};color:${txtColor}" title="${days[d]} ${String(h).padStart(2, "0")}:00 KST — ${v} posts">${v || ""}</div>`;
    }
  }
  hm += `</div>`;
  $("#edaHeatmap").innerHTML = hm;
}

// ---------------------------------------------------------------------------
// Sync History View
// ---------------------------------------------------------------------------
async function renderHistory() {
  if (!state.stats) return;
  if (state.mode === "static") {
    const [loaded, runs] = await Promise.all([
      ensurePosts(), once("history", () => api("./data/sync_log.json")),
    ]);
    if (!loaded || state.view !== "history") return;
    state.syncLog = Array.isArray(runs) ? runs : [];
  }
  const runsBox = $("#syncRunsList");
  const runs = state.syncLog || [];
  if (!runs.length) {
    runsBox.innerHTML = `<div style="color:var(--text-muted);padding:12px">${esc(t("noSyncRuns"))}</div>`;
  } else {
    runsBox.innerHTML = runs.map((run, idx) => {
      const cats = Object.entries(run.by_l1 || {})
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => `<span style="color:${l1Color(k)};font-weight:600">${esc(l1Display(k))} ${v}</span>`)
        .join(" · ");
      const items = run.items || [];
      const itemsHtml = items.map((it) => {
        const col = l1Color(it.l1_category);
        return `
          <div class="sync-item-row" data-ts="${esc(it.ts)}">
            <span class="l1-badge" style="background:${col}22;color:${col};border:1px solid ${col}44">${esc(l1Display(it.l1_category))}</span>
            <span class="sync-item-title">${esc(it.title)}</span>
            <span style="font-size:11px;color:var(--text-muted);white-space:nowrap">${it.country ? `${countryFlag(it.country_code)} ${esc(it.country)}` : ""}</span>
          </div>
        `;
      }).join("");
      const moreNote = run.new_count > items.length
        ? `<div style="font-size:11px;color:var(--text-muted);padding:4px 8px">${esc(t("showingTopItems")(items.length, run.new_count))}</div>`
        : "";
      return `
        <details class="sync-run-card" ${idx === 0 ? "open" : ""}>
          <summary class="sync-run-summary">
            <div class="sync-run-left">
              <span class="sync-run-date">${esc(formatFullDateTime(run.synced_at))}</span>
              <span class="sync-run-badge ${run.new_count === 0 ? "zero" : ""}">${esc(t("newFetched")(run.new_count))}</span>
              <span style="font-size:11.5px;color:var(--text-muted)">${esc(t("totalAfter")(run.total_posts))}</span>
            </div>
            <div class="sync-run-cats">${cats || "—"}</div>
          </summary>
          ${items.length ? `<div class="sync-run-items">${moreNote}${itemsHtml}</div>` : ""}
        </details>
      `;
    }).join("");
    runsBox.querySelectorAll(".sync-item-row").forEach((el) => {
      el.addEventListener("click", () => openDetailDrawer(el.dataset.ts));
    });
  }

  // Daily Arrivals over the last 1 year (365 days), sorted by L1 -> L2 within each day
  const dailyBox = $("#dailyArrivalsList");
  const oneYearAgoTs = (Date.now() - 365 * 86400000) / 1000;
  const l1Order = Object.keys(state.taxonomy);
  const l1Rank = (k) => {
    const idx = l1Order.indexOf(k);
    return idx === -1 ? 99 : idx;
  };
  const byDay = new Map();
  for (const p of state.allPosts || []) {
    if (p.ts_float < oneYearAgoTs) continue;
    const d = new Date(p.created_at);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key).push(p);
  }
  const dayKeys = Array.from(byDay.keys()).sort((a, b) => b.localeCompare(a));
  if (!dayKeys.length) {
    dailyBox.innerHTML = `<div style="color:var(--text-muted);padding:12px">${esc(t("noResults"))}</div>`;
  } else {
    dailyBox.innerHTML = dayKeys.map((day, idx) => {
      const list = [...byDay.get(day)].sort((a, b) => {
        const d1 = l1Rank(a.l1_category) - l1Rank(b.l1_category);
        if (d1 !== 0) return d1;
        const d2 = (a.l2_subcategory || "").localeCompare(b.l2_subcategory || "");
        if (d2 !== 0) return d2;
        return b.ts_float - a.ts_float;
      });
      const l1Map = {};
      for (const p of list) l1Map[p.l1_category] = (l1Map[p.l1_category] || 0) + 1;
      const cats = l1Order
        .filter((k) => l1Map[k])
        .map((k) => `<span style="color:${l1Color(k)};font-weight:600">${esc(l1Display(k))} ${l1Map[k]}</span>`)
        .join(" · ");
      const rowsHtml = list.map((p) => {
        const col = l1Color(p.l1_category);
        return `
          <div class="sync-item-row" data-ts="${esc(p.ts)}">
            <span class="l1-badge" style="background:${col}22;color:${col};border:1px solid ${col}44">${esc(l1Display(p.l1_category))} · ${esc(l2Display(p.l1_category, p.l2_subcategory))}</span>
            <span class="sync-item-title">${esc(p.title)}</span>
            <span style="font-size:11px;color:var(--text-muted);white-space:nowrap">${p.country ? `${countryFlag(p.country_code)} ${esc(p.country)}` : ""}</span>
          </div>
        `;
      }).join("");
      return `
        <details class="sync-run-card" ${idx < 2 ? "open" : ""}>
          <summary class="sync-run-summary">
            <div class="sync-run-left">
              <span class="sync-run-date">${esc(day)}</span>
              <span class="sync-run-badge">${list.length} ${esc(t("itemsUnit"))}</span>
            </div>
            <div class="sync-run-cats">${cats}</div>
          </summary>
          <div class="sync-run-items">${rowsHtml}</div>
        </details>
      `;
    }).join("");
    dailyBox.querySelectorAll(".sync-item-row").forEach((el) => {
      el.addEventListener("click", () => openDetailDrawer(el.dataset.ts));
    });
  }
}

// ---------------------------------------------------------------------------
// Events & Live SSE Stream
// ---------------------------------------------------------------------------
function bindEvents() {
  $("#brandHome").addEventListener("click", goHome);
  $("#brandHome").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      goHome();
    }
  });
  $("#btnCopyPostLink").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(t("linkCopied"));
    } catch {
      showToast(window.location.href);
    }
  });
  window.addEventListener("popstate", () => {
    _suppressUrlSync = true;
    readUrlState();
    applyLanguage(state.lang);
    syncFilterChipsUI();
    switchView(state.view, false);
    if (state.stats) renderFilterRail(state.stats);
    loadFeed(false);
    if (state.selectedTs) openDetailDrawer(state.selectedTs, false);
    else closeDetailDrawer(false);
    _suppressUrlSync = false;
  });
  $$(".nav-tab").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
  $("#syncMeta").addEventListener("click", () => switchView(state.view === "history" ? "feed" : "history"));
  $("#btnBackToFeed").addEventListener("click", () => switchView("feed"));
  $("#btnTheme").addEventListener("click", () => applyTheme(state.theme === "light" ? "dark" : "light"));
  $$(".lang-opt").forEach((b) => b.addEventListener("click", () => applyLanguage(b.dataset.lang, true)));

  $("#kpiDeadlinesCard").addEventListener("click", () => {
    state.filters.deadline = "upcoming";
    state.filters.sort = "deadline";
    syncFilterChipsUI();
    switchView("feed");
    loadFeed();
  });
  $("#kpiCountriesCard").addEventListener("click", () => switchView("globe"));

  let searchTimer = null;
  $("#searchInput").addEventListener("input", (e) => {
    state.filters.q = e.target.value.trim();
    state.page = 1;
    $("#btnClearSearch").hidden = !state.filters.q;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(loadFeed, 180);
  });
  $("#btnClearSearch").addEventListener("click", () => {
    state.filters.q = "";
    state.page = 1;
    $("#searchInput").value = "";
    $("#btnClearSearch").hidden = true;
    loadFeed();
  });

  $$("#edaTopicSegChips .chip").forEach((c) => c.addEventListener("click", () => {
    state.edaTopicSeg = c.dataset.tseg;
    renderEDA();
  }));
  $$("#deadlineChips .chip").forEach((c) => c.addEventListener("click", () => {
    state.filters.deadline = c.dataset.deadline;
    state.page = 1;
    syncFilterChipsUI();
    loadFeed();
  }));
  $$("#daysChips .chip").forEach((c) => c.addEventListener("click", () => {
    state.filters.days = Number(c.dataset.days);
    state.page = 1;
    syncFilterChipsUI();
    loadFeed();
  }));
  $("#countrySelect").addEventListener("change", (e) => {
    state.filters.country = e.target.value;
    state.page = 1;
    loadFeed();
  });
  $("#sortSelect").addEventListener("change", (e) => {
    state.filters.sort = e.target.value;
    state.page = 1;
    loadFeed();
  });
  $("#pageSizeSelect").addEventListener("change", (e) => {
    state.pageSize = Number(e.target.value) || 100;
    localStorage.setItem("rw_page_size", String(state.pageSize));
    state.page = 1;
    loadFeed();
  });
  $("#btnResetFilters").addEventListener("click", () => {
    state.filters = { q: "", l1: "", l2: "", topic: "", country: "", deadline: "", days: 0, sort: "newest" };
    state.page = 1;
    $("#searchInput").value = "";
    syncFilterChipsUI();
    renderFilterRail(state.stats);
    loadFeed();
  });

  $("#btnAbout").addEventListener("click", () => {
    $("#aboutModalBody").innerHTML = t("aboutHtml");
    $("#aboutModal").hidden = false;
  });
  $("#btnCloseAbout").addEventListener("click", () => ($("#aboutModal").hidden = true));
  $("#aboutModal").addEventListener("click", (e) => {
    if (e.target === $("#aboutModal")) $("#aboutModal").hidden = true;
  });
  $("#btnCloseDrawer").addEventListener("click", () => closeDetailDrawer());
  $("#drawerBackdrop").addEventListener("click", () => closeDetailDrawer());
  document.addEventListener("click", (e) => {
    if (!state.selectedTs || $("#detailDrawer").hidden) return;
    if (e.target.closest("#detailDrawer")) return;
    if (e.target.closest("tr[data-ts], .globe-post-item, .dl-row, .sync-item-row")) return;
    if (e.target.closest("button, a, input, select, summary")) return;
    closeDetailDrawer();
  });

  $("#btnInspectorReset").addEventListener("click", () => renderGlobeHotspots(true));
  $("#btnGlobeUpcoming").addEventListener("click", () => {
    state.globeUpcoming = !state.globeUpcoming;
    syncUrlState(false);
    initOrUpdateGlobe();
  });
  $("#btnToggleRotate").addEventListener("click", () => {
    state.globeAutoRotate = !state.globeAutoRotate;
    $("#btnToggleRotate").textContent = state.globeAutoRotate ? t("rotateOn") : t("rotateOff");
    if (state.globeInstance) state.globeInstance.controls().autoRotate = state.globeAutoRotate;
  });
  $("#btnResetGlobe").addEventListener("click", () => {
    if (state.globeInstance) state.globeInstance.pointOfView({ lat: 36, lng: 20, altitude: 2.15 }, 750);
    renderGlobeHotspots(true);
  });

  $("#btnSync").addEventListener("click", async () => {
    $("#btnSync").disabled = true;
    try {
      const res = await api("/api/sync", { method: "POST" });
      renderSyncStatus(res);
      showToast(res.last_new_count > 0 ? `Synced! +${res.last_new_count} new announcements` : "Up to date (0 new)");
      await loadBootstrap();
    } finally {
      $("#btnSync").disabled = false;
    }
  });

  $("#btnBackfill").addEventListener("click", async () => {
    $("#btnBackfill").disabled = true;
    showToast("Backfilling historical Slack announcements...");
    try {
      const res = await api("/api/sync?full=true", { method: "POST" });
      renderSyncStatus(res);
      showToast(`Backfill complete! Total ${res.total_posts} announcements (+${res.last_new_count} new)`);
      await loadBootstrap();
    } finally {
      $("#btnBackfill").disabled = false;
    }
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("#aboutModal").hidden) {
        $("#aboutModal").hidden = true;
        return;
      }
      closeDetailDrawer();
      return;
    }
    if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "SELECT") return;
    if (e.key === "/") {
      e.preventDefault();
      switchView("feed");
      $("#searchInput").focus();
    } else if (e.key === "1") switchView("feed");
    else if (e.key === "2") switchView("globe");
    else if (e.key === "3") switchView("eda");
    else if ((e.key === "ArrowDown" || e.key === "j") && state.selectedTs && state.view === "feed" && state.feedItems.length) {
      e.preventDefault();
      const idx = state.feedItems.findIndex((x) => x.ts === state.selectedTs);
      if (idx >= 0 && idx < state.feedItems.length - 1) openDetailDrawer(state.feedItems[idx + 1].ts);
    } else if ((e.key === "ArrowUp" || e.key === "k") && state.selectedTs && state.view === "feed" && state.feedItems.length) {
      e.preventDefault();
      const idx = state.feedItems.findIndex((x) => x.ts === state.selectedTs);
      if (idx > 0) openDetailDrawer(state.feedItems[idx - 1].ts);
    }
  });
}

let _sseConnected = false;
function connectSSE() {
  if (_sseConnected || state.mode === "static") return;
  _sseConnected = true;
  const es = new EventSource("/api/stream");
  es.addEventListener("new_posts", (e) => {
    const data = JSON.parse(e.data);
    showToast(`🔔 +${data.new_count} new robotics-worldwide announcement(s) arrived!`);
    loadBootstrap();
  });
}

_suppressUrlSync = true;
readUrlState();
applyTheme(state.theme);
applyLanguage(state.lang, false);
syncFilterChipsUI();
switchView(state.view, false);
_suppressUrlSync = false;
bindEvents();
loadBootstrap();
maybeDetectKoreaByIp();
