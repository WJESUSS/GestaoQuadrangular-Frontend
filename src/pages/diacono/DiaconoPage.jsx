import React, { useState, useEffect } from "react";
import { Sun, Moon, LogOut, ChevronRight } from "lucide-react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import api from "../../services/api.js";
import { getFotoUrl } from "../../utils/foto.js";
import RegistroCulto from "./RegistroCulto.jsx";
import BoasVindas from "../../components/BoasVindas.jsx";
import { AURA, theme } from "../heroTheme";

function GlobalStyles({ t, isDark }) {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@300;400;500;600;700&display=swap');
      *, *::before, *::after { box-sizing: border-box; }
      @keyframes sec-pulse { 0%,100%{opacity:.28;} 50%{opacity:.08;} }

      .sec-root {
        font-family: 'Inter', sans-serif;
        background: ${t.bg}; color: ${t.text};
        min-height: 100dvh; display: flex; flex-direction: column;
        position: relative; overflow-x: hidden;
        transition: background .35s, color .3s; isolation: isolate;
      }
      .sec-root::before {
        content:""; position:fixed; inset:0; pointer-events:none; z-index:0;
        background:
          radial-gradient(ellipse 75% 55% at 8% -5%, ${t.glow1} 0%, transparent 60%),
          radial-gradient(ellipse 55% 45% at 92% 105%, ${t.glow2} 0%, transparent 60%);
      }
      .sec-header {
        position: sticky; top: 0; z-index: 50;
        background: ${t.headerBg};
        border-bottom: 1px solid ${t.border};
        backdrop-filter: blur(24px) saturate(1.2);
        -webkit-backdrop-filter: blur(24px) saturate(1.2);
        display: flex; align-items: center; justify-content: space-between;
        padding: 0 16px; height: 64px; gap: 12px;
        transition: background .35s, border-color .3s;
      }
      @media(min-width:480px){ .sec-header{ padding:0 22px; height:68px; } }
      .sec-header-line {
        height: 2px; position: sticky; top: 64px; z-index: 49;
        background: linear-gradient(90deg, transparent 0%, ${AURA.goldInk} 18%, ${AURA.gold} 50%, ${AURA.goldInk} 82%, transparent 100%);
        flex-shrink: 0; opacity: .9;
      }
      @media(min-width:480px){ .sec-header-line{ top:68px; } }

      .sec-hdr-left  { display:flex; align-items:center; gap:12px; min-width:0; flex:1; overflow:hidden; }
      .sec-hdr-right { display:flex; align-items:center; gap:8px; flex-shrink:0; }

      .sec-avatar-wrap { position:relative; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; }
      .sec-ring {
        position:absolute; border-radius:50%;
        border:1px solid ${isDark ? "rgba(217,174,94,.28)" : "rgba(200,162,90,.35)"};
        top:50%; left:50%; transform:translate(-50%,-50%);
      }
      .sec-pulse { animation: sec-pulse 3s ease-in-out infinite; }
      .sec-avatar {
        width:40px; height:40px; border-radius:50%;
        border:1.5px solid ${isDark ? "rgba(217,174,94,.35)" : "rgba(200,162,90,.45)"};
        background:${isDark ? "#0F1B2D" : "#fff"};
        display:flex; align-items:center; justify-content:center; overflow:hidden;
        position:relative; z-index:1;
        font-family:'Fraunces', Georgia, serif; font-weight:600; font-size:16px; color:${t.gold};
        box-shadow:0 6px 16px -10px rgba(0,0,0,.35);
      }
      .sec-avatar img { width:100%; height:100%; object-fit:cover; border-radius:50%; }
      @media(min-width:480px){ .sec-avatar{ width:46px; height:46px; font-size:17px; } }

      .sec-title-block { min-width:0; overflow:hidden; }
      .sec-eyebrow {
        font-size:9px; font-weight:700; letter-spacing:.22em; text-transform:uppercase;
        color:${isDark ? "rgba(217,174,94,.72)" : AURA.goldDim}; margin:0 0 2px;
        white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
      }
      .sec-title {
        font-family:'Fraunces', Georgia, serif; font-size:clamp(16px,3.8vw,22px);
        font-weight:600; color:${t.text}; margin:0; line-height:1.15; letter-spacing:-.01em;
        white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
      }
      .sec-title span { color:${t.gold}; }
      .sec-breadcrumb { display:flex; align-items:center; gap:4px; margin-top:3px; overflow:hidden; }
      .sec-breadcrumb-seg { font-size:10px; color:${t.textMuted}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .sec-breadcrumb-seg.active { color:${t.textSec}; font-weight:600; }

      .sec-btn-ico {
        background:${isDark ? "rgba(255,255,255,.04)" : "rgba(200,162,90,.06)"};
        border:1px solid ${t.border}; border-radius:11px; width:38px; height:38px;
        cursor:pointer; display:flex; align-items:center; justify-content:center;
        color:${t.textMuted}; transition:all .25s; flex-shrink:0; position:relative;
      }
      .sec-btn-ico:hover { border-color:${t.gold}; color:${t.gold}; background:${t.hoverBg}; transform:translateY(-1px); }

      .sec-btn-exit {
        display:flex; align-items:center; gap:7px; padding:0 16px; height:38px; border-radius:11px; border:none; cursor:pointer;
        background:linear-gradient(135deg, #232327, #0B0B0D);
        color:#fff; font-family:'Inter',sans-serif; font-size:11px; font-weight:700; letter-spacing:.08em; text-transform:uppercase;
        transition:all .25s; box-shadow:0 10px 22px -12px rgba(0,0,0,.55); white-space:nowrap;
      }
      .sec-btn-exit:hover { transform:translateY(-1px); filter:brightness(1.08); }
      .sec-btn-exit-label { display:none; }
      @media(min-width:420px){ .sec-btn-exit-label{ display:inline; } }

      .sec-main { flex:1; display:flex; flex-direction:column; position:relative; z-index:1; }
      .sec-content { flex:1; padding:22px 14px 48px; max-width:1120px; margin:0 auto; width:100%; }
      @media(min-width:640px){ .sec-content{ padding:30px 24px 56px; } }
      .sec-footer {
        text-align:center; font-size:10px; font-weight:600; letter-spacing:.18em; text-transform:uppercase;
        color:${isDark ? "rgba(245,240,232,.18)" : "rgba(21,21,23,.28)"};
        padding:18px 0 10px; border-top:1px solid ${t.border}; margin:0 16px;
      }
    `}</style>
  );
}

function UserAvatar({ usuario, size = 46 }) {
  return (
    <div className="sec-avatar" style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {usuario?.fotoPerfil
        ? <img src={getFotoUrl(usuario.fotoPerfil)} alt={usuario.nome || "D"} />
        : (usuario?.nome?.charAt(0).toUpperCase() || "D")
      }
    </div>
  );
}

export default function DiaconoPage() {
  const [usuarioLogado, setUsuarioLogado] = useState(null);
  const [isDark, setIsDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showBoasVindas, setShowBoasVindas] = useState(false);

  const t = theme(isDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    api.get("/usuarios/me").then(r => setUsuarioLogado(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem("boas_vindas_pendente") !== "1") return;
    const id = setTimeout(() => {
      sessionStorage.removeItem("boas_vindas_pendente");
      setShowBoasVindas(true);
    }, 600);
    return () => clearTimeout(id);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="sec-root">
      <GlobalStyles t={t} isDark={isDark} />

      <AnimatePresence>
        {showBoasVindas && (
          <BoasVindas
            usuarioLogado={usuarioLogado}
            cargo="Diácono"
            mensagem="Um bom registro hoje é uma bênção amanhã. Tenha um dia produtivo e abençoado!"
            isDark={isDark}
            onClose={() => setShowBoasVindas(false)}
          />
        )}
      </AnimatePresence>

      <header className="sec-header">
        <div className="sec-hdr-left">
          <div className="sec-avatar-wrap">
            <div className="sec-ring sec-pulse" style={{ width: 58, height: 58 }} />
            <div className="sec-ring sec-pulse" style={{ width: 44, height: 44, animationDelay: ".9s" }} />
            <UserAvatar usuario={usuarioLogado} />
          </div>
          <div className="sec-title-block">
            <p className="sec-eyebrow">Módulo diaconal</p>
            <h1 className="sec-title">IEQ <span>Diaconato</span></h1>
            <div className="sec-breadcrumb">
              <span className="sec-breadcrumb-seg">Sistema</span>
              <ChevronRight size={9} style={{ color: t.textMuted, flexShrink: 0 }} />
              <span className="sec-breadcrumb-seg active">Registro de Cultos</span>
            </div>
          </div>
        </div>

        <div className="sec-hdr-right">
          <button className="sec-btn-ico" onClick={() => setIsDark(d => !d)} aria-label="Alternar tema" title="Alternar tema">
            <AnimatePresence mode="wait" initial={false}>
              <Motion.span
                key={isDark ? "sun" : "moon"}
                initial={{ opacity: 0, rotate: -90, scale: .5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: .5 }}
                transition={{ duration: .2 }}
                style={{ display: "inline-flex", position: "absolute" }}
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </Motion.span>
            </AnimatePresence>
          </button>

          <button className="sec-btn-exit" onClick={() => setShowExitConfirm(true)}>
            <LogOut size={13} />
            <span className="sec-btn-exit-label">Sair</span>
          </button>
        </div>
      </header>

      <div className="sec-header-line" />

      <main className="sec-main">
        <div className="sec-content">
          <RegistroCulto isDark={isDark} />
        </div>
        <div className="sec-footer">© IEQ Pituaçu · {new Date().getFullYear()}</div>
      </main>

      <AnimatePresence>
        {showExitConfirm && (
          <Motion.div
            style={{ position: "fixed", inset: 0, zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <Motion.div
              style={{ position: "absolute", inset: 0, background: isDark ? "rgba(7,13,28,.78)" : "rgba(21,21,23,.42)", backdropFilter: "blur(8px)" }}
              onClick={() => setShowExitConfirm(false)}
            />
            <Motion.div
              initial={{ scale: .9, opacity: 0, y: 16 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: .95, opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              style={{
                position: "relative", zIndex: 10, width: "100%", maxWidth: 390,
                background: t.cardBg, border: `1px solid ${t.cardBorder}`, borderRadius: 22, padding: "34px 28px 28px",
                textAlign: "center", boxShadow: t.shadow,
              }}
            >
              <div style={{ width: 62, height: 62, borderRadius: "50%", margin: "0 auto 18px", background: "rgba(200,162,90,.12)", border: "1px solid rgba(200,162,90,.28)", display: "flex", alignItems: "center", justifyContent: "center", color: t.gold }}>
                <LogOut size={24} />
              </div>
              <h3 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 24, fontWeight: 600, color: t.text, margin: "0 0 10px", letterSpacing: "-.01em" }}>
                Encerrar sessão
              </h3>
              <p style={{ fontSize: 13, color: t.textSec, margin: "0 0 26px", lineHeight: 1.65 }}>
                Tem certeza que deseja sair do sistema?
              </p>
              <div style={{ height: 1, marginBottom: 22, background: `linear-gradient(90deg, transparent, ${t.border}, transparent)` }} />
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={() => setShowExitConfirm(false)}
                  style={{ flex: 1, padding: "13px", borderRadius: 12, border: `1px solid ${t.border}`, cursor: "pointer", background: "transparent", color: t.textSec, fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleLogout}
                  style={{ flex: 1, padding: "13px", borderRadius: 12, border: "none", cursor: "pointer", background: "linear-gradient(135deg, #232327, #0B0B0D)", color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", boxShadow: "0 10px 24px -12px rgba(0,0,0,.55)" }}
                >
                  Sair
                </button>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
