(() => {
  const I18N = {
    zh: {
      brandSub: "ICLR 2027 事前预测查询",
      aboutBtn: "封存说明与领域",
      loadingStatus: "加载索引中…",
      readyStatus: "已放榜验真 · 32,950 篇",
      errorStatus: "索引加载失败",
      heroTitle: "查一查你的 ICLR 2027 论文",
      heroSub: "放榜前 9 天 SHA-256 封存 · 32,950 篇官方放榜验真：自研 27B 66.76% AUC 稳压 4 大闭源旗舰",
      searchPlaceholder: "输入 OpenReview ID（如 Dmtlofg7tK）、投稿编号或标题关键词…",
      tryLabel: "示例：",
      randomLink: "随机一篇",
      areaPrefix: "领域：",
      loadError: "索引加载失败：请通过 GitHub Pages 或本地 HTTP 服务访问（file:// 受浏览器安全限制无法读取 JSON）。",
      copyLink: "复制链接",
      copied: "已复制 ✓",
      detailNote: "所有预测均基于去掉实验结果的 6 段式想法卡生成。跨方向比较建议看「同领域排名」（不看实验时理论方向绝对分普遍偏高，工程/数据集偏低）。",
      resultsHeading: "检索结果",
      idleHeading: "精选示例（点击查看）",
      showMore: "显示更多 (+25)",
      emptyState: "未找到匹配的今年 ICLR 2027 在审投稿（撤稿与格式退稿未纳入）。",
      topPct: "前 ",
      inAreaLabel: "同领域",
      globalLabel: "全场",
      consensusFmt: (a, n) => `4 模型共识：${a} / ${n} 预测 Accept`,
      verdictCapFmt: (rArea, nArea, rGlob, nGlob) => `IdeaSense-27B-incl2026 · 同领域 #${rArea.toLocaleString()} / ${nArea.toLocaleString()} · 全场 #${rGlob.toLocaleString()} / ${nGlob.toLocaleString()}`,
      blockedGemini: "触发 Gemini 上游安全过滤（prompt_blocked），记为 Null",
      cohortHead: "2,000 篇 6 模型同台抽样队列额外对照",
      cohortSub: "按各自前 35% 排序判定",
      blockedClaude: "上游安全过滤空响应 (Null)",
      sub_is26: "≤2025 + ICLR 2026",
      sub_gem: "全量 33k 商业旗舰",
      sub_is25: "≤2025 基准",
      sub_dsv: "≤2025 第二底座",
      modalTitle: "放榜验真、封存说明与 21 领域",
      officialSecTitle: "ICLR 2027 放榜官方实盘验真（2026-12-17）",
      officialSecBody: "全量匹配 32,950 篇官方正式裁决（官方录用率 33.07%），事前 SHA-256 封存 100% 校验通过：IdeaSense-27B-incl2026 达 66.76% ROC-AUC（清晰集 74.23%），显著击败 Gemini 4 Neon（64.82%，+1.94 pp，p < 0.001），21 领域赢下 16 个；2,000 篇 7 模型同台稳居第 1（65.65% vs Neon 63.11% / Qwen4 58.18% / GPT-6.2 56.25% / Claude 5.5 53.33%）。",
      sealSecTitle: "放榜前独立封存（可本地验真）",
      sealSecBody: "所有预测均于 2026 年 12 月 16 日官方放榜前锁定并通过 SHA-256 公开存证，仓库内不含任何实验结果或评审信息：",
      officialAcceptFmt: (rm) => rm !== null ? `官方 Accept · 均分 ${rm.toFixed(2)}` : "官方 Accept",
      officialRejectFmt: (rm) => rm !== null ? `官方 Reject · 均分 ${rm.toFixed(2)}` : "官方 Reject",
      officialShortAcc: "实盘 Accept",
      officialShortRej: "实盘 Reject",
      officialPending: "官方待公布",
      modelsSecTitle: "4 套全量模型与切分口径",
      modelsSecBody: "为消除各模型打分松紧差异，统一按各自在审池前 35%（约占总投稿 27.2%）划为录用、后 65% 为拒稿（底层封存排名与 35% 切分线完全不变）。界面细分展示 5 档：前 5% 为 Strong Accept、5%–25% 为 Accept、25%–35% 为 Weak Accept（偏录用）、35%–55% 为 Weak Reject（偏拒稿）、后 45% 为 Reject。",
      tracksSecTitle: "按 21 个研究领域浏览（点击任意一行筛选）",
      thArea: "研究领域",
      thCount: "篇数",
    },
    en: {
      brandSub: "ICLR 2027 Pre-Decision Lookup",
      aboutBtn: "Seals & Tracks",
      loadingStatus: "Loading index…",
      readyStatus: "Verified · 32,950 decided",
      errorStatus: "Load failed",
      heroTitle: "Look Up Your ICLR 2027 Submission",
      heroSub: "SHA-256 sealed 9 days pre-decision · Verified on 32,950 official decisions: IdeaSense-27B 66.76% AUC (#1 across 7 models)",
      searchPlaceholder: "Enter OpenReview ID (e.g. Dmtlofg7tK), paper #, or title keywords…",
      tryLabel: "Examples:",
      randomLink: "Random paper",
      areaPrefix: "Track: ",
      loadError: "Failed to load lookup JSON: please open via GitHub Pages or a local HTTP server (file:// blocks fetch).",
      copyLink: "Copy link",
      copied: "Copied ✓",
      detailNote: "Predictions rely strictly on result-free 6-section Idea Cards (no experimental outcomes or rebuttals). Compare Within-Field Rank across tracks, as theory ideas tend to score higher without results.",
      resultsHeading: "Matching Submissions",
      idleHeading: "Sample Submissions (click to inspect)",
      showMore: "Show more (+25)",
      emptyState: "No matching active ICLR 2027 submissions found (withdrawn and desk-rejected papers excluded).",
      topPct: "Top ",
      inAreaLabel: "Track",
      globalLabel: "All",
      consensusFmt: (a, n) => `Consensus: ${a} / ${n} predict Accept`,
      verdictCapFmt: (rArea, nArea, rGlob, nGlob) => `IdeaSense-27B-incl2026 · Track #${rArea.toLocaleString()} / ${nArea.toLocaleString()} · Global #${rGlob.toLocaleString()} / ${nGlob.toLocaleString()}`,
      blockedGemini: "Blocked by Gemini upstream SAFETY filter (null)",
      cohortHead: "2,000-Paper 6-Model Cohort Comparison",
      cohortSub: "Symmetric Top-35% cutoff",
      blockedClaude: "Upstream safety filter null",
      sub_is26: "≤2025 + ICLR 2026",
      sub_gem: "Full-33k commercial flagship",
      sub_is25: "≤2025 base seal",
      sub_dsv: "≤2025 second backbone",
      modalTitle: "Official Audit, Seals & 21 Tracks",
      officialSecTitle: "Official ICLR 2027 Post-Decision Audit (Dec 17, 2026)",
      officialSecBody: "Matched 32,950 official decisions (33.07% accept rate) with all pre-decision SHA-256 seals verified OK: IdeaSense-27B-incl2026 leads at 66.76% ROC-AUC (74.23% clear subset), beating Gemini 4 Neon (64.82%, +1.94 pp, p < 0.001) in 16/21 areas while running ~2,000x faster; #1 across all 7 models in the 2,000-paper cohort (65.65% vs Neon 63.11% / Qwen4 58.18% / GPT-6.2 56.25% / Claude 5.5 53.33%).",
      sealSecTitle: "Timestamped SHA-256 Seals (Independently Verifiable)",
      sealSecBody: "Every prediction was publicly sealed before Dec 16, 2026 official decisions with zero experimental outcomes or review scores:",
      officialAcceptFmt: (rm) => rm !== null ? `Official Accept · avg ${rm.toFixed(2)}` : "Official Accept",
      officialRejectFmt: (rm) => rm !== null ? `Official Reject · avg ${rm.toFixed(2)}` : "Official Reject",
      officialShortAcc: "Actual Accept",
      officialShortRej: "Actual Reject",
      officialPending: "Decision Pending",
      modelsSecTitle: "4 Full-Pool Models & Symmetric Cutoff",
      modelsSecBody: "To remove calibration offsets, every model uses its own Top 35% active rank (~27.2% of total submissions) as Accept and Bottom 65% as Reject (sealed ranks and the 35% cutoff are unchanged): Strong Accept (Top 5%), Accept (5–25%), Weak Accept (25–35%, Accept-leaning), Weak Reject (35–55%, Reject-leaning), Reject (Bottom 45%).",
      tracksSecTitle: "Browse All 21 Primary Areas (click any row to filter)",
      thArea: "Primary Area",
      thCount: "Active",
    },
  };

  const SAMPLE_IDS = ["Dmtlofg7tK", "QXtsuHbshS", "0eZPOQ9T5r", "uFpDYS4TH3"];
  let lang = localStorage.getItem("ideasense_lang") || ((navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en");
  let DB = null;
  let byForum = new Map();
  let filtered = [];
  let shownLimit = 25;
  let selectedArea = -1;
  let selectedForum = null;
  let debounceTimer = null;

  const $ = (id) => document.getElementById(id);
  const t = (k) => (I18N[lang] && I18N[lang][k]) ?? I18N.en[k] ?? k;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function topPctStr(rank, total) {
    const p = Math.max(0.1, (rank / Math.max(1, total)) * 100.0);
    return `${t("topPct")}${p.toFixed(1)}%`;
  }

  function fillPct(rank, total) {
    return Math.max(2, Math.min(100, 100.0 * (1.0 - (rank - 1) / Math.max(1, total)))).toFixed(1);
  }

  function displayTier(tierIdx, rank, total) {
    if (tierIdx === 0) {
      return { label: "Strong Accept", cls: "badge-strong", color: "var(--accent)" };
    }
    if (tierIdx === 1) {
      const frac = rank / Math.max(1, total);
      if (frac > 0.25) {
        return { label: "Weak Accept", cls: "badge-weak-accept", color: "var(--sage)" };
      }
      return { label: "Accept", cls: "badge-accept", color: "var(--moss)" };
    }
    if (tierIdx === 2) {
      return { label: "Weak Reject", cls: "badge-weak-reject", color: "var(--ochre)" };
    }
    return { label: "Reject", cls: "badge-reject", color: "rgba(24, 23, 21, 0.25)" };
  }

  function applyLang() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    $("langToggle").textContent = lang === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k === "loadingStatus" && DB) {
        el.textContent = t("readyStatus");
      } else {
        el.textContent = t(k);
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });
    if (DB) {
      $("statusText").textContent = t("readyStatus");
      renderAreaChip();
      renderTracksTable();
      if (selectedForum) renderDetail(selectedForum, false);
      renderListState();
    }
  }

  function renderAreaChip() {
    if (selectedArea >= 0 && DB) {
      $("clearAreaChip").textContent = `${t("areaPrefix")}${DB.areas[selectedArea]} ✕`;
      $("areaChipWrap").classList.remove("hidden");
    } else {
      $("areaChipWrap").classList.add("hidden");
    }
  }

  function renderRowItem(r) {
    const [fid, num, title, areaIdx, , , v26, , truth] = r;
    const isSel = fid === selectedForum ? "selected" : "";
    const tier = displayTier(v26[3], v26[0], DB.rows.length);
    const officialBadge = truth
      ? `<span class="mini-badge ${truth[0] ? "badge-official-accept" : "badge-official-reject"}">${esc(truth[0] ? t("officialShortAcc") : t("officialShortRej"))}</span>`
      : "";
    return `
      <div class="hist-row ${isSel}" data-forum="${esc(fid)}">
        <div class="hist-row-left">
          <div class="hist-row-title">${esc(title)}</div>
          <div class="hist-row-sub"><span class="mono">#${num} · ${esc(fid)}</span> · ${esc(DB.areas[areaIdx])}</div>
        </div>
        <div class="hist-row-right mono">
          <span>#${v26[0].toLocaleString()}</span>
          <span class="mini-badge ${tier.cls}">${esc(tier.label)}</span>
          ${officialBadge}
        </div>
      </div>
    `;
  }

  function renderListState() {
    const q = $("searchInput").value.trim();
    const activeSearch = q.length > 0 || selectedArea >= 0;
    renderAreaChip();

    if (!activeSearch) {
      $("resultsWrap").classList.add("hidden");
      if (selectedForum) {
        $("idleWrap").classList.add("hidden");
      } else {
        const samples = SAMPLE_IDS.map((id) => byForum.get(id)).filter(Boolean);
        $("idleList").innerHTML = samples.map(renderRowItem).join("");
        $("idleWrap").classList.remove("hidden");
      }
      return;
    }

    $("idleWrap").classList.add("hidden");
    $("resultsWrap").classList.remove("hidden");
    $("resultsCount").textContent = `${filtered.length.toLocaleString()} / ${DB.rows.length.toLocaleString()}`;

    if (filtered.length === 0) {
      $("resultsList").innerHTML = `<div class="empty-state">${esc(t("emptyState"))}</div>`;
      $("showMoreWrap").classList.add("hidden");
      return;
    }

    $("resultsList").innerHTML = filtered.slice(0, shownLimit).map(renderRowItem).join("");
    $("showMoreWrap").classList.toggle("hidden", filtered.length <= shownLimit);
  }

  function buildModelRow({ name, sub, rank, total, areaRank, areaTotal, tierIdx, extra, nullMsg }) {
    if (nullMsg) {
      return `
        <div class="model-row">
          <div class="model-row-top">
            <div><span class="model-row-name">${esc(name)}</span><span class="model-row-sub">${esc(sub)}</span></div>
            <div class="model-row-metrics"><span class="mini-badge badge-border">${esc(nullMsg)}</span></div>
          </div>
        </div>
      `;
    }
    const tier = displayTier(tierIdx, rank, total);
    const pct = fillPct(areaRank, areaTotal);
    return `
      <div class="model-row">
        <div class="model-row-top">
          <div><span class="model-row-name">${esc(name)}</span><span class="model-row-sub">${esc(sub)}</span></div>
          <div class="model-row-metrics mono">
            <span>${esc(t("inAreaLabel"))} <strong>#${areaRank.toLocaleString()}</strong>/${areaTotal.toLocaleString()} (${topPctStr(areaRank, areaTotal)})</span>
            <span>${esc(t("globalLabel"))} #${rank.toLocaleString()}</span>
            ${extra ? `<span>${esc(extra)}</span>` : ""}
            <span class="mini-badge ${tier.cls}">${esc(tier.label)}</span>
          </div>
        </div>
        <div class="hair-track"><div class="hair-fill" style="width:${pct}%;background:${tier.color};"></div></div>
      </div>
    `;
  }

  function renderDetail(forum, scroll = false) {
    const row = byForum.get(forum);
    if (!row) return;
    selectedForum = forum;
    const [fid, num, title, areaIdx, v25, vdsv, v26, vgem, truth] = row;
    const areaName = DB.areas[areaIdx];
    const areaTotal = DB.area_totals[areaIdx];
    const totalN = DB.rows.length;

    $("detailNumber").textContent = `#${num}`;
    $("detailOpenReview").href = `https://openreview.net/forum?id=${encodeURIComponent(fid)}`;
    $("detailOpenReview").textContent = `${fid} ↗`;
    $("detailAreaBtn").textContent = areaName;
    $("detailAreaBtn").onclick = () => {
      selectedArea = areaIdx;
      runFilter();
    };
    $("detailTitle").textContent = title;

    let accCnt = 0;
    let validCnt = 3;
    if (v26[3] <= 1) accCnt++;
    if (v25[3] <= 1) accCnt++;
    if (vdsv[3] <= 1) accCnt++;
    if (vgem) { validCnt = 4; if (vgem[3] <= 1) accCnt++; }

    const primaryTier = displayTier(v26[3], v26[0], totalN);
    const officialPill = truth
      ? `<span class="badge ${truth[0] ? "badge-official-accept" : "badge-official-reject"}">${esc(truth[0] ? I18N[lang].officialAcceptFmt(truth[1]) : I18N[lang].officialRejectFmt(truth[1]))}</span>`
      : `<span class="badge badge-reject">${esc(t("officialPending"))}</span>`;
    $("verdictStrip").innerHTML = `
      <div>
        <div class="verdict-num">${esc(topPctStr(v26[2], areaTotal))}</div>
        <div class="verdict-cap">${esc(I18N[lang].verdictCapFmt(v26[2], areaTotal, v26[0], totalN))}</div>
      </div>
      <div class="verdict-right">
        <div class="verdict-badges">
          <span class="badge ${primaryTier.cls}">${esc(primaryTier.label)}</span>
          ${officialPill}
        </div>
        <span class="verdict-consensus">${esc(I18N[lang].consensusFmt(accCnt, validCnt))}</span>
      </div>
    `;

    $("modelRows").innerHTML = [
      buildModelRow({
        name: "IdeaSense-27B-incl2026",
        sub: t("sub_is26"),
        rank: v26[0],
        total: totalN,
        areaRank: v26[2],
        areaTotal,
        tierIdx: v26[3],
        extra: `prob ${v26[4].toFixed(2)}`,
      }),
      buildModelRow({
        name: "Gemini 4 Neon",
        sub: t("sub_gem"),
        rank: vgem ? vgem[0] : 0,
        total: totalN - 1,
        areaRank: vgem ? vgem[2] : 0,
        areaTotal,
        tierIdx: vgem ? vgem[3] : 3,
        extra: vgem ? `${vgem[4].toFixed(3)} / snd ${vgem[5].toFixed(3)}` : "",
        nullMsg: vgem ? null : t("blockedGemini"),
      }),
      buildModelRow({
        name: "IdeaSense-27B",
        sub: t("sub_is25"),
        rank: v25[0],
        total: totalN,
        areaRank: v25[2],
        areaTotal,
        tierIdx: v25[3],
        extra: `prob ${v25[4].toFixed(2)}`,
      }),
      buildModelRow({
        name: "IdeaSense-DSV4Pro",
        sub: t("sub_dsv"),
        rank: vdsv[0],
        total: totalN,
        areaRank: vdsv[2],
        areaTotal,
        tierIdx: vdsv[3],
      }),
    ].join("");

    const c2k = DB.cohort2k[fid];
    if (c2k) {
      const mkMini = (name, arr, nullText) => {
        if (!arr) {
          return `<div class="cohort-item"><div class="cohort-item-name"><span>${esc(name)}</span><span class="mini-badge badge-reject">Null</span></div><div style="color:var(--muted);">${esc(nullText)}</div></div>`;
        }
        return `
          <div class="cohort-item">
            <div class="cohort-item-name"><span>${esc(name)}</span><span class="mini-badge ${arr[2] ? "badge-accept" : "badge-reject"}">${arr[2] ? "Accept" : "Reject"}</span></div>
            <div class="mono">${arr[0].toFixed(4)} / snd ${arr[1].toFixed(4)}</div>
          </div>
        `;
      };
      $("cohortStrip").innerHTML = `
        <div class="cohort-strip-head">
          <span>${esc(t("cohortHead"))}</span>
          <span style="color:var(--muted);font-weight:400;">${esc(t("cohortSub"))}</span>
        </div>
        <div class="cohort-items">
          ${mkMini("Qwen4-Max", c2k.q)}
          ${mkMini("GPT-6.2-Astra", c2k.g)}
          ${mkMini("Claude Opus 5.5", c2k.c, t("blockedClaude"))}
        </div>
      `;
      $("cohortStrip").classList.remove("hidden");
    } else {
      $("cohortStrip").classList.add("hidden");
    }

    $("detailPanel").classList.remove("hidden");
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("id", fid);
      history.replaceState(null, "", u.toString());
    } catch (_) {}

    if (scroll) {
      $("detailPanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    renderListState();
  }

  function runFilter() {
    if (!DB) return;
    const rawQ = $("searchInput").value.trim();
    const q = rawQ.toLowerCase();
    $("clearBtn").classList.toggle("hidden", rawQ.length === 0);

    if (!q && selectedArea < 0) {
      filtered = [];
      renderListState();
      return;
    }

    const numQ = /^\d+$/.test(q) ? Number(q) : null;
    const out = [];
    for (let i = 0; i < DB.rows.length; i++) {
      const r = DB.rows[i];
      if (selectedArea >= 0 && r[3] !== selectedArea) continue;
      if (!q) {
        out.push(r);
        continue;
      }
      const fidLow = r[0].toLowerCase();
      if (fidLow === q || (numQ !== null && r[1] === numQ) || fidLow.includes(q) || String(r[1]).includes(q) || r[2].toLowerCase().includes(q)) {
        out.push(r);
      }
    }

    if (q) {
      const score = (r) => {
        const f = r[0].toLowerCase();
        if (f === q || (numQ !== null && r[1] === numQ)) return 0;
        if (f.startsWith(q)) return 1;
        if (r[2].toLowerCase().startsWith(q)) return 2;
        return 3;
      };
      out.sort((a, b) => score(a) - score(b) || a[6][0] - b[6][0]);
    } else {
      out.sort((a, b) => a[6][2] - b[6][2]);
    }

    filtered = out;
    shownLimit = 25;

    if (out.length > 0 && q) {
      const top = out[0];
      if (top[0].toLowerCase() === q || (numQ !== null && top[1] === numQ)) {
        renderDetail(top[0], false);
        return;
      }
    }
    renderListState();
  }

  function renderTracksTable() {
    if (!DB) return;
    $("tracksTableBody").innerHTML = DB.areas.map((a, idx) => `
      <tr data-area-idx="${idx}">
        <td>${esc(a)}</td>
        <td class="num">${DB.area_totals[idx].toLocaleString()}</td>
        <td class="num"><strong>${DB.area_stats[idx][0].toFixed(1)}%</strong></td>
        <td class="num">${DB.area_stats[idx][1].toFixed(1)}%</td>
        <td class="num">${DB.area_stats[idx][3].toFixed(1)}%</td>
      </tr>
    `).join("");
  }

  async function init() {
    applyLang();
    try {
      const resp = await fetch("./data/iclr2027_lookup.json");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      DB = await resp.json();
      DB.rows.forEach((r) => byForum.set(r[0], r));
      $("statusDot").classList.remove("loading");
      $("statusText").textContent = t("readyStatus");
      renderTracksTable();

      const params = new URLSearchParams(window.location.search);
      const qId = params.get("id");
      if (qId && byForum.has(qId)) {
        $("searchInput").value = qId;
        renderDetail(qId, false);
      } else {
        renderListState();
      }
    } catch (err) {
      $("statusDot").classList.remove("loading");
      $("statusDot").classList.add("error");
      $("statusText").textContent = t("errorStatus");
      $("loadError").textContent = `${t("loadError")} (${err.message})`;
      $("loadError").classList.remove("hidden");
    }
  }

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
    runFilter();
    $("searchInput").focus();
  });

  $("clearAreaChip").addEventListener("click", () => {
    selectedArea = -1;
    runFilter();
  });

  $("randomBtn").addEventListener("click", () => {
    if (!DB) return;
    const pool = filtered.length > 0 ? filtered : DB.rows;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    renderDetail(pick[0], true);
  });

  document.querySelectorAll(".quiet-link[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fid = btn.getAttribute("data-id");
      $("searchInput").value = fid;
      selectedArea = -1;
      renderDetail(fid, true);
    });
  });

  const handleRowClick = (e) => {
    const row = e.target.closest(".hist-row[data-forum]");
    if (!row) return;
    renderDetail(row.getAttribute("data-forum"), true);
  };
  $("resultsList").addEventListener("click", handleRowClick);
  $("idleList").addEventListener("click", handleRowClick);

  $("showMoreBtn").addEventListener("click", () => {
    shownLimit += 25;
    renderListState();
  });

  $("closeDetailBtn").addEventListener("click", () => {
    $("detailPanel").classList.add("hidden");
    selectedForum = null;
    try {
      const u = new URL(window.location.href);
      u.searchParams.delete("id");
      history.replaceState(null, "", u.toString());
    } catch (_) {}
    renderListState();
  });

  $("copyLinkBtn").addEventListener("click", async () => {
    if (!selectedForum) return;
    const url = `${window.location.origin}${window.location.pathname}?id=${encodeURIComponent(selectedForum)}`;
    try {
      await navigator.clipboard.writeText(url);
      $("copyLinkBtn").textContent = t("copied");
      setTimeout(() => { $("copyLinkBtn").textContent = t("copyLink"); }, 1500);
    } catch (_) {}
  });

  $("aboutBtn").addEventListener("click", () => $("aboutModal").classList.remove("hidden"));
  $("closeModalBtn").addEventListener("click", () => $("aboutModal").classList.add("hidden"));
  $("aboutModal").addEventListener("click", (e) => {
    if (e.target === $("aboutModal")) $("aboutModal").classList.add("hidden");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("aboutModal").classList.add("hidden");
  });

  $("tracksTableBody").addEventListener("click", (e) => {
    const tr = e.target.closest("tr[data-area-idx]");
    if (!tr) return;
    selectedArea = Number(tr.getAttribute("data-area-idx"));
    $("aboutModal").classList.add("hidden");
    runFilter();
  });

  init();
})();
