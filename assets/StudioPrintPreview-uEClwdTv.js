import{j as t,R as U}from"./index-e3ON0slJ.js";import{T as Z,E as Y,aa as it,v as ht,B as jt,C as ft}from"./AuthenticatedApp-B_wGZ8HG.js";function i(o){return String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function nt(o){return String(o??"").replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n]+/g," ").trim()}function gt(o,e){const n=e==="monochrome";return{isMono:n,primaryColor:n?"#111111":o==="daehu_3col"?"#2b545e":o==="laasos_1sheet"?"#3d2b22":"#111111",secondaryColor:n?"#555555":o==="daehu_3col"?"#4a7c87":o==="laasos_1sheet"?"#b08d57":"#555555",tintBg:n?"#efefef":o==="daehu_3col"?"#edf5f7":o==="laasos_1sheet"?"#f7f1e7":"#efefef"}}function yt(o,e){return e?o==="otzar_halachos"?"אוצר הלכות":o==="krasna_1col"?"שיעור הלכה ושיחה":"גליון דברות קודש":"Torah Publication Edition"}function Bt(o){return!o||o.length===0?"":o.map(e=>`@font-face { font-family: '${e.font_family.replace(/'/g,"")}'; src: url('${e.data_url}') format('${e.file_format}'); font-weight: 100 900; font-style: normal; font-display: swap; }`).join(`
`)}function bt(o){const{doc:e,header:n,layoutId:r,fontDisplayFamily:c,accentMode:p,rtl:a,compact:l=!1,customPalette:x,customBannerDataUrl:B}=o,P=r==="satmar_2col"||r==="krasna_1col"||r==="otzar_halachos"||r==="daehu_3col"||r==="laasos_1sheet"?r:"otzar_halachos",k=gt(P,p),w=k.isMono,b=!w&&(x!=null&&x.primaryColor)?x.primaryColor:k.primaryColor,f=!w&&(x!=null&&x.secondaryColor)?x.secondaryColor:k.secondaryColor,C=!w&&(x!=null&&x.tintBg)?x.tintBg:k.tintBg,F=n.publicationName||"",g=!(!a&&/[\u0590-\u05FF]/.test(F)&&!/[A-Za-z]/.test(F))&&F?F:yt(P,a),s=n.speaker!==void 0?n.speaker:e.speaker,j=n.occasion!==void 0?n.occasion:e.occasion,m=e.subtitle||n.subtitle,y=l?"17.5pt":"22pt",v=l?"8.8pt":"10pt",W=l?36:46,E=n.photoDataUrl?`<img src="${i(n.photoDataUrl)}" alt="" style="width:${W}px;height:${W}px;object-fit:contain;border-radius:5px;flex-shrink:0;" />`:"";if(B){const $=[m,s,j].filter(Boolean).map(i).join(" · ");return`<div class="studio-masthead" style="margin-bottom:${l?"8pt":"11pt"};text-align:center;">
      <img src="${i(B)}" alt="" style="width:100%;max-height:${l?"86pt":"118pt"};object-fit:cover;border-radius:4pt;display:block;border-bottom:1.5pt solid ${b};" />
      <div style="padding:${l?"5pt 6pt 4pt":"7pt 8pt 5pt"};border-bottom:1.5pt double ${f};">
        <div style="font-family:${c};font-size:${y};font-weight:700;line-height:1.15;color:${b};">${i(e.title)}</div>
        ${$?`<div style="font-size:${v};color:#444;margin-top:2.5pt;">${$}</div>`:""}
      </div>
    </div>`}if(r==="satmar_2col"){const $=[m,s,j].filter(Boolean).map(i).join(" · ");return`<div class="studio-masthead" style="background:#ebebeb;border-top:2pt solid #222;border-bottom:2.5pt double #444;padding:${l?"7pt 10pt 8pt":"9pt 14pt 10pt"};margin-bottom:${l?"8pt":"11pt"};text-align:center;position:relative;">
      ${a?'<div style="position:absolute;top:4pt;right:8pt;font-size:8pt;font-weight:700;color:#444;">בס״ד</div>':""}
      <div style="display:flex;align-items:center;justify-content:center;gap:10pt;">
        ${E}
        <div>
          <div style="font-size:${l?"8.5pt":"9.5pt"};font-weight:700;letter-spacing:0.06em;color:#444;margin-bottom:2pt;">${i(g)}</div>
          <div style="font-family:${c};font-size:${y};font-weight:700;line-height:1.15;color:#111;">${i(e.title)}</div>
          ${$?`<div style="font-size:${v};color:#333;margin-top:3pt;">${$}</div>`:""}
        </div>
      </div>
    </div>`}if(r==="krasna_1col"){const $=[m,s].filter(Boolean).map(i).join(" — ")||i(g);return`<div class="studio-masthead" style="margin-bottom:${l?"9pt":"12pt"};">
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:8.5pt;color:#555;padding-bottom:3pt;border-bottom:2pt double #444;margin-bottom:8pt;">
        <span>${i(g)}</span>
        <span>${i(j||(a?"מהדורת בית המדרש":"Study Booklet"))}</span>
        <span>${a?"בס״ד":""}</span>
      </div>
      <div style="text-align:center;margin-bottom:6pt;">
        ${E?`<div style="margin-bottom:5pt;display:flex;justify-content:center;">${E}</div>`:""}
        <span style="display:inline-block;background:#efefef;border:1.2pt solid #666;border-radius:999px;padding:3pt 18pt;font-family:${c};font-size:${l?"15.5pt":"18pt"};font-weight:700;color:#111;">${i(e.title)}</span>
      </div>
      <div style="background:#e8e8e8;text-align:center;padding:4pt 8pt;font-size:${v};font-weight:700;color:#222;">${$}</div>
    </div>`}if(r==="otzar_halachos"){const $=[m,s,j].filter(Boolean).map(i).join(" · ");return`<div class="studio-masthead" style="border:1.8pt solid #111;padding:2.5pt;margin-bottom:${l?"8pt":"11pt"};">
      <div style="border:0.8pt solid #666;background:#f5f5f5;padding:${l?"7pt 10pt":"9pt 14pt"};text-align:center;position:relative;">
        ${a?'<div style="position:absolute;top:5pt;right:8pt;font-size:8pt;font-weight:700;">בס״ד</div>':""}
        <div style="display:flex;align-items:center;justify-content:center;gap:10pt;">
          ${E}
          <div>
            <div style="font-size:9pt;font-weight:700;color:#444;">${i(g)}</div>
            <div style="font-family:${c};font-size:${y};font-weight:700;color:#111;line-height:1.15;">${i(e.title)}</div>
            ${$?`<div style="font-size:${v};color:#333;margin-top:2.5pt;">${$}</div>`:""}
          </div>
        </div>
      </div>
    </div>`}if(r==="daehu_3col"){const $=e.teaserQuestions&&e.teaserQuestions.length>0?`<div style="background:${C};border:0.8pt solid ${b}33;border-top:none;padding:${l?"5pt 9pt":"6pt 12pt"};display:flex;flex-wrap:wrap;gap:4pt 11pt;font-size:${l?"8.2pt":"9.2pt"};font-weight:700;color:${b};">
            ${e.teaserQuestions.map(T=>`<span>◆ ${i(T)}</span>`).join("")}
          </div>`:"";return`<div class="studio-masthead" style="margin-bottom:${l?"8pt":"10pt"};">
      <div style="background:${b};color:#ffffff;padding:${l?"8pt 11pt":"10pt 15pt"};border-radius:5pt 5pt 0 0;display:flex;align-items:center;justify-content:space-between;gap:10pt;">
        <div style="display:flex;align-items:center;gap:9pt;">
          ${E?`<div style="background:#fff;padding:3pt;border-radius:4pt;display:flex;">${E}</div>`:""}
          <div>
            <div style="font-size:8.5pt;opacity:0.88;font-weight:600;">${i(a?`בס״ד · ${g}`:g)}</div>
            <div style="font-family:${c};font-size:${y};font-weight:700;line-height:1.14;">${i(e.title)}</div>
            ${m?`<div style="font-size:${v};opacity:0.92;margin-top:2pt;">${i(m)}</div>`:""}
          </div>
        </div>
        <div style="text-align:${a?"left":"right"};font-size:${l?"8pt":"9pt"};opacity:0.92;flex-shrink:0;">
          ${s?`<div style="font-weight:700;">${i(s)}</div>`:""}
          ${j?`<div>${i(j)}</div>`:""}
        </div>
      </div>
      ${$}
    </div>`}if(r==="royal_double_frame"){const $=[m,s,j].filter(Boolean).map(i).join(" · "),T=w?"#111111":"#7c5a2b";return`<div class="studio-masthead" style="border:2.2pt solid ${T};padding:3pt;margin-bottom:${l?"8pt":"11pt"};background:#fffdf9;">
      <div style="border:0.9pt solid ${T};padding:${l?"8pt 12pt":"10pt 16pt"};text-align:center;position:relative;background:linear-gradient(180deg, #faf6ee 0%, #ffffff 100%);">
        ${a?`<div style="position:absolute;top:5pt;right:9pt;font-size:8pt;font-weight:700;color:${T};">בס״ד</div>`:""}
        <div style="font-size:8.5pt;font-weight:700;letter-spacing:0.12em;color:${T};margin-bottom:3pt;">✦ ${i(g)} ✦</div>
        <div style="font-family:${c};font-size:${y};font-weight:700;color:#111;line-height:1.15;">${i(e.title)}</div>
        ${$?`<div style="font-size:${v};color:#444;margin-top:3.5pt;border-top:0.6pt solid ${T}55;padding-top:3pt;display:inline-block;">${$}</div>`:""}
      </div>
    </div>`}if(r==="minimal_beis_medrash"){const $=[m,s,j].filter(Boolean).map(i).join(" · ");return`<div class="studio-masthead" style="border-top:2pt solid #111;border-bottom:0.8pt solid #555;padding:${l?"7pt 4pt 6pt":"9pt 6pt 8pt"};margin-bottom:${l?"8pt":"11pt"};text-align:center;">
      <div style="display:flex;justify-content:space-between;font-size:8pt;font-weight:700;color:#555;margin-bottom:4pt;">
        <span>${i(g)}</span>
        <span>${a?"בס״ד":""}</span>
      </div>
      <div style="font-family:${c};font-size:${y};font-weight:700;color:#111;line-height:1.16;">${i(e.title)}</div>
      ${$?`<div style="font-size:${v};color:#444;margin-top:3pt;">${$}</div>`:""}
    </div>`}if(r==="dark_sefer_banner"){const $=[m,s,j].filter(Boolean).map(i).join(" · ");return`<div class="studio-masthead" style="background:${w?"#18181b":"#1e293b"};color:#ffffff;padding:${l?"9pt 12pt":"12pt 16pt"};border-radius:4pt;border-bottom:2.5pt solid ${w?"#52525b":"#c49b5a"};margin-bottom:${l?"8pt":"11pt"};text-align:center;position:relative;">
      ${a?'<div style="position:absolute;top:5pt;right:9pt;font-size:8pt;font-weight:700;color:#cbd5e1;">בס״ד</div>':""}
      <div style="font-size:8.5pt;font-weight:700;letter-spacing:0.08em;color:${w?"#d4d4d8":"#e5c589"};margin-bottom:3pt;">${i(g)}</div>
      <div style="font-family:${c};font-size:${y};font-weight:700;color:#ffffff;line-height:1.15;">${i(e.title)}</div>
      ${$?`<div style="font-size:${v};color:#e2e8f0;margin-top:3pt;">${$}</div>`:""}
    </div>`}return`<div class="studio-masthead" style="background:${b};color:#ffffff;padding:${l?"9pt 12pt 10pt":"11pt 15pt 12pt"};border-radius:6pt 6pt 22pt 5pt;border-bottom:3pt solid ${f};margin-bottom:${l?"8pt":"11pt"};display:flex;align-items:center;justify-content:space-between;gap:10pt;">
    <div style="display:flex;align-items:center;gap:9pt;">
      ${E?`<div style="background:#fff;padding:3pt;border-radius:4pt;display:flex;">${E}</div>`:""}
      <div>
        <div style="font-size:8.5pt;color:${w?"#d4d4d8":"#e8cfa0"};font-weight:700;">${i(a?`בס״ד · ${g}`:g)}</div>
        <div style="font-family:${c};font-size:${y};font-weight:700;line-height:1.12;color:#ffffff;">${i(e.title)}</div>
        ${m?`<div style="font-size:${v};color:#f3f4f6;margin-top:2pt;">${i(m)}</div>`:""}
      </div>
    </div>
    ${j||s?`<div style="background:rgba(255,255,255,0.12);border:0.8pt solid ${f};border-radius:5pt;padding:5pt 9pt;text-align:center;font-size:${l?"8pt":"9pt"};flex-shrink:0;">
            ${j?`<div style="font-weight:700;color:${w?"#fff":"#f3dcb2"};">${i(j)}</div>`:""}
            ${s?`<div style="color:#f3f4f6;margin-top:1.5pt;">${i(s)}</div>`:""}
          </div>`:""}
  </div>`}function rt(o,e,n,r,c){return c==="classic_bar"?`<div class="satmar-subhead" style="border-color:${r};color:${n};">${i(o.numberLabel)}. ${i(o.heading)}</div>`:c==="pill"?`<div style="display:inline-block;background:${n};color:#ffffff;font-family:var(--studio-header-font,inherit);font-weight:700;font-size:9.8pt;padding:2.5pt 10pt;border-radius:999px;margin:8pt 0 5pt;break-after:avoid;">${i(o.numberLabel)}. ${i(o.heading)}</div>`:c==="numbered_circle"?`<div class="daehu-badge-head" style="color:${n};">
      <span style="width:16pt;height:16pt;border-radius:50%;background:${n};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:8.8pt;flex-shrink:0;">${i(o.numberLabel)}</span>
      <span>${i(o.heading)}</span>
    </div>`:c==="underline"?`<div class="laasos-bar-head" style="color:${n};border-inline-start:3pt solid ${r};border-bottom:0.8pt solid ${r}66;padding-bottom:2pt;">${i(o.numberLabel)}. ${i(o.heading)}</div>`:c==="ornament"?`<div style="text-align:center;font-family:var(--studio-header-font,inherit);font-weight:700;font-size:11pt;color:${n};border-top:0.7pt solid ${r}88;border-bottom:0.7pt solid ${r}88;padding:3pt 0;margin:9pt 0 5pt;break-after:avoid;">✦ ${i(o.numberLabel)}. ${i(o.heading)} ✦</div>`:e==="satmar_2col"?`<div class="satmar-subhead">${i(o.numberLabel)}. ${i(o.heading)}</div>`:e==="krasna_1col"||e==="otzar_halachos"?`<div class="krasna-subhead" style="color:${n};">${i(o.numberLabel)}. ${i(o.heading)}</div>`:e==="daehu_3col"?`<div class="daehu-badge-head" style="color:${n};">
      <span style="width:16pt;height:16pt;border-radius:50%;background:${n};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:8.8pt;flex-shrink:0;">${i(o.numberLabel)}</span>
      <span>${i(o.heading)}</span>
    </div>`:`<div class="laasos-bar-head" style="color:${n};border-inline-start:3pt solid ${r};">${i(o.heading)}</div>`}function vt(o,e,n,r){const c=[];if(o.pasukBanner&&o.pasukBanner.hebrew&&c.push(`<div class="callout-box" style="border-top:1.4pt solid ${n};border-bottom:1.4pt solid ${n};background:${r};padding:6pt 9pt;margin:4pt 0 6pt 0;text-align:center;">
        <div dir="rtl" style="font-family:'Frank Ruehl CLM','Hadasim CLM',serif;font-size:11.5pt;font-weight:700;color:${n};line-height:1.45;">${i(o.pasukBanner.hebrew)}</div>
        ${o.pasukBanner.translation?`<div style="font-size:9pt;font-style:italic;color:#334155;margin-top:2.5pt;">${i(o.pasukBanner.translation)}</div>`:""}
        ${o.pasukBanner.source?`<div style="font-size:7.8pt;font-weight:700;color:#64748b;margin-top:2pt;">— ${i(o.pasukBanner.source)}</div>`:""}
      </div>`),o.rulingBox&&o.rulingBox.body){const p=o.rulingBox.verdict?`<span style="display:inline-block;padding:1pt 6pt;border-radius:3pt;background:${n};color:#ffffff;font-size:8pt;font-weight:700;margin-inline-end:6pt;">${i(o.rulingBox.verdict)}</span>`:"",a=o.rulingBox.title||(e?"פסק הלכה למעשה":"Bottom Line · L’Maaseh");c.push(`<div class="callout-box" style="border:1.1pt solid ${n};border-inline-start:3.5pt solid ${n};background:${r};padding:5.5pt 8.5pt;margin:4pt 0 6pt 0;">
        <div class="callout-title" style="font-weight:700;font-size:8.8pt;color:${n};margin-bottom:2pt;">${p}${i(a)}</div>
        <div style="font-size:9.1pt;line-height:1.42;">${i(o.rulingBox.body)}</div>
      </div>`)}return c}function lt(o,e){const n=o.trim();if(!n)return"";if(e&&n.startsWith(e)){const r=n.slice(e.length);return`<p><span class="chalon-word">${i(e)}</span>${i(r)}</p>`}return`<p>${i(n)}</p>`}function st(o,e){var p,a;const n=[],r=e.boxStyle||"side_stripe",c=r==="double_border"?`background:${e.tintBg};border:2pt double ${e.primaryColor};border-radius:2pt;`:r==="rounded_card"?`background:${e.tintBg};border:1pt solid ${e.secondaryColor};border-radius:7pt;`:r==="minimal"?`background:transparent;border-top:0.8pt solid ${e.secondaryColor};border-bottom:0.8pt solid ${e.secondaryColor};border-radius:0;`:`background:${e.tintBg};border-inline-start:2.8pt solid ${e.primaryColor};`;if((p=o.storyBox)!=null&&p.body){const l=!!(e.allowFullWidthLongStory&&o.storyBox.body.trim().length>320);n.push(`<div class="callout-box studio-story-box ${l?"story-feature-span":""} ${e.noteClass}" style="${c}">
        <div class="callout-title" style="font-weight:700;color:${e.primaryColor};margin-bottom:2pt;">${i(o.storyBox.title)}</div>
        <div class="callout-body">${i(o.storyBox.body)}</div>
      </div>`)}if((a=o.lessonBox)!=null&&a.body&&n.push(`<div class="callout-box studio-lesson-box ${e.noteClass}" style="background:#fafafa;border:0.8pt solid ${e.secondaryColor}88;">
        <div class="callout-title" style="font-weight:700;color:${e.primaryColor};margin-bottom:2pt;">✦ ${i(o.lessonBox.title)}</div>
        <div class="callout-body">${i(o.lessonBox.body)}</div>
      </div>`),o.summaryBox){const l=e.rtl?e.language==="yiddish"?"סיכום ותמצית":"תמצית הדברים":"Key Takeaway";n.push(`<div class="callout-box studio-summary-box ${e.noteClass}" style="background:${e.tintBg};border-top:1.4pt solid ${e.primaryColor};border-bottom:0.8pt solid ${e.primaryColor}55;">
        <div class="callout-title" style="font-weight:700;color:${e.primaryColor};margin-bottom:2pt;">${i(l)}</div>
        <div class="callout-body">${i(o.summaryBox)}</div>
      </div>`)}return n}function mt(o){const e=o||(typeof window<"u"?window.location.origin:"");return e?ft.replace(/url\('\/fonts\//g,`url('${e}/fonts/`):ft}function Pt(o){const{paperMode:e,rtl:n,pubName:r,runningRightText:c,dedication:p,fontBodyFamily:a,primaryColor:l,secondaryColor:x}=o,B=e==="half_letter",P=B?"5.5in 8.5in":"letter portrait",k=B?"0.58in 0.36in 0.56in 0.36in":"0.72in 0.5in 0.66in 0.5in",w=B?"0.32in":"0.42in",b=nt(r),f=nt(c),C=nt(p||r),F=nt(p?r:""),N=n?'"— " counter(page, hebrew) " —"':'"— " counter(page) " —"',g=n?`"${b}"`:`"${f}"`,s=n?`"${f}"`:`"${b}"`,j=n?`"${C}"`:`"${F}"`,m=n?`"${F}"`:`"${C}"`,y=`
      font-family: ${a};
      font-size: ${B?"7.8pt":"8.8pt"};
      font-weight: 700;
      color: #444444;
      border-bottom: 1.5pt double ${l};
      padding-bottom: 3.5pt;
      margin-bottom: 8pt;
      vertical-align: bottom;
      white-space: nowrap;
  `,v=`
      font-family: ${a};
      font-size: ${B?"7.8pt":"8.5pt"};
      color: #444444;
      border-top: 0.75pt solid ${x};
      padding-top: 4pt;
      margin-top: 7pt;
      vertical-align: top;
      white-space: nowrap;
  `;return`
    @page {
      size: ${P};
      margin: ${k};
      @top-right {
        content: ${g};
        ${y}
      }
      @top-center {
        content: " ";
        ${y}
      }
      @top-left {
        content: ${s};
        ${y}
        font-weight: 400;
        color: #555555;
      }
      @bottom-right {
        content: ${j};
        ${v}
      }
      @bottom-center {
        content: ${N};
        ${v}
        font-weight: 700;
        color: ${l};
        font-size: ${B?"8.5pt":"9.5pt"};
      }
      @bottom-left {
        content: ${m};
        ${v}
      }
    }
    @page :first {
      margin-top: ${w};
      @top-left { content: none; border: none; margin: 0; padding: 0; }
      @top-center { content: none; border: none; margin: 0; padding: 0; }
      @top-right { content: none; border: none; margin: 0; padding: 0; }
    }
  `}function xt(o,e="standard"){return e==="compact"?{bodySize:o?"8.8pt":"9.7pt",lineH:o?"1.34":"1.36",calloutSize:o?"8pt":"8.5pt",subheadSize:o?"9.4pt":"10.2pt",krasnaSubSize:o?"10.2pt":"11.2pt",paraMargin:"3.2pt",padV:o?"0.38in":"0.44in",padH:o?"0.36in":"0.44in"}:e==="airy"?{bodySize:o?"10.3pt":"11.4pt",lineH:o?"1.54":"1.58",calloutSize:o?"9.2pt":"9.8pt",subheadSize:o?"10.6pt":"11.8pt",krasnaSubSize:o?"11.6pt":"12.8pt",paraMargin:"6.2pt",padV:o?"0.48in":"0.60in",padH:o?"0.46in":"0.58in"}:{bodySize:o?"9.6pt":"10.6pt",lineH:o?"1.42":"1.45",calloutSize:o?"8.6pt":"9.2pt",subheadSize:o?"10pt":"11pt",krasnaSubSize:o?"11pt":"12pt",paraMargin:"4.6pt",padV:o?"0.44in":"0.54in",padH:o?"0.42in":"0.50in"}}function $t(o,e="standard"){const{bodySize:n,lineH:r,calloutSize:c,subheadSize:p,krasnaSubSize:a,paraMargin:l}=xt(o,e);return`
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #111111;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      text-rendering: geometricPrecision;
    }
    .print-sheet {
      width: 100%;
      background: #ffffff;
      color: #111111;
      box-sizing: border-box;
    }
    .cols-1 { column-count: 1; }
    .cols-2 { column-count: 2; column-gap: ${o?"13pt":"18pt"}; column-rule: 0.6pt solid #d4d4d8; column-fill: balance; }
    .cols-3 { column-count: 3; column-gap: ${o?"10pt":"14pt"}; column-rule: 0.6pt solid #d4d4d8; column-fill: balance; }
    .studio-flow-section {
      break-inside: auto;
      page-break-inside: auto;
      margin: 0 0 6pt 0;
    }
    .studio-flow-section:first-child > :first-child { margin-top: 0 !important; }
    p {
      margin: 0 0 ${l} 0;
      text-align: justify;
      line-height: ${r};
      font-size: ${n};
      orphans: 3;
      widows: 3;
      break-inside: auto;
      page-break-inside: auto;
    }
    .chalon-word {
      font-weight: 700;
      font-size: 1.18em;
      padding-inline-end: 3pt;
    }
    .callout-box {
      break-inside: avoid !important;
      -webkit-column-break-inside: avoid;
      page-break-inside: avoid !important;
      margin: 4.5pt 0 6pt 0;
      padding: 4.5pt 7pt;
      border-radius: 3pt;
      font-size: ${c};
      line-height: 1.38;
    }
    .callout-title {
      break-after: avoid;
      page-break-after: avoid;
    }
    .story-feature-span {
      column-span: all;
      -webkit-column-span: all;
      margin: 6pt 0 7pt 0 !important;
      padding: 6.5pt 10pt !important;
      border-radius: 4pt;
    }
    .rashi-text {
      font-family: 'Noto Rashi Hebrew', 'Frank Ruehl CLM', serif !important;
      font-size: 0.88em;
    }
    .satmar-subhead { font-family: var(--studio-header-font, inherit);
      text-align: center;
      background: #ebebeb;
      border-left: 2.5pt double #666;
      border-right: 2.5pt double #666;
      padding: 2.5pt 6pt;
      margin: 8pt 0 4.5pt;
      font-weight: 700;
      font-size: ${p};
      break-after: avoid;
      page-break-after: avoid;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .krasna-subhead { font-family: var(--studio-header-font, inherit);
      text-align: center;
      font-weight: 700;
      font-size: ${a};
      margin: 9pt 0 4.5pt;
      padding-bottom: 2pt;
      border-bottom: 0.75pt solid #cbd5e1;
      break-after: avoid;
      page-break-after: avoid;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .daehu-badge-head { font-family: var(--studio-header-font, inherit);
      display: flex;
      align-items: center;
      gap: 5pt;
      margin: 8pt 0 4.5pt;
      font-weight: 700;
      font-size: ${p};
      break-after: avoid;
      page-break-after: avoid;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .laasos-bar-head { font-family: var(--studio-header-font, inherit);
      font-weight: 700;
      font-size: ${p};
      margin: 8pt 0 4.5pt;
      padding-inline-start: 6pt;
      break-after: avoid;
      page-break-after: avoid;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .booklet-piece-divider {
      column-span: all;
      margin: 10pt 0 7pt;
      padding: 5.5pt 9pt;
      border-top: 1.5pt solid #334155;
      border-bottom: 0.75pt solid #cbd5e1;
      background: #f8fafc;
      text-align: center;
      break-after: avoid;
      page-break-after: avoid;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .studio-footnotes-zone {
      margin-top: 12pt;
      padding-top: 6pt;
      break-inside: auto;
      page-break-inside: auto;
    }
    .studio-footnotes-title {
      text-align: center;
      font-size: ${o?"9.5pt":"10.2pt"};
      font-weight: 700;
      margin-bottom: 5pt;
      letter-spacing: 0.03em;
      break-after: avoid;
      page-break-after: avoid;
    }
    .studio-footnote-item {
      margin-bottom: 3pt;
      text-align: justify;
      break-inside: avoid;
      page-break-inside: avoid;
    }
  `}function kt(o){const{title:e,pubName:n,runningEnd:r,dedication:c,rtl:p,fontBodyFamily:a,primaryColor:l,secondaryColor:x,mastheadHtml:B,teaserStripHtml:P,colsPerHalfPage:k,flowItems:w,origin:b,autoPrint:f=!0,previewMode:C=!1,customFontsCss:F=""}=o,N=mt(b)+`
`+F,g=JSON.stringify({rtl:p,pubName:n,runningEnd:r,dedication:c,primaryColor:l,secondaryColor:x,mastheadHtml:B,teaserStripHtml:P,colsPerHalfPage:k,flowItems:w,autoPrint:f,previewMode:C}).replace(/<\/script>/gi,"<\\/script>");return`<!doctype html>
<html dir="${p?"rtl":"ltr"}">
<head>
  <meta charset="utf-8" />
  <title>${i(e)} — 2-Up Booklet</title>
  <style>
    ${N}
    @page {
      size: letter landscape;
      margin: 0;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #e2e8f0;
      color: #111111;
      font-family: ${a};
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      text-rendering: geometricPrecision;
    }
    .booklet-screen-bar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: #0f172a;
      color: #f8fafc;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 13px;
      padding: 10px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      direction: ltr;
    }
    .booklet-screen-bar button {
      background: #2563eb;
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 7px 14px;
      font-weight: 700;
      font-size: 12.5px;
      cursor: pointer;
    }
    #booklet-sheets {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
      padding: 18px 0 32px;
    }
    .booklet-sheet {
      width: 11in;
      height: 8.5in;
      background: #ffffff;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.22);
      display: flex;
      flex-direction: row;
      direction: ltr;
      position: relative;
      overflow: hidden;
      box-sizing: border-box;
      page-break-after: always;
      break-after: page;
    }
    .booklet-sheet:last-child {
      page-break-after: auto;
      break-after: auto;
    }
    .fold-tick-top,
    .fold-tick-bottom {
      position: absolute;
      left: 5.5in;
      width: 0;
      height: 0.16in;
      border-left: 0.5pt solid #94a3b8;
      pointer-events: none;
      z-index: 5;
    }
    .fold-tick-top { top: 0.04in; }
    .fold-tick-bottom { bottom: 0.04in; }
    .fold-center-guide {
      position: absolute;
      left: 5.5in;
      top: 0.25in;
      bottom: 0.25in;
      width: 0;
      border-left: 0.4pt dashed rgba(148, 163, 184, 0.32);
      pointer-events: none;
      z-index: 4;
    }
    .booklet-half {
      width: 5.5in;
      height: 8.5in;
      box-sizing: border-box;
      padding: 0.36in 0.34in 0.34in 0.34in;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      position: relative;
      background: #ffffff;
      color: #111111;
      font-family: ${a};
    }
    .bh-running-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8pt;
      font-size: 7.8pt;
      color: #444444;
      border-bottom: 1.5pt double ${l};
      padding-bottom: 3pt;
      margin-bottom: 7pt;
      flex-shrink: 0;
    }
    .bh-body {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: row;
      gap: 11pt;
      overflow: hidden;
    }
    .bh-col {
      flex: 1;
      min-width: 0;
      height: 100%;
      overflow: hidden;
      position: relative;
    }
    .bh-body.two-col .bh-col:first-child {
      padding-inline-end: 5.5pt;
      border-inline-end: 0.5pt solid #e2e8f0;
    }
    .bh-body.two-col .bh-col:last-child {
      padding-inline-start: 5.5pt;
    }
    .bh-footer {
      flex-shrink: 0;
      margin-top: 6pt;
      padding-top: 3.5pt;
      border-top: 0.7pt solid ${x};
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6pt;
      font-size: 7.6pt;
      color: #444444;
    }
    .bh-page-num {
      font-weight: 700;
      font-size: 8.4pt;
      color: ${l};
      padding: 0 4pt;
      white-space: nowrap;
    }
    .booklet-half p {
      margin: 0 0 4pt 0;
      text-align: justify;
      line-height: 1.38;
      font-size: 9pt;
    }
    .booklet-half .chalon-word {
      font-weight: 700;
      font-size: 1.15em;
      padding-inline-end: 2.5pt;
    }
    .booklet-half .callout-box {
      margin: 4pt 0 5pt 0;
      padding: 4pt 6pt;
      border-radius: 2.5pt;
      font-size: 8.1pt;
      line-height: 1.34;
    }
    .booklet-half .rashi-text {
      font-family: 'Noto Rashi Hebrew', 'Frank Ruehl CLM', serif !important;
      font-size: 0.86em;
    }
    .booklet-half .satmar-subhead {
      text-align: center;
      background: #ebebeb;
      border-left: 2pt double #666;
      border-right: 2pt double #666;
      padding: 2pt 4pt;
      margin: 5.5pt 0 3.5pt;
      font-weight: 700;
      font-size: 9.2pt;
    }
    .booklet-half .krasna-subhead {
      text-align: center;
      font-weight: 700;
      font-size: 10pt;
      margin: 6pt 0 3.5pt;
      padding-bottom: 1.5pt;
      border-bottom: 0.7pt solid #cbd5e1;
    }
    .booklet-half .daehu-badge-head {
      display: flex;
      align-items: center;
      gap: 4pt;
      margin: 5.5pt 0 3.5pt;
      font-weight: 700;
      font-size: 9.2pt;
    }
    .booklet-half .laasos-bar-head {
      font-weight: 700;
      font-size: 9.2pt;
      margin: 5.5pt 0 3.5pt;
      padding-inline-start: 5pt;
    }
    .booklet-half .booklet-piece-divider {
      margin: 5pt 0 4.5pt;
      padding: 4pt 6pt;
      border-top: 1.2pt solid #334155;
      border-bottom: 0.6pt solid #cbd5e1;
      background: #f8fafc;
      text-align: center;
    }
    .booklet-half .studio-footnotes-title {
      text-align: center;
      font-size: 8.6pt;
      font-weight: 700;
      margin: 5pt 0 3pt;
      padding-top: 4pt;
      border-top: 1.4pt double ${l};
    }
    .booklet-half .studio-footnote-item {
      font-size: 8pt;
      line-height: 1.32;
      margin-bottom: 2.5pt;
      text-align: justify;
    }
    .booklet-half .bh-blank-back {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #64748b;
      gap: 6pt;
    }
    #measure-stage {
      position: fixed;
      left: -20000px;
      top: 0;
      visibility: hidden;
      pointer-events: none;
    }
    @media print {
      html, body { background: #ffffff !important; }
      .booklet-screen-bar { display: none !important; }
      #booklet-sheets { padding: 0 !important; gap: 0 !important; display: block !important; }
      .booklet-sheet { box-shadow: none !important; margin: 0 !important; }
      .fold-center-guide { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="booklet-screen-bar" id="booklet-bar">
    <span id="booklet-status">Preparing 2-Up Saddle-Stitch Booklet…</span>
    <button type="button" onclick="window.print()">Print Booklet (8.5&quot; × 11&quot; Landscape)</button>
  </div>
  <div id="measure-stage"></div>
  <div id="booklet-sheets"></div>
  <script>
    (function() {
      var CFG = ${g};
      var HEB_ONES = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
      var HEB_TENS = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
      function toHeb(n) {
        if (n === 15) return 'טו';
        if (n === 16) return 'טז';
        if (n >= 100) return String(n);
        return (HEB_TENS[Math.floor(n / 10)] || '') + (HEB_ONES[n % 10] || '') || String(n);
      }
      function esc(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      }
      function makeNode(html) {
        var d = document.createElement('div');
        d.innerHTML = html.trim();
        return d.firstElementChild;
      }
      function createHalfPage(pageNum) {
        var page = document.createElement('div');
        page.className = 'booklet-half';
        page.setAttribute('dir', CFG.rtl ? 'rtl' : 'ltr');
        page.setAttribute('data-page-num', String(pageNum));

        if (pageNum === 1) {
          if (CFG.mastheadHtml) {
            var mh = makeNode(CFG.mastheadHtml);
            if (mh) page.appendChild(mh);
          }
          if (CFG.teaserStripHtml) {
            var ts = makeNode(CFG.teaserStripHtml);
            if (ts) page.appendChild(ts);
          }
        } else {
          var rh = document.createElement('div');
          rh.className = 'bh-running-header';
          rh.innerHTML = '<span style="font-weight:700;">' + esc(CFG.pubName) + '</span><span>' + esc(CFG.runningEnd) + '</span>';
          page.appendChild(rh);
        }

        var body = document.createElement('div');
        body.className = 'bh-body' + (CFG.colsPerHalfPage === 2 ? ' two-col' : '');
        var cols = [];
        for (var c = 0; c < CFG.colsPerHalfPage; c++) {
          var col = document.createElement('div');
          col.className = 'bh-col';
          var inner = document.createElement('div');
          inner.className = 'bh-col-inner';
          col.appendChild(inner);
          body.appendChild(col);
          cols.push({ outer: col, inner: inner });
        }
        page.appendChild(body);

        var footer = document.createElement('div');
        footer.className = 'bh-footer';
        var pageLabel = CFG.rtl ? '— ' + toHeb(pageNum) + ' —' : '— ' + pageNum + ' —';
        footer.innerHTML =
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(CFG.dedication || CFG.pubName) + '</span>' +
          '<span class="bh-page-num">' + pageLabel + '</span>' +
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(CFG.dedication ? CFG.pubName : '') + '</span>';
        page.appendChild(footer);

        return { page: page, cols: cols };
      }

      function createPadPage(pageNum, isBackCover) {
        var page = document.createElement('div');
        page.className = 'booklet-half';
        page.setAttribute('dir', CFG.rtl ? 'rtl' : 'ltr');
        page.setAttribute('data-page-num', String(pageNum));
        var blank = document.createElement('div');
        blank.className = 'bh-blank-back';
        if (isBackCover) {
          blank.innerHTML =
            '<div style="width:40%;border-top:1.2pt double ' + CFG.primaryColor + ';margin-bottom:6pt;"></div>' +
            '<div style="font-weight:700;font-size:10pt;color:' + CFG.primaryColor + ';">' + esc(CFG.pubName) + '</div>' +
            (CFG.dedication ? '<div style="font-size:8.5pt;color:#475569;max-width:78%;">' + esc(CFG.dedication) + '</div>' : '') +
            '<div style="width:40%;border-bottom:1.2pt double ' + CFG.primaryColor + ';margin-top:6pt;"></div>';
        }
        page.appendChild(blank);
        return page;
      }

      function computePairs(total, rtl) {
        var n = Math.max(4, Math.ceil(total / 4) * 4);
        var sheets = n / 4;
        var out = [];
        for (var s = 0; s < sheets; s++) {
          if (rtl) {
            out.push({ s: s, side: 'front', left: 2 * s + 1, right: n - 2 * s });
            out.push({ s: s, side: 'back', left: n - 2 * s - 1, right: 2 * s + 2 });
          } else {
            out.push({ s: s, side: 'front', left: n - 2 * s, right: 2 * s + 1 });
            out.push({ s: s, side: 'back', left: 2 * s + 2, right: n - 2 * s - 1 });
          }
        }
        return out;
      }

      function makeParaEl(text, chalonWord) {
        var p = document.createElement('p');
        if (chalonWord && text.indexOf(chalonWord) === 0) {
          var sp = document.createElement('span');
          sp.className = 'chalon-word';
          sp.textContent = chalonWord;
          p.appendChild(sp);
          p.appendChild(document.createTextNode(text.slice(chalonWord.length)));
        } else {
          p.textContent = text;
        }
        return p;
      }

      function runPaginationAndImpose() {
        var stage = document.getElementById('measure-stage');
        var pages = [];
        var cur = createHalfPage(1);
        stage.appendChild(cur.page);
        pages.push(cur.page);
        var colIdx = 0;

        function currentColObj() { return cur.cols[colIdx]; }
        function currentCol() { return currentColObj().inner; }
        function colMaxH() { return currentColObj().outer.clientHeight; }
        function colUsedH() { return currentColObj().inner.offsetHeight; }
        function colOverflow() {
          var o = currentColObj().outer;
          var inn = currentColObj().inner;
          if (inn.offsetHeight > o.clientHeight - 24) return true;
          var last = inn.lastElementChild;
          if (last) {
            var oRect = o.getBoundingClientRect();
            var lRect = last.getBoundingClientRect();
            if (lRect.bottom > oRect.bottom - 24) return true;
          }
          return false;
        }

        function advanceCol() {
          if (colIdx + 1 < cur.cols.length) {
            colIdx++;
          } else {
            cur = createHalfPage(pages.length + 1);
            stage.appendChild(cur.page);
            pages.push(cur.page);
            colIdx = 0;
          }
        }

        var items = CFG.flowItems || [];
        for (var i = 0; i < items.length; i++) {
          var item = items[i];
          if (item.kind === 'heading' || item.kind === 'piece_divider' || item.kind === 'footnotes_title') {
            var hEl = makeNode(item.html);
            if (!hEl) continue;
            var c = currentCol();
            c.appendChild(hEl);
            // Keep heading glued with at least ~30px of following content so it never sits orphaned at column bottom
            var rem = colMaxH() - colUsedH();
            if ((colOverflow() || rem < 30) && c.childNodes.length > 1) {
              c.removeChild(hEl);
              advanceCol();
              currentCol().appendChild(hEl);
            }
          } else if (item.kind === 'paragraph' && item.text) {
            var remainingText = item.text.trim();
            var chalon = item.chalonWord || '';
            var guard = 0;
            while (remainingText && guard < 12) {
              guard++;
              var c2 = currentCol();
              var pEl = makeParaEl(remainingText, chalon);
              c2.appendChild(pEl);
              if (!colOverflow()) {
                remainingText = '';
                break;
              }
              c2.removeChild(pEl);
              // Try word-boundary split so columns pack evenly without large voids
              var words = remainingText.split(/\\s+/);
              if (words.length < 6) {
                if (c2.childNodes.length > 0) {
                  advanceCol();
                  continue;
                } else {
                  currentCol().appendChild(pEl);
                  remainingText = '';
                  break;
                }
              }
              var lo = 3;
              var hi = words.length - 3;
              var best = 0;
              while (lo <= hi) {
                var mid = (lo + hi) >> 1;
                var testText = words.slice(0, mid).join(' ');
                var tEl = makeParaEl(testText, chalon);
                c2.appendChild(tEl);
                var fits = !colOverflow();
                c2.removeChild(tEl);
                if (fits) {
                  best = mid;
                  lo = mid + 1;
                } else {
                  hi = mid - 1;
                }
              }
              if (best >= 3) {
                var safeBest = best > 4 ? best - 1 : best;
                var headText = words.slice(0, safeBest).join(' ');
                c2.appendChild(makeParaEl(headText, chalon));
                chalon = '';
                remainingText = words.slice(safeBest).join(' ');
                advanceCol();
              } else if (c2.childNodes.length > 0) {
                advanceCol();
              } else {
                // Single huge paragraph taller than empty column: force split at largest fitting prefix
                var lo2 = 4, hi2 = words.length - 1, best2 = 4;
                while (lo2 <= hi2) {
                  var mid2 = (lo2 + hi2) >> 1;
                  var tEl2 = makeParaEl(words.slice(0, mid2).join(' '), chalon);
                  c2.appendChild(tEl2);
                  var fits2 = !colOverflow();
                  c2.removeChild(tEl2);
                  if (fits2) { best2 = mid2; lo2 = mid2 + 1; } else { hi2 = mid2 - 1; }
                }
                c2.appendChild(makeParaEl(words.slice(0, best2).join(' '), chalon));
                chalon = '';
                remainingText = words.slice(best2).join(' ');
                advanceCol();
              }
            }
          } else {
            // Callout box, footnote item, or sources bar — keep 100% intact (NEVER chopped!)
            var node = makeNode(item.html);
            if (!node) continue;
            var c3 = currentCol();
            c3.appendChild(node);
            if (colOverflow() && c3.childNodes.length > 1) {
              c3.removeChild(node);
              advanceCol();
              currentCol().appendChild(node);
            }
          }
        }

        // Pad to a multiple of 4 pages for saddle-stitch folding
        var contentPageCount = pages.length;
        var totalPages = Math.max(4, Math.ceil(contentPageCount / 4) * 4);
        while (pages.length < totalPages) {
          var nextNum = pages.length + 1;
          var pad = createPadPage(nextNum, nextNum === totalPages);
          pages.push(pad);
        }

        // Impose 2-up onto 8.5" x 11" Landscape Letter sheets
        var pairs = computePairs(totalPages, CFG.rtl);
        var host = document.getElementById('booklet-sheets');
        host.innerHTML = '';
        for (var p = 0; p < pairs.length; p++) {
          var pair = pairs[p];
          var sheet = document.createElement('div');
          sheet.className = 'booklet-sheet';
          sheet.setAttribute('data-sheet', String(pair.s + 1));
          sheet.setAttribute('data-side', pair.side);
          sheet.setAttribute('data-pages', pair.left + '|' + pair.right);

          var leftEl = pages[pair.left - 1];
          var rightEl = pages[pair.right - 1];
          sheet.appendChild(leftEl);
          sheet.appendChild(rightEl);

          var tickTop = document.createElement('div');
          tickTop.className = 'fold-tick-top';
          var tickBot = document.createElement('div');
          tickBot.className = 'fold-tick-bottom';
          var guide = document.createElement('div');
          guide.className = 'fold-center-guide';
          sheet.appendChild(tickTop);
          sheet.appendChild(tickBot);
          sheet.appendChild(guide);

          host.appendChild(sheet);
        }

        stage.innerHTML = '';
        var bar = document.getElementById('booklet-status');
        if (bar) {
          bar.textContent =
            'Booklet Ready: ' +
            contentPageCount +
            ' content page' +
            (contentPageCount === 1 ? '' : 's') +
            ' (' +
            totalPages +
            ' imposed · ' +
            totalPages / 4 +
            ' Letter sheet' +
            (totalPages / 4 === 1 ? '' : 's') +
            ', ' +
            (CFG.rtl ? 'RTL' : 'LTR') +
            ') · Print Double-Sided · Flip on Short Edge · Fold Down Center';
        }
        window.__BOOKLET_READY__ = {
          contentPages: contentPageCount,
          totalPages: totalPages,
          sheets: pairs.length,
          rtl: CFG.rtl,
          pairs: pairs,
        };
        if (CFG.previewMode) {
          var tb = document.querySelector('.booklet-toolbar');
          if (tb) tb.style.display = 'none';
          document.body.style.background = 'transparent';
          document.body.style.padding = '4px 0 12px';
          try {
            window.parent.postMessage({
              type: 'studio-preview-metrics',
              pageCount: contentPageCount,
              sheetCount: pairs.length,
              docHeight: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) + 20,
              paperLabel: '2-Up Booklet (8.5" × 11")',
            }, '*');
          } catch (e) {}
        } else if (CFG.autoPrint) {
          setTimeout(function() { window.print(); }, 220);
        }
      }

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(runPaginationAndImpose).catch(runPaginationAndImpose);
      } else {
        setTimeout(runPaginationAndImpose, 120);
      }
    })();
  <\/script>
</body>
</html>`}function zt(o){const{title:e,pubName:n,runningEnd:r,dedication:c,rtl:p,paperMode:a,densityMode:l,cols:x,columnRule:B="thin",customFontsCss:P="",fontBodyFamily:k,headerFontFamily:w,primaryColor:b,secondaryColor:f,tintBg:C,mastheadHtml:F,teaserStripHtml:N,flowItems:g,footnotesHtml:s,origin:j,autoPrint:m=!1,previewMode:y=!1}=o,v=a==="half_letter",W=xt(v,l),E=v?"5.5in":"8.5in",$=v?"8.5in":"11in",T=mt(j)+`
`+P,u=$t(v,l),d=x<=1||B==="none"?"none":B==="double"?"2pt double #94a3b8":"0.6pt solid #d4d4d8",h=JSON.stringify({rtl:p,pubName:n,runningEnd:r,dedication:c,primaryColor:b,secondaryColor:f,tintBg:C,cols:x,mastheadHtml:F,teaserStripHtml:N,flowItems:g,footnotesHtml:s,autoPrint:m,previewMode:y,paperLabel:v?'5.5" × 8.5" Half-Letter':'8.5" × 11" Letter'}).replace(/<\/script/gi,"<\\/script");return`<!doctype html>
<html dir="${p?"rtl":"ltr"}">
<head>
  <meta charset="utf-8" />
  <title>${i(e)}</title>
  <style>
    ${T}
    @page {
      size: ${E} ${$};
      margin: 0;
    }
    ${u}
    * { box-sizing: border-box; }
    body {
      background: ${y?"transparent":"#e2e8f0"};
      font-family: ${k};
      --studio-header-font: ${w};
      padding: ${y?"4px 0 14px":"16px 0 28px"};
    }
    #pages-host {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
    }
    .sdp-page-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
    }
    .sdp-page-tag {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 11px;
      font-weight: 700;
      color: #64748b;
      letter-spacing: 0.02em;
    }
    .studio-discrete-page {
      width: ${E};
      height: ${$};
      background: #ffffff;
      color: #111111;
      padding: ${W.padV} ${W.padH} ${v?"0.38in":"0.46in"} ${W.padH};
      display: flex;
      flex-direction: column;
      overflow: hidden;
      position: relative;
      box-shadow: 0 10px 28px rgba(15, 23, 42, 0.14), 0 1px 3px rgba(15, 23, 42, 0.08);
      border-radius: 3px;
    }
    .sdp-running-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
      font-size: 8.4pt;
      color: #475569;
      padding-bottom: 4pt;
      margin-bottom: 8pt;
      border-bottom: 0.8pt solid ${f};
      flex-shrink: 0;
    }
    .sdp-body {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      position: relative;
    }
    .sdp-cols {
      width: 100%;
      flex: 1 1 0;
      min-height: 0;
      height: 100%;
      display: flex;
      flex-direction: row;
      align-items: stretch;
      gap: 0;
    }
    .sdp-cols.balanced {
      flex: 0 0 auto !important;
    }
    .sdp-col {
      flex: 1 1 0;
      min-width: 0;
      height: 100%;
      overflow: hidden;
      box-sizing: border-box;
      padding-bottom: 3pt;
    }
    .sdp-col + .sdp-col {
      border-inline-start: ${d};
      padding-inline-start: ${x===3?v?"5pt":"7pt":x===2?v?"6.5pt":"9pt":"0"};
      margin-inline-start: ${x===3?v?"5pt":"7pt":x===2?v?"6.5pt":"9pt":"0"};
    }
    .sdp-col > :first-child {
      margin-top: 0 !important;
    }
    .sdp-para-split {
      margin-bottom: 0 !important;
      text-align-last: justify !important;
    }
    .sdp-para-cont {
      text-indent: 0 !important;
    }
    .sdp-footer {
      flex-shrink: 0;
      margin-top: 8pt;
      padding-top: 4.5pt;
      border-top: 0.7pt solid ${f}99;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 8pt;
      font-size: 8.4pt;
      color: #475569;
    }
    .sdp-footer-end {
      text-align: end;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .sdp-page-num {
      font-weight: 700;
      color: ${b};
      white-space: nowrap;
    }
    .sdp-toolbar {
      position: sticky;
      top: 0;
      z-index: 50;
      background: #0f172a;
      color: #fff;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 12.5px;
      padding: 8px 16px;
      display: ${y?"none":"flex"};
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin: -16px 0 16px;
    }
    .sdp-toolbar button {
      background: #0f766e;
      color: #fff;
      border: none;
      border-radius: 6px;
      padding: 6px 14px;
      font-weight: 700;
      cursor: pointer;
    }
    @media print {
      body { background: #ffffff !important; padding: 0 !important; margin: 0 !important; }
      .sdp-toolbar, .sdp-page-tag { display: none !important; }
      #pages-host { gap: 0 !important; display: block !important; }
      .sdp-page-wrap { display: block !important; margin: 0 !important; padding: 0 !important; break-after: page; page-break-after: always; }
      .sdp-page-wrap:last-child { break-after: auto; page-break-after: auto; }
      .studio-discrete-page {
        box-shadow: none !important;
        border-radius: 0 !important;
        margin: 0 !important;
      }
    }
  </style>
</head>
<body>
  <div class="sdp-toolbar">
    <span id="sdp-status">Preparing exact print pages…</span>
    <button type="button" onclick="window.print()">Print / Save PDF</button>
  </div>
  <div id="pages-host"></div>

  <script>
    (function() {
      var CFG = ${h};
      var HEB_ONES = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
      var HEB_TENS = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
      function toHeb(n) {
        if (n === 15) return 'טו';
        if (n === 16) return 'טז';
        if (n >= 100) return String(n);
        return (HEB_TENS[Math.floor(n / 10)] || '') + (HEB_ONES[n % 10] || '') || String(n);
      }
      function esc(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      }
      function makeNode(html) {
        var d = document.createElement('div');
        d.innerHTML = html.trim();
        return d.firstElementChild;
      }
      function formatFootnotesInline(raw) {
        return esc(raw).replace(/\\[\\^?(\\d+)\\]/g, '<sup>$1</sup>');
      }
      function tokenizeText(raw) {
        return String(raw || '').trim().split(/\\s+/).filter(Boolean);
      }
      function buildParaNode(text, chalon, opts) {
        opts = opts || {};
        var p = document.createElement('p');
        if (opts.split) p.className = 'sdp-para-split';
        if (opts.cont) p.className = (p.className ? p.className + ' ' : '') + 'sdp-para-cont';
        var str = String(text || '');
        if (chalon && !opts.cont && str.indexOf(chalon) === 0) {
          p.innerHTML = '<span class="chalon-word">' + esc(chalon) + '</span>' + formatFootnotesInline(str.slice(chalon.length));
        } else {
          p.innerHTML = formatFootnotesInline(str);
        }
        return p;
      }

      var host = document.getElementById('pages-host');
      var allPages = [];
      var colCount = Math.max(1, Number(CFG.cols) || 1);

      function createPage(pageNum) {
        var wrap = document.createElement('div');
        wrap.className = 'sdp-page-wrap';
        var tag = document.createElement('div');
        tag.className = 'sdp-page-tag';
        tag.textContent = 'Page ' + pageNum;
        wrap.appendChild(tag);

        var page = document.createElement('div');
        page.className = 'studio-discrete-page';
        page.setAttribute('dir', CFG.rtl ? 'rtl' : 'ltr');
        page.setAttribute('data-page-num', String(pageNum));

        if (pageNum === 1) {
          if (CFG.mastheadHtml) {
            var mh = makeNode(CFG.mastheadHtml);
            if (mh) { mh.style.flexShrink = '0'; page.appendChild(mh); }
          }
          if (CFG.teaserStripHtml) {
            var ts = makeNode(CFG.teaserStripHtml);
            if (ts) { ts.style.flexShrink = '0'; page.appendChild(ts); }
          }
        } else {
          var rh = document.createElement('div');
          rh.className = 'sdp-running-header';
          rh.innerHTML = '<span style="font-weight:700;">' + esc(CFG.pubName) + '</span><span>' + esc(CFG.runningEnd) + '</span>';
          page.appendChild(rh);
        }

        var body = document.createElement('div');
        body.className = 'sdp-body';
        var colsEl = document.createElement('div');
        colsEl.className = 'sdp-cols';
        var colsArr = [];
        for (var ci = 0; ci < colCount; ci++) {
          var c = document.createElement('div');
          c.className = 'sdp-col';
          c.setAttribute('data-col-idx', String(ci));
          colsEl.appendChild(c);
          colsArr.push(c);
        }
        body.appendChild(colsEl);
        page.appendChild(body);

        var footer = document.createElement('div');
        footer.className = 'sdp-footer';
        var pLabel = CFG.rtl ? '— ' + toHeb(pageNum) + ' —' : '— ' + pageNum + ' —';
        footer.innerHTML =
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(CFG.pubName) + '</span>' +
          '<span class="sdp-page-num">' + pLabel + '</span>' +
          '<span class="sdp-footer-end">' + esc(CFG.dedication || '') + '</span>';
        page.appendChild(footer);

        wrap.appendChild(page);
        host.appendChild(wrap);
        var rec = { wrap: wrap, tag: tag, page: page, body: body, colsEl: colsEl, cols: colsArr, pageNum: pageNum, sourceItems: [] };
        allPages.push(rec);
        return rec;
      }

      // 100% exact single-column vertical overflow check with 6px bottom ink/descender clearance — zero sliced lines on macOS/Windows/PDF!
      function colContentH(el) {
        if (!el || !el.lastElementChild) return 0;
        var r0 = el.getBoundingClientRect();
        var r1 = el.lastElementChild.getBoundingClientRect();
        return Math.max(0, r1.bottom - r0.top);
      }

      function colOverflows(col) {
        if (col.scrollHeight > col.clientHeight + 1) return true;
        var lastEl = col.lastElementChild;
        if (lastEl) {
          var cRect = col.getBoundingClientRect();
          var lRect = lastEl.getBoundingClientRect();
          if (lRect.bottom > cRect.bottom - 8) return true;
        }
        return false;
      }

      // Flow a list of items into an existing array of fixed-height columns; returns leftover items that did not fit!
      function flowIntoColumns(itemsList, colsArr, recordOnPage) {
        var q = itemsList.slice();
        var ci = 0;
        var guard = 0;
        while (q.length > 0 && ci < colsArr.length && guard < 3000) {
          guard++;
          var col = colsArr[ci];
          var item = q.shift();

          // Orphan-heading protection: keep section heading with at least ~14 words of the next block
          if (item.kind === 'heading' && q.length > 0) {
            var hNode = makeNode(item.html);
            var peek = q[0];
            var testNode = peek.kind === 'paragraph'
              ? buildParaNode(tokenizeText(peek.text).slice(0, 16).join(' '), peek.chalonWord, { cont: peek.isCont })
              : makeNode(peek.html);
            if (hNode) col.appendChild(hNode);
            if (testNode) col.appendChild(testNode);
            var bad = colOverflows(col);
            if (testNode && testNode.parentNode === col) col.removeChild(testNode);
            if (!bad) {
              if (recordOnPage) recordOnPage.sourceItems.push(item);
              continue;
            }
            if (col.children.length > 1) {
              if (hNode && hNode.parentNode === col) col.removeChild(hNode);
              q.unshift(item);
              ci++;
              continue;
            }
            if (recordOnPage) recordOnPage.sourceItems.push(item);
            continue;
          }

          if (item.kind === 'paragraph') {
            var pNode = buildParaNode(item.text || '', item.chalonWord, { cont: item.isCont });
            col.appendChild(pNode);
            if (!colOverflows(col)) {
              if (recordOnPage) recordOnPage.sourceItems.push(item);
              continue;
            }
            col.removeChild(pNode);
            var words = tokenizeText(item.text || '');
            if (words.length <= 1) {
              if (col.children.length === 0) {
                col.appendChild(pNode);
                if (recordOnPage) recordOnPage.sourceItems.push(item);
              } else {
                q.unshift(item);
                ci++;
              }
              continue;
            }
            var lo = 1, hi = words.length - 1, best = 0;
            while (lo <= hi) {
              var mid = (lo + hi) >> 1;
              var trial = buildParaNode(words.slice(0, mid).join(' '), item.chalonWord, { split: true, cont: item.isCont });
              col.appendChild(trial);
              var ov = colOverflows(col);
              col.removeChild(trial);
              if (!ov) { best = mid; lo = mid + 1; } else { hi = mid - 1; }
            }
            if (best >= 3) {
              var headText = words.slice(0, best).join(' ');
              var tailText = words.slice(best).join(' ');
              col.appendChild(buildParaNode(headText, item.chalonWord, { split: true, cont: item.isCont }));
              if (recordOnPage) recordOnPage.sourceItems.push({ kind: 'paragraph', text: headText, chalonWord: item.chalonWord, isCont: item.isCont, html: '' });
              q.unshift({ kind: 'paragraph', text: tailText, chalonWord: '', isCont: true, html: '' });
              ci++;
            } else if (col.children.length === 0) {
              // Single line or tall word on empty column: take at least 1 word so we never infinite-loop or drop words
              var take = Math.max(1, best || 1);
              var hTxt = words.slice(0, take).join(' ');
              col.appendChild(buildParaNode(hTxt, item.chalonWord, { split: take < words.length, cont: item.isCont }));
              if (recordOnPage) recordOnPage.sourceItems.push({ kind: 'paragraph', text: hTxt, chalonWord: item.chalonWord, isCont: item.isCont, html: '' });
              if (take < words.length) {
                q.unshift({ kind: 'paragraph', text: words.slice(take).join(' '), chalonWord: '', isCont: true, html: '' });
              }
              ci++;
            } else {
              // Not enough room for even 3 words cleanly — move paragraph to top of next column
              q.unshift(item);
              ci++;
            }
            continue;
          }

          // Story / Lesson / Summary Box or other HTML block (splits cleanly if tall so zero blank voids!)
          var node = makeNode(item.html);
          if (!node) continue;
          node.style.columnSpan = 'none';
          node.style.webkitColumnSpan = 'none';
          col.appendChild(node);
          if (!colOverflows(col)) {
            if (recordOnPage) recordOnPage.sourceItems.push(item);
            continue;
          }
          col.removeChild(node);

          // Split tall Story / Lesson / Summary box smoothly across columns using REAL remaining height (ZERO blank voids!)
          var usedPx = colContentH(col);
          var remSpacePx = col.clientHeight - usedPx;
          var bodyDiv = node.querySelector ? (node.querySelector('.callout-body') || node.querySelector('div:last-child')) : null;
          var boxWords = bodyDiv ? tokenizeText(bodyDiv.textContent || '') : [];
          if (bodyDiv && boxWords.length >= 14 && (remSpacePx >= 75 || col.children.length === 0)) {
            var blo = 4, bhi = boxWords.length - 4, bBest = 0;
            while (blo <= bhi) {
              var bmid = (blo + bhi) >> 1;
              var bTrial = node.cloneNode(true);
              var bTrialBody = bTrial.querySelector('.callout-body') || bTrial.querySelector('div:last-child');
              if (bTrialBody) bTrialBody.innerHTML = formatFootnotesInline(boxWords.slice(0, bmid).join(' '));
              col.appendChild(bTrial);
              var bov = colOverflows(col);
              col.removeChild(bTrial);
              if (!bov) { bBest = bmid; blo = bmid + 1; } else { bhi = bmid - 1; }
            }
            if (bBest >= 4 && boxWords.length - bBest >= 4) {
              var headBox = node.cloneNode(true);
              headBox.style.borderBottom = 'none';
              headBox.style.borderBottomLeftRadius = '0';
              headBox.style.borderBottomRightRadius = '0';
              headBox.style.marginBottom = '0';
              headBox.style.paddingBottom = '3pt';
              var hbBody = headBox.querySelector('.callout-body') || headBox.querySelector('div:last-child');
              if (hbBody) {
                hbBody.style.textAlignLast = 'justify';
                hbBody.innerHTML = formatFootnotesInline(boxWords.slice(0, bBest).join(' '));
              }
              col.appendChild(headBox);
              if (recordOnPage) recordOnPage.sourceItems.push({ kind: item.kind, html: headBox.outerHTML });

              var tailBox = node.cloneNode(true);
              tailBox.style.borderTop = 'none';
              tailBox.style.borderTopLeftRadius = '0';
              tailBox.style.borderTopRightRadius = '0';
              tailBox.style.marginTop = '0';
              tailBox.style.paddingTop = '3pt';
              var dupTitle = tailBox.querySelector('.callout-title');
              if (dupTitle && dupTitle.parentNode === tailBox) tailBox.removeChild(dupTitle);
              var tbBody = tailBox.querySelector('.callout-body') || tailBox.querySelector('div:last-child') || tailBox;
              tbBody.style.textAlignLast = '';
              tbBody.innerHTML = formatFootnotesInline(boxWords.slice(bBest).join(' '));
              q.unshift({ kind: item.kind, html: tailBox.outerHTML });
              ci++;
              continue;
            }
          }

          if (col.children.length > 0) {
            q.unshift(item);
            ci++;
            continue;
          }
          col.appendChild(node);
          if (recordOnPage) recordOnPage.sourceItems.push(item);
          ci++;
        }
        return q;
      }

      function balanceLastPage(lastPage) {
        if (!lastPage || colCount <= 1 || !lastPage.sourceItems || lastPage.sourceItems.length === 0) return;
        var fullH = lastPage.body.clientHeight;
        if (!fullH || fullH < 120) return;
        // Check if last column is under-filled compared to col 0 (< 55% height -> rebalance cleanly!)
        function colContentH(el) {
          if (!el || !el.lastElementChild) return 0;
          var r0 = el.getBoundingClientRect();
          var r1 = el.lastElementChild.getBoundingClientRect();
          return Math.max(0, r1.bottom - r0.top);
        }
        var c0H = colContentH(lastPage.cols[0]);
        var cLastH = colContentH(lastPage.cols[colCount - 1]);
        if (c0H < 80 || cLastH >= c0H * 0.65) return;

        var itemsCopy = lastPage.sourceItems.slice();
        var lo = 90, hi = fullH, bestH = fullH;
        for (var step = 0; step < 11; step++) {
          var mid = Math.floor((lo + hi) / 2);
          lastPage.colsEl.classList.add('balanced');
          lastPage.colsEl.style.height = mid + 'px';
          for (var j = 0; j < colCount; j++) lastPage.cols[j].innerHTML = '';
          var rem = flowIntoColumns(itemsCopy, lastPage.cols, null);
          if (rem.length === 0) {
            bestH = mid;
            hi = mid - 1;
          } else {
            lo = mid + 1;
          }
        }
        lastPage.colsEl.classList.add('balanced');
        lastPage.colsEl.style.height = Math.min(fullH, bestH + 18) + 'px';
        for (var k = 0; k < colCount; k++) lastPage.cols[k].innerHTML = '';
        var remAfterBal = flowIntoColumns(itemsCopy, lastPage.cols, null);
        if (remAfterBal.length > 0) {
          // Safety fallback: restore full height so 0 words can ever be dropped!
          lastPage.colsEl.classList.remove('balanced');
          lastPage.colsEl.style.height = '';
          for (var k2 = 0; k2 < colCount; k2++) lastPage.cols[k2].innerHTML = '';
          flowIntoColumns(itemsCopy, lastPage.cols, null);
        }
      }

      function runPaginate() {
        host.innerHTML = '';
        allPages = [];
        var queue = CFG.flowItems.slice();
        var pageNum = 1;
        var safety = 0;

        while (queue.length > 0 && safety < 60) {
          safety++;
          var cur = createPage(pageNum++);
          queue = flowIntoColumns(queue, cur.cols, cur);
        }
        if (allPages.length === 0) createPage(1);

        // Balance final page columns so there is never a giant blank side column!
        if (allPages.length > 0 && colCount > 1) {
          balanceLastPage(allPages[allPages.length - 1]);
        }

        if (CFG.footnotesHtml) {
          var fnNode = makeNode(CFG.footnotesHtml);
          if (fnNode) {
            fnNode.style.flexShrink = '0';
            var lp = allPages[allPages.length - 1];
            lp.body.appendChild(fnNode);
            var anyColClipped = false;
            for (var fci = 0; fci < lp.cols.length; fci++) {
              if (colOverflows(lp.cols[fci])) anyColClipped = true;
            }
            if (anyColClipped || lp.body.scrollHeight > lp.body.clientHeight + 1) {
              lp.body.removeChild(fnNode);
              var fnPage = createPage(lp.pageNum + 1);
              fnPage.colsEl.style.display = 'none';
              fnNode.style.marginTop = '0';
              fnPage.body.appendChild(fnNode);
            }
          }
        }

        var total = allPages.length;
        for (var i = 0; i < total; i++) {
          allPages[i].tag.textContent = 'Page ' + (i + 1) + ' of ' + total + ' · ' + CFG.paperLabel;
        }
        var st = document.getElementById('sdp-status');
        if (st) st.textContent = total + ' Page' + (total === 1 ? '' : 's') + ' · ' + CFG.paperLabel + ' · Ready to Print';

        // Mathematical verification telemetry (zero-clipping & zero-lost-words check!)
        var maxOv = 0;
        var renderedParaWords = 0;
        for (var pi = 0; pi < allPages.length; pi++) {
          for (var cj = 0; cj < allPages[pi].cols.length; cj++) {
            var colEl = allPages[pi].cols[cj];
            var ovPx = colEl.scrollHeight - colEl.clientHeight;
            if (ovPx > maxOv) maxOv = ovPx;
            var ps = colEl.querySelectorAll('p');
            for (var pk = 0; pk < ps.length; pk++) {
              renderedParaWords += tokenizeText(ps[pk].textContent || '').length;
            }
          }
        }
        var inputParaWords = 0;
        for (var fi = 0; fi < CFG.flowItems.length; fi++) {
          if (CFG.flowItems[fi].kind === 'paragraph') {
            inputParaWords += tokenizeText(CFG.flowItems[fi].text || '').length;
          }
        }
        window.__STUDIO_PAGES__ = {
          pageCount: total,
          inputParaWords: inputParaWords,
          renderedParaWords: renderedParaWords,
          maxColOverflowPx: maxOv,
        };

        if (CFG.previewMode) {
          try {
            window.parent.postMessage({
              type: 'studio-preview-metrics',
              pageCount: total,
              docHeight: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) + 20,
              paperLabel: CFG.paperLabel,
            }, '*');
          } catch (e) {}
        } else if (CFG.autoPrint) {
          setTimeout(function() { window.print(); }, 220);
        }
      }

      var paginateTimer = null;
      function schedulePaginate() {
        if (paginateTimer) clearTimeout(paginateTimer);
        paginateTimer = setTimeout(runPaginate, 60);
      }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function() {
          runPaginate();
          // Second pass after 180ms in case a remote Hebrew font swap adjusts glyph metrics
          setTimeout(runPaginate, 180);
        }).catch(runPaginate);
        try {
          document.fonts.addEventListener('loadingdone', schedulePaginate);
        } catch (e) {}
      } else {
        setTimeout(runPaginate, 120);
      }
    })();
  <\/script>
</body>
</html>`}function wt(o){const{doc:e,header:n,language:r,layoutId:c,fontId:p,rashiCommentary:a,accentMode:l,printPaperMode:x,origin:B,autoPrint:P=!0,previewMode:k=!1,customFonts:w=[]}=o,b=Z(r),f=n.customLayoutConfig||null,C=Bt(w),F=Y(p),N=n.customBodyFontId?w.find(z=>`custom:${z.id}`===n.customBodyFontId||z.id===n.customBodyFontId):void 0,g=b?F.bodyFamily:`'Bona Nova Local', Georgia, 'Cambria', 'Times New Roman', ${F.bodyFamily}`,s=N?`'${N.font_family}', ${g}`:g,j=n.customHeaderFontId?w.find(z=>`custom:${z.id}`===n.customHeaderFontId||z.id===n.customHeaderFontId):void 0,m=j?`'${j.font_family}', ${s}`:n.headerFontId&&n.headerFontId!=="same"?jt(p,n.headerFontId):s,y=n.headerStyleId||"match",v=y!=="match"&&y!=="custom_banner"?y:f&&f.headerStyleId!=="custom_banner"?f.headerStyleId:c,W=y==="custom_banner"?n.customHeaderBannerUrl||(f==null?void 0:f.customBannerDataUrl)||null:y==="match"&&(f==null?void 0:f.headerStyleId)==="custom_banner"&&f.customBannerDataUrl?f.customBannerDataUrl:null,E=n.densityMode||(f==null?void 0:f.densityMode)||"standard",$=ht(c),u=gt(v==="satmar_2col"||v==="krasna_1col"||v==="otzar_halachos"||v==="daehu_3col"||v==="laasos_1sheet"?v:c,l),d=f&&!u.isMono?{primaryColor:f.primaryColor,secondaryColor:f.secondaryColor,tintBg:f.tintBg}:null,h=(d==null?void 0:d.primaryColor)||u.primaryColor,H=(d==null?void 0:d.secondaryColor)||u.secondaryColor,S=(d==null?void 0:d.tintBg)||u.tintBg,L=n.publicationName||"",G=!(!b&&/[\u0590-\u05FF]/.test(L)&&!/[A-Za-z]/.test(L))&&L?L:yt(c,b),V=n.speaker!==void 0?n.speaker:e.speaker,M=[n.occasion!==void 0?n.occasion:e.occasion,V].filter(Boolean).join(" · ")||e.title,O=b&&a?"rashi-text":"",K=v!=="daehu_3col"&&e.teaserQuestions&&e.teaserQuestions.length>0?`<div style="background:${S};border-top:0.8pt solid ${H};border-bottom:0.8pt solid ${H};padding:4.5pt 8pt;margin-bottom:8pt;font-size:8.6pt;font-weight:700;color:${h};display:flex;flex-wrap:wrap;gap:3pt 11pt;">
        ${e.teaserQuestions.map(z=>`<span>◆ ${i(z)}</span>`).join("")}
      </div>`:"";if(x==="letter_booklet_2up"){const z=bt({doc:e,header:n,layoutId:v,fontDisplayFamily:m,accentMode:l,rtl:b,compact:!0,customPalette:d,customBannerDataUrl:W}),A=[];for(const _ of e.sections){A.push({kind:"heading",html:rt(_,c,h,H)});for(const q of vt(_,b,h,S))A.push({kind:"callout",html:q});_.paragraphs.forEach((q,et)=>{const ot=q.trim();if(!ot)return;const ut=et===0&&_.chalonWord&&ot.startsWith(_.chalonWord)?_.chalonWord:void 0;A.push({kind:"paragraph",html:lt(ot,ut),text:ot,chalonWord:ut})});const pt=st(_,{rtl:b,language:r,noteClass:O,primaryColor:h,secondaryColor:H,tintBg:S});for(const q of pt)A.push({kind:"callout",html:q})}if(e.footnotes&&e.footnotes.length>0||e.sources&&e.sources.length>0){A.push({kind:"footnotes_title",html:`<div class="studio-footnotes-title" style="color:${h};">— ${b?"עיטורי השיעור · הערות ומראה מקומות":"Footnotes & Sources"} —</div>`});for(const _ of e.footnotes||[])A.push({kind:"footnote_item",html:`<div class="studio-footnote-item ${O}"><strong style="color:${h};">${i(_.num)}. </strong>${i(_.text)}</div>`});e.sources&&e.sources.length>0&&A.push({kind:"sources_bar",html:`<div class="studio-footnote-item ${O}" style="margin-top:4pt;padding-top:3pt;border-top:0.5pt solid #d4d4d8;text-align:center;color:#444;"><strong>${b?"מראה מקומות: ":"Sources: "}</strong>${i(e.sources.join(" · "))}</div>`})}return kt({title:e.title,pubName:G,runningEnd:M,dedication:n.dedication||"",rtl:b,fontBodyFamily:`${s};--studio-header-font:${m}`,primaryColor:h,secondaryColor:H,mastheadHtml:z,teaserStripHtml:K,colsPerHalfPage:c==="krasna_1col"?1:2,flowItems:A,origin:B,autoPrint:P,previewMode:k,customFontsCss:C})}const R=x==="half_letter",I=(f==null?void 0:f.columns)||$.columns,tt=R&&I===3?2:I,dt=bt({doc:e,header:n,layoutId:v,fontDisplayFamily:m,accentMode:l,rtl:b,compact:R,customPalette:d,customBannerDataUrl:W}),Q=[];for(const z of e.sections){Q.push({kind:"heading",html:rt(z,c,h,H,f==null?void 0:f.sectionHeadingStyle)});for(const _ of vt(z,b,h,S))Q.push({kind:"callout",html:_});z.paragraphs.forEach((_,pt)=>{const q=_.trim();if(!q)return;const et=pt===0&&z.chalonWord&&q.startsWith(z.chalonWord)?z.chalonWord:void 0;Q.push({kind:"paragraph",html:lt(q,et),text:q,chalonWord:et})});const A=st(z,{rtl:b,language:r,noteClass:O,primaryColor:h,secondaryColor:H,tintBg:S,allowFullWidthLongStory:tt>=2,boxStyle:f==null?void 0:f.boxStyle});for(const _ of A)Q.push({kind:_.includes("story-feature-span")?"story_feature":"callout",html:_})}const ct=e.footnotes&&e.footnotes.length>0||e.sources&&e.sources.length>0?`<div class="studio-footnotes-zone" style="border-top:1.8pt double ${h};">
          <div class="studio-footnotes-title" style="color:${h};">— ${b?"עיטורי השיעור · הערות ומראה מקומות":"Footnotes & Sources"} —</div>
          ${e.footnotes&&e.footnotes.length>0?`<div class="${O}" style="column-count:${c==="krasna_1col"?1:2};column-gap:14pt;column-fill:balance;font-size:${R?"8.2pt":"9pt"};line-height:1.38;color:#262626;">
                  ${e.footnotes.map(z=>`<div class="studio-footnote-item"><strong style="color:${h};">${i(z.num)}. </strong>${i(z.text)}</div>`).join("")}
                </div>`:""}
          ${e.sources&&e.sources.length>0?`<div class="${O}" style="margin-top:4pt;font-size:${R?"8pt":"8.6pt"};color:#444;text-align:center;border-top:0.5pt solid #d4d4d8;padding-top:3.5pt;">
                  <strong>${b?"מראה מקומות: ":"Sources: "}</strong>${i(e.sources.join(" · "))}
                </div>`:""}
        </div>`:"";return zt({title:e.title,pubName:G,runningEnd:M,dedication:n.dedication||"",rtl:b,paperMode:R?"half_letter":"letter_full",densityMode:E,cols:tt,columnRule:(f==null?void 0:f.columnRule)||"thin",customFontsCss:C,fontBodyFamily:s,headerFontFamily:m,primaryColor:h,secondaryColor:H,tintBg:S,mastheadHtml:dt,teaserStripHtml:K,flowItems:Q,footnotesHtml:ct,origin:B,autoPrint:P,previewMode:k})}function Ft(o){var T;const{bookletTitle:e,bookletSubtitle:n,occasion:r,dedication:c,includeCoverToc:p,layoutMode:a,unifiedLayoutId:l,unifiedFontId:x,unifiedAccentMode:B,unifiedRashiCommentary:P,pieces:k,printPaperMode:w,origin:b,autoPrint:f=!0}=o,C=k.some(u=>Z(u.language)),F=a==="unified"?l:((T=k[0])==null?void 0:T.layoutId)||l,N=Y(x),{primaryColor:g,secondaryColor:s,tintBg:j}=gt(F,B),m=p?`<div style="border:1.8pt solid ${g};padding:3pt;margin-bottom:10pt;">
        <div style="border:0.8pt solid #94a3b8;padding:11pt 13pt;background:#fafafa;text-align:center;">
          ${C?'<div style="font-size:8.5pt;font-weight:700;color:#444;margin-bottom:3pt;">בס״ד</div>':""}
          <div style="font-family:${N.displayFamily};font-size:20pt;font-weight:700;color:${g};line-height:1.15;">${i(e)}</div>
          ${n||r?`<div style="font-size:9.5pt;color:#475569;margin-top:3pt;">${i([n,r].filter(Boolean).join(" · "))}</div>`:""}
          <div style="margin-top:9pt;padding-top:7pt;border-top:1.5pt double ${g};text-align:${C?"right":"left"};">
            <div style="font-size:9.5pt;font-weight:700;color:${g};margin-bottom:5pt;text-align:center;">${C?"תוכן הקונטרס":"Table of Contents"}</div>
            ${k.map((u,d)=>{var L;const h=d>0?(L=k[d-1])==null?void 0:L.sectionGroup:void 0;return`${!!(u.sectionGroup&&u.sectionGroup!==h)?`<div style="font-size:9.2pt;font-weight:800;color:${g};margin-top:${d===0?"2pt":"7pt"};margin-bottom:2pt;padding-bottom:1.5pt;border-bottom:1pt solid ${g};">${i(u.sectionGroup)}</div>`:""}<div style="display:flex;justify-content:space-between;align-items:baseline;gap:6pt;font-size:9pt;border-bottom:0.6pt dotted #cbd5e1;padding:2pt 0;">
                    <span><strong>${C?`${it(d+1)}׳.`:`${d+1}.`}</strong> ${i(u.doc.title||u.title)}${u.doc.speaker?` — ${i(u.doc.speaker)}`:""}</span>
                    <span style="font-size:8.2pt;color:#64748b;white-space:nowrap;">${i(u.sectionGroup||(C?`חלק ${it(d+1)}`:`Part ${d+1}`))}</span>
                  </div>`}).join("")}
          </div>
        </div>
      </div>`:`<div style="text-align:center;border-bottom:2pt double ${g};padding-bottom:6pt;margin-bottom:9pt;">
        ${C?'<div style="font-size:8pt;font-weight:700;color:#444;">בס״ד</div>':""}
        <div style="font-family:${N.displayFamily};font-size:19pt;font-weight:700;color:${g};">${i(e)}</div>
        ${r?`<div style="font-size:9pt;color:#475569;margin-top:2pt;">${i(r)}</div>`:""}
      </div>`;if(w==="letter_booklet_2up"){const u=[];return k.forEach((d,h)=>{var X;const H=a==="unified"?l:d.layoutId,S=Z(d.language),L=a==="unified"?P:d.rashiCommentary,D=S&&L?"rashi-text":"",G=Y(a==="unified"?x:d.fontId),V=h>0?(X=k[h-1])==null?void 0:X.sectionGroup:void 0;d.sectionGroup&&d.sectionGroup!==V&&u.push({kind:"piece_divider",html:`<div style="border-top:2pt double ${g};border-bottom:1.2pt solid ${g};background:${j};padding:5pt 8pt;margin:6pt 0 4pt;text-align:center;">
            <div style="font-family:${G.displayFamily};font-size:13pt;font-weight:800;color:${g};">${i(d.sectionGroup)}</div>
          </div>`}),u.push({kind:"piece_divider",html:`<div class="booklet-piece-divider">
          <div style="font-size:7.8pt;font-weight:700;color:#64748b;">${S?`חלק ${it(h+1)}׳ · ${i(d.label)}`:`Section ${h+1} · ${i(d.label)}`}</div>
          <div style="font-family:${G.displayFamily};font-size:12.5pt;font-weight:700;color:${g};margin-top:1.5pt;">${i(d.doc.title||d.title)}</div>
          ${d.doc.speaker||d.doc.occasion?`<div style="font-size:8pt;color:#475569;margin-top:1pt;">${i([d.doc.speaker,d.doc.occasion].filter(Boolean).join(" · "))}</div>`:""}
        </div>`});for(const M of d.doc.sections){u.push({kind:"heading",html:rt(M,H,g,s)}),M.paragraphs.forEach((J,K)=>{const R=J.trim();if(!R)return;const I=K===0&&M.chalonWord&&R.startsWith(M.chalonWord)?M.chalonWord:void 0;u.push({kind:"paragraph",html:lt(R,I),text:R,chalonWord:I})});const O=st(M,{rtl:S,language:d.language,noteClass:D,primaryColor:g,secondaryColor:s,tintBg:j});for(const J of O)u.push({kind:"callout",html:J})}if(d.doc.footnotes&&d.doc.footnotes.length>0){u.push({kind:"footnotes_title",html:`<div class="studio-footnotes-title" style="color:${g};">— ${S?"הערות ומראה מקומות":"Footnotes & Sources"} —</div>`});for(const M of d.doc.footnotes)u.push({kind:"footnote_item",html:`<div class="studio-footnote-item ${D}"><strong style="color:${g};">${i(M.num)}. </strong>${i(M.text)}</div>`})}}),kt({title:e,pubName:e,runningEnd:r||n||"",dedication:c||"",rtl:C,fontBodyFamily:N.bodyFamily,primaryColor:g,secondaryColor:s,mastheadHtml:m,teaserStripHtml:"",colsPerHalfPage:F==="krasna_1col"?1:2,flowItems:u,origin:b,autoPrint:f})}const y=w==="half_letter",v=mt(b),W=Pt({paperMode:y?"half_letter":"letter_full",rtl:C,pubName:e,runningRightText:r||n||"",dedication:c||"",fontBodyFamily:N.bodyFamily,primaryColor:g,secondaryColor:s}),E=$t(y),$=k.map((u,d)=>{var R;const h=a==="unified"?l:u.layoutId,H=ht(h),S=Y(a==="unified"?x:u.fontId),L=Z(u.language),D=a==="unified"?P:u.rashiCommentary,G=L&&D?"rashi-text":"",V=y&&H.columns===3?2:H.columns,X=V===3?"cols-3":V===2?"cols-2":"cols-1",M=u.doc.sections.map(I=>{const tt=rt(I,h,g,s),dt=I.paragraphs.map((ct,z)=>lt(ct,z===0?I.chalonWord:void 0)).filter(Boolean).join(""),Q=st(I,{rtl:L,language:u.language,noteClass:G,primaryColor:g,secondaryColor:s,tintBg:j}).join("");return`<div class="studio-flow-section">${tt}${dt}${Q}</div>`}).join(""),O=u.doc.footnotes&&u.doc.footnotes.length>0?`<div class="studio-footnotes-zone ${G}" style="border-top:1.4pt double ${g};column-count:${h==="krasna_1col"?1:2};column-gap:14pt;column-fill:balance;font-size:${y?"8.4pt":"9pt"};line-height:1.4;color:#262626;">
              ${u.doc.footnotes.map(I=>`<div class="studio-footnote-item"><strong style="color:${g};">${i(I.num)}. </strong>${i(I.text)}</div>`).join("")}
            </div>`:"",J=d>0?(R=k[d-1])==null?void 0:R.sectionGroup:void 0,K=u.sectionGroup&&u.sectionGroup!==J?`<div style="border-top:2.2pt double ${g};border-bottom:1.2pt solid ${g};background:${j};padding:7pt 12pt;margin:${d===0?"0":"14pt"} 0 8pt;text-align:center;break-after:avoid;">
            <div style="font-family:${S.displayFamily};font-size:16pt;font-weight:800;color:${g};">${i(u.sectionGroup)}</div>
          </div>`:"";return`<div dir="${L?"rtl":"ltr"}" style="font-family:${S.bodyFamily};margin-top:${d===0?"0":"10pt"};">
        ${K}
        <div class="booklet-piece-divider">
          <div style="font-size:8.5pt;font-weight:700;color:#64748b;">${L?`חלק ${it(d+1)}׳ · ${i(u.label)}`:`Section ${d+1} · ${i(u.label)}`}</div>
          <div style="font-family:${S.displayFamily};font-size:15pt;font-weight:700;color:${g};margin-top:1.5pt;">${i(u.doc.title||u.title)}</div>
          ${u.doc.speaker||u.doc.occasion?`<div style="font-size:9pt;color:#475569;margin-top:1.5pt;">${i([u.doc.speaker,u.doc.occasion].filter(Boolean).join(" · "))}</div>`:""}
        </div>
        <div class="${X}">${M}</div>
        ${O}
      </div>`}).join("");return`<!doctype html>
<html dir="${C?"rtl":"ltr"}">
<head>
  <meta charset="utf-8" />
  <title>${i(e)}</title>
  <style>
    ${v}
    ${W}
    ${E}
  </style>
</head>
<body>
  <div class="print-sheet" dir="${C?"rtl":"ltr"}" style="font-family:${N.bodyFamily};">
    ${m}
    ${$}
  </div>
  ${f?`<script>
    (function() {
      function go() { setTimeout(function() { window.print(); }, 180); }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(go).catch(go);
      } else {
        go();
      }
    })();
  <\/script>`:""}
</body>
</html>`}function Ct(o){var n,r,c;const e=window.open("","_blank","width=1050,height=920");if(!e){const p=document.createElement("iframe");p.style.position="fixed",p.style.right="0",p.style.bottom="0",p.style.width="0",p.style.height="0",p.style.border="0",document.body.appendChild(p),(n=p.contentDocument)==null||n.open(),(r=p.contentDocument)==null||r.write(o),(c=p.contentDocument)==null||c.close(),setTimeout(()=>{try{document.body.removeChild(p)}catch{}},15e3);return}e.document.open(),e.document.write(o),e.document.close()}const St=({layoutId:o,active:e,headerStyleOverride:n})=>{const r=n&&n!=="match"?n:o,c=r==="dark_sefer_banner"?t.jsxs(t.Fragment,{children:[t.jsx("rect",{x:"10",y:"8",width:"100",height:"24",rx:"3",fill:"#1e293b"}),t.jsx("rect",{x:"10",y:"30",width:"100",height:"2.2",fill:"#c49b5a"}),t.jsx("rect",{x:"30",y:"14",width:"60",height:"4.5",rx:"1",fill:"#fff"}),t.jsx("rect",{x:"40",y:"21",width:"40",height:"2.6",rx:"1",fill:"#cbd5e1"})]}):r==="royal_double_frame"?t.jsxs(t.Fragment,{children:[t.jsx("rect",{x:"10",y:"8",width:"100",height:"24",rx:"1",fill:"#fffdf9",stroke:"#7c5a2b",strokeWidth:"1.6"}),t.jsx("rect",{x:"13",y:"11",width:"94",height:"18",rx:"1",fill:"#faf6ee",stroke:"#7c5a2b",strokeWidth:"0.6"}),t.jsx("rect",{x:"30",y:"16",width:"60",height:"4.5",rx:"1",fill:"#111"}),t.jsx("rect",{x:"40",y:"23",width:"40",height:"2.5",rx:"1",fill:"#7c5a2b"})]}):r==="minimal_beis_medrash"?t.jsxs(t.Fragment,{children:[t.jsx("line",{x1:"10",y1:"10",x2:"110",y2:"10",stroke:"#111",strokeWidth:"1.6"}),t.jsx("rect",{x:"30",y:"16",width:"60",height:"5",rx:"1",fill:"#111"}),t.jsx("rect",{x:"42",y:"24",width:"36",height:"2.5",rx:"1",fill:"#64748b"}),t.jsx("line",{x1:"10",y1:"31",x2:"110",y2:"31",stroke:"#64748b",strokeWidth:"0.7"})]}):r==="daehu_3col"?t.jsxs(t.Fragment,{children:[t.jsx("rect",{x:"10",y:"8",width:"100",height:"24",rx:"3",fill:"#2b545e"}),t.jsx("rect",{x:"32",y:"14",width:"56",height:"5",rx:"1",fill:"#fff"}),t.jsx("rect",{x:"42",y:"22",width:"36",height:"2.5",rx:"1",fill:"#cbd5e1"})]}):r==="laasos_1sheet"?t.jsxs(t.Fragment,{children:[t.jsx("rect",{x:"10",y:"8",width:"100",height:"24",rx:"5",fill:"#6b4a33"}),t.jsx("rect",{x:"10",y:"29",width:"100",height:"3",fill:"#c89d5c"}),t.jsx("rect",{x:"30",y:"14",width:"60",height:"5",rx:"1",fill:"#fff"}),t.jsx("rect",{x:"42",y:"22",width:"36",height:"2.5",rx:"1",fill:"#f3dcb2"})]}):r==="custom_banner"?t.jsxs(t.Fragment,{children:[t.jsx("rect",{x:"10",y:"8",width:"100",height:"24",rx:"3",fill:"#e0f2fe",stroke:"#0284c7",strokeWidth:"1",strokeDasharray:"3 2"}),t.jsx("rect",{x:"30",y:"16",width:"60",height:"4.5",rx:"1",fill:"#0369a1"}),t.jsx("rect",{x:"42",y:"23",width:"36",height:"2.5",rx:"1",fill:"#0284c7"})]}):null,p=o==="daehu_3col"?"#2b545e":o==="laasos_1sheet"?"#6b4a33":"#334155";return o==="satmar_2col"?t.jsxs("svg",{viewBox:"0 0 120 156",style:{width:"100%",height:96,display:"block",background:"#fff",borderRadius:7,border:e?"1px solid var(--accent-deep)":"1px solid #e2e8f0"},children:[c||t.jsxs(t.Fragment,{children:[t.jsx("rect",{x:"10",y:"9",width:"100",height:"24",rx:"2",fill:"#ebebeb",stroke:"#666",strokeWidth:"0.9"}),t.jsx("rect",{x:"28",y:"15",width:"64",height:"5",rx:"1",fill:"#111"}),t.jsx("rect",{x:"38",y:"23",width:"44",height:"3",rx:"1",fill:"#666"})]}),t.jsx("line",{x1:"60",y1:"40",x2:"60",y2:"140",stroke:"#ddd",strokeWidth:"0.8"}),t.jsx("rect",{x:"65",y:"42",width:"44",height:"7",fill:"#ebebeb",stroke:"#777",strokeWidth:"0.6"}),t.jsx("rect",{x:"11",y:"42",width:"44",height:"7",fill:"#ebebeb",stroke:"#777",strokeWidth:"0.6"}),[54,61,68,75,82,96,103,110,117,124,131].map(a=>t.jsxs(U.Fragment,{children:[t.jsx("rect",{x:"65",y:a,width:a===54?32:44,height:"3.2",fill:"#334155",opacity:"0.72"}),a===54&&t.jsx("rect",{x:"99",y:a-1,width:"10",height:"5",fill:"#111"}),t.jsx("rect",{x:"11",y:a,width:"44",height:"3.2",fill:"#334155",opacity:"0.72"})]},a)),t.jsx("circle",{cx:"60",cy:"147",r:"5",fill:"#ebebeb",stroke:"#888",strokeWidth:"0.7"})]}):o==="krasna_1col"?t.jsxs("svg",{viewBox:"0 0 120 156",style:{width:"100%",height:96,display:"block",background:"#fff",borderRadius:7,border:e?"1px solid var(--accent-deep)":"1px solid #e2e8f0"},children:[t.jsx("line",{x1:"12",y1:"12",x2:"108",y2:"12",stroke:"#555",strokeWidth:"0.9"}),t.jsx("line",{x1:"12",y1:"14.5",x2:"108",y2:"14.5",stroke:"#999",strokeWidth:"0.5"}),t.jsx("rect",{x:"30",y:"20",width:"60",height:"12",rx:"6",fill:"#efefef",stroke:"#777",strokeWidth:"0.8"}),t.jsx("rect",{x:"14",y:"36",width:"92",height:"8",rx:"1",fill:"#e5e7eb"}),t.jsx("rect",{x:"34",y:"51",width:"52",height:"4.5",rx:"1",fill:"#111"}),[61,68,75,82,89,102,109,116,123,130].map(a=>t.jsx("rect",{x:"16",y:a,width:a===89?62:88,height:"3.4",fill:"#334155",opacity:"0.75"},a)),t.jsx("rect",{x:"24",y:"138",width:"72",height:"9",rx:"2",fill:"#f3f4f6",stroke:"#cbd5e1",strokeWidth:"0.7"})]}):o==="otzar_halachos"?t.jsxs("svg",{viewBox:"0 0 120 156",style:{width:"100%",height:96,display:"block",background:"#fff",borderRadius:7,border:e?"1px solid var(--accent-deep)":"1px solid #e2e8f0"},children:[c||t.jsxs(t.Fragment,{children:[t.jsx("rect",{x:"10",y:"9",width:"100",height:"20",fill:"#fff",stroke:"#222",strokeWidth:"1.2"}),t.jsx("rect",{x:"13",y:"12",width:"94",height:"14",fill:"#f4f4f5",stroke:"#777",strokeWidth:"0.6"}),t.jsx("rect",{x:"32",y:"17",width:"56",height:"4.5",fill:"#111"})]}),t.jsx("line",{x1:"60",y1:"35",x2:"60",y2:"96",stroke:"#ddd",strokeWidth:"0.8"}),[38,45,52,59,66,73,80,87].map(a=>t.jsxs(U.Fragment,{children:[t.jsx("rect",{x:"65",y:a,width:"43",height:"3.3",fill:"#222",opacity:"0.78"}),t.jsx("rect",{x:"12",y:a,width:"43",height:"3.3",fill:"#222",opacity:"0.78"})]},a)),t.jsx("line",{x1:"12",y1:"101",x2:"108",y2:"101",stroke:"#333",strokeWidth:"1"}),t.jsx("rect",{x:"44",y:"98.5",width:"32",height:"5",fill:"#fff"}),t.jsx("rect",{x:"48",y:"100",width:"24",height:"2.5",fill:"#555"}),[109,115,121,127,133,139,145].map(a=>t.jsx("rect",{x:"12",y:a,width:a===145?58:96,height:"2.5",fill:"#64748b",opacity:"0.8"},a))]}):o==="daehu_3col"?t.jsxs("svg",{viewBox:"0 0 120 156",style:{width:"100%",height:96,display:"block",background:"#fff",borderRadius:7,border:e?"1px solid var(--accent-deep)":"1px solid #e2e8f0"},children:[t.jsx("rect",{x:"8",y:"8",width:"104",height:"20",rx:"2",fill:p}),t.jsx("rect",{x:"28",y:"15",width:"64",height:"5",rx:"1",fill:"#fff"}),t.jsx("rect",{x:"8",y:"31",width:"104",height:"12",rx:"1.5",fill:"#e6f0f2",stroke:p,strokeWidth:"0.5"}),t.jsx("rect",{x:"14",y:"35",width:"92",height:"3.5",fill:p,opacity:"0.7"}),[10,44,78].map(a=>t.jsxs(U.Fragment,{children:[t.jsx("circle",{cx:a+16,cy:"52",r:"4.5",fill:p}),[61,67,73,79,85,91,97,103,109].map(l=>t.jsx("rect",{x:a,y:l,width:"30",height:"2.8",fill:"#334155",opacity:"0.75"},l)),a===44&&t.jsx("rect",{x:a,y:"116",width:"30",height:"16",rx:"2",fill:"#e6f0f2",stroke:p,strokeWidth:"0.6"})]},a)),t.jsx("line",{x1:"10",y1:"138",x2:"110",y2:"138",stroke:p,strokeWidth:"0.8"}),t.jsx("rect",{x:"10",y:"142",width:"84",height:"2.5",fill:"#64748b"}),t.jsx("rect",{x:"10",y:"147",width:"68",height:"2.5",fill:"#64748b"})]}):t.jsxs("svg",{viewBox:"0 0 120 156",style:{width:"100%",height:96,display:"block",background:"#fff",borderRadius:7,border:e?"1px solid var(--accent-deep)":"1px solid #e2e8f0"},children:[t.jsx("path",{d:"M8 8 H112 V26 Q85 33 58 27 T8 30 Z",fill:"#3d2b22"}),t.jsx("rect",{x:"26",y:"14",width:"68",height:"5",rx:"1",fill:"#e8cfa0"}),[10,44,78].map(a=>t.jsxs(U.Fragment,{children:[t.jsx("rect",{x:a,y:"39",width:"2.5",height:"8",fill:"#b08d57"}),t.jsx("rect",{x:a+4.5,y:"41",width:"24",height:"4",fill:"#3d2b22"}),[52,58,64,70,76,82,88,94,100,106,112,118,124].map(l=>t.jsx("rect",{x:a,y:l,width:"30",height:"2.8",fill:"#334155",opacity:"0.72"},l))]},a)),t.jsx("rect",{x:"10",y:"138",width:"100",height:"11",rx:"2",fill:"#f7f1e6",stroke:"#b08d57",strokeWidth:"0.7"})]})},Et=({doc:o,header:e,language:n,layoutId:r,fontId:c,rashiCommentary:p,accentMode:a,printPaperMode:l="letter_full",zoom:x=1,customFonts:B=[],onMetricsChange:P})=>{const[k,w]=U.useState(1120),b=U.useRef(null),f=typeof window<"u"?window.location.origin:"",C=U.useMemo(()=>wt({doc:o,header:e,language:n,layoutId:r,fontId:c,rashiCommentary:p,accentMode:a,printPaperMode:l,origin:f,autoPrint:!1,previewMode:!0,customFonts:B}),[o,e,n,r,c,p,a,l,f,B]);U.useEffect(()=>{const N=g=>{const s=g.data;!s||s.type!=="studio-preview-metrics"||b.current&&g.source!==b.current.contentWindow||(typeof s.docHeight=="number"&&s.docHeight>200&&w(Math.ceil(s.docHeight)),typeof s.pageCount=="number"&&P&&P({pageCount:s.pageCount,sheetCount:typeof s.sheetCount=="number"?s.sheetCount:void 0,paperLabel:typeof s.paperLabel=="string"?s.paperLabel:void 0}))};return window.addEventListener("message",N),()=>window.removeEventListener("message",N)},[P]);const F=l==="letter_booklet_2up"?1090:l==="half_letter"?560:840;return t.jsx("div",{style:{width:Math.round(F*x),height:Math.round(k*x),overflow:"hidden",margin:"0 auto"},children:t.jsx("iframe",{ref:b,title:"Live Paginated Print Preview",srcDoc:C,style:{width:F,height:k,border:"none",background:"transparent",display:"block",transform:x!==1?`scale(${x})`:void 0,transformOrigin:"top left"}})})};function _t(o){const e=wt({...o,origin:typeof window<"u"?window.location.origin:"",autoPrint:!0,customFonts:o.customFonts||[]});Ct(e)}function Tt(o){const e=Ft({...o,origin:typeof window<"u"?window.location.origin:"",autoPrint:!0});Ct(e)}const at=["א","ב","ג","ד","ה","ו","ז","ח","ט","י","יא","יב","יג","יד","טו"],Lt=({bookletTitle:o,bookletSubtitle:e,occasion:n,dedication:r,includeCoverToc:c,layoutMode:p,unifiedLayoutId:a,unifiedFontId:l,unifiedAccentMode:x,unifiedRashiCommentary:B,pieces:P,printPaperMode:k="letter_full",zoom:w=1})=>{var j;const b=P.some(m=>Z(m.language)),f=p==="unified"?a:((j=P[0])==null?void 0:j.layoutId)||a,C=Y(l),N=k==="half_letter"||k==="letter_booklet_2up"?"size-half-letter":"size-letter",s=x==="monochrome"?"#111111":f==="daehu_3col"?"#2b545e":f==="laasos_1sheet"?"#3d2b22":"#111111";return t.jsxs("div",{style:{transform:w!==1?`scale(${w})`:void 0,transformOrigin:"top center"},children:[t.jsx("style",{children:ft}),t.jsxs("div",{className:`print-sheet ${N}`,dir:b?"rtl":"ltr",style:{fontFamily:C.bodyFamily},children:[c&&t.jsx("div",{style:{border:`2px solid ${s}`,padding:4,marginBottom:16},children:t.jsxs("div",{style:{border:"1px solid #94a3b8",padding:"16px 18px",background:"#fafafa",textAlign:"center"},children:[b&&t.jsx("div",{style:{fontSize:10.5,fontWeight:700,color:"#444",marginBottom:4},children:"בס״ד"}),t.jsx("div",{style:{fontFamily:C.displayFamily,fontSize:28,fontWeight:700,color:s,lineHeight:1.15},children:o}),(e||n)&&t.jsx("div",{style:{fontSize:12.5,color:"#475569",marginTop:4},children:[e,n].filter(Boolean).join(" · ")}),t.jsxs("div",{style:{marginTop:14,paddingTop:10,borderTop:`1.5px double ${s}`,textAlign:b?"right":"left"},children:[t.jsx("div",{style:{fontSize:12,fontWeight:700,color:s,marginBottom:6,textAlign:"center"},children:b?"תוכן הקונטרס":"Table of Contents"}),t.jsx("div",{style:{display:"grid",gap:4},children:P.map((m,y)=>t.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:8,fontSize:12,borderBottom:"1px dotted #cbd5e1",paddingBottom:3},children:[t.jsxs("span",{children:[t.jsx("strong",{children:b?`${at[y]||y+1}׳.`:`${y+1}.`})," ",m.doc.title||m.title,m.doc.speaker?` — ${m.doc.speaker}`:""]}),t.jsx("span",{style:{fontSize:11,color:"#64748b",whiteSpace:"nowrap"},children:b?`עמוד ${at[y]||y+1}`:`Part ${y+1}`})]},m.id))})]})]})}),P.map((m,y)=>{const v=p==="unified"?a:m.layoutId,W=ht(v),E=Y(p==="unified"?l:m.fontId),$=Z(m.language),T=p==="unified"?B:m.rashiCommentary,u=W.columns===3?"cols-3":W.columns===2?"cols-2":"cols-1",d=$&&T?"rashi-text":"";return t.jsxs("div",{dir:$?"rtl":"ltr",style:{fontFamily:E.bodyFamily,marginTop:y===0?0:14},children:[t.jsxs("div",{className:"booklet-piece-divider",children:[t.jsx("div",{style:{fontSize:10.5,fontWeight:700,color:"#64748b"},children:$?`חלק ${at[y]||y+1}׳ · ${m.label}`:`Section ${y+1} · ${m.label}`}),t.jsx("div",{style:{fontFamily:E.displayFamily,fontSize:20,fontWeight:700,color:s,marginTop:2},children:m.doc.title||m.title}),(m.doc.speaker||m.doc.occasion)&&t.jsx("div",{style:{fontSize:11,color:"#475569",marginTop:2},children:[m.doc.speaker,m.doc.occasion].filter(Boolean).join(" · ")})]}),t.jsx("div",{className:u,children:m.doc.sections.map(h=>{var H,S;return t.jsxs("div",{className:"studio-flow-section",children:[v==="satmar_2col"?t.jsxs("div",{className:"satmar-subhead",children:[h.numberLabel,". ",h.heading]}):v==="daehu_3col"?t.jsxs("div",{className:"daehu-badge-head",style:{color:s},children:[t.jsx("span",{style:{width:18,height:18,borderRadius:"50%",background:s,color:"#fff",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:10.5,flexShrink:0},children:h.numberLabel}),t.jsx("span",{children:h.heading})]}):v==="laasos_1sheet"?t.jsx("div",{className:"laasos-bar-head",style:{color:s,borderInlineStart:`3px solid ${s}`},children:h.heading}):t.jsxs("div",{className:"krasna-subhead",style:{color:s},children:[h.numberLabel,". ",h.heading]}),h.paragraphs.map((L,D)=>{const G=L.trim();return G?D===0&&h.chalonWord&&G.startsWith(h.chalonWord)?t.jsxs("p",{children:[t.jsx("span",{className:"chalon-word",children:h.chalonWord}),G.slice(h.chalonWord.length)]},D):t.jsx("p",{children:G},D):null}),((H=h.storyBox)==null?void 0:H.body)&&t.jsxs("div",{className:`callout-box studio-story-box callout-compact ${d}`,style:{background:"#f1f5f9",borderInlineStart:`3px solid ${s}`},children:[t.jsx("div",{style:{fontWeight:700,color:s,marginBottom:2},children:h.storyBox.title}),t.jsx("div",{children:h.storyBox.body})]}),((S=h.lessonBox)==null?void 0:S.body)&&t.jsxs("div",{className:`callout-box studio-lesson-box callout-compact ${d}`,style:{background:"#fafafa",border:"1px solid #cbd5e1"},children:[t.jsxs("div",{style:{fontWeight:700,color:s,marginBottom:2},children:["✦ ",h.lessonBox.title]}),t.jsx("div",{children:h.lessonBox.body})]}),h.summaryBox&&t.jsxs("div",{className:`callout-box studio-summary-box callout-compact ${d}`,style:{background:"#f3f4f6",borderTop:`1.5px solid ${s}`},children:[t.jsx("div",{style:{fontWeight:700,color:s,marginBottom:2},children:$?"סיכום ותמצית":"Key Takeaway"}),t.jsx("div",{children:h.summaryBox})]})]},`${m.id}-${h.id}`)})}),m.doc.footnotes&&m.doc.footnotes.length>0&&t.jsx("div",{className:d,style:{marginTop:8,paddingTop:6,borderTop:`1.5px double ${s}`,columnCount:v==="krasna_1col"?1:2,columnGap:14,fontSize:10.8,lineHeight:1.44,color:"#262626"},children:m.doc.footnotes.map((h,H)=>t.jsxs("div",{style:{marginBottom:3,textAlign:"justify"},children:[t.jsxs("strong",{style:{color:s},children:[h.num,". "]}),h.text]},H))})]},m.id)}),t.jsxs("div",{style:{marginTop:18,paddingTop:8,borderTop:"1px solid #cbd5e1",display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:10.5,color:"#444",gap:10},children:[t.jsx("span",{children:o}),r&&t.jsx("span",{style:{background:"#f1f5f9",padding:"2px 10px",borderRadius:4,fontWeight:700},children:r}),t.jsx("span",{style:{width:20,height:20,borderRadius:"50%",background:"#ebebeb",border:"1px solid #999",display:"inline-flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:10.5},children:b?at[0]:"1"})]})]})]})};export{St as L,Lt as S,_t as a,Et as b,Tt as o};
