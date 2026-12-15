# 雨落臺南｜家書裡的名字

一款以臺灣歷史為背景的繁體中文互動敘事遊戲。玩家從淑子的日記與家書出發，經由選項走進不同劇情支線，並透過拆信、寫信、翻書、彈琴與調查場景物件，拼起一個家庭在白色恐怖時期等待消息的日子。

**線上遊玩：** <https://webberliang.github.io/web-game/>

## 遊戲特色

- 手機優先的響應式介面，含原創 SVG 場景和剪紙感選項。
- 劇情選擇會改變支線與三種結局。
- 可探索場景物件、閱讀信件、翻閱書頁、彈奏鋼琴（也可自動演奏）與查看選擇回顧。
- 手機上以貼底可捲動書頁閱讀史料，照片可橫向瀏覽並點擊放大。
- Web Audio 即時合成雨聲與互動音效，並依劇情切換附檔氛圍配樂；可在遊戲中關閉聲音。
- 純靜態網站，無需安裝套件、建置工具、伺服器端程式或 Claude Artifact 執行環境。

## 本機執行

可直接以瀏覽器開啟 `index.html`。若瀏覽器限制本機檔案功能，請在專案根目錄啟動靜態伺服器：

```powershell
python -m http.server 4173
```

接著開啟 <http://localhost:4173/>。

## 部署到 GitHub Pages

1. 將專案推送至 GitHub repository。
2. 在 repository 開啟 **Settings → Pages**。
3. 選擇 **Deploy from a branch**，指定 `main` 分支及 `/ (root)` 資料夾後儲存。
4. 等待 Pages 工作完成，網址會是 `https://<OWNER>.github.io/<REPOSITORY>/`；自訂網域則依 Pages 設定。

專案檔案使用相對路徑，不依賴特定帳號或 repository 名稱。詳細設定、更新與疑難排解請看 [`SETUP.md`](SETUP.md)。

## 專案檔案

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 遊戲畫面、書本／信件／鋼琴／回顧對話框 |
| `styles.css` | 手機優先排版、場景效果與互動介面 |
| `script.js` | 遊戲流程、選項、物件互動、回顧與結局 |
| `story.js` | 劇情節點、選項分支、信件、物件內容與片尾名單 |
| `art.js` | 原創 SVG 場景與物件位置 |
| `audio.js` | Web Audio 音效合成、情緒配樂與聲音控制 |
| `audio/` | 依劇情情緒播放的背景音樂 |
| `images/` | 劇情物件與場景使用的史料圖片 |
| `CHANGELOG.md` | 版本更新紀錄 |
| `SETUP.md` | 本機設定、GitHub Pages 部署與維護說明 |

## 驗證

此專案沒有外部 npm 套件或建置步驟。提交前可檢查 JavaScript 語法：

```sh
node --check audio.js
node --check art.js
node --check story.js
node --check script.js
```

再以本機靜態伺服器走訪不同分支、信件與物件互動、回顧介面及結局。

## 編輯前注意

- 片尾名單目前使用「日記遊戲小組」作為待替換名稱；請在 `story.js` 的 `CREDITS` 填入實際貢獻者。
- 劇本註記最後一封信為暫定草稿；公開前請依報告／史料確認內容。
- `audio/` 的情緒配樂會在缺少音檔時改用合成配樂；雨聲與互動音效以 Web Audio 合成。Google Fonts 僅用於字型美化，載入失敗時會使用系統字型。
- 公開前請補齊 `images/` 史料圖片的典藏來源，以及配樂的作曲者／授權資訊。
- 故事以原創場景和敘事呈現；沒有使用《返校》或其他商業遊戲素材。

## 版本紀錄

查看 [`CHANGELOG.md`](CHANGELOG.md)。
