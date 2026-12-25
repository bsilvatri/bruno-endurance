import React, { useState, useEffect, useRef, useCallback, useMemo, Fragment, createContext, useContext } from "react";
import "./App.css";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

/* ─── TOKENS ─── */
const SB_URL = import.meta.env.VITE_SB_URL;
const _BUILD=Date.now();const SB_KEY = import.meta.env.VITE_SB_KEY;
const MB_TOKEN = import.meta.env.VITE_MB_TOKEN;

const SBH = { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json" };

// ── Language context ──────────────────────────────────────────────────────

const FTP_DATA = [
  {date:"Jan '23", ftp:269},
  {date:"Feb '23", ftp:273},
  {date:"Mar '23", ftp:273},
  {date:"May '23", ftp:293},
  {date:"Jun '23", ftp:300},
  {date:"Jul '23", ftp:310},
  {date:"Oct '23", ftp:310},
  {date:"Feb '24", ftp:319},
  {date:"Mar '24", ftp:328},
  {date:"Jun '24", ftp:328},
  {date:"Sep '24", ftp:302},
  {date:"Dec '24", ftp:302},
  {date:"Mar '25", ftp:328},
  {date:"Oct '25", ftp:346},
];

const LangContext = createContext("en");
const useLang = () => useContext(LangContext);

const T = {
  en: {
    nav: ["ORIGIN","RACES","NUMBERS","THE PATH","THE WORLD","RECENT"],
    synced: (t) => `· synced ${t}`,
    motto: "Shugyō — the quiet discipline of giving yourself to a demanding process, often repetitive, uncomfortable, and humbling, day after day — not because it is easy or glamorous, but because the repetition itself becomes the path to refining skill, character, and self-mastery.",
    activities: "ACTIVITIES", kilometers: "KILOMETERS", miles: "MILES", hours: "HOURS", mClimbed: "M CLIMBED", ftClimbed: "FT CLIMBED",
    lapsEarth: (n) => `${n} laps around the Earth`,
    fullDays: (n) => `${n} full days`,
    everests: (n) => `${n} Everests base camp to summit`,
    restDaysIn: (n, y) => `${n} rest days in ${y}`,
    forewordTitle: "ORIGIN",
    foreword: [
      "Like many, endurance sports came into my life when I decided I needed to change course. Even though I was lifting, I was depressed, drinking, living for the next party, and had just come out of an extremely toxic relationship. What started as a personal challenge quickly became a lifestyle — one that changed me inside and out.",
      "Triathlon brought discipline, self-discovery, self-respect, and a clear mind. It gave me consistency, and an unshakable, insatiable desire to evolve — in sport and in life.",
      "I'm a numbers guy, always have been. I like keeping track of my accomplishments as a daily reminder of where I came from, where I am, and what I'm still capable of.",
      "This is the never-ending search for my own limits.",
    ],
    fromCity: "From Tokyo — and all over the world — to Rio de Janeiro",
    races: "RACES", runs: "RUNS", rides: "RIDES", swims: "SWIMS",
    personalRecords: "PERSONAL RECORDS",
    raceHistoryLabel: (r,f,dnf,dns,dnc) => `RACE HISTORY — ${r} RACES · ${f} FINISHES · ${dnf} DNF · ${dns} DNS · ${dnc} DNC`,
    raceHeaders: ["RACE","DATE","SWIM","BIKE","RUN","FINISH"],
    personalBests: "PERSONAL BESTS", longest: "LONGEST", elevationGain: "ELEVATION GAIN",
    fastestRun: "fastest times across standard running distances",
    fastestRide: "fastest times across standard ride distances",
    statsTitle: "every rep, accounted for.",
    actByDay: "Activity by Time of Day", peakTime: "peak: early morning",
    avgDistByDay: "Avg Distance by Day", consistencySub: "no day is a day off from the path",
    distDist: "Distance Distribution", distDistSub: "activity counts by distance",
    allTimeActs: "All-time Activities", bySportType: "by sport type",
    activityStreaks: "Activity Streaks", consecutiveDays: "consecutive days",
    bestStreak: "BEST STREAK", currentStreak: "CURRENT STREAK", activeDays: "ACTIVE DAYS",
    actMixOverTime: "Activity Mix Over Time", actMixSub: "% of training hours per sport per year",
    speedDist: "Speed Distribution (km/h)", speedDistSub: "ride speed buckets",
    paceDist: "Pace Distribution (min/km)", paceDistSub: "running pace buckets",
    swimPaceDist: "Pace Distribution (min/100m)", swimPaceDistSub: "swim pace buckets",
    hrZones: "Heart Rate Zones",
    indoorOutdoor: "Indoor vs Outdoor",
    progressionSub: "Every square is a day. The darker it is, the more the practice asked.",
    geoSub: "i get around.",
    gpsActivities: "GPS ACTIVITIES", uniqueLocations: "UNIQUE LOCATIONS",
    countries: "COUNTRIES", continents: "CONTINENTS",
    locationCount: (n) => `${n} ${n===1?"location":"locations"}`,
    recentTitle: "RECENT ACTIVITIES", recentSub: "the latest pages of the practice.",
    showAll: (n) => `SHOW ALL ${n} ACTIVITIES`,
    totalTime: "Total Time", totalDistance: "Total Distance", timeBreakdown: "Time Breakdown",
    dataFooter: "Data synced live from Strava. Not affiliated with Strava, Inc.",
    followStrava: "Follow me on Strava",
    builtBy: "Built by Bruno Silva © 2026",
    inspiredBy: "Inspired by",
    viewOnStrava: "VIEW ON STRAVA →",
    distanceLabel: "DISTANCE", timeLabel: "TIME", avgPace: "AVG PACE", avgSpeed: "AVG SPEED",
    elevationLabel: "ELEVATION", avgHr: "AVG HR (BPM)", dateLabel: "DATE",
    actCount: (n) => `${n} activities`,
    thisWeek: "THIS WEEK", lastWeek: "LAST WEEK", thisMonth: "THIS MONTH",
    last60: "LAST 60 DAYS", ytd: "YEAR TO DATE",
    daysWord: "days",
    translateCountry: (c) => c,
    dnfNote: "DNF — Did not finish | DNS — Did not start | DNC — Did not count",
    unofficialNote: "Watch times from Strava; official results pending",
    annualDist: "Annual Distance", ftpTitle: "FTP Evolution", ftpSub: "functional threshold power over time", ftpTitle: "FTP Evolution", ftpSub: "functional threshold power over time", sectionNotable: "KEY", sectionStats: "The Numbers", sectionGeo: "THE WORLD", sectionProg: "THE PATH",
    statsSubtitle: (tab) => `${tab.charAt(0).toUpperCase()+tab.slice(1)}`,
  },
  pt: {
    nav: ["ORIGEM","PROVAS","NÚMEROS","O CAMINHO","O MUNDO","RECENTES"],
    synced: (t) => `· sincronizado ${t}`,
    motto: "Shugyō — a disciplina silenciosa de se entregar a um processo exigente, muitas vezes repetitivo, desconfortável e capaz de nos colocar no devido lugar, dia após dia — não porque ele é fácil ou glamouroso, mas porque a própria repetição se torna o caminho para refinar habilidade, caráter e autodomínio.",
    activities: "ATIVIDADES", kilometers: "QUILÔMETROS", miles: "MILHAS", hours: "HORAS", mClimbed: "M ESCALADOS", ftClimbed: "PÉS ESCALADOS",
    lapsEarth: (n) => `${n} voltas ao redor da Terra`,
    fullDays: (n) => `${n} dias completos`,
    everests: (n) => `${n} Everests até o campo base`,
    restDaysIn: (n, y) => `${n} dias de descanso em ${y}`,
    forewordTitle: "ORIGEM",
    foreword: [
      "Como muitos, os esportes de endurance chegaram quando decidi que precisava mudar o meu rumo. Mesmo treinando musculação, eu estava deprimido, bebendo, vivendo de festa, e tinha acabado de sair de um relacionamento extremamente tóxico. O que começou como um desafio pessoal rapidamente se transformou em um estilo de vida — um que me mudou por dentro e por fora.",
      "O triathlon me trouxe disciplina, autoconhecimento, autoestima e clareza mental. Me deu consistência e um desejo inabalável e insaciável, de evoluir — no esporte e na vida.",
      "Eu sempre fui um cara de números. Gosto de registrar minhas conquistas como um lembrete diário de onde eu vim, onde estou e do que ainda sou capaz.",
      "Essa é a busca interminável pelos meus próprios limites.",
    ],
    fromCity: "De Tóquio — e de todo o mundo — ao Rio de Janeiro",
    races: "PROVAS", runs: "CORRIDAS", rides: "PEDAIS", swims: "NATAÇÕES",
    personalRecords: "RECORDES PESSOAIS",
    raceHistoryLabel: (r,f,dnf,dns,dnc) => `HISTÓRICO — ${r} PROVAS · ${f} FINALIZADAS · ${dnf} DNF · ${dns} DNS · ${dnc} DNC`,
    raceHeaders: ["PROVA","DATA","NATAÇÃO","CICLISMO","CORRIDA","CHEGADA"],
    personalBests: "RECORDES PESSOAIS", longest: "MAIS LONGO", elevationGain: "GANHO DE ALTITUDE",
    fastestRun: "tempos mais rápidos nas distâncias padrão de corrida",
    fastestRide: "tempos mais rápidos nas distâncias padrão de ciclismo",
    statsTitle: "cada repetição, registrada.",
    actByDay: "Atividade por Hora do Dia", peakTime: "pico: manhã cedo",
    avgDistByDay: "Distância Média por Dia", consistencySub: "nenhum dia fica fora do caminho",
    distDist: "Distribuição de Distâncias", distDistSub: "contagem de atividades por distância",
    allTimeActs: "Atividades no Total", bySportType: "por modalidade",
    activityStreaks: "Sequências de Atividades", consecutiveDays: "dias consecutivos",
    bestStreak: "MELHOR SEQUÊNCIA", currentStreak: "SEQUÊNCIA ATUAL", activeDays: "DIAS ATIVOS",
    actMixOverTime: "Mix de Atividades ao Longo do Tempo", actMixSub: "% das horas de treino por modalidade por ano",
    speedDist: "Distribuição de Velocidade (km/h)", speedDistSub: "faixas de velocidade no ciclismo",
    paceDist: "Distribuição de Pace (min/km)", paceDistSub: "faixas de pace na corrida",
    swimPaceDist: "Distribuição de Pace (min/100m)", swimPaceDistSub: "faixas de pace na natação",
    hrZones: "Zonas de Frequência Cardíaca",
    indoorOutdoor: "Indoor vs Outdoor",
    progressionSub: "Cada quadrado é um dia. Quanto mais escuro, mais a prática pediu.",
    geoSub: "eu dou voltas pelo mundo.",
    gpsActivities: "ATIVIDADES GPS", uniqueLocations: "LOCAIS ÚNICOS",
    countries: "PAÍSES", continents: "CONTINENTES",
    locationCount: (n) => `${n} ${n===1?"local":"locais"}`,
    recentTitle: "ATIVIDADES RECENTES", recentSub: "as páginas mais recentes da prática.",
    showAll: (n) => `VER TODAS AS ${n} ATIVIDADES`,
    totalTime: "Tempo Total", totalDistance: "Distância Total", timeBreakdown: "Distribuição do Tempo",
    dataFooter: "Dados sincronizados ao vivo do Strava. Não afiliado à Strava, Inc.",
    followStrava: "Siga-me no Strava",
    builtBy: "Desenvolvido por Bruno Silva © 2026",
    inspiredBy: "Inspirado em",
    viewOnStrava: "VER NO STRAVA →",
    distanceLabel: "DISTÂNCIA", timeLabel: "TEMPO", avgPace: "PACE MÉDIO", avgSpeed: "VELOCIDADE MÉDIA",
    elevationLabel: "ALTITUDE", avgHr: "FC MÉDIA (BPM)", dateLabel: "DATA",
    actCount: (n) => `${n} atividades`,
    thisWeek: "ESTA SEMANA", lastWeek: "SEMANA PASSADA", thisMonth: "ESTE MÊS",
    last60: "ÚLTIMOS 60 DIAS", ytd: "ANO ATÉ HOJE",
    daysWord: "dias",
    translateCountry: (c) => ({ "Brazil":"Brasil","Portugal":"Portugal","United States":"Estados Unidos","Argentina":"Argentina","Uruguay":"Uruguai","Chile":"Chile","Colombia":"Colômbia","Peru":"Peru","France":"França","Spain":"Espanha","Italy":"Itália","Germany":"Alemanha","United Kingdom":"Reino Unido","Japan":"Japão","Mexico":"México","Panama":"Panamá","Australia":"Austrália","Netherlands":"Holanda","Switzerland":"Suíça","Austria":"Áustria","Belgium":"Bélgica","Sweden":"Suécia","Norway":"Noruega","Denmark":"Dinamarca","Finland":"Finlândia","Ireland":"Irlanda","Greece":"Grécia","Croatia":"Croácia","Czech Republic":"República Checa","Poland":"Polônia","Hungary":"Hungria","Romania":"Romênia","South Africa":"África do Sul","New Zealand":"Nova Zelândia","Canada":"Canadá","Singapore":"Singapura","Thailand":"Tailândia" })[c] || c,
    dnfNote: "DNF — Não concluiu | DNS — Não largou | DNC — Não contabilizado",
    unofficialNote: "Tempos do relógio (Strava); resultado oficial pendente",
    annualDist: "Distância Anual", ftpTitle: "Evolução do FTP", ftpSub: "potência no limiar funcional ao longo do tempo", ftpTitle: "Evolução do FTP", ftpSub: "potência de limiar funcional ao longo do tempo", sectionNotable: "DESTAQUES", sectionStats: "Os Números", sectionGeo: "O MUNDO", sectionProg: "O CAMINHO",
    statsSubtitle: (tab) => tab==="all"?"Geral":tab==="run"?"Corrida":tab==="ride"?"Pedais":"Natação",
  },
};

const rpc = (fn, args = {}) => fetch(`${SB_URL}/rest/v1/rpc/${fn}`, { method: "POST", headers: SBH, body: JSON.stringify(args) }).then(r => r.json());
const q = path => fetch(`${SB_URL}/rest/v1/${path}`, { headers: SBH }).then(r => r.json());
const safe = (d, fb = []) => Array.isArray(d) ? d : fb;

/* ─── COLORS ─── */
const C = {
  bg: "#F2EDE3",      // washi paper
  surface: "#EAE3D6",
  card: "#E2D9C8",
  border: "#D8D0C0",
  ink: "#1B1A17",     // sumi ink
  dim: "#3A3732",
  muted: "#5E5A52",
  faint: "#857F73",
  green: "#B3261E",   // accent: hanko red (key kept for existing references)
  greenMid: "#5C7A45",
  greenLight: "#5C7A45",
  run: "#5C7A45",
  ride: "#C4622D",
  swim: "#2E7DA6",
  white: "#FFFFFF",
};

/* ─── FONTS ─── */
const F = {
  heading: "'Shippori Mincho', serif",
  body: "'Inter', sans-serif",
  mono: "'IBM Plex Mono', monospace",
};

/* ─── POLYLINE DECODER ─── */
function decodePoly(str) {
  if (!str) return [];
  let i = 0, lat = 0, lng = 0, coords = [];
  while (i < str.length) {
    let b, shift = 0, result = 0;
    do { b = str.charCodeAt(i++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
    lat += (result & 1) ? ~(result >> 1) : (result >> 1);
    shift = 0; result = 0;
    do { b = str.charCodeAt(i++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
    lng += (result & 1) ? ~(result >> 1) : (result >> 1);
    coords.push([lng / 1e5, lat / 1e5]);
  }
  return coords;
}

/* ─── MAPBOX LOADER ─── */
let mbReady = false, mbCbs = [];
function loadMapbox(cb) {
  if (window.mapboxgl) { window.mapboxgl.accessToken = MB_TOKEN; cb(); return; }
  if (mbReady) { mbCbs.push(cb); return; }
  mbReady = true;
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://api.mapbox.com/mapbox-gl-js/v3.3.0/mapbox-gl.css"; document.head.appendChild(l);
  const s = document.createElement("script"); s.src = "https://api.mapbox.com/mapbox-gl-js/v3.3.0/mapbox-gl.js";
  s.onload = () => { window.mapboxgl.accessToken = MB_TOKEN; cb(); mbCbs.forEach(f => f()); mbCbs = []; };
  document.head.appendChild(s);
}

/* ─── HOOKS ─── */
function useCountUp(target, duration = 2000) {
  const [val, setVal] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (!target || started.current) return;
    started.current = true;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      const e = 1 - Math.pow(1 - p, 4);
      setVal(Math.floor(e * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);
  return val;
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const fn = () => {
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 80) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return [active, setActive];
}

/* ─── ACTIVITY MAP ─── */
function ActivityMap({ polyline, type, height = 300 }) {
  const ref = useRef(null);
  const mapRef = useRef(null);
  const [ready, setReady] = useState(false);
  const color = type === "Swim" ? "#4A8FD4" : type === "Ride" || type === "VirtualRide" ? "#C06030" : "#4A7A58";

  useEffect(() => {
    if (!polyline) { setReady(true); return; }
    loadMapbox(() => {
      if (!ref.current || mapRef.current) return;
      const coords = decodePoly(polyline);
      if (!coords.length) { setReady(true); return; }
      const lngs = coords.map(c => c[0]), lats = coords.map(c => c[1]);
      const map = new window.mapboxgl.Map({
        container: ref.current,
        style: "mapbox://styles/mapbox/dark-v11",
        bounds: [[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]],
        fitBoundsOptions: { padding: 40 },
        interactive: false,
        attributionControl: false,
      });
      mapRef.current = map;
      map.on("load", () => {
        map.addSource("r", { type: "geojson", data: { type: "Feature", geometry: { type: "LineString", coordinates: coords } } });
        map.addLayer({ id: "r", type: "line", source: "r", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": color, "line-width": 3, "line-opacity": 0.95 } });
        setReady(true);
      });
    });
    return () => { if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; } };
  }, [polyline]);

  return (
    <div style={{ position: "relative", height, background: "#1a1a2e", borderRadius: 4, overflow: "hidden" }}>
      <div ref={ref} style={{ width: "100%", height: "100%" }} />
      {!ready && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: C.faint, fontFamily: F.mono, fontSize: "0.7rem" }}>
          {polyline ? "loading..." : "no route data"}
        </div>
      )}
      {ready && <div style={{ position: "absolute", bottom: 6, right: 8, fontFamily: F.mono, fontSize: "0.55rem", color: "rgba(255,255,255,0.4)" }}>mapbox</div>}
    </div>
  );
}

/* ─── SHARED COMPONENTS ─── */
const Divider = ({ my = "2.5rem" }) => <div style={{ borderTop: `1px solid ${C.border}`, margin: `${my} 0` }} />;

const Label = ({ children, color }) => (
  <div style={{ fontFamily: F.mono, fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: color || C.muted, marginBottom: "0.4rem" }}>
    {children}
  </div>
);

const KANJI_NUM = ["〇","一","二","三","四","五","六","七","八","九","十"];
const SectionNum = ({ n }) => (
  <div aria-hidden="true" style={{ fontFamily: F.heading, fontSize: "2.4rem", fontWeight: 700, lineHeight: 1, color: C.green, marginBottom: "0.75rem" }}>{KANJI_NUM[n] ?? n}</div>
);

const SportTab = ({ label, active, onClick, color }) => (
  <button onClick={onClick} style={{
    fontFamily: F.mono, fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase",
    padding: "5px 14px", border: `1px solid ${active ? color : C.border}`, borderRadius: 2,
    background: "transparent", color: active ? color : C.muted, cursor: "pointer",
    transition: "all 0.15s",
  }}>{label}</button>
);

const SubTab = ({ label, active, onClick }) => (
  <button onClick={onClick} style={{
    fontFamily: F.mono, fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase",
    padding: "5px 16px", border: `1px solid ${active ? C.ink : C.border}`, borderRadius: 2,
    background: active ? C.ink : "transparent", color: active ? C.white : C.muted,
    cursor: "pointer", transition: "all 0.15s",
  }}>{label}</button>
);

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, padding: "8px 12px", fontFamily: F.mono, fontSize: "0.65rem", color: C.ink }}>
      {label && <div style={{ color: C.faint, marginBottom: 4 }}>{label}</div>}
      {payload.map(p => (
        <div key={p.dataKey} style={{ color: p.color || C.white }}>
          {p.name || p.dataKey}: <strong>{typeof p.value === "number" ? (Number.isInteger(p.value) ? p.value.toLocaleString() : p.value.toFixed(1)) : p.value}</strong>{p.unit||""}
        </div>
      ))}
    </div>
  );
};



function NotableTable({ rows, cols, selected, onSelect, sportColor, colGap="0" }) {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: cols.map(c => c.w).join(" "), columnGap: colGap, padding: "0.4rem 0.75rem", borderBottom: `1px solid ${C.border}` }}>
        {cols.map(c => <div key={c.k} style={{ fontFamily: F.mono, fontSize: "0.52rem", letterSpacing: "0.12em", textTransform: "uppercase", color: C.faint }}>{c.l}</div>)}
      </div>
      {rows.map((r, i) => (
        <div key={i} onClick={() => onSelect(i)}
          style={{ display: "grid", gridTemplateColumns: cols.map(c => c.w).join(" "), columnGap: colGap, padding: "0.7rem 0.75rem", borderBottom: `1px solid ${C.border}`, cursor: "pointer", background: selected === i ? C.card : "transparent", transition: "background 0.12s" }}>
          {cols.map(c => (
            <div key={c.k} style={{ fontFamily: F.mono, fontSize: "0.82rem", color: c.accent ? sportColor : C.ink, fontWeight: c.bold ? 600 : 400 }}>
              {c.k === "#" ? `#${i + 1}` : r[c.k]}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ─── NOTABLE SECTION ─── */
function NotableSection({
  unitSystem="metric"
}) {
  const lang = useLang();
  const [sport, setSport] = useState("races");
  const [tab, setTab] = useState("pbs");
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(0);
  const [loading, setLoading] = useState(true);
  const [prs, setPrs] = useState([]);
  useEffect(() => {
    const ACT_MAP = {"400m":6796419022,"1/2 mile":12017370695,"1K":12017370695,"1 mile":10799004879,"2 mile":10799004879,"5K":10991460408,"10K":14300148280,"15K":14300148280,"10 mile":14300148280,"20K":14300148280,"Half-Marathon":14300148280,"30K":17985954019};
    q("best_efforts?select=distance_label,elapsed_time,sport&sport=eq.run&order=elapsed_time.asc")
      .then(async bes => {
        if (!Array.isArray(bes)) return;
        const relevant = bes.filter(b => ACT_MAP[b.distance_label]);
        const uniqueIds = [...new Set(relevant.map(b => ACT_MAP[b.distance_label]))];
        const actMap = {};
        await Promise.all(uniqueIds.map(id =>
          q(`activities?select=id,name,start_date_local,distance,total_elevation_gain,average_heartrate,map_summary_polyline&id=eq.${id}`)
            .then(rows => { if (Array.isArray(rows) && rows.length) actMap[id] = rows[0]; })
        ));
        setPrs(relevant.map(b => ({ _label:b.distance_label, _elapsed:b.elapsed_time, ...actMap[ACT_MAP[b.distance_label]] })));
      });
  }, []);
  const RIDE_PBS = [
    {_label:"5 mile",  _elapsed:7*60+53,  id:16406770785},
    {_label:"10K",     _elapsed:10*60+22, id:16406770785},
    {_label:"10 mile", _elapsed:17*60+35, id:15720410671},
    {_label:"20K",     _elapsed:22*60+16, id:15720410671},
    {_label:"30K",     _elapsed:38*60+54, id:15673537428},
    {_label:"40K",     _elapsed:52*60+34, id:15997359779},
    {_label:"50K",     _elapsed:67*60+39, id:15997359779},
    {_label:"80K",     _elapsed:110*60+7, id:15153073543},
    {_label:"50 mile", _elapsed:110*60+47,id:15153073543},
    {_label:"90K",     _elapsed:124*60+54,id:15153073543},
    {_label:"100K",    _elapsed:141*60+38,id:17973709735},
    {_label:"100 mile",_elapsed:239*60+49,id:17973709735},
    {_label:"180K",    _elapsed:271*60+36,id:17973709735},
  ];
  const [ridePbs, setRidePbs] = useState([]);
  useEffect(() => {
    const uniqueIds = [...new Set(RIDE_PBS.map(b => b.id))];
    const actMap = {};
    Promise.all(uniqueIds.map(id =>
      q(`activities?select=id,name,start_date_local,distance,total_elevation_gain,average_heartrate,average_speed,map_summary_polyline&id=eq.${id}`)
        .then(rows => { if (Array.isArray(rows) && rows.length) actMap[id] = rows[0]; })
    )).then(() => setRidePbs(RIDE_PBS.map(b => ({ ...b, ...actMap[b.id] }))));
  }, []);
  const sportColor = sport === "run" ? C.run : sport === "ride" ? C.ride : C.swim;
  useEffect(() => {
    if (sport === "races") { setLoading(false); return; }
    setLoading(true); setSelected(0);
    let queryUrl = "";
    if ((sport === "run" || sport === "ride") && tab === "pbs") { setLoading(false); return; }
    else if (tab === "longest") { const tf = sport==="ride"?"type=in.(Ride,VirtualRide)":sport==="swim"?"type=eq.Swim":"type=eq.Run"; queryUrl=`activities?select=id,name,start_date_local,distance,moving_time,total_elevation_gain,average_heartrate,average_speed,map_summary_polyline&${tf}&order=distance.desc&limit=10`; }
    else if (tab === "elevation") { const tf = sport==="ride"?"type=in.(Ride,VirtualRide)":"type=eq.Run"; queryUrl=`activities?select=id,name,start_date_local,distance,moving_time,total_elevation_gain,average_heartrate,average_speed,map_summary_polyline&${tf}&total_elevation_gain=gt.0&order=total_elevation_gain.desc&limit=10`; }
    if (!queryUrl) { setLoading(false); return; }
    q(queryUrl).then(data => { setRows(safe(data)); setLoading(false); }).catch(() => setLoading(false));
  }, [sport, tab]);
  useEffect(() => {
    if (sport === "races") return;
    if (sport === "swim") setTab("longest"); else setTab("pbs");
  }, [sport]);
  const cur = rows[selected];
  const fmtTime = s => { if (!s) return "—"; const h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sec=s%60; return h>0?`${h}:${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`:`${m}:${String(sec).padStart(2,"0")}`; };
  const fmtDate = d => d ? new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}) : "";
  const fmtPace = (t,d) => { if(!t||!d) return "—"; const s=unitSystem==="imperial"?t/(d/1609.34):t/(d/1000); return `${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,"0")}/${unitSystem==="imperial"?"mi":"km"}`; };
  const fmtSpeed = s => s?`${unitSystem==="imperial"?(s*2.237).toFixed(1):(s*3.6).toFixed(1)} ${unitSystem==="imperial"?"mi/h":"km/h"}`:"—";
  const fmtSwimPace = (t,d) => { if(!t||!d) return "—"; const s=unitSystem==="imperial"?t/(d/91.44):t/(d/100); return `${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,"0")}/${unitSystem==="imperial"?"100yd":"100m"}`; };
  const cols = tab==="pbs"?[{k:"#",l:"#",w:"40px"},{k:"dist",l:"Distance",w:"120px"},{k:"time",l:"Time",w:"1fr",mono:true,accent:true}]:tab==="elevation"?[{k:"#",l:"#",w:"30px"},{k:"date",l:"Date",w:"110px"},{k:"dist",l:"Dist",w:"80px"},{k:"elev",l:"Elevation",w:"85px",accent:true}]:[{k:"#",l:"#",w:"40px"},{k:"date",l:"Date",w:"110px"},{k:"dist",l:"Distance",w:"1fr",accent:true}];
  const tableRows = rows.map(r => ({
    dist: sport==="swim"?(unitSystem==="imperial"?Math.round(r.distance*1.09361)+" yd":Math.round(r.distance)+" m"):(unitSystem==="imperial"?(r.distance/1609.34).toFixed(1)+" mi":(r.distance/1000).toFixed(1)+" km"),
    date: fmtDate(r.start_date_local), time: fmtTime(r.moving_time),
    elev: unitSystem==="imperial"?`${Math.round((r.total_elevation_gain||0)*3.28084)} ft`:`${Math.round(r.total_elevation_gain||0)} m`,
    name: r.name,
  }));
  const [races, setRaces] = useState([]);
  useEffect(() => {
    q("races?select=*&order=race_date.asc").then(d => setRaces(safe(d)));
  }, []);
  const fmtRace = t => { if (t==null) return "—"; const h=Math.floor(t/3600),m=Math.floor((t%3600)/60),x=t%60; return `${h}:${String(m).padStart(2,"0")}:${String(x).padStart(2,"0")}`; };
  const raceYY = d => { const dt=new Date(d+"T12:00:00"); return `${dt.toLocaleDateString("en-US",{month:"short"})} '${String(dt.getFullYear()).slice(2)}`; };
  const raceShort = (n,d) => `${n.replace(/^(IM70\.3|IM|Ironman|Challenge)\s+/i,"").split(" ")[0]} '${d.slice(2,4)}`;
  const finishedHalf = races.filter(r => r.status==="fin" && r.distance==="70.3");
  const podium = [...finishedHalf].filter(r=>r.finish).sort((a,b)=>a.finish-b.finish).slice(0,3);
  const bestOf = k => finishedHalf.filter(r=>r[k]).reduce((b,r)=>!b||r[k]<b[k]?r:b, null);
  const RACES = races.map(r => ({
    race: r.name, date: raceYY(r.race_date), full: r.distance==="140.6", official: r.official,
    swim: fmtRace(r.swim), bike: fmtRace(r.bike), run: fmtRace(r.run),
    finish: r.status==="fin" ? fmtRace(r.finish) : r.status.toUpperCase(), s: r.status,
    pr: podium.indexOf(r)>=0 ? podium.indexOf(r)+1 : undefined,
  }));
  const PR_TILES = [{l:"SWIM",k:"swim",c:C.swim},{l:"BIKE",k:"bike",c:C.ride},{l:"RUN",k:"run",c:C.run},{l:"FINISH",k:"finish",c:C.ink}]
    .map(t => { const b=bestOf(t.k); return {l:t.l, c:t.c, v:b?fmtRace(b[t.k]):"—", sub:b?raceShort(b.name,b.race_date):""}; });
  const raceCounts = { n:races.length, fin:races.filter(r=>r.status==="fin").length, dnf:races.filter(r=>r.status==="dnf").length, dns:races.filter(r=>r.status==="dns").length, dnc:races.filter(r=>r.status==="dnc").length };
  return (
    <section id="notable" style={{ scrollMarginTop:50, paddingBottom:"4rem" }}>
      <Divider />
      <SectionNum n={2} />
      <h2 style={{ fontFamily:F.heading, fontSize:"clamp(2rem,5vw,3.5rem)", fontWeight:800, color:C.ink, margin:"0 0 1.5rem", lineHeight:0.9, letterSpacing:"-1px" }}>
        {T[lang].sectionNotable} <span style={{ color:sport==="races"?"#A63D2F":sportColor }}>{sport==="races"?T[lang].races:sport==="run"?T[lang].runs:sport==="ride"?T[lang].rides:T[lang].swims}</span>
      </h2>
      <div style={{ display:"flex", gap:"0.5rem", marginBottom:"1.25rem" }}>
        <SportTab label={T[lang].races} active={sport==="races"} onClick={()=>setSport("races")} color="#A63D2F" />
        <SportTab label={T[lang].runs} active={sport==="run"} onClick={()=>setSport("run")} color={C.run} />
        <SportTab label={T[lang].rides} active={sport==="ride"} onClick={()=>setSport("ride")} color={C.ride} />
        <SportTab label={T[lang].swims} active={sport==="swim"} onClick={()=>setSport("swim")} color={C.swim} />
      </div>
      {sport==="races" ? (
        <div>
          <div style={{ fontFamily:F.mono, fontSize:"0.48rem", letterSpacing:"0.12em", color:C.muted, marginBottom:"0.75rem" }}>{T[lang].personalRecords}</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:"1px", background:C.border, border:"1px solid "+C.border, marginBottom:"1.5rem" }}>
            {PR_TILES.map((pr,i)=>(
              <div key={i} style={{ background:C.bg, padding:"0.65rem 0.75rem" }}>
                <div style={{ fontFamily:F.mono, fontSize:"0.45rem", letterSpacing:"0.1em", color:C.faint, marginBottom:"0.2rem" }}>{pr.l}</div>
                <div style={{ fontFamily:F.mono, fontSize:"0.82rem", fontWeight:700, color:pr.c }}>{pr.v}</div>
                <div style={{ fontFamily:F.mono, fontSize:"0.45rem", color:C.muted, marginTop:"0.15rem" }}>{pr.sub}</div>
              </div>
            ))}
          </div>
          <div style={{ fontFamily:F.mono, fontSize:"0.48rem", letterSpacing:"0.12em", color:C.muted, marginBottom:"0.75rem" }}>{T[lang].raceHistoryLabel(raceCounts.n,raceCounts.fin,raceCounts.dnf,raceCounts.dns,raceCounts.dnc)}</div>
          <div className="m-race-scroll" style={{ overflowX:"auto" }}>
            <div className="m-race-table" style={{ display:"grid", gridTemplateColumns:"1.5fr 90px 80px 80px 80px 90px", gap:"1px", background:C.border, border:"1px solid "+C.border, minWidth:"520px" }}>
              {T[lang].raceHeaders.map((h,i)=>(
                <div key={i} style={{ background:C.surface, padding:"0.4rem 0.5rem", fontFamily:F.mono, fontSize:"0.45rem", letterSpacing:"0.1em", color:[C.faint,C.faint,C.swim,C.ride,C.run,C.ink][i], textAlign:i>1?"center":"left" }}>{h}</div>
              ))}
              {RACES.map((r,i)=>{
                const dnx=r.s!=="fin"; const bg=i%2===0?C.bg:C.surface;
                const fc=r.s==="dnf"?"#c04040":r.s==="dns"?"#888":r.s==="dnc"?"#7050b0":C.ink;
                return [
                  <div key={"n"+i} style={{background:bg,padding:"0.45rem 0.5rem",fontFamily:F.mono,fontSize:"0.82rem",color:C.ink,opacity:dnx?"0.5":"1",display:"flex",alignItems:"center",gap:"0.4rem"}}>
                    {r.race}{r.full&&<span style={{fontFamily:F.mono,fontSize:"0.45rem",letterSpacing:"0.08em",background:C.ink,color:C.bg,padding:"0.1rem 0.3rem",borderRadius:2,fontWeight:700,flexShrink:0}}>140.6</span>}{!r.official&&<span title={T[lang].unofficialNote} style={{fontFamily:F.mono,fontSize:"0.7rem",color:C.faint}}>*</span>}{r.pr&&<span style={{fontFamily:F.mono,fontSize:"0.45rem",letterSpacing:"0.08em",background:r.pr===1?"#D4AF37":r.pr===2?"#A8A9AD":"#CD7F32",color:"#fff",padding:"0.1rem 0.3rem",borderRadius:2,fontWeight:700,flexShrink:0}}>{r.pr===1?"PR #1":r.pr===2?"PR #2":"PR #3"}</span>}
                  </div>,
                  <div key={"d"+i} style={{background:bg,padding:"0.45rem 0.5rem",fontFamily:F.mono,fontSize:"0.82rem",color:C.muted,textAlign:"center",opacity:dnx?"0.5":"1"}}>{r.date}</div>,
                  <div key={"s"+i} style={{background:bg,padding:"0.45rem 0.5rem",fontFamily:F.mono,fontSize:"0.82rem",color:C.swim,textAlign:"center",opacity:dnx?"0.5":"1"}}>{r.swim}</div>,
                  <div key={"b"+i} style={{background:bg,padding:"0.45rem 0.5rem",fontFamily:F.mono,fontSize:"0.82rem",color:C.ride,textAlign:"center",opacity:dnx?"0.5":"1"}}>{r.bike}</div>,
                  <div key={"r"+i} style={{background:bg,padding:"0.45rem 0.5rem",fontFamily:F.mono,fontSize:"0.82rem",color:C.run,textAlign:"center",opacity:dnx?"0.5":"1"}}>{r.run}</div>,
                  <div key={"f"+i} style={{background:bg,padding:"0.45rem 0.5rem",fontFamily:F.mono,fontSize:"0.82rem",fontWeight:dnx?400:700,color:fc,textAlign:"center"}}>{r.finish}</div>
                ];
              })}
            </div>
          </div>
          <div style={{ fontFamily:F.mono, fontSize:"0.48rem", color:C.faint, marginTop:"0.75rem", letterSpacing:"0.05em" }}>{T[lang].dnfNote}{RACES.some(r=>!r.official)&&<><br/>* {T[lang].unofficialNote}</>}</div>
        </div>
      ) : (
        <>
          <div style={{ display:"flex", gap:"0.4rem", justifyContent:"center", marginBottom:"0.5rem" }}>
            {(sport==="run"||sport==="ride")&&<SubTab label={T[lang].personalBests} active={tab==="pbs"} onClick={()=>setTab("pbs")} />}
            <SubTab label={T[lang].longest} active={tab==="longest"} onClick={()=>setTab("longest")} />
            {sport!=="swim"&&<SubTab label={T[lang].elevationGain} active={tab==="elevation"} onClick={()=>setTab("elevation")} />}
          </div>
          <div style={{ fontFamily:F.mono, fontSize:"0.62rem", color:C.faint, marginBottom:"1rem" }}>
            {tab==="pbs"?(sport==="ride"?T[lang].fastestRide:T[lang].fastestRun):tab==="longest"?`my longest ${sport}s on record`:`the most vertical gain in a single ${sport}`}
          </div>
          {(sport==="run"||sport==="ride")&&tab==="pbs" ? (
            (sport==="ride"?ridePbs:prs).length===0 ? (<div style={{ fontFamily:F.mono, fontSize:"0.7rem", color:C.faint, padding:"3rem 0" }}>loading...</div>) : (
              <div className="m-notable-grid" style={{ display:"grid", gridTemplateColumns:"330px 1fr 250px", gap:"0", overflow:"hidden", background:C.surface }}>
                <div style={{ borderRight:`1px solid ${C.border}` }}>
                  <NotableTable
                    rows={(sport==="ride"?ridePbs:prs).map(r=>{const dm={"5 mile":8046,"10K":10000,"10 mile":16093,"20K":20000,"30K":30000,"40K":40000,"50K":50000,"80K":80000,"50 mile":80467,"90K":90000,"100K":100000,"100 mile":160934,"180K":180000};const d=dm[r._label];const spd=d&&r._elapsed?(((d/r._elapsed)*3.6).toFixed(1)+" km/h"):"—";return { dist:r._label, date:fmtDate(r.start_date_local), time:fmtTime(r._elapsed), speed:sport==="ride"?spd:undefined, name:r.name };})}
                    cols={sport==="ride"?[{k:"#",l:"#",w:"30px"},{k:"dist",l:"Distance",w:"95px"},{k:"time",l:"Time",w:"80px",mono:true,accent:true},{k:"speed",l:"Speed",w:"100px",mono:true}]:[{k:"#",l:"#",w:"40px"},{k:"dist",l:"Distance",w:"120px"},{k:"time",l:"Time",w:"1fr",mono:true,accent:true}]}
                    selected={selected} onSelect={setSelected} sportColor={sportColor}
                  />
                </div>
                <div><ActivityMap polyline={(sport==="ride"?ridePbs:prs)[selected]?.map_summary_polyline} type={sport==="ride"?"Ride":"Run"} height={380} /></div>
                <div style={{ padding:"1.25rem", borderLeft:`1px solid ${C.border}`, display:"flex", flexDirection:"column", gap:"0.1rem" }}>
                  {(sport==="ride"?ridePbs:prs)[selected]&&(<>
                    <div style={{ fontFamily:F.mono, fontSize:"0.58rem", color:C.faint, marginBottom:"0.5rem" }}>{fmtDate((sport==="ride"?ridePbs:prs)[selected].start_date_local)}</div>
                    <div style={{ fontFamily:F.heading, fontSize:"1.1rem", fontWeight:700, color:C.ink, marginBottom:"1rem", lineHeight:1.2 }}>{(sport==="ride"?ridePbs:prs)[selected].name}</div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0" }}>
                      {[
                        {l:T[lang].distanceLabel,v:(sport==="ride"?ridePbs:prs)[selected]._label},
                        {l:T[lang].timeLabel,v:fmtTime((sport==="ride"?ridePbs:prs)[selected]._elapsed)},
                        sport==="ride"
                          ? {l:T[lang].avgSpeed,v:fmtSpeed((sport==="ride"?ridePbs:prs)[selected].average_speed)}
                          : {l:T[lang].avgPace,v:(()=>{const pb=(sport==="ride"?ridePbs:prs)[selected];const dm={"400m":400,"1/2 mile":804,"1K":1000,"1 mile":1609,"2 mile":3218,"5K":5000,"10K":10000,"15K":15000,"10 mile":16093,"20K":20000,"Half-Marathon":21097,"30K":30000};const d=dm[pb._label];if(!d)return"—";const s=pb._elapsed/d*(unitSystem==="imperial"?1609.34:1000);return `${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,"0")}/${unitSystem==="imperial"?"mi":"km"}`;})()},
                        {l:T[lang].elevationLabel,v:unitSystem==="imperial"?`${Math.round(((sport==="ride"?ridePbs:prs)[selected].total_elevation_gain||0)*3.28084)} ft`:`${Math.round((sport==="ride"?ridePbs:prs)[selected].total_elevation_gain||0)} m`},
                      ].filter(Boolean).map(({l,v})=>(<div key={l}><div style={{ fontFamily:F.mono, fontSize:"0.5rem", letterSpacing:"0.12em", color:C.faint, marginBottom:2 }}>{l}</div><div style={{ fontFamily:F.mono, fontSize:"0.85rem", fontWeight:700, color:C.ink }}>{v}</div></div>))}
                    </div>
                    {(sport==="ride"?ridePbs:prs)[selected].average_heartrate&&(<div><div style={{ fontFamily:F.mono, fontSize:"0.5rem", letterSpacing:"0.12em", color:C.faint, marginBottom:2 }}>{T[lang].avgHr}</div><div style={{ fontFamily:F.mono, fontSize:"0.85rem", fontWeight:700, color:C.ink }}>{Math.round((sport==="ride"?ridePbs:prs)[selected].average_heartrate)}</div></div>)}
                    <div style={{ marginTop:"auto", paddingTop:"1rem", borderTop:`1px solid ${C.border}` }}>
                      <a href={`https://www.strava.com/activities/${(sport==="ride"?ridePbs:prs)[selected].id}`} target="_blank" rel="noopener noreferrer" style={{ fontFamily:F.mono, fontSize:"0.58rem", letterSpacing:"0.1em", color:C.muted, textDecoration:"none" }}>{T[lang].viewOnStrava}</a>
                    </div>
                  </>)}
                </div>
              </div>
            )
          ) : loading?(<div style={{ fontFamily:F.mono, fontSize:"0.7rem", color:C.faint, padding:"3rem 0" }}>loading...</div>):(
            <div className="m-notable-grid" style={{ display:"grid", gridTemplateColumns:"330px 1fr 250px", gap:"0", overflow:"hidden", background:C.surface }}>
              <div style={{ borderRight:`1px solid ${C.border}` }}><NotableTable rows={tableRows} cols={cols} selected={selected} onSelect={setSelected} sportColor={sportColor} colGap={tab==="elevation"?"0.75rem":"0"} /></div>
              <div><ActivityMap polyline={cur?.map_summary_polyline} type={sport==="run"?"Run":sport==="ride"?"Ride":"Swim"} height={380} /></div>
              <div style={{ padding:"1.25rem", borderLeft:`1px solid ${C.border}`, display:"flex", flexDirection:"column", gap:"0.1rem" }}>
                {cur&&(<>
                  <div style={{ fontFamily:F.mono, fontSize:"0.58rem", color:C.faint, marginBottom:"0.5rem" }}>{fmtDate(cur.start_date_local)}</div>
                  <div style={{ fontFamily:F.heading, fontSize:"1.1rem", fontWeight:700, color:C.ink, marginBottom:"1rem", lineHeight:1.2 }}>{cur.name}</div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0" }}>
                    {[
                      {l:unitSystem==="imperial"?T[lang].miles:T[lang].kilometers,v:unitSystem==="imperial"?`${(cur.distance/1609.34).toFixed(1)} mi`:`${(cur.distance/1000).toFixed(1)} km`},
                      {l:T[lang].timeLabel,v:fmtTime(cur.moving_time)},
                      {l:sport==="ride"?"AVG SPEED":"AVG PACE",v:sport==="ride"?fmtSpeed(cur.average_speed):sport==="swim"?fmtSwimPace(cur.moving_time,cur.distance):fmtPace(cur.moving_time,cur.distance)},
                      {l:T[lang].elevationLabel,v:unitSystem==="imperial"?`${Math.round((cur.total_elevation_gain||0)*3.28084)} ft`:`${Math.round(cur.total_elevation_gain||0)} m`},
                    ].map(({l,v})=>(<div key={l}><div style={{ fontFamily:F.mono, fontSize:"0.5rem", letterSpacing:"0.12em", color:C.faint, marginBottom:2 }}>{l}</div><div style={{ fontFamily:F.mono, fontSize:"0.85rem", fontWeight:700, color:C.ink }}>{v}</div></div>))}
                  </div>
                  {cur.average_heartrate&&(<div><div style={{ fontFamily:F.mono, fontSize:"0.5rem", letterSpacing:"0.12em", color:C.faint, marginBottom:2 }}>{T[lang].avgHr}</div><div style={{ fontFamily:F.mono, fontSize:"0.85rem", fontWeight:700, color:C.ink }}>{Math.round(cur.average_heartrate)}</div></div>)}
                  <div style={{ marginTop:"auto", paddingTop:"1rem", borderTop:`1px solid ${C.border}` }}>
                    <a href={`https://www.strava.com/activities/${cur.id}`} target="_blank" rel="noopener noreferrer" style={{ fontFamily:F.mono, fontSize:"0.58rem", letterSpacing:"0.1em", color:C.muted, textDecoration:"none" }}>{T[lang].viewOnStrava}</a>
                  </div>
                </>)}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}


const ChartBox = ({ title, subtitle, children, minH }) => (
  <div style={{ background:C.bg, padding:"1.25rem", display:"flex", flexDirection:"column", minHeight:minH||280 }}>
    <div style={{ textAlign:"center", marginBottom:"0.75rem" }}>
      <div style={{ fontFamily:F.mono, fontSize:"0.58rem", letterSpacing:"0.15em", textTransform:"uppercase", color:C.muted, fontWeight:500 }}>{title}</div>
      {subtitle && <div style={{ fontFamily:F.mono, fontSize:"0.5rem", color:C.faint, marginTop:2, fontStyle:"italic" }}>{subtitle}</div>}
    </div>
    <div style={{ flex:1 }}>{children}</div>
  </div>
);

function StatsSection({
  sportFilter, unitSystem="metric"
}) {
  const lang = useLang();
  const isMetric = unitSystem === "metric";
  const distUnit = isMetric ? "km" : "mi";
  const toUnit = (km) => isMetric ? km : +(km * 0.621371).toFixed(1);
  const toUnitRound = (km) => Math.round(isMetric ? km : km * 0.621371);
  const [acts, setActs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all activities with all fields needed for charts
    async function fetchAll() {
      const map = [];
      let offset = 0;
      const pageSize = 1000;
      while(true) {
        const res = await fetch(
          `${SB_URL}/rest/v1/activities?select=sport_type,distance,moving_time,average_heartrate,average_speed,start_date_local,trainer&order=start_date_local.asc&limit=${pageSize}&offset=${offset}`,
          { headers: SBH }
        ).then(r=>r.json());
        if(!Array.isArray(res)||res.length===0) break;
        map.push(...res);
        if(res.length<pageSize) break;
        offset+=pageSize;
      }
      setActs(map);
      setLoading(false);
    }
    fetchAll();
  }, []);

  // Sport filter helpers
  const isRun  = t => t==='Run'||t==='TrailRun';
  const isRide = t => t==='Ride'||t==='VirtualRide';
  const isSwim = t => t==='Swim';
  const matchesSport = (a) => {
    if(sportFilter==='all') return isRun(a.sport_type)||isRide(a.sport_type)||isSwim(a.sport_type);
    if(sportFilter==='run')  return isRun(a.sport_type);
    if(sportFilter==='ride') return isRide(a.sport_type);
    if(sportFilter==='swim') return isSwim(a.sport_type);
    return true;
  };

  const filtered = acts.filter(matchesSport);
  const isAll = sportFilter==='all';
  const sColor = sportFilter==='run'?C.run:sportFilter==='ride'?C.ride:sportFilter==='swim'?C.swim:C.green;
  const hrColors = ["#2d8a7e","#4a7c59","#9a7e5a","#c47a2a","#b85a3a"];

  // ── Annual Distance ──
  const annMap = {};
  acts.filter(a=>isRun(a.sport_type)||isRide(a.sport_type)||isSwim(a.sport_type)).forEach(a => {
    const yr = a.start_date_local?.slice(0,4);
    if(!yr||+yr<2019) return;
    if(!annMap[yr]) annMap[yr]={year:yr,run:0,ride:0,swim:0};
    const km = (+a.distance||0)/1000;
    if(isRun(a.sport_type))  annMap[yr].run  += km;
    if(isRide(a.sport_type)) annMap[yr].ride += km;
    if(isSwim(a.sport_type)) annMap[yr].swim += km;
  });
  const annData = Object.values(annMap).sort((a,b)=>a.year-b.year).map(y=>({
    ...y,
    run:toUnitRound(y.run), ride:toUnitRound(y.ride), swim:toUnitRound(y.swim),
    km: toUnitRound(isAll ? y.run+y.ride+y.swim : sportFilter==='run'?y.run:sportFilter==='ride'?y.ride:y.swim),
  }));

  // ── Distance Distribution ──
  const [distTip, setDistTip] = useState(null);
  const mkB = (label,arr,lo,hi) => ({label, count:arr.filter(a=>{const km=(+a.distance||0)/1000;return km>=lo&&(hi===999?true:km<hi);}).length});
  const runActs2 = acts.filter(a=>isRun(a.sport_type));
  const rideActs2 = acts.filter(a=>a.sport_type==='Ride'||a.sport_type==='VirtualRide');
  const swimActs2 = acts.filter(a=>isSwim(a.sport_type));
  const runDist  = [mkB("0-5km",runActs2,0,5),mkB("5-10km",runActs2,5,10),mkB("10-15km",runActs2,10,15),mkB("15-21km",runActs2,15,21),mkB("21-30km",runActs2,21,30),mkB("30-42km",runActs2,30,42)];
  const rideDist = [mkB("0-20km",rideActs2,0,20),mkB("20-40km",rideActs2,20,40),mkB("40-60km",rideActs2,40,60),mkB("60-80km",rideActs2,60,80),mkB("80-100km",rideActs2,80,100),mkB("100-120km",rideActs2,100,120),mkB("120km+",rideActs2,120,999)];
  const swimDist = [mkB("0-500m",swimActs2,0,0.5),mkB("500m-1km",swimActs2,0.5,1),mkB("1-2km",swimActs2,1,2),mkB("2-3km",swimActs2,2,3),mkB("3-5km",swimActs2,3,5),mkB("5km+",swimActs2,5,999)];
  const _kmBuckets = sportFilter==='swim'?[[0,0.5],[0.5,1],[1,2],[2,3],[3,5],[5,999]]:sportFilter==='ride'?[[0,20],[20,40],[40,60],[60,80],[80,100],[100,120],[120,999]]:[[0,5],[5,10],[10,15],[15,21],[21,30],[30,42]];
  const distData = _kmBuckets.map(([lo,hi]) => {
    const label = hi===999?`${lo<1?lo*1000+"m":lo+"km"}+`:lo<1&&hi<=1?`${lo*1000}-${hi*1000}m`:`${lo<1?lo*1000+"m":lo+"km"}-${hi<1?hi*1000+"m":hi+"km"}`;
    return {label, count:filtered.filter(a=>{const km=(+a.distance||0)/1000;return km>=lo&&(hi===999?true:km<hi);}).length};
  });

  // ── Pace Distribution (run only, or all running for "all") ──
  const runActs = acts.filter(a=>isRun(a.sport_type));
  const paceActsToUse = isAll||sportFilter==='run' ? runActs : [];
  const paceBuckets = [
    {bucket:"<3:30",lo:0,hi:3.5},{bucket:"3:30-4:00",lo:3.5,hi:4},{bucket:"4:00-4:30",lo:4,hi:4.5},
    {bucket:"4:30-5:00",lo:4.5,hi:5},{bucket:"5:00-5:30",lo:5,hi:5.5},{bucket:"5:30+",lo:5.5,hi:999}
  ];
  const paceData = paceBuckets.map(b => ({
    bucket: b.bucket,
    count: paceActsToUse.filter(a=>{
      if(!a.average_speed||+a.average_speed===0) return false;
      const minKm = 1000/(+a.average_speed*60);
      return minKm>=b.lo&&minKm<b.hi;
    }).length
  }));

  // ── Ride Speed Distribution (km/h) ──
  const rideActs = acts.filter(a=>a.sport_type==='Ride'||a.sport_type==='VirtualRide');
  const speedBuckets = [
    {bucket:"<20",lo:0,hi:20},{bucket:"20-25",lo:20,hi:25},{bucket:"25-30",lo:25,hi:30},
    {bucket:"30-35",lo:30,hi:35},{bucket:"35-40",lo:35,hi:40},{bucket:"40+",lo:40,hi:999}
  ];
  const speedData = speedBuckets.map(b => ({
    bucket: b.bucket,
    count: rideActs.filter(a => {
      if(!a.average_speed||+a.average_speed===0) return false;
      const kmh = +a.average_speed * 3.6;
      return kmh >= b.lo && kmh < b.hi;
    }).length
  }));

  // ── Swim Pace Distribution (mm:ss/100m) ──
  const swimActs = acts.filter(a=>isSwim(a.sport_type));
  const swimPaceBuckets = [
    {bucket:"1:00",lo:60,hi:70},{bucket:"1:10",lo:70,hi:80},{bucket:"1:20",lo:80,hi:90},
    {bucket:"1:30",lo:90,hi:100},{bucket:"1:40",lo:100,hi:110},{bucket:"1:50",lo:110,hi:120},{bucket:"2:00+",lo:120,hi:999}
  ];
  const swimPaceData = swimPaceBuckets.map(b => ({
    bucket: b.bucket,
    count: swimActs.filter(a => {
      if(!a.average_speed||+a.average_speed===0||!a.distance) return false;
      const secPer100m = 100 / +a.average_speed;
      return secPer100m >= b.lo && secPer100m < b.hi;
    }).length
  }));

  // ── HR Zones ──
  const hrBounds = [[0,100],[100,120],[120,140],[140,160],[160,999]];
  const hrData = [
    {zone:"Recovery"},{zone:"Easy"},{zone:"Tempo"},{zone:"Threshold"},{zone:"Max"}
  ].map((z,i)=>({
    ...z,
    count: filtered.filter(a=>a.average_heartrate&&+a.average_heartrate>=hrBounds[i][0]&&+a.average_heartrate<hrBounds[i][1]).length
  }));

  // ── Activity breakdown (sport-aware) ──
  const ioData = sportFilter==="run" ? [
    {name:"Outdoor Run",value:acts.filter(a=>isRun(a.sport_type)&&!a.trainer).length,fill:C.run},
    {name:"Treadmill",value:acts.filter(a=>isRun(a.sport_type)&&a.trainer).length,fill:"#8a9a80"},
  ].filter(d=>d.value>0) : sportFilter==="ride" ? [
    {name:"Outdoor Ride",value:acts.filter(a=>a.sport_type==='Ride').length,fill:C.ride},
    {name:"Virtual Ride",value:acts.filter(a=>a.sport_type==='VirtualRide').length,fill:"#c0805a"},
  ].filter(d=>d.value>0) : sportFilter==="swim" ? [
    {name:"Open Water",value:acts.filter(a=>isSwim(a.sport_type)&&!a.trainer).length,fill:C.swim},
    {name:"Pool Swim",value:acts.filter(a=>isSwim(a.sport_type)&&a.trainer).length,fill:"#5a9ac0"},
  ].filter(d=>d.value>0) : [
    {name:"Runs",value:acts.filter(a=>isRun(a.sport_type)).length,fill:C.run},
    {name:"Rides",value:acts.filter(a=>a.sport_type==='Ride'||a.sport_type==='VirtualRide').length,fill:C.ride},
    {name:"Swims",value:acts.filter(a=>isSwim(a.sport_type)).length,fill:C.swim},
    {name:"Other",value:acts.filter(a=>!isRun(a.sport_type)&&a.sport_type!=='Ride'&&a.sport_type!=='VirtualRide'&&!isSwim(a.sport_type)).length,fill:C.muted},
  ].filter(d=>d.value>0);
  const ioTitle = sportFilter==="run"?T[lang].indoorOutdoor:sportFilter==="ride"?T[lang].indoorOutdoor:sportFilter==="swim"?"Pool vs Open Water":T[lang].allTimeActs;
  const ioSubtitle = sportFilter==="run"?"road or treadmill":sportFilter==="ride"?"road or trainer":sportFilter==="swim"?"lane or open water":T[lang].bySportType;

  // ── Yearly Volume + Streaks ──
  const yearlyMap = {};
  acts.forEach(a => {
    if (!a.start_date_local) return;
    const yr = new Date(a.start_date_local).getFullYear();
    if (!yearlyMap[yr]) yearlyMap[yr] = { run:0, ride:0, swim:0 };
    const km = (+a.distance||0)/1000;
    if (isRun(a.sport_type)) yearlyMap[yr].run += km;
    else if (a.sport_type==='Ride'||a.sport_type==='VirtualRide') yearlyMap[yr].ride += km;
    else if (isSwim(a.sport_type)) yearlyMap[yr].swim += km;
  });
  const yearlyData = Object.entries(yearlyMap).sort(([a],[b])=>+a-+b).map(([yr,v])=>({year:yr,run:toUnitRound(v.run),ride:toUnitRound(v.ride),swim:toUnitRound(v.swim)}));
  const actDays2 = new Set(acts.filter(a=>a.start_date_local).map(a=>a.start_date_local.slice(0,10)));
  const sortedDays2 = [...actDays2].sort();
  let bestStreak=0,curStreak2=0;
  for(let i=0;i<sortedDays2.length;i++){
    if(i===0){curStreak2=1;}
    else{const diff=(new Date(sortedDays2[i])-new Date(sortedDays2[i-1]))/86400000;if(diff===1)curStreak2++;else curStreak2=1;}
    if(curStreak2>bestStreak)bestStreak=curStreak2;
  }
  const today2=new Date().toISOString().slice(0,10);
  const yesterday2=new Date(Date.now()-86400000).toISOString().slice(0,10);
  let liveStreak=0;
  for(let i=sortedDays2.length-1;i>=0;i--){
    if(i===sortedDays2.length-1){if(sortedDays2[i]!==today2&&sortedDays2[i]!==yesterday2)break;liveStreak=1;}
    else{const diff=(new Date(sortedDays2[i+1])-new Date(sortedDays2[i]))/86400000;if(diff===1)liveStreak++;else break;}
  }
  const totalDaysWithActivity=actDays2.size;

  // Time of day radar — 24 hours
  const buildTod = (subset) => {
    const m = {};
    for(let h=0;h<24;h++) m[h<10?'0'+h:String(h)] = 0;
    subset.forEach(a => { if(a.start_date_local) m[a.start_date_local.slice(11,13)] = (m[a.start_date_local.slice(11,13)]||0)+1; });
    return Object.entries(m).map(([hour,count])=>({hour,count}));
  };
  const todData = buildTod(filtered).sort((a,b)=>parseInt(a.hour)-parseInt(b.hour));
  const todRun  = isAll ? buildTod(acts.filter(a=>isRun(a.sport_type))).sort((a,b)=>parseInt(a.hour)-parseInt(b.hour))  : null;
  const todRide = isAll ? buildTod(acts.filter(a=>isRide(a.sport_type))).sort((a,b)=>parseInt(a.hour)-parseInt(b.hour)) : null;
  const todSwim = isAll ? buildTod(acts.filter(a=>isSwim(a.sport_type))).sort((a,b)=>parseInt(a.hour)-parseInt(b.hour)) : null;
  const todMerged = isAll ? todData.map((d,i)=>({hour:d.hour, run:todRun[i].count, ride:todRide[i].count, swim:todSwim[i].count})) : todData;

  // Day of week radar
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const buildDow = (subset) => {
    const cnt = {}; const dist = {};
    days.forEach(d=>{cnt[d]=0;dist[d]=0;});
    subset.forEach(a => {
      if(!a.start_date_local) return;
      const [yr,mo,dy] = a.start_date_local.slice(0,10).split('-').map(Number);
      const d = new Date(yr,mo-1,dy);
      const day = days[(d.getDay()+6)%7];
      cnt[day]++;
      dist[day] += (+a.distance||0)/1000;
    });
    return days.map(d=>({day:d, avg:cnt[d]>0?Math.round(toUnit(dist[d]/cnt[d])*10)/10:0}));
  };
  const dowData   = buildDow(filtered);
  const dowRun    = isAll ? buildDow(acts.filter(a=>isRun(a.sport_type)))  : null;
  const dowRide   = isAll ? buildDow(acts.filter(a=>isRide(a.sport_type))) : null;
  const dowSwim   = isAll ? buildDow(acts.filter(a=>isSwim(a.sport_type))) : null;
  const dowMerged = isAll ? days.map((d,i)=>({day:d, run:dowRun[i].avg, ride:dowRide[i].avg, swim:dowSwim[i].avg})) : dowData;

  // Activity Mix Over Time — % of hours per sport per year (ALL tab only)
  const actMixData = (() => {
    const yrMap = {};
    acts.filter(a=>isRun(a.sport_type)||isRide(a.sport_type)||isSwim(a.sport_type)).forEach(a => {
      const yr = a.start_date_local?.slice(0,4);
      if(!yr||+yr<2019) return;
      if(!yrMap[yr]) yrMap[yr]={year:yr,run:0,ride:0,swim:0};
      const hrs = (+a.moving_time||0)/3600;
      if(isRun(a.sport_type))  yrMap[yr].run  += hrs;
      if(isRide(a.sport_type)) yrMap[yr].ride += hrs;
      if(isSwim(a.sport_type)) yrMap[yr].swim += hrs;
    });
    return Object.values(yrMap).sort((a,b)=>a.year-b.year).map(y => {
      const total = y.run+y.ride+y.swim||1;
      return {
        year: y.year,
        run:  +y.run.toFixed(1), ride: +y.ride.toFixed(1), swim: +y.swim.toFixed(1),
      };
    });
  })();

  const G = { display:"grid", gap:"1px", background:C.border, border:`1px solid ${C.border}` };
  const tickStyle = { fontFamily:F.mono, fontSize:9, fill:C.faint };

  if(loading) return <div style={{ fontFamily:F.mono, fontSize:"0.7rem", color:C.faint, padding:"2rem 0" }}>loading stats...</div>;

  return (
    <div>
      {/* ROW 0 — Annual Distance | Time of Day + Avg Dist */}
      <div className="m-stats-row" style={{ ...G, gridTemplateColumns:"1fr 2fr" }}>
        <ChartBox title={`${T[lang].annualDist} (${distUnit})`} subtitle={isAll?T[lang].bySportType:sportFilter+" distance"} minH={310}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={annData} barSize={isAll?16:22}>
              <CartesianGrid vertical={false} stroke={C.border} />
              <XAxis dataKey="year" tick={tickStyle} axisLine={false} tickLine={false} />
              <YAxis tick={tickStyle} axisLine={false} tickLine={false} width={36} tickFormatter={v=>v>=1000?(Math.round(v/100)/10)+'k':v} />
              <Tooltip content={({ active, payload, label }) => {
                if(!active||!payload?.length) return null;
                const yearTotal = payload.reduce((s,p)=>s+(+p.value||0),0);
                return (
                  <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:4,padding:"8px 12px",fontFamily:F.mono,fontSize:"0.65rem",color:C.ink}}>
                    <div style={{color:C.faint,marginBottom:4}}>{label}</div>
                    {payload.map(p=>(
                      <div key={p.dataKey} style={{color:p.color||C.ink}}>
                        {p.name}: <strong>{Math.round(p.value).toLocaleString()}</strong>{p.unit||""}
                      </div>
                    ))}
                    {isAll && payload.length>1 && (
                      <>
                        <div style={{borderTop:`1px solid ${C.border}`,marginTop:4,paddingTop:4}}/>
                        <div style={{color:C.ink}}>Total: <strong>{Math.round(yearTotal).toLocaleString()}</strong> {distUnit}</div>
                      </>
                    )}
                  </div>
                );
              }} cursor={{fill:"rgba(0,0,0,0.03)"}} />
              {isAll ? <>
                <Bar dataKey="swim" stackId="a" fill={C.swim} name={T[lang].swims} unit={" "+distUnit} />
                <Bar dataKey="ride" stackId="a" fill={C.ride} name={T[lang].rides} unit={" "+distUnit} />
                <Bar dataKey="run"  stackId="a" fill={C.run}  radius={[2,2,0,0]} name={T[lang].runs}  unit={" "+distUnit} />
              </> : <Bar dataKey="km" fill={sColor} radius={[2,2,0,0]} name={sportFilter==="run"?"Run":sportFilter==="ride"?"Ride":"Swim"} unit={" "+distUnit} />}
            </BarChart>
          </ResponsiveContainer>
          {(() => {
            const totalKm = Math.round(annData.reduce((s,y)=>s+(isAll?y.run+y.ride+y.swim:y.km),0));
            return (
              <>
                {isAll && (
                  <div style={{display:"flex",gap:"0.75rem",justifyContent:"center",marginTop:"0.5rem"}}>
                    {[["Run",C.run],["Ride",C.ride],["Swim",C.swim]].map(([l,c])=>(
                      <div key={l} style={{display:"flex",alignItems:"center",gap:3,fontFamily:F.mono,fontSize:"0.5rem",color:C.faint}}>
                        <div style={{width:7,height:7,borderRadius:1,background:c}}/>{l}
                      </div>
                    ))}
                  </div>
                )}

              </>
            );
          })()}
        </ChartBox>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1px",background:C.border}}>
          <ChartBox title={T[lang].actByDay} subtitle={T[lang].peakTime} minH={310}>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={isAll?todMerged:todData} cx="50%" cy="50%">
                <PolarGrid stroke={C.border} />
                <PolarAngleAxis dataKey="hour" tick={{fontFamily:F.mono,fontSize:8,fill:C.faint}} />
                {isAll ? <>
                  <Radar dataKey="run"  stroke={C.run}  fill={C.run}  fillOpacity={0.1} dot={false} name={T[lang].runs} />
                  <Radar dataKey="ride" stroke={C.ride} fill={C.ride} fillOpacity={0.1} dot={false} name={T[lang].rides} />
                  <Radar dataKey="swim" stroke={C.swim} fill={C.swim} fillOpacity={0.1} dot={false} name={T[lang].swims} />
                </> : <Radar dataKey="count" stroke={sColor} fill={sColor} fillOpacity={0.2} dot={false} name={T[lang].activities.toLowerCase()} />}
                <Tooltip content={<Tip />} />
              </RadarChart>
            </ResponsiveContainer>
          </ChartBox>
          <ChartBox title={T[lang].avgDistByDay} subtitle={T[lang].consistencySub} minH={310}>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={isAll?dowMerged:dowData}>
                <PolarGrid stroke={C.border} />
                <PolarAngleAxis dataKey="day" tick={{fontFamily:F.mono,fontSize:8,fill:C.faint}} />
                {isAll ? <>
                  <Radar dataKey="run"  stroke={C.run}  fill={C.run}  fillOpacity={0.1} dot={false} name={T[lang].runs}  unit={" "+distUnit} />
                  <Radar dataKey="ride" stroke={C.ride} fill={C.ride} fillOpacity={0.1} dot={false} name={T[lang].rides} unit={" "+distUnit} />
                  <Radar dataKey="swim" stroke={C.swim} fill={C.swim} fillOpacity={0.1} dot={false} name={T[lang].swims} unit={" "+distUnit} />
                </> : <Radar dataKey="avg" stroke={sColor} fill={sColor} fillOpacity={0.2} dot={false} name="Avg" unit={" "+distUnit} />}
                <Tooltip content={<Tip />} />
              </RadarChart>
            </ResponsiveContainer>
          </ChartBox>
        </div>
      </div>

      {/* ROW 1 — Distance Dist | Indoor/Outdoor | Pace Dist (Run) or Streaks (All) */}
      <div className="m-stats-row" style={{...G, gridTemplateColumns:"1fr 1fr 1fr", borderTop:"none"}}>
        <ChartBox title={T[lang].distDist} subtitle={T[lang].distDistSub} minH={331}>
          {isAll ? (
            <div style={{paddingTop:"0.25rem",position:"relative"}} onMouseLeave={()=>setDistTip(null)}>
              {distTip&&<div style={{position:"fixed",pointerEvents:"none",zIndex:9999,background:C.surface,border:"1px solid "+C.border,borderRadius:4,padding:"6px 10px",fontFamily:F.mono,fontSize:"0.65rem",color:C.ink,top:distTip.y-40,left:distTip.x+14,whiteSpace:"nowrap",boxShadow:"0 2px 8px rgba(0,0,0,0.1)",display:"flex",gap:"0.4rem",alignItems:"center"}}><span style={{color:distTip.color,fontWeight:700}}>{distTip.label}:</span><span>{distTip.count}</span></div>}
              {[{label:"RUNS",data:runDist,color:C.run},{label:"RIDES",data:rideDist,color:C.ride},{label:"SWIMS",data:swimDist,color:C.swim}].map(({label,data,color},si)=>(
                <div key={si} style={{marginBottom:si<2?"0.75rem":"0"}}>
                  <div style={{fontFamily:F.mono,fontSize:"0.48rem",letterSpacing:"0.1em",color,marginBottom:"0.3rem"}}>{label}</div>
                  {data.map((d,i)=>{
                    const max=Math.max(...data.map(x=>x.count),1);
                    return (
                      <div key={i} onMouseEnter={e=>setDistTip({label:d.label,count:d.count,color,x:e.clientX,y:e.clientY})} style={{display:"flex",alignItems:"center",gap:"0.4rem",marginBottom:"0.2rem",cursor:"default"}}>
                        <div style={{fontFamily:F.mono,fontSize:"0.48rem",color:C.faint,width:60,flexShrink:0,textAlign:"right"}}>{d.label}</div>
                        <div style={{flex:1,background:C.border,borderRadius:2,height:10,overflow:"hidden"}}>
                          <div style={{height:"100%",background:color,borderRadius:2,width:d.count>0?Math.max(4,Math.round(d.count/max*100))+"%":"0%",transition:"width 0.3s"}} />
                        </div>
                        <div style={{fontFamily:F.mono,fontSize:"0.48rem",color:C.muted,width:24,textAlign:"right"}}>{d.count}</div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={distData} layout="vertical" barSize={14}>
                <CartesianGrid horizontal={false} stroke={C.border} />
                <XAxis type="number" tick={tickStyle} axisLine={false} tickLine={false} hide />
                <YAxis type="category" dataKey="label" tick={tickStyle} axisLine={false} tickLine={false} width={60} />
                <Tooltip content={<Tip />} cursor={{fill:"rgba(0,0,0,0.03)"}} />
                <Bar dataKey="count" fill={sColor} radius={[0,2,2,0]} name={T[lang].activities.toLowerCase()} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </ChartBox>
        <ChartBox title={ioTitle} subtitle={ioSubtitle} minH={200}>
          {ioData.length>0 && (
            <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"center",gap:"0.5rem"}}>
              <div></div>
              <ResponsiveContainer width={140} height={140}>
                <PieChart>
                  <Pie data={ioData} cx="50%" cy="50%" innerRadius={36} outerRadius={60} dataKey="value" strokeWidth={0} paddingAngle={2}>
                    {ioData.map((d,i)=><Cell key={i} fill={d.fill}/>)}
                  </Pie>
                  <Tooltip content={({active,payload})=>{
                    if(!active||!payload?.length) return null;
                    const p=payload[0]; const total=ioData.reduce((s,d)=>s+d.value,0);
                    const pct=total>0?Math.round(p.value/total*100):0;
                    return (<div style={{background:C.surface,border:"1px solid "+C.border,borderRadius:4,padding:"8px 12px",fontFamily:F.mono,fontSize:"0.65rem",color:C.ink,display:"flex",gap:"0.5rem",alignItems:"center"}}><span style={{color:p.payload.fill,fontWeight:700}}>{p.name}:</span><span>{p.value} · {pct}%</span></div>);
                  }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{display:"flex",flexDirection:"column",gap:"0.35rem",justifySelf:"start"}}>
                {ioData.map(d=>(
                  <div key={d.name} style={{display:"flex",alignItems:"center",gap:6}}>
                    <div style={{width:6,height:6,borderRadius:1,background:d.fill,flexShrink:0}}/>
                    <span style={{fontFamily:F.mono,fontSize:"0.5rem",color:C.faint}}>{d.name}</span>
                    <span style={{fontFamily:F.mono,fontSize:"0.5rem",color:C.muted,marginLeft:"0.4rem"}}>{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </ChartBox>
        {isAll ? (
          <ChartBox title={T[lang].activityStreaks} subtitle={T[lang].consecutiveDays} minH={140}>
            <div style={{display:"flex",flexDirection:"row",gap:"1rem",paddingTop:"0.75rem",justifyContent:"space-around",flexWrap:"wrap"}}>
              {[
                {label:T[lang].bestStreak,value:bestStreak+" "+T[lang].daysWord,color:C.run},
                {label:T[lang].currentStreak,value:liveStreak+" "+T[lang].daysWord,color:liveStreak>=bestStreak?C.run:liveStreak>0?C.ride:C.faint},
                {label:T[lang].activeDays,value:totalDaysWithActivity.toLocaleString(),color:C.ink},
              ].map(({label,value,color})=>(
                <div key={label} style={{borderLeft:"3px solid "+color,paddingLeft:"0.75rem"}}>
                  <div style={{fontFamily:F.mono,fontSize:"0.45rem",letterSpacing:"0.12em",color:C.faint,marginBottom:"0.2rem"}}>{label}</div>
                  <div style={{fontFamily:F.mono,fontSize:"1.1rem",fontWeight:700,color}}>{value}</div>
                </div>
              ))}
            </div>
          </ChartBox>
        ) : (
          <ChartBox
            title={sportFilter==='ride' ? T[lang].speedDist : sportFilter==='swim' ? T[lang].swimPaceDist : T[lang].paceDist}
            subtitle={sportFilter==='ride' ? T[lang].speedDistSub : sportFilter==='swim' ? T[lang].swimPaceDistSub : T[lang].paceDistSub}
            minH={331}
          >
            {(() => {
              const chartData = sportFilter==='ride' ? speedData : sportFilter==='swim' ? swimPaceData : paceData;
              const color = sportFilter==='ride' ? C.ride : sportFilter==='swim' ? C.swim : C.run;
              const gradId = sportFilter==='ride' ? "pg-ride" : sportFilter==='swim' ? "pg-swim" : "pg";
              return (
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={chartData}>
                    <CartesianGrid vertical={false} stroke={C.border} />
                    <XAxis dataKey="bucket" tick={tickStyle} axisLine={false} tickLine={false} />
                    <YAxis tick={tickStyle} axisLine={false} tickLine={false} width={28} />
                    <Tooltip content={<Tip />} cursor={{stroke:C.border}} />
                    <defs>
                      <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor={color} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={color} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="count" stroke={color} strokeWidth={1.5} fill={`url(#${gradId})`} name={T[lang].activities.toLowerCase()} dot={false}/>
                  </AreaChart>
                </ResponsiveContainer>
              );
            })()}
          </ChartBox>
        )}
      </div>

      {/* ROW 3 — Activity Mix Over Time (ALL tab only) */}
      {isAll && (
        <div style={{...G, gridTemplateColumns:"1fr", borderTop:"none"}}>
          <ChartBox title={T[lang].actMixOverTime} subtitle={T[lang].actMixSub} minH={280}>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={actMixData} stackOffset="expand">
                <CartesianGrid vertical={false} stroke={C.border} />
                <XAxis dataKey="year" tick={tickStyle} axisLine={false} tickLine={false} />
                <YAxis tick={tickStyle} axisLine={false} tickLine={false} width={36}
                  ticks={[0,0.25,0.5,0.75,1]}
                  tickFormatter={v=>Math.round(v*100)+'%'} />
                <Tooltip content={({ active, payload, label }) => {
                  if(!active||!payload?.length) return null;
                  const row = actMixData.find(d=>d.year===label)||{};
                  const total = (row.run||0)+(row.ride||0)+(row.swim||0)||1;
                  return (
                    <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:4,padding:"8px 12px",fontFamily:F.mono,fontSize:"0.65rem",color:C.ink}}>
                      <div style={{color:C.faint,marginBottom:4}}>{label}</div>
                      {[["Run",C.run,row.run],["Ride",C.ride,row.ride],["Swim",C.swim,row.swim]].map(([name,color,hrs])=>(
                        <div key={name} style={{color:color}}>
                          {name}: <strong>{(hrs||0).toFixed(1)}h</strong>
                        </div>
                      ))}
                      <div style={{borderTop:`1px solid ${C.border}`,marginTop:4,paddingTop:4,color:C.ink}}>
                        Total: <strong>{total.toFixed(1)}h</strong>
                      </div>
                    </div>
                  );
                }} cursor={{stroke:C.border}} />
                <Area type="monotone" dataKey="swim" stackId="1" stroke={C.swim} fill={C.swim} fillOpacity={0.85} name={T[lang].swims} dot={false} />
                <Area type="monotone" dataKey="ride" stackId="1" stroke={C.ride} fill={C.ride} fillOpacity={0.85} name={T[lang].rides} dot={false} />
                <Area type="monotone" dataKey="run"  stackId="1" stroke={C.run}  fill={C.run}  fillOpacity={0.85} name={T[lang].runs}  dot={false} />
              </AreaChart>
            </ResponsiveContainer>
            <div style={{display:"flex",gap:"0.75rem",justifyContent:"center",marginTop:"0.5rem"}}>
              {[["Run",C.run],["Ride",C.ride],["Swim",C.swim]].map(([l,c])=>(
                <div key={l} style={{display:"flex",alignItems:"center",gap:3,fontFamily:F.mono,fontSize:"0.5rem",color:C.faint}}>
                  <div style={{width:7,height:7,borderRadius:1,background:c}}/>{l}
                </div>
              ))}
            </div>
          </ChartBox>
        </div>
      )}

      {/* FTP Evolution — Ride tab only */}
      {sportFilter === "ride" && (
        <div style={{...G, gridTemplateColumns:"1fr", borderTop:"none"}}>
          <ChartBox title={T[lang].ftpTitle} subtitle={T[lang].ftpSub} minH={280}>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={[
                {date:"Jan 2023", ftp:269},
                {date:"Mar 2023", ftp:273},
                {date:"May 2023", ftp:293},
                {date:"Jul 2023", ftp:300},
                {date:"Oct 2023", ftp:310},
                {date:"Feb 2024", ftp:319},
                {date:"May 2025", ftp:328},
                {date:"Oct 2025", ftp:346},
              ]} margin={{top:4,right:8,left:0,bottom:0}}>
                <CartesianGrid vertical={false} stroke={C.border} />
                <XAxis dataKey="date" tick={tickStyle} axisLine={false} tickLine={false} />
                <YAxis tick={tickStyle} axisLine={false} tickLine={false} width={36} domain={[250, 360]} />
                <Tooltip content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  return (
                    <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:4,padding:"8px 12px",fontFamily:F.mono,fontSize:"0.65rem",color:C.ink}}>
                      <div style={{color:C.faint,marginBottom:4}}>{payload[0].payload.date}</div>
                      <div style={{color:C.ride,fontWeight:700}}>{payload[0].value} W</div>
                    </div>
                  );
                }} cursor={{stroke:C.border}} />
                <defs>
                  <linearGradient id="ftp-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={C.ride} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={C.ride} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="ftp" stroke={C.ride} strokeWidth={2} fill="url(#ftp-grad)" dot={{fill:C.ride, r:4, strokeWidth:0}} activeDot={{r:5}} name="FTP" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartBox>
        </div>
      )}
    </div>
  );
}


/* ─── GEOGRAPHY ─── */
function CountryList({
  countryList
}) {
  const lang = useLang();
  const [openCountry, setOpenCountry] = useState(null);
  return (
    <div style={{ display:"flex", flexDirection:"column" }}>
      {countryList.map((c, i) => (
        <div key={c.country}>
          {/* Country row */}
          <div
            onClick={() => setOpenCountry(openCountry === c.country ? null : c.country)}
            style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"0.6rem 0", borderBottom:`1px solid ${C.border}`, cursor:"pointer", userSelect:"none" }}
          >
            <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}>
              <span style={{ fontFamily:F.mono, fontSize:"0.5rem", color:C.faint, minWidth:"1.5rem" }}>{i+1}</span>
              <span style={{ fontFamily:F.mono, fontSize:"0.72rem", fontWeight:600, color:C.ink }}>{c.country}</span>
              <span style={{ fontFamily:F.mono, fontSize:"0.5rem", color:C.faint }}>{c.cities.length} {c.cities.length === 1 ? "location" : "locations"}</span>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:"0.75rem" }}>
              <span style={{ fontFamily:F.mono, fontSize:"0.65rem", color:C.green, fontWeight:600 }}>{T[lang].actCount(c.total)}</span>
              <span style={{ fontFamily:F.mono, fontSize:"0.55rem", color:C.faint }}>{openCountry === c.country ? "▲" : "▼"}</span>
            </div>
          </div>
          {/* Expanded city rows */}
          {openCountry === c.country && (
            <div style={{ background:C.card, borderBottom:`1px solid ${C.border}` }}>
              {[...c.cities].sort((a,b) => b.count - a.count).map((city, j) => (
                <div key={j} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"0.45rem 0.75rem 0.45rem 2.5rem", borderBottom:`1px solid ${C.border}` }}>
                  <span style={{ fontFamily:F.mono, fontSize:"0.65rem", color:C.muted }}>{city.city}</span>
                  <span style={{ fontFamily:F.mono, fontSize:"0.6rem", color:C.green }}>{T[lang].actCount(city.count)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function GeoSection({ onCountries }) {
  const lang = useLang();
  const containerRef = useRef(null);
  const mapRef       = useRef(null);
  const [clusters, setClusters]   = useState([]); // raw {lat,lng,count,realLat,realLng}
  const [named,    setNamed]      = useState([]); // [{...cluster, city, country, continent}]
  const [loaded,   setLoaded]     = useState(false);
  const [contFilter, setContFilter] = useState("ALL");
  const [openDrop,   setOpenDrop]   = useState(null); // "locations"|"countries"|"continents"
  const MAPBOX_TOKEN = "pk.eyJ1IjoiYnNpbHZhdHJpIiwiYSI6ImNtbzdya3Z0MDA0aHoycnB1YnppbjQzNHIifQ.H3LhZboOiWyoKH_8p7YegA";

  const CONT = lang==="pt" ? {
    SA: "América do Sul", NA: "América do Norte", EU: "Europa",
    AS: "Ásia", OC: "Oceania", AF: "África",
  } : {
    SA: "South America", NA: "North America", EU: "Europe",
    AS: "Asia", OC: "Oceania", AF: "Africa",
  };
  const CC_TO_CONT = {
    BR:"SA",AR:"SA",UY:"SA",CL:"SA",CO:"SA",PE:"SA",VE:"SA",EC:"SA",BO:"SA",PY:"SA",
    US:"NA",CA:"NA",MX:"NA",PA:"NA",CR:"NA",GT:"NA",HN:"NA",SV:"NA",NI:"NA",CU:"NA",DO:"NA",
    PT:"EU",ES:"EU",FR:"EU",IT:"EU",DE:"EU",GB:"EU",NL:"EU",BE:"EU",CH:"EU",AT:"EU",
    PL:"EU",SE:"EU",NO:"EU",DK:"EU",FI:"EU",IE:"EU",CZ:"EU",HU:"EU",RO:"EU",HR:"EU",GR:"EU",
    JP:"AS",CN:"AS",KR:"AS",IN:"AS",TH:"AS",VN:"AS",SG:"AS",MY:"AS",ID:"AS",PH:"AS",AE:"AS",
    AU:"OC",NZ:"OC",
    ZA:"AF",KE:"AF",MA:"AF",EG:"AF",NG:"AF",ET:"AF",
  };

  // Step 1 — fetch all GPS coords, cluster to 0.5° grid but store real centroid
  useEffect(() => {
    const PAGE = 1000;
    const go = async () => {
      let all = [], offset = 0;
      while (true) {
        const page = await fetch(
          `${SB_URL}/rest/v1/activities?select=start_latlng&start_latlng=not.is.null&sport_type=neq.VirtualRide&limit=${PAGE}&offset=${offset}`,
          { headers: SBH }
        ).then(r => r.json());
        if (!Array.isArray(page) || !page.length) break;
        all = all.concat(page);
        if (page.length < PAGE) break;
        offset += PAGE;
      }
      // Cluster: key by 0.5° grid cell, accumulate real coords for centroid
      const map = {};
      all.forEach(({ start_latlng }) => {
        if (!start_latlng?.length) return;
        const [lat, lng] = start_latlng;
        const key = `${Math.round(lat * 2) / 2},${Math.round(lng * 2) / 2}`;
        if (!map[key]) map[key] = { gridLat: Math.round(lat*2)/2, gridLng: Math.round(lng*2)/2, count: 0, sumLat: 0, sumLng: 0 };
        map[key].count++;
        map[key].sumLat += lat;
        map[key].sumLng += lng;
      });
      // Merge rules: [keysToAbsorb, targetKey]
      const MERGE = [
        // Rio de Janeiro — multiple grid cells all over the bay area
        [["-23,-43.5","-23,-42"], "-23,-43"],
        // Araraquara
        [["-21.5,-48"], "-22,-48"],
        // Angra dos Reis
        [["-23,-44.5"], "-23,-44"],
        // Bodoquena → Bonito
        [["-20.5,-56.5"], "-21,-56.5"],
        // Porto Seguro → Caraíva
        [["-17,-39"], "-16.5,-39"],
        // Nederland + Longmont → Boulder
        [["40,-105.5"], "40,-105"],
      ];
      MERGE.forEach(([sources, target]) => {
        if (!map[target]) return;
        sources.forEach(src => {
          if (!map[src]) return;
          map[target].count   += map[src].count;
          map[target].sumLat  += map[src].sumLat;
          map[target].sumLng  += map[src].sumLng;
          delete map[src];
        });
      });

      // Convert to array using real centroid for map positioning
      setClusters(Object.values(map).map(c => ({
        ...c,
        lat: c.sumLat / c.count,
        lng: c.sumLng / c.count,
      })));
    };
    go();
  }, []);

  // Step 2 — reverse-geocode top 50 clusters
  useEffect(() => {
    if (!clusters.length) return;
    const top = [...clusters].sort((a, b) => b.count - a.count).slice(0, 50);
    Promise.all(top.map(c =>
      fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${c.lng},${c.lat}.json?types=place&access_token=${MAPBOX_TOKEN}`)
        .then(r => r.json())
        .then(d => {
          const feat = d.features?.[0];
          if (!feat) return null; // drop failed geocodes entirely
          const ccRaw = feat.context?.find(x => x.id.startsWith("country"))?.short_code || "";
          const cc = ccRaw.toUpperCase().slice(0,2);
          const country   = feat.context?.find(x => x.id.startsWith("country"))?.text || "";
          const city      = feat.text || "";
          if (!city || !country) return null;
          const continent = CC_TO_CONT[cc] || "?";
          return { ...c, city, country, continent };
        })
        .catch(() => null)
    )).then(results => {
      const NAME_OVERRIDES = {
        "-16.5,-39": { city: "Caraíva", country: "Brazil" },
        "-21,-56.5": { city: "Bonito", country: "Brazil" },
        "40,-105": { city: "Boulder", country: "United States" },
      };
      setNamed(results.filter(Boolean).map(n => {
        const key = `${n.gridLat},${n.gridLng}`;
        return NAME_OVERRIDES[key] ? { ...n, ...NAME_OVERRIDES[key] } : n;
      }));
    });
  }, [clusters]);

  // Step 3 — build map once clusters are ready (use all clusters, not just named ones)
  useEffect(() => {
    if (loaded || !containerRef.current || !clusters.length) return;
    loadMapbox(() => {
      if (mapRef.current) return;
      const map = new window.mapboxgl.Map({
        container: containerRef.current,
        style: "mapbox://styles/mapbox/dark-v11",
        center: [-20, 10], zoom: 1.2, attributionControl: false,
      });
      mapRef.current = map;
      map.on("load", () => {
        const geojson = {
          type: "FeatureCollection",
          features: clusters.map(c => ({
            type: "Feature",
            geometry: { type: "Point", coordinates: [c.lng, c.lat] },
            properties: { count: c.count },
          })),
        };
        map.addSource("pts", { type: "geojson", data: geojson });
        map.addLayer({ id: "pts-glow", type: "circle", source: "pts", paint: {
          "circle-radius": ["interpolate",["linear"],["get","count"],1,10,100,18,500,24],
          "circle-color": C.green, "circle-opacity": 0.12, "circle-blur": 1,
        }});
        map.addLayer({ id: "pts-dot", type: "circle", source: "pts", paint: {
          "circle-radius": ["interpolate",["linear"],["get","count"],1,4,50,7,200,10,500,13],
          "circle-color": C.green, "circle-opacity": 0.9,
          "circle-stroke-width": 1.5, "circle-stroke-color": "rgba(255,255,255,0.6)",
        }});
        map.on("click","pts-dot", e => {
          const [lng,lat] = e.features[0].geometry.coordinates;
          map.flyTo({ center:[lng,lat], zoom:8, duration:1200 });
        });
        setLoaded(true);
      });
    });
  }, [clusters]);

  // Derived stats
  const totalGps  = clusters.reduce((s,c) => s+c.count, 0);
  const countries  = [...new Set(named.map(n => n.country))].sort();
  useEffect(() => { if (countries.length) onCountries?.(countries.length); }, [countries.length]);
  const continents = [...new Set(named.map(n => n.continent).filter(c => c !== "?"))];
  const availConts = ["ALL", ...Object.keys(CONT).filter(k => continents.includes(k))];
  const filtered   = contFilter === "ALL" ? named : named.filter(n => n.continent === contFilter);

  const DropBtn = ({ id, label, count, items }) => (
    <div style={{ position:"relative" }}>
      <div
        onClick={() => setOpenDrop(openDrop === id ? null : id)}
        style={{ cursor:"pointer", userSelect:"none" }}
      >
        <div style={{ fontFamily:F.mono, fontSize:"0.45rem", letterSpacing:"0.12em", color:C.faint, marginBottom:"0.35rem" }}>{label}</div>
        <div style={{ fontFamily:F.heading, fontSize:"1.4rem", fontWeight:700, color:C.ink, display:"flex", alignItems:"center", gap:"0.4rem" }}>
          {count}
          <span style={{ fontFamily:F.mono, fontSize:"0.6rem", color:C.faint }}>{openDrop===id ? "▲" : "▼"}</span>
        </div>
      </div>
      {openDrop === id && (
        <div className="m-geo-dropdown" style={{
          position:"absolute", top:"100%", left:0, zIndex:10, background:C.surface,
          border:`1px solid ${C.border}`, borderRadius:4, padding:"0.5rem 0",
          minWidth:"180px", maxHeight:"220px", overflowY:"auto", marginTop:"0.4rem",
          boxShadow:"0 4px 16px rgba(0,0,0,0.08)"
        }}>
          {items.map((item,i) => (
            <div key={i} style={{ fontFamily:F.mono, fontSize:"0.6rem", color:C.ink, padding:"0.35rem 0.75rem", borderBottom:`1px solid ${C.border}` }}>
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:"1.5rem" }} onClick={e => { if (!e.target.closest("[data-drop]")) setOpenDrop(null); }}>

      {/* Map */}
      <div style={{ position:"relative", height:400, background:"#1a1a2e", borderRadius:4, overflow:"hidden" }} ref={containerRef}>
        {!loaded && (
          <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <span style={{ fontFamily:F.mono, fontSize:"0.65rem", color:"rgba(255,255,255,0.3)", letterSpacing:"0.1em" }}>loading map…</span>
          </div>
        )}
      </div>

      {/* Facts row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"1px", background:C.border, border:`1px solid ${C.border}` }}>
        <div style={{ background:C.surface, padding:"1rem 1.25rem" }}>
          <div style={{ fontFamily:F.mono, fontSize:"0.45rem", letterSpacing:"0.12em", color:C.faint, marginBottom:"0.35rem" }}>GPS ACTIVITIES</div>
          <div style={{ fontFamily:F.heading, fontSize:"1.4rem", fontWeight:700, color:C.ink }}>{totalGps.toLocaleString()}</div>
        </div>
        <div style={{ background:C.surface, padding:"1rem 1.25rem" }} data-drop="true">
          <DropBtn id="locations" label={T[lang].uniqueLocations} count={named.length} items={[...named].sort((a,b)=>b.count-a.count).map(n=>`${n.city}, ${T[lang].translateCountry(n.country)}`)} />
        </div>
        <div style={{ background:C.surface, padding:"1rem 1.25rem" }} data-drop="true">
          <DropBtn id="countries" label={T[lang].countries} count={countries.length} items={countries.map(c=>T[lang].translateCountry(c))} />
        </div>
        <div style={{ background:C.surface, padding:"1rem 1.25rem" }} data-drop="true">
          <DropBtn id="continents" label={T[lang].continents} count={continents.length} items={continents.map(k=>CONT[k]||k)} />
        </div>
      </div>

      {/* Continent filter tabs */}
      <div style={{ display:"flex", gap:"0.35rem", flexWrap:"wrap" }}>
        {availConts.map(k => {
          const cnt = k === "ALL" ? named.length : named.filter(n=>n.continent===k).length;
          return (
            <button key={k} onClick={() => setContFilter(k)} style={{
              fontFamily:F.mono, fontSize:"0.5rem", letterSpacing:"0.08em",
              padding:"0.35rem 0.75rem", border:`1px solid ${contFilter===k ? C.green : C.border}`,
              background: contFilter===k ? C.green : "transparent",
              color: contFilter===k ? "#fff" : C.muted,
              cursor:"pointer", borderRadius:2, whiteSpace:"nowrap",
            }}>
              {k === "ALL" ? (lang==="pt"?"TODOS":"ALL") : CONT[k]} ({cnt})
            </button>
          );
        })}
      </div>

      {/* Location list — grouped by country */}
      {(() => {
        if (!named.length) return (
          <div style={{ fontFamily:F.mono, fontSize:"0.65rem", color:C.faint, padding:"2rem 0" }}>loading locations…</div>
        );
        // Group filtered locations by country
        const byCountry = {};
        filtered.forEach(n => {
          if (!byCountry[n.country]) byCountry[n.country] = { country: T[lang].translateCountry(n.country), total: 0, cities: [] };
          byCountry[n.country].total += n.count;
          byCountry[n.country].cities.push(n);
        });
        const countryList = Object.values(byCountry).sort((a, b) => b.total - a.total);
        return (
          <CountryList countryList={countryList} />
        );
      })()}
    </div>
  );
}


/* ─── RECENT ─── */
function DonutChart({ data, size = 180 }) {
  const [tooltip, setTooltip] = useState(null);
  const total = data.reduce((s, d) => s + d.value, 0);
  if (!total) return null;
  const cx = size/2, cy = size/2, outerR = size*0.42, innerR = size*0.25;
  const GAP = 0.03;
  let cum = -Math.PI/2;
  const slices = data.map(d => {
    const angle = (d.value/total)*2*Math.PI;
    const start = cum + GAP/2;
    const end = cum + angle - GAP/2;
    cum += angle;
    const mid = (start+end)/2;
    const x1=cx+outerR*Math.cos(start), y1=cy+outerR*Math.sin(start);
    const x2=cx+outerR*Math.cos(end), y2=cy+outerR*Math.sin(end);
    const xi1=cx+innerR*Math.cos(end), yi1=cy+innerR*Math.sin(end);
    const xi2=cx+innerR*Math.cos(start), yi2=cy+innerR*Math.sin(start);
    const li=angle>Math.PI?1:0;
    const path=`M ${x1} ${y1} A ${outerR} ${outerR} 0 ${li} 1 ${x2} ${y2} L ${xi1} ${yi1} A ${innerR} ${innerR} 0 ${li} 0 ${xi2} ${yi2} Z`;
    const labelR = (outerR+innerR)/2;
    const lx = cx+labelR*Math.cos(mid);
    const ly = cy+labelR*Math.sin(mid);
    const pct = (d.value/total*100).toFixed(1);
    return {...d, path, lx, ly, pct, angle};
  });
  return (
    <div style={{position:"relative", display:"inline-block"}}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{display:"block",margin:"0 auto"}}>
        {slices.map(s=>(
          <g key={s.label}
            onMouseEnter={()=>setTooltip(s.label)}
            onMouseLeave={()=>setTooltip(null)}
            style={{cursor:"default"}}
          >
            <path d={s.path} fill={s.color} opacity={tooltip===s.label ? 1 : 0.85} />
            {s.angle > 0.35 && (
              <text
                x={s.lx} y={s.ly}
                textAnchor="middle" dominantBaseline="central"
                style={{fontFamily:"monospace", fontSize:size*0.043, fontWeight:400, fill:"#fff", pointerEvents:"none"}}
              >{s.pct}%</text>
            )}
          </g>
        ))}
        <circle cx={cx} cy={cy} r={innerR-2} fill={C.bg} />
      </svg>
      {tooltip && (
        <div style={{position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)",
          fontFamily:F.mono, fontSize:"0.55rem", color:C.ink, letterSpacing:"0.05em",
          textAlign:"center", pointerEvents:"none", lineHeight:1.4}}>
          {tooltip}
        </div>
      )}
    </div>
  );
}


function ActivityIcon({ type, color }) {
  const s = { width:20, height:20, display:"block", flexShrink:0 };
  const p = { fill:"none", stroke:color||"currentColor", strokeWidth:1.8, strokeLinecap:"round", strokeLinejoin:"round" };
  // Swim — lucide waves (exact from therealroach)
  if (type === "Swim" || type === "OpenWaterSwim") return (
    <svg viewBox="0 0 24 24" style={s}><path {...p} d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path {...p} d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path {...p} d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>
  );
  // Run — lucide footprints (exact from therealroach)
  if (type === "Run") return (
    <svg viewBox="0 0 24 24" style={s}><path {...p} d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path {...p} d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path {...p} d="M16 17h4"/><path {...p} d="M4 13h4"/></svg>
  );
  // Ride — lucide bike (exact from therealroach)
  if (type === "Ride" || type === "VirtualRide" || type === "GravelRide" || type === "MountainBikeRide" || type === "EMountainBikeRide") return (
    <svg viewBox="0 0 24 24" style={s}><circle {...p} cx="18.5" cy="17.5" r="3.5"/><circle {...p} cx="5.5" cy="17.5" r="3.5"/><circle {...p} cx="15" cy="5" r="1"/><path {...p} d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>
  );
  // Workout / Weights — lucide dumbbell
  if (type === "Workout" || type === "WeightTraining" || type === "Crossfit") return (
    <svg viewBox="0 0 24 24" style={s}><path {...p} d="M14.4 14.4 9.6 9.6"/><path {...p} d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path {...p} d="m21.5 21.5-1.4-1.4"/><path {...p} d="M3.9 3.9 2.5 2.5"/><path {...p} d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/></svg>
  );
  // Ski — lucide mountain-snow
  if (type === "AlpineSki" || type === "BackcountrySki" || type === "NordicSki" || type === "Snowboard") return (
    <svg viewBox="0 0 24 24" style={s}><path {...p} d="m8 3 4 8 5-5 5 15H2L8 3z"/><path {...p} d="M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"/></svg>
  );
  // Walk / Hike — lucide person-walking  
  if (type === "Walk" || type === "Hike") return (
    <svg viewBox="0 0 24 24" style={s}><circle {...p} cx="13" cy="4" r="1"/><path {...p} d="M7 21l3-6"/><path {...p} d="M13 21v-4l-3-3 4-6"/><path {...p} d="M11.7 10.4 9 12H6"/><path {...p} d="m15 15 2 6"/></svg>
  );
  // Default — activity pulse
  return (
    <svg viewBox="0 0 24 24" style={s}><path {...p} d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
  );
}


function RecentSection({
  unitSystem="metric"
}) {
  const lang = useLang();
  const fmtDist = m => unitSystem==="imperial" ? `${(m/1609.34).toFixed(1)} mi` : `${(m/1000).toFixed(1)} km`;
  const [period, setPeriod] = useState("thisweek");
  const [acts, setActs] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  const getRange = (p) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (p === "thisweek") {
      const mon = new Date(today); mon.setDate(today.getDate() - ((today.getDay()+6)%7));
      return { since: mon, until: null };
    }
    if (p === "lastweek") {
      const mon = new Date(today); mon.setDate(today.getDate() - ((today.getDay()+6)%7) - 7);
      const sun = new Date(mon); sun.setDate(mon.getDate() + 7);
      return { since: mon, until: sun };
    }
    if (p === "thismonth") {
      return { since: new Date(today.getFullYear(), today.getMonth(), 1), until: null };
    }
    if (p === "last60") {
      const d = new Date(today); d.setDate(d.getDate() - 60);
      return { since: d, until: null };
    }
    if (p === "ytd") {
      return { since: new Date(today.getFullYear(), 0, 1), until: null };
    }
    return { since: new Date(today), until: null };
  };

  useEffect(() => {
    setLoading(true); setShowAll(false); setExpanded(null);
    const { since, until } = getRange(period);
    let url = `activities?select=id,name,type,start_date_local,distance,moving_time,total_elevation_gain,average_heartrate,average_speed,average_watts,map_summary_polyline&start_date_local=gte.${since.toISOString().slice(0,10)}&order=start_date_local.desc&limit=200`;
    if (until) url += `&start_date_local=lt.${until.toISOString().slice(0,10)}`;
    q(url).then(d => { setActs(safe(d)); setLoading(false); });
  }, [period]);

  const fmtTime = s => { if (!s) return "0m"; const h = Math.floor(s/3600), m = Math.floor((s%3600)/60); return h > 0 ? `${h}h ${String(m).padStart(2,"0")}m` : `${m}m`; };
  const fmtDate = d => d ? new Date(d).toLocaleDateString("en-US", { month:"short", day:"numeric", year:"numeric" }) : "";
  const typeColor = { Swim: "#3a7ca8", Ride: "#b85a3a", VirtualRide: "#b85a3a", Run: C.green, Workout: "#9a8070", WeightTraining: "#b85a7a", AlpineSki: "#6ab" };
  const typeIcon = { Swim: "~", Ride: "⊙", VirtualRide: "⊙", Run: "↗", Workout: "◈", WeightTraining: "◈", AlpineSki: "❄" };
  const typeLabel = lang==="pt" ? { Swim:"Natação", Ride:"Ciclismo", VirtualRide:"Ciclismo Virtual", Run:"Corrida", Workout:"Treino", WeightTraining:"Musculação", AlpineSki:"Esqui" } : { Swim:"Swim", Ride:"Ride", VirtualRide:"Virtual Ride", Run:"Run", Workout:"Workout", WeightTraining:"Weights", AlpineSki:"Ski" };

  const totalTime = acts.reduce((s,a) => s+(a.moving_time||0), 0);
  const totalDist = acts.reduce((s,a) => s+(a.distance||0), 0) / 1000;

  // Build donut data grouped by sport category
  const byType = {};
  acts.forEach(a => {
    const t = a.type || "Other";
    if(!byType[t]) byType[t] = { time:0, dist:0, count:0 };
    byType[t].time += a.moving_time||0;
    byType[t].dist += a.distance||0;
    byType[t].count++;
  });
  const donutData = Object.entries(byType)
    .map(([type, v]) => ({ label: typeLabel[type]||type, value: v.time, dist: v.dist, count: v.count, color: typeColor[type]||C.faint }))
    .sort((a,b) => b.value - a.value);

  const shown = showAll ? acts : acts.slice(0, 8);
  const periodLabels = { thisweek:T[lang].thisWeek, lastweek:T[lang].lastWeek, thismonth:T[lang].thisMonth, last60:T[lang].last60, ytd:T[lang].ytd };

  return (
    <section id="recent" style={{ scrollMarginTop: 50, paddingBottom: "4rem" }}>
      <Divider />
      <SectionNum n={6} />
      <h2 style={{ fontFamily: F.heading, fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 800, color: C.ink, margin: "0 0 1.5rem", lineHeight: 0.9, letterSpacing: "-1px" }}>{T[lang].recentTitle}</h2>
      <div style={{ fontFamily: F.mono, fontSize: "0.58rem", color: C.faint, marginBottom: "1.5rem" }}>{T[lang].recentSub}</div>

      <div style={{ display:"flex", gap:"0.4rem", marginBottom:"1.5rem", flexWrap:"wrap", alignItems:"center" }}>
        {Object.entries(periodLabels).map(([key,lbl]) => (
          <SubTab key={key} label={lbl} active={period===key} onClick={()=>setPeriod(key)} />
        ))}
        {!loading && <span style={{ fontFamily:F.mono, fontSize:"0.6rem", color:C.faint, marginLeft:"0.5rem" }}>{T[lang].actCount(acts.length)}</span>}
      </div>

      {loading ? <div style={{ fontFamily:F.mono, fontSize:"0.7rem", color:C.faint }}>loading...</div> : (
        <div className="m-recent-grid" style={{ display:"grid", gridTemplateColumns:"1fr 220px", gap:"2rem", alignItems:"start" }}>
          <div>
            <div style={{ borderTop:`1px solid ${C.border}` }}>
              {shown.map(act => {
                const isExp = expanded === act.id;
                const tc = typeColor[act.type] || C.muted;
                const ic = typeIcon[act.type] || "·";
                return (
                  <div key={act.id}>
                    <div onClick={()=>setExpanded(isExp?null:act.id)} style={{ display:"flex", alignItems:"center", gap:"0.75rem", padding:"0.8rem 0", borderBottom:`1px solid ${C.border}`, cursor:"pointer" }}>
                      <ActivityIcon type={act.type} color={tc} />
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ fontFamily:F.body, fontSize:"0.85rem", fontWeight:400, color:C.ink, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{act.name}</div>
                        <div style={{ fontFamily:F.mono, fontSize:"0.6rem", color:C.faint }}>{fmtDate(act.start_date_local)}</div>
                      </div>
                      <div className="m-activity-row-right" style={{ display:"flex", gap:"1rem", alignItems:"center", flexShrink:0 }}>
                        {act.distance > 0 && <span style={{ fontFamily:F.body, fontSize:"0.85rem", fontWeight:500, color:C.ink, fontFamily:F.mono }}>{fmtDist(act.distance)}</span>}
                        <span style={{ fontFamily:F.mono, fontSize:"0.7rem", color:C.muted }}>{fmtTime(act.moving_time)}</span>
                        <span style={{ fontFamily:F.mono, fontSize:"0.65rem", color:isExp?C.green:C.faint }}>{isExp?"▲":"▼"}</span>
                      </div>
                    </div>
                    {isExp && (
                      <div style={{ borderBottom:`1px solid ${C.border}`, background:C.surface, padding:"1rem" }}>
                        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem" }}>
                          <ActivityMap polyline={act.map_summary_polyline} type={act.type} height={200} />
                          <div>
                            <div style={{ fontFamily:F.mono, fontSize:"0.58rem", color:C.faint, marginBottom:"0.75rem" }}>{fmtDate(act.start_date_local)}</div>
                            {[
                              act.distance>0 && { l:"Distance", v:fmtDist(act.distance) },
                              { l:"Time", v:fmtTime(act.moving_time) },
                              act.total_elevation_gain && { l:"Elevation", v:unitSystem==="imperial" ? `${Math.round((act.total_elevation_gain||0)*3.28084)} ft` : `${Math.round(act.total_elevation_gain||0)} m` },
                              act.average_heartrate && { l:"Avg HR", v:`${Math.round(act.average_heartrate)} bpm` },
                              act.average_watts && { l:"Avg Power", v:`${Math.round(act.average_watts)} W` },
                            ].filter(Boolean).map(({l,v}) => (
                              <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"0.35rem 0", borderBottom:`1px solid ${C.border}`, fontFamily:F.mono, fontSize:"0.72rem" }}>
                                <span style={{ color:C.faint }}>{l}</span><span style={{ color:C.ink, fontWeight:600 }}>{v}</span>
                              </div>
                            ))}
                            <a href={`https://www.strava.com/activities/${act.id}`} target="_blank" rel="noopener noreferrer" style={{ display:"block", marginTop:"0.75rem", fontFamily:F.mono, fontSize:"0.58rem", color:C.green, textDecoration:"none", letterSpacing:"0.08em" }}>{T[lang].viewOnStrava}</a>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {acts.length > 8 && (
              <button onClick={()=>setShowAll(v=>!v)} style={{ width:"100%", marginTop:"0.5rem", padding:"0.75rem", background:"transparent", border:`1px solid ${C.border}`, borderRadius:2, cursor:"pointer", fontFamily:F.mono, fontSize:"0.6rem", letterSpacing:"0.1em", textTransform:"uppercase", color:C.muted }}>
                {showAll ? "SHOW LESS ▲" : T[lang].showAll(acts.length) + " ▼"}
              </button>
            )}
          </div>

          {/* RIGHT PANEL */}
          <div style={{ position:"sticky", top:65 }}>
            <div style={{ marginBottom:"1rem" }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontFamily:F.mono, fontSize:"0.6rem", marginBottom:"0.3rem" }}>
                <span style={{ color:C.faint, textTransform:"uppercase", letterSpacing:"0.1em" }}>Total Time</span>
                <span style={{ color:C.ink, fontWeight:600 }}>{fmtTime(totalTime)}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontFamily:F.mono, fontSize:"0.6rem" }}>
                <span style={{ color:C.faint, textTransform:"uppercase", letterSpacing:"0.1em" }}>Total Distance</span>
                <span style={{ color:C.ink, fontWeight:600 }}>{unitSystem==="imperial" ? (totalDist*0.621371).toFixed(1) : totalDist.toFixed(1)} {unitSystem==="imperial"?"mi":"km"}</span>
              </div>
            </div>

            {donutData.length > 0 && (
              <>
                <div style={{ fontFamily:F.mono, fontSize:"0.55rem", letterSpacing:"0.12em", textTransform:"uppercase", color:C.faint, marginBottom:"0.75rem" }}>Time Breakdown</div>
                <DonutChart data={donutData} size={180} />
                <div style={{ marginTop:"1rem" }}>
                  {donutData.map(d => {
                    const pct = totalTime ? Math.round(d.value/totalTime*100) : 0;
                    return (
                      <div key={d.label} className="m-donut-legend" style={{ display:"grid", gridTemplateColumns:"8px 1fr 30px 52px 42px", alignItems:"center", gap:"0.4rem", marginBottom:"0.4rem" }}>
                        <div style={{ width:7, height:7, borderRadius:"50%", background:d.color, opacity:0.75 }} />
                        <span style={{ fontFamily:F.mono, fontSize:"0.58rem", color:C.muted, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{d.label}</span>
                        <span style={{ fontFamily:F.mono, fontSize:"0.58rem", color:C.ink, textAlign:"right" }}>{pct}%</span>
                        <span style={{ fontFamily:F.mono, fontSize:"0.58rem", color:C.faint, textAlign:"right" }}>{fmtTime(d.value)}</span>
                        <span style={{ fontFamily:F.mono, fontSize:"0.58rem", color:C.faint, textAlign:"right" }}>{d.dist>0 ? unitSystem==="imperial" ? (d.dist/1609.34).toFixed(1)+'mi' : (d.dist/1000).toFixed(1)+'km' : '—'}</span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}


/* ─── PROGRESSION ─── */
function ProgressionSection() {
  const lang = useLang();
  const YEARS = [lang==="pt"?"Todo o tempo":"All time",lang==="pt"?"Últimos 365":"Last 365","2026","2025","2024","2023","2022","2021","2020","2019"];
  const [period, setPeriod] = useState("Last 365");
  const [actDays, setActDays] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    async function fetchAll() {
      const map = {};
      let offset = 0;
      const pageSize = 1000;
      while(true) {
        const res = await fetch(
          `${SB_URL}/rest/v1/activities?select=start_date_local,moving_time&order=start_date_local.asc&limit=${pageSize}&offset=${offset}`,
          { headers: SBH }
        ).then(r => r.json());
        if(!Array.isArray(res) || res.length === 0) break;
        res.forEach(a => {
          const utcDate = new Date(a.start_date_local);
          const localDate = new Date(utcDate.getTime() - 3 * 60 * 60 * 1000);
          const day = localDate.toISOString().slice(0, 10);
          if(!map[day]) map[day] = 0;
          map[day] += a.moving_time || 0;
        });
        if(res.length < pageSize) break;
        offset += pageSize;
      }
      setActDays(map);
      setLoading(false);
    }
    fetchAll();
  }, []);

  const ALL_YEARS = ["2026","2025","2024","2023","2022","2021","2020","2019"];

  const getRange = (yr) => {
    const today = new Date();
    if(yr === "Last 365") {
      const s = new Date(today); s.setDate(s.getDate() - 364);
      return { start: s, end: today };
    }
    const y = parseInt(yr);
    return { start: new Date(y, 0, 1), end: y === today.getFullYear() ? today : new Date(y, 11, 31) };
  };

  const buildWeeks = (rangeStart, rangeEnd) => {
    const startMonday = new Date(rangeStart);
    startMonday.setDate(startMonday.getDate() - ((startMonday.getDay()+6)%7));
    const weeks = [];
    let cur = new Date(startMonday);
    while(cur <= rangeEnd) {
      const week = [];
      for(let i=0;i<7;i++) {
        const d = new Date(cur);
        const str = d.toISOString().slice(0,10);
        const inRange = d >= rangeStart && d <= rangeEnd;
        week.push({ date: str, mins: inRange ? Math.round((actDays[str]||0)/60) : -1 });
        cur.setDate(cur.getDate()+1);
      }
      weeks.push(week);
    }
    return weeks;
  };

  const getColor = (mins, maxMins) => {
    if(mins < 0) return 'transparent';
    if(mins === 0) return C.border;
    const m = maxMins || 150;
    if(mins < m * 0.25) return '#D9CFBC';
    if(mins < m * 0.5) return '#A79F90';
    if(mins < m * 0.75) return '#6B655B';
    return C.ink;
  };

  // Global max for All time view
  const globalMax = period === "All time"
    ? Math.max(...Object.values(actDays).map(s => Math.round(s/60)), 1)
    : 150;

  const getStats = (rangeStart, rangeEnd) => {
    const s = rangeStart.toISOString().slice(0,10);
    const e = rangeEnd.toISOString().slice(0,10);
    const totalDays = Math.round((rangeEnd - rangeStart) / 86400000) + 1;
    const activeDays = Object.keys(actDays).filter(d => d >= s && d <= e).length;
    const restDays = totalDays - activeDays;
    const pct = Math.round(activeDays / totalDays * 100);
    return { totalDays, activeDays, restDays, pct };
  };

  const Heatmap = ({ rangeStart, rangeEnd, label, maxMins }) => {
    const weeks = buildWeeks(rangeStart, rangeEnd);
    const { totalDays, activeDays, restDays, pct } = getStats(rangeStart, rangeEnd);
    const monthLabels = [];
    let lastMonth = -1;
    weeks.forEach((week, wi) => {
      const m = new Date(week[0].date).getMonth();
      if(m !== lastMonth) { monthLabels[wi] = new Date(week[0].date).toLocaleString('en',{month:'short'}); lastMonth = m; }
      else monthLabels[wi] = '';
    });
    return (
      <div style={{ marginBottom:"1.5rem" }}>
        <div style={{ display:"flex", alignItems:"flex-start", gap:"1rem" }}>
          {/* Heatmap */}
          <div className="m-heatmap-scroll" style={{ overflowX:"auto", flex:1 }}>
            <div style={{ display:"inline-flex", flexDirection:"column" }}>
              <div style={{ display:"flex", gap:3 }}>
                <div style={{ display:"grid", gridTemplateRows:"repeat(7,9px)", gap:1, marginRight:2 }}>
                  {['M','','W','','F','',''].map((lbl,i) => (
                    <div key={i} style={{ height:9, fontFamily:F.mono, fontSize:"0.38rem", color:C.faint, display:"flex", alignItems:"center" }}>{lbl}</div>
                  ))}
                </div>
                {weeks.map((week, wi) => (
                  <div key={wi} style={{ display:"grid", gridTemplateRows:"repeat(7,9px)", gap:1 }}>
                    {week.map((day, di) => (
                      <div key={di}
                        onMouseEnter={e => { if(day.mins>=0) { const r=e.target.getBoundingClientRect(); document.getElementById('heat-tip').style.display='block'; document.getElementById('heat-tip').style.left=(r.left+16)+'px'; document.getElementById('heat-tip').style.top=(r.top-28)+'px'; document.getElementById('heat-tip').textContent=day.mins>0?`${day.date}: ${String(Math.floor(day.mins/60)).padStart(2,"0")}:${String(day.mins%60).padStart(2,"0")}`:`${day.date}: rest`; }}}
                        onMouseLeave={() => { document.getElementById('heat-tip').style.display='none'; }}
                        style={{ width:9, height:9, borderRadius:1, background:getColor(day.mins, maxMins), cursor:day.mins>0?'pointer':'default' }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Stats */}
          <div style={{ flexShrink:0, textAlign:"right", paddingTop:"1rem" }}>
            <div style={{ fontFamily:F.mono, fontSize:"0.85rem", letterSpacing:"0.1em", textTransform:"uppercase", fontWeight:600, color:C.green, lineHeight:1 }}>{pct}%</div>
            <div style={{ fontFamily:F.mono, fontSize:"0.55rem", color:C.faint, marginTop:"0.2rem" }}>{activeDays}/{totalDays}</div>
            <div style={{ fontFamily:F.mono, fontSize:"0.55rem", color:C.faint }}>{restDays} rest</div>
          </div>
        </div>
        
      </div>
    );
  };

  const singleYears = period !== "All time" ? [period === "Last 365" ? "Last 365" : period] : null;
  const yearsToShow = period === "All time" ? ALL_YEARS : [period];

  return (
    <section id="progression" style={{ scrollMarginTop: 50, paddingBottom: "4rem" }}>
      <div style={{ height: "5rem" }} />
      <Kicker>{T[lang].sectionProg}</Kicker>
      <BigTitle mb="0.75rem">{lang==="pt" ? "Cada dia que apareceu." : "Every day that showed up."}</BigTitle>
      <div style={{ fontSize:"0.9rem", color:C.muted, marginBottom:"1.5rem" }}>{T[lang].progressionSub}</div>
      <div style={{ display:"flex", gap:"0.4rem", marginBottom:"1.5rem", flexWrap:"wrap" }}>
        {YEARS.map(y => <SubTab key={y} label={y} active={period===y} onClick={()=>setPeriod(y)} />)}
      </div>
      <div id="heat-tip" style={{ position:"fixed", display:"none", background:"rgba(20,20,20,0.92)", color:"#fff", padding:"4px 10px", fontFamily:"monospace", fontSize:"0.62rem", borderRadius:3, pointerEvents:"none", zIndex:9999, border:"1px solid rgba(255,255,255,0.15)" }} />
      {loading ? (
        <div style={{ fontFamily:F.mono, fontSize:"0.7rem", color:C.faint }}>loading...</div>
      ) : (
        <div>
          {yearsToShow.map(yr => {
            const { start, end } = getRange(yr);
            return (
              <div key={yr} className="m-prog-row" style={{ display:"flex", flexDirection:"column", alignItems:"flex-start", gap:"0.4rem", marginBottom:"1rem" }}>
                {period === "All time" && (
                  <div style={{ fontFamily:F.mono, fontSize:"0.85rem", letterSpacing:"0.1em", textTransform:"uppercase", fontWeight:600, color:C.ink }}>{yr}</div>
                )}
                <div style={{ width:"100%" }}>
                  <Heatmap rangeStart={start} rangeEnd={end} label={yr} maxMins={globalMax} />
                </div>
              </div>
            );
          })}
          {period !== "All time" && (() => {
            const { start, end } = getRange(period);
            const { totalDays, activeDays, restDays } = getStats(start, end);
            return (
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:"0.75rem" }}>
                <div style={{ fontFamily:F.mono, fontSize:"0.65rem", color:C.muted }}>
                  <span style={{ fontFamily:F.mono, fontSize:"0.85rem", letterSpacing:"0.1em", fontWeight:600, color:C.ink, textTransform:"uppercase" }}>{restDays}</span>
                  {' '}<span style={{ color:C.faint }}>rest days / {totalDays} total</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:4, fontFamily:F.mono, fontSize:"0.52rem", color:C.faint }}>
                  <span>Less</span>
                  {[C.border,'#D9CFBC','#A79F90','#6B655B',C.ink].map((c,i)=>(
                    <div key={i} style={{ width:13, height:13, borderRadius:2, background:c }} />
                  ))}
                  <span>More</span>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </section>
  );
}


/* ─── ACTIVITY INFO ICON ─── */
function ActivityInfoIcon() {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [counts, setCounts] = useState(null);
  useEffect(() => {
    if (!open || counts) return;
    const H = {apikey:SB_KEY, Authorization:`Bearer ${SB_KEY}`, 'Content-Type':'application/json', 'Prefer':'count=exact'};
    const types = ['Run','Ride','VirtualRide','Swim','Workout','WeightTraining','AlpineSki','Walk','Hike','Yoga'];
    Promise.all(types.map(t =>
      fetch(`${SB_URL}/rest/v1/activities?select=count&type=eq.${t}`, {headers:H})
      .then(r=>({type:t, count:parseInt(r.headers.get('content-range')?.split('/')[1]||'0')}))
    )).then(results => setCounts(results.filter(r=>r.count>0).sort((a,b)=>b.count-a.count)));
  }, [open]);
  const typeLabel = lang==="pt" ? {Run:'Corrida',Ride:'Ciclismo',VirtualRide:'Ciclismo Virtual',Swim:'Natação',Workout:'Treino',WeightTraining:'Musculação',AlpineSki:'Esqui Alpino',Walk:'Caminhada',Hike:'Trilha',Yoga:'Yoga'} : {Run:'Run',Ride:'Ride',VirtualRide:'Virtual Ride',Swim:'Swim',Workout:'Workout',WeightTraining:'Weights',AlpineSki:'Alpine Ski',Walk:'Walk',Hike:'Hike',Yoga:'Yoga'};
  return (
    <div style={{position:"relative",display:"inline-flex",alignItems:"center"}}>
      <span onClick={e=>{e.stopPropagation();setOpen(v=>!v);}} style={{cursor:"pointer",color:C.faint,fontSize:"0.65rem",lineHeight:1,userSelect:"none",marginLeft:2}}>ⓘ</span>
      {open && <>
        <div onClick={()=>setOpen(false)} style={{position:"fixed",inset:0,zIndex:99}} />
        <div style={{position:"absolute",bottom:"calc(100% + 8px)",left:"50%",transform:"translateX(-50%)",zIndex:100,background:C.bg,border:`1px solid ${C.border}`,borderRadius:4,padding:"10px 14px",minWidth:180,boxShadow:"0 4px 20px rgba(0,0,0,0.08)"}}>
          <div style={{fontFamily:F.mono,fontSize:"0.48rem",letterSpacing:"0.15em",color:C.faint,marginBottom:"6px",textTransform:"uppercase"}}>By activity type</div>
          {counts ? counts.map(({type,count})=>(
            <div key={type} style={{display:"flex",justifyContent:"space-between",gap:"2rem",fontFamily:F.mono,fontSize:"0.6rem",padding:"2px 0",borderBottom:`1px solid ${C.border}`}}>
              <span style={{color:C.muted}}>{typeLabel[type]||type}</span>
              <span style={{fontWeight:600,color:C.ink}}>{count.toLocaleString()}</span>
            </div>
          )) : <div style={{fontFamily:F.mono,fontSize:"0.6rem",color:C.faint}}>loading...</div>}
        </div>
      </>}
    </div>
  );
}

/* ─── MAIN APP ─── */
/* ─── v2 STRUCTURE: story-first sections ─── */
const S = {
  en: {
    nav: ["THE ROAD", "THIS WEEK", "SEASONS", "THE ENGINE", "THE NUMBERS", "YEAR BY YEAR", "RECORDS", "THE CLOCK", "THE GARAGE", "THE WORLD"],
    kicker: "BRUNO SILVA · TRIATHLETE · RIO DE JANEIRO",
    dayOn: n => <>Day {n}<br />on the path.</>,
    intro: "Shugyō: giving yourself to a demanding process, day after day, until the repetition itself becomes the path. This is the log of mine.",
    streak: "day streak", finishes: "finish lines", countries: "countries", sessions: "sessions",
    roadKicker: "THE ROAD", roadTitle: "Zero to Ironman.",
    d1Kicker: "DAY ONE", d1Title: "The first run, and the latest.",
    d1Text: "In November 2021 I signed up for 70.3 Cascais with no running shoes, no bike, and no swimming since 2009. Nine months to get ready. On January 18, 2022 I went out for my first run. I was miserable from start to finish and had no idea how I would ever finish a 70.3.",
    d1Then: "DAY 1", d1Now: "TODAY", d1Dist: "distance", d1Pace: "pace", d1Hr: "avg heart rate",
    d1Delta: (p, h, x) => `${p} faster per ${x}, with the heart ${h} beats lower.`,
    road: [
      { when: "2022", title: "First run", text: "January 18, 2022" },
      { when: "2022", title: "First 70.3", text: "Cascais, 4:48:04. 270 days trained." },
      { when: "2023", title: "Run PR", text: "1:25:14 half marathon off the bike in Cascais." },
      { when: "2025", title: "World Championship", text: "70.3 Worlds, Marbella." },
      { when: "APR 2026", title: "4:18:09", text: "70.3 best, Brasília.", hi: true },
      { when: "MAY 2026", title: "Ironman", text: "IM Brasil, 9:13:05.", hi: true },
    ],
    weekKicker: "THIS WEEK", weekTitle: "The practice, in progress.",
    weekSub: "Seven days at a time. Pick a session to see it lap by lap.",
    rest: "rest", restFor: "rest", profileNote: "bar width = time · height = effort · colour = heart rate", colDist: "DISTANCE", colTime: "TIME", colPace: "PACE", colPace100: "PACE /100M", colPower: "POWER", colSpeed: "SPEED", colElev: "ELEV. GAIN", colHr: "HEART RATE  min · avg · max", noLaps: "No lap data for this session.", earlier: "earlier", later: "later", logTitle: "From the training log.",
    avgHr: "avg HR", maxHr: "max HR", power: "avg power", np: "NP", pace: "pace", speed: "speed", elev: "climb",
    seasonsKicker: "SEASONS", seasonsTitle: "Race days, year by year.",
    best: "best", transitions: "transitions", legBest: "= best 70.3 split", best70: "70.3 BEST", noStart: "did not start", splitHint: "hover or tap a race for its splits", yearCount: (n, f) => `${n} start${n === 1 ? "" : "s"} · ${f} finish${f === 1 ? "" : "es"}`,
    numbersKicker: "THE NUMBERS", numbersTitle: "What it adds up to.",
    funEarthU: "laps of the Earth", funEarth: d => `${d} km swum, ridden and run.`,
    funEverestU: "Everests", funEverest: m => `${m} m climbed on the bike and on foot.`,
    funDaysU: "days in motion", funDays: h => `${h} hours of swimming, riding and running, back to back.`,
    funEarlyU: "alarms before 6 AM", funEarly: "Sessions that started before six in the morning.",
    funBeatsU: "million heartbeats", funBeats: "Counted only while training.",
    funIronU: "Ironmans' worth", funIron: (a, b, c) => `Enough for ${a} Ironman swims, ${b} rides and ${c} marathons. The run runs out first.`,
    funSince: "Every swim, ride and run on Strava. Updates with every upload.",
    ledgerTitle: "YEAR BY YEAR", ledgerHead: "Every year, side by side.", lgDistance: "Distance", lgMoving: "Moving time", lgElapsed: "Elapsed time", lgSessions: "Sessions", lgIndoor: "of which indoors", lgPerWeek: "Per week", lgLongest: "Longest", lgElev: "Elevation gain", lgCal: "Calories", ytd: "ytd",
    ledgerNote: "▲▼ = change on the year before, per week, so the current year compares fairly. Coloured = best year.",
    monthTitle: "MONTH BY MONTH", ofMonth: "of the month", monthNote: y => `Bars = hours this year · dashed outline = ${y} · % = share of the month spent training. Hover or tap a month.`,
    benchTitle: "BENCHMARKS", since: y => `since ${y}`,
    bench: { ftp: ["FTP", "functional threshold power"], wkg: ["Watts per kilo", "FTP ÷ body weight"], t2000: ["T2000", "2,000 m swim test"], t12: ["T12'", "12-minute run test, pace"] },
    avgHr: "avg HR", vsPrev: "vs previous test", tests: "tests", effBike: "BIKE · WATTS PER HEARTBEAT", effBikeU: "W / bpm", effRun: "RUN · METRES PER HEARTBEAT", effRunU: "m / beat",
    recTitle: "PERSONAL RECORDS", recHead: "The fastest I have ever been.", recRun: "RUN · BEST EFFORTS", recBike: "BIKE · BEST EFFORTS", recBig: "BIGGEST DAYS", recNote: "From Strava best efforts. New records appear on their own after each upload.",
    bigRide: "longest ride", bigClimb: "most climbing in a ride", bigRun: "longest run", bigSwim: "longest swim", bigSwimT: "longest time in the water",
    recLbl: { "400m": "400 m", "1K": "1 km", "1 mile": "1 mile", "5K": "5 km", "10K": "10 km", "Half-Marathon": "Half marathon", "30K": "30 km", "40K": "40 km", "90K": "90 km", "100K": "100 km", "180K": "180 km" },
    clockTitle: "THE TRAINING CLOCK", clockHead: "When the work gets done.", all: "ALL", sessions: "sessions", clockSum: (h, d) => `Most sessions start at ${h}. ${d} is the busiest day.`, clockNote: "Start time of every swim, ride and run on Strava. Hover or tap a bar.", clockByHr: "SESSIONS BY START TIME", clockByDow: "HOURS BY WEEKDAY", clockEarly: p => `${p}% of all sessions start before 7 AM.`,
    dowLong: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], dowS: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
    garageTitle: "THE GARAGE", garageHead: "What carried me here.", bikes: "BIKES", shoes: "SHOES", retired: "retired", inUse: "in use", inUseH: "IN USE", retiredH: "RETIRED", garageNote: "Total distance per bike and pair of shoes, as logged on Strava.",
    effNote: { bike_wpb: (y, a, b) => `More power for the same heartbeat. Average ride HR went from ${a} to ${b} bpm since ${y}.`, run_mpb: (y, a, b) => `Further for every beat. Average run HR went from ${a} to ${b} bpm since ${y}.` },
    effMethod: "Efficiency = time-weighted average power (or speed) ÷ heart rate, rides over 45 min and runs over 30 min with HR. Years with 20+ sessions.",
    engineKicker: "THE ENGINE", engineTitle: "What the hours built.",
    ftpSince: (p, d) => `+${p}% since ${d}`, hoursLabel: "HOURS PER YEAR · SWIM / BIKE / RUN",
    swim: "swim", bike: "bike", run: "run",
    days: ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"],
    sport: { Swim: "Swim", Ride: "Ride", VirtualRide: "Indoor bike", Run: "Run", Workout: "Workout", WeightTraining: "Strength", Walk: "Walk" },
  },
  pt: {
    nav: ["A ESTRADA", "ESTA SEMANA", "TEMPORADAS", "O MOTOR", "OS NÚMEROS", "ANO A ANO", "RECORDES", "O RELÓGIO", "A GARAGEM", "O MUNDO"],
    kicker: "BRUNO SILVA · TRIATLETA · RIO DE JANEIRO",
    dayOn: n => <>Dia {n}<br />no caminho.</>,
    intro: "Shugyō: entregar-se a um processo exigente, dia após dia, até que a própria repetição se torne o caminho. Este é o registro do meu.",
    streak: "dias seguidos", finishes: "linhas de chegada", countries: "países", sessions: "sessões",
    roadKicker: "A ESTRADA", roadTitle: "Do zero ao Ironman.",
    d1Kicker: "DIA 1", d1Title: "A primeira corrida, e a mais recente.",
    d1Text: "Em novembro de 2021 me inscrevi no 70.3 de Cascais sem ter tênis de corrida, sem bike e sem nadar desde 2009. Nove meses para me preparar. No dia 18 de janeiro de 2022 saí para a primeira corrida. Foi miserável do início ao fim, e eu não fazia ideia de como um dia completaria um 70.3.",
    d1Then: "DIA 1", d1Now: "HOJE", d1Dist: "distância", d1Pace: "pace", d1Hr: "FC média",
    d1Delta: (p, h, x) => `${p} mais rápido por ${x}, com o coração ${h} batimentos mais baixo.`,
    road: [
      { when: "2022", title: "Primeira corrida", text: "18 de Janeiro, 2022" },
      { when: "2022", title: "Primeiro 70.3", text: "Cascais, 4:48:04. 270 dias de treino." },
      { when: "2023", title: "PR na corrida", text: "Meia maratona em 1:25:14 após o pedal, em Cascais." },
      { when: "2025", title: "Mundial", text: "Mundial 70.3, Marbella." },
      { when: "ABR 2026", title: "4:18:09", text: "Melhor 70.3, Brasília.", hi: true },
      { when: "MAI 2026", title: "Ironman", text: "IM Brasil, 9:13:05.", hi: true },
    ],
    weekKicker: "ESTA SEMANA", weekTitle: "A prática, em andamento.",
    weekSub: "Sete dias por vez. Escolha um treino para vê-lo volta a volta.",
    rest: "descanso", restFor: "descanso", profileNote: "largura = tempo · altura = esforço · cor = frequência cardíaca", colDist: "DISTÂNCIA", colTime: "TEMPO", colPace: "PACE", colPace100: "PACE /100M", colPower: "POTÊNCIA", colSpeed: "VELOCIDADE", colElev: "GANHO ELEV.", colHr: "FREQ. CARDÍACA  mín · méd · máx", noLaps: "Sem dados de voltas para este treino.", earlier: "anterior", later: "seguinte", logTitle: "Do diário de treino.",
    avgHr: "FC média", maxHr: "FC máx", power: "potência média", np: "NP", pace: "pace", speed: "velocidade", elev: "subida",
    seasonsKicker: "TEMPORADAS", seasonsTitle: "Dias de prova, ano a ano.",
    best: "melhor", transitions: "transições", legBest: "= melhor parcial em 70.3", best70: "MELHOR 70.3", noStart: "não largou", splitHint: "passe o mouse ou toque numa prova para ver as parciais", yearCount: (n, f) => `${n} largada${n === 1 ? "" : "s"} · ${f} chegada${f === 1 ? "" : "s"}`,
    numbersKicker: "OS NÚMEROS", numbersTitle: "No que tudo isso dá.",
    funEarthU: "voltas na Terra", funEarth: d => `${d} km nadados, pedalados e corridos.`,
    funEverestU: "Everests", funEverest: m => `${m} m de subida na bike e a pé.`,
    funDaysU: "dias em movimento", funDays: h => `${h} horas nadando, pedalando e correndo, sem parar.`,
    funEarlyU: "despertadores antes das 6h", funEarly: "Treinos que começaram antes das seis da manhã.",
    funBeatsU: "milhões de batimentos", funBeats: "Contados só durante os treinos.",
    funIronU: "Ironmans", funIron: (a, b, c) => `Dá para ${a} natações de Ironman, ${b} pedais e ${c} maratonas. A corrida acaba primeiro.`,
    funSince: "Toda natação, pedal e corrida no Strava. Atualiza a cada upload.",
    ledgerTitle: "ANO A ANO", ledgerHead: "Cada ano, lado a lado.", lgDistance: "Distância", lgMoving: "Tempo em movimento", lgElapsed: "Tempo total", lgSessions: "Treinos", lgIndoor: "dos quais indoor", lgPerWeek: "Por semana", lgLongest: "Mais longo", lgElev: "Ganho de elevação", lgCal: "Calorias", ytd: "até hoje",
    ledgerNote: "▲▼ = variação sobre o ano anterior, por semana, para o ano atual comparar de forma justa. Em cor = melhor ano.",
    monthTitle: "MÊS A MÊS", ofMonth: "do mês", monthNote: y => `Barras = horas neste ano · contorno tracejado = ${y} · % = parte do mês treinando. Passe o mouse ou toque num mês.`,
    benchTitle: "TESTES", since: y => `desde ${y}`,
    bench: { ftp: ["FTP", "potência de limiar funcional"], wkg: ["Watts por quilo", "FTP ÷ peso"], t2000: ["T2000", "teste de 2.000 m na natação"], t12: ["T12'", "teste de 12 minutos na corrida, pace"] },
    avgHr: "FC média", vsPrev: "vs teste anterior", tests: "testes", effBike: "BIKE · WATTS POR BATIMENTO", effBikeU: "W / bpm", effRun: "CORRIDA · METROS POR BATIMENTO", effRunU: "m / bat.",
    recTitle: "RECORDES PESSOAIS", recHead: "O mais rápido que já fui.", recRun: "CORRIDA · MELHORES MARCAS", recBike: "BIKE · MELHORES MARCAS", recBig: "MAIORES DIAS", recNote: "Das melhores marcas do Strava. Recordes novos aparecem sozinhos a cada treino enviado.",
    bigRide: "pedal mais longo", bigClimb: "maior subida num pedal", bigRun: "corrida mais longa", bigSwim: "natação mais longa", bigSwimT: "mais tempo na água",
    recLbl: { "400m": "400 m", "1K": "1 km", "1 mile": "1 milha", "5K": "5 km", "10K": "10 km", "Half-Marathon": "Meia maratona", "30K": "30 km", "40K": "40 km", "90K": "90 km", "100K": "100 km", "180K": "180 km" },
    clockTitle: "O RELÓGIO DO TREINO", clockHead: "Quando o treino acontece.", all: "TUDO", sessions: "treinos", clockSum: (h, d) => `A maioria dos treinos começa às ${h}. ${d} é o dia mais cheio.`, clockNote: "Horário de início de cada natação, pedal e corrida no Strava. Passe o mouse ou toque numa barra.", clockByHr: "TREINOS POR HORÁRIO DE INÍCIO", clockByDow: "HORAS POR DIA DA SEMANA", clockEarly: p => `${p}% de todos os treinos começam antes das 7h.`,
    dowLong: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"], dowS: ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"],
    garageTitle: "A GARAGEM", garageHead: "O que me trouxe até aqui.", bikes: "BIKES", shoes: "TÊNIS", retired: "aposentado", inUse: "em uso", inUseH: "EM USO", retiredH: "APOSENTADOS", garageNote: "Distância total de cada bike e par de tênis, como registrado no Strava.",
    effNote: { bike_wpb: (y, a, b) => `Mais potência para o mesmo batimento. FC média nos pedais foi de ${a} para ${b} bpm desde ${y}.`, run_mpb: (y, a, b) => `Mais longe a cada batimento. FC média nas corridas foi de ${a} para ${b} bpm desde ${y}.` },
    effMethod: "Eficiência = potência (ou velocidade) média ponderada pelo tempo ÷ FC, pedais acima de 45 min e corridas acima de 30 min com FC. Anos com 20+ treinos.",
    engineKicker: "O MOTOR", engineTitle: "O que as horas construíram.",
    ftpSince: (p, d) => `+${p}% desde ${d}`, hoursLabel: "HORAS POR ANO · NATAÇÃO / BIKE / CORRIDA",
    swim: "natação", bike: "bike", run: "corrida",
    days: ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"],
    sport: { Swim: "Natação", Ride: "Pedal", VirtualRide: "Rolo", Run: "Corrida", Workout: "Treino", WeightTraining: "Força", Walk: "Caminhada" },
  },
};

const Kicker = ({ children, color = C.green }) => (
  <div style={{ fontFamily: F.mono, fontSize: "0.62rem", letterSpacing: "0.2em", color }}>{children}</div>
);
const BigTitle = ({ children, mb = "2.5rem" }) => (
  <h2 style={{ fontFamily: F.heading, fontSize: "clamp(1.8rem,4vw,2.75rem)", fontWeight: 700, lineHeight: 1.15, margin: `0.4rem 0 ${mb}` }}>{children}</h2>
);
const Band = ({ id, bg, color, children, pad = "5rem" }) => (
  <section id={id} style={{ scrollMarginTop: 50, background: bg, color }}>
    <div className="m-band" style={{ maxWidth: 980, margin: "0 auto", padding: `${pad} 2rem` }}>{children}</div>
  </section>
);

const fmtDur = s => { const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60); return h ? `${h}h${String(m).padStart(2, "0")}` : `${m} min`; };
const fmtPace = (secPer, unit) => { const m = Math.floor(secPer / 60), x = Math.round(secPer % 60); return `${m}'${String(x).padStart(2, "0")}"${unit}`; };
const isSwim = t => t === "Swim";
const isBike = t => t === "Ride" || t === "VirtualRide";
const isRun = t => t === "Run";

function SplitHero({ lang, path, finishes, countries, sessions, goto }) {
  const s = S[lang];
  const stats = [
    { v: path?.streak, l: s.streak },
    { v: finishes, l: s.finishes },
    countries ? { v: countries, l: s.countries } : { v: sessions, l: s.sessions },
  ];
  return (
    <section className="m-split-hero" style={{ display: "flex", flexWrap: "wrap", minHeight: 560, borderBottom: `1px solid ${C.border}` }}>
      <div className="m-hero-col" style={{ flex: "0 0 280px", background: C.ink, color: C.bg, padding: "2.5rem 2rem", display: "flex", flexDirection: "column", justifyContent: "center", gap: "2rem" }}>
        <div aria-label="Shugyō" className="m-hero-kanji" style={{ fontFamily: F.heading, fontWeight: 800, fontSize: "7.5rem", lineHeight: 1, writingMode: "vertical-rl", whiteSpace: "nowrap", alignSelf: "center", flex: "0 0 auto", height: "2.05em" }}>修行</div>
      </div>
      <div style={{ flex: "1 1 520px", padding: "4rem 3.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
       <div style={{ width: "100%", maxWidth: 760, display: "flex", flexDirection: "column", gap: "1.6rem" }}>
        <Kicker>{s.kicker}</Kicker>
        <h1 style={{ fontFamily: F.heading, fontSize: "clamp(3rem,8vw,6rem)", fontWeight: 800, lineHeight: 0.95, margin: 0 }}>
          {s.dayOn(path ? path.days.toLocaleString("en-US") : "…")}
        </h1>
        <p style={{ margin: 0, maxWidth: 540, fontSize: "1.05rem", lineHeight: 1.6, color: C.dim }}>{s.intro}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "2.5rem", fontFamily: F.mono }}>
          {stats.map(x => (
            <div key={x.l}><div style={{ fontSize: "2rem" }}>{x.v == null ? "—" : x.v.toLocaleString("en-US")}</div><div style={{ fontSize: "0.7rem", color: C.muted }}>{x.l}</div></div>
          ))}
        </div>
       </div>
      </div>
    </section>
  );
}

const DAY_ONE_ID = 6545032601;
const D1_COLS = "id,start_date_local,distance,moving_time,average_heartrate,max_heartrate,map_summary_polyline";
function VisitPill({ lang }) {
  const [c, setC] = useState(null);
  useEffect(() => {
    let id = null;
    try { id = localStorage.getItem("bs_vid"); if (!id) { id = crypto.randomUUID(); localStorage.setItem("bs_vid", id); } } catch { id = null; }
    let fresh = true;
    const ping = () => {
      if (document.hidden && !fresh) return;
      rpc("site_ping", { v: id, new_visit: fresh }).then(r => { if (r && typeof r.visits === "number") setC(r); }).catch(() => {});
      fresh = false;
    };
    ping();
    const t = setInterval(ping, 45000);
    const vis = () => { if (!document.hidden) ping(); };
    document.addEventListener("visibilitychange", vis);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", vis); };
  }, []);
  if (!c) return null;
  const loc = lang === "pt" ? "pt-BR" : "en-US";
  const online = Math.max(1, c.online);
  return (
    <span className="m-visits" title={lang === "pt" ? `${c.visitors.toLocaleString(loc)} visitantes únicos` : `${c.visitors.toLocaleString(loc)} unique visitors`} style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontFamily: F.mono, fontSize: "0.55rem", letterSpacing: "0.08em", color: C.muted, whiteSpace: "nowrap" }}>
      <span className="m-live-dot" style={{ width: 7, height: 7, borderRadius: "50%", background: C.run, display: "inline-block" }} />
      <span>{online} online</span>
      <span className="m-visits-total">· {c.visits.toLocaleString(loc)} {lang === "pt" ? "visitas" : "visits"}</span>
    </span>
  );
}

function RouteTrace({ poly, color, h = 150 }) {
  const pts = decodePoly(poly);
  if (pts.length < 2) return <div style={{ height: h }} />;
  const k = Math.cos(pts[0][1] * Math.PI / 180);
  const xs = pts.map(p => p[0] * k), ys = pts.map(p => -p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const span = Math.max(x1 - x0, y1 - y0) || 1, pad = span * 0.06;
  const d = xs.map((x, i) => `${i ? "L" : "M"}${(x - x0).toFixed(6)} ${(ys[i] - y0).toFixed(6)}`).join(" ");
  return (
    <svg viewBox={`${-pad} ${-pad} ${x1 - x0 + 2 * pad} ${y1 - y0 + 2 * pad}`} preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: h, display: "block" }}>
      <path d={d} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
function DayOne({ lang, unitSystem }) {
  const s = S[lang];
  const [runs, setRuns] = useState(null);
  useEffect(() => {
    Promise.all([
      q(`activities?select=${D1_COLS}&id=eq.${DAY_ONE_ID}`),
      q(`activities?select=${D1_COLS}&sport_type=eq.Run&trainer=eq.false&distance=gte.5000&average_heartrate=gt.0&map_summary_polyline=neq.&order=start_date_local.desc&limit=1`),
    ]).then(([a, b]) => { if (Array.isArray(a) && a[0] && Array.isArray(b) && b[0]) setRuns([a[0], b[0]]); }).catch(() => {});
  }, []);
  if (!runs) return null;
  const imp = unitSystem === "imperial", per = imp ? 1609.344 : 1000, unit = imp ? "mi" : "km";
  const pace = r => r.moving_time / (r.distance / per);
  const date = r => new Date(r.start_date_local.slice(0, 10) + "T12:00:00").toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", { day: "numeric", month: "short", year: "numeric" }).toUpperCase().replace(/\./g, "");
  const dist = r => (r.distance / per).toLocaleString(lang === "pt" ? "pt-BR" : "en-US", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  const [a, b] = runs;
  const dp = pace(a) - pace(b), dh = Math.round(a.average_heartrate) - Math.round(b.average_heartrate);
  const col = (r, label, color) => (
    <div style={{ flex: "1 1 260px", minWidth: 0 }}>
      <div style={{ fontFamily: F.mono, fontSize: "0.68rem", letterSpacing: "0.14em", color }}>{label} · {date(r)}</div>
      <div style={{ margin: "1rem 0" }}><RouteTrace poly={r.map_summary_polyline} color={color} /></div>
      <div style={{ display: "flex", gap: "1.75rem", flexWrap: "wrap" }}>
        {[[dist(r), unit, s.d1Dist], [fmtPace(pace(r), ""), "/" + unit, s.d1Pace], [Math.round(r.average_heartrate), "bpm", s.d1Hr]].map(([v, u, l]) => (
          <div key={l}>
            <div style={{ fontFamily: F.heading, fontSize: "1.7rem", fontWeight: 700, lineHeight: 1, color }}>{v}<span style={{ fontSize: "0.8rem", marginLeft: 3, fontFamily: F.mono, fontWeight: 400 }}>{u}</span></div>
            <div style={{ fontFamily: F.mono, fontSize: "0.66rem", color: C.muted, marginTop: "0.4rem" }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div style={{ marginTop: "4.5rem", paddingTop: "3rem", borderTop: `1px solid ${C.border}` }}>
      <Kicker>{s.d1Kicker}</Kicker>
      <h3 style={{ fontFamily: F.heading, fontSize: "clamp(1.5rem,3vw,2.1rem)", fontWeight: 700, margin: "0 0 1rem" }}>{s.d1Title}</h3>
      <p style={{ maxWidth: 640, margin: "0 0 2.5rem", fontSize: "0.95rem", lineHeight: 1.8, color: C.dim }}>{s.d1Text}</p>
      <div className="m-d1" style={{ display: "flex", gap: "3.5rem", flexWrap: "wrap" }}>
        {col(a, s.d1Then, C.muted)}
        {col(b, s.d1Now, C.run)}
      </div>
      {dp > 0 && dh > 0 && <p style={{ margin: "2rem 0 0", fontFamily: F.heading, fontSize: "1.05rem" }}>{s.d1Delta(dp < 59.5 ? `${Math.round(dp)}"` : fmtPace(dp, ""), dh, unit)}</p>}
    </div>
  );
}

function RoadSection({ lang, unitSystem }) {
  const s = S[lang];
  return (
    <Band id="road">
      <Kicker>{s.roadKicker}</Kicker>
      <BigTitle mb="1.25rem">{s.roadTitle}</BigTitle>
      <p style={{ maxWidth: 640, margin: "0 0 3rem", fontSize: "0.95rem", lineHeight: 1.8, color: C.dim }}>{T[lang].foreword[0]}</p>
      <div className="m-road" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(6, minmax(0,1fr))", gap: "1.25rem" }}>
        <div className="m-road-line" style={{ position: "absolute", left: 10, right: "calc((100% - 6.25rem) / 6 - 10px)", top: 9, height: 2, background: C.ink }} />
        {s.road.map(m => (
          <div key={m.when} style={{ position: "relative" }}>
            <div style={{ width: 20, height: 20, borderRadius: "50%", boxSizing: "border-box", background: m.hi ? C.green : C.bg, border: `2px solid ${m.hi ? C.green : C.ink}` }} />
            <div style={{ fontFamily: F.mono, fontSize: "0.72rem", marginTop: "1rem" }}>{m.when}</div>
            <div style={{ fontFamily: F.heading, fontSize: "1.15rem", fontWeight: 700, marginTop: "0.25rem" }}>{m.title}</div>
            <div style={{ fontSize: "0.78rem", color: C.muted, marginTop: "0.35rem", lineHeight: 1.5 }}>{m.text}</div>
          </div>
        ))}
      </div>
      <DayOne lang={lang} unitSystem={unitSystem} />
      <p style={{ margin: "3rem 0 0", fontFamily: F.heading, fontSize: "1.1rem", color: C.green }}>{T[lang].foreword[3]}</p>
    </Band>
  );
}

function sessionLines(a, s, unitSystem) {
  const imp = unitSystem === "imperial";
  const km = a.distance / 1000;
  const dist = isSwim(a.sport_type) ? `${Math.round(a.distance).toLocaleString("en-US")} m`
    : imp ? `${(km * 0.621371).toFixed(1)} mi` : `${km.toFixed(1)} km`;
  const out = [];
  if (a.distance > 0) out.push([dist, fmtDur(a.moving_time)]); else out.push([fmtDur(a.moving_time), ""]);
  if (a.distance > 0 && isSwim(a.sport_type)) out.push([s.pace, fmtPace(a.moving_time / (a.distance / 100), "/100m")]);
  if (a.distance > 0 && isRun(a.sport_type)) out.push([s.pace, imp ? fmtPace(a.moving_time / (km * 0.621371), "/mi") : fmtPace(a.moving_time / km, "/km")]);
  if (a.distance > 0 && isBike(a.sport_type)) out.push([s.speed, imp ? `${(a.average_speed * 2.23694).toFixed(1)} mph` : `${(a.average_speed * 3.6).toFixed(1)} km/h`]);
  if (a.average_watts) out.push([s.power, `${Math.round(a.average_watts)} W${a.weighted_average_watts ? ` · ${s.np} ${Math.round(a.weighted_average_watts)} W` : ""}`]);
  if (a.average_heartrate) out.push([s.avgHr, `${Math.round(a.average_heartrate)} bpm`]);
  if (a.max_heartrate) out.push([s.maxHr, `${Math.round(a.max_heartrate)} bpm`]);
  if (a.total_elevation_gain > 30 && !isSwim(a.sport_type)) out.push([s.elev, imp ? `${Math.round(a.total_elevation_gain * 3.28084)} ft` : `${Math.round(a.total_elevation_gain)} m`]);
  return out;
}

const mmss = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? `${h}h${String(m).padStart(2, "0")}'${String(x).padStart(2, "0")}"` : `${m}'${String(x).padStart(2, "0")}"`; };
// Visual lap-by-lap view for the training log
function LapView({ a, laps, unitSystem, s }) {
  const [hov, setHov] = useState(null);
  const imp = unitSystem === "imperial";
  // drop only accidental lap-button taps (a few seconds, almost no distance); short real reps like a 25 m in 14" stay
  const work = laps.filter(l => l.is_rest || !(l.moving_time < 15 && (l.distance || 0) < 10));
  const active = work.filter(l => !l.is_rest);
  if (!active.length) return null;
  const swim = isSwim(a.sport_type), bike = isBike(a.sport_type);
  const hrs = active.filter(l => l.min_hr && l.max_hr);
  const hrLo = hrs.length ? Math.min(...hrs.map(l => l.min_hr)) : 0, hrHi = hrs.length ? Math.max(...hrs.map(l => l.max_hr)) : 1;
  const intensity = l => bike ? (l.avg_watts || 0) : (l.distance && l.moving_time ? l.distance / l.moving_time : 0);
  const iMax = Math.max(...active.map(intensity), 1), iMin = Math.min(...active.map(intensity));
  const total = work.reduce((t, l) => t + l.moving_time, 0);
  const avgHrs = hrs.map(l => l.avg_hr);
  const hMin = avgHrs.length ? Math.min(...avgHrs) : 0, hMax = avgHrs.length ? Math.max(...avgHrs) : 1;
  const rgb = swim ? "46,125,166" : bike ? "179,38,30" : "92,122,69"; // swim blue, ride red, run green
  const accent = `rgb(${rgb})`;
  const heat = h => { const t = hMax > hMin ? (h - hMin) / (hMax - hMin) : 0.5; return `rgba(${rgb},${(0.15 + 0.85 * t).toFixed(2)})`; };
  const what = l => swim ? `${Math.round(l.distance)} m` : bike ? (l.moving_time % 60 === 0 ? `${l.moving_time / 60}'` : mmss(l.moving_time)) : (imp ? `${(l.distance / 1609.34).toFixed(2)} mi` : `${(l.distance / 1000).toFixed(2)} km`);
  const effort = l => swim ? (l.distance ? `${mmss(l.moving_time / (l.distance / 100))}/100m` : "") : bike ? (l.avg_watts ? `${Math.round(l.avg_watts)} W` : "") : (l.distance ? (imp ? `${mmss(l.moving_time / (l.distance / 1609.34))}/mi` : `${mmss(l.moving_time / (l.distance / 1000))}/km`) : "");
  const cadUnit = bike ? "rpm" : "spm";
  const tip = l => (l.is_rest ? [s.restFor, mmss(l.moving_time)] : [bike ? null : what(l), mmss(l.moving_time), effort(l), l.avg_hr ? `${Math.round(l.avg_hr)} bpm` : null]).filter(Boolean).join(" · ");
  const head = { fontFamily: F.mono, fontSize: "0.55rem", letterSpacing: "0.12em", color: C.faint, fontWeight: 400, textAlign: "left", padding: "0 0.75rem 0.6rem 0" };
  const cell = { fontFamily: F.mono, fontSize: "0.74rem", padding: "0.55rem 0.75rem 0.55rem 0", borderTop: `1px solid ${C.border}`, whiteSpace: "nowrap" };
  let n = 0;
  return (
    <div>
      {/* lap profile: width = time, height = effort, colour = heart rate */}
      <div onMouseLeave={() => setHov(null)} style={{ position: "relative", display: "flex", alignItems: "flex-end", gap: 2, height: 72, marginBottom: "0.4rem" }}>
        {work.map(l => (
          <div key={l.lap_index}
            onMouseEnter={e => { const r = e.currentTarget.parentNode.getBoundingClientRect(), b = e.currentTarget.getBoundingClientRect(); setHov({ id: l.lap_index, x: b.left - r.left + b.width / 2, w: r.width }); }}
            style={{ flex: `${l.moving_time} 0 0`, minWidth: 2, height: l.is_rest ? 4 : `${22 + 78 * ((intensity(l) - iMin) / ((iMax - iMin) || 1))}%`, background: l.is_rest ? C.border : (l.avg_hr ? heat(l.avg_hr) : C.ink), outline: hov?.id === l.lap_index ? `1.5px solid ${C.ink}` : "none", cursor: "default" }} />
        ))}
        {hov && (() => { const l = work.find(x => x.lap_index === hov.id); if (!l) return null; const left = Math.min(Math.max(hov.x, 90), hov.w - 90);
          return <div style={{ position: "absolute", bottom: "100%", left, transform: "translate(-50%, -8px)", background: C.ink, color: C.bg, fontFamily: F.mono, fontSize: "0.65rem", padding: "0.35rem 0.6rem", whiteSpace: "nowrap", pointerEvents: "none", zIndex: 5 }}>{tip(l)}</div>; })()}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: F.mono, fontSize: "0.55rem", color: C.faint, marginBottom: "1.6rem" }}>
        <span>0'</span><span>{s.profileNote}</span><span>{mmss(total)}</span>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>
            <th style={head}>#</th><th style={head}>{swim ? s.colDist : bike ? s.colTime : s.colDist}</th>
            {!bike && <th style={head}>{s.colTime}</th>}
            <th style={head}>{swim ? s.colPace100 : bike ? s.colPower : s.colPace}</th>
            {bike && <th style={head}>{s.colSpeed}</th>}
            {!swim && <th style={head}>{s.colElev}</th>}
            <th style={{ ...head, width: swim ? "38%" : "32%" }}>{s.colHr}</th>
            <th style={{ ...head, textAlign: "right", paddingRight: 0 }}>{cadUnit}</th>
          </tr></thead>
          <tbody>
            {work.map(l => {
              if (l.is_rest) return (
                <tr key={l.lap_index}><td colSpan={8} style={{ ...cell, color: C.faint, fontSize: "0.62rem", padding: "0.3rem 0", fontStyle: "italic", fontFamily: F.body }}>{s.restFor} {mmss(l.moving_time)}</td></tr>
              );
              n += 1;
              const has = l.min_hr && l.max_hr && l.avg_hr;
              const pos = v => `${((v - hrLo) / ((hrHi - hrLo) || 1)) * 100}%`;
              return (
                <tr key={l.lap_index} style={{ background: hov?.id === l.lap_index ? C.surface : "transparent" }}>
                  <td style={{ ...cell, color: C.faint, width: 28 }}>{String(n).padStart(2, "0")}</td>
                  <td style={{ ...cell, fontWeight: 500 }}>{what(l)}</td>
                  {!bike && <td style={cell}>{mmss(l.moving_time)}</td>}
                  <td style={cell}>{effort(l)}</td>
                  {bike && <td style={cell}>{l.average_speed ? (imp ? `${(l.average_speed * 2.23694).toFixed(1)} mph` : `${(l.average_speed * 3.6).toFixed(1)} km/h`) : "—"}</td>}
                  {!swim && <td style={cell}>{l.elevation_gain != null ? (imp ? `${Math.round(l.elevation_gain * 3.28084)} ft` : `${Math.round(l.elevation_gain)} m`) : <span style={{ color: C.faint }}>—</span>}</td>}
                  <td style={{ ...cell, width: swim ? "38%" : "32%" }}>
                    {has ? (
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                        <span style={{ color: C.faint, fontSize: "0.62rem", width: 22, textAlign: "right" }}>{l.min_hr}</span>
                        <div style={{ position: "relative", flex: 1, height: 10 }}>
                          <div style={{ position: "absolute", top: 4.5, left: 0, right: 0, height: 1, background: C.border }} />
                          <div style={{ position: "absolute", top: 4, left: pos(l.min_hr), width: `calc(${pos(l.max_hr)} - ${pos(l.min_hr)})`, height: 2, background: C.muted }} />
                          <div style={{ position: "absolute", top: 1, left: `calc(${pos(l.avg_hr)} - 4px)`, width: 8, height: 8, borderRadius: "50%", background: accent }} />
                        </div>
                        <span style={{ color: C.faint, fontSize: "0.62rem", width: 22 }}>{l.max_hr}</span>
                        <span style={{ fontWeight: 500, width: 26, textAlign: "right" }}>{Math.round(l.avg_hr)}</span>
                      </div>
                    ) : <span style={{ color: C.faint }}>—</span>}
                  </td>
                  <td style={{ ...cell, textAlign: "right", paddingRight: 0 }}>{l.avg_cadence ? Math.round(l.avg_cadence) : <span style={{ color: C.faint }}>—</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function WeekSection({ lang, unitSystem }) {
  const s = S[lang];
  const [offset, setOffset] = useState(0); // weeks back from today
  const [acts, setActs] = useState(null);
  const [sel, setSel] = useState(null);
  const [laps, setLaps] = useState({});
  // 7 calendar days ending today (minus offset weeks), in Bruno's local time
  const days = useMemo(() => {
    const today = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
    today.setDate(today.getDate() - 7 * offset);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today); d.setDate(today.getDate() - 6 + i);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    });
  }, [offset]);
  useEffect(() => {
    setActs(null);
    const end = new Date(days[6] + "T12:00:00Z"); end.setUTCDate(end.getUTCDate() + 1);
    q(`activities?select=id,name,sport_type,start_date_local,distance,moving_time,average_speed,average_heartrate,max_heartrate,average_watts,weighted_average_watts,total_elevation_gain&start_date_local=gte.${days[0]}T00:00:00Z&start_date_local=lt.${end.toISOString().slice(0, 10)}T00:00:00Z&order=start_date_local.asc`)
      .then(d => {
        const list = safe(d);
        setActs(list);
        const ids = list.filter(a => isSwim(a.sport_type) || isBike(a.sport_type) || isRun(a.sport_type)).map(a => a.id);
        if (ids.length) q(`activity_laps?activity_id=in.(${ids.join(",")})&order=activity_id.asc,lap_index.asc`).then(d => {
          const g = {}; ids.forEach(id => { g[id] = []; }); safe(d).forEach(l => g[l.activity_id].push(l));
          setLaps(m => ({ ...m, ...g }));
        });
        const main = [...list].reverse().find(a => isSwim(a.sport_type) || isBike(a.sport_type) || isRun(a.sport_type)) || list[list.length - 1];
        setSel(main ? main.id : null);
      });
  }, [days]);
  useEffect(() => {
    if (!sel || laps[sel]) return;
    q(`activity_laps?activity_id=eq.${sel}&order=lap_index.asc`).then(d => setLaps(m => ({ ...m, [sel]: safe(d) })));
  }, [sel]);
  const byDay = d => (acts || []).filter(a => a.start_date_local.slice(0, 10) === d);
  const cur = (acts || []).find(a => a.id === sel);
  const label = a => s.sport[a.sport_type] || a.sport_type;
  const short = a => {
    const km = a.distance / 1000;
    if (!a.distance) return label(a);
    if (isSwim(a.sport_type)) return `${label(a)} ${km.toFixed(1)} km`;
    return `${label(a)} ${unitSystem === "imperial" ? (km * 0.621371).toFixed(0) + " mi" : (km < 10 ? km.toFixed(1) : km.toFixed(0)) + " km"}`;
  };
  const dayName = d => { const x = s.days[new Date(d + "T12:00:00").getDay()]; return x.charAt(0) + x.slice(1).toLowerCase(); };
  const curLaps = cur ? laps[cur.id] : null;
  const rangeTxt = `${Number(days[0].slice(8))}/${Number(days[0].slice(5, 7))} – ${Number(days[6].slice(8))}/${Number(days[6].slice(5, 7))}`;
  const navBtn = { background: "none", border: `1px solid ${C.border}`, padding: "0.3rem 0.7rem", cursor: "pointer", fontFamily: F.mono, fontSize: "0.65rem", color: C.ink };
  return (
    <Band id="week" bg={C.surface}>
      <Kicker>{s.weekKicker}</Kicker>
      <BigTitle mb="0.75rem">{offset === 0 ? s.weekTitle : s.logTitle}</BigTitle>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem", margin: "0 0 2rem" }}>
        <p style={{ margin: 0, fontSize: "0.9rem", color: C.muted }}>{s.weekSub}</p>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <button onClick={() => setOffset(o => o + 1)} style={navBtn}>← {s.earlier}</button>
          <span style={{ fontFamily: F.mono, fontSize: "0.65rem", color: C.muted, minWidth: 90, textAlign: "center" }}>{rangeTxt}</span>
          <button onClick={() => setOffset(o => Math.max(0, o - 1))} disabled={offset === 0} style={{ ...navBtn, opacity: offset === 0 ? 0.35 : 1, cursor: offset === 0 ? "default" : "pointer" }}>{s.later} →</button>
        </div>
      </div>
      <div className="m-week" style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0,1fr))", gap: "0.6rem" }}>
        {days.map(d => {
          const list = byDay(d);
          const dt = new Date(d + "T12:00:00");
          const on = list.some(a => a.id === sel);
          return (
            <div key={d} style={{ background: on ? C.ink : C.bg, color: on ? C.bg : C.ink, padding: "0.8rem", minHeight: 130, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <div style={{ fontFamily: F.mono, fontSize: "0.6rem", color: on ? "#BDB5A6" : C.muted }}>{s.days[dt.getDay()]} {dt.getDate()}</div>
              {acts && list.length === 0 && <div style={{ fontSize: "0.72rem", color: on ? "#BDB5A6" : C.faint, fontStyle: "italic" }}>{s.rest}</div>}
              {list.map(a => (
                <button key={a.id} onClick={() => setSel(a.id)} style={{ background: "none", border: "none", padding: 0, textAlign: "left", cursor: "pointer", color: "inherit", fontFamily: F.body }}>
                  <div style={{ fontWeight: 600, fontSize: "0.8rem", textDecoration: a.id === sel ? "underline" : "none", textDecorationColor: C.green, textUnderlineOffset: 3 }}>{short(a)}</div>
                  <div style={{ fontSize: "0.68rem", color: on ? "#BDB5A6" : C.muted, marginTop: 2 }}>{fmtDur(a.moving_time)}</div>
                </button>
              ))}
            </div>
          );
        })}
      </div>
      {cur && (
        <div style={{ marginTop: "1.25rem", background: C.bg, padding: "1.75rem 1.75rem 1.5rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1.25rem", marginBottom: "1.75rem" }}>
            <div>
              <div style={{ fontFamily: F.heading, fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.2 }}>
                {dayName(cur.start_date_local.slice(0, 10))} {Number(cur.start_date_local.slice(8, 10))} · {label(cur)}
              </div>
              <div style={{ fontSize: "0.8rem", color: C.muted, marginTop: "0.3rem" }}>{cur.name}</div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.75rem" }}>
              {sessionLines(cur, s, unitSystem).filter(([k]) => k !== s.elev).map(([k, v], i) => (
                <div key={k}>
                  <div style={{ fontFamily: F.mono, fontSize: "1.05rem" }}>{i === 0 ? k : v.replace(/ · NP.*/, "")}</div>
                  <div style={{ fontFamily: F.mono, fontSize: "0.55rem", letterSpacing: "0.1em", color: C.faint, marginTop: 2 }}>{i === 0 ? v : k.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </div>
          {curLaps && curLaps.some(l => !l.is_rest)
            ? <LapView key={cur.id} a={cur} laps={curLaps} unitSystem={unitSystem} s={s} />
            : <div style={{ fontFamily: F.mono, fontSize: "0.65rem", color: C.faint }}>{curLaps ? s.noLaps : "…"}</div>}
        </div>
      )}
    </Band>
  );
}

function SeasonsSection({ lang, races }) {
  const s = S[lang];
  const fmt = t => { if (t == null) return "—"; t = Math.round(t); const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), x = t % 60; return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${m}:${String(x).padStart(2, "0")}`; };
  const short = n => n.replace(/^(IM70\.3|Ironman 70\.3)\s+/i, "").replace(/^Challenge\s+/i, "");
  const kind = r => r.distance === "140.6" ? "140.6" : /challenge/i.test(r.name) ? "Challenge" : "70.3";
  const COL = { swim: C.swim, t: "#CFC6B5", bike: "#B3261E", run: C.run };
  const fin = r => r.status === "fin" && r.finish;
  // per-class scale so bar length compares races of the same distance
  const maxOf = d => Math.max(1, ...races.filter(r => r.distance === d).map(r => r.finish || ((r.swim || 0) + (r.t1 || 0) + (r.bike || 0) + (r.t2 || 0) + (r.run || 0))));
  const scale = { "70.3": maxOf("70.3"), "140.6": maxOf("140.6") };
  const halfs = races.filter(r => fin(r) && r.distance === "70.3");
  const bestBy = k => { const c = halfs.filter(r => r[k]); return c.length ? c.reduce((a, b) => (b[k] < a[k] ? b : a)).race_date : null; };
  const best = { finish: bestBy("finish"), swim: bestBy("swim"), bike: bestBy("bike"), run: bestBy("run") };
  const legs = r => {
    // race order: swim, T1, bike, T2, run. When only the finish is known, the leftover
    // time is T1+T2 combined; draw it half after the swim and half after the bike.
    const tKnown = r.t1 != null || r.t2 != null;
    const rest = !tKnown && fin(r) ? r.finish - (r.swim || 0) - (r.bike || 0) - (r.run || 0) : 0;
    const out = [
      { k: "swim", v: r.swim },
      { k: "t", n: "T1", v: tKnown ? r.t1 : rest > 0 ? rest / 2 : null, est: !tKnown },
      { k: "bike", v: r.bike },
      { k: "t", n: "T2", v: tKnown ? r.t2 : rest > 0 ? rest / 2 : null, est: !tKnown },
      { k: "run", v: r.run },
    ];
    return out.filter(l => l.v);
  };
  const years = [...new Set(races.map(r => r.race_date.slice(0, 4)))].sort().reverse();
  const mono = { fontFamily: F.mono };
  const [hov, setHov] = useState(null);
  return (
    <Band id="seasons">
      <Kicker>{s.seasonsKicker}</Kicker>
      <BigTitle mb="1rem">{s.seasonsTitle}</BigTitle>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem", ...mono, fontSize: "0.6rem", color: C.muted, marginBottom: "1.75rem" }}>
        {[["swim", s.swim], ["bike", s.bike], ["run", s.run], ["t", s.transitions]].map(([k, l]) => (
          <span key={k}><span style={{ display: "inline-block", width: 10, height: 10, background: COL[k], marginRight: 6, verticalAlign: -1 }} />{l}</span>
        ))}
        <span><span style={{ color: C.green, fontWeight: 600 }}>PR</span> {s.legBest}</span>
        <span style={{ color: C.faint }}>· {s.splitHint}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "1.6rem" }}>
        {years.map(y => {
          const list = races.filter(r => r.race_date.startsWith(y));
          const done = list.filter(fin).length;
          return (
            <div key={y} className="m-season" style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem 1.5rem", alignItems: "flex-start" }}>
              <div style={{ flex: "0 0 90px", paddingTop: 4 }}>
                <div style={{ fontFamily: F.heading, fontSize: "1.6rem", fontWeight: 800, lineHeight: 1 }}>{y}</div>
                <div style={{ ...mono, fontSize: "0.55rem", color: C.muted, marginTop: "0.35rem" }}>{s.yearCount(list.length, done)}</div>
              </div>
              <div style={{ flex: "1 1 600px", minWidth: 0, display: "flex", flexDirection: "column" }}>
                {list.map(r => {
                  const ok = fin(r);
                  const ls = legs(r);
                  const total = ls.reduce((t, l) => t + l.v, 0);
                  const pct = (total / scale[r.distance === "140.6" ? "140.6" : "70.3"]) * 100;
                  const mon = new Date(r.race_date + "T12:00:00").toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", { month: "short", day: "numeric" }).replace(".", "");
                  const isBest = r.race_date === best.finish;
                  const on = hov === r.race_date;
                  const tSum = ls.filter(l => l.k === "t").reduce((t, l) => t + l.v, 0);
                  return (
                    <div key={r.race_date} className="m-race-row"
                      onPointerEnter={e => { if (e.pointerType === "mouse") setHov(r.race_date); }}
                      onPointerLeave={e => { if (e.pointerType === "mouse") setHov(h => (h === r.race_date ? null : h)); }}
                      onPointerUp={e => { if (e.pointerType !== "mouse") setHov(h => (h === r.race_date ? null : r.race_date)); }}
                      style={{ display: "grid", gridTemplateColumns: "230px 1fr 150px", gap: "1rem", alignItems: "center", padding: "0.42rem 0.4rem", borderTop: `1px solid ${C.border}`, background: on ? C.surface : "transparent", cursor: ls.length ? "default" : "auto" }}>
                      <div style={{ minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: ok ? C.ink : C.muted }}>
                          {r.distance === "140.6" ? r.name : short(r.name)}{!r.official && <span title={T[lang].unofficialNote} style={{ color: C.faint }}> *</span>}
                        </span>
                        <span style={{ ...mono, fontSize: "0.55rem", color: C.muted, marginLeft: 8 }}>{mon} · {kind(r)}</span>
                      </div>
                      <div style={{ minWidth: 0, position: "relative" }}>
                        {ls.length ? (
                          <div style={{ display: "flex", width: `${Math.max(pct, 8)}%`, height: 10 }}>
                            {ls.map((l, i) => <div key={i} style={{ flex: `${l.v} 0 0`, background: COL[l.k], marginRight: i < ls.length - 1 ? 1 : 0 }} />)}
                            {r.status === "dnf" && <div style={{ flex: `${Math.max(scale["70.3"] * 0.08, 600)} 0 0`, border: `1px dashed ${C.faint}`, borderLeft: "none", boxSizing: "border-box" }} />}
                          </div>
                        ) : <div style={{ ...mono, fontSize: "0.58rem", color: C.faint }}>{s.noStart}</div>}
                        {on && ls.length > 0 && (
                          <div style={{ position: "absolute", left: 0, bottom: "calc(100% + 8px)", zIndex: 5, background: C.ink, color: C.bg, ...mono, fontSize: "0.62rem", padding: "0.45rem 0.65rem", whiteSpace: "nowrap", display: "flex", gap: "0.9rem", pointerEvents: "none", boxShadow: "0 4px 14px rgba(0,0,0,0.18)" }}>
                            {ls.map((l, i) => {
                              if (l.k === "t" && l.est) return l.n === "T1" ? <span key={i} style={{ opacity: 0.65 }}>T1+T2 {fmt(tSum)}</span> : null;
                              const lab = l.k === "t" ? l.n : l.k === "swim" ? "S" : l.k === "bike" ? "B" : "R";
                              const col = l.k === "swim" ? "#7FA7C9" : l.k === "bike" ? "#E0574D" : l.k === "run" ? "#9DBE84" : "#CFC6B5";
                              return (
                                <span key={i} style={l.k === "t" ? { opacity: 0.8 } : undefined}>
                                  <span style={{ color: col }}>{lab}</span> {fmt(l.v)}
                                  {l.k !== "t" && best[l.k] === r.race_date && <span style={{ color: "#E0574D", fontWeight: 600 }}> PR</span>}
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </div>
                      <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                        {isBest && <span style={{ ...mono, fontSize: "0.5rem", color: C.green, marginRight: 6 }}>{s.best70}</span>}
                        <span style={{ ...mono, fontSize: "0.85rem", color: isBest ? C.green : ok ? C.ink : C.muted, fontWeight: isBest ? 600 : 400 }}>{ok ? fmt(r.finish) : r.status.toUpperCase()}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        <div style={{ fontFamily: F.mono, fontSize: "0.55rem", color: C.faint }}>{T[lang].dnfNote}{races.some(r => !r.official) && <><br />* {T[lang].unofficialNote}</>}</div>
      </div>
    </Band>
  );
}

// Benchmarks from Bruno's own training sheet (yearly best test results)
const BENCH = [
  { k: "ftp", unit: "W", hi: true, v: { 2022: 272, 2023: 310, 2024: 328, 2025: 346 } },
  { k: "wkg", unit: "W/kg", hi: true, v: { 2023: 4.08, 2024: 4.32, 2025: 4.55 } },
  { k: "t2000", unit: "", hi: false, v: { 2024: 1630, 2025: 1586, 2026: 1570 } },
  { k: "t12", unit: "/km", hi: false, v: { 2023: 214, 2024: 204, 2025: 197 } },
];

function NumbersSection({ lang, unitSystem, path }) {
  const s = S[lang];
  const [st, setSt] = useState(null);
  const [sport, setSport] = useState("bike");
  const [mYear, setMYear] = useState(null);
  const [hovM, setHovM] = useState(null);
  useEffect(() => { rpc("get_stats").then(d => { if (d && d.yearly) setSt(d); }); }, []);
  const imp = unitSystem === "imperial";
  const COL = { swim: C.swim, bike: "#B3261E", run: C.run };
  const loc = lang === "pt" ? "pt-BR" : "en-US";
  const n0 = v => Math.round(v).toLocaleString(loc);
  const n1 = v => v.toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const n2 = v => v.toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const hm = sec => { const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60); return `${h.toLocaleString(loc)}h${String(m).padStart(2, "0")}`; };
  const ms = sec => `${Math.floor(sec / 60)}'${String(Math.round(sec % 60)).padStart(2, "0")}"`;
  const dist = m => (sport === "swim" ? (imp ? m * 1.09361 : m) : (imp ? m / 1609.34 : m / 1000));
  const dUnit = sport === "swim" ? (imp ? "yd" : "m") : (imp ? "mi" : "km");
  const eUnit = imp ? "ft" : "m";
  const mono = { fontFamily: F.mono };
  if (!st) return <Band id="numbers"><Kicker>{s.numbersKicker}</Kicker><BigTitle>{s.numbersTitle}</BigTitle><div style={{ ...mono, fontSize: "0.7rem", color: C.faint }}>…</div></Band>;

  const nowYr = new Date().getFullYear();
  // skip the sparse early years (a handful of runs in 2019-2020)
  const yrTotal = y => st.yearly.filter(r => r.yr === y).reduce((t, r) => t + r.n, 0);
  const rows = st.yearly.filter(r => r.sp === sport && yrTotal(r.yr) >= 30);
  const years = rows.map(r => r.yr);
  // weeks covered in each year (partial for the current and first year)
  const weeksIn = yr => {
    const start = new Date(`${yr}-01-01`);
    const end = yr === nowYr ? new Date() : new Date(`${yr}-12-31`);
    return Math.max(1, (end - start) / 864e5 / 7);
  };
  const metrics = [
    { k: "dist", label: `${s.lgDistance} (${dUnit})`, f: r => dist(r.dist), fmt: n0, bold: true },
    { k: "mt", label: s.lgMoving, f: r => r.mt, fmt: hm },
    { k: "et", label: s.lgElapsed, f: r => r.et, fmt: hm, dim: true },
    { k: "n", label: s.lgSessions, f: r => r.n, fmt: n0 },
    ...(sport === "bike" ? [{ k: "indoor", label: s.lgIndoor, f: r => r.indoor, fmt: n0, dim: true }] : []),
    { k: "pw", label: `${s.lgPerWeek} (${dUnit})`, f: r => dist(r.dist) / weeksIn(r.yr), fmt: sport === "swim" ? n0 : n1 },
    { k: "longest", label: `${s.lgLongest} (${dUnit})`, f: r => dist(r.longest), fmt: sport === "swim" ? n0 : n1 },
    ...(sport !== "swim" ? [{ k: "elev", label: `${s.lgElev} (${eUnit})`, f: r => (imp ? r.elev * 3.28084 : r.elev), fmt: n0 }] : []),
  ];
  // Δ vs previous year only where both years are full (current year compared on a per-week basis)
  const delta = (m, i) => {
    if (i === 0 || ["longest", "pw", "indoor", "et"].includes(m.k)) return null;
    const a = rows[i - 1], b = rows[i];
    if (!a || b.yr - a.yr !== 1) return null;
    const va = m.f(a) / weeksIn(a.yr), vb = m.f(b) / weeksIn(b.yr);
    if (!va) return null;
    return (vb / va - 1) * 100;
  };

  // month by month
  const allYears = [...new Set(st.monthly.map(m => m.yr))].sort();
  const yr = mYear || nowYr;
  const mOf = (y, mo, sp) => st.monthly.find(m => m.yr === y && m.mo === mo && m.sp === sp);
  const hours = (y, mo, sp) => (mOf(y, mo, sp)?.mt || 0) / 3600;
  const mMax = Math.max(1, ...[yr, yr - 1].flatMap(y => Array.from({ length: 12 }, (_, i) => ["swim", "bike", "run"].reduce((t, sp) => t + hours(y, i + 1, sp), 0))));
  const monthName = i => new Date(2026, i, 15).toLocaleDateString(loc, { month: "short" }).replace(".", "");
  const share = (y, mo) => { const d = st.monthdays.find(x => x.yr === y && x.mo === mo); const days = new Date(y, mo, 0).getDate(); return d ? (d.mt / (days * 86400)) * 100 : 0; };

  const f = st.fun;
  const fun = [
    { big: n2(f.dist / 40075000), unit: s.funEarthU, note: s.funEarth(n0(f.dist / 1000)) },
    { big: n1(f.elev / 8849), unit: s.funEverestU, note: s.funEverest(n0(f.elev)) },
    { big: n0(f.mt / 86400), unit: s.funDaysU, note: s.funDays(n0(f.mt / 3600)) },
    { big: n0(f.early), unit: s.funEarlyU, note: s.funEarly },
    { big: n1(f.beats / 1e6), unit: s.funBeatsU, note: s.funBeats },
    { big: n0(Math.min(f.swim / 3800, f.bike / 180000, f.run / 42195)), unit: s.funIronU, note: s.funIron(n0(f.swim / 3800), n0(f.bike / 180000), n0(f.run / 42195)) },
  ];

  const tab = (k, label, on, set) => (
    <button key={k} onClick={() => set(k)} style={{ background: on ? C.ink : "transparent", color: on ? C.bg : C.muted, border: `1px solid ${on ? C.ink : C.border}`, padding: "0.35rem 0.8rem", ...mono, fontSize: "0.62rem", letterSpacing: "0.08em", cursor: "pointer" }}>{label}</button>
  );
  const sub = t => <div style={{ ...mono, fontSize: "0.62rem", letterSpacing: "0.16em", color: C.muted, margin: "3.5rem 0 1rem" }}>{t}</div>;

  return (
    <>
    <Band id="numbers">
      <Kicker>{s.numbersKicker}</Kicker>
      <BigTitle mb="1rem">{s.numbersTitle}</BigTitle>

      {/* fun numbers */}
      <div className="m-fun" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "1px", background: C.border, border: `1px solid ${C.border}`, marginTop: "1.5rem" }}>
        {fun.map((x, i) => (
          <div key={i} style={{ background: C.bg, padding: "1.4rem 1.25rem" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", flexWrap: "wrap" }}>
              <span style={{ fontFamily: F.heading, fontSize: "clamp(1.8rem,3.6vw,2.6rem)", fontWeight: 800, lineHeight: 1 }}>{x.big}</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{x.unit}</span>
            </div>
            <div style={{ fontSize: "0.78rem", color: C.muted, marginTop: "0.5rem", lineHeight: 1.45 }}>{x.note}</div>
          </div>
        ))}
      </div>
      <div style={{ ...mono, fontSize: "0.55rem", color: C.faint, marginTop: "0.6rem" }}>{s.funSince}</div>

      {/* hours per year */}
      {sub(s.hoursLabel)}
      <YearHours lang={lang} path={path} />


      {/* month by month */}
      {sub(s.monthTitle)}
      <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        {allYears.slice(-5).map(y => tab(y, String(y), yr === y, setMYear))}
      </div>
      <div style={{ position: "relative" }}>
        <div className="m-months" style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0,1fr))", gap: "0.5rem", alignItems: "end", height: 180 }}>
          {Array.from({ length: 12 }, (_, i) => {
            const mo = i + 1;
            const cur = ["swim", "bike", "run"].map(sp => ({ sp, h: hours(yr, mo, sp) }));
            const tot = cur.reduce((t, x) => t + x.h, 0);
            const prev = ["swim", "bike", "run"].reduce((t, sp) => t + hours(yr - 1, mo, sp), 0);
            const on = hovM === mo;
            return (
              <div key={mo} onPointerEnter={e => { if (e.pointerType === "mouse") setHovM(mo); }} onPointerLeave={e => { if (e.pointerType === "mouse") setHovM(null); }} onPointerUp={e => { if (e.pointerType !== "mouse") setHovM(h => (h === mo ? null : mo)); }}
                style={{ position: "relative", height: "100%", display: "flex", alignItems: "flex-end", justifyContent: "center", cursor: "default" }}>
                {prev > 0 && <div style={{ position: "absolute", bottom: 0, left: "8%", right: "8%", height: `${(prev / mMax) * 100}%`, border: `1px dashed ${C.faint}`, boxSizing: "border-box" }} />}
                <div style={{ position: "relative", width: "64%", height: `${(tot / mMax) * 100}%`, display: "flex", flexDirection: "column-reverse", outline: on ? `1.5px solid ${C.ink}` : "none" }}>
                  {cur.map(x => <div key={x.sp} style={{ flex: `${x.h} 0 0`, background: COL[x.sp] }} />)}
                </div>
                {on && (tot > 0 || prev > 0) && (
                  <div style={{ position: "absolute", bottom: "calc(100% + 6px)", left: mo > 8 ? "auto" : 0, right: mo > 8 ? 0 : "auto", zIndex: 5, background: C.ink, color: C.bg, ...mono, fontSize: "0.6rem", padding: "0.45rem 0.6rem", whiteSpace: "nowrap", pointerEvents: "none" }}>
                    <div style={{ marginBottom: 3 }}>{monthName(i)} {yr} · {n1(tot)}h · {n1(share(yr, mo))}% {s.ofMonth}</div>
                    {cur.map(x => <span key={x.sp} style={{ marginRight: 8 }}><span style={{ color: x.sp === "swim" ? "#7FA7C9" : x.sp === "bike" ? "#E0574D" : "#9DBE84" }}>{s[x.sp]}</span> {n1(x.h)}h</span>)}
                    <div style={{ opacity: 0.6, marginTop: 3 }}>{yr - 1}: {n1(prev)}h</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0,1fr))", gap: "0.5rem", borderTop: `1px solid ${C.ink}`, paddingTop: 6, ...mono, fontSize: "0.55rem", color: C.muted, textAlign: "center" }}>
          {Array.from({ length: 12 }, (_, i) => <div key={i}>{monthName(i)}<div style={{ color: C.faint, marginTop: 2 }}>{share(yr, i + 1) ? `${Math.round(share(yr, i + 1))}%` : ""}</div></div>)}
        </div>
      </div>
      <div style={{ ...mono, fontSize: "0.55rem", color: C.faint, marginTop: "0.6rem" }}>{s.monthNote(yr - 1)}</div>

    </Band>
    <Band id="ledger" bg={C.surface}>
      <Kicker>{s.ledgerTitle}</Kicker>
      <BigTitle mb="1.5rem">{s.ledgerHead}</BigTitle>
      <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1rem" }}>
        {["swim", "bike", "run"].map(k => tab(k, s[k].toUpperCase(), sport === k, setSport))}
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", ...mono, fontSize: "0.72rem", minWidth: 560 }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "0.5rem 0.5rem 0.5rem 0", fontWeight: 400, color: C.muted, fontSize: "0.6rem" }} />
              {years.map(y => <th key={y} style={{ textAlign: "right", padding: "0.5rem", fontFamily: F.heading, fontSize: "1.05rem", fontWeight: 800, color: C.ink }}>{y}{y === nowYr && <span style={{ ...mono, fontSize: "0.5rem", color: C.faint, fontWeight: 400 }}> {s.ytd}</span>}</th>)}
            </tr>
          </thead>
          <tbody>
            {metrics.map(m => {
              const vals = rows.map(m.f);
              const top = Math.max(...vals);
              return (
                <tr key={m.k} style={{ borderTop: `1px solid ${C.border}` }}>
                  <td style={{ padding: "0.55rem 0.5rem 0.55rem 0", color: m.dim ? C.faint : C.muted, fontFamily: F.body, fontSize: "0.78rem", whiteSpace: "nowrap", borderLeft: m.bold ? `3px solid ${COL[sport]}` : "none", paddingLeft: m.bold ? 8 : 11 }}>{m.label}</td>
                  {rows.map((r, i) => {
                    const v = vals[i], d = delta(m, i);
                    const isTop = v === top && v > 0 && !["et", "cal", "indoor"].includes(m.k);
                    return (
                      <td key={r.yr} style={{ textAlign: "right", padding: "0.55rem 0.5rem", whiteSpace: "nowrap", color: m.dim ? C.muted : C.ink, fontWeight: m.bold ? 600 : 400 }}>
                        <span style={{ color: isTop ? COL[sport] : undefined, fontWeight: isTop ? 600 : undefined }}>{m.fmt(v)}</span>
                        {d != null && Math.abs(d) >= 1 && <span style={{ fontSize: "0.55rem", marginLeft: 5, color: d > 0 ? C.run : C.faint }}>{d > 0 ? "▲" : "▼"}{Math.abs(Math.round(d))}%</span>}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div style={{ ...mono, fontSize: "0.55rem", color: C.faint, marginTop: "0.6rem" }}>{s.ledgerNote}</div>
    </Band>
    <NumbersExtras lang={lang} unitSystem={unitSystem} tab={tab} />
    </>
  );
}

// Records, training clock and gear (RPC get_extras)
const REC_KM = { "400m": 0.4, "1K": 1, "1 mile": 1.609344, "5K": 5, "10K": 10, "Half-Marathon": 21.0975, "30K": 30, "40K": 40, "90K": 90, "100K": 100, "100 mile": 160.9344, "180K": 180 };
// make and model shown next to a bike's nickname (Strava's own strings are inconsistent)
const BIKE_MODEL = { "Galaxy": "Canyon Aeroad CFR 2026", "Shugyo 修行": "Canyon Speedmax CFR 2027", "Specialized SL6 Vinho": null, "Cervélo P5": null };
const gearModel = g => {
  if (g.kind !== "bike") return null;
  if (g.name in BIKE_MODEL) return BIKE_MODEL[g.name];
  if (!g.model || g.name.toLowerCase().includes(g.model.toLowerCase())) return null;
  return [g.brand, g.model].filter(Boolean).join(" ");
};
function NumbersExtras({ lang, unitSystem, tab }) {
  const s = S[lang];
  const [x, setX] = useState(null);
  const [hov, setHov] = useState(null);
  useEffect(() => { rpc("get_extras").then(d => { if (d && d.clock) setX(d); }); }, []);
  if (!x) return null;
  const imp = unitSystem === "imperial";
  const loc = lang === "pt" ? "pt-BR" : "en-US";
  const mono = { fontFamily: F.mono };
  const COL = { swim: C.swim, bike: "#B3261E", run: C.run };
  const n0 = v => Math.round(v).toLocaleString(loc);
  const n1 = v => v.toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const clock = sec => { const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), ss = Math.round(sec % 60); return h ? `${h}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}` : `${m}:${String(ss).padStart(2, "0")}`; };
  const mon = d => (d ? new Date(`${d}T12:00:00`).toLocaleDateString(loc, { month: "short", year: "numeric" }).replace(".", "").replace(" de ", " ") : "");
  const pace = (t, km) => { const p = imp ? t / (km / 1.609344) : t / km; return `${Math.floor(p / 60)}'${String(Math.round(p % 60)).padStart(2, "0")}"/${imp ? "mi" : "km"}`; };
  const speed = (t, km) => `${n1((imp ? km / 1.609344 : km) / (t / 3600))} ${imp ? "mph" : "km/h"}`;
  // bike distances follow the km/mi toggle (100 mile shows as 160,9 km)
  const rideLbl = k => { const d = REC_KM[k]; if (!d) return k; const v = imp ? d / 1.609344 : d; return `${Math.abs(v - Math.round(v)) < 0.05 ? Math.round(v) : n1(v)} ${imp ? "mi" : "km"}`; };
  const u = t => <span style={{ fontSize: "0.55em", fontWeight: 600, marginLeft: 3 }}>{t}</span>;
  const km = v => (imp ? <>{n1(v / 1.609344)}{u("mi")}</> : <>{n1(v)}{u("km")}</>);

  const tile = (key, label, big, small, col, small2) => (
    <div key={key} className="m-rec" style={{ flex: "1 1 140px", background: C.bg, padding: "1rem 1rem 0.9rem", borderTop: `3px solid ${col}` }}>
      <div style={{ ...mono, fontSize: "0.55rem", color: C.muted, letterSpacing: "0.08em" }}>{label}</div>
      <div style={{ fontFamily: F.heading, fontSize: "clamp(1.3rem,2.4vw,1.7rem)", fontWeight: 800, lineHeight: 1.1, marginTop: "0.35rem" }}>{big}</div>
      <div style={{ ...mono, fontSize: "0.55rem", color: C.faint, marginTop: "0.35rem" }}>{small}{small2 && <span> · {small2}</span>}</div>
    </div>
  );
  const grid = children => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "1px", background: C.border, border: `1px solid ${C.border}` }}>{children}</div>
  );
  const lbl = t => <div style={{ ...mono, fontSize: "0.55rem", letterSpacing: "0.12em", color: C.faint, margin: "1.4rem 0 0.6rem" }}>{t}</div>;
  const b = x.big || {};

  // clock: sessions by start hour, hours by weekday, stacked by sport
  const SP = ["swim", "bike", "run"];
  const ck = x.clock || [];
  const used = [...new Set(ck.map(c => c.hr))];
  const h0 = Math.min(...used), h1 = Math.max(...used);
  const hrs = Array.from({ length: h1 - h0 + 1 }, (_, i) => h0 + i);
  const sum = (f, v) => SP.reduce((o, sp) => ({ ...o, [sp]: ck.filter(c => c.s === sp && f(c)).reduce((t, c) => t + Number(c[v]), 0) }), {});
  const byHr = hrs.map(hr => ({ k: hr, ...sum(c => c.hr === hr, "n") }));
  const byDow = [1, 2, 3, 4, 5, 6, 7].map(dw => ({ k: dw, ...sum(c => c.dow === dw, "h") }));
  const tot = r => SP.reduce((t, sp) => t + r[sp], 0);
  const allN = byHr.reduce((t, r) => t + tot(r), 0);
  const topHr = byHr.reduce((a, r) => (tot(r) > tot(a) ? r : a)).k;
  const topDow = byDow.reduce((a, r) => (tot(r) > tot(a) ? r : a)).k - 1;
  const before7 = byHr.filter(r => r.k < 7).reduce((t, r) => t + tot(r), 0);
  const hrLabel = h => (lang === "pt" ? `${h}h` : `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`);
  const stackBars = (rows, kind, height) => {
    const max = Math.max(1, ...rows.map(tot));
    return (
      <div style={{ display: "flex", alignItems: "flex-end", gap: kind === "hr" ? 3 : 10, height }}>
        {rows.map((r, i) => {
          const key = `${kind}${r.k}`, on = hov === key, t = tot(r);
          const peak = kind === "hr" ? r.k === topHr : r.k - 1 === topDow;
          return (
            <div key={r.k} {...hoverProps(key, setHov)} style={{ flex: 1, height: "100%", position: "relative", display: "flex", flexDirection: "column", justifyContent: "flex-end", cursor: "default" }}>
              {peak && <div style={{ ...mono, fontSize: "0.55rem", color: C.ink, textAlign: "center", marginBottom: 3, fontWeight: 600, whiteSpace: "nowrap" }}>{kind === "hr" ? n0(t) : `${n0(t)}h`}</div>}
              <div style={{ height: `${(t / max) * (height - 16)}px`, display: "flex", flexDirection: "column-reverse", outline: on ? `1.5px solid ${C.ink}` : "none" }}>
                {SP.map(sp => <div key={sp} style={{ flex: `${r[sp]} 0 0`, background: COL[sp] }} />)}
              </div>
              {on && t > 0 && (
                <HoverTip style={{ bottom: "calc(100% + 4px)", left: i > rows.length / 2 ? "auto" : 0, right: i > rows.length / 2 ? 0 : "auto" }}>
                  <div style={{ marginBottom: 3 }}>{kind === "hr" ? `${hrLabel(r.k)} · ${n0(t)} ${s.sessions} · ${n0((t / allN) * 100)}%` : `${s.dowLong[r.k - 1]} · ${n0(t)}h`}</div>
                  {SP.map(sp => <span key={sp} style={{ marginRight: 8 }}><span style={{ color: TIPCOL[sp] }}>{s[sp]}</span> {n0(r[sp])}{kind === "hr" ? "" : "h"}</span>)}
                </HoverTip>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  // gear
  const gear = x.gear || [];
  const gearList = kind => {
    const list = gear.filter(g => g.kind === kind && g.km >= 1);
    const max = Math.max(1, ...list.map(g => g.km));
    const col = kind === "bike" ? COL.bike : COL.run;
    return (
      <div>
        <div style={{ ...mono, fontSize: "0.62rem", letterSpacing: "0.14em", color: C.ink, margin: "1.4rem 0 0.2rem", fontWeight: 600 }}>{kind === "bike" ? s.bikes : s.shoes}</div>
        {[false, true].map(ret => (
        <div key={String(ret)}>
        {lbl(`${ret ? s.retiredH : s.inUseH} · ${list.filter(g => !!g.retired === ret).length}`)}
        {list.filter(g => !!g.retired === ret).map(g => {
          const key = `g${g.name}${g.first}`;
          return (
            <div key={key} {...hoverProps(key, setHov)} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 90px", gap: "0.75rem", alignItems: "center", padding: "0.45rem 0", borderTop: `1px solid ${C.border}`, position: "relative", cursor: "default" }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: "0.8rem", fontWeight: 600, color: g.retired ? C.muted : C.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.name}{gearModel(g) && <span style={{ fontWeight: 400, color: C.muted, marginLeft: 8 }}>{gearModel(g)}</span>}</div>
                <div style={{ height: 5, marginTop: 5, width: `${(g.km / max) * 100}%`, minWidth: 2, background: col, opacity: g.retired ? 0.4 : 1, outline: hov === key ? `1.5px solid ${C.ink}` : "none" }} />
              </div>
              <div style={{ textAlign: "right", ...mono, fontSize: "0.72rem" }}>{imp ? n0(g.km / 1.609344) : n0(g.km)}<span style={{ fontSize: "0.5rem", color: C.muted }}> {imp ? "mi" : "km"}</span></div>
              {hov === key && (
                <HoverTip style={{ left: 0, bottom: "calc(100% - 4px)" }}>
                  {g.name} · {n0(g.n)} {s.sessions} · {mon(g.first)} – {g.retired ? mon(g.last) : s.inUse}
                </HoverTip>
              )}
            </div>
          );
        })}
        </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <Band id="records">
      <Kicker>{s.recTitle}</Kicker>
      <BigTitle mb="0.5rem">{s.recHead}</BigTitle>
      {lbl(s.recRun)}
      {grid((x.run || []).map(r => tile(r.k, s.recLbl[r.k] || r.k, clock(r.t), pace(r.t, REC_KM[r.k]), COL.run, mon(r.d))))}
      {lbl(s.recBike)}
      {grid((x.ride || []).map(r => tile(r.k, rideLbl(r.k), clock(r.t), speed(r.t, REC_KM[r.k]), COL.bike)))}
      {lbl(s.recBig)}
      {grid([
        b.ride_longest && tile("rl", s.bigRide, km(b.ride_longest.v), mon(b.ride_longest.d), COL.bike),
        b.ride_climb && tile("rc", s.bigClimb, imp ? <>{n0(b.ride_climb.v * 3.28084)}{u("ft")}</> : <>{n0(b.ride_climb.v)}{u("m")}</>, mon(b.ride_climb.d), COL.bike),
        b.run_longest && tile("ru", s.bigRun, km(b.run_longest.v), mon(b.run_longest.d), COL.run),
        b.swim_longest && tile("sl", s.bigSwim, imp ? <>{n0(b.swim_longest.v * 1.09361)}{u("yd")}</> : <>{n0(b.swim_longest.v)}{u("m")}</>, mon(b.swim_longest.d), COL.swim),
      ].filter(Boolean))}
      <div style={{ ...mono, fontSize: "0.55rem", color: C.faint, marginTop: "0.6rem" }}>{s.recNote}</div>
      </Band>

      <Band id="clock" bg={C.surface}>
      <Kicker>{s.clockTitle}</Kicker>
      <BigTitle mb="1.25rem">{s.clockHead}</BigTitle>
      <div style={{ fontSize: "0.95rem", marginBottom: "0.4rem" }}>{s.clockSum(hrLabel(topHr), s.dowLong[topDow])}</div>
      <div style={{ fontSize: "0.85rem", color: C.muted, marginBottom: "0.5rem" }}>{s.clockEarly(n0((before7 / allN) * 100))}</div>
      <div className="m-garage" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2.5rem" }}>
        <div>
          {lbl(s.clockByHr)}
          {stackBars(byHr, "hr", 150)}
          <div style={{ display: "flex", gap: 3, borderTop: `1px solid ${C.ink}`, paddingTop: 5, ...mono, fontSize: "0.5rem", color: C.faint }}>
            {hrs.map(h => <div key={h} style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap" }}>{h % 3 === 0 ? `${h}h` : ""}</div>)}
          </div>
        </div>
        <div>
          {lbl(s.clockByDow)}
          {stackBars(byDow, "dow", 150)}
          <div style={{ display: "flex", gap: 10, borderTop: `1px solid ${C.ink}`, paddingTop: 5, ...mono, fontSize: "0.5rem", color: C.faint }}>
            {s.dowS.map(d => <div key={d} style={{ flex: 1, textAlign: "center" }}>{d}</div>)}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: "1rem", marginTop: "0.8rem", ...mono, fontSize: "0.55rem", color: C.muted }}>
        {SP.map(sp => <span key={sp}><span style={{ display: "inline-block", width: 8, height: 8, background: COL[sp], marginRight: 5 }} />{s[sp]}</span>)}
      </div>
      <div style={{ ...mono, fontSize: "0.55rem", color: C.faint, marginTop: "0.6rem" }}>{s.clockNote}</div>
      </Band>

      <Band id="garage">
      <Kicker>{s.garageTitle}</Kicker>
      <BigTitle mb="1.5rem">{s.garageHead}</BigTitle>
      <div className="m-garage" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem" }}>
        {gearList("bike")}
        {gearList("shoe")}
      </div>
      <div style={{ ...mono, fontSize: "0.55rem", color: C.faint, marginTop: "0.6rem" }}>{s.garageNote}</div>
      </Band>
    </>
  );
}

// Shared tooltip look (same as Seasons, training log and month view)
function HoverTip({ children, dark, style }) {
  return (
    <div style={{ position: "absolute", zIndex: 5, background: C.ink, color: C.bg, fontFamily: F.mono, fontSize: "0.6rem", padding: "0.45rem 0.6rem", whiteSpace: "nowrap", pointerEvents: "none", boxShadow: "0 4px 14px rgba(0,0,0,0.18)", border: dark ? "1px solid #55514A" : "none", ...style }}>{children}</div>
  );
}
// hover for mouse, tap-to-toggle for touch (no flicker)
const hoverProps = (key, setHov) => ({
  onPointerEnter: e => { if (e.pointerType === "mouse") setHov(key); },
  onPointerLeave: e => { if (e.pointerType === "mouse") setHov(h => (h === key ? null : h)); },
  onPointerUp: e => { if (e.pointerType !== "mouse") setHov(h => (h === key ? null : key)); },
});
const TIPCOL = { swim: "#7FA7C9", bike: "#E0574D", run: "#9DBE84" };

function BenchList({ lang, dark, skip = [] }) {
  const s = S[lang];
  const loc = lang === "pt" ? "pt-BR" : "en-US";
  const ink = dark ? C.bg : C.ink, muted = dark ? "#BDB5A6" : C.muted, faint = dark ? "#8F887B" : C.faint, line = dark ? "#3A3833" : C.border;
  const best = dark ? "#E0574D" : C.green, up = dark ? "#9DBE84" : C.run;
  const n1 = v => v.toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const ms = sec => `${Math.floor(sec / 60)}'${String(Math.round(sec % 60)).padStart(2, "0")}"`;
  const mono = { fontFamily: F.mono };
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {BENCH.filter(b => !skip.includes(b.k)).map(b => {
        const ys = Object.keys(b.v).map(Number).sort();
        const vals = ys.map(y => b.v[y]);
        const top = b.hi ? Math.max(...vals) : Math.min(...vals);
        const fmt = v => (b.k === "t2000" ? ms(v).replace("'", ":").replace('"', "") : b.k === "t12" ? ms(v) : b.k === "wkg" ? v.toFixed(2) : String(v));
        const first = vals[0], last = vals[vals.length - 1];
        const ch = b.hi ? (last / first - 1) * 100 : (1 - last / first) * 100;
        return (
          <div key={b.k} className="m-bench" style={{ display: "grid", gridTemplateColumns: "200px 1fr 120px", gap: "1.25rem", alignItems: "center", padding: "0.9rem 0", borderTop: `1px solid ${line}` }}>
            <div>
              <div style={{ fontSize: "0.85rem", fontWeight: 600, color: ink }}>{s.bench[b.k][0]}</div>
              <div style={{ ...mono, fontSize: "0.55rem", color: muted, marginTop: 3 }}>{s.bench[b.k][1]}</div>
            </div>
            <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", ...mono, fontSize: "0.75rem" }}>
              {ys.map((y, i) => (
                <span key={y} style={{ color: vals[i] === top ? best : ink, fontWeight: vals[i] === top ? 600 : 400 }}>
                  <span style={{ color: faint, fontSize: "0.55rem", marginRight: 6 }}>{y}</span>{fmt(vals[i])}{b.unit && <span style={{ fontSize: "0.55rem", color: muted }}> {b.unit}</span>}
                </span>
              ))}
            </div>
            <div style={{ textAlign: "right", ...mono, fontSize: "0.7rem", color: up }}>{ys.length > 1 ? `▲ ${n1(ch)}%` : ""}<div style={{ fontSize: "0.5rem", color: faint, marginTop: 2 }}>{ys.length > 1 ? s.since(ys[0]) : ""}</div></div>
          </div>
        );
      })}
    </div>
  );
}

function YearHours({ lang, path, dark }) {
  const s = S[lang];
  const years = (path?.yearly || []).map(y => ({ ...y, swim: y.swim || 0, bike: y.bike || 0, run: y.run || 0 }))
    .map(y => ({ ...y, total: y.swim + y.bike + y.run })).filter(y => y.total >= 20);
  const max = Math.max(1, ...years.map(y => y.total));
  const COL = { swim: C.swim, bike: "#B3261E", run: C.run };
  const [hov, setHov] = useState(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem", fontFamily: F.mono, fontSize: "0.7rem" }}>
      {years.map(y => (
        <div key={y.yr} {...hoverProps(y.yr, setHov)} style={{ display: "flex", alignItems: "center", gap: "0.75rem", position: "relative", cursor: "default" }}>
          <span style={{ width: 36 }}>{y.yr}</span>
          <div style={{ flex: 1, position: "relative" }}>
            <div style={{ display: "flex", height: 12, width: `${(y.total / max) * 100}%`, outline: hov === y.yr ? `1.5px solid ${C.ink}` : "none" }}>
              {["swim", "bike", "run"].map(k => <div key={k} style={{ flex: y[k], background: COL[k] }} />)}
            </div>
            {hov === y.yr && (
              <HoverTip style={{ left: 0, bottom: "calc(100% + 6px)" }}>
                {y.yr} · {y.total}h &nbsp; {["swim", "bike", "run"].map(k => <span key={k} style={{ marginLeft: 8 }}><span style={{ color: TIPCOL[k] }}>{s[k]}</span> {y[k]}h</span>)}
              </HoverTip>
            )}
          </div>
          <span style={{ width: 150, textAlign: "right", color: C.muted, fontSize: "0.6rem" }}>
            <span style={{ color: C.swim }}>{y.swim}</span> · <span style={{ color: "#B3261E" }}>{y.bike}</span> · <span style={{ color: C.run }}>{y.run}</span> · <span style={{ color: C.ink, fontSize: "0.7rem" }}>{y.total}h</span>
          </span>
        </div>
      ))}
    </div>
  );
}

function EngineSection({ lang }) {
  const s = S[lang];
  const loc = lang === "pt" ? "pt-BR" : "en-US";
  const [eff, setEff] = useState(null);
  const [hov, setHov] = useState(null);
  useEffect(() => { rpc("get_efficiency").then(d => { if (Array.isArray(d)) setEff(d); }); }, []);
  const mono = { fontFamily: F.mono };
  const PTM = { Jan: "jan", Feb: "fev", Mar: "mar", Apr: "abr", May: "mai", Jun: "jun", Jul: "jul", Aug: "ago", Sep: "set", Oct: "out", Nov: "nov", Dec: "dez" };
  const dl = d => (lang === "pt" ? d.replace(/^[A-Z][a-z]{2}/, m => PTM[m] || m) : d);
  const muted = "#BDB5A6", faint = "#8F887B", line = "#3A3833";
  // FTP step line, x by date
  const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
  const pts = FTP_DATA.map(d => { const [m, y] = d.date.split(" '"); return { ...d, t: 2000 + Number(y) + MON[m] / 12 }; });
  const t0 = Math.floor(pts[0].t), t1 = new Date().getFullYear() + (new Date().getMonth() + 1) / 12;
  const W = 640, H = 200, pl = 34, pr = 14, pt = 18, pb = 24;
  const lo = 250, hi = 360;
  const X = t => pl + ((t - t0) / (t1 - t0)) * (W - pl - pr);
  const Y = v => pt + (1 - (v - lo) / (hi - lo)) * (H - pt - pb);
  let d = `M ${X(pts[0].t)} ${Y(pts[0].ftp)}`;
  pts.forEach((p, i) => { if (i) d += ` H ${X(p.t)} V ${Y(p.ftp)}`; });
  d += ` H ${X(t1)}`;
  const first = pts[0], last = pts[pts.length - 1], peak = pts.reduce((a, b) => (b.ftp > a.ftp ? b : a));
  const pct = Math.round((last.ftp / first.ftp - 1) * 100);
  const yrs = []; for (let y = t0; y <= Math.floor(t1); y++) yrs.push(y);

  const effCard = (k, label, unit, color, hrKey) => {
    const rows = (eff || []).filter(r => r[k] && r[k === "bike_wpb" ? "nb" : "nr"] >= 20);
    if (!rows.length) return null;
    const vals = rows.map(r => r[k]);
    const mx = Math.max(...vals), mn = Math.min(...vals);
    const ch = (vals[vals.length - 1] / vals[0] - 1) * 100;
    const hr0 = rows[0][hrKey], hr1 = rows[rows.length - 1][hrKey];
    return (
      <div>
        <div style={{ ...mono, fontSize: "0.62rem", color: muted, letterSpacing: "0.12em" }}>{label}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.6rem", marginTop: "0.5rem" }}>
          <span style={{ ...mono, fontSize: "clamp(1.8rem,4vw,2.6rem)" }}>{vals[vals.length - 1].toFixed(2)}</span>
          <span style={{ ...mono, fontSize: "0.7rem", color: muted }}>{unit}</span>
          <span style={{ ...mono, fontSize: "0.75rem", color: "#9DBE84", marginLeft: "auto" }}>▲ {Math.round(ch)}%</span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 110, marginTop: "1.6rem" }}>
          {rows.map((r, i) => {
            const h = (r[k] / mx) * 100;
            return (
              <div key={r.yr} {...hoverProps(k + r.yr, setHov)} style={{ flex: 1, height: "100%", display: "flex", alignItems: "flex-end", position: "relative", cursor: "default" }}>
                <div style={{ position: "relative", width: "100%", height: `${h}%`, background: color, opacity: 0.45 + 0.55 * ((r[k] - mn) / ((mx - mn) || 1)), outline: hov === k + r.yr ? `1.5px solid ${C.bg}` : "none" }}>
                  <span style={{ position: "absolute", top: -15, left: 0, right: 0, textAlign: "center", ...mono, fontSize: "0.55rem", color: muted }}>{r[k].toFixed(2)}</span>
                </div>
                {hov === k + r.yr && (
                  <HoverTip dark style={{ bottom: `calc(${h}% + 20px)`, ...(i >= rows.length - 2 ? { right: 0 } : { left: 0 }) }}>
                    {r.yr} · {r[k].toFixed(2)} {unit}
                    <div style={{ opacity: 0.7, marginTop: 3 }}>{s.avgHr} {Math.round(r[hrKey])} bpm · {r[k === "bike_wpb" ? "nb" : "nr"]} {s.lgSessions.toLowerCase()}</div>
                  </HoverTip>
                )}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 4 }}>{rows.map(r => <span key={r.yr} style={{ flex: 1, textAlign: "center", ...mono, fontSize: "0.55rem", color: faint }}>{r.yr}</span>)}</div>
        <div style={{ fontSize: "0.78rem", color: muted, marginTop: "0.8rem", lineHeight: 1.5 }}>{s.effNote[k](rows[0].yr, Math.round(hr0), Math.round(hr1))}</div>
      </div>
    );
  };

  return (
    <Band id="engine" bg={C.ink} color={C.bg}>
      <Kicker color="#E0574D">{s.engineKicker}</Kicker>
      <BigTitle>{s.engineTitle}</BigTitle>

      <div className="m-engine" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,2fr)", gap: "3rem", alignItems: "center" }}>
        <div>
          <div style={{ ...mono, fontSize: "0.62rem", color: muted, letterSpacing: "0.12em" }}>FTP</div>
          <div style={{ ...mono, fontSize: "clamp(2.2rem,5vw,3.4rem)", marginTop: "0.5rem" }}>{last.ftp} W</div>
          <div style={{ fontSize: "0.85rem", color: muted, marginTop: "0.4rem" }}>{s.ftpSince(pct, dl(first.date))} · {pts.length} {s.tests}</div>
        </div>
        <div style={{ position: "relative" }}>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }}>
            {[260, 280, 300, 320, 340].map(v => <g key={v}><line x1={pl} x2={W - pr} y1={Y(v)} y2={Y(v)} stroke={line} strokeWidth="1" /><text x={pl - 6} y={Y(v) + 3} fill={faint} fontSize="9" textAnchor="end" fontFamily="IBM Plex Mono">{v}</text></g>)}
            {yrs.filter(y => X(y) < W - 30).map(y => <text key={y} x={X(y)} y={H - 6} fill={faint} fontSize="9" fontFamily="IBM Plex Mono">{y}</text>)}
            <path d={d} fill="none" stroke="#E0574D" strokeWidth="2.2" />
            {pts.map((p, i) => (
              <g key={i} {...hoverProps("ftp" + i, setHov)} style={{ cursor: "default" }}>
                <circle cx={X(p.t)} cy={Y(p.ftp)} r="10" fill="transparent" />
                <circle cx={X(p.t)} cy={Y(p.ftp)} r={hov === "ftp" + i ? 4.5 : 3} fill={p === peak || p === last ? "#E0574D" : C.ink} stroke="#E0574D" strokeWidth="1.5" />
              </g>
            ))}
          </svg>
          {pts.map((p, i) => hov === "ftp" + i && (() => {
            const prev = i ? pts[i - 1].ftp : null;
            const right = X(p.t) / W > 0.7;
            return (
              <HoverTip key={i} dark style={{ top: `calc(${(Y(p.ftp) / H) * 100}% - 46px)`, ...(right ? { right: `${(1 - X(p.t) / W) * 100}%` } : { left: `${(X(p.t) / W) * 100}%` }) }}>
                {dl(p.date)} · {p.ftp} W
                {prev != null && <div style={{ opacity: 0.7, marginTop: 3 }}>{p.ftp - prev >= 0 ? "+" : ""}{p.ftp - prev} W {s.vsPrev}</div>}
              </HoverTip>
            );
          })())}
        </div>
      </div>

      <div className="m-engine" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "3rem", marginTop: "3.5rem" }}>
        {effCard("bike_wpb", s.effBike, s.effBikeU, "#E0574D", "bike_hr")}
        {effCard("run_mpb", s.effRun, s.effRunU, "#9DBE84", "run_hr")}
      </div>
      <div style={{ ...mono, fontSize: "0.55rem", color: faint, marginTop: "1rem" }}>{s.effMethod}</div>

      <div style={{ ...mono, fontSize: "0.62rem", letterSpacing: "0.16em", color: muted, margin: "3.5rem 0 1rem" }}>{s.benchTitle}</div>
      <BenchList lang={lang} dark skip={["ftp"]} />
    </Band>
  );
}

const V2_NAV_IDS = ["road", "week", "seasons", "engine", "numbers", "ledger", "records", "clock", "garage", "geography"];

export default function App() {
  const [hero, setHero] = useState(null);
  const [sports, setSports] = useState(null);
  const [lastSync, setLastSync] = useState(null);
  const [restDays, setRestDays] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [sportFilter, setSportFilter] = useState("all");
  const [statsTab, setStatsTab] = useState("all");
  const [unitSystem, setUnitSystem] = useState("metric");
  const [lang, setLang] = useState("pt");
  const NAV_IDS = V2_NAV_IDS;
  const [active, setActive] = useScrollSpy(NAV_IDS);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [path, setPath] = useState(null);
  const [races, setRaces] = useState([]);
  const [countryCount, setCountryCount] = useState(null);

  const acts = useCountUp(hero?.total_activities || 0);
  const km = useCountUp(hero?.total_km || 0);
  const hrs = useCountUp(hero?.total_hours || 0);
  const elev = useCountUp(hero?.total_elevation || 0);

  useEffect(() => {
    setMounted(true);
    Promise.all([rpc("get_hero_stats"), rpc("get_sport_totals")]).then(([h, s]) => {
      setHero(h); setSports(s);
    });
    rpc("get_path_stats").then(p => { if (p && p.days) setPath(p); });
    q("races?select=*&order=race_date.asc").then(d => setRaces(safe(d)));
    fetch(`${SB_URL}/rest/v1/activities?select=start_date_local&order=start_date_local.desc&limit=1`, { headers: SBH })
      .then(r => r.json()).then(d => { if (d[0]?.start_date_local) setLastSync(new Date(d[0].start_date_local)); });
    // Calculate rest days for current year
    const yearStart = new Date(new Date().getFullYear(), 0, 1).toISOString().slice(0,10);
    const yearEnd = new Date(new Date().getFullYear() + 1, 0, 1).toISOString().slice(0,10);
    fetch(`${SB_URL}/rest/v1/activities?select=start_date_local&start_date_local=gte.${yearStart}&start_date_local=lt.${yearEnd}`, { headers: SBH })
      .then(r => r.json()).then(acts => {
        const activeDays = new Set(acts.map(a => a.start_date_local?.slice(0,10))).size;
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 1)) / 86400000) + 1;
        setRestDays(dayOfYear - activeDays);
      });
  }, []);

  const fmtSync = d => {
    const diff = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const goto = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setActive(id); };

  const statColors = { all: C.green, run: C.run, ride: C.ride, swim: C.swim };

  return (
    <LangContext.Provider value={lang}>
    <div style={{ background: C.bg, color: C.ink, fontFamily: F.body, fontSize: 14, minHeight: "100vh" }}>
      {/* NAV */}
      <nav className="m-nav" style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(237,232,220,0.92)", backdropFilter: "blur(10px)", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 2rem", height: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <span style={{ fontFamily: F.heading, fontSize: "0.95rem", fontWeight: 800, color: C.ink, whiteSpace: "nowrap" }}><span style={{ color: C.green }}>修行</span> BRUNO SILVA</span>
          {lastSync && <span className="m-nav-brand-sync" style={{ fontFamily: F.mono, fontSize: "0.55rem", color: C.faint }}>{T[lang].synced(fmtSync(lastSync)).slice(2)}</span>}
        </div>
        <div className="m-nav-buttons m-desktop-only" style={{ display: "flex", gap: "clamp(0.8rem, 1.5vw, 2rem)" }}>
          {NAV_IDS.map((id, i) => (
            <button key={id} onClick={() => goto(id)} style={{ background: "none", border: "none", borderBottom: `1.5px solid ${active === id ? C.green : "transparent"}`, padding: "4px 0", cursor: "pointer", fontFamily: F.mono, fontSize: "0.58rem", letterSpacing: "0.15em", textTransform: "uppercase", whiteSpace: "nowrap", color: active === id ? C.green : C.muted, transition: "all 0.15s" }}>
              {S[lang].nav[NAV_IDS.indexOf(id)]}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <VisitPill lang={lang} />
        <button onClick={() => setLang(l => l === "en" ? "pt" : "en")} style={{ fontFamily: F.mono, fontSize: "0.52rem", letterSpacing: "0.1em", background: "transparent", border: `1px solid ${C.border}`, color: C.muted, padding: "0.2rem 0.6rem", cursor: "pointer", borderRadius: 2, marginLeft: "0.5rem" }}>{lang === "en" ? "PT" : "EN"}</button>
        </div>
        {/* MOBILE INLINE UNIT TOGGLE */}
        <div className="m-nav-unit-toggle" style={{ display: "none", gap: 0, border: `1px solid ${C.border}`, borderRadius: 2, overflow: "hidden", marginRight: "0.4rem" }}>
          {["metric","imperial"].map(u => (
            <button key={u} onClick={() => setUnitSystem(u)} style={{ fontFamily: F.mono, fontSize: "0.5rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 8px", background: unitSystem === u ? C.ink : "transparent", color: unitSystem === u ? "#fff" : C.faint, border: "none", cursor: "pointer" }}>{u === "metric" ? "km" : "mi"}</button>
          ))}
        </div>
        {/* MOBILE HAMBURGER */}
        <button className="m-hamburger" onClick={() => setMobileNavOpen(o => !o)} aria-label="menu" style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "4px 8px", fontSize: "1.2rem", color: C.green }}>
          {mobileNavOpen ? "\u2715" : "\u2630"}
        </button>
      </nav>
      {mobileNavOpen && (
        <div className="m-mobile-menu" style={{ position: "fixed", top: 50, left: 0, right: 0, background: "rgba(237,232,220,0.98)", backdropFilter: "blur(10px)", borderBottom: `1px solid ${C.border}`, padding: "1rem", zIndex: 99, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {NAV_IDS.map((id, i) => (
            <button key={id} onClick={() => { goto(id); setMobileNavOpen(false); }} style={{ background: "none", border: "none", textAlign: "left", padding: "0.5rem 0", cursor: "pointer", fontFamily: F.mono, fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", color: active === id ? C.green : C.ink }}>
              {S[lang].nav[NAV_IDS.indexOf(id)]}
            </button>
          ))}
        </div>
      )}

      <SplitHero lang={lang} path={path} finishes={races.filter(r => r.status === "fin").length || null} countries={countryCount} sessions={hero?.total_activities} goto={goto} />
      <RoadSection lang={lang} unitSystem={unitSystem} />
      <WeekSection lang={lang} unitSystem={unitSystem} />
      <SeasonsSection lang={lang} races={races} />
      <EngineSection lang={lang} />
      <NumbersSection lang={lang} unitSystem={unitSystem} path={path} />

      <div className="m-page-wrap" style={{ maxWidth: 980, margin: "0 auto", padding: "0 2rem" }}>

        {/* THE WORLD */}
        <section id="geography" style={{ scrollMarginTop: 50, paddingBottom: "4rem" }}>
          <div style={{ height: "3rem", borderTop: `1px solid ${C.border}` }} />
          <Kicker>{T[lang].sectionGeo}</Kicker>
          <BigTitle mb="1.5rem">{lang==="pt" ? "A prática viaja." : "The practice travels."}</BigTitle>
          <GeoSection onCountries={setCountryCount} />
        </section>

        {/* STRAVA CTA */}
        <div style={{ display:"flex", justifyContent:"center", flexWrap:"wrap", gap:"0.75rem", padding:"2rem 0 1rem" }}>
          <a href="https://www.strava.com/athletes/49295798" target="_blank" rel="noopener noreferrer" style={{ fontFamily:F.mono, fontSize:"0.7rem", letterSpacing:"0.15em", textTransform:"uppercase", color:"#fc4c02", textDecoration:"none", padding:"0.75rem 1.5rem", border:"1.5px solid #fc4c02", borderRadius:4, transition:"all 0.15s", display:"inline-block" }} onMouseEnter={e => { e.currentTarget.style.background = "#fc4c02"; e.currentTarget.style.color = "#fff"; }} onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#fc4c02"; }}>
            {T[lang].followStrava} →
          </a>
          <a href="https://www.instagram.com/bsilvatri" target="_blank" rel="noopener noreferrer" style={{ fontFamily:F.mono, fontSize:"0.7rem", letterSpacing:"0.15em", textTransform:"uppercase", color:C.ink, textDecoration:"none", padding:"0.75rem 1.5rem", border:`1.5px solid ${C.ink}`, borderRadius:4, transition:"all 0.15s", display:"inline-flex", alignItems:"center", gap:"0.6rem" }} onMouseEnter={e => { e.currentTarget.style.background = C.ink; e.currentTarget.style.color = C.bg; }} onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.ink; }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
            @bsilvatri →
          </a>
        </div>

        <footer style={{ borderTop: `1px solid ${C.border}`, padding: "2rem 0", fontFamily: F.mono, fontSize: "0.55rem", color: C.faint, display: "flex", justifyContent: "space-between" }}>
          <span>{T[lang].dataFooter}</span>
          <span>{T[lang].builtBy} · {T[lang].inspiredBy} <a href="https://therealroach.co" target="_blank" rel="noopener noreferrer" style={{ color: C.faint }}>therealroach.co</a></span>
        </footer>
      </div>

      {/* Floating unit toggle */}
      <div className="m-unit-toggle" style={{ position:"fixed", bottom:"1.5rem", right:"1.5rem", zIndex:1000, display:"flex", gap:0, boxShadow:"0 2px 12px rgba(0,0,0,0.12)", borderRadius:4, overflow:"hidden", border:`1px solid ${C.border}` }}>
        {["metric","imperial"].map(u=>(
          <button key={u} onClick={()=>setUnitSystem(u)} style={{ fontFamily:F.mono, fontSize:"0.5rem", letterSpacing:"0.1em", textTransform:"uppercase", padding:"6px 10px", background:unitSystem===u?C.ink:C.surface, color:unitSystem===u?"#fff":C.faint, border:"none", cursor:"pointer", transition:"all 0.15s" }}>{u==="metric"?"km":"mi"}</button>
        ))}
      </div>
    </div>
    </LangContext.Provider>
  );
}

// Thu Apr 23 11:48:56 -03 2026
// bust
