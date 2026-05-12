(function () {
  const partials = [
    { mount: "sidebar", path: "./src/partials/sidebar.html" },
    { mount: "topbar", path: "./src/partials/topbar.html" },
    { mount: "screens", path: "./src/partials/screens.html" },
    { mount: "modals", path: "./src/partials/modals.html" }
  ];

  async function loadPartial({ mount, path }) {
    const container = document.querySelector(`[data-partial-mount="${mount}"]`);
    if (!container) {
      return;
    }

    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Failed to load partial: ${path}`);
    }

    const html = await response.text();
    container.outerHTML = html;
  }

  function renderBootstrapError() {
    const shell = document.querySelector(".app-shell");
    const message = `
      <main class="app-main">
        <div class="app-content">
          <article class="surface-card">
            <div class="surface-head">
              <div>
                <h3>화면 로드 실패</h3>
                <p>partial HTML을 불러오지 못했습니다. 정적 서버 경로를 확인해 주세요.</p>
              </div>
            </div>
          </article>
        </div>
      </main>
    `;

    if (!shell) {
      document.body.innerHTML = message;
      return;
    }

    shell.innerHTML = message;
  }

  async function bootstrap() {
    try {
      await Promise.all(partials.map((partial) => loadPartial(partial)));

      if (window.UPassAuth?.syncSessionUi) {
        window.UPassAuth.syncSessionUi();
      }
      if (window.UPassAuth?.bindLogoutActions) {
        window.UPassAuth.bindLogoutActions();
      }

      if (typeof window.initAdminApp === "function") {
        window.initAdminApp();
      }
    } catch (error) {
      console.error(error);
      renderBootstrapError();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
    return;
  }

  bootstrap();
})();
