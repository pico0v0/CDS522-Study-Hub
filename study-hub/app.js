(function () {
  "use strict";

  const STORAGE_KEY = "cds522_study_hub_v1";

  const state = {
    activeTab: "library", // "library" | "quizzes" | "mock" | "exam"
    langMode: "both", // "en" | "both" | "zh"
    activeDeckId: null,
    activeSlideNum: 1,
    readerGalleryMode: false,
    outlineCollapsed: false,
    activeQuizId: null,
    activeMockId: null,
    mockTimer: { running: false, secondsLeft: 7200, intervalId: null },
    quizFilter: "all", // "all" | "auto" | "ai" | "wrong"
    wrongOnlyInRunner: false,
    zhOverrides: {}, // key -> boolean
    activeBlankTarget: {}, // `${quizId}_${qId}` -> blankId
    lightbox: { open: false, deckId: null, slideNum: 1, src: "", title: "" },
    progress: loadProgress(),
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          reviewedSlides: parsed.reviewedSlides || {},
          quizAnswers: parsed.quizAnswers || {},
          quizChecked: parsed.quizChecked || {}, // `${quizId}_${qId}` -> { checked, correct }
          quizBestScores: parsed.quizBestScores || {},
          mockAnswers: parsed.mockAnswers || {},
          mockChecked: parsed.mockChecked || {},
        };
      }
    } catch (e) {
      console.warn("Failed to load localStorage:", e);
    }
    return {
      reviewedSlides: {},
      quizAnswers: {},
      quizChecked: {},
      quizBestScores: {},
      mockAnswers: {},
      mockChecked: {},
    };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (e) {
      console.warn("Failed to save localStorage:", e);
    }
  }

  function isZhShown(key) {
    if (Object.prototype.hasOwnProperty.call(state.zhOverrides, key)) {
      return state.zhOverrides[key];
    }
    return state.langMode !== "en";
  }

  function toggleZh(key) {
    state.zhOverrides[key] = !isZhShown(key);
    render();
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function getDeckById(id) {
    return (window.COURSE_DATA.decks || []).find((d) => d.id === id);
  }

  function getSlidesForDeck(id) {
    return (window.COURSE_DATA.deckSlides && window.COURSE_DATA.deckSlides[id]) || [];
  }

  function getQuizById(id) {
    return (window.COURSE_DATA.quizzes || []).find((q) => q.id === id);
  }

  // ==================== HEADER & GLOBAL EVENTS ====================
  function bindGlobalEvents() {
    document.getElementById("brandHomeBtn").addEventListener("click", () => {
      stopMockTimer();
      state.activeTab = "library";
      state.activeDeckId = null;
      state.activeQuizId = null;
      state.activeMockId = null;
      render();
    });

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        if (tab !== "mock") stopMockTimer();
        state.activeTab = tab;
        if (tab === "library") state.activeDeckId = state.activeDeckId;
        try {
          history.replaceState(null, "", "#" + tab);
        } catch (e) {}
        render();
      });
    });

    document.addEventListener("click", (e) => {
      const popBtn = e.target.closest && e.target.closest("[data-popout-guide]");
      if (popBtn) {
        window.open("index.html#guide", "_blank", "noopener");
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.langMode = btn.dataset.lang;
        state.zhOverrides = {};
        document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b === btn));
        render();
      });
    });

    // Global Search
    const searchInput = document.getElementById("globalSearchInput");
    const searchDropdown = document.getElementById("searchDropdown");

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchDropdown.classList.add("hidden");
        searchDropdown.innerHTML = "";
        return;
      }
      const results = [];
      const decks = window.COURSE_DATA.decks || [];
      for (const deck of decks) {
        const slides = getSlidesForDeck(deck.id);
        for (const s of slides) {
          const hay = `${s.title_en} ${s.title_zh} ${s.text_en} ${s.text_zh} ${s.keypoint_zh}`.toLowerCase();
          if (hay.includes(q)) {
            results.push({ deck, slide: s });
            if (results.length >= 25) break;
          }
        }
        if (results.length >= 25) break;
      }

      if (results.length === 0) {
        searchDropdown.innerHTML = `<div class="search-item"><div class="search-item-title">未找到匹配的课件内容</div><div class="search-item-snippet">试试搜索 3NF、BASE、JOIN、Vector、Lakehouse、Weak Entity 等关键词</div></div>`;
      } else {
        searchDropdown.innerHTML = results
          .map(
            (r, idx) => `
            <div class="search-item" data-search-idx="${idx}">
              <div class="search-item-meta">${escapeHtml(r.deck.code)} · 第 ${r.slide.slideNumber} 页</div>
              <div class="search-item-title">${escapeHtml(r.slide.title_zh)} — ${escapeHtml(r.slide.title_en)}</div>
              <div class="search-item-snippet">${escapeHtml(r.slide.keypoint_zh || r.slide.text_zh)}</div>
            </div>`
          )
          .join("");
        searchDropdown.querySelectorAll(".search-item").forEach((item) => {
          item.addEventListener("click", () => {
            const idx = Number(item.dataset.searchIdx);
            const hit = results[idx];
            if (!hit) return;
            searchDropdown.classList.add("hidden");
            openDeckSlide(hit.deck.id, hit.slide.slideNumber);
          });
        });
      }
      searchDropdown.classList.remove("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!document.getElementById("globalSearchBox").contains(e.target)) {
        searchDropdown.classList.add("hidden");
      }
    });

    // Lightbox modal
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightboxModal").addEventListener("click", (e) => {
      if (e.target.id === "lightboxModal") closeLightbox();
    });
    document.getElementById("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightboxNext").addEventListener("click", () => stepLightbox(1));

    // AI Modal
    document.getElementById("aiModalClose").addEventListener("click", () => {
      document.getElementById("aiModal").classList.add("hidden");
    });
    document.getElementById("aiModal").addEventListener("click", (e) => {
      if (e.target.id === "aiModal") document.getElementById("aiModal").classList.add("hidden");
    });
    document.getElementById("aiSelectAllBtn").addEventListener("click", () => {
      const ta = document.getElementById("aiPromptTextarea");
      ta.focus();
      ta.select();
    });
    document.getElementById("aiCopyAgainBtn").addEventListener("click", () => {
      const text = document.getElementById("aiPromptTextarea").value;
      copyTextRobust(text, (ok) => {
        document.getElementById("aiCopyStatus").textContent = ok
          ? "✓ 已复制到剪贴板！"
          : "请按 Ctrl+C 手动复制上方文本框内容";
      });
    });

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        document.getElementById("aiModal").classList.add("hidden");
        return;
      }
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (state.lightbox.open && state.lightbox.deckId) {
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }
      if (state.activeTab === "library" && state.activeDeckId && !state.readerGalleryMode) {
        if (e.key === "ArrowLeft") navigateSlide(-1);
        if (e.key === "ArrowRight") navigateSlide(1);
      }
    });
  }

  function openDeckSlide(deckId, slideNum) {
    state.activeTab = "library";
    state.activeDeckId = deckId;
    state.activeSlideNum = slideNum || 1;
    state.readerGalleryMode = false;
    markSlideReviewed(deckId, state.activeSlideNum, true, false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateSlide(delta) {
    const slides = getSlidesForDeck(state.activeDeckId);
    if (!slides.length) return;
    const next = Math.min(slides.length, Math.max(1, state.activeSlideNum + delta));
    if (next !== state.activeSlideNum) {
      state.activeSlideNum = next;
      markSlideReviewed(state.activeDeckId, next, true, false);
      render();
    }
  }

  function markSlideReviewed(deckId, slideNum, val, reRender = true) {
    if (!state.progress.reviewedSlides[deckId]) {
      state.progress.reviewedSlides[deckId] = {};
    }
    if (val) {
      state.progress.reviewedSlides[deckId][slideNum] = true;
    } else {
      delete state.progress.reviewedSlides[deckId][slideNum];
    }
    saveProgress();
    if (reRender) render();
  }

  function openLightbox(src, title, deckId = null, slideNum = 1) {
    state.lightbox = { open: true, deckId, slideNum, src, title };
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxTitle").textContent = title;
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");
    if (deckId) {
      prevBtn.classList.remove("hidden");
      nextBtn.classList.remove("hidden");
    } else {
      prevBtn.classList.add("hidden");
      nextBtn.classList.add("hidden");
    }
    document.getElementById("lightboxModal").classList.remove("hidden");
  }

  function closeLightbox() {
    state.lightbox.open = false;
    document.getElementById("lightboxModal").classList.add("hidden");
  }

  function stepLightbox(delta) {
    if (!state.lightbox.deckId) return;
    const slides = getSlidesForDeck(state.lightbox.deckId);
    const next = Math.min(slides.length, Math.max(1, state.lightbox.slideNum + delta));
    const slide = slides[next - 1];
    if (!slide) return;
    state.lightbox.slideNum = next;
    state.activeSlideNum = next;
    markSlideReviewed(state.lightbox.deckId, next, true, false);
    document.getElementById("lightboxImg").src = slide.image;
    document.getElementById("lightboxTitle").textContent = `${getDeckById(state.lightbox.deckId).code} · 第 ${next} / ${slides.length} 页 · ${slide.title_zh}`;
    render();
  }

  function copyTextRobust(text, callback) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => callback(true),
        () => fallbackCopy(text, callback)
      );
    } else {
      fallbackCopy(text, callback);
    }
  }

  function fallbackCopy(text, callback) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      callback(ok);
    } catch (e) {
      callback(false);
    }
  }

  // ==================== MAIN RENDER ====================
  function render() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
    });

    const main = document.getElementById("appMain");
    if (state.activeTab === "library") {
      if (state.activeDeckId) {
        renderDeckReader(main);
      } else {
        renderLibraryShelf(main);
      }
    } else if (state.activeTab === "quizzes") {
      if (state.activeQuizId) {
        renderQuizRunner(main);
      } else {
        renderQuizCatalog(main);
      }
    } else if (state.activeTab === "mock") {
      if (state.activeMockId) {
        renderMockRunner(main);
      } else {
        renderMockCatalog(main);
      }
    } else if (state.activeTab === "exam") {
      renderExamOverview(main);
    } else if (state.activeTab === "guide") {
      renderOpenBookGuide(main);
    }
  }

  const MASCOT_TIPS = [
    "GUIDE_UPDATE_BANNER",
    "记住：函数依赖 X → Y 不可逆（1NF 下单列主键自动满足 2NF）！",
    "Part 2 简答必须少于 6 句话（3-4 句最稳）！",
    "SQL 顺序：FROM → WHERE → GROUP BY → HAVING → SELECT！",
    "OLTP 用 3NF + 索引；OLAP 用反规范化表！",
    "MongoDB 1:N：有界数组嵌套，无界放子侧引用！",
    "多跳防欺诈选图库 Neo4j，语义检索选 Vector / pgvector！",
  ];
  let mascotTipIdx = 0;

  function buildMascotBubbleHtml(idx, guideMeta) {
    if (idx === 0) {
      const ver = escapeHtml((guideMeta && guideMeta.version) || "v2.3");
      const upd = escapeHtml((guideMeta && guideMeta.updatedAt) || "2026-12-08 13:53");
      return `
        <div>🖨️ <strong>开卷速查宝典已更新最新 16 页省纸打印版！</strong></div>
        <div class="mascot-ver-row">
          <span class="mascot-ver-tag">${ver}</span>
          <span>更新：${upd}</span>
          <a href="#guide" class="mascot-guide-link" id="mascotJumpGuideBtn">查看/下载 →</a>
        </div>
      `;
    }
    return escapeHtml(MASCOT_TIPS[idx]);
  }

  // ==================== LIBRARY SHELF ====================
  function renderLibraryShelf(container) {
    const decks = window.COURSE_DATA.decks || [];
    const guideMeta = window.COURSE_DATA.openBookGuideMeta || null;
    const featured = decks.find((d) => d.id === "exam_review");
    const regularDecks = decks.filter((d) => d.id !== "exam_review");

    let totalSlides = 0;
    let totalReviewed = 0;
    decks.forEach((d) => {
      totalSlides += d.slideCount;
      totalReviewed += Object.keys(state.progress.reviewedSlides[d.id] || {}).length;
    });

    let html = `
      <div class="section-head">
        <div>
          <h2>📚 课程课件图书馆（共 ${decks.length} 份课件 · ${totalSlides} 页）</h2>
          <p>每份课件均可翻页阅读、画廊总览、全屏放大，且每页旁均配有完整中文翻译与核心考点提炼。</p>
        </div>
        <div class="library-head-right">
          <div class="badge badge-teal" style="font-size:13px; padding:6px 12px;">
            已浏览进度：${totalReviewed} / ${totalSlides} 页 (${totalSlides ? Math.round((totalReviewed / totalSlides) * 100) : 0}%)
          </div>
          <div class="mascot-corner" id="mascotCornerBtn" role="button" tabindex="0" title="点击切换考前小贴士！">
            <div class="mascot-bubble" id="mascotBubble">${buildMascotBubbleHtml(mascotTipIdx, guideMeta)}</div>
            <img class="mascot-sprite" src="assets/gemini_mascot_pixel.png" alt="Gemini 像素看板娘" />
          </div>
        </div>
      </div>
    `;

    if (featured) {
      const revCount = Object.keys(state.progress.reviewedSlides[featured.id] || {}).length;
      html += `
        <div class="featured-deck-banner">
          <div class="featured-cover" data-open-deck="${featured.id}">
            <img src="${escapeHtml(featured.coverImage)}" alt="${escapeHtml(featured.title_en)}" />
          </div>
          <div class="featured-info">
            <div>
              <span class="badge badge-gold">⭐ 期末总复习必看 · ${featured.slideCount} 页</span>
              <h3>${escapeHtml(featured.title_zh)} <span class="muted" style="font-weight:500;font-size:14px;">(${escapeHtml(featured.title_en)})</span></h3>
              <p class="muted" style="margin:6px 0 0; font-size:13.5px;">${escapeHtml(featured.description_zh)}</p>
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
              <span class="muted" style="font-size:12.5px;">已学习 ${revCount} / ${featured.slideCount} 页</span>
              <div style="display:flex; gap:8px;">
                <button class="btn btn-secondary" id="jumpExamOverviewBtn">查看考纲拆解</button>
                <button class="btn btn-primary" data-open-deck="${featured.id}">📖 进入阅读复习 PPT</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    html += `<div class="deck-grid">`;
    for (const d of regularDecks) {
      const revCount = Object.keys(state.progress.reviewedSlides[d.id] || {}).length;
      const pct = d.slideCount ? Math.round((revCount / d.slideCount) * 100) : 0;
      const prioClass =
        d.priority === "high" ? "badge-crimson" : d.priority === "medium-high" ? "badge-gold" : "badge-gray";
      html += `
        <article class="deck-card" data-open-deck="${d.id}">
          <div class="deck-thumb">
            <img src="${escapeHtml(d.coverImage)}" alt="${escapeHtml(d.title_en)}" loading="lazy" />
            <span class="deck-chapter-pill">${escapeHtml(d.code)} · ${d.slideCount} 页</span>
          </div>
          <div class="deck-body">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
              <span class="badge ${prioClass}">${escapeHtml(d.priorityLabel_zh)}</span>
              <span class="muted" style="font-size:12px;">${revCount}/${d.slideCount} 页</span>
            </div>
            <h3 class="deck-title-zh">${escapeHtml(d.title_zh)}</h3>
            <p class="deck-title-en">${escapeHtml(d.title_en)}</p>
            <p class="deck-desc">${escapeHtml(d.description_zh)}</p>
            <div>
              <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          </div>
        </article>
      `;
    }
    html += `</div>`;

    container.innerHTML = html;

    container.querySelectorAll("[data-open-deck]").forEach((el) => {
      el.addEventListener("click", () => openDeckSlide(el.dataset.openDeck, 1));
    });
    const ovBtn = document.getElementById("jumpExamOverviewBtn");
    if (ovBtn) {
      ovBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.activeTab = "exam";
        render();
      });
    }
    const mascotBtn = document.getElementById("mascotCornerBtn");
    if (mascotBtn) {
      const bindJumpLink = () => {
        const jump = document.getElementById("mascotJumpGuideBtn");
        if (jump) {
          jump.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            stopMockTimer();
            state.activeTab = "guide";
            try {
              history.replaceState(null, "", "#guide");
            } catch (err) {}
            render();
          });
        }
      };
      bindJumpLink();
      const cycleTip = () => {
        mascotTipIdx = (mascotTipIdx + 1) % MASCOT_TIPS.length;
        const b = document.getElementById("mascotBubble");
        if (b) {
          b.innerHTML = buildMascotBubbleHtml(mascotTipIdx, guideMeta);
          bindJumpLink();
        }
      };
      mascotBtn.addEventListener("click", cycleTip);
      mascotBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          cycleTip();
        }
      });
    }
  }

  // ==================== DECK READER ====================
  function renderDeckReader(container) {
    const deck = getDeckById(state.activeDeckId);
    const slides = getSlidesForDeck(state.activeDeckId);
    if (!deck || !slides.length) {
      state.activeDeckId = null;
      renderLibraryShelf(container);
      return;
    }

    const slideIdx = Math.min(slides.length, Math.max(1, state.activeSlideNum));
    state.activeSlideNum = slideIdx;
    const slide = slides[slideIdx - 1];
    const reviewedMap = state.progress.reviewedSlides[deck.id] || {};
    const isReviewed = !!reviewedMap[slide.slideNumber];
    const slideZhKey = `slide:${deck.id}:${slide.slideNumber}`;
    const showZh = isZhShown(slideZhKey);

    let html = `
      <div class="reader-topbar">
        <div class="reader-title-group">
          <button class="btn btn-sm btn-secondary" id="backToLibraryBtn">← 返回图书馆</button>
          <div>
            <h2>${escapeHtml(deck.code)} · ${escapeHtml(deck.title_zh)}</h2>
            <span class="muted" style="font-size:12px;">${escapeHtml(deck.title_en)}</span>
          </div>
        </div>
        <div class="reader-controls">
          <button class="btn btn-sm" id="toggleOutlineBtn">${state.outlineCollapsed ? "显示目录" : "收起目录"}</button>
          <button class="btn btn-sm ${state.readerGalleryMode ? "btn-primary" : ""}" id="toggleGalleryBtn">
            ${state.readerGalleryMode ? "返回单页阅读" : "画廊总览"}
          </button>
          <button class="btn btn-sm" id="prevSlideBtn" ${slideIdx <= 1 ? "disabled" : ""}>← 上一页</button>
          <span style="font-weight:700; font-size:13px; min-width:64px; text-align:center;">${slideIdx} / ${slides.length}</span>
          <button class="btn btn-sm" id="nextSlideBtn" ${slideIdx >= slides.length ? "disabled" : ""}>下一页 →</button>
        </div>
      </div>
    `;

    if (state.readerGalleryMode) {
      html += `<div class="gallery-grid">`;
      for (const s of slides) {
        html += `
          <div class="gallery-card ${s.slideNumber === slideIdx ? "current" : ""}" data-jump-slide="${s.slideNumber}">
            <img src="${escapeHtml(s.image)}" alt="Slide ${s.slideNumber}" loading="lazy" />
            <div class="gallery-card-meta">
              <div class="g-num">P${s.slideNumber} ${reviewedMap[s.slideNumber] ? "✓" : ""}</div>
              <div style="font-weight:600;">${escapeHtml(s.title_zh)}</div>
              <div class="muted" style="font-size:11px;">${escapeHtml(s.title_en)}</div>
            </div>
          </div>
        `;
      }
      html += `</div>`;
      container.innerHTML = html;
      bindReaderTopControls();
      container.querySelectorAll("[data-jump-slide]").forEach((card) => {
        card.addEventListener("click", () => {
          state.activeSlideNum = Number(card.dataset.jumpSlide);
          state.readerGalleryMode = false;
          markSlideReviewed(deck.id, state.activeSlideNum, true, false);
          render();
        });
      });
      return;
    }

    html += `<div class="reader-layout ${state.outlineCollapsed ? "no-outline" : ""}">`;

    if (!state.outlineCollapsed) {
      html += `<aside class="outline-panel"><div class="outline-header">课件目录 (${Object.keys(reviewedMap).length}/${slides.length} 已看)</div>`;
      for (const s of slides) {
        const active = s.slideNumber === slideIdx ? "active" : "";
        const chk = reviewedMap[s.slideNumber] ? "✓" : "";
        const mainTitle = state.langMode === "en" ? s.title_en : s.title_zh;
        const subTitle = state.langMode === "en" ? s.title_zh : s.title_en;
        html += `
          <div class="outline-item ${active}" data-select-slide="${s.slideNumber}">
            <span class="outline-num">${s.slideNumber}</span>
            <div class="outline-titles">
              <div class="t-main" title="${escapeHtml(mainTitle)}">${escapeHtml(mainTitle)}</div>
              <div class="t-sub" title="${escapeHtml(subTitle)}">${escapeHtml(subTitle)}</div>
            </div>
            <span class="outline-check">${chk}</span>
          </div>
        `;
      }
      html += `</aside>`;
    }

    // Center Slide Stage
    html += `
      <section class="slide-stage">
        <div class="slide-image-frame" id="zoomSlideBtn" title="点击全屏放大查看课件原图">
          <img src="${escapeHtml(slide.image)}" alt="${escapeHtml(slide.title_en)}" />
        </div>
        <div class="slide-stage-footer">
          <div style="display:flex; gap:8px; align-items:center;">
            <button class="btn btn-sm" id="zoomBtn2">🔍 放大原图</button>
            <button class="btn btn-sm ${isReviewed ? "btn-teal" : ""}" id="toggleReviewedBtn">
              ${isReviewed ? "✓ 已掌握本页" : "○ 标记已掌握"}
            </button>
          </div>
          <span class="muted" style="font-size:12px;">快捷键：← / → 翻页</span>
        </div>
      </section>
    `;

    // Right Bilingual Notes & Translation Panel
    html += `
      <aside class="notes-panel">
        <div class="notes-head">
          <div>
            <h3>${state.langMode === "zh" ? escapeHtml(slide.title_zh) : escapeHtml(slide.title_en)}</h3>
            ${
              showZh && state.langMode !== "zh"
                ? `<p class="en-sub" style="color:var(--blue); font-weight:600;">${escapeHtml(slide.title_zh)}</p>`
                : state.langMode === "zh"
                ? `<p class="en-sub">${escapeHtml(slide.title_en)}</p>`
                : ""
            }
          </div>
          <button class="btn-translate ${showZh ? "active" : ""}" id="toggleSlideZhBtn">
            🌐 ${showZh ? "隐藏中文" : "翻译本页"}
          </button>
        </div>

        ${
          showZh
            ? `
            <div class="keypoint-box">
              <strong>💡 核心考点提炼</strong>
              ${escapeHtml(slide.keypoint_zh)}
            </div>
            <div>
              <div class="trans-block-label">
                <span>中文完整翻译</span>
                <span class="badge badge-blue">Slide ${slide.slideNumber}</span>
              </div>
              <div class="trans-block">${escapeHtml(slide.text_zh)}</div>
            </div>
          `
            : `<div class="muted" style="font-size:13px; padding:6px 0;">当前处于英文原文模式，点击右上角 <strong>「🌐 翻译本页」</strong> 即可显示完整中文翻译与考点提炼。</div>`
        }

        <details class="en-raw-details" ${!showZh || state.langMode === "en" ? "open" : ""}>
          <summary>📄 英文原版提取文本（便于检索与复制术语）</summary>
          <div class="en-raw-body">${escapeHtml(slide.text_en)}</div>
        </details>
      </aside>
    `;

    html += `</div>`;
    container.innerHTML = html;

    bindReaderTopControls();
    container.querySelectorAll("[data-select-slide]").forEach((el) => {
      el.addEventListener("click", () => {
        state.activeSlideNum = Number(el.dataset.selectSlide);
        markSlideReviewed(deck.id, state.activeSlideNum, true, false);
        render();
      });
    });

    const zoomFn = () =>
      openLightbox(slide.image, `${deck.code} · 第 ${slide.slideNumber} / ${slides.length} 页 · ${slide.title_zh}`, deck.id, slide.slideNumber);
    document.getElementById("zoomSlideBtn").addEventListener("click", zoomFn);
    document.getElementById("zoomBtn2").addEventListener("click", zoomFn);

    document.getElementById("toggleReviewedBtn").addEventListener("click", () => {
      markSlideReviewed(deck.id, slide.slideNumber, !isReviewed, true);
    });

    document.getElementById("toggleSlideZhBtn").addEventListener("click", () => {
      toggleZh(slideZhKey);
    });
  }

  function bindReaderTopControls() {
    document.getElementById("backToLibraryBtn").addEventListener("click", () => {
      state.activeDeckId = null;
      render();
    });
    document.getElementById("toggleOutlineBtn").addEventListener("click", () => {
      state.outlineCollapsed = !state.outlineCollapsed;
      render();
    });
    document.getElementById("toggleGalleryBtn").addEventListener("click", () => {
      state.readerGalleryMode = !state.readerGalleryMode;
      render();
    });
    document.getElementById("prevSlideBtn").addEventListener("click", () => navigateSlide(-1));
    document.getElementById("nextSlideBtn").addEventListener("click", () => navigateSlide(1));
  }

  // ==================== QUIZ CATALOG ====================
  function getQuizStats(quiz) {
    let answered = 0;
    let checked = 0;
    let correct = 0;
    let wrong = 0;
    let autoTotal = 0;

    for (const q of quiz.questions) {
      const k = `${quiz.id}_${q.id}`;
      const ans = state.progress.quizAnswers[k];
      if (hasUserAnswer(q, ans)) answered++;
      if (q.type !== "open_ai") {
        autoTotal++;
        const st = state.progress.quizChecked[k];
        if (st && st.checked) {
          checked++;
          if (st.correct) correct++;
          else wrong++;
        }
      }
    }
    return { total: quiz.questions.length, autoTotal, answered, checked, correct, wrong };
  }

  function hasUserAnswer(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (q.type === "mcq") return ans !== "";
    if (q.type === "tf") return ans === true || ans === false;
    if (q.type === "multi") return Array.isArray(ans) && ans.length > 0;
    if (q.type === "fill" || q.type === "open_ai") return String(ans).trim().length > 0;
    if (q.type === "wordbank") return ans && Object.keys(ans).length > 0;
    if (q.type === "sql_table") {
      return ans && Array.isArray(ans.rows) && ans.rows.some((r) => r.some((c) => String(c).trim() !== ""));
    }
    return false;
  }

  function renderQuizCatalog(container) {
    const quizzes = window.COURSE_DATA.quizzes || [];
    const filtered = quizzes.filter((qz) => {
      if (state.quizFilter === "auto") return qz.mode === "auto";
      if (state.quizFilter === "ai") return qz.mode === "ai";
      if (state.quizFilter === "wrong") return getQuizStats(qz).wrong > 0;
      return true;
    });

    let totalQ = 0;
    let totalCorrect = 0;
    let totalAuto = 0;
    quizzes.forEach((qz) => {
      const st = getQuizStats(qz);
      totalQ += st.total;
      totalAuto += st.autoTotal;
      totalCorrect += st.correct;
    });

    let html = `
      <div class="section-head">
        <div>
          <h2>📝 原有 Quiz 重做中心（共 ${quizzes.length} 套 · ${totalQ} 题）</h2>
          <p>支持全部重做：有明确答案的题型（选择、多选、判断、填空、拖拽词库、SQL手推结果表）自动判分；开放画图/设计题一键复制发送给 AI 批改。每道题、答案与解析旁均提供独立翻译开关。</p>
        </div>
        <div class="badge badge-teal" style="font-size:13px; padding:6px 12px;">
          客观/SQL自动判题已对：${totalCorrect} / ${totalAuto} 题
        </div>
      </div>

      <div class="filter-bar">
        <button class="filter-pill ${state.quizFilter === "all" ? "active" : ""}" data-qfilter="all">全部 (${quizzes.length} 套)</button>
        <button class="filter-pill ${state.quizFilter === "auto" ? "active" : ""}" data-qfilter="auto">✅ 自动判题 (8 套)</button>
        <button class="filter-pill ${state.quizFilter === "ai" ? "active" : ""}" data-qfilter="ai">🤖 无固定答案 · AI 批改 (3 套)</button>
        <button class="filter-pill ${state.quizFilter === "wrong" ? "active" : ""}" data-qfilter="wrong">❌ 有错题的试卷</button>
      </div>
    `;

    if (filtered.length === 0) {
      html += `<div class="question-card"><p class="muted" style="margin:0;">当前筛选条件下暂无试卷（例如暂未产生错题）。</p></div>`;
    } else {
      html += `<div class="quiz-grid">`;
      for (const qz of filtered) {
        const st = getQuizStats(qz);
        const modeBadge =
          qz.mode === "ai"
            ? `<span class="badge badge-purple">🤖 AI 批改开放题</span>`
            : `<span class="badge badge-teal">✅ 自动判题</span>`;
        const deck = getDeckById(qz.deckRef);
        const deckBadge = deck ? `<span class="badge badge-gray">${escapeHtml(deck.code)}</span>` : "";

        html += `
          <article class="quiz-card">
            <div class="quiz-card-top">
              <div style="display:flex; gap:6px; flex-wrap:wrap;">${modeBadge}${deckBadge}</div>
              <span class="muted" style="font-size:12px;">${st.total} 题</span>
            </div>
            <div>
              <h3>${escapeHtml(qz.title_zh)}</h3>
              <p class="muted" style="margin:2px 0 0; font-size:12.5px;">${escapeHtml(qz.title_en)}</p>
            </div>
            <p class="muted" style="margin:0; font-size:13px;">${escapeHtml(qz.description_zh)}</p>
            <div style="font-size:12.5px; color:var(--ink-muted);">
              来源：<code>${escapeHtml(qz.sourceFile)}</code>
              ${
                qz.mode === "auto"
                  ? `<br/>当前进度：已作答 ${st.answered}/${st.total} · 已判分对 ${st.correct} / 错 ${st.wrong}`
                  : `<br/>当前进度：已草拟作答 ${st.answered}/${st.total}`
              }
            </div>
            <div class="quiz-card-actions">
              <button class="btn btn-sm btn-ghost" data-reset-quiz="${qz.id}">🔄 重置</button>
              <button class="btn btn-sm btn-primary" data-open-quiz="${qz.id}">
                ${st.answered > 0 ? "继续 / 重做本套 →" : "开始做题 →"}
              </button>
            </div>
          </article>
        `;
      }
      html += `</div>`;
    }

    container.innerHTML = html;

    container.querySelectorAll("[data-qfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizFilter = btn.dataset.qfilter;
        render();
      });
    });

    container.querySelectorAll("[data-open-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeQuizId = btn.dataset.openQuiz;
        state.wrongOnlyInRunner = false;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    container.querySelectorAll("[data-reset-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => {
        resetQuizProgress(btn.dataset.resetQuiz);
      });
    });
  }

  function resetQuizProgress(quizId) {
    const qz = getQuizById(quizId);
    if (!qz) return;
    for (const q of qz.questions) {
      const k = `${quizId}_${q.id}`;
      delete state.progress.quizAnswers[k];
      delete state.progress.quizChecked[k];
    }
    state.wrongOnlyInRunner = false;
    saveProgress();
    showToast("已重置本套题作答记录，可以重新开始！");
    render();
  }

  // ==================== QUIZ RUNNER ====================
  function renderQuizRunner(container) {
    const qz = getQuizById(state.activeQuizId);
    if (!qz) {
      state.activeQuizId = null;
      renderQuizCatalog(container);
      return;
    }

    const st = getQuizStats(qz);
    const titleZhKey = `quiz_title:${qz.id}`;
    const showTitleZh = isZhShown(titleZhKey);

    let questionsToShow = qz.questions;
    if (state.wrongOnlyInRunner) {
      questionsToShow = qz.questions.filter((q) => {
        const chk = state.progress.quizChecked[`${qz.id}_${q.id}`];
        return chk && chk.checked && !chk.correct;
      });
    }

    let html = `
      <div class="quiz-runner-header">
        <div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
            <button class="btn btn-sm btn-secondary" id="backToQuizListBtn">← 返回 Quiz 列表</button>
            ${
              qz.mode === "ai"
                ? `<span class="badge badge-purple">🤖 本套无唯一标准答案 · 支持一键发送给 AI 批改</span>`
                : `<span class="badge badge-teal">✅ 自动判分 (${st.correct}/${st.autoTotal} 正确)</span>`
            }
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <h2 style="margin:0; font-size:20px;">${escapeHtml(qz.title_en)}</h2>
            <button class="btn-translate ${showTitleZh ? "active" : ""}" data-toggle-zh="${titleZhKey}">🌐 ${showTitleZh ? "隐藏中文" : "译 标题"}</button>
          </div>
          ${showTitleZh ? `<p style="margin:4px 0 0; color:var(--blue); font-weight:600;">${escapeHtml(qz.title_zh)} — ${escapeHtml(qz.description_zh)}</p>` : `<p class="muted" style="margin:4px 0 0; font-size:13px;">${escapeHtml(qz.description_en)}</p>`}
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${qz.mode === "auto" ? `<button class="btn btn-primary" id="submitAllQuizBtn">✔ 提交整套判分</button>` : ""}
          ${
            st.wrong > 0
              ? `<button class="btn ${state.wrongOnlyInRunner ? "btn-primary" : "btn-danger"}" id="toggleWrongOnlyBtn">
                  ${state.wrongOnlyInRunner ? "显示全部题目" : `🎯 仅重做错题 (${st.wrong})`}
                 </button>`
              : ""
          }
          <button class="btn btn-secondary" id="resetCurrentQuizBtn">🔄 重做整套题</button>
          <button class="btn btn-secondary" data-popout-guide="1">📖 新窗口查宝典</button>
        </div>
      </div>
    `;

    // Optional collapsible context (Health Insurance Rules 1-11 for quiz3_2 & quiz3_3)
    if (qz.context_en) {
      const ctxKey = `quiz_ctx:${qz.id}`;
      const showCtxZh = isZhShown(ctxKey);
      html += `
        <details class="quiz-context-card" open>
          <summary>📋 案例背景业务规则（Health Insurance Case Study Rules 1–11）</summary>
          <div style="margin-top:10px;">
            <div style="display:flex; justify-content:flex-end; margin-bottom:6px;">
              <button class="btn-translate ${showCtxZh ? "active" : ""}" data-toggle-zh="${ctxKey}">🌐 ${showCtxZh ? "隐藏中文" : "译 背景规则"}</button>
            </div>
            <div style="white-space:pre-wrap; font-size:13.5px;">${escapeHtml(qz.context_en)}</div>
            ${showCtxZh ? `<div class="zh-sub-box" style="font-size:13.5px;">${escapeHtml(qz.context_zh)}</div>` : ""}
          </div>
        </details>
      `;
    }

    if (questionsToShow.length === 0) {
      html += `<div class="question-card"><p>当前没有错题啦！点击右上角「显示全部题目」或「重做整套题」。</p></div>`;
    } else {
      for (const q of questionsToShow) {
        html += renderQuestionCard(qz, q);
      }
    }

    container.innerHTML = html;
    bindQuizRunnerEvents(container, qz);
  }

  function renderQuestionCard(qz, q) {
    const k = `${qz.id}_${q.id}`;
    const userAns = state.progress.quizAnswers[k];
    const checkState = state.progress.quizChecked[k] || { checked: false, correct: false, showAnswer: false };
    const stemKey = `q_stem:${k}`;
    const ansKey = `q_ans:${k}`;
    const expKey = `q_exp:${k}`;
    const showStemZh = isZhShown(stemKey);
    const showAnsZh = isZhShown(ansKey);
    const showExpZh = isZhShown(expKey);

    let cardClass = "question-card";
    if (q.type === "open_ai") cardClass += " state-ai";
    else if (checkState.checked) cardClass += checkState.correct ? " state-correct" : " state-wrong";

    const typeLabels = {
      mcq: "单选题 MC",
      multi: "多选题 Multi-Select",
      tf: "判断题 True/False",
      fill: "填空题 Fill in Blank",
      wordbank: "拖拽/点击词库填空",
      sql_table: "SQL 手推结果表",
      open_ai: "开放题 · AI 批改",
    };

    let html = `<article class="${cardClass}" data-qid="${q.id}">`;
    html += `
      <div class="q-header">
        <div class="q-header-left">
          <span class="q-num">Question ${q.number}</span>
          <span class="badge ${q.type === "open_ai" ? "badge-purple" : "badge-gray"}">${typeLabels[q.type] || q.type}</span>
          ${
            checkState.checked && q.type !== "open_ai"
              ? checkState.correct
                ? `<span class="badge badge-teal">✓ 正确</span>`
                : `<span class="badge badge-crimson">✗ 有误</span>`
              : ""
          }
        </div>
        <button class="btn-translate ${showStemZh ? "active" : ""}" data-toggle-zh="${stemKey}">
          🌐 ${showStemZh ? "隐藏中文" : "译 题目"}
        </button>
      </div>
    `;

    // Prompt EN + ZH
    if (state.langMode === "zh") {
      html += `<div class="q-stem">${escapeHtml(q.prompt_zh)}</div>`;
      html += `<div class="muted" style="font-size:13px; margin-bottom:10px; white-space:pre-wrap;">${escapeHtml(q.prompt_en)}</div>`;
    } else {
      html += `<div class="q-stem">${escapeHtml(q.prompt_en)}</div>`;
      if (showStemZh) {
        html += `<div class="q-stem-zh">${escapeHtml(q.prompt_zh)}</div>`;
      }
    }

    if (q.note_en || q.note_zh) {
      html += `<div class="q-note-banner">⚠️ ${escapeHtml(showStemZh ? q.note_zh : q.note_en)}</div>`;
    }

    if (q.image && q.type !== "sql_table") {
      html += `
        <div class="q-diagram" data-zoom-img="${escapeHtml(q.image)}" data-zoom-title="Question ${q.number}">
          <img src="${escapeHtml(q.image)}" alt="Question ${q.number} Diagram" />
        </div>
      `;
    }

    // Type-specific interactive widget
    if (q.type === "mcq") {
      html += `<div class="options-list">`;
      for (const opt of q.options) {
        const selected = userAns === opt.key;
        let cls = "option-item";
        if (selected) cls += " selected";
        if (checkState.checked) {
          if (opt.key === q.correct) cls += " opt-correct";
          else if (selected && opt.key !== q.correct) cls += " opt-wrong";
        }
        html += `
          <label class="${cls}">
            <input type="radio" name="q_${k}" value="${escapeHtml(opt.key)}" ${selected ? "checked" : ""} data-mcq="${k}" />
            <div class="option-text">
              <div><strong>${escapeHtml(opt.key.toUpperCase())}.</strong> ${escapeHtml(opt.text_en)}</div>
              ${showStemZh ? `<div class="option-zh">${escapeHtml(opt.text_zh)}</div>` : ""}
            </div>
          </label>
        `;
      }
      html += `</div>`;
    } else if (q.type === "multi") {
      const selectedArr = Array.isArray(userAns) ? userAns : [];
      html += `<div class="options-list">`;
      for (const opt of q.options) {
        const selected = selectedArr.includes(opt.key);
        let cls = "option-item";
        if (selected) cls += " selected";
        if (checkState.checked) {
          if (q.correct.includes(opt.key)) cls += " opt-correct";
          else if (selected && !q.correct.includes(opt.key)) cls += " opt-wrong";
        }
        html += `
          <label class="${cls}">
            <input type="checkbox" value="${escapeHtml(opt.key)}" ${selected ? "checked" : ""} data-multi="${k}" />
            <div class="option-text">
              <div><strong>${escapeHtml(opt.key.toUpperCase())}.</strong> ${escapeHtml(opt.text_en)}</div>
              ${showStemZh ? `<div class="option-zh">${escapeHtml(opt.text_zh)}</div>` : ""}
            </div>
          </label>
        `;
      }
      html += `</div>`;
    } else if (q.type === "tf") {
      const opts = [
        { val: true, en: "True", zh: "正确 (True)" },
        { val: false, en: "False", zh: "错误 (False)" },
      ];
      html += `<div class="options-list" style="flex-direction:row; flex-wrap:wrap;">`;
      for (const o of opts) {
        const selected = userAns === o.val;
        let cls = "option-item";
        if (selected) cls += " selected";
        if (checkState.checked) {
          if (q.correct === o.val) cls += " opt-correct";
          else if (selected && q.correct !== o.val) cls += " opt-wrong";
        }
        html += `
          <label class="${cls}" style="min-width:160px; flex:1;">
            <input type="radio" name="q_${k}" value="${o.val}" ${selected ? "checked" : ""} data-tf="${k}" />
            <div class="option-text">
              <div><strong>${o.en}</strong></div>
              ${showStemZh ? `<div class="option-zh">${o.zh}</div>` : ""}
            </div>
          </label>
        `;
      }
      html += `</div>`;
    } else if (q.type === "fill") {
      const val = userAns || "";
      html += `
        <div class="fill-input-row">
          <input type="text" class="fill-input" value="${escapeHtml(val)}" placeholder="请输入英文关键词..." data-fill="${k}" />
        </div>
      `;
    } else if (q.type === "wordbank") {
      html += renderWordBankWidget(qz.id, q, k, userAns || {}, checkState);
    } else if (q.type === "sql_table") {
      html += renderSqlTableWidget(qz.id, q, k, userAns, checkState);
    } else if (q.type === "open_ai") {
      const val = userAns || "";
      html += `
        <div class="ai-notice-box">
          <span>🤖 <strong>提示：</strong>本题属于开放性画图/建模设计题，没有唯一标准答案。作答后请点击下方按钮发送给 AI 助教批改！</span>
          <button class="btn btn-sm btn-ai" data-ai-grade="${k}">📋 一键复制【题目 + 我的答案】发送给 AI 批改</button>
        </div>
        <textarea class="open-answer-textarea" data-open-text="${k}" placeholder="在此用英文（或中英混写草稿）写下你的实体、关系、基数或表结构设计（如表名、PK、FK），然后点击上方「发送给 AI 批改」...">${escapeHtml(val)}</textarea>
      `;
    }

    // Action Buttons
    html += `<div class="q-actions-row">`;
    if (q.type !== "open_ai") {
      html += `<button class="btn btn-sm btn-primary" data-check-one="${k}">✔ 检查本题</button>`;
      html += `<button class="btn btn-sm btn-secondary" data-toggle-ans="${k}">${checkState.showAnswer ? "隐藏答案与解析" : "查看答案与解析"}</button>`;
      if (q.type === "sql_table") {
        html += `<button class="btn btn-sm btn-ai" data-ai-grade="${k}">🤖 复制给 AI 批改</button>`;
      }
    } else {
      html += `<button class="btn btn-sm btn-ai" data-ai-grade="${k}">🤖 复制给 AI 批改</button>`;
      html += `<button class="btn btn-sm btn-secondary" data-toggle-ans="${k}">${checkState.showAnswer ? "隐藏参考思路" : "查看参考思路 / 自查要点"}</button>`;
    }
    html += `</div>`;

    // Feedback Banner
    if (checkState.checked && q.type !== "open_ai") {
      html += checkState.correct
        ? `<div class="feedback-banner ok">✓ 回答正确！</div>`
        : `<div class="feedback-banner bad">✗ 回答有误，请查看下方标准答案与解析。</div>`;
    }

    // Answer & Explanation Boxes (with independent [译] buttons!)
    const shouldShowDetails = checkState.checked || checkState.showAnswer;
    if (shouldShowDetails) {
      html += `
        <div class="answer-panel">
          <div class="panel-head-inline">
            <strong>${q.type === "open_ai" ? "📌 参考思路 / 自查要点 (Rubric)" : "✅ 标准答案 (Answer)"}</strong>
            <button class="btn-translate ${showAnsZh ? "active" : ""}" data-toggle-zh="${ansKey}">🌐 ${showAnsZh ? "隐藏中文" : "译 答案"}</button>
          </div>
          <div style="white-space:pre-wrap;">${escapeHtml(q.type === "open_ai" ? q.rubric_en || q.answer_en : q.answer_en)}</div>
          ${showAnsZh ? `<div class="zh-sub-box">${escapeHtml(q.type === "open_ai" ? q.rubric_zh || q.answer_zh : q.answer_zh)}</div>` : ""}
        </div>

        <div class="explanation-panel">
          <div class="panel-head-inline">
            <strong>💡 详细解析 (Explanation)</strong>
            <button class="btn-translate ${showExpZh ? "active" : ""}" data-toggle-zh="${expKey}">🌐 ${showExpZh ? "隐藏中文" : "译 解析"}</button>
          </div>
          <div style="white-space:pre-wrap;">${escapeHtml(q.explanation_en)}</div>
          ${showExpZh ? `<div class="zh-sub-box">${escapeHtml(q.explanation_zh)}</div>` : ""}
        </div>
      `;
    }

    html += `</article>`;
    return html;
  }

  function renderWordBankWidget(quizId, q, k, filledMap, checkState) {
    // Build option lookup
    const optById = {};
    for (const grp of q.wordBankGroups) {
      for (const opt of grp.options) {
        optById[opt.id] = opt;
      }
    }
    const blankById = {};
    for (const b of q.blanks) {
      blankById[b.id] = b;
    }

    // Determine currently selected blank target
    let activeBlankId = state.activeBlankTarget[k];
    if (!activeBlankId || !blankById[activeBlankId]) {
      const firstEmpty = q.blanks.find((b) => !filledMap[b.id]);
      activeBlankId = firstEmpty ? firstEmpty.id : q.blanks[0].id;
      state.activeBlankTarget[k] = activeBlankId;
    }

    // Replace {{blankX}} placeholders in template lines
    const tplHtml = q.template
      .split("\n")
      .map((line) => {
        return escapeHtml(line).replace(/\{\{(blank\d+)\}\}/g, (_, bid) => {
          const b = blankById[bid];
          const chosenId = filledMap[bid];
          const chosenOpt = chosenId ? optById[chosenId] : null;
          let cls = `blank-slot group-${b.groupColor}`;
          if (bid === activeBlankId) cls += " active-slot";
          if (chosenOpt) cls += " filled";
          if (checkState.checked) {
            cls += chosenId === b.correctOptionId ? " slot-correct" : " slot-wrong";
          }
          const inner = chosenOpt
            ? `${chosenOpt.underlined ? `<u>${escapeHtml(chosenOpt.label)}</u>` : escapeHtml(chosenOpt.label)}${
                chosenOpt.underlined ? `<span class="pk-pill">PK</span>` : ""
              }`
            : `[${escapeHtml(b.label)}]`;
          return `<button type="button" class="${cls}" data-wb-slot="${k}:${bid}" title="点击选中此空；若已填则可再次点击清空">${inner}</button>`;
        });
      })
      .join("<br/>");

    // Count used non-reusable options
    const usedIds = new Set(Object.values(filledMap));

    let groupsHtml = `<div class="wordbank-groups">`;
    for (const grp of q.wordBankGroups) {
      groupsHtml += `<div class="wb-group group-${grp.color}">`;
      groupsHtml += `<span class="wb-group-label">${escapeHtml(grp.label_zh)}</span>`;
      for (const opt of grp.options) {
        const isUsed = !grp.reusable && usedIds.has(opt.id);
        const labelHtml = opt.underlined ? `<u>${escapeHtml(opt.label)}</u>` : escapeHtml(opt.label);
        groupsHtml += `
          <button type="button" class="wb-chip ${isUsed ? "used" : ""}" data-wb-chip="${k}:${opt.id}" title="${opt.underlined ? "带下划线 = 主键 (PK)" : "普通非键属性"}">
            ${labelHtml}
            ${opt.underlined ? `<span class="pk-pill">PK</span>` : ""}
          </button>
        `;
      }
      groupsHtml += `</div>`;
    }
    groupsHtml += `</div>`;

    return `
      <div class="muted" style="font-size:12.5px; margin-bottom:6px;">
        操作方式：先点击上方虚线空位（或直接点击下方词卡依次填入），点击已填好的空位可清空。带 <u>下划线 + PK</u> 表示主键。
      </div>
      <div class="wordbank-template">${tplHtml}</div>
      ${groupsHtml}
    `;
  }

  function ensureSqlTableAnswer(q, k) {
    let ans = state.progress.quizAnswers[k];
    if (!ans || !Array.isArray(ans.columns) || !Array.isArray(ans.rows)) {
      const colCount = q.expectedResult.columns.length;
      ans = {
        columns: Array.from({ length: colCount }, () => ""),
        rows: [Array.from({ length: colCount }, () => "")],
      };
      state.progress.quizAnswers[k] = ans;
    }
    return ans;
  }

  function renderSqlTableWidget(quizId, q, k, userAns, checkState) {
    const tbl = q.inputTable;
    const ans = ensureSqlTableAnswer(q, k);

    let inputTableHtml = `
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr>${tbl.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
          <tbody>
            ${tbl.rows.map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;

    let builderHtml = `
      <div class="result-builder">
        <div class="builder-toolbar">
          <div>
            <strong>✍️ 填写 SQL 查询结果表</strong>
            <span class="muted" style="font-size:12px; margin-left:8px;">
              ${q.expectedResult.orderSensitive ? "⚠️ 本题含 ORDER BY，请严格按顺序填写行" : "ℹ️ 本题无 ORDER BY，行顺序不限"}
            </span>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" data-sql-add-row="${k}">+ 添加行</button>
            <button type="button" class="btn btn-sm" data-sql-del-row="${k}" ${ans.rows.length <= 1 ? "disabled" : ""}>- 删除行</button>
            <button type="button" class="btn btn-sm" data-sql-add-col="${k}">+ 添加列</button>
            <button type="button" class="btn btn-sm" data-sql-del-col="${k}" ${ans.columns.length <= 1 ? "disabled" : ""}>- 删除列</button>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="builder-table">
            <thead>
              <tr>
                ${ans.columns
                  .map(
                    (col, ci) =>
                      `<th><input type="text" placeholder="列名 ${ci + 1}" value="${escapeHtml(col)}" data-sql-col="${k}:${ci}" /></th>`
                  )
                  .join("")}
              </tr>
            </thead>
            <tbody>
              ${ans.rows
                .map(
                  (row, ri) =>
                    `<tr>${row
                      .map(
                        (cell, ci) =>
                          `<td><input type="text" placeholder="值" value="${escapeHtml(cell)}" data-sql-cell="${k}:${ri}:${ci}" /></td>`
                      )
                      .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    return `
      <div class="sql-case-grid">
        <div>
          <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">输入表：<code>${escapeHtml(tbl.tableName)}</code></div>
          ${inputTableHtml}
        </div>
        <div>
          <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">SQL 查询语句：</div>
          <pre class="sql-code-box">${escapeHtml(q.sql)}</pre>
        </div>
      </div>
      ${
        q.image
          ? `<details style="margin:6px 0;"><summary class="muted" style="cursor:pointer; font-size:12.5px;">🖼️ 查看原题 Word 截图</summary><div class="q-diagram" data-zoom-img="${escapeHtml(q.image)}" data-zoom-title="Case ${q.number} 原图"><img src="${escapeHtml(q.image)}" alt="SQL Case ${q.number}" /></div></details>`
          : ""
      }
      ${builderHtml}
    `;
  }

  // ==================== GRADING LOGIC ====================
  function normalizeCell(v) {
    const s = String(v ?? "").trim().replace(/\s+/g, " ");
    if (s !== "" && !Number.isNaN(Number(s))) {
      return String(Number(s));
    }
    return s.toLowerCase();
  }

  function gradeSqlResult(userTbl, exp) {
    const tbl = userTbl || { columns: [], rows: [] };
    const uCols = tbl.columns.map((c) => String(c || "").trim().toLowerCase());
    const eCols = exp.columns.map((c) => String(c || "").trim().toLowerCase());
    if (uCols.length !== eCols.length || !uCols.every((c, i) => c === eCols[i])) {
      return false;
    }
    const uRows = tbl.rows
      .filter((r) => r.some((c) => String(c || "").trim() !== ""))
      .map((r) => r.map(normalizeCell));
    const eRows = exp.rows.map((r) => r.map(normalizeCell));
    if (uRows.length !== eRows.length) return false;
    if (exp.orderSensitive) {
      return uRows.every((r, ri) => r.every((c, ci) => c === eRows[ri][ci]));
    }
    const uSorted = uRows.map((r) => r.join("|")).sort();
    const eSorted = eRows.map((r) => r.join("|")).sort();
    return uSorted.every((s, i) => s === eSorted[i]);
  }

  function gradeQuestion(qz, q) {
    const k = `${qz.id}_${q.id}`;
    const ans = state.progress.quizAnswers[k];
    let isCorrect = false;

    if (q.type === "mcq") {
      isCorrect = ans === q.correct;
    } else if (q.type === "tf") {
      isCorrect = ans === q.correct;
    } else if (q.type === "multi") {
      const a = Array.isArray(ans) ? [...ans].sort() : [];
      const b = [...q.correct].sort();
      isCorrect = a.length === b.length && a.every((v, i) => v === b[i]);
    } else if (q.type === "fill") {
      const norm = String(ans || "").trim().toLowerCase().replace(/\s+/g, " ");
      isCorrect = q.acceptedAnswers.some((acc) => acc.toLowerCase() === norm);
    } else if (q.type === "wordbank") {
      const map = ans || {};
      isCorrect = q.blanks.every((b) => map[b.id] === b.correctOptionId);
    } else if (q.type === "sql_table") {
      isCorrect = gradeSqlResult(ans, q.expectedResult);
    }

    const prev = state.progress.quizChecked[k] || {};
    state.progress.quizChecked[k] = { checked: true, correct: isCorrect, showAnswer: prev.showAnswer || true };
    saveProgress();
    return isCorrect;
  }

  function openAiPromptForQuestion(qz, q) {
    const k = `${qz.id}_${q.id}`;
    const ans = state.progress.quizAnswers[k];
    let formattedAns = "";
    if (q.type === "sql_table" && ans) {
      formattedAns = `Columns: ${(ans.columns || []).join(" | ")}\nRows:\n${(ans.rows || [])
        .map((r) => "- " + r.join(" | "))
        .join("\n")}`;
    } else {
      formattedAns = String(ans || "").trim() || "（尚未填写作答内容，请直接帮我分析题目思路并给出示范答案）";
    }

    const prompt = [
      `请作为 Lingnan University CDS522（Business Data Management）的课程助教，帮我用【中文 + 关键英文术语】详细批改以下题目：`,
      ``,
      `【试卷来源】${qz.title_en} (${qz.title_zh}) — Question ${q.number}`,
      qz.context_en ? `\n【案例背景规则】\n${qz.context_en}` : "",
      `\n【英文原题】\n${q.prompt_en}`,
      q.sql ? `\n【输入表 ${q.inputTable.tableName} & SQL】\nColumns: ${q.inputTable.columns.join(", ")}\n${q.sql}` : "",
      `\n【我的作答】\n${formattedAns}`,
      `\n【批改要求】`,
      `1. 逐项检查我的答案是否完整覆盖题意（实体/属性/主键外键/基数/弱实体/关系方向或 SQL 结果）。`,
      `2. 明确指出哪些地方写得对、哪些地方遗漏或有误、为什么错。`,
      `3. 给出符合 CDS522 课程规范的完整示范答案（英文规范表达 + 中文讲解）。`,
    ]
      .filter(Boolean)
      .join("\n");

    const ta = document.getElementById("aiPromptTextarea");
    ta.value = prompt;
    document.getElementById("aiModal").classList.remove("hidden");
    copyTextRobust(prompt, (ok) => {
      document.getElementById("aiCopyStatus").textContent = ok
        ? "✓ 已自动复制到剪贴板！可直接粘贴给 AI 批改。"
        : "⚠️ 浏览器限制自动复制，请点击「全选文本」后按 Ctrl+C 复制。";
    });
  }

  function bindQuizRunnerEvents(container, qz) {
    document.getElementById("backToQuizListBtn").addEventListener("click", () => {
      state.activeQuizId = null;
      render();
    });

    const resetBtn = document.getElementById("resetCurrentQuizBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => resetQuizProgress(qz.id));
    }

    const wrongBtn = document.getElementById("toggleWrongOnlyBtn");
    if (wrongBtn) {
      wrongBtn.addEventListener("click", () => {
        state.wrongOnlyInRunner = !state.wrongOnlyInRunner;
        render();
      });
    }

    const submitAllBtn = document.getElementById("submitAllQuizBtn");
    if (submitAllBtn) {
      submitAllBtn.addEventListener("click", () => {
        let right = 0;
        let total = 0;
        for (const q of qz.questions) {
          if (q.type !== "open_ai") {
            total++;
            if (gradeQuestion(qz, q)) right++;
          }
        }
        render();
        showToast(`整套批改完成：${right} / ${total} 题正确！`);
      });
    }

    // Per-element [译] buttons
    container.querySelectorAll("[data-toggle-zh]").forEach((btn) => {
      btn.addEventListener("click", () => toggleZh(btn.dataset.toggleZh));
    });

    // Diagram zoom
    container.querySelectorAll("[data-zoom-img]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(el.dataset.zoomImg, el.dataset.zoomTitle || "Diagram"));
    });

    // MCQ
    container.querySelectorAll("[data-mcq]").forEach((inp) => {
      inp.addEventListener("change", () => {
        state.progress.quizAnswers[inp.dataset.mcq] = inp.value;
        saveProgress();
        render();
      });
    });

    // Multi-Select
    container.querySelectorAll("[data-multi]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const k = inp.dataset.multi;
        const curr = new Set(Array.isArray(state.progress.quizAnswers[k]) ? state.progress.quizAnswers[k] : []);
        if (inp.checked) curr.add(inp.value);
        else curr.delete(inp.value);
        state.progress.quizAnswers[k] = Array.from(curr);
        saveProgress();
        render();
      });
    });

    // True/False
    container.querySelectorAll("[data-tf]").forEach((inp) => {
      inp.addEventListener("change", () => {
        state.progress.quizAnswers[inp.dataset.tf] = inp.value === "true";
        saveProgress();
        render();
      });
    });

    // Fill in blank (save without losing focus!)
    container.querySelectorAll("[data-fill]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.progress.quizAnswers[inp.dataset.fill] = inp.value;
        saveProgress();
      });
    });

    // Open AI textarea
    container.querySelectorAll("[data-open-text]").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.progress.quizAnswers[ta.dataset.openText] = ta.value;
        saveProgress();
      });
    });

    // Wordbank slot click
    container.querySelectorAll("[data-wb-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [k, bid] = btn.dataset.wbSlot.split(":");
        const map = state.progress.quizAnswers[k] || {};
        if (map[bid] && state.activeBlankTarget[k] === bid) {
          delete map[bid];
          state.progress.quizAnswers[k] = map;
          saveProgress();
        } else if (map[bid]) {
          // Clear on click for quick redo
          delete map[bid];
          state.progress.quizAnswers[k] = map;
          state.activeBlankTarget[k] = bid;
          saveProgress();
        } else {
          state.activeBlankTarget[k] = bid;
        }
        render();
      });
    });

    // Wordbank chip click
    container.querySelectorAll("[data-wb-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parts = btn.dataset.wbChip.split(":");
        const k = parts[0];
        const optId = parts.slice(1).join(":");
        const qId = k.slice(qz.id.length + 1);
        const q = qz.questions.find((x) => x.id === qId);
        if (!q) return;

        const map = state.progress.quizAnswers[k] || {};
        let targetBlank = state.activeBlankTarget[k];
        if (!targetBlank) {
          const empty = q.blanks.find((b) => !map[b.id]);
          targetBlank = empty ? empty.id : q.blanks[0].id;
        }
        map[targetBlank] = optId;
        state.progress.quizAnswers[k] = map;
        const nextEmpty = q.blanks.find((b) => !map[b.id]);
        if (nextEmpty) state.activeBlankTarget[k] = nextEmpty.id;
        saveProgress();
        render();
      });
    });

    // SQL Builder inputs & row/col controls
    container.querySelectorAll("[data-sql-col]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [k, ci] = inp.dataset.sqlCol.split(":");
        state.progress.quizAnswers[k].columns[Number(ci)] = inp.value;
        saveProgress();
      });
    });
    container.querySelectorAll("[data-sql-cell]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [k, ri, ci] = inp.dataset.sqlCell.split(":");
        state.progress.quizAnswers[k].rows[Number(ri)][Number(ci)] = inp.value;
        saveProgress();
      });
    });
    container.querySelectorAll("[data-sql-add-row]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ans = state.progress.quizAnswers[btn.dataset.sqlAddRow];
        ans.rows.push(Array.from({ length: ans.columns.length }, () => ""));
        saveProgress();
        render();
      });
    });
    container.querySelectorAll("[data-sql-del-row]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ans = state.progress.quizAnswers[btn.dataset.sqlDelRow];
        if (ans.rows.length > 1) {
          ans.rows.pop();
          saveProgress();
          render();
        }
      });
    });
    container.querySelectorAll("[data-sql-add-col]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ans = state.progress.quizAnswers[btn.dataset.sqlAddCol];
        ans.columns.push("");
        ans.rows.forEach((r) => r.push(""));
        saveProgress();
        render();
      });
    });
    container.querySelectorAll("[data-sql-del-col]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ans = state.progress.quizAnswers[btn.dataset.sqlDelCol];
        if (ans.columns.length > 1) {
          ans.columns.pop();
          ans.rows.forEach((r) => r.pop());
          saveProgress();
          render();
        }
      });
    });

    // Check One / Toggle Answer / AI Grade
    container.querySelectorAll("[data-check-one]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.checkOne;
        const qId = k.slice(qz.id.length + 1);
        const q = qz.questions.find((x) => x.id === qId);
        if (q) {
          gradeQuestion(qz, q);
          render();
        }
      });
    });

    container.querySelectorAll("[data-toggle-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.toggleAns;
        const curr = state.progress.quizChecked[k] || { checked: false, correct: false, showAnswer: false };
        curr.showAnswer = !curr.showAnswer;
        state.progress.quizChecked[k] = curr;
        saveProgress();
        render();
      });
    });

    container.querySelectorAll("[data-ai-grade]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.aiGrade;
        const qId = k.slice(qz.id.length + 1);
        const q = qz.questions.find((x) => x.id === qId);
        if (q) openAiPromptForQuestion(qz, q);
      });
    });
  }

  // ==================== MOCK EXAM HUB & RUNNER ====================
  function getMockById(id) {
    return (window.COURSE_DATA.mockExams || []).find((m) => m.id === id);
  }

  function formatTimer(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function stopMockTimer() {
    if (state.mockTimer.intervalId) {
      clearInterval(state.mockTimer.intervalId);
      state.mockTimer.intervalId = null;
    }
    state.mockTimer.running = false;
  }

  function toggleMockTimer() {
    if (state.mockTimer.running) {
      stopMockTimer();
      render();
      return;
    }
    state.mockTimer.running = true;
    state.mockTimer.intervalId = setInterval(() => {
      if (state.mockTimer.secondsLeft > 0) {
        state.mockTimer.secondsLeft--;
        const clock = document.getElementById("mockTimerClock");
        if (clock) clock.textContent = formatTimer(state.mockTimer.secondsLeft);
      } else {
        stopMockTimer();
        showToast("⏰ 2 小时模拟考试时间到！");
        render();
      }
    }, 1000);
    render();
  }

  function resetMockTimer() {
    stopMockTimer();
    state.mockTimer.secondsLeft = 7200;
    render();
  }

  function countEnglishSentences(text) {
    const cleaned = String(text || "")
      .replace(/\b(e\.g|i\.e|etc|vs)\./gi, "$1")
      .trim();
    if (!cleaned) return 0;
    return cleaned
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0).length;
  }

  function getMockStats(exam) {
    let mcEarned = 0;
    let mcChecked = 0;
    let sqlEarned = 0;
    let sqlChecked = 0;
    let aiAnswered = 0;
    let aiTotal = 0;

    for (const part of exam.parts) {
      for (const q of part.questions) {
        const k = `${exam.id}_${q.id}`;
        if (q.type === "mcq") {
          const st = state.progress.mockChecked[k];
          if (st && st.checked) {
            mcChecked++;
            if (st.correct) mcEarned += q.marks;
          }
        } else if (q.type === "sql_bundle") {
          for (const sc of q.subcases) {
            const sk = `${exam.id}_${sc.id}`;
            const st = state.progress.mockChecked[sk];
            if (st && st.checked) {
              sqlChecked++;
              if (st.correct) sqlEarned += sc.marks;
            }
          }
        } else if (q.type === "open_ai") {
          aiTotal++;
          if (String(state.progress.mockAnswers[k] || "").trim().length > 0) {
            aiAnswered++;
          }
        }
      }
    }
    return {
      mcEarned,
      mcTotal: 30,
      mcChecked,
      sqlEarned,
      sqlTotal: 18,
      sqlChecked,
      autoEarned: mcEarned + sqlEarned,
      autoTotal: 48,
      aiAnswered,
      aiTotal,
    };
  }

  function resetMockProgress(examId) {
    const exam = getMockById(examId);
    if (!exam) return;
    for (const part of exam.parts) {
      for (const q of part.questions) {
        delete state.progress.mockAnswers[`${examId}_${q.id}`];
        delete state.progress.mockChecked[`${examId}_${q.id}`];
        if (q.type === "sql_bundle") {
          for (const sc of q.subcases) {
            delete state.progress.mockAnswers[`${examId}_${sc.id}`];
            delete state.progress.mockChecked[`${examId}_${sc.id}`];
          }
        }
      }
    }
    saveProgress();
    showToast("已重置该套模拟试卷，可以重新计时作答！");
    render();
  }

  function ensureMockSqlAnswer(sc, sk) {
    let ans = state.progress.mockAnswers[sk];
    if (!ans || !Array.isArray(ans.columns) || !Array.isArray(ans.rows)) {
      const colCount = sc.expectedResult.columns.length;
      ans = {
        columns: Array.from({ length: colCount }, () => ""),
        rows: [Array.from({ length: colCount }, () => "")],
      };
      state.progress.mockAnswers[sk] = ans;
    }
    return ans;
  }

  function openAiPromptForMockItem(exam, q, subcase = null) {
    const target = subcase || q;
    const k = `${exam.id}_${target.id}`;
    const ans = state.progress.mockAnswers[k];
    let formattedAns = "";
    if (subcase && ans) {
      formattedAns = `Columns: ${(ans.columns || []).join(" | ")}\nRows:\n${(ans.rows || [])
        .map((r) => "- " + r.join(" | "))
        .join("\n")}`;
    } else {
      formattedAns = String(ans || "").trim() || "（尚未填写作答内容，请直接帮我解析思路并给出示范英文答案）";
    }

    const extraRule =
      q.part === "part2"
        ? "\n【特别检查】这是 Part 2 简答题（4 分），请严格检查我的英文作答是否少于 6 句话（< 6 sentences）且踩中全部得分点。"
        : "";

    let tablesTxt = "";
    if (subcase && subcase.inputTables) {
      tablesTxt = subcase.inputTables
        .map((t) => `Table ${t.tableName}(${t.columns.join(", ")}):\n${t.rows.map((r) => "  " + r.join(" | ")).join("\n")}`)
        .join("\n\n");
    }

    const prompt = [
      `请作为 Lingnan University CDS522（Business Data Management）的期末阅卷老师，用【中文批改解析 + 英文得分示范】按满分 ${target.marks} 分标准批改我的模拟考作答：`,
      ``,
      `【模拟试卷】${exam.title_en} — Question ${subcase ? subcase.label : q.number} (${target.marks} Marks)`,
      `\n【英文原题】\n${target.prompt_en}`,
      subcase ? `\n【输入表与 SQL】\n${tablesTxt}\n\nSQL:\n${subcase.sql}` : "",
      `\n【我的作答】\n${formattedAns}`,
      extraRule,
      `\n【批改要求】`,
      `1. 按 ${target.marks} 分满分给出预估得分（例如 X / ${target.marks}），逐点说明扣分原因或表扬亮点。`,
      `2. 如果有语法/术语不准确的地方，帮我改成考场更地道简洁的英文表达。`,
      `3. 给出参考满分英文答案与中文速记讲解。`,
    ]
      .filter(Boolean)
      .join("\n");

    const ta = document.getElementById("aiPromptTextarea");
    ta.value = prompt;
    document.getElementById("aiModal").classList.remove("hidden");
    copyTextRobust(prompt, (ok) => {
      document.getElementById("aiCopyStatus").textContent = ok
        ? "✓ 已自动复制到剪贴板！可直接粘贴给 AI 批改。"
        : "⚠️ 请点击「全选文本」后按 Ctrl+C 复制。";
    });
  }

  function openAiPromptForWholeMock(exam) {
    const blocks = [];
    for (const part of exam.parts) {
      for (const q of part.questions) {
        if (q.type !== "open_ai") continue;
        const k = `${exam.id}_${q.id}`;
        const ans = String(state.progress.mockAnswers[k] || "").trim() || "（未作答）";
        blocks.push(
          `--- Question ${q.number} (${q.marks} Marks${q.part === "part2" ? ", < 6 sentences" : ""}) ---\n[题目]\n${q.prompt_en}\n\n[我的作答]\n${ans}`
        );
      }
    }
    const prompt = [
      `请作为 Lingnan University CDS522 期末阅卷老师，帮我批量批改以下模拟试卷的全部主观题（Part 2 共 16 分 + Part 3 Q15/Q17 共 36 分，合计 52 分）：`,
      `【试卷】${exam.title_en}`,
      `【批改要求】请逐题给出预估得分、中文逐点批改意见（Part 2 请检查是否少于 6 句话），以及考场可照写的简练英文修改建议。`,
      ``,
      blocks.join("\n\n"),
    ].join("\n");

    const ta = document.getElementById("aiPromptTextarea");
    ta.value = prompt;
    document.getElementById("aiModal").classList.remove("hidden");
    copyTextRobust(prompt, (ok) => {
      document.getElementById("aiCopyStatus").textContent = ok
        ? "✓ 全部主观题提示词已复制到剪贴板！"
        : "⚠️ 请点击「全选文本」后按 Ctrl+C 复制。";
    });
  }

  function renderMockCatalog(container) {
    const exams = window.COURSE_DATA.mockExams || [];
    let html = `
      <div class="section-head">
        <div>
          <h2>🧪 全真模拟考场（${exams.length} 套完整 100 分模拟卷 · AIBA 零基础友好）</h2>
          <p>严格对标期末考卷格式（Part 1 选择 30 分 + Part 2 简答 16 分 + Part 3 三大应用题 54 分）。选择题与 SQL 查询结果题支持当场自动判分，简答与大题支持一键复制给 AI 批改，且每题均带中英翻译开关。</p>
        </div>
      </div>
      <div class="quiz-grid">
    `;

    for (const ex of exams) {
      const st = getMockStats(ex);
      const isRec = Boolean(ex.recommended);
      html += `
        <article class="quiz-card${isRec ? " mock-recommended-card" : ""}">
          <div class="quiz-card-top">
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${isRec ? `<span class="badge badge-mustdo">${escapeHtml(ex.recommendBadge_zh || "🔥 最值得做 · 考前必刷")}</span>` : ""}
              <span class="badge badge-crimson">100 分全真模拟</span>
              <span class="badge badge-teal">48 分自动判分 (MC+SQL)</span>
              <span class="badge badge-purple">52 分 AI 批改</span>
            </div>
            <span class="muted" style="font-size:12px;">⏱️ ${ex.durationMinutes} 分钟</span>
          </div>
          <div>
            <h3>${escapeHtml(ex.title_zh)}</h3>
            <p class="muted" style="margin:2px 0 0; font-size:12.5px;">${escapeHtml(ex.title_en)}</p>
          </div>
          ${isRec && ex.recommendNote_zh ? `<div class="mock-recommend-note">${escapeHtml(ex.recommendNote_zh)}</div>` : ""}
          <p class="muted" style="margin:0; font-size:13px;">${escapeHtml(ex.subtitle_zh)}</p>
          <div style="font-size:12.5px; color:var(--ink-muted); background:var(--surface-alt); padding:8px 10px; border-radius:8px; border:1px solid var(--border);">
            客观题 + SQL 已得分：<strong>${st.autoEarned} / ${st.autoTotal}</strong> 分
            （Part 1 选择 ${st.mcEarned}/30 · Q16 SQL ${st.sqlEarned}/18）<br/>
            主观题草拟进度：<strong>${st.aiAnswered} / ${st.aiTotal}</strong> 题
          </div>
          <div class="quiz-card-actions">
            <button class="btn btn-sm btn-ghost" data-reset-mock="${ex.id}">🔄 重置试卷</button>
            <button class="btn btn-sm btn-primary" data-open-mock="${ex.id}">
              ${st.mcChecked + st.sqlChecked + st.aiAnswered > 0 ? "继续 / 重做模拟考 →" : "进入模拟考场 →"}
            </button>
          </div>
        </article>
      `;
    }
    html += `</div>`;
    container.innerHTML = html;

    container.querySelectorAll("[data-open-mock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeMockId = btn.dataset.openMock;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    container.querySelectorAll("[data-reset-mock]").forEach((btn) => {
      btn.addEventListener("click", () => resetMockProgress(btn.dataset.resetMock));
    });
  }

  function renderMockRunner(container) {
    const exam = getMockById(state.activeMockId);
    if (!exam) {
      state.activeMockId = null;
      renderMockCatalog(container);
      return;
    }

    const st = getMockStats(exam);
    const titleKey = `mock_title:${exam.id}`;
    const showTitleZh = isZhShown(titleKey);

    let html = `
      <div class="quiz-runner-header">
        <div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
            <button class="btn btn-sm btn-secondary" id="backToMockListBtn">← 返回模拟考场</button>
            <div class="timer-pill">
              <span>⏱️ 考试倒计时</span>
              <span class="clock-num" id="mockTimerClock">${formatTimer(state.mockTimer.secondsLeft)}</span>
              <button class="btn btn-sm" id="toggleMockTimerBtn">${state.mockTimer.running ? "暂停" : "开始"}</button>
              <button class="btn btn-sm btn-ghost" id="resetMockTimerBtn">重置</button>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            ${exam.recommended ? `<span class="badge badge-mustdo">${escapeHtml(exam.recommendBadge_zh || "🔥 最值得做 · 考前必刷")}</span>` : ""}
            <h2 style="margin:0; font-size:20px;">${escapeHtml(exam.title_en)}</h2>
            <button class="btn-translate ${showTitleZh ? "active" : ""}" data-toggle-zh="${titleKey}">🌐 ${showTitleZh ? "隐藏中文" : "译 标题"}</button>
          </div>
          ${showTitleZh ? `<p style="margin:4px 0 0; color:var(--blue); font-weight:600;">${escapeHtml(exam.title_zh)} — ${escapeHtml(exam.subtitle_zh)}</p>` : ""}
          <div class="score-summary-bar">
            <span class="badge badge-teal">Part 1 选择题：${st.mcEarned} / 30 分</span>
            <span class="badge badge-teal">Q16 SQL 手推：${st.sqlEarned} / 18 分</span>
            <span class="badge badge-crimson">自动判分总计：${st.autoEarned} / 48 分</span>
            <span class="badge badge-purple">主观题（Part 2 + Q15/Q17 共 52 分）：已答 ${st.aiAnswered}/${st.aiTotal} 题</span>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-primary" id="submitAllMockAutoBtn">✔ 一键批改全部选择题 & SQL</button>
          <button class="btn btn-ai" id="copyAllMockAiBtn">🤖 一键复制全部主观题给 AI 批改</button>
          <button class="btn btn-secondary" id="resetCurrentMockBtn">🔄 重做整套试卷</button>
          <button class="btn btn-secondary" data-popout-guide="1">📖 新窗口查宝典</button>
        </div>
      </div>
    `;

    for (const part of exam.parts) {
      const partKey = `mock_part:${exam.id}:${part.partId}`;
      const showPartZh = isZhShown(partKey);
      html += `
        <div class="mock-part-banner">
          <div>
            <h3>${escapeHtml(part.title_en)}</h3>
            <p>${escapeHtml(showPartZh ? part.title_zh + " — " + part.desc_zh : part.desc_en)}</p>
          </div>
          <button class="btn-translate ${showPartZh ? "active" : ""}" data-toggle-zh="${partKey}">🌐 ${showPartZh ? "隐藏中文" : "译 本部分说明"}</button>
        </div>
      `;

      for (const q of part.questions) {
        html += renderMockQuestionCard(exam, q);
      }
    }

    container.innerHTML = html;
    bindMockRunnerEvents(container, exam);
  }

  function renderMockQuestionCard(exam, q) {
    const k = `${exam.id}_${q.id}`;
    const userAns = state.progress.mockAnswers[k];
    const checkState = state.progress.mockChecked[k] || { checked: false, correct: false, showAnswer: false };
    const stemKey = `mock_stem:${k}`;
    const ansKey = `mock_ans:${k}`;
    const expKey = `mock_exp:${k}`;
    const showStemZh = isZhShown(stemKey);
    const showAnsZh = isZhShown(ansKey);
    const showExpZh = isZhShown(expKey);

    let cardClass = "question-card";
    if (q.type === "open_ai") cardClass += " state-ai";
    else if (q.type === "mcq" && checkState.checked) cardClass += checkState.correct ? " state-correct" : " state-wrong";

    let html = `<article class="${cardClass}">`;
    html += `
      <div class="q-header">
        <div class="q-header-left">
          <span class="q-num">Question ${q.number}</span>
          <span class="badge badge-gold">${q.marks} Marks</span>
          ${
            q.type === "mcq"
              ? `<span class="badge badge-gray">单选 · 自动判分</span>`
              : q.type === "sql_bundle"
              ? `<span class="badge badge-teal">3 小题 SQL 结果表 · 自动判分 + AI 批改</span>`
              : `<span class="badge badge-purple">🤖 主观题 · 一键复制给 AI 批改</span>`
          }
          ${
            q.type === "mcq" && checkState.checked
              ? checkState.correct
                ? `<span class="badge badge-teal">✓ 正确 (+${q.marks} 分)</span>`
                : `<span class="badge badge-crimson">✗ 有误 (0 分)</span>`
              : ""
          }
        </div>
        <button class="btn-translate ${showStemZh ? "active" : ""}" data-toggle-zh="${stemKey}">🌐 ${showStemZh ? "隐藏中文" : "译 题目"}</button>
      </div>
    `;

    if (state.langMode === "zh") {
      html += `<div class="q-stem">${escapeHtml(q.prompt_zh)}</div>`;
      html += `<div class="muted" style="font-size:13px; margin-bottom:10px; white-space:pre-wrap;">${escapeHtml(q.prompt_en)}</div>`;
    } else {
      html += `<div class="q-stem">${escapeHtml(q.prompt_en)}</div>`;
      if (showStemZh) html += `<div class="q-stem-zh">${escapeHtml(q.prompt_zh)}</div>`;
    }

    if (q.type === "mcq") {
      html += `<div class="options-list">`;
      for (const opt of q.options) {
        const selected = userAns === opt.key;
        let cls = "option-item";
        if (selected) cls += " selected";
        if (checkState.checked) {
          if (opt.key === q.correct) cls += " opt-correct";
          else if (selected && opt.key !== q.correct) cls += " opt-wrong";
        }
        html += `
          <label class="${cls}">
            <input type="radio" name="mq_${k}" value="${escapeHtml(opt.key)}" ${selected ? "checked" : ""} data-mock-mcq="${k}" />
            <div class="option-text">
              <div><strong>${escapeHtml(opt.key.toUpperCase())}.</strong> ${escapeHtml(opt.text_en)}</div>
              ${showStemZh ? `<div class="option-zh">${escapeHtml(opt.text_zh)}</div>` : ""}
            </div>
          </label>
        `;
      }
      html += `</div>`;
      html += `
        <div class="q-actions-row">
          <button class="btn btn-sm btn-primary" data-mock-check-mcq="${k}">✔ 检查本题</button>
          <button class="btn btn-sm btn-secondary" data-mock-toggle-ans="${k}">${checkState.showAnswer ? "隐藏答案与解析" : "查看答案与解析"}</button>
        </div>
      `;
      if (checkState.checked) {
        html += checkState.correct
          ? `<div class="feedback-banner ok">✓ 回答正确！本题获得 ${q.marks} / ${q.marks} 分。</div>`
          : `<div class="feedback-banner bad">✗ 回答有误（本题 0 分），请查看下方解析。</div>`;
      }
    } else if (q.type === "open_ai") {
      const val = userAns || "";
      const sentCount = countEnglishSentences(val);
      const isPart2 = q.part === "part2";
      html += `
        <div class="ai-notice-box">
          <span>🤖 <strong>提示：</strong>${isPart2 ? "简答题请用英文写，严格少于 6 句话；写完可点击右侧按钮复制给 AI 批改！" : "综合大题请用英文分点作答，写完可点击右侧按钮复制给 AI 助教按评分标准批改！"}</span>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            ${
              isPart2
                ? `<span class="sentence-counter ${sentCount >= 6 ? "warn" : ""}" id="sc_${k}">${
                    sentCount >= 6 ? `⚠️ 当前 ${sentCount} 句（考试要求 < 6 句，请精简！）` : `当前 ${sentCount} / < 6 句`
                  }</span>`
                : ""
            }
            <button class="btn btn-sm btn-ai" data-mock-ai="${k}">📋 一键复制【题目 + 我的答案】给 AI 批改</button>
          </div>
        </div>
        <textarea class="open-answer-textarea" style="min-height:${isPart2 ? "110px" : "185px"};" data-mock-open="${k}" data-is-part2="${isPart2 ? "1" : "0"}" placeholder="请用英文在此作答（可用中文先看懂题意，答题纸需填英文）...">${escapeHtml(val)}</textarea>
        <div class="q-actions-row">
          <button class="btn btn-sm btn-ai" data-mock-ai="${k}">🤖 复制给 AI 批改</button>
          <button class="btn btn-sm btn-secondary" data-mock-toggle-ans="${k}">${checkState.showAnswer ? "隐藏参考答案与评分标准" : "查看参考答案与评分标准"}</button>
        </div>
      `;
    } else if (q.type === "sql_bundle") {
      for (const sc of q.subcases) {
        html += renderMockSqlSubcase(exam, q, sc);
      }
      html += `</article>`;
      return html;
    }

    if (checkState.checked || checkState.showAnswer) {
      html += `
        <div class="answer-panel">
          <div class="panel-head-inline">
            <strong>${q.type === "open_ai" ? "📌 参考满分答案与评分标准 (Model Answer & Rubric)" : "✅ 标准答案 (Answer)"}</strong>
            <button class="btn-translate ${showAnsZh ? "active" : ""}" data-toggle-zh="${ansKey}">🌐 ${showAnsZh ? "隐藏中文" : "译 答案"}</button>
          </div>
          <div style="white-space:pre-wrap;">${escapeHtml(q.answer_en)}</div>
          ${q.rubric_en ? `<div style="margin-top:8px; padding-top:8px; border-top:1px dashed #86efac; white-space:pre-wrap; font-size:12.5px;">${escapeHtml(q.rubric_en)}</div>` : ""}
          ${showAnsZh ? `<div class="zh-sub-box">${escapeHtml(q.answer_zh)}${q.rubric_zh ? "\n\n" + escapeHtml(q.rubric_zh) : ""}</div>` : ""}
        </div>

        <div class="explanation-panel">
          <div class="panel-head-inline">
            <strong>💡 考点解析 (Explanation)</strong>
            <button class="btn-translate ${showExpZh ? "active" : ""}" data-toggle-zh="${expKey}">🌐 ${showExpZh ? "隐藏中文" : "译 解析"}</button>
          </div>
          <div style="white-space:pre-wrap;">${escapeHtml(q.explanation_en)}</div>
          ${showExpZh ? `<div class="zh-sub-box">${escapeHtml(q.explanation_zh)}</div>` : ""}
        </div>
      `;
    }

    html += `</article>`;
    return html;
  }

  function renderMockSqlSubcase(exam, q, sc) {
    const sk = `${exam.id}_${sc.id}`;
    const ans = ensureMockSqlAnswer(sc, sk);
    const checkState = state.progress.mockChecked[sk] || { checked: false, correct: false, showAnswer: false };
    const stemKey = `mock_sub_stem:${sk}`;
    const ansKey = `mock_sub_ans:${sk}`;
    const expKey = `mock_sub_exp:${sk}`;
    const showStemZh = isZhShown(stemKey);
    const showAnsZh = isZhShown(ansKey);
    const showExpZh = isZhShown(expKey);

    let cls = "subcase-card";
    if (checkState.checked) cls += checkState.correct ? " state-correct" : " state-wrong";

    const tablesHtml = sc.inputTables
      .map(
        (tbl) => `
      <div>
        <div style="font-size:12px; font-weight:700; margin-bottom:4px;">输入表：<code>${escapeHtml(tbl.tableName)}</code></div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr>${tbl.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
            <tbody>${tbl.rows.map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell === null ? "NULL" : cell)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
      </div>`
      )
      .join("");

    let html = `<div class="${cls}">`;
    html += `
      <div class="q-header">
        <div class="q-header-left">
          <span class="q-num">Case ${escapeHtml(sc.label)}</span>
          <span class="badge badge-gold">${sc.marks} Marks</span>
          ${
            checkState.checked
              ? checkState.correct
                ? `<span class="badge badge-teal">✓ 正确 (+${sc.marks} 分)</span>`
                : `<span class="badge badge-crimson">✗ 有误 (0 分)</span>`
              : ""
          }
        </div>
        <button class="btn-translate ${showStemZh ? "active" : ""}" data-toggle-zh="${stemKey}">🌐 ${showStemZh ? "隐藏中文" : "译 小题"}</button>
      </div>
      <div style="font-weight:600; margin-bottom:6px;">${escapeHtml(sc.prompt_en)}</div>
      ${showStemZh ? `<div class="q-stem-zh" style="margin-bottom:10px;">${escapeHtml(sc.prompt_zh)}</div>` : ""}

      <div class="sql-case-grid">
        <div class="multi-tables-stack">${tablesHtml}</div>
        <div>
          <div style="font-size:12px; font-weight:700; margin-bottom:4px;">SQL 查询语句：</div>
          <pre class="sql-code-box">${escapeHtml(sc.sql)}</pre>
        </div>
      </div>

      <div class="result-builder">
        <div class="builder-toolbar">
          <div>
            <strong>✍️ 填写本小题查询结果表</strong>
            <span class="muted" style="font-size:12px; margin-left:8px;">
              ${sc.expectedResult.orderSensitive ? "⚠️ 含 ORDER BY，请严格按顺序填写行" : "ℹ️ 无 ORDER BY，行顺序不限"}
            </span>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" data-msql-add-row="${sk}">+ 添加行</button>
            <button type="button" class="btn btn-sm" data-msql-del-row="${sk}" ${ans.rows.length <= 1 ? "disabled" : ""}>- 删除行</button>
            <button type="button" class="btn btn-sm" data-msql-add-col="${sk}">+ 添加列</button>
            <button type="button" class="btn btn-sm" data-msql-del-col="${sk}" ${ans.columns.length <= 1 ? "disabled" : ""}>- 删除列</button>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="builder-table">
            <thead>
              <tr>
                ${ans.columns
                  .map((col, ci) => `<th><input type="text" placeholder="列名 ${ci + 1}" value="${escapeHtml(col)}" data-msql-col="${sk}:${ci}" /></th>`)
                  .join("")}
              </tr>
            </thead>
            <tbody>
              ${ans.rows
                .map(
                  (row, ri) =>
                    `<tr>${row
                      .map((cell, ci) => `<td><input type="text" placeholder="值" value="${escapeHtml(cell)}" data-msql-cell="${sk}:${ri}:${ci}" /></td>`)
                      .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="q-actions-row">
        <button class="btn btn-sm btn-primary" data-mock-check-sql="${q.id}:${sc.id}">✔ 检查本小题</button>
        <button class="btn btn-sm btn-secondary" data-mock-toggle-ans="${sk}">${checkState.showAnswer ? "隐藏答案与解析" : "查看答案与解析"}</button>
        <button class="btn btn-sm btn-ai" data-mock-ai-sql="${q.id}:${sc.id}">🤖 复制给 AI 批改</button>
      </div>
    `;

    if (checkState.checked) {
      html += checkState.correct
        ? `<div class="feedback-banner ok">✓ 完全正确！获得 ${sc.marks} / ${sc.marks} 分。</div>`
        : `<div class="feedback-banner bad">✗ 结果有误（0 分），请对照下方标准输出表与逐步解析检查列名、筛选条件或排序。</div>`;
    }

    if (checkState.checked || checkState.showAnswer) {
      html += `
        <div class="answer-panel">
          <div class="panel-head-inline">
            <strong>✅ 标准输出结果 (Expected Output)</strong>
            <button class="btn-translate ${showAnsZh ? "active" : ""}" data-toggle-zh="${ansKey}">🌐 ${showAnsZh ? "隐藏中文" : "译 答案"}</button>
          </div>
          <div style="white-space:pre-wrap;">${escapeHtml(sc.answer_en)}</div>
          ${showAnsZh ? `<div class="zh-sub-box">${escapeHtml(sc.answer_zh)}</div>` : ""}
        </div>

        <div class="explanation-panel">
          <div class="panel-head-inline">
            <strong>💡 逐步执行解析 (Step-by-Step Trace)</strong>
            <button class="btn-translate ${showExpZh ? "active" : ""}" data-toggle-zh="${expKey}">🌐 ${showExpZh ? "隐藏中文" : "译 解析"}</button>
          </div>
          <div style="white-space:pre-wrap;">${escapeHtml(sc.explanation_en)}</div>
          ${showExpZh ? `<div class="zh-sub-box">${escapeHtml(sc.explanation_zh)}</div>` : ""}
        </div>
      `;
    }

    html += `</div>`;
    return html;
  }

  function bindMockRunnerEvents(container, exam) {
    document.getElementById("backToMockListBtn").addEventListener("click", () => {
      stopMockTimer();
      state.activeMockId = null;
      render();
    });
    document.getElementById("toggleMockTimerBtn").addEventListener("click", toggleMockTimer);
    document.getElementById("resetMockTimerBtn").addEventListener("click", resetMockTimer);
    document.getElementById("resetCurrentMockBtn").addEventListener("click", () => resetMockProgress(exam.id));
    document.getElementById("copyAllMockAiBtn").addEventListener("click", () => openAiPromptForWholeMock(exam));

    document.getElementById("submitAllMockAutoBtn").addEventListener("click", () => {
      for (const part of exam.parts) {
        for (const q of part.questions) {
          if (q.type === "mcq") {
            const k = `${exam.id}_${q.id}`;
            const ok = state.progress.mockAnswers[k] === q.correct;
            state.progress.mockChecked[k] = { checked: true, correct: ok, showAnswer: true };
          } else if (q.type === "sql_bundle") {
            for (const sc of q.subcases) {
              const sk = `${exam.id}_${sc.id}`;
              const ok = gradeSqlResult(state.progress.mockAnswers[sk], sc.expectedResult);
              state.progress.mockChecked[sk] = { checked: true, correct: ok, showAnswer: true };
            }
          }
        }
      }
      saveProgress();
      const st = getMockStats(exam);
      render();
      showToast(`批改完成！自动判分部分得分：${st.autoEarned} / ${st.autoTotal} 分`);
    });

    container.querySelectorAll("[data-toggle-zh]").forEach((btn) => {
      btn.addEventListener("click", () => toggleZh(btn.dataset.toggleZh));
    });

    // MCQ radio
    container.querySelectorAll("[data-mock-mcq]").forEach((inp) => {
      inp.addEventListener("change", () => {
        state.progress.mockAnswers[inp.dataset.mockMcq] = inp.value;
        saveProgress();
        render();
      });
    });

    // Check single MCQ
    container.querySelectorAll("[data-mock-check-mcq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.mockCheckMcq;
        const qId = k.slice(exam.id.length + 1);
        let targetQ = null;
        for (const p of exam.parts) {
          targetQ = p.questions.find((x) => x.id === qId) || targetQ;
        }
        if (targetQ) {
          const ok = state.progress.mockAnswers[k] === targetQ.correct;
          state.progress.mockChecked[k] = { checked: true, correct: ok, showAnswer: true };
          saveProgress();
          render();
        }
      });
    });

    // Toggle answer/rubric (works for both main Q and SQL subcase)
    container.querySelectorAll("[data-mock-toggle-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.mockToggleAns;
        const curr = state.progress.mockChecked[k] || { checked: false, correct: false, showAnswer: false };
        curr.showAnswer = !curr.showAnswer;
        state.progress.mockChecked[k] = curr;
        saveProgress();
        render();
      });
    });

    // Open AI textareas + live sentence counter
    container.querySelectorAll("[data-mock-open]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const k = ta.dataset.mockOpen;
        state.progress.mockAnswers[k] = ta.value;
        saveProgress();
        if (ta.dataset.isPart2 === "1") {
          const badge = document.getElementById(`sc_${k}`);
          if (badge) {
            const cnt = countEnglishSentences(ta.value);
            badge.classList.toggle("warn", cnt >= 6);
            badge.textContent =
              cnt >= 6 ? `⚠️ 当前 ${cnt} 句（考试要求 < 6 句，请精简！）` : `当前 ${cnt} / < 6 句`;
          }
        }
      });
    });

    // AI grade button for Open questions
    container.querySelectorAll("[data-mock-ai]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.mockAi;
        const qId = k.slice(exam.id.length + 1);
        for (const p of exam.parts) {
          const q = p.questions.find((x) => x.id === qId);
          if (q) {
            openAiPromptForMockItem(exam, q, null);
            break;
          }
        }
      });
    });

    // SQL Subcase inputs & builder controls
    container.querySelectorAll("[data-msql-col]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [sk, ci] = inp.dataset.msqlCol.split(":");
        state.progress.mockAnswers[sk].columns[Number(ci)] = inp.value;
        saveProgress();
      });
    });
    container.querySelectorAll("[data-msql-cell]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const [sk, ri, ci] = inp.dataset.msqlCell.split(":");
        state.progress.mockAnswers[sk].rows[Number(ri)][Number(ci)] = inp.value;
        saveProgress();
      });
    });
    container.querySelectorAll("[data-msql-add-row]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ans = state.progress.mockAnswers[btn.dataset.msqlAddRow];
        ans.rows.push(Array.from({ length: ans.columns.length }, () => ""));
        saveProgress();
        render();
      });
    });
    container.querySelectorAll("[data-msql-del-row]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ans = state.progress.mockAnswers[btn.dataset.msqlDelRow];
        if (ans.rows.length > 1) {
          ans.rows.pop();
          saveProgress();
          render();
        }
      });
    });
    container.querySelectorAll("[data-msql-add-col]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ans = state.progress.mockAnswers[btn.dataset.msqlAddCol];
        ans.columns.push("");
        ans.rows.forEach((r) => r.push(""));
        saveProgress();
        render();
      });
    });
    container.querySelectorAll("[data-msql-del-col]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ans = state.progress.mockAnswers[btn.dataset.msqlDelCol];
        if (ans.columns.length > 1) {
          ans.columns.pop();
          ans.rows.forEach((r) => r.pop());
          saveProgress();
          render();
        }
      });
    });

    // Check single SQL subcase
    container.querySelectorAll("[data-mock-check-sql]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [qId, scId] = btn.dataset.mockCheckSql.split(":");
        const p3 = exam.parts.find((p) => p.partId === "part3");
        const q = p3 && p3.questions.find((x) => x.id === qId);
        const sc = q && q.subcases.find((x) => x.id === scId);
        if (sc) {
          const sk = `${exam.id}_${sc.id}`;
          const ok = gradeSqlResult(state.progress.mockAnswers[sk], sc.expectedResult);
          state.progress.mockChecked[sk] = { checked: true, correct: ok, showAnswer: true };
          saveProgress();
          render();
        }
      });
    });

    // AI grade button for SQL subcase
    container.querySelectorAll("[data-mock-ai-sql]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [qId, scId] = btn.dataset.mockAiSql.split(":");
        const p3 = exam.parts.find((p) => p.partId === "part3");
        const q = p3 && p3.questions.find((x) => x.id === qId);
        const sc = q && q.subcases.find((x) => x.id === scId);
        if (q && sc) openAiPromptForMockItem(exam, q, sc);
      });
    });
  }

  // ==================== EXAM OVERVIEW ====================
  function renderExamOverview(container) {
    const ov = window.COURSE_DATA.examOverview;
    const examSlides = getSlidesForDeck("exam_review");
    const ovKey = "exam_overview_hero";
    const showOvZh = isZhShown(ovKey);

    let html = `
      <div class="exam-hero">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
          <div>
            <span class="badge badge-gold" style="margin-bottom:8px;">FINAL EXAM BLUEPRINT</span>
            <h2>${escapeHtml(ov.title_zh)} · ${escapeHtml(ov.title_en)}</h2>
            <p style="margin:4px 0 0; opacity:0.92;">${showOvZh ? escapeHtml(ov.rules_zh) : escapeHtml(ov.rules_en)}</p>
          </div>
          <button class="btn-translate ${showOvZh ? "active" : ""}" id="toggleOvZhBtn">🌐 ${showOvZh ? "仅看英文" : "翻译考纲"}</button>
        </div>

        <div class="exam-parts-grid">
          ${ov.parts
            .map(
              (p) => `
            <div class="exam-part-card">
              <h4>${escapeHtml(p.name_en)} (${p.marks} Marks)</h4>
              <div style="font-size:13.5px; opacity:0.95;">${escapeHtml(showOvZh ? p.desc_zh : p.desc_en)}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="section-head">
        <div>
          <h2>🎯 Exam Review 重点复习页速览（Slides 3–10）</h2>
          <p>老师在考前 Review PPT 中专门截取的 8 张核心原图 + 第9章四大数据库选型终极对照表，点击可直接跳入课件逐页精读。</p>
        </div>
        <button class="btn btn-primary" id="jumpCh9SummaryBtn">跳转 L09 P19 四大数据库选型对照表 →</button>
      </div>

      <div class="focus-slides-grid">
    `;

    for (const s of examSlides.filter((x) => x.slideNumber >= 3)) {
      const fKey = `exam_focus:${s.slideNumber}`;
      const showFocusZh = isZhShown(fKey);
      html += `
        <article class="focus-card">
          <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.title_en)}" data-zoom-img="${escapeHtml(s.image)}" data-zoom-title="Exam Review Slide ${s.slideNumber}" />
          <div class="focus-card-body">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <div>
                <span class="badge badge-crimson">Review P${s.slideNumber}</span>
                <h4 style="margin:4px 0 2px; font-size:15px;">${escapeHtml(s.title_en)}</h4>
                ${showFocusZh ? `<div style="font-size:13.5px; font-weight:700; color:var(--blue);">${escapeHtml(s.title_zh)}</div>` : ""}
              </div>
              <button class="btn-translate ${showFocusZh ? "active" : ""}" data-toggle-zh="${fKey}">🌐 ${showFocusZh ? "隐藏中文" : "译"}</button>
            </div>
            ${showFocusZh ? `<div class="keypoint-box" style="margin-top:4px;"><strong>💡 核心考点</strong>${escapeHtml(s.keypoint_zh)}</div>` : ""}
            <div style="margin-top:auto; padding-top:8px;">
              <button class="btn btn-sm btn-secondary" data-jump-exam-slide="${s.slideNumber}" style="width:100%;">在课件阅读器中打开第 ${s.slideNumber} 页 →</button>
            </div>
          </div>
        </article>
      `;
    }

    html += `</div>`;
    container.innerHTML = html;

    document.getElementById("toggleOvZhBtn").addEventListener("click", () => toggleZh(ovKey));
    document.getElementById("jumpCh9SummaryBtn").addEventListener("click", () => openDeckSlide("l09", 19));
    container.querySelectorAll("[data-toggle-zh]").forEach((btn) => {
      btn.addEventListener("click", () => toggleZh(btn.dataset.toggleZh));
    });
    container.querySelectorAll("[data-jump-exam-slide]").forEach((btn) => {
      btn.addEventListener("click", () => openDeckSlide("exam_review", Number(btn.dataset.jumpExamSlide)));
    });
    container.querySelectorAll("[data-zoom-img]").forEach((img) => {
      img.addEventListener("click", () => openLightbox(img.dataset.zoomImg, img.dataset.zoomTitle));
    });
  }

  // ==================== OPEN-BOOK GUIDE ====================
  function renderOpenBookGuide(container) {
    const guideHtml = window.COURSE_DATA.openBookGuideHtml || "<p>暂未加载开卷速查宝典数据。</p>";
    const guideMeta = window.COURSE_DATA.openBookGuideMeta || null;
    const verEnc = encodeURIComponent((guideMeta && guideMeta.version) || "v2.3");
    const printHref =
      "../CDS522_%E5%BC%80%E5%8D%B7%E7%BB%88%E6%9E%81%E9%80%9F%E6%9F%A5%E5%AE%9D%E5%85%B8_A4%E6%89%93%E5%8D%B0%E7%89%88.html" +
      (guideMeta ? `?v=${verEnc}` : "");
    const pdfHref =
      `../CDS522_%E5%BC%80%E5%8D%B7%E7%BB%88%E6%9E%81%E9%80%9F%E6%9F%A5%E5%AE%9D%E5%85%B8_A4%E7%B2%BE%E7%AE%80%E7%9C%81%E7%BA%B8%E6%89%93%E5%8D%B0%E7%89%88_${verEnc}.pdf`;

    container.innerHTML = `
      <div class="guide-topbar">
        <div>
          <div class="guide-title-row">
            <h2 style="margin:0; font-size:20px;">📖 开卷终极速查宝典（中英双语版）</h2>
            ${guideMeta ? `<span class="guide-meta-badges"><span class="guide-ver-pill">🏷️ ${escapeHtml(guideMeta.version)}</span><span class="guide-time-pill">🕒 最后更新：${escapeHtml(guideMeta.updatedAt)}</span></span>` : ""}
          </div>
          <p class="muted" style="margin:2px 0 0; font-size:13px;">
            包含 Exam Review 8 大重点、L01–L09 避坑指南、14 道 &lt;6 句简答模板、三大应用题作战手册及 143 词 A–Z 术语表。
          </p>
        </div>
        <div class="guide-search-wrap">
          <input type="search" id="guideSearchInput" placeholder="宝典内快速检索（如 3NF、Swamp、ACID、LEFT JOIN、pgvector）..." autocomplete="off" />
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-sm btn-secondary" data-popout-guide="1">🪟 新窗口打开（分屏边做边查）</button>
          <a class="btn btn-sm btn-primary" href="${pdfHref}" target="_blank" rel="noopener">📥 下载 16 页省纸 PDF</a>
          <a class="btn btn-sm btn-secondary" href="${printHref}" target="_blank" rel="noopener">🖨️ A4 网页打印版</a>
        </div>
      </div>

      <div id="guideSearchResults" class="guide-search-results hidden"></div>

      <div class="guide-layout">
        <aside class="guide-toc" id="guideToc">
          <div class="guide-toc-head">📑 宝典目录快速跳转</div>
        </aside>
        <article class="guide-article" id="guideArticle">${guideHtml}</article>
      </div>
    `;

    const article = document.getElementById("guideArticle");
    const toc = document.getElementById("guideToc");
    const searchInput = document.getElementById("guideSearchInput");
    const searchResults = document.getElementById("guideSearchResults");

    // Prefix internal guide IDs so they never collide and smoothly scroll inside container
    const headingEls = Array.from(article.querySelectorAll("h2, h3"));
    const tocLinks = [];
    headingEls.forEach((el, idx) => {
      const origId = el.id;
      const safeId = `guide_sec_${idx}`;
      el.dataset.origId = origId;
      el.id = safeId;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `guide-toc-item ${el.tagName === "H3" ? "sub" : ""}`;
      btn.textContent = el.textContent;
      btn.addEventListener("click", () => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      toc.appendChild(btn);
      tocLinks.push({ el, text: el.textContent });
    });

    // Make in-article anchor links (#module-...) scroll smoothly instead of changing window.location.hash
    article.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const targetOrig = a.getAttribute("href").slice(1);
        const match = headingEls.find((h) => h.dataset.origId === targetOrig);
        if (match) match.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Identify glossary table (last table in Module 7)
    const tables = article.querySelectorAll("table");
    const glossaryTable = tables.length ? tables[tables.length - 1] : null;
    const glossaryRows = glossaryTable ? Array.from(glossaryTable.querySelectorAll("tbody tr")) : [];

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      glossaryRows.forEach((tr) => {
        tr.classList.remove("glossary-hit");
        tr.style.display = "";
      });

      if (!q) {
        searchResults.classList.add("hidden");
        searchResults.innerHTML = "";
        return;
      }

      // 1. Match headings
      const secHits = tocLinks.filter((item) => item.text.toLowerCase().includes(q));
      // 2. Filter glossary rows & count hits
      let termHits = 0;
      glossaryRows.forEach((tr) => {
        const txt = tr.textContent.toLowerCase();
        if (txt.includes(q)) {
          tr.classList.add("glossary-hit");
          termHits++;
        } else {
          tr.style.display = "none";
        }
      });

      let resHtml = `<strong>🔍 宝典检索结果（关键词：${escapeHtml(searchInput.value.trim())}）</strong>`;
      resHtml += `<span class="muted" style="margin-left:10px; font-size:12.5px;">匹配章节：${secHits.length} 处 · 匹配 A–Z 术语表：${termHits} 条（已在文末术语表中自动高亮并过滤）</span>`;
      if (secHits.length > 0) {
        resHtml += `<div class="guide-search-hits">${secHits
          .slice(0, 12)
          .map((h, i) => `<button type="button" class="btn btn-sm btn-secondary" data-gjump="${i}">${escapeHtml(h.text)}</button>`)
          .join("")}</div>`;
      }
      if (termHits > 0 && glossaryTable) {
        resHtml += `<div style="margin-top:8px;"><button type="button" class="btn btn-sm btn-primary" id="jumpGlossaryBtn">直接跳到高亮的 ${termHits} 条术语表 ↓</button></div>`;
      }
      searchResults.innerHTML = resHtml;
      searchResults.classList.remove("hidden");

      searchResults.querySelectorAll("[data-gjump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const hit = secHits[Number(btn.dataset.gjump)];
          if (hit) hit.el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
      const jgBtn = document.getElementById("jumpGlossaryBtn");
      if (jgBtn && glossaryTable) {
        jgBtn.addEventListener("click", () => {
          glossaryTable.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    });
  }

  // ==================== BOOT ====================
  function initExamScheduleCountdown() {
    const el = document.getElementById("examCountdownBadge");
    if (!el) return;
    const examStart = new Date("2026-12-08T18:00:00+08:00").getTime();
    const examEnd = new Date("2026-12-08T20:00:00+08:00").getTime();

    const update = () => {
      const now = Date.now();
      if (now < examStart) {
        const diff = examStart - now;
        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        el.textContent = days > 0
          ? `⏳ 距开考还有 ${days} 天 ${hours} 小时 ${mins} 分`
          : `⏳ 距开考还有 ${hours} 小时 ${mins} 分`;
      } else if (now <= examEnd) {
        el.textContent = "🔥 考试进行中（18:00 – 20:00 · 成龙体育馆）";
      } else {
        el.textContent = "✅ 2026-12-08 期末考试已结束";
      }
    };

    update();
    setInterval(update, 30000);
  }

  function applyTabFromHash() {
    const h = (window.location.hash || "").replace(/^#/, "").trim();
    if (["library", "quizzes", "mock", "exam", "guide"].includes(h)) {
      state.activeTab = h;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!window.COURSE_DATA) {
      document.getElementById("appMain").innerHTML = `<div class="question-card"><h3>数据加载失败</h3><p>未检测到 <code>window.COURSE_DATA</code>，请确保 <code>data/</code> 目录文件完整。</p></div>`;
      return;
    }
    initExamScheduleCountdown();
    applyTabFromHash();
    window.addEventListener("hashchange", () => {
      applyTabFromHash();
      render();
    });
    bindGlobalEvents();
    render();
  });
})();
