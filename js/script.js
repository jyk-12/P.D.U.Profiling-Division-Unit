/* =========================================================
   PROFILE ANALYSIS SYSTEM
   PARTICIPANT SCRIPT
========================================================= */

"use strict";

/* =========================================================
   1. COMMON
========================================================= */

const participantNickname = localStorage.getItem("nickname") || "";
const participantCode = localStorage.getItem("code") || "";

function getElement(id) {
    return document.getElementById(id);
}

function showElement(element, display = "block") {
    if (element) element.style.display = display;
}

function hideElement(element) {
    if (element) element.style.display = "none";
}

function setText(element, value) {
    if (element) element.textContent = value || "";
}

function formatContent(element, value) {
    if (!element) return;
    element.textContent = value || "";
    element.style.whiteSpace = "pre-wrap";
}

function showEmpty(container, message) {
    if (!container) return;

    container.innerHTML = "";

    const empty = document.createElement("div");
    empty.className = "empty-message";
    empty.textContent = message;

    container.appendChild(empty);
}

function makeListItem(container, title, status, callback, className = "") {

    if (!container) return;

    const item = document.createElement("button");

    item.type = "button";
    item.className = `list-item ${className}`.trim();

    const titleSpan = document.createElement("span");
    titleSpan.className = "item-title";
    titleSpan.textContent = title || "제목 없음";

    const statusSpan = document.createElement("span");
    statusSpan.className = "item-status";
    statusSpan.textContent = status || "";

    item.append(titleSpan, statusSpan);

    item.addEventListener("click", callback);

    container.appendChild(item);

}

function timestampValue(value) {

    if (!value) return 0;

    if (typeof value.toMillis === "function") {
        return value.toMillis();
    }

    if (value.seconds) {
        return value.seconds * 1000;
    }

    return 0;

}

/* =========================================================
   1-1. ACTIVITY
========================================================= */

function writeActivity(type, message) {

    const nickname =
    localStorage.getItem("nickname");

    const code =
    localStorage.getItem("code");

    if (!code) return Promise.resolve();

    return db.collection("activity").add({

        code,

        nickname,

        type,

        message,

        timestamp:
        firebase.firestore.FieldValue.serverTimestamp()

    });

}

/* =========================================================
   2. LOGIN
========================================================= */

const loginBtn = getElement("loginBtn");

if (loginBtn) {

    const participantCodes = [
        "PrF24a1",
        "PrF38k7",
        "PrF45r8",
        "PrF67k0"
    ];

    const adminCode = "PrFM24a";

    loginBtn.addEventListener("click", () => {

        const nickname = getElement("nickname")?.value.trim() || "";
        const code = getElement("code")?.value.trim() || "";

        if (!nickname) {

            alert("코드명을 입력해 주십시오.");
            return;

        }

        if (nickname.length > 8) {

            alert("코드명은 최대 8자까지 입력 가능합니다.");
            return;

        }

        // 관리자 로그인
        if (code === adminCode) {

            localStorage.setItem("nickname", nickname);
            localStorage.setItem("code", code);

            window.location.href = "admin.html";
            return;

        }

        // 참가자 로그인
        if (participantCodes.includes(code)) {

            localStorage.setItem("nickname", nickname);
            localStorage.setItem("code", code);

            db.collection("participants")
                .doc(code)
                .set({

                    nickname: nickname,
                    code: code,

                    loginTime:
                    firebase.firestore.FieldValue.serverTimestamp(),

                    online: true

                })

                .then(async () => {

                    console.log("참가자 저장 완료");

                    await writeActivity(

                        "login",

                        "로그인"

                    );

                    hideElement(
                        getElement("loginSection")
                    );

                    showElement(
                        getElement("loadingSection")
                    );

                    startLoading();

                })

                .catch(error => {

                    console.error(
                        "Firestore 오류 :",
                        error
                    );

                    alert(
                        "Firestore 저장 실패"
                    );

                });

            return;

        }

        alert("등록되지 않은 접속 코드입니다.");

    });

}

/* =========================================================
   3. LOADING
========================================================= */

const loadingSection = getElement("loadingSection");
const passphraseSection = getElement("passphraseSection");

const loadingTexts = [
    "접속 확인 중...",
    "프로파일 확인 중...",
    "보안 절차 진행 중...",
    "권한 확인 완료."
];

const finalLoadingTexts = [
    "암호 확인 중...",
    "접속 권한 승인 중...",
    "프로파일 동기화 중...",
    "접속 권한 승인."
];

function startLoading() {

    const loadingText = getElement("loadingText");
    const dots = document.querySelectorAll(".loading-dots span");

    let step = 0;

    function nextStep() {

        if (!loadingText) return;

        loadingText.textContent = loadingTexts[step];

        dots.forEach(dot => dot.classList.remove("active"));

        for (let i = 0; i <= step; i++) {
            if (dots[i]) dots[i].classList.add("active");
        }

        step++;

        if (step < loadingTexts.length) {

            setTimeout(nextStep, 900);

        } else {

            setTimeout(() => {

                if (loadingSection && passphraseSection) {

                    hideElement(loadingSection);
                    showElement(passphraseSection);

                    getElement("passInput")?.focus();

                }

            }, 800);

        }

    }

    nextStep();

}

/* =========================================================
   4. PASSPHRASE
========================================================= */

const passInput = getElement("passInput");
const passBtn = getElement("passBtn");
const passDisplay = document.querySelectorAll(".pass-display span");

if (passInput && passBtn) {

    passInput.addEventListener("input", () => {

        passInput.value = passInput.value.replace(/[^a-zA-Z]/g, "");

        passDisplay.forEach((span, index) => {

            span.textContent = passInput.value[index]
                ? passInput.value[index].toUpperCase()
                : "_";

        });

    });

    passBtn.addEventListener("click", checkPass);

    passInput.addEventListener("keydown", event => {

        if (event.key === "Enter") checkPass();

    });

}

function checkPass() {

    if (!passInput) return;

    if (passInput.value.toUpperCase() === "BLACKFOX") {

        hideElement(passphraseSection);
        showElement(loadingSection);

        startFinalLoading();

    } else {

        passInput.value = "";

        passDisplay.forEach(span => {
            span.textContent = "_";
        });

        passInput.focus();

    }

}

/* =========================================================
   5. FINAL LOADING
========================================================= */

function startFinalLoading() {

    const loadingText = getElement("loadingText");
    const dots = document.querySelectorAll(".loading-dots span");

    let step = 0;

    dots.forEach(dot => dot.classList.remove("active"));

    function nextStep() {

        if (!loadingText) return;

        loadingText.textContent = finalLoadingTexts[step];

        dots.forEach(dot => dot.classList.remove("active"));

        for (let i = 0; i <= step; i++) {
            if (dots[i]) dots[i].classList.add("active");
        }

        step++;

        if (step < finalLoadingTexts.length) {

            setTimeout(nextStep, 900);

        } else {

            setTimeout(() => {
                window.location.href = "main.html";
            }, 800);

        }

    }

    nextStep();

}

/* =========================================================
   6. MAIN PAGE CHECK
========================================================= */

const isMainPage = !!getElement("caseList");

if (isMainPage) {

    if (!participantCode || !participantNickname) {
        window.location.href = "index.html";
    }

    setText(getElement("nickname"), participantNickname);

}

/* =========================================================
   7. MAIN TAB
========================================================= */

const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        tabBtns.forEach(item => item.classList.remove("active"));
        tabContents.forEach(item => item.classList.remove("active"));

        btn.classList.add("active");

        const target = getElement(btn.dataset.tab);

        if (target) target.classList.add("active");

    });

});

/* =========================================================
   8. PROFILING TAB
========================================================= */

const subBtns = document.querySelectorAll(".sub-btn");
const subContents = document.querySelectorAll(".sub-content");

subBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        if (btn.classList.contains("disabled")) return;

        subBtns.forEach(item => item.classList.remove("active"));
        subContents.forEach(item => item.classList.remove("active"));

        btn.classList.add("active");

        const target = getElement(btn.dataset.sub);

        if (target) target.classList.add("active");

    });

});

/* =========================================================
   9. FIRESTORE DATA
========================================================= */

let caseData = [];
let clueData = [];

let reportData = {};
let officialData = {};

let reportListeners = {};
let officialListeners = {};

let selectedClue = null;
let selectedMyReport = null;
let selectedOfficial = null;


/* =========================================================
   10. CASE
   ver.12.11

   UPDATE
   - 기존 CASE 목록 기능 유지
   - CASE 상세 이미지 표시
   - Cloudinary URL 지원
   - CASE CLOSED 상태 유지
========================================================= */

const caseList = getElement("caseList");
const caseListPage = getElement("caseListPage");
const caseDetailPage = getElement("caseDetailPage");

function isCaseClosed(item) {

    return item.closed === true ||
        item.caseState === "Closed" ||
        item.caseStatus === "Closed";

}


/* =========================================================
   10-1. RENDER CASES
========================================================= */

function renderCases() {

    if (!caseList) return;

    caseList.innerHTML = "";

    const publishedCases = caseData
        .filter(item => item.status === "Published")
        .sort((a, b) => timestampValue(a.createdAt) - timestampValue(b.createdAt));

    if (publishedCases.length === 0) {
        showEmpty(caseList, "공개된 사건이 없습니다.");
        return;
    }

    publishedCases.forEach((item, index) => {

        const closed = isCaseClosed(item);

        const card = document.createElement("button");
        card.type = "button";
        card.className = "list-item case-card";

        if (closed) card.classList.add("closed");

        const number = document.createElement("span");
        number.className = "case-number";
        number.textContent = `CASE ${index + 1}`;

        const title = document.createElement("span");
        title.className = "case-title";
        title.textContent = item.title || "제목 없음";

        const status = document.createElement("span");
        status.className = closed ? "case-status closed" : "case-status active";
        status.textContent = closed ? "CASE CLOSED" : "ACTIVE";

        card.append(number, title, status);

        card.addEventListener("click", () => openCase(item));

        caseList.appendChild(card);

    });

}



/* =========================================================
   10-2. OPEN CASE
========================================================= */

async function openCase(item) {

    selectedCase = item;

    await writeActivity(

        "case",

        "사건파일 열람"

    );

    hideElement(caseListPage);
    showElement(caseDetailPage);

    setText(
        getElement("caseDetailStatus"),
        isCaseClosed(item) ? "CASE CLOSED" : "ACTIVE"
    );

    setText(
        getElement("caseDetailTitle"),
        item.title
    );

    // CASE MEDIA
    const media =
    getElement("caseDetailMedia");

    if (media) {

        media.innerHTML = "";

        const mediaUrl =
        typeof item.media === "string"
            ? item.media.trim()
            : "";

        if (/^https?:\/\/./i.test(mediaUrl)) {

            let mediaElement;

            if (/\.(mp4|mov|webm|ogg)(?:$|[?#])/i.test(mediaUrl)) {

                mediaElement =
                document.createElement("video");

                mediaElement.controls = true;
                mediaElement.playsInline = true;

            } else {

                mediaElement =
                document.createElement("img");

                mediaElement.alt = "CASE IMAGE";

            }

            mediaElement.src = mediaUrl;
            mediaElement.style.display = "block";
            mediaElement.style.maxWidth = "100%";
            mediaElement.style.height = "auto";

            media.appendChild(mediaElement);

        }

    }

    formatContent(

        getElement("caseDetailContent"),

        item.content

    );

}


/* =========================================================
   10-3. CASE STATE
========================================================= */

let selectedCase = null;


/* =========================================================
   10-4. BACK TO CASE LIST
========================================================= */

getElement("backCaseList")?.addEventListener("click", () => {

    showElement(caseListPage);
    hideElement(caseDetailPage);

});


/* =========================================================
   END OF PART 10
========================================================= */



/* ==================================================
   11. CLUE
   ver.12.11.3

   UPDATE
   - 기존 CLUE 목록 기능 유지
   - CLUE 상세 이미지 표시
   - Cloudinary URL 지원
   - 참가자별 읽음 상태 저장
================================================== */

const clueList = getElement("clueList");
const clueListPage = getElement("clueListPage");
const clueDetailPage = getElement("clueDetailPage");

/* READ STATE */

function getReadClueIds() {
    try {
        return JSON.parse(
            localStorage.getItem("readClues_" + participantCode) || "[]"
        );
    } catch (error) {
        return [];
    }
}

function markClueAsRead(clueId) {

    if (!clueId) return;

    const readIds = getReadClueIds();

    if (!readIds.includes(clueId)) {
        readIds.push(clueId);

        localStorage.setItem(
            "readClues_" + participantCode,
            JSON.stringify(readIds)
        );
    }
}

/* ==================================================
   11-1. RENDER CLUES
================================================== */

function renderClues() {

    if (!clueList) return;

    clueList.innerHTML = "";

    const publishedClues = clueData
        .filter(item => item.status === "Published")
        .sort((a, b) =>
            timestampValue(a.createdAt) -
            timestampValue(b.createdAt)
        );

    if (publishedClues.length === 0) {
        showEmpty(clueList, "공개된 단서가 없습니다.");
        return;
    }

    const readIds = getReadClueIds();

    publishedClues.forEach((item, index) => {

        const isRead = readIds.includes(item.id);

        makeListItem(
            clueList,
            `CLUE ${index + 1} | ${item.title || "제목 없음"}`,
            "VIEW",
            () => openClue(item),
            isRead ? "read" : "unread"
        );

    });

}

/* ==================================================
   11-2. OPEN CLUE
================================================== */

async function openClue(item) {

    await writeActivity(

        "clue",

        `단서 열람 : ${item.title}`

    );

    markClueAsRead(item.id);
    renderClues();

    hideElement(clueListPage);
    showElement(clueDetailPage);

    setText(
        getElement("clueDetailTitle"),
        item.title
    );

    // CLUE MEDIA

    const media = getElement("clueDetailMedia");

    if (media) {

        media.innerHTML = "";

        const mediaUrl =
            typeof item.media === "string"
                ? item.media.trim()
                : "";

        if (/^https?:\/\/./i.test(mediaUrl)) {

            let mediaElement;

            if (/\.(mp4|mov|webm|ogg)(?:$|[?#])/i.test(mediaUrl)) {

                mediaElement = document.createElement("video");
                mediaElement.controls = true;
                mediaElement.playsInline = true;

            } else {

                mediaElement = document.createElement("img");
                mediaElement.alt = "CLUE IMAGE";

            }

            mediaElement.src = mediaUrl;
            mediaElement.style.display = "block";
            mediaElement.style.maxWidth = "100%";
            mediaElement.style.height = "auto";

            media.appendChild(mediaElement);

        }

    }

    formatContent(

        getElement("clueDetailContent"),

        item.content

    );

}

/* ==================================================
   11-3. BACK TO CLUE LIST
================================================== */

getElement("backClueList")?.addEventListener("click", () => {

    showElement(clueListPage);
    hideElement(clueDetailPage);

    renderClues();

});

/* ==================================================
   END OF PART 11
================================================== */



/* =========================================================
   12. PROFILE SUBSCRIPTIONS
========================================================= */

function clearProfileListeners() {

    Object.values(reportListeners).forEach(unsubscribe => unsubscribe());
    Object.values(officialListeners).forEach(unsubscribe => unsubscribe());

    reportListeners = {};
    officialListeners = {};

}

function updateProfileSubscriptions() {

    clueData.forEach(clue => {

        const clueId = clue.id;

        if (!reportListeners[clueId]) {

            const reportRef = db
                .collection("profileGroups")
                .doc(clueId)
                .collection("reports")
                .doc(participantCode);

            reportListeners[clueId] = reportRef.onSnapshot(snapshot => {

                if (snapshot.exists) {
                    reportData[clueId] = snapshot.data();
                } else {
                    delete reportData[clueId];
                }

                renderStartList();
                renderMyReports();

            }, error => {
                console.error("내 보고서 불러오기 실패:", error);
            });

        }

        if (!officialListeners[clueId]) {

            const officialRef = db
                .collection("profileGroups")
                .doc(clueId);

            officialListeners[clueId] = officialRef.onSnapshot(snapshot => {

                if (snapshot.exists) {
                    officialData[clueId] = snapshot.data();
                } else {
                    delete officialData[clueId];
                }

                renderOfficialList();

            }, error => {
                console.error("공식 프로파일링 불러오기 실패:", error);
            });

        }

    });

}

/* =========================================================
   13. START - CLUE REPORT LIST
========================================================= */

const startListPage = getElement("startListPage");
const startEditorPage = getElement("startEditorPage");
const startClueList = getElement("startClueList");

function renderStartList() {

    if (!startClueList) return;

    startClueList.innerHTML = "";

    const publishedClues = clueData
        .filter(item => item.status === "Published")
        .sort((a, b) => timestampValue(a.createdAt) - timestampValue(b.createdAt));

    if (publishedClues.length === 0) {
        showEmpty(startClueList, "현재 작성 가능한 단서가 없습니다.");
        return;
    }

    publishedClues.forEach((clue, index) => {

        const submitted = !!reportData[clue.id];

        makeListItem(
            startClueList,
            `CLUE ${index + 1}  |  ${clue.title || "제목 없음"}`,
            submitted ? "SUBMITTED" : "WRITE",
            () => openReportEditor(clue, index + 1),
            submitted ? "submitted" : "available"
        );

    });

}

function openReportEditor(clue, clueNumber) {

    selectedClue = clue;

    hideElement(startListPage);
    showElement(startEditorPage);

    setText(
        getElement("reportTargetTitle"),
        `CLUE ${clueNumber} | ${clue.title || "제목 없음"}`
    );

    const input = getElement("reportInput");
    const submit = getElement("submitReport");

    if (!input || !submit) return;

    const existingReport = reportData[clue.id];

    if (existingReport) {

        input.value =
            existingReport.originalContent ||
            existingReport.draftContent ||
            "";

        input.disabled = true;
        submit.disabled = true;
        submit.textContent = "SUBMITTED";

        submit.style.opacity = "0.5";
        submit.style.pointerEvents = "none";

    } else {

        input.value = "";
        input.disabled = false;
        submit.disabled = false;
        submit.textContent = "SUBMIT";

        submit.style.opacity = "1";
        submit.style.pointerEvents = "auto";

    }

    updateReportCount();

}

getElement("backStartList")?.addEventListener("click", () => {

    hideElement(startEditorPage);
    showElement(startListPage);

    selectedClue = null;

});

/* =========================================================
   14. REPORT CHARACTER COUNT
========================================================= */

const reportInput = getElement("reportInput");
const reportCount = document.querySelector(".report-count");
const submitReport = getElement("submitReport");

function updateReportCount() {

    if (!reportInput || !reportCount) return;

    reportCount.textContent = `${reportInput.value.length} / 300`;

}

if (reportInput) {
    reportInput.addEventListener("input", updateReportCount);
}

/* =========================================================
   15. SUBMIT REPORT
========================================================= */

if (submitReport) {

    submitReport.addEventListener("click", async () => {

        if (!selectedClue) {
            alert("단서를 먼저 선택해 주십시오.");
            return;
        }

        const report = reportInput?.value.trim() || "";

        if (report.length < 60) {
            alert("프로파일링은 최소 60자 이상 작성해야 합니다.");
            return;
        }

        if (report.length > 300) {
            alert("프로파일링은 최대 300자까지 작성할 수 있습니다.");
            return;
        }

        if (reportData[selectedClue.id]) {
            alert("이미 제출한 프로파일링입니다.");
            return;
        }

        const confirmed = confirm(
            "프로파일링을 제출하시겠습니까?\n\n제출 후에는 수정할 수 없습니다."
        );

        if (!confirmed) return;

        submitReport.disabled = true;
        submitReport.textContent = "SUBMITTING...";

        const reportRef = db
            .collection("profileGroups")
            .doc(selectedClue.id)
            .collection("reports")
            .doc(participantCode);

        try {

            await db.runTransaction(async transaction => {

                const snapshot = await transaction.get(reportRef);

                if (snapshot.exists) {
                    throw new Error("이미 제출한 보고서입니다.");
                }

                transaction.set(reportRef, {

                    clueId: selectedClue.id,
                    clueTitle: selectedClue.title || "",

                    participantCode: participantCode,
                    nickname: participantNickname,

                    originalContent: report,
                    draftContent: report,
                    publishedContent: "",

                    published: false,

                    submittedAt: firebase.firestore.FieldValue.serverTimestamp(),
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()

                });

            });

            alert("프로파일링이 제출되었습니다.");

            reportInput.disabled = true;
            submitReport.textContent = "SUBMITTED";

            submitReport.style.opacity = "0.5";
            submitReport.style.pointerEvents = "none";

            hideElement(startEditorPage);
            showElement(startListPage);

            selectedClue = null;

            renderStartList();

        } catch (error) {

            console.error("보고서 제출 실패:", error);

            if (error.message === "이미 제출한 보고서입니다.") {
                alert("이미 제출한 프로파일링입니다.");
            } else {
                alert("보고서 제출에 실패했습니다. 잠시 후 다시 시도해 주세요.");
            }

            submitReport.disabled = false;
            submitReport.textContent = "SUBMIT";

        }

    });

}


/* =========================================================
   PART 16
   MY REPORT LIST
   ver.12.11
========================================================= */

function renderMyReports() {

    if (!myReportList) return;

    myReportList.innerHTML = "";

    const myReports = Object.entries(reportData)
        .map(([clueId, report]) => ({
            clueId,
            ...report
        }))
        .sort((a, b) =>
            timestampValue(b.submittedAt) -
            timestampValue(a.submittedAt)
        );

    if (myReports.length === 0) {
        showEmpty(myReportList, "제출한 프로파일링이 없습니다.");
        return;
    }

    myReports.forEach((report, index) => {

        makeListItem(
            myReportList,
            `CLUE ${index + 1} | ${report.clueTitle || "단서 보고서"}`,
            "VIEW",
            () => openMyReport(report),
            "submitted"
        );

    });

}

function openMyReport(report) {

    selectedMyReport = report;

    hideElement(myReportListPage);
    showElement(myReportDetailPage);

    setText(
        getElement("myReportTitle"),
        report.clueTitle || "MY REPORT"
    );

    const content =
        report.published && report.publishedContent
            ? report.publishedContent
            : report.originalContent || report.draftContent || "";

    formatContent(getElement("myReportContent"), content);

}

getElement("backMyReportList")?.addEventListener("click", () => {

    hideElement(myReportDetailPage);
    showElement(myReportListPage);

    selectedMyReport = null;

});

/* ==================================================
   END OF PART 16
================================================== */

/* =========================================================
   17. OFFICIAL REPORT LIST
========================================================= */

const officialListPage = getElement("officialListPage");
const officialDetailPage = getElement("officialDetailPage");
const officialList = getElement("officialList");

function renderOfficialList() {

    if (!officialList) return;

    officialList.innerHTML = "";

    const publishedOfficial = clueData
        .filter(clue => {
            const data = officialData[clue.id];
            return data && data.officialPublished === true;
        })
        .sort((a, b) => timestampValue(a.createdAt) - timestampValue(b.createdAt));

    if (publishedOfficial.length === 0) {
        showEmpty(officialList, "공개된 공식 프로파일링이 없습니다.");
        return;
    }

    publishedOfficial.forEach((clue, index) => {

        makeListItem(
            officialList,
            `CLUE ${index + 1} | ${clue.title || "OFFICIAL REPORT"}`,
            "VIEW",
            () => openOfficialReport(clue)
        );

    });

}

function openOfficialReport(clue) {

    selectedOfficial = clue;

    const data = officialData[clue.id];

    if (!data || data.officialPublished !== true) return;

    hideElement(officialListPage);
    showElement(officialDetailPage);

    getElement("officialDetailTitle").textContent =
        clue.title || "OFFICIAL REPORT";

    // ★ 수정
    getElement("officialDetailContent").innerHTML =
        data.officialContent || "";

}

/* =========================================================
   17-1. OPEN OFFICIAL REPORT
========================================================= */

async function openOfficialReport(clue) {

    await writeActivity(

        "official",

        `오피셜 열람 : ${clue.title}`

    );

    selectedOfficial = clue;

    const data = officialData[clue.id];

    if (!data || data.officialPublished !== true) return;

    hideElement(officialListPage);
    showElement(officialDetailPage);

    getElement("officialDetailTitle").textContent =
        clue.title || "OFFICIAL REPORT";

    // ★ 수정
    getElement("officialDetailContent").innerHTML =
        data.officialContent || "";

}

/* =========================================================
   17-2. OFFICIAL BACK BUTTON
   ver.12.11
========================================================= */

getElement("backOfficialList")?.addEventListener("click", () => {

    hideElement(officialDetailPage);
    showElement(officialListPage);

    selectedOfficial = null;

});

/* =========================================================
   18. FIRESTORE LISTENERS
========================================================= */

if (isMainPage && participantCode) {

    // CASE
    db.collection("case").onSnapshot(snapshot => {

        caseData = [];

        snapshot.forEach(doc => {

            caseData.push({
                id: doc.id,
                ...doc.data()
            });

        });

        renderCases();

    }, error => {

        console.error("CASE 불러오기 실패:", error);
        showEmpty(caseList, "사건 정보를 불러오지 못했습니다.");

    });


    // CLUE
    db.collection("clue").onSnapshot(snapshot => {

        clueData = [];

        snapshot.forEach(doc => {

            clueData.push({
                id: doc.id,
                ...doc.data()
            });

        });

        renderClues();

        updateProfileSubscriptions();

        renderStartList();
        renderMyReports();
        renderOfficialList();

    }, error => {

        console.error("CLUE 불러오기 실패:", error);
        showEmpty(clueList, "단서 정보를 불러오지 못했습니다.");

    });

}

/* =========================================================
   19. MESSAGE READ
========================================================= */

const messageListPage = getElement("messageListPage");
const messageDetailPage = getElement("messageDetailPage");
const messageList = getElement("messageList");

let messageData = [];

function getReadMessageIds() {

    try {
        return JSON.parse(
            localStorage.getItem("readMessages_" + participantCode) || "[]"
        );
    } catch (error) {
        return [];
    }

}

function markMessageAsRead(messageId) {

    const readIds = getReadMessageIds();

    if (!readIds.includes(messageId)) {

        readIds.push(messageId);

        localStorage.setItem(
            "readMessages_" + participantCode,
            JSON.stringify(readIds)
        );

    }

}

function renderMessages() {

    if (!messageList) return;

    messageList.innerHTML = "";

    const publishedMessages = messageData
        .filter(item => item.status === "Published")
        .sort((a, b) =>
            timestampValue(a.createdAt) -
            timestampValue(b.createdAt)
        );

    if (publishedMessages.length === 0) {
        showEmpty(messageList, "새로운 메시지가 없습니다.");
        return;
    }

    const readIds = getReadMessageIds();

    publishedMessages.forEach((item, index) => {

        const isRead = readIds.includes(item.id);

        const row = document.createElement("button");
        row.type = "button";
        row.className = `list-item ${isRead ? "read" : "unread"}`;

        const dot = document.createElement("span");
        dot.className = "unread-dot";

        if (isRead) {
            dot.style.visibility = "hidden";
        }

        const title = document.createElement("span");
        title.className = "item-title";
        title.textContent =
            `MESSAGE ${index + 1} | ${item.title || "제목 없음"}`;

        const status = document.createElement("span");
        status.className = "item-status";
        status.textContent = "VIEW";

        row.append(dot, title, status);

        row.addEventListener("click", () => openMessage(item));

        messageList.appendChild(row);

    });

}

async function openMessage(item) {

    await writeActivity(

        "message",

        `메시지 열람 : ${item.title}`

    );

    markMessageAsRead(item.id);
    renderMessages();

    hideElement(messageListPage);
    showElement(messageDetailPage);

    setText(
        getElement("messageDetailTitle"),
        item.title || "MESSAGE"
    );

    formatContent(
        getElement("messageDetailContent"),
        item.content || ""
    );

    const media = getElement("messageDetailMedia");

    if (!media) return;

    media.innerHTML = "";

    const mediaUrl =
        typeof item.media === "string"
            ? item.media.trim()
            : "";

    if (/^https?:\/\/./i.test(mediaUrl)) {

        let mediaElement;

        if (/\.(mp4|mov|webm|ogg)(?:$|[?#])/i.test(mediaUrl)) {

            mediaElement = document.createElement("video");
            mediaElement.controls = true;
            mediaElement.playsInline = true;

        } else {

            mediaElement = document.createElement("img");
            mediaElement.alt = "MESSAGE IMAGE";

        }

        mediaElement.src = mediaUrl;
        media.appendChild(mediaElement);

    }

}

getElement("backMessageList")?.addEventListener("click", () => {

    hideElement(messageDetailPage);
    showElement(messageListPage);

});

/* MESSAGE FIRESTORE */

if (isMainPage && participantCode) {

    db.collection("message").onSnapshot(snapshot => {

        messageData = [];

        snapshot.forEach(doc => {

            messageData.push({
                id: doc.id,
                ...doc.data()
            });

        });

        renderMessages();

    }, error => {

        console.error("MESSAGE 불러오기 실패:", error);
        showEmpty(messageList, "메시지를 불러오지 못했습니다.");

    });

}