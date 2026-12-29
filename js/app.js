(function () {
  // Convert raw URLs in prose into clean clickable YouTube pills while keeping full URL accessible
  function linkify(html) {
    return html.replace(/(https?:\/\/[^\s<)"'،؛]+)/g, function (url) {
      let cleanUrl = url;
      let trailing = "";
      while (/[.,؛،:)]$/.test(cleanUrl)) {
        trailing = cleanUrl.slice(-1) + trailing;
        cleanUrl = cleanUrl.slice(0, -1);
      }
      let label = "رابط YouTube";
      if (cleanUrl.includes("youtube.com/watch?v=")) {
        const m = cleanUrl.match(/v=([^&]+)/);
        label = m ? `▶ YouTube (${m[1]})` : "▶ فيديو YouTube";
      } else if (cleanUrl.includes("youtube.com/shorts/")) {
        const m = cleanUrl.match(/shorts\/([^?&/]+)/);
        label = m ? `⚡ Short (${m[1]})` : "⚡ YouTube Short";
      } else if (cleanUrl.includes("youtube.com/live/")) {
        const m = cleanUrl.match(/live\/([^?&/]+)/);
        label = m ? `🔴 Live (${m[1]})` : "🔴 بث YouTube";
      } else if (cleanUrl.includes("youtube.com/@")) {
        const m = cleanUrl.match(/youtube\.com\/(@[^/?]+)/);
        label = m ? `📺 ${m[1]}` : "📺 قناة YouTube";
      }
      return `<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer" class="yt-link" title="${cleanUrl}">${label}</a>${trailing}`;
    });
  }

  window.scrollToSection = function (id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    // Close mobile sidebar if open
    document.getElementById("sidebar")?.classList.remove("mobile-open");
    document.getElementById("sidebarBackdrop")?.classList.remove("visible");
  };

  function renderOverview(data) {
    const introBox = document.getElementById("overviewIntro");
    introBox.innerHTML = data.overview.intro_paragraphs.map(p => `<p>${linkify(p)}</p>`).join("");
    document.getElementById("overviewPostVisual").innerHTML = `<p>${linkify(data.overview.post_visual0)}</p>`;
  }

  function renderAthleteCard(a) {
    const isFrance = a.country === "france";
    const sectionsHtml = a.sections.map(sec => `
      <div class="athlete-subsec">
        <h5>${sec.title}</h5>
        <p>${linkify(sec.content)}</p>
      </div>
    `).join("");

    let tableHtml = "";
    if (a.protocolsTable && a.protocolsTable.length) {
      const rows = a.protocolsTable.map(row => {
        const linksHtml = row.links.map(u => linkify(u)).join(" ");
        return `
          <tr>
            <td><strong>${row.protocol}</strong><div class="tbl-links">${linksHtml}</div></td>
            <td>${row.structure}</td>
            <td>${row.volumeRest}</td>
            <td>${row.physiology}</td>
          </tr>
        `;
      }).join("");

      tableHtml = `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>البروتوكول / الجلسة الموثقة</th>
                <th>البنية الدقيقة (التصريح الصريح)</th>
                <th>إجمالي الحجم / أزمنة الراحة</th>
                <th>الوظيفة الفسيولوجية (استنتاج تحليلي)</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }

    const extraVisualSlot = a.id === "javi-ales" ? `<div id="visual2Container" class="visual-slot"></div>` : "";

    return `
      <article class="athlete-card" id="athlete-${a.id}" data-country="${a.country}" data-spec="${a.specialtyGroup}">
        <div class="athlete-head">
          <div class="athlete-title-wrap">
            <span class="athlete-num ${isFrance ? 'fr' : 'es'}">#${a.num}</span>
            <div>
              <h3>${a.nameAr} <span class="athlete-en">(${a.nameEn})</span></h3>
              <div class="athlete-meta">
                <span class="meta-pill ${isFrance ? 'fr' : 'es'}">${isFrance ? '🇫🇷 فرنسا' : '🇪🇸 إسبانيا'}</span>
                <span class="meta-pill neutral">${a.specialty}</span>
                <span class="meta-pill handle">${a.handle}</span>
                <span class="meta-pill doc">التوثيق: ${a.docLevel}</span>
              </div>
            </div>
          </div>
          <button class="explain-inline-btn" onclick="window.askAIExplainer('اشرح لي منهجية وأسلوب تدريب اللاعب ${a.nameAr} (${a.nameEn.split('—')[0].trim()})')">
            ✨ اشرح أسلوبه بالذكاء الاصطناعي
          </button>
        </div>

        <div class="athlete-highlight-bar">
          <span><strong>الفريق / المشهد:</strong> ${a.team}</span>
          <span><strong>أبرز مؤشر موثق:</strong> ${a.keyMetric}</span>
        </div>

        <div class="athlete-summary">
          <p>${linkify(a.summary)}</p>
        </div>

        <div class="athlete-body">
          ${sectionsHtml}
          ${tableHtml}
          ${extraVisualSlot}
        </div>
      </article>
    `;
  }

  function renderAthletes(data) {
    document.getElementById("frenchIntro").innerHTML = `<p>${linkify(data.frenchIntro)}</p>`;
    document.getElementById("frenchPostVisual").innerHTML = `<p>${linkify(data.frenchPostVisual1)}</p>`;
    document.getElementById("spanishIntro").innerHTML = `<p>${linkify(data.spanishIntro)}</p>`;

    const frAthletes = data.athletes.filter(a => a.country === "france");
    const esAthletes = data.athletes.filter(a => a.country === "spain");

    document.getElementById("frenchAthletesList").innerHTML = frAthletes.map(renderAthleteCard).join("");
    document.getElementById("spanishAthletesList").innerHTML = esAthletes.map(renderAthleteCard).join("");

    // Render quick index pills in sidebar & top directory
    const frNav = document.getElementById("navFrenchAthletes");
    frNav.innerHTML = frAthletes.map(a =>
      `<a href="#athlete-${a.id}" onclick="event.preventDefault();window.scrollToSection('athlete-${a.id}')">${a.num}. ${a.nameAr}</a>`
    ).join("");

    const esNav = document.getElementById("navSpanishAthletes");
    esNav.innerHTML = esAthletes.map(a =>
      `<a href="#athlete-${a.id}" onclick="event.preventDefault();window.scrollToSection('athlete-${a.id}')">${a.num}. ${a.nameAr}</a>`
    ).join("");
  }

  function renderDisciplines(data) {
    document.getElementById("disciplinesIntro").innerHTML = `<p>${linkify(data.disciplines.intro)}</p>`;
    document.getElementById("disciplinesGrid").innerHTML = data.disciplines.items.map(d => `
      <div class="discipline-card" id="disc-${d.id}">
        <div class="disc-head">
          <span class="disc-badge">${d.badge}</span>
          <h3>${d.title}</h3>
          <button class="explain-mini-btn" onclick="window.askAIExplainer('اشرح لي تخصص ${d.title}')">✨ شرح</button>
        </div>
        ${d.paragraphs.map(p => `<p>${linkify(p)}</p>`).join("")}
      </div>
    `).join("");
  }

  function renderFatigueAndComparison(data) {
    document.getElementById("fatigueContent").innerHTML = data.fatigueComp.paragraphs.map(p => `<p>${linkify(p)}</p>`).join("");
    document.getElementById("comparisonIntro").innerHTML = `<p>${data.comparison.intro}</p>`;

    const tbody = document.getElementById("comparisonTbody");
    tbody.innerHTML = data.comparison.rows.map(r => `
      <tr>
        <td><strong>${r.axis}</strong></td>
        <td>${r.france}</td>
        <td>${r.spain}</td>
        <td>${r.insight}</td>
      </tr>
    `).join("");
  }

  function renderPodcastsAndConclusions(data) {
    document.getElementById("podcastsContent").innerHTML = data.podcasts.paragraphs.map(p => `<p>${linkify(p)}</p>`).join("");
    document.getElementById("conclusionsContent").innerHTML = data.conclusions.paragraphs.map(p => `<p>${linkify(p)}</p>`).join("");
  }

  function renderSources(data) {
    const listEl = document.getElementById("sourcesList");
    const countEl = document.getElementById("sourcesCountBadge");
    const filterInput = document.getElementById("sourceSearchInput");
    const typeSelect = document.getElementById("sourceTypeFilter");

    function getSourceType(url) {
      if (url.includes("music.youtube.com/podcast") || url.includes("listennotes.com")) return "podcast";
      if (url.includes("/shorts/")) return "shorts";
      if (url.includes("videohighlight.com") || url.includes("filmot.com") || url.includes("doctoryaad.com")) return "transcript";
      if (url.includes("/@") || url.includes("/channel/") || url.includes("/playlist")) return "channel";
      return "video";
    }

    function getTypeLabel(t) {
      const map = {
        podcast: "🎙️ بودكاست",
        shorts: "⚡ Short",
        transcript: "📝 تفريغ / ملخص",
        channel: "📺 قناة / قائمة",
        video: "▶ فيديو YouTube"
      };
      return map[t] || "▶ فيديو";
    }

    function draw() {
      const q = (filterInput.value || "").trim().toLowerCase();
      const tFilter = typeSelect.value;

      const filtered = data.sources.map((url, idx) => ({
        num: idx + 1,
        url,
        type: getSourceType(url)
      })).filter(item => {
        const matchType = tFilter === "all" || item.type === tFilter;
        const matchQ = !q || item.url.toLowerCase().includes(q) || String(item.num) === q;
        return matchType && matchQ;
      });

      countEl.textContent = `عرض ${filtered.length} من أصل ${data.sources.length} مصدر موثق`;
      listEl.innerHTML = filtered.map(item => `
        <a class="source-item" href="${item.url}" target="_blank" rel="noopener noreferrer">
          <span class="src-num">[${item.num}]</span>
          <span class="src-type ${item.type}">${getTypeLabel(item.type)}</span>
          <span class="src-url">${item.url}</span>
        </a>
      `).join("");
    }

    filterInput.addEventListener("input", draw);
    typeSelect.addEventListener("change", draw);
    draw();
  }

  function initFiltersAndSearch(data) {
    // Specialty / Country Filter bar
    const countryBtns = document.querySelectorAll("[data-filter-country]");
    const specSelect = document.getElementById("specFilterSelect");
    let activeCountry = "all";

    function applyAthleteFilters() {
      const spec = specSelect.value;
      const cards = document.querySelectorAll(".athlete-card");
      let shownFr = 0, shownEs = 0;

      cards.forEach(card => {
        const matchCountry = activeCountry === "all" || card.dataset.country === activeCountry;
        const matchSpec = spec === "all" || card.dataset.spec === spec;
        const show = matchCountry && matchSpec;
        card.style.display = show ? "" : "none";
        if (show) {
          if (card.dataset.country === "france") shownFr++;
          else shownEs++;
        }
      });

      document.getElementById("sec-france").style.display = (activeCountry === "spain") ? "none" : "";
      document.getElementById("sec-spain").style.display = (activeCountry === "france") ? "none" : "";
      document.getElementById("filterResultCount").textContent = `المعروض حالياً: ${shownFr + shownEs} لاعباً (${shownFr} فرنسا، ${shownEs} إسبانيا)`;
    }

    countryBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        countryBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCountry = btn.dataset.filterCountry;
        applyAthleteFilters();
      });
    });

    specSelect.addEventListener("change", applyAthleteFilters);

    // Global Search Modal/Dropdown
    const searchInput = document.getElementById("globalSearchInput");
    const searchResults = document.getElementById("globalSearchResults");

    function stripHtml(html) {
      const d = document.createElement("div");
      d.innerHTML = html;
      return d.textContent || "";
    }

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) {
        searchResults.classList.remove("visible");
        searchResults.innerHTML = "";
        return;
      }

      const hits = [];

      data.athletes.forEach(a => {
        const blob = `${a.nameAr} ${a.nameEn} ${a.handle} ${a.specialty} ${a.summary} ` +
          a.sections.map(s => s.title + " " + stripHtml(s.content)).join(" ");
        if (blob.toLowerCase().includes(q)) {
          hits.push({
            title: `${a.num}. ${a.nameAr} (${a.countryLabel})`,
            sub: a.specialty,
            id: `athlete-${a.id}`
          });
        }
      });

      data.disciplines.items.forEach(d => {
        const blob = d.title + " " + d.paragraphs.map(stripHtml).join(" ");
        if (blob.toLowerCase().includes(q)) {
          hits.push({
            title: `التحليل التخصصي: ${d.title}`,
            sub: "قسم التخصصات المهارية",
            id: `disc-${d.id}`
          });
        }
      });

      const otherSections = [
        { id: "sec-overview", title: "النظرة العامة والمنهجية", text: data.overview.intro_paragraphs.map(stripHtml).join(" ") },
        { id: "sec-fatigue", title: "التعب والتعافي والإصابات والتحضير للبطولات", text: data.fatigueComp.paragraphs.map(stripHtml).join(" ") },
        { id: "sec-comparison", title: "المقارنة بين فرنسا وإسبانيا", text: data.comparison.rows.map(r => r.axis + " " + r.france + " " + r.spain).join(" ") },
        { id: "sec-podcasts", title: "البودكاستات ومنظومة المعرفة", text: data.podcasts.paragraphs.map(stripHtml).join(" ") },
        { id: "sec-conclusions", title: "الخلاصة التطبيقية وفجوات البحث", text: data.conclusions.paragraphs.map(stripHtml).join(" ") }
      ];

      otherSections.forEach(s => {
        if (s.text.toLowerCase().includes(q) || s.title.toLowerCase().includes(q)) {
          hits.push({ title: s.title, sub: "قسم رئيسي في التقرير", id: s.id });
        }
      });

      if (hits.length === 0) {
        searchResults.innerHTML = `<div class="sr-empty">لا توجد نتائج مطابقة لـ "${searchInput.value}" — جرب سؤال أداة الذكاء الاصطناعي ✨</div>`;
      } else {
        searchResults.innerHTML = hits.slice(0, 10).map(h => `
          <div class="sr-item" data-jump="${h.id}">
            <strong>${h.title}</strong>
            <span>${h.sub}</span>
          </div>
        `).join("");
        searchResults.querySelectorAll(".sr-item").forEach(el => {
          el.addEventListener("click", () => {
            // Reset filters so hidden athlete card becomes visible
            activeCountry = "all";
            specSelect.value = "all";
            countryBtns.forEach(b => b.classList.toggle("active", b.dataset.filterCountry === "all"));
            applyAthleteFilters();
            searchResults.classList.remove("visible");
            window.scrollToSection(el.dataset.jump);
          });
        });
      }
      searchResults.classList.add("visible");
    });

    document.addEventListener("click", e => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.remove("visible");
      }
    });
  }

  function initUIControls() {
    // Theme Toggle
    const themeBtn = document.getElementById("themeToggleBtn");
    const savedTheme = localStorage.getItem("calisthenics_theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeBtn.textContent = savedTheme === "dark" ? "☀️ نهاري" : "🌙 ليلي";

    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("calisthenics_theme", next);
      themeBtn.textContent = next === "dark" ? "☀️ نهاري" : "🌙 ليلي";
    });

    // Font Size Toggle
    let fontScale = 100;
    document.getElementById("fontIncBtn").addEventListener("click", () => {
      fontScale = Math.min(125, fontScale + 8);
      document.documentElement.style.setProperty("--content-font-scale", fontScale + "%");
    });
    document.getElementById("fontDecBtn").addEventListener("click", () => {
      fontScale = Math.max(88, fontScale - 8);
      document.documentElement.style.setProperty("--content-font-scale", fontScale + "%");
    });

    // Mobile sidebar toggle
    const menuBtn = document.getElementById("mobileMenuBtn");
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    menuBtn.addEventListener("click", () => {
      sidebar.classList.toggle("mobile-open");
      backdrop.classList.toggle("visible");
    });
    backdrop.addEventListener("click", () => {
      sidebar.classList.remove("mobile-open");
      backdrop.classList.remove("visible");
    });

    // Reading progress bar & Back to top
    const progress = document.getElementById("readingProgress");
    const topBtn = document.getElementById("backToTopBtn");
    window.addEventListener("scroll", () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
      progress.style.width = pct + "%";
      topBtn.classList.toggle("visible", window.scrollY > 500);
    });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.REPORT_DATA;
    renderOverview(data);
    renderAthletes(data);
    renderDisciplines(data);
    renderFatigueAndComparison(data);
    renderPodcastsAndConclusions(data);
    renderSources(data);

    // Render all 3 interactive charts
    window.renderVisual0("visual0Container", data.athletes, (athleteId) => {
      window.scrollToSection("athlete-" + athleteId);
    });
    window.renderVisual1("visual1Container");
    window.renderVisual2("visual2Container");

    initFiltersAndSearch(data);
    initUIControls();
    window.initAIExplainer();
  });
})();
