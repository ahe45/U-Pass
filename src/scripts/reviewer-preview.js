(function () {
  const REVIEWER_PREVIEW_STORAGE_KEY = "u-pass-reviewer-screen-preview";
  const tabs = [
    { key: "summary", label: "심사 요약" },
    { key: "documents", label: "제출 서류" },
    { key: "immigration", label: "출입국 이력" },
    { key: "decision", label: "판정 현황" }
  ];
  const generatedAt = document.getElementById("reviewerPreviewGeneratedAt");
  const reviewerName = document.getElementById("reviewerPreviewReviewerName");
  const reviewerMeta = document.getElementById("reviewerPreviewReviewerMeta");
  const stagePill = document.getElementById("reviewerPreviewStagePill");
  const summary = document.getElementById("reviewerPreviewSummary");
  const applicantList = document.getElementById("reviewerPreviewApplicantList");
  const applicantTitle = document.getElementById("reviewerPreviewApplicantTitle");
  const applicantDescription = document.getElementById("reviewerPreviewApplicantDescription");
  const headerActions = document.getElementById("reviewerPreviewHeaderActions");
  const applicantSummary = document.getElementById("reviewerPreviewApplicantSummary");
  const tabsContainer = document.getElementById("reviewerPreviewTabs");
  const content = document.getElementById("reviewerPreviewContent");

  let payload = null;
  let activeApplicantNumber = "";
  let activeTab = "summary";

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function readPayload() {
    try {
      const raw = window.localStorage.getItem(REVIEWER_PREVIEW_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function formatMinutesDuration(totalMinutes) {
    const safeMinutes = Math.max(0, Math.round(Number(totalMinutes) || 0));
    const hours = Math.floor(safeMinutes / 60);
    const minutes = safeMinutes % 60;
    if (hours && minutes) {
      return `${hours}시간 ${minutes}분`;
    }
    if (hours) {
      return `${hours}시간`;
    }
    return `${minutes}분`;
  }

  function getStatusChipClass(status) {
    if (status === "평가완료" || status === "정상") {
      return "good";
    }
    if (status === "평가대기" || status === "미제출" || status === "검토 필요") {
      return "warn";
    }
    return "";
  }

  function renderProgressBar(rate) {
    const safeRate = Math.max(0, Math.min(100, Math.round(Number(rate) || 0)));
    return `
      <div class="status-progress-cell compact">
        <strong>${safeRate}%</strong>
        <div class="progress-track compact"><span style="width:${safeRate}%"></span></div>
      </div>
    `;
  }

  function getActiveApplicant() {
    return payload?.applicants?.find((item) => item.applicantNumber === activeApplicantNumber) || payload?.applicants?.[0] || null;
  }

  function renderEmpty(message) {
    content.innerHTML = `
      <div class="review-page-empty">
        <strong>${escapeHtml(message)}</strong>
        <span>팝업을 다시 열어 최신 평가위원 데이터를 불러와 주세요.</span>
      </div>
    `;
  }

  function renderSidebarSummary() {
    if (!summary || !payload) {
      return;
    }
    summary.innerHTML = [
      { label: "배정건수", value: `${payload.assignedCount}건` },
      { label: "평가완료", value: `${payload.completeCount}건` },
      { label: "평가진행", value: `${payload.inProgressCount}건` }
    ]
      .map(
        (item) => `
          <article class="status-detail-summary-card">
            <span>${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.value)}</strong>
          </article>
        `
      )
      .join("");
  }

  function renderApplicantList() {
    if (!applicantList) {
      return;
    }
    if (!payload?.applicants?.length) {
      applicantList.innerHTML = `
        <div class="review-page-empty">
          <strong>배정된 지원자가 없습니다.</strong>
          <span>현재 단계에서 해당 평가위원에게 배정된 지원자가 없습니다.</span>
        </div>
      `;
      return;
    }

    applicantList.innerHTML = payload.applicants
      .map(
        (applicant) => `
          <button
            type="button"
            class="review-case-button ${applicant.applicantNumber === activeApplicantNumber ? "active" : ""}"
            data-preview-applicant="${escapeHtml(applicant.applicantNumber)}"
          >
            <div class="review-case-button-head">
              <span class="review-pill ${escapeHtml(getStatusChipClass(applicant.evaluationStatus))}">${escapeHtml(
                applicant.evaluationStatus
              )}</span>
              <span class="review-pill">${escapeHtml(applicant.reviewerDecision)}</span>
            </div>
            <strong>${escapeHtml(applicant.name)} (${escapeHtml(applicant.applicantNumber)})</strong>
            <span>${escapeHtml(applicant.track)}</span>
            <div class="review-case-button-meta">
              <span>${escapeHtml(applicant.division)}</span>
              <span>${escapeHtml(`서류 미제출 ${applicant.missingDocumentCount}건`)}</span>
            </div>
          </button>
        `
      )
      .join("");

    applicantList.querySelectorAll("[data-preview-applicant]").forEach((button) => {
      button.addEventListener("click", () => {
        activeApplicantNumber = button.dataset.previewApplicant || "";
        render();
      });
    });
  }

  function renderApplicantSummaryCards(applicant) {
    if (!applicantSummary || !applicant) {
      return;
    }
    applicantSummary.innerHTML = [
      { label: "전형", value: applicant.track },
      { label: "지원자구분", value: applicant.category },
      { label: "모집단위", value: applicant.division },
      { label: "전공", value: applicant.major },
      { label: "심사상태", value: applicant.evaluationStatus },
      { label: "평가시간", value: formatMinutesDuration(applicant.totalMinutes) },
      { label: "출입국 검토 필요", value: `${applicant.flaggedImmigrationCount}건` },
      { label: "단계 판정", value: applicant.stageResult }
    ]
      .map(
        (item) => `
          <article class="status-detail-summary-card">
            <span>${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.value)}</strong>
          </article>
        `
      )
      .join("");
  }

  function renderTabs() {
    if (!tabsContainer) {
      return;
    }
    tabsContainer.innerHTML = tabs
      .map(
        (tab) => `
          <button type="button" class="review-page-tab ${tab.key === activeTab ? "active" : ""}" data-preview-tab="${tab.key}">
            ${escapeHtml(tab.label)}
          </button>
        `
      )
      .join("");
    tabsContainer.querySelectorAll("[data-preview-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        activeTab = button.dataset.previewTab || "summary";
        render();
      });
    });
  }

  function buildSummaryTab(applicant) {
    return `
      <div class="review-detail-stack">
        <section class="review-section">
          <div class="review-actions">
            <h4>지원자 기본 정보</h4>
            <span class="review-note">${escapeHtml(payload.stageNumber)}단계 ${escapeHtml(payload.reviewerName)} 심사 화면 기준입니다.</span>
          </div>
          <div class="review-info-grid review-info-grid-wide">
            <div class="review-info-card"><span>수험번호</span><strong>${escapeHtml(applicant.applicantNumber)}</strong></div>
            <div class="review-info-card"><span>성명</span><strong>${escapeHtml(applicant.name)}</strong></div>
            <div class="review-info-card"><span>전형</span><strong>${escapeHtml(applicant.track)}</strong></div>
            <div class="review-info-card"><span>지원자구분</span><strong>${escapeHtml(applicant.category)}</strong></div>
            <div class="review-info-card"><span>모집단위</span><strong>${escapeHtml(applicant.division)}</strong></div>
            <div class="review-info-card"><span>전공</span><strong>${escapeHtml(applicant.major)}</strong></div>
            <div class="review-info-card"><span>대상구분</span><strong>${escapeHtml(applicant.target)}</strong></div>
          </div>
        </section>
        <section class="review-section">
          <div class="review-actions">
            <h4>현재 평가 진행 상태</h4>
            <span class="review-note">${escapeHtml(applicant.reviewerSlotLabel)} 기준 판정 상태를 함께 표시합니다.</span>
          </div>
          <div class="reviewer-preview-result-grid">
            <article class="review-info-card"><span>내 판정</span><strong>${escapeHtml(applicant.reviewerDecision)}</strong></article>
            <article class="review-info-card"><span>단계 상태</span><strong>${escapeHtml(applicant.stageStatus)}</strong></article>
            <article class="review-info-card"><span>단계 결과</span><strong>${escapeHtml(applicant.stageResult)}</strong></article>
            <article class="review-info-card"><span>진행률</span><div class="reviewer-preview-progress">${renderProgressBar(applicant.progressRate)}</div></article>
          </div>
        </section>
      </div>
    `;
  }

  function buildDocumentsTab(applicant) {
    return `
      <div class="review-detail-stack">
        <section class="review-section review-section-wide">
          <div class="review-actions">
            <h4>제출 서류 현황</h4>
            <span class="review-note">지원자/추가서류 업로드 결과 기준으로 표시합니다.</span>
          </div>
          <div class="data-table review-page-table table-tools-disabled">
            <table>
              <thead>
                <tr>
                  <th>서류명</th>
                  <th>상태</th>
                  <th>메모</th>
                </tr>
              </thead>
              <tbody>
                ${applicant.documentItems
                  .map(
                    (item) => `
                      <tr>
                        <td>${escapeHtml(item.label)}</td>
                        <td><span class="table-chip ${escapeHtml(getStatusChipClass(item.status))}">${escapeHtml(item.status)}</span></td>
                        <td>${escapeHtml(item.note)}</td>
                      </tr>
                    `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  function buildImmigrationTab(applicant) {
    if (!applicant.immigrationRows.length) {
      return `
        <div class="review-page-empty">
          <strong>표시할 출입국 데이터가 없습니다.</strong>
          <span>출입국 등록 메뉴에서 데이터가 업로드되면 여기서 확인할 수 있습니다.</span>
        </div>
      `;
    }

    return `
      <div class="review-detail-stack">
        <section class="review-section review-section-wide">
          <div class="review-actions">
            <h4>출입국 이력</h4>
            <span class="review-note">${escapeHtml(applicant.target)} 기준 해외체류 이력입니다.</span>
          </div>
          <div class="data-table review-page-table table-tools-disabled">
            <table>
              <thead>
                <tr>
                  <th>순번</th>
                  <th>출국일</th>
                  <th>입국일</th>
                  <th>해외체류일</th>
                  <th>상태</th>
                </tr>
              </thead>
              <tbody>
                ${applicant.immigrationRows
                  .map(
                    (row) => `
                      <tr>
                        <td>${row.index}</td>
                        <td>${escapeHtml(row.departure)}</td>
                        <td>${escapeHtml(row.arrival)}</td>
                        <td>${escapeHtml(row.stayDays)}</td>
                        <td><span class="table-chip ${escapeHtml(getStatusChipClass(row.status))}">${escapeHtml(row.status)}</span></td>
                      </tr>
                    `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  function buildDecisionTab(applicant) {
    return `
      <div class="review-detail-stack">
        <section class="review-section">
          <div class="review-actions">
            <h4>판정 현황</h4>
            <span class="review-note">동일 단계의 평가자별 판정과 단계 결과를 표시합니다.</span>
          </div>
          <div class="reviewer-preview-result-list">
            ${applicant.reviewerResults
              .map(
                (item) => `
                  <article class="review-info-card ${item.isCurrent ? "reviewer-preview-current-card" : ""}">
                    <span>${escapeHtml(item.slotLabel)} · ${escapeHtml(item.reviewerId)}</span>
                    <strong>${escapeHtml(item.result)}</strong>
                  </article>
                `
              )
              .join("")}
          </div>
        </section>
        <section class="review-section">
          <div class="review-info-grid">
            <article class="review-info-card"><span>단계 상태</span><strong>${escapeHtml(applicant.stageStatus)}</strong></article>
            <article class="review-info-card"><span>단계 결과</span><strong>${escapeHtml(applicant.stageResult)}</strong></article>
            <article class="review-info-card"><span>판정일시</span><strong>${escapeHtml(applicant.completedAt)}</strong></article>
            <article class="review-info-card"><span>재검토 여부</span><strong>${applicant.requiresReview ? "필요" : "정상"}</strong></article>
          </div>
        </section>
      </div>
    `;
  }

  function renderMain(applicant) {
    if (!applicant) {
      applicantTitle.textContent = "배정된 지원자가 없습니다.";
      applicantDescription.textContent = "이 단계에서 표시할 심사 데이터가 없습니다.";
      headerActions.innerHTML = "";
      applicantSummary.innerHTML = "";
      tabsContainer.innerHTML = "";
      renderEmpty("표시할 프리뷰 데이터가 없습니다.");
      return;
    }

    applicantTitle.textContent = `${applicant.name} (${applicant.applicantNumber})`;
    applicantDescription.textContent = `${payload.stageNumber}단계 · ${applicant.track} · ${applicant.category}`;
    headerActions.innerHTML = `
      <span class="review-pill ${escapeHtml(getStatusChipClass(applicant.evaluationStatus))}">${escapeHtml(applicant.evaluationStatus)}</span>
      <span class="review-pill ${applicant.requiresReview ? "warn" : "good"}">${escapeHtml(applicant.stageResult)}</span>
    `;
    renderApplicantSummaryCards(applicant);
    renderTabs();

    if (activeTab === "documents") {
      content.innerHTML = buildDocumentsTab(applicant);
      return;
    }
    if (activeTab === "immigration") {
      content.innerHTML = buildImmigrationTab(applicant);
      return;
    }
    if (activeTab === "decision") {
      content.innerHTML = buildDecisionTab(applicant);
      return;
    }
    content.innerHTML = buildSummaryTab(applicant);
  }

  function render() {
    renderSidebarSummary();
    renderApplicantList();
    renderMain(getActiveApplicant());
  }

  payload = readPayload();
  if (!payload) {
    document.title = "평가위원 심사화면 프리뷰";
    renderEmpty("프리뷰 데이터를 불러오지 못했습니다.");
    return;
  }

  document.title = `${payload.reviewerName} 심사화면 프리뷰`;
  activeApplicantNumber = payload.applicants?.[0]?.applicantNumber || "";
  generatedAt.textContent = `${escapeHtml(payload.generatedAt)} 기준 실제 심사 데이터 프리뷰`;
  reviewerName.textContent = payload.reviewerName || "-";
  reviewerMeta.textContent = `${payload.reviewerId} · 총 ${payload.assignedCount}건`;
  stagePill.textContent = `${payload.stageNumber}단계`;
  render();
})();
