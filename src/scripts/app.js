function initAdminApp() {
  if (window.__ADMIN_APP_INITIALIZED) {
    return;
  }
  if (!document.querySelector(".app-topbar")) {
    return;
  }
  window.__ADMIN_APP_INITIALIZED = true;
  const NOTICE_EDITOR_STORAGE_KEY = "u-pass-notice-editor-content";
  const REVIEWER_PREVIEW_STORAGE_KEY = "u-pass-reviewer-screen-preview";
  const appData = window.ADMIN_APP_DATA || { routes: {} };
  const routes = appData.routes;
  const builderPage = appData.builderPage;
  const builderPreviewPage = appData.builderPreviewPage || "./pages/builder-preview.html";
  const currentSession = window.UPassAuth?.getSession?.() || {
    role: "admin",
    userId: "admin",
    name: "운영 관리자"
  };
  const messaging = window.UPassMessaging || null;

  const screens = document.querySelectorAll(".screen");
  const routeButtons = document.querySelectorAll("[data-route]");
  const builderFrame = document.getElementById("builderFrame");
  const builderMappingPanel = document.getElementById("builderMappingPanel");
  const builderTrackCount = document.getElementById("builderTrackCount");
  const builderAssignedCount = document.getElementById("builderAssignedCount");
  const builderProfileCount = document.getElementById("builderProfileCount");
  const builderTrackMappingGrid = document.getElementById("builderTrackMappingGrid");
  const builderEditorShell = document.getElementById("builderEditorShell");
  const builderEditorTitle = document.getElementById("builderEditorTitle");
  const builderEditorDescription = document.getElementById("builderEditorDescription");
  const builderPreviewButton = document.getElementById("builderPreviewButton");
  const builderBackButton = document.getElementById("builderBackButton");
  const openBuilderButton = document.querySelector("[data-open-builder]");
  const noticeEditor = document.getElementById("noticeEditor");
  const noticePreviewContent = document.getElementById("noticePreviewContent");
  const loginPreviewBody = document.querySelector(".login-preview-body");
  const loginPreviewShell = document.querySelector(".login-preview-shell");
  const loginPreviewNotice = document.querySelector(".login-preview-notice");
  const loginPreviewPanel = document.querySelector(".login-preview-panel");
  const noticeCommandButtons = document.querySelectorAll("button[data-notice-command]");
  const noticeActionButtons = document.querySelectorAll("[data-notice-action]");
  const noticeCommandSelects = document.querySelectorAll("select[data-notice-command]");
  const noticeColorInputs = document.querySelectorAll("input[data-notice-command]");
  const applicantUploadModal = document.getElementById("applicantUploadModal");
  const applicantUploadInput = document.getElementById("applicantUploadInput");
  const applicantUploadFileName = document.getElementById("applicantUploadFileName");
  const applicantUploadSubmit = document.getElementById("applicantUploadSubmit");
  const uploadModalOpenButtons = document.querySelectorAll("[data-open-upload-modal]");
  const reviewerUploadModal = document.getElementById("reviewerUploadModal");
  const reviewerUploadOpenButtons = document.querySelectorAll("[data-open-reviewer-upload-modal]");
  const reviewerUploadCloseButtons = document.querySelectorAll("[data-close-reviewer-upload]");
  const reviewerUploadInput = document.getElementById("reviewerUploadInput");
  const reviewerUploadFileName = document.getElementById("reviewerUploadFileName");
  const reviewerUploadSubmit = document.getElementById("reviewerUploadSubmit");
  const triggerReviewerUploadButton = document.querySelector("[data-trigger-reviewer-upload]");
  const applicantManageGrid = document.getElementById("applicantManageGrid");
  const applicantImmigrationGrid = document.getElementById("applicantImmigrationGrid");
  const submissionDocumentGrid = document.getElementById("submissionDocumentGrid");
  const reviewerAccountGrid = document.getElementById("reviewerAccountGrid");
  const assignmentStageTabs = document.getElementById("assignmentStageTabs");
  const assignmentStageActions = document.getElementById("assignmentStageActions");
  const assignmentStageGrid = document.getElementById("assignmentStageGrid");
  const statusAssignmentTabs = document.getElementById("statusAssignmentTabs");
  const statusAssignmentGrid = document.getElementById("statusAssignmentGrid");
  const statusReviewerTabs = document.getElementById("statusReviewerTabs");
  const statusReviewerGrid = document.getElementById("statusReviewerGrid");
  const statusProgressTabs = document.getElementById("statusProgressTabs");
  const statusProgressGrid = document.getElementById("statusProgressGrid");
  const resultInquiryTabs = document.getElementById("resultInquiryTabs");
  const resultInquirySummary = document.getElementById("resultInquirySummary");
  const resultInquiryGrid = document.getElementById("resultInquiryGrid");
  const resultDownloadSummary = document.getElementById("resultDownloadSummary");
  const resultDownloadGrid = document.getElementById("resultDownloadGrid");
  const resultDownloadActionButtons = document.querySelectorAll('[data-download-result-artifact="all"]');
  const assignmentLoadModal = document.getElementById("assignmentLoadModal");
  const assignmentCancelConfirmModal = document.getElementById("assignmentCancelConfirmModal");
  const assignmentCancelConfirmCloseButtons = document.querySelectorAll(
    "[data-close-assignment-cancel-confirm]"
  );
  const assignmentCancelConfirmSubmit = document.getElementById("assignmentCancelConfirmSubmit");
  const statusDetailModal = document.getElementById("statusDetailModal");
  const statusDetailCloseButtons = document.querySelectorAll("[data-close-status-detail]");
  const statusDetailTitle = document.getElementById("statusDetailTitle");
  const statusDetailDescription = document.getElementById("statusDetailDescription");
  const statusDetailSummary = document.getElementById("statusDetailSummary");
  const statusDetailBody = statusDetailModal?.querySelector(".status-detail-body") || null;
  const statusDetailGrid = document.getElementById("statusDetailGrid");
  const statusDetailPreviewButton = document.getElementById("statusDetailPreviewButton");
  const messageCenterOpenButton = document.getElementById("messageCenterOpenButton");
  const messageCenterUnreadCount = document.getElementById("messageCenterUnreadCount");
  const messageCenterModal = document.getElementById("messageCenterModal");
  const messageCenterCloseButtons = document.querySelectorAll("[data-close-message-center]");
  const messageCenterSummary = document.getElementById("messageCenterSummary");
  const messageCenterThreadList = document.getElementById("messageCenterThreadList");
  const messageCenterThreadTitle = document.getElementById("messageCenterThreadTitle");
  const messageCenterThreadDescription = document.getElementById("messageCenterThreadDescription");
  const messageCenterThreadMeta = document.getElementById("messageCenterThreadMeta");
  const messageCenterFeed = document.getElementById("messageCenterFeed");
  const messageCenterForm = document.getElementById("messageCenterForm");
  const messageRecipientSelect = document.getElementById("messageRecipientSelect");
  const messageApplicantSelect = document.getElementById("messageApplicantSelect");
  const messageComposerInput = document.getElementById("messageComposerInput");
  const messageComposerStatus = document.getElementById("messageComposerStatus");
  const messageComposerReset = document.getElementById("messageComposerReset");
  const assignmentLoadCloseButtons = document.querySelectorAll("[data-close-assignment-load]");
  const assignmentLoadDescription = document.getElementById("assignmentLoadDescription");
  const assignmentLoadSummary = document.getElementById("assignmentLoadSummary");
  const assignmentLoadMismatchCount = document.getElementById("assignmentLoadMismatchCount");
  const assignmentLoadRecheckCount = document.getElementById("assignmentLoadRecheckCount");
  const assignmentLoadSearchInput = document.getElementById("assignmentLoadSearchInput");
  const assignmentLoadSearchClear = document.getElementById("assignmentLoadSearchClear");
  const assignmentLoadListTitle = document.getElementById("assignmentLoadListTitle");
  const assignmentLoadListSummary = document.getElementById("assignmentLoadListSummary");
  const assignmentLoadTable = document.getElementById("assignmentLoadTable");
  const assignmentLoadSubmit = document.getElementById("assignmentLoadSubmit");
  const assignmentEvaluatorSettingsModal = document.getElementById("assignmentEvaluatorSettingsModal");
  const assignmentEvaluatorSettingsCloseButtons = document.querySelectorAll(
    "[data-close-assignment-evaluator-settings]"
  );
  const assignmentEvaluatorDecrease = document.getElementById("assignmentEvaluatorDecrease");
  const assignmentEvaluatorIncrease = document.getElementById("assignmentEvaluatorIncrease");
  const assignmentEvaluatorCountValue = document.getElementById("assignmentEvaluatorCountValue");
  const assignmentEvaluatorPreviewList = document.getElementById("assignmentEvaluatorPreviewList");
  const assignmentEvaluatorSettingsSubmit = document.getElementById("assignmentEvaluatorSettingsSubmit");
  const submissionSettingsModal = document.getElementById("submissionSettingsModal");
  const submissionSettingsOpenButtons = document.querySelectorAll("[data-open-submission-settings]");
  const submissionSettingsCloseButtons = document.querySelectorAll("[data-close-submission-settings]");
  const submissionDocTypeCards = document.getElementById("submissionDocTypeCards");
  const submissionDocTypeAddButtons = document.querySelectorAll("[data-add-submission-doc-type]");
  const submissionDocTypeSubmit = document.getElementById("submissionDocTypeSubmit");
  const submissionUploadModal = document.getElementById("submissionUploadModal");
  const submissionUploadOpenButtons = document.querySelectorAll("[data-open-submission-upload]");
  const submissionUploadCloseButtons = document.querySelectorAll("[data-close-submission-upload]");
  const submissionUploadInput = document.getElementById("submissionUploadInput");
  const submissionUploadFileName = document.getElementById("submissionUploadFileName");
  const submissionUploadSubmit = document.getElementById("submissionUploadSubmit");
  const triggerSubmissionUploadButton = document.querySelector("[data-trigger-submission-upload]");
  const additionalSubmissionUploadModal = document.getElementById("additionalSubmissionUploadModal");
  const additionalSubmissionUploadOpenButtons = document.querySelectorAll("[data-open-additional-submission-upload]");
  const additionalSubmissionUploadCloseButtons = document.querySelectorAll("[data-close-additional-submission-upload]");
  const additionalSubmissionUploadInput = document.getElementById("additionalSubmissionUploadInput");
  const additionalSubmissionUploadFileName = document.getElementById("additionalSubmissionUploadFileName");
  const additionalSubmissionUploadSubmit = document.getElementById("additionalSubmissionUploadSubmit");
  const triggerAdditionalSubmissionUploadButton = document.querySelector(
    "[data-trigger-additional-submission-upload]"
  );
  const additionalSubmissionUploadResults = document.getElementById("additionalSubmissionUploadResults");
  const additionalSubmissionUploadSummary = document.getElementById("additionalSubmissionUploadSummary");
  const immigrationReviewOpenButtons = document.querySelectorAll("[data-open-immigration-review]");
  const closeApplicantUploadButtons = document.querySelectorAll("[data-close-applicant-upload]");
  const triggerApplicantUploadButton = document.querySelector("[data-trigger-applicant-upload]");
  const applicantUploadHelpButton = document.getElementById("applicantUploadHelpButton");
  const applicantUploadHelpTooltip = document.getElementById("applicantUploadHelpTooltip");
  const reviewerUploadHelpButton = document.getElementById("reviewerUploadHelpButton");
  const reviewerUploadHelpTooltip = document.getElementById("reviewerUploadHelpTooltip");
  const immigrationReviewModal = document.getElementById("immigrationReviewModal");
  const immigrationReviewCaseList = document.getElementById("immigrationReviewCaseList");
  const immigrationReviewCaseDetail = document.getElementById("immigrationReviewCaseDetail");
  const immigrationReviewCloseButtons = document.querySelectorAll("[data-close-immigration-review]");
  const immigrationDetailModal = document.getElementById("immigrationDetailModal");
  const immigrationDetailOpenButtons = document.querySelectorAll("[data-open-immigration-detail]");
  const immigrationDetailCloseButtons = document.querySelectorAll("[data-close-immigration-detail]");
  const immigrationDetailTitle = document.getElementById("immigrationDetailTitle");
  const immigrationDetailDescription = document.getElementById("immigrationDetailDescription");
  const immigrationDetailPdfNote = document.getElementById("immigrationDetailPdfNote");
  const immigrationDetailPdfViewer = document.getElementById("immigrationDetailPdfViewer");
  const immigrationDetailEditTable = document.getElementById("immigrationDetailEditTable");
  const immigrationDetailResetButton = document.getElementById("immigrationDetailReset");
  const immigrationDetailSaveButton = document.getElementById("immigrationDetailSave");
  const applicantDetailModal = document.getElementById("applicantDetailModal");
  const applicantDetailCloseButtons = document.querySelectorAll("[data-close-applicant-detail]");
  const applicantDetailTitle = document.getElementById("applicantDetailTitle");
  const applicantDetailDescription = document.getElementById("applicantDetailDescription");
  const applicantDetailBasicActions = document.getElementById("applicantDetailBasicActions");
  const applicantDetailContactActions = document.getElementById("applicantDetailContactActions");
  const applicantDetailBasicFields = document.getElementById("applicantDetailBasicFields");
  const applicantDetailContactFields = document.getElementById("applicantDetailContactFields");
  const applicantDetailSchoolList = document.getElementById("applicantDetailSchoolList");
  const applicantDetailGuardianList = document.getElementById("applicantDetailGuardianList");
  const tablePaginationStates = new WeakMap();
  const applicantDetailEditingState = {
    basic: false,
    contacts: false,
    school: new Set(),
    guardian: new Set()
  };
  let activeImmigrationDetailKey = "";
  let immigrationDetailDraftRecords = [];
  let immigrationReviewDraftRecords = [];
  let activeApplicantDetailNumber = "";
  const appState = window.ADMIN_APP_STATE || {};
  const {
    applicantTrackCodeMap = {},
    applicantCategoryCodeMap = {},
    applicantDivisionMeta = {},
    schoolCountryByCategory = {},
    applicantSchoolNameSeeds = [],
    applicantWorkplaceSeeds = [],
    applicantGuardianNameSeeds = [],
    immigrationDetailRecordFieldDefs = [],
    applicantDetailBasicFieldDefs = [],
    applicantDetailContactFieldDefs = [],
    applicantDetailSchoolFieldDefs = [],
    applicantDetailGuardianFieldDefs = [],
    submissionApplicants: initialSubmissionApplicants = [],
    reviewerAccounts: initialReviewerAccounts = [],
    initialSubmissionDocumentTypes = [],
    immigrationDetailData: initialImmigrationDetailData = {}
  } = appState;
  const submissionApplicants = JSON.parse(JSON.stringify(initialSubmissionApplicants));
  const reviewerAccounts = JSON.parse(JSON.stringify(initialReviewerAccounts));
  let submissionDocumentTypes = initialSubmissionDocumentTypes.slice();
  let submissionDraftDocumentTypes = [];
  let submissionUploadBatchCount = 0;
  const immigrationDetailData = JSON.parse(JSON.stringify(initialImmigrationDetailData));
  const immigrationDetailSeed = JSON.parse(JSON.stringify(initialImmigrationDetailData));
  const immigrationReviewCases = [
    {
      id: "review-1",
      severity: "warn",
      severityLabel: "즉시 확인",
      issueType: "mismatch",
      summaryType: "arrival",
      issueBadge: "날짜 상이",
      applicantNumber: "24001357",
      name: "이민서",
      target: "보호자",
      track: "재외국민 특별전형",
      category: "국외파견근무자",
      division: "컴퓨터공학과",
      major: "소프트웨어",
      issueTitle: "제출본과 보완본의 입국일이 서로 달라 기준 날짜를 확정해야 합니다.",
      issueSummary:
        "보호자 기준 2024-03-10 출국 건의 입국일이 최초 제출본에는 2024-04-07, 보완 제출본에는 2024-04-17로 기재되어 있습니다. 어느 날짜를 기준으로 체류일을 계산할지 확인이 필요합니다.",
      detailKey: "immigration-2",
      editHelp:
        "좌측 PDF의 입국일을 기준으로 우측 이력의 날짜를 수정하면 해외체류일이 즉시 다시 계산됩니다. 확인 후 메인 상세 이력에서도 동일 값으로 조회됩니다.",
      recordStates: [
        { label: "입국일 상이", tone: "warn" },
        { label: "정상", tone: "good" }
      ],
      suspectedPoints: [
        "동일한 출국일 2024-03-10에 대해 입국일이 10일 차이로 제출되었습니다.",
        "두 문서 모두 동일 양식으로 발급되어 재제출 과정의 날짜 정정 여부를 확인해야 합니다.",
        "입국일 기준이 바뀌면 해외체류일이 28일 또는 38일로 달라집니다."
      ],
      documents: [
        {
          id: "review-1-doc-1",
          label: "최초 제출본",
          fileName: "immigration_guardian_24001357_v1.pdf",
          pages: "1페이지",
          period: "2024-03-10 ~ 2024-04-07",
          previewPages: [
            {
              title: "페이지 1",
              subtitle: "출입국사실증명서 / 보호자",
              lines: [
                "출국일: 2024-03-10",
                "입국일: 2024-04-07",
                "발급일: 2026-02-18",
                "비고: 최초 업로드 파일"
              ],
              highlights: [
                "입국일이 2024-04-07로 기재되어 현재 시스템값과 차이 발생",
                "출국일은 모든 제출본에서 동일하게 2024-03-10으로 확인됨"
              ]
            }
          ]
        },
        {
          id: "review-1-doc-2",
          label: "보완 제출본",
          fileName: "immigration_guardian_24001357_v2.pdf",
          pages: "1페이지",
          period: "2024-03-10 ~ 2024-04-17",
          previewPages: [
            {
              title: "페이지 1",
              subtitle: "재제출 출입국사실증명서",
              lines: [
                "출국일: 2024-03-10",
                "입국일: 2024-04-17",
                "발급일: 2026-03-04",
                "비고: 날짜 수정 후 재제출"
              ],
              highlights: [
                "최근 제출본에는 입국일이 2024-04-17로 수정되어 있음",
                "실제 반영값을 확정하려면 두 제출본 중 최신 기준을 선택해야 함"
              ]
            }
          ]
        }
      ]
    },
    {
      id: "review-2",
      severity: "info",
      severityLabel: "추가 확인",
      issueType: "missing",
      summaryType: "arrival",
      issueBadge: "입국일 확인",
      applicantNumber: "24001418",
      name: "정윤아",
      target: "배우자",
      track: "재외국민 특별전형",
      category: "현지법인근무자",
      division: "ELLT학과",
      major: "영어통번역",
      issueTitle: "입국일 숫자 한 자리가 잘려 보여 최종 날짜를 확정해야 합니다.",
      issueSummary:
        "배우자 기준 2024-09-03 출국 건의 입국일이 문서 하단에서 일부 가려져 2024-10-22인지 2024-10-27인지 육안 확인이 필요한 상태입니다.",
      detailKey: "immigration-4",
      editHelp:
        "PDF 하단 날짜 영역을 보고 정확한 입국일을 입력하면 체류일이 다시 계산됩니다. 날짜가 불명확하면 재제출 요청 메모를 남기는 용도로만 사용합니다.",
      recordStates: [
        { label: "정상", tone: "good" },
        { label: "입국일 확인", tone: "info" }
      ],
      suspectedPoints: [
        "입국일 끝자리 숫자가 문서 하단에 걸쳐 있어 22일과 27일 중 하나로 보입니다.",
        "같은 사례의 다른 체류 기록은 모두 정상이라 해당 행만 보정하면 됩니다.",
        "입국일을 확정하지 않으면 해당 기간의 해외체류일 검증 결과가 불안정합니다."
      ],
      documents: [
        {
          id: "review-2-doc-1",
          label: "제출본",
          fileName: "immigration_spouse_24001418.pdf",
          pages: "2페이지",
          period: "2024-09-03 ~ 날짜 확인 필요",
          previewPages: [
            {
              title: "페이지 1",
              subtitle: "출입국사실증명서 / 배우자",
              lines: [
                "출국일: 2024-09-03",
                "입국일: 2024-10-2?",
                "발급일: 2026-03-02",
                "비고: 하단 날짜 일부 가림"
              ],
              highlights: [
                "입국일 끝자리가 분명하지 않아 2024-10-22 또는 2024-10-27 가능성 존재",
                "우측 이력 표에서 확인 후 즉시 수정 가능"
              ]
            },
            {
              title: "페이지 2",
              subtitle: "날짜 확대 보기",
              lines: [
                "가시 판독 후보 1: 2024-10-22",
                "가시 판독 후보 2: 2024-10-27",
                "검토 필요: 날짜 끝자리"
              ],
              highlights: ["문서만으로 판단이 어려우면 재제출 요청 기준으로 분류"]
            }
          ]
        }
      ]
    },
    {
      id: "review-3",
      severity: "good",
      severityLabel: "병합 검토",
      issueType: "duplicate",
      summaryType: "duplicate",
      issueBadge: "기간 중복",
      applicantNumber: "24001426",
      name: "최은우",
      target: "보호자",
      track: "재외국민 특별전형",
      category: "국외 선교자",
      division: "정치외교학과",
      major: "정치외교",
      issueTitle: "동일 체류 기간이 중복 적재되어 한 건만 유지해야 합니다.",
      issueSummary:
        "보호자 기준 2024-06-14 출국, 2024-07-20 입국 구간이 원본과 재발급본에 모두 존재합니다. 동일 기간이 두 번 적재되지 않도록 한 건만 유지해야 합니다.",
      detailKey: "immigration-5",
      editHelp:
        "동일 기간이 중복된 경우 우측 이력에서 불필요한 한 행의 날짜를 비우거나 기준본에 맞춰 한 건만 남겨 총 체류일을 정리합니다.",
      recordStates: [
        { label: "정상", tone: "good" },
        { label: "중복 기간", tone: "warn" },
        { label: "정상", tone: "good" }
      ],
      suspectedPoints: [
        "2024-06-14 ~ 2024-07-20 체류 구간이 원본과 재발급본에서 동시에 검출되었습니다.",
        "최근 발급본이 존재하므로 중복 적재 대신 최신본 기준으로 정리하는 것이 안전합니다.",
        "중복 데이터를 모두 유지하면 해외체류일 합산이 과다 계산될 수 있습니다."
      ],
      documents: [
        {
          id: "review-3-doc-1",
          label: "초기 제출본",
          fileName: "immigration_guardian_24001426_origin.pdf",
          pages: "1페이지",
          period: "2024-06-14 ~ 2024-07-20",
          previewPages: [
            {
              title: "페이지 1",
              subtitle: "초기 제출본",
              lines: [
                "출국일: 2024-06-14",
                "입국일: 2024-07-20",
                "발급일: 2025-12-21",
                "확인번호: 없음"
              ],
              highlights: ["동일 체류 구간이 재발급본에도 동일하게 존재"]
            }
          ]
        },
        {
          id: "review-3-doc-2",
          label: "재발급 제출본",
          fileName: "immigration_guardian_24001426_reissued.pdf",
          pages: "1페이지",
          period: "2024-06-14 ~ 2024-07-20",
          previewPages: [
            {
              title: "페이지 1",
              subtitle: "재발급 제출본",
              lines: [
                "출국일: 2024-06-14",
                "입국일: 2024-07-20",
                "발급일: 2026-01-04",
                "확인번호: KICS-7781-24001426"
              ],
              highlights: [
                "발급일이 더 최근이므로 유지 기준본으로 쓰기 좋음",
                "중복 적재 시 체류일 36일이 두 번 합산될 위험"
              ]
            }
          ]
        }
      ]
    }
  ];
  const reviewPdfUrlCache = {};
  let activeImmigrationReviewCaseId = immigrationReviewCases[0]?.id || "";
  const applicantRegistry = buildApplicantRegistry();
  const assignmentStageCount = 5;
  const minAssignmentEvaluatorCount = 1;
  const maxAssignmentEvaluatorCount = 10;
  const assignmentStageLabels = Array.from({ length: assignmentStageCount }, (_, index) => `${index + 1}단계`);
  const resultInquiryTabOptions = assignmentStageLabels
    .map((label, index) => ({ key: `stage-${index + 1}`, label }))
    .concat({ key: "final", label: "최종결과" });
  const resultDecisionPool = ["적격", "적격", "보완요청", "적격", "부적격"];
  const {
    statusProgressTabOptions = [],
    builderProfiles: initialBuilderProfiles = [],
    builderTrackAssignments: initialBuilderTrackAssignments = [],
    initialSubmissionAdditionalDocuments = {}
  } = appState;
  const builderProfiles = JSON.parse(JSON.stringify(initialBuilderProfiles));
  const builderTrackAssignments = JSON.parse(JSON.stringify(initialBuilderTrackAssignments));
  let activeAssignmentStage = 1;
  let activeStatusAssignmentStage = 1;
  let activeStatusReviewerStage = 1;
  let activeStatusProgressType = "track";
  let activeResultInquiryTab = "stage-1";
  let activeBuilderTrack = "";
  let assignmentStageEditingRow = null;
  let assignmentEvaluatorCount = 3;
  let assignmentEvaluatorDraftCount = assignmentEvaluatorCount;
  let assignmentStageAllocations = Array.from({ length: assignmentStageCount }, (_, stageIndex) =>
    stageIndex === 0
      ? applicantRegistry.map((applicant, index) => createAssignmentStageRow(applicant, index))
      : []
  );
  const applicantEvaluationSnapshots = new Map(
    applicantRegistry.map((applicant, index) => [applicant.applicantNumber, buildApplicantEvaluationSnapshot(index)])
  );
  let assignmentLoadState = createInitialAssignmentLoadState();
  let pendingAssignmentClearMode = "";
  let pendingAssignmentClearApplicantNumber = "";
  let statusDetailState = {
    title: "",
    description: "",
    summaryItems: [],
    tableMarkup: "",
    reviewerPreview: null,
    disableTableTools: false,
    enableTablePagination: true,
    compactLayout: false
  };
  const submissionAdditionalDocuments = JSON.parse(JSON.stringify(initialSubmissionAdditionalDocuments));
  let additionalSubmissionUploadHistory = [];
  let additionalSubmissionUploadSourceName = "";
  let noticeEditorSelection = null;
  let lastRenderedRouteId = "";
  let activeMessageThreadReviewerId = "";
  let messageComposerState = {
    recipient: "",
    applicantNumber: "",
    content: ""
  };

  function syncModalState() {
    const hasOpenModal = [
      applicantUploadModal,
      reviewerUploadModal,
      assignmentLoadModal,
      assignmentCancelConfirmModal,
      statusDetailModal,
      messageCenterModal,
      assignmentEvaluatorSettingsModal,
      submissionSettingsModal,
      submissionUploadModal,
      additionalSubmissionUploadModal,
      immigrationReviewModal,
      immigrationDetailModal,
      applicantDetailModal
    ].some((modal) => modal && !modal.classList.contains("hidden"));
    document.body.classList.toggle("modal-open", hasOpenModal);
  }

  function syncNoticePreviewLayout() {
    if (!noticePreviewContent || !loginPreviewBody || !loginPreviewShell || !loginPreviewNotice || !loginPreviewPanel) {
      return;
    }

    noticePreviewContent.style.minHeight = "0px";
    const intrinsicContentHeight = Math.max(Math.ceil(noticePreviewContent.scrollHeight), 220);
    const contentHeight = Math.max(intrinsicContentHeight * 2, 440);
    noticePreviewContent.style.minHeight = "";
    const noticeHead = loginPreviewNotice.querySelector(".login-preview-notice-head");
    const noticeHeadHeight = noticeHead ? Math.ceil(noticeHead.getBoundingClientRect().height) : 0;
    const noticeStyles = window.getComputedStyle(loginPreviewNotice);
    const noticeGap = parseFloat(noticeStyles.gap || "0");
    const noticePaddingTop = parseFloat(noticeStyles.paddingTop || "0");
    const noticePaddingBottom = parseFloat(noticeStyles.paddingBottom || "0");
    const noticeHeight = Math.ceil(contentHeight + noticeHeadHeight + noticeGap + noticePaddingTop + noticePaddingBottom);
    const panelContent = loginPreviewPanel.querySelector(".login-preview-panel-form") || loginPreviewPanel.querySelector(".login-preview-panel-inner");
    const panelInnerHeight = panelContent ? Math.ceil(panelContent.getBoundingClientRect().height) : 0;
    const panelStyles = window.getComputedStyle(loginPreviewPanel);
    const panelPaddingTop = parseFloat(panelStyles.paddingTop || "0");
    const panelPaddingBottom = parseFloat(panelStyles.paddingBottom || "0");
    const shellHeight = Math.max(noticeHeight, panelInnerHeight + panelPaddingTop + panelPaddingBottom);

    loginPreviewBody.style.setProperty("--login-preview-shell-height", `${shellHeight}px`);
    loginPreviewBody.style.setProperty("--login-preview-notice-height", `${noticeHeight}px`);
    loginPreviewBody.style.setProperty("--login-preview-content-height", `${contentHeight}px`);
  }

  function syncNoticePreview() {
    if (!noticeEditor || !noticePreviewContent) {
      return;
    }
    const nextHtml = noticeEditor.innerHTML.trim();
    noticePreviewContent.innerHTML = nextHtml || "<p>공지사항을 입력하세요.</p>";
    syncNoticePreviewLayout();
  }

  function getBuilderProfile(profileId) {
    return builderProfiles.find((profile) => profile.id === profileId) || null;
  }

  function getBuilderTrackAssignment(track) {
    return builderTrackAssignments.find((assignment) => assignment.track === track) || null;
  }

  function getBuilderTrackApplicantCount(track) {
    return applicantRegistry.filter((applicant) => applicant.track === track).length;
  }

  function getBuilderStatusTone(status) {
    if (status === "운영 중") {
      return "good";
    }
    if (status === "검토 중") {
      return "warn";
    }
    return "neutral";
  }

  function renderBuilderTrackMappingGrid() {
    if (!builderTrackMappingGrid) {
      return;
    }

    if (builderTrackCount) {
      builderTrackCount.textContent = String(builderTrackAssignments.length);
    }
    if (builderAssignedCount) {
      builderAssignedCount.textContent = String(
        builderTrackAssignments.filter((assignment) => Boolean(getBuilderProfile(assignment.profileId))).length
      );
    }
    if (builderProfileCount) {
      builderProfileCount.textContent = String(builderProfiles.length);
    }

    const rows = builderTrackAssignments.length
      ? builderTrackAssignments
          .map((assignment, index) => {
            const profile = getBuilderProfile(assignment.profileId);
            const status = profile?.status || "미연결";
            const applicantCount = getBuilderTrackApplicantCount(assignment.track);
            return `
              <tr>
                <td>${index + 1}</td>
                <td>${escapeHtml(assignment.track)}</td>
                <td>${escapeHtml(profile ? `${profile.tabCount}개` : "-")}</td>
                <td>${escapeHtml(`${applicantCount}명`)}</td>
                <td>${escapeHtml(profile?.updatedAt || "-")}</td>
                <td><span class="table-chip ${getBuilderStatusTone(status)}">${escapeHtml(status)}</span></td>
                <td>
                  <button
                    type="button"
                    class="mini-btn primary table-action-btn"
                    data-open-builder-track="${escapeHtml(assignment.track)}"
                  >
                    설정하기
                  </button>
                </td>
              </tr>
            `;
          })
          .join("")
      : '<tr><td colspan="8" class="table-empty-cell">연결된 전형이 없습니다.</td></tr>';

    builderTrackMappingGrid.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>순번</th>
            <th>전형</th>
            <th>탭 수</th>
            <th>적용 대상자</th>
            <th>최종 수정일</th>
            <th>상태</th>
            <th>설정</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;

    renderTablePagination(builderTrackMappingGrid, true);
  }

  function renderBuilderEditorPanel() {
    if (!builderEditorShell || !builderEditorTitle || !builderEditorDescription) {
      return;
    }

    const assignment = getBuilderTrackAssignment(activeBuilderTrack);
    const profile = assignment ? getBuilderProfile(assignment.profileId) : null;
    if (!assignment || !profile) {
      builderEditorShell.classList.add("hidden");
      return;
    }

    builderEditorTitle.textContent = `${assignment.track} 평가화면 설정`;
    builderEditorDescription.textContent = `${profile.name} 설정안을 기준으로 선택한 전형의 평가화면을 편집합니다.`;
  }

  function renderBuilderSettingsView() {
    renderBuilderTrackMappingGrid();
    const isEditing = Boolean(activeBuilderTrack && getBuilderTrackAssignment(activeBuilderTrack));

    if (builderMappingPanel) {
      builderMappingPanel.classList.toggle("hidden", isEditing);
    }
    if (builderEditorShell) {
      builderEditorShell.classList.toggle("hidden", !isEditing);
    }

    if (!isEditing) {
      return;
    }

    renderBuilderEditorPanel();
    ensureBuilderLoaded("setting-builder");
  }

  function openBuilderEditor(track) {
    if (!getBuilderTrackAssignment(track)) {
      return;
    }
    activeBuilderTrack = track;
    renderBuilderSettingsView();
  }

  function closeBuilderEditor() {
    activeBuilderTrack = "";
    renderBuilderSettingsView();
  }

  function captureNoticeEditorSelection() {
    if (!noticeEditor) {
      return;
    }
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      return;
    }
    const range = selection.getRangeAt(0);
    if (!noticeEditor.contains(range.commonAncestorContainer)) {
      return;
    }
    noticeEditorSelection = range.cloneRange();
  }

  function restoreNoticeEditorSelection() {
    if (!noticeEditorSelection) {
      return;
    }
    const selection = window.getSelection();
    if (!selection) {
      return;
    }
    selection.removeAllRanges();
    selection.addRange(noticeEditorSelection);
  }

  function applyNoticeEditorCommand(command, value = "") {
    if (!noticeEditor) {
      return;
    }
    noticeEditor.focus();
    restoreNoticeEditorSelection();
    document.execCommand("styleWithCSS", false, true);
    document.execCommand(command, false, value);
    captureNoticeEditorSelection();
    syncNoticePreview();
  }

  function saveNoticeEditorContent() {
    if (!noticeEditor) {
      return;
    }
    window.localStorage.setItem(NOTICE_EDITOR_STORAGE_KEY, noticeEditor.innerHTML.trim());
    syncNoticePreview();
  }

  function restoreNoticeEditorContent() {
    if (!noticeEditor) {
      return;
    }
    const savedContent = window.localStorage.getItem(NOTICE_EDITOR_STORAGE_KEY);
    if (!savedContent) {
      syncNoticePreview();
      return;
    }
    noticeEditor.innerHTML = savedContent;
    captureNoticeEditorSelection();
    syncNoticePreview();
  }

  function handleNoticeEditorAction(action) {
    if (action === "link") {
      if (!noticeEditor) {
        return;
      }
      const url = window.prompt("링크 주소를 입력하세요.", "https://");
      if (!url) {
        return;
      }
      applyNoticeEditorCommand("createLink", url);
      return;
    }
    if (action === "save") {
      saveNoticeEditorContent();
      return;
    }
  }

  function formatIsoDateFromUtc(date) {
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function decodeZipEntryName(rawBytes, useUtf8) {
    const utf8Decoder = new TextDecoder("utf-8", { fatal: false });
    const fallbackDecoder = new TextDecoder("euc-kr", { fatal: false });
    const primaryDecoded = (useUtf8 ? utf8Decoder : fallbackDecoder).decode(rawBytes);
    if (!primaryDecoded.includes("�")) {
      return primaryDecoded;
    }
    return (useUtf8 ? fallbackDecoder : utf8Decoder).decode(rawBytes);
  }

  async function getZipEntryNames(file) {
    const arrayBuffer = await file.arrayBuffer();
    const view = new DataView(arrayBuffer);
    const bytes = new Uint8Array(arrayBuffer);
    const eocdSignature = 0x06054b50;
    const centralDirectorySignature = 0x02014b50;
    const minEocdLength = 22;
    const searchStart = Math.max(0, bytes.length - 65557);
    let eocdOffset = -1;

    for (let offset = bytes.length - minEocdLength; offset >= searchStart; offset -= 1) {
      if (view.getUint32(offset, true) === eocdSignature) {
        eocdOffset = offset;
        break;
      }
    }

    if (eocdOffset < 0) {
      throw new Error("ZIP 형식이 아니거나 중앙 디렉터리를 찾을 수 없습니다.");
    }

    const totalEntries = view.getUint16(eocdOffset + 10, true);
    const centralDirectoryOffset = view.getUint32(eocdOffset + 16, true);
    const entryNames = [];
    let cursor = centralDirectoryOffset;

    for (let index = 0; index < totalEntries; index += 1) {
      if (view.getUint32(cursor, true) !== centralDirectorySignature) {
        throw new Error("ZIP 중앙 디렉터리 정보를 읽는 중 형식 오류가 발생했습니다.");
      }

      const generalPurposeBitFlag = view.getUint16(cursor + 8, true);
      const fileNameLength = view.getUint16(cursor + 28, true);
      const extraFieldLength = view.getUint16(cursor + 30, true);
      const fileCommentLength = view.getUint16(cursor + 32, true);
      const fileNameStart = cursor + 46;
      const fileNameEnd = fileNameStart + fileNameLength;
      const rawName = bytes.slice(fileNameStart, fileNameEnd);
      const decodedName = decodeZipEntryName(rawName, Boolean(generalPurposeBitFlag & 0x0800));

      entryNames.push(decodedName);
      cursor = fileNameEnd + extraFieldLength + fileCommentLength;
    }

    return entryNames.filter((entryName) => entryName && !entryName.endsWith("/"));
  }

  function getApplicantByNumber(applicantNumber) {
    return applicantRegistry.find((applicant) => applicant.applicantNumber === applicantNumber) || null;
  }

  function getSubmissionApplicantByNumber(applicantNumber) {
    return submissionApplicants.find((applicant) => applicant.applicantNumber === applicantNumber) || null;
  }

  function getImmigrationDetailByApplicantNumber(applicantNumber) {
    return (
      Object.values(immigrationDetailData).find((detail) => detail.applicantNumber === applicantNumber) || null
    );
  }

  function getMaxAdditionalSubmissionIndex(applicantNumber) {
    return (submissionAdditionalDocuments[applicantNumber] || []).reduce((maxIndex, fileName) => {
      const match = String(fileName).match(/_추가서류(\d+)\.pdf$/i);
      if (!match) {
        return maxIndex;
      }
      return Math.max(maxIndex, Number(match[1]) || 0);
    }, 0);
  }

  function renderAdditionalSubmissionUploadResults() {
    if (!additionalSubmissionUploadResults || !additionalSubmissionUploadSummary) {
      return;
    }

    if (!additionalSubmissionUploadHistory.length) {
      additionalSubmissionUploadSummary.textContent = "ZIP 업로드 후 변경된 파일명을 여기서 확인합니다.";
      additionalSubmissionUploadResults.innerHTML =
        '<div class="upload-result-empty">아직 처리된 추가서류 업로드가 없습니다.</div>';
      return;
    }

    const successCount = additionalSubmissionUploadHistory.filter((item) => item.status === "saved").length;
    const skippedCount = additionalSubmissionUploadHistory.length - successCount;
    additionalSubmissionUploadSummary.textContent = `${
      additionalSubmissionUploadSourceName || "최근 업로드"
    } 기준 저장 ${successCount}건${skippedCount ? `, 제외 ${skippedCount}건` : ""}`;
    additionalSubmissionUploadResults.innerHTML = additionalSubmissionUploadHistory
      .map((item) => {
        if (item.status === "saved") {
          return `
            <article class="upload-result-item good">
              <div class="upload-result-meta">
                <div>
                  <strong>${escapeHtml(item.applicantNumber)} / ${escapeHtml(item.applicantName)}</strong>
                  <span>${escapeHtml(item.originalName)}</span>
                </div>
                <span class="upload-result-status good">저장 완료</span>
              </div>
              <div class="upload-result-detail">
                <span>저장 파일명: ${escapeHtml(item.savedName)}</span>
                <span>기존 추가서류 ${item.previousCount}건 기준으로 번호를 이어서 등록했습니다.</span>
              </div>
            </article>
          `;
        }

        return `
          <article class="upload-result-item warn">
            <div class="upload-result-meta">
              <div>
                <strong>${escapeHtml(item.originalName)}</strong>
                <span>${escapeHtml(item.reason)}</span>
              </div>
              <span class="upload-result-status warn">제외</span>
            </div>
            <div class="upload-result-detail">
              <span>${escapeHtml(item.detail)}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function createDocumentSeedStatus(applicantNumber, index) {
    return Object.fromEntries(
      submissionDocumentTypes.map((type, typeIndex) => {
        const seed = Number(applicantNumber.slice(-2)) + index + type.length + typeIndex;
        return [type, seed % 3 === 0 ? "N" : "Y"];
      })
    );
  }

  function createGeneratedImmigrationRecords(seed, count) {
    return Array.from({ length: count }, (_, index) => {
      const departure = new Date(
        Date.UTC(2024 + ((seed + index) % 2), (seed * 2 + index * 3) % 12, ((seed + index * 4) % 18) + 1)
      );
      const stayDays = 24 + ((seed + index * 7) % 36);
      const arrival = new Date(departure.getTime() + stayDays * 24 * 60 * 60 * 1000);
      return {
        departure: formatIsoDateFromUtc(departure),
        arrival: formatIsoDateFromUtc(arrival)
      };
    });
  }

  function createCompactDateValue(year, month, day) {
    return `${String(year).padStart(4, "0")}${String(month).padStart(2, "0")}${String(day).padStart(2, "0")}`;
  }

  function formatCompactDateValue(value) {
    const digits = String(value || "").replace(/[^0-9]/g, "");
    if (digits.length !== 8) {
      return value ? String(value) : "-";
    }
    return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6, 8)}`;
  }

  function buildApplicantContactProfile(applicant, index) {
    const base = Number(applicant.applicantNumber.slice(-4)) || 1000 + index;
    const createPhone = (offset) =>
      `010-${String(1000 + ((base + offset * 37) % 9000)).padStart(4, "0")}-${String(
        1000 + ((base * (offset + 3)) % 9000)
      ).padStart(4, "0")}`;

    return {
      contact1: createPhone(1),
      contact2: createPhone(2),
      contact3: createPhone(3),
      contact4: `02-${String(1000 + ((base + 211) % 9000)).padStart(4, "0")}-${String(
        1000 + ((base + 733) % 9000)
      ).padStart(4, "0")}`,
      contact5: `${applicant.applicantNumber.toLowerCase()}@upass.sample`
    };
  }

  function buildApplicantSchoolHistory(applicant, index) {
    const countries = schoolCountryByCategory[applicant.category] || ["대한민국", "미국", "중국"];
    const schoolCount = applicant.category === "국외파견근무자" ? 5 : applicant.category === "초·중·고 전 교육과정 국외이수자" ? 3 : 4;
    const startGradeOffsets = [1, 4, 7, 10, 11];
    const gradeSpan = [3, 3, 3, 2, 1];
    const schoolBaseName = applicant.division.replace(/\[[^\]]+\]/g, "").trim();

    return Array.from({ length: schoolCount }, (_, schoolIndex) => {
      const startYear = 2013 + schoolIndex * 3 + (index % 2);
      const startMonth = schoolIndex % 2 === 0 ? 3 : 9;
      const endYear = startYear + gradeSpan[schoolIndex];
      const endMonth = startMonth === 3 ? 2 : 8;
      const startGrade = startGradeOffsets[schoolIndex];
      const endGrade = Math.min(12, startGrade + gradeSpan[schoolIndex]);
      const country = countries[schoolIndex % countries.length];
      const schoolSuffix = applicantSchoolNameSeeds[(index + schoolIndex) % applicantSchoolNameSeeds.length];

      return {
        country,
        schoolName: `${country} ${schoolBaseName} ${schoolSuffix}`,
        schoolSystem: schoolIndex === 0 && applicant.category === "초·중·고 전 교육과정 국외이수자" ? "13년제" : "12년제",
        termStartDate: createCompactDateValue(startYear, startMonth, startMonth === 3 ? 2 : 21),
        enrollmentStart: createCompactDateValue(startYear, startMonth, startMonth === 3 ? 2 : 21),
        enrollmentEnd: createCompactDateValue(endYear, endMonth, endMonth === 2 ? 15 : 20),
        termRangeStart: `${startGrade}학년 ${startMonth === 3 ? 1 : 2}학기`,
        termRangeEnd: `${endGrade}학년 ${endMonth === 2 ? 2 : 1}학기`
      };
    });
  }

  function buildApplicantGuardianHistory(applicant, index) {
    const countries = schoolCountryByCategory[applicant.category] || ["대한민국"];
    const guardianCount = applicant.target === "본인" ? 2 : 1;
    const lastName = applicant.name.slice(0, 1) || "김";

    return Array.from({ length: guardianCount }, (_, guardianIndex) => {
      const workStartYear = 2018 + ((index + guardianIndex) % 4);
      const workEndYear = workStartYear + 5;
      const relation =
        guardianIndex === 0
          ? applicant.target === "배우자"
            ? "배우자"
            : "부"
          : "모";
      const employmentType =
        applicant.category === "국외파견근무자"
          ? "국외파견근무자"
          : applicant.category === "자영업자"
            ? "자영업자"
            : applicant.category === "현지법인근무자"
              ? "현지법인근무자"
              : applicant.category === "국외 선교자"
                ? "국외 선교자"
                : "보호자 근무";

      return {
        guardianType: relation,
        guardianName: `${lastName}${applicantGuardianNameSeeds[(index + guardianIndex) % applicantGuardianNameSeeds.length]}`,
        workCountry: countries[(guardianIndex + 1) % countries.length] || countries[0],
        workplace: `${countries[(guardianIndex + 1) % countries.length] || countries[0]} ${
          applicantWorkplaceSeeds[(index + guardianIndex) % applicantWorkplaceSeeds.length]
        }`,
        employmentType,
        workStart: createCompactDateValue(workStartYear, 1 + ((index + guardianIndex) % 6), 1),
        workEnd: createCompactDateValue(workEndYear, 12 - ((index + guardianIndex) % 5), 28)
      };
    });
  }

  function buildApplicantUploadProfile(applicant, index) {
    const divisionMeta =
      applicantDivisionMeta[applicant.division] || {
        collegeCode: "ZZ0",
        collegeName: "통합모집",
        divisionCode: `DIV${String(index + 1).padStart(3, "0")}`,
        divisionName: applicant.division
      };

    return {
      recruitmentGroupName: applicant.track.includes("북한이탈주민") ? "특별전형" : "재외국민",
      admissionTypeCode: applicantTrackCodeMap[applicant.track] || "42",
      admissionTypeName: applicant.track,
      collegeCode: divisionMeta.collegeCode,
      collegeName: divisionMeta.collegeName,
      divisionCode: divisionMeta.divisionCode,
      divisionName: divisionMeta.divisionName,
      majorName: applicant.major,
      applicantTypeCode: applicantCategoryCodeMap[applicant.category] || "14",
      applicantTypeName: applicant.category,
      contacts: buildApplicantContactProfile(applicant, index),
      schools: buildApplicantSchoolHistory(applicant, index),
      guardians: buildApplicantGuardianHistory(applicant, index)
    };
  }

  function buildApplicantRegistry() {
    const seedDocumentsByNumber = Object.fromEntries(
      submissionApplicants.map((item) => [item.applicantNumber, { ...item.documents }])
    );
    const registry = Object.entries(immigrationDetailData).map(([detailKey, detail], index) => {
      const applicant = {
        detailKey,
        track: detail.track,
        category: detail.category,
        division: detail.division,
        major: detail.major,
        applicantNumber: detail.applicantNumber,
        name: detail.name,
        target: detail.target,
        immigrationCount: detail.records.length,
        records: detail.records,
        documents: seedDocumentsByNumber[detail.applicantNumber] || createDocumentSeedStatus(detail.applicantNumber, index)
      };
      return {
        ...applicant,
        uploadProfile: buildApplicantUploadProfile(applicant, index)
      };
    });
    const namePrefixes = ["김", "이", "박", "최", "정", "강", "조", "윤", "장", "임"];
    const nameSuffixes = ["서연", "민준", "하윤", "지후", "시우", "채원", "도윤", "예린", "주원", "수아"];
    const trackOptions = ["재외국민 특별전형", "전교육과정 특별전형", "북한이탈주민 특별전형"];
    const categoryOptions = [
      "초·중·고 전 교육과정 국외이수자",
      "국외파견근무자",
      "자영업자",
      "현지법인근무자",
      "국외 선교자",
      "귀순북한동포"
    ];
    const divisionOptions = [
      { division: "경영학과", major: "경영", target: "본인" },
      { division: "컴퓨터공학과", major: "소프트웨어", target: "보호자" },
      { division: "국제학부", major: "국제학", target: "본인" },
      { division: "ELLT학과", major: "영어통번역", target: "배우자" },
      { division: "정치외교학과", major: "정치외교", target: "보호자" },
      { division: "경제학부", major: "경제학", target: "본인" },
      { division: "미디어커뮤니케이션학부", major: "미디어", target: "배우자" },
      { division: "수학과", major: "수학", target: "본인" },
      { division: "화학과", major: "화학", target: "보호자" },
      { division: "교육학과", major: "교육행정", target: "본인" }
    ];
    let generatedIndex = 0;

    for (const prefix of namePrefixes) {
      for (const suffix of nameSuffixes) {
        if (registry.length >= 100) {
          break;
        }
        const divisionOption = divisionOptions[generatedIndex % divisionOptions.length];
        const applicantNumber = String(24001440 + generatedIndex);
        const detailKey = `immigration-${registry.length + 1}`;
        const track = trackOptions[generatedIndex % trackOptions.length];
        const category = categoryOptions[generatedIndex % categoryOptions.length];
        const records = createGeneratedImmigrationRecords(generatedIndex + 7, 1 + (generatedIndex % 4));

        immigrationDetailData[detailKey] = {
          applicantNumber,
          name: `${prefix}${suffix}`,
          track,
          category,
          division: divisionOption.division,
          major: divisionOption.major,
          target: divisionOption.target,
          records
        };

        const generatedApplicant = {
          detailKey,
          track,
          category,
          division: divisionOption.division,
          major: divisionOption.major,
          applicantNumber,
          name: `${prefix}${suffix}`,
          target: divisionOption.target,
          immigrationCount: records.length,
          records,
          documents: createDocumentSeedStatus(applicantNumber, generatedIndex + 10)
        };
        registry.push({
          ...generatedApplicant,
          uploadProfile: buildApplicantUploadProfile(generatedApplicant, registry.length)
        });
        generatedIndex += 1;
      }
      if (registry.length >= 100) {
        break;
      }
    }

    submissionApplicants.length = 0;
    registry.forEach((item) => {
      submissionApplicants.push({
        track: item.track,
        category: item.category,
        division: item.division,
        applicantNumber: item.applicantNumber,
        name: item.name,
        documents: { ...item.documents }
      });
    });

    return registry;
  }

  function parseIsoDate(value) {
    const [year, month, day] = String(value)
      .split("-")
      .map((part) => Number(part));
    if (!year || !month || !day) {
      return NaN;
    }
    return Date.UTC(year, month - 1, day);
  }

  function calculateStayDays(departure, arrival) {
    const departureTime = parseIsoDate(departure);
    const arrivalTime = parseIsoDate(arrival);
    if (!Number.isFinite(departureTime) || !Number.isFinite(arrivalTime) || arrivalTime < departureTime) {
      return "-";
    }
    const dayDiff = (arrivalTime - departureTime) / (1000 * 60 * 60 * 24);
    return `${dayDiff}일`;
  }

  function closeUploadHelpTooltip(button, tooltip) {
    if (!button || !tooltip) {
      return;
    }
    tooltip.classList.add("hidden");
    button.setAttribute("aria-expanded", "false");
  }

  function toggleUploadHelpTooltip(button, tooltip) {
    if (!button || !tooltip) {
      return;
    }
    const willOpen = tooltip.classList.contains("hidden");
    tooltip.classList.toggle("hidden", !willOpen);
    button.setAttribute("aria-expanded", willOpen ? "true" : "false");
  }

  function closeApplicantHelpTooltip() {
    closeUploadHelpTooltip(applicantUploadHelpButton, applicantUploadHelpTooltip);
  }

  function toggleApplicantHelpTooltip() {
    toggleUploadHelpTooltip(applicantUploadHelpButton, applicantUploadHelpTooltip);
  }

  function closeReviewerHelpTooltip() {
    closeUploadHelpTooltip(reviewerUploadHelpButton, reviewerUploadHelpTooltip);
  }

  function toggleReviewerHelpTooltip() {
    toggleUploadHelpTooltip(reviewerUploadHelpButton, reviewerUploadHelpTooltip);
  }

  function resetApplicantUploadModal() {
    if (!applicantUploadInput || !applicantUploadFileName || !applicantUploadSubmit) {
      return;
    }
    applicantUploadInput.value = "";
    applicantUploadFileName.textContent = "선택된 파일이 없습니다.";
    applicantUploadSubmit.disabled = true;
    closeApplicantHelpTooltip();
  }

  function openApplicantUploadModal() {
    if (!applicantUploadModal) {
      return;
    }
    applicantUploadModal.classList.remove("hidden");
    applicantUploadModal.setAttribute("aria-hidden", "false");
    syncModalState();
  }

  function closeApplicantUploadModal() {
    if (!applicantUploadModal) {
      return;
    }
    applicantUploadModal.classList.add("hidden");
    applicantUploadModal.setAttribute("aria-hidden", "true");
    resetApplicantUploadModal();
    syncModalState();
  }

  function resetReviewerUploadModal() {
    if (!reviewerUploadInput || !reviewerUploadFileName || !reviewerUploadSubmit) {
      return;
    }
    reviewerUploadInput.value = "";
    reviewerUploadFileName.textContent = "선택된 파일이 없습니다.";
    reviewerUploadSubmit.disabled = true;
    closeReviewerHelpTooltip();
  }

  function openReviewerUploadModal() {
    if (!reviewerUploadModal) {
      return;
    }
    reviewerUploadModal.classList.remove("hidden");
    reviewerUploadModal.setAttribute("aria-hidden", "false");
    syncModalState();
  }

  function closeReviewerUploadModal() {
    if (!reviewerUploadModal) {
      return;
    }
    reviewerUploadModal.classList.add("hidden");
    reviewerUploadModal.setAttribute("aria-hidden", "true");
    resetReviewerUploadModal();
    syncModalState();
  }

  function syncSubmissionDocuments() {
    const seen = new Set();
    submissionDocumentTypes = submissionDocumentTypes.filter((type) => {
      const normalized = String(type || "").trim();
      if (!normalized || seen.has(normalized)) {
        return false;
      }
      seen.add(normalized);
      return true;
    });

    submissionApplicants.forEach((applicant) => {
      submissionDocumentTypes.forEach((type) => {
        if (!applicant.documents[type]) {
          applicant.documents[type] = "N";
        }
      });
      Object.keys(applicant.documents).forEach((type) => {
        if (!seen.has(type)) {
          delete applicant.documents[type];
        }
      });
    });
  }

  function renderSubmissionDocumentGrid() {
    if (!submissionDocumentGrid) {
      return;
    }
    syncSubmissionDocuments();

    const colgroupMarkup = `
      <colgroup>
        <col style="width: 168px" />
        <col style="width: 212px" />
        <col style="width: 148px" />
        <col style="width: 126px" />
        <col style="width: 96px" />
        ${submissionDocumentTypes.map(() => '<col class="submission-doc-col" />').join("")}
      </colgroup>
    `;
    const headers = [
      "전형",
      "지원자구분",
      "모집단위",
      "수험번호",
      "성명",
      ...submissionDocumentTypes
    ]
      .map((label, index) => {
        if (index < 5) {
          return `<th>${escapeHtml(label)}</th>`;
        }
        return `
          <th class="submission-doc-head" title="${escapeHtml(label)}">
            <span class="submission-doc-head-text">${escapeHtml(label)}</span>
          </th>
        `;
      })
      .join("");

    const rows = submissionApplicants
      .map((applicant) => {
        const documentCells = submissionDocumentTypes
          .map((type) => {
            const status = applicant.documents[type] || "N";
            const tone = status === "Y" ? "good" : "warn";
            return `<td><span class="table-chip ${tone}">${escapeHtml(status)}</span></td>`;
          })
          .join("");

        return `
          <tr>
            <td>${escapeHtml(applicant.track)}</td>
            <td>${escapeHtml(applicant.category)}</td>
            <td>${escapeHtml(applicant.division)}</td>
            <td>${escapeHtml(applicant.applicantNumber)}</td>
            <td>${escapeHtml(applicant.name)}</td>
            ${documentCells}
          </tr>
        `;
      })
      .join("");

      submissionDocumentGrid.innerHTML = `
        <table>
          ${colgroupMarkup}
          <thead>
            <tr>${headers}</tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;

      renderTablePagination(submissionDocumentGrid, true);
    }

  function renderApplicantManageGrid() {
    if (!applicantManageGrid) {
      return;
    }
      const rows = applicantRegistry
        .map(
          (applicant, index) => `
            <tr>
              <td>${index + 1}</td>
              <td>${escapeHtml(applicant.track)}</td>
              <td>${escapeHtml(applicant.category)}</td>
              <td>${escapeHtml(applicant.division)}</td>
              <td>${escapeHtml(applicant.major)}</td>
              <td>${escapeHtml(applicant.applicantNumber)}</td>
              <td>${escapeHtml(applicant.name)}</td>
              <td>
                <button
                  type="button"
                  class="mini-btn table-action-btn"
                  data-open-applicant-detail="${escapeHtml(applicant.applicantNumber)}"
                >
                  상세
                </button>
              </td>
            </tr>
          `
        )
        .join("");

    applicantManageGrid.innerHTML = `
      <table>
          <thead>
            <tr>
              <th>순번</th>
              <th>전형</th>
              <th>지원자구분</th>
              <th>모집단위</th>
              <th>전공</th>
              <th>수험번호</th>
              <th>성명</th>
              <th>상세</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
    `;

    renderTablePagination(applicantManageGrid, true);
  }

  function renderApplicantImmigrationGrid() {
    if (!applicantImmigrationGrid) {
      return;
    }
      const rows = applicantRegistry
        .map(
          (applicant, index) => `
            <tr>
              <td>${index + 1}</td>
              <td>${escapeHtml(applicant.track)}</td>
              <td>${escapeHtml(applicant.category)}</td>
              <td>${escapeHtml(applicant.division)}</td>
              <td>${escapeHtml(applicant.major)}</td>
              <td>${escapeHtml(applicant.applicantNumber)}</td>
              <td>${escapeHtml(applicant.name)}</td>
              <td>${escapeHtml(applicant.target)}</td>
              <td>${escapeHtml(`${applicant.immigrationCount}건`)}</td>
              <td>
                <button
                type="button"
                class="mini-btn table-action-btn"
                data-open-immigration-detail="${escapeHtml(applicant.detailKey)}"
              >
                상세
              </button>
            </td>
          </tr>
        `
      )
      .join("");

    applicantImmigrationGrid.innerHTML = `
      <table>
          <thead>
            <tr>
              <th>순번</th>
              <th>전형</th>
              <th>지원자구분</th>
              <th>모집단위</th>
              <th>전공</th>
              <th>수험번호</th>
              <th>성명</th>
              <th>대상구분</th>
              <th>출입국 데이터</th>
              <th>상세</th>
            </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;

    renderTablePagination(applicantImmigrationGrid, true);
  }

  function renderReviewerAccountGrid() {
    if (!reviewerAccountGrid) {
      return;
    }
    const rows = reviewerAccounts.length
      ? reviewerAccounts
          .map((reviewer) => {
            const accountStateLabel = reviewer.accountLocked ? "잠김" : "정상";
            const accountStateClass = reviewer.accountLocked ? "warn" : "";
            return `
              <tr>
                <td>${escapeHtml(reviewer.reviewerId)}</td>
                <td>${escapeHtml(reviewer.name)}</td>
                <td>${escapeHtml(reviewer.affiliation)}</td>
                <td>${escapeHtml(reviewer.registeredAt)}</td>
                <td><span class="table-chip ${accountStateClass}">${escapeHtml(accountStateLabel)}</span></td>
                <td>
                  <button
                    type="button"
                    class="table-switch ${reviewer.accessApproved ? "active" : ""}"
                    data-toggle-reviewer-access="${escapeHtml(reviewer.reviewerId)}"
                    aria-pressed="${reviewer.accessApproved ? "true" : "false"}"
                    aria-label="${escapeHtml(reviewer.name)} 접속승인 토글"
                  >
                    <span class="table-switch-thumb"></span>
                  </button>
                </td>
                <td><button type="button" class="mini-btn table-action-btn">접속이력</button></td>
                <td><button type="button" class="mini-btn table-action-btn">수정</button></td>
                <td><button type="button" class="mini-btn table-action-btn">비밀번호 초기화</button></td>
                <td><button type="button" class="mini-btn table-action-btn">삭제</button></td>
              </tr>
            `;
          })
          .join("")
      : `
        <tr>
          <td colspan="10" class="table-empty-cell">조건에 맞는 평가위원이 없습니다.</td>
        </tr>
      `;

    reviewerAccountGrid.innerHTML = `
      <table>
        <colgroup>
          <col style="width: 120px" />
          <col style="width: 120px" />
          <col style="width: 180px" />
          <col style="width: 180px" />
          <col style="width: 110px" />
          <col style="width: 110px" />
          <col style="width: 84px" />
          <col style="width: 72px" />
          <col style="width: 132px" />
          <col style="width: 72px" />
        </colgroup>
        <thead>
          <tr>
            <th>ID</th>
            <th>성명</th>
            <th>소속</th>
            <th>등록일시</th>
            <th>계정 잠김</th>
            <th>접속승인</th>
            <th>접속이력</th>
            <th>수정</th>
            <th>비밀번호 초기화</th>
            <th>삭제</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;

    renderTablePagination(reviewerAccountGrid, true);
  }

  function cloneAssignmentReviewMeta(reviewMeta) {
    return {
      resultMismatch: Boolean(reviewMeta?.resultMismatch),
      needsRecheck: Boolean(reviewMeta?.needsRecheck),
      reviewerResults: Array.isArray(reviewMeta?.reviewerResults)
        ? reviewMeta.reviewerResults.map((item) => ({ ...item }))
        : [],
      issueLabels: Array.isArray(reviewMeta?.issueLabels) ? [...reviewMeta.issueLabels] : []
    };
  }

  function normalizeAssignmentEvaluatorCount(value) {
    return Math.max(minAssignmentEvaluatorCount, Math.min(maxAssignmentEvaluatorCount, Number(value) || 0));
  }

  function getAssignmentRowEvaluators(row, minimumCount = assignmentEvaluatorCount) {
    const normalizedCount = normalizeAssignmentEvaluatorCount(minimumCount);
    const legacyValues = [row?.evaluator1 || "", row?.evaluator2 || "", row?.evaluator3 || ""];
    const sourceValues =
      Array.isArray(row?.evaluators) && row.evaluators.length
        ? row.evaluators.map((value) => String(value || ""))
        : legacyValues;
    const targetLength = Math.max(normalizedCount, sourceValues.length, 3);
    return Array.from({ length: targetLength }, (_, index) => sourceValues[index] || legacyValues[index] || "");
  }

  function applyAssignmentRowEvaluators(row, values, minimumCount = assignmentEvaluatorCount) {
    const normalizedCount = normalizeAssignmentEvaluatorCount(minimumCount);
    const sourceValues = Array.isArray(values) ? values.map((value) => String(value || "").trim()) : [];
    const targetLength = Math.max(normalizedCount, sourceValues.length, 3);
    const evaluators = Array.from({ length: targetLength }, (_, index) => sourceValues[index] || "");
    return {
      ...row,
      evaluators,
      evaluator1: evaluators[0] || "",
      evaluator2: evaluators[1] || "",
      evaluator3: evaluators[2] || ""
    };
  }

  function getAssignmentSeedEvaluatorIds(reviewIndex, evaluatorCount = assignmentEvaluatorCount) {
    const reviewerPool = reviewerAccounts.length
      ? reviewerAccounts.map((reviewer) => reviewer.reviewerId)
      : ["평가1", "평가2", "평가3"];

    return Array.from({ length: normalizeAssignmentEvaluatorCount(evaluatorCount) }, (_, index) => {
      if (index === 0) {
        return reviewerPool[reviewIndex % reviewerPool.length];
      }
      if (index === 1) {
        return reviewerPool[(reviewIndex + 1) % reviewerPool.length];
      }
      return "";
    });
  }

  function buildAssignmentReviewMeta(reviewIndex) {
    const reviewerPool = reviewerAccounts.length
      ? reviewerAccounts.map((reviewer) => reviewer.reviewerId)
      : ["평가1", "평가2", "평가3"];
    const mismatchIndexes = new Set([1, 6, 11, 16, 21, 26, 31, 36, 41, 46, 51, 56]);
    const recheckIndexes = new Set([3, 9, 15, 27, 39, 63, 75, 87]);
    const reviewer1Id = reviewerPool[reviewIndex % reviewerPool.length];
    const reviewer2Id = reviewerPool[(reviewIndex + 2) % reviewerPool.length];
    let reviewer1Result = "적합";
    let reviewer2Result = "적합";

    if (mismatchIndexes.has(reviewIndex)) {
      reviewer1Result = "적합";
      reviewer2Result = "부적합";
    }
    if (recheckIndexes.has(reviewIndex)) {
      reviewer1Result = reviewIndex % 2 === 0 ? "적합" : "부적합";
      reviewer2Result = reviewer1Result;
    }

    const resultMismatch = reviewer1Result !== reviewer2Result;
    const needsRecheck = recheckIndexes.has(reviewIndex);
    const issueLabels = [];

    if (resultMismatch) {
      issueLabels.push("불일치");
    }
    if (needsRecheck) {
      issueLabels.push("재검토");
    }

    return {
      resultMismatch,
      needsRecheck,
      reviewerResults: [
        { reviewerId: reviewer1Id, result: reviewer1Result },
        { reviewerId: reviewer2Id, result: reviewer2Result }
      ],
      issueLabels
    };
  }

  function createAssignmentStageRow(source, reviewIndex = 0) {
    const seededEvaluators = getAssignmentSeedEvaluatorIds(reviewIndex);
    return applyAssignmentRowEvaluators(
      {
        applicantNumber: source.applicantNumber,
        track: source.track,
        category: source.category,
        division: source.division,
        name: source.name,
        reviewMeta: cloneAssignmentReviewMeta(source.reviewMeta || buildAssignmentReviewMeta(reviewIndex))
      },
      Array.isArray(source.evaluators) && source.evaluators.length
        ? source.evaluators
        : [source.evaluator1 || seededEvaluators[0], source.evaluator2 || seededEvaluators[1], source.evaluator3 || seededEvaluators[2]]
    );
  }

  function createAssignmentImportRow(source) {
    return applyAssignmentRowEvaluators(
      {
        applicantNumber: source.applicantNumber,
        track: source.track,
        category: source.category,
        division: source.division,
        name: source.name,
        reviewMeta: cloneAssignmentReviewMeta(source.reviewMeta || buildAssignmentReviewMeta(0))
      },
      Array.isArray(source.evaluators) && source.evaluators.length
        ? source.evaluators
        : [source.evaluator1 || "", source.evaluator2 || "", source.evaluator3 || ""]
    );
  }

  function cloneAssignmentRows(rows) {
    return rows.map((row) =>
      applyAssignmentRowEvaluators(
        {
          ...row,
          reviewMeta: cloneAssignmentReviewMeta(row.reviewMeta)
        },
        getAssignmentRowEvaluators(row)
      )
    );
  }

  function createInitialAssignmentLoadState() {
    return {
      sourceStage: 0,
      targetStage: 0,
      search: "",
      filters: {
        resultMismatch: false,
        needsRecheck: false
      },
      selectedApplicantNumbers: new Set()
    };
  }

  function getAssignmentStageRows(stageNumber) {
    return assignmentStageAllocations[stageNumber - 1] || [];
  }

  function normalizeAssignmentLoadSearch(value) {
    return String(value || "").trim().toLowerCase();
  }

  function getAssignmentStageReviewMeta(row, stageNumber) {
    if (row.reviewMeta) {
      return row.reviewMeta;
    }
    return buildAssignmentReviewMeta((Number(row.applicantNumber.slice(-3)) || stageNumber) % 100);
  }

  function getAssignmentLoadAnnotatedRows() {
    if (assignmentLoadState.sourceStage <= 0) {
      return [];
    }

    return getAssignmentStageRows(assignmentLoadState.sourceStage).map((row) => ({
      ...row,
      reviewMeta: getAssignmentStageReviewMeta(row, assignmentLoadState.sourceStage)
    }));
  }

  function hasAssignmentLoadActiveFilters() {
    return Object.values(assignmentLoadState.filters).some(Boolean);
  }

  function matchesAssignmentLoadCriteria(row) {
    const activeFilters = assignmentLoadState.filters;

    if (!hasAssignmentLoadActiveFilters()) {
      return false;
    }

    return (
      (activeFilters.resultMismatch && row.reviewMeta.resultMismatch) ||
      (activeFilters.needsRecheck && row.reviewMeta.needsRecheck)
    );
  }

  function getAssignmentLoadCriteriaRows(annotatedRows = getAssignmentLoadAnnotatedRows()) {
    return annotatedRows.filter((row) => matchesAssignmentLoadCriteria(row));
  }

  function getAssignmentLoadRowsByFilterKey(filterKey, annotatedRows = getAssignmentLoadAnnotatedRows()) {
    return annotatedRows.filter((row) => {
      if (filterKey === "resultMismatch") {
        return row.reviewMeta.resultMismatch;
      }
      if (filterKey === "needsRecheck") {
        return row.reviewMeta.needsRecheck;
      }
      return false;
    });
  }

  function getAssignmentLoadVisibleRows(annotatedRows = getAssignmentLoadAnnotatedRows()) {
    const searchQuery = normalizeAssignmentLoadSearch(assignmentLoadState.search);

    return annotatedRows.filter((row) => {
      if (!searchQuery) {
        return true;
      }

      return [row.applicantNumber, row.name].some((value) =>
        normalizeAssignmentLoadSearch(value).includes(searchQuery)
      );
    });
  }

  function renderAssignmentStageTabs() {
    if (!assignmentStageTabs) {
      return;
    }
    assignmentStageTabs.innerHTML = assignmentStageLabels
      .map(
        (label, index) => `
          <button
            type="button"
            class="assignment-stage-tab ${activeAssignmentStage === index + 1 ? "active" : ""}"
            data-assignment-stage="${index + 1}"
          >
            ${escapeHtml(label)}
          </button>
        `
      )
      .join("");
  }

  function renderAssignmentEvaluatorSettingsModal() {
    if (
      !assignmentEvaluatorCountValue ||
      !assignmentEvaluatorPreviewList ||
      !assignmentEvaluatorDecrease ||
      !assignmentEvaluatorIncrease
    ) {
      return;
    }

    assignmentEvaluatorCountValue.textContent = `${assignmentEvaluatorDraftCount}명`;
    assignmentEvaluatorDecrease.disabled = assignmentEvaluatorDraftCount <= minAssignmentEvaluatorCount;
    assignmentEvaluatorIncrease.disabled = assignmentEvaluatorDraftCount >= maxAssignmentEvaluatorCount;
    assignmentEvaluatorPreviewList.innerHTML = Array.from({ length: assignmentEvaluatorDraftCount }, (_, index) => {
      return `<span class="assignment-evaluator-preview-pill">평가자${index + 1}</span>`;
    }).join("");
  }

  function openAssignmentEvaluatorSettingsModal() {
    if (!assignmentEvaluatorSettingsModal) {
      return;
    }
    assignmentEvaluatorDraftCount = assignmentEvaluatorCount;
    renderAssignmentEvaluatorSettingsModal();
    assignmentEvaluatorSettingsModal.classList.remove("hidden");
    assignmentEvaluatorSettingsModal.setAttribute("aria-hidden", "false");
    syncModalState();
  }

  function closeAssignmentEvaluatorSettingsModal() {
    if (!assignmentEvaluatorSettingsModal) {
      return;
    }
    assignmentEvaluatorSettingsModal.classList.add("hidden");
    assignmentEvaluatorSettingsModal.setAttribute("aria-hidden", "true");
    syncModalState();
  }

  function saveAssignmentEvaluatorSettings() {
    assignmentEvaluatorCount = normalizeAssignmentEvaluatorCount(assignmentEvaluatorDraftCount);
    assignmentStageAllocations = assignmentStageAllocations.map((rows) =>
      rows.map((row) => applyAssignmentRowEvaluators(row, getAssignmentRowEvaluators(row, assignmentEvaluatorCount), assignmentEvaluatorCount))
    );
    assignmentStageEditingRow = null;
    renderAssignmentStageManagement();
    closeAssignmentEvaluatorSettingsModal();
  }

  function renderAssignmentStageActions() {
    if (!assignmentStageActions) {
      return;
    }
    assignmentStageActions.innerHTML = `
      ${activeAssignmentStage > 1 ? `<button type="button" class="mini-btn subtle" data-load-previous-assignment-stage>${activeAssignmentStage - 1}단계 데이터 불러오기</button>` : ""}
      <button type="button" class="mini-btn subtle" data-open-assignment-evaluator-settings>평가 조 설정</button>
      <button type="button" class="mini-btn primary" data-assignment-upload>평가배정 업로드</button>
      <button type="button" class="mini-btn" data-clear-assignment-stage>일괄 분배 취소</button>
    `;
  }

  function renderAssignmentStageGrid() {
    if (!assignmentStageGrid) {
      return;
    }

    const stageRows = getAssignmentStageRows(activeAssignmentStage);
    const evaluatorCount = assignmentEvaluatorCount;
    const evaluatorColgroup = Array.from(
      { length: evaluatorCount },
      () => '<col style="width: 120px" />'
    ).join("");
    const evaluatorHeaderCells = Array.from(
      { length: evaluatorCount },
      (_, index) => `<th>평가자${index + 1}</th>`
    ).join("");
    const rows = stageRows.length
      ? stageRows
          .map(
            (row) => {
              const isEditing =
                assignmentStageEditingRow?.stageNumber === activeAssignmentStage &&
                assignmentStageEditingRow?.applicantNumber === row.applicantNumber;
              const evaluatorCells = getAssignmentRowEvaluators(row, evaluatorCount)
                .slice(0, evaluatorCount)
                .map((value, index) => {
                  if (!isEditing) {
                    return `<td>${escapeHtml(value)}</td>`;
                  }
                  return `
                    <td>
                      <input
                        type="text"
                        class="assignment-grid-input"
                        data-assignment-edit-index="${index}"
                        value="${escapeHtml(value)}"
                      />
                    </td>
                  `;
                })
                .join("");

              return `
              <tr>
                <td>${escapeHtml(row.track)}</td>
                <td>${escapeHtml(row.category)}</td>
                <td>${escapeHtml(row.division)}</td>
                <td>${escapeHtml(row.applicantNumber)}</td>
                <td>${escapeHtml(row.name)}</td>
                ${evaluatorCells}
                <td class="table-action-col">
                  ${
                    isEditing
                      ? `
                        <div class="assignment-stage-action-stack">
                          <button
                            type="button"
                            class="mini-btn success table-action-btn icon-only"
                            data-save-assignment-row="${escapeHtml(row.applicantNumber)}"
                            aria-label="저장"
                            title="저장"
                          >
                            <span aria-hidden="true">&#10003;</span>
                          </button>
                          <button
                            type="button"
                            class="mini-btn danger table-action-btn icon-only"
                            data-cancel-assignment-edit="${escapeHtml(row.applicantNumber)}"
                            aria-label="취소"
                            title="취소"
                          >
                            <span aria-hidden="true">&#10005;</span>
                          </button>
                        </div>
                      `
                      : `
                        <button type="button" class="mini-btn table-action-btn" data-edit-assignment-row="${escapeHtml(
                          row.applicantNumber
                        )}">
                          분배수정
                        </button>
                      `
                  }
                </td>
                <td class="table-action-col">
                  <button
                    type="button"
                    class="mini-btn table-action-btn"
                    data-clear-assignment-row="${escapeHtml(row.applicantNumber)}"
                    ${isEditing ? "disabled" : ""}
                  >
                    분배취소
                  </button>
                </td>
              </tr>
            `;
            }
          )
          .join("")
      : `
        <tr>
          <td colspan="${evaluatorCount + 7}" class="table-empty-cell">${activeAssignmentStage === 1 ? "표시할 지원자 데이터가 없습니다." : `${activeAssignmentStage - 1}단계 데이터를 불러오면 목록이 구성됩니다.`}</td>
        </tr>
      `;

    assignmentStageGrid.innerHTML = `
      <table>
        <colgroup>
          <col style="width: 168px" />
          <col style="width: 212px" />
          <col style="width: 148px" />
          <col style="width: 126px" />
          <col style="width: 96px" />
          ${evaluatorColgroup}
          <col style="width: 1%" />
          <col style="width: 1%" />
        </colgroup>
        <thead>
          <tr>
            <th>전형</th>
            <th>지원자구분</th>
            <th>모집단위</th>
            <th>수험번호</th>
            <th>성명</th>
            ${evaluatorHeaderCells}
            <th class="table-action-col">분배수정</th>
            <th class="table-action-col">분배취소</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;

    if (!stageRows.length) {
      if (assignmentStageGrid.__paginationControls) {
        assignmentStageGrid.__paginationControls.remove();
        assignmentStageGrid.__paginationControls = null;
      }
      return;
    }

    renderTablePagination(assignmentStageGrid, true);
  }

  function renderAssignmentLoadModal() {
    if (!assignmentLoadModal || !assignmentLoadSummary || !assignmentLoadTable) {
      return;
    }

    const annotatedRows = getAssignmentLoadAnnotatedRows();
    const visibleRows = getAssignmentLoadVisibleRows(annotatedRows);
    const selectedCount = assignmentLoadState.selectedApplicantNumbers.size;
    const resultMismatchCount = annotatedRows.filter((row) => row.reviewMeta.resultMismatch).length;
    const needsRecheckCount = annotatedRows.filter((row) => row.reviewMeta.needsRecheck).length;
    const summaryCards = [
      {
        label: assignmentLoadState.sourceStage ? `${assignmentLoadState.sourceStage}단계 전체 후보` : "이전 단계 후보",
        value: `${annotatedRows.length}명`
      },
      {
        label: "평가 결과 불일치",
        value: `${resultMismatchCount}명`
      },
      {
        label: "재검토 필요",
        value: `${needsRecheckCount}명`
      },
      {
        label: "현재 선택",
        value: `${selectedCount}명`
      }
    ];

    assignmentLoadSummary.innerHTML = summaryCards
      .map(
        (card) => `
          <article class="assignment-load-summary-card">
            <span>${escapeHtml(card.label)}</span>
            <strong>${escapeHtml(card.value)}</strong>
          </article>
        `
      )
      .join("");

    if (assignmentLoadDescription) {
      assignmentLoadDescription.textContent =
        assignmentLoadState.sourceStage && assignmentLoadState.targetStage
          ? `${assignmentLoadState.sourceStage}단계 평가 결과 중 ${assignmentLoadState.targetStage}단계로 불러올 지원자를 선택합니다. 기준으로 추린 뒤 그리드에서 전체 선택하거나, 수험번호 또는 성명으로 개별 선택할 수 있습니다.`
          : "이전 단계 평가 결과를 기준으로 현재 단계에 불러올 지원자를 선택합니다.";
    }

    if (assignmentLoadMismatchCount) {
      assignmentLoadMismatchCount.textContent = `${resultMismatchCount}건`;
    }
    if (assignmentLoadRecheckCount) {
      assignmentLoadRecheckCount.textContent = `${needsRecheckCount}건`;
    }
    if (assignmentLoadSearchInput) {
      assignmentLoadSearchInput.value = assignmentLoadState.search;
      assignmentLoadSearchInput.disabled = !annotatedRows.length;
    }
    if (assignmentLoadListTitle) {
      assignmentLoadListTitle.textContent = assignmentLoadState.sourceStage
        ? `${assignmentLoadState.sourceStage}단계 지원자 목록`
        : "지원자 목록";
    }
    if (assignmentLoadListSummary) {
      assignmentLoadListSummary.textContent = `표시 ${visibleRows.length}명 · 선택 ${selectedCount}명`;
    }
    if (assignmentLoadSubmit) {
      assignmentLoadSubmit.disabled = !selectedCount || !annotatedRows.length;
      assignmentLoadSubmit.textContent = selectedCount
        ? `선택 데이터 불러오기 (${selectedCount}명)`
        : "선택 데이터 불러오기";
    }

    const filterInputs = assignmentLoadModal.querySelectorAll("[data-assignment-load-filter]");
    filterInputs.forEach((input) => {
      const filterKey = input.dataset.assignmentLoadFilter;
      input.checked = Boolean(assignmentLoadState.filters[filterKey]);
      input.disabled = !annotatedRows.length;
    });

    const selectedVisibleCount = visibleRows.filter((row) =>
      assignmentLoadState.selectedApplicantNumbers.has(row.applicantNumber)
    ).length;
    const allVisibleSelected = Boolean(visibleRows.length) && selectedVisibleCount === visibleRows.length;
    const someVisibleSelected = selectedVisibleCount > 0 && !allVisibleSelected;

    const rows = visibleRows.length
      ? visibleRows
          .map((row) => {
            const issueChips = row.reviewMeta.issueLabels.length
              ? row.reviewMeta.issueLabels
                  .map((label) => `<span class="assignment-flag-chip warn">${escapeHtml(label)}</span>`)
                  .join("")
              : "-";
            const [reviewer1, reviewer2] = row.reviewMeta.reviewerResults;
            const reviewer1Markup = reviewer1
              ? `
                <div class="assignment-reviewer-result">
                  <strong>${escapeHtml(reviewer1.reviewerId)}</strong>
                  <span class="assignment-result-chip">${escapeHtml(reviewer1.result)}</span>
                </div>
              `
              : "-";
            const reviewer2Markup = reviewer2
              ? `
                <div class="assignment-reviewer-result">
                  <strong>${escapeHtml(reviewer2.reviewerId)}</strong>
                  <span class="assignment-result-chip">${escapeHtml(reviewer2.result)}</span>
                </div>
              `
              : "-";

            return `
              <tr>
                <td class="assignment-load-select-cell">
                  <input
                    type="checkbox"
                    class="assignment-load-checkbox"
                    data-assignment-load-select="${escapeHtml(row.applicantNumber)}"
                    ${assignmentLoadState.selectedApplicantNumbers.has(row.applicantNumber) ? "checked" : ""}
                  />
                </td>
                <td>${escapeHtml(row.applicantNumber)}</td>
                <td>${escapeHtml(row.name)}</td>
                <td>${escapeHtml(row.track)}</td>
                <td>${escapeHtml(row.category)}</td>
                <td>${escapeHtml(row.division)}</td>
                <td>${reviewer1Markup}</td>
                <td>${reviewer2Markup}</td>
                <td>
                  <div class="assignment-flag-stack">
                    <div class="assignment-flag-tags">${issueChips}</div>
                  </div>
                </td>
              </tr>
            `;
          })
          .join("")
      : `
        <tr>
          <td colspan="9" class="table-empty-cell">${
            annotatedRows.length
              ? "검색 조건에 맞는 지원자가 없습니다."
              : assignmentLoadState.sourceStage
                ? `${assignmentLoadState.sourceStage}단계 목록이 아직 없습니다.`
                : "이전 단계 목록이 없습니다."
          }</td>
        </tr>
      `;

    assignmentLoadTable.innerHTML = `
      <table>
        <colgroup>
          <col style="width: 56px" />
          <col style="width: 104px" />
          <col style="width: 78px" />
          <col style="width: 120px" />
          <col style="width: 140px" />
          <col style="width: 108px" />
          <col style="width: 112px" />
          <col style="width: 112px" />
          <col style="width: 124px" />
        </colgroup>
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                class="select-all-checkbox"
                data-assignment-load-select-all
                ${allVisibleSelected ? "checked" : ""}
                ${visibleRows.length ? "" : "disabled"}
                aria-label="현재 목록 전체 선택"
              />
            </th>
            <th>수험번호</th>
            <th>성명</th>
            <th>전형</th>
            <th>지원자구분</th>
            <th>모집단위</th>
            <th>평가자1 결과</th>
            <th>평가자2 결과</th>
            <th>검토 사유</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;

    const selectAllCheckbox = assignmentLoadTable.querySelector("[data-assignment-load-select-all]");
    if (selectAllCheckbox) {
      selectAllCheckbox.indeterminate = someVisibleSelected;
    }

    if (!visibleRows.length) {
      if (assignmentLoadTable.__paginationControls) {
        assignmentLoadTable.__paginationControls.remove();
        assignmentLoadTable.__paginationControls = null;
      }
      return;
    }

    renderTablePagination(assignmentLoadTable, true);
  }

  function resetAssignmentLoadState(targetStage = activeAssignmentStage) {
    if (targetStage <= 1) {
      assignmentLoadState = createInitialAssignmentLoadState();
      return;
    }

    assignmentLoadState = {
      sourceStage: targetStage - 1,
      targetStage,
      search: "",
      filters: {
        resultMismatch: false,
        needsRecheck: false
      },
      selectedApplicantNumbers: new Set(
        getAssignmentStageRows(targetStage).map((row) => row.applicantNumber)
      )
    };
  }

  function openAssignmentLoadModal() {
    if (!assignmentLoadModal || activeAssignmentStage <= 1) {
      return;
    }

    resetAssignmentLoadState(activeAssignmentStage);
    renderAssignmentLoadModal();
    assignmentLoadModal.classList.remove("hidden");
    assignmentLoadModal.setAttribute("aria-hidden", "false");
    syncModalState();

    if (assignmentLoadSearchInput) {
      assignmentLoadSearchInput.focus();
    }
  }

  function closeAssignmentLoadModal() {
    if (!assignmentLoadModal) {
      return;
    }

    assignmentLoadModal.classList.add("hidden");
    assignmentLoadModal.setAttribute("aria-hidden", "true");
    syncModalState();
  }

  function openAssignmentCancelConfirm(mode, applicantNumber = "") {
    if (!assignmentCancelConfirmModal) {
      if (mode === "stage") {
        clearAssignmentStageRows();
      } else if (mode === "row" && applicantNumber) {
        clearAssignmentStageRow(applicantNumber);
      }
      return;
    }

    pendingAssignmentClearMode = mode;
    pendingAssignmentClearApplicantNumber = applicantNumber;
    assignmentCancelConfirmModal.classList.remove("hidden");
    assignmentCancelConfirmModal.setAttribute("aria-hidden", "false");
    syncModalState();
  }

  function closeAssignmentCancelConfirm() {
    if (!assignmentCancelConfirmModal) {
      pendingAssignmentClearMode = "";
      pendingAssignmentClearApplicantNumber = "";
      return;
    }

    pendingAssignmentClearMode = "";
    pendingAssignmentClearApplicantNumber = "";
    assignmentCancelConfirmModal.classList.add("hidden");
    assignmentCancelConfirmModal.setAttribute("aria-hidden", "true");
    syncModalState();
  }

  function confirmAssignmentStageRowClear() {
    if (pendingAssignmentClearMode === "stage") {
      clearAssignmentStageRows();
    } else if (pendingAssignmentClearMode === "row" && pendingAssignmentClearApplicantNumber) {
      clearAssignmentStageRow(pendingAssignmentClearApplicantNumber);
    }
    closeAssignmentCancelConfirm();
  }

  function applyAssignmentLoadSelection() {
    if (!assignmentLoadState.targetStage || !assignmentLoadState.selectedApplicantNumbers.size) {
      return;
    }

    const existingRows = new Map(
      getAssignmentStageRows(assignmentLoadState.targetStage).map((row) => [row.applicantNumber, row])
    );
    const nextRows = getAssignmentStageRows(assignmentLoadState.sourceStage)
      .filter((row) => assignmentLoadState.selectedApplicantNumbers.has(row.applicantNumber))
      .map((row) => existingRows.get(row.applicantNumber) || createAssignmentImportRow(row));

    assignmentStageAllocations[assignmentLoadState.targetStage - 1] = nextRows;
    closeAssignmentLoadModal();
    renderAssignmentStageManagement();
  }

  function renderAssignmentStageManagement() {
    renderAssignmentStageTabs();
    renderAssignmentStageActions();
    renderAssignmentStageGrid();
  }

  function startAssignmentStageEdit(applicantNumber) {
    assignmentStageEditingRow = {
      stageNumber: activeAssignmentStage,
      applicantNumber
    };
    renderAssignmentStageGrid();
  }

  function cancelAssignmentStageEdit() {
    assignmentStageEditingRow = null;
    renderAssignmentStageGrid();
  }

  function saveAssignmentStageRow(applicantNumber, values) {
    assignmentStageAllocations[activeAssignmentStage - 1] = getAssignmentStageRows(activeAssignmentStage).map((row) =>
      row.applicantNumber === applicantNumber
        ? applyAssignmentRowEvaluators(row, values, assignmentEvaluatorCount)
        : row
    );
    assignmentStageEditingRow = null;
    renderAssignmentStageGrid();
  }

  function clearAssignmentStageRows() {
    assignmentStageAllocations[activeAssignmentStage - 1] = getAssignmentStageRows(activeAssignmentStage).map((row) =>
      applyAssignmentRowEvaluators(row, Array.from({ length: assignmentEvaluatorCount }, () => ""), assignmentEvaluatorCount)
    );
    renderAssignmentStageGrid();
  }

  function clearAssignmentStageRow(applicantNumber) {
    assignmentStageAllocations[activeAssignmentStage - 1] = getAssignmentStageRows(activeAssignmentStage).map((row) =>
      row.applicantNumber === applicantNumber
        ? applyAssignmentRowEvaluators(row, Array.from({ length: assignmentEvaluatorCount }, () => ""), assignmentEvaluatorCount)
        : row
    );
    renderAssignmentStageGrid();
  }

  function buildApplicantEvaluationSnapshot(index) {
    const cycle = index % 10;
    let status = "평가대기";
    let progressRate = 0;

    if (cycle <= 3) {
      status = "평가완료";
      progressRate = 100;
    } else if (cycle <= 6) {
      status = "평가진행";
      progressRate = 45 + (index % 4) * 15;
    }

    return {
      status,
      progressRate,
      totalMinutes: status === "평가대기" ? 0 : 18 + (index % 7) * 6 + Math.floor(index / 5)
    };
  }

  function getApplicantEvaluationSnapshot(applicantNumber) {
    return (
      applicantEvaluationSnapshots.get(applicantNumber) || {
        status: "평가대기",
        progressRate: 0,
        totalMinutes: 0
      }
    );
  }

  function getReviewerDisplayName(reviewerId) {
    if (!reviewerId || reviewerId === "미배정") {
      return "미배정";
    }
    return reviewerAccounts.find((reviewer) => reviewer.reviewerId === reviewerId)?.name || reviewerId;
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

  function getEvaluationStatusChipClass(status) {
    if (status === "평가완료") {
      return "good";
    }
    if (status === "평가대기") {
      return "warn";
    }
    return "";
  }

  function formatPreviewTimestamp(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  }

  function getReviewerStageResultMeta(stageSnapshot, reviewerId) {
    const reviewerEntries = [
      { slotLabel: "평가자1", reviewerId: stageSnapshot.reviewer1Id || "", result: stageSnapshot.reviewer1Result || "-" },
      { slotLabel: "평가자2", reviewerId: stageSnapshot.reviewer2Id || "", result: stageSnapshot.reviewer2Result || "-" },
      { slotLabel: "평가자3", reviewerId: stageSnapshot.reviewer3Id || "", result: stageSnapshot.reviewer3Result || "-" }
    ].filter((entry) => entry.reviewerId);

    return {
      reviewerEntries,
      currentReviewerEntry:
        reviewerEntries.find((entry) => entry.reviewerId === reviewerId) || {
          slotLabel: "미배정",
          reviewerId,
          result: "미참여"
        }
    };
  }

  function buildReviewerPreviewDocumentItems(applicantNumber) {
    const submissionApplicant = getSubmissionApplicantByNumber(applicantNumber);
    const documentItems = submissionDocumentTypes.map((type) => {
      const submitted = submissionApplicant?.documents?.[type] === "Y";
      return {
        label: type,
        status: submitted ? "제출" : "미제출",
        note: submitted ? "업로드 완료" : "추가 제출 필요"
      };
    });
    const additionalFiles = submissionAdditionalDocuments[applicantNumber] || [];

    if (additionalFiles.length) {
      documentItems.push({
        label: "추가서류",
        status: `${additionalFiles.length}건`,
        note: additionalFiles.join(", ")
      });
    }

    return documentItems;
  }

  function buildReviewerPreviewImmigrationRows(applicantNumber) {
    const detail = getImmigrationDetailByApplicantNumber(applicantNumber);
    return {
      target: detail?.target || "본인",
      rows: (detail?.records || []).map((record, index) => {
        const stayDays = calculateStayDays(record.departure, record.arrival);
        const stayDayCount = Number.parseInt(stayDays, 10);
        return {
          index: index + 1,
          departure: record.departure || "-",
          arrival: record.arrival || "-",
          stayDays,
          status: Number.isFinite(stayDayCount) && stayDayCount >= 45 ? "검토 필요" : "정상"
        };
      })
    };
  }

  function buildReviewerScreenPreviewPayload(reviewerRow, stageNumber = activeStatusReviewerStage) {
    return {
      generatedAt: formatPreviewTimestamp(),
      stageNumber,
      reviewerId: reviewerRow.reviewerId,
      reviewerName: reviewerRow.reviewerName,
      assignedCount: reviewerRow.assignedCount,
      pendingCount: reviewerRow.pendingCount,
      inProgressCount: reviewerRow.inProgressCount,
      completeCount: reviewerRow.completeCount,
      progressRate: reviewerRow.progressRate,
      totalMinutes: reviewerRow.totalMinutes,
      averageMinutes: reviewerRow.averageMinutes,
      applicants: reviewerRow.assignedApplicants.map((assignedApplicant) => {
        const applicant = getApplicantByNumber(assignedApplicant.applicantNumber) || {};
        const documentItems = buildReviewerPreviewDocumentItems(assignedApplicant.applicantNumber);
        const immigration = buildReviewerPreviewImmigrationRows(assignedApplicant.applicantNumber);
        const stageSnapshot = getApplicantStageResultSnapshot(assignedApplicant.applicantNumber, stageNumber);
        const reviewerStageResult = getReviewerStageResultMeta(stageSnapshot, reviewerRow.reviewerId);
        const missingDocumentCount = documentItems.filter((item) => item.status === "미제출").length;
        const flaggedImmigrationCount = immigration.rows.filter((row) => row.status !== "정상").length;

        return {
          stageNumber,
          applicantNumber: assignedApplicant.applicantNumber,
          name: assignedApplicant.name,
          track: assignedApplicant.track,
          category: assignedApplicant.category,
          division: assignedApplicant.division,
          major: assignedApplicant.major || applicant.major || "-",
          target: immigration.target,
          evaluationStatus: assignedApplicant.evaluationStatus,
          progressRate: assignedApplicant.progressRate,
          totalMinutes: assignedApplicant.totalMinutes,
          reviewerDecision: reviewerStageResult.currentReviewerEntry.result,
          reviewerSlotLabel: reviewerStageResult.currentReviewerEntry.slotLabel,
          stageStatus: stageSnapshot.status,
          stageResult: stageSnapshot.stageResult,
          completedAt: stageSnapshot.completedAt,
          requiresReview: stageSnapshot.requiresReview,
          missingDocumentCount,
          flaggedImmigrationCount,
          documentItems,
          immigrationRows: immigration.rows,
          reviewerResults: reviewerStageResult.reviewerEntries.map((entry) => ({
            ...entry,
            isCurrent: entry.reviewerId === reviewerRow.reviewerId
          }))
        };
      })
    };
  }

  function openReviewerScreenPreviewPopup() {
    const previewPayload = statusDetailState.reviewerPreview?.payload;
    if (!previewPayload) {
      return;
    }

    window.localStorage.setItem(REVIEWER_PREVIEW_STORAGE_KEY, JSON.stringify(previewPayload));
    const previewUrl = new URL("./pages/reviewer-preview.html", window.location.href);
    previewUrl.searchParams.set("reviewerId", previewPayload.reviewerId);
    previewUrl.searchParams.set("stage", String(previewPayload.stageNumber));
    previewUrl.searchParams.set("t", String(Date.now()));
    const previewWindow = window.open(
      previewUrl.toString(),
      "uPassReviewerScreenPreview",
      "popup=yes,width=1680,height=980,resizable=yes,scrollbars=yes"
    );
    previewWindow?.focus();
  }

  function renderStatusProgressBar(progressRate, variant = "") {
    const rate = Math.max(0, Math.min(100, Math.round(Number(progressRate) || 0)));
    const compactClass = variant === "compact" ? " compact" : "";
    return `
      <div class="status-progress-cell${compactClass}">
        <strong>${rate}%</strong>
        <div class="progress-track compact"><span style="width:${rate}%"></span></div>
      </div>
    `;
  }

  function buildStatusTableMarkup(columns, rows, emptyMessage = "표시할 데이터가 없습니다.") {
    const normalizedColumns = columns.map((column) => ({
      ...column,
      isActionColumn: Boolean(column.action) || tableActionColumnLabels.has(column.label)
    }));
    const colgroupMarkup = normalizedColumns.some((column) => column.width || column.isActionColumn)
      ? `
        <colgroup>
          ${normalizedColumns
            .map((column) => `<col style="width:${column.isActionColumn ? "1%" : column.width || "auto"}" />`)
            .join("")}
        </colgroup>
      `
      : "";
    const headMarkup = normalizedColumns
      .map(
        (column) =>
          `<th${column.isActionColumn ? ' class="table-action-col"' : ""}>${escapeHtml(column.label)}</th>`
      )
      .join("");
    const rowMarkup = rows.length
      ? rows
          .map(
            (row, rowIndex) => `
              <tr>
                ${normalizedColumns
                  .map((column) => {
                    const cellContent = column.render
                      ? column.render(row, rowIndex)
                      : escapeHtml(row[column.key] ?? "-");
                    return `<td${column.isActionColumn ? ' class="table-action-col"' : ""}>${cellContent}</td>`;
                  })
                  .join("")}
              </tr>
            `
          )
          .join("")
      : `<tr><td colspan="${normalizedColumns.length}" class="table-empty-cell">${escapeHtml(emptyMessage)}</td></tr>`;

    return `
      <table>
        ${colgroupMarkup}
        <thead>
          <tr>${headMarkup}</tr>
        </thead>
        <tbody>${rowMarkup}</tbody>
      </table>
    `;
  }

  function buildStatusFallbackStageRows(stageNumber) {
    const reviewerPool = reviewerAccounts.length
      ? reviewerAccounts.map((reviewer) => reviewer.reviewerId)
      : ["평가1", "평가2", "평가3", "평가4", "평가5", "평가6"];

    return applicantRegistry.map((applicant, index) =>
      applyAssignmentRowEvaluators(
        {
          applicantNumber: applicant.applicantNumber,
          track: applicant.track,
          category: applicant.category,
          division: applicant.division,
          name: applicant.name
        },
        Array.from({ length: assignmentEvaluatorCount }, (_, evaluatorIndex) => {
          if (evaluatorIndex === 0) {
            return reviewerPool[(index + stageNumber - 1) % reviewerPool.length];
          }
          if (evaluatorIndex === 1) {
            return reviewerPool[(index + stageNumber + 1) % reviewerPool.length];
          }
          return "";
        })
      )
    );
  }

  function getStatusAssignmentSourceRows(stageNumber) {
    const rows = getAssignmentStageRows(stageNumber);
    return rows.length ? rows : buildStatusFallbackStageRows(stageNumber);
  }

  function buildStatusAssignmentPairRows(stageNumber) {
    const groupedRows = new Map();

    getStatusAssignmentSourceRows(stageNumber).forEach((row) => {
      const reviewer1Id = row.evaluator1 || "미배정";
      const reviewer2Id = row.evaluator2 || "미배정";
      const groupKey = `${reviewer1Id}__${reviewer2Id}`;
      const applicant = getApplicantByNumber(row.applicantNumber) || {};
      const evaluation = getApplicantEvaluationSnapshot(row.applicantNumber);

      if (!groupedRows.has(groupKey)) {
        groupedRows.set(groupKey, {
          key: groupKey,
          reviewer1Id,
          reviewer1Name: getReviewerDisplayName(reviewer1Id),
          reviewer2Id,
          reviewer2Name: getReviewerDisplayName(reviewer2Id),
          applicants: []
        });
      }

      groupedRows.get(groupKey).applicants.push({
        track: row.track,
        category: row.category,
        division: row.division,
        major: applicant.major || "-",
        applicantNumber: row.applicantNumber,
        name: row.name,
        evaluationStatus: evaluation.status,
        progressRate: evaluation.progressRate
      });
    });

    return Array.from(groupedRows.values())
      .map((group) => ({
        ...group,
        assignedCount: group.applicants.length
      }))
      .sort((left, right) => right.assignedCount - left.assignedCount);
  }

  function renderStatusAssignmentTabs() {
    if (!statusAssignmentTabs) {
      return;
    }

    statusAssignmentTabs.innerHTML = assignmentStageLabels
      .map(
        (label, index) => `
          <button
            type="button"
            class="assignment-stage-tab ${activeStatusAssignmentStage === index + 1 ? "active" : ""}"
            data-status-assignment-stage="${index + 1}"
          >
            ${escapeHtml(label)}
          </button>
        `
      )
      .join("");
  }

  function getStatusReviewerSourceRows(stageNumber = activeStatusReviewerStage) {
    return getStatusAssignmentSourceRows(stageNumber).map((row) => ({
      ...row,
      stageNumber
    }));
  }

  function getReviewerStatusMeta(assignedCount, progressRate, pendingCount, averageAssignedCount) {
    if (!assignedCount) {
      return { label: "미배정", tone: "" };
    }
    if (assignedCount >= averageAssignedCount + 4) {
      return { label: "과부하", tone: "warn" };
    }
    if (progressRate >= 85) {
      return { label: "원활", tone: "good" };
    }
    if (pendingCount >= Math.ceil(assignedCount * 0.5)) {
      return { label: "대기", tone: "warn" };
    }
    return { label: "진행중", tone: "" };
  }

  function buildStatusReviewerRows(stageNumber = activeStatusReviewerStage) {
    const sourceRows = getStatusReviewerSourceRows(stageNumber);
    const reviewerRows = reviewerAccounts.map((reviewer) => {
      const assignedApplicants = sourceRows
        .filter((row) => getAssignmentRowEvaluators(row).some((evaluatorId) => evaluatorId === reviewer.reviewerId))
        .map((row) => {
          const applicant = getApplicantByNumber(row.applicantNumber) || {};
          const evaluation = getApplicantEvaluationSnapshot(row.applicantNumber);
          return {
            stageNumber: row.stageNumber,
            track: row.track,
            category: row.category,
            division: row.division,
            major: applicant.major || "-",
            applicantNumber: row.applicantNumber,
            name: row.name,
            evaluationStatus: evaluation.status,
            progressRate: evaluation.progressRate,
            totalMinutes: evaluation.totalMinutes
          };
        });

      const pendingCount = assignedApplicants.filter((item) => item.evaluationStatus === "평가대기").length;
      const inProgressCount = assignedApplicants.filter((item) => item.evaluationStatus === "평가진행").length;
      const completeCount = assignedApplicants.filter((item) => item.evaluationStatus === "평가완료").length;
      const totalMinutes = assignedApplicants.reduce((sum, item) => sum + item.totalMinutes, 0);
      const evaluatedCount = assignedApplicants.filter((item) => item.evaluationStatus !== "평가대기").length;
      const progressRate = assignedApplicants.length ? Math.round((completeCount / assignedApplicants.length) * 100) : 0;

      return {
        reviewerId: reviewer.reviewerId,
        reviewerName: reviewer.name,
        assignedApplicants,
        assignedCount: assignedApplicants.length,
        pendingCount,
        inProgressCount,
        completeCount,
        progressRate,
        totalMinutes,
        averageMinutes: evaluatedCount ? Math.round(totalMinutes / evaluatedCount) : 0
      };
    });

    const averageAssignedCount = reviewerRows.length
      ? Math.round(reviewerRows.reduce((sum, row) => sum + row.assignedCount, 0) / reviewerRows.length)
      : 0;

    return reviewerRows
      .map((row) => {
        const reviewerStatus = getReviewerStatusMeta(
          row.assignedCount,
          row.progressRate,
          row.pendingCount,
          averageAssignedCount
        );
        return {
          ...row,
          statusLabel: reviewerStatus.label,
          statusTone: reviewerStatus.tone
        };
      })
      .sort((left, right) => right.assignedCount - left.assignedCount || left.reviewerId.localeCompare(right.reviewerId));
  }

  function buildStatusProgressRows() {
    const progressConfig = {
      track: {
        label: "전형",
        showTrackColumn: false,
        getGroupKey: (applicant) => applicant.track,
        getLabel: (applicant) => applicant.track,
        sortRows: (rows) =>
          rows.sort(
            (left, right) =>
              left.label.localeCompare(right.label, "ko") || left.totalCount - right.totalCount
          )
      },
      category: {
        label: "지원자구분",
        showTrackColumn: true,
        getGroupKey: (applicant) => `${applicant.track}__${applicant.category}`,
        getLabel: (applicant) => applicant.category,
        sortRows: (rows) =>
          rows.sort(
            (left, right) =>
              left.track.localeCompare(right.track, "ko") ||
              left.label.localeCompare(right.label, "ko") ||
              left.totalCount - right.totalCount
          )
      },
      division: {
        label: "모집단위",
        showTrackColumn: true,
        getGroupKey: (applicant) => `${applicant.track}__${applicant.division}`,
        getLabel: (applicant) => applicant.division,
        sortRows: (rows) =>
          rows.sort(
            (left, right) =>
              left.track.localeCompare(right.track, "ko") ||
              left.label.localeCompare(right.label, "ko") ||
              left.totalCount - right.totalCount
          )
      }
    };
    const currentConfig = progressConfig[activeStatusProgressType] || progressConfig.track;
    const groupedRows = new Map();

    applicantRegistry.forEach((applicant) => {
      const key = currentConfig.getGroupKey(applicant);
      const evaluation = getApplicantEvaluationSnapshot(applicant.applicantNumber);

      if (!groupedRows.has(key)) {
        groupedRows.set(key, {
          track: applicant.track,
          label: currentConfig.getLabel(applicant),
          totalCount: 0,
          pendingCount: 0,
          inProgressCount: 0,
          completeCount: 0
        });
      }

      const group = groupedRows.get(key);
      group.totalCount += 1;

      if (evaluation.status === "평가완료") {
        group.completeCount += 1;
      } else if (evaluation.status === "평가진행") {
        group.inProgressCount += 1;
      } else {
        group.pendingCount += 1;
      }
    });

    const rows = Array.from(groupedRows.values()).map((row) => ({
      ...row,
      progressRate: row.totalCount ? Math.round((row.completeCount / row.totalCount) * 100) : 0
    }));

    return {
      label: currentConfig.label,
      showTrackColumn: currentConfig.showTrackColumn,
      rows: currentConfig.sortRows(rows)
    };
  }

  function renderStatusDetailModal() {
    if (!statusDetailTitle || !statusDetailDescription || !statusDetailSummary || !statusDetailGrid) {
      return;
    }

    statusDetailTitle.textContent = statusDetailState.title || "상세 목록";
    statusDetailDescription.textContent = statusDetailState.description || "선택한 항목의 상세 데이터를 확인합니다.";
    statusDetailSummary.innerHTML = statusDetailState.summaryItems
      .map(
        (item) => `
          <article class="status-detail-summary-card">
            <span>${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.value)}</strong>
          </article>
        `
      )
      .join("");
    statusDetailGrid.innerHTML = statusDetailState.tableMarkup || "";
    statusDetailGrid.classList.toggle("table-tools-disabled", Boolean(statusDetailState.disableTableTools));
    statusDetailGrid.classList.toggle("status-detail-grid-compact", Boolean(statusDetailState.compactLayout));
    if (statusDetailBody) {
      statusDetailBody.classList.toggle("status-detail-body-compact", Boolean(statusDetailState.compactLayout));
    }
    if (statusDetailPreviewButton) {
      statusDetailPreviewButton.classList.toggle("hidden", !statusDetailState.reviewerPreview?.payload);
    }

    if (
      statusDetailState.enableTablePagination !== false &&
      !statusDetailGrid.querySelector(".table-empty-cell") &&
      statusDetailGrid.querySelector("tbody tr")
    ) {
      renderTablePagination(statusDetailGrid, true);
    } else if (statusDetailGrid.__paginationControls) {
      if (activeTableFilterContext?.wrapper === statusDetailGrid) {
        hideTableFilterPopover();
      }
      statusDetailGrid.__paginationControls.remove();
      statusDetailGrid.__paginationControls = null;
    }
  }

  function openStatusDetailModal(nextState) {
    if (!statusDetailModal) {
      return;
    }

    statusDetailState = {
      title: nextState.title || "상세 목록",
      description: nextState.description || "선택한 항목의 상세 데이터를 확인합니다.",
      summaryItems: nextState.summaryItems || [],
      tableMarkup: nextState.tableMarkup || "",
      reviewerPreview: nextState.reviewerPreview || null,
      disableTableTools: Boolean(nextState.disableTableTools),
      enableTablePagination: nextState.enableTablePagination !== false,
      compactLayout: Boolean(nextState.compactLayout)
    };
    renderStatusDetailModal();
    statusDetailModal.classList.remove("hidden");
    statusDetailModal.setAttribute("aria-hidden", "false");
    syncModalState();
  }

  function closeStatusDetailModal() {
    if (!statusDetailModal) {
      return;
    }

    statusDetailModal.classList.add("hidden");
    statusDetailModal.setAttribute("aria-hidden", "true");
    syncModalState();
  }

  function getAvailableMessagingReviewerAccounts() {
    if (messaging?.getAvailableReviewerAccounts) {
      return messaging.getAvailableReviewerAccounts();
    }
    return reviewerAccounts.filter((account) => !account.accountLocked && account.accessApproved);
  }

  function getMessageThreadSummaries() {
    const availableAccounts = getAvailableMessagingReviewerAccounts();
    const accountByReviewerId = new Map(
      reviewerAccounts.map((account) => [account.reviewerId, account])
    );
    const allMessages = messaging?.getMessages ? messaging.getMessages() : [];
    const reviewerIds = [...new Set([...availableAccounts.map((account) => account.reviewerId), ...allMessages.map((message) => message.reviewerId)])];

    return reviewerIds
      .filter(Boolean)
      .map((reviewerId) => {
        const reviewer =
          accountByReviewerId.get(reviewerId) || {
            reviewerId,
            name: reviewerId,
            affiliation: "소속 정보 없음"
          };
        const messages = allMessages.filter((message) => message.reviewerId === reviewerId);
        const lastMessage = messages[messages.length - 1] || null;
        const unreadCount = messaging?.getUnreadCountForAdmin ? messaging.getUnreadCountForAdmin(reviewerId) : 0;
        const applicantCount = new Set(messages.filter((message) => message.applicantNumber).map((message) => message.applicantNumber))
          .size;
        return {
          reviewer,
          messages,
          lastMessage,
          unreadCount,
          applicantCount
        };
      })
      .sort((left, right) => {
        if (right.unreadCount !== left.unreadCount) {
          return right.unreadCount - left.unreadCount;
        }
        const rightTimestamp = right.lastMessage?.createdAt || "";
        const leftTimestamp = left.lastMessage?.createdAt || "";
        return rightTimestamp.localeCompare(leftTimestamp) || left.reviewer.name.localeCompare(right.reviewer.name, "ko");
      });
  }

  function syncMessageCenterActiveThread() {
    const summaries = getMessageThreadSummaries();
    if (!summaries.length) {
      activeMessageThreadReviewerId = "";
      return summaries;
    }
    if (!summaries.some((summary) => summary.reviewer.reviewerId === activeMessageThreadReviewerId)) {
      activeMessageThreadReviewerId =
        summaries.find((summary) => summary.unreadCount > 0)?.reviewer.reviewerId || summaries[0].reviewer.reviewerId;
    }
    return summaries;
  }

  function formatMessageHtml(content) {
    return escapeHtml(content || "").replaceAll("\n", "<br />");
  }

  function setMessageComposerStatus(message, tone = "info") {
    if (!messageComposerStatus) {
      return;
    }
    messageComposerStatus.textContent = message;
    messageComposerStatus.dataset.state = tone;
  }

  function resetMessageComposerState() {
    messageComposerState = {
      recipient: activeMessageThreadReviewerId || "",
      applicantNumber: "",
      content: ""
    };
    setMessageComposerStatus("지원자를 지정하면 메시지 상단에 지원자 정보가 함께 표시됩니다.");
    renderMessageCenter();
  }

  function renderMessageCenterTrigger() {
    if (!messageCenterOpenButton || !messageCenterUnreadCount) {
      return;
    }
    const unreadCount = messaging?.getUnreadCountForAdmin ? messaging.getUnreadCountForAdmin() : 0;
    messageCenterOpenButton.classList.toggle("has-unread", unreadCount > 0);
    messageCenterUnreadCount.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
    messageCenterUnreadCount.classList.toggle("hidden", unreadCount < 1);
  }

  function renderMessageCenterSummary(summaryRows) {
    if (!messageCenterSummary) {
      return;
    }
    const taggedThreadCount = summaryRows.filter((summary) => summary.applicantCount > 0).length;
    const totalMessages = summaryRows.reduce((sum, summary) => sum + summary.messages.length, 0);
    messageCenterSummary.innerHTML = [
      { label: "대화 중 평가위원", value: `${summaryRows.length}명` },
      { label: "미확인 답장", value: `${summaryRows.reduce((sum, summary) => sum + summary.unreadCount, 0)}건` },
      { label: "지원자 지정 스레드", value: `${taggedThreadCount}건` },
      { label: "누적 메시지", value: `${totalMessages}건` }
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

  function renderMessageCenterThreadList(summaryRows) {
    if (!messageCenterThreadList) {
      return;
    }
    if (!summaryRows.length) {
      messageCenterThreadList.innerHTML = `
        <div class="message-empty">
          <strong>표시할 대화가 없습니다.</strong>
          <span>접속 승인된 평가위원이 있어야 메시지를 보낼 수 있습니다.</span>
        </div>
      `;
      return;
    }

    messageCenterThreadList.innerHTML = summaryRows
      .map((summary) => {
        const previewMessage = summary.lastMessage?.content || "아직 주고받은 메시지가 없습니다.";
        const applicantLabel = summary.lastMessage?.applicantNumber
          ? `${summary.lastMessage.applicantName} (${summary.lastMessage.applicantNumber})`
          : "지원자 지정 없음";
        return `
          <button
            type="button"
            class="message-thread-button ${summary.reviewer.reviewerId === activeMessageThreadReviewerId ? "active" : ""}"
            data-message-thread="${escapeHtml(summary.reviewer.reviewerId)}"
          >
            <div class="message-thread-button-head">
              <strong>${escapeHtml(summary.reviewer.name)}</strong>
              ${summary.unreadCount ? `<span class="message-thread-count">${escapeHtml(`${summary.unreadCount}`)}</span>` : ""}
            </div>
            <span class="message-thread-button-sub">${escapeHtml(`${summary.reviewer.reviewerId} · ${summary.reviewer.affiliation || "소속 정보 없음"}`)}</span>
            <p>${escapeHtml(previewMessage)}</p>
            <div class="message-thread-button-foot">
              <span>${escapeHtml(applicantLabel)}</span>
              <span>${escapeHtml(`${summary.messages.length}건`)}</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderMessageCenterRecipientOptions(summaryRows) {
    if (!messageRecipientSelect) {
      return;
    }
    const reviewerOptions = summaryRows.map((summary) => summary.reviewer);
    const validRecipientIds = ["all", ...reviewerOptions.map((reviewer) => reviewer.reviewerId)];
    if (!validRecipientIds.includes(messageComposerState.recipient)) {
      messageComposerState.recipient = activeMessageThreadReviewerId || "all";
    }
    messageRecipientSelect.innerHTML = [
      '<option value="all">전체 평가위원</option>',
      ...reviewerOptions.map(
        (reviewer) =>
          `<option value="${escapeHtml(reviewer.reviewerId)}">${escapeHtml(`${reviewer.name} (${reviewer.reviewerId})`)}</option>`
      )
    ].join("");
    messageRecipientSelect.value = messageComposerState.recipient;
  }

  function renderMessageCenterApplicantOptions() {
    if (!messageApplicantSelect) {
      return;
    }
    const applicantOptions = applicantRegistry.map((applicant) => ({
      applicantNumber: applicant.applicantNumber,
      name: applicant.name
    }));
    const validApplicantNumbers = ["", ...applicantOptions.map((applicant) => applicant.applicantNumber)];
    if (!validApplicantNumbers.includes(messageComposerState.applicantNumber)) {
      messageComposerState.applicantNumber = "";
    }
    messageApplicantSelect.innerHTML = [
      '<option value="">지원자 지정 없음</option>',
      ...applicantOptions.map(
        (applicant) =>
          `<option value="${escapeHtml(applicant.applicantNumber)}">${escapeHtml(`${applicant.name} (${applicant.applicantNumber})`)}</option>`
      )
    ].join("");
    messageApplicantSelect.value = messageComposerState.applicantNumber;
  }

  function buildMessageBubbleMarkup(message, isSelf) {
    const chips = [];
    if (message.broadcastId) {
      chips.push('<span class="review-pill info">전체 발송</span>');
    }
    if (message.applicantNumber) {
      chips.push(
        `<span class="review-pill">${escapeHtml(`${message.applicantName || "지원자"} (${message.applicantNumber})`)}</span>`
      );
    }
    return `
      <article class="message-bubble ${isSelf ? "self" : ""}">
        <div class="message-bubble-head">
          <strong>${escapeHtml(isSelf ? currentSession.name || "운영 관리자" : message.senderName || message.senderId)}</strong>
          <span>${escapeHtml(message.createdAt || "-")}</span>
        </div>
        ${chips.length ? `<div class="message-bubble-tags">${chips.join("")}</div>` : ""}
        <p>${formatMessageHtml(message.content)}</p>
      </article>
    `;
  }

  function renderMessageCenterThreadDetail(summaryRows) {
    if (!messageCenterThreadTitle || !messageCenterThreadDescription || !messageCenterThreadMeta || !messageCenterFeed) {
      return;
    }
    const activeSummary = summaryRows.find((summary) => summary.reviewer.reviewerId === activeMessageThreadReviewerId) || null;
    if (!activeSummary) {
      messageCenterThreadTitle.textContent = "대화 상대를 선택해 주세요.";
      messageCenterThreadDescription.textContent = "평가위원별 대화 이력과 읽지 않은 메시지를 확인할 수 있습니다.";
      messageCenterThreadMeta.innerHTML = "";
      messageCenterFeed.innerHTML = `
        <div class="message-empty">
          <strong>선택된 대화가 없습니다.</strong>
          <span>좌측 목록에서 평가위원을 선택하면 메시지 이력이 표시됩니다.</span>
        </div>
      `;
      return;
    }

    messageCenterThreadTitle.textContent = `${activeSummary.reviewer.name} (${activeSummary.reviewer.reviewerId})`;
    messageCenterThreadDescription.textContent = `${activeSummary.reviewer.affiliation || "소속 정보 없음"} · 누적 ${activeSummary.messages.length}건의 메시지`;
    messageCenterThreadMeta.innerHTML = [
      `<span class="review-pill info">미확인 ${escapeHtml(`${activeSummary.unreadCount}건`)}</span>`,
      `<span class="review-pill">${escapeHtml(`지원자 지정 ${activeSummary.applicantCount}건`)}</span>`
    ].join("");
    messageCenterFeed.innerHTML = activeSummary.messages.length
      ? activeSummary.messages
          .map((message) => buildMessageBubbleMarkup(message, message.senderRole === "admin"))
          .join("")
      : `
        <div class="message-empty">
          <strong>아직 주고받은 메시지가 없습니다.</strong>
          <span>아래 입력창에서 먼저 안내 메시지를 보내 보세요.</span>
        </div>
      `;
    messageCenterFeed.scrollTop = messageCenterFeed.scrollHeight;
  }

  function renderMessageCenter() {
    renderMessageCenterTrigger();
    if (!messageCenterModal || !messaging) {
      return;
    }

    let summaryRows = syncMessageCenterActiveThread();
    if (activeMessageThreadReviewerId && !messageCenterModal.classList.contains("hidden")) {
      messaging.markThreadReadForAdmin(activeMessageThreadReviewerId);
      summaryRows = syncMessageCenterActiveThread();
    }
    renderMessageCenterTrigger();
    renderMessageCenterSummary(summaryRows);
    renderMessageCenterThreadList(summaryRows);
    renderMessageCenterRecipientOptions(summaryRows);
    renderMessageCenterApplicantOptions();
    renderMessageCenterThreadDetail(summaryRows);
    if (messageComposerInput && messageComposerInput.value !== messageComposerState.content) {
      messageComposerInput.value = messageComposerState.content;
    }
  }

  function openMessageCenterModal(preferredReviewerId = "") {
    if (!messageCenterModal) {
      return;
    }
    if (preferredReviewerId) {
      activeMessageThreadReviewerId = preferredReviewerId;
    }
    if (!messageComposerState.recipient || messageComposerState.recipient === "all") {
      messageComposerState.recipient = activeMessageThreadReviewerId || messageComposerState.recipient;
    }
    messageCenterModal.classList.remove("hidden");
    messageCenterModal.setAttribute("aria-hidden", "false");
    renderMessageCenter();
    syncModalState();
    messageComposerInput?.focus();
  }

  function closeMessageCenterModal() {
    if (!messageCenterModal) {
      return;
    }
    messageCenterModal.classList.add("hidden");
    messageCenterModal.setAttribute("aria-hidden", "true");
    syncModalState();
  }

  function submitMessageCenterForm() {
    if (!messaging || !messageRecipientSelect || !messageComposerInput) {
      return;
    }
    const summaryRows = syncMessageCenterActiveThread();
    const recipient = messageRecipientSelect.value || activeMessageThreadReviewerId || "all";
    const content = messageComposerInput.value.trim();
    const applicantNumber = messageApplicantSelect?.value || "";
    const applicant = applicantRegistry.find((item) => item.applicantNumber === applicantNumber) || null;
    const reviewerIds =
      recipient === "all"
        ? summaryRows.map((summary) => summary.reviewer.reviewerId)
        : [recipient];

    if (!reviewerIds.length) {
      setMessageComposerStatus("발송 가능한 평가위원이 없습니다.", "error");
      return;
    }
    if (!content) {
      setMessageComposerStatus("보낼 메시지를 입력해 주세요.", "error");
      messageComposerInput.focus();
      return;
    }

    const entries = messaging.sendAdminMessage({
      senderId: currentSession.userId,
      senderName: currentSession.name,
      targetReviewerIds: reviewerIds,
      content,
      applicantNumber,
      applicantName: applicant?.name || ""
    });

    if (!entries.length) {
      setMessageComposerStatus("메시지를 전송하지 못했습니다. 다시 시도해 주세요.", "error");
      return;
    }

    if (recipient !== "all") {
      activeMessageThreadReviewerId = recipient;
    }
    messageComposerState.content = "";
    messageComposerInput.value = "";
    setMessageComposerStatus(
      recipient === "all"
        ? `전체 평가위원 ${entries.length}명에게 메시지를 보냈습니다.`
        : "선택한 평가위원에게 메시지를 보냈습니다.",
      "success"
    );
    renderMessageCenter();
    messageComposerInput.focus();
  }

  function openStatusAssignmentDetailModal(detailIndex) {
    const pairRows = buildStatusAssignmentPairRows(activeStatusAssignmentStage);
    const targetRow = pairRows[detailIndex];

    if (!targetRow) {
      return;
    }

    openStatusDetailModal({
      title: `${activeStatusAssignmentStage}단계 배정 상세`,
      description: "선택한 평가위원 조합에 배정된 지원자 목록입니다.",
      summaryItems: [
        { label: "평가위원1", value: `${targetRow.reviewer1Id} / ${targetRow.reviewer1Name}` },
        { label: "평가위원2", value: `${targetRow.reviewer2Id} / ${targetRow.reviewer2Name}` },
        { label: "배정건수", value: `${targetRow.assignedCount}건` }
      ],
      tableMarkup: buildStatusTableMarkup(
        [
          { label: "순번", width: "64px", render: (_, rowIndex) => rowIndex + 1 },
          { label: "전형", width: "170px", key: "track" },
          { label: "지원자구분", width: "220px", key: "category" },
          { label: "모집단위", width: "140px", key: "division" },
          { label: "전공", width: "120px", key: "major" },
          { label: "수험번호", width: "120px", key: "applicantNumber" },
          { label: "성명", width: "96px", key: "name" }
        ],
        targetRow.applicants
      )
    });
  }

  function openStatusReviewerDetailModal(reviewerId) {
    const reviewerRow = buildStatusReviewerRows(activeStatusReviewerStage).find((row) => row.reviewerId === reviewerId);

    if (!reviewerRow) {
      return;
    }

    openStatusDetailModal({
      title: `${activeStatusReviewerStage}단계 ${reviewerRow.reviewerName} 상세`,
      description: "현재 단계에서 평가위원에게 배정된 지원자 목록과 평가 상태입니다.",
      summaryItems: [
        { label: "평가단계", value: `${activeStatusReviewerStage}단계` },
        { label: "평가위원 ID", value: reviewerRow.reviewerId },
        { label: "배정건수", value: `${reviewerRow.assignedCount}건` },
        { label: "진행률", value: `${reviewerRow.progressRate}%` },
        { label: "총 평가 시간", value: formatMinutesDuration(reviewerRow.totalMinutes) }
      ],
      tableMarkup: buildStatusTableMarkup(
        [
          { label: "순번", width: "64px", render: (_, rowIndex) => rowIndex + 1 },
          { label: "평가단계", width: "92px", render: (row) => `${row.stageNumber}단계` },
          { label: "전형", width: "160px", key: "track" },
          { label: "지원자구분", width: "200px", key: "category" },
          { label: "모집단위", width: "140px", key: "division" },
          { label: "수험번호", width: "120px", key: "applicantNumber" },
          { label: "성명", width: "96px", key: "name" },
          {
            label: "평가상태",
            width: "110px",
            render: (row) =>
              `<span class="table-chip ${getEvaluationStatusChipClass(row.evaluationStatus)}">${escapeHtml(
                row.evaluationStatus
              )}</span>`
          },
          {
            label: "진행률",
            width: "120px",
            render: (row) => renderStatusProgressBar(row.progressRate, "compact")
          },
          {
            label: "평가시간",
            width: "120px",
            render: (row) => escapeHtml(formatMinutesDuration(row.totalMinutes))
          }
        ],
        reviewerRow.assignedApplicants
      ),
      reviewerPreview: {
        payload: buildReviewerScreenPreviewPayload(reviewerRow, activeStatusReviewerStage)
      }
    });
  }

  function renderStatusAssignmentGrid() {
    if (!statusAssignmentGrid) {
      return;
    }

    const pairRows = buildStatusAssignmentPairRows(activeStatusAssignmentStage);
    statusAssignmentGrid.innerHTML = buildStatusTableMarkup(
      [
        { label: "순번", width: "64px", render: (_, rowIndex) => rowIndex + 1 },
        { label: "평가위원1 ID", width: "126px", key: "reviewer1Id" },
        { label: "평가위원1 성명", width: "118px", key: "reviewer1Name" },
        { label: "평가위원2 ID", width: "126px", key: "reviewer2Id" },
        { label: "평가위원2 성명", width: "118px", key: "reviewer2Name" },
        { label: "배정건수", width: "96px", render: (row) => `${row.assignedCount}건` },
        {
          label: "상세",
          width: "72px",
          render: (_, rowIndex) =>
            `<button type="button" class="mini-btn table-action-btn" data-open-status-assignment-detail="${rowIndex}">상세</button>`
        }
      ],
      pairRows
    );
    renderTablePagination(statusAssignmentGrid, true);
  }

  function renderStatusReviewerTabs() {
    if (!statusReviewerTabs) {
      return;
    }

    statusReviewerTabs.innerHTML = assignmentStageLabels
      .map(
        (label, index) => `
          <button
            type="button"
            class="assignment-stage-tab ${activeStatusReviewerStage === index + 1 ? "active" : ""}"
            data-status-reviewer-stage="${index + 1}"
          >
            ${escapeHtml(label)}
          </button>
        `
      )
      .join("");
  }

  function renderStatusReviewerGrid() {
    if (!statusReviewerGrid) {
      return;
    }

    const reviewerRows = buildStatusReviewerRows(activeStatusReviewerStage);
    statusReviewerGrid.innerHTML = buildStatusTableMarkup(
      [
        { label: "순번", width: "64px", render: (_, rowIndex) => rowIndex + 1 },
        { label: "평가위원 ID", width: "110px", key: "reviewerId" },
        { label: "평가위원 이름", width: "110px", key: "reviewerName" },
        { label: "배정건수", width: "96px", render: (row) => `${row.assignedCount}건` },
        { label: "평가대기", width: "90px", render: (row) => `${row.pendingCount}건` },
        { label: "평가진행", width: "90px", render: (row) => `${row.inProgressCount}건` },
        { label: "평가완료", width: "90px", render: (row) => `${row.completeCount}건` },
        { label: "진행률", width: "120px", render: (row) => renderStatusProgressBar(row.progressRate, "compact") },
        {
          label: "상태",
          width: "96px",
          render: (row) => `<span class="table-chip ${row.statusTone}">${escapeHtml(row.statusLabel)}</span>`
        },
        { label: "총 평가 시간", width: "120px", render: (row) => escapeHtml(formatMinutesDuration(row.totalMinutes)) },
        { label: "건당 평가 시간", width: "120px", render: (row) => escapeHtml(formatMinutesDuration(row.averageMinutes)) },
        {
          label: "상세",
          width: "72px",
          render: (row) =>
            `<button type="button" class="mini-btn table-action-btn" data-open-status-reviewer-detail="${escapeHtml(
              row.reviewerId
            )}">상세</button>`
        },
        {
          label: "마감",
          width: "72px",
          render: () => '<button type="button" class="mini-btn subtle table-action-btn">마감</button>'
        },
        {
          label: "출력",
          width: "72px",
          render: () => '<button type="button" class="mini-btn table-action-btn">출력</button>'
        }
      ],
      reviewerRows
    );
    renderTablePagination(statusReviewerGrid, true);
  }

  function renderStatusProgressTabs() {
    if (!statusProgressTabs) {
      return;
    }

    statusProgressTabs.innerHTML = statusProgressTabOptions
      .map(
        (tab) => `
          <button
            type="button"
            class="assignment-stage-tab ${activeStatusProgressType === tab.key ? "active" : ""}"
            data-status-progress-tab="${tab.key}"
          >
            ${escapeHtml(tab.label)}
          </button>
        `
      )
      .join("");
  }

  function renderStatusProgressGrid() {
    if (!statusProgressGrid) {
      return;
    }

    const progressRows = buildStatusProgressRows();
    const columns = [{ label: "순번", width: "64px", render: (_, rowIndex) => rowIndex + 1 }];

    if (progressRows.showTrackColumn) {
      columns.push({ label: "전형", width: "200px", key: "track" });
    }

    columns.push(
      { label: progressRows.label, width: "260px", key: "label" },
      { label: "대상자수", width: "96px", render: (row) => `${row.totalCount}명` },
      { label: "평가대기", width: "96px", render: (row) => `${row.pendingCount}명` },
      { label: "평가진행", width: "96px", render: (row) => `${row.inProgressCount}명` },
      { label: "평가완료", width: "96px", render: (row) => `${row.completeCount}명` },
      { label: "진행률", width: "110px", render: (row) => renderStatusProgressBar(row.progressRate) }
    );

    statusProgressGrid.innerHTML = buildStatusTableMarkup(columns, progressRows.rows);
    renderTablePagination(statusProgressGrid, true);
  }

  function renderStatusViews() {
    renderStatusAssignmentTabs();
    renderStatusAssignmentGrid();
    renderStatusReviewerTabs();
    renderStatusReviewerGrid();
    renderStatusProgressTabs();
    renderStatusProgressGrid();
  }

  function getResultTone(label) {
    if (label === "최종 적격" || label === "적격" || label === "평가완료") {
      return "good";
    }
    if (label === "평가진행" || label === "산출 중") {
      return "info";
    }
    if (label === "보완요청" || label === "이견" || label === "재검토" || label === "위원회 검토") {
      return "warn";
    }
    return "";
  }

  function renderResultPill(label) {
    const safeLabel = escapeHtml(label || "-");
    const tone = getResultTone(label);
    return `<span class="review-pill ${tone}">${safeLabel}</span>`;
  }

  function formatResultTimestamp(applicantIndex, stageNumber) {
    const day = String(3 + ((applicantIndex + stageNumber * 2) % 13)).padStart(2, "0");
    const hour = String(9 + ((applicantIndex + stageNumber) % 8)).padStart(2, "0");
    const minute = String((applicantIndex * 11 + stageNumber * 7) % 60).padStart(2, "0");
    return `2026-03-${day} ${hour}:${minute}`;
  }

  function getApplicantStageResultSnapshot(applicantNumber, stageNumber) {
    const applicantIndex = Math.max(
      0,
      applicantRegistry.findIndex((item) => item.applicantNumber === applicantNumber)
    );
    const stageRows = getStatusAssignmentSourceRows(stageNumber);
    const assignmentRow =
      stageRows.find((row) => row.applicantNumber === applicantNumber) ||
      createAssignmentStageRow(getApplicantByNumber(applicantNumber) || applicantRegistry[0] || {}, applicantIndex);
    const evaluationSnapshot = getApplicantEvaluationSnapshot(applicantNumber);
    const stageCursor = (applicantIndex % assignmentStageCount) + 1;
    const reviewerIds = getAssignmentRowEvaluators(assignmentRow).filter(Boolean);

    let status = "평가완료";
    if (stageNumber > stageCursor) {
      status = "평가대기";
    } else if (stageNumber === stageCursor) {
      status = evaluationSnapshot.status;
    }

    const reviewerResults = ["-", "-", "-"];

    if (status === "평가완료") {
      reviewerIds.forEach((reviewerId, reviewerIndex) => {
        if (!reviewerId) {
          return;
        }
        reviewerResults[reviewerIndex] = resultDecisionPool[
          (applicantIndex + stageNumber + reviewerIndex * 2) % resultDecisionPool.length
        ];
      });
      if (reviewerResults[1] !== "-" && (applicantIndex + stageNumber) % 5 === 0) {
        reviewerResults[1] = reviewerResults[0] === "적격" ? "보완요청" : "적격";
      }
    } else if (status === "평가진행") {
      if (reviewerIds[0]) {
        reviewerResults[0] = resultDecisionPool[(applicantIndex + stageNumber) % resultDecisionPool.length];
      }
      if (reviewerIds[1]) {
        reviewerResults[1] = "검토중";
      }
      if (reviewerIds[2]) {
        reviewerResults[2] = "대기";
      }
    }

    const completedResults = reviewerResults.filter((item) => ["적격", "보완요청", "부적격"].includes(item));
    const uniqueResults = [...new Set(completedResults)];

    let stageResult = "대기";
    if (status === "평가진행") {
      stageResult = "진행중";
    } else if (status === "평가완료") {
      if (completedResults.includes("부적격")) {
        stageResult = "재검토";
      } else if (uniqueResults.length > 1) {
        stageResult = "이견";
      } else if (completedResults.includes("보완요청")) {
        stageResult = "보완요청";
      } else {
        stageResult = "적격";
      }
    }

    const progressRate =
      status === "평가완료" ? 100 : status === "평가진행" ? evaluationSnapshot.progressRate : 0;

    return {
      stageNumber,
      status,
      progressRate,
      reviewer1Id: assignmentRow.evaluator1 || "",
      reviewer2Id: assignmentRow.evaluator2 || "",
      reviewer3Id: assignmentRow.evaluator3 || "",
      reviewer1Result: reviewerResults[0],
      reviewer2Result: reviewerResults[1],
      reviewer3Result: reviewerResults[2],
      stageResult,
      completedAt: status === "평가완료" ? formatResultTimestamp(applicantIndex, stageNumber) : "-",
      requiresReview: stageResult === "재검토" || stageResult === "이견"
    };
  }

  function buildResultInquiryStageRows(stageNumber) {
    return getStatusAssignmentSourceRows(stageNumber).map((row) => {
      const applicant = getApplicantByNumber(row.applicantNumber) || {};
      const stageSnapshot = getApplicantStageResultSnapshot(row.applicantNumber, stageNumber);
      return {
        ...row,
        major: applicant.major || "-",
        status: stageSnapshot.status,
        reviewer1Result: stageSnapshot.reviewer1Result,
        reviewer2Result: stageSnapshot.reviewer2Result,
        reviewer3Result: stageSnapshot.reviewer3Result,
        stageResult: stageSnapshot.stageResult,
        completedAt: stageSnapshot.completedAt,
        progressRate: stageSnapshot.progressRate
      };
    });
  }

  function buildResultInquiryFinalRows() {
    return applicantRegistry.map((applicant) => {
      const stageSnapshots = Array.from({ length: assignmentStageCount }, (_, index) =>
        getApplicantStageResultSnapshot(applicant.applicantNumber, index + 1)
      );
      const completedCount = stageSnapshots.filter((item) => item.status === "평가완료").length;
      const inProgressStage = stageSnapshots.find((item) => item.status === "평가진행");
      const progressRate = Math.round(
        (completedCount * 100 + (inProgressStage ? inProgressStage.progressRate : 0)) / assignmentStageCount
      );

      let finalResult = "산출 대기";
      if (completedCount === assignmentStageCount) {
        if (stageSnapshots.some((item) => item.stageResult === "재검토" || item.stageResult === "이견")) {
          finalResult = "위원회 검토";
        } else if (stageSnapshots.some((item) => item.stageResult === "보완요청")) {
          finalResult = "보완요청";
        } else {
          finalResult = "최종 적격";
        }
      } else if (inProgressStage) {
        finalResult = "산출 중";
      }

      return {
        ...applicant,
        stage1: stageSnapshots[0].stageResult,
        stage2: stageSnapshots[1].stageResult,
        stage3: stageSnapshots[2].stageResult,
        stage4: stageSnapshots[3].stageResult,
        stage5: stageSnapshots[4].stageResult,
        completedCount,
        progressRate,
        finalResult,
        finalizedAt: completedCount === assignmentStageCount ? stageSnapshots[4].completedAt : "-"
      };
    });
  }

  function renderResultInquiryTabs() {
    if (!resultInquiryTabs) {
      return;
    }

    resultInquiryTabs.innerHTML = resultInquiryTabOptions
      .map(
        (tab) => `
          <button
            type="button"
            class="assignment-stage-tab ${activeResultInquiryTab === tab.key ? "active" : ""}"
            data-result-inquiry-tab="${escapeHtml(tab.key)}"
          >
            ${escapeHtml(tab.label)}
          </button>
        `
      )
      .join("");
  }

  function renderResultInquirySummary() {
    if (!resultInquirySummary) {
      return;
    }

    const summaryItems =
      activeResultInquiryTab === "final"
        ? (() => {
            const rows = buildResultInquiryFinalRows();
            const readyCount = rows.filter((row) => row.finalResult === "최종 적격").length;
            const reviewCount = rows.filter((row) => row.finalResult === "위원회 검토").length;
            const supplementCount = rows.filter((row) => row.finalResult === "보완요청").length;
            const pendingCount = rows.filter((row) => row.finalResult === "산출 대기" || row.finalResult === "산출 중").length;
            return [
              { label: "조회 건수", value: `${rows.length}건` },
              { label: "최종 적격", value: `${readyCount}건` },
              { label: "위원회 검토", value: `${reviewCount}건` },
              { label: "보완/산출 대기", value: `${supplementCount + pendingCount}건` }
            ];
          })()
        : (() => {
            const stageNumber = Number(activeResultInquiryTab.replace("stage-", ""));
            const rows = buildResultInquiryStageRows(stageNumber);
            const completeCount = rows.filter((row) => row.status === "평가완료").length;
            const progressCount = rows.filter((row) => row.status === "평가진행").length;
            const reviewCount = rows.filter((row) => row.stageResult === "재검토" || row.stageResult === "이견").length;
            const supplementCount = rows.filter((row) => row.stageResult === "보완요청").length;
            return [
              { label: "조회 건수", value: `${rows.length}건` },
              { label: "평가완료", value: `${completeCount}건` },
              { label: "평가진행", value: `${progressCount}건` },
              { label: "이견/보완", value: `${reviewCount + supplementCount}건` }
            ];
          })();

    resultInquirySummary.innerHTML = summaryItems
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

  function renderResultInquiryGrid() {
    if (!resultInquiryGrid) {
      return;
    }

    if (activeResultInquiryTab === "final") {
      const finalRows = buildResultInquiryFinalRows();
      const columns = [
        { label: "순번", width: "64px", render: (_, rowIndex) => rowIndex + 1 },
        { label: "전형", width: "180px", key: "track" },
        { label: "지원자구분", width: "210px", key: "category" },
        { label: "모집단위", width: "160px", key: "division" },
        { label: "전공", width: "140px", key: "major" },
        { label: "수험번호", width: "110px", key: "applicantNumber" },
        { label: "성명", width: "100px", key: "name" },
        { label: "1단계", width: "96px", render: (row) => renderResultPill(row.stage1) },
        { label: "2단계", width: "96px", render: (row) => renderResultPill(row.stage2) },
        { label: "3단계", width: "96px", render: (row) => renderResultPill(row.stage3) },
        { label: "4단계", width: "96px", render: (row) => renderResultPill(row.stage4) },
        { label: "5단계", width: "96px", render: (row) => renderResultPill(row.stage5) },
        { label: "진행률", width: "210px", render: (row) => renderStatusProgressBar(row.progressRate) },
        { label: "최종결과", width: "128px", render: (row) => renderResultPill(row.finalResult) },
        {
          label: "상세",
          width: "72px",
          render: (row) =>
            `<button type="button" class="mini-btn table-action-btn" data-open-result-detail="${escapeHtml(
              row.applicantNumber
            )}" data-result-detail-tab="final">상세</button>`
        }
      ];

      resultInquiryGrid.innerHTML = buildStatusTableMarkup(columns, finalRows);
      renderTablePagination(resultInquiryGrid, true);
      return;
    }

    const stageNumber = Number(activeResultInquiryTab.replace("stage-", ""));
    const rows = buildResultInquiryStageRows(stageNumber);
    const columns = [
      { label: "순번", width: "64px", render: (_, rowIndex) => rowIndex + 1 },
      { label: "전형", width: "180px", key: "track" },
      { label: "지원자구분", width: "210px", key: "category" },
      { label: "모집단위", width: "160px", key: "division" },
      { label: "전공", width: "140px", key: "major" },
      { label: "수험번호", width: "110px", key: "applicantNumber" },
      { label: "성명", width: "100px", key: "name" },
      { label: "평가상태", width: "110px", render: (row) => renderResultPill(row.status) },
      { label: "평가자1 결과", width: "110px", key: "reviewer1Result" },
      { label: "평가자2 결과", width: "110px", key: "reviewer2Result" },
      { label: "평가자3 결과", width: "110px", key: "reviewer3Result" },
      { label: "단계결과", width: "110px", render: (row) => renderResultPill(row.stageResult) },
      {
        label: "상세",
        width: "72px",
        render: (row) =>
          `<button type="button" class="mini-btn table-action-btn" data-open-result-detail="${escapeHtml(
            row.applicantNumber
          )}" data-result-detail-tab="${escapeHtml(activeResultInquiryTab)}">상세</button>`
      }
    ];

    resultInquiryGrid.innerHTML = buildStatusTableMarkup(columns, rows);
    renderTablePagination(resultInquiryGrid, true);
  }

  function buildResultInquiryDetailTableMarkup(applicantNumber) {
    const rows = Array.from({ length: assignmentStageCount }, (_, index) =>
      getApplicantStageResultSnapshot(applicantNumber, index + 1)
    );
    const columns = [
      { label: "단계", width: "76px", render: (row) => `${row.stageNumber}단계` },
      { label: "평가상태", width: "110px", render: (row) => renderResultPill(row.status) },
      { label: "평가자1 ID", width: "100px", key: "reviewer1Id" },
      { label: "평가자1 결과", width: "110px", key: "reviewer1Result" },
      { label: "평가자2 ID", width: "100px", key: "reviewer2Id" },
      { label: "평가자2 결과", width: "110px", key: "reviewer2Result" },
      { label: "평가자3 ID", width: "100px", key: "reviewer3Id" },
      { label: "평가자3 결과", width: "110px", key: "reviewer3Result" },
      { label: "단계결과", width: "110px", render: (row) => renderResultPill(row.stageResult) },
      { label: "판정일시", width: "136px", key: "completedAt" }
    ];
    return buildStatusTableMarkup(columns, rows);
  }

  function openResultInquiryDetailModal(applicantNumber) {
    const applicant = getApplicantByNumber(applicantNumber);
    if (!applicant) {
      return;
    }

    const finalRow = buildResultInquiryFinalRows().find((row) => row.applicantNumber === applicantNumber);
    openStatusDetailModal({
      title: `${applicant.name} 평가결과 상세`,
      description: `${applicant.applicantNumber} 지원자의 단계별 평가결과와 최종 판정 상태를 확인합니다.`,
      summaryItems: [
        { label: "전형", value: applicant.track },
        { label: "지원자구분", value: applicant.category },
        { label: "모집단위", value: applicant.division },
        { label: "최종결과", value: finalRow?.finalResult || "산출 대기" }
      ],
      tableMarkup: buildResultInquiryDetailTableMarkup(applicantNumber),
      disableTableTools: true,
      enableTablePagination: false,
      compactLayout: true
    });
  }

  function buildResultDownloadArtifacts() {
    const finalRows = buildResultInquiryFinalRows();
    const reviewerRows = buildStatusReviewerRows(assignmentStageCount);
    return [
      {
        id: "final-summary",
        name: "지원자별 최종결과 요약",
        scope: "전체 지원자",
        format: "CSV",
        count: finalRows.length,
        generatedAt: "2026-03-16 14:20",
        owner: "운영자 김하영"
      },
      {
        id: "stage-breakdown",
        name: "단계별 평가결과 상세",
        scope: "1~5단계 전체",
        format: "CSV",
        count: finalRows.length * assignmentStageCount,
        generatedAt: "2026-03-16 14:18",
        owner: "운영자 김하영"
      },
      {
        id: "reviewer-performance",
        name: "평가위원별 결과 집계",
        scope: "평가위원 전체",
        format: "CSV",
        count: reviewerRows.length,
        generatedAt: "2026-03-16 14:12",
        owner: "운영자 김하영"
      },
      {
        id: "notification-package",
        name: "결과 통지 패키지",
        scope: "최종판정 대상자",
        format: "TXT",
        count: finalRows.filter((row) => row.finalResult !== "산출 대기" && row.finalResult !== "산출 중").length,
        generatedAt: "2026-03-16 14:05",
        owner: "운영자 김하영"
      }
    ];
  }

  function renderResultDownloadSummary() {
    if (!resultDownloadSummary) {
      return;
    }

    const artifacts = buildResultDownloadArtifacts();
    const finalRows = buildResultInquiryFinalRows();
    const completedRows = finalRows.filter((row) => row.finalResult !== "산출 대기" && row.finalResult !== "산출 중").length;
    const latestArtifact = artifacts[0]?.generatedAt || "-";
    const csvCount = artifacts.filter((item) => item.format === "CSV").length;

    resultDownloadSummary.innerHTML = [
      { label: "다운로드 가능 산출물", value: `${artifacts.length}종` },
      { label: "결과 확정 대상자", value: `${completedRows}명` },
      { label: "CSV 산출물", value: `${csvCount}종` },
      { label: "최근 생성", value: latestArtifact }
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

  function renderResultDownloadGrid() {
    if (!resultDownloadGrid) {
      return;
    }

    const artifacts = buildResultDownloadArtifacts();
    const columns = [
      { label: "순번", width: "64px", render: (_, rowIndex) => rowIndex + 1 },
      { label: "산출물명", width: "220px", key: "name" },
      { label: "포함 범위", width: "180px", key: "scope" },
      { label: "포맷", width: "88px", key: "format" },
      { label: "대상 건수", width: "110px", render: (row) => `${row.count}건` },
      { label: "최근 생성일시", width: "140px", key: "generatedAt" },
      { label: "생성자", width: "120px", key: "owner" },
      {
        label: "다운로드",
        width: "84px",
        render: (row) =>
          `<button type="button" class="mini-btn success table-action-btn" data-download-result-artifact="${escapeHtml(
            row.id
          )}">다운로드</button>`
      }
    ];

    resultDownloadGrid.innerHTML = buildStatusTableMarkup(columns, artifacts);
    renderTablePagination(resultDownloadGrid, true);
  }

  function triggerResultArtifactDownload(fileName, content, mimeType = "text/plain;charset=utf-8") {
    const blob = new Blob([content], { type: mimeType });
    const objectUrl = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => window.URL.revokeObjectURL(objectUrl), 0);
  }

  function buildCsvContent(headers, rows) {
    const escapeCell = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
    return [headers.map(escapeCell).join(","), ...rows.map((row) => row.map(escapeCell).join(","))].join("\n");
  }

  function downloadResultArtifact(artifactId) {
    const finalRows = buildResultInquiryFinalRows();
    const todayStamp = "20260316";

    if (artifactId === "all") {
      const artifacts = buildResultDownloadArtifacts();
      const manifest = artifacts
        .map((artifact, index) => `${index + 1}. ${artifact.name} / ${artifact.scope} / ${artifact.format} / ${artifact.generatedAt}`)
        .join("\n");
      triggerResultArtifactDownload(`평가산출물_일괄목록_${todayStamp}.txt`, manifest);
      return;
    }

    if (artifactId === "final-summary") {
      const content = buildCsvContent(
        ["전형", "지원자구분", "모집단위", "전공", "수험번호", "성명", "1단계", "2단계", "3단계", "4단계", "5단계", "최종결과"],
        finalRows.map((row) => [
          row.track,
          row.category,
          row.division,
          row.major,
          row.applicantNumber,
          row.name,
          row.stage1,
          row.stage2,
          row.stage3,
          row.stage4,
          row.stage5,
          row.finalResult
        ])
      );
      triggerResultArtifactDownload(`지원자별_최종결과_${todayStamp}.csv`, content, "text/csv;charset=utf-8");
      return;
    }

    if (artifactId === "stage-breakdown") {
      const stageRows = finalRows.flatMap((row) =>
        Array.from({ length: assignmentStageCount }, (_, index) => {
          const snapshot = getApplicantStageResultSnapshot(row.applicantNumber, index + 1);
          return [
            `${index + 1}단계`,
            row.track,
            row.category,
            row.division,
            row.major,
            row.applicantNumber,
            row.name,
            snapshot.reviewer1Id,
            snapshot.reviewer1Result,
            snapshot.reviewer2Id,
            snapshot.reviewer2Result,
            snapshot.reviewer3Id,
            snapshot.reviewer3Result,
            snapshot.stageResult,
            snapshot.completedAt
          ];
        })
      );
      const content = buildCsvContent(
        [
          "단계",
          "전형",
          "지원자구분",
          "모집단위",
          "전공",
          "수험번호",
          "성명",
          "평가자1 ID",
          "평가자1 결과",
          "평가자2 ID",
          "평가자2 결과",
          "평가자3 ID",
          "평가자3 결과",
          "단계결과",
          "판정일시"
        ],
        stageRows
      );
      triggerResultArtifactDownload(`단계별_평가결과_${todayStamp}.csv`, content, "text/csv;charset=utf-8");
      return;
    }

    if (artifactId === "reviewer-performance") {
      const reviewerRows = buildStatusReviewerRows(assignmentStageCount);
      const content = buildCsvContent(
        ["평가위원 ID", "평가위원명", "배정건수", "평가대기", "평가진행", "평가완료", "진행률", "상태", "총 평가 시간", "건당 평가 시간"],
        reviewerRows.map((row) => [
          row.reviewerId,
          row.reviewerName,
          row.assignedCount,
          row.pendingCount,
          row.inProgressCount,
          row.completeCount,
          `${row.progressRate}%`,
          row.statusLabel,
          formatMinutesDuration(row.totalMinutes),
          formatMinutesDuration(row.averageMinutes)
        ])
      );
      triggerResultArtifactDownload(`평가위원별_집계_${todayStamp}.csv`, content, "text/csv;charset=utf-8");
      return;
    }

    if (artifactId === "notification-package") {
      const content = finalRows
        .filter((row) => row.finalResult !== "산출 대기" && row.finalResult !== "산출 중")
        .map((row) => `${row.applicantNumber} ${row.name} / ${row.finalResult}`)
        .join("\n");
      triggerResultArtifactDownload(`결과통지_패키지_${todayStamp}.txt`, content);
    }
  }

  function renderResultViews() {
    renderResultInquiryTabs();
    renderResultInquirySummary();
    renderResultInquiryGrid();
    renderResultDownloadSummary();
    renderResultDownloadGrid();
  }

  function renderSubmissionDocTypeCards(options = {}) {
    if (!submissionDocTypeCards) {
      return;
    }
    const { focusIndex = null, scrollToTop = false, scrollToBottom = false } = options;
    if (!submissionDraftDocumentTypes.length) {
      submissionDraftDocumentTypes = [""];
    }
    submissionDocTypeCards.innerHTML = submissionDraftDocumentTypes
      .map(
        (type, index) => `
          <article class="submission-type-card">
            <strong class="submission-type-label">서류 종류 ${index + 1}</strong>
            <input
              type="text"
              class="submission-type-input"
              value="${escapeHtml(type)}"
              placeholder="서류명을 입력하세요"
              data-submission-doc-type-input="${index}"
            />
            <div class="submission-type-card-actions">
              <button
                type="button"
                class="mini-btn"
                data-move-submission-doc-type="up"
                data-submission-doc-type-index="${index}"
                ${index === 0 ? "disabled" : ""}
              >
                위로
              </button>
              <button
                type="button"
                class="mini-btn"
                data-move-submission-doc-type="down"
                data-submission-doc-type-index="${index}"
                ${index === submissionDraftDocumentTypes.length - 1 ? "disabled" : ""}
              >
                아래로
              </button>
              <button type="button" class="mini-btn" data-remove-submission-doc-type="${index}">삭제</button>
            </div>
          </article>
        `
        )
        .join("");

    if (scrollToTop) {
      submissionDocTypeCards.scrollTop = 0;
    }
    if (scrollToBottom) {
      submissionDocTypeCards.scrollTop = submissionDocTypeCards.scrollHeight;
    }
    if (focusIndex !== null) {
      const targetInput = submissionDocTypeCards.querySelector(
        `[data-submission-doc-type-input="${focusIndex}"]`
      );
      if (targetInput) {
        targetInput.focus();
        targetInput.select();
      }
    }
  }

  function openSubmissionSettingsModal() {
    if (!submissionSettingsModal) {
      return;
    }
    submissionDraftDocumentTypes = submissionDocumentTypes.slice();
    renderSubmissionDocTypeCards({ scrollToTop: true });
    submissionSettingsModal.classList.remove("hidden");
    submissionSettingsModal.setAttribute("aria-hidden", "false");
    syncModalState();
  }

  function closeSubmissionSettingsModal() {
    if (!submissionSettingsModal) {
      return;
    }
    submissionSettingsModal.classList.add("hidden");
    submissionSettingsModal.setAttribute("aria-hidden", "true");
    syncModalState();
  }

  function saveSubmissionDocumentTypes() {
    const nextTypes = submissionDraftDocumentTypes
      .map((type) => String(type || "").trim())
      .filter(Boolean)
      .filter((type, index, list) => list.indexOf(type) === index);

    if (!nextTypes.length) {
      submissionDraftDocumentTypes = [""];
      renderSubmissionDocTypeCards();
      return;
    }

    submissionDocumentTypes = nextTypes;
    syncSubmissionDocuments();
    renderSubmissionDocumentGrid();
    closeSubmissionSettingsModal();
  }

  function resetSubmissionUploadModal() {
    if (!submissionUploadInput || !submissionUploadFileName || !submissionUploadSubmit) {
      return;
    }
    submissionUploadInput.value = "";
    submissionUploadFileName.textContent = "선택된 파일이 없습니다.";
    submissionUploadSubmit.disabled = true;
  }

  function openSubmissionUploadModal() {
    if (!submissionUploadModal) {
      return;
    }
    submissionUploadModal.classList.remove("hidden");
    submissionUploadModal.setAttribute("aria-hidden", "false");
    syncModalState();
  }

  function closeSubmissionUploadModal() {
    if (!submissionUploadModal) {
      return;
    }
    submissionUploadModal.classList.add("hidden");
    submissionUploadModal.setAttribute("aria-hidden", "true");
    resetSubmissionUploadModal();
    syncModalState();
  }

  function applySubmissionUploadBatch(fileName) {
    submissionUploadBatchCount += 1;
    syncSubmissionDocuments();

    submissionApplicants.forEach((applicant, applicantIndex) => {
      submissionDocumentTypes.forEach((type, typeIndex) => {
        if (applicant.documents[type] === "Y") {
          return;
        }
        const seed =
          Number(applicant.applicantNumber.slice(-2)) +
          applicantIndex +
          typeIndex +
          submissionUploadBatchCount +
          type.length;
        if (seed % 3 !== 1) {
          applicant.documents[type] = "Y";
        }
      });
    });

    renderSubmissionDocumentGrid();
  }

  function resetAdditionalSubmissionUploadModal() {
    if (!additionalSubmissionUploadInput || !additionalSubmissionUploadFileName || !additionalSubmissionUploadSubmit) {
      return;
    }
    additionalSubmissionUploadInput.value = "";
    additionalSubmissionUploadFileName.textContent = "선택된 파일이 없습니다.";
    additionalSubmissionUploadSubmit.disabled = true;
    additionalSubmissionUploadSubmit.textContent = "업로드";
  }

  function openAdditionalSubmissionUploadModal() {
    if (!additionalSubmissionUploadModal) {
      return;
    }
    resetAdditionalSubmissionUploadModal();
    additionalSubmissionUploadModal.classList.remove("hidden");
    additionalSubmissionUploadModal.setAttribute("aria-hidden", "false");
    renderAdditionalSubmissionUploadResults();
    syncModalState();
  }

  function closeAdditionalSubmissionUploadModal() {
    if (!additionalSubmissionUploadModal) {
      return;
    }
    additionalSubmissionUploadModal.classList.add("hidden");
    additionalSubmissionUploadModal.setAttribute("aria-hidden", "true");
    resetAdditionalSubmissionUploadModal();
    syncModalState();
  }

  async function applyAdditionalSubmissionUploadBatch(file) {
    const entryNames = await getZipEntryNames(file);
    const nextIndexesByApplicant = {};
    const results = [];

    entryNames.forEach((entryPath) => {
      const originalName = String(entryPath).split("/").pop() || "";
      if (!originalName) {
        return;
      }
      if (!/\.pdf$/i.test(originalName)) {
        results.push({
          status: "skipped",
          originalName,
          reason: "처리 대상 아님",
          detail: "PDF 파일만 추가서류 등록 대상으로 처리합니다."
        });
        return;
      }

      const fileNameMatch = originalName.match(/^(\d{8})_추가서류(?:\d+)?\.pdf$/i);
      if (!fileNameMatch) {
        results.push({
          status: "skipped",
          originalName,
          reason: "파일명 규칙 불일치",
          detail: "`수험번호_추가서류.pdf` 형식의 파일만 자동 넘버링됩니다."
        });
        return;
      }

      const applicantNumber = fileNameMatch[1];
      const applicant = getApplicantByNumber(applicantNumber);
      if (!applicant) {
        results.push({
          status: "skipped",
          originalName,
          reason: "지원자 미존재",
          detail: `${applicantNumber} 수험번호와 일치하는 지원자 데이터를 찾지 못했습니다.`
        });
        return;
      }

      const previousIndex =
        nextIndexesByApplicant[applicantNumber] !== undefined
          ? nextIndexesByApplicant[applicantNumber]
          : getMaxAdditionalSubmissionIndex(applicantNumber);
      const nextIndex = previousIndex + 1;
      const savedName = `${applicantNumber}_추가서류${nextIndex}.pdf`;

      nextIndexesByApplicant[applicantNumber] = nextIndex;
      if (!submissionAdditionalDocuments[applicantNumber]) {
        submissionAdditionalDocuments[applicantNumber] = [];
      }
      submissionAdditionalDocuments[applicantNumber].push(savedName);
      results.push({
        status: "saved",
        originalName,
        savedName,
        applicantNumber,
        applicantName: applicant.name,
        previousCount: nextIndex - 1
      });
    });

    if (!results.length) {
      results.push({
        status: "skipped",
        originalName: file.name,
        reason: "등록 대상 없음",
        detail: "ZIP 내부에서 처리 가능한 PDF 파일명을 찾지 못했습니다."
      });
    }

    additionalSubmissionUploadSourceName = file.name;
    additionalSubmissionUploadHistory = results;
    renderAdditionalSubmissionUploadResults();
    resetAdditionalSubmissionUploadModal();
  }

  function getImmigrationReviewCase(caseId) {
    return immigrationReviewCases.find((item) => item.id === caseId) || immigrationReviewCases[0] || null;
  }

  function getReviewSeverityClass(severity) {
    if (severity === "warn") {
      return "warn";
    }
    if (severity === "info") {
      return "info";
    }
    return "good";
  }

  function getReviewIssueBadge(reviewCase) {
    if (reviewCase?.issueBadge) {
      return reviewCase.issueBadge;
    }
    return getReviewIssueLabel(reviewCase?.issueType);
  }

  function getReviewSummaryType(reviewCase) {
    if (reviewCase?.summaryType) {
      return reviewCase.summaryType;
    }
    if (reviewCase?.issueType === "duplicate") {
      return "duplicate";
    }
    return "arrival";
  }

  function getReviewIssueLabel(issueType) {
    if (issueType === "mismatch") {
      return "날짜 상이";
    }
    if (issueType === "missing") {
      return "입국일 확인";
    }
    return "기간 중복";
  }

  function getImmigrationReviewSummaryCards() {
    const arrivalCheckCount = immigrationReviewCases.filter((item) => getReviewSummaryType(item) === "arrival").length;
    const departureCheckCount = immigrationReviewCases.filter((item) => getReviewSummaryType(item) === "departure").length;
    const duplicateCount = immigrationReviewCases.filter((item) => getReviewSummaryType(item) === "duplicate").length;
    return [
      { label: "검토 필요", value: `${immigrationReviewCases.length}건` },
      { label: "입국일 확인", value: `${arrivalCheckCount}건` },
      { label: "출국일 확인", value: `${departureCheckCount}건` },
      { label: "기간 중복", value: `${duplicateCount}건` }
    ];
  }

  function syncImmigrationReviewButtons() {
    immigrationReviewOpenButtons.forEach((button) => {
      button.textContent = `검증 ${immigrationReviewCases.length}건`;
    });
  }

  function resetImmigrationReviewDraft(caseId = activeImmigrationReviewCaseId) {
    const reviewCase = getImmigrationReviewCase(caseId);
    const detail = reviewCase && immigrationDetailData[reviewCase.detailKey];
    immigrationReviewDraftRecords = (detail?.records || []).map((record) => ({ ...record }));
  }

  function getReviewRecords(reviewCase) {
    if (reviewCase.id === activeImmigrationReviewCaseId && immigrationReviewDraftRecords.length) {
      return immigrationReviewDraftRecords;
    }
    return immigrationDetailData[reviewCase.detailKey]?.records || [];
  }

  function normalizePdfText(value) {
    const replacements = [
      ["출국일", "Departure"],
      ["입국일", "Arrival"],
      ["발급일", "Issued"],
      ["비고", "Note"],
      ["확인번호", "Ref"],
      ["날짜 수정 후 재제출", "Resubmitted after date correction"],
      ["재제출 출입국사실증명서", "Resubmitted immigration record"],
      ["출입국사실증명서 / 배우자", "Immigration record / spouse"],
      ["초기 제출본", "Initial submission"],
      ["재발급 제출본", "Reissued submission"],
      ["날짜 확대 보기", "Date zoom"],
      ["가시 판독 후보", "Candidate"],
      ["검토 필요", "Needs review"],
      ["하단 날짜 일부 가림", "Date partly hidden"],
      ["제출본", "Submitted copy"],
      ["보완 제출본", "Revised copy"]
    ];
    let text = String(value || "");
    replacements.forEach(([source, target]) => {
      text = text.replaceAll(source, target);
    });
    return text.replace(/[^\x20-\x7E]/g, " ").replace(/\s+/g, " ").trim() || "-";
  }

  function splitPdfLine(value, maxLength = 76) {
    const safe = normalizePdfText(value);
    if (safe.length <= maxLength) {
      return [safe];
    }

    const words = safe.split(" ");
    const lines = [];
    let current = "";

    words.forEach((word) => {
      const next = current ? `${current} ${word}` : word;
      if (next.length <= maxLength) {
        current = next;
        return;
      }
      if (current) {
        lines.push(current);
      }
      if (word.length <= maxLength) {
        current = word;
        return;
      }
      for (let index = 0; index < word.length; index += maxLength) {
        lines.push(word.slice(index, index + maxLength));
      }
      current = "";
    });

    if (current) {
      lines.push(current);
    }

    return lines.length ? lines : ["-"];
  }

  function escapePdfText(value) {
    return normalizePdfText(value)
      .replaceAll("\\", "\\\\")
      .replaceAll("(", "\\(")
      .replaceAll(")", "\\)");
  }

  function paginatePdfLines(lines, pageSize = 34) {
    const pages = [];
    for (let index = 0; index < lines.length; index += pageSize) {
      pages.push(lines.slice(index, index + pageSize));
    }
    return pages.length ? pages : [["No preview available."]];
  }

  function buildReviewPdfPages(reviewCase) {
    const rawLines = [
      "U-Pass Immigration Review",
      `Applicant No: ${reviewCase.applicantNumber}`,
      `Track: ${normalizePdfText(reviewCase.track)}`,
      `Issue: ${normalizePdfText(getReviewIssueBadge(reviewCase))}`,
      `Target: ${normalizePdfText(reviewCase.target)}`,
      ""
    ];

    reviewCase.documents.forEach((documentItem, documentIndex) => {
      rawLines.push(`Document ${documentIndex + 1}: ${normalizePdfText(documentItem.fileName)}`);
      rawLines.push(`Period: ${normalizePdfText(documentItem.period)}`);
      rawLines.push(`Sheet: ${normalizePdfText(documentItem.pages)}`);
      rawLines.push("");

      documentItem.previewPages.forEach((page, pageIndex) => {
        rawLines.push(`Preview ${pageIndex + 1}: ${normalizePdfText(page.title)}`);
        rawLines.push(`Subtitle: ${normalizePdfText(page.subtitle)}`);
        page.lines.forEach((line, lineIndex) => {
          rawLines.push(`Data ${lineIndex + 1}: ${normalizePdfText(line)}`);
        });
        page.highlights.forEach((item, highlightIndex) => {
          rawLines.push(`Note ${highlightIndex + 1}: ${normalizePdfText(item)}`);
        });
        rawLines.push("");
      });
    });

    return paginatePdfLines(rawLines.flatMap((line) => splitPdfLine(line)));
  }

  function createPdfBlobUrl(pageSets) {
    const objects = [];
    const reserveObject = () => {
      objects.push("");
      return objects.length;
    };
    const setObject = (id, content) => {
      objects[id - 1] = content;
    };
    const catalogId = reserveObject();
    const pagesId = reserveObject();
    const fontId = reserveObject();
    const pageIds = [];

    pageSets.forEach((pageLines) => {
      const contentId = reserveObject();
      const pageId = reserveObject();
      const streamCommands = ["BT", "/F1 12 Tf", "42 798 Td"];

      pageLines.forEach((line, lineIndex) => {
        if (lineIndex === 0) {
          streamCommands.push("/F1 15 Tf");
        } else if (lineIndex === 1) {
          streamCommands.push("/F1 12 Tf");
        }
        streamCommands.push(`(${escapePdfText(line)}) Tj`);
        streamCommands.push("0 -18 Td");
      });
      streamCommands.push("ET");

      const stream = streamCommands.join("\n");
      setObject(contentId, `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
      setObject(
        pageId,
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      pageIds.push(pageId);
    });

    setObject(fontId, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
    setObject(pagesId, `<< /Type /Pages /Count ${pageIds.length} /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] >>`);
    setObject(catalogId, `<< /Type /Catalog /Pages ${pagesId} 0 R >>`);

    let pdf = "%PDF-1.4\n";
    const offsets = [0];

    objects.forEach((objectBody, index) => {
      offsets.push(pdf.length);
      pdf += `${index + 1} 0 obj\n${objectBody}\nendobj\n`;
    });

    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += "0000000000 65535 f \n";
    offsets.slice(1).forEach((offset) => {
      pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
    });
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

    return URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
  }

  function getReviewPdfUrl(reviewCase) {
    if (!reviewCase) {
      return "";
    }
    if (!reviewPdfUrlCache[reviewCase.id]) {
      reviewPdfUrlCache[reviewCase.id] = createPdfBlobUrl(buildReviewPdfPages(reviewCase));
    }
    return reviewPdfUrlCache[reviewCase.id];
  }

  function getReviewRecordState(reviewCase, index, record) {
    if (!record.departure && !record.arrival) {
      return { label: "제외", tone: "good" };
    }
    if (!record.departure || !record.arrival) {
      return { label: "날짜 필요", tone: "warn" };
    }
    if (calculateStayDays(record.departure, record.arrival) === "-") {
      return { label: "날짜 확인", tone: "warn" };
    }
    return reviewCase.recordStates?.[index] || { label: "검토", tone: "info" };
  }

  function renderImmigrationReviewCaseList() {
    if (!immigrationReviewCaseList) {
      return;
    }
    immigrationReviewCaseList.innerHTML = immigrationReviewCases
      .map((item) => {
        return `
          <button type="button" class="review-case-button ${
            item.id === activeImmigrationReviewCaseId ? "active" : ""
          }" data-review-case="${escapeHtml(item.id)}">
            <div class="review-case-button-head">
              <strong>${escapeHtml(item.applicantNumber)} / ${escapeHtml(item.name)}</strong>
            </div>
            <div class="review-case-button-meta">
              <span class="review-pill warn">${escapeHtml(getReviewIssueBadge(item))}</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderImmigrationReviewCaseDetail() {
    if (!immigrationReviewCaseDetail) {
      return;
    }

    const reviewCase = getImmigrationReviewCase(activeImmigrationReviewCaseId);
    if (!reviewCase) {
      immigrationReviewCaseDetail.innerHTML = "";
      return;
    }

    const records = getReviewRecords(reviewCase);
    const summaryMarkup = getImmigrationReviewSummaryCards()
      .map(
        (card) => `
          <article class="review-summary-card">
            <span>${escapeHtml(card.label)}</span>
            <strong>${escapeHtml(card.value)}</strong>
          </article>
        `
      )
      .join("");
    const suspectedMarkup = reviewCase.suspectedPoints
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    const pdfUrl = getReviewPdfUrl(reviewCase);
    const recordsMarkup = records
      .map((record, index) => {
        const state = getReviewRecordState(reviewCase, index, record);
        return `
          <tr>
            <td>${index + 1}</td>
            <td>
              <input
                type="date"
                value="${escapeHtml(record.departure || "")}"
                data-review-record-index="${index}"
                data-review-record-field="departure"
              />
            </td>
            <td>
              <input
                type="date"
                value="${escapeHtml(record.arrival || "")}"
                data-review-record-index="${index}"
                data-review-record-field="arrival"
              />
            </td>
            <td>${escapeHtml(calculateStayDays(record.departure, record.arrival))}</td>
            <td><span class="review-record-state ${escapeHtml(state.tone)}">${escapeHtml(state.label)}</span></td>
          </tr>
        `;
      })
      .join("");

    immigrationReviewCaseDetail.innerHTML = `
      <div class="review-detail-stack">
        <div class="review-summary-strip">
          ${summaryMarkup}
        </div>

        <section class="review-section review-section-wide">
          <div class="review-actions">
            <h4>대상 정보</h4>
            <span class="review-note">${escapeHtml(getReviewIssueBadge(reviewCase))} · ${escapeHtml(
              reviewCase.issueSummary
            )}</span>
          </div>
          <div class="review-info-grid review-info-grid-wide">
            <div class="review-info-card">
              <span>수험번호</span>
              <strong>${escapeHtml(reviewCase.applicantNumber)}</strong>
            </div>
            <div class="review-info-card">
              <span>성명</span>
              <strong>${escapeHtml(reviewCase.name)}</strong>
            </div>
            <div class="review-info-card">
              <span>전형</span>
              <strong>${escapeHtml(reviewCase.track)}</strong>
            </div>
            <div class="review-info-card">
              <span>지원자구분</span>
              <strong>${escapeHtml(reviewCase.category)}</strong>
            </div>
            <div class="review-info-card">
              <span>대상구분</span>
              <strong>${escapeHtml(reviewCase.target)}</strong>
            </div>
            <div class="review-info-card">
              <span>모집단위</span>
              <strong>${escapeHtml(reviewCase.division)}</strong>
            </div>
            <div class="review-info-card">
              <span>전공</span>
              <strong>${escapeHtml(reviewCase.major)}</strong>
            </div>
          </div>
        </section>

        <section class="review-section review-section-wide">
          <h4>의심 포인트</h4>
          <ul class="review-bullet-list">
            ${suspectedMarkup}
          </ul>
        </section>

        <section class="review-section review-section-wide">
          <div class="review-linked-shell">
            <div class="review-preview-shell">
              <div class="review-actions">
                <h4>제출 PDF</h4>
                <span class="review-note">제출 문서 ${reviewCase.documents.length}건을 하나의 PDF 뷰어에서 확인합니다.</span>
              </div>
              <iframe
                class="review-pdf-viewer"
                src="${escapeHtml(`${pdfUrl}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`)}"
                title="출입국 제출 PDF"
              ></iframe>
            </div>

            <div class="review-edit-shell">
              <div class="review-actions">
                <div>
                  <h4>출입국 데이터</h4>
                  <span class="review-note">날짜를 수정한 뒤 저장하면 해외체류일이 다시 계산됩니다.</span>
                </div>
                <div class="inline-actions">
                  <button type="button" class="mini-btn" data-reset-immigration-review>취소</button>
                  <button type="button" class="mini-btn primary" data-save-immigration-review>저장</button>
                </div>
              </div>

              <div class="data-table review-edit-table table-index-center table-tools-disabled">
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
                    ${recordsMarkup}
                  </tbody>
                </table>
              </div>

              <div class="review-edit-help">${escapeHtml(reviewCase.editHelp)}</div>
            </div>
          </div>
        </section>
      </div>
    `;
    const reviewTable = immigrationReviewCaseDetail.querySelector(".review-edit-table");
    if (reviewTable) {
      renderTablePagination(reviewTable, true);
    }
  }

  function openImmigrationReviewModal(caseId) {
    if (!immigrationReviewModal) {
      return;
    }
    activeImmigrationReviewCaseId = getImmigrationReviewCase(caseId)?.id || activeImmigrationReviewCaseId;
    resetImmigrationReviewDraft(activeImmigrationReviewCaseId);
    renderImmigrationReviewCaseList();
    renderImmigrationReviewCaseDetail();
    immigrationReviewModal.classList.remove("hidden");
    immigrationReviewModal.setAttribute("aria-hidden", "false");
    syncModalState();
  }

  function closeImmigrationReviewModal() {
    if (!immigrationReviewModal) {
      return;
    }
    immigrationReviewDraftRecords = [];
    immigrationReviewModal.classList.add("hidden");
    immigrationReviewModal.setAttribute("aria-hidden", "true");
    syncModalState();
  }

  function updateReviewRecord(caseId, index, field, value) {
    if (!getImmigrationReviewCase(caseId) || !immigrationReviewDraftRecords[index]) {
      return;
    }
    immigrationReviewDraftRecords[index][field] = value;
    renderImmigrationReviewCaseDetail();
  }

  function saveImmigrationReviewChanges() {
    const reviewCase = getImmigrationReviewCase(activeImmigrationReviewCaseId);
    const detail = reviewCase && immigrationDetailData[reviewCase.detailKey];
    if (!reviewCase || !detail) {
      return;
    }
    detail.records = immigrationReviewDraftRecords.map((record) => ({ ...record }));
    syncImmigrationDetailRecords(detail);
    renderApplicantImmigrationGrid();
    if (activeImmigrationDetailKey === reviewCase.detailKey) {
      resetImmigrationDetailDraft(detail);
      renderImmigrationDetail(detail);
    }
    resetImmigrationReviewDraft(reviewCase.id);
    renderImmigrationReviewCaseDetail();
  }

  function resetImmigrationReviewChanges() {
    resetImmigrationReviewDraft(activeImmigrationReviewCaseId);
    renderImmigrationReviewCaseDetail();
  }

  function resetApplicantDetailEditingState() {
    applicantDetailEditingState.basic = false;
    applicantDetailEditingState.contacts = false;
    applicantDetailEditingState.school.clear();
    applicantDetailEditingState.guardian.clear();
  }

  function isApplicantDetailCardEditing(type, index = -1) {
    if (type === "basic" || type === "contacts") {
      return applicantDetailEditingState[type];
    }
    return applicantDetailEditingState[type].has(index);
  }

  function setApplicantDetailCardEditing(type, index = -1, isEditing = false) {
    if (type === "basic" || type === "contacts") {
      applicantDetailEditingState[type] = isEditing;
      return;
    }
    if (isEditing) {
      applicantDetailEditingState[type].add(index);
      return;
    }
    applicantDetailEditingState[type].delete(index);
  }

  function getActiveApplicantDetail() {
    return activeApplicantDetailNumber ? getApplicantByNumber(activeApplicantDetailNumber) : null;
  }

  function getActiveImmigrationDetail() {
    return activeImmigrationDetailKey ? immigrationDetailData[activeImmigrationDetailKey] || null : null;
  }

  function normalizeApplicantDetailInputValue(value, type) {
    const normalized = String(value ?? "").trim();
    if (type === "compactDate") {
      return normalized.replace(/[^0-9]/g, "").slice(0, 8);
    }
    if (type === "isoDate") {
      const digits = normalized.replace(/[^0-9]/g, "").slice(0, 8);
      if (digits.length === 8) {
        return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`;
      }
      return normalized;
    }
    return normalized;
  }

  function formatApplicantDetailDisplayValue(value, type) {
    if (!value) {
      return "-";
    }
    if (type === "compactDate") {
      return formatCompactDateValue(value);
    }
    if (type === "isoDate") {
      return String(value);
    }
    return String(value);
  }

  function renderApplicantDetailCardActions(type, index = -1, editing = false) {
    const indexMarkup = index >= 0 ? ` data-applicant-card-index="${index}"` : "";
    if (editing) {
      return `
        <div class="applicant-detail-card-actions">
          <button
            type="button"
            class="mini-btn success table-action-btn icon-only"
            data-save-applicant-card="${type}"${indexMarkup}
            aria-label="저장"
          >
            <span aria-hidden="true">&#10003;</span>
          </button>
          <button
            type="button"
            class="mini-btn danger table-action-btn icon-only"
            data-cancel-applicant-card="${type}"${indexMarkup}
            aria-label="취소"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      `;
    }

    return `
      <div class="applicant-detail-card-actions">
        <button
          type="button"
          class="mini-btn table-action-btn icon-only"
          data-edit-applicant-card="${type}"${indexMarkup}
          aria-label="수정"
        >
          <span aria-hidden="true">&#9998;</span>
        </button>
      </div>
    `;
  }

  function renderApplicantDetailFieldCards(items, editable = false) {
    return items
      .map((item) => {
        const displayValue = formatApplicantDetailDisplayValue(item.value, item.type);
        if (!editable || item.readonly) {
          return `
            <div class="applicant-detail-field-item">
              <span>${escapeHtml(item.label)}</span>
              <strong>${escapeHtml(displayValue)}</strong>
            </div>
          `;
        }

        const inputType = item.type === "email" ? "email" : "text";
        const inputMode = item.type === "compactDate" ? ' inputmode="numeric"' : "";
        const inputValue = normalizeApplicantDetailInputValue(item.value, item.type);
        const placeholder = item.type === "compactDate" ? "YYYYMMDD" : item.label;
        return `
          <div class="applicant-detail-field-item editing">
            <span>${escapeHtml(item.label)}</span>
            <input
              type="${inputType}"
              class="applicant-detail-input"
              data-applicant-field="${escapeHtml(item.field)}"
              value="${escapeHtml(inputValue)}"${inputMode}
              placeholder="${escapeHtml(placeholder)}"
            />
          </div>
        `;
      })
      .join("");
  }

  function buildApplicantDetailBasicFields(profile) {
    return applicantDetailBasicFieldDefs.map((item) => ({
      ...item,
      value: profile[item.field]
    }));
  }

  function buildApplicantDetailContactFields(profile) {
    return applicantDetailContactFieldDefs.map((item) => ({
      ...item,
      value: profile.contacts[item.field]
    }));
  }

  function buildApplicantDetailSchoolFields(record) {
    return applicantDetailSchoolFieldDefs.map((item) => ({
      ...item,
      value: record[item.field]
    }));
  }

  function buildApplicantDetailGuardianFields(record) {
    return applicantDetailGuardianFieldDefs.map((item) => ({
      ...item,
      value: record[item.field]
    }));
  }

  function renderApplicantDetailRecordCards(records, type) {
    if (!records.length) {
      return '<div class="applicant-detail-empty">등록된 정보가 없습니다.</div>';
    }

    return records
      .map((record, index) => {
        const editing = isApplicantDetailCardEditing(type, index);
        if (type === "school") {
          const fieldItems = buildApplicantDetailSchoolFields(record);
          return `
            <article class="applicant-detail-record-card" data-applicant-card="${type}" data-applicant-card-index="${index}">
              <div class="applicant-detail-record-head">
                <div>
                  <strong>학교 ${index + 1}</strong>
                  <span>${escapeHtml(record.schoolName)}</span>
                </div>
                <div class="applicant-detail-record-meta">
                  ${editing ? "" : `<span class="table-chip neutral">${escapeHtml(record.country)}</span>`}
                  ${renderApplicantDetailCardActions(type, index, editing)}
                </div>
              </div>
              <div class="applicant-detail-record-grid">
                ${renderApplicantDetailFieldCards(fieldItems, editing)}
              </div>
            </article>
          `;
        }

        const fieldItems = buildApplicantDetailGuardianFields(record);
        return `
          <article class="applicant-detail-record-card" data-applicant-card="${type}" data-applicant-card-index="${index}">
            <div class="applicant-detail-record-head">
              <div>
                <strong>${escapeHtml(record.guardianType)} / ${escapeHtml(record.guardianName)}</strong>
                <span>${escapeHtml(record.workplace)}</span>
              </div>
              <div class="applicant-detail-record-meta">
                ${editing ? "" : `<span class="table-chip neutral">${escapeHtml(record.employmentType)}</span>`}
                ${renderApplicantDetailCardActions(type, index, editing)}
              </div>
            </div>
            <div class="applicant-detail-record-grid">
              ${renderApplicantDetailFieldCards(fieldItems, editing)}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function readApplicantDetailCardValues(container) {
    return Array.from(container.querySelectorAll("[data-applicant-field]")).reduce((accumulator, input) => {
      accumulator[input.dataset.applicantField] = input.value;
      return accumulator;
    }, {});
  }

  function syncApplicantDetailDerivedFields(applicant) {
    if (!applicant || !applicant.uploadProfile) {
      return;
    }
    applicant.track = applicant.uploadProfile.admissionTypeName;
    applicant.category = applicant.uploadProfile.applicantTypeName;
    applicant.division = applicant.uploadProfile.divisionName;
    applicant.major = applicant.uploadProfile.majorName;

    const immigrationDetail = immigrationDetailData[applicant.detailKey];
    if (immigrationDetail) {
      immigrationDetail.track = applicant.track;
      immigrationDetail.category = applicant.category;
      immigrationDetail.division = applicant.division;
      immigrationDetail.major = applicant.major;
    }

    const submissionApplicant = submissionApplicants.find((item) => item.applicantNumber === applicant.applicantNumber);
    if (submissionApplicant) {
      submissionApplicant.track = applicant.track;
      submissionApplicant.category = applicant.category;
      submissionApplicant.division = applicant.division;
    }
  }

  function saveApplicantDetailCard(button) {
    const applicant = getActiveApplicantDetail();
    const cardType = button.dataset.saveApplicantCard;
    const cardIndex = Number(button.dataset.applicantCardIndex ?? -1);
    const cardElement = button.closest("[data-applicant-card]") || button.closest(".applicant-detail-section");
    if (!applicant || !applicant.uploadProfile || !cardType || !cardElement) {
      return;
    }

    const values = readApplicantDetailCardValues(cardElement);
    if (cardType === "basic") {
      applicantDetailBasicFieldDefs.forEach((item) => {
        applicant.uploadProfile[item.field] = normalizeApplicantDetailInputValue(values[item.field], item.type);
      });
      syncApplicantDetailDerivedFields(applicant);
      renderApplicantManageGrid();
      renderApplicantImmigrationGrid();
      renderSubmissionDocumentGrid();
      renderBuilderSettingsView();
      setApplicantDetailCardEditing(cardType, cardIndex, false);
      renderApplicantDetail(applicant);
      return;
    }

    if (cardType === "contacts") {
      applicantDetailContactFieldDefs.forEach((item) => {
        applicant.uploadProfile.contacts[item.field] = normalizeApplicantDetailInputValue(values[item.field], item.type);
      });
      setApplicantDetailCardEditing(cardType, cardIndex, false);
      renderApplicantDetail(applicant);
      return;
    }

    if (cardType === "school") {
      const schoolRecord = applicant.uploadProfile.schools[cardIndex];
      if (!schoolRecord) {
        return;
      }
      applicantDetailSchoolFieldDefs.forEach((item) => {
        schoolRecord[item.field] = normalizeApplicantDetailInputValue(values[item.field], item.type);
      });
      setApplicantDetailCardEditing(cardType, cardIndex, false);
      renderApplicantDetail(applicant);
      return;
    }

    if (cardType === "guardian") {
      const guardianRecord = applicant.uploadProfile.guardians[cardIndex];
      if (!guardianRecord) {
        return;
      }
      applicantDetailGuardianFieldDefs.forEach((item) => {
        guardianRecord[item.field] = normalizeApplicantDetailInputValue(values[item.field], item.type);
      });
      setApplicantDetailCardEditing(cardType, cardIndex, false);
      renderApplicantDetail(applicant);
    }
  }

  function renderApplicantDetail(applicant) {
    if (
      !applicant ||
      !applicant.uploadProfile ||
      !applicantDetailTitle ||
      !applicantDetailDescription ||
      !applicantDetailBasicActions ||
      !applicantDetailContactActions ||
      !applicantDetailBasicFields ||
      !applicantDetailContactFields ||
      !applicantDetailSchoolList ||
      !applicantDetailGuardianList
    ) {
      return;
    }

    const profile = applicant.uploadProfile;
    applicantDetailTitle.textContent = `${applicant.applicantNumber} / ${applicant.name} 상세 정보`;
    applicantDetailDescription.textContent = "지원자 상세 정보를 확인하고 수정할 수 있습니다.";
    applicantDetailBasicActions.innerHTML = renderApplicantDetailCardActions(
      "basic",
      -1,
      isApplicantDetailCardEditing("basic")
    );
    applicantDetailContactActions.innerHTML = renderApplicantDetailCardActions(
      "contacts",
      -1,
      isApplicantDetailCardEditing("contacts")
    );
    applicantDetailBasicFields.innerHTML = renderApplicantDetailFieldCards(
      buildApplicantDetailBasicFields(profile),
      isApplicantDetailCardEditing("basic")
    );
    applicantDetailContactFields.innerHTML = renderApplicantDetailFieldCards(
      buildApplicantDetailContactFields(profile),
      isApplicantDetailCardEditing("contacts")
    );
    applicantDetailSchoolList.innerHTML = renderApplicantDetailRecordCards(profile.schools, "school");
    applicantDetailGuardianList.innerHTML = renderApplicantDetailRecordCards(profile.guardians, "guardian");
  }

  function openApplicantDetailModal(applicantNumber) {
    const applicant = getApplicantByNumber(applicantNumber);
    if (!applicantDetailModal || !applicant) {
      return;
    }

    activeApplicantDetailNumber = applicantNumber;
    resetApplicantDetailEditingState();
    renderApplicantDetail(applicant);
    applicantDetailModal.classList.remove("hidden");
    applicantDetailModal.setAttribute("aria-hidden", "false");
    syncModalState();
  }

  function closeApplicantDetailModal() {
    if (!applicantDetailModal) {
      return;
    }
    activeApplicantDetailNumber = "";
    resetApplicantDetailEditingState();
    applicantDetailModal.classList.add("hidden");
    applicantDetailModal.setAttribute("aria-hidden", "true");
    syncModalState();
  }

  function getImmigrationDetailReviewCase(detailKey) {
    return immigrationReviewCases.find((reviewCase) => reviewCase.detailKey === detailKey) || null;
  }

  function buildImmigrationDetailPdfPages(detail) {
    const rawLines = [
      "U-Pass Immigration Detail",
      `Applicant No: ${detail.applicantNumber}`,
      `Name: ${normalizePdfText(detail.name)}`,
      `Track: ${normalizePdfText(detail.track)}`,
      `Category: ${normalizePdfText(detail.category)}`,
      `Division: ${normalizePdfText(detail.division)}`,
      `Major: ${normalizePdfText(detail.major)}`,
      `Target: ${normalizePdfText(detail.target)}`,
      ""
    ];

    detail.records.forEach((record, index) => {
      rawLines.push(`Record ${index + 1}`);
      rawLines.push(`Departure: ${normalizePdfText(record.departure || "-")}`);
      rawLines.push(`Arrival: ${normalizePdfText(record.arrival || "-")}`);
      rawLines.push(`Stay days: ${normalizePdfText(calculateStayDays(record.departure, record.arrival))}`);
      rawLines.push("");
    });

    return paginatePdfLines(rawLines.flatMap((line) => splitPdfLine(line)));
  }

  function getImmigrationDetailPdfUrl(detail) {
    const reviewCase = getImmigrationDetailReviewCase(activeImmigrationDetailKey);
    if (reviewCase) {
      return getReviewPdfUrl(reviewCase);
    }

    const cacheKey = `detail-${detail.applicantNumber}`;
    if (!reviewPdfUrlCache[cacheKey]) {
      reviewPdfUrlCache[cacheKey] = createPdfBlobUrl(buildImmigrationDetailPdfPages(detail));
    }
    return reviewPdfUrlCache[cacheKey];
  }

  function resetImmigrationDetailDraft(detail) {
    immigrationDetailDraftRecords = (detail?.records || []).map((record) => ({ ...record }));
  }

  function syncImmigrationDetailRecords(detail) {
    const applicant = getApplicantByNumber(detail.applicantNumber);
    if (applicant) {
      applicant.records = detail.records;
      applicant.immigrationCount = detail.records.length;
    }
  }

  function getImmigrationDetailRecordState(detail, index, record) {
    const reviewCase = getImmigrationDetailReviewCase(activeImmigrationDetailKey);
    if (reviewCase) {
      return getReviewRecordState(reviewCase, index, record);
    }
    if (!record.departure && !record.arrival) {
      return { label: "제외", tone: "good" };
    }
    if (!record.departure || !record.arrival) {
      return { label: "날짜 필요", tone: "warn" };
    }
    if (calculateStayDays(record.departure, record.arrival) === "-") {
      return { label: "날짜 확인", tone: "warn" };
    }
    return { label: "정상", tone: "good" };
  }

  function renderImmigrationDetail(detail) {
    if (
      !detail ||
      !immigrationDetailTitle ||
      !immigrationDetailDescription ||
      !immigrationDetailPdfNote ||
      !immigrationDetailPdfViewer ||
      !immigrationDetailEditTable
    ) {
      return;
    }

    const reviewCase = getImmigrationDetailReviewCase(activeImmigrationDetailKey);
    const pdfUrl = getImmigrationDetailPdfUrl(detail);
    const recordsMarkup = immigrationDetailDraftRecords
      .map((record, index) => {
        const state = getImmigrationDetailRecordState(detail, index, record);
        return `
          <tr>
            <td>${index + 1}</td>
            <td>
              <input
                type="date"
                value="${escapeHtml(record.departure || "")}"
                data-immigration-record-index="${index}"
                data-immigration-record-field="departure"
              />
            </td>
            <td>
              <input
                type="date"
                value="${escapeHtml(record.arrival || "")}"
                data-immigration-record-index="${index}"
                data-immigration-record-field="arrival"
              />
            </td>
            <td>${escapeHtml(calculateStayDays(record.departure, record.arrival))}</td>
            <td><span class="review-record-state ${escapeHtml(state.tone)}">${escapeHtml(state.label)}</span></td>
          </tr>
        `;
      })
      .join("");

    immigrationDetailTitle.textContent = `${detail.applicantNumber} / ${detail.name} 출입국 상세`;
    immigrationDetailDescription.textContent = "출입국 상세 정보를 확인하고 수정할 수 있습니다.";
    immigrationDetailPdfNote.textContent = reviewCase
      ? `제출 문서 ${reviewCase.documents.length}건을 하나의 PDF 뷰어에서 확인합니다.`
      : `출입국 이력 ${detail.records.length}건 기준의 PDF 미리보기입니다.`;
    immigrationDetailPdfViewer.src = `${pdfUrl}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`;
    immigrationDetailEditTable.innerHTML = `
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
          ${recordsMarkup || '<tr><td colspan="5">등록된 출입국 이력이 없습니다.</td></tr>'}
        </tbody>
      </table>
    `;

    renderTablePagination(immigrationDetailEditTable, true);
  }

  function saveImmigrationDetailChanges() {
    const detail = getActiveImmigrationDetail();
    if (!detail) {
      return;
    }
    detail.records = immigrationDetailDraftRecords.map((record) => ({ ...record }));
    if (!getImmigrationDetailReviewCase(activeImmigrationDetailKey)) {
      delete reviewPdfUrlCache[`detail-${detail.applicantNumber}`];
    }
    syncImmigrationDetailRecords(detail);
    renderApplicantImmigrationGrid();
    if (getImmigrationDetailReviewCase(activeImmigrationDetailKey)?.id === activeImmigrationReviewCaseId) {
      renderImmigrationReviewCaseDetail();
    }
    renderImmigrationDetail(detail);
  }

  function resetImmigrationDetailChanges() {
    const detail = getActiveImmigrationDetail();
    if (!detail) {
      return;
    }
    resetImmigrationDetailDraft(detail);
    renderImmigrationDetail(detail);
  }

  function openImmigrationDetailModal(detailKey) {
    const detail = immigrationDetailData[detailKey];
    if (!immigrationDetailModal || !detail) {
      return;
    }
    activeImmigrationDetailKey = detailKey;
    resetImmigrationDetailDraft(detail);
    renderImmigrationDetail(detail);
    immigrationDetailModal.classList.remove("hidden");
    immigrationDetailModal.setAttribute("aria-hidden", "false");
    syncModalState();
  }

  function closeImmigrationDetailModal() {
    if (!immigrationDetailModal) {
      return;
    }
    activeImmigrationDetailKey = "";
    immigrationDetailDraftRecords = [];
    immigrationDetailModal.classList.add("hidden");
    immigrationDetailModal.setAttribute("aria-hidden", "true");
    syncModalState();
  }

  function renderTopbar() {}

  function activateScreen(route) {
    screens.forEach((screen) => {
      screen.classList.toggle("active", screen.dataset.screen === route.screen);
    });

    if (!route.view) {
      return;
    }

    const activeScreen = document.querySelector(`.screen[data-screen="${route.screen}"]`);
    if (!activeScreen) {
      return;
    }

    activeScreen.querySelectorAll(".module-view").forEach((view) => {
      view.classList.toggle("active", view.dataset.view === route.view);
    });
  }

  function activateSidebar(routeId, route) {
    document.querySelectorAll(".sidebar-link").forEach((link) => {
      const target = routes[link.dataset.route];
      const isActive = target && target.group === route.group;
      link.classList.toggle("active", isActive);
    });

    document.querySelectorAll(".sidebar-subitem").forEach((item) => {
      item.classList.toggle("current", item.dataset.route === routeId);
    });
  }

  function ensureBuilderLoaded(routeId) {
    if (routeId !== "setting-builder" || !builderFrame || !activeBuilderTrack) {
      return;
    }

    if (!builderFrame.getAttribute("src")) {
      builderFrame.setAttribute("src", builderPage);
    }
  }

  function getRouteId(route) {
    return Object.keys(routes).find((key) => routes[key] === route) || "dashboard";
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function getVisiblePageNumbers(totalPages, currentPage) {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    const pages = new Set([1, totalPages, currentPage]);
    if (currentPage > 2) {
      pages.add(currentPage - 1);
    }
    if (currentPage < totalPages - 1) {
      pages.add(currentPage + 1);
    }
    if (currentPage <= 3) {
      pages.add(2);
      pages.add(3);
    }
    if (currentPage >= totalPages - 2) {
      pages.add(totalPages - 1);
      pages.add(totalPages - 2);
    }

    return Array.from(pages).sort((left, right) => left - right);
  }

  const tableActionColumnLabels = new Set([
    "상세",
    "관리",
    "분배수정",
    "분배취소",
    "마감",
    "출력",
    "설정",
    "다운로드",
    "접속이력",
    "수정",
    "비밀번호 초기화",
    "삭제"
  ]);
  let tableFilterPopover = null;
  let activeTableFilterContext = null;

  function getTablePaginationState(wrapper) {
    const currentState = tablePaginationStates.get(wrapper) || {};
    const legacySortRules =
      Number.isInteger(currentState.sortColumn) && currentState.sortColumn >= 0
        ? [
            {
              columnIndex: currentState.sortColumn,
              direction: currentState.sortDirection === "desc" ? "desc" : "asc"
            }
          ]
        : [];
    const rawSortRules = Array.isArray(currentState.sortRules) ? currentState.sortRules : legacySortRules;
    const sortRules = [];
    rawSortRules.forEach((rule) => {
      const columnIndex = Number(rule?.columnIndex);
      if (!Number.isInteger(columnIndex) || columnIndex < 0 || sortRules.some((item) => item.columnIndex === columnIndex)) {
        return;
      }
      sortRules.push({
        columnIndex,
        direction: rule?.direction === "desc" ? "desc" : "asc"
      });
    });
    const nextState = {
      pageSize: currentState.pageSize || 20,
      page: currentState.page || 1,
      pageSizeMenuOpen: Boolean(currentState.pageSizeMenuOpen),
      sortRules,
      filters: currentState.filters || {},
      filterMenuColumn: Number.isInteger(currentState.filterMenuColumn) ? currentState.filterMenuColumn : -1,
      filterMenuSearch: currentState.filterMenuSearch || ""
    };
    tablePaginationStates.set(wrapper, nextState);
    return nextState;
  }

  function hideTableFilterPopover(updateState = true) {
    if (updateState && activeTableFilterContext?.wrapper) {
      const state = getTablePaginationState(activeTableFilterContext.wrapper);
      state.filterMenuColumn = -1;
      state.filterMenuSearch = "";
      tablePaginationStates.set(activeTableFilterContext.wrapper, state);
    }
    activeTableFilterContext = null;
    if (tableFilterPopover) {
      tableFilterPopover.classList.add("hidden");
    }
  }

  function ensureTableFilterPopover() {
    if (tableFilterPopover) {
      return tableFilterPopover;
    }

    tableFilterPopover = document.createElement("div");
    tableFilterPopover.className = "table-filter-popover hidden";
    document.body.appendChild(tableFilterPopover);
    return tableFilterPopover;
  }

  function getTableHeaderRow(table) {
    return table.tHead?.rows?.[table.tHead.rows.length - 1] || null;
  }

  function getTableHeaderLabel(th) {
    if (!th) {
      return "";
    }
    if (!th.dataset.headerLabel) {
      th.dataset.headerLabel = th.textContent.replace(/\s+/g, " ").trim();
    }
    return th.dataset.headerLabel;
  }

  function isIndexTableColumn(th) {
    return getTableHeaderLabel(th) === "순번";
  }

  function hasTableActionContent(rowEntries, columnIndex) {
    return rowEntries.some((entry) => {
      const cell = entry.row?.cells?.[columnIndex];
      if (!cell) {
        return false;
      }
      return Boolean(cell.querySelector("button, .table-switch, .mini-btn, .table-action-btn"));
    });
  }

  function isTableActionColumn(th, rowEntries, columnIndex) {
    const label = getTableHeaderLabel(th);
    if (tableActionColumnLabels.has(label)) {
      return true;
    }
    return hasTableActionContent(rowEntries, columnIndex);
  }

  function isInteractiveTableColumn(th, rowEntries, columnIndex) {
    const label = getTableHeaderLabel(th);
    if (!label || label === "순번" || isTableActionColumn(th, rowEntries, columnIndex)) {
      return false;
    }
    return !th.querySelector('input[type="checkbox"], [data-table-select-all]');
  }

  function isTableHeaderToolEnabled(wrapper) {
    return !wrapper.classList.contains("table-tools-disabled");
  }

  function getTableCellValue(row, columnIndex) {
    const cell = row.cells[columnIndex];
    if (!cell) {
      return "";
    }
    if (cell.dataset.tableValue) {
      return String(cell.dataset.tableValue).trim();
    }
    const toggle = cell.querySelector("[aria-pressed]");
    if (toggle) {
      return toggle.getAttribute("aria-pressed") === "true" ? "승인" : "미승인";
    }
    const input = cell.querySelector('input[type="date"], input[type="text"], input[type="email"], input[type="search"]');
    if (input && !cell.textContent.replace(/\s+/g, "").trim()) {
      return String(input.value || "").trim();
    }
    return cell.textContent.replace(/\s+/g, " ").trim();
  }

  function syncTableIndexColumnNumbers(table, tbody, startIndex = 0) {
    const headerRow = getTableHeaderRow(table);
    if (!headerRow || !tbody) {
      return;
    }

    const indexColumnIndex = Array.from(headerRow.cells).findIndex((th) => isIndexTableColumn(th));
    if (indexColumnIndex < 0) {
      return;
    }

    Array.from(tbody.rows).forEach((row, rowIndex) => {
      const cell = row.cells[indexColumnIndex];
      if (!cell || cell.classList.contains("table-empty-cell")) {
        return;
      }
      const nextValue = String(startIndex + rowIndex + 1);
      cell.textContent = nextValue;
      cell.dataset.tableValue = nextValue;
    });
  }

  function syncTableActionColumnClasses(table, tbody, rowEntries) {
    const headerRow = getTableHeaderRow(table);
    if (!headerRow) {
      return;
    }

    const actionColumnIndexes = new Set();
    Array.from(headerRow.cells).forEach((th, columnIndex) => {
      const isActionColumn = isTableActionColumn(th, rowEntries, columnIndex);
      th.classList.toggle("table-action-col", isActionColumn);
      if (isActionColumn) {
        actionColumnIndexes.add(columnIndex);
      }
    });

    Array.from(tbody?.rows || []).forEach((row) => {
      Array.from(row.cells).forEach((cell, columnIndex) => {
        cell.classList.toggle("table-action-col", actionColumnIndexes.has(columnIndex));
      });
    });
  }

  function getComparableTableValue(value) {
    const normalized = String(value || "").trim();
    const collapsed = normalized.replace(/,/g, "");
    const dateTimeMatch = collapsed.match(/^(\d{4})-(\d{2})-(\d{2})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?$/);
    if (dateTimeMatch) {
      const [, year, month, day, hour = "0", minute = "0", second = "0"] = dateTimeMatch;
      return {
        type: "number",
        value: Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second))
      };
    }

    const durationMatch = collapsed.match(/^(?:(\d+)시간)?\s*(?:(\d+)분)?$/);
    if (durationMatch && (durationMatch[1] || durationMatch[2])) {
      return {
        type: "number",
        value: (Number(durationMatch[1] || 0) * 60) + Number(durationMatch[2] || 0)
      };
    }

    const numericMatch = collapsed.match(/^-?\d+(?:\.\d+)?(?:[%건명단계일])?$/);
    if (numericMatch) {
      return {
        type: "number",
        value: Number(collapsed.replace(/[%건명단계일]/g, ""))
      };
    }

    return { type: "string", value: normalized.toLocaleLowerCase() };
  }

  function compareTableValues(leftValue, rightValue) {
    const leftComparable = getComparableTableValue(leftValue);
    const rightComparable = getComparableTableValue(rightValue);
    if (leftComparable.type === "number" && rightComparable.type === "number") {
      return leftComparable.value - rightComparable.value;
    }
    return String(leftValue || "").localeCompare(String(rightValue || ""), "ko", {
      numeric: true,
      sensitivity: "base"
    });
  }

  function buildTableRowEntries(rows) {
    return rows.map((row, index) => ({
      index,
      row
    }));
  }

  function hasActiveTableFilters(state) {
    return Object.values(state.filters || {}).some((values) => Array.isArray(values));
  }

  function applyTableFilters(rowEntries, state, excludeColumnIndex = -1) {
    const activeFilters = Object.entries(state.filters || {}).filter(([, values]) => Array.isArray(values));
    if (!activeFilters.length) {
      return rowEntries;
    }

    return rowEntries.filter((entry) =>
      activeFilters.every(([columnIndex, values]) => {
        const numericColumnIndex = Number(columnIndex);
        if (numericColumnIndex === excludeColumnIndex) {
          return true;
        }
        if (!values.length) {
          return false;
        }
        return values.includes(getTableCellValue(entry.row, numericColumnIndex));
      })
    );
  }

  function applyTableSort(rowEntries, state) {
    if (!Array.isArray(state.sortRules) || !state.sortRules.length) {
      return rowEntries;
    }

    return [...rowEntries].sort((left, right) => {
      for (const rule of state.sortRules) {
        const direction = rule.direction === "desc" ? -1 : 1;
        const compared = compareTableValues(
          getTableCellValue(left.row, rule.columnIndex),
          getTableCellValue(right.row, rule.columnIndex)
        );
        if (compared !== 0) {
          return compared * direction;
        }
      }
      return left.index - right.index;
    });
  }

  function getTableFilterOptions(rowEntries, state, columnIndex) {
    const values = new Map();
    applyTableFilters(rowEntries, state, columnIndex).forEach((entry) => {
      const value = getTableCellValue(entry.row, columnIndex);
      const key = value || "";
      if (!values.has(key)) {
        values.set(key, {
          value: key,
          label: key || "(빈 값)"
        });
      }
    });

    return Array.from(values.values()).sort((left, right) => compareTableValues(left.value, right.value));
  }

  function getVisibleTableFilterOptions(options, searchQuery) {
    return options.filter((item) => item.label.toLocaleLowerCase().includes(String(searchQuery || "").trim().toLocaleLowerCase()));
  }

  function updateTableFilterPopoverOptionList(popover, options, state, columnIndex) {
    const optionList = popover.querySelector(".table-filter-option-list");
    const selectAllInput = popover.querySelector("[data-table-filter-select-all]");
    if (!optionList || !selectAllInput) {
      return;
    }

    const visibleOptions = getVisibleTableFilterOptions(options, state.filterMenuSearch);
    const selectedValues = Array.isArray(state.filters[columnIndex]) ? state.filters[columnIndex] : options.map((item) => item.value);
    const selectedSet = new Set(selectedValues);
    const allVisibleSelected = visibleOptions.length > 0 && visibleOptions.every((item) => selectedSet.has(item.value));
    const someVisibleSelected = visibleOptions.some((item) => selectedSet.has(item.value));

    optionList.innerHTML = visibleOptions.length
      ? visibleOptions
          .map(
            (item) => `
              <label class="table-filter-option">
                <input
                  type="checkbox"
                  data-table-filter-value="${escapeHtml(item.value)}"
                  ${selectedSet.has(item.value) ? "checked" : ""}
                />
                <span>${escapeHtml(item.label)}</span>
              </label>
            `
          )
          .join("")
      : '<div class="table-filter-empty">검색 조건에 맞는 데이터가 없습니다.</div>';

    selectAllInput.checked = allVisibleSelected;
    selectAllInput.indeterminate = !allVisibleSelected && someVisibleSelected;
  }

  function toggleTableSort(wrapper, columnIndex) {
    const state = getTablePaginationState(wrapper);
    const currentRuleIndex = state.sortRules.findIndex((rule) => rule.columnIndex === columnIndex);
    if (currentRuleIndex < 0) {
      state.sortRules.push({
        columnIndex,
        direction: "asc"
      });
    } else if (state.sortRules[currentRuleIndex].direction === "asc") {
      state.sortRules[currentRuleIndex].direction = "desc";
    } else {
      state.sortRules.splice(currentRuleIndex, 1);
    }
    state.page = 1;
    state.pageSizeMenuOpen = false;
    tablePaginationStates.set(wrapper, state);
    renderTablePagination(wrapper);
  }

  function toggleTableFilterMenu(wrapper, columnIndex) {
    const state = getTablePaginationState(wrapper);
    if (activeTableFilterContext?.wrapper === wrapper && state.filterMenuColumn === columnIndex) {
      hideTableFilterPopover();
      renderTablePagination(wrapper);
      return;
    }

    closeAllPageSizeMenus();
    hideTableFilterPopover();
    state.filterMenuColumn = columnIndex;
    state.filterMenuSearch = "";
    state.pageSizeMenuOpen = false;
    tablePaginationStates.set(wrapper, state);
    activeTableFilterContext = { wrapper, columnIndex };
    renderTablePagination(wrapper);
  }

  function updateTableFilterSelection(wrapper, columnIndex, values) {
    const state = getTablePaginationState(wrapper);
    if (!values.length) {
      state.filters[columnIndex] = [];
    } else {
      state.filters[columnIndex] = values;
      const allOptions = getTableFilterOptions(
        buildTableRowEntries(wrapper.querySelector("table").__paginationRows || []),
        state,
        columnIndex
      ).map((item) => item.value);
      if (values.length === allOptions.length && values.every((value) => allOptions.includes(value))) {
        delete state.filters[columnIndex];
      }
    }
    state.page = 1;
    tablePaginationStates.set(wrapper, state);
    renderTablePagination(wrapper);
  }

  function decorateTableHeaders(wrapper, table, rowEntries, state) {
    const headerRow = getTableHeaderRow(table);
    if (!headerRow) {
      return;
    }

    Array.from(headerRow.cells).forEach((th, columnIndex) => {
      if (!th.dataset.originalHeaderHtml) {
        th.dataset.originalHeaderHtml = th.innerHTML;
      }
      const label = getTableHeaderLabel(th);
      th.title = label;
      if (!isInteractiveTableColumn(th, rowEntries, columnIndex)) {
        th.innerHTML = th.dataset.originalHeaderHtml;
        th.classList.remove("table-header-enhanced", "sorted-asc", "sorted-desc", "filter-active");
        return;
      }

      const sortRuleIndex = state.sortRules.findIndex((rule) => rule.columnIndex === columnIndex);
      const activeSortRule = sortRuleIndex >= 0 ? state.sortRules[sortRuleIndex] : null;
      const isSorted = Boolean(activeSortRule);
      const hasFilter = Array.isArray(state.filters[columnIndex]);
      th.classList.toggle("table-header-enhanced", true);
      th.classList.toggle("sorted-asc", isSorted && activeSortRule.direction === "asc");
      th.classList.toggle("sorted-desc", isSorted && activeSortRule.direction === "desc");
      th.classList.toggle("filter-active", hasFilter);
      th.innerHTML = `
        <div class="table-header-shell">
          <button type="button" class="table-sort-button" data-table-sort="${columnIndex}" title="${escapeHtml(label)}">
            <span class="table-header-label" title="${escapeHtml(label)}">${escapeHtml(label)}</span>
            <span class="table-sort-icon" aria-hidden="true">
              <span>${isSorted ? (activeSortRule.direction === "asc" ? "▲" : "▼") : "↕"}</span>
              ${
                isSorted && state.sortRules.length > 1
                  ? `<span class="table-sort-order">${sortRuleIndex + 1}</span>`
                  : ""
              }
            </span>
          </button>
          <button type="button" class="table-filter-button" data-table-filter="${columnIndex}" aria-label="${escapeHtml(
            label
          )} 필터" title="${escapeHtml(label)} 필터">
            <span class="table-filter-glyph" aria-hidden="true"></span>
          </button>
        </div>
      `;
    });

    if (!wrapper.__tableHeaderEventsBound) {
      wrapper.addEventListener("click", (event) => {
        const sortButton = event.target.closest("[data-table-sort]");
        if (sortButton) {
          event.preventDefault();
          toggleTableSort(wrapper, Number(sortButton.dataset.tableSort));
          return;
        }

        const filterButton = event.target.closest("[data-table-filter]");
        if (filterButton) {
          event.preventDefault();
          event.stopPropagation();
          toggleTableFilterMenu(wrapper, Number(filterButton.dataset.tableFilter));
        }
      });
      wrapper.__tableHeaderEventsBound = true;
    }
  }

  function renderActiveTableFilterPopover(wrapper, table, rowEntries, state) {
    if (!activeTableFilterContext || activeTableFilterContext.wrapper !== wrapper || state.filterMenuColumn < 0) {
      hideTableFilterPopover(false);
      return;
    }

    const columnIndex = state.filterMenuColumn;
    const filterButton = wrapper.querySelector(`[data-table-filter="${columnIndex}"]`);
    const headerRow = getTableHeaderRow(table);
    const headerCell = headerRow?.cells?.[columnIndex];
    if (!filterButton || !headerCell) {
      hideTableFilterPopover();
      return;
    }

    const popover = ensureTableFilterPopover();
    const options = getTableFilterOptions(rowEntries, state, columnIndex);

    popover.innerHTML = `
      <div class="table-filter-popover-head">
        <strong>${escapeHtml(getTableHeaderLabel(headerCell))}</strong>
        <button type="button" class="table-filter-close" data-table-filter-close aria-label="필터 닫기">×</button>
      </div>
      <label class="table-filter-search">
        <span>검색</span>
        <input type="text" value="${escapeHtml(state.filterMenuSearch || "")}" data-table-filter-search placeholder="데이터 검색" autocomplete="off" />
      </label>
      <label class="table-filter-option table-filter-option-all">
        <input type="checkbox" data-table-filter-select-all />
        <span>(전체)</span>
      </label>
      <div class="table-filter-option-list"></div>
      <div class="table-filter-popover-foot">
        <button type="button" class="mini-btn subtle" data-table-filter-reset>초기화</button>
        <button type="button" class="mini-btn" data-table-filter-done>닫기</button>
      </div>
    `;
    updateTableFilterPopoverOptionList(popover, options, state, columnIndex);

    popover.classList.remove("hidden");
    popover.style.visibility = "hidden";
    popover.style.left = "0px";
    popover.style.top = "0px";

    const buttonRect = filterButton.getBoundingClientRect();
    const popoverRect = popover.getBoundingClientRect();
    const nextLeft = Math.min(
      Math.max(12, buttonRect.right - popoverRect.width),
      window.innerWidth - popoverRect.width - 12
    );
    const nextTop = Math.min(buttonRect.bottom + 8, window.innerHeight - popoverRect.height - 12);
    popover.style.left = `${Math.max(12, nextLeft)}px`;
    popover.style.top = `${Math.max(12, nextTop)}px`;
    popover.style.visibility = "visible";

    if (!popover.__eventsBound) {
      popover.addEventListener("click", (event) => {
        const closeButton = event.target.closest("[data-table-filter-close], [data-table-filter-done]");
        if (closeButton) {
          const activeWrapper = activeTableFilterContext?.wrapper || null;
          hideTableFilterPopover();
          if (activeWrapper) {
            renderTablePagination(activeWrapper);
          }
          return;
        }

        const resetButton = event.target.closest("[data-table-filter-reset]");
        if (resetButton && activeTableFilterContext?.wrapper) {
          const activeState = getTablePaginationState(activeTableFilterContext.wrapper);
          delete activeState.filters[activeState.filterMenuColumn];
          activeState.page = 1;
          tablePaginationStates.set(activeTableFilterContext.wrapper, activeState);
          renderTablePagination(activeTableFilterContext.wrapper);
        }
      });

      popover.addEventListener("input", (event) => {
        if (!activeTableFilterContext?.wrapper) {
          return;
        }
        const searchInput = event.target.closest("[data-table-filter-search]");
        if (!searchInput) {
          return;
        }
        const activeWrapper = activeTableFilterContext.wrapper;
        const activeState = getTablePaginationState(activeWrapper);
        activeState.filterMenuSearch = searchInput.value;
        tablePaginationStates.set(activeWrapper, activeState);
        updateTableFilterPopoverOptionList(
          popover,
          getTableFilterOptions(buildTableRowEntries(activeWrapper.querySelector("table").__paginationRows || []), activeState, activeState.filterMenuColumn),
          activeState,
          activeState.filterMenuColumn
        );
      });

      popover.addEventListener("change", (event) => {
        if (!activeTableFilterContext?.wrapper) {
          return;
        }

        const activeState = getTablePaginationState(activeTableFilterContext.wrapper);
        const currentOptions = getTableFilterOptions(
          buildTableRowEntries(activeTableFilterContext.wrapper.querySelector("table").__paginationRows || []),
          activeState,
          activeState.filterMenuColumn
        );
        const visibleOptionValues = currentOptions
          .filter((item) => item.label.toLocaleLowerCase().includes(String(activeState.filterMenuSearch || "").toLocaleLowerCase()))
          .map((item) => item.value);
        const selectedSet = new Set(
          Array.isArray(activeState.filters[activeState.filterMenuColumn])
            ? activeState.filters[activeState.filterMenuColumn]
            : currentOptions.map((item) => item.value)
        );

        const selectAllInputInner = event.target.closest("[data-table-filter-select-all]");
        if (selectAllInputInner) {
          visibleOptionValues.forEach((value) => {
            if (selectAllInputInner.checked) {
              selectedSet.add(value);
            } else {
              selectedSet.delete(value);
            }
          });
          updateTableFilterSelection(activeTableFilterContext.wrapper, activeState.filterMenuColumn, Array.from(selectedSet));
          return;
        }

        const optionInput = event.target.closest("[data-table-filter-value]");
        if (!optionInput) {
          return;
        }
        if (optionInput.checked) {
          selectedSet.add(optionInput.dataset.tableFilterValue || "");
        } else {
          selectedSet.delete(optionInput.dataset.tableFilterValue || "");
        }
        updateTableFilterSelection(activeTableFilterContext.wrapper, activeState.filterMenuColumn, Array.from(selectedSet));
      });

      popover.__eventsBound = true;
    }
  }

  function closeAllPageSizeMenus(exceptWrapper = null) {
    document.querySelectorAll(".data-table").forEach((wrapper) => {
      const state = tablePaginationStates.get(wrapper);
      if (!state || !state.pageSizeMenuOpen || wrapper === exceptWrapper) {
        return;
      }
      state.pageSizeMenuOpen = false;
      tablePaginationStates.set(wrapper, state);
      renderTablePagination(wrapper);
    });
  }

  function renderTablePagination(wrapper, force = false) {
    const table = wrapper.querySelector("table");
    const tbody = table?.tBodies?.[0];
    if (!table || !tbody) {
      return;
    }

    if (force || !table.__paginationRows) {
      const sourceRows = Array.from(tbody.rows);
      const emptyCell = sourceRows[0]?.querySelector(".table-empty-cell");
      table.__emptyMessage = emptyCell?.textContent?.trim() || "조건에 맞는 데이터가 없습니다.";
      table.__paginationRows = emptyCell ? [] : sourceRows.map((row) => row.cloneNode(true));
    }

    const currentState = getTablePaginationState(wrapper);
    const rowEntries = buildTableRowEntries(table.__paginationRows || []);
    if (isTableHeaderToolEnabled(wrapper)) {
      decorateTableHeaders(wrapper, table, rowEntries, currentState);
    } else {
      if (activeTableFilterContext?.wrapper === wrapper) {
        hideTableFilterPopover();
      }
      const headerRow = getTableHeaderRow(table);
      Array.from(headerRow?.cells || []).forEach((th) => {
        if (!th.dataset.originalHeaderHtml) {
          th.dataset.originalHeaderHtml = th.innerHTML;
        }
        th.innerHTML = th.dataset.originalHeaderHtml;
        th.classList.remove("table-header-enhanced", "sorted-asc", "sorted-desc", "filter-active");
      });
    }

    const filteredRows = applyTableFilters(rowEntries, currentState);
    const sortedRows = applyTableSort(filteredRows, currentState);
    const totalRows = sortedRows.length;
    const totalPages = Math.max(1, Math.ceil(totalRows / currentState.pageSize));
    currentState.page = Math.min(currentState.page, totalPages);

    tbody.innerHTML = "";
    if (!sortedRows.length) {
      const emptyRow = document.createElement("tr");
      const emptyCell = document.createElement("td");
      emptyCell.colSpan = table.tHead?.rows?.[table.tHead.rows.length - 1]?.cells.length || 1;
      emptyCell.className = "table-empty-cell";
      emptyCell.textContent = hasActiveTableFilters(currentState)
        ? "필터 조건에 맞는 데이터가 없습니다."
        : table.__emptyMessage || "조건에 맞는 데이터가 없습니다.";
      emptyRow.appendChild(emptyCell);
      tbody.appendChild(emptyRow);
    } else {
      const pageStartIndex = (currentState.page - 1) * currentState.pageSize;
      sortedRows
        .slice(pageStartIndex, currentState.page * currentState.pageSize)
        .forEach((entry) => {
          tbody.appendChild(entry.row.cloneNode(true));
        });
      syncTableIndexColumnNumbers(table, tbody, pageStartIndex);
    }
    syncTableActionColumnClasses(table, tbody, rowEntries);

    tablePaginationStates.set(wrapper, currentState);

    if (!wrapper.__paginationControls) {
      const controls = document.createElement("div");
      controls.className = "table-pagination";
      wrapper.after(controls);
      wrapper.__paginationControls = controls;
    }

    const controls = wrapper.__paginationControls;
    const visiblePages = getVisiblePageNumbers(totalPages, currentState.page);
    let previousPage = 0;
    const pageButtonsMarkup = visiblePages
      .map((page) => {
        const ellipsis = page - previousPage > 1 ? `<span class="table-pagination-ellipsis">…</span>` : "";
        previousPage = page;
        return `${ellipsis}<button type="button" class="page-btn ${
          page === currentState.page ? "active" : ""
        }" data-page="${page}">${page}</button>`;
      })
      .join("");

    controls.innerHTML = `
      <div class="table-page-size">
        <span>표시 개수</span>
        <div class="table-page-size-select">
          <button
            type="button"
            class="page-size-trigger"
            data-page-size-trigger
            aria-expanded="${currentState.pageSizeMenuOpen ? "true" : "false"}"
          >
            <span>${currentState.pageSize}개</span>
            <span class="page-size-caret">▴</span>
          </button>
          ${
            currentState.pageSizeMenuOpen
              ? `<div class="page-size-menu" data-page-size-menu>
                  ${[10, 20, 50, 100]
                    .map(
                      (size) => `
                        <button
                          type="button"
                          class="page-size-option ${size === currentState.pageSize ? "active" : ""}"
                          data-page-size-option="${size}"
                        >
                          ${size}개
                        </button>
                      `
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>
      </div>
      <div class="table-pagination-actions">
        <button type="button" class="page-btn" data-page-nav="prev" ${currentState.page === 1 ? "disabled" : ""}>이전</button>
        ${pageButtonsMarkup}
        <button
          type="button"
          class="page-btn"
          data-page-nav="next"
          ${currentState.page === totalPages ? "disabled" : ""}
        >
          다음
        </button>
      </div>
      <div class="table-pagination-summary">총 ${totalRows}건</div>
    `;
    syncTableScrollViewport(wrapper);

    controls.querySelector("[data-page-size-trigger]")?.addEventListener("click", (event) => {
      event.stopPropagation();
      hideTableFilterPopover();
      currentState.pageSizeMenuOpen = !currentState.pageSizeMenuOpen;
      tablePaginationStates.set(wrapper, currentState);
      closeAllPageSizeMenus(currentState.pageSizeMenuOpen ? wrapper : null);
      renderTablePagination(wrapper);
    });

    controls.querySelectorAll("[data-page-size-option]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        currentState.pageSize = Number(button.dataset.pageSizeOption) || 20;
        currentState.page = 1;
        currentState.pageSizeMenuOpen = false;
        tablePaginationStates.set(wrapper, currentState);
        renderTablePagination(wrapper);
      });
    });

    controls.querySelectorAll("[data-page]").forEach((button) => {
      button.addEventListener("click", () => {
        currentState.page = Number(button.dataset.page) || 1;
        currentState.pageSizeMenuOpen = false;
        tablePaginationStates.set(wrapper, currentState);
        renderTablePagination(wrapper);
      });
    });

    controls.querySelector('[data-page-nav="prev"]')?.addEventListener("click", () => {
      if (currentState.page === 1) {
        return;
      }
      currentState.page -= 1;
      currentState.pageSizeMenuOpen = false;
      tablePaginationStates.set(wrapper, currentState);
      renderTablePagination(wrapper);
    });

    controls.querySelector('[data-page-nav="next"]')?.addEventListener("click", () => {
      if (currentState.page >= totalPages) {
        return;
      }
      currentState.page += 1;
      currentState.pageSizeMenuOpen = false;
      tablePaginationStates.set(wrapper, currentState);
      renderTablePagination(wrapper);
    });

    if (isTableHeaderToolEnabled(wrapper)) {
      renderActiveTableFilterPopover(wrapper, table, rowEntries, currentState);
    }
  }

  function ensureTableScrollViewport(wrapper, table) {
    if (!wrapper || !table) {
      return null;
    }

    let viewport =
      Array.from(wrapper.children).find((child) => child.classList?.contains("data-table-viewport")) || null;
    if (!viewport) {
      viewport = document.createElement("div");
      viewport.className = "data-table-viewport";
      wrapper.prepend(viewport);
    }

    if (table.parentElement !== viewport) {
      viewport.replaceChildren(table);
    }

    return viewport;
  }

  function syncTableScrollViewport(wrapper) {
    if (!wrapper) {
      return;
    }

    const table = wrapper.querySelector("table");
    if (!table) {
      return;
    }

    const viewport = ensureTableScrollViewport(wrapper, table);
    if (!viewport) {
      return;
    }

    wrapper.classList.add("table-body-scroll");
    wrapper.style.removeProperty("maxHeight");
    if (wrapper.classList.contains("status-detail-grid")) {
      viewport.style.removeProperty("maxHeight");
      viewport.style.height = "100%";
      return;
    }

    viewport.style.removeProperty("height");
    const controlsHeight = wrapper.__paginationControls?.getBoundingClientRect?.().height || 0;
    const wrapperRect = wrapper.getBoundingClientRect();
    const viewportGap = 28;
    const minimumHeight = 220;
    const availableHeight = Math.floor(window.innerHeight - wrapperRect.top - controlsHeight - viewportGap);
    viewport.style.maxHeight = `${Math.max(minimumHeight, availableHeight)}px`;
  }

  function refreshAllTablePagination(force = false) {
    document.querySelectorAll(".data-table").forEach((wrapper) => {
      renderTablePagination(wrapper, force);
    });
  }

  function getCurrentRouteId() {
    const hash = window.location.hash.replace(/^#/, "");
    return routes[hash] ? hash : "dashboard";
  }

  function renderRoute(routeId) {
    const route = routes[routeId] || routes.dashboard;
    if (routeId !== "setting-builder" || lastRenderedRouteId !== "setting-builder") {
      activeBuilderTrack = "";
    }
    hideTableFilterPopover();
    closeAllPageSizeMenus();
    renderTopbar(route);
    activateScreen(route);
    activateSidebar(routeId, route);
    renderBuilderSettingsView();
    ensureBuilderLoaded(routeId);
    renderStatusViews();
    renderResultViews();
    refreshAllTablePagination();
    renderMessageCenterTrigger();
    lastRenderedRouteId = routeId;
  }

  function navigate(routeId) {
    const normalized = routes[routeId] ? routeId : "dashboard";
    if (window.location.hash === `#${normalized}`) {
      renderRoute(normalized);
      return;
    }
    window.location.hash = normalized;
  }

  routeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      navigate(button.dataset.route);
    });
  });

  renderApplicantManageGrid();
  renderApplicantImmigrationGrid();
  renderReviewerAccountGrid();
  renderAssignmentStageManagement();
  renderStatusViews();
  renderResultViews();
  renderMessageCenterTrigger();
  syncImmigrationReviewButtons();
  renderSubmissionDocumentGrid();
  restoreNoticeEditorContent();

  if (noticeEditor) {
    ["mouseup", "keyup", "input"].forEach((eventName) => {
      noticeEditor.addEventListener(eventName, () => {
        captureNoticeEditorSelection();
        syncNoticePreview();
      });
    });
    noticeEditor.addEventListener("focus", () => {
      captureNoticeEditorSelection();
    });
  }

  noticeCommandButtons.forEach((button) => {
    button.addEventListener("mousedown", (event) => {
      event.preventDefault();
    });
    button.addEventListener("click", () => {
      applyNoticeEditorCommand(button.dataset.noticeCommand);
    });
  });

  noticeActionButtons.forEach((button) => {
    button.addEventListener("mousedown", (event) => {
      event.preventDefault();
    });
    button.addEventListener("click", () => {
      handleNoticeEditorAction(button.dataset.noticeAction);
    });
  });

  noticeCommandSelects.forEach((select) => {
    select.addEventListener("change", () => {
      if (!select.value) {
        return;
      }
      applyNoticeEditorCommand(select.dataset.noticeCommand, select.value);
    });
  });

  noticeColorInputs.forEach((input) => {
    input.addEventListener("input", () => {
      applyNoticeEditorCommand(input.dataset.noticeCommand, input.value);
    });
  });

  if (openBuilderButton) {
    openBuilderButton.addEventListener("click", () => {
      window.open(builderPage, "_blank", "noopener,noreferrer");
    });
  }

  if (builderTrackMappingGrid) {
    builderTrackMappingGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-open-builder-track]");
      if (!button) {
        return;
      }
      openBuilderEditor(button.dataset.openBuilderTrack);
    });
  }

  if (builderBackButton) {
    builderBackButton.addEventListener("click", () => {
      closeBuilderEditor();
    });
  }

  if (builderPreviewButton) {
    builderPreviewButton.addEventListener("click", () => {
      const previewUrl = new URL(builderPreviewPage, window.location.href);
      if (activeBuilderTrack) {
        previewUrl.searchParams.set("track", activeBuilderTrack);
      }
      const previewWindow = window.open(
        previewUrl.toString(),
        "uPassBuilderPreview",
        "popup=yes,width=1680,height=980,resizable=yes,scrollbars=yes"
      );
      previewWindow?.focus();
    });
  }

  uploadModalOpenButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openApplicantUploadModal();
    });
  });

  reviewerUploadOpenButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openReviewerUploadModal();
    });
  });

  reviewerUploadCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeReviewerUploadModal();
    });
  });

  submissionSettingsOpenButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openSubmissionSettingsModal();
    });
  });

  submissionSettingsCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeSubmissionSettingsModal();
    });
  });

  submissionDocTypeAddButtons.forEach((button) => {
    button.addEventListener("click", () => {
      submissionDraftDocumentTypes.push("");
      renderSubmissionDocTypeCards({
        focusIndex: submissionDraftDocumentTypes.length - 1,
        scrollToBottom: true
      });
    });
  });

  if (submissionDocTypeCards) {
    submissionDocTypeCards.addEventListener("click", (event) => {
      const removeButton = event.target.closest("[data-remove-submission-doc-type]");
      if (removeButton) {
        submissionDraftDocumentTypes.splice(Number(removeButton.dataset.removeSubmissionDocType), 1);
        renderSubmissionDocTypeCards();
        return;
      }

      const moveButton = event.target.closest("[data-move-submission-doc-type]");
      if (!moveButton) {
        return;
      }
      const index = Number(moveButton.dataset.submissionDocTypeIndex);
      const direction = moveButton.dataset.moveSubmissionDocType;
      const swapIndex = direction === "up" ? index - 1 : index + 1;
      if (swapIndex < 0 || swapIndex >= submissionDraftDocumentTypes.length) {
        return;
      }
      [submissionDraftDocumentTypes[index], submissionDraftDocumentTypes[swapIndex]] = [
        submissionDraftDocumentTypes[swapIndex],
        submissionDraftDocumentTypes[index]
      ];
      renderSubmissionDocTypeCards();
    });

    submissionDocTypeCards.addEventListener("input", (event) => {
      const input = event.target.closest("[data-submission-doc-type-input]");
      if (!input) {
        return;
      }
      submissionDraftDocumentTypes[Number(input.dataset.submissionDocTypeInput)] = input.value;
    });
  }

  if (reviewerAccountGrid) {
    reviewerAccountGrid.addEventListener("click", (event) => {
      const toggleButton = event.target.closest("[data-toggle-reviewer-access]");
      if (!toggleButton) {
        return;
      }
      const reviewer = reviewerAccounts.find(
        (item) => item.reviewerId === toggleButton.dataset.toggleReviewerAccess
      );
      if (!reviewer) {
        return;
      }
      reviewer.accessApproved = !reviewer.accessApproved;
      renderReviewerAccountGrid();
    });
  }

  if (assignmentStageTabs) {
    assignmentStageTabs.addEventListener("click", (event) => {
      const stageButton = event.target.closest("[data-assignment-stage]");
      if (!stageButton) {
        return;
      }
      assignmentStageEditingRow = null;
      activeAssignmentStage = Number(stageButton.dataset.assignmentStage) || 1;
      renderAssignmentStageManagement();
    });
  }

  if (statusAssignmentTabs) {
    statusAssignmentTabs.addEventListener("click", (event) => {
      const stageButton = event.target.closest("[data-status-assignment-stage]");
      if (!stageButton) {
        return;
      }
      activeStatusAssignmentStage = Number(stageButton.dataset.statusAssignmentStage) || 1;
      renderStatusAssignmentTabs();
      renderStatusAssignmentGrid();
    });
  }

  if (statusProgressTabs) {
    statusProgressTabs.addEventListener("click", (event) => {
      const tabButton = event.target.closest("[data-status-progress-tab]");
      if (!tabButton) {
        return;
      }
      activeStatusProgressType = tabButton.dataset.statusProgressTab || "track";
      renderStatusProgressTabs();
      renderStatusProgressGrid();
    });
  }

  if (statusReviewerTabs) {
    statusReviewerTabs.addEventListener("click", (event) => {
      const stageButton = event.target.closest("[data-status-reviewer-stage]");
      if (!stageButton) {
        return;
      }
      activeStatusReviewerStage = Number(stageButton.dataset.statusReviewerStage) || 1;
      renderStatusReviewerTabs();
      renderStatusReviewerGrid();
    });
  }

  if (resultInquiryTabs) {
    resultInquiryTabs.addEventListener("click", (event) => {
      const tabButton = event.target.closest("[data-result-inquiry-tab]");
      if (!tabButton) {
        return;
      }
      activeResultInquiryTab = tabButton.dataset.resultInquiryTab || "stage-1";
      renderResultInquiryTabs();
      renderResultInquirySummary();
      renderResultInquiryGrid();
    });
  }

  if (assignmentStageActions) {
    assignmentStageActions.addEventListener("click", (event) => {
      if (event.target.closest("[data-load-previous-assignment-stage]")) {
        openAssignmentLoadModal();
        return;
      }
      if (event.target.closest("[data-open-assignment-evaluator-settings]")) {
        openAssignmentEvaluatorSettingsModal();
        return;
      }
      if (event.target.closest("[data-clear-assignment-stage]")) {
        openAssignmentCancelConfirm("stage");
        return;
      }
    });
  }

  assignmentEvaluatorSettingsCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeAssignmentEvaluatorSettingsModal();
    });
  });

  if (assignmentEvaluatorDecrease) {
    assignmentEvaluatorDecrease.addEventListener("click", () => {
      assignmentEvaluatorDraftCount = normalizeAssignmentEvaluatorCount(assignmentEvaluatorDraftCount - 1);
      renderAssignmentEvaluatorSettingsModal();
    });
  }

  if (assignmentEvaluatorIncrease) {
    assignmentEvaluatorIncrease.addEventListener("click", () => {
      assignmentEvaluatorDraftCount = normalizeAssignmentEvaluatorCount(assignmentEvaluatorDraftCount + 1);
      renderAssignmentEvaluatorSettingsModal();
    });
  }

  if (assignmentEvaluatorSettingsSubmit) {
    assignmentEvaluatorSettingsSubmit.addEventListener("click", () => {
      saveAssignmentEvaluatorSettings();
    });
  }

  if (assignmentStageGrid) {
    assignmentStageGrid.addEventListener("click", (event) => {
      const editButton = event.target.closest("[data-edit-assignment-row]");
      if (editButton) {
        startAssignmentStageEdit(editButton.dataset.editAssignmentRow);
        return;
      }

      const cancelEditButton = event.target.closest("[data-cancel-assignment-edit]");
      if (cancelEditButton) {
        cancelAssignmentStageEdit();
        return;
      }

      const saveButton = event.target.closest("[data-save-assignment-row]");
      if (saveButton) {
        const rowElement = saveButton.closest("tr");
        if (!rowElement) {
          return;
        }
        const values = Array.from(rowElement.querySelectorAll("[data-assignment-edit-index]"))
          .sort((left, right) => Number(left.dataset.assignmentEditIndex) - Number(right.dataset.assignmentEditIndex))
          .map((input) => input.value.trim());
        saveAssignmentStageRow(saveButton.dataset.saveAssignmentRow, values);
        return;
      }

      const clearButton = event.target.closest("[data-clear-assignment-row]");
      if (!clearButton) {
        return;
      }
      openAssignmentCancelConfirm("row", clearButton.dataset.clearAssignmentRow);
    });
  }

  if (statusAssignmentGrid) {
    statusAssignmentGrid.addEventListener("click", (event) => {
      const detailButton = event.target.closest("[data-open-status-assignment-detail]");
      if (!detailButton) {
        return;
      }
      openStatusAssignmentDetailModal(Number(detailButton.dataset.openStatusAssignmentDetail));
    });
  }

  if (statusReviewerGrid) {
    statusReviewerGrid.addEventListener("click", (event) => {
      const detailButton = event.target.closest("[data-open-status-reviewer-detail]");
      if (!detailButton) {
        return;
      }
      openStatusReviewerDetailModal(detailButton.dataset.openStatusReviewerDetail);
    });
  }

  if (resultInquiryGrid) {
    resultInquiryGrid.addEventListener("click", (event) => {
      const detailButton = event.target.closest("[data-open-result-detail]");
      if (!detailButton) {
        return;
      }
      openResultInquiryDetailModal(detailButton.dataset.openResultDetail);
    });
  }

  if (resultDownloadGrid) {
    resultDownloadGrid.addEventListener("click", (event) => {
      const downloadButton = event.target.closest("[data-download-result-artifact]");
      if (!downloadButton) {
        return;
      }
      downloadResultArtifact(downloadButton.dataset.downloadResultArtifact);
    });
  }

  resultDownloadActionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      downloadResultArtifact(button.dataset.downloadResultArtifact);
    });
  });

  statusDetailCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeStatusDetailModal();
    });
  });

  if (statusDetailPreviewButton) {
    statusDetailPreviewButton.addEventListener("click", () => {
      openReviewerScreenPreviewPopup();
    });
  }

  if (messageCenterOpenButton) {
    messageCenterOpenButton.addEventListener("click", () => {
      openMessageCenterModal();
    });
  }

  messageCenterCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeMessageCenterModal();
    });
  });

  if (messageCenterThreadList) {
    messageCenterThreadList.addEventListener("click", (event) => {
      const threadButton = event.target.closest("[data-message-thread]");
      if (!threadButton) {
        return;
      }
      activeMessageThreadReviewerId = threadButton.dataset.messageThread || "";
      if (messageComposerState.recipient !== "all") {
        messageComposerState.recipient = activeMessageThreadReviewerId;
      }
      renderMessageCenter();
    });
  }

  if (messageRecipientSelect) {
    messageRecipientSelect.addEventListener("change", (event) => {
      messageComposerState.recipient = event.target.value || "";
    });
  }

  if (messageApplicantSelect) {
    messageApplicantSelect.addEventListener("change", (event) => {
      messageComposerState.applicantNumber = event.target.value || "";
    });
  }

  if (messageComposerInput) {
    messageComposerInput.addEventListener("input", (event) => {
      messageComposerState.content = event.target.value;
    });
  }

  if (messageComposerReset) {
    messageComposerReset.addEventListener("click", () => {
      resetMessageComposerState();
    });
  }

  if (messageCenterForm) {
    messageCenterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      submitMessageCenterForm();
    });
  }

  assignmentCancelConfirmCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeAssignmentCancelConfirm();
    });
  });

  if (assignmentCancelConfirmSubmit) {
    assignmentCancelConfirmSubmit.addEventListener("click", () => {
      confirmAssignmentStageRowClear();
    });
  }

  assignmentLoadCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeAssignmentLoadModal();
    });
  });

  if (assignmentLoadSearchInput) {
    assignmentLoadSearchInput.addEventListener("input", (event) => {
      assignmentLoadState.search = event.target.value;
      renderAssignmentLoadModal();
    });
  }

  if (assignmentLoadSearchClear) {
    assignmentLoadSearchClear.addEventListener("click", () => {
      assignmentLoadState.search = "";
      if (assignmentLoadSearchInput) {
        assignmentLoadSearchInput.value = "";
        assignmentLoadSearchInput.focus();
      }
      renderAssignmentLoadModal();
    });
  }

  if (assignmentLoadModal) {
    assignmentLoadModal.addEventListener("change", (event) => {
      const filterInput = event.target.closest("[data-assignment-load-filter]");
      if (filterInput) {
        const filterKey = filterInput.dataset.assignmentLoadFilter;
        assignmentLoadState.filters[filterKey] = filterInput.checked;
        if (filterInput.checked) {
          getAssignmentLoadCriteriaRows().forEach((row) => {
            assignmentLoadState.selectedApplicantNumbers.add(row.applicantNumber);
          });
        } else {
          getAssignmentLoadRowsByFilterKey(filterKey).forEach((row) => {
            assignmentLoadState.selectedApplicantNumbers.delete(row.applicantNumber);
          });
        }
        renderAssignmentLoadModal();
        return;
      }

      const selectAllCheckbox = event.target.closest("[data-assignment-load-select-all]");
      if (selectAllCheckbox) {
        getAssignmentLoadVisibleRows().forEach((row) => {
          if (selectAllCheckbox.checked) {
            assignmentLoadState.selectedApplicantNumbers.add(row.applicantNumber);
          } else {
            assignmentLoadState.selectedApplicantNumbers.delete(row.applicantNumber);
          }
        });
        renderAssignmentLoadModal();
        return;
      }

      const rowCheckbox = event.target.closest("[data-assignment-load-select]");
      if (!rowCheckbox) {
        return;
      }

      if (rowCheckbox.checked) {
        assignmentLoadState.selectedApplicantNumbers.add(rowCheckbox.dataset.assignmentLoadSelect);
      } else {
        assignmentLoadState.selectedApplicantNumbers.delete(rowCheckbox.dataset.assignmentLoadSelect);
      }
      renderAssignmentLoadModal();
    });
  }

  if (assignmentLoadSubmit) {
    assignmentLoadSubmit.addEventListener("click", () => {
      applyAssignmentLoadSelection();
    });
  }

  if (submissionDocTypeSubmit) {
    submissionDocTypeSubmit.addEventListener("click", () => {
      saveSubmissionDocumentTypes();
    });
  }

  submissionUploadOpenButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openSubmissionUploadModal();
    });
  });

  submissionUploadCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeSubmissionUploadModal();
    });
  });

  if (triggerSubmissionUploadButton && submissionUploadInput) {
    triggerSubmissionUploadButton.addEventListener("click", () => {
      submissionUploadInput.click();
    });
  }

  if (submissionUploadInput && submissionUploadFileName && submissionUploadSubmit) {
    submissionUploadSubmit.disabled = true;
    submissionUploadInput.addEventListener("change", () => {
      const file = submissionUploadInput.files && submissionUploadInput.files[0];
      submissionUploadFileName.textContent = file ? file.name : "선택된 파일이 없습니다.";
      submissionUploadSubmit.disabled = !file;
    });
  }

  if (submissionUploadSubmit) {
    submissionUploadSubmit.addEventListener("click", () => {
      if (!submissionUploadInput || !submissionUploadInput.files || !submissionUploadInput.files[0]) {
        return;
      }
      applySubmissionUploadBatch(submissionUploadInput.files[0].name);
      closeSubmissionUploadModal();
    });
  }

  additionalSubmissionUploadOpenButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openAdditionalSubmissionUploadModal();
    });
  });

  additionalSubmissionUploadCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeAdditionalSubmissionUploadModal();
    });
  });

  if (triggerAdditionalSubmissionUploadButton && additionalSubmissionUploadInput) {
    triggerAdditionalSubmissionUploadButton.addEventListener("click", () => {
      additionalSubmissionUploadInput.click();
    });
  }

  if (
    additionalSubmissionUploadInput &&
    additionalSubmissionUploadFileName &&
    additionalSubmissionUploadSubmit
  ) {
    additionalSubmissionUploadSubmit.disabled = true;
    additionalSubmissionUploadInput.addEventListener("change", () => {
      const file = additionalSubmissionUploadInput.files && additionalSubmissionUploadInput.files[0];
      additionalSubmissionUploadFileName.textContent = file ? file.name : "선택된 파일이 없습니다.";
      additionalSubmissionUploadSubmit.disabled = !file;
    });
  }

  if (additionalSubmissionUploadSubmit) {
    additionalSubmissionUploadSubmit.addEventListener("click", async () => {
      if (
        !additionalSubmissionUploadInput ||
        !additionalSubmissionUploadInput.files ||
        !additionalSubmissionUploadInput.files[0]
      ) {
        return;
      }

      const uploadFile = additionalSubmissionUploadInput.files[0];
      additionalSubmissionUploadSubmit.disabled = true;
      additionalSubmissionUploadSubmit.textContent = "처리 중...";

      try {
        await applyAdditionalSubmissionUploadBatch(uploadFile);
      } catch (error) {
        additionalSubmissionUploadSourceName = uploadFile.name;
        additionalSubmissionUploadHistory = [
          {
            status: "skipped",
            originalName: uploadFile.name,
            reason: "ZIP 처리 실패",
            detail: error instanceof Error ? error.message : "ZIP 파일 구조를 확인하지 못했습니다."
          }
        ];
        renderAdditionalSubmissionUploadResults();
        resetAdditionalSubmissionUploadModal();
      }
    });
  }

  immigrationReviewOpenButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openImmigrationReviewModal(activeImmigrationReviewCaseId);
    });
  });

  closeApplicantUploadButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeApplicantUploadModal();
    });
  });

  immigrationReviewCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeImmigrationReviewModal();
    });
  });

  immigrationDetailOpenButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openImmigrationDetailModal(button.dataset.openImmigrationDetail);
    });
  });

  if (applicantImmigrationGrid) {
    applicantImmigrationGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-open-immigration-detail]");
      if (!button) {
        return;
      }
      openImmigrationDetailModal(button.dataset.openImmigrationDetail);
    });
  }

  if (applicantManageGrid) {
    applicantManageGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-open-applicant-detail]");
      if (!button) {
        return;
      }
      openApplicantDetailModal(button.dataset.openApplicantDetail);
    });
  }

  immigrationDetailCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeImmigrationDetailModal();
    });
  });

  if (immigrationDetailEditTable) {
    immigrationDetailEditTable.addEventListener("change", (event) => {
      const input = event.target.closest("[data-immigration-record-field]");
      if (!input) {
        return;
      }
      const record = immigrationDetailDraftRecords[Number(input.dataset.immigrationRecordIndex)];
      if (!record) {
        return;
      }
      record[input.dataset.immigrationRecordField] = input.value;
      renderImmigrationDetail(getActiveImmigrationDetail());
    });
  }

  if (immigrationDetailResetButton) {
    immigrationDetailResetButton.addEventListener("click", () => {
      resetImmigrationDetailChanges();
    });
  }

  if (immigrationDetailSaveButton) {
    immigrationDetailSaveButton.addEventListener("click", () => {
      saveImmigrationDetailChanges();
    });
  }

  applicantDetailCloseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeApplicantDetailModal();
    });
  });

  if (applicantDetailModal) {
    applicantDetailModal.addEventListener("click", (event) => {
      const editButton = event.target.closest("[data-edit-applicant-card]");
      if (editButton) {
        const cardType = editButton.dataset.editApplicantCard;
        const cardIndex = Number(editButton.dataset.applicantCardIndex ?? -1);
        setApplicantDetailCardEditing(cardType, cardIndex, true);
        renderApplicantDetail(getActiveApplicantDetail());
        return;
      }

      const cancelButton = event.target.closest("[data-cancel-applicant-card]");
      if (cancelButton) {
        const cardType = cancelButton.dataset.cancelApplicantCard;
        const cardIndex = Number(cancelButton.dataset.applicantCardIndex ?? -1);
        setApplicantDetailCardEditing(cardType, cardIndex, false);
        renderApplicantDetail(getActiveApplicantDetail());
        return;
      }

      const saveButton = event.target.closest("[data-save-applicant-card]");
      if (saveButton) {
        saveApplicantDetailCard(saveButton);
      }
    });
  }

  if (immigrationReviewCaseList) {
    immigrationReviewCaseList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-review-case]");
      if (!button) {
        return;
      }
      activeImmigrationReviewCaseId = button.dataset.reviewCase;
      resetImmigrationReviewDraft(activeImmigrationReviewCaseId);
      renderImmigrationReviewCaseList();
      renderImmigrationReviewCaseDetail();
    });
  }

  if (immigrationReviewCaseDetail) {
    immigrationReviewCaseDetail.addEventListener("click", (event) => {
      const saveButton = event.target.closest("[data-save-immigration-review]");
      if (saveButton) {
        saveImmigrationReviewChanges();
        return;
      }

      const resetButton = event.target.closest("[data-reset-immigration-review]");
      if (resetButton) {
        resetImmigrationReviewChanges();
      }
    });

    immigrationReviewCaseDetail.addEventListener("change", (event) => {
      const input = event.target.closest("[data-review-record-field]");
      if (!input) {
        return;
      }
      updateReviewRecord(
        activeImmigrationReviewCaseId,
        Number(input.dataset.reviewRecordIndex),
        input.dataset.reviewRecordField,
        input.value
      );
    });
  }

  window.addEventListener("beforeunload", () => {
    Object.values(reviewPdfUrlCache).forEach((url) => {
      URL.revokeObjectURL(url);
    });
  });

  if (triggerApplicantUploadButton && applicantUploadInput) {
    triggerApplicantUploadButton.addEventListener("click", () => {
      applicantUploadInput.click();
    });
  }

  if (applicantUploadHelpButton) {
    applicantUploadHelpButton.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleApplicantHelpTooltip();
    });
  }

  if (triggerReviewerUploadButton && reviewerUploadInput) {
    triggerReviewerUploadButton.addEventListener("click", () => {
      reviewerUploadInput.click();
    });
  }

  if (reviewerUploadHelpButton) {
    reviewerUploadHelpButton.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleReviewerHelpTooltip();
    });
  }

  if (applicantUploadInput && applicantUploadFileName && applicantUploadSubmit) {
    applicantUploadSubmit.disabled = true;
    applicantUploadInput.addEventListener("change", () => {
      const file = applicantUploadInput.files && applicantUploadInput.files[0];
      applicantUploadFileName.textContent = file ? file.name : "선택된 파일이 없습니다.";
      applicantUploadSubmit.disabled = !file;
    });
  }

  if (reviewerUploadInput && reviewerUploadFileName && reviewerUploadSubmit) {
    reviewerUploadSubmit.disabled = true;
    reviewerUploadInput.addEventListener("change", () => {
      const file = reviewerUploadInput.files && reviewerUploadInput.files[0];
      reviewerUploadFileName.textContent = file ? file.name : "선택된 파일이 없습니다.";
      reviewerUploadSubmit.disabled = !file;
    });
  }

  if (applicantUploadSubmit) {
    applicantUploadSubmit.addEventListener("click", () => {
      if (!applicantUploadInput || !applicantUploadInput.files || !applicantUploadInput.files[0]) {
        return;
      }
      closeApplicantUploadModal();
    });
  }

  if (reviewerUploadSubmit) {
    reviewerUploadSubmit.addEventListener("click", () => {
      if (!reviewerUploadInput || !reviewerUploadInput.files || !reviewerUploadInput.files[0]) {
        return;
      }
      closeReviewerUploadModal();
    });
  }

  window.addEventListener("hashchange", () => {
    renderRoute(getCurrentRouteId());
  });

  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }
    closeAllPageSizeMenus();
    if (activeTableFilterContext) {
      hideTableFilterPopover();
      return;
    }
    if (messageCenterModal && !messageCenterModal.classList.contains("hidden")) {
      closeMessageCenterModal();
      return;
    }
    if (statusDetailModal && !statusDetailModal.classList.contains("hidden")) {
      closeStatusDetailModal();
      return;
    }
    if (assignmentCancelConfirmModal && !assignmentCancelConfirmModal.classList.contains("hidden")) {
      closeAssignmentCancelConfirm();
      return;
    }
    if (assignmentLoadModal && !assignmentLoadModal.classList.contains("hidden")) {
      closeAssignmentLoadModal();
      return;
    }
    if (applicantDetailModal && !applicantDetailModal.classList.contains("hidden")) {
      closeApplicantDetailModal();
      return;
    }
    if (immigrationDetailModal && !immigrationDetailModal.classList.contains("hidden")) {
      closeImmigrationDetailModal();
      return;
    }
    if (immigrationReviewModal && !immigrationReviewModal.classList.contains("hidden")) {
      closeImmigrationReviewModal();
      return;
    }
    if (submissionUploadModal && !submissionUploadModal.classList.contains("hidden")) {
      closeSubmissionUploadModal();
      return;
    }
    if (reviewerUploadModal && !reviewerUploadModal.classList.contains("hidden")) {
      closeReviewerUploadModal();
      return;
    }
    if (additionalSubmissionUploadModal && !additionalSubmissionUploadModal.classList.contains("hidden")) {
      closeAdditionalSubmissionUploadModal();
      return;
    }
    if (assignmentEvaluatorSettingsModal && !assignmentEvaluatorSettingsModal.classList.contains("hidden")) {
      closeAssignmentEvaluatorSettingsModal();
      return;
    }
    if (submissionSettingsModal && !submissionSettingsModal.classList.contains("hidden")) {
      closeSubmissionSettingsModal();
      return;
    }
    if (applicantUploadModal && !applicantUploadModal.classList.contains("hidden")) {
      closeApplicantUploadModal();
    }
  });

  if (messaging?.STORAGE_KEY) {
    window.addEventListener("storage", (event) => {
      if (event.key !== messaging.STORAGE_KEY) {
        return;
      }
      renderMessageCenter();
    });
  }

  document.addEventListener("click", (event) => {
    const clickedPageSizeMenu = event.target.closest(".table-page-size");
    if (!clickedPageSizeMenu) {
      closeAllPageSizeMenus();
    }
    const clickedTableFilter = event.target.closest(".table-filter-popover, [data-table-filter]");
    if (!clickedTableFilter) {
      hideTableFilterPopover();
    }

    const uploadHelpPairs = [
      [applicantUploadHelpButton, applicantUploadHelpTooltip, closeApplicantHelpTooltip],
      [reviewerUploadHelpButton, reviewerUploadHelpTooltip, closeReviewerHelpTooltip]
    ];

    uploadHelpPairs.forEach(([button, tooltip, closeHandler]) => {
      if (!button || !tooltip || tooltip.classList.contains("hidden")) {
        return;
      }
      if (tooltip.contains(event.target) || button.contains(event.target)) {
        return;
      }
      closeHandler();
    });
  });

  window.addEventListener("message", (event) => {
    if (!builderFrame || event.data?.type !== "builder-height") {
      return;
    }
    const nextHeight = Number(event.data.height);
    if (!Number.isFinite(nextHeight) || nextHeight <= 0) {
      return;
    }
    const appliedHeight = Math.ceil(nextHeight);
    const currentHeight = parseInt(builderFrame.style.height || "0", 10);
    if (currentHeight === appliedHeight) {
      return;
    }
    builderFrame.style.height = `${appliedHeight}px`;
  });

  window.addEventListener("resize", () => {
    syncNoticePreviewLayout();
    refreshAllTablePagination();
    if (!activeTableFilterContext) {
      return;
    }
    hideTableFilterPopover();
  });

  document.addEventListener(
    "scroll",
    () => {
      if (!activeTableFilterContext) {
        return;
      }
      hideTableFilterPopover();
    },
    true
  );

  renderRoute(getCurrentRouteId());
}

window.initAdminApp = initAdminApp;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    initAdminApp();
  });
} else {
  initAdminApp();
}
