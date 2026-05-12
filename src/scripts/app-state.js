window.ADMIN_APP_STATE = {
  applicantTrackCodeMap: {
    "재외국민 특별전형": "42",
    "전교육과정 특별전형": "43",
    "북한이탈주민 특별전형": "51"
  },
  applicantCategoryCodeMap: {
    "초·중·고 전 교육과정 국외이수자": "14",
    "국외파견근무자": "06",
    자영업자: "17",
    현지법인근무자: "08",
    "국외 선교자": "09",
    귀순북한동포: "19"
  },
  applicantDivisionMeta: {
    경영학과: { collegeCode: "HA0", collegeName: "경영대학", divisionCode: "MGT", divisionName: "경영학과" },
    컴퓨터공학과: { collegeCode: "EA0", collegeName: "공과대학", divisionCode: "CSE", divisionName: "컴퓨터공학과" },
    국제학부: { collegeCode: "MA0", collegeName: "국제대학", divisionCode: "INT", divisionName: "국제학부" },
    ELLT학과: { collegeCode: "AA9", collegeName: "영어대학", divisionCode: "ELLT", divisionName: "ELLT학과" },
    정치외교학과: { collegeCode: "FB0", collegeName: "사회과학대학", divisionCode: "POL", divisionName: "정치외교학과" },
    경제학부: { collegeCode: "GB0", collegeName: "상경대학", divisionCode: "ECO", divisionName: "경제학부" },
    미디어커뮤니케이션학부: {
      collegeCode: "FC0",
      collegeName: "사회과학대학",
      divisionCode: "MCM",
      divisionName: "미디어커뮤니케이션학부"
    },
    수학과: { collegeCode: "SC1", collegeName: "자연과학대학", divisionCode: "MAT", divisionName: "수학과" },
    화학과: { collegeCode: "SC2", collegeName: "자연과학대학", divisionCode: "CHE", divisionName: "화학과" },
    교육학과: { collegeCode: "ED1", collegeName: "사범대학", divisionCode: "EDU", divisionName: "교육학과" }
  },
  schoolCountryByCategory: {
    "초·중·고 전 교육과정 국외이수자": ["중국", "미국", "캐나다"],
    국외파견근무자: ["대한민국", "일본", "싱가포르"],
    자영업자: ["대한민국", "호주", "필리핀"],
    현지법인근무자: ["대한민국", "베트남", "말레이시아"],
    "국외 선교자": ["대한민국", "태국", "파라과이"],
    귀순북한동포: ["대한민국", "중국", "몽골"]
  },
  applicantSchoolNameSeeds: [
    "Global Academy",
    "International School",
    "Korean International School",
    "Preparatory School",
    "College Preparatory",
    "Public School"
  ],
  applicantWorkplaceSeeds: [
    "Global Trading",
    "International Branch Office",
    "Mission Center",
    "Local Partner Company",
    "Overseas Campus",
    "Regional Office"
  ],
  applicantGuardianNameSeeds: ["민호", "서윤", "지안", "도현", "하린", "현우", "윤아", "지우"],
  immigrationDetailRecordFieldDefs: [
    { field: "departure", label: "출국일", type: "isoDate" },
    { field: "arrival", label: "입국일", type: "isoDate" },
    { field: "stayDays", label: "해외체류일", readonly: true }
  ],
  applicantDetailBasicFieldDefs: [
    { field: "recruitmentGroupName", label: "모집구분명" },
    { field: "admissionTypeCode", label: "전형구분코드" },
    { field: "admissionTypeName", label: "전형구분명" },
    { field: "collegeCode", label: "단과대학코드" },
    { field: "collegeName", label: "단과대학명" },
    { field: "divisionCode", label: "모집단위코드" },
    { field: "divisionName", label: "모집단위명" },
    { field: "majorName", label: "전공명" },
    { field: "applicantTypeCode", label: "지원자구분코드" },
    { field: "applicantTypeName", label: "지원자구분명" }
  ],
  applicantDetailContactFieldDefs: [
    { field: "contact1", label: "연락처1" },
    { field: "contact2", label: "연락처2" },
    { field: "contact3", label: "연락처3" },
    { field: "contact4", label: "연락처4" },
    { field: "contact5", label: "연락처5(이메일)", type: "email" }
  ],
  applicantDetailSchoolFieldDefs: [
    { field: "schoolName", label: "학교명" },
    { field: "country", label: "학교소재국" },
    { field: "schoolSystem", label: "학년제" },
    { field: "termStartDate", label: "학기 개시일", type: "compactDate" },
    { field: "enrollmentStart", label: "재학기간 시작", type: "compactDate" },
    { field: "enrollmentEnd", label: "재학기간 끝", type: "compactDate" },
    { field: "termRangeStart", label: "이수학기 시작" },
    { field: "termRangeEnd", label: "이수학기 끝" }
  ],
  applicantDetailGuardianFieldDefs: [
    { field: "guardianType", label: "보호자구분" },
    { field: "guardianName", label: "보호자성명" },
    { field: "workCountry", label: "근무지소재국" },
    { field: "employmentType", label: "재직형태" },
    { field: "workplace", label: "근무처" },
    { field: "workStart", label: "근무시작일", type: "compactDate" },
    { field: "workEnd", label: "근무종료일", type: "compactDate" }
  ],
  submissionApplicants: [
    {
      track: "재외국민 특별전형",
      category: "초·중·고 전 교육과정 국외이수자",
      division: "경영학과",
      applicantNumber: "24001342",
      name: "김지원",
      documents: {
        재학증명서: "Y",
        성적증명서: "Y",
        "보호자 재직증명서": "N"
      }
    },
    {
      track: "재외국민 특별전형",
      category: "국외파견근무자",
      division: "컴퓨터공학과",
      applicantNumber: "24001357",
      name: "이민서",
      documents: {
        재학증명서: "Y",
        성적증명서: "N",
        "보호자 재직증명서": "Y"
      }
    },
    {
      track: "재외국민 특별전형",
      category: "자영업자",
      division: "국제학부",
      applicantNumber: "24001401",
      name: "박하준",
      documents: {
        재학증명서: "N",
        성적증명서: "Y",
        "보호자 재직증명서": "N"
      }
    },
    {
      track: "재외국민 특별전형",
      category: "현지법인근무자",
      division: "ELLT학과",
      applicantNumber: "24001418",
      name: "정윤아",
      documents: {
        재학증명서: "Y",
        성적증명서: "N",
        "보호자 재직증명서": "Y"
      }
    },
    {
      track: "재외국민 특별전형",
      category: "국외 선교자",
      division: "정치외교학과",
      applicantNumber: "24001426",
      name: "최은우",
      documents: {
        재학증명서: "N",
        성적증명서: "Y",
        "보호자 재직증명서": "Y"
      }
    },
    {
      track: "재외국민 특별전형",
      category: "귀순북한동포",
      division: "경제학부",
      applicantNumber: "24001439",
      name: "윤도현",
      documents: {
        재학증명서: "Y",
        성적증명서: "Y",
        "보호자 재직증명서": "N"
      }
    }
  ],
  reviewerAccounts: [
    {
      reviewerId: "평가1",
      name: "평가1",
      affiliation: "국제입학팀",
      registeredAt: "2025-05-21 11:49:58",
      accountLocked: false,
      accessApproved: true
    },
    {
      reviewerId: "평가2",
      name: "평가2",
      affiliation: "국제교류처",
      registeredAt: "2025-05-21 11:50:05",
      accountLocked: false,
      accessApproved: true
    },
    {
      reviewerId: "평가3",
      name: "김소연",
      affiliation: "입학사정관실",
      registeredAt: "2025-05-22 09:14:22",
      accountLocked: false,
      accessApproved: false
    },
    {
      reviewerId: "평가4",
      name: "이현우",
      affiliation: "국제학부",
      registeredAt: "2025-05-22 09:46:11",
      accountLocked: true,
      accessApproved: false
    },
    {
      reviewerId: "평가5",
      name: "박민재",
      affiliation: "외국어교육센터",
      registeredAt: "2025-05-22 10:05:43",
      accountLocked: false,
      accessApproved: true
    },
    {
      reviewerId: "평가6",
      name: "정다은",
      affiliation: "학생지원팀",
      registeredAt: "2025-05-22 10:41:28",
      accountLocked: false,
      accessApproved: true
    }
  ],
  initialSubmissionDocumentTypes: ["재학증명서", "성적증명서", "보호자 재직증명서"],
  immigrationDetailData: {
    "immigration-1": {
      applicantNumber: "24001342",
      name: "김지원",
      track: "재외국민 특별전형",
      category: "초·중·고 전 교육과정 국외이수자",
      division: "경영학과",
      major: "경영",
      target: "본인",
      records: [
        { departure: "2024-01-04", arrival: "2024-02-19" },
        { departure: "2024-07-02", arrival: "2024-08-15" },
        { departure: "2025-01-07", arrival: "2025-02-11" }
      ]
    },
    "immigration-2": {
      applicantNumber: "24001357",
      name: "이민서",
      track: "재외국민 특별전형",
      category: "국외파견근무자",
      division: "컴퓨터공학과",
      major: "소프트웨어",
      target: "보호자",
      records: [
        { departure: "2024-03-10", arrival: "2024-04-07" },
        { departure: "2024-10-21", arrival: "2024-12-03" }
      ]
    },
    "immigration-3": {
      applicantNumber: "24001401",
      name: "박하준",
      track: "재외국민 특별전형",
      category: "자영업자",
      division: "국제학부",
      major: "국제학",
      target: "본인",
      records: [
        { departure: "2023-12-15", arrival: "2024-01-23" },
        { departure: "2024-04-18", arrival: "2024-05-29" },
        { departure: "2024-08-09", arrival: "2024-09-15" },
        { departure: "2025-01-02", arrival: "2025-02-14" }
      ]
    },
    "immigration-4": {
      applicantNumber: "24001418",
      name: "정윤아",
      track: "재외국민 특별전형",
      category: "현지법인근무자",
      division: "ELLT학과",
      major: "영어통번역",
      target: "배우자",
      records: [
        { departure: "2024-02-01", arrival: "2024-03-11" },
        { departure: "2024-09-03", arrival: "2024-10-22" }
      ]
    },
    "immigration-5": {
      applicantNumber: "24001426",
      name: "최은우",
      track: "재외국민 특별전형",
      category: "국외 선교자",
      division: "정치외교학과",
      major: "정치외교",
      target: "보호자",
      records: [
        { departure: "2024-01-12", arrival: "2024-02-28" },
        { departure: "2024-06-14", arrival: "2024-07-20" },
        { departure: "2024-11-06", arrival: "2024-12-17" }
      ]
    },
    "immigration-6": {
      applicantNumber: "24001439",
      name: "윤도현",
      track: "재외국민 특별전형",
      category: "귀순북한동포",
      division: "경제학부",
      major: "경제학",
      target: "본인",
      records: [{ departure: "2024-05-08", arrival: "2024-06-13" }]
    }
  },
  statusProgressTabOptions: [
    { key: "track", label: "전형별" },
    { key: "category", label: "지원자구분별" },
    { key: "division", label: "모집단위별" }
  ],
  builderProfiles: [
    {
      id: "builder-profile-overseas",
      name: "재외국민 기본형",
      tabCount: 5,
      updatedAt: "2026-03-14 15:20",
      status: "운영 중"
    },
    {
      id: "builder-profile-global-k12",
      name: "전교육과정 심화형",
      tabCount: 6,
      updatedAt: "2026-03-13 11:05",
      status: "검토 중"
    },
    {
      id: "builder-profile-nk-compact",
      name: "북한이탈주민 간편형",
      tabCount: 4,
      updatedAt: "2026-03-12 09:40",
      status: "운영 중"
    }
  ],
  builderTrackAssignments: [
    {
      track: "재외국민 특별전형",
      profileId: "builder-profile-overseas"
    },
    {
      track: "전교육과정 특별전형",
      profileId: "builder-profile-global-k12"
    },
    {
      track: "북한이탈주민 특별전형",
      profileId: "builder-profile-nk-compact"
    }
  ],
  initialSubmissionAdditionalDocuments: {
    "24001357": ["24001357_추가서류1.pdf"],
    "24001418": ["24001418_추가서류1.pdf", "24001418_추가서류2.pdf"],
    "24001426": ["24001426_추가서류1.pdf"]
  }
};
