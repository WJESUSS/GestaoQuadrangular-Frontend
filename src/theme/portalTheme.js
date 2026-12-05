import { theme } from "../pages/heroTheme";

export const PORTAL = {
  black:      "#0B0B0D",
  surface:    "#151517",
  paper:      "#F6F5F2",
  white:      "#FFFFFF",
  gold:       "#C8A25A",
  goldStrong: "#E6C583",
  goldInk:    "#8A6A2F",
  ink:        "#151517",
  body:       "#46423C",
  muted:      "#6B6862",
  border:     "#E7E4DC",
};

export const ADM = PORTAL;
export const PT = PORTAL;

export function portalTheme(isDark) {
  const base = theme(isDark);
  return {
    ...base,
    bg:          isDark ? PORTAL.black : PORTAL.paper,
    bgEl:        isDark ? PORTAL.surface : PORTAL.white,
    bgElHover:   isDark ? "rgba(200,162,90,.10)" : "rgba(200,162,90,.08)",
    bgInput:     isDark ? "#1B1B1F" : "#FBFAF7",
    border:      isDark ? "rgba(255,255,255,.10)" : PORTAL.border,
    borderHov:   isDark ? "rgba(230,197,131,.38)" : "rgba(200,162,90,.40)",
    borderIn:    isDark ? "rgba(255,255,255,.08)" : "rgba(21,21,23,.08)",
    borderInput: isDark ? "rgba(255,255,255,.16)" : "rgba(21,21,23,.16)",
    cardBg:      isDark ? PORTAL.surface : PORTAL.white,
    cardBorder:  isDark ? "rgba(255,255,255,.10)" : "rgba(21,21,23,.08)",
    cardHover:   isDark ? PORTAL.goldStrong : PORTAL.gold,
    drawerBg:    isDark ? PORTAL.surface : PORTAL.white,
    glow1:       isDark ? "rgba(200,162,90,.14)" : "rgba(200,162,90,.12)",
    glow2:       isDark ? "rgba(255,255,255,.035)" : "rgba(21,21,23,.045)",
    glow3:       isDark ? "rgba(200,162,90,.05)" : "rgba(200,162,90,.06)",
    gold:        isDark ? PORTAL.goldStrong : PORTAL.goldInk,
    goldHover:   isDark ? "rgba(200,162,90,.16)" : "rgba(200,162,90,.12)",
    goldLight:   isDark ? "#F0DFB8" : PORTAL.goldStrong,
    goldSoft:    isDark ? "rgba(200,162,90,.10)" : "rgba(200,162,90,.10)",
    headerBg:    isDark ? "rgba(11,11,13,.90)" : "rgba(246,245,242,.92)",
    hoverBg:     isDark ? "rgba(200,162,90,.08)" : "rgba(200,162,90,.08)",
    innerCardBg: isDark ? PORTAL.surface : PORTAL.white,
    megaBg:      isDark ? "rgba(21,21,23,.98)" : PORTAL.white,
    miniStatBg:  isDark ? PORTAL.surface : PORTAL.white,
    optionBg:    isDark ? PORTAL.surface : "#FBF8F1",
    overlayBg:   isDark ? "rgba(11,11,13,.76)" : "rgba(21,21,23,.42)",
    placeholder: isDark ? "rgba(246,245,242,.38)" : "rgba(21,21,23,.40)",
    text:        isDark ? "#F6F5F2" : PORTAL.ink,
    textMuted:   isDark ? "rgba(246,245,242,.54)" : PORTAL.muted,
    textSec:     isDark ? "rgba(246,245,242,.76)" : PORTAL.body,
  };
}

export const adminTheme = portalTheme;
export const pastorTheme = portalTheme;
