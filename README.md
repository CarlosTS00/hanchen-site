# 漢晨顧問官網（Astro）

測試站專案。所有頁面為靜態網頁，沒有資料庫，部署後不需要維護伺服器。

## 一、把測試站放上網路（約 15 分鐘）

### 步驟 1：上傳到 GitHub
1. 登入 GitHub，右上角按「+」→ **New repository**。
2. Repository name 輸入 `hanchen-site`（可自訂），選 **Private**（私人）或 Public 皆可，**不要**勾選 README，按 **Create repository**。
3. 在新頁面點 **uploading an existing file**。
4. 把本壓縮檔**解壓縮後資料夾裡的所有檔案**（包含隱藏的 `.github` 資料夾）拖進去，按 **Commit changes**。
   - 注意：是拖「資料夾裡面的內容」，不是拖整個資料夾；macOS 若看不到 `.github`，在 Finder 按 Command＋Shift＋「.」顯示隱藏檔。
   - 若拖拉時 `.github` 資料夾沒上傳，改用步驟 2 的 Cloudflare Pages 即可，不影響。

### 步驟 2：選一種方式部署（二選一）

**方式 A：Cloudflare Pages（建議）**
1. 登入 Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，授權並選 `hanchen-site`。
2. Framework preset 選 **Astro**；Build command：`npm run build`；Build output directory：`dist`。
3. 展開 **Environment variables**，新增 `NODE_VERSION`，值填 `22`。
4. 按 **Save and Deploy**，完成後會得到 `https://hanchen-site-xxx.pages.dev`。
5. 可選：到專案的 **Settings → Environment variables** 新增 `SITE_URL`，值填上面那個網址（讓 canonical 網址正確）。

**方式 B：GitHub Pages**
1. 儲存庫 **Settings → Pages**，Source 選 **GitHub Actions**。
2. 回到 **Actions** 頁籤，等 *Deploy to GitHub Pages* 跑完（第一次約 1 至 2 分鐘）。
3. 網址為 `https://你的帳號.github.io/hanchen-site/`。
4. 儲存庫若為 Private，GitHub Pages 需要付費方案；免費帳號請用 Public，或改用方式 A。

### 之後如何更新
在 GitHub 直接編輯檔案並 **Commit**，網站會自動重新部署（約 1 分鐘）。

## 二、專案結構與如何改內容

| 位置 | 用途 |
|---|---|
| `src/content-html/*.html` | **各頁面的內容**（文字、表格、圖片）。改文案就改這裡 |
| `src/pages/` | 每個網址對應一個檔案，只放頁面標題（title）與說明（description） |
| `src/layouts/Layout.astro` | 共用的頁首、導覽列、頁尾 |
| `src/styles/global.css` | 全站配色與版面（深藍、橘色、亮／暗色模式） |
| `src/config.ts` | 測試站開關（是否 noindex、是否顯示預覽橫幅） |
| `public/images/` | 照片與圖片 |

內容檔中的連結請用 `%BASE%/網址/` 格式，例如 `%BASE%/contact/`，這樣放在子路徑（GitHub Pages）也不會壞掉。

目前網址：`/`、`/about/`、`/services/iso-9001/`、`/services/iso-14001/`、`/services/iso-45001/`、`/services/iatf-16949/`、`/services/process-optimization/`、`/news/`（最新消息：各標準的改版說明）、`/news/iso-9001-2026-transition/`、`/news/iso-14001-2026-transition/`、`/news/iso-45001-2027-revision/`、`/news/iatf-16949-revision/`、`/column/`（專欄：深入分析與說明）、`/column/ims-integration/`、`/contact/`、`/privacy/`（待補）。

**內容分工**：服務頁放穩定的介紹；最新消息放改版說明與時效資訊；專欄放深入分析。各服務頁預計加入「產業實績與經驗」，範本在 `src/content-html/_snippet-industry-experience.html`，貼到該頁「常見問題」之前即可（客戶資訊須經同意）。

## 企業識別（已套用）
- 色彩：漢水深藍 #1F4E6B、晨曦琥珀 #E39A3B、灰藍水光 #5E7F93、晨霧米白 #F6F1E8、墨色 #22303A（定義在 `src/styles/global.css` 最上方）。
- 字體：標題用思源宋體 Bold（Noto Serif TC），內文用思源黑體（Noto Sans TC）。
- 標誌：頁首與頁尾使用內嵌的標誌圖形（`src/layouts/Layout.astro`），原始檔放在 `public/brand/`。
- 品牌標語「陪伴起步，標準長流。」見 `src/config.ts`。
- 識別手冊的正式名稱為「漢晨有限公司」，網站目前使用「漢晨顧問有限公司」，請確認後統一。

## 三、已知待辦
- 電話、Email、LINE、統編、地址皆為「待補」。**地址我已從公開頁面移除**，確認要公開後再補上。
- 隱私權政策頁面為占位頁（已設 noindex）。
- 聯絡表單尚未加入。
- 稽核員資格、ISO 14001／45001 內容的條文細項，請取得正式標準後校對。

## 四、正式上線檢查
1. `src/config.ts`：`NOINDEX` 改為 `false`、`SHOW_PREVIEW_BANNER` 改為 `false`。
2. `public/robots.txt`：改為 `User-agent: *` 與 `Allow: /`，並加入 `Sitemap: 你的網址/sitemap-index.xml`。
3. 安裝 sitemap：`npx astro add sitemap`。
4. 設定正式網域，並將 `SITE_URL` 改為正式網址。
5. 補齊聯絡資料、統編、隱私權政策；移除占位頁的 noindex。
6. 到 Google Search Console 驗證網站並提交 sitemap。

## 五、本機預覽（選用）
需要 Node.js 22.23.4 以上：
```
npm install
npm run dev
```
