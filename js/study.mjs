import { exportCSV } from "./study-core.mjs";
import { showcaseLanguages, showcaseSamples, getShowcaseResult } from "./showcase-samples.mjs";
import { playbackPreferences } from "./recommendations.mjs";

const copy = JSON.parse(document.getElementById("study-copy").textContent);
const $ = id => document.getElementById(id);

let result = null;
const selected = new Set();
let speakingButton = null;
let speechGeneration = 0;

const icon = name => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(svg.namespaceURI, "use");
  use.setAttribute("href", `/images/study-icons.svg#${name}`);
  svg.append(use);
  return svg;
};

const displayNames = new Intl.DisplayNames([copy.lang], { type: "language" });
if ("speechSynthesis" in window) window.speechSynthesis.getVoices();

const targetSelect = $("target-language");
for (const code of [...showcaseLanguages].sort((a, b) => displayNames.of(a).localeCompare(displayNames.of(b), copy.lang))) {
  targetSelect.add(new Option(displayNames.of(code), code));
}
targetSelect.value = showcaseLanguages.includes(copy.target) ? copy.target : "es";

$("site-language").addEventListener("change", event => {
  window.location.href = event.target.value;
});

function status(message = "", state = "ready") {
  $("status").dataset.state = state;
  $("status").replaceChildren();
  if (message) $("status").append(document.createTextNode(message));
}

function stopSpeech() {
  speechGeneration++;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (speakingButton) {
    speakingButton.dataset.playing = "false";
    speakingButton.setAttribute("aria-label", speakingButton.dataset.listenLabel || copy.listen);
    speakingButton.title = copy.listen;
    speakingButton.replaceChildren(icon("volume-2"));
    speakingButton = null;
  }
}

function renderActiveShowcase() {
  stopSpeech();
  selected.clear();
  const sampleId = $("showcase-sample").value || showcaseSamples[0].id;
  const targetLanguage = $("target-language").value || "es";
  result = getShowcaseResult(sampleId, targetLanguage);

  $("result-source").textContent = result.source;
  $("result-translation").textContent = result.fullTranslation;
  $("result-source").lang = result.sourceLanguage;
  $("result-translation").lang = result.targetLanguage;
  $("word-grid").replaceChildren();

  for (const word of result.words) {
    const item = document.createElement("article");
    item.className = "word";
    if (word.source.includes(" ")) item.dataset.phrase = "true";

    const source = document.createElement("div");
    source.className = "word-source";
    source.dir = "auto";
    source.lang = result.sourceLanguage;
    source.textContent = word.source;

    const target = document.createElement("div");
    target.className = "word-target";
    target.dir = "auto";
    target.lang = result.targetLanguage;
    target.textContent = word.target;

    const actions = document.createElement("div");
    actions.className = "word-actions";

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.setAttribute("aria-label", `${copy.select}: ${word.source}`);
    checkbox.checked = true;
    selected.add(word.index);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) selected.add(word.index); else selected.delete(word.index);
      item.dataset.selected = String(checkbox.checked);
      updateSelection();
    });
    item.dataset.selected = "true";
    label.append(checkbox);

    const play = document.createElement("button");
    play.type = "button";
    play.className = "icon-button speech";
    play.title = copy.listen;
    play.setAttribute("aria-label", `${copy.listen}: ${word.source}`);
    play.append(icon("volume-2"));
    play.addEventListener("click", () => speak(word.source, result.sourceLanguage, play));

    actions.append(label, play);
    item.append(source, target, actions);
    $("word-grid").append(item);
  }

  $("results").hidden = false;
  document.querySelectorAll("[data-sample-pick]").forEach(pill => {
    pill.setAttribute("aria-pressed", String(pill.dataset.samplePick === sampleId));
  });
  updateSelection();
  status();
}

function updateSelection() {
  $("selection-count").textContent = `${selected.size} ${copy.selected}`;
  $("export").disabled = selected.size === 0;
  const eligible = result ? result.words.length : 0;
  $("select-all").disabled = eligible === 0;
  $("select-all").textContent = eligible > 0 && selected.size === eligible ? copy.deselect : copy.selectAll;
}

$("showcase-sample").addEventListener("change", renderActiveShowcase);
$("target-language").addEventListener("change", renderActiveShowcase);

document.querySelectorAll("[data-sample-pick]").forEach(pill => {
  pill.addEventListener("click", () => {
    const sampleId = pill.dataset.samplePick;
    if (!sampleId) return;
    $("showcase-sample").value = sampleId;
    renderActiveShowcase();
  });
});

window.addEventListener("phrasecut:select-sample", event => {
  const sampleId = event.detail;
  if (!sampleId || !showcaseSamples.some(sample => sample.id === sampleId)) return;
  $("showcase-sample").value = sampleId;
  renderActiveShowcase();
});

$("recommend").addEventListener("click", () => {
  const select = $("showcase-sample");
  const currentIndex = Math.max(0, showcaseSamples.findIndex(sample => sample.id === select.value));
  const nextIndex = (currentIndex + 1) % showcaseSamples.length;
  select.value = showcaseSamples[nextIndex].id;
  renderActiveShowcase();
});

$("select-all").addEventListener("click", () => {
  if (!result) return;
  const all = selected.size === result.words.length;
  $("word-grid").querySelectorAll("input:not(:disabled)").forEach(input => {
    input.checked = !all;
    input.dispatchEvent(new Event("change"));
  });
});

$("copy-result").addEventListener("click", async () => {
  if (!result) return;
  try {
    await navigator.clipboard.writeText(result.fullTranslation);
    status(copy.copied);
  } catch {
    status(copy.copyFailed, "error");
  }
});

$("export").addEventListener("click", () => {
  if (!result || !selected.size) return;
  const format = $("export-format").value;
  const blob = new Blob([exportCSV(result, selected, format)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `PhraseCut-${result.sourceLanguage}-${result.targetLanguage}${format === "anki" ? "-Anki" : ""}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
});

function speak(text, language, button) {
  const toggleOff = speakingButton === button;
  stopSpeech();
  if (toggleOff) return;
  if (!("speechSynthesis" in window)) {
    status(copy.noVoice, "error");
    return;
  }
  const voiceLanguage = { "zh-Hans": "zh-CN", "zh-Hant": "zh-TW", pt: "pt-BR" }[language] || language;
  const voices = speechSynthesis.getVoices();
  const voice = voices.find(v => v.lang.toLowerCase() === voiceLanguage.toLowerCase()) ||
    voices.find(v => v.lang.toLowerCase().startsWith(voiceLanguage.toLowerCase() + "-"));
  if (!voice) {
    status(copy.noVoice, "error");
    return;
  }
  const preferences = playbackPreferences($("speech-rate").value, button === $("listen-sentence") ? $("speech-repeat").value : 1);
  const generation = speechGeneration;
  speakingButton = button;
  if (!button.dataset.listenLabel) button.dataset.listenLabel = button.getAttribute("aria-label");
  button.classList.add("speech");
  button.dataset.playing = "true";
  button.setAttribute("aria-label", copy.stop);
  button.title = copy.stop;
  button.replaceChildren(icon("square"));
  let remaining = preferences.count;
  const playNext = () => {
    if (generation !== speechGeneration) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voiceLanguage;
    utterance.voice = voice;
    utterance.rate = preferences.rate;
    utterance.onend = () => {
      if (generation !== speechGeneration) return;
      if (--remaining > 0) playNext(); else stopSpeech();
    };
    utterance.onerror = event => {
      if (generation === speechGeneration) {
        stopSpeech();
        if (!["canceled", "interrupted"].includes(event.error)) status(copy.speechFailed, "error");
      }
    };
    speechSynthesis.speak(utterance);
  };
  playNext();
}

for (const id of ["speech-rate", "speech-repeat"]) $(id).addEventListener("change", stopSpeech);
$("listen-sentence").addEventListener("click", () => {
  if (result) speak(result.source, result.sourceLanguage, $("listen-sentence"));
});
window.addEventListener("pagehide", stopSpeech);

renderActiveShowcase();
