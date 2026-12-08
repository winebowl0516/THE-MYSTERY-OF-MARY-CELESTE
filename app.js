(() => {
  const assets = window.CASE_ASSETS || {};
  const assetLabels = window.CASE_ASSET_LABELS || {};
  const backdrop = document.getElementById('file-backdrop');
  const dialog = document.getElementById('file-dialog');
  const titleNode = document.getElementById('dialog-title');
  const contentNode = document.getElementById('dialog-content');
  const closeButton = document.getElementById('close-dialog');
  const returnButton = document.getElementById('return-board');
  let previousFocus = null;

  document.querySelectorAll('[data-pin]').forEach((pin) => {
    if (assets.pin) pin.src = assets.pin;
  });
  document.querySelectorAll('[data-image]').forEach((placeholder) => {
    const key = placeholder.dataset.image;
    if (!assets[key]) return;
    const label = assetLabels[key] || { title: 'Mary Celeste 圖片' };
    const image = document.createElement('img');
    image.className = 'asset-mounted-image';
    image.src = assets[key];
    image.alt = label.title;
    placeholder.replaceWith(image);
  });
  document.querySelectorAll('[data-symbol]').forEach((symbol) => {
    const path = assets[symbol.dataset.symbol];
    if (!path) return;
    symbol.src = path;
  });

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function imageBlock(key, size = '') {
    const label = assetLabels[key] || { title: '待提供的圖片素材', request: '請提供圖片來源與授權資訊。' };
    const path = assets[key];
    if (path) {
      return `<figure class="image-figure"><img src="${escapeHtml(path)}" alt="${escapeHtml(label.title)}"><figcaption>${escapeHtml(label.title)} · 請於來源索引補上出處及授權</figcaption></figure>`;
    }
    return `<div class="image-placeholder" data-size="${escapeHtml(size)}" role="img" aria-label="圖片佔位：${escapeHtml(label.title)}"><span class="placeholder-mark" aria-hidden="true">IMAGE<br>NEEDED</span><strong>${escapeHtml(label.title)}</strong><small>${escapeHtml(label.request)}</small></div>`;
  }

  const evidence = {
    'evidence-01': {
      eyebrow: 'EVIDENCE 01 · PEOPLE', title: '船上沒有船員', image: 'shipLog',
      summary: 'PDF 成品記錄船長、船員與船長一家都不在船上，並稱乘船者共 10 人。這是目前版面所列的案件線索；原作未附可定位的書目或檔案頁碼。',
      detail: '船上無人，能確認的是發現時的狀態；它本身不能證明乘船者為何離開、去了哪裡，或是否在同一時間離船。',
      note: '待核對：船上人數、船員與家屬名單、發現時證詞。'
    },
    'evidence-02': {
      eyebrow: 'EVIDENCE 02 · VESSEL', title: '船隻仍然漂浮', image: 'shipLog',
      summary: '原作記載 Mary Celeste 被發現時仍在海上漂流，船沒有沉沒。',
      detail: '這描述的是發現當下的船況。僅憑船仍漂浮，無法推定海況、船員是否曾遇到危險，或離船時的具體情形。',
      note: '待核對：發現位置、船況描述、發現者 Dei Gratia 船員的證詞。'
    },
    'evidence-03': {
      eyebrow: 'EVIDENCE 03 · BOAT', title: '救生艇消失', image: 'lifeboat',
      summary: '原作把「船上的救生艇消失」列為線索。若此記載經原始紀錄核實，它可以支持有人離開母船的可能性。',
      detail: '它不能單獨說明誰搭乘、何時離開、救生艇後來發生什麼事。這條線索也不能證明所有乘船者都登上同一艘艇。',
      note: '待核對：原始證詞對救生艇、附屬小艇或其他船具的具體稱呼與狀態。'
    },
    'evidence-04': {
      eyebrow: 'EVIDENCE 04 · SUPPLIES', title: '物資仍有留存', image: 'cargoRecord',
      summary: '原作記載發現時船上仍有部分物資與貨物，並以船艙酒精蒸氣作為一項歷史假說的背景。',
      detail: '目前沒有附上完整貨單、貨物狀態清冊或船艙檢查紀錄，因此網站不把貨物數量、損耗比例或蒸氣狀態寫成已核實事實。',
      note: '待核對：貨物清單、船艙紀錄，以及酒精貨物的裝載與狀態資料。'
    }
  };

  const hypotheses = {
    'hypothesis-01': {
      eyebrow: 'HISTORICAL HYPOTHESIS 01', title: '天氣與海象',
      overview: '假說：惡劣海況或突發海象可能使乘船者判斷離開母船較安全。這是解釋方向，並非已確認的事實。',
      supports: ['船隻後來被記錄為漂流狀態，乘船者不在船上。這種情況與緊急離船相容，但不能證明惡劣天氣曾發生。', '原作未提供航海日誌中的天氣、海況或船體受損條目。'],
      against: ['目前沒有附上可核對的同期氣象紀錄或證詞，證明離船時有足以迫使全員離船的風暴。', '缺少這類記錄不能反證天氣平穩，只表示證據尚未提供。']
    },
    'hypothesis-02': {
      eyebrow: 'HISTORICAL HYPOTHESIS 02', title: '船艙酒精蒸氣',
      overview: '假說：船上酒精貨物的蒸氣可能引發擔憂，使乘船者暫時離開。PDF 將此列為可能解釋，沒有把它證明為事故原因。',
      supports: ['原作把酒精蒸氣列為假說背景；若貨物與船艙狀況經紀錄核實，這可作為調查方向。'],
      against: ['尚未提供貨艙檢查、蒸氣、爆燃或船員反應的原始紀錄。', '即使曾有氣味或擔憂，也不能單獨證明發生爆炸，或確定全員因此離船。']
    },
    'hypothesis-03': {
      eyebrow: 'HISTORICAL HYPOTHESIS 03', title: '其他突發意外',
      overview: '「其他突發意外」是保留未知可能性的總稱，並非一項具體、可由現有資料檢驗的事件主張。',
      supports: ['船上無人、救生艇不在船上等摘要線索，仍無法指出唯一原因；因此不能排除目前未能辨識的意外。'],
      against: ['沒有一份已附來源的紀錄指認某個特定突發事件。', '假說過於寬泛，不能以可能性取代證據，也沒有足夠內容形成可比較的支持與反證。']
    }
  };

  function evidenceView(item) {
    return `${imageBlock(item.image)}<span class="fact-label">PDF 所載線索 · 原始出處待核對</span><p>${escapeHtml(item.summary)}</p><h3>線索能說明什麼</h3><p>${escapeHtml(item.detail)}</p><p class="citation-note">${escapeHtml(item.note)}</p>`;
  }

  function hypothesisView(item) {
    return `<span class="inference-label">未經證實的歷史假說</span><p>${escapeHtml(item.overview)}</p><h3>可能支持的線索</h3><ul>${item.supports.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul><h3>限制與反向線索</h3><ul>${item.against.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul><p class="citation-note">這些項目是根據目前提供的摘要整理出的比較方向，不代表已有完整原始證據。取得來源後應逐條補上書目與頁碼。</p>`;
  }

  function fieldNoteView() {
    return `<span class="fact-label">日期取自已提供的 PDF · 待原始史料核對</span>
      <div class="timeline" aria-label="案件航行時間線">
        <div class="timeline-item"><span class="timeline-date">1872 / 11 / 07</span><strong>自紐約出航</strong><p>日期與起點依 PDF 成品記載。</p></div>
        <div class="timeline-item"><span class="timeline-date">DATE TO VERIFY</span><strong>最後航海日誌日期</strong><p>目前提供的 PDF 未列出此日期，待船務紀錄或證詞確認。</p></div>
        <div class="timeline-item"><span class="timeline-date">1872 / 12 / 04</span><strong>Dei Gratia 發現空船</strong><p>日期依 PDF 成品記載；發現位置尚需來源核對。</p></div>
      </div>
      <h3>航線探索</h3><p>按路段查看目前可呈現的航行資訊。路線圖底圖尚待提供；本示意僅呈現 PDF 標示的紐約與亞速群島附近，不代表精確航海軌跡。</p>
      <div class="route-explorer" role="img" aria-label="示意路線：紐約至亞速群島附近，非精確海圖">
        <div class="route-labels"><span>北大西洋 · 示意航段</span><span>ROUTE 01</span></div>
        <div class="route-track"><span class="route-stop start">紐約</span><span class="route-stop mid">亞速群島附近</span></div>
        <div class="route-labels"><span>出航地</span><span>發現海域概稱</span></div>
        ${imageBlock('routeMap')}
        <p class="route-disclaimer">非比例尺、非導航圖；精確位置、航向及中途紀錄待可靠地圖與原始紀錄核實。</p>
      </div>
      <h3>乘船者</h3><p>PDF 記載乘船者共 10 人。人員名單與職務目前沒有附上來源，待原始名冊或證詞補齊。</p>`;
  }

  function conclusionView() {
    return `<span class="pending-label">CASE STATUS: UNSOLVED</span><p>目前能整理的是一段有日期線索、船況摘要與多種可能解釋的歷史事件；乘船者為何離開 Mary Celeste，並沒有在本網站已取得的資料中得到確切答案。</p><h3>可先視為 PDF 摘要記載的項目</h3><ul><li>1872/11/07 自紐約出航。</li><li>1872/12/04 由 Dei Gratia 發現空船。</li><li>船上無人、救生艇不在船上、部分物資與貨物留存。</li></ul><h3>仍未解答</h3><ul><li>乘船者何時、為何離船，最後去了哪裡。</li><li>救生艇與母船分離的具體經過。</li><li>天氣、酒精蒸氣或其他事件是否與離船有關。</li></ul><p class="citation-note">以上線索來自提供的資訊圖表摘要；其來源欄尚未列出可查證的書目或檔案頁碼。因此此頁將事件細節標示為待核對，而不把任何假說寫成定論。</p>`;
  }

  function sourcesView() {
    return `<p>本頁先以已提供的資訊圖表為視覺與摘要內容的來源。其來源欄只有「資料圖表期末資料來源」的概稱，尚不足以讓讀者追查每項史實或圖片。</p>
      <div class="source-entry"><strong>使用者提供的《期末資訊圖表 (2).pdf》</strong><p>第 1 頁用於版面、線索標題與摘要日期參考；第 3 頁拆分出的船圖、地圖、圖釘與線索符號已用於網站。PDF 未附原圖作者、原始出處或授權，也未附可定位的史料書目，這些資料仍待補充。</p></div>
      <div class="source-entry"><strong>歷史事件與乘船者名單</strong><p>請補充原始航海日誌、航運資料或同時代證詞的館藏／書名、日期、頁碼或網址。</p></div>
      <div class="source-entry"><strong>船況、救生艇、貨物與發現紀錄</strong><p>可優先提供 1873 年相關打撈司法紀錄或可靠檔案版本；正式案名、館藏編號與頁碼待檢索核對。</p></div>
      <div class="source-entry"><strong>圖片與插畫授權</strong><p>船隻、歷史地圖、日誌、救生艇或貨物圖像，請逐項提供作者／機構、來源網址或館藏編號、授權名稱及必要署名格式。</p></div>
      <div class="source-entry"><strong>目前仍待提供的史料影像</strong><p>航海日誌、救生艇實物照片、貨物清冊與司法紀錄仍以佔位框呈現。拆分頁的符號只作裝飾，不能當作史料影像。素材替換方法見 assets/README.md。</p></div>
      ${imageBlock('courtRecord')}
      <p class="citation-note">沒有搜尋或下載外部圖片。網站中的船圖、海圖與符號來自你提供的 PDF 第 3 頁；原圖授權仍需補入正式來源欄。</p>`;
  }

  const files = {
    ...Object.fromEntries(Object.entries(evidence).map(([key, value]) => [key, { title: value.title, html: evidenceView(value) }])),
    ...Object.fromEntries(Object.entries(hypotheses).map(([key, value]) => [key, { title: value.title, html: hypothesisView(value) }])),
    'field-note': { title: '航程紀錄與路線探索', html: fieldNoteView() },
    conclusion: { title: '案件結論', html: conclusionView() },
    sources: { title: '資料來源與圖片授權', html: sourcesView() },
    'ship-image': { title: '船隻圖片素材', html: `${imageBlock('vessel', 'wide')}<p>中央圖片區已預留給 Mary Celeste 船隻圖像。請提供圖片檔，以及作者／機構、來源與授權文字；網站素材路徑集中在 assets/manifest.js。</p>` }
  };

  function openFile(id, trigger) {
    const file = files[id];
    if (!file) return;
    previousFocus = trigger || document.activeElement;
    titleNode.textContent = file.title;
    contentNode.innerHTML = file.html;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    closeButton.focus();
  }

  function closeFile() {
    backdrop.hidden = true;
    document.body.style.overflow = '';
    contentNode.replaceChildren();
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open]');
    if (trigger) openFile(trigger.dataset.open, trigger);
  });
  closeButton.addEventListener('click', closeFile);
  returnButton.addEventListener('click', closeFile);
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) closeFile(); });
  document.addEventListener('keydown', (event) => {
    if (backdrop.hidden) return;
    if (event.key === 'Escape') closeFile();
    if (event.key === 'Tab') {
      const focusable = [...dialog.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter((node) => !node.disabled);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
})();
