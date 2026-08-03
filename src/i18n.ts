export type Language = 'es' | 'en' | 'ja';

export interface Translations {
  // Brand & Nav
  brandName: string;
  studioTab: string;
  templatesTab: string;
  aiGenTab: string;
  myMemesTab: string;
  magicCaptionBtn: string;
  exportBtn: string;

  // Hero & Templates
  heroBadge: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroDesc: string;
  uploadCustomBtn: string;
  generateBgBtn: string;
  dragDropTitle: string;
  dragDropSubtitle: string;
  trendingTemplates: string;
  searchPlaceholder: string;
  useTemplate: string;
  noTemplatesFound: string;
  noTemplatesDesc: string;

  // Categories
  catAll: string;
  catClassic: string;
  catWorkTech: string;
  catAnimals: string;
  catReaction: string;
  catTrending: string;

  // Editor
  studioTitle: string;
  studioDesc: string;
  changeTemplate: string;
  loadingCanvas: string;
  dragTip: string;
  downloadBtn: string;
  copyImageBtn: string;
  copiedBtn: string;
  saveGalleryBtn: string;
  savedBtn: string;
  textLayersTab: string;
  stickersTab: string;
  filtersTab: string;
  selectTextLayer: string;
  addTextBox: string;
  captionTextLabel: string;
  captionTextPlaceholder: string;
  fontStyleLabel: string;
  textTransformLabel: string;
  uppercase: string;
  normalCase: string;
  fontSize: string;
  outlineStroke: string;
  textFillColor: string;
  activeStickers: string;
  clearAll: string;
  stickerSize: string;
  stickerRotation: string;
  stickerFlipHorizontal: string;
  stickerPositionX: string;
  stickerPositionY: string;
  selectStickerToEdit: string;
  aspectRatioPresets: string;
  imageFilters: string;

  // Magic Caption Modal
  magicModalTitle: string;
  magicModalBadge: string;
  magicModalSub: string;
  selectVibe: string;
  topicHintPlaceholder: string;
  generateCaptionsBtn: string;
  analyzingImage: string;
  analyzingSub: string;
  failedCaptions: string;
  tryAgain: string;
  clickCaptionToOverlay: string;
  applyBtn: string;
  appliedBtn: string;
  reanalyzeBtn: string;
  editCaptionInModal: string;
  reanalyzeShort: string;
  editManualTip: string;

  // AI Generator Modal
  aiGenTitle: string;
  describeScene: string;
  scenePlaceholder: string;
  tryIdeas: string;
  paintingBg: string;
  useAsBg: string;

  // Gallery
  galleryEmptyTitle: string;
  galleryEmptyDesc: string;
  savedMemesTitle: string;
  savedMemesBadge: string;
  savedMemesSub: string;

  // Footer
  footerTagline: string;
  cloudSync: string;

  // Default meme text
  defaultTopText: string;
  defaultBottomText: string;
}

export const translations: Record<Language, Translations> = {
  es: {
    brandName: 'MEME.MIND',
    studioTab: 'Estudio',
    templatesTab: 'Plantillas',
    aiGenTab: 'Fondos IA',
    myMemesTab: 'Mis Memes',
    magicCaptionBtn: '✨ Subtítulo Mágico',
    exportBtn: 'Exportar Meme',

    heroBadge: 'Estudio de Memes Potenciado con IA',
    heroTitleLine1: 'Crea Memes en',
    heroTitleLine2: 'Segundos con IA',
    heroDesc: 'Sube tu propia foto o elige entre las plantillas en tendencia. Haz clic en Subtítulo Mágico para que la IA escanee tu imagen y sugiera 5 textos virales.',
    uploadCustomBtn: 'Subir Imagen Propia',
    generateBgBtn: 'Generar Fondo con IA',
    dragDropTitle: 'Arrastra y suelta tu imagen aquí',
    dragDropSubtitle: 'Soporta PNG, JPG, WEBP o GIF (Máx 10MB)',
    trendingTemplates: 'Plantillas en Tendencia',
    searchPlaceholder: 'Buscar plantillas, etiquetas...',
    useTemplate: 'Usar Plantilla →',
    noTemplatesFound: 'No se encontraron plantillas',
    noTemplatesDesc: '¡Intenta buscar con otra palabra clave o sube tu propia imagen!',

    catAll: 'Todas',
    catClassic: 'Clásicos',
    catWorkTech: 'Trabajo y Tecnología',
    catAnimals: 'Animales',
    catReaction: 'Reacción',
    catTrending: 'Tendencia',

    studioTitle: 'Estudio de Memes',
    studioDesc: 'Edita texto, arrastra capas en el lienzo o pulsa Subtítulo Mágico para sugerencias IA',
    changeTemplate: 'Cambiar Plantilla',
    loadingCanvas: 'Cargando lienzo de la plantilla...',
    dragTip: '💡 Consejo: Haz clic y arrastra el texto sobre la imagen para ubicarlo en cualquier lugar',
    downloadBtn: 'Descargar',
    copyImageBtn: 'Copiar Imagen',
    copiedBtn: '¡Copiado!',
    saveGalleryBtn: 'Guardar Galería',
    savedBtn: '¡Guardado!',
    textLayersTab: 'Capas de Texto',
    stickersTab: 'Stickers',
    filtersTab: 'Filtros',
    selectTextLayer: 'Seleccionar Capa de Texto:',
    addTextBox: 'Añadir Caja de Texto',
    captionTextLabel: 'Texto del Subtítulo:',
    captionTextPlaceholder: 'Escribe tu texto...',
    fontStyleLabel: 'Estilo de Fuente:',
    textTransformLabel: 'Formato de Texto:',
    uppercase: 'MAYÚSCULAS',
    normalCase: 'Normal',
    fontSize: 'Tamaño de Fuente',
    outlineStroke: 'Borde / Contorno',
    textFillColor: 'Color de Relleno:',
    activeStickers: 'Stickers Activos',
    clearAll: 'Borrar Todo',
    stickerSize: 'Tamaño del Emoji / Sticker',
    stickerRotation: 'Rotación / Giro',
    stickerFlipHorizontal: 'Voltear Horizontalmente (Reflejo)',
    stickerPositionX: 'Posición Horizontal (X)',
    stickerPositionY: 'Posición Vertical (Y)',
    selectStickerToEdit: 'Selecciona un emoji para personalizar:',
    aspectRatioPresets: 'Ajuste de Proporción:',
    imageFilters: 'Filtros de Color:',

    magicModalTitle: 'Subtítulos Mágicos IA',
    magicModalBadge: 'Visión Gemini',
    magicModalSub: 'La IA analizó el contexto de tu imagen para crear 5 opciones divertidas',
    selectVibe: 'Seleccionar Estilo de Humor:',
    topicHintPlaceholder: 'Pista de tema opcional (ej: "Lunes por la mañana", "Bugs de código", "Café")',
    generateCaptionsBtn: 'Generar',
    analyzingImage: 'Analizando contexto de la imagen...',
    analyzingSub: 'Gemini está analizando expresiones faciales, objetos y redactando 5 memes divertidos',
    failedCaptions: 'No se pudieron generar subtítulos IA',
    tryAgain: 'Reintentar',
    clickCaptionToOverlay: 'Haz clic en cualquier subtítulo para superponerlo en tu meme:',
    applyBtn: 'Aplicar',
    appliedBtn: '¡Aplicado!',
    reanalyzeBtn: '🎲 Reanalizar e Inventar Nuevas Frases',
    editCaptionInModal: 'Editar Frase',
    reanalyzeShort: '✨ Reanalizar Imagen con IA',
    editManualTip: '✏️ Modifica o personaliza el texto libremente en las cajas de abajo',

    aiGenTitle: 'Generar Fondo con IA',
    describeScene: 'Describe la escena de tu meme:',
    scenePlaceholder: 'ej: Un mapache estresado con gafas sosteniendo una taza de café hirviendo...',
    tryIdeas: 'Prueba estas ideas:',
    paintingBg: 'Generando tu plantilla de meme con Gemini IA...',
    useAsBg: 'Usar como Fondo de Meme',

    galleryEmptyTitle: 'Tu Galería de Memes está Vacía',
    galleryEmptyDesc: 'Cuando crees memes en el estudio y hagas clic en "Guardar Galería", aparecerán aquí para que puedas editarlos, descargarlos o compartirlos.',
    savedMemesTitle: 'Mis Memes Guardados',
    savedMemesBadge: 'Guardados',
    savedMemesSub: '🔒 Memes guardados 100% en el navegador local. Tu contenido es totalmente privado, sin bases de datos ni cuentas.',

    footerTagline: 'MemeAI Studio — Impulsado con IA Gemini para Visión y Generación de Imágenes',
    cloudSync: 'Sincronización Activa',

    defaultTopText: 'CUANDO EL CÓDIGO POR FIN FUNCIONA',
    defaultBottomText: 'Y NO TIENES IDEA DE POR QUÉ',
  },

  en: {
    brandName: 'MEME.MIND',
    studioTab: 'Studio',
    templatesTab: 'Templates',
    aiGenTab: 'AI Backgrounds',
    myMemesTab: 'My Memes',
    magicCaptionBtn: '✨ Magic Caption',
    exportBtn: 'Export Meme',

    heroBadge: 'AI-Powered Meme Creation Studio',
    heroTitleLine1: 'Create Memes in',
    heroTitleLine2: 'Seconds with AI',
    heroDesc: 'Upload your own photo or pick from trending templates. Click Magic Caption to let AI inspect your image and suggest 5 viral-ready captions.',
    uploadCustomBtn: 'Upload Custom Image',
    generateBgBtn: 'Generate AI Background',
    dragDropTitle: 'Drag & Drop your image here',
    dragDropSubtitle: 'Supports PNG, JPG, WEBP or GIF (Max 10MB)',
    trendingTemplates: 'Trending Meme Templates',
    searchPlaceholder: 'Search templates, tags...',
    useTemplate: 'Use Template →',
    noTemplatesFound: 'No templates found',
    noTemplatesDesc: 'Try searching with another keyword or upload your own image!',

    catAll: 'All',
    catClassic: 'Classic',
    catWorkTech: 'Work & Tech',
    catAnimals: 'Animals',
    catReaction: 'Reaction',
    catTrending: 'Trending',

    studioTitle: 'Meme Studio',
    studioDesc: 'Edit text, drag layers directly on canvas, or click Magic Caption for AI suggestions',
    changeTemplate: 'Change Template',
    loadingCanvas: 'Loading template canvas...',
    dragTip: '💡 Tip: Click and drag text on the image to position it anywhere',
    downloadBtn: 'Download',
    copyImageBtn: 'Copy Image',
    copiedBtn: 'Copied!',
    saveGalleryBtn: 'Save Gallery',
    savedBtn: 'Saved!',
    textLayersTab: 'Text Layers',
    stickersTab: 'Stickers',
    filtersTab: 'Filters',
    selectTextLayer: 'Select Text Layer:',
    addTextBox: 'Add Text Box',
    captionTextLabel: 'Caption Text:',
    captionTextPlaceholder: 'Type caption...',
    fontStyleLabel: 'Font Style:',
    textTransformLabel: 'Text Transform:',
    uppercase: 'UPPERCASE',
    normalCase: 'Normal Case',
    fontSize: 'Font Size',
    outlineStroke: 'Outline / Stroke',
    textFillColor: 'Text Fill Color:',
    activeStickers: 'Active Stickers',
    clearAll: 'Clear All',
    stickerSize: 'Emoji / Sticker Size',
    stickerRotation: 'Rotation / Angle',
    stickerFlipHorizontal: 'Flip Horizontally (Mirror)',
    stickerPositionX: 'Horizontal Position (X)',
    stickerPositionY: 'Vertical Position (Y)',
    selectStickerToEdit: 'Select an emoji to customize:',
    aspectRatioPresets: 'Aspect Ratio Presets:',
    imageFilters: 'Color Filters:',

    magicModalTitle: 'Magic AI Captions',
    magicModalBadge: 'Gemini Vision',
    magicModalSub: 'AI analyzed your image context to craft 5 hilarious captions',
    selectVibe: 'Select Humor Vibe:',
    topicHintPlaceholder: 'Optional topic hint (e.g. "Monday morning", "Coding bugs", "Coffee")',
    generateCaptionsBtn: 'Generate',
    analyzingImage: 'Analyzing Image Context...',
    analyzingSub: 'Gemini is scanning facial expressions, objects, and generating 5 witty meme options',
    failedCaptions: 'Failed to generate AI captions',
    tryAgain: 'Try Again',
    clickCaptionToOverlay: 'Click any caption to overlay on your meme:',
    applyBtn: 'Apply',
    appliedBtn: 'Applied!',
    reanalyzeBtn: '🎲 Re-analyze & Generate New Memes',
    editCaptionInModal: 'Edit Text',
    reanalyzeShort: '✨ Re-analyze Image with AI',
    editManualTip: '✏️ Freely edit or customize the text in the boxes below',

    aiGenTitle: 'Generate AI Background',
    describeScene: 'Describe your meme scene:',
    scenePlaceholder: 'e.g. A stressed raccoon wearing glasses holding a glowing coffee cup...',
    tryIdeas: 'Try these ideas:',
    paintingBg: 'Painting your meme template with Gemini AI...',
    useAsBg: 'Use as Meme Background',

    galleryEmptyTitle: 'Your Saved Meme Gallery is Empty',
    galleryEmptyDesc: 'When you create memes in the studio and click "Save to Gallery", they will appear here so you can re-edit, download, or share anytime.',
    savedMemesTitle: 'My Saved Memes',
    savedMemesBadge: 'Saved',
    savedMemesSub: '🔒 Saved 100% locally in your browser. Fully private with no database or account needed.',

    footerTagline: 'MemeAI Studio — Powered by Gemini AI Vision & Image Generation',
    cloudSync: 'Local Storage Active',

    defaultTopText: 'WHEN THE CODE FINALLY RUNS',
    defaultBottomText: 'BUT YOU HAVE NO IDEA WHY',
  },

  ja: {
    brandName: 'MEME.MIND',
    studioTab: 'スタジオ',
    templatesTab: 'テンプレート',
    aiGenTab: 'AI背景生成',
    myMemesTab: 'マイミーム',
    magicCaptionBtn: '✨ 魔法のキャプション',
    exportBtn: '書き出し',

    heroBadge: 'AI搭載 ミーム作成スタジオ',
    heroTitleLine1: 'AIで一瞬にして',
    heroTitleLine2: '爆笑ミームを作成',
    heroDesc: '写真をアップロードするか、トレンドテンプレートを選択。「魔法のキャプション」をクリックするとAIが画像を分析しバズるキャプションを5つ提案します。',
    uploadCustomBtn: '画像をアップロード',
    generateBgBtn: 'AIで背景を生成',
    dragDropTitle: 'ここに画像をドラッグ＆ドロップ',
    dragDropSubtitle: 'PNG, JPG, WEBP, GIFに対応 (最大10MB)',
    trendingTemplates: 'トレンドテンプレート',
    searchPlaceholder: 'テンプレートやタグを検索...',
    useTemplate: 'このテンプレートを使用 →',
    noTemplatesFound: 'テンプレートが見つかりません',
    noTemplatesDesc: '別のキーワードで検索するか、ご自身の画像をアップロードしてください！',

    catAll: 'すべて',
    catClassic: 'クラシック',
    catWorkTech: '仕事・IT',
    catAnimals: '動物',
    catReaction: 'リアクション',
    catTrending: 'トレンド',

    studioTitle: 'ミームスタジオ',
    studioDesc: 'テキスト編集、キャンバス上の直接ドラッグ調整、またはAIの「魔法のキャプション」を体験',
    changeTemplate: 'テンプレート変更',
    loadingCanvas: 'キャンバスを読み込んでいます...',
    dragTip: '💡 ヒント: 画像上のテキストをクリック＆ドラッグで自由に配置できます',
    downloadBtn: 'ダウンロード',
    copyImageBtn: '画像をコピー',
    copiedBtn: 'コピー完了！',
    saveGalleryBtn: 'ギャラリー保存',
    savedBtn: '保存完了！',
    textLayersTab: 'テキスト層',
    stickersTab: 'ステッカー',
    filtersTab: 'フィルター',
    selectTextLayer: 'テキスト層を選択:',
    addTextBox: 'テキストを追加',
    captionTextLabel: 'キャプション本文:',
    captionTextPlaceholder: 'テキストを入力...',
    fontStyleLabel: 'フォントスタイル:',
    textTransformLabel: 'テキスト形式:',
    uppercase: '大文字',
    normalCase: '標準',
    fontSize: 'フォントサイズ',
    outlineStroke: '縁取り線',
    textFillColor: '文字色:',
    activeStickers: '配置中のステッカー',
    clearAll: 'すべて消去',
    stickerSize: '絵文字・ステッカーのサイズ',
    stickerRotation: '回転・角度',
    stickerFlipHorizontal: '左右反転（フリップ）',
    stickerPositionX: '横位置 (X)',
    stickerPositionY: '縦位置 (Y)',
    selectStickerToEdit: '編集する絵文字を選択:',
    aspectRatioPresets: 'アスペクト比比率:',
    imageFilters: 'カラーフィルター:',

    magicModalTitle: 'AI魔法のキャプション',
    magicModalBadge: 'Gemini Vision',
    magicModalSub: 'AIが画像コンテキストを画像解析し、爆笑キャプションを5つ生成しました',
    selectVibe: 'ユーモアのスタイルを選択:',
    topicHintPlaceholder: 'テーマのヒント（例: 「月曜の朝」「バグ修正」「コーヒー」）',
    generateCaptionsBtn: '生成する',
    analyzingImage: '画像をコンテキスト解析中...',
    analyzingSub: 'Geminiが表情や背景オブジェクトをスキャンし、面白ミームを生成しています',
    failedCaptions: 'キャプション生成に失敗しました',
    tryAgain: '再試行',
    clickCaptionToOverlay: 'キャプションをクリックしてミームに適用:',
    applyBtn: '適用',
    appliedBtn: '適用完了！',
    reanalyzeBtn: '🎲 画像を再解析して新しいミームを生成',
    editCaptionInModal: 'テキストを編集',
    reanalyzeShort: '✨ AIで画像を再解析',
    editManualTip: '✏️ 下の入力ボックスでテキストを自由に変更・調整できます',

    aiGenTitle: 'AI背景画像の生成',
    describeScene: 'ミームの場面を描写してください:',
    scenePlaceholder: '例: メガネをかけたストレス気味のアライグマが温かいコーヒーカップを持っている...',
    tryIdeas: 'アイデアを試す:',
    paintingBg: 'Gemini AIでミーム背景を描画中...',
    useAsBg: 'ミーム背景として使用',

    galleryEmptyTitle: '保存されたミームはありません',
    galleryEmptyDesc: 'スタジオで作成したミームを「ギャラリー保存」すると、ここに表示され、いつでも再編集・ダウンロードできます。',
    savedMemesTitle: '保存したミーム一覧',
    savedMemesBadge: '保存済み',
    savedMemesSub: '🔒 ブラウザのローカルストレージに100%保存。完全プライベートでデータベースやアカウント登録は不要です。',

    footerTagline: 'MemeAI Studio — Gemini Vision & Image Generation 搭載',
    cloudSync: 'ローカル保存有効',

    defaultTopText: 'コードが奇跡的に動いた時',
    defaultBottomText: 'でもなぜ動くのか全く分からない',
  },
};
