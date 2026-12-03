import { Helmet }        from "react-helmet-async";
import { useNavigate }   from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { jwtDecode }     from "jwt-decode";
import {
    Loader2, Lock, Mail, Sun, Moon, User, ShieldCheck, CheckCircle2, ArrowLeft,
    LogIn, UserPlus, UsersRound, CalendarDays, Church,
} from "lucide-react";
import { useAuth }       from "../auth/AuthContext";
import { useTheme }      from "../context/ThemeContext";
import api               from "../services/api.js";

const IGREJA_FUNDO = "/images/igreja_fundo.jpeg";
const LOGO_IEQ     = "/images/quadrangular.png";

/* ─── Força de senha ─── */
const calcForca  = s => s.length < 6 ? 1 : s.length < 8 ? 2 : /[A-Z]/.test(s) && /[0-9]/.test(s) ? 4 : 3;
const forcaLabel = ["","Muito curta","Fraca","Média","Forte"];
const forcaColor = ["","#C93A55","#C8A25A","#1E9A68","#151517"];

/* ─── Fade-in do cartão ─── */
function useFadeIn(threshold = 0.15) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { el.style.opacity="1"; el.style.transform="translateY(0)"; obs.disconnect(); }
        }, { threshold });
        obs.observe(el);
        return () => obs.disconnect();
    }, [threshold]);
    return ref;
}

/* ─── Ícone olho ─── */
function EyeIcon({ open }) {
    return open
        ? <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        : <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;
}

/* ─── Ícone erro ─── */
function ErrIcon({ t }) {
    if (t === "senha")  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/><line x1="12" y1="15" x2="12" y2="17"/></svg>;
    if (t === "rede")   return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.56 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>;
    if (t === "limite") return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
    if (t === "suspensa") return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>;
    if (t === "ok")     return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
    return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>;
}

function Forca({ senha }) {
    if (!senha) return null;
    const f = calcForca(senha);
    return (
        <div style={{ marginTop:8 }}>
            <div style={{ display:"flex", gap:4, marginBottom:5 }}>
                {[1,2,3,4].map(i => (
                    <div key={i} className="forca-bar" style={{ background: i<=f ? forcaColor[f] : "var(--border-strong)" }}/>
                ))}
            </div>
            <p style={{ fontSize:11, fontWeight:600, color:forcaColor[f] }}>{forcaLabel[f]}</p>
        </div>
    );
}

function Confere({ a, b }) {
    if (!b) return null;
    const ok = a === b;
    return (
        <p style={{ fontSize:11.5, marginTop:6, fontWeight:600, color: ok ? "var(--success)" : "var(--danger)" }}>
            {ok ? "✓ Senhas conferem" : "✗ Senhas não conferem"}
        </p>
    );
}

/* ─── Campo (definido fora para não perder o foco a cada render) ─── */
function Field({ id, label, icon, required, children }) {
    const Icon = icon;
    return (
        <div>
            <label className="fld-label" htmlFor={id}>
                {label}{required && <span style={{ color:"var(--danger)" }}> *</span>}
            </label>
            <div className="fld-wrap">
                <Icon size={16} className="fld-icon" aria-hidden="true"/>
                {children}
            </div>
        </div>
    );
}

function EyeBtn({ show, onClick }) {
    return (
        <button type="button" className="eye" onClick={onClick}
                aria-label={show ? "Ocultar senha" : "Mostrar senha"}>
            <EyeIcon open={show}/>
        </button>
    );
}

function ErrBox({ e }) {
    if (!e) return null;
    return (
        <div className={`err-box ${e.tipo==="limite" ? "err-warn" : "err-bad"}`} role="alert">
            <span className="err-ico"><ErrIcon t={e.tipo}/></span>
            <div>
                <p className="err-title">{e.titulo}</p>
                <p className="err-msg">{e.msg}</p>
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════ */
export default function Login() {
    const { login }              = useAuth();
    const navigate               = useNavigate();
    const { theme, toggleTheme } = useTheme();
    const dark = theme === "dark";

    /* ── estado das abas ── */
    const [aba, setAba]         = useState("login");

    /* ── login ── */
    const [email,    setEmail]    = useState("");
    const [pass,     setPass]     = useState("");
    const [showPass, setShowPass] = useState(false);
    const [errLogin, setErrLogin] = useState(null);
    const [loadLogin,setLoadLogin]= useState(false);

    /* ── cadastro ── */
    const [cNome,    setCNome]    = useState("");
    const [cEmail,   setCEmail]   = useState("");
    const [cSenha,   setCSenha]   = useState("");
    const [cConf,    setCConf]    = useState("");
    const [showCP,   setShowCP]   = useState(false);
    const [errCad,   setErrCad]   = useState(null);
    const [loadCad,  setLoadCad]  = useState(false);
    const [okCad,    setOkCad]    = useState(false);

    /* ── alterar ── */
    const [aEmail,   setAEmail]   = useState("");
    const [aAtual,   setAAtual]   = useState("");
    const [aEmailN,  setAEmailN]  = useState("");
    const [aNova,    setANova]    = useState("");
    const [aConf,    setAConf]    = useState("");
    const [altEmail, setAltEmail] = useState(false);
    const [altSenha, setAltSenha] = useState(false);
    const [showAA,   setShowAA]   = useState(false);
    const [showAN,   setShowAN]   = useState(false);
    const [showAC,   setShowAC]   = useState(false);
    const [errAlt,   setErrAlt]   = useState(null);
    const [loadAlt,  setLoadAlt]  = useState(false);
    const [okAlt,    setOkAlt]    = useState(false);

    const cardRef = useFadeIn();

    /* helpers */
    const trocarAba = a => { setAba(a); setErrLogin(null); setErrCad(null); setErrAlt(null); setOkCad(false); setOkAlt(false); };

    /* ── handlers ── */
    const handleLogin = async e => {
        e.preventDefault(); setErrLogin(null); setLoadLogin(true);
        try {
            const token = await login(email, pass);
            if (!token) throw new Error("sem_token");
            localStorage.setItem("token", token);
            const d = jwtDecode(token);
            localStorage.setItem("user", JSON.stringify({ id:d.id, username:d.sub, perfil:d.perfil }));
            const p = d.perfil?.replace("ROLE_","").toUpperCase();
            const map = { ADMIN:"/admin", PASTOR:"/pastor", LIDER_CELULA:"/lider", TESOUREIRO:"/tesouraria", SECRETARIO:"/secretaria", DIACONO:"/diacono" };
            if (map[p]) {
                sessionStorage.setItem("boas_vindas_pendente", "1");
                navigate(map[p]);
            }
            else setErrLogin({ tipo:"geral", titulo:"Perfil não autorizado", msg:`Perfil "${p}" sem acesso. Contate o administrador.` });
        } catch(err) {
            const st = err?.response?.status;
            const bd = err?.response?.data;
            if (st===429) { setErrLogin({ tipo:"limite", titulo:"Acesso bloqueado temporariamente", msg:bd?.mensagem??"Aguarde alguns minutos antes de tentar novamente." }); }
            else if (st===403 && bd?.erro) {
                /* Conta suspensa/desativada — backend retorna { erro, mensagem } */
                setErrLogin({ tipo:"suspensa", titulo:bd.erro, msg:bd?.mensagem??"Sua conta foi suspensa por ficar 2 semanas sem acesso. Entre em contato com o administrador para reativá-la." });
            }
            else if (st===401||st===403) {
                const rest = bd?.tentativasRestantes??0;
                const msg  = bd?.mensagem??"";
                if (!rest||msg.toLowerCase().includes("bloqueada")) setErrLogin({ tipo:"limite", titulo:"Conta bloqueada", msg:`Muitas tentativas. ${msg||"Tente em 5 minutos."}` });
                else setErrLogin({ tipo:"senha", titulo:"Credenciais inválidas", msg:`E-mail ou senha incorretos. ${msg}` });
            } else if (!navigator.onLine||err.code==="ERR_NETWORK") {
                setErrLogin({ tipo:"rede", titulo:"Sem conexão", msg:"Verifique sua internet e tente novamente." });
            } else {
                const m = bd?.mensagem||bd?.message;
                setErrLogin({ tipo:"geral", titulo:"Erro inesperado", msg:typeof m==="string"?m:"Tente novamente em instantes." });
            }
        } finally { setLoadLogin(false); }
    };

    const handleCad = async e => {
        e.preventDefault(); setErrCad(null);
        if (cNome.trim().length < 3) { setErrCad({ tipo:"geral", titulo:"Nome inválido", msg:"Informe seu nome completo (mínimo 3 caracteres)." }); return; }
        if (cSenha.length < 6)       { setErrCad({ tipo:"senha", titulo:"Senha fraca", msg:"A senha deve ter no mínimo 6 caracteres." }); return; }
        if (cSenha !== cConf)         { setErrCad({ tipo:"senha", titulo:"Senhas diferentes", msg:"A confirmação não confere. Verifique e tente novamente." }); return; }
        setLoadCad(true);
        try {
            await api.post("/auth/solicitar-cadastro-lider", { nome:cNome.trim(), email:cEmail.trim().toLowerCase(), senha:cSenha });
            setCNome(""); setCEmail(""); setCSenha(""); setCConf("");
            setOkCad(true);
        } catch(err) {
            const st=err?.response?.status, m=err?.response?.data?.message||err?.response?.data;
            if (st===409||(typeof m==="string"&&m.toLowerCase().includes("e-mail"))) setErrCad({ tipo:"geral", titulo:"E-mail já cadastrado", msg:"Aguarde a aprovação ou contate o administrador." });
            else if (!navigator.onLine||err.code==="ERR_NETWORK") setErrCad({ tipo:"rede", titulo:"Sem conexão", msg:"Verifique sua internet e tente novamente." });
            else setErrCad({ tipo:"geral", titulo:"Erro ao enviar", msg:typeof m==="string"?m:"Tente novamente em instantes." });
        } finally { setLoadCad(false); }
    };

    const handleAlt = async e => {
        e.preventDefault(); setErrAlt(null);
        if (!aEmail.trim())         { setErrAlt({ tipo:"geral", titulo:"E-mail obrigatório", msg:"Informe seu e-mail cadastrado." }); return; }
        if (!aAtual.trim())         { setErrAlt({ tipo:"senha", titulo:"Senha atual obrigatória", msg:"Confirme sua identidade com a senha atual." }); return; }
        if (!altEmail && !altSenha) { setErrAlt({ tipo:"geral", titulo:"Nada selecionado", msg:"Selecione ao menos uma opção de alteração." }); return; }
        if (altEmail && !aEmailN.trim()) { setErrAlt({ tipo:"geral", titulo:"E-mail inválido", msg:"Informe o novo e-mail desejado." }); return; }
        if (altSenha) {
            if (aNova.length < 6)  { setErrAlt({ tipo:"senha", titulo:"Senha fraca", msg:"A nova senha deve ter no mínimo 6 caracteres." }); return; }
            if (aNova !== aConf)   { setErrAlt({ tipo:"senha", titulo:"Senhas não conferem", msg:"A confirmação não confere." }); return; }
        }
        setLoadAlt(true);
        try {
            await api.post("/usuarios/solicitar-alteracao", {
                email:aEmail.trim().toLowerCase(), senhaAtual:aAtual,
                emailNovo:altEmail?aEmailN.trim().toLowerCase():null,
                novaSenha:altSenha?aNova:null, confirmarNovaSenha:altSenha?aConf:null,
            });
            setAEmail(""); setAAtual(""); setAEmailN(""); setANova(""); setAConf("");
            setAltEmail(false); setAltSenha(false);
            setOkAlt(true);
        } catch(err) {
            const st=err?.response?.status, m=err?.response?.data?.message||err?.response?.data;
            if (st===401||(typeof m==="string"&&m.toLowerCase().includes("senha atual"))) setErrAlt({ tipo:"senha", titulo:"Senha atual incorreta", msg:"A senha informada não confere." });
            else if (st===404||(typeof m==="string"&&m.toLowerCase().includes("não encontrado"))) setErrAlt({ tipo:"geral", titulo:"E-mail não encontrado", msg:"Nenhum usuário encontrado com este e-mail." });
            else if (st===409||(typeof m==="string"&&m.toLowerCase().includes("e-mail"))) setErrAlt({ tipo:"geral", titulo:"E-mail já em uso", msg:"Este e-mail já pertence a outro usuário." });
            else if (!navigator.onLine||err.code==="ERR_NETWORK") setErrAlt({ tipo:"rede", titulo:"Sem conexão", msg:"Verifique sua internet e tente novamente." });
            else setErrAlt({ tipo:"geral", titulo:"Erro ao enviar", msg:typeof m==="string"?m:"Tente novamente em instantes." });
        } finally { setLoadAlt(false); }
    };

    const titulos = {
        login:    "Bem-vindo de volta!",
        cadastro: "Solicitar acesso",
        alterar:  "Alterar dados",
    };
    const subtitulos = {
        login:    "Acesse sua conta para continuar.",
        cadastro: "Solicite seu cadastro como líder de célula.",
        alterar:  "Atualize seu e-mail ou senha com segurança.",
    };
    const temErro = errLogin || errCad || errAlt;

    return (
        <>
            <Helmet>
                <title>IEQ Gestão — Acesso ao Sistema</title>
                <meta name="description" content="Portal administrativo da Igreja do Evangelho Quadrangular de Pituaçu."/>
            </Helmet>

            <style>{`
        .ieq-login-root, .ieq-login-root *, .ieq-login-root *::before, .ieq-login-root *::after { box-sizing:border-box; }
        :where(.ieq-login-root, .ieq-login-root *) { margin:0; padding:0; }
        .ieq-login-root {
          --purple-950:#0B0B0D; --purple-900:#141416; --purple-800:#1C1C1F;
          --purple-700:#1A1A1D; --purple-600:#2A2A2E;
          --gold:#C8A25A; --gold-strong:#E6C583; --gold-soft:#F5E7C8; --gold-ink:#8A6A2F;
          --page-bg:#F6F5F2; --surface:#FFFFFF; --surface-soft:#FBFBF9;
          --tint:#F4F2EC; --tint-strong:#E9E5DA;
          --border:#E7E4DC; --border-strong:#D6D1C5;
          --ink:#151517; --muted:#6B6862; --muted-2:#9A968D;
          --danger:#C93A55; --danger-soft:#FDF1F3;
          --warn:#A97711; --warn-soft:#FFF8E8;
          --success:#1E9A68; --success-soft:#EAF8F1;
          font-family:'Inter',system-ui,sans-serif;
          display:grid; grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);
          min-height:100vh; min-height:100svh;
          overflow-x:hidden; color:var(--ink); background:var(--page-bg);
        }
        .ieq-login-root.is-dark {
          --page-bg:#0B0B0D; --surface:#141416; --surface-soft:#1A1A1D;
          --tint:#201F1B; --tint-strong:#2A2822;
          --border:rgba(255,255,255,.09); --border-strong:rgba(255,255,255,.16);
          --ink:#F5F3EE; --muted:#B8B4AB; --muted-2:#8A867E; --gold-ink:#E6C583;
          --danger:#FF8A9B; --danger-soft:rgba(255,90,120,.12);
          --warn:#F5C15A; --warn-soft:rgba(245,193,90,.12);
          --success:#5CD6A4; --success-soft:rgba(60,200,140,.12);
        }
        .ieq-login-root button, .ieq-login-root input { font-family:inherit; }
        .ieq-login-root button { cursor:pointer; }
        .ieq-login-root ::selection { background:var(--gold-strong); color:var(--purple-950); }
        .ieq-login-root :is(a,button,input):focus-visible { outline:3px solid var(--gold); outline-offset:3px; }

        /* ══════════ PAINEL INSTITUCIONAL ══════════ */
        .brand-pane {
          position:relative; overflow:hidden; isolation:isolate;
          display:flex; flex-direction:column;
          min-height:100vh; min-height:100svh;
          background:var(--purple-950); color:#fff;
        }
        .brand-photo {
          position:absolute; inset:0; z-index:0;
          width:100%; height:100%; object-fit:cover; object-position:center;
          transform:scale(1.03);
          filter:saturate(1.05) contrast(1.03);
        }
        .brand-scrim {
          position:absolute; inset:0; z-index:1;
          background:
            radial-gradient(120% 90% at 82% 0%, rgba(200,162,90,.24), rgba(200,162,90,0) 60%),
            radial-gradient(100% 80% at 8% 100%, rgba(200,162,90,.14), rgba(200,162,90,0) 62%),
            linear-gradient(160deg, rgba(8,8,10,.94) 0%, rgba(18,18,21,.86) 46%, rgba(6,6,8,.95) 100%);
        }
        .brand-pane::after {
          content:""; position:absolute; inset:18px; z-index:3;
          border:1px solid rgba(240,190,97,.32); border-radius:22px;
          pointer-events:none;
        }
        .brand-content {
          position:relative; z-index:2;
          display:flex; flex-direction:column;
          gap:clamp(28px,5vh,56px);
          width:100%; flex:1;
          padding:clamp(34px,4.5vw,66px);
        }
        .brand-top { display:flex; align-items:center; gap:14px; }
        .brand-logo {
          width:50px; height:50px; flex-shrink:0; border-radius:50%;
          object-fit:cover; display:block;
          border:2px solid rgba(240,190,97,.65);
          box-shadow:0 8px 20px -8px rgba(0,0,0,.7);
        }
        .brand-id { display:flex; flex-direction:column; gap:3px; }
        .brand-name {
          font-family:'Fraunces','Georgia',serif; font-size:25px; font-weight:600;
          letter-spacing:.01em; line-height:1;
        }
        .brand-org {
          font-size:10.5px; font-weight:600; letter-spacing:.18em;
          text-transform:uppercase; color:rgba(255,255,255,.66);
        }
        .brand-mid { margin-top:auto; margin-bottom:auto; max-width:540px; }
        .brand-eyebrow {
          display:inline-flex; align-items:center; gap:10px;
          font-size:11px; font-weight:700; letter-spacing:.22em; text-transform:uppercase;
          color:var(--gold-strong); margin-bottom:20px;
        }
        .brand-eyebrow::before {
          content:""; width:34px; height:1px; background:var(--gold-strong); display:block;
        }
        .brand-tagline {
          font-family:'Fraunces','Georgia',serif;
          font-size:clamp(2rem,3.2vw,2.9rem); font-weight:500;
          line-height:1.14; letter-spacing:-.015em; color:#fff;
        }
        .brand-tagline em { font-style:italic; color:var(--gold-strong); }
        .brand-benefits {
          list-style:none; display:flex; flex-direction:column; gap:14px; margin-top:34px;
        }
        .brand-benefit {
          display:flex; align-items:center; gap:13px;
          font-size:14.5px; line-height:1.4; color:rgba(255,255,255,.86);
        }
        .benefit-ico {
          width:38px; height:38px; flex-shrink:0; border-radius:11px;
          display:grid; place-items:center;
          color:var(--gold-strong);
          background:rgba(255,255,255,.07);
          border:1px solid rgba(240,190,97,.4);
        }
        .brand-foot {
          padding-top:22px; border-top:1px solid rgba(255,255,255,.16);
          font-family:'Fraunces','Georgia',serif; font-style:italic;
          font-size:17px; line-height:1.4; color:rgba(255,255,255,.9);
        }
        .brand-foot::before {
          content:"“"; display:block; font-size:34px; line-height:.5;
          color:var(--gold-strong); margin-bottom:8px; font-style:normal;
        }

        /* ══════════ ÁREA DE LOGIN ══════════ */
        .form-pane {
          position:relative; display:flex; flex-direction:column;
          align-items:center; justify-content:center;
          padding:clamp(28px,4vw,56px);
          background:
            radial-gradient(1000px 600px at 100% 0%, rgba(21,21,23,.05), rgba(21,21,23,0) 55%),
            radial-gradient(760px 520px at 0% 100%, rgba(200,162,90,.12), rgba(200,162,90,0) 60%),
            var(--page-bg);
        }
        .theme-btn {
          position:absolute; top:22px; right:24px; z-index:5;
          width:42px; height:42px; border-radius:12px;
          display:grid; place-items:center;
          background:var(--surface); color:var(--gold-ink);
          border:1px solid var(--border);
          box-shadow:0 8px 18px -12px rgba(0,0,0,.45);
          transition:transform .2s ease, background .2s ease, color .2s ease;
        }
        .theme-btn:hover { transform:translateY(-1px); background:var(--tint); }
        .ieq-login-root.is-dark .theme-btn { color:var(--gold-strong); }

        .login-card {
          position:relative; z-index:1; width:100%; max-width:432px;
          background:var(--surface);
          border:1px solid var(--border);
          border-radius:24px;
          padding:clamp(26px,3.2vw,40px);
          box-shadow:
            0 34px 60px -34px rgba(0,0,0,.38),
            0 14px 28px -20px rgba(0,0,0,.20);
          opacity:0; transform:translateY(18px);
          transition:opacity .6s ease, transform .6s ease;
        }
        .login-card::before {
          content:""; position:absolute; top:0; left:28px; right:28px; height:1px;
          background:linear-gradient(90deg, transparent, var(--gold), transparent);
        }
        .card-brand { display:flex; align-items:center; gap:12px; }
        .card-brand-logo {
          width:42px; height:42px; flex-shrink:0; border-radius:50%;
          object-fit:cover; display:block;
          border:1px solid var(--gold-soft);
        }
        .card-brand-text { display:flex; flex-direction:column; gap:2px; min-width:0; }
        .card-brand-name {
          font-family:'Fraunces','Georgia',serif; font-size:18px; font-weight:600;
          color:var(--ink); line-height:1.1;
        }
        .card-brand-org {
          font-size:10px; font-weight:600; letter-spacing:.15em;
          text-transform:uppercase; color:var(--muted-2);
        }
        .card-rule {
          position:relative; height:1px; margin:22px 0;
          background:linear-gradient(90deg, transparent, var(--border-strong), transparent);
        }
        .card-rule span {
          position:absolute; left:50%; top:50%;
          width:8px; height:8px; transform:translate(-50%,-50%) rotate(45deg);
          background:var(--gold);
          border:2px solid var(--surface);
          border-radius:2px;
        }
        .card-heading h1 {
          font-family:'Fraunces','Georgia',serif;
          font-size:clamp(1.55rem,2.4vw,1.9rem); font-weight:600;
          letter-spacing:-.015em; line-height:1.16; color:var(--ink);
          margin-bottom:7px;
        }
        .card-heading p { font-size:13.5px; line-height:1.55; color:var(--muted); margin-bottom:24px; }

        .form-col { display:flex; flex-direction:column; gap:15px; }
        .fld-label {
          display:block; margin-bottom:7px;
          font-size:11.5px; font-weight:700; letter-spacing:.06em;
          text-transform:uppercase; color:var(--muted);
        }
        .fld-wrap { position:relative; }
        .fld-icon {
          position:absolute; left:14px; top:50%; transform:translateY(-50%);
          color:var(--muted-2); pointer-events:none;
        }
        .ieq-input {
          width:100%; height:50px; padding:0 44px 0 42px;
          background:var(--surface-soft); color:var(--ink);
          border:1.5px solid var(--border); border-radius:12px; outline:none;
          font-size:14px; font-weight:500;
          transition:border-color .2s, box-shadow .2s, background .2s;
        }
        .ieq-input::placeholder { color:var(--muted-2); font-weight:400; }
        .ieq-input:hover { border-color:var(--border-strong); }
        .ieq-input:focus {
          border-color:var(--gold); background:var(--surface);
          box-shadow:0 0 0 4px rgba(200,162,90,.18);
        }
        .ieq-input.error { border-color:var(--danger); }
        .ieq-input.error:focus { box-shadow:0 0 0 4px rgba(201,58,85,.14); }
        .ieq-input:-webkit-autofill,
        .ieq-input:-webkit-autofill:hover,
        .ieq-input:-webkit-autofill:focus {
          -webkit-text-fill-color:var(--ink);
          -webkit-box-shadow:0 0 0 1000px var(--surface-soft) inset;
          transition:background-color 9999s ease-out;
          caret-color:var(--ink);
        }
        .eye {
          position:absolute; right:7px; top:50%; transform:translateY(-50%);
          width:34px; height:34px; border-radius:9px; border:none; background:transparent;
          color:var(--muted-2); display:grid; place-items:center;
          transition:background .2s, color .2s;
        }
        .eye:hover { background:var(--tint); color:var(--gold-ink); }

        .row-between {
          display:flex; align-items:center; justify-content:flex-end; gap:10px;
          flex-wrap:wrap; margin-top:-2px;
        }
        .link {
          background:none; border:none; padding:4px 2px; cursor:pointer;
          font-size:12.5px; font-weight:700; color:var(--gold-ink);
          display:inline-flex; align-items:center; gap:6px;
        }
        .link:hover { text-decoration:underline; text-underline-offset:3px; }
        .ieq-login-root.is-dark .link { color:var(--gold-ink); }

        .btn-primary {
          width:100%; height:52px; border:none; border-radius:13px;
          background:linear-gradient(135deg, #232327, #0B0B0D);
          color:#fff; cursor:pointer;
          display:flex; align-items:center; justify-content:center; gap:9px;
          font-size:14.5px; font-weight:700; letter-spacing:.01em;
          box-shadow:0 14px 26px -14px rgba(0,0,0,.65), inset 0 1px 0 rgba(255,255,255,.1);
          transition:transform .2s ease, box-shadow .2s ease, filter .2s ease;
        }
        .btn-primary:hover:not(:disabled) {
          transform:translateY(-1px);
          box-shadow:0 20px 34px -16px rgba(0,0,0,.75), inset 0 1px 0 rgba(255,255,255,.12), 0 0 0 1px rgba(200,162,90,.45);
          filter:brightness(1.08);
        }
        .btn-primary:active:not(:disabled) { transform:translateY(0); }
        .btn-primary:disabled { opacity:.6; cursor:not-allowed; }

        .btn-secondary {
          width:100%; height:52px; border:1.5px solid var(--border-strong);
          border-radius:13px; background:var(--surface); color:var(--ink);
          display:flex; align-items:center; justify-content:center; gap:9px;
          font-size:14px; font-weight:700;
          transition:background .2s ease, border-color .2s ease, transform .2s ease;
        }
        .btn-secondary:hover:not(:disabled) {
          background:var(--tint); border-color:var(--gold);
          transform:translateY(-1px);
        }
        .btn-secondary:disabled { opacity:.6; cursor:not-allowed; }
        .ieq-login-root.is-dark .btn-secondary { color:var(--ink); }

        .or-divider {
          display:flex; align-items:center; gap:12px; margin:18px 0;
          font-size:10.5px; font-weight:700; letter-spacing:.18em;
          text-transform:uppercase; color:var(--muted-2);
        }
        .or-divider::before, .or-divider::after {
          content:""; flex:1; height:1px; background:var(--border);
        }
        .security-note {
          display:flex; align-items:center; justify-content:center; gap:7px;
          margin-top:18px; font-size:11.5px; color:var(--muted);
        }
        .security-note svg { color:var(--success); flex-shrink:0; }

        .notice {
          display:flex; gap:10px; align-items:flex-start; margin-bottom:18px;
          padding:13px 14px; border-radius:12px;
          background:var(--tint); border:1px solid var(--border); border-left:3px solid var(--gold);
          font-size:12px; line-height:1.55; color:var(--muted);
        }
        .notice svg { flex-shrink:0; margin-top:1px; color:var(--gold); }
        .notice strong { color:var(--ink); }

        .err-box {
          display:flex; gap:10px; align-items:flex-start;
          padding:12px 14px; border-radius:12px;
          border:1px solid var(--border); border-left:3px solid var(--tone);
          background:var(--bg);
          animation:slideDown .25s ease both;
        }
        .err-bad  { --tone:var(--danger); --bg:var(--danger-soft); }
        .err-warn { --tone:var(--warn);   --bg:var(--warn-soft); }
        .err-ico { color:var(--tone); flex-shrink:0; margin-top:1px; }
        .err-title {
          font-size:11.5px; font-weight:800; color:var(--tone);
          margin-bottom:3px; text-transform:uppercase; letter-spacing:.04em;
        }
        .err-msg { font-size:12.5px; line-height:1.5; color:var(--muted); }
        @keyframes slideDown { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }

        .success {
          text-align:center; padding:26px 18px; border-radius:16px;
          background:var(--tint); border:1px solid var(--border);
        }
        .success h3 {
          font-family:'Fraunces','Georgia',serif; font-size:1.35rem; font-weight:600;
          color:var(--ink); margin:12px 0 8px;
        }
        .success p { font-size:13px; line-height:1.6; color:var(--muted); margin-bottom:18px; }

        .check-row {
          display:flex; align-items:center; gap:10px; width:100%; text-align:left;
          padding:11px 13px; border-radius:11px; cursor:pointer;
          color:var(--muted); background:var(--surface-soft);
          border:1.5px solid var(--border); font-size:12.5px; font-weight:600;
          transition:background .2s, border-color .2s, color .2s;
        }
        .check-row[aria-checked="true"] {
          background:var(--tint); border-color:var(--gold); color:var(--ink);
        }
        .check-box {
          width:17px; height:17px; border-radius:5px; flex-shrink:0;
          display:grid; place-items:center;
          border:2px solid var(--border-strong); transition:all .2s;
        }
        .check-row[aria-checked="true"] .check-box {
          background:var(--gold); border-color:var(--gold);
        }
        .divider-t {
          display:flex; align-items:center; gap:12px;
          font-size:10.5px; font-weight:700; letter-spacing:.12em;
          text-transform:uppercase; color:var(--muted-2); white-space:nowrap;
        }
        .divider-t::before, .divider-t::after {
          content:""; flex:1; height:1px; background:var(--border);
        }
        .form-foot { margin-top:16px; }
        .forca-bar { flex:1; height:5px; border-radius:999px; transition:background .25s; }

        .login-legal {
          margin-top:18px; font-size:11px; line-height:1.5;
          color:var(--muted-2); text-align:center; max-width:360px;
        }

        .tab-content { animation:tabIn .25s ease both; }
        .pop-in { animation:popIn .38s cubic-bezier(.16,1,.3,1) both; }
        .shake  { animation:shakeX .4s ease both; }
        .spin   { animation:spin 1s linear infinite; }
        @keyframes tabIn  { from{opacity:0;transform:translateX(6px)} to{opacity:1;transform:translateX(0)} }
        @keyframes popIn  { from{opacity:0;transform:scale(.96)} to{opacity:1;transform:scale(1)} }
        @keyframes shakeX { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-3px)} 80%{transform:translateX(3px)} }
        @keyframes spin   { to{transform:rotate(360deg)} }

        @media (max-width:1100px) {
          .brand-content { padding:clamp(30px,4vw,50px); gap:30px; }
          .brand-tagline { font-size:clamp(1.9rem,3.4vw,2.6rem); }
        }
        @media (max-width:980px) {
          .ieq-login-root { grid-template-columns:1fr; }
          .brand-pane { min-height:auto; }
          .brand-content { flex:none; gap:20px; padding:28px clamp(20px,5vw,40px) 30px; }
          .brand-pane::after { inset:12px; border-radius:18px; }
          .brand-mid { margin:4px 0 0; max-width:640px; }
          .brand-eyebrow { margin-bottom:12px; }
          .brand-tagline { font-size:clamp(1.6rem,5vw,2.2rem); max-width:24ch; }
          .brand-benefits {
            flex-direction:row; flex-wrap:wrap; gap:10px 20px; margin-top:16px;
          }
          .brand-benefit { font-size:12.5px; }
          .benefit-ico { width:30px; height:30px; border-radius:9px; }
          .brand-foot { display:none; }
          .form-pane { padding:34px clamp(16px,5vw,40px) 42px; }
          .login-card { max-width:480px; }
        }
        @media (max-width:720px) {
          .brand-pane { display:none; }
          .form-pane {
            min-height:100vh; min-height:100svh;
            padding:64px 16px 34px;
          }
          .theme-btn { top:14px; right:14px; width:38px; height:38px; border-radius:11px; }
          .login-card { border-radius:20px; padding:24px 20px; }
          .card-heading h1 { font-size:1.5rem; }
        }
        @media (max-width:380px) {
          .brand-tagline { font-size:1.35rem; }
          .login-card { padding:22px 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ieq-login-root *, .ieq-login-root *::before, .ieq-login-root *::after { animation:none !important; transition:none !important; }
        }
      `}</style>

            <div className={`ieq-login-root${dark ? " is-dark" : ""}`}>
                {/* ══════════ PAINEL INSTITUCIONAL ══════════ */}
                <aside className="brand-pane">
                    <img className="brand-photo" src={IGREJA_FUNDO} alt="" aria-hidden="true" loading="eager" decoding="async" fetchpriority="high"/>
                    <div className="brand-scrim" aria-hidden="true"/>

                    <div className="brand-content">
                        <header className="brand-top">
                            <img className="brand-logo" src={LOGO_IEQ} alt="Logotipo da Igreja do Evangelho Quadrangular"/>
                            <div className="brand-id">
                                <span className="brand-name">IEQ Gestão</span>
                                <span className="brand-org">Igreja do Evangelho Quadrangular</span>
                            </div>
                        </header>

                        <div className="brand-mid">
                            <p className="brand-eyebrow">Portal administrativo</p>
                            <h1 className="brand-tagline">
                                Servindo com propósito,<br/>
                                organizando para <em>avançar!</em>
                            </h1>

                            <ul className="brand-benefits">
                                <li className="brand-benefit">
                                    <span className="benefit-ico"><UsersRound size={18} aria-hidden="true"/></span>
                                    Gestão eficiente de células e líderes.
                                </li>
                                <li className="brand-benefit">
                                    <span className="benefit-ico"><CalendarDays size={18} aria-hidden="true"/></span>
                                    Organização de eventos e atividades.
                                </li>
                                <li className="brand-benefit">
                                    <span className="benefit-ico"><Church size={18} aria-hidden="true"/></span>
                                    Acompanhamento completo da igreja.
                                </li>
                            </ul>
                        </div>

                        <footer className="brand-foot">
                            Juntos, por uma igreja mais forte e unida!
                        </footer>
                    </div>
                </aside>

                {/* ══════════ ÁREA DE LOGIN ══════════ */}
                <section className="form-pane">
                    <button className="theme-btn" onClick={toggleTheme} aria-label="Alternar tema">
                        {dark ? <Sun size={18}/> : <Moon size={18}/>}
                    </button>

                    <div className={`login-card${temErro ? " shake" : ""}`} ref={cardRef}>
                        <div className="card-brand">
                            <img className="card-brand-logo" src={LOGO_IEQ} alt="Logotipo da Igreja do Evangelho Quadrangular"/>
                            <div className="card-brand-text">
                                <span className="card-brand-name">IEQ Gestão</span>
                                <span className="card-brand-org">Igreja do Evangelho Quadrangular</span>
                            </div>
                        </div>

                        <div className="card-rule" aria-hidden="true"><span/></div>

                        <header className="card-heading">
                            <h1>{titulos[aba]}</h1>
                            <p>{subtitulos[aba]}</p>
                        </header>

                        {/* ════ LOGIN ════ */}
                        {aba === "login" && (
                            <div className="tab-content">
                                <form onSubmit={handleLogin} className="form-col">
                                    <Field id="l-email" label="E-mail" icon={Mail}>
                                        <input id="l-email" className={`ieq-input${errLogin?.tipo==="senha"?" error":""}`}
                                               type="email" placeholder="usuario@ieq.com"
                                               value={email} onChange={e=>{setEmail(e.target.value);if(errLogin)setErrLogin(null);}}
                                               required autoComplete="email"/>
                                    </Field>

                                    <Field id="l-senha" label="Senha" icon={Lock}>
                                        <input id="l-senha" className={`ieq-input${errLogin?.tipo==="senha"?" error":""}`}
                                               type={showPass?"text":"password"} placeholder="••••••••"
                                               value={pass} onChange={e=>{setPass(e.target.value);if(errLogin)setErrLogin(null);}}
                                               required autoComplete="current-password"/>
                                        <EyeBtn show={showPass} onClick={()=>setShowPass(!showPass)}/>
                                    </Field>

                                    <div className="row-between">
                                        <button type="button" className="link" onClick={()=>trocarAba("alterar")}>
                                            Esqueci a senha?
                                        </button>
                                    </div>

                                    <ErrBox e={errLogin}/>

                                    <button type="submit" className="btn-primary" disabled={loadLogin}>
                                        {loadLogin ? <><Loader2 size={17} className="spin"/> Verificando...</> : <><LogIn size={17}/> Entrar</>}
                                    </button>
                                </form>

                                <div className="or-divider">ou</div>

                                <button type="button" className="btn-secondary" onClick={()=>trocarAba("cadastro")}>
                                    <UserPlus size={17}/> Solicitar Acesso
                                </button>

                                <p className="security-note">
                                    <ShieldCheck size={15}/> Conexão segura e seus dados protegidos.
                                </p>
                            </div>
                        )}

                        {/* ════ SOLICITAR ACESSO ════ */}
                        {aba === "cadastro" && (
                            <div className="tab-content">
                                <div className="notice">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                                    <p>Exclusivo para <strong>líderes de célula</strong>. Após o envio, aguarde a aprovação do administrador para acessar o sistema.</p>
                                </div>

                                {okCad ? (
                                    <div className="pop-in success">
                                        <CheckCircle2 size={40} color="var(--success)" strokeWidth={1.6}/>
                                        <h3>Solicitação enviada!</h3>
                                        <p>Sua solicitação foi recebida. O administrador irá analisar e liberar seu acesso em breve.</p>
                                        <button type="button" className="btn-secondary" onClick={()=>trocarAba("login")}>Ir para o login</button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleCad} className="form-col">
                                        <Field id="c-nome" label="Nome completo" icon={User}>
                                            <input id="c-nome" className="ieq-input" type="text" placeholder="Seu nome completo"
                                                   value={cNome} onChange={e=>{setCNome(e.target.value);if(errCad)setErrCad(null);}}
                                                   required autoComplete="name"/>
                                        </Field>

                                        <Field id="c-email" label="E-mail" icon={Mail}>
                                            <input id="c-email" className="ieq-input" type="email" placeholder="seu@email.com"
                                                   value={cEmail} onChange={e=>{setCEmail(e.target.value);if(errCad)setErrCad(null);}}
                                                   required autoComplete="email"/>
                                        </Field>

                                        <div>
                                            <Field id="c-senha" label="Senha" icon={Lock}>
                                                <input id="c-senha" className={`ieq-input${errCad?.tipo==="senha"?" error":""}`}
                                                       type={showCP?"text":"password"} placeholder="Mínimo 6 caracteres"
                                                       value={cSenha} onChange={e=>{setCSenha(e.target.value);if(errCad)setErrCad(null);}}
                                                       required autoComplete="new-password"/>
                                                <EyeBtn show={showCP} onClick={()=>setShowCP(!showCP)}/>
                                            </Field>
                                            <Forca senha={cSenha}/>
                                        </div>

                                        <div>
                                            <Field id="c-conf" label="Confirmar senha" icon={Lock}>
                                                <input id="c-conf" className={`ieq-input${cConf.length>0&&cSenha!==cConf?" error":""}`}
                                                       type={showCP?"text":"password"} placeholder="Repita a senha"
                                                       value={cConf} onChange={e=>{setCConf(e.target.value);if(errCad)setErrCad(null);}}
                                                       required autoComplete="new-password"/>
                                            </Field>
                                            <Confere a={cSenha} b={cConf}/>
                                        </div>

                                        <ErrBox e={errCad}/>

                                        <button type="submit" className="btn-primary" disabled={loadCad}>
                                            {loadCad ? <><Loader2 size={17} className="spin"/> Enviando...</> : <><UserPlus size={17}/> Enviar solicitação</>}
                                        </button>
                                    </form>
                                )}

                                <div className="form-foot">
                                    <button type="button" className="btn-secondary" onClick={()=>trocarAba("login")}>
                                        <ArrowLeft size={16}/> Voltar ao login
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ════ ALTERAR DADOS ════ */}
                        {aba === "alterar" && (
                            <div className="tab-content">
                                <div className="notice">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                                    <p>As alterações ficam <strong>pendentes de aprovação</strong> do administrador antes de serem aplicadas.</p>
                                </div>

                                {okAlt ? (
                                    <div className="pop-in success">
                                        <ShieldCheck size={40} color="var(--success)" strokeWidth={1.6}/>
                                        <h3>Solicitação enviada!</h3>
                                        <p>O administrador irá analisar e aplicar as mudanças em breve.</p>
                                        <button type="button" className="btn-secondary" onClick={()=>trocarAba("login")}>Ir para o login</button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleAlt} className="form-col">
                                        <Field id="a-email" label="Seu e-mail" icon={Mail} required>
                                            <input id="a-email"
                                                   className={`ieq-input${errAlt&&(errAlt.titulo==="E-mail obrigatório"||errAlt.titulo==="E-mail não encontrado")?" error":""}`}
                                                   type="email" placeholder="seu@email.com"
                                                   value={aEmail} onChange={e=>{setAEmail(e.target.value);if(errAlt)setErrAlt(null);}}
                                                   required autoComplete="email"/>
                                        </Field>

                                        <Field id="a-atual" label="Senha atual" icon={Lock} required>
                                            <input id="a-atual" className={`ieq-input${errAlt?.tipo==="senha"?" error":""}`}
                                                   type={showAA?"text":"password"} placeholder="Confirme sua identidade"
                                                   value={aAtual} onChange={e=>{setAAtual(e.target.value);if(errAlt)setErrAlt(null);}}
                                                   required autoComplete="current-password"/>
                                            <EyeBtn show={showAA} onClick={()=>setShowAA(!showAA)}/>
                                        </Field>

                                        <div className="divider-t">O que deseja alterar?</div>

                                        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                                            {[
                                                { key:"email", label:"Alterar e-mail", state:altEmail, set:setAltEmail, icon:Mail },
                                                { key:"senha", label:"Alterar senha",  state:altSenha, set:setAltSenha, icon:Lock },
                                            ].map(({ key, label, state, set, icon }) => {
                                                const Icon = icon;
                                                return (
                                                    <button key={key} type="button" role="checkbox" aria-checked={state}
                                                            className="check-row"
                                                            onClick={()=>{set(!state);setErrAlt(null);}}>
                                                        <span className="check-box">
                                                            {state && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#151517" strokeWidth="3.5"><polyline points="20 6 9 17 4 12"/></svg>}
                                                        </span>
                                                        <Icon size={14} style={{ flexShrink:0 }}/>
                                                        {label}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {altEmail && (
                                            <div style={{ animation:"slideDown .22s ease both" }}>
                                                <Field id="a-novo-email" label="Novo e-mail" icon={Mail}>
                                                    <input id="a-novo-email" className="ieq-input" type="email" placeholder="novo@email.com"
                                                           value={aEmailN} onChange={e=>{setAEmailN(e.target.value);if(errAlt)setErrAlt(null);}}
                                                           autoComplete="email"/>
                                                </Field>
                                            </div>
                                        )}

                                        {altSenha && (
                                            <div style={{ display:"flex", flexDirection:"column", gap:14, animation:"slideDown .22s ease both" }}>
                                                <div>
                                                    <Field id="a-nova" label="Nova senha" icon={Lock}>
                                                        <input id="a-nova" className="ieq-input" type={showAN?"text":"password"} placeholder="Mínimo 6 caracteres"
                                                               value={aNova} onChange={e=>{setANova(e.target.value);if(errAlt)setErrAlt(null);}}
                                                               autoComplete="new-password"/>
                                                        <EyeBtn show={showAN} onClick={()=>setShowAN(!showAN)}/>
                                                    </Field>
                                                    <Forca senha={aNova}/>
                                                </div>
                                                <div>
                                                    <Field id="a-conf" label="Confirmar nova senha" icon={Lock}>
                                                        <input id="a-conf" className={`ieq-input${aConf.length>0&&aNova!==aConf?" error":""}`}
                                                               type={showAC?"text":"password"} placeholder="Repita a nova senha"
                                                               value={aConf} onChange={e=>{setAConf(e.target.value);if(errAlt)setErrAlt(null);}}
                                                               autoComplete="new-password"/>
                                                        <EyeBtn show={showAC} onClick={()=>setShowAC(!showAC)}/>
                                                    </Field>
                                                    <Confere a={aNova} b={aConf}/>
                                                </div>
                                            </div>
                                        )}

                                        <ErrBox e={errAlt}/>

                                        <button type="submit" className="btn-primary" disabled={loadAlt||(!altEmail&&!altSenha)}>
                                            {loadAlt
                                                ? <><Loader2 size={17} className="spin"/> Enviando...</>
                                                : <><CheckCircle2 size={16}/> Enviar solicitação</>}
                                        </button>
                                    </form>
                                )}

                                <div className="form-foot">
                                    <button type="button" className="btn-secondary" onClick={()=>trocarAba("login")}>
                                        <ArrowLeft size={16}/> Voltar ao login
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <p className="login-legal">
                        Acesso restrito a líderes e equipe administrativa da IEQ Gestão.
                    </p>
                </section>
            </div>
        </>
    );
}
