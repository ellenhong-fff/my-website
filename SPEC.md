# Spec: mysite 視覺改版（softr.io 風格）

## Objective
將現有 mysite 的視覺風格改造成接近 softr.io 的現代 SaaS 風格，維持既有頁面結構與文案。目標 70% 神似，非 pixel-level 複刻。

**使用者**：網站擁有者（你），希望擁有專業、清爽、有 SaaS 感的個人網站門面。

**成功長什麼樣**：訪客第一眼感覺「像 softr.io 這類產品網站」——乾淨白底、大標題、藍色 CTA、圓角卡片、充足留白。

## Tech Stack
- 純靜態 HTML / CSS / JS
- Google Fonts: Inter（已引入，維持）
- 無框架、無 build tool

## Commands
- Dev server: `python3 -m http.server 8000`（已在背景執行）
- Preview: `http://localhost:8000`
- 無 build / test / lint

## Project Structure
```
mysite/
├── index.html      → 首頁（hero + features）
├── about.html      → 關於頁
├── style.css       → 唯一樣式表（本次主要改動）
├── script.js       → 現有互動（維持不動）
└── SPEC.md         → 本文件
```

## Code Style
CSS 使用 CSS variables 集中管理 design tokens，class 用語意命名：

```css
:root {
  --color-bg: #ffffff;
  --color-surface: #f7f8fa;
  --color-text: #0b1324;
  --color-muted: #5b6478;
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --radius-md: 10px;
  --radius-lg: 16px;
  --shadow-card: 0 4px 24px rgba(11, 19, 36, .06);
}

.btn-primary {
  background: var(--color-primary);
  color: #fff;
  border-radius: var(--radius-md);
  padding: 14px 22px;
  font-weight: 600;
}
```

**規則**
- 色值走 CSS variables，不散落 hex
- 不用 em dash、註解中文優先
- 保留原有 class 名稱（`.nav` `.hero` `.card` `.features` 等）避免改 HTML

## 視覺 Design Tokens（本次核心）

| Token | 值 | 用途 |
|---|---|---|
| 背景主色 | `#ffffff` | body |
| 次背景 | `#f7f8fa` | features 區塊 |
| 主文字 | `#0b1324` | heading |
| 次文字 | `#5b6478` | 說明文 |
| 主色（CTA） | `#2563eb` | 按鈕、連結 |
| 主色 hover | `#1d4ed8` | 按鈕 hover |
| 卡片圓角 | 16px | `.card` |
| 按鈕圓角 | 10px | `.btn` |
| 陰影 | `0 4px 24px rgba(11,19,36,.06)` | 卡片 |
| H1 字級 | `clamp(40px, 6vw, 72px)` | hero 標題 |
| H1 粗細 | 800 | |
| 字型 | Inter | 全站 |

## 視覺改造項目
1. **Nav**：白底、加底線分隔、logo 維持粗體、右側連結簡潔
2. **Hero**：
   - 移除 `.coin` 裝飾（softr 不用此類元素），或改為淡色漸層背景色塊
   - 大標題置中、字重 800、尺寸放大
   - CTA `.btn-primary` 改藍色、搜尋框風格化（圓角、淺灰邊）
3. **Features**：白底卡片 + 淺陰影 + 圓角，hover 輕微上浮
4. **About 頁**：維持簡潔，套用同樣字型與間距節奏
5. **Footer**：淺灰、小字、置中

## Testing Strategy
純視覺專案，無自動化測試。驗證方式：
- 手動在瀏覽器開 `http://localhost:8000` 比對
- 檢查 index.html 與 about.html 一致性
- 檢查視窗縮放至 375px 寬不爆版

## Boundaries
- **Always**
  - 只動 `style.css`（及必要時微調 HTML class）
  - 保留既有 HTML 結構與文案
  - 用 CSS variables 管理色票
- **Ask first**
  - 新增第三方 CSS/JS 資源
  - 更動 HTML 結構或文案
  - 新增頁面或檔案
- **Never**
  - 導入框架或 build tool
  - 刪除 `script.js` 現有功能
  - 移除 about.html 或 index.html

## Success Criteria
- [ ] 首頁 hero 一眼看起來像 SaaS 產品頁（白底、大標、藍 CTA）
- [ ] Features 卡片呈淺陰影圓角風格
- [ ] 兩頁視覺一致（字型、色票、間距系統相同）
- [ ] 375px 寬手機尺寸可讀、不爆版
- [ ] 你看完說「OK 夠像了」

## Open Questions
無，已確認。
