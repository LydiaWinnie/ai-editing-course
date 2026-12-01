# AI 剪輯課講者稿（25頁）

Lydia 只提供原始素材。學員下載後自行建立資料夾、放入原片，再到 Codex 開啟專案。工具與模型安裝所需提示詞，從簡報複製貼入同一個 Codex 對話。安裝與首次模型下載時間另計。

## 01 剪影片，一定要很會剪輯嗎？｜1 分鐘

「大家手機裡有沒有影片一直想剪，卻一直放著？今天我們從建立一個資料夾開始，把訪談整理成一支可以播放的短片。」

「粗剪就是先選出內容、把順序排好，做一版可以試看的影片。這堂課我們用文字交代需求，請 Codex 協助執行。」

## 02 先看看今天會完成什麼｜2 分鐘

「今天用王正慧的訪談，原片是 5 分 32 秒，兩個版本各約一分鐘。她談的是信仰的愛、走進社會幫助人群，以及學校的創校故事和教育理念。」

切換原片、v1、v2，各播開頭約 10～15 秒。按鈕切換會暫停上一支。

「先記一下兩版開頭的差別，後面會看到怎麼用一句修改需求做出第二版。」

原片來源為下載項目的「王正慧片段-1.mov」。v1、v2 來自本工作區 output 資料夾，這份簡報另附本機副本。

## 03 剪輯流程，哪些可以請 AI 幫忙？｜1.5 分鐘

「傳統流程是自己看、自己找重點，再手動切和接。現在可以先交代想要多長、要講什麼，請 AI 提計畫，再照確認過的內容執行。」

「挑什麼才有意思、意思有沒有講完整，最後要自己判斷。60 秒是成片長度，實際製作還有分析、等待、檢查和修改的時間。」

可以問大家，最想把哪一步交給 AI 協助。

## 04 Codex 怎麼協助剪影片？｜1.5 分鐘

「Codex 可以處理檔案、寫程式和執行程式。它不是專門的剪輯軟體，這次搭配語音辨識與影片處理工具完成工作。」

指向中間的流程。「語音辨識把聲音轉成文字和時間位置，讓 Codex 可以整理重點。確認剪點後，影片工具把那些段落切出來，再接成 MP4。」

本案例實際使用 FunASR／Paraformer 和 FFmpeg。學員只要理解分工，現場聚焦自然語言指令與結果。

## 05 準備清單

確認電腦、充電器、耳機、Codex 可使用、網路能下載工具和模型，電腦能安裝程式並有儲存空間。老師提供原始影片，學員先下載到自己的電腦。

## 06 下載老師提供的原始素材

打開老師提供的素材連結或檔案，下載後到下載項目找到原片。打開確認畫面和聲音。若收到壓縮檔，先解壓縮，再找到原始影片。

## 07 建立這次剪輯的資料夾｜2 分鐘

切到 Finder 或檔案總管，在桌面或文件這類好找的位置建立「我的第一次AI剪輯」。再進去建立「素材」與「output」。

「最外面這一層就是這次工作的家。原片和成片分開放，待會找起來很清楚。」

畫面是資料夾結構示意。現場實際做一次，讓觀眾看見新增、命名和進入資料夾。

## 08 把原片放進素材資料夾

從下載項目找到原始影片，複製到「我的第一次AI剪輯/素材」。保留原本檔名。成片之後放 output。本案例原檔名為王正慧片段-1.mov，如果學員檔名不同，後續範例指令需跟著改成實際名稱。

## 09 在 Codex 開啟這個專案｜3 分鐘

切到 Codex，在專案區新增專案／開啟資料夾，選剛才的「我的第一次AI剪輯」最外層。依目前版本的實際畫面操作。

「選整個資料夾，就能把素材和 output 一起放在這個工作的範圍裡。開好後，確認專案名稱，再建立這次剪輯的對話。」

專案對應工作資料夾，對話用來交代工作、確認計畫和接著修改。現場用 ⌘+Tab 或 Alt+Tab 切換，若全螢幕干擾切換，先退出全螢幕。

## 10 從簡報複製檢查提示詞

學員已開好專案，點複製提示詞，再切到 Codex 貼入。先讓 Codex 找到實際素材、辨識電腦系統和處理器，檢查工具現況。這一步回報已有與缺少項目，再往下準備。

## 11 請 Codex 安裝影片工具

請學員複製畫面上的自然語言提示詞，交由 Codex 按作業系統檢查並安裝缺少的 Python、FFmpeg 和 FFprobe。Python 3.11 是環境起點，實際依硬體及套件相容性調整。若安裝需要密碼、重新開啟程式或視窗操作，請 Codex 給具體步驟，由本人操作，接著讓 Codex 重試版本檢查。

## 12 請 Codex 安裝辨識工具與模型

繼續貼入這頁提示詞。Codex 在專案建立 .venv，安裝可相容的 torch、torchaudio、FunASR，使用 CPU 執行，再下載 paraformer-zh、fsmn-vad、ct-punc。完成後記錄環境和模型位置。讓學員看下載進度，遇錯誤把完整訊息交回同一段對話。

## 13 用原素材測試15秒

工具與模型準備好後，複製提示詞。請 Codex 找一段清楚人聲的15秒，抽成16kHz單聲道WAV，測試文字與時間碼，也輸出一支短MP4。學員自己開啟測試影片，核對聲音、文字和時間位置。

## 14 安裝完成的四關驗收

四關分別是工具版本、同一環境套件匯入、真實人聲轉寫與時間碼、短 MP4 播放。複製提示詞讓 Codex 實際測試並回報，自己打開測試影片聽一次。尚未通過的項目寫原因和下一步，以結果判斷是否可開始實作。

## 15 卡關時留在同一段對話

讓學員說清楚正在做哪一步，再貼完整錯誤。找不到素材、程式路徑未生效、下載中斷或需要視窗操作，都讓 Codex 依當下狀態協助。公司電腦若受管理限制，可先請資訊人員協助處理。

## 16 先確認 AI 找得到原片｜2 分鐘

複製畫面提示詞，貼入 Codex。指給大家看「素材/王正慧片段-1.mov」的意思，就是在專案裡的素材資料夾中找這支影片。

「先看它回報的檔名、長度和畫面比例對不對。若找不到，回去確認資料夾，或把檔案正確路徑貼給它。」

本案例應回報約 332.53 秒、16:9，並確認影片和語音辨識工具能用。

## 17 把剪輯需求說清楚｜2 分鐘

「『幫我剪一下』太難判斷。可以從這五件事講，想多長、留下什麼、刪掉什麼、哪些要保留，以及輸出放哪裡。」

這次需要約 60 秒、2～3 個重點、完整句子和人物原聲。先把內容剪好，再考慮字幕和配樂。

邀請一位觀眾用這五件事說一個簡單需求。

## 18 第一道提示詞，先請 AI 給計畫｜2 分鐘

複製提示詞到 Codex。說明最後一句「等我確認後再剪輯」。

「我想先知道它選了哪幾段，以及為什麼要留下。覺得不合適，可以在這一步調整。」

等待分析時，可以切到下一頁的本次真實片段清單，說明接下來要看什麼。要向觀眾交代目前展示的是課前完成的案例。

## 19 看懂這次 v1 保留的片段｜2 分鐘

「五個片段共同講了三件事，信仰中的愛和共同目標、走進社會的行動，以及學校的故事與教育理念。重點數量和片段數量可以不同。」

示範回原片 01:43 左右，聽「不同信仰共同努力」這段的前後。「句子完整嗎？少掉前面那段會不會聽錯意思？」

本頁是實際 v1 剪點的內容摘要，時間以原片 30 fps 剪輯設定換算，顯示到百分之一秒。五段合計約 60.13 秒。人名、專有名詞以原片和可信文字資料核對，語音辨識可能寫錯。

## 20 確認後，請 Codex 輸出 v1｜3 分鐘

複製提示詞，指出「output/訪談精華_v1.mp4」。

「這樣完成後就知道去哪裡找。輸出後還要開起來聽，確認每一句話有講完。」

現場若處理時間較長，就接著展示已備好的同案例 v1。清楚說明這是課前輸出的版本，讓正在跑的工作繼續進行。實作時若同名檔已存在，可請 Codex 另存新檔名。

## 21 到 output 找到你的第一版｜2 分鐘

切到 Finder／檔案總管，在專案的 output 找到成片，雙擊確認播放。回簡報，先播原片中對應的片段，再切到 v1。

「大家覺得 AI 剪掉哪些地方？又保留了什麼？」

可播完整 60 秒 v1，剩餘時間讓觀眾回答。原片可拖到第 19 頁的剪點，避免播放整支 5 分多鐘。

## 22 AI 剪完，換我們來檢查｜2 分鐘

「第一看內容，重要資訊還在嗎？第二聽流暢度，句子有沒有被切斷，聲音接起來順不順？第三核對原意，前後文的條件有沒有一起保留？」

提醒回原片聽上下文。像是「只有提前訂才比較便宜」若只留下「比較便宜」，就少掉了重要條件。

「AI 幫忙執行，人負責判斷。」

## 23 給具體回饋，做出第二版｜2 分鐘

「我覺得內容可以，但希望開頭更容易讓一般觀眾想聽下去。所以我可以告訴它，把最有共鳴的一句放在前面。」

複製畫面上的完整修改指令。說明檔名改成 v2，保留 v1 才能比較。

「這次 v2 用不同信仰共同努力、讓社會更好的話開場，再回到信仰核心的愛。修改方向具體，AI 才知道要改哪裡。」

## 24 v1／v2，哪個開頭更想聽下去？｜2 分鐘

各播開頭約 10～15 秒，問大家哪一版更想繼續看、為什麼。也可以比較前 20 秒內的段落順序。

「吸引人很重要，也要保留原意。順序改了之後，再回原片聽一次上下文。」

若要更精確比較，點「從頭播放」重新看。兩版的其餘片段相同，主要差異是前兩段排序。

## 25 換成你的影片，也從這裡開始｜2 分鐘

「想一支你手邊有的影片。可能是家庭聚會、一段訪談，或一次活動紀錄。」

請觀眾填完畫面上的句子。「我想剪成幾秒？最想保留什麼？」邀一人分享。

「回去先建立資料夾、放好素材，在 Codex 開啟這個專案。說清楚需求、看過計畫，再讓 AI 協助輸出，最後自己檢查和修改。」

## 官方資料來源

查核日期為 2026-11-24。安裝命令是教學指引，Windows 與全新電腦的安裝流程尚未逐機實測。正式開課前，講者應在預計使用的電腦完成四關驗收。


- [Homebrew](https://brew.sh/)

- [Python 3.11 Homebrew](https://formulae.brew.sh/formula/python@3.11)

- [FFmpeg Homebrew](https://formulae.brew.sh/formula/ffmpeg)

- [WinGet](https://learn.microsoft.com/en-us/windows/package-manager/winget/)

- [FFmpeg Windows下載來源](https://ffmpeg.org/download.html)

- [FunASR安裝](https://github.com/modelscope/FunASR/blob/main/docs/installation/installation.md)

- [FunASR模型及時間碼](https://github.com/modelscope/FunASR/blob/main/docs/tutorial/README.md)

- [PyTorch平台安裝](https://pytorch.org/get-started/locally/)

## 拼貼流程示意圖

第6頁下載素材、第8頁整理資料夾、第9頁開啟專案、第11頁影片工具、第12頁模型準備、第13頁語音轉文字、第20頁輸出影片，加入可點擊放大的紙張拼貼示意。圖像表達工作概念，實際介面由講者在 Codex 示範。六張新增插圖使用內建 ImageGen 生成，存於 dist/assets/images。

### 新增插圖的生成提示詞

使用內建 ImageGen，以下共同風格搭配各圖主題生成。檔案存於 dist/assets/images，格式為 PNG。

共同風格提示詞

Create one cute sophisticated handmade cut-paper collage illustration for a beginner AI video editing teaching slide. Medium: real layered construction-paper fibers, tactile torn and cut edges, subtle pasted-paper shadows, gentle editorial scrapbook style. Warm cream background #faf7ef; chestnut #8c5105, powder blue #b9d9ea, caramel yellow #e9ba6c, burnt orange #a55f19. Single centered readable cluster, generous cream margins, square composition, no border. No text, no letters, no numbers, no logos, no interface screenshot.

各圖 Subject 提示詞

- download-collage.png — a pale-blue laptop receiving a chestnut film-frame paper file from a soft caramel cloud, a clear single downward download arrow made of cut paper, a friendly hand ready to collect the file
- project-collage.png — an open chestnut project folder standing beside a powder-blue laptop, three little paper film frames and a cream speech bubble neatly gathered together, showing one project holds files and a conversation
- toolkit-collage.png — a warm chestnut open toolbox holding a pair of caramel editing scissors, a blue film frame, a little cream gear and a paper play triangle, a helpful hand fitting the tools together
- model-collage.png — a tiny friendly caramel paper AI helper arranging three pale-blue paper puzzle pieces into a complete small brain-like shape next to a laptop, a little cut-paper download arrow and a tidy folder, suggesting downloading and preparing a speech model
- transcript-collage.png — a chestnut paper microphone and a short film strip on the left, flowing into a cream sheet with only short blank blue horizontal marks and small clock symbols on the right, suggesting speech becomes text with time positions
- export-collage.png — three small blue and caramel film-frame scraps being joined into one neat short film strip and placed in a chestnut output folder by two gentle paper hands, one small play triangle visible, showing edited video export
