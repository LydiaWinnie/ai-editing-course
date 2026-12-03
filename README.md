# 不會剪影片？讓 AI 幫你完成第一次粗剪！

本倉庫已公開，可直接查看及下載簡報與素材。

25 頁、繁體中文的 HTML 互動式課程。從下載老師提供的原始素材、建立資料夾、在 Codex 開啟專案開始，練習分析訪談、確認剪輯計畫、輸出 v1，並透過回饋做出 v2。

## 直接播放

[開啟電腦版簡報](https://lydia-ai-editing-course.lydiawinnie.chatgpt.site/?view=slides)

[直接觀看原片、v1、v2](https://lydia-ai-editing-course.lydiawinnie.chatgpt.site/?view=slides&slide=2)

手機直接開啟網站首頁會使用直向閱讀版。桌面版使用左右方向鍵翻頁、F 切換全螢幕，也可以用下方選單跳頁。流程示意圖可點擊放大。

## 下載 HTML 在電腦測試

1. 在本倉庫點 Code → Download ZIP，下載完整資料夾。
2. 解壓縮後，使用 Chrome 或 Edge 開啟最外層的 index.html。
3. 保留 css、js、assets 和 HTML 的相對位置。
4. 第 2 頁可以切換原片、v1、v2，按播放器的播放按鈕觀看。

也可在解壓縮後的資料夾執行下列指令，再開啟 http://localhost:8000 。

    python3 -m http.server 8000

Windows 可改用 py -m http.server 8000。

## 包含的內容

- index.html、css/、js/ — 25 頁簡報與互動。
- assets/images/ — 9 張紙張拼貼插圖。
- assets/fonts/ — 本課字體子集與 OFL 授權。
- assets/videos/interview-original.mp4 — 完整訪談的網路播放版本，約 5 分 32 秒。
- assets/videos/interview-v1.mp4 — 約 60 秒初剪，先談「愛」。
- assets/videos/interview-v2.mp4 — 約 60 秒調整版，先談「不同信仰的共同目標」。
- speaker-notes.md — 逐頁講稿。
- edit-plan.json — 可核對、可重建的實際剪點與兩版順序。
- tools/rebuild_videos.py — 播放用影片遺失時的還原工具。

## 原始 MOV

[下載王正慧訪談原始素材](https://github.com/LydiaWinnie/ai-editing-course/releases/tag/course-assets-v1)

原始 MOV 約 484 MiB，位於 GitHub Release。下載後可以放進本倉庫的 source/，或學員自己的「我的第一次AI剪輯/素材」資料夾。Release 下載檔名是 interview-original.mov，下載後請改名為「王正慧片段-1.mov」。

本倉庫已包含 HTML 播放所需的三支 MP4。原始 MOV 供學員實作及還原影片使用。

## 影片遺失時還原

先安裝 Python 3 與 FFmpeg，確認 ffmpeg、ffprobe 可使用。在本倉庫最外層執行：

    python3 tools/rebuild_videos.py --source "/原片所在位置/王正慧片段-1.mov"

Windows 可將 python3 改成 py。工具會補回缺少的播放用影片。需要指定版本時可加 --only v1 或 --only v2，重新產生已存在的檔案可加 --force。

這個還原工具使用 edit-plan.json 已確認的剪點，重新編碼輸出後會檢查長度、影音軌和全片解碼。若要練習 AI 選片，依簡報提示詞使用原始素材重新分析即可。

## 課程示範流程

老師提供原始素材 → 學員下載 → 建立資料夾與放入原片 → 用 Codex 開啟專案 → 從簡報複製提示詞，請 Codex 準備工具、模型與實測 → 開始分析及剪輯。

課堂安裝提示詞需要依每台電腦的系統和處理器確認相容版本。完整 Mac、Windows 首次安裝仍需在上課設備驗收。語音辨識、影片剪點和輸出成片均需人工檢查。

## 素材與字體

拼貼插圖使用 ImageGen 製作，提示詞記錄於講稿。字體子集取自台北黑體與源泉圓體，授權見 assets/fonts/LICENSE.txt。訪談和課程內容供本課教學使用，再次散布或改作前應向權利人確認授權。

## Safari 與單檔離線版（2026-12-03）

播放器現在一開始就顯示真實影片預覽、播放按鈕與原生控制列，不再等待影片資訊載入才顯示。

- 最方便的離線方式：下載 Release 的 `ai-editing-course-standalone.html`，用 Safari 開啟。三支實際影片、圖片、字體都已內嵌，約 70 MB，第一次開啟需稍候。影片在第 2、21、24 頁；按播放開始。
- 資料夾版：完整下載 ZIP 並解壓縮，開啟 `index.html`，保留 `assets`、`css`、`js` 的相對位置。
- 如需自行產生單檔：在專案執行 `python3 tools/build_standalone.py`，輸出於 `release/AI剪輯入門課_內含影片.html`。
- 本次已在本機 HTTP 瀏覽器預覽實測三支影片播放、版本切換、從頭播放、翻頁暫停。自動化介面禁止 file://，且大單檔超過其傳輸限制，因此未宣稱已直接在 Safari 開啟單檔驗證。
