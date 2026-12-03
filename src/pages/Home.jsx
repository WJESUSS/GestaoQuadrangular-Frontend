import { Helmet } from "react-helmet-async";
import { useNavigate, Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
    ArrowRight, BookOpen, ChevronDown, Crown, Cross,
    Flame, HeartPulse, LogIn, Mail, MapPin, Menu, Quote, X,
} from "lucide-react";

const IGREJA_FUNDO = "/images/igreja_fundo.jpeg";
const LOGO_IEQ     = "/images/quadrangular.png";

const NAV_ITEMS = [
    { id: "origem", label: "Origem" },
    { id: "fundacao", label: "Fundação" },
    { id: "brasil", label: "Brasil" },
    { id: "simbolos", label: "Símbolos" },
    { id: "linha-do-tempo", label: "Linha do Tempo" },
];

const TOC = [
    { id: "origem", n: "01", label: "A origem da Igreja" },
    { id: "fundacao", n: "02", label: "A fundação nos Estados Unidos" },
    { id: "aimee", n: "03", label: "A morte de Aimee e a continuidade" },
    { id: "brasil", n: "04", label: "A chegada ao Brasil" },
    { id: "tendas", n: "05", label: "A expansão por meio das tendas" },
    { id: "expansao", n: "06", label: "As décadas de 1960, 1970 e 1980" },
    { id: "crescimento", n: "07", label: "Crescimento e organização no Brasil" },
    { id: "mundo", n: "08", label: "A Igreja Quadrangular no mundo" },
    { id: "simbolos", n: "09", label: "Os quatro símbolos" },
    { id: "lema", n: "10", label: "O lema da Igreja" },
    { id: "hino", n: "11", label: "O hino quadrangular" },
    { id: "linha-do-tempo", n: "12", label: "Linha do tempo" },
    { id: "conclusao", n: "13", label: "Conclusão" },
];

const PILARES = [
    { n: "1", titulo: "Jesus Cristo, o Salvador", icon: Cross },
    { n: "2", titulo: "Jesus Cristo, o Batizador com o Espírito Santo", icon: Flame },
    { n: "3", titulo: "Jesus Cristo, o Médico dos Médicos", icon: HeartPulse },
    { n: "4", titulo: "Jesus Cristo, o Rei que Voltará", icon: Crown },
];

const CRESCIMENTO = [
    { ano: "1990", membros: "303.267" },
    { ano: "2000", membros: "1.318.805" },
    { ano: "2010", membros: "1.808.389" },
];

const MUNDO = [
    {
        pais: "Estados Unidos",
        texto: "País de origem da denominação, onde está localizada sua sede histórica, no Angelus Temple, em Los Angeles.",
    },
    {
        pais: "Canadá",
        texto: "A expansão começou com o trabalho de Anna D. Britton, que chegou a Vancouver em 1927. Ela participou da formação de uma instituição bíblica e da organização de congregações.",
    },
    {
        pais: "Nigéria",
        texto: "A presença missionária começou por volta de 1950, com atuação em Lagos.",
    },
    {
        pais: "Suécia",
        texto: "A implantação começou em 2014, com missionários enviados a partir do Brasil. Em 2015, o trabalho foi oficializado, com atuação em Gotemburgo e Estocolmo.",
    },
];

const DOUTRINAS = [
    {
        n: "1ª Doutrina",
        titulo: "Jesus Cristo, o Salvador",
        simbolo: "A Cruz",
        cor: "Escarlate (vermelho)",
        corHex: "#B23A48",
        icon: Cross,
        texto: [
            "A cruz representa o sacrifício de Jesus Cristo, que morreu para salvar a humanidade dos pecados.",
            "A primeira doutrina ensina que Jesus veio buscar e salvar aqueles que estavam perdidos. A salvação é apresentada como fundamento da fé cristã.",
        ],
        referencias: "Lucas 19:10 · Romanos 3:23 e Colossenses 1:20.",
    },
    {
        n: "2ª Doutrina",
        titulo: "Jesus Cristo, o Batizador com o Espírito Santo",
        simbolo: "A Pomba",
        cor: "Ouro (amarelo)",
        corHex: "#C8A25A",
        icon: Flame,
        texto: [
            "A pomba simboliza o Espírito Santo e representa o batismo espiritual e o poder concedido por Deus.",
            "A segunda doutrina destaca a promessa do Espírito Santo, que capacita os cristãos para testemunhar e realizar a obra de Deus.",
        ],
        referencias: "Atos 1:5-8 e João 1:32-33.",
    },
    {
        n: "3ª Doutrina",
        titulo: "Jesus Cristo, o Médico dos Médicos",
        simbolo: "O Cálice",
        cor: "Azul-celeste",
        corHex: "#4A90C2",
        icon: HeartPulse,
        texto: [
            "O cálice representa a cura divina e o poder de Jesus sobre as enfermidades.",
            "A terceira doutrina apresenta Jesus como aquele que cura e cuida das necessidades humanas, demonstrando seu amor e sua compaixão.",
        ],
        referencias: "Mateus 8:17 e Marcos 10:45.",
    },
    {
        n: "4ª Doutrina",
        titulo: "Jesus Cristo, o Rei que Voltará",
        simbolo: "A Coroa",
        cor: "Púrpura",
        corHex: "#7C3AED",
        icon: Crown,
        texto: [
            "A coroa simboliza a realeza de Jesus Cristo e sua segunda vinda.",
            "A quarta doutrina ensina que Jesus voltará como Rei dos Reis e que os cristãos devem viver preparados, mantendo firme sua fé e esperança.",
        ],
        referencias: "1 Tessalonicenses 4:16-18 e Mateus 24:30.",
    },
];

const LINHA_DO_TEMPO = [
    { ano: "Outubro de 1922", texto: "Aimee Semple McPherson apresenta os quatro aspectos do ministério de Jesus durante uma pregação em Oakland, nos Estados Unidos." },
    { ano: "1º de janeiro de 1923", texto: "Fundação oficial da Igreja do Evangelho Quadrangular durante a inauguração do Angelus Temple, em Los Angeles." },
    { ano: "1944", texto: "Falecimento de Aimee Semple McPherson. Seu filho, Rolf K. McPherson, assume a liderança." },
    { ano: "1927–1928", texto: "Expansão da denominação no Canadá, com o trabalho de Anna D. Britton." },
    { ano: "15 de novembro de 1951", texto: "Fundação histórica da Igreja do Evangelho Quadrangular no Brasil, em São João da Boa Vista, São Paulo." },
    { ano: "1952", texto: "Início das campanhas evangelísticas em São Paulo, com utilização de tendas." },
    { ano: "Década de 1960", texto: "Expansão nacional sob a liderança de George Russell Faulkner." },
    { ano: "Décadas de 1970 e 1980", texto: "Consolidação da denominação, com crescimento do evangelismo e construção de templos." },
    { ano: "2014–2015", texto: "Implantação e oficialização do trabalho quadrangular na Suécia." },
    { ano: "2020", texto: "Randy Remington assume a presidência internacional da denominação." },
];

function Reveal({ children, delay = 0, className = "" }) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add("is-visible");
                    obs.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` }}>
            {children}
        </div>
    );
}

function LogoIEQ({ size = 42 }) {
    return (
        <img
            src={LOGO_IEQ}
            alt="Logotipo da Igreja do Evangelho Quadrangular"
            width={size}
            height={size}
            style={{ width: size, height: size, minWidth: size, borderRadius: "50%", objectFit: "cover", display: "block" }}
        />
    );
}

function SectionHead({ n, title }) {
    return (
        <header className="section-head">
            <span className="section-num" aria-hidden="true">{n}</span>
            <h2>{title}</h2>
        </header>
    );
}

export default function HomeHistoria() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("origem");

    useEffect(() => {
        const sections = TOC.map(item => document.getElementById(item.id)).filter(Boolean);
        if (!sections.length) return;
        const observer = new IntersectionObserver(
            entries => entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id); }),
            { rootMargin: "-32% 0px -58% 0px", threshold: 0 }
        );
        sections.forEach(section => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!menuOpen) return;
        const onKey = event => { if (event.key === "Escape") setMenuOpen(false); };
        const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
        window.addEventListener("keydown", onKey);
        window.addEventListener("resize", onResize);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("resize", onResize);
        };
    }, [menuOpen]);

    const year = new Date().getFullYear();
    const linkToLogin = () => navigate("/login");

    return (
        <>
            <Helmet>
                <title>História da Igreja do Evangelho Quadrangular | IEQ Gestão</title>
                <meta name="description" content="Conheça a história da Igreja do Evangelho Quadrangular: origem, fundação, chegada ao Brasil, expansão, símbolos e linha do tempo." />
                <meta name="robots" content="index, follow" />
                <meta property="og:title" content="História da Igreja do Evangelho Quadrangular" />
                <meta property="og:description" content="Das origens em Los Angeles à expansão pelo Brasil e pelo mundo." />
                <meta property="og:image" content={IGREJA_FUNDO} />
                <meta property="og:type" content="website" />
            </Helmet>

            <style>{`
        .ieq-home {
          --black:#0B0B0D; --black-2:#141416; --black-3:#1C1C1F;
          --gold:#C8A25A; --gold-strong:#E6C583; --gold-ink:#8A6A2F; --gold-soft:#F5E7C8;
          --paper:#F6F5F2; --surface:#FFFFFF; --surface-soft:#FBFBF9;
          --tint:#F4F2EC; --tint-strong:#E9E5DA;
          --border:#E7E4DC; --border-strong:#D6D1C5;
          --ink:#151517; --body:#46423C; --muted:#6B6862; --muted-2:#9A968D;
          --nav-h:72px;
          font-family:'Inter',system-ui,sans-serif;
          min-height:100vh; overflow-x:hidden; position:relative;
          color:var(--ink); background:var(--paper);
        }
        .ieq-home, .ieq-home *, .ieq-home *::before, .ieq-home *::after { box-sizing:border-box; }
        :where(.ieq-home, .ieq-home *) { margin:0; padding:0; }
        .ieq-home button, .ieq-home a { font-family:inherit; }
        .ieq-home button { cursor:pointer; }
        .ieq-home ::selection { background:var(--gold-strong); color:var(--black); }
        .ieq-home :is(a,button):focus-visible { outline:3px solid var(--gold); outline-offset:3px; }
        .ieq-home section[id], .ieq-home [id] { scroll-margin-top:calc(var(--nav-h) + 24px); }

        /* ══════════ NAVEGAÇÃO ══════════ */
        .home-nav {
          position:fixed; top:0; left:0; right:0; z-index:60; height:var(--nav-h);
          background:rgba(11,11,13,.94); backdrop-filter:blur(14px);
          border-bottom:1px solid rgba(200,162,90,.38);
        }
        .nav-inner {
          width:100%; max-width:1280px; height:100%; margin:0 auto;
          padding:0 clamp(18px,4vw,44px);
          display:flex; align-items:center; justify-content:space-between; gap:18px;
        }
        .brand { display:flex; align-items:center; gap:12px; text-decoration:none; color:#fff; flex-shrink:0; }
        .brand img { border:1px solid rgba(200,162,90,.68); border-radius:50%; }
        .brand-text { display:flex; flex-direction:column; gap:3px; line-height:1.1; }
        .brand-text strong { font-family:'Fraunces','Georgia',serif; font-size:17px; font-weight:600; color:#fff; letter-spacing:.01em; }
        .brand-text small { font-size:9px; font-weight:600; letter-spacing:.18em; text-transform:uppercase; color:rgba(255,255,255,.55); }
        .nav-links { display:flex; align-items:center; gap:2px; list-style:none; }
        .nav-link {
          position:relative; display:inline-flex; align-items:center; height:40px; padding:0 12px;
          font-size:11.5px; font-weight:600; letter-spacing:.09em; text-transform:uppercase;
          color:rgba(255,255,255,.66); text-decoration:none; transition:color .2s;
        }
        .nav-link::after {
          content:""; position:absolute; left:12px; right:12px; bottom:5px; height:1px;
          background:var(--gold-strong); transform:scaleX(0); opacity:0; transition:transform .2s, opacity .2s;
        }
        .nav-link:hover { color:#fff; }
        .nav-link:hover::after, .nav-link.active::after { transform:scaleX(1); opacity:.8; }
        .nav-link.active { color:var(--gold-strong); }
        .nav-cta {
          display:inline-flex; align-items:center; gap:8px; height:42px; padding:0 20px;
          border:1px solid transparent; border-radius:11px; flex-shrink:0;
          background:linear-gradient(135deg, var(--gold-strong), var(--gold)); color:var(--black);
          font-size:12.5px; font-weight:700; letter-spacing:.02em;
          box-shadow:0 12px 24px -14px rgba(200,162,90,.8);
          transition:transform .2s, filter .2s, box-shadow .2s;
        }
        .nav-cta:hover { transform:translateY(-1px); filter:brightness(1.04); box-shadow:0 16px 28px -14px rgba(200,162,90,.9); }
        .nav-burger {
          display:none; width:42px; height:42px; border-radius:11px;
          align-items:center; justify-content:center;
          background:rgba(255,255,255,.04); color:#fff;
          border:1px solid rgba(255,255,255,.22);
        }

        .mobile-menu {
          display:none; position:fixed; top:var(--nav-h); left:0; right:0; z-index:59;
          background:rgba(11,11,13,.98); backdrop-filter:blur(16px);
          border-bottom:1px solid rgba(200,162,90,.4);
          padding:14px clamp(18px,4vw,32px) 24px;
        }
        .mobile-menu.open { display:block; animation:fadeDown .26s ease both; }
        .mobile-link {
          display:flex; align-items:center; justify-content:space-between; padding:14px 4px;
          border-bottom:1px solid rgba(255,255,255,.1);
          color:rgba(255,255,255,.72); text-decoration:none;
          font-size:13px; font-weight:600; letter-spacing:.06em; text-transform:uppercase;
        }
        .mobile-link.active { color:var(--gold-strong); }
        .mobile-menu .nav-cta { width:100%; height:50px; justify-content:center; margin-top:16px; }

        /* ══════════ HERO ══════════ */
        .home-hero {
          position:relative; min-height:94svh; display:flex; align-items:center;
          padding:calc(var(--nav-h) + 44px) clamp(20px,4.5vw,56px) 90px;
          overflow:hidden; background:var(--black);
        }
        .hero-photo {
          position:absolute; inset:0; width:100%; height:100%;
          object-fit:cover; object-position:center 42%;
          filter:saturate(.92) contrast(1.03); transform:scale(1.02);
        }
        .hero-scrim {
          position:absolute; inset:0;
          background:
            radial-gradient(120% 90% at 82% 8%, rgba(200,162,90,.22), rgba(200,162,90,0) 58%),
            linear-gradient(160deg, rgba(5,5,6,.95) 0%, rgba(14,14,16,.84) 46%, rgba(5,5,6,.96) 100%);
        }
        .hero-inner {
          position:relative; z-index:1; width:100%; max-width:1200px; margin:0 auto;
          display:grid; grid-template-columns:minmax(0,1fr) 340px;
          gap:clamp(32px,5vw,64px); align-items:end;
        }
        .hero-copy { max-width:720px; color:#fff; animation:rise .9s cubic-bezier(.22,1,.36,1) both; }
        .eyebrow {
          display:flex; align-items:center; gap:12px;
          font-size:10.5px; font-weight:700; letter-spacing:.26em; text-transform:uppercase;
          color:var(--gold-strong);
        }
        .eyebrow::before { content:""; width:36px; height:1px; background:var(--gold-strong); display:block; }
        .hero-title {
          font-family:'Fraunces','Georgia',serif; font-weight:500;
          font-size:clamp(2.6rem,5.2vw,4.5rem); line-height:1.04; letter-spacing:-.02em;
          margin:22px 0 24px; color:#fff;
        }
        .hero-title em { font-style:italic; color:var(--gold-strong); }
        .hero-desc {
          font-size:clamp(1rem,1.3vw,1.12rem); line-height:1.75;
          color:rgba(255,255,255,.74); max-width:36rem;
        }
        .hero-actions { display:flex; gap:14px; flex-wrap:wrap; margin-top:32px; }

        .btn {
          display:inline-flex; align-items:center; justify-content:center; gap:9px;
          height:52px; padding:0 26px; border-radius:12px;
          font-size:14px; font-weight:700; text-decoration:none;
          border:1.5px solid transparent; transition:transform .2s, box-shadow .2s, background .2s, color .2s, border-color .2s;
        }
        .btn-gold {
          background:linear-gradient(135deg, var(--gold-strong), var(--gold)); color:var(--black);
          box-shadow:0 16px 32px -16px rgba(200,162,90,.8);
        }
        .btn-gold:hover { transform:translateY(-1px); filter:brightness(1.04); box-shadow:0 20px 36px -16px rgba(200,162,90,.9); }
        .btn-outline {
          background:rgba(255,255,255,.04); color:#fff;
          border-color:rgba(255,255,255,.26); backdrop-filter:blur(6px);
        }
        .btn-outline:hover {
          background:rgba(255,255,255,.09); border-color:var(--gold);
          color:var(--gold-strong); transform:translateY(-1px);
        }

        .hero-panel {
          background:rgba(10,10,12,.56); border:1px solid rgba(200,162,90,.34);
          border-radius:20px; padding:26px 26px 22px;
          backdrop-filter:blur(16px); color:#fff;
          animation:rise .9s cubic-bezier(.22,1,.36,1) .12s both;
        }
        .hero-panel-title {
          font-size:10px; font-weight:700; letter-spacing:.2em; text-transform:uppercase;
          color:var(--gold-strong); padding-bottom:16px;
          border-bottom:1px solid rgba(255,255,255,.12);
        }
        .hero-panel ul { list-style:none; display:flex; flex-direction:column; gap:16px; margin-top:18px; }
        .hero-panel li { display:grid; grid-template-columns:66px 1fr; gap:12px; align-items:baseline; }
        .hero-panel strong { font-family:'Fraunces','Georgia',serif; font-size:1.3rem; font-weight:600; color:var(--gold-strong); line-height:1; }
        .hero-panel span { font-size:12px; line-height:1.5; color:rgba(255,255,255,.72); }

        .hero-scroll {
          position:absolute; z-index:2; left:50%; bottom:22px; transform:translateX(-50%);
          display:flex; flex-direction:column; align-items:center; gap:5px;
          font-size:9px; letter-spacing:.28em; text-transform:uppercase;
          color:rgba(255,255,255,.5); text-decoration:none; transition:color .2s;
        }
        .hero-scroll:hover { color:var(--gold-strong); }
        .hero-scroll svg { animation:bounce 2.2s ease-in-out infinite; }

        /* ══════════ ARTIGO ══════════ */
        .home-shell {
          max-width:1200px; margin:0 auto;
          display:grid; grid-template-columns:250px minmax(0,1fr);
          gap:clamp(32px,5vw,72px);
          padding:clamp(56px,8vh,96px) clamp(18px,4.5vw,40px);
          align-items:start;
        }
        .home-toc { position:sticky; top:calc(var(--nav-h) + 24px); }
        .toc-title {
          font-size:10px; font-weight:700; letter-spacing:.2em; text-transform:uppercase;
          color:var(--muted-2); margin-bottom:14px;
        }
        .home-toc ol { list-style:none; display:flex; flex-direction:column; gap:1px; border-left:1px solid var(--border); }
        .home-toc li a {
          display:flex; gap:10px; align-items:baseline; padding:8px 0 8px 15px;
          margin-left:-1px; border-left:2px solid transparent;
          font-size:12.5px; line-height:1.4; color:var(--muted); text-decoration:none;
          transition:color .2s, border-color .2s, background .2s;
        }
        .home-toc li a span { font-family:'Fraunces','Georgia',serif; font-size:10.5px; color:var(--muted-2); }
        .home-toc li a:hover { color:var(--ink); border-left-color:var(--gold); }
        .home-toc li.is-active a {
          color:var(--ink); font-weight:600; border-left-color:var(--gold);
          background:linear-gradient(90deg, var(--tint), transparent);
        }
        .home-toc li.is-active a span { color:var(--gold-ink); }

        .toc-source {
          margin-top:26px; padding:17px 16px;
          background:var(--surface); border:1px solid var(--border); border-radius:14px;
          display:flex; flex-direction:column; gap:5px;
        }
        .toc-source svg { color:var(--gold-ink); margin-bottom:2px; }
        .toc-source strong { font-size:11.5px; color:var(--ink); letter-spacing:.02em; }
        .toc-source a { font-size:11.5px; line-height:1.45; color:var(--gold-ink); text-decoration:none; }
        .toc-source a:hover { text-decoration:underline; }

        .home-article { min-width:0; }
        .art-section {
          padding:clamp(36px,5vw,56px) 0;
          border-top:1px solid var(--border);
        }
        .art-section:first-child { border-top:none; padding-top:0; }
        .section-head { display:flex; align-items:baseline; gap:16px; margin-bottom:22px; }
        .section-num {
          font-family:'Fraunces','Georgia',serif; font-style:italic; font-weight:500;
          font-size:clamp(1.5rem,2.4vw,2rem); line-height:1; color:var(--gold); flex-shrink:0;
        }
        .section-head h2 {
          font-family:'Fraunces','Georgia',serif; font-weight:600;
          font-size:clamp(1.75rem,3.2vw,2.55rem); line-height:1.16; letter-spacing:-.015em; color:var(--ink);
        }
        .home-article p {
          font-size:clamp(1rem,1.15vw,1.06rem); line-height:1.85;
          color:var(--body); margin-bottom:16px;
        }
        .home-article p:last-child { margin-bottom:0; }
        .home-article strong { color:var(--ink); font-weight:700; }
        .subhead {
          font-family:'Fraunces','Georgia',serif; font-size:1.35rem; font-weight:600;
          color:var(--ink); margin:28px 0 12px; letter-spacing:-.01em;
        }

        .pillars { display:grid; grid-template-columns:repeat(2,1fr); gap:14px; margin:26px 0; }
        .pillar {
          display:flex; gap:14px; align-items:flex-start; padding:18px;
          background:var(--surface); border:1px solid var(--border); border-radius:14px;
          box-shadow:0 14px 30px -26px rgba(0,0,0,.4);
        }
        .pillar-ico {
          width:42px; height:42px; flex-shrink:0; border-radius:11px;
          display:grid; place-items:center;
          background:var(--tint); color:var(--gold-ink); border:1px solid var(--border);
        }
        .pillar-num { font-size:10px; font-weight:700; letter-spacing:.16em; color:var(--gold-ink); text-transform:uppercase; }
        .pillar h3 { font-family:'Fraunces','Georgia',serif; font-size:1.08rem; line-height:1.3; color:var(--ink); margin-top:3px; }

        .institutions { list-style:none; display:grid; grid-template-columns:repeat(2,1fr); gap:10px 20px; margin:20px 0; }
        .institutions li {
          position:relative; padding-left:20px;
          font-size:14px; line-height:1.55; color:var(--body);
        }
        .institutions li::before {
          content:""; position:absolute; left:0; top:.55em;
          width:7px; height:7px; transform:rotate(45deg); background:var(--gold);
        }

        .stats-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin:24px 0; }
        .stat-card {
          padding:20px; background:var(--surface); border:1px solid var(--border);
          border-radius:14px; box-shadow:0 14px 30px -26px rgba(0,0,0,.4);
        }
        .stat-card span { font-size:10.5px; font-weight:700; letter-spacing:.16em; text-transform:uppercase; color:var(--muted-2); }
        .stat-card strong { display:block; font-family:'Fraunces','Georgia',serif; font-size:1.9rem; line-height:1; color:var(--ink); margin:9px 0 5px; }
        .stat-card small { font-size:11.5px; color:var(--muted); }

        .world-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:14px; margin:24px 0; }
        .world-card { padding:20px; background:var(--surface); border:1px solid var(--border); border-radius:14px; }
        .world-card h4 {
          display:flex; align-items:center; gap:9px;
          font-size:12px; font-weight:700; letter-spacing:.08em; text-transform:uppercase;
          color:var(--ink); margin-bottom:8px;
        }
        .world-card h4 svg { color:var(--gold-ink); flex-shrink:0; }
        .world-card p { font-size:13.5px; line-height:1.7; color:var(--body); margin:0; }

        .global-stat {
          display:grid; grid-template-columns:repeat(3,1fr); gap:18px;
          margin-top:22px; padding:26px;
          background:var(--black); border:1px solid rgba(200,162,90,.34); border-radius:18px;
        }
        .global-stat div strong {
          display:block; font-family:'Fraunces','Georgia',serif; font-weight:600;
          font-size:clamp(1.6rem,2.6vw,2.1rem); line-height:1; color:var(--gold-strong);
        }
        .global-stat div span { display:block; margin-top:7px; font-size:11.5px; line-height:1.45; color:rgba(255,255,255,.6); }
        .global-stat-note {
          grid-column:1 / -1; padding-top:14px; border-top:1px solid rgba(255,255,255,.12);
          font-size:11.5px; line-height:1.6; color:rgba(255,255,255,.46);
        }

        .doctrine-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:16px; margin-top:26px; }
        .doctrine-card {
          position:relative; overflow:hidden; padding:24px 22px 22px;
          background:var(--surface); border:1px solid var(--border); border-radius:16px;
          box-shadow:0 16px 34px -28px rgba(0,0,0,.4);
        }
        .doctrine-card::before {
          content:""; position:absolute; top:0; left:0; right:0; height:3px; background:var(--doc);
        }
        .doc-top { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px; }
        .doc-num { font-family:'Fraunces','Georgia',serif; font-style:italic; font-size:1rem; color:var(--doc); }
        .doc-ico {
          width:40px; height:40px; flex-shrink:0; border-radius:50%;
          display:grid; place-items:center;
          background:var(--tint); color:var(--doc); border:1px solid var(--border);
        }
        .doctrine-card h3 {
          font-family:'Fraunces','Georgia',serif; font-size:1.28rem; font-weight:600;
          line-height:1.24; color:var(--ink); margin-bottom:11px;
        }
        .doc-meta { display:flex; gap:7px; flex-wrap:wrap; margin-bottom:13px; }
        .doc-tag {
          padding:5px 9px; border-radius:999px;
          background:var(--tint); border:1px solid var(--border);
          font-size:10px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--gold-ink);
        }
        .doctrine-card p { font-size:13.5px; line-height:1.7; margin-bottom:10px; }
        .doc-ref {
          display:block; margin-top:13px; padding-top:13px;
          border-top:1px solid var(--border);
          font-size:11.5px; line-height:1.55; color:var(--muted);
        }
        .doc-ref b { color:var(--ink); font-weight:700; }

        .quote-feature {
          position:relative; overflow:hidden; margin:26px 0;
          padding:clamp(26px,4vw,42px);
          background:linear-gradient(150deg, #17171A, #0B0B0D);
          border:1px solid rgba(200,162,90,.36); border-radius:18px;
        }
        .quote-feature::before {
          content:"“"; position:absolute; top:-18px; right:22px;
          font-family:'Fraunces','Georgia',serif; font-size:8rem; line-height:1;
          color:rgba(200,162,90,.14); pointer-events:none;
        }
        .quote-feature blockquote {
          position:relative; max-width:30ch;
          font-family:'Fraunces','Georgia',serif; font-style:italic; font-weight:500;
          font-size:clamp(1.35rem,2.4vw,1.85rem); line-height:1.42; color:#fff;
        }
        .quote-feature cite {
          display:block; margin-top:16px; font-style:normal;
          font-size:10.5px; font-weight:700; letter-spacing:.24em; text-transform:uppercase;
          color:var(--gold-strong);
        }

        .legend-timeline { list-style:none; position:relative; margin-top:28px; padding-left:30px; }
        .legend-timeline::before {
          content:""; position:absolute; left:7px; top:6px; bottom:6px; width:1px;
          background:linear-gradient(180deg, var(--gold), rgba(200,162,90,.15));
        }
        .legend-timeline li { position:relative; padding-bottom:24px; }
        .legend-timeline li:last-child { padding-bottom:0; }
        .legend-timeline li::before {
          content:""; position:absolute; left:-30px; top:5px;
          width:15px; height:15px; border-radius:50%;
          background:var(--paper); border:2px solid var(--gold);
        }
        .tl-year {
          display:block; font-family:'Fraunces','Georgia',serif; font-weight:600;
          font-size:1.02rem; color:var(--gold-ink); margin-bottom:3px;
        }
        .tl-text { font-size:14px; line-height:1.68; color:var(--body); }

        .cta-banner {
          margin-top:8px; padding:clamp(30px,5vw,50px); border-radius:20px; text-align:center;
          background:
            radial-gradient(90% 120% at 50% 0%, rgba(200,162,90,.2), rgba(200,162,90,0) 62%),
            var(--black);
          border:1px solid rgba(200,162,90,.34);
        }
        .cta-eyebrow {
          font-size:10px; font-weight:700; letter-spacing:.24em; text-transform:uppercase;
          color:var(--gold-strong); margin-bottom:16px;
        }
        .cta-phrase {
          font-family:'Fraunces','Georgia',serif; font-weight:500;
          font-size:clamp(1.55rem,3vw,2.35rem); line-height:1.32; color:#fff;
          max-width:26ch; margin:0 auto 16px;
        }
        .cta-phrase em { font-style:italic; color:var(--gold-strong); }
        .cta-text {
          max-width:52ch; margin:0 auto 24px;
          font-size:13.5px; line-height:1.7; color:rgba(255,255,255,.68);
        }
        .cta-banner .btn-gold { margin:0 auto; }

        .source-note {
          margin-top:26px; padding:17px 19px;
          background:var(--tint); border-left:2px solid var(--gold); border-radius:0 12px 12px 0;
          font-size:12px; line-height:1.7; color:var(--muted);
        }
        .source-note a { color:var(--gold-ink); font-weight:600; text-decoration:none; }
        .source-note a:hover { text-decoration:underline; }

        /* ══════════ RODAPÉ ══════════ */
        .home-footer {
          margin-top:clamp(24px,5vh,48px);
          background:var(--black); color:#fff;
          padding:clamp(40px,6vw,64px) clamp(18px,4.5vw,56px) 0;
          border-top:1px solid rgba(200,162,90,.3);
        }
        .footer-inner { max-width:1200px; margin:0 auto; }
        .footer-grid { display:grid; grid-template-columns:1.4fr 1fr 1fr; gap:36px; }
        .footer-brand { display:flex; align-items:center; gap:12px; }
        .footer-brand img { border:1px solid rgba(200,162,90,.6); border-radius:50%; }
        .footer-brand strong { display:block; font-family:'Fraunces','Georgia',serif; font-size:18px; font-weight:600; color:#fff; }
        .footer-brand small { display:block; margin-top:3px; font-size:9px; font-weight:600; letter-spacing:.18em; text-transform:uppercase; color:rgba(255,255,255,.52); }
        .footer-desc { margin-top:16px; max-width:34ch; font-size:12.5px; line-height:1.75; color:rgba(255,255,255,.6); }
        .footer-h { font-size:10px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--gold-strong); margin-bottom:14px; }
        .footer-list { list-style:none; display:flex; flex-direction:column; gap:9px; }
        .footer-list a {
          display:inline-flex; align-items:center; gap:8px;
          font-size:12.5px; color:rgba(255,255,255,.64); text-decoration:none; transition:color .2s;
        }
        .footer-list a:hover { color:var(--gold-strong); }
        .footer-bar {
          margin-top:40px; padding:18px 0 22px;
          border-top:1px solid rgba(255,255,255,.12);
          display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between;
          font-size:10.5px; line-height:1.6; color:rgba(255,255,255,.44);
        }
        .footer-bar a { color:var(--gold-strong); text-decoration:none; }
        .footer-bar a:hover { text-decoration:underline; }

        /* ══════════ ANIMAÇÕES ══════════ */
        .reveal {
          opacity:0; transform:translateY(28px);
          transition:opacity .75s ease var(--d,0ms), transform .75s cubic-bezier(.22,1,.36,1) var(--d,0ms);
        }
        .reveal.is-visible { opacity:1; transform:none; }
        @keyframes rise { from{opacity:0;transform:translateY(26px)} to{opacity:1;transform:none} }
        @keyframes bounce { 0%,100%{transform:translateY(0);opacity:.5} 50%{transform:translateY(7px);opacity:1} }
        @keyframes fadeDown { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:none} }

        /* ══════════ RESPONSIVO ══════════ */
        @media (max-width:1024px) {
          .nav-links { display:none; }
          .nav-burger { display:inline-flex; }
          .home-shell { grid-template-columns:1fr; }
          .home-aside { display:none; }
          .hero-inner { grid-template-columns:1fr; align-items:start; gap:34px; }
          .hero-panel { max-width:480px; }
          .footer-grid { grid-template-columns:1fr 1fr; }
          .footer-grid > div:first-child { grid-column:1 / -1; }
        }
        @media (max-width:760px) {
          .home-hero { min-height:auto; padding:calc(var(--nav-h) + 42px) 20px 74px; }
          .hero-title { font-size:clamp(2.2rem,8.4vw,3rem); }
          .hero-desc { font-size:.98rem; }
          .hero-panel { padding:22px; }
          .home-shell { padding-top:42px; padding-bottom:56px; }
          .pillars, .doctrine-grid, .world-grid, .institutions, .stats-grid { grid-template-columns:1fr; }
          .global-stat { grid-template-columns:1fr; padding:22px; }
          .section-head { gap:12px; }
          .nav-cta { display:none; }
          .hero-actions { flex-direction:column; align-items:stretch; }
          .hero-actions .btn { width:100%; }
        }
        @media (max-width:520px) {
          .brand-text small { display:none; }
          .footer-grid { grid-template-columns:1fr; gap:26px; }
          .footer-grid > div:first-child { grid-column:auto; }
          .footer-bar { flex-direction:column; align-items:flex-start; }
          .quote-feature blockquote { max-width:none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal { opacity:1 !important; transform:none !important; transition:none !important; }
          .hero-copy, .hero-panel, .mobile-menu.open { animation:none !important; }
          .hero-scroll svg { animation:none !important; }
        }
      `}</style>

            <div className="ieq-home">
                <header className="home-nav">
                    <div className="nav-inner">
                        <a className="brand" href="#inicio" aria-label="Igreja do Evangelho Quadrangular — início">
                            <LogoIEQ size={42} />
                            <span className="brand-text">
                                <strong>IEQ Gestão</strong>
                                <small>Igreja do Evangelho Quadrangular</small>
                            </span>
                        </a>

                        <nav aria-label="Navegação principal">
                            <ul className="nav-links">
                                {NAV_ITEMS.map(item => (
                                    <li key={item.id}>
                                        <a
                                            className={`nav-link${activeSection === item.id ? " active" : ""}`}
                                            href={`#${item.id}`}
                                            aria-current={activeSection === item.id ? "true" : undefined}
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <button className="nav-cta" onClick={linkToLogin}>
                            <LogIn size={15} strokeWidth={2.4} /> Entrar
                        </button>

                        <button
                            className="nav-burger"
                            onClick={() => setMenuOpen(open => !open)}
                            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                            aria-expanded={menuOpen}
                            aria-controls="home-mobile-menu"
                        >
                            {menuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </header>

                <div className={`mobile-menu${menuOpen ? " open" : ""}`} id="home-mobile-menu">
                    {NAV_ITEMS.map(item => (
                        <a
                            key={item.id}
                            className={`mobile-link${activeSection === item.id ? " active" : ""}`}
                            href={`#${item.id}`}
                            onClick={() => setMenuOpen(false)}
                        >
                            {item.label}
                            <ArrowRight size={16} />
                        </a>
                    ))}
                    <button className="nav-cta" onClick={() => { setMenuOpen(false); linkToLogin(); }}>
                        <LogIn size={16} strokeWidth={2.4} /> Entrar no Sistema
                    </button>
                </div>

                <main id="inicio">
                    <section className="home-hero" aria-label="História da Igreja do Evangelho Quadrangular">
                        <img className="hero-photo" src={IGREJA_FUNDO} alt="" aria-hidden="true" fetchpriority="high" decoding="async" />
                        <div className="hero-scrim" aria-hidden="true" />

                        <div className="hero-inner">
                            <div className="hero-copy">
                                <p className="eyebrow">Arquivo histórico</p>
                                <h1 className="hero-title">
                                    História da Igreja do <em>Evangelho Quadrangular</em>
                                </h1>
                                <p className="hero-desc">
                                    Das origens em Los Angeles, nos Estados Unidos, à expansão pelo Brasil e pelo mundo:
                                    conheça a trajetória de uma denominação cristã marcada pela mensagem do Evangelho Quadrangular.
                                </p>
                                <div className="hero-actions">
                                    <a className="btn btn-gold" href="#origem">
                                        Explorar a história <ArrowRight size={16} strokeWidth={2.4} />
                                    </a>
                                    <button className="btn btn-outline" onClick={linkToLogin}>
                                        <LogIn size={16} strokeWidth={2.4} /> Entrar no sistema
                                    </button>
                                </div>
                            </div>

                            <aside className="hero-panel" aria-label="Marcos da história">
                                <p className="hero-panel-title">Marcos da história</p>
                                <ul>
                                    <li><strong>1922</strong><span>Visão do Evangelho Quadrangular</span></li>
                                    <li><strong>1923</strong><span>Fundação oficial nos Estados Unidos</span></li>
                                    <li><strong>1951</strong><span>Fundação histórica no Brasil</span></li>
                                    <li><strong>150</strong><span>Países alcançados em 2022</span></li>
                                </ul>
                            </aside>
                        </div>

                        <a className="hero-scroll" href="#origem">
                            Role para ler <ChevronDown size={18} />
                        </a>
                    </section>

                    <div className="home-shell">
                        <aside className="home-aside">
                            <nav className="home-toc" aria-label="Sumário da história">
                                <p className="toc-title">Nesta página</p>
                                <ol>
                                    {TOC.map(item => (
                                        <li key={item.id} className={activeSection === item.id ? "is-active" : ""}>
                                            <a href={`#${item.id}`}>
                                                <span>{item.n}</span>
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ol>

                                <div className="toc-source">
                                    <BookOpen size={18} />
                                    <strong>Fonte de pesquisa</strong>
                                    <a href="https://pt.wikipedia.org/wiki/Igreja_Quadrangular" target="_blank" rel="noopener noreferrer">
                                        Wikipédia — Igreja Quadrangular
                                    </a>
                                </div>
                            </nav>
                        </aside>

                        <article className="home-article">
                            <section id="origem" className="art-section">
                                <Reveal>
                                    <SectionHead n="01" title="A origem da Igreja do Evangelho Quadrangular" />
                                    <p>A Igreja do Evangelho Quadrangular é uma denominação cristã evangélica de tradição pentecostal, fundada nos Estados Unidos por Aimee Semple McPherson, conhecida como Irmã Aimee.</p>
                                    <p>A história da Igreja começa com o ministério de Aimee, uma evangelista que anunciava a mensagem de Jesus Cristo e destacava quatro aspectos fundamentais de sua missão.</p>
                                    <p>Em outubro de 1922, durante uma pregação na cidade de Oakland, na Califórnia, Aimee apresentou sua visão do Evangelho Quadrangular, também conhecido como Evangelho Pleno.</p>
                                    <p>Essa mensagem apresenta Jesus Cristo de quatro maneiras:</p>

                                    <div className="pillars">
                                        {PILARES.map(pilar => {
                                            const Icon = pilar.icon;
                                            return (
                                                <div className="pillar" key={pilar.n}>
                                                    <span className="pillar-ico"><Icon size={19} /></span>
                                                    <div>
                                                        <span className="pillar-num">{pilar.n}º aspecto</span>
                                                        <h3>{pilar.titulo}.</h3>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <p>Esses quatro aspectos se tornaram a base doutrinária e a identidade da Igreja do Evangelho Quadrangular.</p>
                                </Reveal>
                            </section>

                            <section id="fundacao" className="art-section">
                                <Reveal>
                                    <SectionHead n="02" title="A fundação oficial nos Estados Unidos" />
                                    <p>Em 1º de janeiro de 1923, aconteceu a fundação oficial da Igreja do Evangelho Quadrangular, durante a inauguração do Angelus Temple, localizado em Los Angeles, na Califórnia, Estados Unidos.</p>
                                    <p>O templo tinha capacidade para aproximadamente cinco mil pessoas e se tornou a sede histórica da denominação.</p>
                                    <p>Aimee também fundou uma instituição de formação bíblica chamada L.I.F.E. Bible College, que contribuiu para a preparação de pessoas para o ministério.</p>
                                    <p>Suas pregações atraíam multidões e alcançaram grande notoriedade nos Estados Unidos, contribuindo para a expansão da mensagem quadrangular.</p>
                                </Reveal>
                            </section>

                            <section id="aimee" className="art-section">
                                <Reveal>
                                    <SectionHead n="03" title="A morte de Aimee e a continuidade da Igreja" />
                                    <p>Aimee Semple McPherson faleceu em 1944.</p>
                                    <p>Após sua morte, seu filho, Rolf K. McPherson, assumiu a liderança da Igreja, permanecendo nessa posição durante 37 anos.</p>
                                    <p>Durante sua administração, a denominação cresceu significativamente, passando de aproximadamente 400 igrejas para mais de 10 mil.</p>
                                    <p>Com o passar dos anos, outros líderes também assumiram a presidência internacional da denominação, dando continuidade ao trabalho iniciado por Aimee.</p>
                                    <p>Entre eles estão John R. Holland, Harold Helms, Paul C. Risser, Jack W. Hayford e Randy Remington.</p>
                                </Reveal>
                            </section>

                            <section id="brasil" className="art-section">
                                <Reveal>
                                    <SectionHead n="04" title="A chegada da Igreja Quadrangular ao Brasil" />
                                    <p>A história da Igreja do Evangelho Quadrangular no Brasil começou por meio do trabalho missionário.</p>
                                    <p>Os principais nomes ligados à implantação da denominação no país foram Harold Edwin Williams, missionário americano, e Jesus Hermírio Vasquez Ramos, pastor de origem peruana.</p>
                                    <p>O trabalho começou em uma casa na cidade de Poços de Caldas, em Minas Gerais, onde também funcionava uma escola de inglês.</p>
                                    <p>Posteriormente, a obra foi transferida para São João da Boa Vista, no estado de São Paulo, onde foi construído um pequeno templo.</p>
                                    <p>Em 15 de novembro de 1951, aconteceu a fundação histórica da Igreja do Evangelho Quadrangular no Brasil, em São João da Boa Vista.</p>
                                </Reveal>
                            </section>

                            <section id="tendas" className="art-section">
                                <Reveal>
                                    <SectionHead n="05" title="A expansão por meio das tendas" />
                                    <p>Em 1952, os missionários chegaram à capital paulista para realizar campanhas evangelísticas.</p>
                                    <p>Pouco depois, começaram a utilizar uma tenda de lona para realizar cultos e pregações.</p>
                                    <p>O trabalho passou por diferentes localidades, como Cambuci, Água Branca e Rua Brigadeiro Galvão.</p>
                                    <p>As tendas se tornaram uma das características mais marcantes da expansão da Igreja Quadrangular no Brasil.</p>
                                    <p>Elas eram utilizadas para reunir pessoas, anunciar o Evangelho e realizar campanhas de evangelização.</p>
                                    <p>Mulheres da Igreja também participaram ativamente desse trabalho. Algumas aprenderam a confeccionar tendas com a ajuda de um irmão que tinha experiência com circo.</p>
                                    <p>Assim, as tendas passaram a ser produzidas e utilizadas em diferentes cidades.</p>
                                    <p>A mensagem quadrangular alcançou lugares como Casa Verde, Americana, Limeira, Vitória e Curitiba.</p>
                                    <p>Cada campanha evangelística contribuía para a formação de novos grupos de pessoas que, posteriormente, poderiam se organizar como novas igrejas.</p>
                                </Reveal>
                            </section>

                            <section id="expansao" className="art-section">
                                <Reveal>
                                    <SectionHead n="06" title="A expansão nas décadas de 1960, 1970 e 1980" />
                                    <p>Na década de 1960, a Igreja passou a ser liderada pelo pastor George Russell Faulkner.</p>
                                    <p>Durante esse período, foi estabelecida uma meta missionária: levar a mensagem quadrangular a todas as capitais dos estados brasileiros e, posteriormente, alcançar os demais municípios.</p>
                                    <p>As campanhas evangelísticas continuaram sendo uma importante estratégia de expansão.</p>
                                    <p>As tendas chegavam às cidades, reuniam pessoas e contribuíam para a formação de novas comunidades cristãs.</p>
                                    <p>No final da década de 1970 e durante a década de 1980, a Igreja foi marcada pelo evangelismo dinâmico e pela construção de templos maiores e mais estruturados.</p>
                                    <p>Esse processo ajudou a consolidar a presença da denominação em diversas regiões do Brasil.</p>
                                </Reveal>
                            </section>

                            <section id="crescimento" className="art-section">
                                <Reveal>
                                    <SectionHead n="07" title="O crescimento e a organização da Igreja no Brasil" />
                                    <p>Com o passar dos anos, a Igreja Quadrangular ampliou sua estrutura ministerial e administrativa.</p>
                                    <p>A denominação passou a contar com milhares de templos, salões, tabernáculos, congregações e pontos de pregação.</p>
                                    <p>Também cresceu a participação de ministros, aspirantes, obreiros, diáconos e diaconisas.</p>
                                    <p>A estrutura de formação ministerial passou a contar com instituições e iniciativas importantes, como:</p>

                                    <ul className="institutions">
                                        <li>Instituto Teológico Quadrangular (ITQ).</li>
                                        <li>Centro de Treinamento Missionário Quadrangular (CTMQ).</li>
                                        <li>Secretaria Geral de Educação e Cultura (SGEC).</li>
                                        <li>Editora e Publicadora Quadrangular George Russell.</li>
                                    </ul>

                                    <p>Essas instituições contribuem para a formação bíblica, teológica e ministerial de pessoas que desejam servir à Igreja.</p>

                                    <h3 className="subhead">Crescimento da Igreja no Brasil</h3>
                                    <p>Segundo os dados históricos do IBGE apresentados no artigo consultado, a denominação registrou os seguintes números:</p>

                                    <div className="stats-grid">
                                        {CRESCIMENTO.map(item => (
                                            <div className="stat-card" key={item.ano}>
                                                <span>Em {item.ano}</span>
                                                <strong>{item.membros}</strong>
                                                <small>membros</small>
                                            </div>
                                        ))}
                                    </div>

                                    <p>Esses números demonstram a expansão da Igreja Quadrangular no Brasil durante aquele período.</p>
                                </Reveal>
                            </section>

                            <section id="mundo" className="art-section">
                                <Reveal>
                                    <SectionHead n="08" title="A Igreja Quadrangular no mundo" />
                                    <p>A Igreja do Evangelho Quadrangular não permaneceu restrita aos Estados Unidos ou ao Brasil. Ao longo de sua história, a denominação se expandiu para diferentes países.</p>
                                    <p>Entre os locais mencionados em sua história estão:</p>

                                    <div className="world-grid">
                                        {MUNDO.map(item => (
                                            <div className="world-card" key={item.pais}>
                                                <h4><MapPin size={15} /> {item.pais}</h4>
                                                <p>{item.texto}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="global-stat">
                                        <div><strong>67.500</strong><span>igrejas em 2022</span></div>
                                        <div><strong>8,8 milhões</strong><span>de membros</span></div>
                                        <div><strong>150</strong><span>países alcançados</span></div>
                                        <p className="global-stat-note">Dados apresentados no artigo consultado, referentes ao ano de 2022.</p>
                                    </div>
                                </Reveal>
                            </section>

                            <section id="simbolos" className="art-section">
                                <Reveal>
                                    <SectionHead n="09" title="O significado dos quatro símbolos da Igreja Quadrangular" />
                                    <p>Uma das características mais importantes da Igreja Quadrangular é seu emblema, que representa os quatro aspectos do ministério de Jesus Cristo.</p>
                                    <p>Cada símbolo possui um significado doutrinário e uma representação bíblica.</p>

                                    <div className="doctrine-grid">
                                        {DOUTRINAS.map(item => {
                                            const Icon = item.icon;
                                            return (
                                                <article
                                                    className="doctrine-card"
                                                    key={item.n}
                                                    style={{ "--doc": item.corHex }}
                                                >
                                                    <div className="doc-top">
                                                        <span className="doc-num">{item.n}</span>
                                                        <span className="doc-ico"><Icon size={18} /></span>
                                                    </div>
                                                    <h3>{item.titulo}</h3>
                                                    <div className="doc-meta">
                                                        <span className="doc-tag">Símbolo: {item.simbolo}</span>
                                                        <span className="doc-tag">Cor: {item.cor}</span>
                                                    </div>
                                                    {item.texto.map(paragrafo => <p key={paragrafo}>{paragrafo}</p>)}
                                                    <span className="doc-ref"><b>Referências:</b> {item.referencias}</span>
                                                </article>
                                            );
                                        })}
                                    </div>

                                    <p style={{ marginTop: 22 }}>Esses quatro símbolos representam o fundamento doutrinário que identifica a Igreja do Evangelho Quadrangular.</p>
                                </Reveal>
                            </section>

                            <section id="lema" className="art-section">
                                <Reveal>
                                    <SectionHead n="10" title="O lema da Igreja do Evangelho Quadrangular" />
                                    <p>O lema bíblico da denominação está em Hebreus 13:8:</p>

                                    <div className="quote-feature">
                                        <Quote size={22} color="var(--gold-strong)" aria-hidden="true" />
                                        <blockquote>“Jesus Cristo é o mesmo ontem, e hoje, e eternamente.”</blockquote>
                                        <cite>Hebreus 13:8</cite>
                                    </div>

                                    <p>Esse versículo expressa a convicção de que Jesus Cristo permanece o mesmo em todos os tempos.</p>
                                    <p>Ele é o Salvador, o Batizador com o Espírito Santo, o Médico dos Médicos e o Rei que Voltará.</p>
                                </Reveal>
                            </section>

                            <section id="hino" className="art-section">
                                <Reveal>
                                    <SectionHead n="11" title="O hino da Igreja Quadrangular" />
                                    <p>O hino da Igreja Quadrangular foi originalmente criado em inglês por Aimee Semple McPherson e adaptado para o português pelo pastor Adiel de Oliveira.</p>
                                    <p>Sua mensagem destaca a importância da evangelização, da perseverança e da proclamação do Evangelho.</p>
                                    <p>O hino também apresenta as quatro doutrinas da denominação, reafirmando a salvação, a cura divina, o batismo no Espírito Santo e a volta de Jesus.</p>
                                </Reveal>
                            </section>

                            <section id="linha-do-tempo" className="art-section">
                                <Reveal>
                                    <SectionHead n="12" title="Linha do tempo da história quadrangular" />
                                    <ol className="legend-timeline">
                                        {LINHA_DO_TEMPO.map(item => (
                                            <li key={item.ano}>
                                                <span className="tl-year">{item.ano}</span>
                                                <span className="tl-text">{item.texto}</span>
                                            </li>
                                        ))}
                                    </ol>
                                </Reveal>
                            </section>

                            <section id="conclusao" className="art-section">
                                <Reveal>
                                    <SectionHead n="13" title="Conclusão: a importância da história quadrangular" />
                                    <p>A história da Igreja do Evangelho Quadrangular mostra como uma mensagem pregada por Aimee Semple McPherson nos Estados Unidos se transformou em um movimento cristão internacional.</p>
                                    <p>No Brasil, a expansão aconteceu por meio de missionários, campanhas evangelísticas, tendas, formação de novas comunidades e construção de templos.</p>
                                    <p>Mais do que conhecer datas, nomes e acontecimentos, compreender a história quadrangular significa conhecer a mensagem central que identifica essa denominação:</p>

                                    <div className="cta-banner">
                                        <p className="cta-eyebrow">A mensagem central</p>
                                        <p className="cta-phrase">
                                            JESUS CRISTO <em>salva</em>, <em>batiza</em> com o Espírito Santo, <em>cura</em> e <em>voltará</em>.
                                        </p>
                                        <p className="cta-text">
                                            Essa mensagem representa a identidade doutrinária da Igreja do Evangelho Quadrangular
                                            e continua sendo a base de sua missão evangelística.
                                        </p>
                                        <button className="btn btn-gold" onClick={linkToLogin}>
                                            <LogIn size={16} strokeWidth={2.4} /> Entrar no sistema
                                        </button>
                                    </div>

                                    <div className="source-note">
                                        <strong>Fonte de pesquisa:</strong>{" "}
                                        <a href="https://pt.wikipedia.org/wiki/Igreja_Quadrangular" target="_blank" rel="noopener noreferrer">
                                            Wikipédia — Igreja Quadrangular
                                        </a>.
                                        {" "}Observação: este material é uma síntese organizada do artigo indicado. Os números apresentados são dados históricos referentes aos períodos mencionados, e não uma contagem atualizada da denominação.
                                    </div>
                                </Reveal>
                            </section>
                        </article>
                    </div>
                </main>

                <footer className="home-footer">
                    <div className="footer-inner">
                        <div className="footer-grid">
                            <div>
                                <div className="footer-brand">
                                    <LogoIEQ size={44} />
                                    <span>
                                        <strong>IEQ Gestão</strong>
                                        <small>Igreja do Evangelho Quadrangular</small>
                                    </span>
                                </div>
                                <p className="footer-desc">
                                    Dois mil anos de uma mensagem que não muda: Jesus Cristo é o mesmo ontem, e hoje, e eternamente.
                                </p>
                            </div>

                            <nav aria-label="Navegação do rodapé">
                                <h3 className="footer-h">Navegação</h3>
                                <ul className="footer-list">
                                    {NAV_ITEMS.map(item => (
                                        <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
                                    ))}
                                </ul>
                            </nav>

                            <div>
                                <h3 className="footer-h">Acesso</h3>
                                <ul className="footer-list">
                                    <li><Link to="/login"><LogIn size={14} /> Entrar no Sistema</Link></li>
                                    <li>
                                        <a href="https://pt.wikipedia.org/wiki/Igreja_Quadrangular" target="_blank" rel="noopener noreferrer">
                                            <BookOpen size={14} /> Fonte de pesquisa
                                        </a>
                                    </li>
                                    <li><a href="mailto:washquesia@gmail.com"><Mail size={14} /> washquesia@gmail.com</a></li>
                                </ul>
                            </div>
                        </div>

                        <div className="footer-bar">
                            <p>© {year} Igreja do Evangelho Quadrangular — Pituaçu. Todos os direitos reservados.</p>
                            <p>História da Igreja do Evangelho Quadrangular · Uso exclusivo da IEQ</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
