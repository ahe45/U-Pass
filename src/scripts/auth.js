(function () {
  const NOTICE_EDITOR_STORAGE_KEY = "u-pass-notice-editor-content";
  const SESSION_STORAGE_KEY = "u-pass-session";
  const DEFAULT_PASSWORD = "1111";
  const ADMIN_ACCOUNT = {
    role: "admin",
    userId: "admin",
    name: "운영 관리자",
    meta: "관리자 계정"
  };

  function getReviewerAccounts() {
    const accounts = window.ADMIN_APP_STATE?.reviewerAccounts;
    return Array.isArray(accounts) ? accounts.map((account) => ({ ...account })) : [];
  }

  function getAvailableReviewerAccounts() {
    return getReviewerAccounts().filter((account) => !account.accountLocked && account.accessApproved);
  }

  function getStoredSession() {
    try {
      const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const session = JSON.parse(raw);
      return session && session.role && session.userId ? session : null;
    } catch (error) {
      return null;
    }
  }

  function isAuthorizedSession(session) {
    if (!session || !session.role || !session.userId) {
      return false;
    }
    if (session.role === "admin") {
      return session.userId === ADMIN_ACCOUNT.userId;
    }
    const reviewerAccount = getReviewerAccounts().find((account) => account.reviewerId === session.userId);
    return Boolean(reviewerAccount && !reviewerAccount.accountLocked && reviewerAccount.accessApproved);
  }

  function setStoredSession(session) {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  }

  function clearStoredSession() {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  }

  function getNoticeHtml(fallbackHtml = "") {
    try {
      return window.localStorage.getItem(NOTICE_EDITOR_STORAGE_KEY) || fallbackHtml;
    } catch (error) {
      return fallbackHtml;
    }
  }

  function getSessionRoute(session) {
    if (!session) {
      return "./index.html";
    }
    return session.role === "admin" ? "./admin.html" : "./review.html";
  }

  function createReviewerSession(account) {
    return {
      role: "reviewer",
      userId: account.reviewerId,
      name: account.name,
      meta: `${account.reviewerId} · ${account.affiliation}`,
      affiliation: account.affiliation
    };
  }

  function authenticate(userId, password) {
    const normalizedId = String(userId || "").trim();
    const normalizedPassword = String(password || "").trim();

    if (!normalizedId || !normalizedPassword) {
      return { ok: false, message: "아이디와 비밀번호를 모두 입력해 주세요." };
    }

    if (normalizedId === ADMIN_ACCOUNT.userId) {
      if (normalizedPassword !== DEFAULT_PASSWORD) {
        return { ok: false, message: "관리자 비밀번호가 올바르지 않습니다." };
      }
      return { ok: true, session: { ...ADMIN_ACCOUNT } };
    }

    const reviewerAccount = getReviewerAccounts().find(
      (account) => account.reviewerId === normalizedId || account.name === normalizedId
    );
    if (!reviewerAccount) {
      return { ok: false, message: "일치하는 계정을 찾을 수 없습니다." };
    }
    if (normalizedPassword !== DEFAULT_PASSWORD) {
      return { ok: false, message: "비밀번호가 올바르지 않습니다." };
    }
    if (reviewerAccount.accountLocked) {
      return { ok: false, message: "잠긴 평가위원 계정입니다. 관리자에게 문의해 주세요." };
    }
    if (!reviewerAccount.accessApproved) {
      return { ok: false, message: "접속 승인이 완료되지 않은 평가위원 계정입니다." };
    }

    return { ok: true, session: createReviewerSession(reviewerAccount) };
  }

  function syncSessionUi(scope = document) {
    const session = getStoredSession();
    scope.querySelectorAll("[data-session-user-name]").forEach((element) => {
      const nameFormat = element.dataset.sessionUserNameFormat || "";
      if (session?.role === "reviewer" && nameFormat === "with-id") {
        const name = session?.name || "";
        const userId = session?.userId || "";
        element.textContent = name && userId ? `${name} (${userId})` : name || userId || "-";
        return;
      }
      element.textContent = session?.name || "-";
    });
    scope.querySelectorAll("[data-session-user-id]").forEach((element) => {
      element.textContent = session?.userId || "-";
    });
    scope.querySelectorAll("[data-session-user-role]").forEach((element) => {
      element.textContent = session?.role === "reviewer" ? "평가위원" : "관리자";
    });
  }

  function bindLogoutActions(scope = document) {
    scope.querySelectorAll("[data-logout]").forEach((button) => {
      if (button.dataset.logoutBound === "true") {
        return;
      }
      button.dataset.logoutBound = "true";
      button.addEventListener("click", () => {
        clearStoredSession();
        window.location.replace("./index.html");
      });
    });
  }

  function initPageAccess() {
    const body = document.body;
    if (!body) {
      return;
    }

    const requiredRole = body.dataset.authRole || "";
    const redirectIfAuth = body.dataset.redirectIfAuth === "true";
    const session = getStoredSession();
    const validSession = isAuthorizedSession(session) ? session : null;

    if (session && !validSession) {
      clearStoredSession();
    }

    if (redirectIfAuth && validSession) {
      window.location.replace(getSessionRoute(validSession));
      return;
    }

    if (requiredRole && (!validSession || validSession.role !== requiredRole)) {
      clearStoredSession();
      window.location.replace("./index.html");
      return;
    }

    syncSessionUi();
    bindLogoutActions();
  }

  window.UPassAuth = {
    DEFAULT_PASSWORD,
    NOTICE_EDITOR_STORAGE_KEY,
    SESSION_STORAGE_KEY,
    authenticate,
    bindLogoutActions,
    clearSession: clearStoredSession,
    getAvailableReviewerAccounts,
    getNoticeHtml,
    getSession: getStoredSession,
    getSessionRoute,
    setSession: setStoredSession,
    syncSessionUi
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPageAccess);
    return;
  }

  initPageAccess();
})();
