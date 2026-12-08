const opening = document.querySelector("#opening");
const chart = document.querySelector("#chart");
const viewport = document.querySelector(".chart__viewport");
const artwork = document.querySelector("#artwork");
const infographic = document.querySelector("#infographic");
const focusImage = document.querySelector("#focusImage");
const imageFallback = document.querySelector("#imageFallback");
const hotspotsLayer = document.querySelector("#hotspots");
const detailDialog = document.querySelector("#detailDialog");
const detailClose = document.querySelector("#detailClose");
const detailTitle = document.querySelector("#detailTitle");
const detailText = document.querySelector("#detailText");
const detailEyebrow = document.querySelector("#detailEyebrow");
const detailTextContent = document.querySelector("#detailTextContent");
const detailSources = document.querySelector("#detailSources");
const ending = document.querySelector("#ending");

const MAX_FOCUS_SCALE = 1.35;
const SOURCE_RESOLUTION_MARGIN = 0.94;
const CAMERA_DURATION = 1480;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const sources = {
  rmg: {
    label: "Royal Museums Greenwich｜Mary Celeste 之謎",
    url: "https://www.rmg.co.uk/stories/maritime-history/mystery-mary-celeste",
  },
  history: {
    label: "Historical Association｜Mary Celeste：謎團史",
    url: "https://www.history.org.uk/publications/resource/10590/the-mary-celeste-the-history-of-a-mystery",
  },
  smithsonian: {
    label: "Smithsonian Magazine｜被遺棄的 Mary Celeste",
    url: "https://www.smithsonianmag.com/history/abandoned-ship-the-mary-celeste-174488104/",
  },
  gibraltar: {
    label: "Gibraltar Ministry for Heritage｜Courthouse（Mary Celeste 案）",
    url: "https://www.ministryforheritage.gi/heritage-and-antiquities/courthouse-21",
  },
  pem: {
    label: "Phillips Library｜Harold M. Cobb Mary Celeste 研究資料目錄",
    url: "https://pem.as.atlas-sys.com/repositories/2/resources/290",
  },
};

const clues = [
  {
    id: "ship",
    label: "帆船",
    section: "SHIP",
    text: "Mary Celeste 是一艘雙桅縱帆船，原名 Amazon，1868 年改名。1872 年 11 月 7 日，她由紐約出發前往義大利熱那亞，船長 Benjamin Briggs 與妻子 Sarah、兩歲女兒 Sophia，以及七名船員同行。\n\n船上載有約 1,700 桶工業用變性酒精。全船共十人；不到一個月後，Mary Celeste 卻在大西洋上被發現，船上空無一人。",
    sources: ["rmg", "history"],
    focusImage: "pic/main_pic.PNG",
    x: 0.477,
    y: 0.489,
    width: 0.194,
    height: 0.268,
    focusSize: { width: 0.194, height: 0.307 },
    focusAnchor: { x: 0.5, y: 0.563 },
    completeAnchor: { x: 1, y: 0.127 },
    sourceWidth: 472,
    sourceHeight: 408,
  },
  {
    id: "map",
    label: "航程地圖",
    section: "VOYAGE MAP",
    text: "Mary Celeste 從紐約駛往熱那亞，途中在亞速群島與葡萄牙之間被發現。她當時航向紊亂，甚至大致朝西航行，與原定往直布羅陀、地中海的東南航線相反。\n\n目前只能把棄船位置概略定位於這片海域，船員究竟在哪裡、何時離船，仍無法確定。",
    sources: ["rmg", "history"],
    focusImage: "pic/map.PNG",
    x: 0.13,
    y: 0.417,
    width: 0.151,
    height: 0.447,
    focusSize: { width: 0.152, height: 0.487 },
    focusAnchor: { x: 0.5, y: 0.54 },
    completeAnchor: { x: 0.994, y: 0.082 },
    sourceWidth: 359,
    sourceHeight: 663,
  },
  {
    id: "field-note",
    label: "航程紀錄",
    section: "FIELD NOTE",
    text: "1872 年 11 月 7 日：Mary Celeste 載著十人與酒精貨物，自紐約駛往熱那亞。\n\n11 月 25 日上午：船上石板航海紀錄留下最後一筆記載。\n\n12 月 4 日：英國雙桅船 Dei Gratia 在亞速群島附近發現她漂流，船上無人。棄船時間因此只能推定在最後記錄與發現之間。",
    sources: ["rmg", "history"],
    focusImage: "pic/note.png",
    x: 0.194,
    y: 0.785,
    width: 0.16,
    height: 0.192,
    focusSize: { width: 0.166, height: 0.215 },
    focusAnchor: { x: 0.515, y: 0.547 },
    completeAnchor: { x: 1, y: 0.097 },
    sourceWidth: 423,
    sourceHeight: 309,
  },
  {
    id: "evidence-01",
    label: "Evidence 01｜船上沒有船員",
    section: "EVIDENCE 01",
    text: "Dei Gratia 派人登船時，找不到船長 Briggs、他的家人或七名船員。平常放在主艙口上方的小艇也不見了，顯示眾人可能搭艇離船，但沒有留下能說明原因的直接紀錄。\n\n船員的私人物品大致仍在，船上沒有明顯暴力痕跡；不見的包括船舶文件與船長的導航儀器。",
    sources: ["rmg", "gibraltar"],
    focusImage: "pic/evidence1.png",
    x: 0.319,
    y: 0.359,
    width: 0.164,
    height: 0.155,
    focusSize: { width: 0.152, height: 0.148 },
    focusAnchor: { x: 0.515, y: 0.557 },
    completeAnchor: { x: 1, y: 0.119 },
    sourceWidth: 424,
    sourceHeight: 253,
  },
  {
    id: "evidence-02",
    label: "Evidence 02｜船隻仍然漂浮",
    section: "EVIDENCE 02",
    text: "發現時，Mary Celeste 仍大致適航，帆部分張起，船底有水但不嚴重。船艙蓋被掀開，艙蓋板留在甲板上；一具水泵部分拆開，旁邊有測量貨艙液位的探水尺。\n\n這些跡象說明船上曾有異常或檢查作業，卻不能單獨證明發生了什麼。Smithsonian 提及一種可能：煤塵或施工碎屑堵塞水泵，或可解釋泵被拆開，但這仍是後來提出的推測。",
    sources: ["rmg", "history", "smithsonian"],
    focusImage: "pic/evidence2.png",
    x: 0.682,
    y: 0.402,
    width: 0.162,
    height: 0.156,
    focusSize: { width: 0.152, height: 0.148 },
    focusAnchor: { x: 0.515, y: 0.557 },
    completeAnchor: { x: 1, y: 0.119 },
    sourceWidth: 424,
    sourceHeight: 253,
  },
  {
    id: "evidence-03",
    label: "Evidence 03｜救生艇消失",
    section: "EVIDENCE 03",
    text: "Mary Celeste 平常存放在主艙口上方的小艇不在船上。這是眾人可能主動棄船的重要線索，但小艇沒有被尋獲，也沒有留下它離船的確切時間、方向或航行紀錄。\n\n因此，「搭小艇離船」是由現場狀況推得的解釋，不等於已知船員後來遭遇了什麼。",
    sources: ["rmg", "history"],
    focusImage: "pic/evidence3.png",
    x: 0.39,
    y: 0.73,
    width: 0.164,
    height: 0.156,
    focusSize: { width: 0.152, height: 0.15 },
    focusAnchor: { x: 0.513, y: 0.554 },
    completeAnchor: { x: 0.998, y: 0.113 },
    sourceWidth: 424,
    sourceHeight: 257,
  },
  {
    id: "evidence-04",
    label: "Evidence 04｜物資仍有留存",
    section: "EVIDENCE 04",
    text: "Mary Celeste 載運的 1,701 桶工業用變性酒精大致仍在，船上也留有食物與飲水。船員的個人物品同樣大多未動，沒有被洗劫一空的跡象。\n\n但船舶文件和船長的導航儀器不見了；這些差異讓調查者注意到船上曾有選擇性取走物品，原因至今未明。",
    sources: ["rmg", "history", "gibraltar"],
    focusImage: "pic/evidence4.png",
    x: 0.632,
    y: 0.708,
    width: 0.162,
    height: 0.156,
    focusSize: { width: 0.152, height: 0.148 },
    focusAnchor: { x: 0.515, y: 0.557 },
    completeAnchor: { x: 1, y: 0.119 },
    sourceWidth: 424,
    sourceHeight: 253,
  },
  {
    id: "hypothesis-01",
    label: "Historical Hypothesis 01｜天氣與海象",
    section: "HISTORICAL HYPOTHESIS 01",
    text: "部分帆索受損、船身航向不穩，船底也有進水。船長可能因天候或海況惡化，擔心船隻將沉而命令全員轉移到小艇。\n\n這個說法能解釋為何一艘仍漂浮的船會被棄置，但沒有找到足以確認當時風暴狀況或船長決策的直接證據。",
    sources: ["rmg", "history", "gibraltar"],
    focusImage: "pic/hypthesis1.png",
    x: 0.857,
    y: 0.275,
    width: 0.162,
    height: 0.156,
    focusSize: { width: 0.152, height: 0.148 },
    focusAnchor: { x: 0.515, y: 0.557 },
    completeAnchor: { x: 1, y: 0.119 },
    sourceWidth: 424,
    sourceHeight: 253,
  },
  {
    id: "hypothesis-02",
    label: "Historical Hypothesis 02｜船艙酒精蒸氣",
    section: "HISTORICAL HYPOTHESIS 02",
    text: "貨艙裝有大量酒精。後來有人推測，船員可能擔心酒精蒸氣造成火災或爆炸，於是先登上小艇避開；也有人以拆開的水泵或艙口狀況，提出貨艙檢查、故障等其他解釋。\n\n目前沒有證據證明船上真的發生爆炸或火災。這些都只是試圖解釋現場線索的假說。",
    sources: ["rmg", "smithsonian", "gibraltar"],
    focusImage: "pic/hypthesis2.png",
    x: 0.858,
    y: 0.464,
    width: 0.162,
    height: 0.157,
    focusSize: { width: 0.152, height: 0.149 },
    focusAnchor: { x: 0.515, y: 0.557 },
    completeAnchor: { x: 1, y: 0.118 },
    sourceWidth: 424,
    sourceHeight: 255,
  },
  {
    id: "hypothesis-03",
    label: "Historical Hypothesis 03｜其他突發意外",
    section: "HISTORICAL HYPOTHESIS 03",
    text: "1872 年的直布羅陀審理曾調查暴力、船員犯罪與陰謀等說法。檢察總長 Flood 曾懷疑甲板上的暗色痕跡和一道深痕是血跡、斧痕；然而調查沒有證實謀殺或其他不法行為，法院也表示缺乏足夠證據。\n\n謠言和小說後來增添了許多戲劇化細節。Arthur Conan Doyle 的〈J. Habakuk Jephson’s Statement〉是虛構作品，不應當作目擊證詞或史實。",
    sources: ["rmg", "gibraltar"],
    focusImage: "pic/hypthesis3.png",
    x: 0.858,
    y: 0.649,
    width: 0.162,
    height: 0.157,
    focusSize: { width: 0.173, height: 0.192 },
    focusAnchor: { x: 0.452, y: 0.425 },
    completeAnchor: { x: 0.878, y: 0.087 },
    sourceWidth: 483,
    sourceHeight: 333,
  },
  {
    id: "conclusion",
    label: "原始結論",
    section: "CASE CONCLUSION",
    text: "直布羅陀法院於 1872 年 12 月受理 Mary Celeste 的救助報酬聽證，調查 Dei Gratia 是否有不當行為。審理沒有證實謀殺、欺詐或陰謀；法院最後認定沒有足以證明不法行為的證據，救助報酬約為船舶價值的六分之一。\n\n案件處理了船隻與救助報酬，卻沒有查明十人為何離船、也沒有交代他們的下落。Peabody Essex Museum 的 Phillips Library 另保存 Harold M. Cobb 後來蒐集的 Mary Celeste 研究資料（館藏年代標示為 1902–2000，另有未標年資料）；這是後世研究檔案，不是 1872 年船上的原始航海紀錄。\n\n真相至今未明。",
    sources: ["gibraltar", "rmg", "pem"],
    focusImage: "pic/conclusion.png",
    x: 0.82,
    y: 0.866,
    width: 0.161,
    height: 0.194,
    focusSize: { width: 0.164, height: 0.214 },
    focusAnchor: { x: 0.5, y: 0.544 },
    completeAnchor: { x: 0.99, y: 0.091 },
    sourceWidth: 418,
    sourceHeight: 307,
  },
];

function clueCamera(clue) {
  const rect = viewport.getBoundingClientRect();
  const imageRect = clue.focusSize ?? clue;
  const imagePixelLimit = Math.min(
    clue.sourceWidth / (imageRect.width * rect.width),
    clue.sourceHeight / (imageRect.height * rect.height),
  );
  const scale = Math.max(
    1,
    Math.min(MAX_FOCUS_SCALE, imagePixelLimit * SOURCE_RESOLUTION_MARGIN),
  );
  return { x: clue.x, y: clue.y, scale };
}

const SHIP_FOCUS = clueCamera(clues[0]);

function setFocusImage(clue) {
  const imageRect = clue.focusSize ?? clue;
  const anchor = clue.focusAnchor ?? { x: 0.5, y: 0.5 };
  focusImage.hidden = false;
  focusImage.src = clue.focusImage;
  focusImage.style.left = `${(clue.x - imageRect.width * anchor.x) * 100}%`;
  focusImage.style.top = `${(clue.y - imageRect.height * anchor.y) * 100}%`;
  focusImage.style.width = `${imageRect.width * 100}%`;
  focusImage.style.height = `${imageRect.height * 100}%`;
}

let flowState = "intro";
let currentIndex = 0;
let cameraFocus = SHIP_FOCUS;
let resizeTimer = 0;
const completed = new Set();
const hotspotButtons = [];

function makeHotspots() {
  for (const [index, clue] of clues.entries()) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hotspot";
    button.dataset.index = String(index);
    button.setAttribute("aria-label", `線索：${clue.label}`);
    button.style.left = `${(clue.x - clue.width / 2) * 100}%`;
    button.style.top = `${(clue.y - clue.height / 2) * 100}%`;
    button.style.width = `${clue.width * 100}%`;
    button.style.height = `${clue.height * 100}%`;
    const imageRect = clue.focusSize ?? clue;
    const imageAnchor = clue.focusAnchor ?? { x: 0.5, y: 0.5 };
    const completeAnchor = clue.completeAnchor ?? { x: 1, y: 0 };
    const imageLeft = clue.x - imageRect.width * imageAnchor.x;
    const imageTop = clue.y - imageRect.height * imageAnchor.y;
    const hotspotLeft = clue.x - clue.width / 2;
    const hotspotTop = clue.y - clue.height / 2;
    const completeX = imageLeft + imageRect.width * completeAnchor.x;
    const completeY = imageTop + imageRect.height * completeAnchor.y;
    button.style.setProperty(
      "--complete-x",
      `${((completeX - hotspotLeft) / clue.width) * 100}%`,
    );
    button.style.setProperty(
      "--complete-y",
      `${((completeY - hotspotTop) / clue.height) * 100}%`,
    );
    button.disabled = true;
    button.addEventListener("click", () => openClue(index));
    hotspotsLayer.append(button);
    hotspotButtons.push(button);
  }
}

function updateHotspots() {
  for (const [index, button] of hotspotButtons.entries()) {
    const isComplete = completed.has(index);
    const isActive = flowState === "ready" && index === currentIndex;

    button.classList.toggle("is-complete", isComplete);
    button.classList.toggle("is-active", isActive);
    button.disabled = !isActive;
    button.setAttribute("aria-label", isComplete
      ? `已探索：${clues[index].label}`
      : isActive
        ? `目前線索：${clues[index].label}`
        : `尚未開放：${clues[index].label}`);

    if (isActive) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  }
}

function waitForCamera() {
  if (reducedMotion.matches) {
    return new Promise((resolve) => requestAnimationFrame(resolve));
  }

  return new Promise((resolve) => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(fallbackTimer);
      artwork.removeEventListener("transitionend", onTransitionEnd);
      resolve();
    };
    const onTransitionEnd = (event) => {
      if (event.target === artwork && event.propertyName === "transform") finish();
    };
    const fallbackTimer = window.setTimeout(finish, CAMERA_DURATION + 180);

    artwork.addEventListener("transitionend", onTransitionEnd);
  });
}

async function moveCamera(target) {
  const alreadyFocused =
    cameraFocus.x === target.x &&
    cameraFocus.y === target.y &&
    cameraFocus.scale === target.scale;
  cameraFocus = target;
  if (alreadyFocused) return;

  const motionDuration = reducedMotion.matches ? 1 : CAMERA_DURATION;
  artwork.style.transitionDuration = `${motionDuration}ms`;
  artwork.classList.add("is-moving");
  const animation = waitForCamera();
  applyCameraTransform(target);
  await animation;
  artwork.classList.remove("is-moving");
}

function applyCameraTransform(target) {
  const rect = viewport.getBoundingClientRect();
  const translateX = (0.5 - target.x) * target.scale * rect.width;
  const translateY = (0.5 - target.y) * target.scale * rect.height;
  artwork.style.setProperty(
    "--camera-transform",
    `translate3d(${translateX}px, ${translateY}px, 0) scale(${target.scale})`,
  );
}

function setDetail(clue) {
  detailTitle.textContent = clue.label;
  detailEyebrow.textContent = clue.section;
  detailTextContent.textContent = clue.text;
  detailSources.replaceChildren();
  for (const sourceId of clue.sources ?? []) {
    const source = sources[sourceId];
    if (!source) continue;

    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = source.label;
    item.append(link);
    detailSources.append(item);
  }
  detailText.hidden = false;
  detailDialog.showModal();
  detailClose.focus({ preventScroll: true });
}

async function openClue(index) {
  if (flowState !== "ready" || index !== currentIndex) return;

  flowState = "flying-to-clue";
  setFocusImage(clues[index]);
  chart.setAttribute("aria-busy", "true");
  updateHotspots();

  await moveCamera(clueCamera(clues[index]));
  if (flowState !== "flying-to-clue") return;

  flowState = "detail";
  chart.setAttribute("aria-busy", "false");
  setDetail(clues[index]);
  updateHotspots();
}

async function closeClue() {
  if (flowState !== "detail") return;

  flowState = "returning-to-center";
  setFocusImage(clues[0]);
  completed.add(currentIndex);
  detailDialog.close();
  chart.setAttribute("aria-busy", "true");
  updateHotspots();
  chart.focus({ preventScroll: true });

  await moveCamera(SHIP_FOCUS);
  if (flowState !== "returning-to-center") return;

  if (currentIndex === clues.length - 1) {
    flowState = "complete";
    chart.setAttribute("aria-busy", "false");
    chart.inert = true;
    ending.hidden = false;
    requestAnimationFrame(() => ending.classList.add("is-visible"));
    ending.focus({ preventScroll: true });
    updateHotspots();
    return;
  }

  currentIndex += 1;
  flowState = "flying-to-next";
  setFocusImage(clues[currentIndex]);
  updateHotspots();
  await moveCamera(clueCamera(clues[currentIndex]));
  if (flowState !== "flying-to-next") return;

  flowState = "ready";
  chart.setAttribute("aria-busy", "false");
  updateHotspots();
  hotspotButtons[currentIndex].focus({ preventScroll: true });
}

function enterChart() {
  if (flowState !== "intro" && flowState !== "asset-error") return;

  if (flowState === "intro") flowState = "ready";
  opening.disabled = true;
  opening.classList.add("is-exiting");

  const fadeDuration = reducedMotion.matches ? 0 : 820;
  window.setTimeout(() => {
    opening.hidden = true;
    chart.inert = false;
    chart.setAttribute("aria-busy", "false");
    chart.focus({ preventScroll: true });
    updateHotspots();
    hotspotButtons[currentIndex].focus({ preventScroll: true });
  }, fadeDuration);
}

function handleImageFailure(image, fallback) {
  image.hidden = true;
  fallback.hidden = false;
}

makeHotspots();
setFocusImage(clues[0]);
artwork.style.transitionDuration = "1ms";
applyCameraTransform(SHIP_FOCUS);
requestAnimationFrame(() => {
  artwork.style.transitionDuration = "";
});
opening.addEventListener("click", enterChart);
detailClose.addEventListener("click", closeClue);
detailDialog.addEventListener("cancel", (event) => event.preventDefault());
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) event.preventDefault();
});
infographic.addEventListener("error", () => {
  handleImageFailure(infographic, imageFallback);
  flowState = "asset-error";
  updateHotspots();
});

if (infographic.complete && infographic.naturalWidth === 0) {
  handleImageFailure(infographic, imageFallback);
  flowState = "asset-error";
}

focusImage.addEventListener("error", () => {
  focusImage.hidden = true;
});

window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    if (!["intro", "ready", "detail", "complete", "asset-error"].includes(flowState)) return;
    if (["intro", "ready", "detail"].includes(flowState)) {
      cameraFocus = clueCamera(clues[currentIndex]);
      setFocusImage(clues[currentIndex]);
    }
    artwork.style.transitionDuration = reducedMotion.matches ? "1ms" : "220ms";
    applyCameraTransform(cameraFocus);
    window.setTimeout(() => {
      artwork.style.transitionDuration = "";
    }, 260);
  }, 100);
});
