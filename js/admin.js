/* ==========================================================
   PROFILE ANALYSIS SYSTEM
   ADMIN SCRIPT
========================================================== */

"use strict";

/* ==========================================================
   MAIN TAB
========================================================== */

const mainTabs =
document.querySelectorAll(".main-tab");

const mainContents =
document.querySelectorAll(".main-content");

mainTabs.forEach(tab=>{

    tab.addEventListener("click",()=>{

        mainTabs.forEach(item=>{

            item.classList.remove("active");

        });

        mainContents.forEach(page=>{

            page.style.display="none";

        });

        tab.classList.add("active");

        const target=document.getElementById(
            tab.dataset.tab
        );

        if(target){

            target.style.display="block";

        }

    });

});

/* ==========================================================
   PROFILE TAB
========================================================== */

const profileTabs =
document.querySelectorAll(".profile-tab");

const profileContents =
document.querySelectorAll(".profile-content");

profileTabs.forEach(tab=>{

    tab.addEventListener("click",()=>{

        profileTabs.forEach(item=>{

            item.classList.remove("active");

        });

        profileContents.forEach(page=>{

            page.style.display="none";

        });

        tab.classList.add("active");

        document.getElementById(
            tab.dataset.profile
        ).style.display="block";

    });

});

/* ==========================================================
   ACTIVITY
========================================================== */

const activityListPage =
document.getElementById("activityListPage");

const activityDetailPage =
document.getElementById("activityDetailPage");

const activityList =
document.getElementById("activityList");

const activityTimeline =
document.getElementById("activityTimeline");

const backActivity =
document.getElementById("backActivity");



/*1-2*/
/* ==========================================================
   PART 1-2
   CASE ELEMENT
========================================================== */

const caseListPage =
document.getElementById("caseListPage");

const caseEditorPage =
document.getElementById("caseEditorPage");

const addCase =
document.getElementById("addCase");

const backCase =
document.getElementById("backCase");

const saveCase =
document.getElementById("saveCase");

const publishCase =
document.getElementById("publishCase");

const unpublishCase =
document.getElementById("unpublishCase");

const deleteCase =
document.getElementById("deleteCase");

const caseTitle =
document.getElementById("caseTitle");

const caseMedia =
document.getElementById("caseMedia");

const casePreview =
document.getElementById("casePreview");

const caseContent =
document.getElementById("caseContent");

const caseStatus =
document.getElementById("caseStatus");

const caseEditorTitle =
document.getElementById("caseEditorTitle");

const caseList =
document.getElementById("caseList");

/* ==========================================================
   PART 1-3
   CLUE ELEMENT
========================================================== */

const clueListPage =
document.getElementById("clueListPage");

const clueEditorPage =
document.getElementById("clueEditorPage");

const addClue =
document.getElementById("addClue");

const backClue =
document.getElementById("backClue");

const saveClue =
document.getElementById("saveClue");

const publishClue =
document.getElementById("publishClue");

const unpublishClue =
document.getElementById("unpublishClue");

const deleteClue =
document.getElementById("deleteClue");

const clueTitle =
document.getElementById("clueTitle");

const clueMedia =
document.getElementById("clueMedia");

const cluePreview =
document.getElementById("cluePreview");

const clueContent =
document.getElementById("clueContent");

const clueStatus =
document.getElementById("clueStatus");

const clueEditorTitle =
document.getElementById("clueEditorTitle");

const clueList =
document.getElementById("clueList");

/* ==========================================================
   PART 1-4
   MESSAGE ELEMENT
========================================================== */

const messageListPage =
document.getElementById("messageListPage");

const messageEditorPage =
document.getElementById("messageEditorPage");

const addMessage =
document.getElementById("addMessage");

const backMessage =
document.getElementById("backMessage");

const saveMessage =
document.getElementById("saveMessage");

const publishMessage =
document.getElementById("publishMessage");

const unpublishMessage =
document.getElementById("unpublishMessage");

const deleteMessage =
document.getElementById("deleteMessage");

const messageTitle =
document.getElementById("messageTitle");

const messageMedia =
document.getElementById("messageMedia");

const messagePreview =
document.getElementById("messagePreview");

const messageContent =
document.getElementById("messageContent");

const messageStatus =
document.getElementById("messageStatus");

const messageEditorTitle =
document.getElementById("messageEditorTitle");

const messageList =
document.getElementById("messageList");
/* ==========================================================
   PART 1-5
   FIREBASE COLLECTION
========================================================== */

const caseCollection =
db.collection("case");

const clueCollection =
db.collection("clue");

const messageCollection =
db.collection("message");

/* ==========================================================
   PART 1-6
   EDITOR MAP
========================================================== */

const editorMap = {

    case:{

        listPage:caseListPage,
        editorPage:caseEditorPage,

        list:caseList,

        title:caseTitle,
        content:caseContent,
        media:caseMedia,
        preview:casePreview,

        editorTitle:caseEditorTitle,
        status:caseStatus

    },

    clue:{

        listPage:clueListPage,
        editorPage:clueEditorPage,

        list:clueList,

        title:clueTitle,
        content:clueContent,
        media:clueMedia,
        preview:cluePreview,

        editorTitle:clueEditorTitle,
        status:clueStatus

    },

    message:{

        listPage:messageListPage,
        editorPage:messageEditorPage,

        list:messageList,

        title:messageTitle,
        content:messageContent,
        media:messageMedia,
        preview:messagePreview,

        editorTitle:messageEditorTitle,
        status:messageStatus

    }

};

/* ==========================================================
   PART 2-1
   ACTIVITY ENGINE ver.12.11
========================================================== */

const activityCollection =
db.collection("activity");

const activityState = {

    logs : [],

    selected : null,

    filter : "all",

    unsubscribe : null

};

function openActivityList(){

    activityListPage.style.display = "block";

    activityDetailPage.style.display = "none";

    activityState.selected = null;

}

function openActivityDetail(id){

    const log =
    activityState.logs.find(

        item => item.id === id

    );

    if(!log) return;

    activityState.selected = log;

    activityListPage.style.display = "none";

    activityDetailPage.style.display = "block";

    renderActivityDetail(log);

}

function destroyActivityListener(){

    if(activityState.unsubscribe){

        activityState.unsubscribe();

        activityState.unsubscribe = null;

    }

}

function startActivityListener(){

    destroyActivityListener();

    activityState.unsubscribe =

    activityCollection

    .orderBy("timestamp","desc")

    .onSnapshot(snapshot=>{

        activityState.logs = [];

        snapshot.forEach(doc=>{

            activityState.logs.push({

                id : doc.id,

                ...doc.data()

            });

        });

        renderActivityList();

    },error=>{

        console.error(

            "[Activity]",

            error

        );

    });

}

function stopActivityListener(){

    destroyActivityListener();

}

backActivity.addEventListener(

    "click",

    openActivityList

);

/* ==========================================================
   PART 2-1
   EDITOR ENGINE
========================================================== */

function openEditor(type){

    const editor = editorMap[type];

    editor.listPage.style.display = "none";
    editor.editorPage.style.display = "block";

}

function closeEditor(type){

    const editor = editorMap[type];

    editor.editorPage.style.display = "none";
    editor.listPage.style.display = "block";

}

function resetEditor(type){

    const editor = editorMap[type];

    currentEdit[type] = null;

    editor.editorTitle.textContent =
    "NEW " + type.toUpperCase();

    editor.title.value = "";
    editor.content.value = "";
    editor.media.value = "";
    editor.preview.innerHTML = "NO MEDIA";
    editor.status.textContent = "Draft";

}

/* ==========================================================
   PART 2-2
   DATA
========================================================== */

const dataStore = {

    case:[],

    clue:[],

    message:[]

};

/* ==========================================================
   PART 2-3
   CURRENT EDIT
========================================================== */

const currentEdit = {

    case:null,

    clue:null,

    message:null

};

/* ==========================================================
   PART 2-4
   MEDIA PREVIEW
========================================================== */

function previewMedia(type){

    const editor = editorMap[type];

    const file = editor.media.files[0];

    if(!file){

        editor.preview.innerHTML = "NO MEDIA";

        return;

    }

    const url = URL.createObjectURL(file);

    if(file.type.startsWith("image/")){

        editor.preview.innerHTML = `
            <img src="${url}" alt="Preview">
        `;

    }

    else if(file.type.startsWith("video/")){

        editor.preview.innerHTML = `
            <video controls>
                <source src="${url}" type="${file.type}">
            </video>
        `;

    }

    else{

        editor.preview.innerHTML = "Unsupported File";

    }

}

/* ==========================================================
   PART 2-5
   MEDIA EVENT
========================================================== */

caseMedia.addEventListener(

    "change",

    ()=>previewMedia("case")

);

clueMedia.addEventListener(

    "change",

    ()=>previewMedia("clue")

);

messageMedia.addEventListener(

    "change",

    ()=>previewMedia("message")

);


/* ==========================================================
   PART 3-1
   SAVE ITEM
   ver.12.11

   UPDATE
   - Cloudinary Upload
   - Save Media URL
   - Save Case State
========================================================== */

async function saveItem(type){

    const editor = editorMap[type];

    const collection = db.collection(type);

    let media = "";

    if(editor.media.files.length){

        media = await uploadMedia(
            editor.media.files[0]
        );

    }

    else if(currentEdit[type]){

        media =
            dataStore[type].find(
                item => item.id === currentEdit[type]
            )?.media || "";

    }

    const data = {

        title: editor.title.value.trim(),

        content: editor.content.value.trim(),

        media: media,

        ...(type === "case" ? {
            caseState:
                document.querySelector(
                    'input[name="caseState"]:checked'
                )?.value || "Active"
        } : {}),

        reportLock:
            type === "clue"
                ? document.querySelector(
                    'input[name="reportLock"]:checked'
                ).value === "true"
                : false,

        status: currentEdit[type]
            ? dataStore[type].find(
                item => item.id === currentEdit[type]
            )?.status || "Draft"
            : "Draft",

        updatedAt:
            firebase.firestore.FieldValue.serverTimestamp()

    };

    try{

        if(currentEdit[type]){

            await collection
                .doc(currentEdit[type])
                .update(data);

        }

        else{

            const doc = await collection.add({

                ...data,

                createdAt:
                    firebase.firestore.FieldValue.serverTimestamp()

            });

            currentEdit[type] = doc.id;

        }

        editor.status.textContent = "Saved";

        resetEditor(type);

        closeEditor(type);

    }

    catch(error){

        console.error(error);

        alert("저장 실패");

    }

}


/* ==========================================================
   PART 3-2
   EDIT ITEM
   ver.12.09

   UPDATE
   - Report Limit Radio
========================================================== */

function editItem(type,id){

    const editor = editorMap[type];

    const item = dataStore[type].find(

        data => data.id === id

    );

    if(!item) return;

    currentEdit[type] = id;

    editor.title.value = item.title || "";

    editor.content.value = item.content || "";

    renderMedia(

        type,

        item.media

    );

    if(type==="clue"){

        document.querySelector(

            `input[name="reportLock"][value="${item.reportLock ?? true}"]`

        ).checked = true;

    }

    editor.status.textContent = item.status || "Draft";

    editor.listPage.style.display = "none";

    editor.editorPage.style.display = "block";

}

/* ==========================================================
   PART 3-3
   NEW ITEM
========================================================== */

function newItem(type){

    resetEditor(type);

    openEditor(type);

}

/* ==========================================================
   PART 3-4
   NEW EVENT
========================================================== */

addCase.addEventListener(

    "click",

    ()=>newItem("case")

);

addClue.addEventListener(

    "click",

    ()=>newItem("clue")

);

addMessage.addEventListener(

    "click",

    ()=>newItem("message")

);

/* ==========================================================
   PART 3-5
   BACK EVENT
========================================================== */

backCase.addEventListener(

    "click",

    ()=>closeEditor("case")

);

backClue.addEventListener(

    "click",

    ()=>closeEditor("clue")

);

backMessage.addEventListener(

    "click",

    ()=>closeEditor("message")

);

/* ==========================================================
   PART 3-6
   SAVE EVENT
========================================================== */

saveCase.addEventListener(

    "click",

    ()=>saveItem("case")

);

saveClue.addEventListener(

    "click",

    ()=>saveItem("clue")

);

saveMessage.addEventListener(

    "click",

    ()=>saveItem("message")

);

/* ==========================================================
   PART 4-1
   DELETE
========================================================== */

async function deleteItem(type){

    if(currentEdit[type]===null){

        closeEditor(type);

        return;

    }

    const result=confirm(

        `Delete this ${type}?`

    );

    if(!result) return;

    try{

        await db.collection(type)

        .doc(currentEdit[type])

        .delete();

        currentEdit[type]=null;

        closeEditor(type);

    }

    catch(error){

        console.error(error);

        alert("삭제 실패");

    }

}

deleteCase.addEventListener(

    "click",

    ()=>deleteItem("case")

);

deleteClue.addEventListener(

    "click",

    ()=>deleteItem("clue")

);

deleteMessage.addEventListener(

    "click",

    ()=>deleteItem("message")

);

/* ==========================================================
   PART 4-2
   RENDER LIST
========================================================== */

function renderList(type){

    const editor=editorMap[type];

    editor.list.innerHTML="";

    if(dataStore[type].length===0){

        editor.list.innerHTML=`

            <div class="empty-list">

                NO ${type.toUpperCase()}

            </div>

        `;

        return;

    }

    dataStore[type].forEach((item,index)=>{

        const card=document.createElement("div");

        card.className="admin-card";

        card.innerHTML=`

            <div class="admin-card-title">

                ${type.toUpperCase()} ${index + 1} | ${item.title || "NO TITLE"}

            </div>

            <div class="admin-card-content">

                ${item.content||""}

            </div>

            <div class="admin-card-footer">

                <span class="status ${(item.status||"Draft").toLowerCase()}">

                    ${item.status||"Draft"}

                </span>

            </div>

        `;

        card.addEventListener(

            "click",

            ()=>editItem(type,item.id)

        );

        editor.list.appendChild(card);

    });

}

/* ==========================================================
   PART 4-3
   FIREBASE LOAD
========================================================== */

function loadItems(type){

    db.collection(type)

    .orderBy("createdAt","asc")

    .onSnapshot(snapshot=>{

        dataStore[type]=[];

        snapshot.forEach(doc=>{

            dataStore[type].push({

                id:doc.id,

                ...doc.data()

            });

        });

        renderList(type);

        if(type === "clue") {
    renderProfileLists();}

    });

}

/* ==========================================================
   PART 4-4
   PUBLISH
========================================================== */

async function publishItem(type){

    if(currentEdit[type]===null) return;

    try{

        await db.collection(type)

        .doc(currentEdit[type])

        .update({

            status:"Published"

        });

        editorMap[type].status.textContent="Published";

    }

    catch(error){

        console.error(error);

    }

}

async function unpublishItem(type){

    if(currentEdit[type]===null) return;

    try{

        await db.collection(type)

        .doc(currentEdit[type])

        .update({

            status:"Draft"

        });

        editorMap[type].status.textContent="Draft";

    }

    catch(error){

        console.error(error);

    }

}

/* ==========================================================
   PART 4-5
   PUBLISH EVENT
========================================================== */

publishCase.addEventListener(

    "click",

    ()=>publishItem("case")

);

publishClue.addEventListener(

    "click",

    ()=>publishItem("clue")

);

publishMessage.addEventListener(

    "click",

    ()=>publishItem("message")

);

unpublishCase.addEventListener(

    "click",

    ()=>unpublishItem("case")

);

unpublishClue.addEventListener(

    "click",

    ()=>unpublishItem("clue")

);

unpublishMessage.addEventListener(

    "click",

    ()=>unpublishItem("message")

);

/* ==========================================================
   PART 4-6
   INIT
========================================================== */

function initEditor(){

    loadItems("case");

    loadItems("clue");

    loadItems("message");

}

initEditor();

/* ==========================================================
   PART 5-1
   CLOUDINARY UPLOAD
========================================================== */

const CLOUD_NAME = "ev9s4h5x";
const UPLOAD_PRESET = "admin_upload";

async function uploadMedia(file){

    const formData = new FormData();

    formData.append("file", file);

    formData.append("upload_preset", UPLOAD_PRESET);

    const response = await fetch(

        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,

        {

            method: "POST",

            body: formData

        }

    );

    const data = await response.json();

    return data.secure_url;

}


/* ==========================================================
   PART 5-2
   MEDIA URL PREVIEW
   ver.12.11

   UPDATE
   - Saved Media Remove Button
   - Firestore Media URL Clear
   - Preserve Existing Item Data
========================================================== */

function renderMedia(type, media){

    const editor = editorMap[type];

    editor.preview.innerHTML = "";

    if(!media){

        editor.preview.textContent = "NO MEDIA";
        return;

    }

    // 기존 미디어 표시
    if(/\.(mp4|mov|webm|ogg)(\?.*)?$/i.test(media)){

        editor.preview.innerHTML = `
            <video controls>
                <source src="${media}">
            </video>
        `;

    }

    else{

        editor.preview.innerHTML = `
            <img src="${media}" alt="Preview">
        `;

    }

    // CASE / CLUE 수정 중일 때만 제거 버튼 표시
    if(
        (type === "case" || type === "clue") &&
        currentEdit[type]
    ){

        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.textContent = "미디어 제거";

        removeButton.style.marginTop = "10px";
        removeButton.style.padding = "8px 14px";
        removeButton.style.cursor = "pointer";

        removeButton.addEventListener("click", async ()=>{

            const confirmed = confirm(
                "등록된 미디어를 제거할까요?\n\n제목과 내용은 유지됩니다."
            );

            if(!confirmed) return;

            try{

                await db.collection(type)
                    .doc(currentEdit[type])
                    .update({

                        media: "",

                        updatedAt:
                            firebase.firestore.FieldValue.serverTimestamp()

                    });

                // 로컬 데이터 갱신
                const item = dataStore[type].find(
                    data => data.id === currentEdit[type]
                );

                if(item){
                    item.media = "";
                }

                // 새 파일 선택 상태도 초기화
                editor.media.value = "";

                // 미리보기 갱신
                renderMedia(type, "");

                alert("미디어가 제거되었습니다.");

            }

            catch(error){

                console.error("MEDIA REMOVE ERROR:", error);

                alert("미디어 제거에 실패했습니다.");

            }

        });

        editor.preview.appendChild(removeButton);

    }

}


/* ==========================================================
   PART 6-1
   CLUE FLOW
   ver.12.09

   NEW
   - Clue Flow State
   - Current Clue
   - Report Lock
========================================================== */

const clueFlow={

    currentId:null,

    currentOrder:0,

    reportLock:true,

    publishQueue:[]

};

function setCurrentClue(id){

    clueFlow.currentId=id;

}

function getCurrentClue(){

    return clueFlow.currentId;

}

function setCurrentOrder(order){

    clueFlow.currentOrder=order;

}

function getCurrentOrder(){

    return clueFlow.currentOrder;

}

function setReportLock(value){

    clueFlow.reportLock=value;

}

function getReportLock(){

    return clueFlow.reportLock;

}

function resetClueFlow(){

    clueFlow.currentId=null;

    clueFlow.currentOrder=0;

    clueFlow.reportLock=true;

    clueFlow.publishQueue=[];

}

/* ==========================================================
   PART 6-2
   PUBLISH FLOW
   ver.12.09

   NEW
   - Update Current Clue
   - Publish Order
========================================================== */

function publishCurrentClue(clue){

    if(!clue) return;

    setCurrentClue(clue.id);

    setCurrentOrder(

        getCurrentOrder()+1

    );

}

/* ==========================================================
   PART 6-2
   PUBLISH FLOW
   ver.12.09

   NEW
   - Current Clue
   - Publish Order
   - Report Limit
========================================================== */

function publishCurrentClue(clue){

    if(!clue) return;

    setCurrentClue(clue.id);

    setCurrentOrder(

        getCurrentOrder()+1

    );

    // 제한 있음 / 제한 없음
    setReportLock(

        clue.reportLock ?? true

    );

}

/* ==========================================================
   PART 6-3
   AUTO GROUP
   ver.12.10

   NEW
   - Auto Report Group
   - Current Clue Mapping
========================================================== */

function createReportGroup(report){

    const current = getCurrentClue();

    return{

        ...report,

        clueId: current,

        clueOrder: getCurrentOrder()

    };

}


/* ==========================================================
   PART 6-4
   PROFILE SYSTEM
   ver.12.10

   NEW
   - Auto Profile Lists
   - List / Detail Navigation
   - Participant Report History
   - Official Report Editor
   - ALL Report Editor
   - Select / Publish / Unpublish
========================================================== */

const profileState = {
    currentClueId: null,
    selectedClues: new Set()
};

const profileElements = {
    participantListPage: document.getElementById("participantListPage"),
    participantEditorPage: document.getElementById("participantEditorPage"),
    participantList: document.getElementById("participantList"),
    participantDetail: document.getElementById("participantDetail"),
    participantTitle: document.getElementById("participantEditorTitle"),
    backParticipant: document.getElementById("backParticipant"),

    officialListPage: document.getElementById("officialListPage"),
    officialEditorPage: document.getElementById("officialEditorPage"),
    officialList: document.getElementById("officialList"),
    officialTitle: document.getElementById("officialEditorTitle"),
    officialContent: document.getElementById("officialContent"),
    officialHistory: document.getElementById("officialHistory"),
    officialStatus: document.getElementById("officialStatus"),
    backOfficial: document.getElementById("backOfficial"),
    saveOfficial: document.getElementById("saveOfficial"),
    publishOfficial: document.getElementById("publishOfficial"),
    unpublishOfficial: document.getElementById("unpublishOfficial"),

    allListPage: document.getElementById("allListPage"),
    allEditorPage: document.getElementById("allEditorPage"),
    allList: document.getElementById("allList"),
    allTitle: document.getElementById("allEditorTitle"),
    allParticipantContent: document.getElementById("allParticipantContent"),
    allOfficialContent: document.getElementById("allOfficialContent"),
    allStatus: document.getElementById("allStatus"),
    backAll: document.getElementById("backAll"),
    saveAll: document.getElementById("saveAllClue"),

    selectAll: document.getElementById("selectAll"),
    publishAll: document.getElementById("publishAll"),
    unpublishAll: document.getElementById("unpublishAll")
};


/* ----------------------------------------------------------
   6-4-1
   COMMON
---------------------------------------------------------- */

function profileGroupRef(clueId) {
    return db.collection("profileGroups").doc(clueId);
}

function profileReportRef(clueId) {
    return profileGroupRef(clueId).collection("reports");
}

function getProfileClue(clueId) {
    return dataStore.clue.find(item => item.id === clueId);
}

function showProfilePage(type, page) {

    const pages = {
        participant: [
            profileElements.participantListPage,
            profileElements.participantEditorPage
        ],
        official: [
            profileElements.officialListPage,
            profileElements.officialEditorPage
        ],
        all: [
            profileElements.allListPage,
            profileElements.allEditorPage
        ]
    };

    const targets = pages[type];
    if (!targets) return;

    targets.forEach((element, index) => {
        if (element) {
            element.style.display =
                index === page ? "block" : "none";
        }
    });
}

function createProfileButton(title, clueId, callback) {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "profile-group";
    button.dataset.id = clueId;
    button.textContent = title || "NO TITLE";

    button.addEventListener("click", callback);

    return button;
}

function getProfileReports(clueId) {

    console.log("[PROFILE] clueId =", clueId);

    return profileReportRef(clueId).get()
        .then(snapshot => {

            console.log("[PROFILE] report count =", snapshot.size);

            const reports = [];

            snapshot.forEach(doc => {

                console.log("[PROFILE]", doc.id, doc.data());

                reports.push({
                    id: doc.id,
                    ...doc.data()
                });

            });

            return reports;
        });
}

function getReportLabel(report) {

    const nickname = report.nickname || "UNKNOWN";
    const code = report.participantCode || report.id;

    return `${nickname}(${code})`;
}

function makeReportBlock(reports, field = "originalContent") {

    return reports
        .map(report => {

            const content = report[field] || "";

            return `${getReportLabel(report)}:\n${content}`;

        })
        .join("\n\n");
}

function showEmptyMessage(element, message) {

    if (!element) return;

    element.textContent = message;
    element.classList.add("empty-list");
}

/* ----------------------------------------------------------
   6-4-2
   AUTO PROFILE LIST
---------------------------------------------------------- */

function renderProfileLists() {

    const types = [
        "participant",
        "official",
        "all"
    ];

    types.forEach(type => {

        const list = profileElements[
            type === "participant"
                ? "participantList"
                : type === "official"
                    ? "officialList"
                    : "allList"
        ];

        if (!list) return;

        list.innerHTML = "";

        if (!dataStore.clue.length) {

            showEmptyMessage(list, "NO CLUE GROUP");
            return;

        }

        dataStore.clue.forEach((clue, index) => {

            const button = createProfileButton(
                `CLUE ${index + 1} | ${clue.title}`,
                clue.id,
                () => {

                    if (type === "participant") {
                        openParticipantDetail(clue.id);
                    }

                    if (type === "official") {
                        openOfficialDetail(clue.id);
                    }

                    if (type === "all") {
                        openAllDetail(clue.id);
                    }

                }
            );

            if (type === "all") {

                const row = document.createElement("div");
                row.className = "profile-all-row";

                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.className = "profile-select";
                checkbox.value = clue.id;
                checkbox.checked =
                    profileState.selectedClues.has(clue.id);

                checkbox.addEventListener("click", event => {
                    event.stopPropagation();
                });

                checkbox.addEventListener("change", () => {

                    if (checkbox.checked) {
                        profileState.selectedClues.add(clue.id);
                    } else {
                        profileState.selectedClues.delete(clue.id);
                    }

                });

                row.appendChild(checkbox);
                row.appendChild(button);
                list.appendChild(row);

            } else {

                list.appendChild(button);

            }

        });

    });

}

/* ----------------------------------------------------------
   6-4-3
   PARTICIPANT DETAIL
---------------------------------------------------------- */

async function openParticipantDetail(clueId) {

    const clue = getProfileClue(clueId);
    if (!clue) return;

    profileState.currentClueId = clueId;

    profileElements.participantTitle.textContent =
        clue.title || "PARTICIPANT REPORT";

    profileElements.participantDetail.innerHTML = "";

    showProfilePage("participant", 1);

    try {

        const reports = await getProfileReports(clueId);

        if (!reports.length) {

            showEmptyMessage(
                profileElements.participantDetail,
                "아직 제출된 참가자 보고서가 없습니다."
            );

            return;
        }

        reports.forEach(report => {

            const section = document.createElement("section");
            section.className = "profile-report-entry";

            const title = document.createElement("h3");
            title.textContent = getReportLabel(report);

            section.appendChild(title);

            const originalTitle = document.createElement("h4");
            originalTitle.textContent = "원본";

            const original = document.createElement("p");
            original.textContent =
                report.originalContent || "내용 없음";

            section.appendChild(originalTitle);
            section.appendChild(original);

            (report.revisions || []).forEach(revision => {

                const date = document.createElement("h4");

                date.textContent = revision.editedAt
                    ? new Date(revision.editedAt)
                        .toLocaleString("sv-SE")
                        .replace("T", " ")
                    : "수정 기록";

                const content = document.createElement("p");
                content.textContent = revision.content || "";

                section.appendChild(date);
                section.appendChild(content);

            });

            profileElements.participantDetail.appendChild(section);

        });

    } catch (error) {

        console.error("PARTICIPANT LOAD ERROR:", error);
        alert("참가자 보고서를 불러오지 못했습니다.");

    }

}


/* ----------------------------------------------------------
   6-4-4
   OFFICIAL DETAIL
---------------------------------------------------------- */

async function openOfficialDetail(clueId) {

    const clue = getProfileClue(clueId);
    if (!clue) return;

    profileState.currentClueId = clueId;

    profileElements.officialTitle.textContent =
        clue.title || "OFFICIAL REPORT";

    profileElements.officialContent.value = "";
    profileElements.officialHistory.innerHTML = "";
    profileElements.officialStatus.textContent = "Draft";

    showProfilePage("official", 1);

    try {

        const [groupDoc, reports] = await Promise.all([
            profileGroupRef(clueId).get(),
            getProfileReports(clueId)
        ]);

        const group = groupDoc.exists ? groupDoc.data() : {};

        const originalContent =
            group.officialOriginalContent ||
            makeReportBlock(reports, "originalContent");

        profileElements.officialContent.value =
            group.officialContent !== undefined
                ? group.officialContent
                : originalContent;

        profileElements.officialStatus.textContent =
            group.officialPublished ? "Published" : "Draft";

        const historyTitle = document.createElement("h4");
        historyTitle.textContent = "원본";

        const historyOriginal = document.createElement("p");
        historyOriginal.textContent =
            group.officialOriginalContent || originalContent || "내용 없음";

        profileElements.officialHistory.appendChild(historyTitle);
        profileElements.officialHistory.appendChild(historyOriginal);

        (group.officialHistory || []).forEach(item => {

            const date = document.createElement("h4");
            date.textContent = item.editedAt || "수정 기록";

            const content = document.createElement("p");
            content.textContent = item.content || "";

            profileElements.officialHistory.appendChild(date);
            profileElements.officialHistory.appendChild(content);

        });

    } catch (error) {

        console.error("OFFICIAL LOAD ERROR:", error);
        alert("공식 보고서를 불러오지 못했습니다.");

    }

}


/* ----------------------------------------------------------
   6-4-5
   OFFICIAL SAVE / PUBLISH
---------------------------------------------------------- */

async function saveOfficialReport() {

    const clueId = profileState.currentClueId;
    if (!clueId) return;

    try {

        const ref = profileGroupRef(clueId);
        const snapshot = await ref.get();
        const oldData = snapshot.exists ? snapshot.data() : {};

        const reports = await getProfileReports(clueId);

        const originalContent =
            oldData.officialOriginalContent ||
            makeReportBlock(reports, "originalContent");

        const newContent =
            profileElements.officialContent.value;

        const history = oldData.officialHistory || [];

        if (
            oldData.officialContent !== undefined &&
            oldData.officialContent !== newContent
        ) {

            history.push({
                content: newContent,
                editedAt: new Date().toISOString()
            });

        }

        await ref.set({

            clueId,
            clueTitle: getProfileClue(clueId)?.title || "",
            officialOriginalContent: originalContent,
            officialContent: newContent,
            officialHistory: history,
            updatedAt:
                firebase.firestore.FieldValue.serverTimestamp()

        }, { merge: true });

        alert("OFFICIAL 보고서가 저장되었습니다.");

        await openOfficialDetail(clueId);

    } catch (error) {

        console.error("OFFICIAL SAVE ERROR:", error);
        alert("OFFICIAL 저장에 실패했습니다.");

    }

}

async function setOfficialPublish(value) {

    const clueId = profileState.currentClueId;
    if (!clueId) return;

    try {

        await profileGroupRef(clueId).set({

            officialPublished: value,
            updatedAt:
                firebase.firestore.FieldValue.serverTimestamp()

        }, { merge: true });

        profileElements.officialStatus.textContent =
            value ? "Published" : "Draft";

        alert(value
            ? "OFFICIAL 보고서가 공개되었습니다."
            : "OFFICIAL 보고서 공개가 취소되었습니다."
        );

    } catch (error) {

        console.error("OFFICIAL PUBLISH ERROR:", error);
        alert("공개 상태 변경에 실패했습니다.");

    }

}


/* ----------------------------------------------------------
   6-4-6
   ALL DETAIL
---------------------------------------------------------- */

async function openAllDetail(clueId) {

    const clue = getProfileClue(clueId);
    if (!clue) return;

    profileState.currentClueId = clueId;

    profileElements.allTitle.textContent =
        clue.title || "ALL REPORT";

    profileElements.allParticipantContent.value = "";
    profileElements.allOfficialContent.value = "";
    profileElements.allStatus.textContent = "Draft";

    showProfilePage("all", 1);

    try {

        const [groupDoc, reports] = await Promise.all([
            profileGroupRef(clueId).get(),
            getProfileReports(clueId)
        ]);

        const group = groupDoc.exists ? groupDoc.data() : {};

        const combined = reports
            .map(report => {

                const content =
                    report.draftContent !== undefined
                        ? report.draftContent
                        : report.originalContent || "";

                return `${getReportLabel(report)}:\n${content}`;

            })
            .join("\n\n");

        profileElements.allParticipantContent.value = combined;

        profileElements.allOfficialContent.value =
            group.officialContent !== undefined
                ? group.officialContent
                : makeReportBlock(reports, "originalContent");

        profileElements.allStatus.textContent =
            group.officialPublished ? "Published" : "Draft";

    } catch (error) {

        console.error("ALL LOAD ERROR:", error);
        alert("ALL 보고서를 불러오지 못했습니다.");

    }

}


/* ==========================================================
   PART 6-4-7
   ALL SAVE
   ver.12.10

   NEW / FIX
   - Login Code Based Identification
   - Optional Participant Name
   - Combined Report Parsing
   - Individual Draft Save
   - Official Report Save
========================================================== */


// 실제 참가자 로그인 코드
const allowedParticipantCodes = [
    "PrF24a1",
    "PrF38k7",
    "PrF45r8",
    "PrF67k0"
];


// ----------------------------------------------------------
// COMBINED REPORT PARSER
// 이름은 선택 사항 / 로그인 코드는 필수
// ----------------------------------------------------------

function parseCombinedReports(text) {

    const escapedCodes = allowedParticipantCodes.map(code =>
        code.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    );

    const headerPattern = new RegExp(
        "^[ \\t]*(?:([^()\\r\\n]*?)[ \\t]*)?\\(?(" +
        escapedCodes.join("|") +
        ")\\)?[ \\t]*:?[ \\t]*(.*)$",
        "gm"
    );

    const matches = [...text.matchAll(headerPattern)];

    return matches.map((match, index) => {

        const start = match.index + match[0].length;

        const end = index + 1 < matches.length
            ? matches[index + 1].index
            : text.length;

        const remaining = text
            .slice(start, end)
            .replace(/^\r?\n/, "");

        const content = [
            match[3],
            remaining
        ]
            .filter(part => part && part.trim())
            .join("\n")
            .trim();

        return {
            nickname: match[1]?.trim() || "참가자",
            code: match[2].trim(),
            content
        };

    });

}


// ----------------------------------------------------------
// SAVE ALL REPORTS
// ----------------------------------------------------------

async function saveAllReports() {

    const clueId = profileState.currentClueId;

    if (!clueId) return;


    // 통합 참가자 보고서 파싱
    const inputContent =
        profileElements.allParticipantContent.value;

    const parsed = parseCombinedReports(inputContent);


    // 형식 확인
    if (!parsed.length) {

        alert(
            "참가자 보고서 형식을 확인해 주세요.\n\n" +
            "로그인 코드를 보고서 구분선으로 입력해야 합니다.\n\n" +
            "예시:\n" +
            "PrF24a1\n" +
            "보고서 내용"
        );

        return;

    }


    // 중복 코드 확인
    const codes = parsed.map(item => item.code);

    const duplicateCodes = codes.filter(
        (code, index) => codes.indexOf(code) !== index
    );

    if (duplicateCodes.length) {

        alert(
            "같은 참가자 코드가 중복되었습니다.\n\n" +
            [...new Set(duplicateCodes)].join("\n")
        );

        return;

    }


    try {

        const batch = db.batch();

        const reports = await getProfileReports(clueId);

        const reportMap = new Map(
            reports.map(report => [report.id, report])
        );


        // --------------------------------------------------
        // 1. 참가자별 보고서 저장
        // --------------------------------------------------

        parsed.forEach(item => {

            const ref =
                profileReportRef(clueId).doc(item.code);

            const previous = reportMap.get(item.code);

            const revisions = [
                ...(previous?.revisions || [])
            ];

            const previousContent =
                previous?.draftContent !== undefined
                    ? previous.draftContent
                    : previous?.originalContent || "";


            // 수정된 내용 기록
            if (previousContent !== item.content) {

                revisions.push({

                    content: item.content,

                    editedAt: new Date().toISOString()

                });

            }


            // 로그인 코드 기준 저장
            batch.set(ref, {

                participantCode: item.code,

                nickname: item.nickname,

                draftContent: item.content,

                revisions,

                updatedAt:
                    firebase.firestore.FieldValue.serverTimestamp()

            }, { merge: true });

        });


        // --------------------------------------------------
        // 2. OFFICIAL 보고서 저장
        // --------------------------------------------------

        const groupRef = profileGroupRef(clueId);

        const groupDoc = await groupRef.get();

        const oldGroup = groupDoc.exists
            ? groupDoc.data()
            : {};


        const officialContent =
            profileElements.allOfficialContent.value;


        const officialHistory = [
            ...(oldGroup.officialHistory || [])
        ];


        // 이전 공식 보고서 내용 기록
        if (
            oldGroup.officialContent !== undefined &&
            oldGroup.officialContent !== officialContent
        ) {

            officialHistory.push({

                content: oldGroup.officialContent,

                editedAt: new Date().toISOString()

            });

        }


        batch.set(groupRef, {

            clueId,

            clueTitle:
                getProfileClue(clueId)?.title || "",

            allContent: inputContent,

            officialOriginalContent:
                oldGroup.officialOriginalContent ||
                makeReportBlock(reports, "originalContent"),

            officialContent,

            officialHistory,

            updatedAt:
                firebase.firestore.FieldValue.serverTimestamp()

        }, { merge: true });


        // --------------------------------------------------
        // 3. 최종 저장
        // --------------------------------------------------

        await batch.commit();


        alert("ALL 보고서가 저장되었습니다.");


        // 저장 후 최신 내용 다시 불러오기
        await openAllDetail(clueId);


    } catch (error) {

        console.error("ALL SAVE ERROR:", error);

        alert(
            "ALL 저장에 실패했습니다.\n" +
            "개발자 콘솔에서 오류를 확인해 주세요."
        );

    }

}


/* ----------------------------------------------------------
   END PART 6-4-7
---------------------------------------------------------- */



/* ----------------------------------------------------------
   6-4-8
   ALL SELECT / PUBLISH / UNPUBLISH
---------------------------------------------------------- */

function selectAll() {

    const checkboxes = document.querySelectorAll(
        "#allList .profile-select"
    );

    const allSelected =
        checkboxes.length > 0 &&
        [...checkboxes].every(item => item.checked);

    checkboxes.forEach(checkbox => {

        checkbox.checked = !allSelected;

        if (checkbox.checked) {
            profileState.selectedClues.add(checkbox.value);
        } else {
            profileState.selectedClues.delete(checkbox.value);
        }

    });

}

async function setSelectedProfilePublish(value) {

    const clueIds = [...profileState.selectedClues];

    if (!clueIds.length) {

        alert("단서 그룹을 선택해 주세요.");
        return;

    }

    try {

        for (const clueId of clueIds) {

            const reports = await getProfileReports(clueId);
            const batch = db.batch();

            reports.forEach(report => {

                const content =
                    report.draftContent !== undefined
                        ? report.draftContent
                        : report.originalContent || "";

                batch.set(
                    profileReportRef(clueId).doc(report.id),
                    {
                        publishedContent: content,
                        published: value,
                        publishedAt:
                            firebase.firestore.FieldValue.serverTimestamp()
                    },
                    { merge: true }
                );

            });

            batch.set(
                profileGroupRef(clueId),
                {
                    officialPublished: value,
                    updatedAt:
                        firebase.firestore.FieldValue.serverTimestamp()
                },
                { merge: true }
            );

            await batch.commit();

        }

        alert(value
            ? "선택한 보고서가 공개되었습니다."
            : "선택한 보고서의 공개가 취소되었습니다."
        );

        profileState.selectedClues.clear();
        renderProfileLists();

    } catch (error) {

        console.error("ALL PUBLISH ERROR:", error);
        alert("공개 상태 변경에 실패했습니다.");

    }

}


/* ----------------------------------------------------------
   6-4-9
   BUTTON EVENTS
---------------------------------------------------------- */

if (profileElements.backParticipant) {
    profileElements.backParticipant.addEventListener("click", () => {
        showProfilePage("participant", 0);
    });
}

if (profileElements.backOfficial) {
    profileElements.backOfficial.addEventListener("click", () => {
        showProfilePage("official", 0);
    });
}

if (profileElements.backAll) {
    profileElements.backAll.addEventListener("click", () => {
        showProfilePage("all", 0);
    });
}

if (profileElements.saveOfficial) {
    profileElements.saveOfficial.addEventListener(
        "click",
        saveOfficialReport
    );
}

if (profileElements.publishOfficial) {
    profileElements.publishOfficial.addEventListener(
        "click",
        () => setOfficialPublish(true)
    );
}

if (profileElements.unpublishOfficial) {
    profileElements.unpublishOfficial.addEventListener(
        "click",
        () => setOfficialPublish(false)
    );
}

if (profileElements.saveAll) {
    profileElements.saveAll.addEventListener(
        "click",
        saveAllReports
    );
}

if (profileElements.selectAll) {
    profileElements.selectAll.addEventListener(
        "click",
        selectAll
    );
}

if (profileElements.publishAll) {
    profileElements.publishAll.addEventListener(
        "click",
        () => setSelectedProfilePublish(true)
    );
}

if (profileElements.unpublishAll) {
    profileElements.unpublishAll.addEventListener(
        "click",
        () => setSelectedProfilePublish(false)
    );
}


/* ----------------------------------------------------------
   END PART 6-4
---------------------------------------------------------- */


/* ==========================================================
   PART 6-5a
   PROFILE PAGE ENGINE
   ver.12.10
========================================================== */
const profilePageState = {

    participant : "list",

    official : "list",

    all : "list"

};

function showProfileList(type){

    profilePageState[type] = "list";

    document.querySelector(

        `#${type}ListPage`

    ).style.display = "block";

    document.querySelector(

        `#${type}EditorPage`

    ).style.display = "none";

}

function showProfileEditor(type){

    profilePageState[type] = "editor";

    document.querySelector(

        `#${type}ListPage`

    ).style.display = "none";

    document.querySelector(

        `#${type}EditorPage`

    ).style.display = "block";

}

/* ==========================================================
   PART 7-3
   ACTIVITY RENDER
   ver.12.11
========================================================== */

function renderActivityList(){

    activityList.innerHTML = "";

    if(!activityState.logs.length){

        activityList.innerHTML = `

            <div class="empty-message">

                활동 기록이 없습니다.

            </div>

        `;

        return;

    }

    activityState.logs.forEach(log=>{

        const item =
        document.createElement("div");

        item.className = "activity-item";

        item.innerHTML = `

            <div class="activity-header">

                <span class="activity-type ${log.type}">

                    ${getActivityTypeLabel(log.type)}

                </span>

                <span class="activity-time">

                    ${formatActivityTime(log.timestamp)}

                </span>

            </div>

            <div class="activity-user">

                ${log.nickname ?? "Unknown"}
                (${log.code ?? "-"})

            </div>

            <div class="activity-message">

                ${log.message ?? ""}

            </div>

        `;

        item.addEventListener(

            "click",

            ()=>{

                openActivityDetail(log.id);

            }

        );

        activityList.appendChild(item);

    });

}

/* ==========================================================
   PART 7-4
   ACTIVITY DETAIL ENGINE
   ver.12.11
========================================================== */

function renderActivityDetail(log){

    activityTimeline.innerHTML = `

        <div class="activity-detail">

            <div class="activity-detail-type">

                ${getActivityTypeLabel(log.type)}

            </div>

            <div class="activity-detail-user">

                ${log.nickname ?? "-"}
                (${log.code ?? "-"})

            </div>

            <div class="activity-detail-message">

                ${log.message ?? "-"}

            </div>

            <div class="activity-detail-time">

                ${formatActivityTime(log.timestamp)}

            </div>

        </div>

    `;

}

backActivity.addEventListener(

    "click",

    ()=>{

        activityDetailPage.style.display = "none";

        activityListPage.style.display = "block";

        activityState.selected = null;

    }

);

/* ==========================================================
   PART 7-5
   ACTIVITY UTIL
   ver.12.11
========================================================== */

function formatActivityTime(timestamp){

    if(!timestamp){

        return "-";

    }

    let date;

    if(timestamp.toDate){

        date = timestamp.toDate();

    }else{

        date = new Date(timestamp);

    }

    return date.toLocaleString(
        "ko-KR",
        {

            year:"numeric",

            month:"2-digit",

            day:"2-digit",

            hour:"2-digit",

            minute:"2-digit"

        }

    );

}

function getActivityTypeLabel(type){

    const label = {

        login : "LOGIN",

        clue : "CLUE",

        case : "CASE",

        message : "MESSAGE",

        official : "OFFICIAL",

        view : "VIEW"

    };

    return label[type] || "UNKNOWN";

}

function clearActivity(){

    activityState.logs = [];

    activityState.selected = null;

    activityList.innerHTML = "";

    activityTimeline.innerHTML = "";

}

/* ==========================================================
   PART 7-6
   ACTIVITY INIT
========================================================== */

startActivityListener();

/* ==========================================================
   PART 7-7
   TEST RESET
========================================================== */

document
.getElementById("resetTestData")
?.addEventListener(

    "click",

    async () => {

        const ok = confirm(

            "테스트 데이터를 모두 초기화하시겠습니까?\n\n" +

            "• 참가자\n" +

            "• Activity\n" +

            "• Profile Reports\n\n" +

            "※ 되돌릴 수 없습니다."

        );

        if (!ok) return;

        try {

            /* -------------------------
               PARTICIPANTS
            ------------------------- */

            const participantSnapshot =
            await db.collection("participants").get();

            if (!participantSnapshot.empty) {

                const batch =
                db.batch();

                participantSnapshot.forEach(doc => {

                    batch.delete(doc.ref);

                });

                await batch.commit();

            }

            /* -------------------------
               ACTIVITY
            ------------------------- */

            const activitySnapshot =
            await db.collection("activity").get();

            if (!activitySnapshot.empty) {

                const batch =
                db.batch();

                activitySnapshot.forEach(doc => {

                    batch.delete(doc.ref);

                });

                await batch.commit();

            }

            /* -------------------------
               PROFILE GROUPS
            ------------------------- */

            const groupSnapshot =
            await db.collection("").get();

            console.log(
                "PROFILE GROUP COUNT :",
                groupSnapshot.size
            );

            for (const group of groupSnapshot.docs) {

                console.log(
                    "DELETE GROUP :",
                    group.id
                );

                /* -------------------------
                   REPORTS
                ------------------------- */

                const reportSnapshot =
                await group.ref
                .collection("reports")
                .get();

                console.log(
                    "REPORT COUNT :",
                    reportSnapshot.size
                );

                if (!reportSnapshot.empty) {

                    const batch =
                    db.batch();

                    reportSnapshot.forEach(report => {

                        console.log(
                            "DELETE REPORT :",
                            report.id
                        );

                        batch.delete(report.ref);

                    });

                    await batch.commit();

                }

                /* -------------------------
                   GROUP DATA RESET
                ------------------------- */

                await group.ref.set({

                    allContent: "",

                    officialContent: "",

                    officialOriginalContent: "",

                    officialHistory: [],

                    officialPublished: false

                }, { merge: true });

            }

            alert(
                "테스트 데이터 초기화 완료"
            );

            location.reload();

        } catch (error) {

            console.error(
                "RESET ERROR :",
                error
            );

            alert(
                "초기화 실패\n\n" +
                error.message
            );

        }

    }

);

/* ==========================================================
   END OF PART 7-7
========================================================== */