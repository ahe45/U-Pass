(function () {
  const auth = window.UPassAuth;
  if (!auth) {
    return;
  }

  const defaultNoticeHtml = `
    <p><span style="display:inline-flex;padding:3px 8px;border-radius:6px;background:#2f63c8;color:#fff;font-weight:800;">계정 안내</span></p>
    <p><strong>ID : 성명</strong></p>
    <p><strong>PW : 1111(기본 비밀번호)</strong></p>
  `;
  const loginForm = document.getElementById("loginForm");
  const loginIdInput = document.getElementById("loginIdInput");
  const loginPasswordInput = document.getElementById("loginPasswordInput");
  const loginStatus = document.getElementById("loginStatus");
  const loginNoticeContent = document.getElementById("loginNoticeContent");
  const loginAccountList = document.getElementById("loginAccountList");

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function showStatus(message, type) {
    if (!loginStatus) {
      return;
    }
    if (!message) {
      loginStatus.hidden = true;
      loginStatus.textContent = "";
      loginStatus.className = "login-page-status";
      return;
    }
    loginStatus.hidden = false;
    loginStatus.textContent = message;
    loginStatus.className = `login-page-status ${type || "info"}`;
  }

  function fillCredentials(userId) {
    if (!loginIdInput || !loginPasswordInput) {
      return;
    }
    loginIdInput.value = userId;
    loginPasswordInput.value = auth.DEFAULT_PASSWORD;
    showStatus("", "");
    loginIdInput.focus();
  }

  function renderAccountList() {
    if (!loginAccountList) {
      return;
    }

    const accounts = [
      {
        roleLabel: "관리자",
        userId: "admin",
        name: "운영 관리자",
        meta: "관리자 콘솔 이동",
        tone: "admin"
      },
      ...auth.getAvailableReviewerAccounts().map((account) => ({
        roleLabel: "평가위원",
        userId: account.reviewerId,
        name: account.name,
        meta: `${account.affiliation} · 평가페이지 이동`,
        tone: "reviewer"
      }))
    ];

    loginAccountList.innerHTML = accounts
      .map(
        (account) => `
          <button
            type="button"
            class="login-page-account-card ${escapeHtml(account.tone)}"
            data-fill-user-id="${escapeHtml(account.userId)}"
          >
            <span class="login-page-account-role">${escapeHtml(account.roleLabel)}</span>
            <strong>${escapeHtml(account.userId)}</strong>
            <span>${escapeHtml(account.name)}</span>
            <small>${escapeHtml(account.meta)}</small>
          </button>
        `
      )
      .join("");

    loginAccountList.querySelectorAll("[data-fill-user-id]").forEach((button) => {
      button.addEventListener("click", () => fillCredentials(button.dataset.fillUserId || ""));
    });
  }

  function bindLogin() {
    if (!loginForm) {
      return;
    }

    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = auth.authenticate(loginIdInput?.value, loginPasswordInput?.value);
      if (!result.ok) {
        showStatus(result.message, "error");
        return;
      }

      auth.setSession(result.session);
      showStatus(`${result.session.name} 계정으로 이동합니다.`, "success");
      window.setTimeout(() => {
        window.location.replace(auth.getSessionRoute(result.session));
      }, 120);
    });
  }

  if (loginNoticeContent) {
    loginNoticeContent.innerHTML = auth.getNoticeHtml(defaultNoticeHtml);
  }

  renderAccountList();
  bindLogin();
})();
