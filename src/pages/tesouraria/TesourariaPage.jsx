import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import {
  BarChart2, DollarSign, FileText, Users,
  TrendingUp, ArrowLeft, LogOut, Sun, Moon,
  Church, ChevronRight,
} from "lucide-react";

import TesourariaDashboard   from "./TesourariaDashboard.jsx";
import TesourariaLancamento  from "./TesourariaLancamento.jsx";
import TesourariaRelatorio   from "./TesourariaRelatorio.jsx";
import TesourariaDizimistas  from "./TesourariaDizimistas.jsx";
import TesourariaComparativo from "./TesourariaComparativo.jsx";
import RelatorioCultos       from "../pastor/RelatorioCultos.jsx";
import { AURA, theme } from "../heroTheme";

function GlobalStyles({ tk, isDark }) {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@300;400;500;600;700&display=swap');
      *, *::before, *::after { box-sizing: border-box; }
      @keyframes tp-fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      @keyframes tp-pulse  { 0%,100%{opacity:.28} 50%{opacity:.08} }

      .tp-root {
        font-family: 'Inter', sans-serif;
        background: ${tk.bg};
        color: ${tk.text};
        min-height: 100vh; min-height: 100dvh;
        overflow-x: hidden; position: relative; isolation: isolate;
        transition: background .35s, color .35s;
        padding-bottom: max(56px, env(safe-area-inset-bottom, 56px));
      }
      .tp-root::before {
        content:""; position:fixed; inset:0; pointer-events:none; z-index:0;
        background:
          radial-gradient(ellipse 70% 50% at 8% -5%, ${tk.glow1} 0%, transparent 60%),
          radial-gradient(ellipse 55% 45% at 92% 100%, ${tk.glow2} 0%, transparent 60%);
      }
      .tp-content { position:relative; z-index:1; max-width:1040px; margin:0 auto; padding:24px 16px 0; }
      @media (min-width:640px){ .tp-content{ padding:32px 24px 0; } }

      .tp-nav {
        display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;
        margin-bottom:28px; background:${tk.headerBg};
        border:1px solid ${tk.border}; border-radius:20px;
        padding:14px 18px; backdrop-filter:blur(24px); -webkit-backdrop-filter:blur(24px);
        box-shadow: ${tk.shadow}; position:relative; overflow:hidden;
      }
      .tp-nav::before {
        content:''; position:absolute; top:0; left:0; right:0; height:2px;
        background: linear-gradient(90deg, transparent, ${AURA.gold}, ${AURA.goldLight}, transparent);
        opacity:.9;
      }
      .tp-nav-left { display:flex; align-items:center; gap:14px; min-width:0; }
      .tp-nav-right { display:flex; align-items:center; gap:8px; flex-shrink:0; }

      .tp-logo-wrap { position:relative; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; }
      .tp-logo-ring {
        position:absolute; border-radius:50%; border:1px solid ${isDark ? "rgba(217,174,94,.28)" : "rgba(200,162,90,.35)"};
        top:50%; left:50%; transform:translate(-50%,-50%); animation:tp-pulse 3s ease-in-out infinite;
      }
      .tp-logo-inner {
        width:48px; height:48px; border-radius:50%;
        background:${isDark ? "#0F1B2D" : "#fff"};
        border:1.5px solid ${isDark ? "rgba(217,174,94,.35)" : "rgba(200,162,90,.45)"};
        display:flex; align-items:center; justify-content:center; position:relative; z-index:1; overflow:hidden;
        box-shadow:0 6px 16px -8px rgba(0,0,0,.35);
      }
      .tp-logo-inner img { width:100%; height:100%; object-fit:cover; border-radius:50%; display:block; }

      .tp-eyebrow {
        font-size:9px; font-weight:700; letter-spacing:.22em; text-transform:uppercase;
        color:${isDark ? "rgba(217,174,94,.72)" : AURA.goldDim}; margin:0 0 3px;
      }
      .tp-nav-title {
        font-family:'Fraunces', Georgia, serif; font-size:clamp(17px,3.8vw,22px);
        font-weight:600; color:${tk.text}; margin:0; letter-spacing:-.01em; line-height:1.15;
      }
      .tp-nav-title span { color:${tk.gold}; }
      .tp-nav-sub {
        font-size:11px; font-weight:400; color:${tk.textMuted}; margin:3px 0 0; letter-spacing:.02em;
        white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
      }

      .tp-btn-ico {
        width:38px; height:38px; border-radius:11px; cursor:pointer;
        background:${isDark ? "rgba(255,255,255,.04)" : "rgba(200,162,90,.06)"};
        border:1px solid ${tk.border}; display:flex; align-items:center; justify-content:center;
        color:${tk.textMuted}; transition:all .25s; flex-shrink:0;
      }
      .tp-btn-ico:hover { border-color:${tk.gold}; color:${tk.gold}; background:${tk.hoverBg}; transform:translateY(-1px); }

      .tp-btn-back {
        display:inline-flex; align-items:center; gap:7px; padding:0 16px; height:38px; border-radius:11px;
        border:1px solid ${tk.border}; cursor:pointer;
        background:${isDark ? "rgba(255,255,255,.04)" : "#fff"};
        color:${tk.textSec}; font-family:'Inter',sans-serif; font-size:11px; font-weight:700;
        letter-spacing:.08em; text-transform:uppercase; transition:all .25s; flex-shrink:0;
      }
      .tp-btn-back:hover { border-color:${tk.gold}; color:${tk.gold}; background:${tk.hoverBg}; }

      .tp-btn-exit {
        display:inline-flex; align-items:center; gap:7px; padding:0 18px; height:38px; border-radius:11px; border:none;
        cursor:pointer; background:linear-gradient(135deg, #232327, #0B0B0D);
        color:#fff; font-family:'Inter',sans-serif; font-size:11px; font-weight:700;
        letter-spacing:.08em; text-transform:uppercase; transition:all .25s; flex-shrink:0;
        box-shadow:0 10px 22px -12px rgba(0,0,0,.55);
      }
      .tp-btn-exit:hover { transform:translateY(-1px); filter:brightness(1.08); }

      .tp-divider { display:flex; align-items:center; gap:12px; margin:0 0 26px; }
      .tp-divider::before, .tp-divider::after { content:''; flex:1; height:1px; }
      .tp-divider::before { background:linear-gradient(to right, transparent, ${AURA.gold}); }
      .tp-divider::after  { background:linear-gradient(to left,  transparent, ${AURA.gold}); }
      .tp-divider-dot { width:6px; height:6px; border-radius:2px; background:${AURA.gold}; transform:rotate(45deg); }

      .tp-badge {
        display:inline-flex; align-items:center; gap:8px;
        background:${isDark ? "rgba(200,162,90,.10)" : "rgba(200,162,90,.10)"};
        border:1px solid ${isDark ? "rgba(217,174,94,.28)" : "rgba(200,162,90,.28)"};
        border-radius:999px; padding:8px 16px;
        font-size:10px; font-weight:700; letter-spacing:.16em; text-transform:uppercase; color:${tk.gold};
      }
      .tp-badge-dot { width:6px; height:6px; border-radius:50%; background:${AURA.gold}; box-shadow:0 0 0 4px rgba(200,162,90,.12); }

      .tp-intro { margin-bottom:26px; animation:tp-fadeUp .45s ease; }
      .tp-intro h2 {
        font-family:'Fraunces', Georgia, serif; font-size:clamp(1.7rem,4.8vw,2.5rem);
        font-weight:600; color:${tk.text}; margin:0 0 6px; letter-spacing:-.02em; line-height:1.1;
      }
      .tp-intro p { font-size:14px; font-weight:400; color:${tk.textMuted}; margin:0; line-height:1.6; }

      .tp-grid {
        display:grid; grid-template-columns:repeat(2, 1fr); gap:14px; margin-bottom:28px;
      }
      @media (min-width:560px) { .tp-grid { grid-template-columns:repeat(3, 1fr); gap:16px; } }

      .tp-card {
        background:${tk.cardBg}; border:1px solid ${tk.cardBorder}; border-radius:18px; cursor:pointer;
        display:flex; flex-direction:column; padding:22px 18px; gap:14px;
        transition:all .3s cubic-bezier(.4,0,.2,1);
        position:relative; overflow:hidden; animation:tp-fadeUp .45s ease both;
        box-shadow:${isDark ? "0 10px 24px -18px rgba(0,0,0,.6)" : "0 12px 28px -22px rgba(21,21,23,.28)"};
        -webkit-tap-highlight-color:transparent;
      }
      .tp-card::before {
        content:''; position:absolute; top:0; left:0; right:0; height:3px;
        background:linear-gradient(90deg, ${AURA.goldInk}, ${AURA.gold}, ${AURA.goldLight});
        opacity:0; transition:opacity .3s;
      }
      .tp-card:hover {
        transform:translateY(-4px); border-color:${tk.cardHover};
        box-shadow:${isDark ? "0 20px 40px -20px rgba(0,0,0,.7)" : "0 22px 42px -24px rgba(21,21,23,.28)"};
      }
      .tp-card:hover::before { opacity:1; }
      .tp-card:active { transform:scale(.985); }

      .tp-card-icon {
        width:46px; height:46px; border-radius:13px;
        display:flex; align-items:center; justify-content:center;
        border:1px solid ${isDark ? "rgba(255,255,255,.06)" : "rgba(21,21,23,.06)"};
      }
      .tp-card-name {
        font-family:'Fraunces', Georgia, serif; font-size:17px; font-weight:600;
        color:${tk.text}; margin:0 0 4px; line-height:1.2; letter-spacing:-.01em;
      }
      .tp-card-desc { font-size:11px; font-weight:600; letter-spacing:.1em; text-transform:uppercase; color:${tk.textMuted}; margin:0; }
      .tp-card-arrow {
        margin-top:auto; display:flex; align-items:center; gap:6px;
        font-size:10px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:${tk.gold};
        opacity:.7; transition:opacity .25s, transform .25s;
      }
      .tp-card:hover .tp-card-arrow { opacity:1; transform:translateX(2px); }

      .tp-card-exit { border-style:dashed; background:${isDark ? "rgba(255,255,255,.02)" : "rgba(255,255,255,.65)"}; align-items:center; justify-content:center; gap:8px; min-height:150px; }
      .tp-card-exit:hover { border-color:${tk.gold}; }

      .tp-module-wrap {
        background:${tk.cardBg}; border:1px solid ${tk.cardBorder}; border-radius:20px; overflow:hidden;
        box-shadow:${tk.shadow}; position:relative; animation:tp-fadeUp .35s ease;
      }
      .tp-module-wrap::before {
        content:''; position:absolute; top:0; left:0; right:0; height:2px;
        background:linear-gradient(90deg, transparent, ${AURA.gold}, transparent); opacity:.85;
      }
      .tp-module-inner { padding:20px 16px; }
      @media (min-width:640px) { .tp-module-inner { padding:28px 24px; } }

      .tp-footer {
        text-align:center; margin-top:28px;
        font-size:10px; font-weight:600; letter-spacing:.18em; text-transform:uppercase;
        color:${isDark ? "rgba(245,240,232,.18)" : "rgba(21,21,23,.28)"};
      }
    `}</style>
  );
}

function IEQLogo({ size = 32 }) {
  return (
    <img
      src="/images/quadrangular.png"
      alt="IEQ"
      style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover", display: "block" }}
    />
  );
}

export default function TesourariaPage() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [isDark, setIsDark] = useState(() => localStorage.getItem("theme") === "dark");

  const tk     = theme(isDark);
  const isHome = location.pathname === "/tesouraria" || location.pathname === "/tesouraria/";

  useEffect(() => { localStorage.setItem("theme", isDark ? "dark" : "light"); }, [isDark]);

  const handleLogout = () => { localStorage.clear(); navigate("/login"); };

  const cards = [
    { nome: "Dashboard",   desc: "Análise geral",      icon: <BarChart2  size={20} />, cor: AURA.gold,  rota: "dashboard",   bg: "rgba(200,162,90,.12)" },
    { nome: "Lançamento",  desc: "Gestão de fluxo",    icon: <DollarSign size={20} />, cor: AURA.green, rota: "lancamento",  bg: "rgba(30,122,70,.10)" },
    { nome: "Relatório",   desc: "Exportar e docs",    icon: <FileText   size={20} />, cor: AURA.gold,  rota: "relatorio",   bg: "rgba(200,162,90,.12)" },
    { nome: "Dizimistas",  desc: "Base de dados",      icon: <Users      size={20} />, cor: AURA.ink,   rota: "dizimistas",  bg: "rgba(21,21,23,.07)" },
    { nome: "Comparativo", desc: "Evolução anual",     icon: <TrendingUp size={20} />, cor: AURA.gold,  rota: "comparativo", bg: "rgba(200,162,90,.12)" },
    { nome: "Rel. Cultos", desc: "Presença e relatório", icon: <Church   size={20} />, cor: AURA.ink,   rota: "cultos",      bg: isDark ? "rgba(255,255,255,.06)" : "rgba(21,21,23,.06)" },
  ];

  return (
    <div className="tp-root">
      <GlobalStyles tk={tk} isDark={isDark} />
      <div className="tp-content">
        <nav className="tp-nav">
          <div className="tp-nav-left">
            <div className="tp-logo-wrap">
              <div className="tp-logo-ring" style={{ width: 62, height: 62 }} />
              <div className="tp-logo-ring" style={{ width: 48, height: 48, animationDelay: ".9s" }} />
              <div className="tp-logo-inner">
                <IEQLogo size={48} />
              </div>
            </div>
            <div style={{ minWidth: 0 }}>
              <p className="tp-eyebrow">Módulo financeiro</p>
              <h1 className="tp-nav-title">IEQ <span>Tesouraria</span></h1>
              <p className="tp-nav-sub">Gestão financeira · Pituaçu</p>
            </div>
          </div>

          <div className="tp-nav-right">
            <button className="tp-btn-ico" onClick={() => setIsDark(!isDark)} aria-label="Alternar tema" title="Alternar tema">
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            {!isHome && (
              <button className="tp-btn-back" onClick={() => navigate("/tesouraria")}>
                <ArrowLeft size={13} /> Voltar
              </button>
            )}
            <button className="tp-btn-exit" onClick={handleLogout}>
              <LogOut size={13} /> Sair
            </button>
          </div>
        </nav>

        <div className="tp-divider"><div className="tp-divider-dot" /></div>

        {isHome ? (
          <>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 22 }}>
              <span className="tp-badge">
                <span className="tp-badge-dot" />
                Tesouraria
              </span>
            </div>

            <div className="tp-intro">
              <h2>Módulos financeiros</h2>
              <p>Selecione uma área para registrar, acompanhar e analisar a movimentação da igreja.</p>
            </div>

            <div className="tp-grid">
              {cards.map((card, i) => (
                <button
                  key={card.rota}
                  type="button"
                  className="tp-card"
                  style={{ animationDelay: `${i * 0.06}s`, textAlign: "left" }}
                  onClick={() => navigate(card.rota)}
                >
                  <div className="tp-card-icon" style={{ background: card.bg, color: isDark ? AURA.goldLight : card.cor }}>
                    {card.icon}
                  </div>
                  <div>
                    <p className="tp-card-name">{card.nome}</p>
                    <p className="tp-card-desc">{card.desc}</p>
                  </div>
                  <div className="tp-card-arrow">
                    Acessar <ChevronRight size={12} />
                  </div>
                </button>
              ))}

              <button
                type="button"
                className="tp-card tp-card-exit"
                style={{ animationDelay: `${cards.length * 0.06}s` }}
                onClick={() => navigate("/")}
              >
                <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: tk.textSec, margin: 0 }}>
                  Voltar ao início
                </p>
                <p style={{ fontSize: 11, color: tk.textMuted, margin: 0 }}>Sair do módulo</p>
              </button>
            </div>

            <p className="tp-footer">© {new Date().getFullYear()} IEQ Pituaçu · Sistema Eclesiástico</p>
          </>
        ) : (
          <div style={{ animation: "tp-fadeUp .35s ease" }}>
            <Routes>
              <Route path="dashboard"   element={<TesourariaDashboard  isDark={isDark} embedded />} />
              <Route path="lancamento"  element={<TesourariaLancamento isDark={isDark} embedded />} />
              <Route path="relatorio"   element={<TesourariaRelatorio  isDark={isDark} embedded />} />
              <Route path="dizimistas"  element={<TesourariaDizimistas isDark={isDark} embedded />} />
              <Route path="comparativo" element={<TesourariaComparativo isDark={isDark} embedded />} />
              <Route path="cultos"      element={<RelatorioCultos isDark={isDark} />} />
            </Routes>
          </div>
        )}
      </div>
    </div>
  );
}
