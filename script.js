const mediaBase = "./";

const videos = [
  {
    name: "visual hereachy by RAID03 PRODUCTION FINAL.mp4",
    label: "visual hereachy by RAID03 production final",
    path: `${mediaBase}${encodeURIComponent("visual hereachy by RAID03 PRODUCTION FINAL.mp4")}`,
  },
  {
    name: "from user to chooser V4.mp4",
    label: "from user to chooser V4",
    path: `${mediaBase}${encodeURIComponent("from user to chooser V4.mp4")}`,
  },
];

const englishVlogs = [
  {
    name: "vlog 3.mp4",
    label: "English vlog 3",
    path: `${mediaBase}${encodeURIComponent("vlog 3.mp4")}`,
  },
  {
    name: "vlog 4.mp4",
    label: "English vlog 4",
    path: `${mediaBase}${encodeURIComponent("vlog 4.mp4")}`,
  },
  {
    name: "vlog 5.mp4",
    label: "English vlog 5",
    path: `${mediaBase}${encodeURIComponent("vlog 5.mp4")}`,
  },
  {
    name: "vlog 6.mp4",
    label: "English vlog 6",
    path: `${mediaBase}${encodeURIComponent("vlog 6.mp4")}`,
  },
];

const myBrandItems = [
  {
    name: "artboard with text light.png",
    label: "artboard with text light",
    type: "png / brand identity",
    path: `./artboard with text light.png`,
    isPdf: false,
  },
  {
    name: "artboard with text.png",
    label: "artboard with text",
    type: "png / brand identity",
    path: `./artboard with text.png`,
    isPdf: false,
  },
  {
    name: "OLANS production brandkit.png",
    label: "OLANS production brandkit",
    type: "png / brand kit",
    path: `./OLANS production brandkit.png`,
    isPdf: false,
  },
  {
    name: "-Prinsip Kelima- MENGIKUTI METODE YANG BENAR DALAM BELAJAR.png",
    label: "Prinsip Kelima Mengikuti Metode yang Benar dalam Belajar",
    type: "png / poster design",
    path: `./-Prinsip Kelima- MENGIKUTI METODE YANG BENAR DALAM BELAJAR.png`,
    isPdf: false,
  },
  {
    name: "Sesuatu yang besar akan dimulai..pdf",
    label: "Sesuatu yang besar akan dimulai",
    type: "pdf / brand poster",
    path: `./Sesuatu yang besar akan dimulai..pdf`,
    isPdf: true,
  },
];

const ebooks = [
  {
    name: "ARC08_OLAN_champion_CARA MEMBUAT POSTER ACARA DIGITAL KHUSUS UNTUK DESIGNER AMATIR DI CANVA (WEB).pdf",
    path: `${mediaBase}${encodeURIComponent("ARC08_OLAN_champion_CARA MEMBUAT POSTER ACARA DIGITAL KHUSUS UNTUK DESIGNER AMATIR DI CANVA (WEB).pdf")}`,
  },
];

const achievementStorageKey = "olan-portfolio-achievements-v1";

function readAchievementState() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(achievementStorageKey) || "{}");
    return {
      boredSpam: saved.boredSpam === true,
      deathLogo: saved.deathLogo === true,
    };
  } catch {
    return { boredSpam: false, deathLogo: false };
  }
}

function writeAchievementState(state) {
  try {
    window.localStorage.setItem(achievementStorageKey, JSON.stringify(state));
  } catch {
    // The achievement still works for the current page when storage is unavailable.
  }
}

function playAchievementUnlockSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const audioContext = new AudioContext();
  const now = audioContext.currentTime;
  const notes = [523.25, 659.25, 783.99];

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = now + index * 0.075;
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.075, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.17);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.18);
  });

  window.setTimeout(() => audioContext.close(), 500);
}

function showAchievementUnlock(name) {
  const flash = document.querySelector("#achievement-unlock-flash");
  const nameTarget = document.querySelector("#achievement-unlock-name");
  if (!flash || !nameTarget) return;

  nameTarget.textContent = name;
  flash.hidden = false;
  flash.classList.remove("is-active");
  void flash.offsetWidth;
  flash.classList.add("is-active");
  playAchievementUnlockSound();
}

function renderVideos() {
  const target = document.querySelector("#video-grid");
  if (!target) return;

  target.innerHTML = videos.map((video, index) => `
    <article class="media-card">
      <div class="video-frame">
        <video controls preload="none" loading="lazy" playsinline aria-label="${video.label}" data-video-src="${video.path}">
          <source type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div class="media-meta">
        <span class="media-index">0${index + 1}</span>
        <div>
          <p class="media-name">${video.name}</p>
          <p class="media-type">mp4 / project video</p>
        </div>
      </div>
    </article>
  `).join("");
}

function renderEnglishVlogs() {
  const target = document.querySelector("#gallery-plus-video-grid");
  if (!target) return;

  target.innerHTML = englishVlogs.map((video, index) => `
    <article class="gallery-plus-card">
      <div class="gallery-plus-video-frame">
        <video controls preload="none" loading="lazy" playsinline aria-label="${video.name}" data-video-src="${video.path}">
          <source type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <p class="gallery-plus-video-label"><span>0${index + 1}</span>${video.name}</p>
    </article>
  `).join("");
}

function setupLazyVideos() {
  const videos = [...document.querySelectorAll("video[data-video-src]")];
  if (!videos.length) return;

  function loadVideo(video) {
    const source = video.querySelector("source");
    if (!source || source.src) return;
    source.src = video.dataset.videoSrc;
    video.load();
  }

  if (!("IntersectionObserver" in window)) {
    videos.forEach(loadVideo);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        loadVideo(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "240px 0px" });

  videos.forEach((video) => observer.observe(video));
}

function renderMyBrand() {
  const target = document.querySelector("#my-brand-grid");
  if (!target) return;

  target.innerHTML = myBrandItems.map((item, index) => `
    <article class="media-card media-card--brand">
      <div class="video-frame">
        ${
          item.isPdf
            ? `<a class="brand-pdf-preview" href="${item.path}" target="_blank" rel="noopener noreferrer" aria-label="Open ${item.label} PDF in a new tab"><span class="brand-pdf-label">pdf / brand poster</span><strong>${item.label}</strong><span class="ebook-link">open in new tab ↗</span></a>`
            : `<a class="brand-image-preview" href="${item.path}" target="_blank" rel="noopener noreferrer" aria-label="Preview ${item.label} in a new tab"><img src="${item.path}" alt="${item.label}" loading="lazy" /></a>`
        }
      </div>
      <div class="media-meta">
        <span class="media-index">0${index + 1}</span>
        <div>
          <p class="media-name">${item.name}</p>
          <p class="media-type">${item.type}</p>
        </div>
      </div>
    </article>
  `).join("");
}

function renderEbooks() {
  const target = document.querySelector("#ebook-list");
  if (!target) return;

  target.innerHTML = ebooks.map((ebook) => `
    <div class="ebook-topline">
      <p class="ebook-file"><span class="ebook-file-label">01 / pdf document</span>${ebook.name}</p>
      <a class="ebook-link" href="${ebook.path}" target="_blank" rel="noreferrer">open in new tab ↗</a>
    </div>
  `).join("");
}

function applySymbolFontToText() {
  const symbolCharacters = new Set("@#$%^&*()<>?/\\|{}[]=+~:;,.!_'\"-…");
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let node;

  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (parent && !parent.closest("script, style, noscript, textarea, input, .symbol")) {
      textNodes.push(node);
    }
  }

  textNodes.forEach((textNode) => {
    if (![...textNode.nodeValue].some((character) => symbolCharacters.has(character))) return;
    const fragment = document.createDocumentFragment();
    [...textNode.nodeValue].forEach((character) => {
      if (symbolCharacters.has(character)) {
        const symbol = document.createElement("span");
        symbol.className = "symbol";
        symbol.textContent = character;
        fragment.append(symbol);
      } else {
        fragment.append(document.createTextNode(character));
      }
    });
    textNode.replaceWith(fragment);
  });
}

function setupActiveContents() {
  const links = [...document.querySelectorAll(".contents-list a")];
  const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = document.querySelector(`.contents-list a[href="#${entry.target.id}"]`);
      if (link && entry.isIntersecting) {
        links.forEach((item) => item.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "page");
      }
    });
  }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });
  sections.forEach((section) => observer.observe(section));
}

function setupSectionSearch() {
  const search = document.querySelector(".section-search");
  const input = document.querySelector("#section-search-input");
  const results = document.querySelector("#section-search-results");
  const empty = document.querySelector("#section-search-empty");
  if (!search || !input || !results) return;

  const options = [...results.querySelectorAll("a")];

  function setOpen(isOpen) {
    results.hidden = !isOpen;
    input.setAttribute("aria-expanded", String(isOpen));
  }

  function filterOptions() {
    const term = input.value.trim().toLowerCase();
    const matches = options.filter((option) => {
      const searchableText = `${option.textContent} ${option.dataset.keywords || ""}`.toLowerCase();
      const matchesTerm = term.length === 0 || searchableText.includes(term);
      option.hidden = !matchesTerm;
      return matchesTerm;
    });
    if (empty) empty.hidden = term.length === 0 || matches.length > 0;
    input.setAttribute("aria-invalid", term.length > 0 && matches.length === 0 ? "true" : "false");
    return matches;
  }

  input.addEventListener("focus", () => setOpen(true));
  input.addEventListener("click", () => setOpen(true));
  input.addEventListener("input", filterOptions);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (!input.value.trim()) return;
      const [match] = filterOptions();
      if (match) {
        match.click();
        match.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    if (event.key === "Escape") {
      setOpen(false);
      input.blur();
    }
  });
  results.addEventListener("click", () => setOpen(false));
  document.addEventListener("click", (event) => {
    if (!search.contains(event.target)) setOpen(false);
  });
}

function setupScrollNav() {
  const button = document.querySelector(".scroll-nav");
  const contents = document.querySelector("#daftar-isi");
  if (!button || !contents) return;

  let lastScrollY = window.scrollY;
  let framePending = false;

  function playNavigationClick() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const audioContext = new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(720, now);
    oscillator.frequency.exponentialRampToValueAtTime(360, now + 0.07);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.08);
    oscillator.addEventListener("ended", () => audioContext.close(), { once: true });
  }

  function updateVisibility() {
    const currentScrollY = window.scrollY;
    const isScrollingDown = currentScrollY > lastScrollY;
    if (currentScrollY > 180 && isScrollingDown) button.classList.add("is-visible");
    if (currentScrollY <= 180 || !isScrollingDown) button.classList.remove("is-visible");
    lastScrollY = currentScrollY;
    framePending = false;
  }

  window.addEventListener("scroll", () => {
    if (!framePending) {
      window.requestAnimationFrame(updateVisibility);
      framePending = true;
    }
  }, { passive: true });

  button.addEventListener("click", () => {
    playNavigationClick();
    contents.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function setupFooterEndButton() {
  const button = document.querySelector(".footer-end-button");
  const screen = document.querySelector("#death-logo-screen");
  const video = document.querySelector("#death-logo-video");
  if (!button || !screen || !video) return;

  const state = readAchievementState();

  button.addEventListener("click", () => {
    if (state.deathLogo) {
      document.querySelector("#welcome")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    screen.hidden = false;
    document.body.classList.add("secret-open");
    video.currentTime = 0;
    video.focus({ preventScroll: true });
  });

  video.addEventListener("ended", () => {
    state.deathLogo = true;
    writeAchievementState(state);
    showAchievementUnlock("death logo");
    window.setTimeout(() => window.location.reload(), 1700);
  });
}

function setupAchievements() {
  const trigger = document.querySelector(".achievement-trigger");
  const panel = document.querySelector("#achievement-panel");
  const close = document.querySelector(".achievement-close");
  const galleryPlus = document.querySelector("#gallery-plus");
  const boredScreen = document.querySelector("#bored-spam-screen");
  if (!trigger || !panel || !close || !galleryPlus || !boredScreen) return;

  const state = readAchievementState();
  const attentionLinks = [...document.querySelectorAll('a[href="#attention"]')];
  let attentionStreak = 0;

  function allUnlocked() {
    return state.boredSpam && state.deathLogo;
  }

  function updateAchievementUi() {
    Object.entries(state).forEach(([name, isUnlocked]) => {
      const card = document.querySelector(`[data-achievement-card="${name}"]`);
      if (!card) return;
      card.classList.toggle("is-unlocked", isUnlocked);
      const status = card.querySelector(".achievement-status");
      if (status) status.textContent = isUnlocked ? "unlocked" : "locked";
    });

    if (allUnlocked()) {
      galleryPlus.hidden = false;
      galleryPlus.classList.add("is-unlocked");
    }
  }

  function setPanelOpen(isOpen) {
    panel.hidden = !isOpen;
    trigger.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("secret-open", isOpen);
    if (isOpen) close.focus({ preventScroll: true });
  }

  function awardBoredSpam() {
    state.boredSpam = true;
    writeAchievementState(state);
    updateAchievementUi();
    showAchievementUnlock("bored spam");
  }

  function showBoredSpamScreen() {
    if (state.boredSpam || boredScreen.hidden === false) return;
    boredScreen.hidden = false;
    document.body.classList.add("secret-open");
    window.setTimeout(() => {
      awardBoredSpam();
      window.setTimeout(() => window.location.reload(), 200);
    }, 1500);
  }

  trigger.addEventListener("click", () => setPanelOpen(panel.hidden));
  close.addEventListener("click", () => setPanelOpen(false));
  panel.addEventListener("click", (event) => {
    if (event.target === panel) setPanelOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) setPanelOpen(false);
  });

  attentionLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (state.boredSpam) return;
      attentionStreak += 1;
      if (attentionStreak >= 3) {
        event.preventDefault();
        showBoredSpamScreen();
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (state.boredSpam) return;
    const interactive = event.target.closest("button, a, input, select, textarea");
    if (!interactive || attentionLinks.includes(interactive)) return;
    attentionStreak = 0;
  }, true);

  updateAchievementUi();
}

function setupHardwareDownload() {
  const links = [...document.querySelectorAll(".hardware-download")];
  if (!links.length) return;

  links.forEach((link) => link.addEventListener("click", async (event) => {
    event.preventDefault();
    const downloadName = link.dataset.downloadName || link.getAttribute("download") || "download";
    const originalLabel = link.textContent;
    link.setAttribute("aria-busy", "true");
    link.textContent = `PREPARING ${downloadName}`;

    try {
      const response = await fetch(link.href, { credentials: "omit" });
      if (!response.ok) throw new Error(`Download failed with ${response.status}`);
      const blobUrl = URL.createObjectURL(await response.blob());
      const download = document.createElement("a");
      download.href = blobUrl;
      download.download = downloadName;
      document.body.append(download);
      download.click();
      download.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (error) {
      window.location.href = link.href;
    } finally {
      link.removeAttribute("aria-busy");
      link.textContent = originalLabel;
    }
  }));
}

function setupPageLoader() {
  const loader = document.querySelector(".page-loader");
  if (!loader) return;

  let revealed = false;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    loader.classList.add("is-hidden");
  };
  const revealWhenReady = async () => {
    const fontReady = document.fonts?.ready ?? Promise.resolve();
    await Promise.race([
      fontReady,
      new Promise((resolve) => window.setTimeout(resolve, 1800)),
    ]);
    window.setTimeout(reveal, 180);
  };

  if (document.readyState === "complete") revealWhenReady();
  else window.addEventListener("load", revealWhenReady, { once: true });
  window.setTimeout(reveal, 2400);
}

function setupWarningState() {
  const warning = document.querySelector("#warning-state");
  const proceed = document.querySelector("#warning-proceed");
  const tutorial = document.querySelector("#tutorial-state");
  const tutorialProceed = document.querySelector("#tutorial-proceed");
  const streamerMode = document.querySelector("#streamer-mode-state");
  const streamerModeYes = document.querySelector("#streamer-mode-yes");
  const streamerModeNo = document.querySelector("#streamer-mode-no");
  if (!warning || !proceed || !tutorial || !tutorialProceed || !streamerMode || !streamerModeYes || !streamerModeNo) return;

  proceed.addEventListener("click", () => {
    warning.hidden = true;
    if (window.localStorage.getItem("olan-streamer-mode") !== null) {
      document.body.classList.add("has-proceeded");
      window.location.hash = "welcome";
      return;
    }
    tutorial.hidden = false;
  });

  tutorialProceed.addEventListener("click", () => {
    tutorial.hidden = true;
    streamerMode.hidden = false;
    streamerModeYes.focus();
  });

  function chooseStreamerMode(enabled) {
    window.localStorage.setItem("olan-streamer-mode", enabled ? "enabled" : "disabled");
    streamerMode.hidden = true;
    document.body.classList.add("has-proceeded");
    window.location.hash = "welcome";
  }

  streamerModeYes.addEventListener("click", () => chooseStreamerMode(true));
  streamerModeNo.addEventListener("click", () => chooseStreamerMode(false));
}

function setupGameoverTarget() {
  const targets = [...document.querySelectorAll("[data-gameover-target]")];
  if (!targets.length) return;

  let activeIndex = -1;
  function rotateTarget() {
    targets[activeIndex]?.classList.remove("is-gameover-target");
    activeIndex = (activeIndex + 1) % targets.length;
    targets[activeIndex].classList.add("is-gameover-target");
  }

  targets.forEach((target) => {
    target.addEventListener("click", (event) => {
      if (!target.classList.contains("is-gameover-target")) return;
      event.preventDefault();
      window.location.href = "./GameoverState.html";
    });
  });

  rotateTarget();
  window.setInterval(rotateTarget, 60_000);
}

renderVideos();
renderEnglishVlogs();
renderMyBrand();
renderEbooks();
applySymbolFontToText();
setupLazyVideos();
setupActiveContents();
setupSectionSearch();
setupScrollNav();
setupFooterEndButton();
setupAchievements();
setupHardwareDownload();
setupWarningState();
setupGameoverTarget();
setupPageLoader();
