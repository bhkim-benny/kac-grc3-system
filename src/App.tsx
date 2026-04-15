import { useState } from "react";

// ── 색상 시스템
const CLR = {
  navy: "#0f2040", navyMid: "#1a3260", navyLight: "#243d75",
  blue: "#1e5cb3", blueLight: "#3a7fd4", bluePale: "#e8f0fb",
  teal: "#0d7a6a", tealLight: "#12a08c", tealPale: "#e0f5f2",
  amber: "#b05f00", amberLight: "#e07b00", amberPale: "#fff4e0",
  red: "#b52a1a", redPale: "#fde8e6",
  green: "#1e6b3a", greenPale: "#e3f5ea",
  gray1: "#f5f6f8", gray2: "#eaecf0", gray3: "#c8cdd8", gray4: "#8892a4",
  text: "#1a2133", textSub: "#4a5568",
};

// ── 공통 스타일
const css = {
  page: { fontFamily: "'Pretendard','Apple SD Gothic Neo',sans-serif", background: CLR.gray1, minHeight: "100vh", color: CLR.text },
  // 탑바
  topbar: { background: CLR.navy, color: "#fff", display: "flex", alignItems: "center", padding: "0 24px", height: 56, gap: 16, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 8px rgba(0,0,0,.25)" },
  logo: { fontWeight: 700, fontSize: 17, letterSpacing: -.3, color: "#fff" },
  topRight: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 16 },
  badge: (c) => ({ background: c, color: "#fff", borderRadius: 12, padding: "2px 10px", fontSize: 11, fontWeight: 700 }),
  // 레이아웃
  layout: { display: "flex", minHeight: "calc(100vh - 56px)" },
  sidebar: { width: 220, background: CLR.navyMid, color: "#fff", flexShrink: 0, paddingTop: 8 },
  main: { flex: 1, padding: "28px 32px", overflow: "auto" },
  // 사이드바
  sideGroup: { marginBottom: 4 },
  sideLabel: { fontSize: 10, fontWeight: 700, color: "#7a8fbf", padding: "12px 20px 4px", letterSpacing: 1, textTransform: "uppercase" },
  sideItem: (active) => ({
    display: "flex", alignItems: "center", gap: 10, padding: "9px 20px", cursor: "pointer",
    background: active ? "rgba(255,255,255,.15)" : "transparent",
    borderLeft: active ? "3px solid #3a7fd4" : "3px solid transparent",
    fontSize: 13, fontWeight: active ? 700 : 400, color: active ? "#fff" : "#b0bedc",
    transition: "all .15s",
  }),
  // 카드
  card: { background: "#fff", borderRadius: 10, boxShadow: "0 1px 4px rgba(0,0,0,.08)", padding: "20px 24px", marginBottom: 20 },
  cardTitle: { fontSize: 15, fontWeight: 700, color: CLR.navy, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 },
  // 통계
  statGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 },
  statCard: (bg, border) => ({ background: bg, border: `1px solid ${border}`, borderRadius: 10, padding: "18px 20px" }),
  statNum: { fontSize: 28, fontWeight: 800, letterSpacing: -1 },
  statLabel: { fontSize: 12, color: CLR.textSub, marginTop: 4 },
  // 테이블
  table: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th: { background: CLR.gray1, borderBottom: `2px solid ${CLR.gray2}`, padding: "10px 14px", textAlign: "left", fontWeight: 700, fontSize: 12, color: CLR.textSub },
  td: { padding: "11px 14px", borderBottom: `1px solid ${CLR.gray2}`, verticalAlign: "middle" },
  // 배지
  chip: (c, bg) => ({ display: "inline-block", padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 700, color: c, background: bg }),
  // 진행바
  bar: (pct, color) => ({ height: 8, borderRadius: 4, background: CLR.gray2, overflow: "hidden", position: "relative",
    "--pct": pct, "--color": color }),
  barFill: (pct, color) => ({ width: `${pct}%`, height: "100%", background: color, borderRadius: 4, transition: "width .8s" }),
  // 버튼
  btn: (bg, color="#fff") => ({ background: bg, color, border: "none", borderRadius: 7, padding: "8px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer" }),
  btnOutline: { background: "transparent", border: `1px solid ${CLR.blue}`, color: CLR.blue, borderRadius: 7, padding: "7px 14px", fontWeight: 600, fontSize: 13, cursor: "pointer" },
  // 입력
  input: { border: `1px solid ${CLR.gray3}`, borderRadius: 7, padding: "8px 12px", fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box" },
  select: { border: `1px solid ${CLR.gray3}`, borderRadius: 7, padding: "8px 12px", fontSize: 13, outline: "none", background: "#fff" },
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 메뉴 구조 데이터
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const MENU = [
  { id: "arch",   icon: "🏗️", label: "시스템 아키텍처",   group: "개요" },
  { id: "menu",   icon: "📋", label: "전체 메뉴 구조",    group: "개요" },
  { id: "dash",   icon: "📊", label: "CISO 대시보드",     group: "주요 화면" },
  { id: "compliance", icon: "✅", label: "컴플라이언스 관리",group: "주요 화면" },
  { id: "risk",   icon: "⚠️", label: "위험관리 (위험대장)", group: "주요 화면" },
  { id: "asset",  icon: "🖥️", label: "자산 및 개인정보",  group: "주요 화면" },
  { id: "evidence",icon:"📁", label: "증적 생애주기 관리", group: "주요 화면" },
  { id: "audit",  icon: "🔍", label: "감사 및 점검 이력", group: "주요 화면" },
  { id: "n2sf",   icon: "🛡️", label: "N2SF 보안대책 현황",group: "주요 화면" },
  { id: "rfp",    icon: "📄", label: "개발 RFP 핵심 항목",group: "개발 요구사항" },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 각 화면 컴포넌트
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// 1. 시스템 아키텍처
function ArchView() {
  const layers = [
    {
      name: "사용자 레이어 (Presentation)", color: CLR.navyLight, textColor:"#fff",
      items: ["CISO 대시보드", "보안 실무자 포털", "감사인 조회 화면", "관리자 설정"]
    },
    {
      name: "응용 서비스 레이어 (Application)", color: CLR.blue, textColor:"#fff",
      items: ["컴플라이언스 관리 서비스", "위험관리 서비스", "증적 생애주기 관리", "N2SF 보안대책 모듈", "GRC 리포트 엔진", "알림·워크플로우 서비스"]
    },
    {
      name: "통합 API 레이어 (Integration Hub)", color: CLR.teal, textColor:"#fff",
      items: ["REST API Gateway", "인사 시스템 연동 API", "자산관리 시스템 연동", "SIEM 로그 수집 API", "국정원 평가지표 업로드"]
    },
    {
      name: "데이터 레이어 (Data & Storage)", color: "#444", textColor:"#fff",
      items: ["GRC 메인 DB (RDB)", "증적 파일 스토리지", "로그 분석 DB", "메타데이터 저장소"]
    },
    {
      name: "인프라 레이어 (Infrastructure)", color: CLR.gray4, textColor:"#fff",
      items: ["KAC 내부망 (서버 호스팅)", "ZTNA 접근 통제(PDP/PEP)", "암호화 모듈(국정원 검증필)", "백업 및 DR 시스템"]
    },
  ];
  const apis = [
    { name:"인사시스템 (HR)", desc:"인원 정보, 조직 구조, 역할 자동 동기화", color:CLR.teal },
    { name:"자산관리 시스템", desc:"IT·OT 자산 목록, 등급 정보 실시간 연동", color:CLR.blue },
    { name:"SIEM/로그서버", desc:"보안 이벤트 수집 → 증적 자동 분류·매핑", color:CLR.amber },
    { name:"국정원 N2SF", desc:"280+ 보안통제 항목 업데이트 반영", color:CLR.navyLight },
    { name:"ISMS-P / ISO27001", desc:"101개 인증기준 통합 컴플라이언스 관리", color:CLR.green },
  ];
  return (
    <div>
      <div style={{ ...css.card, borderLeft: `4px solid ${CLR.navy}` }}>
        <div style={css.cardTitle}>🏗️ KAC (개인)정보보호 통합 GRC 시스템 — 5계층 아키텍처</div>
        <div style={{ fontSize: 13, color: CLR.textSub, marginBottom: 20 }}>
          RFP CSR-08(기능설계) · CSR-09(구조설계) · CSR-10(개발 RFP) 기반 설계. MSA(마이크로서비스) 기반으로 확장성 확보.
        </div>
        {layers.map((l, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <div style={{ background: l.color, color: l.textColor, borderRadius: "8px 8px 0 0", padding: "8px 16px", fontSize: 12, fontWeight: 700 }}>
              {l.name}
            </div>
            <div style={{ display: "flex", gap: 8, background: l.color + "22", border: `1px solid ${l.color}44`, borderTop: "none", borderRadius: "0 0 8px 8px", padding: "10px 12px", flexWrap: "wrap" }}>
              {l.items.map((item, j) => (
                <div key={j} style={{ background: "#fff", border: `1px solid ${l.color}66`, borderRadius: 6, padding: "6px 14px", fontSize: 12, fontWeight: 500, color: CLR.text }}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={css.card}>
        <div style={css.cardTitle}>🔗 외부 시스템 연동 API 구성</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
          {apis.map((a, i) => (
            <div key={i} style={{ border: `1px solid ${a.color}44`, borderLeft: `3px solid ${a.color}`, borderRadius: 8, padding: "14px 16px", background: a.color + "0a" }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: a.color, marginBottom: 6 }}>{a.name}</div>
              <div style={{ fontSize: 12, color: CLR.textSub }}>{a.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={css.card}>
        <div style={css.cardTitle}>🔒 보안·접근 통제 아키텍처</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
          {[
            { t:"인증·권한", items:["ZTNA 기반 접근 제어 (PDP/PEP)", "MFA 필수 적용(관리자·CISO)", "역할 기반 접근 제어 (RBAC)", "세션 자동 종료 (유휴 10분)"] },
            { t:"데이터 보호", items:["국정원 검증필 암호모듈 적용", "전송 구간 TLS 1.3 암호화", "DB 컬럼 단위 암호화(C등급)", "증적 파일 무결성 해시 검증"] },
            { t:"감사·로깅", items:["전 사용자 행위 감사 로그", "로그 위·변조 방지 체계", "1년 이상 로그 보존 의무", "이상행위 실시간 알림"] },
            { t:"가용성·DR", items:["이중화 구성 (Active-Standby)", "RPO 4시간 / RTO 2시간", "일 1회 자동 백업", "연 2회 DR 훈련 계획"] },
          ].map((sec, i) => (
            <div key={i} style={{ background: CLR.gray1, borderRadius: 8, padding: "14px 16px" }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: CLR.navy, marginBottom: 8 }}>◾ {sec.t}</div>
              {sec.items.map((it, j) => <div key={j} style={{ fontSize: 12, color: CLR.textSub, padding: "3px 0", borderBottom: j < sec.items.length-1 ? `1px solid ${CLR.gray2}` : "none" }}>• {it}</div>)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 2. 전체 메뉴 구조
function MenuStructView() {
  const menus = [
    { cat:"📊 대시보드", color: CLR.navy, items:[
      { name:"CISO 종합 대시보드", sub:["전사 보안점수 현황", "컴플라이언스 달성률", "미조치 위험 건수", "N2SF 적용 진행률"] },
      { name:"보안 실무자 대시보드", sub:["담당 증적 처리 현황", "이번 달 만료 인증 항목", "진행 중 위험 조치", "오늘 알림 목록"] },
    ]},
    { cat:"✅ 컴플라이언스 관리", color: CLR.blue, items:[
      { name:"통합 통제항목 관리", sub:["ISMS-P 101개 항목", "ISO 27001:2022 항목", "국정원 실태평가 지표", "N2SF 보안통제 280+ 항목"] },
      { name:"연계 매핑 관리", sub:["ISMS-P ↔ ISO27001 매핑표", "N2SF ↔ ISMS-P 매핑표", "항목 중복 관리"] },
      { name:"연도별 평가지표 관리", sub:["평가지표 업로드(Excel/JSON)", "변경 이력 관리", "적용 기간 설정"] },
    ]},
    { cat:"⚠️ 위험 관리", color: CLR.amber, items:[
      { name:"위험 등록부(Risk Register)", sub:["위험 식별·등록", "정성·정량 분석", "위험 처리 방안(회피/전가/완화/수용)", "잔여위험 관리"] },
      { name:"위험 처리 현황", sub:["조치 계획 수립", "이행 현황 추적", "마감일 관리·알림"] },
      { name:"위험 수용 관리", sub:["수용 결재 워크플로우", "CISO 승인 내역"] },
    ]},
    { cat:"🖥️ 자산·개인정보 관리", color: CLR.teal, items:[
      { name:"IT 자산 관리", sub:["자산 목록(인사시스템 연동)", "C/S/O 등급 현황", "자산별 보안통제 매핑"] },
      { name:"OT/ICS 자산 관리", sub:["항행안전시설 목록", "SCADA 자산 현황", "폐쇄망 자산 별도 관리"] },
      { name:"개인정보 관리", sub:["개인정보 처리 목록", "보유 기간 관리", "파기 이력 관리", "개인정보 영향평가 연계"] },
    ]},
    { cat:"📁 증적 생애주기 관리", color: "#6a4fc8", items:[
      { name:"증적 등록·관리", sub:["SIEM 로그 자동 수집", "수동 업로드", "버전 관리", "무결성 해시 검증"] },
      { name:"증적 ↔ 통제항목 매핑", sub:["자동 매핑 결과 검토", "수동 매핑 보완", "매핑 이력 조회"] },
      { name:"증적 만료 관리", sub:["만료 예정 알림", "갱신 요청 워크플로우"] },
    ]},
    { cat:"🔍 감사·점검 관리", color: CLR.green, items:[
      { name:"내부 감사 계획", sub:["연간 감사 일정 수립", "감사 범위·대상 설정"] },
      { name:"감사 수행 이력", sub:["지적 사항 관리", "조치 결과 등록", "재감사 일정 관리"] },
      { name:"국정원 실태평가 대응", sub:["평가 현장실사 자료 준비", "자체평가 결과 관리"] },
    ]},
    { cat:"⚙️ 시스템 관리", color: CLR.gray4, items:[
      { name:"사용자·권한 관리", sub:["사용자 등록", "역할 설정(RBAC)", "접근 권한 이력"] },
      { name:"워크플로우 설정", sub:["결재 라인 설정", "알림 설정", "SLA 설정"] },
      { name:"시스템 설정", sub:["로그 보존 기간", "암호 정책", "API 키 관리"] },
    ]},
  ];

  return (
    <div>
      <div style={{ ...css.card, borderLeft: `4px solid ${CLR.navy}` }}>
        <div style={css.cardTitle}>📋 KAC 통합 GRC 시스템 — 전체 메뉴 구조</div>
        <div style={{ fontSize: 13, color: CLR.textSub, marginBottom: 20 }}>
          7개 대메뉴 · 25개 중메뉴 · 70+ 기능으로 구성. ISMS-P, ISO27001, N2SF, 국정원 실태평가를 단일 플랫폼에서 통합 관리.
        </div>
        {menus.map((m, i) => (
          <div key={i} style={{ marginBottom: 16 }}>
            <div style={{ background: m.color, color: "#fff", borderRadius: "8px 8px 0 0", padding: "10px 18px", fontSize: 14, fontWeight: 700 }}>{m.cat}</div>
            <div style={{ border: `1px solid ${m.color}33`, borderTop: "none", borderRadius: "0 0 8px 8px", overflow: "hidden" }}>
              {m.items.map((item, j) => (
                <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 0, borderBottom: j < m.items.length-1 ? `1px solid ${CLR.gray2}` : "none" }}>
                  <div style={{ width: 200, padding: "10px 16px", fontWeight: 600, fontSize: 13, color: CLR.text, background: m.color+"0d", flexShrink: 0, borderRight: `1px solid ${CLR.gray2}` }}>
                    {item.name}
                  </div>
                  <div style={{ padding: "10px 16px", display: "flex", gap: 8, flexWrap: "wrap", flex: 1, background: "#fff" }}>
                    {item.sub.map((s, k) => (
                      <span key={k} style={{ ...css.chip(m.color, m.color + "15"), border: `1px solid ${m.color}33` }}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 3. CISO 대시보드
function DashView() {
  const stats = [
    { label:"전사 보안점수", value:"78.4", unit:"점", change:"+3.6", color:CLR.blue, bg:CLR.bluePale },
    { label:"컴플라이언스 달성률", value:"82", unit:"%", change:"+5%", color:CLR.teal, bg:CLR.tealPale },
    { label:"미조치 위험 건수", value:"12", unit:"건", change:"-3", color:CLR.amber, bg:CLR.amberPale },
    { label:"N2SF 전환 진행률", value:"34", unit:"%", change:"+12%", color:CLR.navyLight, bg:"#e8ecf8" },
  ];
  const domains = [
    { name:"ISMS-P 관리체계", pct:88, color:CLR.blue },
    { name:"ISMS-P 보호대책", pct:72, color:CLR.teal },
    { name:"개인정보보호", pct:91, color:CLR.green },
    { name:"N2SF 보안통제", pct:41, color:CLR.amber },
    { name:"국정원 실태평가", pct:75, color:CLR.navyLight },
  ];
  const risks = [
    { id:"R-2024-031", title:"SCADA 접근통제 미흡", grade:"높음", owner:"정보보안팀", due:"2026-05-15", status:"진행중" },
    { id:"R-2024-028", title:"외주인력 계정 일괄 부여", grade:"높음", owner:"IT운영팀", due:"2026-04-30", status:"미착수" },
    { id:"R-2024-019", title:"노후 방화벽 보안패치 미적용", grade:"중간", owner:"네트워크팀", due:"2026-06-01", status:"진행중" },
    { id:"R-2024-015", title:"개인정보 보존기간 초과 보유", grade:"중간", owner:"개인정보팀", due:"2026-05-20", status:"완료" },
  ];
  const n2sfProgress = [
    { name:"CSR-01 환경분석", pct:100 },
    { name:"CSR-02 등급분류", pct:80 },
    { name:"CSR-03 모델선정", pct:60 },
    { name:"CSR-04 위협식별", pct:40 },
    { name:"CSR-05 보안대책", pct:20 },
    { name:"CSR-06 적절성평가", pct:0 },
  ];
  const gradeChip = (g) => {
    if (g==="높음") return <span style={css.chip("#fff", CLR.red)}>⬆ {g}</span>;
    if (g==="중간") return <span style={css.chip("#fff", CLR.amber)}>→ {g}</span>;
    return <span style={css.chip("#fff", CLR.green)}>↓ {g}</span>;
  };
  const stChip = (s) => {
    if (s==="미착수") return <span style={css.chip(CLR.red, CLR.redPale)}>{s}</span>;
    if (s==="진행중") return <span style={css.chip(CLR.amber, CLR.amberPale)}>{s}</span>;
    return <span style={css.chip(CLR.green, CLR.greenPale)}>{s}</span>;
  };

  return (
    <div>
      {/* 통계 */}
      <div style={css.statGrid}>
        {stats.map((s, i) => (
          <div key={i} style={css.statCard(s.bg, s.color+"33")}>
            <div style={{ ...css.statNum, color: s.color }}>{s.value}<span style={{ fontSize: 16, fontWeight: 500 }}>{s.unit}</span></div>
            <div style={css.statLabel}>{s.label}</div>
            <div style={{ fontSize: 12, color: s.color, fontWeight: 700, marginTop: 6 }}>전년 대비 {s.change}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* 컴플라이언스 도메인 달성률 */}
        <div style={css.card}>
          <div style={css.cardTitle}>✅ 컴플라이언스 도메인별 달성률</div>
          {domains.map((d, i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                <span style={{ fontWeight: 500 }}>{d.name}</span>
                <span style={{ fontWeight: 700, color: d.color }}>{d.pct}%</span>
              </div>
              <div style={{ height: 8, background: CLR.gray2, borderRadius: 4, overflow: "hidden" }}>
                <div style={css.barFill(d.pct, d.color)} />
              </div>
            </div>
          ))}
        </div>

        {/* N2SF 추진 현황 */}
        <div style={css.card}>
          <div style={css.cardTitle}>🛡️ N2SF 컨설팅 추진 현황</div>
          {n2sfProgress.map((n, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <span style={{ fontWeight: 500 }}>{n.name}</span>
                <span style={{ fontWeight: 700, color: n.pct===100?CLR.green:n.pct>0?CLR.blue:CLR.gray4 }}>
                  {n.pct===100?"완료":n.pct>0?`${n.pct}%`:"대기"}
                </span>
              </div>
              <div style={{ height: 7, background: CLR.gray2, borderRadius: 4, overflow: "hidden" }}>
                <div style={css.barFill(n.pct, n.pct===100?CLR.green:CLR.blue)} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 미조치 위험 목록 */}
      <div style={css.card}>
        <div style={{ ...css.cardTitle, justifyContent: "space-between" }}>
          <span>⚠️ 미조치 주요 위험 현황</span>
          <button style={css.btnOutline}>전체 보기</button>
        </div>
        <table style={css.table}>
          <thead>
            <tr>{["위험 ID","위험 내용","위험도","담당 부서","마감일","상태"].map(h=><th key={h} style={css.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {risks.map((r, i) => (
              <tr key={i} style={{ background: i%2===0?"#fff":CLR.gray1 }}>
                <td style={css.td}><span style={{ fontFamily:"monospace", fontSize:12, color:CLR.blue }}>{r.id}</span></td>
                <td style={{ ...css.td, fontWeight:500 }}>{r.title}</td>
                <td style={css.td}>{gradeChip(r.grade)}</td>
                <td style={css.td}>{r.owner}</td>
                <td style={css.td}><span style={{ fontSize:12, color:CLR.textSub }}>{r.due}</span></td>
                <td style={css.td}>{stChip(r.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 4. 컴플라이언스 관리
function ComplianceView() {
  const [framework, setFramework] = useState("all");
  const items = [
    { id:"ISMS-01.1.1", fw:"ISMS-P", domain:"경영진 책임", title:"최고 책임자 지정", status:"이행", pct:100, evidence:3, due:"-" },
    { id:"ISMS-02.1.1", fw:"ISMS-P", domain:"위험관리", title:"위험 평가 절차 수립", status:"이행", pct:100, evidence:5, due:"-" },
    { id:"ISMS-02.2.1", fw:"ISMS-P", domain:"보호대책", title:"접근통제 정책 수립", status:"부분이행", pct:65, evidence:2, due:"2026-06" },
    { id:"N2SF-AC-01", fw:"N2SF", domain:"권한", title:"최소 권한 부여 정책", status:"미이행", pct:0, evidence:0, due:"2027-03" },
    { id:"N2SF-AU-01", fw:"N2SF", domain:"인증", title:"MFA 필수 적용", status:"계획중", pct:10, evidence:0, due:"2027-06" },
    { id:"ISO-A.9.1", fw:"ISO27001", domain:"접근통제", title:"정보접근 제한 정책", status:"이행", pct:100, evidence:4, due:"-" },
    { id:"ISO-A.12.1", fw:"ISO27001", domain:"운영보안", title:"변경 관리 절차", status:"부분이행", pct:50, evidence:1, due:"2026-09" },
    { id:"GOV-ACC-01", fw:"실태평가", domain:"접근통제", title:"비인가자 접근통제", status:"미이행", pct:0, evidence:0, due:"2026-12" },
  ];
  const filtered = framework==="all" ? items : items.filter(x=>x.fw===framework);
  const stChip = (s) => {
    const map = { "이행":[CLR.green,CLR.greenPale], "부분이행":[CLR.amber,CLR.amberPale], "미이행":[CLR.red,CLR.redPale], "계획중":[CLR.blue,CLR.bluePale] };
    const [c,bg] = map[s]||[CLR.gray4,"#eee"];
    return <span style={css.chip(c,bg)}>{s}</span>;
  };
  return (
    <div>
      <div style={css.card}>
        <div style={{ ...css.cardTitle, justifyContent:"space-between" }}>
          <span>✅ 통합 컴플라이언스 관리</span>
          <div style={{ display:"flex", gap:8 }}>
            {["all","ISMS-P","N2SF","ISO27001","실태평가"].map(f=>(
              <button key={f} onClick={()=>setFramework(f)}
                style={{ ...css.btn(framework===f?CLR.blue:CLR.gray2, framework===f?"#fff":CLR.text), padding:"6px 12px", fontSize:12 }}>
                {f==="all"?"전체":f}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
          {[
            { label:"이행", count:filtered.filter(x=>x.status==="이행").length, color:CLR.green, bg:CLR.greenPale },
            { label:"부분이행", count:filtered.filter(x=>x.status==="부분이행").length, color:CLR.amber, bg:CLR.amberPale },
            { label:"미이행", count:filtered.filter(x=>x.status==="미이행").length, color:CLR.red, bg:CLR.redPale },
            { label:"계획중", count:filtered.filter(x=>x.status==="계획중").length, color:CLR.blue, bg:CLR.bluePale },
          ].map((s,i)=>(
            <div key={i} style={{ background:s.bg, border:`1px solid ${s.color}33`, borderRadius:8, padding:"12px 16px", textAlign:"center" }}>
              <div style={{ fontSize:24, fontWeight:800, color:s.color }}>{s.count}</div>
              <div style={{ fontSize:12, color:CLR.textSub }}>{s.label}</div>
            </div>
          ))}
        </div>
        <table style={css.table}>
          <thead>
            <tr>{["통제항목 ID","프레임워크","도메인","통제항목","이행상태","달성률","증적수","목표기한"].map(h=><th key={h} style={css.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => (
              <tr key={i} style={{ background:i%2===0?"#fff":CLR.gray1, cursor:"pointer" }}>
                <td style={css.td}><code style={{ fontSize:11, color:CLR.blue }}>{item.id}</code></td>
                <td style={css.td}><span style={css.chip(CLR.navy,"#e8ecf8")}>{item.fw}</span></td>
                <td style={{ ...css.td, fontSize:12, color:CLR.textSub }}>{item.domain}</td>
                <td style={{ ...css.td, fontWeight:500 }}>{item.title}</td>
                <td style={css.td}>{stChip(item.status)}</td>
                <td style={css.td}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ height:6, width:80, background:CLR.gray2, borderRadius:3, overflow:"hidden" }}>
                      <div style={css.barFill(item.pct, item.pct===100?CLR.green:item.pct>0?CLR.blue:CLR.red)} />
                    </div>
                    <span style={{ fontSize:12 }}>{item.pct}%</span>
                  </div>
                </td>
                <td style={{ ...css.td, textAlign:"center" }}>{item.evidence > 0 ? <span style={css.chip(CLR.blue,CLR.bluePale)}>{item.evidence}건</span> : "-"}</td>
                <td style={{ ...css.td, fontSize:12, color:CLR.textSub }}>{item.due}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 5. 위험관리
function RiskView() {
  const risks = [
    { id:"R-2024-031", title:"SCADA 시스템 비인가 접근 위협", category:"기술적", likelihood:"높음", impact:"심각", grade:"높음", owner:"정보보안팀", due:"2026-05-15", plan:"ZTNA 기반 접근통제 강화", status:"진행중", progress:40 },
    { id:"R-2024-028", title:"외주인력 과다 권한 부여", category:"관리적", likelihood:"높음", impact:"높음", grade:"높음", owner:"IT운영팀", due:"2026-04-30", plan:"최소 권한 원칙 재적용 및 주기적 권한 검토", status:"미착수", progress:0 },
    { id:"R-2024-019", title:"노후 방화벽 보안패치 미적용", category:"기술적", likelihood:"중간", impact:"높음", grade:"중간", owner:"네트워크팀", due:"2026-06-01", plan:"패치 적용 계획 수립 및 순차 적용", status:"진행중", progress:60 },
    { id:"R-2024-015", title:"개인정보 보존기간 초과 보유", category:"법·규제", likelihood:"낮음", impact:"높음", grade:"중간", owner:"개인정보팀", due:"2026-05-20", plan:"보존기간 정책 재정립 및 자동 파기 체계 구축", status:"완료", progress:100 },
    { id:"R-2024-009", title:"AI 데이터센터 클라우드 연계 보안 미흡", category:"기술적", likelihood:"중간", impact:"중간", grade:"중간", owner:"AI혁신팀", due:"2026-07-01", plan:"클라우드 보안 가이드라인 수립", status:"계획중", progress:10 },
  ];
  const matrix = [
    ["높음", "#fde8e6", "#fde8e6", "#fde8e6"],
    ["중간", "#fff4e0", "#fff4e0", "#fde8e6"],
    ["낮음", "#e3f5ea", "#fff4e0", "#fff4e0"],
  ];
  const gradeColor = { "높음":CLR.red, "중간":CLR.amber, "낮음":CLR.green };
  const stColor = { "미착수":CLR.red, "계획중":CLR.blue, "진행중":CLR.amber, "완료":CLR.green };
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1.4fr", gap:20, marginBottom:20 }}>
        {/* 위험 매트릭스 */}
        <div style={css.card}>
          <div style={css.cardTitle}>📊 위험 매트릭스 (발생가능성 × 영향도)</div>
          <div style={{ fontSize:11, color:CLR.textSub, marginBottom:12 }}>← 영향도: 낮음 / 중간 / 높음</div>
          <table style={{ width:"100%", borderCollapse:"collapse", textAlign:"center" }}>
            <thead>
              <tr>
                <th style={{ ...css.th, width:70, textAlign:"right" }}>발생↑</th>
                {["낮음","중간","높음"].map(h=><th key={h} style={{ ...css.th, textAlign:"center" }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {["높음","중간","낮음"].map((row, ri) => (
                <tr key={ri}>
                  <td style={{ ...css.td, fontWeight:700, textAlign:"right", fontSize:12 }}>{row}</td>
                  {matrix[ri].map((bg, ci) => (
                    <td key={ci} style={{ ...css.td, background:bg, border:`1px solid #ddd`, height:48, textAlign:"center" }}>
                      {risks.filter(r => {
                        const lik=["낮음","중간","높음"].indexOf(r.likelihood);
                        const imp=["낮음","중간","높음"].indexOf(r.impact);
                        return lik===2-ri && imp===ci;
                      }).map(r=><div key={r.id} style={{ fontSize:10, background:"rgba(0,0,0,.08)", borderRadius:4, padding:"1px 4px", margin:1 }}>{r.id}</div>)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display:"flex", gap:12, marginTop:12, fontSize:11 }}>
            {[["#fde8e6","높음"], ["#fff4e0","중간"], ["#e3f5ea","낮음"]].map(([bg,lb])=>(
              <div key={lb} style={{ display:"flex", alignItems:"center", gap:4 }}><div style={{ width:12, height:12, background:bg, border:"1px solid #ccc", borderRadius:2 }}/>{lb}</div>
            ))}
          </div>
        </div>
        {/* 요약 통계 */}
        <div style={css.card}>
          <div style={css.cardTitle}>⚠️ 위험 현황 요약</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
            {[
              { label:"전체 위험 건수", val:risks.length, color:CLR.navy },
              { label:"높음 위험", val:risks.filter(r=>r.grade==="높음").length, color:CLR.red },
              { label:"미조치 건수", val:risks.filter(r=>r.status!=="완료").length, color:CLR.amber },
              { label:"금월 마감 건수", val:2, color:CLR.blue },
            ].map((s,i)=>(
              <div key={i} style={{ background:CLR.gray1, borderRadius:8, padding:"12px 16px" }}>
                <div style={{ fontSize:22, fontWeight:800, color:s.color }}>{s.val}</div>
                <div style={{ fontSize:12, color:CLR.textSub }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize:12, fontWeight:700, color:CLR.navy, marginBottom:8 }}>위험 처리 방법별 분포</div>
          {[["완화",3,"70%",CLR.blue],["수용",1,"20%",CLR.green],["회피",1,"10%",CLR.amber]].map(([nm,cnt,pct,color])=>(
            <div key={nm} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
              <span style={{ width:40, fontSize:12, fontWeight:600 }}>{nm}</span>
              <div style={{ flex:1, height:8, background:CLR.gray2, borderRadius:4, overflow:"hidden" }}>
                <div style={css.barFill(parseInt(pct),color)}/>
              </div>
              <span style={{ fontSize:12, color:CLR.textSub, width:30 }}>{cnt}건</span>
            </div>
          ))}
        </div>
      </div>

      {/* 위험 등록부 테이블 */}
      <div style={css.card}>
        <div style={{ ...css.cardTitle, justifyContent:"space-between" }}>
          <span>📋 위험 등록부 (Risk Register)</span>
          <button style={css.btn(CLR.blue)}>+ 위험 등록</button>
        </div>
        <table style={css.table}>
          <thead>
            <tr>{["위험 ID","위험 내용","구분","위험도","담당팀","마감일","조치 계획","진행률","상태"].map(h=><th key={h} style={css.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {risks.map((r, i) => (
              <tr key={i} style={{ background:i%2===0?"#fff":CLR.gray1, cursor:"pointer" }}>
                <td style={css.td}><code style={{ fontSize:11, color:CLR.blue }}>{r.id}</code></td>
                <td style={{ ...css.td, fontWeight:500, maxWidth:160 }}>{r.title}</td>
                <td style={css.td}><span style={css.chip(CLR.navy,"#e8ecf8")}>{r.category}</span></td>
                <td style={css.td}><span style={css.chip("#fff", gradeColor[r.grade])}>▲ {r.grade}</span></td>
                <td style={{ ...css.td, fontSize:12, color:CLR.textSub }}>{r.owner}</td>
                <td style={{ ...css.td, fontSize:12 }}>{r.due}</td>
                <td style={{ ...css.td, fontSize:12, color:CLR.textSub, maxWidth:140 }}>{r.plan}</td>
                <td style={css.td}>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <div style={{ height:6, width:60, background:CLR.gray2, borderRadius:3, overflow:"hidden" }}>
                      <div style={css.barFill(r.progress, r.progress===100?CLR.green:CLR.blue)}/>
                    </div>
                    <span style={{ fontSize:11 }}>{r.progress}%</span>
                  </div>
                </td>
                <td style={css.td}><span style={css.chip(stColor[r.status], stColor[r.status]+"22")}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 6. 자산 및 개인정보
function AssetView() {
  const assets = [
    { id:"AS-001", name:"CUPPS 여객처리 시스템", type:"IT", grade:"S", dept:"공항운영팀", ip:"10.1.10.20", status:"운영중", control:"ZTNA 적용", pi:true },
    { id:"AS-002", name:"항행안전시설 종합상황센터", type:"OT", grade:"C", dept:"항공통신부", ip:"-", status:"운영중", control:"물리격리+CDS", pi:false },
    { id:"AS-003", name:"ERP 경영지원 시스템", type:"IT", grade:"S", dept:"경영정보부", ip:"10.2.5.100", status:"운영중", control:"MFA+접근통제", pi:true },
    { id:"AS-004", name:"통합데이터플랫폼 (AI DC)", type:"IT", grade:"S/O", dept:"데이터융합부", ip:"10.3.0.0/16", status:"구축중", control:"보안설계 중", pi:true },
    { id:"AS-005", name:"항공정보포털 (대민)", type:"IT", grade:"O", dept:"스마트기획부", ip:"공인IP", status:"운영중", control:"RBI·SWG 적용", pi:false },
    { id:"AS-006", name:"공항 SCADA (시설제어)", type:"OT", grade:"C", dept:"김포항공통신부", ip:"-", status:"운영중", control:"물리격리·망분리", pi:false },
  ];
  const gradeColor = { C:CLR.red, S:CLR.amber, O:CLR.green, "S/O":CLR.blue };
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:20 }}>
        {[
          { label:"전체 자산", val:assets.length, color:CLR.navy },
          { label:"C등급 (기밀)", val:assets.filter(a=>a.grade==="C").length, color:CLR.red },
          { label:"개인정보 처리 자산", val:assets.filter(a=>a.pi).length, color:CLR.amber },
        ].map((s,i)=>(
          <div key={i} style={{ ...css.card, textAlign:"center", marginBottom:0 }}>
            <div style={{ fontSize:28, fontWeight:800, color:s.color }}>{s.val}</div>
            <div style={{ fontSize:13, color:CLR.textSub }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={css.card}>
        <div style={{ ...css.cardTitle, justifyContent:"space-between" }}>
          <span>🖥️ 자산 목록 (IT + OT 통합)</span>
          <div style={{ display:"flex", gap:8 }}>
            <select style={css.select}><option>등급 전체</option><option>C등급</option><option>S등급</option><option>O등급</option></select>
            <button style={css.btn(CLR.blue)}>+ 자산 등록</button>
          </div>
        </div>
        <table style={css.table}>
          <thead>
            <tr>{["자산 ID","자산명","유형","보안등급","담당부서","접속 정보","운영상태","보안통제","개인정보"].map(h=><th key={h} style={css.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {assets.map((a, i) => (
              <tr key={i} style={{ background:i%2===0?"#fff":CLR.gray1 }}>
                <td style={css.td}><code style={{ fontSize:11, color:CLR.blue }}>{a.id}</code></td>
                <td style={{ ...css.td, fontWeight:500 }}>{a.name}</td>
                <td style={css.td}><span style={css.chip(a.type==="OT"?CLR.amber:CLR.blue, a.type==="OT"?CLR.amberPale:CLR.bluePale)}>{a.type}</span></td>
                <td style={css.td}><span style={{ ...css.chip("#fff", gradeColor[a.grade]||CLR.gray4), fontWeight:900 }}>{a.grade}</span></td>
                <td style={{ ...css.td, fontSize:12, color:CLR.textSub }}>{a.dept}</td>
                <td style={{ ...css.td, fontSize:11, fontFamily:"monospace", color:CLR.textSub }}>{a.ip}</td>
                <td style={css.td}><span style={css.chip(a.status==="운영중"?CLR.green:CLR.amber, a.status==="운영중"?CLR.greenPale:CLR.amberPale)}>{a.status}</span></td>
                <td style={{ ...css.td, fontSize:12 }}>{a.control}</td>
                <td style={{ ...css.td, textAlign:"center" }}>{a.pi ? <span style={css.chip(CLR.amber,CLR.amberPale)}>포함</span> : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 7. 증적 생애주기
function EvidenceView() {
  const items = [
    { id:"EV-2024-0531", ctrl:"ISMS-02.2.1", title:"접근통제 정책서 v2.1", type:"문서", source:"수동업로드", date:"2024-12-01", expire:"2025-12-01", hash:"a3f2...91c", status:"유효", mapped:3 },
    { id:"EV-2024-0512", ctrl:"N2SF-AC-02", title:"MFA 설정 로그 (2024.11)", type:"로그", source:"SIEM 자동수집", date:"2024-11-30", expire:"2025-11-30", hash:"b7e1...04a", status:"유효", mapped:2 },
    { id:"EV-2024-0498", ctrl:"ISMS-04.1.2", title:"위험 평가 결과서 2024", type:"문서", source:"수동업로드", date:"2024-10-15", expire:"2025-10-15", hash:"d2c4...88f", status:"만료임박", mapped:5 },
    { id:"EV-2024-0401", ctrl:"GOV-ACC-01", title:"접근통제 점검 결과", type:"점검보고서", source:"수동업로드", date:"2024-08-30", expire:"2025-08-30", hash:"e9a3...12b", status:"유효", mapped:1 },
    { id:"EV-2024-0350", ctrl:"ISMS-02.1.1", title:"자산 목록 (2024년도)", type:"데이터", source:"자산관리시스템", date:"2024-07-01", expire:"2025-07-01", hash:"f1b2...77c", status:"만료", mapped:4 },
  ];
  const stChip = (s) => {
    if(s==="유효") return <span style={css.chip(CLR.green,CLR.greenPale)}>● {s}</span>;
    if(s==="만료임박") return <span style={css.chip(CLR.amber,CLR.amberPale)}>⚠ {s}</span>;
    return <span style={css.chip(CLR.red,CLR.redPale)}>✕ {s}</span>;
  };
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        {[
          { label:"전체 증적", val:items.length, color:CLR.navy },
          { label:"유효 증적", val:items.filter(x=>x.status==="유효").length, color:CLR.green },
          { label:"만료 임박 (30일)", val:items.filter(x=>x.status==="만료임박").length, color:CLR.amber },
          { label:"만료된 증적", val:items.filter(x=>x.status==="만료").length, color:CLR.red },
        ].map((s,i)=>(
          <div key={i} style={{ ...css.card, textAlign:"center", marginBottom:0 }}>
            <div style={{ fontSize:26, fontWeight:800, color:s.color }}>{s.val}</div>
            <div style={{ fontSize:12, color:CLR.textSub }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={css.card}>
        <div style={{ ...css.cardTitle, justifyContent:"space-between" }}>
          <span>📁 증적 목록 — SIEM 자동수집 + 수동업로드 통합</span>
          <button style={css.btn(CLR.blue)}>+ 증적 등록</button>
        </div>
        <table style={css.table}>
          <thead>
            <tr>{["증적 ID","연결 통제항목","증적 제목","유형","수집 방법","등록일","만료일","무결성 해시","상태","매핑 수"].map(h=><th key={h} style={css.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {items.map((e, i) => (
              <tr key={i} style={{ background:i%2===0?"#fff":CLR.gray1, cursor:"pointer" }}>
                <td style={css.td}><code style={{ fontSize:10, color:CLR.blue }}>{e.id}</code></td>
                <td style={css.td}><code style={{ fontSize:11, color:CLR.teal }}>{e.ctrl}</code></td>
                <td style={{ ...css.td, fontWeight:500 }}>{e.title}</td>
                <td style={css.td}><span style={css.chip(CLR.navy,"#e8ecf8")}>{e.type}</span></td>
                <td style={{ ...css.td, fontSize:12, color:e.source.includes("자동")||e.source.includes("SIEM")?CLR.teal:CLR.textSub }}>{e.source}</td>
                <td style={{ ...css.td, fontSize:11, color:CLR.textSub }}>{e.date}</td>
                <td style={{ ...css.td, fontSize:11, color:e.status==="만료"?CLR.red:CLR.textSub }}>{e.expire}</td>
                <td style={css.td}><code style={{ fontSize:10, color:CLR.gray4 }}>{e.hash}</code></td>
                <td style={css.td}>{stChip(e.status)}</td>
                <td style={{ ...css.td, textAlign:"center" }}><span style={css.chip(CLR.blue,CLR.bluePale)}>{e.mapped}개</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 8. 감사 이력
function AuditView() {
  const records = [
    { id:"AU-2024-03", type:"내부감사", scope:"접근통제 전반", date:"2024-10-15~18", auditor:"정보보안팀", findings:5, critical:1, done:3, next:"2025-04-15" },
    { id:"AU-2024-02", type:"국정원 실태평가", scope:"87개 공공기관 현장실사", date:"2024-08-01~03", auditor:"국가정보원", findings:8, critical:2, done:6, next:"2025-08" },
    { id:"AU-2024-01", type:"ISMS-P 인증심사", scope:"ISMS-P 101개 항목", date:"2024-04-10~12", auditor:"KISA 인증기관", findings:3, critical:0, done:3, next:"2025-04" },
  ];
  return (
    <div>
      <div style={css.card}>
        <div style={css.cardTitle}>🔍 감사·점검 이력 관리</div>
        {records.map((r, i) => (
          <div key={i} style={{ border:`1px solid ${CLR.gray2}`, borderRadius:10, marginBottom:16, overflow:"hidden" }}>
            <div style={{ background:CLR.gray1, padding:"12px 18px", display:"flex", alignItems:"center", gap:12, borderBottom:`1px solid ${CLR.gray2}` }}>
              <span style={css.chip(CLR.navy,"#e8ecf8")}>{r.type}</span>
              <span style={{ fontWeight:700, fontSize:14, color:CLR.navy }}>{r.id}</span>
              <span style={{ fontSize:12, color:CLR.textSub }}>{r.date}</span>
              <span style={{ marginLeft:"auto", fontSize:12, color:CLR.textSub }}>감사자: {r.auditor}</span>
            </div>
            <div style={{ padding:"14px 18px" }}>
              <div style={{ fontSize:13, color:CLR.textSub, marginBottom:12 }}>📋 감사 범위: {r.scope}</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
                {[
                  { label:"총 지적사항", val:r.findings, color:CLR.navy },
                  { label:"중대 결함", val:r.critical, color:CLR.red },
                  { label:"조치 완료", val:r.done, color:CLR.green },
                  { label:"다음 감사 예정", val:r.next, color:CLR.blue, isText:true },
                ].map((s,j)=>(
                  <div key={j} style={{ background:CLR.gray1, borderRadius:7, padding:"10px 14px" }}>
                    <div style={{ fontSize:s.isText?13:20, fontWeight:700, color:s.color }}>{s.val}{!s.isText&&"건"}</div>
                    <div style={{ fontSize:11, color:CLR.textSub }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 9. N2SF 보안대책 현황
function N2sfView() {
  const controls = [
    { area:"① 권한", total:48, applied:12, pct:25, key:["최소권한 부여(LP)","계정 생애주기 관리","관리자 권한 분리"], grade:"C/S/O" },
    { area:"② 인증", total:36, applied:20, pct:56, key:["MFA 적용(MA)","단말 인증(DA)","지속적 신원검증(IV)"], grade:"C/S/O" },
    { area:"③ 분리·격리", total:62, applied:8, pct:13, key:["CDS 크로스도메인","하이퍼바이저 격리","마이크로세그멘테이션"], grade:"C/S" },
    { area:"④ 통제", total:54, applied:22, pct:41, key:["정보흐름 통제","원격접속 관리(RA)","세션 관리"], grade:"C/S/O" },
    { area:"⑤ 데이터", total:44, applied:15, pct:34, key:["검증필 암호모듈","전송 암호화","DRM·DLP 적용"], grade:"C/S" },
    { area:"⑥ 정보자산", total:38, applied:10, pct:26, key:["Secure Boot","하드웨어 무결성","모바일 MDM"], grade:"C/S/O" },
  ];
  const models = [
    { no:"모델 2", name:"생성형 AI 활용", status:"설계중", pct:30, kac:"AI 데이터센터(김포) AI 보안 게이트웨이" },
    { no:"모델 4", name:"업무 단말 인터넷 이용", status:"완료", pct:100, kac:"RBI(원격브라우저격리) + SWG 적용" },
    { no:"모델 8", name:"클라우드 기반 통합문서", status:"진행중", pct:60, kac:"DRM + 암호화 + 로컬 저장 금지" },
    { no:"모델 11", name:"정보 연계용 CDS", status:"설계중", pct:20, kac:"CUPPS ↔ 항공사 연계 구간 CDS" },
    { no:"KAC 특화", name:"공항 OT 무선 단말 보안", status:"제안중", pct:5, kac:"ZTNA + CDS(Transfer) 조합" },
  ];
  const stChip=(s)=>{
    const m={완료:[CLR.green,CLR.greenPale],진행중:[CLR.blue,CLR.bluePale],설계중:[CLR.amber,CLR.amberPale],제안중:[CLR.navy,"#e8ecf8"]};
    const[c,bg]=m[s]||[CLR.gray4,"#eee"];
    return <span style={css.chip(c,bg)}>{s}</span>;
  };
  return (
    <div>
      <div style={css.card}>
        <div style={css.cardTitle}>🛡️ N2SF 6대 보안통제 영역별 적용 현황</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
          {controls.map((c, i) => (
            <div key={i} style={{ border:`1px solid ${CLR.gray2}`, borderRadius:10, padding:"16px 18px" }}>
              <div style={{ fontWeight:700, fontSize:14, color:CLR.navy, marginBottom:4 }}>{c.area}</div>
              <div style={{ fontSize:11, color:CLR.textSub, marginBottom:12 }}>적용 등급: {c.grade}</div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:8 }}>
                <span style={{ color:CLR.textSub }}>적용 / 전체</span>
                <span style={{ fontWeight:700, color:c.pct>50?CLR.green:c.pct>25?CLR.amber:CLR.red }}>{c.applied}/{c.total} ({c.pct}%)</span>
              </div>
              <div style={{ height:8, background:CLR.gray2, borderRadius:4, overflow:"hidden", marginBottom:12 }}>
                <div style={css.barFill(c.pct, c.pct>50?CLR.green:c.pct>25?CLR.amber:CLR.red)}/>
              </div>
              <div style={{ fontSize:11, color:CLR.textSub }}>
                {c.key.map((k,j)=><div key={j} style={{ padding:"2px 0" }}>• {k}</div>)}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={css.card}>
        <div style={css.cardTitle}>📐 KAC 정보서비스 모델 적용 현황</div>
        <table style={css.table}>
          <thead>
            <tr>{["모델","모델명","상태","진행률","KAC 특화 보안대책"].map(h=><th key={h} style={css.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {models.map((m, i) => (
              <tr key={i} style={{ background:i%2===0?"#fff":CLR.gray1 }}>
                <td style={css.td}><span style={css.chip(CLR.navy,"#e8ecf8")}>{m.no}</span></td>
                <td style={{ ...css.td, fontWeight:600 }}>{m.name}</td>
                <td style={css.td}>{stChip(m.status)}</td>
                <td style={css.td}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ height:6, width:80, background:CLR.gray2, borderRadius:3, overflow:"hidden" }}>
                      <div style={css.barFill(m.pct, m.pct===100?CLR.green:CLR.blue)}/>
                    </div>
                    <span style={{ fontSize:12 }}>{m.pct}%</span>
                  </div>
                </td>
                <td style={{ ...css.td, fontSize:12, color:CLR.textSub }}>{m.kac}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 10. 개발 RFP 핵심 항목
function RfpView() {
  const items = [
    { cat:"기능 요구사항", list:[
      { id:"FR-01", title:"통합 컴플라이언스 관리", desc:"ISMS-P·ISO27001·N2SF·국정원 실태평가 통제항목 단일 화면 통합 관리. 매년 변경 평가지표 유연 업로드.", priority:"필수" },
      { id:"FR-02", title:"위험 등록부 관리", desc:"위험 식별→분석→대응계획→모니터링 전 생애주기 추적. 정성·정량 분석 지원.", priority:"필수" },
      { id:"FR-03", title:"증적 생애주기 관리", desc:"SIEM 로그 자동 수집 및 통제항목 자동 매핑. 무결성 해시 검증. 만료 알림.", priority:"필수" },
      { id:"FR-04", title:"자산 관리 (IT+OT)", desc:"인사시스템·자산관리시스템 API 연동. IT/OT 자산 통합 목록. C/S/O 등급 관리.", priority:"필수" },
      { id:"FR-05", title:"CISO 대시보드", desc:"전사 보안점수·컴플라이언스 달성률·미조치 위험 실시간 가시화. 역할별 커스텀 화면.", priority:"필수" },
      { id:"FR-06", title:"워크플로우·알림", desc:"결재 라인 설정. 마감일 자동 알림. SLA 관리. 모바일 앱 푸시 알림 지원.", priority:"권장" },
    ]},
    { cat:"기술 요구사항", list:[
      { id:"TR-01", title:"시스템 아키텍처", desc:"MSA(마이크로서비스) 기반. KAC 내부망 폐쇄 환경 설치형. 컨테이너(Kubernetes) 운영.", priority:"필수" },
      { id:"TR-02", title:"보안 요구사항", desc:"국정원 검증필 암호모듈 적용. ZTNA 기반 접근제어(PDP/PEP). DB 컬럼 암호화. 전송 TLS 1.3.", priority:"필수" },
      { id:"TR-03", title:"외부 시스템 연동", desc:"REST API 기반 HR·자산관리·SIEM 연동. 표준 JSON 포맷. API 버전 관리.", priority:"필수" },
      { id:"TR-04", title:"성능·가용성", desc:"동시 사용자 200명 응답시간 3초 이내. 가용성 99.5% 이상. 이중화 구성.", priority:"필수" },
      { id:"TR-05", title:"형상관리·배포", desc:"Git 기반 소스 관리. CI/CD 파이프라인. 개발·스테이징·운영 환경 분리.", priority:"필수" },
    ]},
    { cat:"구현·테스트 요구사항", list:[
      { id:"IR-01", title:"사업 기간 산정", desc:"기능점수(FP) 기반 개발비 산정. SW대가산정 가이드(2024) 준용. FP 산정 근거서 제출.", priority:"필수" },
      { id:"IR-02", title:"단계별 테스트", desc:"단위테스트→통합테스트→인수테스트 기준 사전 수립. 핵심기능 시나리오 기반 테스트. 성능 테스트 포함.", priority:"필수" },
      { id:"IR-03", title:"사용자 인수테스트", desc:"기능 부합성·사용자 편의성·성능·보안성 기준. KAC 보안실무자·CISO·감사인 3개 역할 시나리오.", priority:"필수" },
    ]},
  ];
  const prChip=(p)=>p==="필수"?<span style={css.chip("#fff",CLR.red)}>필수</span>:<span style={css.chip(CLR.blue,CLR.bluePale)}>권장</span>;
  return (
    <div>
      <div style={{ ...css.card, borderLeft:`4px solid ${CLR.navy}`, marginBottom:20 }}>
        <div style={css.cardTitle}>📄 CSR-10 개발용 RFP 핵심 요구사항</div>
        <div style={{ fontSize:13, color:CLR.textSub }}>
          본 화면은 GRC 시스템 개발 발주를 위한 RFP에 포함될 핵심 요구사항 항목입니다.<br/>
          SW사업 대가산정 가이드(2024) 기준 기능점수(FP) 산정 및 FP 산정 근거서 함께 납품.
        </div>
      </div>
      {items.map((cat, ci) => (
        <div key={ci} style={css.card}>
          <div style={css.cardTitle}>{cat.cat}</div>
          <table style={css.table}>
            <thead>
              <tr>{["요구사항 ID","제목","상세 내용","우선순위"].map(h=><th key={h} style={css.th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {cat.list.map((r, i) => (
                <tr key={i} style={{ background:i%2===0?"#fff":CLR.gray1 }}>
                  <td style={css.td}><code style={{ fontSize:12, color:CLR.blue, fontWeight:700 }}>{r.id}</code></td>
                  <td style={{ ...css.td, fontWeight:600, width:180 }}>{r.title}</td>
                  <td style={{ ...css.td, fontSize:13, color:CLR.textSub }}>{r.desc}</td>
                  <td style={{ ...css.td, textAlign:"center" }}>{prChip(r.priority)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 메인 앱
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function App() {
  const [active, setActive] = useState("dash");

  const renderView = () => {
    switch(active) {
      case "arch":       return <ArchView />;
      case "menu":       return <MenuStructView />;
      case "dash":       return <DashView />;
      case "compliance": return <ComplianceView />;
      case "risk":       return <RiskView />;
      case "asset":      return <AssetView />;
      case "evidence":   return <EvidenceView />;
      case "audit":      return <AuditView />;
      case "n2sf":       return <N2sfView />;
      case "rfp":        return <RfpView />;
      default:           return <DashView />;
    }
  };

  const currentMenu = MENU.find(m => m.id === active);

  const groups = [...new Set(MENU.map(m => m.group))];

  return (
    <div style={css.page}>
      {/* 탑바 */}
      <div style={css.topbar}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#3a7fd4" }} />
        <span style={css.logo}>KAC 통합 GRC 시스템</span>
        <span style={{ fontSize: 12, color: "#7a8fbf" }}>— (개인)정보보호 통합 거버넌스·위험관리·컴플라이언스</span>
        <div style={css.topRight}>
          <span style={css.badge("#1e5cb3")}>CSR-08~10 기반</span>
          <span style={css.badge("#0d7a6a")}>N2SF 1.0 연동</span>
          <span style={{ fontSize: 13, color: "#b0bedc" }}>CISO 관리자</span>
        </div>
      </div>

      <div style={css.layout}>
        {/* 사이드바 */}
        <div style={css.sidebar}>
          {groups.map(group => (
            <div key={group} style={css.sideGroup}>
              <div style={css.sideLabel}>{group}</div>
              {MENU.filter(m => m.group === group).map(m => (
                <div key={m.id} style={css.sideItem(active === m.id)} onClick={() => setActive(m.id)}>
                  <span>{m.icon}</span>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* 메인 콘텐츠 */}
        <div style={css.main}>
          {/* 페이지 헤더 */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <span style={{ fontSize: 22 }}>{currentMenu?.icon}</span>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: CLR.navy }}>{currentMenu?.label}</h2>
            </div>
            <div style={{ display: "flex", gap: 8, fontSize: 12, color: CLR.textSub, alignItems: "center" }}>
              <span>KAC 통합 GRC</span><span>›</span><span>{currentMenu?.group}</span><span>›</span>
              <span style={{ color: CLR.blue, fontWeight: 600 }}>{currentMenu?.label}</span>
              <span style={{ marginLeft: "auto", color: CLR.gray4 }}>기준: 2026년 4월 14일</span>
            </div>
          </div>

          {renderView()}
        </div>
      </div>
    </div>
  );
}
