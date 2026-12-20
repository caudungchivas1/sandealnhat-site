/* ==========================================================================
   HỆ THỐNG ĐA NGÔN NGỮ (VI / EN / JA) — Săn Deal Nhật
   Hỗ trợ ?lang=vi|en|ja, lưu trong localStorage, dịch toàn bộ giao diện
   mà không làm ảnh hưởng đến dữ liệu 664 deal trong app.js.
   ========================================================================== */

(function () {
  const STORAGE_KEY = "sandealnhat_lang_v1";
  const SUPPORTED = ["vi", "en", "ja"];

  const CATEGORY_LABELS = {
    vi: {
      camera: "Máy ảnh & ống kính",
      phone: "Điện thoại",
      audio: "Âm thanh",
      games: "Game & máy chơi game",
      pc: "PC & phụ kiện",
      electronics: "Điện tử",
      apps: "App & dịch vụ số",
      appliances: "Gia dụng",
      living: "Đời sống & nhà ở",
      beauty: "Làm đẹp",
      food: "Thực phẩm",
      outdoor: "Ngoài trời & xe",
      fashion: "Thời trang"
    },
    en: {
      camera: "Cameras & Lenses",
      phone: "Smartphones",
      audio: "Audio",
      games: "Games & Consoles",
      pc: "PC & Accessories",
      electronics: "Electronics",
      apps: "Apps & Digital",
      appliances: "Home Appliances",
      living: "Home & Living",
      beauty: "Beauty",
      food: "Food & Drinks",
      outdoor: "Outdoor & Auto",
      fashion: "Fashion"
    },
    ja: {
      camera: "カメラ・レンズ",
      phone: "スマートフォン",
      audio: "オーディオ",
      games: "ゲーム・本体",
      pc: "PC・周辺機器",
      electronics: "家電・電子機器",
      apps: "アプリ・デジタル",
      appliances: "生活家電",
      living: "日用品・暮らし",
      beauty: "美容・コスメ",
      food: "食品・飲料",
      outdoor: "アウトドア・車",
      fashion: "ファッション"
    }
  };

  const DICT = {
    vi: {
      metaTitle: "Săn Deal Nhật — Deal Nhật nguồn giá rõ ràng mỗi ngày",
      metaDesc: "Cổng tổng hợp deal Nhật nguồn giá rõ ràng từ các sàn thương mại điện tử tại Nhật — giảm giá, chương trình ưu đãi, đối chiếu giá thu mua và hướng dẫn săn deal mỗi ngày.",
      brandTagline: "Nguồn giá rõ ràng · Cập nhật mỗi ngày",
      navDeals: "Deal hôm nay",
      navCampaigns: "Chương trình",
      navGuides: "Hướng dẫn",
      navCategories: "Danh mục",
      discordBtn: "Vào Discord",
      discordSubnote: "Link mời sẽ được cập nhật",
      heroKicker: "Tạp chí săn deal tại Nhật · Cập nhật có chọn lọc",
      heroTitle: "Deal Nhật nguồn giá rõ ràng, gom về một chỗ.",
      heroSub: ["giảm giá", "chương trình ưu đãi", "phiếu giảm giá", "hướng dẫn săn deal"],
      shortcuts: [
        ["Deal hôm nay", "Giá giảm & mã ưu đãi mới"],
        ["Chương trình ưu đãi", "Hoàn điểm & sự kiện đang mở"],
        ["Lịch sale sắp tới", "Canh trước các đợt giảm lớn"],
        ["Hướng dẫn săn deal", "Mẹo tích điểm & chọn thời điểm"]
      ],
      featuredEyebrow: "Biên tập chọn lọc",
      featuredTitle: "Nổi bật",
      searchLabel: "Tìm kiếm deal trong ngày",
      searchPlaceholder: "Nhập tên sản phẩm, sàn hoặc danh mục (vd: tai nghe, nồi cơm, Rakuten)...",
      searchSubmit: "Tìm",
      searchHint: "Lọc trực tiếp danh sách deal bên dưới theo từ khóa không phân biệt dấu.",
      quickCatsLabel: "Danh mục nhanh",
      trustItems: [
        "3 sàn theo dõi: <strong>Amazon · Rakuten · Yahoo!</strong>",
        "Nguồn giá rõ ràng, ghi kèm ngày cập nhật",
        "Cập nhật mỗi ngày",
        "Miễn phí hoàn toàn"
      ],
      dealsEyebrow: "Tổng hợp giảm giá",
      dealsTitle: "Deal hôm nay",
      dealsNoticeBadge: "Nguồn giá rõ ràng",
      filterStoreLabel: "Sàn:",
      filterCatLabel: "Danh mục:",
      filterAll: "Tất cả",
      filterAllCat: "Tất cả danh mục",
      emptyTitle: "Không tìm thấy deal nào khớp với bộ lọc hiện tại.",
      emptyDesc: "Thử đổi từ khóa hoặc đặt lại bộ lọc sàn và danh mục.",
      resetBtn: "Xóa toàn bộ bộ lọc",
      campEyebrow: "Sắp xếp theo hạn chót gần nhất",
      campTitle: "Chương trình đang diễn ra",
      campPill: "Đang diễn ra",
      campNoticeBadge: "Theo thông báo của sàn",
      campNoticeText: "Thời gian và điều kiện chương trình theo thông báo của từng sàn.",
      upcomingTitle: "Sắp bắt đầu",
      upcomingNote: "Chương trình sắp tới",
      catEyebrow: "Duyệt theo ngành hàng",
      catTitle: "Danh mục",
      catSub: "Chọn một danh mục để lọc nhanh lưới deal ở trên.",
      guidesEyebrow: "Sổ tay mua sắm tại Nhật · Biên tập độc lập",
      guidesTitle: "Hướng dẫn săn deal",
      guidesCounter: "8 bài hướng dẫn thực tế cho người mua sắm tại Nhật",
      howEyebrow: "Quy trình biên tập",
      howTitle: "Cách tra deal",
      howSub: "Mỗi deal được tổng hợp và sao chép giá từ các nguồn cố định theo 3 bước.",
      steps: [
        ["Sao chép giá bán từ mottoku", "Tra giá bán theo mã JAN trên mottoku, sao chép giá bán và điểm thưởng kèm ngày ghi nhận của nguồn."],
        ["Đối chiếu giá thu mua trên Kaitori X", "Lấy giá thu mua cao nhất cùng mã JAN từ Kaitori X, tính chênh lệch theo công thức trên số đã sao chép (chỉ để tham khảo, không phải cam kết lợi nhuận)."],
        ["Đăng kèm nguồn và ngày giá", "Mỗi thẻ deal ghi rõ nguồn giá, ngày ghi nhận và dẫn về trang bán gốc để bạn tự xem thêm trước khi mua."]
      ],
      discordEyebrow: "Cộng đồng miễn phí",
      discordTitle: "Nhận thông báo deal sớm ngay trên Discord",
      discordBody: "Deal ngon tại Nhật thường hết suất hoặc quay về giá cũ chỉ sau vài giờ. Tham gia cộng đồng Săn Deal Nhật để theo dõi theo đúng danh mục bạn cần — gọn gàng, không spam.",
      discordCta: "Vào Discord Săn Deal Nhật",
      footerHow: "Cách tra deal",
      footerAbout: "Giới thiệu",
      footerPrivacy: "Chính sách bảo mật & PR",
      footerPR: "<strong>Công khai PR / Liên kết tiếp thị:</strong> Một số liên kết sản phẩm hoặc chương trình trên Săn Deal Nhật có thể là liên kết tiếp thị liên kết (PR/Affiliate). Săn Deal Nhật có thể nhận hoa hồng giới thiệu từ sàn thương mại điện tử khi bạn mua qua liên kết đó — mức giá bạn trả hoàn toàn không thay đổi.",
      footerDisclaimer: "<strong>Miễn trừ trách nhiệm:</strong> Giá bán, mức giảm, điều kiện hoàn điểm và tình trạng tồn kho có thể thay đổi bất cứ lúc nào từ phía nhà bán hàng hoặc sàn giao dịch. Vui lòng kiểm tra lại thông tin cuối cùng tại trang bán trước khi thanh toán.",
      footerCopy: "© 2026 Săn Deal Nhật. Nội dung biên tập độc lập, không bán hàng trực tiếp.",
      buyBtn: "Mua →",
      priceTableBtn: "Bảng giá →",
      loadMorePrefix: "Xem thêm",
      loadMoreLeft: "còn",
      showAllPrefix: "Xem tất cả",
      showing: "Hiển thị",
      dealsUnit: "deal",
      matched: "khớp",
      total: "tổng",
      effectivePrice: "Giá thực chất:",
      spread: "Chênh lệch:",
      topBuyback: "Thu mua cao nhất:",
      source: "Nguồn:",
      updated: "Cập nhật"
    },
    en: {
      metaTitle: "San Deal Nhat — Daily Verified-Source Japan Deals",
      metaDesc: "Daily curated deals from Amazon Japan, Rakuten, and Yahoo! Shopping — discounts, point campaigns, buyback price references, and Japan shopping guides.",
      brandTagline: "Clear price sources · Updated daily",
      navDeals: "Today's Deals",
      navCampaigns: "Campaigns",
      navGuides: "Guides",
      navCategories: "Categories",
      discordBtn: "Join Discord",
      discordSubnote: "Invite link coming soon",
      heroKicker: "Japan Deal Digest · Curated Daily",
      heroTitle: "Japan deals with clear price sources, all in one place.",
      heroSub: ["discounts", "point campaigns", "coupons", "shopping guides"],
      shortcuts: [
        ["Today's Deals", "Fresh markdowns & coupon drops"],
        ["Point Campaigns", "Active cashback & store events"],
        ["Upcoming Sales", "Plan ahead for major sale events"],
        ["Shopping Guides", "Point-earning & timing tips"]
      ],
      featuredEyebrow: "Editor's Picks",
      featuredTitle: "Featured",
      searchLabel: "Search today's deals",
      searchPlaceholder: "Search product name, JAN, store, or category (e.g., headphones, Rakuten)...",
      searchSubmit: "Search",
      searchHint: "Filter the deal grid below instantly by keyword or JAN code.",
      quickCatsLabel: "Quick Categories",
      trustItems: [
        "3 stores tracked: <strong>Amazon · Rakuten · Yahoo!</strong>",
        "Transparent price sources with date stamps",
        "Updated daily",
        "100% free to use"
      ],
      dealsEyebrow: "Curated Markdowns",
      dealsTitle: "Today's Deals",
      dealsNoticeBadge: "Clear Price Sources",
      filterStoreLabel: "Store:",
      filterCatLabel: "Category:",
      filterAll: "All",
      filterAllCat: "All categories",
      emptyTitle: "No deals match your current filters.",
      emptyDesc: "Try a different keyword or reset the store and category filters.",
      resetBtn: "Reset all filters",
      campEyebrow: "Sorted by nearest deadline",
      campTitle: "Active Campaigns",
      campPill: "Live Now",
      campNoticeBadge: "Per store notice",
      campNoticeText: "Campaign schedules and eligibility follow each marketplace's official rules.",
      upcomingTitle: "Starting Soon",
      upcomingNote: "Upcoming events",
      catEyebrow: "Browse by department",
      catTitle: "Categories",
      catSub: "Pick a category to filter the deal list above.",
      guidesEyebrow: "Japan Shopping Handbook · Independent Editorial",
      guidesTitle: "Deal-Hunting Guides",
      guidesCounter: "8 practical guides for shopping smart in Japan",
      howEyebrow: "Editorial Workflow",
      howTitle: "How We Track Deals",
      howSub: "Every listing is compiled from fixed reference sources in 3 transparent steps.",
      steps: [
        ["Record store prices from mottoku", "Look up JAN-coded listings on mottoku and record store prices, points, and source timestamps."],
        ["Cross-reference Kaitori X buyback", "Pull the highest matching JAN buyback price from Kaitori X to calculate reference spreads (reference only, not guaranteed profit)."],
        ["Publish with source & date", "Every deal card includes its price source, date stamp, and direct link to the retailer page."]
      ],
      discordEyebrow: "Free Community",
      discordTitle: "Get early deal alerts on Discord",
      discordBody: "Top Japan deals sell out or revert in hours. Join the San Deal Nhat community to follow only the categories you care about — clean, no spam.",
      discordCta: "Join San Deal Nhat Discord",
      footerHow: "How We Track",
      footerAbout: "About",
      footerPrivacy: "Privacy & PR Policy",
      footerPR: "<strong>PR / Affiliate Disclosure:</strong> Some product and campaign links on San Deal Nhat are affiliate (PR) links. As an Amazon Associate and partner of Rakuten/Yahoo! Shopping, we may earn a commission on qualifying purchases at no extra cost to you.",
      footerDisclaimer: "<strong>Disclaimer:</strong> Prices, discounts, point campaigns, and stock availability may change at any time on the retailer's site. Always confirm final terms at checkout.",
      footerCopy: "© 2026 San Deal Nhat. Independent editorial site, not a direct retailer.",
      buyBtn: "Buy →",
      priceTableBtn: "Prices →",
      loadMorePrefix: "Load",
      loadMoreLeft: "left",
      showAllPrefix: "Show all",
      showing: "Showing",
      dealsUnit: "deals",
      matched: "matched",
      total: "total",
      effectivePrice: "Effective price:",
      spread: "Spread:",
      topBuyback: "Top buyback:",
      source: "Source:",
      updated: "Updated"
    },
    ja: {
      metaTitle: "Săn Deal Nhật — 毎日更新・価格出典つき日本お得情報まとめ",
      metaDesc: "Amazon・楽天市場・Yahoo!ショッピングのセール情報、ポイントキャンペーン、買取価格の参考比較、ポイ活ガイドを毎日わかりやすくまとめています。",
      brandTagline: "価格出典つき · 毎日更新",
      navDeals: "本日のセール",
      navCampaigns: "キャンペーン",
      navGuides: "攻略ガイド",
      navCategories: "カテゴリー",
      discordBtn: "Discordに参加",
      discordSubnote: "招待リンクは順次公開",
      heroKicker: "日本のお得情報メディア · 毎日厳選更新",
      heroTitle: "出典がわかる日本のお得情報を、ひとまとめに。",
      heroSub: ["タイムセール", "ポイント還元", "クーポン情報", "ポイ活ガイド"],
      shortcuts: [
        ["本日のセール", "最新の値下げ・クーポン情報"],
        ["開催中キャンペーン", "ポイント還元・エントリー情報"],
        ["今後のセール予定", "大型セールを事前にチェック"],
        ["攻略ガイド", "SPU・買い回り・ポイ活のコツ"]
      ],
      featuredEyebrow: "編集部ピックアップ",
      featuredTitle: "注目セール",
      searchLabel: "本日のセールを検索",
      searchPlaceholder: "商品名・JANコード・ショップ名で検索（例：イヤホン、楽天）...",
      searchSubmit: "検索",
      searchHint: "下のセール一覧をキーワードやJANコードでリアルタイム絞り込みします。",
      quickCatsLabel: "クイックカテゴリー",
      trustItems: [
        "主要3モール対応：<strong>Amazon · 楽天 · Yahoo!</strong>",
        "価格の取得元と更新日を明記",
        "毎日アップデート",
        "完全無料で利用可能"
      ],
      dealsEyebrow: "セール一覧",
      dealsTitle: "本日のセール",
      dealsNoticeBadge: "価格出典を明記",
      filterStoreLabel: "ショップ：",
      filterCatLabel: "カテゴリー：",
      filterAll: "すべて",
      filterAllCat: "すべてのカテゴリー",
      emptyTitle: "条件に一致するセールが見つかりませんでした。",
      emptyDesc: "キーワードを変更するか、ショップ・カテゴリーの絞り込みを解除してください。",
      resetBtn: "絞り込みをすべて解除",
      campEyebrow: "終了日が近い順に表示",
      campTitle: "開催中のキャンペーン",
      campPill: "開催中",
      campNoticeBadge: "各モールの公式案内基準",
      campNoticeText: "開催期間・エントリー条件は各ショップの公式案内をご確認ください。",
      upcomingTitle: "まもなく開始",
      upcomingNote: "開催予定のイベント",
      catEyebrow: "ジャンルから探す",
      catTitle: "カテゴリー",
      catSub: "カテゴリーを選ぶと上のセール一覧をすばやく絞り込めます。",
      guidesEyebrow: "お得に買うための実用ガイド · 独自編集",
      guidesTitle: "セール・ポイ活ガイド",
      guidesCounter: "日本のネット通販に役立つ8本の保存版ガイド",
      howEyebrow: "編集プロセス",
      howTitle: "価格調査の方法",
      howSub: "掲載する各セール情報は、固定の参照元から3ステップで整理しています。",
      steps: [
        ["mottokuで販売価格を確認", "JANコードをもとにmottokuの販売価格・付与ポイント・取得日を記録します。"],
        ["Kaitori Xで最高買取価格を参照", "同一JANの最高買取価格をKaitori Xから参照し、参考差額を算出します（利益を保証するものではありません）。"],
        ["出典と取得日を添えて掲載", "各カードに情報元・更新日・販売ページへのリンクを明記し、購入前にご自身で確認できるようにしています。"]
      ],
      discordEyebrow: "無料コミュニティ",
      discordTitle: "Discordで最新セール速報を受け取る",
      discordBody: "人気商品の大幅値下げは数時間で終了することも珍しくありません。Săn Deal NhậtのDiscordに参加して、気になるカテゴリーだけを効率よくチェックできます。",
      discordCta: "Discordコミュニティに参加",
      footerHow: "価格調査の方法",
      footerAbout: "運営者情報",
      footerPrivacy: "プライバシーポリシー・PR表記",
      footerPR: "<strong>PR・アフィリエイト表記：</strong>当サイトにはAmazonアソシエイト、楽天アフィリエイト、Yahoo!ショッピング等のアフィリエイトリンク（PR）が含まれます。Amazonのアソシエイトとして、Săn Deal Nhậtは適格販売により収入を得ています。リンク経由の購入でもお客様の負担額は変わりません。",
      footerDisclaimer: "<strong>免責事項：</strong>掲載している販売価格・ポイント還元率・在庫状況は各販売元の都合により変動する場合があります。ご購入前に必ず販売ページの最新情報をご確認ください。",
      footerCopy: "© 2026 Săn Deal Nhật. 独立運営の情報サイトであり、直接販売は行っておりません。",
      buyBtn: "購入 →",
      priceTableBtn: "価格表 →",
      loadMorePrefix: "さらに",
      loadMoreLeft: "残り",
      showAllPrefix: "すべて表示",
      showing: "表示中",
      dealsUnit: "件",
      matched: "件一致",
      total: "全",
      effectivePrice: "実質価格：",
      spread: "参考差額：",
      topBuyback: "最高買取：",
      source: "情報元：",
      updated: "更新"
    }
  };

  let currentLang = "vi";
  let isApplyingDynamic = false;

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get("lang") || "").toLowerCase();
    if (SUPPORTED.includes(qLang)) return qLang;
    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (SUPPORTED.includes(saved)) return saved;
    } catch (_) {}
    return "vi";
  }

  function setText(selector, text) {
    const el = document.querySelector(selector);
    if (el && typeof text === "string") el.textContent = text;
  }

  function setHTML(selector, html) {
    const el = document.querySelector(selector);
    if (el && typeof html === "string") el.innerHTML = html;
  }

  function translateDynamicElements(lang) {
    if (isApplyingDynamic) return;
    isApplyingDynamic = true;
    try {
      const t = DICT[lang];
      const catMap = CATEGORY_LABELS[lang];

      // 1. Store filter "All" button
      const storeAll = document.querySelector('#store-filters [data-store="all"]');
      if (storeAll) storeAll.textContent = t.filterAll;

      // 2. Category filter pills & quick links & category cards
      const catAll = document.querySelector('#category-filters [data-category="all"]');
      if (catAll) catAll.textContent = t.filterAllCat;

      document.querySelectorAll("#category-filters [data-category]").forEach((btn) => {
        const id = btn.dataset.category;
        if (id && id !== "all" && catMap[id]) btn.textContent = catMap[id];
      });
      document.querySelectorAll("#quick-cat-links [data-jump-category]").forEach((link) => {
        const id = link.dataset.jumpCategory;
        if (id && catMap[id]) link.textContent = catMap[id];
      });
      document.querySelectorAll("#category-grid [data-jump-category]").forEach((card) => {
        const id = card.dataset.jumpCategory;
        const h3 = card.querySelector("h3");
        if (id && h3 && catMap[id]) h3.textContent = catMap[id];
      });

      // 3. Deal cards labels (safe text-node / targeted replacements)
      if (lang !== "vi") {
        document.querySelectorAll("#deals-grid .deal-store-btn").forEach((a) => {
          if (a.textContent.trim().startsWith("Mua")) a.textContent = t.buyBtn;
        });
        document.querySelectorAll("#deals-grid .deal-detail-trigger").forEach((btn) => {
          btn.textContent = t.priceTableBtn;
        });
        document.querySelectorAll("#deals-grid .deal-panel-effective").forEach((el) => {
          el.innerHTML = el.innerHTML.replace("Giá thực chất:", t.effectivePrice);
        });
        document.querySelectorAll("#deals-grid .deal-panel-spread").forEach((el) => {
          el.innerHTML = el.innerHTML.replace("Chênh lệch:", t.spread);
        });
        document.querySelectorAll("#deals-grid .deal-buyback-info").forEach((el) => {
          el.innerHTML = el.innerHTML.replace("Thu mua cao nhất:", t.topBuyback);
        });
        document.querySelectorAll("#deals-grid .deal-source").forEach((el) => {
          el.textContent = el.textContent.replace(/^Nguồn:/, t.source);
        });
        document.querySelectorAll("#deals-grid .deal-date").forEach((el) => {
          el.textContent = el.textContent.replace(/^Cập nhật/, t.updated);
        });
      }

      // 4. Deals counter & pagination buttons
      const counter = document.getElementById("deals-counter");
      if (counter && lang !== "vi") {
        const txt = counter.textContent || "";
        const m1 = txt.match(/Hiển thị\s+(\d+)\s*\/\s*(\d+)\s*deal khớp\s*\(tổng\s*(\d+)\)/);
        const m2 = txt.match(/Hiển thị\s+(\d+)\s*\/\s*(\d+)\s*deal/);
        if (m1) {
          counter.textContent = lang === "en"
            ? `${t.showing} ${m1[1]} / ${m1[2]} ${t.matched} (${t.total} ${m1[3]})`
            : `${m1[1]} / ${m1[2]} ${t.matched}（${t.total}${m1[3]}${t.dealsUnit}）`;
        } else if (m2) {
          counter.textContent = lang === "en"
            ? `${t.showing} ${m2[1]} / ${m2[2]} ${t.dealsUnit}`
            : `${m2[1]} / ${m2[2]} ${t.dealsUnit}を${t.showing}`;
        }
      }

      const moreBtn = document.querySelector('#deals-pagination [data-deals-action="more"]');
      if (moreBtn && lang !== "vi") {
        const m = (moreBtn.textContent || "").match(/Xem thêm\s+(\d+)\s+deal\s+\(còn\s+(\d+)\)/);
        if (m) {
          moreBtn.textContent = lang === "en"
            ? `Load ${m[1]} more deals (${m[2]} left)`
            : `さらに${m[1]}件を表示（残り${m[2]}件）`;
        }
      }
      const allBtn = document.querySelector('#deals-pagination [data-deals-action="all"]');
      if (allBtn && lang !== "vi") {
        const m = (allBtn.textContent || "").match(/Xem tất cả\s*\((\d+)\)/);
        if (m) {
          allBtn.textContent = `${t.showAllPrefix} (${m[1]})`;
        }
      }
      const pageInfo = document.querySelector("#deals-pagination .deals-pagination-info");
      if (pageInfo && lang !== "vi") {
        const nums = pageInfo.textContent.match(/\d+/g);
        if (nums && nums.length >= 2) {
          pageInfo.innerHTML = lang === "en"
            ? `Showing <strong>${nums[0]}</strong> of <strong>${nums[1]}</strong> deals`
            : `全 <strong>${nums[1]}</strong> 件中 <strong>${nums[0]}</strong> 件を表示中`;
        }
      }
    } finally {
      isApplyingDynamic = false;
    }
  }

  function applyStaticTranslations(lang) {
    const t = DICT[lang];
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.metaDesc);

    document.querySelectorAll(".brand-tagline").forEach((el) => {
      el.textContent = t.brandTagline;
    });

    // Main nav & mobile drawer
    const navPairs = [
      ['a[href="#deals"]', t.navDeals],
      ['a[href="#campaigns"]', t.navCampaigns],
      ['a[href="#guides"]', t.navGuides],
      ['a[href="#categories"]', t.navCategories],
      ['a[href="#tra-deal"]', t.footerHow],
      ['a[href="about.html"]', t.footerAbout],
      ['a[href="privacy.html"]', t.footerPrivacy]
    ];
    navPairs.forEach(([sel, label]) => {
      document.querySelectorAll(`.main-nav ${sel}, .mobile-drawer ${sel}, .footer-links ${sel}`).forEach((el) => {
        el.textContent = label;
      });
    });

    document.querySelectorAll('.header-actions [data-placeholder="discord"] span').forEach((el) => {
      el.textContent = t.discordBtn;
    });
    document.querySelectorAll('.mobile-drawer [data-placeholder="discord"], .footer-links [data-placeholder="discord"]').forEach((el) => {
      el.textContent = t.discordBtn;
    });
    document.querySelectorAll(".cta-subnote, .banner-subnote").forEach((el) => {
      el.textContent = t.discordSubnote;
    });

    // Hero
    const kicker = document.querySelector(".hero-kicker");
    if (kicker) {
      kicker.innerHTML = `<span class="kicker-dot" aria-hidden="true"></span> ${t.heroKicker}`;
    }
    setText(".hero-copy h1", t.heroTitle);
    const subSpans = document.querySelectorAll(".hero-subtitle > span:not(.dot-sep)");
    subSpans.forEach((sp, i) => {
      if (t.heroSub[i]) sp.textContent = t.heroSub[i];
    });

    document.querySelectorAll(".shortcut-card").forEach((card, i) => {
      if (!t.shortcuts[i]) return;
      const titleEl = card.querySelector(".shortcut-title");
      const descEl = card.querySelector(".shortcut-desc");
      if (titleEl) titleEl.textContent = t.shortcuts[i][0];
      if (descEl) descEl.textContent = t.shortcuts[i][1];
    });

    // Featured
    setText("#featured .section-eyebrow", t.featuredEyebrow);
    setText("#featured .section-title", t.featuredTitle);

    // Search
    setText('label[for="deal-search"]', t.searchLabel);
    const searchInput = document.getElementById("deal-search");
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;
    setText(".search-submit", t.searchSubmit);
    setText(".search-hint", t.searchHint);
    setText(".quick-cats-col .panel-label", t.quickCatsLabel);

    // Trust strip
    document.querySelectorAll(".trust-item > span:last-child").forEach((el, i) => {
      if (t.trustItems[i]) el.innerHTML = t.trustItems[i];
    });

    // Deals
    setText("#deals .section-eyebrow", t.dealsEyebrow);
    setText("#deals .section-title", t.dealsTitle);
    setText("#deals .sample-notice-badge", t.dealsNoticeBadge);
    const filterLabels = document.querySelectorAll("#deals .filter-label");
    if (filterLabels[0]) filterLabels[0].textContent = t.filterStoreLabel;
    if (filterLabels[1]) filterLabels[1].textContent = t.filterCatLabel;
    setText("#deals-empty .empty-title", t.emptyTitle);
    setText("#deals-empty .empty-desc", t.emptyDesc);
    setText("#reset-filters-btn", t.resetBtn);

    // Campaigns
    setText("#campaigns .section-eyebrow", t.campEyebrow);
    setText("#campaigns .section-title", t.campTitle);
    setText("#campaigns .sample-pill-inline", t.campPill);
    setText("#campaigns .sample-notice-badge", t.campNoticeBadge);
    setText("#campaigns .sample-notice > span:last-child", t.campNoticeText);
    setText("#upcoming h3", t.upcomingTitle);
    setText("#upcoming .upcoming-note", t.upcomingNote);

    // Categories
    setText("#categories .section-eyebrow", t.catEyebrow);
    setText("#categories .section-title", t.catTitle);
    setText("#categories .section-sub", t.catSub);

    // Guides
    setText("#guides .section-eyebrow", t.guidesEyebrow);
    setText("#guides .section-title", t.guidesTitle);
    setText("#guides-counter", t.guidesCounter);

    // How we track
    setText("#tra-deal .section-eyebrow", t.howEyebrow);
    setText("#tra-deal .section-title", t.howTitle);
    setText("#tra-deal .section-sub", t.howSub);
    document.querySelectorAll("#tra-deal .step-card").forEach((card, i) => {
      if (!t.steps[i]) return;
      const h3 = card.querySelector("h3");
      const p = card.querySelector("p");
      if (h3) h3.textContent = t.steps[i][0];
      if (p) p.textContent = t.steps[i][1];
    });

    // Discord banner
    setText("#discord .banner-eyebrow", t.discordEyebrow);
    setText("#discord h2", t.discordTitle);
    setText("#discord .discord-banner-copy > p:last-child", t.discordBody);
    setText('#discord [data-placeholder="discord"] span', t.discordCta);

    // Footer disclosures
    const footerPs = document.querySelectorAll(".footer-disclosures p");
    if (footerPs[0]) footerPs[0].innerHTML = t.footerPR;
    if (footerPs[1]) footerPs[1].innerHTML = t.footerDisclaimer;
    setText(".footer-bottom p", t.footerCopy);

    // Update switcher button active state
    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setLang(lang, persist = true) {
    if (!SUPPORTED.includes(lang)) lang = "vi";
    const changed = lang !== currentLang;
    currentLang = lang;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {}
    }

    // If switching back to Vietnamese after non-VI dynamic edits, re-render deals via existing reset/render trigger
    if (changed && lang === "vi") {
      const activeStore = document.querySelector("#store-filters .filter-pill.is-active");
      if (activeStore) activeStore.click();
    }

    applyStaticTranslations(lang);
    translateDynamicElements(lang);
  }

  function init() {
    currentLang = detectInitialLang();

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".lang-btn[data-lang]");
      if (!btn) return;
      setLang(btn.dataset.lang, true);
    });

    // Observe dynamic updates in deals grid / pagination / filters
    const targets = ["deals-grid", "deals-pagination", "deals-counter", "category-filters", "quick-cat-links", "category-grid"];
    const observer = new MutationObserver(() => {
      if (currentLang !== "vi") {
        translateDynamicElements(currentLang);
      }
    });
    targets.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el, { childList: true, subtree: false, characterData: true });
    });

    if (currentLang !== "vi") {
      applyStaticTranslations(currentLang);
      translateDynamicElements(currentLang);
    } else {
      document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
        const active = btn.dataset.lang === "vi";
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }
  }

  window.SanDealI18n = {
    setLang,
    getLang: () => currentLang
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
