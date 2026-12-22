import { showcaseLanguages, getShowcaseResult } from "../js/showcase-samples.mjs";

const escape = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const heroSpecs = [
  { id: "phrasal-take-off", phrase: "take off", split: ["take", "off"] },
  { id: "phrasal-pick-up", phrase: "pick up", split: ["pick", "up"] },
  { id: "phrasal-break-down", phrase: "break down", split: ["break", "down"] }
];

function highlightPhrase(sentence, phrase) {
  const index = sentence.toLowerCase().indexOf(phrase.toLowerCase());
  if (index === -1) return escape(sentence);
  const before = sentence.slice(0, index);
  const match = sentence.slice(index, index + phrase.length);
  const after = sentence.slice(index + phrase.length);
  return `${escape(before)}<mark class="hero-phrase-mark">${escape(match)}</mark>${escape(after)}`;
}

export function renderHero(copy, home, ui, appStore, icon) {
  const targetLang = showcaseLanguages.includes(copy.target) ? copy.target : "es";
  const panels = heroSpecs.map((spec, idx) => {
    const result = getShowcaseResult(spec.id, targetLang);
    const phraseEntry = result.words.find(w => w.source.toLowerCase() === spec.phrase.toLowerCase()) || result.words[0];
    return `<div class="hero-sample-panel" data-hero-panel="${spec.id}"${idx === 0 ? "" : " hidden"}>
      <div class="hero-sentence-box">
        <p class="hero-source-line" lang="en">${highlightPhrase(result.source, spec.phrase)}</p>
        <p class="hero-target-line" lang="${escape(targetLang)}" dir="auto">${escape(result.fullTranslation)}</p>
      </div>
      <div class="compare-stack">
        <div class="compare-row is-before">
          <span class="compare-label">${escape(ui.beforeLabel)}</span>
          <div class="compare-tokens">
            ${spec.split.map(part => `<span class="broken-token">${escape(part)}</span>`).join('<span class="broken-plus" aria-hidden="true">+</span>')}
            <span class="broken-cross" aria-hidden="true">×</span>
          </div>
        </div>
        <div class="compare-row is-after">
          <span class="compare-label is-good">${escape(ui.afterLabel)}</span>
          <div class="after-chip-row">
            <div class="after-chip">
              <span class="after-chip-head"><strong>${escape(phraseEntry.source)}</strong><span class="phrase-unit-tag">${escape(ui.phraseTag)}</span></span>
              <span class="after-chip-meaning" dir="auto">${escape(phraseEntry.target)}</span>
            </div>
            <span class="saved-toast-pill"><span class="toast-check" aria-hidden="true">✓</span>${escape(ui.savedToast)}</span>
          </div>
        </div>
      </div>
      <div class="hero-stage-footer">
        <a class="hero-stage-jump" href="#interactive-demo" data-jump-sample="${spec.id}">${escape(ui.inspectInDemo)}</a>
      </div>
    </div>`;
  }).join("");

  return `<section class="hero-theater">
  <div class="hero-copy">
    <div class="hero-badges">
      <span class="badge-pill">${escape(ui.platformBadge)}</span>
      <span class="badge-pill is-free"><span class="live-dot" aria-hidden="true"></span>${escape(ui.freeBadge)}</span>
    </div>
    <h1 class="hero-display">
      <span class="hero-brand-kicker">PhraseCut</span>
      <span class="hero-tagline-text">${escape(home.tagline)}<svg class="hero-underline" viewBox="0 0 260 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 10.5C68 3.2 178 2.4 257 9.2" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg></span>
    </h1>
    <p class="lead hero-lead">${escape(home.nativeBody)}</p>
    <div class="actions hero-actions">
      <a class="button primary hero-cta" href="${appStore}?ct=website-hero&mt=8"><span class="cta-shimmer" aria-hidden="true"></span>${icon("download")}<span>${escape(copy.download)}</span></a>
      <a class="button hero-secondary-cta" href="#interactive-demo">${escape(ui.tryDemoCTA)}</a>
    </div>
    <p class="hero-trust">${escape(ui.trustMeta)}</p>
  </div>
  <div class="hero-stage-col">
    <div class="mac-stage-window" role="region" aria-label="${escape(ui.demoWindowTitle)}">
      <div class="mac-titlebar">
        <span class="traffic-lights" aria-hidden="true"><i class="tl-red"></i><i class="tl-amber"></i><i class="tl-green"></i></span>
        <span class="mac-titlebar-text">${escape(ui.demoWindowTitle)}</span>
        <kbd class="keycap">⌘⇧V</kbd>
      </div>
      <div class="hero-sample-tabs" role="tablist" aria-label="${escape(copy.sentence)}">
        ${heroSpecs.map((spec, idx) => `<button type="button" class="hero-tab-btn" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" data-hero-sample="${spec.id}"><span>0${idx + 1}</span> ${escape(spec.phrase)}</button>`).join("")}
      </div>
      <div class="hero-panels-wrap">${panels}</div>
    </div>
  </div>
</section>`;
}

const storyColors = ["#2f6bff", "#0284c7", "#16a34a"];

function renderStoryScene(index) {
  if (index === 0) {
    return `<div class="story-scene is-capture" aria-hidden="true">
      <div class="mini-doc-line w-85"></div>
      <div class="mini-selection-box">
        <span class="mini-sel-text">pick up useful phrases</span>
        <span class="mini-caret"></span>
      </div>
      <div class="mini-doc-line w-65"></div>
      <div class="mini-hud-chip"><kbd>⌘</kbd><kbd>⇧</kbd><kbd>V</kbd></div>
    </div>`;
  }
  if (index === 1) {
    return `<div class="story-scene is-analyze" aria-hidden="true">
      <div class="mini-card-row">
        <span class="mini-pill-strong">pick up</span>
        <span class="mini-arrow">→</span>
        <span class="mini-pill-soft">acquire naturally</span>
      </div>
      <div class="mini-wave-row">
        <span class="mini-play-dot">▶</span>
        <span class="mini-wave-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
        <span class="mini-rate-badge">1.0×</span>
      </div>
    </div>`;
  }
  return `<div class="story-scene is-review" aria-hidden="true">
    <div class="mini-flashcard">
      <span class="mini-card-badge">Anki CSV</span>
      <span class="mini-card-title">Good · Easy</span>
      <div class="mini-grade-row">
        <span class="mini-grade is-muted">Again</span>
        <span class="mini-grade is-ok">Good ✓</span>
      </div>
    </div>
  </div>`;
}

export function renderWorkflowStoryboard(workflow, home, ui) {
  return `<section class="band-section workflow-band" data-study-workflow data-reveal>
  <div class="band-header">
    <p class="eyebrow">${escape(ui.eyebrowWorkflow)}</p>
    <h2>${escape(workflow.title)}</h2>
    <p class="section-lead">${escape(workflow.body)}</p>
  </div>
  <div class="learning-steps storyboard-grid">
    ${home.steps.map(([title, body], index) => `<article class="storyboard-card spotlight-card" style="--t: ${storyColors[index] || "#2f6bff"}; --stagger: ${index};">
      ${renderStoryScene(index)}
      <div class="storyboard-copy">
        <span class="step-number">0${index + 1}</span>
        <h3>${escape(title)}</h3>
        <p>${escape(body)}</p>
      </div>
    </article>`).join("")}
  </div>
</section>`;
}

const bentoStyles = [
  { color: "#2f6bff", span: "is-wide", glyph: "sparkles" },
  { color: "#7c3aed", span: "", glyph: "layers" },
  { color: "#16a34a", span: "", glyph: "clock" },
  { color: "#d97706", span: "is-wide", glyph: "file" },
  { color: "#0284c7", span: "is-wide", glyph: "wifi-off" },
  { color: "#e11d48", span: "", glyph: "cpu" }
];

function bentoVisual(index) {
  const visuals = [
    `<div class="bento-mini-ui" aria-hidden="true"><span class="b-chip is-accent">look forward to</span><span class="b-chip">base form</span><span class="b-chip">phrasal verb</span></div>`,
    `<div class="bento-mini-ui" aria-hidden="true"><span class="b-line w-90"></span><span class="b-line w-60"></span><span class="b-chip is-accent">Notes + Context</span></div>`,
    `<div class="bento-mini-ui" aria-hidden="true"><span class="b-grade">Again</span><span class="b-grade">Hard</span><span class="b-grade is-ok">Good</span><span class="b-grade is-ok">Easy</span></div>`,
    `<div class="bento-mini-ui" aria-hidden="true"><span class="b-file">PhraseCut-Anki.csv</span><span class="b-chip">Front · Back · Context</span></div>`,
    `<div class="bento-mini-ui" aria-hidden="true"><span class="b-chip is-accent">On-Device Ready</span><span class="b-chip">Offline Packs</span></div>`,
    `<div class="bento-mini-ui" aria-hidden="true"><span class="b-chip is-accent">iOS/macOS 26+ AI</span><span class="b-chip">Apple Intelligence</span></div>`
  ];
  return visuals[index] || "";
}

function bentoIconSvg(name) {
  switch (name) {
    case "sparkles":
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 3v4M21 5h-4"/></svg>`;
    case "layers":
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>`;
    case "clock":
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
    case "file":
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>`;
    case "wifi-off":
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14 0"/><path d="M8.5 16.05a6 6 0 0 1 7 0"/><circle cx="12" cy="20" r="1"/></svg>`;
    default:
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4"/></svg>`;
  }
}

function firstSentence(text) {
  const match = String(text).match(/^.*?[。.!?！？](?:\s|$)/);
  return (match ? match[0] : String(text)).trim();
}

export function renderCapabilityBento(native, ui) {
  return `<section class="band-section bento-band" data-reveal>
  <div class="band-header">
    <p class="eyebrow">${escape(ui.eyebrowBento)}</p>
    <h2>${escape(ui.bentoHeading)}</h2>
  </div>
  <div class="bento-grid">
    ${native.sections.map(([title, , answer], index) => {
      const style = bentoStyles[index] || bentoStyles[0];
      return `<article class="bento-card spotlight-card ${style.span}" style="--t: ${style.color}; --stagger: ${index};">
        <div class="bento-icon-chip">${bentoIconSvg(style.glyph)}</div>
        <h3>${escape(title)}</h3>
        <p>${escape(firstSentence(answer))}</p>
        ${bentoVisual(index)}
      </article>`;
    }).join("")}
  </div>
</section>`;
}

export function renderClosingCTA(copy, ui, appStore, icon) {
  return `<section class="closing-cta-band" data-reveal>
  <div class="closing-cta-card">
    <span class="badge-pill is-free"><span class="live-dot" aria-hidden="true"></span>${escape(ui.freeBadge)}</span>
    <h2>${escape(ui.closingHeading)}</h2>
    <p>${escape(ui.closingMeta)}</p>
    <div class="actions closing-actions">
      <a class="button primary hero-cta" href="${appStore}?ct=website-closing&mt=8"><span class="cta-shimmer" aria-hidden="true"></span>${icon("download")}<span>${escape(copy.download)}</span></a>
      <a class="button hero-secondary-cta" href="study">${escape(copy.online)}</a>
    </div>
  </div>
</section>`;
}
