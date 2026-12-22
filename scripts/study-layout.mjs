import { showcaseSamples } from "../js/showcase-samples.mjs";

export const escape = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const icon = name => `<svg class="icon" aria-hidden="true"><use href="/images/study-icons.svg#${name}"></use></svg>`;
const button = (id, name, label, extra = "") => `<button id="${id}" type="button" ${extra}>${icon(name)}<span>${escape(label)}</span></button>`;

// Home and /study mount the same curated contextual showcase with zero external translation calls.
export function renderWorkspace(copy) {
  return `<div class="demo-window-shell">
<div class="mac-titlebar demo-titlebar" aria-hidden="true">
<span class="traffic-lights"><i class="tl-red"></i><i class="tl-amber"></i><i class="tl-green"></i></span>
<span class="mac-titlebar-text">PhraseCut · ${escape(copy.result)}</span>
<span class="demo-local-chip">${escape(copy.csv)} / ${escape(copy.anki)}</span>
</div>
<div class="sample-pill-strip" role="group" aria-label="${escape(copy.sentence)}">
${showcaseSamples.map((sample, index) => `<button type="button" class="sample-pill" data-sample-pick="${sample.id}" aria-pressed="${index === 0 ? "true" : "false"}"><span>0${index + 1}</span></button>`).join("")}
</div>
<div id="study-form" class="study-workspace showcase-workspace">
<div class="language-pair showcase-controls">
<label>${copy.sentence}<select id="showcase-sample">${showcaseSamples.map((sample, index) => `<option value="${sample.id}">0${index + 1} · ${escape(sample.source)}</option>`).join("")}</select></label>
<label>${copy.targetLabel}<select id="target-language"></select></label>
</div>
<div class="showcase-toolbar">
${button("recommend", "quote", copy.recommend, 'class="secondary"')}
${button("copy-result", "copy", copy.copy, 'class="icon-button" title="' + escape(copy.copy) + '" aria-label="' + escape(copy.copy) + '"')}
</div>
<p class="privacy-note">${copy.notice} <a href="privacy-policy">${copy.privacy}</a></p>
</div>
<div id="status" class="study-status" role="status" aria-live="polite"></div>
<noscript><p>${copy.noJS}</p></noscript>
<section id="results" aria-labelledby="result-heading">
<div class="result-heading"><h2 id="result-heading">${copy.result}</h2><div>${button("listen-sentence", "volume-2", copy.listen, `class="icon-button" title="${escape(copy.listen)}" aria-label="${escape(copy.listen)}"`)}</div></div>
<p id="result-source" class="result-source" dir="auto"></p><p id="result-translation" class="result-translation" dir="auto"></p>
<div class="listening-settings"><label>${copy.speed}<select id="speech-rate">${[0.5, 0.75, 1, 1.25, 1.5].map(value => `<option value="${value}"${value === 1 ? " selected" : ""}>${value}x</option>`).join("")}</select></label><label>${copy.repeat}<select id="speech-repeat">${[1, 3, 5].map((value, index) => `<option value="${value}">${escape(copy.counts[index])}</option>`).join("")}</select></label></div>
<div class="word-heading"><h2>${copy.words}</h2><button id="select-all" type="button" class="text-button">${copy.selectAll}</button></div><div id="word-grid" class="word-grid"></div>
<div class="export-toolbar"><span id="selection-count" aria-live="polite"></span><label class="export-format">${copy.format}<select id="export-format"><option value="csv">${copy.csv}</option><option value="anki">${copy.anki}</option></select></label>${button("export", "download", copy.export, 'class="secondary"')}</div>
<div class="showcase-app-cta"><div><h3>${escape(copy.appTitle)}</h3><p>${escape(copy.appBody)}</p></div><a class="button primary" href="https://apps.apple.com/app/id6740488386?ct=website-workspace&mt=8">${icon("download")}${escape(copy.download)}</a></div>
</section>
</div>`;
}
