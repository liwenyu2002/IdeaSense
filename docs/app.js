(() => {
  const I18N = {
    zh: {
      sealBadge: "放榜前封存 · Dec 7–8",
      repoBtn: "GitHub 仓库",
      heroTitle: "ICLR 2027 论文事前预测查询",
      heroSub: "输入 OpenReview ID、投稿编号或标题关键词，检索放榜前封存的 33,222 篇在审投稿预测（不含实验结果）。",
      searchPlaceholder: "输入 OpenReview Forum ID（如 Dmtlofg7tK）、编号（18620）或标题关键词...",
      allAreas: "全部 21 个研究领域 (33,222)",
      sortMatch: "排序：最佳匹配 / incl2026",
      sortIs26: "排序：IdeaSense-27B-incl2026 排名",
      sortIs25: "排序：IdeaSense-27B (≤2025) 排名",
      sortGem: "排序：Gemini 4 Neon 排名",
      randomBtn: "🎲 随机看一篇",
      tracksBtn: "📊 21 领域分布",
      tryLabel: "示例：",
      loadingText: "正在加载 33,222 篇加密封存预测索引（~7 MB）...",
      loadError: "索引加载失败：请通过 GitHub Pages 或本地 HTTP 服务访问（不可直接用 file:// 打开）。",
      tracksTitle: "21 个细分方向事前预测通过率一览（各模型取各自在审池前 35% 为 Accept）",
      tracksSub: "点击任意一行即可筛选查看该方向的全部投稿。",
      thArea: "研究领域 (Primary Area)",
      thCount: "在审篇数",
      copyLink: "复制分享链接",
      copied: "已复制 ✓",
      detailNote: "注：所有预测均基于去掉全部实验结果、表格和 Rebuttal 后的 6 段式 Idea 卡生成。跨方向比较时，建议优先看「同领域排名」（不看实验时，纯理论方向绝对分普遍偏高，工程/数据集方向偏低）。",
      resultsTitle: "检索结果",
      resultsTitleAll: "全部在审投稿列表（按当前排序）",
      showMore: "加载更多 (+50)",
      emptyState: "没有找到匹配的 ICLR 2027 在审投稿，请检查 ID 是否属于今年 33,222 篇有效在审论文（撤稿与格式拒稿未纳入）。",
      releasesLink: "时间戳 Releases",
      footerNote: "ICLR 2027 放榜前前瞻预测 · 所有分数均于 2026 年 12 月 16 日官方放榜前通过 SHA-256 锁定。",
      consensusPrefix: "4 模型共识：",
      consensusAccept: "个预测 Accept",
      inFieldRank: "同领域排名",
      globalRank: "全场排名",
      topPct: "前",
      blockedGemini: "该篇触发 Gemini 上游 SAFETY 安全过滤（prompt_blocked），未返回打分（记为 null）。",
      cohortTitle: "2,000 篇 6 模型同台抽样队列额外对照",
      cohortSub: "按各模型自身前 35% 排序切线判定 Accept / Reject",
      blockedClaude: "触发 Anthropic 上游安全过滤返回空响应（null）",
      m_is26_sub: "≤2025 + ICLR 2026 · 时间线对齐推荐",
      m_is25_sub: "≤2025 · 12 月 7 日基准封存",
      m_dsv_sub: "≤2025 · 另一开源底座交叉对照",
      m_gem_sub: "商业旗舰 · 全量 33k 增补封存",
      probCal: "校准概率",
      overallScore: "综合分",
      soundScore: "严谨度",
    },
    en: {
      sealBadge: "Pre-Decision Sealed · Dec 7–8",
      repoBtn: "GitHub Repo",
      heroTitle: "ICLR 2027 Pre-Decision Paper Lookup",
      heroSub: "Search SHA-256 sealed predictions across all 33,222 active submissions by OpenReview Forum ID, paper number, or title keywords (results withheld).",
      searchPlaceholder: "Enter OpenReview Forum ID (e.g. Dmtlofg7tK), paper # (18620), or title keywords...",
      allAreas: "All 21 Primary Areas (33,222)",
      sortMatch: "Sort: Best Match / incl2026",
      sortIs26: "Sort: IdeaSense-27B-incl2026 Rank",
      sortIs25: "Sort: IdeaSense-27B (≤2025) Rank",
      sortGem: "Sort: Gemini 4 Neon Rank",
      randomBtn: "🎲 Random Paper",
      tracksBtn: "📊 21-Track Breakdown",
      tryLabel: "Examples:",
      loadingText: "Loading sealed index of 33,222 active submissions (~7 MB)...",
      loadError: "Failed to load index: open via GitHub Pages or a local HTTP server (file:// is blocked by CORS).",
      tracksTitle: "Per-Track Predicted Acceptance Rate Across All 21 Primary Areas (Top 35% per model)",
      tracksSub: "Click any track row to filter the submission list below.",
      thArea: "Primary Area",
      thCount: "Active Papers",
      copyLink: "Copy Share Link",
      copied: "Copied ✓",
      detailNote: "Note: All models saw only a result-free 6-section Idea Card (no empirical results, tables, or rebuttals). Check Within-Field Rank first when comparing across tracks, as theory/generative ideas tend to score higher without results.",
      resultsTitle: "Matching Submissions",
      resultsTitleAll: "All Active Submissions",
      showMore: "Show More (+50)",
      emptyState: "No matching active ICLR 2027 submissions found (withdrawn and desk-rejected papers are excluded).",
      releasesLink: "Timestamped Releases",
      footerNote: "ICLR 2027 Pre-Decision Prospective Release · Predictions SHA-256 sealed ahead of Dec 16, 2026 decisions.",
      consensusPrefix: "4-Model Consensus: ",
      consensusAccept: " predict Accept",
      inFieldRank: "Within-Field Rank",
      globalRank: "Global Rank",
      topPct: "Top ",
      blockedGemini: "Blocked by Gemini upstream SAFETY filter (prompt_blocked); recorded as null.",
      cohortTitle: "2,000-Paper 6-Model Cohort Comparison",
      cohortSub: "Symmetric Top-35% rank cutoff per model",
      blockedClaude: "Empty upstream safety-filter response (null)",
      m_is26_sub: "≤2025 + ICLR 2026 · Time-aligned specialist",
      m_is25_sub: "≤2025 · Dec 7 base seal",
      m_dsv_sub: "≤2025 · Second open-weight architecture",
      m_gem_sub: "Commercial flagship · Dec 8 full-33k addendum",
      probCal: "Calibrated Prob",
      overallScore: "Overall",
      soundScore: "Soundness",
    },
  };

  let lang = localStorage.getItem("ideasense_lang") || ((navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en");
  let DB = null;
  let byForum = new Map();
  let filtered = [];
  let shownLimit = 50;
  let selectedForum = null;
  let debounceTimer = null;

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function applyLang() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    $("langToggle").textContent = lang === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k === "allAreas" && DB) {
        el.textContent = lang === "zh" ? `全部 21 个研究领域 (${DB.rows.length.toLocaleString()})` : `All 21 Primary Areas (${DB.rows.length.toLocaleString()})`;
      } else {
        el.textContent = t(k);
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });
    if (DB) {
      renderTracksTable();
      if (selectedForum) renderDetail(selectedForum, false);
      renderResults();
    }
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function topPctStr(rank, total) {
    const p = Math.max(0.1, (rank / Math.max(1, total)) * 100.0);
    return `${t("topPct")}${p.toFixed(1)}%`;
  }

  function fillWidth(rank, total) {
    const pct = 100.0 * (1.0 - (rank - 1) / Math.max(1, total));
    return Math.max(2, Math.min(100, pct)).toFixed(1);
  }

  function barColor(tierIdx, featured) {
    if (tierIdx === 0) return featured ? "#2563EB" : "#059669";
    if (tierIdx === 1) return "#059669";
    if (tierIdx === 2) return "#D97706";
    return "#94A3B8";
  }

  function tierPill(tierIdx) {
    const name = DB.tiers[tierIdx] || "Reject";
    return `<span class="pill tier-${tierIdx}">${esc(name)}</span>`;
  }

  function decPill(isAccept) {
    return `<span class="pill ${isAccept ? "dec-accept" : "dec-reject"}">${isAccept ? "Accept" : "Reject"}</span>`;
  }

  function buildModelCard({ title, subtitle, rank, total, areaRank, areaTotal, tierIdx, featured, extraHtml, nullMsg }) {
    if (nullMsg) {
      return `
        <div class="model-card">
          <div class="model-card-head">
            <div><div class="model-name">${esc(title)}</div><div class="model-tag">${esc(subtitle)}</div></div>
            <span class="pill dec-reject">Null</span>
          </div>
          <div class="safety-note">${esc(nullMsg)}</div>
        </div>
      `;
    }
    const isAcc = tierIdx <= 1;
    const color = barColor(tierIdx, featured);
    return `
      <div class="model-card ${featured ? "featured" : ""}">
        <div class="model-card-head">
          <div>
            <div class="model-name">${esc(title)}</div>
            <div class="model-tag">${esc(subtitle)}</div>
          </div>
          <div class="badge-row">
            ${decPill(isAcc)}
            ${tierPill(tierIdx)}
          </div>
        </div>
        <div class="rank-block">
          <div class="rank-row">
            <div class="rank-label-line">
              <span class="rank-label">${esc(t("inFieldRank"))}</span>
              <span class="rank-val">#${areaRank.toLocaleString()} / ${areaTotal.toLocaleString()} (${topPctStr(areaRank, areaTotal)})</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${fillWidth(areaRank, areaTotal)}%;background:${color};"></div></div>
          </div>
          <div class="rank-row">
            <div class="rank-label-line">
              <span class="rank-label">${esc(t("globalRank"))}</span>
              <span class="rank-val">#${rank.toLocaleString()} / ${total.toLocaleString()} (${topPctStr(rank, total)})</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${fillWidth(rank, total)}%;background:${color};opacity:0.75;"></div></div>
          </div>
        </div>
        ${extraHtml ? `<div class="extra-scores">${extraHtml}</div>` : ""}
      </div>
    `;
  }

  function renderDetail(forum, scrollToCard = false) {
    const row = byForum.get(forum);
    if (!row) return;
    selectedForum = forum;
    const [fid, num, title, areaIdx, v25, vdsv, v26, vgem] = row;
    const areaName = DB.areas[areaIdx];
    const areaTotal = DB.area_totals[areaIdx];
    const totalN = DB.rows.length;

    $("detailNumber").textContent = `#${num}`;
    $("detailOpenReview").href = `https://openreview.net/forum?id=${encodeURIComponent(fid)}`;
    $("detailOpenReview").textContent = `${fid} · OpenReview ↗`;
    $("detailAreaPill").textContent = areaName;
    $("detailAreaPill").onclick = () => {
      $("areaFilter").value = String(areaIdx);
      runFilter();
    };
    $("detailTitle").textContent = title;

    // Consensus across full-pool models
    let accCnt = 0;
    let validCnt = 3;
    if (v26[3] <= 1) accCnt++;
    if (v25[3] <= 1) accCnt++;
    if (vdsv[3] <= 1) accCnt++;
    if (vgem) {
      validCnt = 4;
      if (vgem[3] <= 1) accCnt++;
    }
    const consColor = accCnt >= 3 ? "var(--emerald)" : accCnt === 0 ? "var(--slate)" : "var(--amber)";
    $("consensusStrip").innerHTML = `
      <div><strong>${esc(t("consensusPrefix"))}</strong><span style="color:${consColor};font-weight:700;">${accCnt} / ${validCnt}</span>${esc(t("consensusAccept"))}</div>
      <div class="badge-row">
        <span class="mini-pill ${v26[3] <= 1 ? "dec-accept" : "dec-reject"}">incl2026: ${v26[3] <= 1 ? "Accept" : "Reject"}</span>
        <span class="mini-pill ${v25[3] <= 1 ? "dec-accept" : "dec-reject"}">IS-27B: ${v25[3] <= 1 ? "Accept" : "Reject"}</span>
        <span class="mini-pill ${vdsv[3] <= 1 ? "dec-accept" : "dec-reject"}">DSV4: ${vdsv[3] <= 1 ? "Accept" : "Reject"}</span>
        ${vgem ? `<span class="mini-pill ${vgem[3] <= 1 ? "dec-accept" : "dec-reject"}">Gem4N: ${vgem[3] <= 1 ? "Accept" : "Reject"}</span>` : `<span class="mini-pill dec-reject">Gem4N: Null</span>`}
      </div>
    `;

    const cardsHtml = [
      buildModelCard({
        title: "IdeaSense-27B-incl2026",
        subtitle: t("m_is26_sub"),
        rank: v26[0],
        total: totalN,
        areaRank: v26[2],
        areaTotal,
        tierIdx: v26[3],
        featured: true,
        extraHtml: `<span>${esc(t("probCal"))}: <strong>${v26[4].toFixed(3)}</strong></span><span>Area #<strong>${v26[2]}</strong>/${areaTotal}</span>`,
      }),
      buildModelCard({
        title: "Gemini 4 Neon",
        subtitle: t("m_gem_sub"),
        rank: vgem ? vgem[0] : 0,
        total: totalN - 1,
        areaRank: vgem ? vgem[2] : 0,
        areaTotal,
        tierIdx: vgem ? vgem[3] : 3,
        featured: true,
        extraHtml: vgem ? `<span>${esc(t("overallScore"))}: <strong>${vgem[4].toFixed(4)}</strong></span><span>${esc(t("soundScore"))}: <strong>${vgem[5].toFixed(4)}</strong></span>` : "",
        nullMsg: vgem ? null : t("blockedGemini"),
      }),
      buildModelCard({
        title: "IdeaSense-27B (≤2025)",
        subtitle: t("m_is25_sub"),
        rank: v25[0],
        total: totalN,
        areaRank: v25[2],
        areaTotal,
        tierIdx: v25[3],
        featured: false,
        extraHtml: `<span>${esc(t("probCal"))}: <strong>${v25[4].toFixed(3)}</strong></span><span>Area #<strong>${v25[2]}</strong>/${areaTotal}</span>`,
      }),
      buildModelCard({
        title: "IdeaSense-DSV4Pro (≤2025)",
        subtitle: t("m_dsv_sub"),
        rank: vdsv[0],
        total: totalN,
        areaRank: vdsv[2],
        areaTotal,
        tierIdx: vdsv[3],
        featured: false,
        extraHtml: `<span>Area #<strong>${vdsv[2]}</strong>/${areaTotal}</span>`,
      }),
    ].join("");
    $("modelsGrid").innerHTML = cardsHtml;

    const c2k = DB.cohort2k[fid];
    if (c2k) {
      const mkMini = (name, arr, nullText) => {
        if (!arr) {
          return `<div class="cohort-mini"><div class="cohort-mini-top"><span>${esc(name)}</span><span class="mini-pill dec-reject">Null</span></div><div style="color:var(--text-muted);">${esc(nullText)}</div></div>`;
        }
        return `
          <div class="cohort-mini">
            <div class="cohort-mini-top"><span>${esc(name)}</span>${decPill(arr[2] === 1)}</div>
            <div>${esc(t("overallScore"))}: <strong>${arr[0].toFixed(4)}</strong> · ${esc(t("soundScore"))}: <strong>${arr[1].toFixed(4)}</strong></div>
          </div>
        `;
      };
      $("cohortSection").innerHTML = `
        <div class="cohort-head">
          <span class="cohort-title">${esc(t("cohortTitle"))}</span>
          <span style="font-size:0.78rem;color:#6D28D9;">${esc(t("cohortSub"))}</span>
        </div>
        <div class="cohort-grid">
          ${mkMini("Qwen4-Max", c2k.q)}
          ${mkMini("GPT-6.2-Astra", c2k.g)}
          ${mkMini("Claude Opus 5.5", c2k.c, t("blockedClaude"))}
        </div>
      `;
      $("cohortSection").classList.remove("hidden");
    } else {
      $("cohortSection").classList.add("hidden");
    }

    $("detailPanel").classList.remove("hidden");
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("id", fid);
      history.replaceState(null, "", url.toString());
    } catch (_) {}

    if (scrollToCard) {
      $("detailPanel").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderResults() {
    const q = $("searchInput").value.trim();
    const isFiltering = q.length > 0 || Number($("areaFilter").value) >= 0;
    $("resultsTitle").textContent = isFiltering ? t("resultsTitle") : t("resultsTitleAll");
    $("resultsCount").textContent = `${filtered.length.toLocaleString()} / ${DB.rows.length.toLocaleString()}`;

    if (filtered.length === 0) {
      $("resultsList").innerHTML = `<div class="empty-state">${esc(t("emptyState"))}</div>`;
      $("showMoreWrap").classList.add("hidden");
      return;
    }

    const slice = filtered.slice(0, shownLimit);
    $("resultsList").innerHTML = slice.map((r) => {
      const [fid, num, title, areaIdx, v25, , v26, vgem] = r;
      const selected = fid === selectedForum ? "selected" : "";
      const c2kMark = DB.cohort2k[fid] ? `<span class="mini-pill" style="background:var(--violet-soft);color:var(--violet);">2K Cohort</span>` : "";
      const gPill = vgem
        ? `<span class="mini-pill ${vgem[3] <= 1 ? "dec-accept" : "dec-reject"}">Gem4N #${vgem[0].toLocaleString()}</span>`
        : `<span class="mini-pill dec-reject">Gem4N Null</span>`;
      return `
        <div class="result-item ${selected}" data-forum="${esc(fid)}">
          <div class="result-main">
            <div class="result-title">${esc(title)}</div>
            <div class="result-sub">
              <span class="result-mono">#${num}</span>
              <span>·</span>
              <span class="result-mono">${esc(fid)}</span>
              <span>·</span>
              <span>${esc(DB.areas[areaIdx])}</span>
            </div>
          </div>
          <div class="result-badges">
            ${c2kMark}
            <span class="mini-pill ${v26[3] <= 1 ? "dec-accept" : "dec-reject"}">incl2026 #${v26[0].toLocaleString()}</span>
            <span class="mini-pill ${v25[3] <= 1 ? "dec-accept" : "dec-reject"}">IS25 #${v25[0].toLocaleString()}</span>
            ${gPill}
          </div>
        </div>
      `;
    }).join("");

    if (filtered.length > shownLimit) {
      $("showMoreWrap").classList.remove("hidden");
    } else {
      $("showMoreWrap").classList.add("hidden");
    }
  }

  function runFilter() {
    if (!DB) return;
    const rawQ = $("searchInput").value.trim();
    const q = rawQ.toLowerCase();
    const areaVal = Number($("areaFilter").value);
    const sortMode = $("sortSelect").value;
    $("clearBtn").classList.toggle("hidden", rawQ.length === 0);

    let out = [];
    const numQuery = /^\d+$/.test(q) ? Number(q) : null;

    for (let i = 0; i < DB.rows.length; i++) {
      const r = DB.rows[i];
      if (areaVal >= 0 && r[3] !== areaVal) continue;
      if (!q) {
        out.push(r);
        continue;
      }
      const fidLow = r[0].toLowerCase();
      if (fidLow === q || (numQuery !== null && r[1] === numQuery)) {
        out.push(r);
      } else if (fidLow.includes(q) || String(r[1]).includes(q) || r[2].toLowerCase().includes(q)) {
        out.push(r);
      }
    }

    if (sortMode === "is26" || (sortMode === "match" && !q)) {
      out.sort((a, b) => a[6][0] - b[6][0]);
    } else if (sortMode === "is25") {
      out.sort((a, b) => a[4][0] - b[4][0]);
    } else if (sortMode === "gem") {
      out.sort((a, b) => (a[7] ? a[7][0] : 999999) - (b[7] ? b[7][0] : 999999));
    } else if (sortMode === "match" && q) {
      const scoreMatch = (r) => {
        const fidLow = r[0].toLowerCase();
        if (fidLow === q || (numQuery !== null && r[1] === numQuery)) return 0;
        if (fidLow.startsWith(q)) return 1;
        if (r[2].toLowerCase().startsWith(q)) return 2;
        return 3;
      };
      out.sort((a, b) => scoreMatch(a) - scoreMatch(b) || a[6][0] - b[6][0]);
    }

    filtered = out;
    shownLimit = 50;

    // Auto-open on exact ID or exact paper number match
    if (out.length > 0) {
      const top = out[0];
      if (q && (top[0].toLowerCase() === q || (numQuery !== null && top[1] === numQuery))) {
        renderDetail(top[0], false);
      }
    }
    renderResults();
  }

  function renderTracksTable() {
    if (!DB) return;
    const rowsHtml = DB.areas.map((a, idx) => {
      const n = DB.area_totals[idx];
      const st = DB.area_stats[idx];
      return `
        <tr data-area-idx="${idx}">
          <td>${esc(a)}</td>
          <td class="num">${n.toLocaleString()}</td>
          <td class="num"><strong>${st[0].toFixed(1)}%</strong></td>
          <td class="num">${st[1].toFixed(1)}%</td>
          <td class="num">${st[2].toFixed(1)}%</td>
          <td class="num">${st[3].toFixed(1)}%</td>
        </tr>
      `;
    }).join("");
    $("tracksTableBody").innerHTML = rowsHtml;
  }

  function populateAreas() {
    const sel = $("areaFilter");
    DB.areas.forEach((a, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = `${a} (${DB.area_totals[idx].toLocaleString()})`;
      sel.appendChild(opt);
    });
  }

  async function init() {
    applyLang();
    try {
      const resp = await fetch("./data/iclr2027_lookup.json");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      DB = await resp.json();
      DB.rows.forEach((r) => byForum.set(r[0], r));
      $("loadStatus").classList.add("hidden");
      populateAreas();
      applyLang();

      const params = new URLSearchParams(window.location.search);
      const qId = params.get("id");
      if (qId && byForum.has(qId)) {
        $("searchInput").value = qId;
        runFilter();
        renderDetail(qId, false);
      } else {
        runFilter();
      }
    } catch (err) {
      const st = $("loadStatus");
      st.classList.add("error");
      st.innerHTML = `<span>${esc(t("loadError"))} (${esc(err.message)})</span>`;
    }
  }

  // Event Listeners
  $("langToggle").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    localStorage.setItem("ideasense_lang", lang);
    applyLang();
  });

  $("searchInput").addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runFilter, 50);
  });

  $("clearBtn").addEventListener("click", () => {
    $("searchInput").value = "";
    $("areaFilter").value = "-1";
    runFilter();
    $("searchInput").focus();
  });

  $("areaFilter").addEventListener("change", runFilter);
  $("sortSelect").addEventListener("change", runFilter);

  $("randomBtn").addEventListener("click", () => {
    if (!DB) return;
    const pool = filtered.length > 0 ? filtered : DB.rows;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    renderDetail(pick[0], true);
    renderResults();
  });

  $("tracksToggleBtn").addEventListener("click", () => {
    const panel = $("tracksPanel");
    const open = panel.classList.toggle("hidden");
    $("tracksToggleBtn").setAttribute("aria-expanded", String(!open));
  });

  $("closeTracksBtn").addEventListener("click", () => {
    $("tracksPanel").classList.add("hidden");
    $("tracksToggleBtn").setAttribute("aria-expanded", "false");
  });

  $("tracksTableBody").addEventListener("click", (e) => {
    const tr = e.target.closest("tr[data-area-idx]");
    if (!tr) return;
    $("areaFilter").value = tr.getAttribute("data-area-idx");
    $("tracksPanel").classList.add("hidden");
    runFilter();
  });

  document.querySelectorAll(".chip[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fid = btn.getAttribute("data-id");
      $("searchInput").value = fid;
      $("areaFilter").value = "-1";
      runFilter();
      renderDetail(fid, true);
    });
  });

  $("resultsList").addEventListener("click", (e) => {
    const item = e.target.closest(".result-item[data-forum]");
    if (!item) return;
    const fid = item.getAttribute("data-forum");
    renderDetail(fid, true);
    renderResults();
  });

  $("showMoreBtn").addEventListener("click", () => {
    shownLimit += 50;
    renderResults();
  });

  $("closeDetailBtn").addEventListener("click", () => {
    $("detailPanel").classList.add("hidden");
    selectedForum = null;
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("id");
      history.replaceState(null, "", url.toString());
    } catch (_) {}
    renderResults();
  });

  $("copyLinkBtn").addEventListener("click", async () => {
    if (!selectedForum) return;
    const url = `${window.location.origin}${window.location.pathname}?id=${encodeURIComponent(selectedForum)}`;
    try {
      await navigator.clipboard.writeText(url);
      $("copyLinkBtn").textContent = t("copied");
      setTimeout(() => { $("copyLinkBtn").textContent = t("copyLink"); }, 1600);
    } catch (_) {}
  });

  init();
})();
