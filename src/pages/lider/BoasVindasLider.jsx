import React from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import VersiculoAleatorio from "../../components/VersiculoAleatorio.jsx";

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function BoasVindasLider({ usuarioLogado, celula, isDark, onClose }) {
    return (
        <AnimatePresence>
            <Motion.div
                initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                onClick={onClose}
                style={{
                    position:"fixed", inset:0,
                    background:"rgba(0,0,0,.78)",
                    backdropFilter:"blur(8px)", zIndex:50, overflowY:"auto",
                }}
            >
                <div style={{ minHeight:"100%", display:"flex", alignItems:"flex-start", justifyContent:"center", padding:"40px 20px" }}>
                    {/* ── Card principal ── */}
                    <Motion.div
                        initial={{ opacity:0, scale:.9, y:40 }}
                        animate={{ opacity:1, scale:1, y:0 }}
                        exit={{ opacity:0, scale:.9, y:40 }}
                        transition={{ type:"spring", damping:25, stiffness:300 }}
                        onClick={e => e.stopPropagation()}
                        style={{
                            background:"var(--dl-bg-el)", borderRadius:24,
                            border:"1px solid var(--dl-card-border)",
                            padding:"40px 32px 32px",
                            maxWidth:540, width:"100%",
                            boxShadow:"var(--dl-card-shadow-lg, 0 40px 100px -30px rgba(0,0,0,.55))",
                            position:"relative",
                            overflow:"hidden",
                        }}
                    >
                        {/* Filete dourado */}
                        <div style={{ position:"absolute", top:0, left:0, right:0, height:2,
                            background:"linear-gradient(90deg,transparent,rgba(200,162,90,.55) 20%,#C8A25A 50%,rgba(200,162,90,.55) 80%,transparent)" }} />

                        {/* Botão fechar */}
                        <button onClick={onClose} style={{
                            position:"absolute", top:16, right:16,
                            background:"none", border:"1px solid var(--dl-border)", borderRadius:12, cursor:"pointer",
                            color:"var(--dl-text)", padding:8, display:"flex",
                            transition:"all .2s",
                        }}
                                onMouseEnter={e => { e.currentTarget.style.background="var(--dl-hover-gold-bg)"; e.currentTarget.style.borderColor="#C8A25A"; e.currentTarget.style.color="var(--dl-accent)"; }}
                                onMouseLeave={e => { e.currentTarget.style.background="none"; e.currentTarget.style.borderColor="var(--dl-border)"; e.currentTarget.style.color="var(--dl-text)"; }}>
                            <X size={18} />
                        </button>

                        {/* ── Cabeçalho ── */}
                        <Motion.div initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }} transition={{ delay:.1 }}
                                    style={{ textAlign:"center", marginBottom:30 }}>
                            <Motion.div animate={{ rotate:360 }} transition={{ duration:3, repeat:Infinity, ease:"linear" }}
                                        style={{ display:"inline-block", marginBottom:14 }}>
                                <Sparkles size={34} style={{ color:"var(--dl-accent)", filter:"drop-shadow(0 0 10px rgba(200,162,90,.45))" }} />
                            </Motion.div>
                            <h1 style={{
                                fontFamily:"'Fraunces',Georgia,serif", fontSize:"clamp(24px,5vw,32px)",
                                fontWeight:600, letterSpacing:"-.01em", textTransform:"none",
                                color:"var(--dl-text)", textShadow:"none",
                                margin:"0 0 10px",
                            }}>Bem-vindo, líder!</h1>
                            <p style={{ fontFamily:"'Inter',sans-serif", fontSize:16, fontWeight:600, color:"var(--dl-accent)", margin:0 }}>
                                {usuarioLogado?.nome || "Líder"}
                            </p>
                            <p style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:500, letterSpacing:".1em", textTransform:"uppercase", color:"var(--dl-text-sec)", margin:"8px 0 0" }}>
                                Célula {celula?.nome || "---"}
                            </p>
                        </Motion.div>

                        <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(200,162,90,.45),transparent)", margin:"0 0 26px" }} />

                        {/* ── Texto bíblico ── */}
                        <Motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:.3 }}
                                    style={{ display:"flex", justifyContent:"center", marginTop:16 }}>
                            <VersiculoAleatorio isDark={isDark} accent="#C8A25A" />
                        </Motion.div>

                        {/* ── Botão fechar (rodapé) ── */}
                        <button onClick={onClose} style={{
                            width:"100%", marginTop:24,
                            fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700,
                            letterSpacing:".16em", textTransform:"uppercase",
                            background:"#C8A25A", color:"#151517",
                            border:"1px solid #C8A25A", borderRadius:999, padding:"15px 20px",
                            cursor:"pointer", transition:"all .2s",
                            boxShadow:"0 14px 30px -18px rgba(200,162,90,.85)",
                        }}
                                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-1px)"; e.currentTarget.style.filter="brightness(1.04)"; }}
                                onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.filter="none"; }}>
                            Entendido! Vamos começar
                        </button>
                    </Motion.div>
                </div>
            </Motion.div>
        </AnimatePresence>
    );
}
