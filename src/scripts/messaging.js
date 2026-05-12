(function () {
  const STORAGE_KEY = "u-pass-reviewer-messages";
  const CHANGE_EVENT = "u-pass-messages-updated";

  function normalizeText(value) {
    return String(value || "").trim();
  }

  function createId(prefix = "msg") {
    return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
  }

  function formatDateTime(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  }

  function getAppState() {
    return window.ADMIN_APP_STATE || {};
  }

  function getSubmissionApplicants() {
    const applicants = getAppState().submissionApplicants;
    return Array.isArray(applicants) ? applicants.map((item) => ({ ...item })) : [];
  }

  function getReviewerAccounts() {
    const reviewerAccounts = getAppState().reviewerAccounts;
    return Array.isArray(reviewerAccounts) ? reviewerAccounts.map((item) => ({ ...item })) : [];
  }

  function getAvailableReviewerAccounts() {
    return getReviewerAccounts().filter((account) => !account.accountLocked && account.accessApproved);
  }

  function getApplicantName(applicantNumber) {
    return getSubmissionApplicants().find((applicant) => applicant.applicantNumber === applicantNumber)?.name || "";
  }

  function emitChange() {
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
  }

  function sortMessages(left, right) {
    return (
      String(left?.createdAt || "").localeCompare(String(right?.createdAt || "")) ||
      String(left?.id || "").localeCompare(String(right?.id || ""))
    );
  }

  function buildSeedMessages() {
    const reviewers = getAvailableReviewerAccounts();
    const applicants = getSubmissionApplicants();
    if (!reviewers.length) {
      return [];
    }

    const secondReviewer = reviewers[1] || reviewers[0];
    const fallbackApplicant = applicants[0] || null;
    const broadcastApplicant = applicants[1] || fallbackApplicant;
    const applicantCount = Math.max(applicants.length, 1);
    const baseMessages = reviewers.flatMap((reviewer, reviewerIndex) => {
      const primaryApplicant = applicants[(reviewerIndex * 2) % applicantCount] || fallbackApplicant;
      const secondaryApplicant = applicants[(reviewerIndex * 2 + 1) % applicantCount] || primaryApplicant || fallbackApplicant;
      const messageIdPrefix = reviewerIndex === 0 ? "seed-msg" : `seed-msg-r${reviewerIndex + 1}`;

      return [
        {
          id: reviewerIndex === 0 ? "seed-msg-1" : `${messageIdPrefix}-1`,
          reviewerId: reviewer.reviewerId,
          senderRole: "admin",
          senderId: "admin",
          senderName: "운영 관리자",
          recipientRole: "reviewer",
          content: "1단계 심사 기준표를 확인한 뒤 오늘 16시까지 1차 의견을 남겨 주세요.",
          applicantNumber: primaryApplicant?.applicantNumber || "",
          applicantName: primaryApplicant?.name || "",
          broadcastId: "",
          createdAt: "2026-03-17 09:10",
          readByAdmin: true,
          readByReviewer: false
        },
        {
          id: reviewerIndex === 0 ? "seed-msg-2" : `${messageIdPrefix}-2`,
          reviewerId: reviewer.reviewerId,
          senderRole: "reviewer",
          senderId: reviewer.reviewerId,
          senderName: reviewer.name,
          recipientRole: "admin",
          content: "기준표 확인했습니다. 보호자 재직증명서 누락 여부를 먼저 보고 의견 남기겠습니다.",
          applicantNumber: primaryApplicant?.applicantNumber || "",
          applicantName: primaryApplicant?.name || "",
          broadcastId: "",
          createdAt: "2026-03-17 09:24",
          readByAdmin: false,
          readByReviewer: true
        },
        {
          id: reviewerIndex === 0 ? "seed-msg-3" : `${messageIdPrefix}-3`,
          reviewerId: reviewer.reviewerId,
          senderRole: "admin",
          senderId: "admin",
          senderName: "운영 관리자",
          recipientRole: "reviewer",
          content: `${primaryApplicant?.name || "해당"} 지원자의 보호자 재직증명서 원본 제출 여부를 우선 확인해 주세요.`,
          applicantNumber: primaryApplicant?.applicantNumber || "",
          applicantName: primaryApplicant?.name || "",
          broadcastId: "",
          createdAt: "2026-03-17 09:41",
          readByAdmin: true,
          readByReviewer: true
        },
        {
          id: reviewerIndex === 0 ? "seed-msg-4" : `${messageIdPrefix}-4`,
          reviewerId: reviewer.reviewerId,
          senderRole: "reviewer",
          senderId: reviewer.reviewerId,
          senderName: reviewer.name,
          recipientRole: "admin",
          content: "원본 확인 요청 예정입니다. 확인 전까지는 서류 검토를 보류 상태로 두겠습니다.",
          applicantNumber: primaryApplicant?.applicantNumber || "",
          applicantName: primaryApplicant?.name || "",
          broadcastId: "",
          createdAt: "2026-03-17 09:52",
          readByAdmin: true,
          readByReviewer: true
        },
        {
          id: reviewerIndex === 0 ? "seed-msg-5" : `${messageIdPrefix}-5`,
          reviewerId: reviewer.reviewerId,
          senderRole: "admin",
          senderId: "admin",
          senderName: "운영 관리자",
          recipientRole: "reviewer",
          content: `${secondaryApplicant?.name || "해당"} 지원자는 오늘 중 1차 판정만 먼저 입력해 주시면 됩니다.`,
          applicantNumber: secondaryApplicant?.applicantNumber || "",
          applicantName: secondaryApplicant?.name || "",
          broadcastId: "",
          createdAt: "2026-03-17 10:18",
          readByAdmin: true,
          readByReviewer: false
        },
        {
          id: reviewerIndex === 0 ? "seed-msg-6" : `${messageIdPrefix}-6`,
          reviewerId: reviewer.reviewerId,
          senderRole: "reviewer",
          senderId: reviewer.reviewerId,
          senderName: reviewer.name,
          recipientRole: "admin",
          content: `${secondaryApplicant?.name || "해당"} 지원자 1차 판정은 검토 중입니다. 출입국 기록 확인 후 바로 입력하겠습니다.`,
          applicantNumber: secondaryApplicant?.applicantNumber || "",
          applicantName: secondaryApplicant?.name || "",
          broadcastId: "",
          createdAt: "2026-03-17 10:26",
          readByAdmin: false,
          readByReviewer: true
        }
      ];
    });

    const broadcastId = "seed-broadcast-1";
    reviewers.forEach((reviewer, index) => {
      baseMessages.push({
        id: `seed-broadcast-msg-${index + 1}`,
        reviewerId: reviewer.reviewerId,
        senderRole: "admin",
        senderId: "admin",
        senderName: "운영 관리자",
        recipientRole: "reviewer",
        content: "오늘 18시까지 진행 중인 지원자 평가 상태를 갱신해 주세요. 미완료 건은 사유를 함께 남겨 주세요.",
        applicantNumber: broadcastApplicant?.applicantNumber || "",
        applicantName: broadcastApplicant?.name || "",
        broadcastId,
        createdAt: "2026-03-17 10:05",
        readByAdmin: true,
        readByReviewer: reviewer.reviewerId !== secondReviewer.reviewerId
      });
    });

    return baseMessages.sort(sortMessages);
  }

  function readStore() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function writeStore(messages, emit = true) {
    const normalizedMessages = Array.isArray(messages) ? messages.slice().sort(sortMessages) : [];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizedMessages));
    if (emit) {
      emitChange();
    }
    return normalizedMessages;
  }

  function ensureStore() {
    const storedMessages = readStore();
    if (storedMessages) {
      const seedMessages = buildSeedMessages();
      const existingIds = new Set(storedMessages.map((message) => message.id));
      const missingSeedMessages = seedMessages.filter((message) => !existingIds.has(message.id));
      if (!missingSeedMessages.length) {
        return storedMessages.slice().sort(sortMessages);
      }
      return writeStore(storedMessages.concat(missingSeedMessages), false);
    }
    return writeStore(buildSeedMessages(), false);
  }

  function getMessages() {
    return ensureStore();
  }

  function createMessageEntry({
    reviewerId,
    senderRole,
    senderId,
    senderName,
    content,
    applicantNumber = "",
    applicantName = "",
    broadcastId = "",
    createdAt = formatDateTime()
  }) {
    const normalizedApplicantNumber = normalizeText(applicantNumber);
    return {
      id: createId("msg"),
      reviewerId: normalizeText(reviewerId),
      senderRole,
      senderId: normalizeText(senderId),
      senderName: normalizeText(senderName) || normalizeText(senderId),
      recipientRole: senderRole === "admin" ? "reviewer" : "admin",
      content: normalizeText(content),
      applicantNumber: normalizedApplicantNumber,
      applicantName: normalizeText(applicantName) || getApplicantName(normalizedApplicantNumber),
      broadcastId: normalizeText(broadcastId),
      createdAt,
      readByAdmin: senderRole === "admin",
      readByReviewer: senderRole === "reviewer"
    };
  }

  function sendAdminMessage({ senderId = "admin", senderName = "운영 관리자", targetReviewerId = "", targetReviewerIds = [], content = "", applicantNumber = "", applicantName = "" }) {
    const reviewerIds = Array.isArray(targetReviewerIds) && targetReviewerIds.length ? targetReviewerIds : [targetReviewerId];
    const normalizedReviewerIds = [...new Set(reviewerIds.map((value) => normalizeText(value)).filter(Boolean))];
    const normalizedContent = normalizeText(content);
    if (!normalizedReviewerIds.length || !normalizedContent) {
      return [];
    }

    const currentMessages = getMessages();
    const createdAt = formatDateTime();
    const broadcastId = normalizedReviewerIds.length > 1 ? createId("broadcast") : "";
    const entries = normalizedReviewerIds.map((reviewerId) =>
      createMessageEntry({
        reviewerId,
        senderRole: "admin",
        senderId,
        senderName,
        content: normalizedContent,
        applicantNumber,
        applicantName,
        broadcastId,
        createdAt
      })
    );
    writeStore(currentMessages.concat(entries));
    return entries;
  }

  function sendReviewerMessage({ reviewerId = "", senderId = "", senderName = "", content = "", applicantNumber = "", applicantName = "" }) {
    const normalizedReviewerId = normalizeText(reviewerId);
    const normalizedContent = normalizeText(content);
    if (!normalizedReviewerId || !normalizedContent) {
      return null;
    }

    const currentMessages = getMessages();
    const entry = createMessageEntry({
      reviewerId: normalizedReviewerId,
      senderRole: "reviewer",
      senderId: normalizeText(senderId) || normalizedReviewerId,
      senderName,
      content: normalizedContent,
      applicantNumber,
      applicantName
    });
    writeStore(currentMessages.concat(entry));
    return entry;
  }

  function getReviewerMessages(reviewerId) {
    const normalizedReviewerId = normalizeText(reviewerId);
    return getMessages().filter((message) => message.reviewerId === normalizedReviewerId);
  }

  function markThreadReadForAdmin(reviewerId) {
    const normalizedReviewerId = normalizeText(reviewerId);
    if (!normalizedReviewerId) {
      return;
    }

    let changed = false;
    const nextMessages = getMessages().map((message) => {
      if (message.reviewerId !== normalizedReviewerId || message.senderRole !== "reviewer" || message.readByAdmin) {
        return message;
      }
      changed = true;
      return {
        ...message,
        readByAdmin: true
      };
    });

    if (changed) {
      writeStore(nextMessages);
    }
  }

  function markMessagesReadForReviewer(reviewerId) {
    const normalizedReviewerId = normalizeText(reviewerId);
    if (!normalizedReviewerId) {
      return;
    }

    let changed = false;
    const nextMessages = getMessages().map((message) => {
      if (message.reviewerId !== normalizedReviewerId || message.senderRole !== "admin" || message.readByReviewer) {
        return message;
      }
      changed = true;
      return {
        ...message,
        readByReviewer: true
      };
    });

    if (changed) {
      writeStore(nextMessages);
    }
  }

  function getUnreadCountForAdmin(reviewerId = "") {
    const normalizedReviewerId = normalizeText(reviewerId);
    return getMessages().filter(
      (message) =>
        message.senderRole === "reviewer" &&
        !message.readByAdmin &&
        (!normalizedReviewerId || message.reviewerId === normalizedReviewerId)
    ).length;
  }

  function getUnreadCountForReviewer(reviewerId) {
    const normalizedReviewerId = normalizeText(reviewerId);
    return getMessages().filter(
      (message) => message.reviewerId === normalizedReviewerId && message.senderRole === "admin" && !message.readByReviewer
    ).length;
  }

  window.UPassMessaging = {
    STORAGE_KEY,
    CHANGE_EVENT,
    getMessages,
    getReviewerMessages,
    getUnreadCountForAdmin,
    getUnreadCountForReviewer,
    getAvailableReviewerAccounts,
    markMessagesReadForReviewer,
    markThreadReadForAdmin,
    sendAdminMessage,
    sendReviewerMessage
  };
})();
