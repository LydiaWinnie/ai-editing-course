"use strict";

const presentationOptions = new URLSearchParams(window.location.search);
if (presentationOptions.get("view") === "slides") {
  document.documentElement.dataset.layout = "slides";
}

const deck = document.querySelector(".deck");
const slides = [...document.querySelectorAll(".slide")];
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const fullscreen = document.querySelector("#fullscreen");
const playerTemplate = document.querySelector("#player");
const mediaSources = {
  original: { name: "原始訪談", file: "interview-original.mp4" },
  v1: { name: "AI 粗剪 v1", file: "interview-v1.mp4" },
  v2: { name: "AI 粗剪 v2", file: "interview-v2.mp4" },
};
let page = 0;
slides.forEach((slide) => {
  const header = slide.querySelector("header");
  header.querySelectorAll(".eyebrow, h1").forEach((element, index) => {
    element.dataset.enter = "text";
    element.style.setProperty("--enter-delay", `${index * 180}ms`);
  });
  [...slide.children].filter((element) => element !== header).forEach((element, index) => {
    element.dataset.enter = element.matches("img") ? "art" : "text";
    element.style.setProperty("--enter-delay", `${360 + index * 140}ms`);
  });
  slide.querySelectorAll(".art-figure").forEach((element) => {
    element.dataset.enter = "art";
    element.style.setProperty("--enter-delay", "600ms");
  });
  slide.querySelectorAll(".flow li, .project-flow .step, .tree-child").forEach((element, index) => {
    element.dataset.enter = "text";
    element.style.setProperty("--enter-delay", `${540 + (index % 4) * 200}ms`);
  });
});

function pauseVideos() {
  deck.querySelectorAll("video").forEach((video) => video.pause());
}

function loadPlayer(container) {
  if (container.querySelector("video")) return;

  const { name, file } = mediaSources[container.dataset.video];
  container.append(playerTemplate.content.cloneNode(true));
  const video = container.querySelector("video");
  const restart = container.querySelector(".restart");
  const missing = container.querySelector(".missing");
  const label = container.querySelector(".missing-label");
  const path = window.courseEmbeddedMedia?.[file] || `assets/videos/${file}`;
  const playButton = container.querySelector(".play-video");
  const direct = container.querySelector(".direct-video");
  const posterFile = file.replace(".mp4", ".jpg");
  video.poster = window.courseEmbeddedPosters?.[posterFile] || `assets/images/${posterFile}`;
  video.setAttribute("aria-label", name);
  playButton.textContent = `▶ 播放${name}`;
  direct.href = path;
  missing.hidden = true;

  video.addEventListener("error", () => {
    label.textContent = "影片尚未載入，請重試播放或單獨開啟影片。";
    missing.hidden = false;
    playButton.hidden = false;
  });
  video.addEventListener("loadedmetadata", () => { missing.hidden = true; });
  video.addEventListener("play", () => {
    missing.hidden = true;
    playButton.hidden = true;
    deck.querySelectorAll("video").forEach((other) => {
      if (other !== video) other.pause();
    });
  });
  video.addEventListener("ended", () => { playButton.hidden = false; });
  function start(rewind = false) {
    if (video.error || video.networkState === HTMLMediaElement.NETWORK_EMPTY) video.load();
    if (rewind && video.readyState > 0) video.currentTime = 0;
    const attempt = video.play();
    if (attempt) attempt.catch(() => {
      label.textContent = "請再按播放，或使用下方連結單獨開啟影片。";
      missing.hidden = false;
      playButton.hidden = false;
    });
  }
  playButton.addEventListener("click", () => start());
  restart.addEventListener("click", () => start(true));
  video.src = path;

}

function loadVisiblePlayers() {
  slides[page].querySelectorAll(".media").forEach((container) => {
    if (!container.closest("[hidden]")) loadPlayer(container);
  });
}

function showSlide(index) {
  if (index < 0 || index >= slides.length) return;

  pauseVideos();
  slides[page].hidden = true;
  page = index;
  const activeSlide = slides[page];
  activeSlide.hidden = false;
  activeSlide.getAnimations({ subtree: true }).forEach((animation) => {
    animation.cancel();
    animation.play();
  });
  document.querySelector("#slide-select").value = String(page);
  document.querySelector(".count").textContent = `${String(page + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  document.querySelector("progress").value = page + 1;
  previous.disabled = page === 0;
  next.disabled = page === slides.length - 1;
  loadVisiblePlayers();
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.querySelectorAll("[data-source]").forEach((button) => {
  button.addEventListener("click", () => {
    const container = document.getElementById(button.parentElement.dataset.player);
    if (container.dataset.video === button.dataset.source) return;

    pauseVideos();
    button.parentElement.querySelectorAll("button").forEach((peer) => {
      peer.setAttribute("aria-pressed", String(peer === button));
    });
    container.dataset.video = button.dataset.source;
    container.replaceChildren();
    loadPlayer(container);
  });
});

async function copyPrompt(button) {
  const prompt = document.getElementById(button.dataset.copy);
  const status = button.nextElementSibling;
  try {
    await navigator.clipboard.writeText(prompt.textContent.trim());
    status.textContent = "已複製";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(prompt);
    selection.removeAllRanges();
    selection.addRange(range);
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      // The selected text is available for manual copying.
    }
    status.textContent = copied ? "已複製" : "已選取，請按 ⌘C 或 Ctrl+C";
  }
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => copyPrompt(button));
});

async function toggleFullscreen() {
  const status = document.querySelector("#fullscreen-status");
  try {
    if (document.fullscreenElement === document.documentElement) {
      await document.exitFullscreen();
    } else {
      await document.documentElement.requestFullscreen();
    }
    status.textContent = "";
  } catch {
    status.classList.remove("sr-only");
    status.textContent = "此瀏覽器無法切換全螢幕";
  }
}

document.addEventListener("fullscreenchange", () => {
  fullscreen.textContent = document.fullscreenElement === document.documentElement ? "退出全螢幕" : "全螢幕";
});

previous.addEventListener("click", () => showSlide(page - 1));
next.addEventListener("click", () => showSlide(page + 1));
fullscreen.addEventListener("click", toggleFullscreen);

document.addEventListener("keydown", (event) => {
  if (document.querySelector("#art-dialog").open) return;
  const focused = event.composedPath()[0];
  if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey ||
      focused.closest?.("video, textarea, input, select, [contenteditable]")) return;

  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showSlide(page + (event.key === "ArrowLeft" ? -1 : 1));
  } else if (event.key.toLowerCase() === "f" && !event.repeat) {
    event.preventDefault();
    toggleFullscreen();
  }
});

const slideSelect = document.querySelector("#slide-select");
slides.forEach((slide, index) => {
  const option = document.createElement("option");
  option.value = String(index);
  option.textContent = `${String(index + 1).padStart(2, "0")}　${slide.getAttribute("aria-label").replace(/<[^>]*>/g, "")}`;
  slideSelect.append(option);
});
slideSelect.addEventListener("change", () => showSlide(Number(slideSelect.value)));
const requestedSlide = Number(presentationOptions.get("slide") || 1);
const initialSlide = Number.isInteger(requestedSlide) && requestedSlide >= 1 && requestedSlide <= slides.length
  ? requestedSlide - 1
  : 0;
showSlide(initialSlide);


const artDialog = document.querySelector("#art-dialog");
document.querySelectorAll(".art-zoom").forEach((button) => {
  button.addEventListener("click", () => {
    const source = button.querySelector("img");
    const enlarged = artDialog.querySelector("img");
    enlarged.src = source.src;
    enlarged.alt = source.alt;
    artDialog.showModal();
  });
});
document.querySelector("#close-art").addEventListener("click", () => artDialog.close());
artDialog.addEventListener("click", (event) => {
  if (event.target === artDialog) {
    const bounds = artDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) artDialog.close();
  }
});
