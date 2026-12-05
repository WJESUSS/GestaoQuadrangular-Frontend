import React, { useEffect, useState, useCallback } from "react";
import api from "../../services/api.js";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell, CartesianGrid,
} from "recharts";
import {
  Wallet, Award, TrendingUp, Zap,
  ChevronLeft, ChevronRight, RefreshCcw,
  Sun, Moon, Home, ArrowRight, CalendarDays, CircleDollarSign,
} from "lucide-react";
import { AURA, theme } from "../heroTheme";

const THEME_KEY = "theme";

const MESES = [
  "Janeiro","Fevereiro","Março","Abril","Maio","Junho",
  "Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"
];

function IEQCross({ size = 36 }) {
  return (
    <img
      src="/images/quadrangular.png"
      alt="Logo IEQ"
      style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover", display: "block" }}
    />
  );
}

function GlobalStyles({ t, isDark, embedded = false }) {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@300;400;500;600;700&display=swap');

      @keyframes dl-spin    { to { transform: rotate(360deg); } }
      @keyframes dl-pulse   { 0%,100%{opacity:.28;} 50%{opacity:.08;} }
      @keyframes dl-blink   { 0%,100%{opacity:1;} 50%{opacity:.35;} }
      @keyframes dl-shimmer { 0%{background-position:-400px 0;} 100%{background-position:400px 0;} }
      .dl-spin  { animation: dl-spin 1s linear infinite; }
      .dl-pulse { animation: dl-pulse 3s ease-in-out infinite; }
      .dl-blink { animation: dl-blink 1.8s ease-in-out infinite; }

      .dl-root {
        font-family: 'Inter', sans-serif;
        background: ${embedded ? "transparent" : t.bg};
        color: ${t.text};
        min-height: ${embedded ? "auto" : "100vh"};
        position: relative;
        overflow-x: ${embedded ? "visible" : "hidden"};
        padding-bottom: ${embedded ? "0" : "max(40px, env(safe-area-inset-bottom, 40px))"};
        transition: background .35s, color .35s;
        isolation: isolate;
      }
      .dl-root::before {
        content:""; position:${embedded ? "absolute" : "fixed"}; inset:0; pointer-events:none; z-index:0; display:${embedded ? "none" : "block"};
        background:
          radial-gradient(ellipse 70% 55% at 8% -5%, ${t.glow1} 0%, transparent 60%),
          radial-gradient(ellipse 55% 45% at 92% 100%, ${t.glow2} 0%, transparent 60%);
      }
      .dl-content { position:relative; z-index:1; max-width:1120px; margin:0 auto; padding:${embedded ? "0" : "28px 18px 0"}; }
      @media(max-width:420px){ .dl-content{ padding:${embedded ? "0" : "18px 14px 0"}; } }

      .dl-header { display:flex; align-items:center; justify-content:space-between; gap:14px; margin-bottom:24px; flex-wrap:wrap; }
      .dl-header-left { display:flex; align-items:center; gap:14px; flex:1; min-width:0; }
      .dl-avatar-wrap { position:relative; flex-shrink:0; }
      .dl-ring { position:absolute; border-radius:50%; border:1px solid ${isDark ? "rgba(217,174,94,.28)" : "rgba(200,162,90,.35)"}; top:50%; left:50%; transform:translate(-50%,-50%); }
      .dl-avatar {
        width:52px; height:52px; border-radius:50%;
        border:1.5px solid ${isDark ? "rgba(217,174,94,.35)" : "rgba(200,162,90,.45)"};
        background:${isDark ? "#151517" : "#fff"};
        display:flex; align-items:center; justify-content:center; overflow:hidden; position:relative; z-index:1;
        box-shadow:0 8px 20px -10px rgba(0,0,0,.35);
      }
      .dl-avatar img { width:100%; height:100%; object-fit:cover; border-radius:50%; }
      .dl-title-block { flex:1; min-width:0; }
      .dl-eyebrow { font-size:9px; font-weight:700; letter-spacing:.22em; text-transform:uppercase; color:${isDark ? "rgba(217,174,94,.72)" : AURA.goldDim}; margin:0 0 4px; }
      .dl-title { font-family:'Fraunces', Georgia, serif; font-size:clamp(20px,4.8vw,28px); font-weight:600; color:${t.text}; margin:0; line-height:1.1; letter-spacing:-.02em; }
      .dl-title span { color:${t.gold}; }
      .dl-subtitle { font-size:12px; font-weight:400; color:${t.textMuted}; margin:4px 0 0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }

      .dl-header-actions { display:flex; align-items:center; gap:8px; flex-shrink:0; }
      .dl-btn-ico {
        background:${isDark ? "rgba(255,255,255,.04)" : "rgba(200,162,90,.06)"};
        border:1px solid ${t.border}; border-radius:11px; width:40px; height:40px;
        cursor:pointer; display:flex; align-items:center; justify-content:center; color:${t.textMuted}; transition:all .25s;
      }
      .dl-btn-ico:hover { border-color:${t.gold}; color:${t.gold}; background:${t.hoverBg}; transform:translateY(-1px); }
      .dl-btn-home {
        display:flex; align-items:center; gap:7px; height:40px; padding:0 18px; border-radius:11px; border:none; cursor:pointer;
        background:linear-gradient(135deg, #232327, #0B0B0D); color:#fff;
        font-family:'Inter',sans-serif; font-size:11px; font-weight:700; letter-spacing:.08em; text-transform:uppercase;
        transition:all .25s; box-shadow:0 10px 22px -12px rgba(0,0,0,.55);
      }
      .dl-btn-home:hover { transform:translateY(-1px); filter:brightness(1.08); }
      @media(max-width:420px){ .dl-btn-home{ width:40px; padding:0; justify-content:center; } .dl-btn-home .dl-btn-label{ display:none; } }

      .dl-divider { display:flex; align-items:center; gap:12px; margin:0 0 22px; }
      .dl-divider::before, .dl-divider::after { content:''; flex:1; height:1px; }
      .dl-divider::before { background:linear-gradient(to right, transparent, ${AURA.gold}); }
      .dl-divider::after  { background:linear-gradient(to left, transparent, ${AURA.gold}); }
      .dl-divider-dot { width:6px; height:6px; border-radius:2px; background:${AURA.gold}; transform:rotate(45deg); }

      .dl-badge {
        display:inline-flex; align-items:center; gap:8px;
        background:${isDark ? "rgba(200,162,90,.10)" : "rgba(200,162,90,.10)"};
        border:1px solid ${isDark ? "rgba(217,174,94,.28)" : "rgba(200,162,90,.28)"};
        border-radius:999px; padding:8px 16px;
        font-size:10px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:${t.gold};
      }
      .dl-badge-dot { width:6px; height:6px; border-radius:50%; background:${AURA.gold}; box-shadow:0 0 0 4px rgba(200,162,90,.12); }
      .dl-badge-center { display:flex; justify-content:center; margin-bottom:24px; }

      .dl-section { margin-bottom:22px; }
      .dl-section-head { display:flex; align-items:flex-end; justify-content:space-between; gap:12px; margin-bottom:14px; flex-wrap:wrap; }
      .dl-eyebrow-sm { font-size:9px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:${isDark ? "rgba(217,174,94,.72)" : AURA.goldDim}; margin:0 0 5px; }
      .dl-section-title { font-family:'Fraunces', Georgia, serif; font-size:clamp(1.2rem,3vw,1.6rem); font-weight:600; color:${t.text}; margin:0; letter-spacing:-.01em; line-height:1.15; }
      .dl-section-sub { font-size:12.5px; color:${t.textMuted}; margin:4px 0 0; line-height:1.5; }

      .dl-card {
        background:${t.cardBg}; border:1px solid ${t.cardBorder}; border-radius:20px;
        box-shadow:${isDark ? "0 18px 40px -28px rgba(0,0,0,.55)" : "0 18px 40px -28px rgba(21,21,23,.22)"};
        overflow:hidden; position:relative;
      }
      .dl-card::before {
        content:''; position:absolute; top:0; left:0; right:0; height:2px;
        background:linear-gradient(90deg, transparent, ${AURA.gold}, transparent); opacity:.85;
      }

      .dl-hero {
        background:${isDark ? "linear-gradient(160deg, #1A1A1D 0%, #0B0B0D 100%)" : "linear-gradient(160deg, #232327 0%, #0B0B0D 100%)"};
        border:1px solid rgba(200,162,90,.28); border-radius:22px; padding:28px 24px; position:relative; overflow:hidden;
        box-shadow:0 24px 50px -28px rgba(0,0,0,.55); color:#F6F5F2;
      }
      .dl-hero::after {
        content:''; position:absolute; inset:0; pointer-events:none;
        background:radial-gradient(90% 120% at 100% 0%, rgba(200,162,90,.18), transparent 60%);
      }
      .dl-hero-inner { position:relative; z-index:1; display:flex; align-items:flex-end; justify-content:space-between; gap:20px; flex-wrap:wrap; }
      .dl-hero-kicker { display:inline-flex; align-items:center; gap:7px; font-size:10px; font-weight:700; letter-spacing:.16em; text-transform:uppercase; color:${AURA.goldStrong}; margin-bottom:12px; }
      .dl-hero-label { font-size:11px; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:rgba(246,245,242,.58); margin:0 0 8px; }
      .dl-big-num { font-family:'Fraunces', Georgia, serif; font-size:clamp(2rem,6vw,3.2rem); font-weight:600; color:#FFFFFF; line-height:1; margin:0 0 10px; letter-spacing:-.02em; }
      .dl-hero-desc { font-size:13px; line-height:1.7; color:rgba(246,245,242,.72); margin:0; max-width:520px; }
      .dl-hero-side { display:flex; gap:10px; flex-wrap:wrap; }
      .dl-hero-pill {
        min-width:150px; padding:14px 16px; border-radius:14px;
        background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.10);
      }
      .dl-hero-pill span { display:block; font-size:9px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:rgba(246,245,242,.55); margin-bottom:6px; }
      .dl-hero-pill strong { font-family:'Fraunces', Georgia, serif; font-size:1.2rem; font-weight:600; color:${AURA.goldStrong}; }

      .dl-filter-card { padding:16px 18px; display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; }
      .dl-mode-bar { display:flex; gap:6px; padding:5px; border-radius:12px; background:${isDark ? "rgba(255,255,255,.04)" : "rgba(21,21,23,.04)"}; border:1px solid ${t.border}; }
      .dl-mode-btn {
        padding:10px 16px; border-radius:9px; border:none; cursor:pointer;
        font-family:'Inter',sans-serif; font-size:10px; font-weight:700; letter-spacing:.14em; text-transform:uppercase;
        background:transparent; color:${t.textMuted}; transition:all .2s;
      }
      .dl-mode-btn.active { background:linear-gradient(135deg, ${AURA.goldStrong}, ${AURA.gold}); color:#151517; box-shadow:0 8px 18px -10px rgba(200,162,90,.7); }
      .dl-mode-btn:not(.active):hover { color:${t.gold}; background:${t.hoverBg}; }
      .dl-filter-nav { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
      .dl-nav-pill {
        display:flex; align-items:center; gap:4px; padding:4px; border-radius:12px;
        background:${isDark ? "rgba(255,255,255,.03)" : "#FBFAF7"}; border:1px solid ${t.border};
      }
      .dl-nav-btn {
        background:none; border:none; cursor:pointer; width:34px; height:34px; border-radius:9px;
        color:${t.textMuted}; transition:all .2s; display:flex; align-items:center; justify-content:center;
      }
      .dl-nav-btn:hover { background:${t.hoverBg}; color:${t.gold}; }
      .dl-nav-label { font-size:11px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:${t.text}; min-width:110px; text-align:center; }
      .dl-nav-label.ano { min-width:64px; }
      .dl-btn-refresh {
        width:40px; height:40px; border-radius:11px; border:1px solid ${t.border}; cursor:pointer;
        background:${isDark ? "rgba(255,255,255,.04)" : "#fff"}; color:${t.textMuted}; display:flex; align-items:center; justify-content:center; transition:all .2s;
      }
      .dl-btn-refresh:hover { border-color:${t.gold}; color:${t.gold}; background:${t.hoverBg}; }

      .dl-kpi-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:14px; }
      @media(min-width:860px){ .dl-kpi-grid{ grid-template-columns:repeat(4,1fr); } }
      .dl-kpi-mini {
        background:${t.cardBg}; border:1px solid ${t.cardBorder}; border-radius:18px; padding:20px 18px;
        display:flex; flex-direction:column; gap:16px; cursor:pointer; position:relative; overflow:hidden;
        box-shadow:${isDark ? "0 14px 30px -24px rgba(0,0,0,.55)" : "0 14px 30px -24px rgba(21,21,23,.22)"};
        transition:transform .25s, box-shadow .25s, border-color .25s;
      }
      .dl-kpi-mini::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:var(--kpi-accent, ${AURA.gold}); opacity:.85; }
      .dl-kpi-mini:hover { transform:translateY(-3px); border-color:${t.cardHover}; box-shadow:${isDark ? "0 22px 40px -24px rgba(0,0,0,.65)" : "0 22px 40px -24px rgba(21,21,23,.28)"}; }
      .dl-kpi-mini-icon {
        width:42px; height:42px; border-radius:12px; background:var(--kpi-bg, rgba(200,162,90,.12));
        color:var(--kpi-accent, ${AURA.gold}); border:1px solid ${isDark ? "rgba(255,255,255,.06)" : "rgba(21,21,23,.05)"};
        display:flex; align-items:center; justify-content:center;
      }
      .dl-kpi-mini-label { font-size:10px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:${t.textMuted}; margin:0 0 6px; }
      .dl-kpi-mini-value { font-family:'Fraunces', Georgia, serif; font-size:clamp(1.1rem,2.6vw,1.45rem); font-weight:600; color:${t.text}; margin:0; line-height:1.1; }

      .dl-bottom-grid { display:grid; grid-template-columns:1fr; gap:16px; }
      @media(min-width:920px){ .dl-bottom-grid{ grid-template-columns:1.7fr 1fr; } }
      .dl-card-head { padding:20px 22px; border-bottom:1px solid ${t.border}; display:flex; align-items:center; gap:12px; }
      .dl-card-head-icon { width:38px; height:38px; border-radius:11px; background:${isDark ? "rgba(200,162,90,.12)" : "rgba(200,162,90,.10)"}; color:${t.gold}; border:1px solid ${isDark ? "rgba(217,174,94,.18)" : "rgba(200,162,90,.18)"}; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
      .dl-card-head-title { font-family:'Fraunces', Georgia, serif; font-size:1.05rem; font-weight:600; color:${t.text}; margin:0; letter-spacing:-.01em; }
      .dl-card-head-sub { font-size:11px; color:${t.textMuted}; margin:3px 0 0; }
      .dl-card-pad { padding:20px 22px; }

      .dl-summary { padding:24px 22px; display:flex; flex-direction:column; justify-content:space-between; min-height:100%; }
      .dl-summary-row { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:13px 0; border-bottom:1px solid ${t.border}; }
      .dl-summary-row:last-of-type { border-bottom:none; padding-bottom:0; }
      .dl-summary-label { font-size:11px; font-weight:600; color:${t.textSec}; }
      .dl-summary-value { font-family:'Fraunces', Georgia, serif; font-size:1rem; font-weight:600; color:${t.text}; }
      .dl-summary-row:last-of-type .dl-summary-label,
      .dl-summary-row:last-of-type .dl-summary-value { color:${isDark ? AURA.goldLight : AURA.goldDim}; font-weight:700; }
      .dl-summary-btn {
        margin-top:22px; width:100%; padding:14px 18px; border-radius:12px; border:none; cursor:pointer;
        background:linear-gradient(135deg, #232327, #0B0B0D); color:#fff;
        font-family:'Inter',sans-serif; font-size:11px; font-weight:700; letter-spacing:.1em; text-transform:uppercase;
        display:flex; align-items:center; justify-content:center; gap:8px; transition:all .25s;
        box-shadow:0 12px 24px -14px rgba(0,0,0,.55);
      }
      .dl-summary-btn:hover { transform:translateY(-1px); filter:brightness(1.08); }

      .dl-skel { background:linear-gradient(90deg, rgba(200,162,90,.08) 25%, rgba(200,162,90,.18) 50%, rgba(200,162,90,.08) 75%); background-size:400px 100%; animation:dl-shimmer 1.4s infinite; border-radius:10px; }
      .dl-footer { text-align:center; font-size:10px; font-weight:600; letter-spacing:.18em; text-transform:uppercase; color:${isDark ? "rgba(245,240,232,.18)" : "rgba(21,21,23,.28)"}; padding:22px 0 8px; }
    `}</style>
  );
}

export default function TesourariaDashboard({ embedded = false, isDark: isDarkProp }) {
  const navigate = useNavigate();
  const hoje = new Date();

  const [isDarkLocal, setIsDarkLocal] = useState(() => localStorage.getItem(THEME_KEY) === "dark");
  const isDark = embedded && typeof isDarkProp === "boolean" ? isDarkProp : isDarkLocal;
  const setIsDark = setIsDarkLocal;
  const t = theme(isDark);

  useEffect(() => { if (!embedded) localStorage.setItem(THEME_KEY, isDarkLocal ? "dark" : "light"); }, [isDarkLocal, embedded]);

  const [modo, setModo] = useState("mensal");
  const [mes, setMes] = useState(hoje.getMonth() + 1);
  const [ano, setAno] = useState(hoje.getFullYear());
  const [resumo, setResumo] = useState({ DIZIMO: 0, BRONZE: 0, PRATA: 0, OURO: 0 });
  const [movimentos, setMovimentos] = useState([]);
  const [loading, setLoading] = useState(true);

  const carregar = useCallback(async () => {
    try {
      setLoading(true);
      const params = modo === "mensal" ? { mes, ano } : { ano };
      const endpoint = modo === "mensal" ? "/tesouraria/relatorio-tesouraria" : "/tesouraria/listar";
      const res = await api.get(endpoint, { params });
      const dados = modo === "mensal" ? (res.data.registros || []) : (res.data || []);
      const calc = { DIZIMO: 0, BRONZE: 0, PRATA: 0, OURO: 0 };
      dados.forEach(r => {
        calc.DIZIMO += r.valorDizimo || 0;
        if (r.tipoOferta === "BRONZE") calc.BRONZE += r.valorOferta || 0;
        if (r.tipoOferta === "PRATA")  calc.PRATA  += r.valorOferta || 0;
        if (r.tipoOferta === "OURO")   calc.OURO   += r.valorOferta || 0;
      });
      setResumo(calc);
      const ordenados = [...dados].sort((a,b) => String(b.dataEntrada||"").localeCompare(String(a.dataEntrada||"")));
      setMovimentos(ordenados.slice(0, 8));
    } catch (err) {
      console.error("Erro ao carregar resumo:", err);
      setMovimentos([]);
    } finally {
      setLoading(false);
    }
  }, [modo, mes, ano]);

  useEffect(() => { carregar(); }, [carregar]);

  const irParaFiltro = (cat) => navigate("/tesouraria/relatorio", { state: { filtroInicial: cat } });

  const totalGeral = resumo.DIZIMO + resumo.BRONZE + resumo.PRATA + resumo.OURO;
  const totalOfertas = resumo.BRONZE + resumo.PRATA + resumo.OURO;
  const periodoLabel = modo === "mensal" ? `${MESES[mes - 1]} de ${ano}` : `Exercício ${ano}`;

  const dadosGrafico = [
    { tipo: "Dízimo", valor: resumo.DIZIMO, cor: AURA.gold },
    { tipo: "Bronze", valor: resumo.BRONZE, cor: AURA.bronze },
    { tipo: "Prata",  valor: resumo.PRATA,  cor: AURA.silver },
    { tipo: "Ouro",   valor: resumo.OURO,   cor: AURA.goldLight },
  ];

  const fmt = (v) => Number(v).toLocaleString("pt-BR", { minimumFractionDigits: 2 });

  return (
    <div className="dl-root">
      <GlobalStyles t={t} isDark={isDark} embedded={embedded} />
      <div className="dl-content">
        {!embedded && (
          <>
            <motion.header className="dl-header" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}>
              <div className="dl-header-left">
                <div className="dl-avatar-wrap">
                  <div className="dl-ring dl-pulse" style={{ width: 68, height: 68 }} />
                  <div className="dl-ring dl-pulse" style={{ width: 56, height: 56, animationDelay: ".9s" }} />
                  <div className="dl-avatar"><IEQCross size={34} /></div>
                </div>
                <div className="dl-title-block">
                  <p className="dl-eyebrow">Gestão financeira</p>
                  <h1 className="dl-title">IEQ <span>Financeiro</span></h1>
                  <p className="dl-subtitle">Tesouraria · Dashboard e indicadores</p>
                </div>
              </div>
              <div className="dl-header-actions">
                <button className="dl-btn-ico" onClick={() => setIsDark(!isDark)} aria-label="Alternar tema" title="Tema">
                  {isDark ? <Sun size={17} /> : <Moon size={17} />}
                </button>
                <button className="dl-btn-home" onClick={() => navigate("/tesouraria")}>
                  <Home size={14} /> <span className="dl-btn-label">Módulos</span>
                </button>
              </div>
            </motion.header>
            <div className="dl-divider"><div className="dl-divider-dot" /></div>
          </>
        )}
        <div className="dl-badge-center">
          <span className="dl-badge"><span className="dl-badge-dot dl-blink" /> Dados em tempo real</span>
        </div>

        <section className="dl-section">
          <div className="dl-section-head">
            <div>
              <p className="dl-eyebrow-sm">Resumo financeiro</p>
              <h2 className="dl-section-title">Visão geral do período</h2>
              <p className="dl-section-sub">Acompanhe os valores registrados e o comportamento das entradas.</p>
            </div>
          </div>

          <motion.div className="dl-hero" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4, delay: .08 }}>
            <div className="dl-hero-inner">
              <div>
                <div className="dl-hero-kicker"><Zap size={12} /> {periodoLabel}</div>
                <p className="dl-hero-label">Total recebido no período</p>
                {loading ? <div className="dl-skel" style={{ height: 52, width: 240, margin: "0 0 10px" }} /> : <p className="dl-big-num">R$ {fmt(totalGeral)}</p>}
                <p className="dl-hero-desc">Soma de dízimos e ofertas (bronze, prata e ouro) lançados no período selecionado.</p>
              </div>
              <div className="dl-hero-side">
                <div className="dl-hero-pill">
                  <span>Dízimos</span>
                  <strong>{loading ? "…" : `R$ ${fmt(resumo.DIZIMO)}`}</strong>
                </div>
                <div className="dl-hero-pill">
                  <span>Ofertas</span>
                  <strong>{loading ? "…" : `R$ ${fmt(totalOfertas)}`}</strong>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="dl-section">
          <div className="dl-section-head">
            <div>
              <p className="dl-eyebrow-sm">Filtro por período</p>
              <h2 className="dl-section-title">Período de análise</h2>
            </div>
          </div>
          <div className="dl-card dl-filter-card">
            <div className="dl-mode-bar">
              {["mensal", "anual"].map(m => (
                <button key={m} className={`dl-mode-btn ${modo === m ? "active" : ""}`} onClick={() => setModo(m)}>{m}</button>
              ))}
            </div>
            <div className="dl-filter-nav">
              {modo === "mensal" && (
                <div className="dl-nav-pill">
                  <button className="dl-nav-btn" onClick={() => setMes(p => p === 1 ? 12 : p - 1)} aria-label="Mês anterior"><ChevronLeft size={16} /></button>
                  <span className="dl-nav-label">{MESES[mes - 1]}</span>
                  <button className="dl-nav-btn" onClick={() => setMes(p => p === 12 ? 1 : p + 1)} aria-label="Próximo mês"><ChevronRight size={16} /></button>
                </div>
              )}
              <div className="dl-nav-pill">
                <button className="dl-nav-btn" onClick={() => setAno(p => p - 1)} aria-label="Ano anterior"><ChevronLeft size={16} /></button>
                <span className="dl-nav-label ano">{ano}</span>
                <button className="dl-nav-btn" onClick={() => setAno(p => p + 1)} aria-label="Próximo ano"><ChevronRight size={16} /></button>
              </div>
              <button className="dl-btn-refresh" onClick={carregar} aria-label="Atualizar" title="Atualizar">
                <RefreshCcw size={16} className={loading ? "dl-spin" : ""} />
              </button>
            </div>
          </div>
        </section>

        <section className="dl-section">
          <div className="dl-section-head">
            <div>
              <p className="dl-eyebrow-sm">Indicadores financeiros</p>
              <h2 className="dl-section-title">Entradas por categoria</h2>
              <p className="dl-section-sub">Toque em um indicador para ver o relatório com filtro.</p>
            </div>
          </div>
          <div className="dl-kpi-grid">
            <KpiCard titulo="Dízimos" valor={resumo.DIZIMO} icon={<Wallet size={18} />} accent={AURA.gold} loading={loading} onClick={() => irParaFiltro("TODOS")} />
            <KpiCard titulo="Ofertas Ouro" valor={resumo.OURO} icon={<Award size={18} />} accent={AURA.goldLight} loading={loading} onClick={() => irParaFiltro("OURO")} />
            <KpiCard titulo="Ofertas Prata" valor={resumo.PRATA} icon={<Award size={18} />} accent={AURA.silver} loading={loading} onClick={() => irParaFiltro("PRATA")} />
            <KpiCard titulo="Ofertas Bronze" valor={resumo.BRONZE} icon={<Award size={18} />} accent={AURA.bronze} loading={loading} onClick={() => irParaFiltro("BRONZE")} />
          </div>
        </section>

        <section className="dl-section">
          <div className="dl-bottom-grid">
            <div className="dl-card">
              <div className="dl-card-head">
                <div className="dl-card-head-icon"><TrendingUp size={16} /></div>
                <div>
                  <h3 className="dl-card-head-title">Fluxo por categoria</h3>
                  <p className="dl-card-head-sub">Comparativo de valores recebidos no período.</p>
                </div>
              </div>
              <div className="dl-card-pad">
                <div style={{ height: "clamp(240px, 48vw, 320px)" }}>
                  {loading ? (
                    <div className="dl-skel" style={{ height: "100%" }} />
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dadosGrafico} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "rgba(255,255,255,.08)" : "rgba(21,21,23,.08)"} />
                        <XAxis dataKey="tipo" axisLine={false} tickLine={false} tick={{ fill: t.textMuted, fontFamily: "Inter", fontWeight: 600, fontSize: 10 }} />
                        <YAxis hide />
                        <Tooltip
                          cursor={{ fill: isDark ? "rgba(200,162,90,.08)" : "rgba(200,162,90,.08)" }}
                          contentStyle={{ borderRadius: 12, border: `1px solid ${t.border}`, background: t.cardBg, fontFamily: "Inter", padding: "10px 14px", boxShadow: t.shadow, color: t.text }}
                          labelStyle={{ color: t.text, fontWeight: 700 }}
                          itemStyle={{ color: t.textSec }}
                          formatter={(v) => [`R$ ${fmt(v)}`, "Valor"]}
                        />
                        <Bar dataKey="valor" radius={[8, 8, 2, 2]} maxBarSize={52}>
                          {dadosGrafico.map((e, i) => <Cell key={i} fill={e.cor} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>

            <div className="dl-card">
              <div className="dl-card-head">
                <div className="dl-card-head-icon"><CircleDollarSign size={16} /></div>
                <div>
                  <h3 className="dl-card-head-title">Resumo do período</h3>
                  <p className="dl-card-head-sub">{periodoLabel}</p>
                </div>
              </div>
              <div className="dl-summary">
                <div>
                  {[
                    { label: "Dízimos recebidos", valor: resumo.DIZIMO },
                    { label: "Ofertas recebidas", valor: totalOfertas },
                    { label: "Total recebido", valor: totalGeral },
                  ].map(item => (
                    <div key={item.label} className="dl-summary-row">
                      <span className="dl-summary-label">{item.label}</span>
                      <span className="dl-summary-value">{loading ? "…" : `R$ ${fmt(item.valor)}`}</span>
                    </div>
                  ))}
                </div>
                <button className="dl-summary-btn" onClick={() => navigate("/tesouraria/relatorio")}>
                  Ver histórico e relatórios <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="dl-section">
          <div className="dl-section-head">
            <div>
              <p className="dl-eyebrow-sm">Histórico de movimentações</p>
              <h2 className="dl-section-title">Últimos lançamentos</h2>
              <p className="dl-section-sub">Entradas registradas no período selecionado.</p>
            </div>
          </div>
          <div className="dl-card">
            <div className="dl-card-head">
              <div className="dl-card-head-icon"><CalendarDays size={16} /></div>
              <div>
                <h3 className="dl-card-head-title">Movimentações recentes</h3>
                <p className="dl-card-head-sub">Visualização rápida. Para filtros completos, abra Relatórios.</p>
              </div>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 560 }}>
                <thead>
                  <tr style={{ background: isDark ? "rgba(255,255,255,.03)" : "rgba(21,21,23,.03)" }}>
                    {["Data", "Contribuinte", "Tipo", "Valor"].map(h => (
                      <th key={h} style={{ padding: "14px 18px", textAlign: h === "Valor" ? "right" : "left", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: t.textMuted, borderBottom: `1px solid ${t.border}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={4} style={{ padding: 24 }}><div className="dl-skel" style={{ height: 44, width: "100%" }} /></td></tr>
                  ) : movimentos.length === 0 ? (
                    <tr><td colSpan={4} style={{ padding: "28px 18px", textAlign: "center", color: t.textMuted, fontSize: 13 }}>Nenhuma movimentação encontrada neste período.</td></tr>
                  ) : movimentos.map((m, i) => {
                    const total = (m.valorDizimo || 0) + (m.valorOferta || 0);
                    const tipo = m.tipoOferta || (m.valorDizimo ? "DÍZIMO" : "—");
                    const data = m.dataEntrada ? new Date(m.dataEntrada + "T00:00:00").toLocaleDateString("pt-BR") : "—";
                    return (
                      <tr key={m.id || i} style={{ borderBottom: `1px solid ${t.border}` }}>
                        <td style={{ padding: "14px 18px", fontSize: 13, color: t.textSec, whiteSpace: "nowrap" }}>{data}</td>
                        <td style={{ padding: "14px 18px", fontSize: 13, color: t.text, fontWeight: 500 }}>{m.nomeDizimista || "—"}</td>
                        <td style={{ padding: "14px 18px" }}>
                          <span style={{ display: "inline-flex", padding: "5px 10px", borderRadius: 999, fontSize: 10, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", background: isDark ? "rgba(200,162,90,.12)" : "rgba(200,162,90,.10)", color: t.gold, border: `1px solid ${isDark ? "rgba(217,174,94,.22)" : "rgba(200,162,90,.22)"}` }}>
                            {tipo}
                          </span>
                        </td>
                        <td style={{ padding: "14px 18px", fontSize: 13, color: t.text, fontWeight: 700, textAlign: "right", whiteSpace: "nowrap" }}>R$ {fmt(total)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <p className="dl-footer">© {new Date().getFullYear()} IEQ Pituaçu · Tesouraria</p>
      </div>
    </div>
  );
}

function KpiCard({ titulo, valor, icon, accent, loading, onClick }) {
  return (
    <motion.button
      type="button"
      className="dl-kpi-mini"
      style={{ "--kpi-accent": accent, "--kpi-bg": `${accent}18`, textAlign: "left" }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: .985 }}
      onClick={onClick}
    >
      <div className="dl-kpi-mini-icon">{icon}</div>
      <div>
        <p className="dl-kpi-mini-label">{titulo}</p>
        {loading
          ? <div className="dl-skel" style={{ height: 22, width: 110 }} />
          : <p className="dl-kpi-mini-value">R$ {Number(valor).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</p>
        }
      </div>
    </motion.button>
  );
}
