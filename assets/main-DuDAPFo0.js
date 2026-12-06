(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function r(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(i){if(i.ep)return;i.ep=!0;const o=r(i);fetch(i.href,o)}})();const d=(e,t,r,s=0,i=0,o=1,c=1)=>`<linearGradient id="${e}" x1="${s}" y1="${i}" x2="${o}" y2="${c}"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${r}"/></linearGradient>`,l=`<defs>
${d("gDark","#1b3a22","#0b2412",0,0,0,1)}
${d("gDeep","#0d2a14","#061602",0,0,0,1)}
${d("gForest","#27462b","#102a15",0,0,0,1)}
${d("gMist","rgba(254,253,251,0.16)","rgba(254,253,251,0)")}
${d("gSand","#e8e6e1","#d9d7ce")}
${d("gCream","#f7f5ee","#e8e6e1")}
${d("gCard","#dce7d3","#b6c7a4",0,0,1,1)}
${d("gCard2","#e9e4d8","#cbc3ae",0,0,1,1)}
${d("gCard3","#d3e0ec","#a3bccb",0,0,1,1)}
${d("gSteel","#8d9790","#5c6a61")}
${d("gSteelD","#3c403b","#232820")}
${d("gSky","#31402c","#0d2411")}
</defs>`;function f(e,t,r,s){let i="";return e.forEach((o,c)=>{const x=t+c*r*.9;i+=`<path d="M0 ${x} Q 18 ${x-r} 36 ${x} T 72 ${x} T 100 ${x} L100 100 L0 100 Z" fill="${s[c%s.length]}" opacity="${.85-c*.12}"/>`}),i}function $(e,t,r,s,i=1){let o="";for(let c=0;c<i;c++)o+=`<path d="M${e+c*r} ${t} l${r*.5} ${-r*.9} l${r*.5} ${r*.9} Z" fill="${s}"/>`;return o}function C(e,t,r){return`<path d="M0 ${e+10} C 20 ${e} 45 ${e+4} 70 ${e-2} L100 ${e-16} L100 ${e-10} C 45 ${e+10} 20 ${e+6} 0 ${e+16} Z" fill="${r}"/>
  <path d="M0 ${e+13} C 20 ${e+3} 45 ${e+7} 70 ${e+1} L100 ${e-13} L100 ${e-11} C 45 ${e+12} 20 ${e+9} 0 ${e+19} Z" fill="rgba(254,253,251,0.05)"/>`}function X(){return`<svg viewBox="0 0 1440 765" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="1440" height="765" fill="url(#gDark)"/>
  ${f([0,1,2,3,4],300,90,["#1d3d24","#193a20","#16331c","#122b17","#0d2411"])}
  ${f([0,1,2,3],560,110,["#122b17","#0d2411","#0a1e0e","#071a0b"])}
  <g fill="#0a1e0e">${$(2,470,30,0,5)}${$(20,520,34,0,4)}${$(60,440,26,0,5)}${$(80,510,30,0,4)}</g>
  ${C(480,1400,"rgba(254,253,251,0.10)")}
  <rect width="1440" height="765" fill="url(#gMist)" opacity="0.5"/>
  <circle cx="1220" cy="120" r="210" fill="rgba(91,214,64,0.05)"/>
  <circle cx="1240" cy="140" r="120" fill="rgba(91,214,64,0.06)"/>
</svg>`}function ee(){return`<svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="1440" height="800" fill="url(#gDeep)"/>
  ${f([0,1,2,3],430,130,["#17301a","#122a15","#0d2411","#081d0c"])}
  <rect width="1440" height="800" fill="url(#gMist)" opacity="0.45"/>
</svg>`}function h(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect x="112" y="40" width="16" height="190" rx="8" fill="url(#gSteelD)"/>
  <rect x="60" y="24" width="120" height="78" rx="14" fill="url(#gSteel)"/>
  <rect x="72" y="36" width="96" height="54" rx="8" fill="#141a15"/>
  <circle cx="120" cy="63" r="20" fill="#1c241d" stroke="#3d4a40" stroke-width="3"/>
  <circle cx="120" cy="63" r="9" fill="#4a5c4d"/>
  <rect x="96" y="102" width="48" height="8" rx="4" fill="#232820"/>
  <rect x="120" y="230" width="30" height="10" rx="3" fill="#232820"/>
  <ellipse cx="120" cy="252" rx="26" ry="6" fill="rgba(6,22,2,0.25)"/>
</svg>`}function w(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect x="112" y="60" width="16" height="160" rx="8" fill="url(#gSteelD)"/>
  <path d="M120 40 a34 34 0 0 1 0 68 Z" fill="url(#gSteel)"/>
  <rect x="84" y="72" width="72" height="16" rx="8" fill="#2c332c"/>
  <path d="M120 34 a34 34 0 0 1 0 68" fill="none" stroke="rgba(254,253,251,0.14)" stroke-width="2"/>
  <ellipse cx="120" cy="230" rx="26" ry="6" fill="rgba(6,22,2,0.25)"/>
</svg>`}function u(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect x="112" y="56" width="16" height="170" rx="8" fill="url(#gSteelD)"/>
  <rect x="82" y="34" width="76" height="54" rx="10" fill="url(#gSteel)"/>
  <rect x="94" y="46" width="52" height="30" rx="6" fill="#141a15"/>
  <circle cx="120" cy="61" r="11" fill="#4a5c4d"/>
  <rect x="100" y="88" width="40" height="10" rx="5" fill="#232820"/>
  <ellipse cx="120" cy="238" rx="26" ry="6" fill="rgba(6,22,2,0.25)"/>
</svg>`}function L(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect x="52" y="120" width="136" height="86" rx="12" fill="url(#gSteel)"/>
  <rect x="60" y="128" width="120" height="40" rx="6" fill="#1a211b"/>
  <rect x="66" y="134" width="14" height="10" rx="3" fill="#4a5c4d"/>
  <rect x="88" y="134" width="14" height="10" rx="3" fill="#4a5c4d"/>
  <rect x="110" y="134" width="14" height="10" rx="3" fill="#4a5c4d"/>
  <rect x="132" y="134" width="14" height="10" rx="3" fill="#4a5c4d"/>
  <rect x="60" y="174" width="26" height="10" rx="3" fill="#3d4a40"/>
  <rect x="94" y="174" width="26" height="10" rx="3" fill="#3d4a40"/>
  <rect x="112" y="56" width="12" height="64" rx="6" fill="url(#gSteelD)"/>
  <rect x="96" y="40" width="44" height="30" rx="8" fill="url(#gSteel)"/>
  <circle cx="118" cy="55" r="9" fill="#4a5c4d"/>
  <rect x="118" y="108" width="40" height="10" rx="4" fill="#232820"/>
  <rect x="60" y="206" width="10" height="10" rx="2" fill="#5bd640"/>
  <rect x="78" y="206" width="10" height="10" rx="2" fill="#5bd640"/>
  <circle cx="78" cy="232" r="16" fill="#1c231c" stroke="#3d4a40" stroke-width="4"/>
  <circle cx="78" cy="232" r="6" fill="#4a5c4d"/>
  <circle cx="162" cy="232" r="16" fill="#1c231c" stroke="#3d4a40" stroke-width="4"/>
  <circle cx="162" cy="232" r="6" fill="#4a5c4d"/>
</svg>`}function y(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect x="112" y="80" width="16" height="150" rx="8" fill="url(#gSteelD)"/>
  <circle cx="120" cy="66" r="34" fill="url(#gSteel)"/>
  <circle cx="120" cy="66" r="20" fill="#141a15"/>
  <circle cx="120" cy="66" r="8" fill="#5bd640"/>
  <path d="M84 52 a44 44 0 0 1 72 0" fill="none" stroke="rgba(91,214,64,0.55)" stroke-width="3" stroke-linecap="round"/>
  <path d="M74 38 a58 58 0 0 1 92 0" fill="none" stroke="rgba(91,214,64,0.3)" stroke-width="3" stroke-linecap="round"/>
  <rect x="120" y="230" width="30" height="10" rx="3" fill="#232820"/>
  <ellipse cx="120" cy="252" rx="26" ry="6" fill="rgba(6,22,2,0.25)"/>
</svg>`}function U(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect x="30" y="150" width="180" height="10" rx="5" fill="url(#gSteelD)"/>
  <circle cx="40" cy="150" r="16" fill="#141a15" stroke="#3d4a40" stroke-width="2"/>
  <circle cx="200" cy="150" r="16" fill="#141a15" stroke="#3d4a40" stroke-width="2"/>
  <circle cx="40" cy="136" r="12" fill="none" stroke="#3d4a40" stroke-width="2"/>
  <circle cx="200" cy="136" r="12" fill="none" stroke="#3d4a40" stroke-width="2"/>
  <rect x="96" y="132" width="48" height="36" rx="10" fill="url(#gSteel)"/>
  <circle cx="120" y="170" r="10" fill="#141a15"/>
  <circle cx="120" cy="170" r="4" fill="#5bd640"/>
  <path d="M70 210 q20 18 40 6" fill="none" stroke="rgba(254,253,251,0.2)" stroke-width="2" stroke-dasharray="3 4"/>
  <path d="M130 216 q20 18 40 6" fill="none" stroke="rgba(254,253,251,0.2)" stroke-width="2" stroke-dasharray="3 4"/>
</svg>`}function te(){return`<svg viewBox="0 0 900 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="900" height="560" fill="url(#gSand)"/>
  <rect width="900" height="560" fill="url(#gMist)" opacity="0.6"/>
  <rect y="470" width="900" height="90" fill="#cfcdc3"/>
  <rect y="468" width="900" height="6" fill="#b9b7ad"/>
  <g transform="translate(90,180) scale(1.05)">${h()}</g>
  <g transform="translate(320,150) scale(1.2)">${w()}</g>
  <g transform="translate(560,160) scale(1.05)">${u()}</g>
  <g transform="translate(760,190) scale(0.8)">${y()}</g>
  <ellipse cx="450" cy="480" rx="380" ry="14" fill="rgba(6,22,2,0.12)"/>
</svg>`}function I(){return`<svg viewBox="0 0 1361 766" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="1361" height="766" fill="url(#gForest)"/>
  ${f([0,1,2],420,120,["#1b3a22","#142f1a","#0d2411"])}
  <rect y="640" width="1361" height="126" fill="#0d2411"/>
  <g transform="translate(210,250) scale(1.5)">${h()}</g>
  <g transform="translate(560,210) scale(1.7)">${w()}</g>
  <g transform="translate(900,220) scale(1.5)">${u()}</g>
  <g transform="translate(1180,280) scale(1.1)">${y()}</g>
  <rect width="1361" height="766" fill="url(#gMist)" opacity="0.35"/>
</svg>`}function _(){return`<svg viewBox="0 0 640 512" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="640" height="512" fill="url(#gForest)"/>
  ${f([0,1,2,3],220,90,["#22422a","#1a3720","#132e18","#0d2411"])}
  <g fill="#0a1e0e">${$(6,300,36,0,4)}${$(50,330,42,0,3)}</g>
  <circle cx="480" cy="120" r="46" fill="#f4efdc" opacity="0.85"/>
  <circle cx="498" cy="108" r="38" fill="url(#gForest)"/>
  <rect width="640" height="512" fill="url(#gMist)" opacity="0.4"/>
</svg>`}function E(){return`<svg viewBox="0 0 1312 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="1312" height="560" fill="url(#gDeep)"/>
  ${f([0,1,2],240,100,["#17301a","#122a15","#0d2411"])}
  ${C(380,1312,"rgba(254,253,251,0.08)")}
  <rect x="60" y="380" width="60" height="26" rx="4" fill="#5bd640" opacity="0.85"/>
  <rect x="60" y="350" width="34" height="22" rx="4" fill="#8a8f88"/>
  <rect width="1312" height="560" fill="url(#gMist)" opacity="0.35"/>
</svg>`}function S(){return`<svg viewBox="0 0 1312 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="1312" height="640" fill="url(#gSky)"/>
  ${f([0,1,2,3],320,90,["#1d3d24","#18361f","#132e18","#0e2713"])}
  <g fill="#0c2110">
    <rect x="120" y="420" width="56" height="180" rx="4"/><rect x="200" y="360" width="80" height="240" rx="4"/>
    <rect x="330" y="440" width="50" height="160" rx="4"/><rect x="420" y="380" width="90" height="220" rx="4"/>
    <rect x="900" y="430" width="60" height="170" rx="4"/><rect x="990" y="370" width="84" height="230" rx="4"/>
    <rect x="1100" y="450" width="54" height="150" rx="4"/>
  </g>
  <g fill="#5bd640" opacity="0.5">
    <rect x="214" y="378" width="8" height="8"/><rect x="238" y="378" width="8" height="8"/><rect x="262" y="378" width="8" height="8"/>
    <rect x="434" y="398" width="8" height="8"/><rect x="458" y="398" width="8" height="8"/>
    <rect x="1004" y="388" width="8" height="8"/><rect x="1028" y="388" width="8" height="8"/><rect x="1052" y="388" width="8" height="8"/>
  </g>
  <rect width="1312" height="640" fill="url(#gMist)" opacity="0.35"/>
</svg>`}function D(){return`<svg viewBox="0 0 640 512" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="640" height="512" fill="url(#gSand)"/>
  <rect y="380" width="640" height="132" fill="#cfcdc3"/>
  <rect x="120" y="180" width="400" height="200" rx="16" fill="url(#gCard)"/>
  <rect x="140" y="120" width="360" height="60" rx="10" fill="url(#gCard2)"/>
  <circle cx="320" cy="280" r="56" fill="#e9e4d8" stroke="#a8a08c" stroke-width="6"/>
  <path d="M320 250 a30 30 0 0 1 0 60 Z" fill="#a8a08c" opacity="0.5"/>
  <rect width="640" height="512" fill="url(#gMist)" opacity="0.5"/>
</svg>`}function H(){return`<svg viewBox="0 0 1312 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="1312" height="640" fill="url(#gDeep)"/>
  ${f([0,1,2,3],300,100,["#1d3d24","#17331d","#122b17","#0d2411"])}
  ${C(420,1312,"rgba(254,253,251,0.08)")}
  <circle cx="656" cy="300" r="150" fill="none" stroke="rgba(91,214,64,0.35)" stroke-width="2" stroke-dasharray="4 10"/>
  <circle cx="656" cy="300" r="90" fill="rgba(91,214,64,0.06)"/>
  <rect width="1312" height="640" fill="url(#gMist)" opacity="0.4"/>
</svg>`}function Z(e){const t=[["#dce7d3","#b6c7a4","gCard","shield"],["#e9e4d8","#cbc3ae","gCard2","road"],["#d3e0ec","#a3bccb","gCard3","people"]],[r,s,i,o]=t[(e-1+3)%3];let c="";return o==="shield"?c=`<path d="M210 90 l70 26 v52 c0 44 -30 74 -70 92 c-40 -18 -70 -48 -70 -92 v-52 Z" fill="rgba(255,255,255,0.55)"/>
      <path d="M210 112 l44 16 v34 c0 28 -18 47 -44 60 c-26 -13 -44 -32 -44 -60 v-34 Z" fill="rgba(48,72,51,0.5)"/>`:o==="road"?c=`<path d="M60 250 Q 150 190 250 210 T 420 180" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="10" stroke-linecap="round"/>
      <path d="M60 250 Q 150 190 250 210 T 420 180" fill="none" stroke="rgba(48,72,51,0.35)" stroke-width="3" stroke-dasharray="12 14"/>`:c=`<circle cx="130" cy="140" r="26" fill="rgba(48,72,51,0.55)"/><circle cx="240" cy="120" r="20" fill="rgba(255,255,255,0.6)"/>
      <path d="M120 200 a26 26 0 0 1 0 -52 Z M240 180 a20 20 0 0 1 0 -40 Z" fill="rgba(48,72,51,0.4)"/>
      <rect x="150" y="230" width="140" height="14" rx="7" fill="rgba(48,72,51,0.3)"/>`,`<svg viewBox="0 0 421 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}<rect width="421" height="300" fill="url(#${i})"/>
  ${c}
  <rect width="421" height="300" fill="url(#gMist)" opacity="0.4"/>
</svg>`}function R(e){const t=[["#dce7d3","#8ca97f"],["#e9e4d8","#c9a97f"],["#d3e0ec","#7fa8c9"]],[r,s]=t[(e-1)%3];return`<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
  ${l}<rect width="96" height="96" fill="${r}"/><rect width="96" height="96" fill="${s}" opacity="0.35"/>
  ${e===1?'<circle cx="48" cy="42" r="22" fill="rgba(255,255,255,0.6)"/><path d="M48 60 a22 22 0 0 1 0 -44 Z" fill="rgba(48,72,51,0.5)"/>':e===2?'<rect x="24" y="30" width="48" height="34" rx="8" fill="rgba(255,255,255,0.6)"/><path d="M24 50 l12 -14 10 10 8 -8 18 18 v8 H24 Z" fill="rgba(48,72,51,0.5)"/>':'<path d="M20 66 L48 30 L76 66 Z" fill="rgba(255,255,255,0.6)"/><circle cx="48" cy="58" r="8" fill="rgba(48,72,51,0.5)"/>'}</svg>`}function b(e){return`<svg viewBox="0 0 240 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}<rect width="240" height="360" fill="url(#gCard)"/>
  <g transform="translate(0,26)">${({lpr:h,video:w,trailer:L,dfr:U,audio:y,ptz:u}[e]||h)()}</g>
</svg>`}function q(e){const r=e==="network"?S():`<g transform="translate(30,0) scale(1.15)">${({lpr:h,video:w,trailer:L,dfr:U,audio:y,network:S}[e]||h)()}</g>`;return`<svg viewBox="0 0 311 311" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="311" height="311" fill="${e==="network"?"url(#gCard3)":"url(#gCard)"}"/>
  ${e==="network"?"":'<rect width="311" height="311" fill="url(#gCard)" opacity="0.55"/>'}
  ${r}</svg>`}function re(e){const t="rgba(254,253,251,0.9)",r="#5bd640",s={target:`<circle cx="24" cy="24" r="14" fill="none" stroke="${r}" stroke-width="2.5"/><circle cx="24" cy="24" r="7" fill="none" stroke="${t}" stroke-width="2.5"/><circle cx="24" cy="24" r="2.5" fill="${r}"/>`,tire:`<circle cx="24" cy="24" r="15" fill="none" stroke="${t}" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="none" stroke="${r}" stroke-width="3"/><circle cx="24" cy="24" r="2.5" fill="${t}"/>`,crash:`<path d="M10 32 h8 l4 -9 5 13 4 -6 5 2 h12" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="14" cy="36" r="4" fill="${r}"/><circle cx="36" cy="36" r="4" fill="${r}"/>
      <path d="M26 12 l2 -4 2 4 -2 4 Z" fill="${r}"/>`,fireworks:`<path d="M24 10 v6" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M24 20 l-8 10 M24 20 l8 10 M24 20 l-10 4 M24 20 l10 4" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="24" cy="20" r="4" fill="${r}"/>`,log:`<rect x="10" y="7" width="28" height="34" rx="4" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M17 16 h14 M17 23 h14 M17 30 h8" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>`,rules:`<path d="M14 8 l20 8 -20 8 v-6 l14 -2 -14 -2 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="14" cy="24" r="10" fill="none" stroke="${r}" stroke-width="2.5"/>
      <path d="M14 20 v8 l5 3" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>`,dash:`<rect x="7" y="10" width="34" height="28" rx="5" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M11 22 h9 M24 22 h13" stroke="${r}" stroke-width="3" stroke-linecap="round"/>
      <rect x="7" y="42" width="34" height="4" rx="2" fill="${t}"/>`,rtcc:`<rect x="8" y="10" width="22" height="17" rx="3" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M30 24 l10 10 v13 a4 4 0 0 1 -4 4 h-13" fill="none" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="17" cy="18" r="4" fill="${r}"/>`,tamper:`<path d="M24 8 a12 12 0 0 1 12 12 v14 h-6 V20 a6 6 0 0 0 -12 0 v14 h-6 V20 A12 12 0 0 1 24 8 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="24" cy="32" r="3" fill="${r}"/>`,shield:`<path d="M24 7 l14 5 v10 c0 10 -6 17 -14 21 c-8 -4 -14 -11 -14 -21 V12 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M17 24 l5 5 9 -10" fill="none" stroke="${r}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,globe:`<circle cx="24" cy="24" r="16" fill="none" stroke="${t}" stroke-width="2.5"/>
      <ellipse cx="24" cy="24" rx="7" ry="16" fill="none" stroke="${t}" stroke-width="2"/>
      <path d="M8 24 h32 M10 16 h28 M10 32 h28" stroke="${t}" stroke-width="1.8"/>
      <path d="M24 8 c6 10 6 22 0 32 c-6 -10 -6 -22 0 -32" fill="none" stroke="${r}" stroke-width="1.8"/>`,eye:`<path d="M6 24 c6 -10 12 -15 18 -15 s12 5 18 15 c-6 10 -12 15 -18 15 s-12 -5 -18 -15 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="24" cy="24" r="6" fill="${r}"/>
      <path d="M24 6 v6" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>`,sun:`<circle cx="24" cy="24" r="9" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M24 6 v6 M24 36 v6 M6 24 h6 M36 24 h6 M11 11 l4 4 M33 33 l4 4 M37 11 l-4 4 M15 33 l-4 4" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>`,bolt:`<path d="M26 6 L12 28 h9 l-3 14 L34 20 h-9 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M26 6 L12 28 h9 l-3 14" fill="none" stroke="${r}" stroke-width="1.5"/>`,phone:`<rect x="13" y="6" width="22" height="36" rx="5" fill="none" stroke="${t}" stroke-width="2.5"/>
      <circle cx="24" cy="35" r="2.5" fill="${r}"/><path d="M20 12 h8" stroke="${t}" stroke-width="2" stroke-linecap="round"/>`,search:`<circle cx="21" cy="21" r="11" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M29 29 l9 9" stroke="${r}" stroke-width="3" stroke-linecap="round"/>`,mount:`<path d="M12 44 v-10 M36 44 v-10 M24 44 v-22" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="24" cy="12" r="7" fill="none" stroke="${r}" stroke-width="2.5"/>`,mount2:`<rect x="10" y="36" width="28" height="8" rx="3" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M24 36 v-16" stroke="${t}" stroke-width="2.5"/><rect x="15" y="10" width="18" height="14" rx="4" fill="none" stroke="${r}" stroke-width="2.5"/>`,vsearch:`<circle cx="20" cy="20" r="12" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M29 29 l9 9" stroke="${r}" stroke-width="3" stroke-linecap="round"/>
      <path d="M14 20 h12" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>`,platform:`<rect x="8" y="14" width="18" height="18" rx="4" fill="none" stroke="${t}" stroke-width="2.5"/>
      <rect x="22" y="22" width="18" height="18" rx="4" fill="none" stroke="${r}" stroke-width="2.5"/>
      <path d="M17 32 h14 M32 17 v14" stroke="${t}" stroke-width="2" stroke-linecap="round"/>`,alerts:`<path d="M24 6 l16 26 H8 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M24 18 v6" stroke="${r}" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="29" r="2" fill="${r}"/>`,talk:`<path d="M12 20 v-6 a6 6 0 0 1 6 -6 h4 a6 6 0 0 1 6 6 v6" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M8 26 a16 16 0 0 0 32 0" fill="none" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M12 32 a24 24 0 0 0 24 0" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round"/>`,video:`<rect x="8" y="13" width="22" height="22" rx="5" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M30 21 l10 -6 v18 l-10 -6 Z" fill="${r}"/>`,spark:`<path d="M24 6 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="${r}" opacity="0.9"/>
      <circle cx="38" cy="38" r="4" fill="${t}"/>`,ai:`<circle cx="20" cy="20" r="9" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M28 28 l8 -8 8 8" fill="none" stroke="${r}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M33 25 l3 -3 3 3" fill="none" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>`,check:`<circle cx="24" cy="24" r="17" fill="none" stroke="${r}" stroke-width="2.5"/>
      <path d="M16 24 l6 6 10 -12" fill="none" stroke="${r}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,x:`<circle cx="24" cy="24" r="17" fill="none" stroke="#b86f52" stroke-width="2.5"/>
      <path d="M17 17 l14 14 M31 17 l-14 14" stroke="#b86f52" stroke-width="3" stroke-linecap="round"/>`,star:`<path d="M24 7 l5 11 12 1.6 -8.8 8.3 2.2 11.8 L24 34 l-10.4 5.7 2.2 -11.8 L7 19.6 19 18 Z" fill="none" stroke="${t}" stroke-width="2" stroke-linejoin="round"/>`};return`<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${s[e]||s.shield}</svg>`}function ie(e){const t={soc2:'<svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg"><path d="M29 5 l21 7 v15 c0 12 -9 21 -21 26 c-12 -5 -21 -14 -21 -26 V12 Z" fill="none" stroke="#5bd640" stroke-width="3" stroke-linejoin="round"/><path d="M20 29 l7 7 12 -14" fill="none" stroke="#5bd640" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',iso:'<svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg"><circle cx="29" cy="29" r="24" fill="none" stroke="#5bd640" stroke-width="3"/><ellipse cx="29" cy="29" rx="10" ry="24" fill="none" stroke="#5bd640" stroke-width="2"/><path d="M5 29 h48 M13 17 h32 M13 41 h32" stroke="#5bd640" stroke-width="2"/></svg>',privacy:'<svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg"><path d="M10 29 c8 -14 18 -21 29 -21 c6 14 6 28 0 42" fill="none" stroke="#5bd640" stroke-width="3" stroke-linecap="round" transform="rotate(180 29 29)"/><circle cx="29" cy="29" r="9" fill="#5bd640"/></svg>'};return t[e]||t.soc2}function le(){return`<svg viewBox="0 0 150 24" xmlns="http://www.w3.org/2000/svg" aria-label="Nimitr Safety">
  <path d="M4 16 q5 -9 11 -9 q3 0 5 2 q-1 3 -3 5 q-2 -2 -4 -1 q-3 2 -1 6 l4 1 q2 -5 6 -7 q6 -3 11 0 q-4 1 -8 5 l7 3 q-4 4 -10 3 q-2 4 -6 4 q-3 0 -4 -2 q5 -2 5 -6 q-5 1 -9 -2 q-2 -1 -4 -2 Z" fill="#5bd640"/>
  <text x="30" y="17" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="700" fill="#fefdfb">Nimitr Safety</text>
</svg>`}function oe(){return`<svg viewBox="0 0 207 48" xmlns="http://www.w3.org/2000/svg" aria-label="Nimitr Safety">
  <path d="M10 36 q10 -18 22 -18 q6 0 10 4 q-2 6 -6 10 q-4 -4 -8 -2 q-6 4 -2 12 l8 2 q4 -10 12 -14 q12 -6 22 0 q-8 2 -16 10 l14 6 q-8 8 -20 6 q-4 8 -12 8 q-6 0 -8 -4 q10 -4 10 -12 q-10 2 -18 -4 q-4 -2 -8 -4 Z" fill="#5bd640"/>
  <text x="56" y="34" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="700" fill="#fefdfb">Nimitr Safety</text>
</svg>`}function se(e){const t={instagram:'<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="12" height="12" rx="3.5" fill="none" stroke="#fefdfb" stroke-width="1.6"/><circle cx="8" cy="8" r="3" fill="none" stroke="#fefdfb" stroke-width="1.6"/><circle cx="11.6" cy="4.4" r="1" fill="#fefdfb"/></svg>',youtube:'<svg viewBox="0 0 16 12" xmlns="http://www.w3.org/2000/svg"><path d="M15.4 2.8 c0 -1.2 -1 -2.2 -2.2 -2.2 H2.8 C1.6 .6 .6 1.6 .6 2.8 v6.4 c0 1.2 1 2.2 2.2 2.2 h10.4 c1.2 0 2.2 -1 2.2 -2.2 Z" fill="#fefdfb"/><path d="M6.4 4 v4 l4 -2 Z" fill="#0a260d"/></svg>',linkedin:'<svg viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg"><rect x=".5" y=".5" width="13" height="13" rx="2" fill="none" stroke="#fefdfb" stroke-width="1.4"/><path d="M3.4 5.4 v5.6 M3.4 3.2 v.1 M6.2 11 V7.2 c0 -1.2 .8 -1.9 1.7 -1.9 S9.6 6 9.6 7.2 V11" fill="none" stroke="#fefdfb" stroke-width="1.4" stroke-linecap="round"/></svg>',facebook:'<svg viewBox="0 0 12 23" xmlns="http://www.w3.org/2000/svg"><path d="M10.5 13 H8 v9.5 H4.6 V13 H1.6 V8.8 h3 V6.4 c0 -2.6 1.5 -4.8 4.9 -4.8 h1.4 v4.1 H9.5 c-.7 0 -1.5 .3 -1.5 1.4 v2.4 h3 Z" fill="#fefdfb"/></svg>',x:'<svg viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg"><path d="M11 1 h2.4 L8.8 6.2 14 13 H9.9 L6.8 8.9 3.2 13 H.8 L5.6 7.4 .6 1 h4.2 l2.8 3.7 Z" fill="#fefdfb"/></svg>',tiktok:'<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M11.5 1 h-2.1 v9.7 a2.2 2.2 0 1 1 -2.2 -2.2 c.2 0 .5 0 .7 .1 V6.4 a4.4 4.4 0 0 0 -.7 -.05 a4.4 4.4 0 1 0 4.4 4.4 V6.3 a6 6 0 0 0 3.4 1 V5.2 a4.1 4.1 0 0 1 -3.5 -4.2 Z" fill="#fefdfb"/></svg>'};return t[e]||t.instagram}function ce(){return`<svg viewBox="0 0 1200 711" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <g transform="translate(250,120) scale(1.6)">${y()}</g>
  <g transform="translate(560,180) scale(1.1)">${y()}</g>
  <g transform="translate(810,140) scale(1.4)">${y()}</g>
  <path d="M120 640 q120 -60 240 0 t240 0 t240 0 t240 0" fill="none" stroke="rgba(91,214,64,0.4)" stroke-width="4" stroke-linecap="round"/>
  <path d="M200 680 q100 -50 200 0 t200 0 t200 0 t200 0" fill="none" stroke="rgba(91,214,64,0.25)" stroke-width="4" stroke-linecap="round"/>
</svg>`}function ae(){return`<svg viewBox="0 0 1200 711" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect y="520" width="1200" height="30" fill="#081d0c"/>
  <g transform="translate(420,140) scale(1.9)">${L()}</g>
  <ellipse cx="600" cy="560" rx="340" ry="14" fill="rgba(6,22,2,0.4)"/>
  <rect x="150" y="330" width="120" height="60" rx="10" fill="rgba(254,253,251,0.08)" stroke="rgba(254,253,251,0.18)"/>
  <rect x="930" y="330" width="120" height="60" rx="10" fill="rgba(254,253,251,0.08)" stroke="rgba(254,253,251,0.18)"/>
</svg>`}function ne(){return`<svg viewBox="0 0 1200 711" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <g transform="translate(430,150) scale(1.8)">${u()}</g>
  <g transform="translate(120,220) scale(1.1)">${w()}</g>
  <g transform="translate(920,220) scale(1.1)">${w()}</g>
  <path d="M150 640 q120 -60 240 0 t240 0 t240 0 t240 0" fill="none" stroke="rgba(91,214,64,0.35)" stroke-width="4" stroke-linecap="round"/>
</svg>`}function de(){return`<svg viewBox="0 0 1000 700" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect y="580" width="1000" height="120" fill="rgba(8,29,12,0.6)"/>
  <g transform="translate(330,60) scale(1.9)">${h()}</g>
  <g transform="translate(90,240) scale(1.1)">${u()}</g>
  <g transform="translate(760,260) scale(1.0)">${w()}</g>
  <rect x="620" y="120" width="230" height="150" rx="12" fill="rgba(254,253,251,0.07)" stroke="rgba(254,253,251,0.2)"/>
  <text x="735" y="185" font-family="Inter, Arial" font-size="26" font-weight="700" fill="#5bd640" text-anchor="middle">กข 1234</text>
  <rect x="700" y="205" width="70" height="26" rx="6" fill="rgba(254,253,251,0.16)"/>
</svg>`}function v(e){const r=[_,E,S,D,H,E,S][(e-1+5)%5];return`<svg viewBox="0 0 713 524" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${r()}</svg>`}function he(){return`<svg viewBox="0 0 633 384" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="633" height="384" fill="url(#gCard)"/>
  <rect x="60" y="70" width="220" height="260" rx="12" fill="#f7f5ee"/>
  <rect x="90" y="100" width="160" height="14" rx="7" fill="#8ca97f"/>
  <rect x="90" y="130" width="120" height="14" rx="7" fill="#b6c7a4"/>
  <rect x="90" y="160" width="140" height="14" rx="7" fill="#b6c7a4"/>
  <circle cx="170" cy="240" r="36" fill="#5bd640" opacity="0.85"/>
  <text x="380" y="160" font-family="Fraunces, Georgia, serif" font-size="42" fill="#1a3e2b">Your Plan for</text>
  <text x="380" y="215" font-family="Fraunces, Georgia, serif" font-size="42" fill="#1a3e2b">Tech-Enhanced</text>
  <text x="380" y="270" font-family="Fraunces, Georgia, serif" font-size="42" fill="#1a3e2b">Public Safety</text>
</svg>`}function j(e){return`<svg viewBox="0 0 523 468" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <g transform="translate(${e===1?130:160},120) scale(1.2)">${e===1?L():w()}</g>
  <ellipse cx="260" cy="420" rx="150" ry="12" fill="rgba(6,22,2,0.45)"/>
</svg>`}function k(e){return`<svg viewBox="0 0 237 284" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="237" height="284" fill="url(#gSand)"/>
  <g transform="translate(-2,10)">${([h,h,u,u,w,L][(e-1)%6]||h)()}</g>
</svg>`}function ge(){return`<svg viewBox="0 0 598 578" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="598" height="578" fill="url(#gCard)"/>
  <g transform="translate(170,140) scale(1.1)">${h()}</g>
  <rect x="60" y="60" width="200" height="140" rx="10" fill="rgba(255,255,255,0.5)"/>
  <circle cx="160" cy="110" r="26" fill="#304833" opacity="0.35"/>
  <rect x="80" y="150" width="160" height="12" rx="6" fill="#304833" opacity="0.35"/>
  <rect x="80" y="172" width="110" height="12" rx="6" fill="#304833" opacity="0.25"/>
  <path d="M300 420 q30 -60 80 -80" fill="none" stroke="#5bd640" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 8"/>
</svg>`}function Y(e){return`<svg viewBox="0 0 413 232" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="413" height="232" fill="${["url(#gCard)","url(#gCard2)","url(#gCard3)"][(e-1)%3]}"/>
  ${e===1?'<path d="M60 180 q80 -110 160 -70 t120 -50" fill="none" stroke="#1a3e2b" stroke-width="10" stroke-linecap="round" opacity="0.5"/>':e===2?'<rect x="90" y="60" width="120" height="100" rx="10" fill="#f7f5ee"/><path d="M90 130 l34 -40 26 26 22 -22 38 40 v20 h-120 Z" fill="#304833" opacity="0.45"/>':'<circle cx="200" cy="110" r="50" fill="#f7f5ee" opacity="0.7"/><path d="M200 120 a50 50 0 0 1 0 -100 Z" fill="#304833" opacity="0.4"/>'}
</svg>`}function fe(){return`<svg viewBox="0 0 1344 555" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="1344" height="555" fill="url(#gDeep)"/>
  ${f([0,1,2],260,110,["#17301a","#122a15","#0d2411"])}
  ${C(400,1344,"rgba(254,253,251,0.08)")}
  <rect width="1344" height="555" fill="url(#gMist)" opacity="0.4"/>
</svg>`}function F(e){return`<svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="600" height="340" fill="url(#gCard)"/>
  <g transform="translate(160,30) scale(0.95)">${e==="ptz"?u():w()}</g>
</svg>`}function we(){return`<svg viewBox="0 0 1329 347" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${l}
  <rect width="1329" height="347" fill="url(#gCream)"/>
  <circle cx="180" cy="170" r="90" fill="#a8be9d" opacity="0.5"/>
  <path d="M40 300 h1240" stroke="#d9d7ce" stroke-width="2"/>
</svg>`}const pe={"hero-bg":X,"product-hero-bg":ee,lineup:te,lineupDark:I,sceneForest:_,sceneRoad:E,sceneCity:S,sceneStory:D,sceneAccount:H,stat1:()=>Z(1),stat2:()=>Z(2),stat3:()=>Z(3),story1:()=>R(1),story2:()=>R(2),story3:()=>R(3),"story-feature":D,trust:H,spotlight:E,"card-lpr":()=>b("lpr"),"card-video":()=>b("video"),"card-trailer":()=>b("trailer"),"card-dfr":()=>b("dfr"),"card-gunshot":()=>b("audio"),"related-lpr":()=>q("lpr"),"related-trailer":()=>q("trailer"),"related-network":()=>q("network"),"related-video":()=>q("video"),"related-audio":()=>q("audio"),"audio-hero":ce,"trailer-hero":ae,"video-hero":ne,"lpr-hero":de,"lpr-hero-bg":()=>`<svg viewBox="0 0 1425 802" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${l}<rect width="1425" height="802" fill="url(#gForest)"/>${f([0,1,2],300,120,["#1b3a22","#142f1a","#0d2411"])}<rect width="1425" height="802" fill="url(#gMist)" opacity="0.4"/></svg>`,"lpr-video":I,"inc-video":()=>`<svg viewBox="0 0 577 298" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${_()}</svg>`,"row-1":()=>v(1),"row-2":()=>v(2),"row-3":()=>v(3),"row-4":()=>v(4),"row-5":()=>v(5),"row-6":()=>v(6),"row-7":()=>v(7),"resource-art":he,"cta-1":()=>j(1),"cta-2":()=>j(2),"lpr-model-1":()=>k(1),"lpr-model-2":()=>k(2),"lpr-model-3":()=>k(3),"lpr-model-4":()=>k(4),"lpr-model-5":()=>k(5),"lpr-model-6":()=>k(6),"how-art":ge,"story-a":()=>Y(1),"story-b":()=>Y(2),"story-c":()=>Y(3),"lpr-cta-bg":fe,"model-ptz":()=>F("ptz"),"model-fixed":()=>F("fixed"),"quote-bg":we,logo:le,"logo-footer":oe},xe=re,ue=ie,ve=se,ye=new Set(["lineup","spotlight","stat1","stat2","stat3","story1","story2","story3","story-feature","card-lpr","card-video","card-trailer","card-dfr"]);document.querySelectorAll("[data-art]").forEach(e=>{const t=e.dataset.art;if(ye.has(t)){const o=document.createElement("img");o.src="/images/gen/"+t+".webp",o.alt="",o.className="photo",o.loading="lazy",o.decoding="async",e.appendChild(o);return}const r=pe[t];if(!r)return;const s=r();if(t==="logo"||t==="logo-footer"){e.innerHTML=s;return}const i=document.createElement("img");i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s),i.alt="",e.appendChild(i)});document.querySelectorAll("[data-icon]").forEach(e=>{e.innerHTML=xe(e.dataset.icon)});document.querySelectorAll("[data-compliance]").forEach(e=>{const t=ue(e.dataset.compliance),r=document.createElement("img");r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(t),r.alt="",e.appendChild(r)});document.querySelectorAll("[data-social]").forEach(e=>{const t=ve(e.dataset.social),r=document.createElement("img");r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(t),r.alt="",e.appendChild(r)});const B=document.querySelector(".header"),K=()=>{B&&B.classList.toggle("is-scrolled",window.scrollY>24)};K();window.addEventListener("scroll",K,{passive:!0});document.querySelectorAll(".nav__dd").forEach(e=>{const t=e.querySelector(".navlink"),r=e.querySelector(".dd-proxy");let s=null;const i=M=>{const O=M?"true":"false";t&&t.setAttribute("aria-expanded",O),r&&r.setAttribute("aria-expanded",O)},o=()=>{clearTimeout(s),e.classList.add("is-open"),i(!0)},c=()=>{e.dataset.pinned!=="1"&&(s=setTimeout(()=>{e.classList.remove("is-open"),i(!1)},150))};e.addEventListener("mouseenter",o),e.addEventListener("mouseleave",c);const x=M=>{M.preventDefault(),e.dataset.pinned="1",o()};t&&t.addEventListener("click",x),r&&r.addEventListener("click",x),e.querySelectorAll("a").forEach(M=>M.addEventListener("click",()=>{e.classList.remove("is-open"),e.dataset.pinned="",i(!1)}))});document.addEventListener("click",e=>{document.querySelectorAll(".nav__dd.is-open").forEach(t=>{if(!t.contains(e.target)){t.classList.remove("is-open"),t.dataset.pinned="";const r=t.querySelector(".navlink"),s=t.querySelector(".dd-proxy");r&&r.setAttribute("aria-expanded","false"),s&&s.setAttribute("aria-expanded","false")}})});document.addEventListener("keydown",e=>{e.key==="Escape"&&document.querySelectorAll(".nav__dd.is-open").forEach(t=>{t.classList.remove("is-open"),t.dataset.pinned="";const r=t.querySelector(".navlink");r&&r.setAttribute("aria-expanded","false")})});const p=document.querySelector(".nav-toggle"),a=document.querySelector(".mobile-menu"),ke=()=>{a==null||a.classList.add("is-open"),p==null||p.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden"},J=()=>{a==null||a.classList.remove("is-open"),p==null||p.setAttribute("aria-expanded","false"),document.body.style.overflow=""};p==null||p.addEventListener("click",ke);var V;(V=a==null?void 0:a.querySelector(".mobile-menu__close"))==null||V.addEventListener("click",J);a==null||a.querySelectorAll("a").forEach(e=>e.addEventListener("click",J));a==null||a.querySelectorAll(".mobile-menu__item").forEach(e=>{e.addEventListener("click",()=>{const t=e.nextElementSibling;if(t&&t.classList.contains("mobile-menu__sub")){const r=!t.classList.contains("is-open");t.classList.toggle("is-open",r),e.classList.toggle("is-open",r),e.setAttribute("aria-expanded",r?"true":"false")}})});document.querySelectorAll(".faq-q").forEach(e=>e.setAttribute("aria-expanded","false"));document.querySelectorAll(".faq-item").forEach(e=>{const t=e.querySelector(".faq-q");t==null||t.addEventListener("click",()=>{const r=e.classList.contains("is-open");e.classList.toggle("is-open",!r),t.setAttribute("aria-expanded",r?"false":"true")})});const W="nimitr-consent",n=document.querySelector(".cookie-banner"),g=document.querySelector(".pref-modal"),m=n==null?void 0:n.querySelector('[data-consent="manage"]');function A(e){try{localStorage.setItem(W,e)}catch{}n==null||n.classList.remove("is-visible"),g==null||g.classList.remove("is-open"),m==null||m.setAttribute("aria-expanded","false")}var N,z,P;n&&((()=>{try{return localStorage.getItem(W)}catch{return null}})()||n.classList.add("is-visible"),(N=n.querySelector(".cookie-banner__close"))==null||N.addEventListener("click",()=>A("accepted")),(z=n.querySelector('[data-consent="accept"]'))==null||z.addEventListener("click",()=>A("accepted")),(P=n.querySelector('[data-consent="reject"]'))==null||P.addEventListener("click",()=>A("rejected")));function $e(){g&&(n==null||n.classList.remove("is-visible"),g.classList.add("is-open"),document.querySelectorAll('[data-consent-open="manage"], [data-consent="manage"]').forEach(e=>e.setAttribute("aria-expanded","true")))}document.addEventListener("click",e=>{const t=e.target;t instanceof Element&&t.closest('[data-consent-open="manage"], [data-consent="manage"]')&&(e.preventDefault(),$e())});var T,G,Q;g&&((T=g.querySelector(".pref-modal__close"))==null||T.addEventListener("click",()=>{g.classList.remove("is-open"),m==null||m.setAttribute("aria-expanded","false")}),(G=g.querySelector('[data-consent="confirm"]'))==null||G.addEventListener("click",()=>A("custom")),(Q=g.querySelector('[data-consent="allow-all"]'))==null||Q.addEventListener("click",()=>A("accepted")));document.querySelectorAll(".mute-toggle").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.muted==="1";e.dataset.muted=t?"0":"1",e.setAttribute("aria-expanded",t?"false":"true");const r=e.querySelector(".mute-label");r&&(r.textContent=t?"เปิดเสียง":"ปิดเสียง")})});const me=()=>{B&&B.classList.toggle("is-menu",!!document.querySelector(".nav__dd.is-open"))};new MutationObserver(me).observe(document.querySelector(".nav__menu")||document.body,{subtree:!0,attributes:!0,attributeFilter:["class"]});const Me=document.querySelectorAll("main h2, main .lead, .hero-card, .yr-item, .stat-card, .news-card, .stories-grid .feature, .spotlight-card, .accountability__content, .product-card-item, .compliance-item, .info-card, .public-safety .visual, .page-sec > .container > p, .tp-features .f, .tp-row-text, .tp-row-img, .inc-item");if("IntersectionObserver"in window){const e=new IntersectionObserver(t=>{t.forEach(r=>{r.isIntersecting&&(r.target.classList.add("is-in"),e.unobserve(r.target))})},{rootMargin:"0px 0px -8% 0px",threshold:.08});Me.forEach((t,r)=>{t.closest(".hero-home")||(t.classList.add("reveal"),t.style.transitionDelay=r%4*70+"ms",e.observe(t))})}
