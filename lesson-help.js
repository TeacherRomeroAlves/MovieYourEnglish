(() => {
  const lesson = document.querySelector(".activity-page.lesson-page");
  const level = lesson?.querySelector(".lesson-hero .eyebrow")?.textContent || "";
  if (!lesson || !/beginner|elementary/i.test(level) || document.querySelector(".lesson-help")) return;

  // Help deliberately excludes answer choices, form fields, names, and student writing.
  const targetSelector = [
    ".question-text",
    ".mini-heading > p:not(.eyebrow)",
    ".watch-item",
    ".watching-tip",
    ".writing-card > p"
  ].join(", ");
  const languages = {
    "pt-BR": { label: "Português (Brasil)", code: "pt" },
    "es-ES": { label: "Español (España)", code: "es" }
  };
  let language = localStorage.getItem("mye-lesson-help-language");
  if (!languages[language]) language = "pt-BR";
  let armed = false;
  let result = null;
  const originals = new Map();

  const dock = document.createElement("aside");
  dock.className = "lesson-help";
  dock.setAttribute("aria-label", "Lesson translation help");
  dock.innerHTML = `
    <section class="lesson-help__popup" hidden aria-live="polite"></section>
    <p class="lesson-help__hint" hidden role="status">Click a highlighted sentence. Escape cancels.</p>
    <div class="lesson-help__controls">
      <select aria-label="Translation language">
        <option value="pt-BR">Português (Brasil)</option>
        <option value="es-ES">Español (España)</option>
      </select>
      <button class="lesson-help__trigger" type="button" aria-pressed="false" aria-label="Need help? Select one sentence to translate">Need help?</button>
    </div>`;
  lesson.appendChild(dock);
  const popup = dock.querySelector(".lesson-help__popup");
  const hint = dock.querySelector(".lesson-help__hint");
  const select = dock.querySelector("select");
  const trigger = dock.querySelector(".lesson-help__trigger");
  select.value = language;

  const normalize = (text) => String(text || "").replace(/\s+/g, " ").trim();
  const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const translateUrl = (text) => {
    const url = new URL("https://translate.google.com/");
    url.searchParams.set("sl", "en");
    url.searchParams.set("tl", languages[language].code);
    url.searchParams.set("text", text);
    url.searchParams.set("op", "translate");
    return url.href;
  };
  const unescape = (text) => {
    const area = document.createElement("textarea");
    area.innerHTML = text;
    return area.value;
  };
  const clearTargets = () => {
    lesson.classList.remove("lesson-help-armed");
    originals.forEach((tabindex, element) => {
      if (tabindex === null) element.removeAttribute("tabindex");
      else element.setAttribute("tabindex", tabindex);
      element.removeAttribute("data-help-target");
    });
    originals.clear();
  };
  const markTargets = () => {
    if (!armed) return;
    lesson.querySelectorAll(targetSelector).forEach((element) => {
      if (element.closest("[hidden]") || !element.getClientRects().length || dock.contains(element)) return;
      if (!originals.has(element)) {
        originals.set(element, element.getAttribute("tabindex"));
        element.tabIndex = 0;
        element.setAttribute("data-help-target", "");
      }
    });
  };
  const setArmed = (next) => {
    armed = next;
    lesson.classList.toggle("lesson-help-armed", armed);
    hint.hidden = !armed;
    trigger.textContent = armed ? "Cancel help" : "Need help?";
    trigger.setAttribute("aria-pressed", String(armed));
    trigger.setAttribute("aria-label", armed ? "Cancel help" : "Need help? Select one sentence to translate");
    if (armed) markTargets(); else clearTargets();
  };
  const renderResult = () => {
    if (!result) { popup.hidden = true; popup.replaceChildren(); return; }
    popup.hidden = false;
    const translation = result.translation
      ? `<p class="lesson-help__translation" lang="${language}">${escapeHtml(result.translation)}</p>`
      : `<p class="lesson-help__translation">Translation is unavailable right now. Open it in Google Translate instead.</p>`;
    popup.innerHTML = `<div class="lesson-help__heading"><strong>${languages[language].label}</strong><button type="button" aria-label="Close translation">&times;</button></div><p class="lesson-help__original" lang="en">${escapeHtml(result.original)}</p>${translation}<a class="lesson-help__external" href="${escapeHtml(translateUrl(result.original))}" target="_blank" rel="noopener noreferrer">Open in Google Translate ↗</a><small>Only the selected lesson text is translated. Your answers are never sent.</small>`;
    popup.querySelector("button").addEventListener("click", () => { result = null; renderResult(); trigger.focus(); });
    popup.querySelector("button").focus();
  };
  const requestTranslation = async (text) => {
    result = { original: text, translation: "Translating…" };
    renderResult();
    try {
      const url = new URL("https://api.mymemory.translated.net/get");
      url.searchParams.set("q", text.slice(0, 500));
      url.searchParams.set("langpair", `en|${languages[language].code}`);
      const response = await fetch(url, { headers: { Accept: "application/json" } });
      const data = await response.json();
      result.translation = data?.responseStatus === 200 && data?.responseData?.translatedText ? unescape(data.responseData.translatedText) : "";
    } catch {
      result.translation = "";
    }
    renderResult();
  };

  trigger.addEventListener("click", () => { result = null; renderResult(); setArmed(!armed); });
  select.addEventListener("change", () => {
    language = select.value;
    localStorage.setItem("mye-lesson-help-language", language);
    result = null;
    renderResult();
    setArmed(false);
  });
  document.addEventListener("click", (event) => {
    if (dock.contains(event.target)) return;
    if (!armed) return;
    const target = event.target instanceof Element ? event.target.closest(targetSelector) : null;
    if (!target || !lesson.contains(target) || target.closest("[hidden]")) { setArmed(false); return; }
    event.preventDefault();
    event.stopImmediatePropagation();
    setArmed(false);
    requestTranslation(normalize(target.textContent));
  }, true);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && (armed || result)) {
      event.preventDefault();
      result = null;
      renderResult();
      setArmed(false);
      trigger.focus();
      return;
    }
    if (!armed || !["Enter", " "].includes(event.key) || !(event.target instanceof Element)) return;
    const target = event.target.closest(targetSelector);
    if (!target || !lesson.contains(target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    setArmed(false);
    requestTranslation(normalize(target.textContent));
  }, true);
  new MutationObserver(markTargets).observe(lesson, { childList: true, subtree: true, attributes: true, attributeFilter: ["open", "hidden"] });
})();
