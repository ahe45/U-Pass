(function () {
  const REVIEW_DOCUMENT_POPUP_STORAGE_KEY = "u-pass-review-document-popup";
  const meta = document.getElementById("reviewDocumentPopupMeta");
  const tabs = document.getElementById("reviewDocumentPopupTabs");
  const viewer = document.getElementById("reviewDocumentPopupViewer");

  let payload = null;
  let activeDocumentTabKey = "";
  const pdfUrlCache = {};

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
      const raw = window.localStorage.getItem(REVIEW_DOCUMENT_POPUP_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function normalizePdfText(value) {
    return String(value ?? "")
      .replaceAll("\\", "/")
      .replaceAll("•", "-");
  }

  function splitPdfLine(value, maxLength = 72) {
    const safeValue = normalizePdfText(value);
    if (safeValue.length <= maxLength) {
      return [safeValue];
    }

    const words = safeValue.split(" ");
    if (words.length <= 1) {
      return [safeValue.slice(0, maxLength), safeValue.slice(maxLength)];
    }

    const lines = [];
    let currentLine = "";
    words.forEach((word) => {
      const nextLine = currentLine ? `${currentLine} ${word}` : word;
      if (nextLine.length > maxLength && currentLine) {
        lines.push(currentLine);
        currentLine = word;
        return;
      }
      currentLine = nextLine;
    });
    if (currentLine) {
      lines.push(currentLine);
    }
    return lines;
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
    return pages.length ? pages : [["No document preview available."]];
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

  function buildDocumentPdfPages(applicant, documentItem) {
    const lines = [
      "U-Pass Submission Document",
      `Applicant No: ${applicant.applicantNumber}`,
      `Name: ${applicant.name}`,
      `Track: ${applicant.track}`,
      `Category: ${applicant.category}`,
      `Division: ${applicant.division}`,
      `Document: ${documentItem.label}`,
      `File: ${documentItem.fileName}`,
      `Status: ${documentItem.status === "submitted" ? "Submitted" : "Missing"}`,
      "",
      "Document Summary",
      ...splitPdfLine(documentItem.note),
      "",
      "Review Guide",
      ...splitPdfLine(
        documentItem.status === "submitted"
          ? "제출본과 원본 일치 여부 및 서류 판독 상태를 확인합니다."
          : "미제출 상태이므로 보완 요청 여부와 평가 진행 가능 여부를 기록합니다."
      ),
      "",
      "Review Context",
      ...splitPdfLine(
        `현재 평가위원 ${payload?.reviewerName || payload?.reviewerId || "-"} 기준 배정 단계는 ${applicant.stageLabel || "-"}입니다.`
      )
    ];

    return paginatePdfLines(lines.flatMap((line) => splitPdfLine(line)));
  }

  function getDocumentPdfUrl(applicant, documentItem) {
    if (!applicant || !documentItem) {
      return "";
    }
    const cacheKey = `${applicant.applicantNumber}:${documentItem.key}:${documentItem.status}`;
    if (!pdfUrlCache[cacheKey]) {
      pdfUrlCache[cacheKey] = createPdfBlobUrl(buildDocumentPdfPages(applicant, documentItem));
    }
    return pdfUrlCache[cacheKey];
  }

  function renderEmptyState() {
    activeDocumentTabKey = "";
    document.title = "지원자 제출서류 보기";
    if (meta) {
      meta.innerHTML = "";
    }
    if (tabs) {
      tabs.innerHTML = "";
    }
    viewer?.removeAttribute("src");
  }

  function renderTabs(applicant, documentItems) {
    if (!tabs) {
      return;
    }

    const validKeys = documentItems.map((item) => item.key);
    if (!validKeys.includes(activeDocumentTabKey)) {
      activeDocumentTabKey = documentItems[0]?.key || "";
    }
    const activeDocumentItem = documentItems.find((item) => item.key === activeDocumentTabKey) || documentItems[0] || null;

    tabs.innerHTML = documentItems
      .map(
        (item) => `
          <button
            type="button"
            class="review-document-tab ${item.key === activeDocumentTabKey ? "active" : ""}"
            data-document-tab="${escapeHtml(item.key)}"
          >
            ${escapeHtml(item.label)}
          </button>
        `
      )
      .join("");

    tabs.querySelectorAll("[data-document-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        activeDocumentTabKey = button.dataset.documentTab || "";
        renderTabs(applicant, documentItems);
      });
    });

    if (activeDocumentItem && viewer) {
      viewer.src = `${getDocumentPdfUrl(applicant, activeDocumentItem)}#toolbar=1&navpanes=1&pagemode=thumbs&scrollbar=1&zoom=100`;
      return;
    }
    viewer?.removeAttribute("src");
  }

  function render() {
    payload = readPayload();
    const applicant = payload?.activeApplicant || null;
    const documentItems = Array.isArray(payload?.documentItems) ? payload.documentItems : [];

    if (!applicant) {
      renderEmptyState();
      return;
    }

    document.title = `${applicant.name} 제출서류 보기`;
    if (meta) {
      meta.innerHTML = [
        `<span class="review-pill">${escapeHtml(`${applicant.name} (${applicant.applicantNumber})`)}</span>`,
        `<span class="review-pill info">${escapeHtml(`서류 ${documentItems.length}건`)}</span>`
      ].join("");
    }

    renderTabs(applicant, documentItems);
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== REVIEW_DOCUMENT_POPUP_STORAGE_KEY) {
      return;
    }
    render();
  });

  window.addEventListener("focus", () => {
    render();
  });

  window.addEventListener("beforeunload", () => {
    Object.values(pdfUrlCache).forEach((url) => {
      URL.revokeObjectURL(url);
    });
  });

  render();
})();
