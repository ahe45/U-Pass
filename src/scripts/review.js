(function () {
  const auth = window.UPassAuth;
  const appState = window.ADMIN_APP_STATE || {};
  const messaging = window.UPassMessaging || null;
  const session = auth?.getSession();
  if (!auth || !session || session.role !== "reviewer") {
    return;
  }

  const REVIEW_DRAFT_STORAGE_KEY = "u-pass-review-drafts";
  const REVIEW_DOCUMENT_POPUP_STORAGE_KEY = "u-pass-review-document-popup";
  const reviewDocumentPopupPage = "./pages/review-document-popup.html";
  const tabOptions = [
    { key: "summary", label: "검토 요약" },
    { key: "documents", label: "제출 서류" },
    { key: "immigration", label: "출입국 검토" },
    { key: "evaluation", label: "평가 작성" },
    { key: "messages", label: "메시지" }
  ];
  const reviewerSummaryCards = document.getElementById("reviewerSummaryCards");
  const reviewAssignmentList = document.getElementById("reviewAssignmentList");
  const reviewTrackFilter = document.getElementById("reviewTrackFilter");
  const reviewMajorFilter = document.getElementById("reviewMajorFilter");
  const reviewApplicantSummary = document.getElementById("reviewApplicantSummary");
  const reviewPageTabs = document.getElementById("reviewPageTabs");
  const reviewPageContent = document.getElementById("reviewPageContent");
  const reviewDocumentViewerOpenButton = document.getElementById("reviewDocumentViewerOpenButton");
  const reviewCurrentTime = document.getElementById("reviewCurrentTime");
  const reviewCalculatorOpenButton = document.getElementById("reviewCalculatorOpenButton");
  const reviewMessageOpenButton = document.getElementById("reviewMessageOpenButton");
  const reviewMessageUnreadCount = document.getElementById("reviewMessageUnreadCount");
  const reviewMessageModal = document.getElementById("reviewMessageModal");
  const reviewMessageCloseButtons = document.querySelectorAll("[data-close-review-message]");
  const reviewMessageModalMeta = document.getElementById("reviewMessageModalMeta");
  const reviewMessageModalSummary = document.getElementById("reviewMessageModalSummary");
  const reviewMessageModalFeed = document.getElementById("reviewMessageModalFeed");
  const reviewMessageModalForm = document.getElementById("reviewMessageModalForm");
  const reviewMessageApplicantSelect = document.getElementById("reviewMessageApplicantSelect");
  const reviewMessageModalInput = document.getElementById("reviewMessageModalInput");
  const reviewCalculatorPanel = document.getElementById("reviewCalculatorPanel");
  const reviewCalculatorCloseButtons = document.querySelectorAll("[data-close-review-calculator]");
  const reviewCalculatorDragHandle = document.getElementById("reviewCalculatorDragHandle");
  const reviewCalculatorResizer = document.getElementById("reviewCalculatorResizer");
  const reviewCalculatorDisplay = document.getElementById("reviewCalculatorDisplay");

  const REVIEW_TARGET_ASSIGNMENTS_PER_REVIEWER = 50;
  const rawSubmissionApplicants = Array.isArray(appState.submissionApplicants) ? appState.submissionApplicants : [];
  const rawAdditionalSubmissionDocuments = appState.initialSubmissionAdditionalDocuments || {};
  const reviewerAccounts = Array.isArray(appState.reviewerAccounts) ? appState.reviewerAccounts : [];
  const rawImmigrationDetailData = appState.immigrationDetailData || {};
  const reviewerIds = reviewerAccounts
    .filter((account) => !account.accountLocked && account.accessApproved)
    .map((account) => account.reviewerId);
  const reviewerAssignmentSpan = reviewerIds.length > 1 ? 2 : reviewerIds.length;
  const submissionApplicants = buildReviewSubmissionApplicants(
    rawSubmissionApplicants,
    rawImmigrationDetailData,
    reviewerIds.length,
    reviewerAssignmentSpan
  );
  const immigrationDetailData = buildReviewImmigrationDetailData(rawImmigrationDetailData, submissionApplicants);
  let activeTab = "summary";
  let activeApplicantNumber = "";
  let assignmentFilterState = {
    track: "",
    department: ""
  };
  let reviewMessageDraft = {
    applicantNumber: "",
    content: ""
  };
  let reviewMessageStatus = {
    text: "관리자에게 평가 진행 상황이나 지원자 확인 요청을 바로 남길 수 있습니다.",
    tone: "info"
  };
  let calculatorExpression = "";
  let reviewDocumentPopupWindow = null;
  const calculatorPanelState = {
    left: null,
    top: null,
    width: 360,
    height: 520
  };
  const calculatorInteractionState = {
    dragPointerId: null,
    dragStartX: 0,
    dragStartY: 0,
    dragOriginLeft: 0,
    dragOriginTop: 0,
    resizePointerId: null,
    resizeStartX: 0,
    resizeStartY: 0,
    resizeOriginWidth: 0,
    resizeOriginHeight: 0
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function toDate(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function formatDateTime(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hour = String(date.getHours()).padStart(2, "0");
    const minute = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hour}:${minute}`;
  }

  function formatHeaderDateTime(date = new Date()) {
    const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hour = String(date.getHours()).padStart(2, "0");
    const minute = String(date.getMinutes()).padStart(2, "0");
    const second = String(date.getSeconds()).padStart(2, "0");
    return `${year}-${month}-${day} (${weekdays[date.getDay()]}) ${hour}:${minute}:${second}`;
  }

  function formatIsoDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function shiftIsoDate(value, offsetDays) {
    const date = toDate(value);
    if (!date || !offsetDays) {
      return value;
    }
    date.setDate(date.getDate() + offsetDays);
    return formatIsoDate(date);
  }

  function calculateRequiredApplicantCount(reviewerCount, assignmentSpan, baseCount) {
    if (!reviewerCount || !assignmentSpan) {
      return baseCount;
    }
    const requiredCount = Math.ceil((REVIEW_TARGET_ASSIGNMENTS_PER_REVIEWER * reviewerCount) / assignmentSpan);
    return Math.max(baseCount, requiredCount);
  }

  function buildSyntheticApplicantName(index, fallbackName = "지원자") {
    const surnames = ["김", "이", "박", "최", "정", "강", "조", "윤", "장", "임"];
    const givenNames = ["민준", "서연", "하준", "지우", "도윤", "수아", "예준", "서윤", "현우", "하린"];
    const maxCombinationCount = surnames.length * givenNames.length;
    if (index < maxCombinationCount) {
      return `${surnames[Math.floor(index / givenNames.length)]}${givenNames[index % givenNames.length]}`;
    }
    return `${fallbackName}${String(index + 1).padStart(2, "0")}`;
  }

  function buildSyntheticDocuments(documents, index) {
    return Object.fromEntries(
      Object.entries(documents || {}).map(([label, value], documentIndex) => {
        const normalizedValue = value === "Y" ? "Y" : "N";
        const shouldFlip = (index + documentIndex) % 5 === 0;
        return [label, shouldFlip ? (normalizedValue === "Y" ? "N" : "Y") : normalizedValue];
      })
    );
  }

  function buildReviewSubmissionApplicants(baseApplicants, baseImmigrationDetailData, reviewerCount, assignmentSpan) {
    if (!baseApplicants.length) {
      return [];
    }

    const immigrationByApplicantNumber = new Map(
      Object.values(baseImmigrationDetailData || {}).map((detail) => [detail.applicantNumber, detail])
    );
    const targetCount = calculateRequiredApplicantCount(reviewerCount, assignmentSpan, baseApplicants.length);

    return Array.from({ length: targetCount }, (_, index) => {
      const seedApplicant = baseApplicants[index % baseApplicants.length];
      const immigrationTemplate = immigrationByApplicantNumber.get(seedApplicant.applicantNumber);
      if (index < baseApplicants.length) {
        return {
          ...seedApplicant,
          major: seedApplicant.major || immigrationTemplate?.major || "",
          syntheticSeedApplicantNumber: seedApplicant.applicantNumber
        };
      }

      return {
        ...seedApplicant,
        applicantNumber: String(24100000 + index + 1),
        name: buildSyntheticApplicantName(index - baseApplicants.length, seedApplicant.name),
        major: seedApplicant.major || immigrationTemplate?.major || "",
        documents: buildSyntheticDocuments(seedApplicant.documents, index),
        syntheticSeedApplicantNumber: seedApplicant.applicantNumber
      };
    });
  }

  function buildReviewImmigrationDetailData(baseImmigrationDetailData, applicants) {
    if (!applicants.length) {
      return {};
    }

    const immigrationByApplicantNumber = new Map(
      Object.values(baseImmigrationDetailData || {}).map((detail) => [detail.applicantNumber, detail])
    );

    return applicants.reduce((accumulator, applicant, index) => {
      const template = immigrationByApplicantNumber.get(applicant.syntheticSeedApplicantNumber || applicant.applicantNumber);
      if (!template) {
        return accumulator;
      }

      const offsetDays = index < rawSubmissionApplicants.length ? 0 : ((index - rawSubmissionApplicants.length) % 9) * 2;
      accumulator[`immigration-sample-${index + 1}`] = {
        ...template,
        applicantNumber: applicant.applicantNumber,
        name: applicant.name,
        track: applicant.track,
        category: applicant.category,
        division: applicant.division,
        major: applicant.major || template.major || "",
        records: (template.records || []).map((record, recordIndex) => ({
          departure: shiftIsoDate(record.departure, offsetDays + recordIndex),
          arrival: shiftIsoDate(record.arrival, offsetDays + recordIndex)
        }))
      };
      return accumulator;
    }, {});
  }

  function renderHeaderClock() {
    if (!reviewCurrentTime) {
      return;
    }
    reviewCurrentTime.textContent = formatHeaderDateTime();
  }

  function calculateStayDays(departure, arrival) {
    const departureDate = toDate(departure);
    const arrivalDate = toDate(arrival);
    if (!departureDate || !arrivalDate) {
      return 0;
    }
    const diff = Math.round((arrivalDate.getTime() - departureDate.getTime()) / 86400000);
    return diff > 0 ? diff : 0;
  }

  function getImmigrationDetail(applicantNumber) {
    return Object.values(immigrationDetailData).find((detail) => detail.applicantNumber === applicantNumber) || null;
  }

  function getImmigrationRows(applicantNumber) {
    const detail = getImmigrationDetail(applicantNumber);
    return (detail?.records || []).map((record) => {
      const stayDays = calculateStayDays(record.departure, record.arrival);
      return {
        departure: record.departure,
        arrival: record.arrival,
        stayDays,
        status: stayDays >= 45 ? "검토 필요" : "정상"
      };
    });
  }

  function getApplicantDepartment(applicant) {
    return applicant?.division || applicant?.major || "-";
  }

  function buildApplicantContactProfile(applicant, index) {
    const base = Number(String(applicant?.applicantNumber || "").slice(-4)) || 1000 + index;
    const createMobile = (offset) =>
      `010-${String(1000 + ((base + offset * 37) % 9000)).padStart(4, "0")}-${String(
        1000 + ((base * (offset + 3)) % 9000)
      ).padStart(4, "0")}`;
    const createLocal = (prefix, offsetA, offsetB) =>
      `${prefix}-${String(1000 + ((base + offsetA) % 9000)).padStart(4, "0")}-${String(
        1000 + ((base + offsetB) % 9000)
      ).padStart(4, "0")}`;

    return {
      contact1: createMobile(1),
      contact2: createMobile(2),
      contact3: createMobile(3),
      contact4: createLocal("02", 211, 733),
      contact5: createLocal("070", 419, 977),
      email: `${String(applicant?.applicantNumber || "review").toLowerCase()}@upass.sample`
    };
  }

  function sanitizeDocumentFileName(label) {
    return String(label || "document").replace(/[^\w\u3131-\uD79D]+/g, "_");
  }

  function getApplicantAdditionalDocumentFiles(applicant) {
    const sourceApplicantNumber = applicant?.syntheticSeedApplicantNumber || applicant?.applicantNumber || "";
    const sourceFiles = rawAdditionalSubmissionDocuments[sourceApplicantNumber] || [];
    return sourceFiles.map((fileName, index) => {
      const extension = String(fileName).match(/\.[^.]+$/)?.[0] || ".pdf";
      return `${applicant.applicantNumber}_추가서류${index + 1}${extension}`;
    });
  }

  function buildApplicantDocumentItems(applicant) {
    if (!applicant) {
      return [];
    }

    const primaryItems = Object.entries(applicant.documents || {}).map(([label, value], index) => ({
      key: `document-${index + 1}`,
      label,
      status: value === "Y" ? "submitted" : "missing",
      fileName: `${applicant.applicantNumber}_${sanitizeDocumentFileName(label)}.pdf`,
      note: value === "Y" ? "원본 확인 가능" : "미제출 상태로 추가 제출이 필요합니다."
    }));
    const additionalItems = getApplicantAdditionalDocumentFiles(applicant).map((fileName, index) => ({
      key: `additional-${index + 1}`,
      label: `추가서류${index + 1}`,
      status: "submitted",
      fileName,
      note: "추가 제출 서류로 접수된 파일입니다."
    }));

    return primaryItems.concat(additionalItems);
  }

  function buildDocumentViewerPopupPayload(activeApplicant) {
    const documentItems = activeApplicant ? buildApplicantDocumentItems(activeApplicant) : [];
    return {
      reviewerId: session.userId,
      reviewerName: session.name,
      updatedAt: formatHeaderDateTime(new Date()),
      activeApplicant: activeApplicant
        ? {
            applicantNumber: activeApplicant.applicantNumber,
            name: activeApplicant.name,
            track: activeApplicant.track,
            category: activeApplicant.category,
            division: getApplicantDepartment(activeApplicant),
            major: activeApplicant.major || "",
            stageLabel: activeApplicant.stageLabel || "심사단계"
          }
        : null,
      documentItems
    };
  }

  function syncDocumentViewerPopup(activeApplicant) {
    if (!reviewDocumentPopupWindow || reviewDocumentPopupWindow.closed) {
      return;
    }
    window.localStorage.setItem(
      REVIEW_DOCUMENT_POPUP_STORAGE_KEY,
      JSON.stringify(buildDocumentViewerPopupPayload(activeApplicant))
    );
  }

  function formatMessageHtml(content) {
    return escapeHtml(content || "").replaceAll("\n", "<br />");
  }

  function getReviewerMessages() {
    return messaging?.getReviewerMessages ? messaging.getReviewerMessages(session.userId) : [];
  }

  function getReviewerUnreadCount() {
    return messaging?.getUnreadCountForReviewer ? messaging.getUnreadCountForReviewer(session.userId) : 0;
  }

  function readDraftStore() {
    try {
      const raw = window.localStorage.getItem(REVIEW_DRAFT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (error) {
      return {};
    }
  }

  function writeDraftStore(store) {
    window.localStorage.setItem(REVIEW_DRAFT_STORAGE_KEY, JSON.stringify(store));
  }

  function getDraft(applicantNumber) {
    const store = readDraftStore();
    return store?.[session.userId]?.[applicantNumber] || null;
  }

  function upsertDraft(applicantNumber, values, submit) {
    const store = readDraftStore();
    const reviewerDrafts = store[session.userId] || {};
    const current = reviewerDrafts[applicantNumber] || {};
    reviewerDrafts[applicantNumber] = {
      ...current,
      ...values,
      updatedAt: formatDateTime(),
      submittedAt: submit ? formatDateTime() : current.submittedAt || "",
      status: submit ? "submitted" : "draft"
    };
    store[session.userId] = reviewerDrafts;
    writeDraftStore(store);
  }

  function getAssignedApplicants() {
    if (!reviewerIds.length) {
      return [];
    }

    return submissionApplicants
      .map((applicant, index) => {
        const assignedReviewerIds = Array.from(
          new Set(
            Array.from({ length: reviewerAssignmentSpan }, (_, offset) => reviewerIds[(index + offset) % reviewerIds.length])
          )
        );
        if (!assignedReviewerIds.includes(session.userId)) {
          return null;
        }
        const immigrationDetail = getImmigrationDetail(applicant.applicantNumber);
        const immigrationRows = getImmigrationRows(applicant.applicantNumber);
        const missingDocuments = Object.values(applicant.documents || {}).filter((value) => value !== "Y").length;
        const flaggedImmigration = immigrationRows.filter((row) => row.status !== "정상").length;
        const draft = getDraft(applicant.applicantNumber);
        const statusLabel = draft?.submittedAt ? "평가완료" : draft?.updatedAt ? "작성중" : "평가대기";
        const statusTone = draft?.submittedAt ? "good" : draft?.updatedAt ? "warn" : "neutral";
        return {
          ...applicant,
          major: applicant.major || immigrationDetail?.major || "",
          contacts: buildApplicantContactProfile(applicant, index),
          assignedReviewerIds,
          stageLabel: `${(index % 3) + 1}단계`,
          missingDocuments,
          flaggedImmigration,
          immigrationRows,
          draft,
          statusLabel,
          statusTone
        };
      })
      .filter(Boolean);
  }

  function getActiveApplicant(assignedApplicants) {
    return assignedApplicants.find((item) => item.applicantNumber === activeApplicantNumber) || assignedApplicants[0] || null;
  }

  function buildApplicantHeaderSummary(activeApplicant) {
    if (!activeApplicant) {
      return `
        <div class="review-page-empty review-applicant-head-empty">
          <strong>지원자를 선택해 주세요.</strong>
          <span>배정 목록에서 지원자를 선택하면 기본 정보와 연락처가 여기에 표시됩니다.</span>
        </div>
      `;
    }

    const contacts = activeApplicant.contacts || {};
    const department = getApplicantDepartment(activeApplicant) || "-";
    const cardGroups = [
      [
        { label: "수험번호", value: activeApplicant.applicantNumber },
        { label: "성명", value: activeApplicant.name },
        { label: "전형명", value: activeApplicant.track || "-" }
      ],
      [
        { label: "지원자 구분", value: activeApplicant.category || "-" },
        { label: "모집단위", value: department }
      ],
      [
        { label: "연락처1", value: contacts.contact1 || "-" },
        { label: "연락처2", value: contacts.contact2 || "-" },
        { label: "연락처3", value: contacts.contact3 || "-" }
      ],
      [
        { label: "연락처4", value: contacts.contact4 || "-" },
        { label: "연락처5", value: contacts.contact5 || "-" },
        { label: "이메일", value: contacts.email || "-" }
      ]
    ];

    return cardGroups
      .map(
        (group) => `
          <article class="status-detail-summary-card review-applicant-compact-card">
            ${group
              .map(
                (item) => `
                  <div class="review-applicant-card-row">
                    <span>${escapeHtml(item.label)}</span>
                    <strong>${escapeHtml(item.value)}</strong>
                  </div>
                `
              )
              .join("")}
          </article>
        `
      )
      .join("");
  }

  function renderAssignmentFilters(assignedApplicants) {
    if (!reviewTrackFilter || !reviewMajorFilter) {
      return;
    }

    const trackOptions = [...new Set(assignedApplicants.map((applicant) => applicant.track).filter(Boolean))].sort((left, right) =>
      left.localeCompare(right, "ko")
    );
    const departmentOptions = [...new Set(assignedApplicants.map((applicant) => getApplicantDepartment(applicant)).filter(Boolean))].sort(
      (left, right) => left.localeCompare(right, "ko")
    );

    if (assignmentFilterState.track && !trackOptions.includes(assignmentFilterState.track)) {
      assignmentFilterState.track = "";
    }
    if (assignmentFilterState.department && !departmentOptions.includes(assignmentFilterState.department)) {
      assignmentFilterState.department = "";
    }

    reviewTrackFilter.innerHTML = [
      '<option value="">전체 전형</option>',
      ...trackOptions.map((track) => `<option value="${escapeHtml(track)}">${escapeHtml(track)}</option>`)
    ].join("");
    reviewTrackFilter.value = assignmentFilterState.track;

    reviewMajorFilter.innerHTML = [
      '<option value="">전체 모집단위</option>',
      ...departmentOptions.map((department) => `<option value="${escapeHtml(department)}">${escapeHtml(department)}</option>`)
    ].join("");
    reviewMajorFilter.value = assignmentFilterState.department;
  }

  function getFilteredAssignedApplicants(assignedApplicants) {
    return assignedApplicants.filter(
      (applicant) =>
        (!assignmentFilterState.track || applicant.track === assignmentFilterState.track) &&
        (!assignmentFilterState.department || getApplicantDepartment(applicant) === assignmentFilterState.department)
    );
  }

  function renderHeaderMessageTrigger() {
    if (!reviewMessageOpenButton || !reviewMessageUnreadCount) {
      return;
    }
    const unreadCount = getReviewerUnreadCount();
    reviewMessageOpenButton.classList.toggle("has-unread", unreadCount > 0);
    reviewMessageUnreadCount.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
    reviewMessageUnreadCount.classList.toggle("hidden", unreadCount < 1);
  }

  function setReviewMessageStatus(text, tone = "info") {
    reviewMessageStatus = {
      text,
      tone
    };
  }

  function resetReviewMessageDraft(defaultApplicantNumber = "") {
    reviewMessageDraft = {
      applicantNumber: defaultApplicantNumber,
      content: ""
    };
    setReviewMessageStatus("관리자에게 평가 진행 상황이나 지원자 확인 요청을 바로 남길 수 있습니다.", "info");
  }

  function getSelectableMessageApplicants(assignedApplicants) {
    if (assignedApplicants.length) {
      return assignedApplicants.map((applicant) => ({
        applicantNumber: applicant.applicantNumber,
        name: applicant.name
      }));
    }
    return Array.from(
      new Map(
        getReviewerMessages()
          .filter((message) => message.applicantNumber)
          .map((message) => [
            message.applicantNumber,
            {
              applicantNumber: message.applicantNumber,
              name: message.applicantName || message.applicantNumber
            }
          ])
      ).values()
    );
  }

  function submitReviewMessage(applicantNumber, content, assignedApplicants) {
    const normalizedContent = String(content || "").trim();
    const normalizedApplicantNumber = String(applicantNumber || "").trim();
    const applicant =
      assignedApplicants.find((item) => item.applicantNumber === normalizedApplicantNumber) ||
      submissionApplicants.find((item) => item.applicantNumber === normalizedApplicantNumber) ||
      null;

    if (!normalizedContent) {
      setReviewMessageStatus("보낼 메시지를 입력해 주세요.", "error");
      return false;
    }

    messaging?.sendReviewerMessage({
      reviewerId: session.userId,
      senderId: session.userId,
      senderName: session.name,
      content: normalizedContent,
      applicantNumber: normalizedApplicantNumber,
      applicantName: applicant?.name || ""
    });
    reviewMessageDraft = {
      applicantNumber: normalizedApplicantNumber,
      content: ""
    };
    setReviewMessageStatus(
      normalizedApplicantNumber
        ? `${applicant?.name || normalizedApplicantNumber} 관련 메시지를 관리자에게 보냈습니다.`
        : "메시지를 관리자에게 보냈습니다.",
      "success"
    );
    return true;
  }

  function renderReviewMessageModal(activeApplicant, assignedApplicants) {
    if (!reviewMessageModal || !reviewMessageModalFeed || !reviewMessageApplicantSelect || !reviewMessageModalInput) {
      return;
    }

    if (!reviewMessageModal.classList.contains("hidden")) {
      messaging?.markMessagesReadForReviewer?.(session.userId);
    }
    renderHeaderMessageTrigger();

    const messages = getReviewerMessages();
    const unreadCount = getReviewerUnreadCount();
    const selectableApplicants = getSelectableMessageApplicants(assignedApplicants);
    const validApplicantNumbers = ["", ...selectableApplicants.map((applicant) => applicant.applicantNumber)];
    if (reviewMessageDraft.applicantNumber && !validApplicantNumbers.includes(reviewMessageDraft.applicantNumber)) {
      reviewMessageDraft.applicantNumber = "";
    }

    const selectedApplicantNumber =
      reviewMessageDraft.applicantNumber && validApplicantNumbers.includes(reviewMessageDraft.applicantNumber)
        ? reviewMessageDraft.applicantNumber
        : "";
    const selectedApplicant =
      selectableApplicants.find((applicant) => applicant.applicantNumber === selectedApplicantNumber) || null;
    const applicantCount = new Set(messages.filter((message) => message.applicantNumber).map((message) => message.applicantNumber)).size;

    if (reviewMessageModalMeta) {
      reviewMessageModalMeta.innerHTML = [
        `<span class="review-pill info">미확인 ${escapeHtml(`${unreadCount}건`)}</span>`,
        `<span class="review-pill">${escapeHtml(`누적 ${messages.length}건`)}</span>`
      ].join("");
    }

    if (reviewMessageModalSummary) {
      reviewMessageModalSummary.innerHTML = [
        { label: "전체 메시지", value: `${messages.length}건` },
        { label: "지정 지원자", value: `${applicantCount}명` },
        { label: "현재 작성 대상", value: selectedApplicant ? `${selectedApplicant.name} (${selectedApplicant.applicantNumber})` : "지원자 지정 없음" }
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

    reviewMessageApplicantSelect.innerHTML = [
      '<option value="">지원자 지정 없음</option>',
      ...selectableApplicants.map(
        (applicant) =>
          `<option value="${escapeHtml(applicant.applicantNumber)}">${escapeHtml(`${applicant.name} (${applicant.applicantNumber})`)}</option>`
      )
    ].join("");
    reviewMessageApplicantSelect.value = validApplicantNumbers.includes(selectedApplicantNumber) ? selectedApplicantNumber : "";

    if (reviewMessageModalInput.value !== reviewMessageDraft.content) {
      reviewMessageModalInput.value = reviewMessageDraft.content;
    }
    setReviewMessageStatus(reviewMessageStatus.text, reviewMessageStatus.tone);

    reviewMessageModalFeed.innerHTML = messages.length
      ? messages.map((message) => buildReviewerMessageBubble(message, message.senderRole === "reviewer")).join("")
      : `
          <div class="message-empty">
            <strong>받은 메시지가 없습니다.</strong>
            <span>관리자에게 먼저 문의를 남기거나 공지가 도착하면 이 영역에 표시됩니다.</span>
          </div>
        `;
    reviewMessageModalFeed.scrollTop = reviewMessageModalFeed.scrollHeight;
  }

  function renderDocumentViewerTrigger(activeApplicant) {
    if (!reviewDocumentViewerOpenButton) {
      return;
    }
    reviewDocumentViewerOpenButton.disabled = !activeApplicant;
  }

  function openDocumentViewerPopup(activeApplicant) {
    if (!activeApplicant) {
      return;
    }
    window.localStorage.setItem(
      REVIEW_DOCUMENT_POPUP_STORAGE_KEY,
      JSON.stringify(buildDocumentViewerPopupPayload(activeApplicant))
    );
    if (reviewDocumentPopupWindow && !reviewDocumentPopupWindow.closed) {
      reviewDocumentPopupWindow.focus();
      return;
    }
    const popupUrl = new URL(reviewDocumentPopupPage, window.location.href);
    popupUrl.searchParams.set("reviewerId", session.userId);
    popupUrl.searchParams.set("applicantNumber", activeApplicant.applicantNumber);
    popupUrl.searchParams.set("t", String(Date.now()));
    reviewDocumentPopupWindow = window.open(
      popupUrl.toString(),
      "uPassReviewDocumentPopup",
      "popup=yes,width=1480,height=960,resizable=yes,scrollbars=yes"
    );
    reviewDocumentPopupWindow?.focus();
  }

  function renderCalculatorDisplay() {
    if (!reviewCalculatorDisplay) {
      return;
    }
    reviewCalculatorDisplay.textContent = calculatorExpression || "0";
  }

  function syncCalculatorInteractionState() {
    document.body.classList.toggle(
      "review-calculator-interacting",
      Boolean(calculatorInteractionState.dragPointerId || calculatorInteractionState.resizePointerId)
    );
  }

  function endCalculatorDrag(pointerId = calculatorInteractionState.dragPointerId) {
    if (pointerId === null || calculatorInteractionState.dragPointerId !== pointerId) {
      return;
    }
    if (reviewCalculatorDragHandle?.hasPointerCapture?.(pointerId)) {
      reviewCalculatorDragHandle.releasePointerCapture(pointerId);
    }
    calculatorInteractionState.dragPointerId = null;
    syncCalculatorInteractionState();
  }

  function endCalculatorResize(pointerId = calculatorInteractionState.resizePointerId) {
    if (pointerId === null || calculatorInteractionState.resizePointerId !== pointerId) {
      return;
    }
    if (reviewCalculatorResizer?.hasPointerCapture?.(pointerId)) {
      reviewCalculatorResizer.releasePointerCapture(pointerId);
    }
    calculatorInteractionState.resizePointerId = null;
    syncCalculatorInteractionState();
  }

  function endCalculatorInteractions(pointerId = null) {
    endCalculatorDrag(pointerId ?? calculatorInteractionState.dragPointerId);
    endCalculatorResize(pointerId ?? calculatorInteractionState.resizePointerId);
  }

  function clampCalculatorPanelState() {
    const minWidth = 320;
    const minHeight = 420;
    const maxWidth = Math.max(minWidth, window.innerWidth - 24);
    const maxHeight = Math.max(minHeight, window.innerHeight - 24);
    calculatorPanelState.width = Math.min(Math.max(calculatorPanelState.width, minWidth), maxWidth);
    calculatorPanelState.height = Math.min(Math.max(calculatorPanelState.height, minHeight), maxHeight);
    if (calculatorPanelState.left === null || calculatorPanelState.top === null) {
      return;
    }
    calculatorPanelState.left = Math.min(Math.max(12, calculatorPanelState.left), Math.max(12, window.innerWidth - calculatorPanelState.width - 12));
    calculatorPanelState.top = Math.min(Math.max(12, calculatorPanelState.top), Math.max(12, window.innerHeight - calculatorPanelState.height - 12));
  }

  function applyCalculatorPanelLayout() {
    if (!reviewCalculatorPanel) {
      return;
    }
    clampCalculatorPanelState();
    if (calculatorPanelState.left === null || calculatorPanelState.top === null) {
      return;
    }
    reviewCalculatorPanel.style.left = `${calculatorPanelState.left}px`;
    reviewCalculatorPanel.style.top = `${calculatorPanelState.top}px`;
    reviewCalculatorPanel.style.width = `${calculatorPanelState.width}px`;
    reviewCalculatorPanel.style.height = `${calculatorPanelState.height}px`;
  }

  function ensureCalculatorPanelLayout() {
    if (!reviewCalculatorPanel) {
      return;
    }
    if (calculatorPanelState.left !== null && calculatorPanelState.top !== null) {
      applyCalculatorPanelLayout();
      return;
    }

    const buttonRect = reviewCalculatorOpenButton?.getBoundingClientRect();
    const width = calculatorPanelState.width;
    const height = calculatorPanelState.height;
    const preferredLeft = buttonRect ? buttonRect.right - width : window.innerWidth - width - 24;
    const preferredTop = buttonRect ? buttonRect.bottom + 12 : 96;
    calculatorPanelState.left = Math.max(12, Math.min(preferredLeft, window.innerWidth - width - 12));
    calculatorPanelState.top = Math.max(12, Math.min(preferredTop, window.innerHeight - height - 12));
    applyCalculatorPanelLayout();
  }

  function clearCalculator() {
    calculatorExpression = "";
    renderCalculatorDisplay();
  }

  function backspaceCalculator() {
    calculatorExpression = calculatorExpression.slice(0, -1);
    renderCalculatorDisplay();
  }

  function appendCalculatorValue(value) {
    if (!value) {
      return;
    }
    if (calculatorExpression === "오류") {
      calculatorExpression = "";
    }
    calculatorExpression += value;
    renderCalculatorDisplay();
  }

  function evaluateCalculatorExpression() {
    const normalized = String(calculatorExpression || "").trim();
    if (!normalized) {
      renderCalculatorDisplay();
      return;
    }
    if (!/^[0-9+\-*/().\s]+$/.test(normalized)) {
      calculatorExpression = "오류";
      renderCalculatorDisplay();
      return;
    }

    try {
      const result = Function(`"use strict"; return (${normalized});`)();
      calculatorExpression = Number.isFinite(result) ? String(result) : "오류";
    } catch (error) {
      calculatorExpression = "오류";
    }
    renderCalculatorDisplay();
  }

  function openCalculatorPanel() {
    if (!reviewCalculatorPanel) {
      return;
    }
    ensureCalculatorPanelLayout();
    renderCalculatorDisplay();
    reviewCalculatorPanel.classList.remove("hidden");
    reviewCalculatorPanel.setAttribute("aria-hidden", "false");
    reviewCalculatorPanel.focus({ preventScroll: true });
  }

  function closeCalculatorPanel() {
    if (!reviewCalculatorPanel) {
      return;
    }
    endCalculatorInteractions();
    reviewCalculatorPanel.classList.add("hidden");
    reviewCalculatorPanel.setAttribute("aria-hidden", "true");
  }

  function openReviewMessageModal() {
    if (!reviewMessageModal) {
      return;
    }
    reviewMessageModal.classList.remove("hidden");
    reviewMessageModal.setAttribute("aria-hidden", "false");
    renderPage();
    reviewMessageModalInput?.focus();
  }

  function closeReviewMessageModal() {
    if (!reviewMessageModal) {
      return;
    }
    reviewMessageModal.classList.add("hidden");
    reviewMessageModal.setAttribute("aria-hidden", "true");
  }

  function buildAssignmentList(assignedApplicants) {
    if (!reviewAssignmentList) {
      return;
    }

    if (!assignedApplicants.length) {
      const hasFilter = Boolean(assignmentFilterState.track || assignmentFilterState.department);
      reviewAssignmentList.innerHTML = `
        <div class="review-page-empty">
          <strong>${hasFilter ? "조건에 맞는 지원자가 없습니다." : "배정된 지원자가 없습니다."}</strong>
          <span>${hasFilter ? "선택한 전형 또는 학과 조건에 맞는 지원자가 없습니다." : "관리자 페이지에서 평가배정을 완료하면 이 목록에 표시됩니다."}</span>
        </div>
      `;
      return;
    }

    reviewAssignmentList.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>수험번호</th>
            <th>성명</th>
            <th>상태</th>
          </tr>
        </thead>
        <tbody>
          ${assignedApplicants
            .map(
              (applicant) => `
                <tr class="${applicant.applicantNumber === activeApplicantNumber ? "active" : ""}" data-review-applicant="${escapeHtml(
                  applicant.applicantNumber
                )}">
                  <td>${escapeHtml(applicant.applicantNumber)}</td>
                  <td>${escapeHtml(applicant.name)}</td>
                  <td><span class="table-chip ${escapeHtml(applicant.statusTone)}">${escapeHtml(applicant.statusLabel)}</span></td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    `;

    reviewAssignmentList.querySelectorAll("[data-review-applicant]").forEach((row) => {
      row.addEventListener("click", () => {
        activeApplicantNumber = row.dataset.reviewApplicant || "";
        renderPage();
      });
    });
  }

  function renderReviewerSummary(assignedApplicants) {
    if (!reviewerSummaryCards) {
      return;
    }

    const completed = assignedApplicants.filter((item) => item.statusLabel === "평가완료").length;
    const drafting = assignedApplicants.filter((item) => item.statusLabel === "작성중").length;
    const hasFilter = Boolean(assignmentFilterState.track || assignmentFilterState.department);
    reviewerSummaryCards.innerHTML = [
      { label: hasFilter ? "표시 건수" : "총 배정", value: `${assignedApplicants.length}건` },
      { label: "작성중", value: `${drafting}건` },
      { label: "완료", value: `${completed}건` }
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

  function buildSummaryTab(activeApplicant) {
    const reviewPoints = [
      `${activeApplicant.track} / ${activeApplicant.category} 기준으로 서류와 출입국 요건을 함께 검토합니다.`,
      `제출서류 누락 ${activeApplicant.missingDocuments}건, 출입국 검토 필요 ${activeApplicant.flaggedImmigration}건입니다.`,
      `현재 로그인 계정 ${session.userId}가 포함된 배정 조합은 ${activeApplicant.assignedReviewerIds.join(" / ")}입니다.`
    ];
    return `
      <div class="review-detail-stack">
        <section class="review-section">
          <div class="review-actions">
            <h4>지원자 기본 정보</h4>
            <span class="review-note">지원자 등록과 평가배정 기준 정보를 묶어서 보여줍니다.</span>
          </div>
          <div class="review-info-grid review-info-grid-wide">
            <div class="review-info-card"><span>수험번호</span><strong>${escapeHtml(activeApplicant.applicantNumber)}</strong></div>
            <div class="review-info-card"><span>성명</span><strong>${escapeHtml(activeApplicant.name)}</strong></div>
            <div class="review-info-card"><span>전형</span><strong>${escapeHtml(activeApplicant.track)}</strong></div>
            <div class="review-info-card"><span>지원자구분</span><strong>${escapeHtml(activeApplicant.category)}</strong></div>
            <div class="review-info-card"><span>모집단위</span><strong>${escapeHtml(activeApplicant.division)}</strong></div>
            <div class="review-info-card"><span>배정단계</span><strong>${escapeHtml(activeApplicant.stageLabel)}</strong></div>
            <div class="review-info-card"><span>공동 평가위원</span><strong>${escapeHtml(activeApplicant.assignedReviewerIds.join(", "))}</strong></div>
          </div>
        </section>
        <section class="review-section">
          <h4>검토 포인트</h4>
          <ul class="review-bullet-list">
            ${reviewPoints.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}
          </ul>
        </section>
      </div>
    `;
  }

  function buildDocumentsTab(activeApplicant) {
    const documentRows = Object.entries(activeApplicant.documents || {});
    return `
      <div class="review-detail-stack">
        <section class="review-section review-section-wide">
          <div class="review-actions">
            <h4>제출서류 검토</h4>
            <span class="review-note">제출서류 등록 메뉴의 업로드 결과를 기준으로 보여줍니다.</span>
          </div>
          <div class="data-table review-page-table table-tools-disabled">
            <table>
              <thead>
                <tr>
                  <th>구분</th>
                  <th>제출 여부</th>
                  <th>검토 메모</th>
                </tr>
              </thead>
              <tbody>
                ${documentRows
                  .map(
                    ([label, value]) => `
                      <tr>
                        <td>${escapeHtml(label)}</td>
                        <td><span class="table-chip ${value === "Y" ? "good" : "warn"}">${value === "Y" ? "제출" : "미제출"}</span></td>
                        <td>${value === "Y" ? "원본 확인 가능" : "추가 제출 필요"}</td>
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

  function buildImmigrationTab(activeApplicant) {
    const detail = getImmigrationDetail(activeApplicant.applicantNumber);
    return `
      <div class="review-detail-stack">
        <section class="review-section">
          <div class="review-actions">
            <h4>출입국 검토</h4>
            <span class="review-note">${escapeHtml(detail?.target || "본인")} 기준 체류 이력을 표시합니다.</span>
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
                ${activeApplicant.immigrationRows
                  .map(
                    (row, index) => `
                      <tr>
                        <td>${index + 1}</td>
                        <td>${escapeHtml(row.departure)}</td>
                        <td>${escapeHtml(row.arrival)}</td>
                        <td>${escapeHtml(`${row.stayDays}일`)}</td>
                        <td><span class="table-chip ${row.status === "정상" ? "good" : "warn"}">${escapeHtml(row.status)}</span></td>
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

  function buildEvaluationTab(activeApplicant) {
    const draft = getDraft(activeApplicant.applicantNumber) || {};
    return `
      <div class="review-detail-stack">
        <section class="review-section">
          <div class="review-actions">
            <h4>평가 작성</h4>
            <span class="review-note">평가 결과는 브라우저 로컬 저장소에 임시 저장됩니다.</span>
          </div>
          <form class="review-page-form" id="reviewEvaluationForm">
            <div class="review-page-form-grid">
              <label class="review-page-field">
                <span>서류 검토 결과</span>
                <select name="documentResult">
                  <option value="적합" ${draft.documentResult === "적합" ? "selected" : ""}>적합</option>
                  <option value="보완 필요" ${draft.documentResult === "보완 필요" ? "selected" : ""}>보완 필요</option>
                  <option value="부적합" ${draft.documentResult === "부적합" ? "selected" : ""}>부적합</option>
                </select>
              </label>
              <label class="review-page-field">
                <span>출입국 검토 결과</span>
                <select name="immigrationResult">
                  <option value="정상" ${draft.immigrationResult === "정상" ? "selected" : ""}>정상</option>
                  <option value="추가 확인" ${draft.immigrationResult === "추가 확인" ? "selected" : ""}>추가 확인</option>
                  <option value="재검토" ${draft.immigrationResult === "재검토" ? "selected" : ""}>재검토</option>
                </select>
              </label>
              <label class="review-page-field">
                <span>종합 판정</span>
                <select name="finalDecision">
                  <option value="합격 권고" ${draft.finalDecision === "합격 권고" ? "selected" : ""}>합격 권고</option>
                  <option value="보류" ${draft.finalDecision === "보류" ? "selected" : ""}>보류</option>
                  <option value="불합격 권고" ${draft.finalDecision === "불합격 권고" ? "selected" : ""}>불합격 권고</option>
                </select>
              </label>
              <label class="review-page-field">
                <span>정량 점수</span>
                <input type="number" min="0" max="100" name="score" value="${escapeHtml(draft.score || "85")}" />
              </label>
              <label class="review-page-field review-page-field-wide">
                <span>평가 의견</span>
                <textarea name="comment" rows="6" placeholder="검토 의견을 입력하세요.">${escapeHtml(draft.comment || "")}</textarea>
              </label>
            </div>
            <div class="inline-actions">
              <button type="button" class="mini-btn subtle" data-review-save>임시저장</button>
              <button type="button" class="mini-btn primary" data-review-submit>평가완료</button>
            </div>
            <div class="review-page-form-meta">
              <span>${draft.updatedAt ? `마지막 저장 ${escapeHtml(draft.updatedAt)}` : "아직 저장된 평가가 없습니다."}</span>
              <strong>${draft.submittedAt ? `최종 제출 ${escapeHtml(draft.submittedAt)}` : "임시저장 가능"}</strong>
            </div>
          </form>
        </section>
      </div>
    `;
  }

  function buildReviewerMessageBubble(message, isSelf) {
    const chips = [];
    if (message.broadcastId) {
      chips.push('<span class="review-pill info">전체 공지</span>');
    }
    if (message.applicantNumber) {
      chips.push(
        `<span class="review-pill">${escapeHtml(`${message.applicantName || "지원자"} (${message.applicantNumber})`)}</span>`
      );
    }
    return `
      <article class="message-bubble ${isSelf ? "self" : ""}">
        <div class="message-bubble-head">
          <strong>${escapeHtml(isSelf ? session.name : message.senderName || "운영 관리자")}</strong>
          <span>${escapeHtml(message.createdAt || "-")}</span>
        </div>
        ${chips.length ? `<div class="message-bubble-tags">${chips.join("")}</div>` : ""}
        <p>${formatMessageHtml(message.content)}</p>
      </article>
    `;
  }

  function buildMessagesTab(activeApplicant, assignedApplicants) {
    const messages = getReviewerMessages();
    const unreadCount = getReviewerUnreadCount();
    const applicantCount = new Set(messages.filter((message) => message.applicantNumber).map((message) => message.applicantNumber)).size;
    const selectableApplicants = assignedApplicants.length
      ? assignedApplicants.map((applicant) => ({
          applicantNumber: applicant.applicantNumber,
          name: applicant.name
        }))
      : Array.from(
          new Map(
            messages
              .filter((message) => message.applicantNumber)
              .map((message) => [message.applicantNumber, { applicantNumber: message.applicantNumber, name: message.applicantName || message.applicantNumber }])
          ).values()
        );
    const selectedApplicantNumber = reviewMessageDraft.applicantNumber || "";
    const selectedApplicant =
      selectableApplicants.find((applicant) => applicant.applicantNumber === selectedApplicantNumber) || null;

    return `
      <div class="review-detail-stack">
        <section class="review-section">
          <div class="review-actions">
            <div>
              <h4>운영 메시지</h4>
              <span class="review-note">관리자와 평가 진행 상황을 주고받고, 필요하면 특정 지원자를 지정해 문의할 수 있습니다.</span>
            </div>
            <div class="inline-actions">
              <span class="review-pill info">미확인 ${escapeHtml(`${unreadCount}건`)}</span>
              <span class="review-pill">${escapeHtml(`지원자 지정 ${applicantCount}건`)}</span>
            </div>
          </div>
          <div class="status-detail-summary review-page-message-summary">
            <article class="status-detail-summary-card">
              <span>전체 메시지</span>
              <strong>${escapeHtml(`${messages.length}건`)}</strong>
            </article>
            <article class="status-detail-summary-card">
              <span>미확인 공지</span>
              <strong>${escapeHtml(`${unreadCount}건`)}</strong>
            </article>
            <article class="status-detail-summary-card">
              <span>지정 지원자</span>
              <strong>${escapeHtml(`${applicantCount}명`)}</strong>
            </article>
            <article class="status-detail-summary-card">
              <span>현재 작성 대상</span>
              <strong>${escapeHtml(
                selectedApplicant ? `${selectedApplicant.name} (${selectedApplicant.applicantNumber})` : "지원자 지정 없음"
              )}</strong>
            </article>
          </div>
        </section>

        <section class="review-section">
          <div class="review-actions">
            <h4>답장 보내기</h4>
            <span class="review-note">지원자를 지정하면 관리자 화면에서도 같은 지원자 기준으로 스레드가 정리됩니다.</span>
          </div>
          <form class="review-message-form" id="reviewMessageForm">
            <label class="review-page-field">
              <span>지원자 지정</span>
              <select name="messageApplicant">
                <option value="">지원자 지정 없음</option>
                ${selectableApplicants
                  .map(
                    (applicant) => `
                      <option value="${escapeHtml(applicant.applicantNumber)}" ${
                        applicant.applicantNumber === selectedApplicantNumber ? "selected" : ""
                      }>
                        ${escapeHtml(`${applicant.name} (${applicant.applicantNumber})`)}
                      </option>
                    `
                  )
                  .join("")}
              </select>
            </label>
            <label class="review-page-field">
              <span>메시지 내용</span>
              <textarea
                name="messageContent"
                rows="5"
                placeholder="예: 김지원 지원자의 보호자 재직증명서 원본 확인이 필요합니다."
              >${escapeHtml(reviewMessageDraft.content)}</textarea>
            </label>
            <div class="message-composer-foot review-message-foot">
              <span class="message-composer-status" data-state="${escapeHtml(reviewMessageStatus.tone)}" id="reviewMessageStatus">${escapeHtml(
                reviewMessageStatus.text
              )}</span>
              <div class="inline-actions">
                <button type="button" class="mini-btn" data-review-message-reset>초기화</button>
                <button type="submit" class="mini-btn primary">답장 보내기</button>
              </div>
            </div>
          </form>
        </section>

        <section class="review-section review-section-wide">
          <div class="review-actions">
            <h4>대화 이력</h4>
            <span class="review-note">최신 메시지가 아래로 이어집니다.</span>
          </div>
          <div class="message-feed review-message-feed">
            ${
              messages.length
                ? messages.map((message) => buildReviewerMessageBubble(message, message.senderRole === "reviewer")).join("")
                : `
                    <div class="message-empty">
                      <strong>받은 메시지가 없습니다.</strong>
                      <span>관리자에게 먼저 문의를 남기거나 공지가 도착하면 이 영역에 표시됩니다.</span>
                    </div>
                  `
            }
          </div>
        </section>
      </div>
    `;
  }

  function renderTabs() {
    if (!reviewPageTabs) {
      return;
    }

    const unreadCount = getReviewerUnreadCount();

    reviewPageTabs.innerHTML = tabOptions
      .map(
        (tab) => `
          <button
            type="button"
            class="review-page-tab ${tab.key === activeTab ? "active" : ""}"
            data-review-tab="${escapeHtml(tab.key)}"
          >
            ${escapeHtml(tab.key === "messages" && unreadCount ? `${tab.label} (${unreadCount})` : tab.label)}
          </button>
        `
      )
      .join("");
    reviewPageTabs.querySelectorAll("[data-review-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        activeTab = button.dataset.reviewTab || "summary";
        renderPage();
      });
    });
  }

  function bindEvaluationForm(activeApplicant) {
    const form = document.getElementById("reviewEvaluationForm");
    if (!form) {
      return;
    }

    const collectValues = () => ({
      documentResult: form.elements.documentResult.value,
      immigrationResult: form.elements.immigrationResult.value,
      finalDecision: form.elements.finalDecision.value,
      score: form.elements.score.value,
      comment: form.elements.comment.value.trim()
    });

    form.querySelector("[data-review-save]")?.addEventListener("click", () => {
      upsertDraft(activeApplicant.applicantNumber, collectValues(), false);
      renderPage();
    });

    form.querySelector("[data-review-submit]")?.addEventListener("click", () => {
      upsertDraft(activeApplicant.applicantNumber, collectValues(), true);
      renderPage();
    });
  }

  function bindMessageForm(activeApplicant, assignedApplicants) {
    const form = document.getElementById("reviewMessageForm");
    if (!form) {
      return;
    }

    const applicantSelect = form.elements.messageApplicant;
    const contentField = form.elements.messageContent;

    applicantSelect?.addEventListener("change", () => {
      reviewMessageDraft.applicantNumber = applicantSelect.value || "";
    });

    contentField?.addEventListener("input", () => {
      reviewMessageDraft.content = contentField.value;
    });

    form.querySelector("[data-review-message-reset]")?.addEventListener("click", () => {
      resetReviewMessageDraft("");
      renderPage();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const content = String(contentField?.value || "").trim();
      const applicantNumber = String(applicantSelect?.value || "").trim();
      submitReviewMessage(applicantNumber, content, assignedApplicants);
      renderPage();
    });
  }

  function renderMainContent(activeApplicant, visibleApplicants, assignedApplicants) {
    if (!reviewApplicantSummary || !reviewPageContent || !reviewPageTabs) {
      return;
    }

    if (!activeApplicant) {
      const hasFilter = Boolean(assignmentFilterState.track || assignmentFilterState.department);
      reviewApplicantSummary.innerHTML = buildApplicantHeaderSummary(null);
      reviewPageTabs.innerHTML = "";
      reviewPageContent.innerHTML = `
        <div class="review-page-empty">
          <strong>${hasFilter ? "필터 조건과 일치하는 지원자가 없습니다." : "표시할 심사 데이터가 없습니다."}</strong>
          <span>${
            hasFilter
              ? "배정 목록 필터를 변경하면 다시 지원자 목록이 표시됩니다."
              : "접속 승인된 평가위원 계정에 배정된 지원자가 있는지 확인해 주세요."
          }</span>
        </div>
      `;
      return;
    }

    if (activeTab === "messages") {
      messaging?.markMessagesReadForReviewer?.(session.userId);
    }

    reviewApplicantSummary.innerHTML = buildApplicantHeaderSummary(activeApplicant);
    renderTabs();

    if (activeTab === "documents") {
      reviewPageContent.innerHTML = buildDocumentsTab(activeApplicant);
      return;
    }
    if (activeTab === "immigration") {
      reviewPageContent.innerHTML = buildImmigrationTab(activeApplicant);
      return;
    }
    if (activeTab === "evaluation") {
      reviewPageContent.innerHTML = buildEvaluationTab(activeApplicant);
      bindEvaluationForm(activeApplicant);
      return;
    }
    if (activeTab === "messages") {
      reviewPageContent.innerHTML = buildMessagesTab(activeApplicant, assignedApplicants);
      bindMessageForm(activeApplicant, assignedApplicants);
      return;
    }
    reviewPageContent.innerHTML = buildSummaryTab(activeApplicant);
  }

  function renderPage() {
    const assignedApplicants = getAssignedApplicants();
    const filteredApplicants = getFilteredAssignedApplicants(assignedApplicants);

    if (!filteredApplicants.some((applicant) => applicant.applicantNumber === activeApplicantNumber)) {
      activeApplicantNumber = filteredApplicants[0]?.applicantNumber || "";
    }
    const activeApplicant = getActiveApplicant(filteredApplicants);
    renderAssignmentFilters(assignedApplicants);
    renderReviewerSummary(filteredApplicants);
    buildAssignmentList(filteredApplicants);
    renderMainContent(activeApplicant, filteredApplicants, assignedApplicants);
    renderDocumentViewerTrigger(activeApplicant);
    syncDocumentViewerPopup(activeApplicant);
    renderHeaderMessageTrigger();
    if (reviewMessageModal && !reviewMessageModal.classList.contains("hidden")) {
      renderReviewMessageModal(activeApplicant, assignedApplicants);
    }
  }

  if (reviewTrackFilter) {
    reviewTrackFilter.addEventListener("change", (event) => {
      assignmentFilterState.track = event.target.value || "";
      renderPage();
    });
  }

  if (reviewMajorFilter) {
    reviewMajorFilter.addEventListener("change", (event) => {
      assignmentFilterState.department = event.target.value || "";
      renderPage();
    });
  }

  if (reviewMessageOpenButton) {
    reviewMessageOpenButton.addEventListener("click", () => {
      openReviewMessageModal();
    });
  }

  reviewMessageCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeReviewMessageModal();
    });
  });

  if (reviewMessageApplicantSelect) {
    reviewMessageApplicantSelect.addEventListener("change", (event) => {
      reviewMessageDraft.applicantNumber = event.target.value || "";
      const assignedApplicants = getAssignedApplicants();
      renderReviewMessageModal(getActiveApplicant(getFilteredAssignedApplicants(assignedApplicants)), assignedApplicants);
    });
  }

  if (reviewMessageModalInput) {
    reviewMessageModalInput.addEventListener("input", (event) => {
      reviewMessageDraft.content = event.target.value;
    });
  }

  if (reviewMessageModalForm) {
    reviewMessageModalForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const assignedApplicants = getAssignedApplicants();
      submitReviewMessage(reviewMessageApplicantSelect?.value || "", reviewMessageModalInput?.value || "", assignedApplicants);
      renderPage();
    });
  }

  if (reviewDocumentViewerOpenButton) {
    reviewDocumentViewerOpenButton.addEventListener("click", () => {
      const activeApplicant = getActiveApplicant(getFilteredAssignedApplicants(getAssignedApplicants()));
      openDocumentViewerPopup(activeApplicant);
    });
  }

  if (reviewCalculatorOpenButton) {
    reviewCalculatorOpenButton.addEventListener("click", () => {
      openCalculatorPanel();
    });
  }

  reviewCalculatorCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeCalculatorPanel();
    });
  });

  if (reviewCalculatorPanel) {
    reviewCalculatorPanel.addEventListener("click", (event) => {
      const actionButton = event.target.closest("[data-review-calc-action]");
      if (actionButton) {
        const action = actionButton.dataset.reviewCalcAction;
        if (action === "clear") {
          clearCalculator();
        } else if (action === "backspace") {
          backspaceCalculator();
        } else if (action === "equals") {
          evaluateCalculatorExpression();
        }
        return;
      }

      const valueButton = event.target.closest("[data-review-calc-value]");
      if (valueButton) {
        appendCalculatorValue(valueButton.dataset.reviewCalcValue || "");
      }
    });
  }

  if (reviewCalculatorDragHandle) {
    reviewCalculatorDragHandle.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || event.target.closest("[data-close-review-calculator]")) {
        return;
      }
      ensureCalculatorPanelLayout();
      calculatorInteractionState.dragPointerId = event.pointerId;
      calculatorInteractionState.dragStartX = event.clientX;
      calculatorInteractionState.dragStartY = event.clientY;
      calculatorInteractionState.dragOriginLeft = calculatorPanelState.left || 0;
      calculatorInteractionState.dragOriginTop = calculatorPanelState.top || 0;
      reviewCalculatorDragHandle.setPointerCapture?.(event.pointerId);
      syncCalculatorInteractionState();
      event.preventDefault();
    });
    reviewCalculatorDragHandle.addEventListener("lostpointercapture", (event) => {
      endCalculatorDrag(event.pointerId);
    });
  }

  if (reviewCalculatorResizer) {
    reviewCalculatorResizer.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) {
        return;
      }
      ensureCalculatorPanelLayout();
      calculatorInteractionState.resizePointerId = event.pointerId;
      calculatorInteractionState.resizeStartX = event.clientX;
      calculatorInteractionState.resizeStartY = event.clientY;
      calculatorInteractionState.resizeOriginWidth = calculatorPanelState.width;
      calculatorInteractionState.resizeOriginHeight = calculatorPanelState.height;
      reviewCalculatorResizer.setPointerCapture?.(event.pointerId);
      syncCalculatorInteractionState();
      event.preventDefault();
    });
    reviewCalculatorResizer.addEventListener("lostpointercapture", (event) => {
      endCalculatorResize(event.pointerId);
    });
  }

  window.addEventListener("pointermove", (event) => {
    if (calculatorInteractionState.dragPointerId === event.pointerId) {
      calculatorPanelState.left =
        calculatorInteractionState.dragOriginLeft + (event.clientX - calculatorInteractionState.dragStartX);
      calculatorPanelState.top =
        calculatorInteractionState.dragOriginTop + (event.clientY - calculatorInteractionState.dragStartY);
      applyCalculatorPanelLayout();
      event.preventDefault();
      return;
    }

    if (calculatorInteractionState.resizePointerId === event.pointerId) {
      calculatorPanelState.width =
        calculatorInteractionState.resizeOriginWidth + (event.clientX - calculatorInteractionState.resizeStartX);
      calculatorPanelState.height =
        calculatorInteractionState.resizeOriginHeight + (event.clientY - calculatorInteractionState.resizeStartY);
      applyCalculatorPanelLayout();
      event.preventDefault();
    }
  });

  window.addEventListener("pointerup", (event) => {
    endCalculatorInteractions(event.pointerId);
  });

  window.addEventListener("pointercancel", (event) => {
    endCalculatorInteractions(event.pointerId);
  });

  window.addEventListener("resize", () => {
    if (reviewCalculatorPanel && !reviewCalculatorPanel.classList.contains("hidden")) {
      applyCalculatorPanelLayout();
    }
  });

  window.addEventListener("blur", () => {
    endCalculatorInteractions();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && reviewMessageModal && !reviewMessageModal.classList.contains("hidden")) {
      closeReviewMessageModal();
      return;
    }
    if (event.key === "Escape" && reviewCalculatorPanel && !reviewCalculatorPanel.classList.contains("hidden")) {
      closeCalculatorPanel();
      return;
    }
    if (!reviewCalculatorPanel || reviewCalculatorPanel.classList.contains("hidden")) {
      return;
    }

    const activeElement = document.activeElement;
    if (
      activeElement &&
      ["INPUT", "TEXTAREA", "SELECT"].includes(activeElement.tagName) &&
      !reviewCalculatorPanel.contains(activeElement)
    ) {
      return;
    }

    if (/^[0-9+\-*/().]$/.test(event.key)) {
      event.preventDefault();
      appendCalculatorValue(event.key);
      return;
    }

    if (event.key === "Enter" || event.key === "=") {
      event.preventDefault();
      evaluateCalculatorExpression();
      return;
    }

    if (event.key === "Backspace") {
      event.preventDefault();
      backspaceCalculator();
    }
  });

  if (messaging?.STORAGE_KEY) {
    window.addEventListener("storage", (event) => {
      if (event.key !== messaging.STORAGE_KEY) {
        return;
      }
      renderPage();
    });
  }

  renderHeaderClock();
  window.setInterval(renderHeaderClock, 1000);
  renderPage();
})();
