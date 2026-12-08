---
name: 書架（EPUB 閱讀器）
description: 文庫本與栞——書站在層板上、繫著書腰，正在讀的那本垂著一條朱色書籤帶。
colors:
  ground: "#f4f4f2"
  paper: "#ffffff"
  ink: "#1c1c1e"
  ink-2: "#5f5f64"
  line: "#e2e2de"
  shelf: "#d8d4cc"
  shu: "#c63d22"
  shu-ink: "#ffffff"
  obi-paper: "#fbfaf7"
  slip: "#f8f6f1"
  sepia-ground: "#ebe1ca"
  sepia-paper: "#f4ecd8"
  sepia-ink: "#4a3a2a"
  sepia-shu: "#ad3c1c"
  night-ground: "#131313"
  night-paper: "#1b1b1b"
  night-ink: "#e4e2de"
  night-shu: "#e8664a"
  night-obi-paper: "#cfccc5"
  night-obi-done: "#3b3b3d"
  cloth-navy: "#24384f"
  cloth-brick: "#7b2f2a"
  cloth-pine: "#2f5a4e"
  cloth-wisteria: "#55467a"
  cloth-ochre: "#8a6326"
  cloth-charcoal: "#3b3b3d"
  cloth-teal: "#1f5f74"
typography:
  shelf-heading:
    fontFamily: "Songti TC, Noto Serif TC, Source Han Serif TC, serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
  feature-title:
    fontFamily: "Songti TC, Noto Serif TC, Source Han Serif TC, serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.35
  book-title:
    fontFamily: "Songti TC, Noto Serif TC, Source Han Serif TC, serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.45
  body:
    fontFamily: "system-ui, -apple-system, PingFang TC, Noto Sans TC, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  control:
    fontFamily: "system-ui, -apple-system, PingFang TC, Noto Sans TC, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "system-ui, -apple-system, PingFang TC, Noto Sans TC, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  obi:
    fontFamily: "system-ui, -apple-system, PingFang TC, Noto Sans TC, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  sheet: "16px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  shelf-gap: "28px"
  lg: "36px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.shu}"
    textColor: "{colors.shu-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "40px"
  button-quiet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "40px"
  icon-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    size: "40px"
  segmented:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.md}"
    padding: "3px"
  segmented-option-checked:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "34px"
  obi-new:
    backgroundColor: "{colors.obi-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.obi}"
  obi-reading:
    backgroundColor: "{colors.shu}"
    textColor: "{colors.shu-ink}"
    typography: "{typography.obi}"
  obi-done:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.obi}"
  panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  dialog:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: 書架（EPUB 閱讀器）

## Overview

文庫本與栞。書庫是一面書架：每本書以文庫本比例（105:148）站在帶陰影的層板上，下緣繫著書腰顯示讀到哪；正在讀的那本在「繼續閱讀」帶裡垂著一條朱色的栞。閱讀頁只剩文字，工具列在需要時才出現，頂端那條栞是收起狀態下唯一的入口。

這是 Read／Operate 介面：熟悉、可靠、不炫技。書的世界（書封、書腰、栞、層板）負責溫度，介面元件保持安靜，不把書庫做成後台的檔案列表。

## Colors

色彩策略：Restrained。中性底色＋一個朱色。

### Primary
- **朱（shu）**：只用在三個地方：栞、書腰的「閱讀中」狀態與進度條、主要動作按鈕。夜讀時換成較亮的 `night-shu`，按鈕字改深色。

### Neutral
- **ground**：書架地，中性淺灰（不是米色紙）。
- **paper**：閱讀面、面板、「繼續閱讀」帶。
- **ink / ink-2**：主文字與次要文字；ink-2 在 ground 上仍維持 4.5:1 以上。
- **line / shelf**：分隔線與層板。

### 布面色（cloth）
沒有封面的書，依書名雜湊從七個布面色挑一個，做成平面的文庫本封面。只用在自動產生的封面。

### Named Rules
- **一點朱**：朱色不當裝飾；畫面上出現朱色，就代表那是「你的進度」或「你可以按的主要動作」。
- **三種底色同一套 token**：白紙／書皮／夜讀切換的是整套 token（`[data-theme]`），書架與閱讀頁一起換，iframe 的 `color-scheme` 必須跟外層一致。

## Typography

書名用系統明體（Songti TC／Noto Serif TC），介面用系統黑體。比例收斂（1.15–1.2），以字重和明／黑對比分層，不靠超大字級。

### Hierarchy
- `shelf-heading`：頁面標題「書架」，手機縮到 24px。
- `feature-title`：繼續閱讀的書名，手機縮到 19px。
- `book-title`：書架上的書名，最多兩行，手機縮到 14px。
- `body`／`label`：介面內文與欄位標籤。
- `control`：分段選項、步進器數值、toast、讀到哪一章、空狀態說明這類次要介面文字。
- `obi`：書腰文字，加寬字距、等寬數字。

### Named Rules
- **書名用明體，按鈕用黑體**：明體只給書的名字和面板標題，任何控制項都不用明體。
- **數字等寬**：百分比、書數一律 `font-variant-numeric: tabular-nums`。

## Layout

- 書架內容寬度上限 1120px，左右 24px（手機 16px）。
- 書架是 `auto-fill` 網格：桌機欄寬至少 128px、欄距 28px；手機至少 92px、欄距 18px。層板是每格往左右各延伸半個欄距的條帶，相鄰的接成一整條。
- 「繼續閱讀」是滿版的紙色帶（上下細線），不是卡片。
- 閱讀頁：書本內容全螢幕，上 56px／下 64px 的工具列疊在 foliate 的 64px 邊界上，收起時文字不移動。
- 斷點：640px。窄螢幕時排版設定變成底部抽屜。

## Elevation & Depth

深度只來自「書是實體物件」：書封投影、層板投影、浮出的面板。都帶位移與柔和模糊，沒有零位移的光暈。

### Shadow Vocabulary
- 書封：`0 1px 2px rgba(0,0,0,.14), 0 8px 16px -8px rgba(0,0,0,.35)`；滑過時書往上抽 8px，投影拉長。
- 層板：`0 8px 12px -6px` 的暖色陰影。
- 面板：`0 16px 48px -16px rgba(0,0,0,.35)`。

### Named Rules
- **不假造質感**：書封是平面印刷色，不用 CSS 漸層模擬布紋、折痕或浮雕。

## Shapes

- 書封：`1px 3px 3px 1px`，書背那側幾乎直角。
- 按鈕與分段選項：6px；圖示按鈕與分段容器：8px；面板：12px；手機抽屜上緣：16px。
- 栞：14px 寬的帶子，下端是燕尾缺口（clip-path）。這是本系統唯一的裝飾形狀，也用在目次的「目前章節」標記，以及橫放成「繼續閱讀」按鈕的右端。

## Components

### Buttons
- 主要按鈕：朱底白字、40px 高、6px 圓角、字重 600，hover 加深 14%，按下時下移 1px。
- 次要按鈕（quiet）：紙色底、細線框，尺寸同主要按鈕。書架有書時「加入書籍」退成次要，朱色留給「繼續閱讀」；空書架時它是唯一的主要動作。
- 「繼續閱讀」按鈕：一段橫放的栞，46px 高、16px 字、右端燕尾缺口、尾端一個 › 箭頭，hover 時箭頭前推 3px。朱底畫在 `::before` 再用 clip-path 剪，焦點框才不會被剪掉。
- 圖示按鈕：40px 方形、透明底，hover 淡墨底。圖示是 24px 格、1.75 線寬的描邊 SVG（`#i-*` sprite），不用 Unicode 字元代替。

### Inputs / Fields
- 排版設定一律用分段選項（radio），讓所有選擇攤開可見，不藏在下拉選單裡。選中的那格浮起成紙色。
- 設定面板書架與閱讀頁共用一個（`#settings`），欄位用 `data-scope` 標出只在哪一頁出現：
  - 閱讀頁（排版鈕 Aa）：文字（字級／行距／邊距／字體）｜版面（底色／方向／翻頁）｜鍵盤說明。
  - 書架（頁首的設定鈕，滑桿圖示）：底色、語言｜保存。
  - 組與組之間一條細線。語言選項用各自的語言寫（繁體中文／简体中文／日本語／English），排成兩列，切換即時生效，不重新載入。
- 字級用步進器（A − 100% + A），到 70%／200% 時那一側變淡（`aria-disabled`，焦點不會被踢掉）。
- 底色選項直接用各自的底色和字色當色票。

### Dialog
- 只用在需要停下來確認的事：目前有「保存在這台裝置／不再保存」與「從書架刪除」。紙色底、12px 圓角、面板同款投影，背後 30% 黑遮罩。
- 標題用明體 18px，說明用 ink-2；按鈕靠右，「取消」是次要按鈕、確認是主要按鈕。預設焦點在「取消」，Esc 等同取消。
- 從設定面板打開時，關閉後把面板開回來、焦點放回原本的選項。
- 刪除確認後，焦點移到原位置的下一本（刪的是最後一本就移到前一本）。

### 保存
- 預設不保存：書只在這個分頁的記憶體裡。書架標題下方有一行 ink-2 小字說明，後面接一個底線文字按鈕「保存在這台裝置…」；保存後這行消失。
- 空書架的說明文字也依是否保存換一句。

### Navigation
- 閱讀頁：點畫面左右三成翻頁，點中間叫出／收起工具列；翻頁時工具列自動收起，捲動模式下自己捲動也會收起。
- 鍵盤：← → 依畫面左右翻頁；空白鍵、PageDown／Shift＋空白鍵、PageUp 依閱讀順序翻頁；Esc 切換工具列；工具列收起時按 Tab 會先叫出工具列；F 切換全螢幕。
- 開書會推一筆瀏覽紀錄：瀏覽器返回鍵、手機返回手勢與「回書架」按鈕是同一件事，都回到書架。
- 目次是從左側滑入的抽屜，打開時有遮罩；點遮罩、按 Esc、按 ✕ 或選章節都會關閉。

### 書腰（Signature）
貼在書封下緣 17% 的帶子：「未讀」米白、「讀到 N%」朱色、「讀完」墨黑。這是書架上唯一的進度表示，不再另外放百分比徽章；「繼續閱讀」帶也只用一行文字寫讀到哪，不另加進度條。夜讀時米白壓暗成 `night-obi-paper`，墨黑改成炭灰 `night-obi-done`，免得融進地色。

### 栞（Signature）
- 「繼續閱讀」的書封後面垂一條栞，滑過時會輕輕擺動（整個介面唯一的編排動畫）。
- 閱讀頁頂端也有一條栞：工具列收起時垂下，點它叫回整個工具列（目次從工具列進）；工具列出現時它收進去，也退出 Tab 順序。

## Do's and Don'ts

### Do:
- 讓閱讀頁回到只剩文字的狀態，工具列在需要時才出現。
- 新增的狀態或標記沿用書的語彙（書腰、栞、層板），朱色只標記進度與主要動作。
- 蓋在書本 iframe 上的浮層，要有一層真正的遮罩元素接住點擊（popover 的 `::backdrop` 擋不住點擊，會穿進 iframe）。

### Don't:
- 不要把書庫做成檔案列表或卡片網格，不要在書封外再加百分比徽章或圓環。
- 不要用 CSS 假造紙紋、布紋、木紋。
- 不要在標題上方放小字 kicker，也不要用 emoji 或 Unicode 字元充當圖示。
- 不要讓收起的工具列還能被 Tab 聚焦。
- 不要用降透明度表達「次要」：圖示至少 3:1、文字至少 4.5:1，三種底色都要過。
- 不要只靠背景色或陰影表達狀態：Windows 高對比會把它們蓋掉，選中、栞、閱讀中書腰在 `forced-colors` 下改用系統色或外框。
