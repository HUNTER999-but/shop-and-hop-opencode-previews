/* SHOP & HOP — concept preview engine (DEMO ONLY)
 * No network calls, no credentials, no live prices, no affiliate links.
 * All data is illustrative and clearly labelled as demonstration data.
 */
(function (global) {
  'use strict';

  var PRODUCTS = [
    { id: 'p01', kind: 'headphones', cat: 'electronics', retailer: 'amazon', price: 1890, colors: ['#0B63F6', '#111827'], specs: ['Over-ear', 'Wireless', 'Demo spec'], title: { en: 'Studio Wireless Headphones', ar: 'سماعات لاسلكية احترافية' } },
    { id: 'p02', kind: 'sneaker', cat: 'fashion', retailer: 'jumia', price: 1240, colors: ['#E8563F', '#F2EDE4'], specs: ['Low-top', 'Demo size range'], title: { en: 'Everyday Court Sneakers', ar: 'حذاء يومي مريح' } },
    { id: 'p03', kind: 'watch', cat: 'electronics', retailer: 'aliexpress', price: 960, colors: ['#111827', '#C9A227'], specs: ['42 mm', 'Demo strap'], title: { en: 'Minimal Analog Watch', ar: 'ساعة يد بسيطة' } },
    { id: 'p04', kind: 'lamp', cat: 'home', retailer: 'amazon', price: 780, colors: ['#F2C14E', '#334155'], specs: ['Desk lamp', 'Demo finish'], title: { en: 'Arc Desk Lamp', ar: 'مصباح مكتب مقوس' } },
    { id: 'p05', kind: 'bag', cat: 'travel', retailer: 'aliexpress', price: 1450, colors: ['#0E7490', '#1F2937'], specs: ['20 L', 'Demo compartments'], title: { en: 'Commuter Daypack', ar: 'حقيبة يومية للتنقل' } },
    { id: 'p06', kind: 'camera', cat: 'electronics', retailer: 'amazon', price: 4290, colors: ['#1F2937', '#94A3B8'], specs: ['Compact', 'Demo sensor'], title: { en: 'Compact Travel Camera', ar: 'كاميرا سفر مدمجة' } },
    { id: 'p07', kind: 'bottle', cat: 'home', retailer: 'jumia', price: 340, colors: ['#0E7490', '#E8563F'], specs: ['750 ml', 'Demo material'], title: { en: 'Insulated Bottle', ar: 'زجاجة حرارية' } },
    { id: 'p08', kind: 'chair', cat: 'home', retailer: 'amazon', price: 2150, colors: ['#A16207', '#334155'], specs: ['Foldable', 'Demo frame'], title: { en: 'Folding Lounge Chair', ar: 'كرسي استرخاء قابل للطي' } },
    { id: 'p09', kind: 'speaker', cat: 'electronics', retailer: 'aliexpress', price: 1120, colors: ['#111827', '#0B63F6'], specs: ['Portable', 'Demo battery'], title: { en: 'Pocket Bluetooth Speaker', ar: 'سماعة بلوتوث محمولة' } },
    { id: 'p10', kind: 'skincare', cat: 'beauty', retailer: 'jumia', price: 590, colors: ['#D8A7B1', '#F2EDE4'], specs: ['50 ml', 'Demo formula'], title: { en: 'Daily Care Serum', ar: 'سيروم للعناية اليومية' } },
    { id: 'p11', kind: 'keyboard', cat: 'electronics', retailer: 'amazon', price: 1370, colors: ['#334155', '#0E7490'], specs: ['Mechanical', 'Demo layout'], title: { en: 'Compact Mechanical Keyboard', ar: 'لوحة مفاتيح ميكانيكية' } },
    { id: 'p12', kind: 'coffee', cat: 'kitchen', retailer: 'aliexpress', price: 1680, colors: ['#7C2D12', '#F2EDE4'], specs: ['Pour-over', 'Demo capacity'], title: { en: 'Pour-Over Coffee Set', ar: 'طقم قهوة بالتقطير' } },
    { id: 'p13', kind: 'plant', cat: 'home', retailer: 'jumia', price: 410, colors: ['#166534', '#F2EDE4'], specs: ['Indoor', 'Demo pot'], title: { en: 'Indoor Leaf Plant', ar: 'نبتة منزلية' } },
    { id: 'p14', kind: 'suitcase', cat: 'travel', retailer: 'amazon', price: 2780, colors: ['#1F2937', '#C9A227'], specs: ['Cabin size', 'Demo shell'], title: { en: 'Cabin Suitcase', ar: 'حقيبة سفر مقصورة' } }
  ];

  var CATEGORIES = [
    { key: 'electronics', en: 'Electronics', ar: 'إلكترونيات' },
    { key: 'home', en: 'Home & Living', ar: 'المنزل والمعيشة' },
    { key: 'fashion', en: 'Fashion', ar: 'الأزياء' },
    { key: 'beauty', en: 'Beauty', ar: 'الجمال' },
    { key: 'kitchen', en: 'Kitchen', ar: 'المطبخ' },
    { key: 'travel', en: 'Travel', ar: 'السفر' }
  ];

  var RETAILERS = [
    { key: 'amazon', en: 'Amazon Egypt', ar: 'أمازون مصر', status: 'active', market: 'local', reason: { en: 'Approved affiliate programme; tracked links verified.', ar: 'برنامج تابع معتمد؛ روابط التتبع موثّقة.' } },
    { key: 'aliexpress', en: 'AliExpress', ar: 'علي إكسبريس', status: 'active', market: 'international', reason: { en: 'Approved affiliate programme; tracked links verified.', ar: 'برنامج تابع معتمد؛ روابط التتبع موثّقة.' } },
    { key: 'jumia', en: 'Jumia Egypt', ar: 'جوميا مصر', status: 'active', market: 'local', reason: { en: 'Customer shopping link verified; product links pending.', ar: 'رابط التسوق للعميل موثّق؛ روابط المنتجات قيد الانتظار.' } },
    { key: 'cj', en: 'CJdropshipping', ar: 'CJ لل sourcing', status: 'b2b', market: 'business', reason: { en: 'Business sourcing destination only — not a consumer storefront.', ar: 'وجهة توريد للأعمال فقط — ليست متجرًا للمستهلكين.' } },
    { key: 'temu', en: 'Temu', ar: 'تيمو', status: 'pending', market: 'international', reason: { en: 'Pending: traffic verification and Egypt eligibility unconfirmed.', ar: 'قيد الانتظار: التحقق من الزيارات وأهلية مصر غير مؤكدة.' } },
    { key: 'noon', en: 'Noon', ar: 'نون', status: 'unsupported', market: 'local', reason: { en: 'Unsupported: Egypt commission tracking unavailable.', ar: 'غير مدعوم: تتبع العمولة في مصر غير متاح.' } }
  ];

  var I18N = {
    demo: { en: 'DESIGN DEMONSTRATION — not the official SHOP & HOP website · demo prices only', ar: 'عرض تصميمي — ليس الموقع الرسمي لـ SHOP & HOP · أسعار تجريبية فقط' },
    demoShort: { en: 'DEMO', ar: 'تجريبي' },
    home: { en: 'Home', ar: 'الرئيسية' },
    retailers: { en: 'Retailers', ar: 'المتاجر' },
    browse: { en: 'Browse', ar: 'تصفح' },
    saved: { en: 'Saved', ar: 'المحفوظات' },
    compare: { en: 'Compare', ar: 'المقارنة' },
    budget: { en: 'Budget', ar: 'الميزانية' },
    search: { en: 'Search stores and products', ar: 'ابحث في المتاجر والمنتجات' },
    searchSuggestions: { en: 'Suggestions', ar: 'اقتراحات' },
    allCategories: { en: 'All categories', ar: 'كل الفئات' },
    filters: { en: 'Filters', ar: 'عوامل التصفية' },
    clearFilters: { en: 'Clear all', ar: 'مسح الكل' },
    applied: { en: 'Applied filters', ar: 'عوامل التصفية المطبقة' },
    maxPrice: { en: 'Max demo price (EGP)', ar: 'أعلى سعر تجريبي (ج.م)' },
    sort: { en: 'Sort', ar: 'ترتيب' },
    sortRelevance: { en: 'Recommended', ar: 'موصى به' },
    sortLow: { en: 'Price: low to high', ar: 'السعر: من الأقل للأعلى' },
    sortHigh: { en: 'Price: high to low', ar: 'السعر: من الأعلى للأقل' },
    sortNew: { en: 'Recently added', ar: 'الأحدث إضافة' },
    results: { en: 'results', ar: 'نتيجة' },
    addCompare: { en: 'Add to compare', ar: 'أضف للمقارنة' },
    inCompare: { en: 'In comparison', ar: 'في المقارنة' },
    save: { en: 'Save', ar: 'حفظ' },
    savedItem: { en: 'Saved', ar: 'محفوظ' },
    viewDetails: { en: 'View details', ar: 'عرض التفاصيل' },
    visitStore: { en: 'Visit store', ar: 'زيارة المتجر' },
    compareProducts: { en: 'Compare products', ar: 'مقارنة المنتجات' },
    compareEmpty: { en: 'Select up to three products to compare.', ar: 'اختر حتى ثلاثة منتجات للمقارنة.' },
    savedEmpty: { en: 'You have not saved any products yet.', ar: 'لم تحفظ أي منتجات بعد.' },
    emptyTitle: { en: 'No demo products match those filters', ar: 'لا توجد منتجات تجريبية مطابقة' },
    emptyBody: { en: 'Try widening the price range or clearing a filter.', ar: 'جرّب توسيع نطاق السعر أو إزالة أحد العوامل.' },
    errorTitle: { en: 'Demo error state', ar: 'حالة خطأ تجريبية' },
    errorBody: { en: 'This is a simulated failure. Nothing was sent anywhere.', ar: 'هذا فشل محاكى. لم يُرسل أي شيء إلى أي جهة.' },
    retry: { en: 'Return to normal', ar: 'العودة للوضع الطبيعي' },
    loading: { en: 'Loading demo collection…', ar: 'جارٍ تحميل المجموعة التجريبية…' },
    demoStates: { en: 'Demo states', ar: 'حالات تجريبية' },
    normal: { en: 'Normal', ar: 'عادي' },
    emptyState: { en: 'Empty', ar: 'فارغ' },
    errorState: { en: 'Error', ar: 'خطأ' },
    budgetTitle: { en: 'EGP budget finder', ar: 'محدد ميزانية الجنيه المصري' },
    budgetBody: { en: 'Enter a demonstration budget to see which demo items could fit. Prices are illustrative only.', ar: 'أدخل ميزانية تجريبية لمعرفة العناصر التي قد تناسبها. الأسعار توضيحية فقط.' },
    budgetInput: { en: 'Your budget (EGP)', ar: 'ميزانيتك (ج.م)' },
    budgetFit: { en: 'Could fit this demo budget', ar: 'قد يناسب هذه الميزانية التجريبية' },
    budgetOver: { en: 'Above this demo budget', ar: 'أعلى من هذه الميزانية التجريبية' },
    activeRetailers: { en: 'Active destinations', ar: 'الوجهات النشطة' },
    businessRetailers: { en: 'Business sourcing', ar: 'التوريد للأعمال' },
    pendingRetailers: { en: 'Pending / unsupported', ar: 'قيد الانتظار / غير مدعوم' },
    active: { en: 'Active', ar: 'نشط' },
    pending: { en: 'Pending', ar: 'قيد الانتظار' },
    b2b: { en: 'Business sourcing', ar: 'توريد للأعمال' },
    unsupported: { en: 'Unsupported', ar: 'غير مدعوم' },
    local: { en: 'Egypt', ar: 'مصر' },
    international: { en: 'International', ar: 'دولي' },
    business: { en: 'B2B', ar: 'أعمال' },
    productDetails: { en: 'Product details', ar: 'تفاصيل المنتج' },
    retailerInfo: { en: 'Retailer information', ar: 'معلومات المتجر' },
    affiliateTitle: { en: 'Affiliate redirection (preview)', ar: 'إعادة التوجيه بالتسويق (معاينة)' },
    affiliateBody: { en: 'This preview has no live affiliate link. In production, a verified tracked link would open the retailer in a new tab. No link or commission is configured here.', ar: 'لا توجد هذه المعاينة أي رابط تابع فعلي. في الإنتاج، سيفتح رابط موثّق ومتتبع المتجر في تبويب جديد. لا يوجد هنا أي رابط أو عمولة مُعدّة.' },
    close: { en: 'Close', ar: 'إغلاق' },
    theme: { en: 'Theme', ar: 'المظهر' },
    language: { en: 'العربية', ar: 'English' },
    skip: { en: 'Skip to main content', ar: 'تخطَّ إلى المحتوى الرئيسي' },
    menu: { en: 'Menu', ar: 'القائمة' },
    specs: { en: 'Demo specifications', ar: 'مواصفات تجريبية' },
    category: { en: 'Category', ar: 'الفئة' },
    price: { en: 'Demo price', ar: 'السعر التجريبي' },
    retailerLabel: { en: 'Retailer', ar: 'المتجر' },
    addedNote: { en: 'Added to comparison', ar: 'أُضيف للمقارنة' },
    removedNote: { en: 'Removed from comparison', ar: 'أُزيل من المقارنة' },
    maxCompare: { en: 'Comparison is limited to three demo products', ar: 'المقارنة محدودة بثلاثة منتجات تجريبية' },
    welcome: { en: 'All Your Favorite Stores. One Destination.', ar: 'كل متاجرك المفضلة في مكان واحد' },
    collections: { en: 'Collections', ar: 'المجموعات' },
    explore: { en: 'Explore', ar: 'استكشف' },
    ratingNote: { en: 'No ratings or popularity claims are shown in this demo.', ar: 'لا توجد تقييمات أو ادعاءات شعبية في هذه المعاينة.' }
  };

  function t(key) {
    var e = I18N[key];
    if (!e) return key;
    return state.lang === 'ar' ? e.ar : e.en;
  }
  function catName(key) {
    var c = CATEGORIES.find(function (x) { return x.key === key; });
    return c ? (state.lang === 'ar' ? c.ar : c.en) : key;
  }
  function retName(key) {
    var r = RETAILERS.find(function (x) { return x.key === key; });
    return r ? (state.lang === 'ar' ? r.ar : r.en) : key;
  }
  function titleOf(p) { return state.lang === 'ar' ? p.title.ar : p.title.en; }
  function money(n) { return new Intl.NumberFormat(state.lang === 'ar' ? 'ar-EG' : 'en-EG', { maximumFractionDigits: 0 }).format(n) + ' ' + (state.lang === 'ar' ? 'ج.م' : 'EGP'); }

  var state = {
    lang: 'en',
    theme: 'dark',
    view: 'home',
    selected: null,
    query: '',
    cats: [],
    retailers: [],
    maxPrice: 5000,
    sort: 'relevance',
    favorites: [],
    compare: [],
    budget: 2000,
    demoState: 'normal',
    suggestionIndex: -1,
    mobileMenu: false
  };

  var listeners = [];
  function subscribe(fn) { listeners.push(fn); }
  function emit(reason) { listeners.forEach(function (fn) { try { fn(reason); } catch (e) { console.error('render error', e); } }); }
  function update(reason) { emit(reason || 'update'); }

  function filtered() {
    var q = state.query.trim().toLowerCase();
    var out = PRODUCTS.filter(function (p) {
      if (state.cats.length && state.cats.indexOf(p.cat) === -1) return false;
      if (state.retailers.length && state.retailers.indexOf(p.retailer) === -1) return false;
      if (p.price > state.maxPrice) return false;
      if (q) {
        var hay = [titleOf(p), catName(p.cat), retName(p.retailer), p.kind].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    if (state.sort === 'low') out.sort(function (a, b) { return a.price - b.price; });
    if (state.sort === 'high') out.sort(function (a, b) { return b.price - a.price; });
    if (state.sort === 'new') out.sort(function (a, b) { return b.id.localeCompare(a.id); });
    return out;
  }

  function suggestions() {
    var q = state.query.trim().toLowerCase();
    if (!q) return [];
    var products = PRODUCTS.filter(function (p) { return titleOf(p).toLowerCase().indexOf(q) !== -1; }).slice(0, 4)
      .map(function (p) { return { label: titleOf(p), type: 'product', id: p.id }; });
    var cats = CATEGORIES.filter(function (c) { return (state.lang === 'ar' ? c.ar : c.en).toLowerCase().indexOf(q) !== -1; }).slice(0, 2)
      .map(function (c) { return { label: state.lang === 'ar' ? c.ar : c.en, type: 'category', id: c.key }; });
    var rets = RETAILERS.filter(function (r) { return (state.lang === 'ar' ? r.ar : r.en).toLowerCase().indexOf(q) !== -1; }).slice(0, 2)
      .map(function (r) { return { label: state.lang === 'ar' ? r.ar : r.en, type: 'retailer', id: r.key }; });
    return products.concat(cats, rets).slice(0, 6);
  }

  function getProduct(id) { return PRODUCTS.find(function (p) { return p.id === id; }) || null; }
  function getRetailer(key) { return RETAILERS.find(function (r) { return r.key === key; }) || null; }

  function setView(view, selected) {
    state.view = view;
    state.selected = selected || null;
    state.mobileMenu = false;
    if (view === 'browse') state.demoState = 'normal';
    update('view');
  }
  function parseHash() {
    var h = (location.hash || '#home').replace(/^#\/?/, '');
    var parts = h.split('/');
    var view = parts[0] || 'home';
    var id = parts[1] ? decodeURIComponent(parts[1]) : null;
    if (['home', 'retailers', 'browse', 'saved', 'compare', 'budget', 'product', 'retailer'].indexOf(view) === -1) view = 'home';
    state.view = view;
    state.selected = id;
  }
  function navigate(view, id) {
    var hash = '#/' + view + (id ? '/' + encodeURIComponent(id) : '');
    if (location.hash === hash) { parseHash(); update('view'); }
    else location.hash = hash;
  }

  function toggleFav(id) {
    var i = state.favorites.indexOf(id);
    if (i === -1) state.favorites.push(id); else state.favorites.splice(i, 1);
    update('fav');
  }
  function toggleCompare(id) {
    var i = state.compare.indexOf(id);
    if (i !== -1) { state.compare.splice(i, 1); update('compare'); return t('removedNote'); }
    if (state.compare.length >= 3) return t('maxCompare');
    state.compare.push(id);
    update('compare');
    return t('addedNote');
  }
  function clearFilters() {
    state.cats = []; state.retailers = []; state.maxPrice = 5000; state.query = ''; state.sort = 'relevance';
    var inputs = document.querySelectorAll('input[data-search], input[data-filter="max"], input[data-filter="cat"], input[data-filter="retailer"]');
    inputs.forEach(function (el) { if (el.type === 'checkbox' || el.type === 'radio') el.checked = false; else if (el.type === 'range') el.value = '5000'; else el.value = ''; });
    update('filters');
  }
  function setLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    update('lang');
  }
  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    update('theme');
  }

  function openAffiliate(retailerKey) {
    var r = getRetailer(retailerKey);
    var modal = document.getElementById('demo-modal');
    if (!modal) return;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    var body = modal.querySelector('[data-modal-body]');
    if (body) body.textContent = t('affiliateBody') + ' (' + (r ? (state.lang === 'ar' ? r.ar : r.en) : retailerKey) + ')';
    var close = modal.querySelector('[data-modal-close]');
    if (close) close.focus();
  }
  function closeModal() {
    var modal = document.getElementById('demo-modal');
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  }

  /* Art: original vector demonstration illustrations, no retailer imagery. */
  function art(product, style) {
    var c1 = (product.colors && product.colors[0]) || '#0B63F6';
    var c2 = (product.colors && product.colors[1]) || '#111827';
    var bg = style === 'tech' ? '#071B33' : style === 'district' ? '#F3EDE1' : '#EFEAE1';
    var ink = style === 'tech' ? '#7DD3FC' : style === 'district' ? '#14213D' : '#2A2724';
    var shapes = {
      headphones: '<path d="M32 70v-12a32 32 0 0 1 64 0v12" fill="none" stroke="' + c1 + '" stroke-width="10" stroke-linecap="round"/><rect x="22" y="62" width="22" height="36" rx="10" fill="' + c2 + '"/><rect x="84" y="62" width="22" height="36" rx="10" fill="' + c2 + '"/>',
      sneaker: '<path d="M20 78c10-2 18-16 27-28l15 10 16 6c12 5 20 8 22 16 1 6-4 10-12 10H28c-8 0-12-5-8-14z" fill="' + c1 + '"/><path d="M22 92h84v7H22z" fill="' + c2 + '"/>',
      watch: '<circle cx="64" cy="64" r="29" fill="' + c2 + '"/><circle cx="64" cy="64" r="23" fill="' + bg + '"/><path d="M56 34h16l-3-18h-10zM56 94h16l-3 18h-10z" fill="' + c1 + '"/><path d="M64 64V48m0 16 12 8" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>',
      lamp: '<path d="M64 18v46" stroke="' + c2 + '" stroke-width="7" stroke-linecap="round"/><path d="M34 66h60L82 38H46z" fill="' + c1 + '"/><path d="M40 88h48" stroke="' + ink + '" stroke-width="7" stroke-linecap="round"/>',
      bag: '<rect x="32" y="42" width="64" height="54" rx="12" fill="' + c1 + '"/><path d="M48 44V32a16 16 0 0 1 32 0v12" fill="none" stroke="' + c2 + '" stroke-width="7"/><rect x="54" y="66" width="20" height="14" rx="4" fill="' + c2 + '"/>',
      camera: '<rect x="22" y="42" width="84" height="52" rx="10" fill="' + c2 + '"/><circle cx="64" cy="68" r="19" fill="' + bg + '" stroke="' + c1 + '" stroke-width="8"/><rect x="76" y="32" width="20" height="10" rx="3" fill="' + c1 + '"/>',
      bottle: '<rect x="50" y="34" width="28" height="60" rx="12" fill="' + c1 + '"/><rect x="56" y="22" width="16" height="14" rx="4" fill="' + c2 + '"/><path d="M50 66h28" stroke="' + bg + '" stroke-width="4"/>',
      chair: '<path d="M42 30h44l-6 44H48z" fill="' + c1 + '"/><path d="M38 74h52l8 20H30z" fill="' + c2 + '"/><path d="M44 94v12m40-12v12" stroke="' + ink + '" stroke-width="6"/>',
      speaker: '<rect x="40" y="24" width="48" height="80" rx="14" fill="' + c2 + '"/><circle cx="64" cy="52" r="13" fill="' + c1 + '"/><circle cx="64" cy="84" r="8" fill="' + c1 + '"/>',
      skincare: '<rect x="48" y="42" width="32" height="54" rx="6" fill="' + c1 + '"/><rect x="56" y="28" width="16" height="14" rx="3" fill="' + c2 + '"/><path d="M54 66h20M54 76h14" stroke="' + bg + '" stroke-width="3"/>',
      keyboard: '<rect x="18" y="48" width="92" height="44" rx="8" fill="' + c2 + '"/><g fill="' + c1 + '"><rect x="26" y="56" width="12" height="10"/><rect x="42" y="56" width="12" height="10"/><rect x="58" y="56" width="12" height="10"/><rect x="74" y="56" width="12" height="10"/><rect x="26" y="70" width="12" height="10"/><rect x="42" y="70" width="28" height="10"/><rect x="74" y="70" width="12" height="10"/></g>',
      coffee: '<path d="M34 52h60l-8 42H42z" fill="' + c1 + '"/><path d="M46 42c0-10 8-10 8-20m12 20c0-10 8-10 8-20" stroke="' + ink + '" stroke-width="4" fill="none" opacity=".5"/>',
      plant: '<path d="M64 92V54" stroke="' + c2 + '" stroke-width="6"/><path d="M64 64C40 62 32 44 38 30c18 2 28 14 26 34zM64 58c22-4 30-22 24-34-18 2-26 16-24 34z" fill="' + c1 + '"/><path d="M44 88h40l-5 18H49z" fill="' + c2 + '"/>',
      suitcase: '<rect x="28" y="42" width="72" height="54" rx="10" fill="' + c1 + '"/><path d="M52 42V30a12 12 0 0 1 24 0v12" fill="none" stroke="' + c2 + '" stroke-width="6"/><path d="M64 50v38" stroke="' + bg + '" stroke-width="4"/>'
    };
    var grid = style === 'tech'
      ? '<defs><pattern id="g" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#7DD3FC" stroke-opacity=".12"/></pattern></defs><rect width="128" height="128" fill="url(#g)"/>'
      : style === 'district'
        ? '<circle cx="100" cy="26" r="24" fill="' + c1 + '" opacity=".18"/><path d="M0 108h128" stroke="' + ink + '" stroke-opacity=".15" stroke-width="2"/>'
        : '<rect x="14" y="14" width="100" height="100" fill="none" stroke="' + ink + '" stroke-opacity=".12"/><circle cx="104" cy="24" r="28" fill="' + c1 + '" opacity=".08"/>';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128" role="img" aria-label="Demonstration illustration">' +
      '<rect width="128" height="128" fill="' + bg + '"/>' + grid +
      '<ellipse cx="64" cy="112" rx="38" ry="6" fill="' + ink + '" opacity=".12"/>' +
      (shapes[product.kind] || shapes.headphones) + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  var api = {
    PRODUCTS: PRODUCTS, CATEGORIES: CATEGORIES, RETAILERS: RETAILERS, I18N: I18N,
    state: state, t: t, catName: catName, retName: retName, titleOf: titleOf, money: money,
    filtered: filtered, suggestions: suggestions, getProduct: getProduct, getRetailer: getRetailer,
    subscribe: subscribe, update: update, setView: setView, parseHash: parseHash, navigate: navigate,
    toggleFav: toggleFav, toggleCompare: toggleCompare, clearFilters: clearFilters,
    setLang: setLang, setTheme: setTheme, openAffiliate: openAffiliate, closeModal: closeModal,
    art: art, escape: function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  };
  global.SHOPDEMO = api;

  /* Shared interaction layer */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action],[data-view],[data-product],[data-retailer],[data-fav],[data-compare],[data-suggestion],[data-demo-state],[data-affiliate],[data-clear],[data-lang],[data-theme-toggle],[data-modal-close]');
    if (!el) return;
    if (el.hasAttribute('data-modal-close')) { closeModal(); return; }
    if (el.hasAttribute('data-action')) {
      var a = el.getAttribute('data-action');
      if (a === 'menu') { state.mobileMenu = !state.mobileMenu; update('menu'); return; }
      if (a === 'search-focus') { var s = document.querySelector('[data-search]'); if (s) s.focus(); return; }
      if (a === 'modal-close') { closeModal(); return; }
    }
    if (el.hasAttribute('data-lang')) { setLang(el.getAttribute('data-lang') || (state.lang === 'en' ? 'ar' : 'en')); return; }
    if (el.hasAttribute('data-theme-toggle')) { setTheme(state.theme === 'dark' ? 'light' : 'dark'); return; }
    if (el.hasAttribute('data-view')) { navigate(el.getAttribute('data-view')); return; }
    if (el.hasAttribute('data-product')) { navigate('product', el.getAttribute('data-product')); return; }
    if (el.hasAttribute('data-retailer')) { navigate('retailer', el.getAttribute('data-retailer')); return; }
    if (el.hasAttribute('data-fav')) { toggleFav(el.getAttribute('data-fav')); return; }
    if (el.hasAttribute('data-compare')) {
      var msg = toggleCompare(el.getAttribute('data-compare'));
      var toast = document.getElementById('demo-toast');
      if (toast) { toast.textContent = msg; toast.classList.add('show'); setTimeout(function () { toast.classList.remove('show'); }, 2200); }
      return;
    }
    if (el.hasAttribute('data-suggestion')) {
      var s = el.getAttribute('data-suggestion').split(':');
      state.query = ''; state.suggestionIndex = -1;
      if (s[0] === 'product') navigate('product', s[1]);
      else if (s[0] === 'category') { state.cats = [s[1]]; navigate('browse'); }
      else if (s[0] === 'retailer') navigate('retailer', s[1]);
      return;
    }
    if (el.hasAttribute('data-demo-state')) {
      state.demoState = el.getAttribute('data-demo-state');
      if (state.view !== 'browse') { state.view = 'browse'; location.hash = '#/browse'; }
      update('demo');
      return;
    }
    if (el.hasAttribute('data-affiliate')) { openAffiliate(el.getAttribute('data-affiliate')); return; }
    if (el.hasAttribute('data-clear')) { clearFilters(); return; }
  });

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.hasAttribute('data-search')) { state.query = el.value; state.suggestionIndex = -1; update('search'); }
    if (el.getAttribute && el.getAttribute('data-filter') === 'max') { state.maxPrice = Number(el.value); update('filter'); }
    if (el.getAttribute && el.getAttribute('data-budget')) { state.budget = Number(el.value); update('budget'); }
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    var f = el.getAttribute && el.getAttribute('data-filter');
    if (f === 'cat' || f === 'retailer') {
      var key = el.value;
      var arr = f === 'cat' ? state.cats : state.retailers;
      var i = arr.indexOf(key);
      if (el.checked && i === -1) arr.push(key);
      if (!el.checked && i !== -1) arr.splice(i, 1);
      update('filter');
    }
    if (el.hasAttribute && el.hasAttribute('data-sort')) { state.sort = el.value; update('sort'); }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName))) {
      var s = document.querySelector('[data-search]');
      if (s) { e.preventDefault(); s.focus(); }
    }
    if (e.key === 'Escape') { closeModal(); state.suggestionIndex = -1; update('escape'); }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      var sug = document.querySelectorAll('[data-suggestion]');
      if (sug.length && document.activeElement && document.activeElement.hasAttribute('data-search')) {
        e.preventDefault();
        state.suggestionIndex = (state.suggestionIndex + (e.key === 'ArrowDown' ? 1 : -1) + sug.length) % sug.length;
        sug[state.suggestionIndex].focus();
      }
    }
  });
  window.addEventListener('hashchange', function () { parseHash(); update('hash'); });

  document.addEventListener('DOMContentLoaded', function () {
    parseHash();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = 'ltr';
    document.documentElement.setAttribute('data-theme', state.theme);
    if (typeof global.mountConcept === 'function') global.mountConcept();
    update('init');
  });
})(window);
