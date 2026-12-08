# Mary Celeste 案件網站素材

圖片素材集中放在這個資料夾。以下已使用你提供的 PDF 第 3 頁所拆分的圖像。PDF 本身沒有標出這些圖像的原始作者、出處或授權；正式發布前請補上來源資訊。

## 目前檔案

| 檔案 | 用途 | 狀態 |
| --- | --- | --- |
| `mary-celeste.png` | 中央船隻插畫 | 已從 PDF 第 3 頁拆分素材擷取 |
| `north-atlantic-map.png` | FIELD NOTE 內的北大西洋地圖 | 已從 PDF 第 3 頁拆分素材擷取；只作視覺參考，不作導航圖 |
| `pushpin-red.png` | 調查板圖釘 | 已從 PDF 第 3 頁拆分素材擷取 |
| `crew-symbol.png` | EVIDENCE 01 船員符號 | 已擷取；裝飾圖示，不是史料影像 |
| `sailing-ship-symbol.png` | EVIDENCE 02 船隻符號 | 已擷取；裝飾圖示，不是史料影像 |
| `lifebuoy-symbol.png` | EVIDENCE 03 救生艇線索符號 | 已擷取；裝飾圖示，不是救生艇照片 |
| `cargo-barrel-symbol.png` | EVIDENCE 04 貨物符號 | 已擷取；裝飾圖示，不是貨物清冊 |
| `weather-symbol.png` | 天氣假說符號 | 已擷取；裝飾圖示 |
| `document-symbol.png` | FIELD NOTE 文件符號 | 已擷取；裝飾圖示，不是航海日誌 |
| 航海日誌／救生艇照片／貨物清冊／司法紀錄 | 證據詳情內的史料圖像 | 尚待提供，網站保留佔位框 |

建議使用清楚的 `.jpg`、`.png`、`.webp` 或 `.svg` 檔名。檔案格式可以不同，請在素材清單中使用你實際採用的檔名。

## 替換或新增圖片

1. 把圖片放進 `assets/`。
2. 在 `assets/manifest.js` 更新對應路徑，例如把 `vessel` 設為 `"assets/mary-celeste.jpg"`。
3. 儲存後重新載入 `index.html`。船圖、地圖及線索詳情中的佔位區會依設定顯示圖片。
4. 為替換後的圖片補上作者／機構、原始來源、授權名稱與署名格式；也可把資訊交給我更新網站的來源索引。

## 圖片欄位

`assets/manifest.js` 內的欄位對應如下：

- `pin`：調查板圖釘
- `vessel`：中央 Mary Celeste 圖像
- `routeMap`：北大西洋航線底圖
- `crewSymbol`、`sailingShipSymbol`、`lifebuoySymbol`、`cargoSymbol`、`weatherSymbol`、`documentSymbol`：調查板裝飾符號
- `shipLog`：航海日誌或船務紀錄
- `lifeboat`：救生艇相關圖像
- `cargoRecord`：貨物／物資相關紀錄
- `courtRecord`：司法紀錄掃描

網站不會搜尋或載入遠端圖片。若新增裝飾符號，請在 `manifest.js` 加入欄位，再在 `index.html` 對應卡片加入 `data-symbol`；若新增詳情圖片，則加入 `data-asset` 欄位與佔位標籤。
