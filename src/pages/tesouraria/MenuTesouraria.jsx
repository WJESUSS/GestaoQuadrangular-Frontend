import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Wallet, BarChart3, FileText, Users,
  TrendingUp, ShieldCheck, Sun, Moon, ChevronRight, Home,
} from "lucide-react";
import { PT as PORTAL, pastorTheme } from "../../theme/portalTheme";

/* ─── Tokens ───────────────────────────────────────────────────────────── */
const THEME_KEY = "theme";

// Paleta preta dos cards (fixa, independente do tema claro/escuro)
const BLACK = {
  top:    "#161619",
  bottom: "#08080A",
  line:   "rgba(255,255,255,.06)",
  gold:   "rgba(200,162,90,.18)",
  text:   "#F5F0E8",
  muted:  "rgba(245,240,232,.5)",
  sec:    "rgba(245,240,232,.68)",
};

/* ─── Logo ─────────────────────────────────────────────────────────────── */
function IEQCross({ size = 36 }) {
  return (
      <img
          src="/images/quadrangular.png"
          alt="Logo IEQ"
          style={{
            width: size, height: size,
            borderRadius: "50%", objectFit: "cover", display: "block",
          }}
      />
  );
}

/* ─── CSS Global ────────────────────────────────────────────────────────── */
function GlobalStyles({ t, isDark }) {
  return (
      <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@300;400;500;600&display=swap');

      @keyframes dl-spin  { to { transform: rotate(360deg); } }
      @keyframes dl-pulse { 0%,100%{opacity:.2;} 50%{opacity:.05;} }
      @keyframes dl-blink { 0%,100%{opacity:1;} 50%{opacity:.3;} }

      .dl-spin  { animation: dl-spin  1s linear infinite; }
      .dl-pulse { animation: dl-pulse 3s ease-in-out infinite; }
      .dl-blink { animation: dl-blink 2s ease-in-out infinite; }

      .dl-root {
        font-family: 'Inter', sans-serif;
        background: ${t.bg};
        color: ${t.text};
        min-height: 100vh;
        position: relative;
        overflow-x: hidden;
        padding-bottom: max(40px, env(safe-area-inset-bottom, 40px));
        transition: background .3s, color .3s;
        isolation: isolate;
      }
      .dl-glow {
        position: fixed; inset: 0; pointer-events: none; z-index: 0;
        background:
          radial-gradient(ellipse at 15% 0%, ${t.glow1} 0%, transparent 50%),
          radial-gradient(ellipse at 85% 100%, ${t.glow2} 0%, transparent 50%);
        transition: background .3s;
      }
      .dl-content {
        position: relative; z-index: 1;
        max-width: 1040px; margin: 0 auto;
        padding: 28px 18px 0;
      }
      @media(max-width: 420px) { .dl-content { padding: 18px 14px 0; } }

      /* ── Header ── */
      .dl-header {
        display: flex; align-items: center; justify-content: space-between;
        gap: 12px; margin-bottom: 26px; flex-wrap: wrap;
      }
      .dl-header-left {
        display: flex; align-items: center; gap: 14px;
        flex: 1; min-width: 0;
      }
      .dl-avatar-wrap { position: relative; flex-shrink: 0; }
      .dl-ring {
        position: absolute; border-radius: 50%;
        border: 1px solid rgba(200,162,90,.22);
        top: 50%; left: 50%; transform: translate(-50%,-50%);
      }
      .dl-avatar {
        width: 52px; height: 52px; border-radius: 50%;
        border: 1.5px solid rgba(200,162,90,.28);
        background: ${isDark ? "rgba(18,18,26,.99)" : "#fff"};
        display: flex; align-items: center; justify-content: center; overflow: hidden;
        position: relative; z-index: 1;
      }
      .dl-avatar img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }
      .dl-title-block { flex: 1; min-width: 0; }
      .dl-eyebrow {
        font-size: 9px; font-weight: 500; letter-spacing: .2em;
        text-transform: uppercase; color: rgba(200,162,90,.55);
        margin: 0 0 3px;
      }
      .dl-title {
        font-family: 'Fraunces', serif;
        font-size: clamp(17px, 4.5vw, 23px);
        font-weight: 500; color: ${t.text};
        margin: 0; line-height: 1.2; letter-spacing: .02em;
      }
      .dl-title span { color: ${PORTAL.gold}; }
      .dl-subtitle {
        font-size: 11px; font-weight: 300; color: ${t.textSec};
        margin: 3px 0 0; overflow: hidden;
        text-overflow: ellipsis; white-space: nowrap;
      }
      .dl-header-actions {
        display: flex; align-items: center; gap: 8px; flex-shrink: 0;
      }
      .dl-btn-ico {
        background: ${isDark ? "rgba(255,255,255,.04)" : "rgba(200,162,90,.06)"};
        border: 1px solid ${t.border};
        border-radius: 12px; width: 38px; height: 38px;
        cursor: pointer; display: flex; align-items: center; justify-content: center;
        color: ${t.textMuted}; transition: all .25s; flex-shrink: 0;
      }
      .dl-btn-ico:hover { border-color: ${PORTAL.gold}; color: ${PORTAL.gold}; }

      .dl-btn-home {
        display: flex; align-items: center; gap: 7px;
        height: 38px; padding: 0 18px; border-radius: 100px; border: none;
        cursor: pointer;
        background: linear-gradient(135deg, ${PORTAL.goldStrong}, ${PORTAL.gold});
        color: #0A0A0F; font-family: 'Inter', sans-serif;
        font-size: 10px; font-weight: 600; letter-spacing: .14em;
        text-transform: uppercase; transition: all .3s; flex-shrink: 0;
        box-shadow: 0 6px 20px rgba(200,162,90,.25);
      }
      .dl-btn-home:hover { transform: translateY(-1px); box-shadow: 0 10px 28px rgba(200,162,90,.32); }
      @media(max-width: 380px) {
        .dl-btn-home { width: 38px; padding: 0; justify-content: center; }
        .dl-btn-home .dl-btn-label { display: none; }
      }

      /* ── Divider + Badge ── */
      .dl-divider {
        display: flex; align-items: center; gap: 10px; margin: 0 0 22px;
      }
      .dl-divider::before {
        content: ''; flex: 1; height: 1px;
        background: linear-gradient(to right, transparent, ${PORTAL.gold});
      }
      .dl-divider::after {
        content: ''; flex: 1; height: 1px;
        background: linear-gradient(to left, transparent, ${PORTAL.gold});
      }
      .dl-divider-dot { width: 5px; height: 5px; border-radius: 50%; background: ${PORTAL.gold}; }

      .dl-badge {
        display: inline-flex; align-items: center; gap: 7px;
        background: rgba(200,162,90,.07);
        border: 1px solid rgba(200,162,90,.2);
        border-radius: 100px; padding: 8px 18px;
        font-size: 10px; font-weight: 500; letter-spacing: .1em;
        text-transform: uppercase; color: ${PORTAL.gold};
        white-space: nowrap;
      }
      .dl-badge-dot { width: 5px; height: 5px; border-radius: 50%; background: ${PORTAL.gold}; }
      .dl-badge-center { display: flex; justify-content: center; margin-bottom: 24px; }

      .dl-section-hd {
        display: flex; align-items: center; gap: 10px; margin-bottom: 14px;
      }
      .dl-section-title {
        font-family: 'Fraunces', serif;
        font-size: 15px; font-weight: 500; color: ${t.text};
      }

      .dl-divider-line {
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(200,162,90,.15), transparent);
        margin: 2px 0;
      }
      .dl-footer {
        text-align: center;
        font-size: 9px; font-weight: 500; letter-spacing: .18em;
        text-transform: uppercase;
        color: ${isDark ? "rgba(245,240,232,.12)" : "rgba(26,16,8,.15)"};
        padding: 16px 0 24px;
      }

      /* ── Hero ── */
      .mt-hero {
        background: linear-gradient(135deg, ${PORTAL.goldStrong}, ${PORTAL.gold});
        border: 1px solid rgba(21,21,23,.10);
        border-radius: 22px; padding: 26px 22px; margin-bottom: 22px;
        position: relative; overflow: hidden;
        box-shadow: 0 18px 40px rgba(0,0,0,.28);
      }
      .mt-hero-stripes {
        position: absolute; inset: 0; pointer-events: none;
        background-image: repeating-linear-gradient(
          -55deg, rgba(0,0,0,.035) 0 8px, transparent 8px 16px
        );
      }
      .mt-hero-inner { position: relative; z-index: 1; }
      .mt-hero .dl-badge {
        background: rgba(21,21,23,.10);
        border-color: rgba(21,21,23,.18);
        color: ${PORTAL.black};
      }
      .mt-hero-title {
        font-family: 'Fraunces', serif;
        font-size: clamp(22px, 5.5vw, 32px);
        font-weight: 600; color: ${PORTAL.black}; margin: 12px 0 8px; line-height: 1.15;
      }
      .mt-hero-desc {
        font-size: 12px; font-weight: 400; color: rgba(21,21,23,.72);
        max-width: 460px; line-height: 1.65; margin: 0;
      }

      /* ── Grid de módulos ── */
      .mt-grid {
        display: grid; grid-template-columns: 1fr;
        gap: 12px; margin-bottom: 22px;
      }
      @media(min-width: 480px) { .mt-grid { grid-template-columns: repeat(2, 1fr); } }
      @media(min-width: 860px) { .mt-grid { grid-template-columns: repeat(3, 1fr); gap: 16px; } }

      /* ── Cards pretos ── */
      .mt-card {
        background: linear-gradient(160deg, ${BLACK.top} 0%, ${BLACK.bottom} 100%);
        border: 1px solid ${BLACK.line};
        border-radius: 22px; padding: 22px 20px;
        display: flex; flex-direction: column; gap: 10px;
        cursor: pointer; position: relative; overflow: hidden;
        color: ${BLACK.text};
        box-shadow:
          0 1px 0 rgba(255,255,255,.05) inset,
          0 16px 36px rgba(0,0,0,.45);
        transition: border-color .35s, box-shadow .35s;
      }
      /* linha dourada no topo */
      .mt-card::before {
        content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
        background: var(--card-grad); opacity: .55; transition: opacity .35s;
      }
      /* brilho suave no canto */
      .mt-card::after {
        content: ''; position: absolute; top: -45%; right: -30%;
        width: 170px; height: 170px; border-radius: 50%; pointer-events: none;
        background: radial-gradient(circle, rgba(200,162,90,.14), transparent 70%);
        transition: opacity .35s; opacity: .7;
      }
      .mt-card:hover {
        border-color: rgba(200,162,90,.38);
        box-shadow:
          0 1px 0 rgba(255,255,255,.07) inset,
          0 22px 48px rgba(0,0,0,.6);
      }
      .mt-card:hover::before { opacity: 1; }
      .mt-card:hover::after  { opacity: 1; }

      .mt-card-icon {
        width: 46px; height: 46px; border-radius: 13px;
        border: 1px solid ${BLACK.line};
        display: flex; align-items: center; justify-content: center;
        position: relative; z-index: 1;
      }
      .mt-card-label {
        font-size: 9px; font-weight: 600; letter-spacing: .2em;
        text-transform: uppercase; color: ${BLACK.muted}; margin: 0;
        position: relative; z-index: 1;
      }
      .mt-card-title {
        font-family: 'Fraunces', serif;
        font-size: 18px; font-weight: 500; color: ${BLACK.text}; margin: 0;
        position: relative; z-index: 1;
      }
      .mt-card-desc {
        font-size: 12px; font-weight: 300; color: ${BLACK.sec};
        line-height: 1.65; margin: 0; flex: 1;
        position: relative; z-index: 1;
      }
      .mt-card-foot {
        display: flex; align-items: center; justify-content: space-between;
        margin-top: 4px; padding-top: 12px;
        border-top: 1px solid ${BLACK.line};
        position: relative; z-index: 1;
      }
      .mt-card-tag {
        font-size: 9px; font-weight: 600; letter-spacing: .16em;
        text-transform: uppercase; color: ${BLACK.muted};
        transition: color .3s;
      }
      .mt-card-arrow { color: ${BLACK.muted}; transition: transform .3s, color .3s; flex-shrink: 0; }
      .mt-card:hover .mt-card-tag   { color: ${PORTAL.gold}; }
      .mt-card:hover .mt-card-arrow { transform: translateX(4px); color: ${PORTAL.gold}; }
    `}</style>
  );
}

/* ─── Componente Principal ─────────────────────────────────────────────── */
export default function MenuTesouraria() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(
      () => localStorage.getItem(THEME_KEY) === "dark"
  );

  const t = pastorTheme(isDark);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  const modulos = [
    {
      id: "lancamento",
      label: "Gestão de Entradas",
      title: "Lançamento",
      desc: "Registro de dízimos e ofertas em tempo real.",
      icon: <Wallet size={20} />,
      page: "/tesouraria/lancamento",
      color: PORTAL.gold,
      gradient: `${PORTAL.goldInk}, ${PORTAL.gold}`,
    },
    {
      id: "dashboard",
      label: "Visão Geral",
      title: "Dashboard",
      desc: "Indicadores de desempenho e KPIs financeiros.",
      icon: <BarChart3 size={20} />,
      page: "/tesouraria/dashboard",
      color: PORTAL.goldStrong,
      gradient: `${PORTAL.goldInk}, ${PORTAL.gold}`,
    },
    {
      id: "relatorio",
      label: "Documentação",
      title: "Relatório",
      desc: "Exportação executiva de dados em PDF.",
      icon: <FileText size={20} />,
      page: "/tesouraria/relatorio",
      color: PORTAL.gold,
      gradient: `${PORTAL.goldInk}, ${PORTAL.gold}`,
    },
    {
      id: "dizimistas",
      label: "Fidelidade",
      title: "Dizimistas",
      desc: "Monitoramento de contribuintes ativos e pendentes.",
      icon: <Users size={20} />,
      page: "/tesouraria/dizimistas",
      color: PORTAL.gold,
      gradient: `${PORTAL.goldInk}, ${PORTAL.gold}`,
    },
    {
      id: "comparativo",
      label: "Análise de Dados",
      title: "Comparativo",
      desc: "Evolução mensal e histórico anual consolidado.",
      icon: <TrendingUp size={20} />,
      page: "/tesouraria/comparativo",
      color: PORTAL.goldStrong,
      gradient: `${PORTAL.goldStrong}, ${PORTAL.gold}`,
    },
  ];

  return (
      <div className="dl-root">
        <GlobalStyles t={t} isDark={isDark} />
        <div className="dl-glow" />

        <div className="dl-content">

          {/* ── Header ── */}
          <motion.header
              className="dl-header"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .4 }}
          >
            <div className="dl-header-left">
              <div className="dl-avatar-wrap">
                <div className="dl-ring dl-pulse" style={{ width: 50, height: 70 }} />
                <div className="dl-ring dl-pulse" style={{ width: 56, height: 56, animationDelay: ".9s" }} />
                <div className="dl-avatar">
                  <IEQCross size={34} />
                </div>
              </div>
              <div className="dl-title-block">
                <p className="dl-eyebrow">Gestão Financeira</p>
                <h1 className="dl-title">IEQ <span>Pituaçu</span></h1>
                <p className="dl-subtitle">Tesouraria · Painel de Módulos</p>
              </div>
            </div>

            <div className="dl-header-actions">
              <button className="dl-btn-ico" onClick={() => setIsDark(!isDark)} title="Tema">
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>
              <button className="dl-btn-home" onClick={() => navigate("/")}>
                <Home size={14} /> <span className="dl-btn-label">Início</span>
              </button>
            </div>
          </motion.header>

          {/* ── Divider + Badge ── */}
          <div className="dl-divider"><div className="dl-divider-dot" /></div>
          <div className="dl-badge-center">
          <span className="dl-badge">
            <ShieldCheck size={11} />
            <strong style={{ color: t.text, fontWeight: 600 }}>Sistema Seguro</strong>
          </span>
          </div>

          {/* ── Hero ── */}
          <motion.div
              className="mt-hero"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .4, delay: .1 }}
          >
            <div className="mt-hero-stripes" />
            <div className="mt-hero-inner">
            <span className="dl-badge" style={{ fontSize: 9, padding: "4px 11px" }}>
              <TrendingUp size={10} /> Módulos disponíveis
            </span>
              <h2 className="mt-hero-title">Selecione uma área</h2>
              <p className="mt-hero-desc">
                Gerenciamento completo das finanças da célula e da congregação: lançamentos,
                relatórios, dizimistas e indicadores em um só lugar.
              </p>
            </div>
          </motion.div>

          {/* ── Módulos ── */}
          <div className="dl-section-hd">
            <span className="dl-section-title">Módulos da Tesouraria</span>
          </div>

          <div className="mt-grid">
            {modulos.map((m, i) => (
                <motion.div
                    key={m.id}
                    className="mt-card"
                    style={{ "--card-grad": `linear-gradient(90deg, ${m.gradient})` }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: .35, delay: i * 0.06 }}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: .97 }}
                    onClick={() => navigate(m.page)}
                >
                  <div className="mt-card-icon" style={{ background: `${m.color}1F`, color: m.color }}>
                    {m.icon}
                  </div>
                  <p className="mt-card-label">{m.label}</p>
                  <h3 className="mt-card-title">{m.title}</h3>
                  <p className="mt-card-desc">{m.desc}</p>
                  <div className="mt-card-foot">
                    <span className="mt-card-tag">Acessar</span>
                    <ChevronRight size={16} className="mt-card-arrow" />
                  </div>
                </motion.div>
            ))}
          </div>

          <div className="dl-divider-line" style={{ margin: "8px 0 16px" }} />
          <p className="dl-footer">© {new Date().getFullYear()} IEQ Pituaçu — Tesouraria</p>
        </div>
      </div>
  );
}