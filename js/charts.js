(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Visual 0: Athlete Specialty & Documentation Map (All 17 Athletes)
  window.renderVisual0 = function (containerId, athletes, onSelectAthlete) {
    const el = document.getElementById(containerId);
    if (!el) return;

    const franceCount = athletes.filter(a => a.country === "france").length;
    const spainCount = athletes.filter(a => a.country === "spain").length;
    const highDoc = athletes.filter(a => a.docScore >= 85).length;
    const midDoc = athletes.filter(a => a.docScore >= 45 && a.docScore < 85).length;
    const lowDoc = athletes.filter(a => a.docScore < 45).length;

    const sorted = [...athletes].sort((a, b) => b.docScore - a.docScore);

    const rowsHtml = sorted.map(a => {
      const countryColor = a.country === "france" ? "#3b82f6" : "#f59e0b";
      const countryBg = a.country === "france" ? "rgba(59,130,246,0.14)" : "rgba(245,158,11,0.14)";
      const tierColor = a.docScore >= 85 ? "#10b981" : (a.docScore >= 50 ? "#38bdf8" : "#94a3b8");
      return `
        <div class="v0-row" data-athlete-id="${a.id}" title="اضغط للانتقال إلى ملف ${escapeHtml(a.nameAr)}">
          <div class="v0-name">
            <span class="v0-flag" style="background:${countryBg};color:${countryColor};border:1px solid ${countryColor}44">${a.country === "france" ? "🇫🇷 فرنسا" : "🇪🇸 إسبانيا"}</span>
            <strong>${escapeHtml(a.nameAr)}</strong>
            <span class="v0-en">${escapeHtml(a.nameEn.split("—")[0].trim())}</span>
          </div>
          <div class="v0-spec">${escapeHtml(a.specialtyGroup)}</div>
          <div class="v0-bar-wrap">
            <div class="v0-bar-track">
              <div class="v0-bar-fill" style="width:${a.docScore}%;background:${tierColor}"></div>
            </div>
            <span class="v0-score" style="color:${tierColor}">${a.docScore}%</span>
          </div>
          <div class="v0-level">${escapeHtml(a.docLevel)}</div>
        </div>
      `;
    }).join("");

    el.innerHTML = `
      <div class="chart-card">
        <div class="chart-header">
          <div>
            <span class="chart-badge">رسم توضيحي 1</span>
            <h4>توزيع التخصصات ومستوى التوثيق المتاح على YouTube لنخبة المحترفين (17 لاعباً)</h4>
          </div>
          <div class="chart-legend">
            <span><i style="background:#10b981"></i> إفصاح كمي مباشر (${highDoc})</span>
            <span><i style="background:#38bdf8"></i> بودكاست / مشاهدة متوسطة (${midDoc})</span>
            <span><i style="background:#94a3b8"></i> تحفظي / مشاهدة تنافسية (${lowDoc})</span>
          </div>
        </div>
        <div class="v0-kpis">
          <div class="kpi-pill"><span>إجمالي النخبة</span><strong>17 رياضياً</strong></div>
          <div class="kpi-pill"><span>المدرسة الفرنسية</span><strong style="color:#60a5fa">${franceCount} لاعبين (9 OnlyStatic + 1 Freestyle)</strong></div>
          <div class="kpi-pill"><span>المدرسة الإسبانية</span><strong style="color:#fbbf24">${spainCount} لاعبين (4 Tensión + 2 Freestyle + 1 Endurance)</strong></div>
        </div>
        <div class="v0-table-head">
          <span>الرياضي والدولة</span>
          <span>التخصص</span>
          <span>مؤشر التوثيق على YouTube</span>
          <span>طبيعة المصادر المتاحة</span>
        </div>
        <div class="v0-rows">${rowsHtml}</div>
        <p class="chart-caption">${window.REPORT_DATA.overview.visual0_caption} <span class="click-hint">(اضغط على أي لاعب للانتقال المباشر لملفه التحليلي)</span></p>
      </div>
    `;

    el.querySelectorAll(".v0-row").forEach(row => {
      row.addEventListener("click", () => {
        if (typeof onSelectAthlete === "function") {
          onSelectAthlete(row.dataset.athleteId);
        }
      });
    });
  };

  // Visual 1: French Explicit Quantitative Loads
  window.renderVisual1 = function (containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;

    // SVG gauge calculation for 85.4% midpoint (83.3% - 87.5%)
    const r = 46;
    const c = 2 * Math.PI * r;
    const pct = 0.854;
    const dashOffset = c * (1 - pct);

    el.innerHTML = `
      <div class="chart-card">
        <div class="chart-header">
          <div>
            <span class="chart-badge">رسم توضيحي 2</span>
            <h4>المؤشرات الكمية الصريحة لأحمال التدريب لدى نخبة المدرسة الفرنسية على YouTube</h4>
          </div>
          <span class="chart-subtag">بيانات صريحة وموثقة فقط بدون تقدير</span>
        </div>

        <div class="v1-grid">
          <!-- Panel 1: Valentin Blanc -->
          <div class="v1-panel">
            <div class="v1-panel-top">
              <span class="v1-tag blue">التكرار الفائق (Frequency)</span>
              <h5>فالنتان بلان (Valentin OTZ)</h5>
            </div>
            <div class="v1-gauge-wrap">
              <svg viewBox="0 0 120 120" class="v1-gauge">
                <circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(148,163,184,0.2)" stroke-width="10"/>
                <circle cx="60" cy="60" r="${r}" fill="none" stroke="#3b82f6" stroke-width="10"
                  stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"
                  stroke-linecap="round" transform="rotate(-90 60 60)"/>
                <text x="60" y="55" text-anchor="middle" fill="currentColor" font-size="14" font-weight="800">83.3%–87.5%</text>
                <text x="60" y="72" text-anchor="middle" fill="#94a3b8" font-size="9">100–105 / 120 يوماً</text>
              </svg>
            </div>
            <ul class="v1-facts">
              <li>متوسط أسبوعي: <strong>5.83 إلى 6.13 يوم/أسبوع</strong></li>
              <li>أيام راحة اضطرارية: <strong>15–20 يوماً</strong> فقط خلال 4 أشهر</li>
              <li>الوزن الموثق: <strong>59 ← 63–64 ← 66 كجم</strong> (وجبة واحدة/يوم)</li>
            </ul>
          </div>

          <!-- Panel 2: Nathan Bosech -->
          <div class="v1-panel">
            <div class="v1-panel-top">
              <span class="v1-tag emerald">ضبط الشدة (Intensity Control)</span>
              <h5>ناثان بوشيش (Nathan Bosech)</h5>
            </div>
            <div class="v1-zone-box">
              <div class="zone-labels">
                <span>0%</span><span>50%</span><span style="color:#10b981;font-weight:700">70%–85% (النطاق المستهدف)</span><span style="color:#ef4444">100% فشل</span>
              </div>
              <div class="zone-bar">
                <div class="zone-low" style="width:70%"></div>
                <div class="zone-target" style="width:15%">70–85%</div>
                <div class="zone-danger" style="width:15%">فشل</div>
              </div>
              <div class="v1-mini-metric">
                <span>معيار الترقية من Straddle إلى Full Planche:</span>
                <div class="pill-pair">
                  <span class="metric-chip">5 ضغطات Straddle Presses</span>
                  <span class="metric-chip">10 ثوانٍ ثبات</span>
                </div>
              </div>
            </div>
            <ul class="v1-facts">
              <li>القاعدة: <strong>تخصصي + شديد + متكرر دون فشل دائم</strong></li>
              <li>الأولوية: <strong>زمن التوتر (TUT)</strong> بدلاً من عدّ التكرارات</li>
              <li>أداة الأداء: <strong>التفعيل العصبي المسبق (Activation)</strong></li>
            </ul>
          </div>

          <!-- Panel 3: Daï-Long Huynh -->
          <div class="v1-panel">
            <div class="v1-panel-top">
              <span class="v1-tag purple">الحجم الخام والهجين (Raw Volume)</span>
              <h5>داي-لونغ هوينه (Daï-Long)</h5>
            </div>
            <div class="v1-bars">
              <div class="v1-bar-item">
                <div class="v1-bar-label"><span>جلسة الحجم الشاملة</span><strong>300 تكرار مهاري</strong></div>
                <div class="v1-stacked">
                  <div style="width:33.3%;background:#8b5cf6" title="100 Planche Press">100 Press</div>
                  <div style="width:33.3%;background:#6366f1" title="100 Planche Push-Ups">100 PU</div>
                  <div style="width:33.4%;background:#06b6d4" title="100 FL Pull-Ups">100 FL</div>
                </div>
              </div>
              <div class="v1-bar-item">
                <div class="v1-bar-label"><span>جلسة التوتر الفائق</span><strong>100 تكرار</strong></div>
                <div class="v1-stacked">
                  <div style="width:50%;background:#ec4899" title="50 Maltese Press">50 Maltese</div>
                  <div style="width:50%;background:#f59e0b" title="50 Planche PU to Press">50 PL PU→Press</div>
                </div>
              </div>
              <div class="v1-bar-item">
                <div class="v1-bar-label"><span>الجلسة الهجينة (Calisthenics × Gym)</span><strong>4 ساعات كاملة</strong></div>
                <div class="v1-stacked">
                  <div style="width:100%;background:linear-gradient(90deg,#10b981,#3b82f6)">دمج المهارات مع الصالة الحديدية</div>
                </div>
              </div>
            </div>
            <ul class="v1-facts">
              <li>أيام شدة منفصلة: <strong>3 أيام شدة موثقة (Intensity Workouts)</strong></li>
              <li>تأهيل تمزق الصدر (أبريل 2023): <strong>12 شهراً</strong> للعودة للـ Maltese</li>
            </ul>
          </div>
        </div>

        <p class="chart-caption">توضح البيانات الكمية الصريحة المنشورة على YouTube استقطاباً فريداً في المدرسة الفرنسية بين <strong>الاستمرارية شبه اليومية</strong> (فالنتان بلان بمعدل 83.3%–87.5% من الأيام)، و<strong>ضبط الشدة تحت القصوى</strong> لتفادي الفشل الدائم (ناثان بوشيش عند 70%–85%)، و<strong>تراكم حجم مهارات هائل</strong> في الجلسة الواحدة (داي-لونغ هوينه بـ 300 تكرار مهاري و100 تكرار Maltese/Planche).</p>
      </div>
    `;
  };

  // Visual 2: Javi Alés Endurance Engineering & Bar Barians Speed Evolution
  window.renderVisual2 = function (containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;

    el.innerHTML = `
      <div class="chart-card">
        <div class="chart-header">
          <div>
            <span class="chart-badge amber">رسم توضيحي 3</span>
            <h4>هندسة أحمال القوة والتحمل وتطور السرعة التنافسية لدى خافي أليس (المدرسة الإسبانية)</h4>
          </div>
          <span class="chart-subtag">Strength Endurance Analytics</span>
        </div>

        <div class="v2-grid">
          <!-- Left: G.O.D SET Descending Pyramid -->
          <div class="v2-panel">
            <h5>أ) هرم تحضير THE G.O.D SET التنازلي (إجمالي 326 تكراراً)</h5>
            <svg viewBox="0 0 420 230" class="v2-svg">
              <!-- Gridlines -->
              <line x1="40" y1="30" x2="400" y2="30" stroke="rgba(148,163,184,0.15)" stroke-dasharray="4"/>
              <line x1="40" y1="85" x2="400" y2="85" stroke="rgba(148,163,184,0.15)" stroke-dasharray="4"/>
              <line x1="40" y1="140" x2="400" y2="140" stroke="rgba(148,163,184,0.15)" stroke-dasharray="4"/>
              <line x1="40" y1="190" x2="400" y2="190" stroke="rgba(148,163,184,0.35)"/>

              <!-- Block 1 -->
              <rect x="65" y="42" width="52" height="148" rx="6" fill="#f59e0b"/>
              <text x="91" y="34" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">81 تكرار/مج</text>
              <rect x="122" y="55" width="32" height="135" rx="6" fill="#3b82f6"/>
              <text x="138" y="48" text-anchor="middle" fill="#60a5fa" font-size="10" font-weight="700">9 د راحة</text>
              <text x="110" y="208" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">الكتلة 1 (1×)</text>
              <text x="110" y="222" text-anchor="middle" fill="#94a3b8" font-size="9.5">6.67 ث راحة/تكرار</text>

              <!-- Block 2 -->
              <rect x="185" y="78" width="52" height="112" rx="6" fill="#f59e0b" opacity="0.88"/>
              <text x="211" y="70" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">61 تكرار/مج</text>
              <rect x="242" y="100" width="32" height="90" rx="6" fill="#3b82f6" opacity="0.88"/>
              <text x="258" y="93" text-anchor="middle" fill="#60a5fa" font-size="10" font-weight="700">6 د راحة</text>
              <text x="230" y="208" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">الكتلة 2 (2×)</text>
              <text x="230" y="222" text-anchor="middle" fill="#94a3b8" font-size="9.5">5.90 ث راحة/تكرار</text>

              <!-- Block 3 -->
              <rect x="305" y="115" width="52" height="75" rx="6" fill="#f59e0b" opacity="0.76"/>
              <text x="331" y="107" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">41 تكرار/مج</text>
              <rect x="362" y="145" width="32" height="45" rx="6" fill="#3b82f6" opacity="0.76"/>
              <text x="378" y="138" text-anchor="middle" fill="#60a5fa" font-size="10" font-weight="700">3 د راحة</text>
              <text x="350" y="208" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">الكتلة 3 (3×)</text>
              <text x="350" y="222" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">4.39 ث راحة/تكرار</text>
            </svg>
            <div class="v2-mini-legend">
              <span><i style="background:#f59e0b"></i> التكرارات في المجموعة الواحدة (40-1-40 ← 30-1-30 ← 20-1-20)</span>
              <span><i style="background:#3b82f6"></i> الراحة بالدقائق (9 ← 6 ← 3)</span>
            </div>
          </div>

          <!-- Right: Bar Barians 150-Rep Speed Progression -->
          <div class="v2-panel">
            <h5>ب) تطور زمن إنجاز اختبار Bar Barians (150 تكراراً) — تحسّن بنسبة 51.0%</h5>
            <svg viewBox="0 0 420 230" class="v2-svg">
              <defs>
                <linearGradient id="speedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#10b981" stop-opacity="0.38"/>
                  <stop offset="100%" stop-color="#10b981" stop-opacity="0.02"/>
                </linearGradient>
              </defs>
              <!-- Grid -->
              <line x1="45" y1="35" x2="395" y2="35" stroke="rgba(148,163,184,0.15)" stroke-dasharray="4"/>
              <line x1="45" y1="110" x2="395" y2="110" stroke="rgba(148,163,184,0.15)" stroke-dasharray="4"/>
              <line x1="45" y1="185" x2="395" y2="185" stroke="rgba(148,163,184,0.35)"/>

              <!-- Area & Line (292s -> y=42, 159s -> y=126, 143s -> y=138) -->
              <polygon points="85,185 85,42 225,126 355,138 355,185" fill="url(#speedGrad)"/>
              <polyline points="85,42 225,126 355,138" fill="none" stroke="#10b981" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

              <!-- Points -->
              <circle cx="85" cy="42" r="7" fill="#ef4444" stroke="#fff" stroke-width="2"/>
              <text x="85" y="26" text-anchor="middle" fill="#f87171" font-size="12" font-weight="800">4:52 د (292 ث)</text>
              <text x="85" y="205" text-anchor="middle" fill="currentColor" font-size="10.5">البداية القياسية</text>

              <circle cx="225" cy="126" r="7" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
              <text x="225" y="110" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="800">2:39 د (159 ث)</text>
              <text x="225" y="205" text-anchor="middle" fill="currentColor" font-size="10.5">مرحلة الاحتراف (-45.5%)</text>

              <circle cx="355" cy="138" r="8" fill="#10b981" stroke="#fff" stroke-width="2.5"/>
              <text x="355" y="122" text-anchor="middle" fill="#34d399" font-size="12.5" font-weight="800">2:23 د (143 ث)</text>
              <text x="355" y="205" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">ديسمبر 2026 (-51.0%)</text>

              <!-- Badge -->
              <rect x="235" y="34" width="150" height="32" rx="8" fill="rgba(16,185,129,0.16)" stroke="#10b981"/>
              <text x="310" y="54" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="800">تقليص الزمن: 149 ثانية (-51%)</text>
            </svg>
            <div class="v2-mini-legend">
              <span>تركيبة الاختبار: 5 MU + 50 Dips + 30 Pull-ups + 60 Push-ups + 5 MU = <strong>150 تكراراً</strong></span>
            </div>
          </div>
        </div>

        <p class="chart-caption">تكشف بيانات خافي أليس الموثقة عن بنية فسيولوجية محكمة في برمجة <strong>القوة والتحمل</strong>؛ ففي تحضير G.O.D SET تتقلص التكرارات لكل مجموعة من 81 إلى 41 تكراراً بالتوازي مع زيادة عدد المجموعات (1←2←3) وخفض الراحة من <strong>9 دقائق إلى 3 دقائق</strong>، وهو ما يعكس تدرجاً مقصوداً في الكثافة الأيضية أسهم في تقليص زمن إنجازه لـ 150 تكراراً في اختبار Bar Barians بنسبة <strong>51.0%</strong>.</p>
      </div>
    `;
  };
})();
