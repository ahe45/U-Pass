(function () {
  const PREVIEW_STORAGE_KEY = "u-pass-builder-preview-state";
  const linkedDataSourceMeta = {
    educationHistory: {
      title: "재학/이수단위(지원자)",
      caption: "지원자 등록에 업로드한 재학 이력 데이터를 연동합니다."
    },
    guardianEmploymentHistory: {
      title: "보호자 해외재직 경력 정보",
      caption: "보호자 근무/파견 이력을 연동해 자격 기준 검토에 사용합니다."
    },
    immigrationData: {
      title: "출입국 이력",
      caption: "출입국 등록 데이터의 체류 이력을 심사화면에 연동합니다."
    }
  };
  const $ = (selector) => document.querySelector(selector);
  let snapshot = null;
  let activeTabId = "";

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function readSnapshot() {
    try {
      const raw = window.localStorage.getItem(PREVIEW_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function formatDurationDays(days) {
    const safeDays = Number(days) || 0;
    const years = Math.floor(safeDays / 365);
    const months = Math.floor((safeDays % 365) / 30);
    const remainDays = safeDays - years * 365 - months * 30;
    const parts = [];
    if (years) {
      parts.push(`${years}년`);
    }
    if (months) {
      parts.push(`${months}개월`);
    }
    if (remainDays || !parts.length) {
      parts.push(`${remainDays}일`);
    }
    return `${parts.join(" ")} (${safeDays}일)`;
  }

  function groupQuestionsIntoRows(questions) {
    const rows = [];
    let currentRow = [];
    let usedWidth = 0;
    questions.forEach((question) => {
      if (usedWidth + question.width > 12) {
        rows.push(currentRow);
        currentRow = [];
        usedWidth = 0;
      }
      currentRow.push(question);
      usedWidth += question.width;
    });
    if (currentRow.length) {
      rows.push(currentRow);
    }
    return rows;
  }

  function getLinkedRecords(source) {
    const candidateNumber = snapshot?.candidates?.[0]?.["수험번호"];
    return snapshot?.linkedDataRecords?.[candidateNumber]?.[source] || [];
  }

  function getLatestDate(records, fieldName) {
    return records.reduce((latest, record) => {
      const value = record?.[fieldName];
      if (!value) {
        return latest;
      }
      if (!latest) {
        return value;
      }
      return String(value) > String(latest) ? value : latest;
    }, "");
  }

  function buildLinkedDataSummary(question, records) {
    const source = question?.linkedData?.source;
    if (!source || !records.length) {
      return "";
    }
    let items = [];
    if (source === "educationHistory") {
      const totalDays = records.reduce((sum, record) => sum + (Number(record.durationDays) || 0), 0);
      const totalSemesters = records.reduce((sum, record) => sum + (Number(record.semesters) || 0), 0);
      items = [
        ["재학 이력", `${records.length}건`],
        ["총 재학기간", formatDurationDays(totalDays)],
        ["총 이수학기", `${totalSemesters}학기`],
        ["최근 학교", records[records.length - 1]?.schoolName || "-"]
      ];
    } else if (source === "guardianEmploymentHistory") {
      const totalDays = records.reduce((sum, record) => sum + (Number(record.durationDays) || 0), 0);
      items = [
        ["근무 이력", `${records.length}건`],
        ["총 근무기간", formatDurationDays(totalDays)],
        ["현재 근무처", records[0]?.employer || "-"],
        ["주요 근무국", [...new Set(records.map((record) => record.country))].join(", ") || "-"]
      ];
    } else if (source === "immigrationData") {
      const totalDays = records.reduce((sum, record) => sum + (Number(record.stayDays) || 0), 0);
      const flaggedCount = records.filter((record) => record.status && record.status !== "정상").length;
      items = [
        ["출입국 이력", `${records.length}건`],
        ["총 해외체류일", `${totalDays}일`],
        ["최근 입국일", getLatestDate(records, "entryDate") || "-"],
        ["검토 필요", `${flaggedCount}건`]
      ];
    }
    if (!items.length || (question.type !== "system" && question.type !== "date")) {
      return "";
    }
    return `
      <div class="linked-summary-grid">
        ${items
          .map(
            ([label, value]) => `
              <div class="linked-summary-card">
                <div class="k">${escapeHtml(label)}</div>
                <div class="v">${escapeHtml(value)}</div>
              </div>
            `
          )
          .join("")}
      </div>
    `;
  }

  function buildLinkedDataTable(question, records) {
    const source = question?.linkedData?.source;
    if (!source) {
      return "";
    }
    if (!records.length) {
      return `<div class="linked-data-empty">연동할 샘플 데이터가 없습니다.</div>`;
    }
    if (source === "educationHistory") {
      return `
        <div class="linked-table-wrap">
          <table class="linked-data-table">
            <thead>
              <tr>
                <th>교육과정</th>
                <th>소재국</th>
                <th>학교명</th>
                <th>학년제</th>
                <th>시작일</th>
                <th>종료일</th>
                <th>재학기간</th>
              </tr>
            </thead>
            <tbody>
              ${records
                .map(
                  (record) => `
                    <tr>
                      <td>${escapeHtml(record.curriculum)}</td>
                      <td>${escapeHtml(record.country)}</td>
                      <td>${escapeHtml(record.schoolName)}</td>
                      <td>${escapeHtml(record.gradeSystem)}</td>
                      <td>${escapeHtml(record.startDate)}</td>
                      <td>${escapeHtml(record.endDate)}</td>
                      <td>${escapeHtml(formatDurationDays(record.durationDays))}</td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }
    if (source === "guardianEmploymentHistory") {
      return `
        <div class="linked-table-wrap">
          <table class="linked-data-table">
            <thead>
              <tr>
                <th>관계</th>
                <th>근무국가</th>
                <th>근무처</th>
                <th>재직형태</th>
                <th>근무시작일</th>
                <th>근무종료일</th>
                <th>근무기간</th>
              </tr>
            </thead>
            <tbody>
              ${records
                .map(
                  (record) => `
                    <tr>
                      <td>${escapeHtml(record.relation)}</td>
                      <td>${escapeHtml(record.country)}</td>
                      <td>${escapeHtml(record.employer)}</td>
                      <td>${escapeHtml(record.employmentType)}</td>
                      <td>${escapeHtml(record.startDate)}</td>
                      <td>${escapeHtml(record.endDate)}</td>
                      <td>${escapeHtml(formatDurationDays(record.durationDays))}</td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }
    return `
      <div class="linked-table-wrap">
        <table class="linked-data-table">
          <thead>
            <tr>
              <th>대상구분</th>
              <th>출국일</th>
              <th>입국일</th>
              <th>해외체류일</th>
              <th>상태</th>
            </tr>
          </thead>
          <tbody>
            ${records
              .map(
                (record) => `
                  <tr>
                    <td>${escapeHtml(record.subjectType)}</td>
                    <td>${escapeHtml(record.departureDate)}</td>
                    <td>${escapeHtml(record.entryDate)}</td>
                    <td>${escapeHtml(`${record.stayDays}일`)}</td>
                    <td><span class="linked-status ${record.status === "정상" ? "ok" : "warn"}">${escapeHtml(record.status)}</span></td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function buildLinkedDataPanel(question) {
    const source = question?.linkedData?.source;
    if (!source) {
      return "";
    }
    const meta = linkedDataSourceMeta[source];
    const records = getLinkedRecords(source);
    if (!meta) {
      return "";
    }
    return `
      <div class="linked-data-shell">
        <div class="linked-data-head">
          <div>
            <strong>${escapeHtml(meta.title)}</strong>
            <span>${escapeHtml(meta.caption)}</span>
          </div>
          <div class="linked-data-count">${records.length}건</div>
        </div>
        ${buildLinkedDataSummary(question, records)}
        ${buildLinkedDataTable(question, records)}
      </div>
    `;
  }

  function buildPreviewAnswerControl(question) {
    if (question.type === "single") {
      return `
        <div class="preview-select-shell">
          <span class="preview-select-placeholder">선택 시 동작 기준 답변 선택</span>
          <span class="preview-select-arrow">▾</span>
        </div>
      `;
    }
    if (question.type === "multi") {
      return `
        <div class="preview-check-row">
          ${(question.options || [])
            .slice(0, 4)
            .map(
              (option) => `
                <label class="preview-check">
                  <input type="checkbox" />
                  <span>${escapeHtml(option.label)}</span>
                </label>
              `
            )
            .join("")}
        </div>
      `;
    }
    if (question.type === "doc") {
      return `
        <div class="answer-actions">
          ${(question.options || [])
            .slice(0, 4)
            .map(
              (option, index) => `
                <span class="action-pill" ${index === 0 ? 'style="background:#eef7ff;border-color:#bedeff;color:#1f6fa8"' : ""}>
                  ${escapeHtml(option.label)}
                </span>
              `
            )
            .join("")}
        </div>
      `;
    }
    if (question.type === "date") {
      return `
        <div class="preview-date-grid">
          <div class="preview-date-cell">
            <strong>${escapeHtml(question.dateConfig?.startLabel || "시작일")}</strong>
            <span>${escapeHtml(question.dateConfig?.placeholder || "YYYY-MM-DD")}</span>
          </div>
          <div class="preview-date-cell">
            <strong>${escapeHtml(question.dateConfig?.endLabel || "종료일")}</strong>
            <span>${escapeHtml(question.dateConfig?.placeholder || "YYYY-MM-DD")}</span>
          </div>
        </div>
      `;
    }
    return `
      <div class="preview-system-result">
        <span class="chip green">${escapeHtml(question.systemConfig?.source || "자동 계산 결과")}</span>
        <strong>${escapeHtml(question.systemConfig?.format || "텍스트 표시")}</strong>
      </div>
    `;
  }

  function buildPreviewContentMarkup() {
    const previewQuestions = snapshot?.questions?.[activeTabId] || [];
    const activeTab = snapshot?.tabs?.find((tab) => tab.id === activeTabId) || {};
    const sections = [...new Set(previewQuestions.map((question) => question.section))];
    let questionCounter = 0;
    return sections
      .map((section) => {
        const questions = previewQuestions.filter((question) => question.section === section);
        return `
          <div class="content-card">
            <div class="content-head">
              <h4>${escapeHtml(section)}</h4>
              <p>${escapeHtml(activeTab.desc || "")}</p>
            </div>
            ${groupQuestionsIntoRows(questions)
              .map(
                (row) => `
                  <div class="answer-grid">
                    ${row
                      .map((question) => {
                        questionCounter += 1;
                        return `
                          <div class="answer-block span-${question.width} ${question.linkedData?.source ? "answer-block-rich" : ""}">
                            ${buildLinkedDataPanel(question)}
                            <div class="label">Q${questionCounter}. ${escapeHtml(question.title)}</div>
                            <div class="sub">${escapeHtml(question.help)}</div>
                            ${buildPreviewAnswerControl(question)}
                          </div>
                        `;
                      })
                      .join("")}
                  </div>
                `
              )
              .join("")}
          </div>
        `;
      })
      .join("");
  }

  function renderPreviewWindowTitle() {
    const track = new URLSearchParams(window.location.search).get("track");
    const title = track ? `${track} 심사화면 미리보기` : "심사화면 미리보기";
    document.title = title;
    $("#previewWindowTitle").textContent = title;
  }

  function renderFromSnapshot() {
    snapshot = readSnapshot();
    renderPreviewWindowTitle();
    if (!snapshot) {
      $("#previewCandidateGrid").innerHTML = "<tbody><tr><td>미리보기 데이터가 없습니다.</td></tr></tbody>";
      $("#previewSummaryStrip").innerHTML = "";
      $("#previewTabs").innerHTML = "";
      $("#previewContent").innerHTML = '<div class="content-card"><h4>미리보기 준비 중</h4><p>평가화면 설정에서 질문과 연동 데이터를 구성하면 이 창에 반영됩니다.</p></div>';
      return;
    }

    if (!activeTabId || !snapshot.tabs.some((tab) => tab.id === activeTabId)) {
      activeTabId = snapshot.previewTabId || snapshot.tabs[0]?.id || "";
    }

    $("#previewCandidateGrid").innerHTML = snapshot.candidateGridMarkup || "";
    $("#previewSummaryStrip").innerHTML = snapshot.summaryMarkup || "";
    $("#previewTabs").innerHTML = (snapshot.tabs || [])
      .map(
        (tab) => `
          <button class="preview-tab ${tab.id === activeTabId ? "active" : ""}" data-preview-tab="${tab.id}">
            ${escapeHtml(tab.name)}
          </button>
        `
      )
      .join("");
    $("#previewContent").innerHTML = buildPreviewContentMarkup();

    document.querySelectorAll("[data-preview-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        activeTabId = button.dataset.previewTab;
        renderFromSnapshot();
      });
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== PREVIEW_STORAGE_KEY) {
      return;
    }
    renderFromSnapshot();
  });

  renderFromSnapshot();
})();
