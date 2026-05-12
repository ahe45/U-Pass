(function () {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  let lastReportedHeight = 0;
  let selectedTemplatePresetIndex = 0;
  let selectedQuestionTemplateIndex = 0;

  const candidates = [
    {
      "수험번호": "24001342",
      "성명": "김지원",
      "전형": "재외국민",
      "모집단위": "경영학과",
      "지원자구분": "중고교과정해외이수자",
      "국적": "대한민국",
      "심사상태": "진행중",
      "심사결과": "보완요청",
      "배정위원": "심사자A",
      "제출상태": "제출완료",
      "전형명": "2026 재외국민 특별전형",
      "휴대전화": "010-1234-5678",
      "비상연락처": "010-9999-8888",
      "이메일": "jiwon.kim@example.com",
      "보호자유형": "부모 해외근무",
      "출신국가": "미국"
    },
    {
      "수험번호": "24001357",
      "성명": "이민서",
      "전형": "재외국민",
      "모집단위": "컴퓨터공학과",
      "지원자구분": "전교육과정해외이수자",
      "국적": "대한민국",
      "심사상태": "대기",
      "심사결과": "미확정",
      "배정위원": "심사자B",
      "제출상태": "일부누락",
      "전형명": "2026 재외국민 특별전형",
      "휴대전화": "010-7845-1122",
      "비상연락처": "010-4567-1010",
      "이메일": "minseo.lee@example.com",
      "보호자유형": "부모 해외근무",
      "출신국가": "싱가포르"
    },
    {
      "수험번호": "24001401",
      "성명": "박하준",
      "전형": "재외국민",
      "모집단위": "국제학부",
      "지원자구분": "북한이탈주민",
      "국적": "대한민국",
      "심사상태": "완료",
      "심사결과": "적격",
      "배정위원": "심사자C",
      "제출상태": "제출완료",
      "전형명": "2026 재외국민 특별전형",
      "휴대전화": "010-2234-6789",
      "비상연락처": "010-9876-1111",
      "이메일": "hajun.park@example.com",
      "보호자유형": "기타",
      "출신국가": "캐나다"
    }
  ];

  const candidateColumnOptions = [
    { key: "수험번호", desc: "좌측 목록의 기본 식별값" },
    { key: "성명", desc: "지원자 이름" },
    { key: "전형", desc: "전형 구분" },
    { key: "모집단위", desc: "지원 학과/학부" },
    { key: "지원자구분", desc: "지원자 유형" },
    { key: "국적", desc: "국적 정보" },
    { key: "심사상태", desc: "대기/진행중/완료" },
    { key: "심사결과", desc: "적격/부적격/보완요청" },
    { key: "배정위원", desc: "담당 심사위원" },
    { key: "제출상태", desc: "서류 제출 상태" }
  ];

  const summaryFieldOptions = {
    basic: [
      { key: "수험번호", desc: "지원자 식별용" },
      { key: "성명", desc: "기본 표시" },
      { key: "전형명", desc: "지원 전형 전체명" },
      { key: "지원자구분", desc: "지원 유형" },
      { key: "모집단위", desc: "지원 학과/학부" },
      { key: "국적", desc: "국적 정보" },
      { key: "보호자유형", desc: "부모 해외근무 등" },
      { key: "출신국가", desc: "주요 해외 체류 국가" }
    ],
    contact: [
      { key: "휴대전화", desc: "본인 연락처" },
      { key: "비상연락처", desc: "보호자/가족 연락처" },
      { key: "이메일", desc: "지원자 이메일" }
    ]
  };

  const answerTypes = [
    { key: "single", label: "단일 선택" },
    { key: "multi", label: "복수 선택" },
    { key: "doc", label: "서류 체크" },
    { key: "date", label: "기간 입력" },
    { key: "system", label: "시스템 계산값" }
  ];

  const optionSupportedTypes = ["single", "multi", "doc"];
  const answerTypeOptionPresets = {
    single: [
      { label: "예", action: "다음 질문 진행" },
      { label: "아니오", action: "추가 확인 질문 표시" },
      { label: "확인불가", action: "보완 검토 상태로 표시" }
    ],
    multi: [
      { label: "해당 없음", action: "다음 질문 진행" },
      { label: "해당 항목 있음", action: "관련 항목 추가 확인" },
      { label: "기타", action: "기타 사유 입력 요청" }
    ],
    doc: [
      { label: "모두 제출", action: "정상 진행" },
      { label: "일부 누락", action: "누락 서류 안내 표시" },
      { label: "확인 필요", action: "보완 요청 후보 표시" }
    ]
  };
  const optionActionChoices = [
    "다음 질문 진행",
    "추가 확인 질문 표시",
    "보완 검토 상태로 표시",
    "관련 항목 추가 확인",
    "기타 사유 입력 요청",
    "정상 진행",
    "누락 서류 안내 표시",
    "보완 요청 후보 표시"
  ];
  const PREVIEW_STORAGE_KEY = "u-pass-builder-preview-state";
  const linkedDataSourceOptions = [
    { key: "", label: "연동 안 함", desc: "질문만 표시하고 별도 데이터를 붙이지 않습니다." },
    { key: "educationHistory", label: "재학 이력", desc: "지원자 등록의 재학 이력을 표 형태로 연동합니다." },
    { key: "guardianEmploymentHistory", label: "보호자 근무 이력", desc: "보호자 근무/파견 이력을 불러와 심사화면에 표시합니다." },
    { key: "immigrationData", label: "출입국 데이터", desc: "출입국 등록 데이터를 심사화면의 검토 표로 표시합니다." }
  ];
  const linkedDataSourceMeta = {
    educationHistory: {
      title: "재학/이수단위(지원자)",
      shortLabel: "재학 이력",
      caption: "지원자 등록에 업로드한 재학 이력 데이터를 연동합니다.",
      fields: ["교육과정", "소재국", "학교명", "학년제", "시작일", "종료일", "재학기간"]
    },
    guardianEmploymentHistory: {
      title: "보호자 해외재직 경력 정보",
      shortLabel: "보호자 근무 이력",
      caption: "보호자 근무/파견 이력을 연동해 자격 기준 검토에 사용합니다.",
      fields: ["관계", "근무국가", "근무처", "재직형태", "근무시작일", "근무종료일", "근무기간"]
    },
    immigrationData: {
      title: "출입국 이력",
      shortLabel: "출입국 데이터",
      caption: "출입국 등록 데이터의 체류 이력을 심사화면에 연동합니다.",
      fields: ["대상구분", "출국일", "입국일", "해외체류일", "상태"]
    }
  };
  const linkedDataRecords = {
    "24001342": {
      educationHistory: [
        { curriculum: "초등", country: "영국", schoolName: "Green Meadow Primary School", gradeSystem: "13학년제", startDate: "2012-09-11", endDate: "2015-07-13", semesters: 6, durationDays: 1035 },
        { curriculum: "중등", country: "대한민국", schoolName: "서울영문초등학교", gradeSystem: "12학년제", startDate: "2015-08-24", endDate: "2019-02-13", semesters: 7, durationDays: 1269 },
        { curriculum: "중등", country: "대한민국", schoolName: "문래중학교", gradeSystem: "12학년제", startDate: "2019-03-04", endDate: "2021-02-17", semesters: 4, durationDays: 716 },
        { curriculum: "고등", country: "미국", schoolName: "Tenafly High School", gradeSystem: "12학년제", startDate: "2021-08-09", endDate: "2025-06-18", semesters: 8, durationDays: 1409 }
      ],
      guardianEmploymentHistory: [
        { relation: "부", country: "미국", employer: "Korea Trade Center LA", employmentType: "국외파견근무자", startDate: "2021-02-08", endDate: "2025-02-09", status: "재직중", durationDays: 1463 },
        { relation: "모", country: "미국", employer: "LA Global Partners", employmentType: "현지법인근무자", startDate: "2021-03-15", endDate: "2024-12-31", status: "근무완료", durationDays: 1388 }
      ],
      immigrationData: [
        { subjectType: "본인", departureDate: "2021-08-07", entryDate: "2021-12-21", stayDays: 136, status: "정상" },
        { subjectType: "본인", departureDate: "2022-01-10", entryDate: "2022-08-18", stayDays: 220, status: "정상" },
        { subjectType: "본인", departureDate: "2023-01-09", entryDate: "2023-06-25", stayDays: 167, status: "정상" },
        { subjectType: "보호자", departureDate: "2024-01-03", entryDate: "2024-07-11", stayDays: 190, status: "검토 필요" }
      ]
    },
    "24001357": {
      educationHistory: [
        { curriculum: "초등", country: "싱가포르", schoolName: "North Bay Primary", gradeSystem: "6학년제", startDate: "2013-01-07", endDate: "2018-11-22", semesters: 12, durationDays: 2145 },
        { curriculum: "중등", country: "싱가포르", schoolName: "Jurong Secondary", gradeSystem: "4학년제", startDate: "2019-01-07", endDate: "2022-11-18", semesters: 8, durationDays: 1411 }
      ],
      guardianEmploymentHistory: [
        { relation: "부", country: "싱가포르", employer: "ASEAN Mobility Pte.", employmentType: "현지법인근무자", startDate: "2018-12-01", endDate: "2025-02-28", status: "재직중", durationDays: 2282 }
      ],
      immigrationData: [
        { subjectType: "본인", departureDate: "2022-12-21", entryDate: "2023-02-10", stayDays: 51, status: "정상" },
        { subjectType: "보호자", departureDate: "2023-03-04", entryDate: "2023-08-31", stayDays: 180, status: "정상" }
      ]
    },
    "24001401": {
      educationHistory: [
        { curriculum: "고등", country: "캐나다", schoolName: "Vancouver Global Academy", gradeSystem: "12학년제", startDate: "2021-09-01", endDate: "2024-06-15", semesters: 6, durationDays: 1018 }
      ],
      guardianEmploymentHistory: [
        { relation: "모", country: "캐나다", employer: "North Mission Center", employmentType: "국외 선교자", startDate: "2020-01-02", endDate: "2024-08-30", status: "근무완료", durationDays: 1702 }
      ],
      immigrationData: [
        { subjectType: "본인", departureDate: "2023-01-12", entryDate: "2023-10-02", stayDays: 263, status: "정상" }
      ]
    }
  };

  const defaultCandidateColumns = ["수험번호", "성명", "전형", "모집단위", "지원자구분", "심사결과"];
  const defaultSummaryFields = ["수험번호", "성명", "전형명", "지원자구분", "모집단위", "휴대전화", "이메일"];
  const tabTypeOptions = ["항목 확인/체크", "기간 확인/체크", "데이터 계산", "기간 계산", "최종결과"];
  const templateTabPresets = [
    {
      name: "항목 체크 템플릿",
      desc: "기본 자격과 제출 항목을 순서대로 확인하는 탭입니다.",
      type: "항목 확인/체크"
    },
    {
      name: "기간 계산 템플릿",
      desc: "체류 및 재학 기간을 계산해 기준 충족 여부를 확인하는 탭입니다.",
      type: "기간 계산"
    },
    {
      name: "최종 결과 템플릿",
      desc: "최종 판단과 심사 메모를 정리하는 마감용 탭입니다.",
      type: "최종결과"
    }
  ];
  const questionTemplatePresets = [
    {
      name: "기본 확인 질문",
      desc: "예/아니오 기준으로 확인 결과를 빠르게 판단하는 질문입니다.",
      section: "항목 확인",
      title: "기본 확인이 완료되었습니까?",
      help: "기준 충족 여부를 확인한 뒤 결과를 선택합니다.",
      type: "single",
      width: 12
    },
    {
      name: "서류 체크 질문",
      desc: "필수 제출서류 누락 여부를 점검하는 문항입니다.",
      section: "제출서류 확인",
      title: "필수 서류가 모두 제출되었습니까?",
      help: "누락된 서류가 있으면 후속 검토가 가능하도록 체크합니다.",
      type: "doc",
      width: 12
    },
    {
      name: "기간 확인 질문",
      desc: "시작일과 종료일을 확인해야 하는 질문 템플릿입니다.",
      section: "기간 확인",
      title: "해당 기간 정보가 모두 확인되었습니까?",
      help: "증빙서류 기준으로 기간 정보를 확인합니다.",
      type: "date",
      width: 12
    },
    {
      name: "계산 결과 질문",
      desc: "자동 계산값을 검토하고 기준 충족 여부를 판단하는 질문입니다.",
      section: "자동 계산",
      title: "자동 계산 결과가 기준을 충족합니까?",
      help: "시스템 계산 결과를 검토해 다음 단계 진행 여부를 판단합니다.",
      type: "system",
      width: 12
    }
  ];

  function makeQuestion(id, section, title, help, type, width) {
    const question = {
      id,
      section,
      title,
      help,
      type,
      width,
      linkedData: {
        source: ""
      },
      options: [],
      rules: [
        {
          tokens: [
            ["keyword", "만약"],
            ["rule", "이 질문의 답변이 기준 미충족이면"],
            ["action", "경고 배너 표시"]
          ]
        }
      ]
    };

    if (optionSupportedTypes.includes(type)) {
      question.options = answerTypeOptionPresets[type].map((option) => ({ ...option }));
    }
    if (type === "date") {
      question.dateConfig = { startLabel: "시작일", endLabel: "종료일", placeholder: "YYYY-MM-DD" };
    }
    if (type === "system") {
      question.systemConfig = { source: "자동 계산 결과", format: "텍스트 표시" };
    }
    return question;
  }

  const state = {
    currentStep: 0,
    selectedCandidateColumns: [...defaultCandidateColumns],
    selectedSummaryFields: [...defaultSummaryFields],
    tabs: [
      { id: "t1", name: "지원/제출서류", desc: "제출서류 일치 여부와 필수 제출여부를 확인하는 시작 탭", type: "항목 확인/체크" },
      { id: "t2", name: "재학/이수단위", desc: "재학기간, 학년제, 이수학기를 확인하는 탭", type: "기간 확인/체크" },
      { id: "t3", name: "인적사항/해외근무", desc: "부모 인적사항과 해외근무 이력을 확인하는 탭", type: "항목 확인/체크" },
      { id: "t4", name: "재외국민 자격기준", desc: "자격 가능 기간과 국가 일치를 판단하는 탭", type: "데이터 계산" },
      { id: "t5", name: "체류", desc: "지원자 및 부모 체류 요건을 확인하는 탭", type: "기간 계산" },
      { id: "t6", name: "심사결과", desc: "최종 판단과 심사총평을 입력하는 탭", type: "최종결과" }
    ],
    selectedTabId: "t1",
    selectedQuestionId: "q1",
    selectedLayoutQuestionId: "q1",
    previewTabId: "t1",
    questions: {
      t1: [
        makeQuestion("q1", "제출서류 확인", "제출서류와 지원 정보가 서로 일치합니까?", "이름, 수험번호, 모집단위 기준으로 주요 제출서류의 정보 일치 여부를 확인합니다.", "single", 12),
        makeQuestion("q2", "제출서류 확인", "필수 제출서류가 모두 제출되었습니까?", "필수 서류 누락 여부를 체크합니다.", "doc", 12),
        makeQuestion("q3", "지원자 자격 확인", "지원자 자격 유형은 무엇입니까?", "지원자 유형에 따라 이후 탭의 문항 구성이 달라집니다.", "single", 6),
        makeQuestion("q4", "지원자 자격 확인", "보호자 재직 형태는 무엇입니까?", "부모 해외근무, 자영업, 기타 사유 중 하나를 선택합니다.", "single", 6)
      ],
      t2: [
        makeQuestion("q5", "학교 이력", "해외 학교 재학 이력이 모두 입력되었습니까?", "학교명, 국가, 시작일, 종료일을 빠짐없이 입력합니다.", "doc", 12),
        makeQuestion("q6", "이수 학기", "총 이수학기가 기준을 충족합니까?", "자동 계산된 총 이수학기 결과를 기준과 비교합니다.", "system", 12)
      ],
      t3: [
        makeQuestion("q7", "인적사항", "부모 및 친권 정보가 확인되었습니까?", "가족관계와 친권 관련 증빙서류를 확인합니다.", "single", 6),
        makeQuestion("q8", "해외근무", "해외근무 기간이 자격기준과 연동될 수 있습니까?", "근무 시작일/종료일과 근무국가가 확인되어야 합니다.", "date", 6)
      ],
      t4: [
        makeQuestion("q9", "자격 가능 기간", "재외국민 자격 가능 기간이 정상 계산되었습니까?", "해외근무 정보와 학교 재학정보를 바탕으로 자격 가능 기간을 계산합니다.", "system", 12),
        makeQuestion("q10", "국가 일치", "근무국가와 학교 소재국이 일치합니까?", "근무처 소재국과 재학국가를 비교합니다.", "single", 12)
      ],
      t5: [
        makeQuestion("q11", "체류 계산", "지원자 체류일수가 기준을 충족합니까?", "출입국 이력을 기준으로 자동 계산된 결과를 확인합니다.", "system", 8),
        makeQuestion("q12", "체류 계산", "부모 체류 관련 보완 확인이 필요합니까?", "특이 체류 패턴이 있는지 확인합니다.", "single", 4)
      ],
      t6: [
        makeQuestion("q13", "최종 판정", "최종 판정은 무엇입니까?", "심사 기준 검토 후 최종 결과를 선택합니다.", "single", 6),
        makeQuestion("q14", "최종 판정", "심사 총평을 작성했습니까?", "근거 요약과 특이사항을 기록합니다.", "multi", 6)
      ]
    }
  };

  state.questions.t2[0].linkedData.source = "educationHistory";
  state.questions.t3[1].linkedData.source = "guardianEmploymentHistory";
  state.questions.t4[0].linkedData.source = "educationHistory";
  state.questions.t5[0].linkedData.source = "immigrationData";

  function getNextTabId() {
    return `t${
      state.tabs.reduce((maxId, tab) => {
        const numericId = Number(String(tab.id).replace(/^t/, "")) || 0;
        return Math.max(maxId, numericId);
      }, 0) + 1
    }`;
  }

  function getNextQuestionId() {
    const nextNumber =
      Object.values(state.questions)
        .flat()
        .reduce((maxId, question) => {
          const matched = String(question.id).match(/(\d+)(?!.*\d)/);
          return Math.max(maxId, matched ? Number(matched[1]) : 0);
        }, 0) + 1;
    return `q${nextNumber}`;
  }

  function buildQuestionFromTabType(tabId, tabName, tabType) {
    if (tabType === "기간 확인/체크") {
      return makeQuestion(
        `${tabId}-q1`,
        "기간 확인",
        `${tabName} 기간 확인이 완료되었습니까?`,
        "시작일, 종료일, 증빙 기준으로 기간 정보를 확인합니다.",
        "date",
        12
      );
    }
    if (tabType === "데이터 계산") {
      return makeQuestion(
        `${tabId}-q1`,
        "자동 계산",
        `${tabName} 계산값이 기준을 충족합니까?`,
        "시스템 계산 결과를 검토해 다음 단계 진행 여부를 판단합니다.",
        "system",
        12
      );
    }
    if (tabType === "기간 계산") {
      return makeQuestion(
        `${tabId}-q1`,
        "기간 계산",
        `${tabName} 계산 결과를 확인했습니까?`,
        "기간 관련 자동 계산 결과와 기준 충족 여부를 함께 확인합니다.",
        "system",
        12
      );
    }
    if (tabType === "최종결과") {
      return makeQuestion(
        `${tabId}-q1`,
        "최종 결과",
        `${tabName} 결과를 확정합니까?`,
        "최종 판정과 총평 입력 여부를 확인합니다.",
        "single",
        12
      );
    }
    return makeQuestion(
      `${tabId}-q1`,
      "항목 확인",
      `${tabName} 항목을 모두 확인했습니까?`,
      "제출 항목과 체크 포인트를 순서대로 검토합니다.",
      "single",
      12
    );
  }

  function buildBlankQuestion(tabId) {
    const tab = state.tabs.find((item) => item.id === tabId);
    const selectedQuestion = getQuestionsByTab(tabId).find((question) => question.id === state.selectedQuestionId);
    const nextQuestionNumber = getQuestionsByTab(tabId).length + 1;
    return makeQuestion(
      getNextQuestionId(),
      selectedQuestion?.section || tab?.name || "질문 섹션",
      `새 질문 ${nextQuestionNumber}`,
      "질문 안내문을 입력하세요.",
      "single",
      12
    );
  }

  function buildQuestionFromPreset(tabId, preset) {
    return makeQuestion(
      getNextQuestionId(),
      preset.section,
      preset.title,
      preset.help,
      preset.type,
      preset.width
    );
  }

  function buildNewTab(mode = "blank") {
    const nextTabId = getNextTabId();
    const preset =
      mode === "template"
        ? templateTabPresets[state.tabs.length % templateTabPresets.length]
        : null;
    const nextType = preset?.type || tabTypeOptions[0];
    const nextName = preset?.name || `새 탭 ${state.tabs.length + 1}`;
    const nextDesc =
      preset?.desc || "새로 추가한 탭입니다. 질문과 레이아웃을 이어서 구성할 수 있습니다.";

    return {
      id: nextTabId,
      name: nextName,
      desc: nextDesc,
      type: nextType
    };
  }

  function addTab(mode = "blank") {
    const nextTab = buildNewTab(mode);
    state.tabs.push(nextTab);
    state.questions[nextTab.id] = [buildQuestionFromTabType(nextTab.id, nextTab.name, nextTab.type)];
    state.selectedTabId = nextTab.id;
    state.selectedQuestionId = state.questions[nextTab.id][0].id;
    state.selectedLayoutQuestionId = state.questions[nextTab.id][0].id;
    state.previewTabId = nextTab.id;
    renderAll();
  }

  function syncSelectedTabState(preferredTabId) {
    const fallbackTab = state.tabs.find((tab) => tab.id === preferredTabId) || state.tabs[0];
    if (!fallbackTab) {
      return;
    }

    state.selectedTabId = fallbackTab.id;
    state.previewTabId = state.tabs.some((tab) => tab.id === state.previewTabId) ? state.previewTabId : fallbackTab.id;

    const selectedQuestions = getQuestionsByTab(fallbackTab.id);
    const fallbackQuestion = selectedQuestions[0];
    if (!fallbackQuestion) {
      return;
    }

    if (!selectedQuestions.some((question) => question.id === state.selectedQuestionId)) {
      state.selectedQuestionId = fallbackQuestion.id;
    }
    if (!selectedQuestions.some((question) => question.id === state.selectedLayoutQuestionId)) {
      state.selectedLayoutQuestionId = fallbackQuestion.id;
    }
  }

  function moveTab(tabId, direction) {
    const currentIndex = state.tabs.findIndex((tab) => tab.id === tabId);
    if (currentIndex < 0) {
      return;
    }
    const targetIndex = currentIndex + direction;
    if (targetIndex < 0 || targetIndex >= state.tabs.length) {
      return;
    }
    const [tab] = state.tabs.splice(currentIndex, 1);
    state.tabs.splice(targetIndex, 0, tab);
    syncSelectedTabState(tab.id);
    renderAll();
  }

  function deleteTab(tabId) {
    if (state.tabs.length <= 1) {
      return;
    }
    const currentIndex = state.tabs.findIndex((tab) => tab.id === tabId);
    if (currentIndex < 0) {
      return;
    }
    const nextTab = state.tabs[currentIndex + 1] || state.tabs[currentIndex - 1];
    state.tabs.splice(currentIndex, 1);
    delete state.questions[tabId];
    syncSelectedTabState(nextTab?.id);
    renderAll();
  }

  function addQuestion(mode = "blank") {
    const tab = getSelectedTab();
    if (!tab) {
      return;
    }

    const nextQuestion =
      mode === "template"
        ? buildQuestionFromPreset(tab.id, questionTemplatePresets[selectedQuestionTemplateIndex] || questionTemplatePresets[0])
        : buildBlankQuestion(tab.id);

    state.questions[tab.id] = [...getQuestionsByTab(tab.id), nextQuestion];
    state.selectedQuestionId = nextQuestion.id;
    state.selectedLayoutQuestionId = nextQuestion.id;
    if (mode === "template") {
      closeQuestionTemplateModal();
    }
    renderAll();
  }

  function deleteQuestion(tabId, questionId) {
    const questions = getQuestionsByTab(tabId);
    if (questions.length <= 1) {
      return;
    }
    const currentIndex = questions.findIndex((question) => question.id === questionId);
    if (currentIndex < 0) {
      return;
    }
    const nextQuestion = questions[currentIndex + 1] || questions[currentIndex - 1];
    state.questions[tabId] = questions.filter((question) => question.id !== questionId);
    state.selectedQuestionId = nextQuestion.id;
    state.selectedLayoutQuestionId = nextQuestion.id;
    renderAll();
  }

  function moveOption(question, optionIndex, direction) {
    const targetIndex = optionIndex + direction;
    if (targetIndex < 0 || targetIndex >= question.options.length) {
      return;
    }
    const [option] = question.options.splice(optionIndex, 1);
    question.options.splice(targetIndex, 0, option);
    renderQuestionSettings();
    renderPreviewScreen();
  }

  function buildOptionActionSelectOptions(selectedAction) {
    const choices = optionActionChoices.includes(selectedAction) || !selectedAction
      ? optionActionChoices
      : [...optionActionChoices, selectedAction];

    return [
      `<option value="" ${selectedAction ? "" : "selected"}>선택 시 동작</option>`,
      ...choices.map((choice) => `<option value="${escapeHtml(choice)}" ${choice === selectedAction ? "selected" : ""}>${escapeHtml(choice)}</option>`)
    ].join("");
  }

  function moveQuestion(tabId, questionId, direction) {
    const questions = [...getQuestionsByTab(tabId)];
    const currentIndex = questions.findIndex((question) => question.id === questionId);
    if (currentIndex < 0) {
      return;
    }
    const targetIndex = currentIndex + direction;
    if (targetIndex < 0 || targetIndex >= questions.length) {
      return;
    }
    const [question] = questions.splice(currentIndex, 1);
    questions.splice(targetIndex, 0, question);
    state.questions[tabId] = questions;
    state.selectedQuestionId = questionId;
    state.selectedLayoutQuestionId = questionId;
    renderAll();
  }

  function renderTemplateModal() {
    const templateList = $("#tabTemplateList");
    if (!templateList) {
      return;
    }

    templateList.innerHTML = templateTabPresets
      .map(
        (preset, index) => `
          <button
            type="button"
            class="tab-template-card ${selectedTemplatePresetIndex === index ? "active" : ""}"
            data-template-preset-index="${index}"
          >
            <div class="tab-template-card-head">
              <div>
                <h4>${escapeHtml(preset.name)}</h4>
                <p>${escapeHtml(preset.desc)}</p>
              </div>
              <span class="template-radio" aria-hidden="true"></span>
            </div>
            <div class="tab-template-card-meta">
              <span class="chip violet">${escapeHtml(preset.type)}</span>
              <span class="chip">기본 질문 1개 생성</span>
            </div>
          </button>
        `
      )
      .join("");

    templateList.querySelectorAll("[data-template-preset-index]").forEach((button) => {
      button.addEventListener("click", () => {
        selectedTemplatePresetIndex = Number(button.dataset.templatePresetIndex) || 0;
        renderTemplateModal();
      });
    });
  }

  function renderQuestionTemplateModal() {
    const templateList = $("#questionTemplateList");
    if (!templateList) {
      return;
    }

    templateList.innerHTML = questionTemplatePresets
      .map(
        (preset, index) => `
          <button
            type="button"
            class="tab-template-card ${selectedQuestionTemplateIndex === index ? "active" : ""}"
            data-question-template-preset-index="${index}"
          >
            <div class="tab-template-card-head">
              <div>
                <h4>${escapeHtml(preset.name)}</h4>
                <p>${escapeHtml(preset.desc)}</p>
              </div>
              <span class="template-radio" aria-hidden="true"></span>
            </div>
            <div class="tab-template-card-meta">
              <span class="chip violet">${escapeHtml(preset.section)}</span>
              <span class="chip blue">${escapeHtml(answerTypeLabel(preset.type))}</span>
            </div>
          </button>
        `
      )
      .join("");

    templateList.querySelectorAll("[data-question-template-preset-index]").forEach((button) => {
      button.addEventListener("click", () => {
        selectedQuestionTemplateIndex = Number(button.dataset.questionTemplatePresetIndex) || 0;
        renderQuestionTemplateModal();
      });
    });
  }

  function openTemplateModal() {
    const modal = $("#tabTemplateModal");
    if (!modal) {
      return;
    }
    renderTemplateModal();
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeTemplateModal() {
    const modal = $("#tabTemplateModal");
    if (!modal) {
      return;
    }
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  }

  function openQuestionTemplateModal() {
    const modal = $("#questionTemplateModal");
    if (!modal) {
      return;
    }
    renderQuestionTemplateModal();
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeQuestionTemplateModal() {
    const modal = $("#questionTemplateModal");
    if (!modal) {
      return;
    }
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  }

  function addSelectedTemplateTab() {
    const preset = templateTabPresets[selectedTemplatePresetIndex];
    if (!preset) {
      return;
    }
    const nextTab = {
      ...buildNewTab("template"),
      name: preset.name,
      desc: preset.desc,
      type: preset.type
    };
    state.tabs.push(nextTab);
    state.questions[nextTab.id] = [buildQuestionFromTabType(nextTab.id, nextTab.name, nextTab.type)];
    state.selectedTabId = nextTab.id;
    state.selectedQuestionId = state.questions[nextTab.id][0].id;
    state.selectedLayoutQuestionId = state.questions[nextTab.id][0].id;
    state.previewTabId = nextTab.id;
    closeTemplateModal();
    renderAll();
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function getContentHeight() {
    const root = $("#builderRoot");
    const rootHeight = root ? root.getBoundingClientRect().height : 0;
    const bodyHeight = document.body ? document.body.getBoundingClientRect().height : 0;
    return Math.ceil(Math.max(rootHeight, bodyHeight));
  }

  function reportHeight(force = false) {
    window.requestAnimationFrame(() => {
      const nextHeight = getContentHeight();
      if (!force && Math.abs(nextHeight - lastReportedHeight) < 1) {
        return;
      }
      lastReportedHeight = nextHeight;
      window.parent.postMessage(
        { type: "builder-height", height: nextHeight },
        "*"
      );
    });
  }

  function getSelectedTab() {
    return state.tabs.find((tab) => tab.id === state.selectedTabId) || state.tabs[0];
  }

  function getQuestionsByTab(tabId) {
    return state.questions[tabId] || [];
  }

  function getSelectedQuestion() {
    return getQuestionsByTab(state.selectedTabId).find((question) => question.id === state.selectedQuestionId) || getQuestionsByTab(state.selectedTabId)[0];
  }

  function getLayoutQuestion() {
    return getQuestionsByTab(state.selectedTabId).find((question) => question.id === state.selectedLayoutQuestionId) || getQuestionsByTab(state.selectedTabId)[0];
  }

  function ensureOptionsForType(question) {
    if (!optionSupportedTypes.includes(question.type)) {
      return;
    }
    if (!question.options.length) {
      question.options = answerTypeOptionPresets[question.type].map((option) => ({ ...option }));
    }
  }

  function answerTypeLabel(type) {
    return (
      {
        single: "단일 선택",
        multi: "복수 선택",
        doc: "서류 체크",
        date: "기간 입력",
        system: "시스템 계산값"
      }[type] || "입력"
    );
  }

  function setStep(step) {
    state.currentStep = step;
    $$(".step-btn").forEach((button) => {
      button.classList.toggle("active", Number(button.dataset.step) === step);
    });
    $$(".view").forEach((view, index) => {
      view.classList.toggle("active", index === step);
    });
    reportHeight();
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

  function renderChoiceGrid(container, options, selectedSet, toggleFn) {
    container.innerHTML = options
      .map(
        (option) => `
          <button class="choice-btn ${selectedSet.has(option.key) ? "active" : ""}" data-choice="${escapeHtml(option.key)}">
            <span class="choice-copy">
              <strong>${escapeHtml(option.key)}</strong>
              <span>${escapeHtml(option.desc)}</span>
            </span>
            <span class="check">✓</span>
          </button>
        `
      )
      .join("");

    container.querySelectorAll(".choice-btn").forEach((button) => {
      button.addEventListener("click", () => {
        toggleFn(button.dataset.choice);
      });
    });
  }

  function renderCandidateColumnSelectors() {
    const selectedSet = new Set(state.selectedCandidateColumns);
    renderChoiceGrid($("#candidateColumns"), candidateColumnOptions, selectedSet, (key) => {
      if (selectedSet.has(key)) {
        state.selectedCandidateColumns = state.selectedCandidateColumns.filter((value) => value !== key);
      } else {
        state.selectedCandidateColumns.push(key);
      }
      renderCandidateColumnSelectors();
      renderCandidateGridPreview();
      renderPreviewScreen();
    });
  }

  function toggleSummaryField(key) {
    if (state.selectedSummaryFields.includes(key)) {
      state.selectedSummaryFields = state.selectedSummaryFields.filter((value) => value !== key);
    } else {
      state.selectedSummaryFields.push(key);
    }
    renderSummarySelectors();
    renderSummaryPreview();
    renderPreviewScreen();
  }

  function renderSummarySelectors() {
    const selectedSet = new Set(state.selectedSummaryFields);
    renderChoiceGrid($("#summaryBasicFields"), summaryFieldOptions.basic, selectedSet, toggleSummaryField);
    renderChoiceGrid($("#summaryContactFields"), summaryFieldOptions.contact, selectedSet, toggleSummaryField);
  }

  function renderCandidateGridPreview() {
    const headers = state.selectedCandidateColumns.length ? state.selectedCandidateColumns : defaultCandidateColumns;
    const head = `<thead><tr>${headers.map((field) => `<th>${escapeHtml(field)}</th>`).join("")}</tr></thead>`;
    const body = `<tbody>${candidates
      .map(
        (candidate, index) => `
          <tr class="${index === 0 ? "active-row" : ""}">
            ${headers.map((field) => `<td>${escapeHtml(candidate[field] ?? "-")}</td>`).join("")}
          </tr>
        `
      )
      .join("")}</tbody>`;
    $("#candidateGridPreview").innerHTML = head + body;
  }

  function renderSummaryPreview() {
    const candidate = candidates[0];
    $("#summaryPreview").innerHTML = state.selectedSummaryFields
      .map(
        (field) => `
          <div class="summary-card">
            <div class="k">${escapeHtml(field)}</div>
            <div class="v">${escapeHtml(candidate[field] ?? "-")}</div>
          </div>
        `
      )
      .join("");
  }

  function renderTabCanvas() {
    const selected = getSelectedTab();
    $("#tabCanvas").innerHTML = state.tabs
      .map(
        (tab, index) => `
          <div class="tab-card ${tab.id === selected.id ? "active" : ""}" data-tab="${tab.id}">
            <div class="tab-order">${index + 1}</div>
            <div class="tab-copy">
              <h4>${escapeHtml(tab.name)}</h4>
              <p>${escapeHtml(tab.desc)}</p>
            </div>
            <div class="tag-col">
              <div class="chip blue">${escapeHtml(tab.type)}</div>
              <div class="tab-card-actions">
                <button
                  type="button"
                  class="tab-card-action"
                  data-tab-move-up="${tab.id}"
                  aria-label="${escapeHtml(tab.name)} 위로 이동"
                  ${index === 0 ? "disabled" : ""}
                >
                  ↑
                </button>
                <button
                  type="button"
                  class="tab-card-action"
                  data-tab-move-down="${tab.id}"
                  aria-label="${escapeHtml(tab.name)} 아래로 이동"
                  ${index === state.tabs.length - 1 ? "disabled" : ""}
                >
                  ↓
                </button>
                <button
                  type="button"
                  class="tab-card-action delete"
                  data-tab-delete="${tab.id}"
                  aria-label="${escapeHtml(tab.name)} 삭제"
                  ${state.tabs.length === 1 ? "disabled" : ""}
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    $$("#tabCanvas .tab-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedTabId = card.dataset.tab;
        const firstQuestion = getQuestionsByTab(state.selectedTabId)[0];
        state.selectedQuestionId = firstQuestion.id;
        state.selectedLayoutQuestionId = firstQuestion.id;
        renderAll();
      });
    });

    $$("[data-tab-move-up]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        moveTab(button.dataset.tabMoveUp, -1);
      });
    });

    $$("[data-tab-move-down]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        moveTab(button.dataset.tabMoveDown, 1);
      });
    });

    $$("[data-tab-delete]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        deleteTab(button.dataset.tabDelete);
      });
    });

    $("#selectedTabBadge").textContent = selected.name;
    $("#tabNameInput").value = selected.name;
    $("#tabDescInput").value = selected.desc;
    $("#tabTypeInput").value = selected.type;
  }

  function renderQuestionTree() {
    const selectedTab = getSelectedTab();
    $("#questionTreeTabs").innerHTML = state.tabs
      .map((tab) => {
        return `
          <div class="question-tab-card ${tab.id === selectedTab.id ? "active" : ""}" data-tree-tab="${tab.id}">
            <div class="question-tab-copy">
              <h4>${escapeHtml(tab.name)}</h4>
              <div class="chip">${escapeHtml(tab.type)}</div>
            </div>
          </div>
        `;
      })
      .join("");

    $$("[data-tree-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedTabId = button.dataset.treeTab;
        const firstQuestion = getQuestionsByTab(state.selectedTabId)[0];
        state.selectedQuestionId = firstQuestion.id;
        state.selectedLayoutQuestionId = firstQuestion.id;
        renderAll();
      });
    });
  }

  function renderQuestionCanvas() {
    const tab = getSelectedTab();
    const questions = getQuestionsByTab(tab.id);
    const questionIndexMap = new Map(questions.map((question, index) => [question.id, index]));
    $("#questionTreeCanvas").innerHTML = `
      <div class="question-sequence">
        ${questions
          .map((question, index) => {
            const questionIndex = questionIndexMap.get(question.id) ?? index;
            return `
              <div class="question-card question-sequence-card ${question.id === state.selectedQuestionId ? "active" : ""}" data-question-card="${question.id}">
                <div class="question-order">${index + 1}</div>
                <div class="question-copy">
                  <h5>${escapeHtml(question.title)}</h5>
                  <p>${escapeHtml(question.help)}</p>
                </div>
                <div class="tag-col">
                  <div class="chip blue">${escapeHtml(answerTypeLabel(question.type))}</div>
                  <div class="tab-card-actions">
                    <button
                      type="button"
                      class="tab-card-action"
                      data-question-move-up="${question.id}"
                      aria-label="${escapeHtml(question.title)} 위로 이동"
                      ${questionIndex === 0 ? "disabled" : ""}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      class="tab-card-action"
                      data-question-move-down="${question.id}"
                      aria-label="${escapeHtml(question.title)} 아래로 이동"
                      ${questionIndex === questions.length - 1 ? "disabled" : ""}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      class="tab-card-action delete"
                      data-delete-question="${question.id}"
                      aria-label="${escapeHtml(question.title)} 삭제"
                      ${questions.length === 1 ? "disabled" : ""}
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    $$(".question-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedQuestionId = card.dataset.questionCard;
        state.selectedLayoutQuestionId = card.dataset.questionCard;
        renderAll();
      });
    });

    $$("[data-delete-question]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        deleteQuestion(state.selectedTabId, button.dataset.deleteQuestion);
      });
    });

    $$("[data-question-move-up]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        moveQuestion(state.selectedTabId, button.dataset.questionMoveUp, -1);
      });
    });

    $$("[data-question-move-down]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        moveQuestion(state.selectedTabId, button.dataset.questionMoveDown, 1);
      });
    });
  }

  function renderLayoutTabs() {
    $("#layoutTabs").innerHTML = state.tabs
      .map(
        (tab) => `
          <button class="seg-btn ${tab.id === state.selectedTabId ? "active" : ""}" data-layout-tab="${tab.id}">
            ${escapeHtml(tab.name)}
          </button>
        `
      )
      .join("");

    $$("#layoutTabs .seg-btn").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedTabId = button.dataset.layoutTab;
        state.selectedLayoutQuestionId = getQuestionsByTab(state.selectedTabId)[0].id;
        renderAll();
      });
    });
  }

  function getPreviewCandidate() {
    return candidates[0];
  }

  function getLinkedDataConfig(question) {
    question.linkedData = question.linkedData || { source: "" };
    return question.linkedData;
  }

  function getLinkedDataRecordsBySource(source, candidateNumber = getPreviewCandidate()["수험번호"]) {
    return linkedDataRecords[candidateNumber]?.[source] || [];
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

  function getLatestDate(records, fieldName) {
    return records.reduce((latest, record) => {
      if (!record?.[fieldName]) {
        return latest;
      }
      if (!latest) {
        return record[fieldName];
      }
      return String(record[fieldName]) > String(latest) ? record[fieldName] : latest;
    }, "");
  }

  function getLinkedDataModeLabel(question) {
    if (question.type === "system") {
      return "요약 카드 + 데이터 표";
    }
    if (question.type === "date") {
      return "기간 검토형 데이터 표";
    }
    if (question.type === "doc") {
      return "체크형 데이터 표";
    }
    if (question.type === "multi") {
      return "복수 선택 + 데이터 표";
    }
    return "질문 상단 데이터 표";
  }

  function buildLinkedDataSummary(question, records) {
    const source = getLinkedDataConfig(question).source;
    if (!source || !records.length) {
      return "";
    }

    let summaryItems = [];
    if (source === "educationHistory") {
      const totalDays = records.reduce((sum, record) => sum + (Number(record.durationDays) || 0), 0);
      const totalSemesters = records.reduce((sum, record) => sum + (Number(record.semesters) || 0), 0);
      summaryItems = [
        ["재학 이력", `${records.length}건`],
        ["총 재학기간", formatDurationDays(totalDays)],
        ["총 이수학기", `${totalSemesters}학기`],
        ["최근 학교", records[records.length - 1]?.schoolName || "-"]
      ];
    } else if (source === "guardianEmploymentHistory") {
      const totalDays = records.reduce((sum, record) => sum + (Number(record.durationDays) || 0), 0);
      summaryItems = [
        ["근무 이력", `${records.length}건`],
        ["총 근무기간", formatDurationDays(totalDays)],
        ["현재 근무처", records[0]?.employer || "-"],
        ["주요 근무국", [...new Set(records.map((record) => record.country))].join(", ") || "-"]
      ];
    } else if (source === "immigrationData") {
      const totalDays = records.reduce((sum, record) => sum + (Number(record.stayDays) || 0), 0);
      const flaggedCount = records.filter((record) => record.status && record.status !== "정상").length;
      summaryItems = [
        ["출입국 이력", `${records.length}건`],
        ["총 해외체류일", `${totalDays}일`],
        ["최근 입국일", getLatestDate(records, "entryDate") || "-"],
        ["검토 필요", `${flaggedCount}건`]
      ];
    }

    if (!summaryItems.length || (question.type !== "system" && question.type !== "date")) {
      return "";
    }

    return `
      <div class="linked-summary-grid">
        ${summaryItems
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
    const source = getLinkedDataConfig(question).source;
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
    const source = getLinkedDataConfig(question).source;
    if (!source) {
      return "";
    }
    const meta = linkedDataSourceMeta[source];
    const records = getLinkedDataRecordsBySource(source);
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

  function renderLinkedDataEditor(question) {
    const linkedDataEditor = $("#linkedDataEditor");
    if (!linkedDataEditor) {
      return;
    }

    const config = getLinkedDataConfig(question);
    const selectedMeta = config.source ? linkedDataSourceMeta[config.source] : null;
    linkedDataEditor.innerHTML = `
      <div class="linked-config-card">
        <div class="field">
          <label>연동 데이터</label>
          <select class="fake-select" id="linkedDataSourceInput">
            ${linkedDataSourceOptions
              .map(
                (option) => `
                  <option value="${escapeHtml(option.key)}" ${option.key === config.source ? "selected" : ""}>
                    ${escapeHtml(option.label)}
                  </option>
                `
              )
              .join("")}
          </select>
        </div>
        <div class="field">
          <label>표시 방식</label>
          <div class="linked-mode-chip">${escapeHtml(getLinkedDataModeLabel(question))}</div>
        </div>
      </div>
      ${
        selectedMeta
          ? `
            <div class="linked-config-note">
              <p>${escapeHtml(selectedMeta.caption)}</p>
              <div class="linked-config-fields">
                ${selectedMeta.fields.map((field) => `<span class="chip">${escapeHtml(field)}</span>`).join("")}
              </div>
            </div>
          `
          : `
            <div class="hint">질문에 연동할 데이터가 없으면 일반 질문 입력 영역만 심사화면에 표시됩니다.</div>
          `
      }
    `;

    $("#linkedDataSourceInput")?.addEventListener("change", (event) => {
      config.source = event.target.value;
      renderLinkedDataEditor(question);
      renderPreviewScreen();
    });
  }

  function renderOptionEditor(question) {
    const optionEditor = $("#optionEditor");
    if (optionSupportedTypes.includes(question.type)) {
      ensureOptionsForType(question);
      optionEditor.innerHTML = `
        <div class="hint">${escapeHtml(answerTypeLabel(question.type))} 방식에서는 선택지 라벨과 선택 시 동작을 함께 설정합니다.</div>
        ${question.options
          .map(
            (option, index) => `
              <div class="option-card">
                <div class="option-row">
                  <div class="option-index">선택지 ${index + 1}</div>
                  <div class="field option-inline-field">
                    <input class="input option-label-input" data-option-index="${index}" value="${escapeHtml(option.label)}" placeholder="선택지 라벨" />
                  </div>
                  <div class="field option-inline-field">
                    <select class="fake-select option-action-select" data-option-index="${index}">
                      ${buildOptionActionSelectOptions(option.action)}
                    </select>
                  </div>
                  <div class="tab-card-actions">
                    <button
                      type="button"
                      class="tab-card-action"
                      data-option-move-up="${index}"
                      aria-label="선택지 ${index + 1} 위로 이동"
                      ${index === 0 ? "disabled" : ""}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      class="tab-card-action"
                      data-option-move-down="${index}"
                      aria-label="선택지 ${index + 1} 아래로 이동"
                      ${index === question.options.length - 1 ? "disabled" : ""}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      class="tab-card-action delete"
                      data-delete-option="${index}"
                      ${question.options.length === 1 ? "disabled" : ""}
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            `
          )
          .join("")}
        <button class="ghost-btn" id="addOptionBtn">＋ 선택지 추가</button>
      `;

      $$(".option-label-input").forEach((input) => {
        input.addEventListener("input", (event) => {
          question.options[Number(event.target.dataset.optionIndex)].label = event.target.value;
          renderQuestionTree();
          renderPreviewScreen();
        });
      });
      $$(".option-action-select").forEach((input) => {
        input.addEventListener("change", (event) => {
          question.options[Number(event.target.dataset.optionIndex)].action = event.target.value;
          renderPreviewScreen();
        });
      });
      $$("[data-delete-option]").forEach((button) => {
        button.addEventListener("click", () => {
          if (question.options.length <= 1) {
            return;
          }
          question.options.splice(Number(button.dataset.deleteOption), 1);
          renderQuestionSettings();
          renderPreviewScreen();
        });
      });
      $$("[data-option-move-up]").forEach((button) => {
        button.addEventListener("click", () => {
          moveOption(question, Number(button.dataset.optionMoveUp), -1);
        });
      });
      $$("[data-option-move-down]").forEach((button) => {
        button.addEventListener("click", () => {
          moveOption(question, Number(button.dataset.optionMoveDown), 1);
        });
      });
      $("#addOptionBtn").addEventListener("click", () => {
        question.options.push({ label: `선택지 ${question.options.length + 1}`, action: "" });
        renderQuestionSettings();
      });
      return;
    }

    if (question.type === "date") {
      optionEditor.innerHTML = `
        <div class="hint">기간 입력형 질문은 선택지를 노출하지 않고 입력 포맷과 라벨을 설정합니다.</div>
        <div class="option-card">
          <div class="field-grid">
            <div class="field">
              <label>시작일 라벨</label>
              <input class="input" id="dateStartLabel" value="${escapeHtml(question.dateConfig.startLabel)}" />
            </div>
            <div class="field">
              <label>종료일 라벨</label>
              <input class="input" id="dateEndLabel" value="${escapeHtml(question.dateConfig.endLabel)}" />
            </div>
            <div class="field">
              <label>입력 예시</label>
              <input class="input" id="datePlaceholder" value="${escapeHtml(question.dateConfig.placeholder)}" />
            </div>
          </div>
        </div>
      `;
      $("#dateStartLabel").addEventListener("input", (event) => {
        question.dateConfig.startLabel = event.target.value;
        renderPreviewScreen();
      });
      $("#dateEndLabel").addEventListener("input", (event) => {
        question.dateConfig.endLabel = event.target.value;
        renderPreviewScreen();
      });
      $("#datePlaceholder").addEventListener("input", (event) => {
        question.dateConfig.placeholder = event.target.value;
        renderPreviewScreen();
      });
      return;
    }

    optionEditor.innerHTML = `
      <div class="hint">시스템 계산형 질문은 계산 결과 소스와 표시 방식을 설정합니다.</div>
      <div class="option-card">
        <div class="field-grid">
          <div class="field">
            <label>데이터 소스</label>
            <input class="input" id="systemSource" value="${escapeHtml(question.systemConfig.source)}" />
          </div>
          <div class="field">
            <label>표시 방식</label>
            <input class="input" id="systemFormat" value="${escapeHtml(question.systemConfig.format)}" />
          </div>
        </div>
      </div>
    `;
    $("#systemSource").addEventListener("input", (event) => {
      question.systemConfig.source = event.target.value;
      renderPreviewScreen();
    });
    $("#systemFormat").addEventListener("input", (event) => {
      question.systemConfig.format = event.target.value;
      renderPreviewScreen();
    });
  }

  function renderQuestionSettings() {
    const question = getSelectedQuestion();
    $("#selectedQuestionBadge").textContent = question.title;
    $("#questionTitleInput").value = question.title;
    $("#questionHelpInput").value = question.help;
    $("#answerTypeButtons").innerHTML = answerTypes
      .map(
        (type) => `
          <button class="seg-btn ${question.type === type.key ? "active" : ""}" data-answer-type="${type.key}">
            ${escapeHtml(type.label)}
          </button>
        `
      )
      .join("");

    $$("#answerTypeButtons .seg-btn").forEach((button) => {
      button.addEventListener("click", () => {
        question.type = button.dataset.answerType;
        if (question.type === "date") {
          question.dateConfig = question.dateConfig || { startLabel: "시작일", endLabel: "종료일", placeholder: "YYYY-MM-DD" };
        }
        if (question.type === "system") {
          question.systemConfig = question.systemConfig || { source: "자동 계산 결과", format: "텍스트 표시" };
        }
        ensureOptionsForType(question);
        renderQuestionSettings();
        renderQuestionTree();
        renderQuestionCanvas();
        renderLayoutCanvas();
        renderPreviewScreen();
      });
    });

    renderLinkedDataEditor(question);
    renderOptionEditor(question);
    $("#ruleBuilder").innerHTML = question.rules
      .map(
        (rule) => `
          <div class="option-card">
            ${rule.tokens
              .map(([kind, label]) => `<span class="chip ${kind === "action" ? "green" : kind === "keyword" ? "blue" : "orange"}">${escapeHtml(label)}</span>`)
              .join(" ")}
          </div>
        `
      )
      .join("");
  }

  function renderLayoutCanvas() {
    const tab = getSelectedTab();
    $("#layoutCanvas").innerHTML = groupQuestionsIntoRows(getQuestionsByTab(tab.id))
      .map(
        (row) => `
          <div class="canvas-row">
            ${row
              .map(
                (question) => `
                  <div class="layout-card span-${question.width} ${question.id === state.selectedLayoutQuestionId ? "active" : ""}" data-layout-question="${question.id}">
                    <h5>${escapeHtml(question.title)}</h5>
                    <p>${escapeHtml(question.help)}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        `
      )
      .join("");

    $$(".layout-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedLayoutQuestionId = card.dataset.layoutQuestion;
        renderLayoutOptions();
        renderLayoutCanvas();
        renderPreviewScreen();
      });
    });

    renderLayoutOptions();
  }

  function renderLayoutOptions() {
    const question = getLayoutQuestion();
    $("#layoutSelectedQuestionBadge").textContent = question.title;
    $("#layoutQuestionTitleInput").value = question.title;
    $("#widthButtons").innerHTML = [12, 8, 6, 4]
      .map(
        (width) => `
          <button class="width-btn ${question.width === width ? "active" : ""}" data-width="${width}">
            ${width === 12 ? "전체폭" : `${width}칸`}
          </button>
        `
      )
      .join("");

    $$("#widthButtons .width-btn").forEach((button) => {
      button.addEventListener("click", () => {
        question.width = Number(button.dataset.width);
        renderLayoutCanvas();
        renderPreviewScreen();
      });
    });
  }

  function buildPreviewCandidateGridMarkup() {
    const headers = state.selectedCandidateColumns.length ? state.selectedCandidateColumns : defaultCandidateColumns;
    const head = `<thead><tr>${headers.map((field) => `<th>${escapeHtml(field)}</th>`).join("")}</tr></thead>`;
    const body = `<tbody>${candidates
      .map(
        (candidate, index) => `
          <tr class="${index === 0 ? "active-row" : ""}">
            ${headers.map((field) => `<td>${escapeHtml(candidate[field] ?? "-")}</td>`).join("")}
          </tr>
        `
      )
      .join("")}</tbody>`;
    return head + body;
  }

  function buildPreviewSummaryMarkup() {
    const candidate = getPreviewCandidate();
    return state.selectedSummaryFields
      .map(
        (field) => `
          <div class="summary-card">
            <div class="k">${escapeHtml(field)}</div>
            <div class="v">${escapeHtml(candidate[field] ?? "-")}</div>
          </div>
        `
      )
      .join("");
  }

  function buildPreviewTabsMarkup(previewTabId = state.previewTabId) {
    return state.tabs
      .map(
        (tab) => `
          <button class="preview-tab ${tab.id === previewTabId ? "active" : ""}" data-preview-tab="${tab.id}">
            ${escapeHtml(tab.name)}
          </button>
        `
      )
      .join("");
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
          ${(question.options.length ? question.options : answerTypeOptionPresets.multi)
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
          ${(question.options.length ? question.options : answerTypeOptionPresets.doc)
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
            <strong>${escapeHtml(question.dateConfig.startLabel)}</strong>
            <span>${escapeHtml(question.dateConfig.placeholder)}</span>
          </div>
          <div class="preview-date-cell">
            <strong>${escapeHtml(question.dateConfig.endLabel)}</strong>
            <span>${escapeHtml(question.dateConfig.placeholder)}</span>
          </div>
        </div>
      `;
    }
    return `
      <div class="preview-system-result">
        <span class="chip green">${escapeHtml(question.systemConfig.source)}</span>
        <strong>${escapeHtml(question.systemConfig.format)}</strong>
      </div>
    `;
  }

  function buildPreviewQuestionMarkup(question, questionIndex) {
    const hasLinkedData = Boolean(getLinkedDataConfig(question).source);
    return `
      <div class="answer-block span-${question.width} ${hasLinkedData ? "answer-block-rich" : ""}">
        ${hasLinkedData ? buildLinkedDataPanel(question) : ""}
        <div class="label">Q${questionIndex}. ${escapeHtml(question.title)}</div>
        <div class="sub">${escapeHtml(question.help)}</div>
        ${buildPreviewAnswerControl(question)}
      </div>
    `;
  }

  function buildPreviewContentMarkup(previewTabId = state.previewTabId) {
    const previewQuestions = getQuestionsByTab(previewTabId);
    const sections = [...new Set(previewQuestions.map((question) => question.section))];
    let questionCounter = 0;
    return sections
      .map((section) => {
        const questions = previewQuestions.filter((question) => question.section === section);
        return `
          <div class="content-card">
            <div class="content-head">
              <h4>${escapeHtml(section)}</h4>
              <p>${escapeHtml((state.tabs.find((tab) => tab.id === previewTabId) || {}).desc || "")}</p>
            </div>
            ${groupQuestionsIntoRows(questions)
              .map(
                (row) => `
                  <div class="answer-grid">
                    ${row
                      .map((question) => {
                        questionCounter += 1;
                        return buildPreviewQuestionMarkup(question, questionCounter);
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

  function buildPreviewSnapshot() {
    return {
      savedAt: new Date().toISOString(),
      selectedCandidateColumns: [...state.selectedCandidateColumns],
      selectedSummaryFields: [...state.selectedSummaryFields],
      previewTabId: state.previewTabId,
      tabs: state.tabs.map((tab) => ({ ...tab })),
      questions: Object.fromEntries(
        Object.entries(state.questions).map(([tabId, questions]) => [
          tabId,
          questions.map((question) => JSON.parse(JSON.stringify(question)))
        ])
      ),
      candidates: JSON.parse(JSON.stringify(candidates)),
      linkedDataRecords: JSON.parse(JSON.stringify(linkedDataRecords)),
      candidateGridMarkup: buildPreviewCandidateGridMarkup(),
      summaryMarkup: buildPreviewSummaryMarkup(),
      tabsMarkup: buildPreviewTabsMarkup(state.previewTabId),
      contentMarkup: buildPreviewContentMarkup(state.previewTabId)
    };
  }

  function persistPreviewSnapshot() {
    try {
      window.localStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(buildPreviewSnapshot()));
    } catch (error) {
      // Ignore storage failures in the prototype environment.
    }
  }

  function renderPreviewScreen() {
    persistPreviewSnapshot();
    reportHeight();
  }

  function renderAll() {
    renderCandidateColumnSelectors();
    renderSummarySelectors();
    renderCandidateGridPreview();
    renderSummaryPreview();
    renderTabCanvas();
    renderQuestionTree();
    renderQuestionCanvas();
    renderQuestionSettings();
    renderLayoutTabs();
    renderLayoutCanvas();
    renderPreviewScreen();
  }
  $$(".step-btn").forEach((button) => {
    button.addEventListener("click", () => {
      setStep(Number(button.dataset.step));
    });
  });

  $("#resetCandidateCols").addEventListener("click", () => {
    state.selectedCandidateColumns = [...defaultCandidateColumns];
    renderCandidateColumnSelectors();
    renderCandidateGridPreview();
    renderPreviewScreen();
  });

  $("#resetSummaryFields").addEventListener("click", () => {
    state.selectedSummaryFields = [...defaultSummaryFields];
    renderSummarySelectors();
    renderSummaryPreview();
    renderPreviewScreen();
  });

  $("#addTabBtn").addEventListener("click", () => {
    addTab("blank");
  });

  $("#addTemplateTabBtn").addEventListener("click", () => {
    openTemplateModal();
  });

  $("#tabTemplateConfirmBtn").addEventListener("click", () => {
    addSelectedTemplateTab();
  });

  $("#addQuestionBtn").addEventListener("click", () => {
    addQuestion("blank");
  });

  $("#addQuestionTemplateBtn").addEventListener("click", () => {
    openQuestionTemplateModal();
  });

  $("#questionTemplateConfirmBtn").addEventListener("click", () => {
    addQuestion("template");
  });

  $$("[data-close-tab-template-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      closeTemplateModal();
    });
  });

  $$("[data-close-question-template-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      closeQuestionTemplateModal();
    });
  });

  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }
    closeTemplateModal();
    closeQuestionTemplateModal();
  });

  $("#tabNameInput").addEventListener("input", (event) => {
    const tab = getSelectedTab();
    tab.name = event.target.value;
    renderTabCanvas();
    renderQuestionTree();
    renderLayoutTabs();
    renderPreviewScreen();
  });

  $("#tabDescInput").addEventListener("input", (event) => {
    const tab = getSelectedTab();
    tab.desc = event.target.value;
    renderTabCanvas();
    renderPreviewScreen();
  });

  $("#tabTypeInput").addEventListener("change", (event) => {
    const tab = getSelectedTab();
    tab.type = event.target.value;
    renderTabCanvas();
    renderQuestionTree();
  });

  $("#questionTitleInput").addEventListener("input", (event) => {
    const question = getSelectedQuestion();
    question.title = event.target.value;
    if (state.selectedLayoutQuestionId === question.id) {
      $("#layoutQuestionTitleInput").value = question.title;
    }
    renderQuestionTree();
    renderQuestionCanvas();
    renderQuestionSettings();
    renderLayoutCanvas();
    renderPreviewScreen();
  });

  $("#questionHelpInput").addEventListener("input", (event) => {
    const question = getSelectedQuestion();
    question.help = event.target.value;
    renderQuestionCanvas();
    renderPreviewScreen();
  });

  $("#layoutQuestionTitleInput").addEventListener("input", (event) => {
    const question = getLayoutQuestion();
    question.title = event.target.value;
    state.selectedQuestionId = question.id;
    renderQuestionTree();
    renderQuestionCanvas();
    renderQuestionSettings();
    renderLayoutCanvas();
    renderPreviewScreen();
  });

  window.addEventListener("resize", reportHeight);

  renderAll();
  setStep(0);
  reportHeight(true);
})();
