# 設定與部署

## 需求

- 現代瀏覽器（支援 `<dialog>`、SVG 與 Web Audio API）。
- 本機預覽可使用 Python 3；不需要安裝 npm dependencies。
- GitHub Pages 用於公開託管時，repository 必須允許 Pages 發佈。

## 本機預覽

在 repository 根目錄執行以下任一方式：

```powershell
python -m http.server 4173
```

瀏覽 `http://localhost:4173/`。遊戲進度只存在目前頁面記憶體；重新整理會重新開始。瀏覽器通常只允許使用者操作後啟動聲音，請先按「翻開日記」。

## GitHub Pages

1. 將 repository 推送到 GitHub。
2. 進入 **Settings → Pages**。
3. 在 **Build and deployment** 選擇 **Deploy from a branch**。
4. 選擇部署分支（通常為 `main`）及 `/ (root)`，再按 **Save**。
5. 在 **Actions** 確認 Pages workflow 完成；部署網址通常為 `https://<OWNER>.github.io/<REPOSITORY>/`。

網站採用根目錄相對資源路徑（`styles.css`、`audio.js`、`art.js`、`story.js`、`script.js`、`audio/`、`images/`），部署時請一併保留媒體資料夾。可部署在 GitHub Pages 專案子路徑，不需要寫死網域或帳號。自訂網域需另外依 GitHub Pages 設定 DNS 與 HTTPS。

## 更新靜態資源快取

瀏覽器可能會繼續使用舊的 CSS／JavaScript。修改遊戲資源時，同步更新 `index.html` 中 stylesheet 和 script 的 `?v=` 版本字串。版本值可使用發布日期或版本號，所有資源使用相同值，部署後可用無痕視窗或重新整理確認新版本。

## 劇情與名單編輯

- 劇情、結局路線、家書、物件資料與片尾名單：`story.js`。
- 場景 SVG、熱點座標、視窗互動區：`art.js`。
- 互動流程、對話框、快捷鍵、分頁與片尾：`script.js`。
- 音效合成、情緒音樂、聲音開關：`audio.js`。
- 畫面元素與靜態資源版本：`index.html`。
- 版面及視覺樣式：`styles.css`。

新增劇情節點時，確認 `NODES` 中選項的 `next` 都指向有效節點，並確認節點熱點 ID 存在於 `ITEMS` 與對應場景位置設定。內容更動後，至少走過所有分支、信件、書頁、回顧和結局。

## 常見問題

**畫面沒有更新**：確認 Pages 的 Actions 部署成功；遞增 `index.html` 的資源 `?v=`，再使用無痕視窗測試。

**沒有聲音**：先按「翻開日記」啟用瀏覽器音訊，再確認「聲音」按鈕顯示開啟。部分瀏覽器或裝置可能限制背景播放。

**中文字型不同**：網頁字型由 Google Fonts 載入。離線或網路受限時會退回系統字型，不影響遊戲流程。

**直接開啟 HTML 無法正常操作**：以本機 HTTP 靜態伺服器預覽，不需後端服務。
