/*
 * Images are managed here so asset paths do not have to be edited in the page.
 * Put supplied, licensed files in this folder, then change null to their relative
 * path (for example: "assets/mary-celeste.jpg"). Keep source and license notes
 * in assets/README.md.
 */
window.CASE_ASSETS = {
  pin: "assets/pushpin-red.png",
  vessel: "assets/mary-celeste.png",
  routeMap: "assets/north-atlantic-map.png",
  crewSymbol: "assets/crew-symbol.png",
  documentSymbol: "assets/document-symbol.png",
  lifebuoySymbol: "assets/lifebuoy-symbol.png",
  sailingShipSymbol: "assets/sailing-ship-symbol.png",
  weatherSymbol: "assets/weather-symbol.png",
  cargoSymbol: "assets/cargo-barrel-symbol.png",
  shipLog: null,
  lifeboat: null,
  cargoRecord: null,
  courtRecord: null
};

window.CASE_ASSET_LABELS = {
  vessel: { title: "Mary Celeste 船隻插畫", request: "目前採用你提供的 PDF 第 3 頁拆分素材；原始圖片出處／授權請補入來源索引。" },
  routeMap: { title: "北大西洋海圖", request: "目前採用你提供的 PDF 第 3 頁拆分素材；此圖作為視覺參考，非精確導航海圖。" },
  crewSymbol: { title: "船員圖示", request: "PDF 第 3 頁拆分圖示，僅作線索卡裝飾，不代表史料影像。" },
  documentSymbol: { title: "文件圖示", request: "PDF 第 3 頁拆分圖示，僅作備忘錄裝飾。" },
  lifebuoySymbol: { title: "救生圈圖示", request: "PDF 第 3 頁拆分圖示，代表救生艇線索，不是該船實物照片。" },
  sailingShipSymbol: { title: "帆船圖示", request: "PDF 第 3 頁拆分圖示，僅作船況卡裝飾。" },
  weatherSymbol: { title: "天氣圖示", request: "PDF 第 3 頁拆分圖示，僅作歷史假說卡裝飾。" },
  cargoSymbol: { title: "貨物圖示", request: "PDF 第 3 頁拆分圖示，僅作物資線索卡裝飾。" },
  shipLog: { title: "航海日誌或船務紀錄", request: "可讀取日期與航行資訊的文件掃描；請附檔案來源與可公開使用說明。" },
  lifeboat: { title: "救生艇線索圖像", request: "與原船救生艇或同時代船艇有關的已授權圖像；避免用示意圖冒充史物。" },
  cargoRecord: { title: "貨物／物資清單圖像", request: "貨單、貨物清冊或相關文件掃描；請提供可核對的出處。" },
  courtRecord: { title: "司法紀錄掃描", request: "1873 年打撈裁定或相關證詞頁面；請附檔案館、館藏編號與使用條件。" }
};
