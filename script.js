const scenes = {
  start: {
    id: "#0",
    tag: "#0 WORKSHOP",
    title: "정비소",
    image: "assets/images/scene0_workshop.png",
    signal: "ORANGE SOCKET // UNSTABLE",
    text: [
      "오프라인 정비소의 공기는 기름 냄새와 수증기로 가득하다.",
      "이안의 불법 구식 소켓에서 주황색 잡음이 짧게 튄다.",
      "베가는 아무렇지 않은 듯 공구를 정리하며 말한다.",
      "“문 잠그고 들어가.”"
    ],
    choices: [
      { label: "소켓 잡음을 확인한다", next: "jinCall", effects: { danger: 5 }, effectLabel: "DANGER +5" },
      { label: "그냥 넘긴다", next: "jinCall", effects: { freedom: 1 }, effectLabel: "FREEDOM +1" }
    ]
  },

  jinCall: {
    id: "#1",
    tag: "#1 CORE UPLINK",
    title: "진의 연락",
    image: "assets/images/scene1_jin_call.png",
    signal: "INCOMING // JIN",
    text: [
      "불법 소켓에 주황색 스파크가 튄다.",
      "끊어진 줄 알았던 통신망 너머로 진의 목소리가 들어온다.",
      "“형이 살아있다.”",
      "목적: 진의 등장, 코어에 대한 유혹 시작"
    ],
    choices: [
      { label: "연락 받기", next: "mechanicConflict", effects: { core: 1, danger: 5 }, effectLabel: "CORE +1 / DANGER +5" },
      { label: "연락 끊기", next: "mechanicConflict", effects: { freedom: 1 }, effectLabel: "FREEDOM +1" }
    ]
  },

  mechanicConflict: {
    id: "#2",
    tag: "#2 MECHANIC",
    title: "메카닉과의 충돌",
    image: "assets/images/scene2_mechanic_conflict.png",
    signal: "VEGA // LOCAL SIGNAL",
    text: [
      "베가는 공구를 내려놓지도 않은 채 이안을 노려본다.",
      "“코어의 개가 된 녀석 이야기라면 당장 나가라.”",
      "목적: 베가와 진의 가치관 충돌 제시"
    ],
    choices: [
      { label: "반박한다", next: "broker", effects: { core: 1 }, effectLabel: "CORE +1" },
      { label: "무시하고 나간다", next: "broker", effects: { freedom: 1 }, effectLabel: "FREEDOM +1" }
    ]
  },

  broker: {
    id: "#3",
    tag: "#3 BLACK TRANSIT",
    title: "브로커",
    image: "assets/images/scene3_broker.png",
    signal: "ROUTE SELECT // ILLEGAL",
    text: [
      "암시장 깊은 곳, 브로커는 두 개의 침입 루트를 제시한다.",
      "낡은 파이프라인, 혹은 검문이 느슨한 화물트럭.",
      "목적: 코어 진입 준비"
    ],
    choices: [
      { label: "파이프라인으로 간다", next: "grayzone", effects: { danger: -5, freedom: 1 }, effectLabel: "DANGER -5 / 체력 부담" },
      { label: "화물트럭에 숨는다", next: "grayzone", effects: { danger: 15, core: 1 }, effectLabel: "DANGER +15 / CORE +1" }
    ]
  },

  grayzone: {
    id: "#4",
    tag: "#4 GRAY ZONE",
    title: "밀항",
    image: "assets/images/scene4_grayzone.png",
    signal: "SURVEILLANCE // ACTIVE",
    text: [
      "붉은 스캐너 레이저가 안개를 가른다.",
      "숨을 죽인 채 경보 게이지가 오르내리는 것을 지켜본다.",
      "목적: 코어 첫인상과 압박감"
    ],
    choices: [
      { label: "레이저 사이를 통과한다", next: "jinMeeting", effects: { danger: 10 }, effectLabel: "DANGER +10" },
      { label: "환풍구로 우회한다", next: "jinMeeting", effects: { freedom: 1 }, effectLabel: "FREEDOM +1" }
    ]
  },

  jinMeeting: {
    id: "#5",
    tag: "#5 CORE ADMIN",
    title: "진과의 만남",
    image: "assets/images/scene5_jin_meeting.png",
    signal: "CORE OFFICER // JIN",
    text: [
      "깨끗한 거리, 밝은 조명, 차가운 물.",
      "진은 조용히 묻는다.",
      "“어때? 여기선 굶지 않아.”",
      "목적: 플레이어 흔들기"
    ],
    choices: [
      { label: "코어의 안정에 흔들린다", next: "greenSocket", effects: { core: 2 }, effectLabel: "CORE +2" },
      { label: "이상함을 느낀다", next: "greenSocket", effects: { freedom: 1 }, effectLabel: "FREEDOM +1" }
    ]
  },

  greenSocket: {
    id: "#6",
    tag: "#6 GREEN SOCKET",
    title: "초록 칩",
    image: "assets/images/scene6_green_socket.png",
    signal: "GREEN CHIP // CORE ACCESS",
    text: [
      "진은 손바닥 위에 작은 초록 칩을 올려놓는다.",
      "“이걸 이식하면 네 신호는 안정돼. 검문도, 추적도 피할 수 있어.”",
      "하지만 초록빛은 안전만이 아니라 등록과 통제를 함께 의미한다.",
      "목적: 코어 시민이 되는 선택지의 실체 제시"
    ],
    choices: [
      { label: "초록 칩을 받아든다", next: "undergroundTrace", effects: { core: 2 }, effectLabel: "CORE +2" },
      { label: "아직 받을 수 없다고 말한다", next: "undergroundTrace", effects: { freedom: 1, danger: 5 }, effectLabel: "FREEDOM +1 / DANGER +5" }
    ]
  },

  undergroundTrace: {
    id: "#7",
    tag: "#7 RESTRICTED AREA",
    title: "지하의 흔적",
    image: "assets/images/scene7_forbidden_access.png",
    signal: "ACCESS DENIED // LOG TRACE",
    text: [
      "진이 자리를 비운 사이, 잠긴 터미널이 깜빡인다.",
      "실종자 기록, 압수품 목록, 격리 대상 명단이 화면을 채운다.",
      "목적: 코어의 어두운 진실 노출"
    ],
    choices: [
      { label: "터미널을 해킹한다", next: "vegaPatch", effects: { freedom: 2, danger: 15 }, effectLabel: "FREEDOM +2 / DANGER +15" },
      { label: "기록을 덮고 지나간다", next: "vegaPatch", effects: { core: 1 }, effectLabel: "CORE +1" }
    ]
  },

  vegaPatch: {
    id: "#8",
    tag: "#8 VEGA PATCH",
    title: "베가의 패치코드",
    image: "assets/images/scene8_vega_call.png",
    signal: "VEGA // GHOST ID",
    text: [
      "소켓이 과부하되려는 순간, 낡은 패치코드가 끼어든다.",
      "화면 너머의 얼굴은 정비소의 메카닉, 베가였다.",
      "“난 네 선택을 막지 않는다. 하지만 넌 늑대다.”",
      "목적: 베가의 정체와 진심 공개"
    ],
    choices: [
      { label: "패치코드를 받아들인다", next: "raid", effects: { freedom: 1, danger: -10 }, effectLabel: "FREEDOM +1 / DANGER -10" },
      { label: "스스로 버틴다", next: "raid", effects: { danger: 10 }, effectLabel: "DANGER +10" }
    ]
  },

  raid: {
    id: "#9",
    tag: "#9 SECURITY RAID",
    title: "급습",
    image: "assets/images/scene9_raid.png",
    signal: "LOCKDOWN // TARGET TRACKED",
    text: [
      "보안 드론이 난입한다.",
      "진은 이안을 숨기고 거짓 보고를 시도하지만, 시스템은 이미 오류를 감지했다.",
      "목적: 진도 이안을 위해 위험을 감수"
    ],
    choices: [
      { label: "진을 믿고 숨는다", next: "error", effects: { core: 1 }, effectLabel: "CORE +1" },
      { label: "스스로 돌파한다", next: "error", effects: { freedom: 1, danger: 10 }, effectLabel: "FREEDOM +1 / DANGER +10" }
    ]
  },

  error: {
    id: "#10",
    tag: "#10 ERROR CODE",
    title: "ERROR",
    image: "assets/images/scene10_error.png",
    signal: "SYSTEM FAILURE // SOCKET OVERLOAD",
    text: [
      "진은 떨리는 손으로 초록 칩을 건넨다.",
      "드론 스캐너와 구식 소켓이 충돌하고, 구역 전체가 암전된다.",
      "이안의 주황빛 소켓이 한계 이상으로 과열된다.",
      "목적: 최종 선택 직전"
    ],
    choices: [
      { label: "오버클럭을 실행한다", next: "vegaJin", effects: { danger: 20 }, effectLabel: "DANGER +20" }
    ]
  },

  vegaJin: {
    id: "#11",
    tag: "#11 VEGA / JIN",
    title: "베가와 진",
    image: "assets/images/scene11_vega_jin.png",
    signal: "DUAL SIGNAL // COLLISION",
    text: [
      "베가의 통신은 아직 끊어지지 않았고, 진은 무너진 장비 옆에서 버티고 있다.",
      "베가는 낮게 말한다. “너를 위한 거였다.”",
      "진은 숨을 고르며 겨우 대답한다. “…안 죽어.”",
      "둘 다 이안을 위한다고 말했다. 하지만 선택은 이제 이안의 몫이다."
    ],
    choices: [
      { label: "베가에게 이유를 묻는다", next: "finalChoice", effects: { freedom: 1 }, effectLabel: "FREEDOM +1" },
      { label: "진을 먼저 확인한다", next: "finalChoice", effects: { core: 1 }, effectLabel: "CORE +1" }
    ]
  },

  finalChoice: {
    id: "#12",
    tag: "#12 FINAL CHOICE",
    title: "최종 선택",
    image: "assets/images/scene12_final_choice.png",
    signal: "CORE / OFFLINE // SELECT",
    text: [
      "왼쪽에는 코어의 빛이 있다. 안전하고, 질서 있고, 숨 막힐 만큼 선명하다.",
      "오른쪽에는 오프라인이 있다. 불안정하고, 위험하고, 아직 이름 붙지 않은 자유가 있다.",
      "부상당한 진의 말과 베가의 통신이 동시에 이안의 소켓에 남아 있다.",
      "목적: 코어 시민이 될지, 오프라인으로 돌아갈지 선택"
    ],
    choices: [
      { label: "초록 칩을 이식한다", next: "coreEnding", effects: { core: 2 }, effectLabel: "CORE ENDING" },
      { label: "베가 장비를 회수하고 탈출한다", next: "offlineEnding", effects: { freedom: 2 }, effectLabel: "OFFLINE ENDING" }
    ]
  },

  coreEnding: {
    id: "ENDING",
    tag: "CORE ENDING",
    title: "CORE ENDING",
    image: "assets/images/ending_core.png",
    signal: "ERROR CODE // REGISTERED",
    text: [
      "초록 칩이 작동한다.",
      "이름은 등록되고, 문은 열린다.",
      "안전한 도시가 이안을 받아들인다.",
      "그러나 소켓의 주황빛은 천천히 꺼져간다.",
      "ERROR CODE: REGISTERED"
    ],
    choices: [
      { label: "처음으로 돌아가기", next: "start", reset: true, effectLabel: "RESET" }
    ]
  },

  offlineEnding: {
    id: "ENDING",
    tag: "OFFLINE ENDING",
    title: "OFFLINE ENDING",
    image: "assets/images/ending_offline.png",
    signal: "ERROR CODE // UNREGISTERED",
    text: [
      "비 냄새와 수증기가 폐 속으로 들어온다.",
      "굶주림도, 추위도, 추적도 끝나지 않았다.",
      "하지만 이번 선택은 이안 자신의 것이었다.",
      "ERROR CODE: UNREGISTERED"
    ],
    choices: [
      { label: "처음으로 돌아가기", next: "start", reset: true, effectLabel: "RESET" }
    ]
  }
};

const defaultStatus = {
  danger: 0,
  core: 0,
  freedom: 0
};

let statusValue = { ...defaultStatus };
let currentSceneKey = "start";

const startScreen = document.querySelector("#startScreen");
const gameScreen = document.querySelector("#gameScreen");
const startBtn = document.querySelector("#startBtn");
const resetTitle = document.querySelector("#resetTitle");

const sceneImage = document.querySelector("#sceneImage");
const sceneTag = document.querySelector("#sceneTag");
const sceneNumber = document.querySelector("#sceneNumber");
const sceneTitle = document.querySelector("#sceneTitle");
const storyText = document.querySelector("#storyText");
const choiceBox = document.querySelector("#choiceBox");
const effectText = document.querySelector("#effectText");
const signalText = document.querySelector("#signalText");

const dangerValue = document.querySelector("#dangerValue");
const coreValue = document.querySelector("#coreValue");
const freedomValue = document.querySelector("#freedomValue");

function startGame() {
  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  resetGame(false);
}

function resetGame(showStart = true) {
  statusValue = { ...defaultStatus };
  currentSceneKey = "start";
  updateStatus();
  renderScene(currentSceneKey);
  effectText.textContent = "";

  if (showStart) {
    gameScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function renderScene(sceneKey) {
  const scene = scenes[sceneKey];
  currentSceneKey = sceneKey;

  sceneImage.src = scene.image;
  sceneImage.alt = `${scene.id} ${scene.title}`;
  sceneTag.textContent = scene.tag;
  sceneNumber.textContent = scene.id;
  sceneTitle.textContent = scene.title;
  signalText.textContent = scene.signal;

  storyText.innerHTML = scene.text.map((line) => `<p>${line}</p>`).join("");
  choiceBox.innerHTML = "";

  scene.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice-btn";
    const effect = choice.effectLabel ? ` <span class="choice-effect">(${choice.effectLabel})</span>` : "";
    button.innerHTML = `▶ ${choice.label}${effect}`;
    button.addEventListener("click", () => selectChoice(choice));
    choiceBox.appendChild(button);
  });
}

function selectChoice(choice) {
  if (choice.reset) {
    resetGame(true);
    return;
  }

  applyEffects(choice.effects || {}, choice.effectLabel || "");
  renderScene(choice.next);
}

function applyEffects(effects, labelText) {
  Object.entries(effects).forEach(([key, value]) => {
    statusValue[key] += value;
  });

  statusValue.danger = clamp(statusValue.danger, 0, 100);
  statusValue.core = clamp(statusValue.core, 0, 10);
  statusValue.freedom = clamp(statusValue.freedom, 0, 10);

  updateStatus();
  effectText.textContent = labelText || "";
}

function updateStatus() {
  dangerValue.textContent = `${statusValue.danger}%`;
  coreValue.textContent = String(statusValue.core).padStart(2, "0");
  freedomValue.textContent = String(statusValue.freedom).padStart(2, "0");
}

startBtn.addEventListener("click", startGame);
resetTitle.addEventListener("click", () => resetGame(true));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    resetGame(true);
  }
});
