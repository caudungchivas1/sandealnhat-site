/* ==========================================================================
   Săn Deal Nhật — Complete Multi-language Runtime (VI / EN / JA)
   - Manages language persistence (?lang= query param + localStorage)
   - Translates static chrome on index.html, about.html, privacy.html
   - Exposes window.SanDealI18n API for app.js & guides.js
   - Dispatches "sandeal:langchange" so dynamic views re-render cleanly
   ========================================================================== */

(function initSanDealI18n() {
  const STORAGE_KEY = "sandealnhat_lang_v1";
  const SUPPORTED = ["vi", "en", "ja"];
  const DISCORD_URL = "https://discord.gg/SJxErmYAv";

  const BRAND_NAMES = {
    vi: "Săn Deal Nhật",
    en: "San Deal Nhat",
    ja: "サンディール日本"
  };

  const CATEGORIES = {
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
      appliances: "Appliances",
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
      electronics: "家電・デジタル",
      apps: "アプリ・サービス",
      appliances: "生活家電",
      living: "日用品・暮らし",
      beauty: "美容・コスメ",
      food: "食品・飲料",
      outdoor: "アウトドア・車",
      fashion: "ファッション"
    }
  };

  const UI = {
    vi: {
      allStores: "Tất cả",
      allCategories: "Tất cả danh mục",
      newBadge: "Mới",
      sampleBadge: "Mẫu",
      prAria: "Liên kết tiếp thị PR",
      favAdd: "Thêm vào yêu thích",
      favRemove: "Bỏ yêu thích",
      favSavedTitle: "Đã lưu",
      favSaveTitle: "Lưu deal",
      favAddedToast: "Đã lưu vào danh sách yêu thích.",
      favRemovedToast: "Đã bỏ khỏi danh sách yêu thích.",
      topBuyback: "Thu mua cao nhất:",
      atShop: "tại",
      noBuybackData: "Chưa có dữ liệu giá thu mua đối chiếu",
      effectivePriceLabel: "Giá thực chất:",
      effectiveMetricTitle: "Giá hiệu quả",
      effectiveMetricSub: "Giá − điểm − coupon",
      spreadLabel: "Chênh lệch:",
      spreadMetricTitle: "Chênh lệch (Thu mua − Hiệu quả)",
      spreadDisclaimer: "(phép tính trên giá tại thời điểm lấy thông tin, chưa gồm phí vận chuyển)",
      sourceLabel: "Nguồn:",
      updatedPrefix: "Cập nhật",
      recordedPrefix: "Ghi nhận",
      buyArrow: "Mua →",
      viewArrow: "Xem →",
      viewDealArrow: "Xem deal →",
      viewDealBtn: "Xem deal",
      priceTableDetail: "Bảng giá chi tiết →",
      priceTableShort: "Bảng giá →",
      cheapestBadge: "Rẻ nhất",
      colPlatform: "Sàn",
      colShop: "Shop",
      colPrice: "Giá",
      colAction: "Nút mua",
      formulaNoteLabel: "Phép tính & ghi chú:",
      storesComparing: "{n} sàn đang đối chiếu",
      storesBadge: "{n} sàn",
      priceTableAria: "Bảng so sánh giá {title}",
      lowestFormulaPoints: "Giá thấp nhất {base} − {pts}pt = giá hiệu quả {eff}",
      lowestFormulaPlain: "Giá thấp nhất {base} = giá hiệu quả {eff}",
      zeroYen: "0 yên",
      onSaleNow: "Đang bán",
      deadlinePrefix: "Hạn",
      expiresPrefix: "Hết hạn",
      expired: "Đã hết hạn",
      leftDays: "Còn {n} ngày",
      leftHours: "Còn {n} giờ",
      leftUnderHour: "Còn chưa đầy 1 giờ",
      started: "Đã bắt đầu",
      startsInDays: "Bắt đầu sau {n} ngày",
      startsInHours: "Bắt đầu sau {n} giờ",
      entryYes: "Cần đăng ký",
      entryNo: "Không cần đăng ký",
      dealsCountZero: "Hiển thị 0 / {total} deal",
      dealsCountAll: "Hiển thị {visible} / {total} deal",
      dealsCountFiltered: "Hiển thị {visible} / {matched} deal khớp (tổng {total})",
      paginationInfo: "Đang hiển thị <strong>{visible}</strong> trên <strong>{total}</strong> deal",
      loadMoreDeals: "Xem thêm {step} deal (còn {remaining})",
      viewAllDeals: "Xem tất cả ({total})",
      catDealCount: "{n} deal",
      pauseLabel: "Tạm dừng",
      resumeLabel: "Tiếp tục",
      slideAria: "Mức ưu đãi nổi bật {num} {unit}",
      slideDotAria: "Chuyển tới slide {idx}: {title}",
      copyLinkBtn: "Sao chép link",
      copyDealLinkAria: "Sao chép liên kết deal",
      copyGuideLinkAria: "Sao chép liên kết bài viết",
      closeDealModalAria: "Đóng chi tiết deal",
      closeGuideModalAria: "Đóng bài hướng dẫn",
      copiedDealToast: "Đã sao chép liên kết bảng giá deal.",
      copiedGuideToast: "Đã sao chép liên kết bài hướng dẫn.",
      copyFallbackToast: "Bạn có thể sao chép trực tiếp đường dẫn trên thanh địa chỉ.",
      filteredCategoryToast: "Đã lọc tới danh mục tương ứng bên dưới.",
      noBuyLinkToast: "Deal này chưa gắn liên kết mua hàng.",
      shopYahooDefault: "Gian hàng Yahoo! Shopping",
      shopRakutenDefault: "Gian hàng Rakuten",
      shopAmazonDefault: "Amazon.co.jp",
      shopGenericDefault: "Gian hàng tại {store}",
      guidesCounterAll: "{n} bài hướng dẫn thực tế cho người mua sắm tại Nhật",
      guidesCounterFiltered: "Hiển thị {shown} / {total} bài hướng dẫn",
      readGuideArrow: "Đọc hướng dẫn →",
      guideTakeaways: "Điểm chính cần nhớ",
      guideToc: "Mục lục nhanh",
      guideTocAria: "Mục lục bài viết",
      guideTipTitle: "Mẹo từ Săn Deal Nhật",
      guideRelatedTitle: "Đọc tiếp hướng dẫn khác"
    },
    en: {
      allStores: "All",
      allCategories: "All categories",
      newBadge: "New",
      sampleBadge: "Sample",
      prAria: "Affiliate PR link",
      favAdd: "Save to favorites",
      favRemove: "Remove from favorites",
      favSavedTitle: "Saved",
      favSaveTitle: "Save deal",
      favAddedToast: "Saved to your favorites.",
      favRemovedToast: "Removed from favorites.",
      topBuyback: "Top buyback:",
      atShop: "at",
      noBuybackData: "No buyback reference price available",
      effectivePriceLabel: "Effective price:",
      effectiveMetricTitle: "Effective price",
      effectiveMetricSub: "Price − points − coupon",
      spreadLabel: "Spread:",
      spreadMetricTitle: "Spread (Buyback − Effective)",
      spreadDisclaimer: "(calculated from recorded prices, shipping excluded)",
      sourceLabel: "Source:",
      updatedPrefix: "Updated",
      recordedPrefix: "Recorded",
      buyArrow: "Buy →",
      viewArrow: "View →",
      viewDealArrow: "View deal →",
      viewDealBtn: "View deal",
      priceTableDetail: "Detailed price table →",
      priceTableShort: "Price table →",
      cheapestBadge: "Lowest",
      colPlatform: "Store",
      colShop: "Shop",
      colPrice: "Price",
      colAction: "Buy link",
      formulaNoteLabel: "Calculation & notes:",
      storesComparing: "{n} stores compared",
      storesBadge: "{n} stores",
      priceTableAria: "Price comparison table for {title}",
      lowestFormulaPoints: "Lowest price {base} − {pts}pt = effective {eff}",
      lowestFormulaPlain: "Lowest price {base} = effective {eff}",
      zeroYen: "¥0",
      onSaleNow: "Available now",
      deadlinePrefix: "Ends",
      expiresPrefix: "Ends",
      expired: "Ended",
      leftDays: "{n}d left",
      leftHours: "{n}h left",
      leftUnderHour: "<1h left",
      started: "Started",
      startsInDays: "Starts in {n}d",
      startsInHours: "Starts in {n}h",
      entryYes: "Entry required",
      entryNo: "No entry needed",
      dealsCountZero: "Showing 0 / {total} deals",
      dealsCountAll: "Showing {visible} / {total} deals",
      dealsCountFiltered: "Showing {visible} / {matched} matching deals ({total} total)",
      paginationInfo: "Showing <strong>{visible}</strong> of <strong>{total}</strong> deals",
      loadMoreDeals: "Load {step} more ({remaining} left)",
      viewAllDeals: "Show all ({total})",
      catDealCount: "{n} deals",
      pauseLabel: "Pause",
      resumeLabel: "Resume",
      slideAria: "Featured highlight {num} {unit}",
      slideDotAria: "Go to slide {idx}: {title}",
      copyLinkBtn: "Copy link",
      copyDealLinkAria: "Copy deal link",
      copyGuideLinkAria: "Copy guide link",
      closeDealModalAria: "Close deal details",
      closeGuideModalAria: "Close guide",
      copiedDealToast: "Copied deal price-table link.",
      copiedGuideToast: "Copied guide link.",
      copyFallbackToast: "You can copy the URL directly from your address bar.",
      filteredCategoryToast: "Filtered to the matching category below.",
      noBuyLinkToast: "This deal does not have a store link yet.",
      shopYahooDefault: "Yahoo! Shopping store",
      shopRakutenDefault: "Rakuten store",
      shopAmazonDefault: "Amazon.co.jp",
      shopGenericDefault: "Store at {store}",
      guidesCounterAll: "{n} practical shopping guides for Japan",
      guidesCounterFiltered: "Showing {shown} / {total} guides",
      readGuideArrow: "Read guide →",
      guideTakeaways: "Key takeaways",
      guideToc: "Quick contents",
      guideTocAria: "Article contents",
      guideTipTitle: "Tip from San Deal Nhat",
      guideRelatedTitle: "Read more guides"
    },
    ja: {
      allStores: "すべて",
      allCategories: "すべてのカテゴリ",
      newBadge: "新着",
      sampleBadge: "サンプル",
      prAria: "アフィリエイトPRリンク",
      favAdd: "お気に入りに保存",
      favRemove: "お気に入りから削除",
      favSavedTitle: "保存済み",
      favSaveTitle: "ディールを保存",
      favAddedToast: "お気に入りに保存しました。",
      favRemovedToast: "お気に入りから削除しました。",
      topBuyback: "最高買取:",
      atShop: "買取店:",
      noBuybackData: "買取比較データなし",
      effectivePriceLabel: "実質価格:",
      effectiveMetricTitle: "実質価格",
      effectiveMetricSub: "価格 − ポイント − クーポン",
      spreadLabel: "差額:",
      spreadMetricTitle: "差額（買取 − 実質）",
      spreadDisclaimer: "（取得時点の価格に基づく参考計算・送料別）",
      sourceLabel: "出典:",
      updatedPrefix: "更新",
      recordedPrefix: "取得",
      buyArrow: "購入 →",
      viewArrow: "見る →",
      viewDealArrow: "詳細を見る →",
      viewDealBtn: "ディールを見る",
      priceTableDetail: "詳細価格表 →",
      priceTableShort: "価格表 →",
      cheapestBadge: "最安",
      colPlatform: "モール",
      colShop: "ショップ",
      colPrice: "価格",
      colAction: "購入リンク",
      formulaNoteLabel: "計算内訳・メモ:",
      storesComparing: "{n}モールを比較中",
      storesBadge: "{n}モール",
      priceTableAria: "{title} の価格比較表",
      lowestFormulaPoints: "最安値 {base} − {pts}pt ＝ 実質価格 {eff}",
      lowestFormulaPlain: "最安値 {base} ＝ 実質価格 {eff}",
      zeroYen: "¥0",
      onSaleNow: "販売中",
      deadlinePrefix: "終了",
      expiresPrefix: "期限",
      expired: "終了",
      leftDays: "残り{n}日",
      leftHours: "残り{n}時間",
      leftUnderHour: "残り1時間未満",
      started: "開催中",
      startsInDays: "あと{n}日で開始",
      startsInHours: "あと{n}時間で開始",
      entryYes: "要エントリー",
      entryNo: "エントリー不要",
      dealsCountZero: "0 / {total} 件を表示",
      dealsCountAll: "{visible} / {total} 件を表示",
      dealsCountFiltered: "{visible} / {matched} 件一致（全{total}件）",
      paginationInfo: "全 <strong>{total}</strong> 件中 <strong>{visible}</strong> 件を表示中",
      loadMoreDeals: "さらに{step}件表示（残り{remaining}件）",
      viewAllDeals: "すべて表示（{total}件）",
      catDealCount: "{n}件",
      pauseLabel: "一時停止",
      resumeLabel: "再開",
      slideAria: "注目ハイライト {num} {unit}",
      slideDotAria: "スライド{idx}へ移動: {title}",
      copyLinkBtn: "リンクをコピー",
      copyDealLinkAria: "ディールのリンクをコピー",
      copyGuideLinkAria: "ガイド記事のリンクをコピー",
      closeDealModalAria: "ディール詳細を閉じる",
      closeGuideModalAria: "ガイドを閉じる",
      copiedDealToast: "価格表リンクをコピーしました。",
      copiedGuideToast: "ガイド記事のリンクをコピーしました。",
      copyFallbackToast: "アドレスバーから直接URLをコピーしてください。",
      filteredCategoryToast: "該当カテゴリで絞り込みました。",
      noBuyLinkToast: "このディールにはまだ購入リンクが設定されていません。",
      shopYahooDefault: "Yahoo!ショッピング店舗",
      shopRakutenDefault: "楽天市場店舗",
      shopAmazonDefault: "Amazon.co.jp",
      shopGenericDefault: "{store}店舗",
      guidesCounterAll: "日本での買い物に役立つ実用ガイド {n}本",
      guidesCounterFiltered: "{shown} / {total} 本のガイドを表示中",
      readGuideArrow: "ガイドを読む →",
      guideTakeaways: "要点まとめ",
      guideToc: "目次",
      guideTocAria: "記事の目次",
      guideTipTitle: "サンディール日本からのヒント",
      guideRelatedTitle: "あわせて読みたいガイド"
    }
  };

  const SLIDES = {
    en: {
      "feat-oisix-20261217": {
        title: "Oisix 16-Item Trial Set 77% Off — ¥1,980 with Free Shipping",
        description:
          "Oisix's first-time trial box includes 16 items worth ¥8,900 for just ¥1,980 tax-included with free delivery. First-time customers only, one per household, limited quantity.",
        highlightNumber: "77%",
        highlightUnit: "OFF",
        highlightTag: "Food & Drinks",
        highlightCaption: "¥1,980 for 16 items worth ¥8,900, free shipping",
        editorialNote: "Non-cancellable once ordered; have rice and eggs ready for the two meal kits included."
      },
      "feat-audible-20261217": {
        title: "Audible Premium: 3 Months at ¥99/mo + ¥500 Amazon Gift Card",
        description:
          "Sign up via the campaign page before 23:59 on Dec 23: first 3 months are ¥99/month plus a ¥500 Amazon gift card emailed by Jan 31, 2027. Auto-renews at ¥1,500/month from month 4; cancel anytime.",
        highlightNumber: "¥500",
        highlightUnit: "gift card",
        highlightTag: "Apps & Digital",
        highlightCaption: "First 3 months ¥99/mo instead of ¥1,500",
        editorialNote: "Eligible campaign accounts only; cannot be combined with the 30-day free trial."
      },
      "feat-music-20261217": {
        title: "Amazon Music Unlimited: First 3 Months Free for New Members",
        description:
          "Stream unlimited music with Amazon Music Unlimited: first 3 months at ¥0 for new subscribers through Jan 11. Auto-renews at ¥1,180/month afterward until cancelled.",
        highlightNumber: "3",
        highlightUnit: "months ¥0",
        highlightTag: "Apps & Digital",
        highlightCaption: "Then ¥1,180/month, cancel anytime",
        editorialNote: "New subscribers only; set a reminder before the 3-month trial ends if you do not plan to continue."
      },
      "slide-xbox-series-x": {
        title: "Xbox Series X 1TB: Retail ¥117,980 — Kaitori X Buyback ¥134,700",
        description:
          "Based on recorded figures, Kaitori X top buyback (携帯空間, 18/12/2026) sits ¥16,720 above Sofmap's retail price recorded on mottoku (06/11/2026), excluding shipping.",
        dateLabel: "Source: mottoku (06/11) + Kaitori X (18/12)",
        highlightNumber: "+¥16,720",
        highlightUnit: "spread",
        highlightTag: "Games & Consoles",
        highlightCaption: "Calculated from recorded source prices (excl. shipping)",
        editorialNote: "Spread is calculated from source figures, not a profit guarantee; always check current store pricing before ordering."
      }
    },
    ja: {
      "feat-oisix-20261217": {
        title: "Oisix おためしセット16品が77%OFFの¥1,980・送料無料",
        description:
          "¥8,900相当の16品が入ったOisix初回限定おためしセットが税込¥1,980・送料無料。初めての方限定・1世帯1回限り・数量限定。",
        highlightNumber: "77%",
        highlightUnit: "OFF",
        highlightTag: "食品・飲料",
        highlightCaption: "¥8,900相当の16品が¥1,980・送料無料",
        editorialNote: "注文後のキャンセル不可。ミールキット2品用に白ご飯と卵をご用意ください。"
      },
      "feat-audible-20261217": {
        title: "Audibleプレミアム 3か月 月額¥99＋Amazonギフトカード¥500分",
        description:
          "12/23 23:59までにキャンペーンページから登録すると最初の3か月が月額¥99、さらにAmazonギフトカード¥500分を2027/01/31までにメール送付。4か月目以降は月額¥1,500で自動更新（いつでも退会可）。",
        highlightNumber: "¥500",
        highlightUnit: "ギフト券",
        highlightTag: "アプリ・サービス",
        highlightCaption: "最初の3か月 月額¥99（通常¥1,500）",
        editorialNote: "対象アカウント限定。30日間無料体験との併用はできません。"
      },
      "feat-music-20261217": {
        title: "Amazon Music Unlimited 新規登録で最初の3か月無料",
        description:
          "1/11までの新規登録でAmazon Music Unlimitedが3か月間¥0で聴き放題。無料期間終了後は月額¥1,180で自動更新されます（いつでも解約可）。",
        highlightNumber: "3",
        highlightUnit: "か月 ¥0",
        highlightTag: "アプリ・サービス",
        highlightCaption: "終了後は月額¥1,180・いつでも解約可",
        editorialNote: "新規登録限定。継続しない場合は3か月終了前に解約リマインダー設定をおすすめします。"
      },
      "slide-xbox-series-x": {
        title: "Xbox Series X 1TB：販売¥117,980 — Kaitori X 最高買取¥134,700",
        description:
          "取得データ上の計算では、Kaitori X 最高買取（携帯空間・2026/12/18）がmottoku記載のソフマップ販売価格（2026/11/06）を送料別で約¥16,720上回っています。",
        dateLabel: "出典: mottoku (11/06) + Kaitori X (12/18)",
        highlightNumber: "+¥16,720",
        highlightUnit: "差額",
        highlightTag: "ゲーム・本体",
        highlightCaption: "取得データ上の参考計算（送料別）",
        editorialNote: "差額は出典数値に基づく参考計算であり利益保証ではありません。購入前に販売ページで最新価格をご確認ください。"
      }
    }
  };

  const CAMPAIGNS = {
    en: {
      "camp-paypay-20261218": {
        title: "Super PayPay Festival on Yahoo! Shopping",
        benefit: "Dec 18–20"
      },
      "camp-audible-20261217": {
        title: "Audible Premium 3 Months ¥99/mo + ¥500 Amazon Gift Card",
        benefit: "¥500 gift card"
      },
      "camp-oisix-20261217": {
        title: "Oisix 16-Item Trial Set 77% Off — ¥1,980",
        benefit: "77% OFF"
      },
      "camp-music-20261217": {
        title: "Amazon Music Unlimited 3 Months Free for New Members",
        benefit: "3 mos ¥0"
      }
    },
    ja: {
      "camp-paypay-20261218": {
        title: "Yahoo!ショッピング 超PayPay祭",
        benefit: "12/18〜12/20"
      },
      "camp-audible-20261217": {
        title: "Audibleプレミアム 3か月月額¥99＋Amazonギフト券¥500",
        benefit: "¥500ギフト券"
      },
      "camp-oisix-20261217": {
        title: "Oisix おためしセット16品 77%OFF ¥1,980",
        benefit: "77% OFF"
      },
      "camp-music-20261217": {
        title: "Amazon Music Unlimited 新規3か月無料キャンペーン",
        benefit: "3か月 ¥0"
      }
    }
  };

  const UPCOMING = {
    en: {
      "up-yahoo-5-20261225": {
        title: "25th — PayPay Point Multiplier on Yahoo! Shopping (Day of 5)",
        benefit: "Bonus pts"
      }
    },
    ja: {
      "up-yahoo-5-20261225": {
        title: "25日 — Yahoo!ショッピング 5のつく日 PayPayポイントアップ",
        benefit: "ポイントUP"
      }
    }
  };

  const INDEX_CHROME = {
    vi: {
      metaTitle: "Săn Deal Nhật — Deal Nhật nguồn giá rõ ràng mỗi ngày",
      metaDesc:
        "Cổng tổng hợp deal Nhật nguồn giá rõ ràng từ các sàn thương mại điện tử tại Nhật — giảm giá, chương trình ưu đãi, đối chiếu giá thu mua và hướng dẫn săn deal mỗi ngày.",
      brandTagline: "Deal Nhật · Đối chiếu Kaitori X",
      nav: ["Deal hôm nay", "Chương trình", "Hướng dẫn", "Danh mục"],
      discordCta: "Cộng đồng (Sắp mở)",
      discordSubnote: "Kênh đang hoàn thiện",
      heroKicker: "Săn Deal Nhật · Amazon · Rakuten · Yahoo!",
      heroH1: "Deal Nhật nguồn giá rõ ràng, đối chiếu thu mua Kaitori X.",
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
      searchBtn: "Tìm",
      searchHint: "Lọc trực tiếp danh sách deal bên dưới theo từ khóa không phân biệt dấu.",
      quickCatsLabel: "Danh mục nhanh",
      trustItems: [
        "3 sàn theo dõi: <strong>Amazon · Rakuten · Yahoo!</strong>",
        "Nguồn giá rõ ràng, ghi kèm ngày cập nhật",
        "Cập nhật mỗi ngày",
        "Miễn phí hoàn toàn"
      ],
      dealsEyebrow: "Tổng hợp 3 sàn · Đối chiếu Kaitori X",
      dealsTitle: "Deal hôm nay",
      dealsBadge: "Nguồn giá rõ ràng",
      dealsNoticeHtml:
        'Giá bán &amp; ngày ghi nhận theo trang sàn / mottoku, giá thu mua cao nhất từ <a href="https://kaitorix.app" target="_blank" rel="noopener">Kaitori X</a> · <span id="deals-latest-date">Cập nhật gần nhất</span> · Chênh lệch tính tại thời điểm ghi nhận, chưa gồm phí vận chuyển.',
      profitOnlyLabel: "Chỉ deal có lãi (+¥)",
      savedOnlyLabel: "Đã lưu",
      sortLabel: "Sắp xếp:",
      sortOptions: ["Mặc định", "Lãi Kaitori X cao nhất", "Mới cập nhật", "Giá thấp → cao"],
      storeFilterLabel: "Sàn:",
      catFilterLabel: "Danh mục:",
      emptyTitle: "Không tìm thấy deal nào khớp với bộ lọc hiện tại.",
      emptyDesc: "Thử đổi từ khóa hoặc đặt lại bộ lọc sàn và danh mục.",
      resetBtn: "Xóa toàn bộ bộ lọc",
      campEyebrow: "Sắp xếp theo hạn chót gần nhất",
      campTitle: "Chương trình đang diễn ra",
      campInline: "Đang diễn ra",
      campNoticeBadge: "Theo thông báo của sàn",
      campNoticeText: "Thời gian và điều kiện chương trình theo thông báo của từng sàn.",
      upcomingH3: "Sắp bắt đầu",
      upcomingNote: "Chương trình sắp tới",
      catEyebrow: "Duyệt theo ngành hàng",
      catTitle: "Danh mục",
      catSub: "Chọn một danh mục để lọc nhanh lưới deal ở trên.",
      guidesEyebrow: "Sổ tay mua sắm tại Nhật · Biên tập độc lập",
      guidesTitle: "Hướng dẫn săn deal",
      howEyebrow: "Quy trình biên tập",
      howTitle: "Cách tra deal",
      howSub: "Mỗi deal được tổng hợp và sao chép giá từ các nguồn cố định theo 3 bước.",
      steps: [
        [
          "Sao chép giá bán từ mottoku",
          "Tra giá bán theo mã JAN trên mottoku, sao chép giá bán và điểm thưởng kèm ngày ghi nhận của nguồn."
        ],
        [
          "Đối chiếu giá thu mua trên Kaitori X",
          'Lấy giá thu mua cao nhất cùng mã JAN từ <a href="https://kaitorix.app" target="_blank" rel="noopener">Kaitori X</a>, tính chênh lệch theo công thức trên số đã sao chép (chỉ để tham khảo, không phải cam kết lợi nhuận).'
        ],
        [
          "Đăng kèm nguồn và ngày giá",
          "Mỗi thẻ deal ghi rõ nguồn giá, ngày ghi nhận và dẫn về trang bán gốc để bạn tự xem thêm trước khi mua."
        ]
      ],
      discordEyebrow: "Cộng đồng (Sắp mở)",
      discordH2: "Kênh thông báo deal sớm trên Discord đang chuẩn bị mở",
      discordDesc:
        "Kênh Discord chia theo danh mục sẽ sớm ra mắt để thông báo deal giảm sâu và kèo Kaitori X. Trong lúc chờ mở chính thức, bạn có thể lưu trang hoặc theo dõi trực tiếp lưới deal phía trên.",
      discordBannerBtn: "Cộng đồng (Sắp mở)",
      footerLinks: [
        "Deal hôm nay",
        "Chương trình",
        "Danh mục",
        "Hướng dẫn",
        "Cách tra deal",
        "Giới thiệu",
        "Chính sách bảo mật & PR",
        "Cộng đồng (Sắp mở)"
      ],
      footerPR:
        "<strong>Công khai PR / Liên kết tiếp thị:</strong> Một số liên kết sản phẩm hoặc chương trình trên Săn Deal Nhật có thể là liên kết tiếp thị liên kết (PR/Affiliate). Săn Deal Nhật có thể nhận hoa hồng giới thiệu từ sàn thương mại điện tử khi bạn mua qua liên kết đó — mức giá bạn trả hoàn toàn không thay đổi.",
      footerDisclaimer:
        "<strong>Miễn trừ trách nhiệm:</strong> Giá bán, mức giảm, điều kiện hoàn điểm và tình trạng tồn kho có thể thay đổi bất cứ lúc nào từ phía nhà bán hàng hoặc sàn giao dịch. Vui lòng kiểm tra lại thông tin cuối cùng tại trang bán trước khi thanh toán.",
      footerCopyright: "© 2026 Săn Deal Nhật. Nội dung biên tập độc lập, không bán hàng trực tiếp."
    },
    en: {
      metaTitle: "San Deal Nhat — Daily Japan Deals with Clear Price Sources",
      metaDesc:
        "Curated Japan e-commerce deals from Amazon Japan, Rakuten, and Yahoo! Shopping — price drops, point campaigns, Kaitori X buyback comparisons, and shopping guides updated daily.",
      brandTagline: "Japan Deals · Kaitori X Spread",
      nav: ["Today's Deals", "Campaigns", "Guides", "Categories"],
      discordCta: "Community (Soon)",
      discordSubnote: "Opening soon",
      heroKicker: "San Deal Nhat · Amazon · Rakuten · Yahoo!",
      heroH1: "Clear-source Japan deals with Kaitori X buyback spreads.",
      heroSub: ["price drops", "point campaigns", "coupons", "shopping guides"],
      shortcuts: [
        ["Today's Deals", "Latest price drops & promos"],
        ["Active Campaigns", "Point-up & ongoing events"],
        ["Upcoming Sales", "Track major upcoming sales"],
        ["Deal Guides", "Point tips & smart timing"]
      ],
      featuredEyebrow: "Editor's Picks",
      featuredTitle: "Featured",
      searchLabel: "Search today's deals",
      searchPlaceholder: "Search product, JAN code, store or category (e.g. headphones, Sony, Rakuten)...",
      searchBtn: "Search",
      searchHint: "Instantly filters the deal list below across Vietnamese, English, and Japanese terms.",
      quickCatsLabel: "Quick categories",
      trustItems: [
        "3 tracked stores: <strong>Amazon · Rakuten · Yahoo!</strong>",
        "Clear price sources with update dates",
        "Updated daily",
        "100% free"
      ],
      dealsEyebrow: "3 Marketplaces · Kaitori X Cross-Check",
      dealsTitle: "Today's Deals",
      dealsBadge: "Clear price sources",
      dealsNoticeHtml:
        'Retail prices &amp; recorded dates from store listings / mottoku; top buyback from <a href="https://kaitorix.app" target="_blank" rel="noopener">Kaitori X</a> · <span id="deals-latest-date">Latest update</span> · Spread calculated at capture time, excluding shipping.',
      profitOnlyLabel: "Profitable only (+¥)",
      savedOnlyLabel: "Saved",
      sortLabel: "Sort:",
      sortOptions: ["Default", "Highest Kaitori X profit", "Newest updated", "Price: Low → High"],
      storeFilterLabel: "Store:",
      catFilterLabel: "Category:",
      emptyTitle: "No deals match your current filters.",
      emptyDesc: "Try changing your keyword or resetting the store and category filters.",
      resetBtn: "Reset all filters",
      campEyebrow: "Sorted by soonest deadline",
      campTitle: "Active Campaigns",
      campInline: "Live now",
      campNoticeBadge: "Per store announcements",
      campNoticeText: "Campaign schedules and terms follow each marketplace's official notice.",
      upcomingH3: "Coming Soon",
      upcomingNote: "Upcoming events",
      catEyebrow: "Browse by category",
      catTitle: "Categories",
      catSub: "Select a category to jump straight to matching deals above.",
      guidesEyebrow: "Japan Shopping Handbook · Independent Editorial",
      guidesTitle: "Shopping Guides",
      howEyebrow: "Editorial Process",
      howTitle: "How We Track Deals",
      howSub: "Every deal is compiled from fixed price sources in 3 transparent steps.",
      steps: [
        [
          "Record retail prices from stores & mottoku",
          "Look up retail prices by JAN code on mottoku and store listings, recording price, points, and source date."
        ],
        [
          "Cross-check buyback prices on Kaitori X",
          'Match the highest buyback price for the same JAN code on <a href="https://kaitorix.app" target="_blank" rel="noopener">Kaitori X</a> and compute the spread from recorded numbers (reference only, not a profit guarantee).'
        ],
        [
          "Publish with source & date",
          "Every deal card clearly shows its price source, date, and direct store link so you can double-check before ordering."
        ]
      ],
      discordEyebrow: "Community (Coming Soon)",
      discordH2: "Early Deal Alert Discord Opening Soon",
      discordDesc:
        "Category-based Discord alerts for Japan price drops and Kaitori X spreads are launching soon. Meanwhile, bookmark this page to browse all deals live.",
      discordBannerBtn: "Community (Coming Soon)",
      footerLinks: [
        "Today's Deals",
        "Campaigns",
        "Categories",
        "Guides",
        "How We Track",
        "About",
        "Privacy & PR Policy",
        "Community (Soon)"
      ],
      footerPR:
        "<strong>PR / Affiliate Disclosure:</strong> Some product or campaign links on San Deal Nhat are affiliate (PR) links. We may earn a referral commission when you purchase through them — at zero extra cost to you.",
      footerDisclaimer:
        "<strong>Disclaimer:</strong> Prices, discounts, point rates, and stock availability may change at any time on the seller's side. Always review final terms on the store page before paying.",
      footerCopyright: "© 2026 San Deal Nhat. Independent editorial site — we do not sell products directly."
    },
    ja: {
      metaTitle: "サンディール日本 — 価格出典が明確な日本の最新お得情報",
      metaDesc:
        "Amazon・楽天市場・Yahoo!ショッピングのセール情報、ポイント還元キャンペーン、Kaitori X最高買取価格比較、買い物ガイドを毎日更新。",
      brandTagline: "価格出典明記 · Kaitori X照合",
      nav: ["本日のディール", "キャンペーン", "ガイド", "カテゴリ"],
      discordCta: "コミュニティ（準備中）",
      discordSubnote: "近日公開予定",
      heroKicker: "サンディール日本 · Amazon · 楽天 · Yahoo!",
      heroH1: "出典明確な日本のディールを、Kaitori X買取価格と一括比較。",
      heroSub: ["値下げ情報", "ポイント還元企画", "クーポン", "お得ガイド"],
      shortcuts: [
        ["本日のディール", "最新の値下げ＆クーポン"],
        ["開催中キャンペーン", "ポイント還元＆開催イベント"],
        ["今後のセール予定", "大型セールの事前チェック"],
        ["お得ガイド", "ポイント活用＆買い時のコツ"]
      ],
      featuredEyebrow: "編集部ピックアップ",
      featuredTitle: "注目ディール",
      searchLabel: "本日のディールを検索",
      searchPlaceholder: "商品名・JANコード・モール・カテゴリで検索（例: Sony、掃除機、楽天）...",
      searchBtn: "検索",
      searchHint: "日本語・英語・ベトナム語のキーワードで下のディール一覧を即時絞り込みできます。",
      quickCatsLabel: "クイックカテゴリ",
      trustItems: [
        "主要3モール対応: <strong>Amazon · 楽天 · Yahoo!</strong>",
        "価格出典・取得日を明記",
        "毎日更新",
        "完全無料"
      ],
      dealsEyebrow: "3モール比較 · Kaitori X買取照合",
      dealsTitle: "本日のディール",
      dealsBadge: "価格出典を明記",
      dealsNoticeHtml:
        '販売価格・取得日は各モール／mottokuより引用、最高買取価格は <a href="https://kaitorix.app" target="_blank" rel="noopener">Kaitori X</a> 参照 · <span id="deals-latest-date">最新更新</span> · 差額は取得時点の参考値（送料別）。',
      profitOnlyLabel: "プラス差額のみ (+¥)",
      savedOnlyLabel: "保存済み",
      sortLabel: "並び替え:",
      sortOptions: ["おすすめ順", "買取差額が高い順", "更新が新しい順", "価格が安い順"],
      storeFilterLabel: "モール:",
      catFilterLabel: "カテゴリ:",
      emptyTitle: "条件に一致するディールが見つかりませんでした。",
      emptyDesc: "キーワードを変更するか、モール・カテゴリの絞り込みをリセットしてください。",
      resetBtn: "フィルターをリセット",
      campEyebrow: "終了日時の早い順",
      campTitle: "開催中のキャンペーン",
      campInline: "開催中",
      campNoticeBadge: "各モール公式情報に基づく",
      campNoticeText: "開催期間や条件は各ECモールの公式案内をご確認ください。",
      upcomingH3: "まもなく開始",
      upcomingNote: "今後の予定",
      catEyebrow: "ジャンル別に探す",
      catTitle: "カテゴリ",
      catSub: "カテゴリを選ぶと上のディール一覧をすぐ絞り込めます。",
      guidesEyebrow: "日本ショッピングガイド · 独自編集",
      guidesTitle: "お得ガイド",
      howEyebrow: "編集プロセス",
      howTitle: "ディールの調査方法",
      howSub: "すべてのディールは固定出典から3ステップで集計・掲載しています。",
      steps: [
        [
          "販売価格とポイントを記録",
          "各モールおよびmottoku上でJANコード別に販売価格・還元ポイント・取得日を記録します。"
        ],
        [
          "Kaitori Xで最高買取価格を照合",
          '同一JANの最高買取価格を <a href="https://kaitorix.app" target="_blank" rel="noopener">Kaitori X</a> で照合し、取得数値に基づく参考差額を算出します（利益を保証するものではありません）。'
        ],
        [
          "出典・取得日を明記して掲載",
          "すべてのカードに出典・取得日と販売ページへの直リンクを記載し、購入前にご自身で確認できるようにしています。"
        ]
      ],
      discordEyebrow: "コミュニティ（準備中）",
      discordH2: "Discord速報コミュニティを準備中です",
      discordDesc:
        "ジャンル別のディール速報Discordは近日公開予定です。公開まではこのページから全ディールをご確認いただけます。",
      discordBannerBtn: "コミュニティ（準備中）",
      footerLinks: [
        "本日のディール",
        "キャンペーン",
        "カテゴリ",
        "ガイド",
        "調査方法",
        "サイトについて",
        "プライバシー・PR表記",
        "コミュニティ（準備中）"
      ],
      footerPR:
        "<strong>PR・アフィリエイト表記:</strong> 当サイトの商品リンク・キャンペーンリンクの一部にはアフィリエイト（PR）リンクが含まれています。リンク経由のご購入により当サイトが紹介料を受け取る場合がありますが、お客様の購入価格が変わることはありません。",
      footerDisclaimer:
        "<strong>免責事項:</strong> 販売価格・割引率・ポイント還元条件・在庫状況は販売店やモールの都合により随時変動します。ご購入前に必ず販売ページにて最新情報をご確認ください。",
      footerCopyright: "© 2026 サンディール日本. 独自編集メディア（直接販売は行っておりません）。"
    }
  };

  const ABOUT_PAGES = {
    vi: {
      metaTitle: "Giới thiệu — Săn Deal Nhật",
      metaDesc:
        "Tìm hiểu về Săn Deal Nhật: sứ mệnh tổng hợp deal từ Amazon Japan, Rakuten, Yahoo! Shopping kèm nguồn giá rõ ràng, quy trình biên tập độc lập và công khai PR/Affiliate.",
      nav: ["Deal hôm nay", "Chương trình", "Hướng dẫn", "Chính sách & PR"],
      backHome: "← Về trang chủ",
      kicker: "Biên tập độc lập tại Nhật Bản",
      h1: "Giới thiệu Săn Deal Nhật",
      lead:
        "Săn Deal Nhật là chuyên trang tổng hợp thông tin giảm giá, chương trình hoàn điểm và cẩm nang mua sắm từ 3 sàn thương mại điện tử lớn tại Nhật Bản: Amazon Japan, Rakuten Ichiba và Yahoo! Shopping.",
      sectionsHtml: `
        <section class="legal-section">
          <h2>1. Mục tiêu của Săn Deal Nhật</h2>
          <p>Thị trường thương mại điện tử tại Nhật Bản có rất nhiều đợt sale, mã giảm giá và cơ chế tích điểm (như Rakuten SPU, PayPay Point, Amazon Time Sale) nhưng thông tin thường phân tán bằng tiếng Nhật và thay đổi theo ngày. Săn Deal Nhật ra đời nhằm giúp người mua sắm tại Nhật:</p>
          <ul class="legal-list">
            <li>Theo dõi nhanh các sản phẩm đang giảm giá đáng chú ý theo mã JAN và danh mục rõ ràng.</li>
            <li>So sánh giá bán giữa nhiều sàn lớn và xem giá tham chiếu trên thị trường thu mua tại Nhật.</li>
            <li>Nắm rõ lịch chương trình ưu đãi, điều kiện đăng ký (entry) và cách tối ưu điểm thưởng hợp lệ.</li>
          </ul>
        </section>
        <section class="legal-section">
          <h2>2. Nguyên tắc tổng hợp &amp; hiển thị nguồn giá</h2>
          <p>Mọi thẻ deal trên Săn Deal Nhật đều tuân thủ 3 nguyên tắc minh bạch:</p>
          <ul class="legal-list">
            <li><strong>Ghi rõ nguồn và ngày giá:</strong> Giá bán và điểm thưởng được tổng hợp theo trang sàn thương mại điện tử và mottoku, luôn đi kèm ngày ghi nhận.</li>
            <li><strong>Đối chiếu minh bạch:</strong> Giá thu mua cao nhất tham khảo từ Kaitori X được ghi rõ tên cửa hàng thu mua và thời điểm cập nhật; phần chênh lệch chỉ mang tính tham khảo trên số liệu đã sao chép, chưa bao gồm phí vận chuyển.</li>
            <li><strong>Dẫn thẳng tới trang bán gốc:</strong> Mỗi sản phẩm đều gắn liên kết để bạn trực tiếp xem lại giá, tình trạng tồn kho và chính sách của người bán trước khi đặt mua.</li>
          </ul>
        </section>
        <section class="legal-section">
          <h2>3. Mô hình vận hành &amp; Công khai PR/Affiliate</h2>
          <p>Săn Deal Nhật hoạt động hoàn toàn miễn phí cho độc giả và duy trì chi phí vận hành thông qua các chương trình tiếp thị liên kết (Affiliate) hợp pháp tại Nhật Bản (Amazon Associates, Rakuten Affiliate, Yahoo! Shopping / ValueCommerce, Moshimo Affiliate).</p>
          <div class="legal-notice-box" role="note">
            <p><strong>Tuân thủ luật công khai quảng cáo Nhật Bản (ステマ規制):</strong> Mọi liên kết tiếp thị trên website đều được gắn nhãn <strong>PR</strong> rõ ràng. Bạn có thể đọc chi tiết tại trang <a href="privacy.html">Chính sách bảo mật &amp; Công khai PR/Affiliate</a>.</p>
          </div>
          <p>Nội dung biên tập và lựa chọn deal được thực hiện độc lập dựa trên mức giá và giá trị thực tế cho người mua, không nhận tài trợ để che giấu thông tin giá bất lợi.</p>
        </section>
        <section class="legal-section">
          <h2>4. Thông tin vận hành &amp; Liên hệ</h2>
          <ul class="legal-list">
            <li><strong>Tên trang web:</strong> Săn Deal Nhật</li>
            <li><strong>Khu vực vận hành:</strong> Osaka, Nhật Bản</li>
            <li><strong>Phạm vi nội dung:</strong> Tổng hợp thông tin giảm giá, chương trình ưu đãi và hướng dẫn mua sắm tại Nhật (không bán hàng trực tiếp).</li>
            <li><strong>Kênh trao đổi:</strong> Cộng đồng Discord Săn Deal Nhật — <a href="${DISCORD_URL}" target="_blank" rel="noopener">${DISCORD_URL}</a>.</li>
          </ul>
        </section>
      `,
      footerLinks: ["Deal hôm nay", "Chương trình", "Hướng dẫn", "Giới thiệu", "Chính sách bảo mật & PR"]
    },
    en: {
      metaTitle: "About — San Deal Nhat",
      metaDesc:
        "Learn about San Deal Nhat: our mission to aggregate clear-source deals from Amazon Japan, Rakuten, and Yahoo! Shopping with transparent PR/Affiliate disclosures.",
      nav: ["Today's Deals", "Campaigns", "Guides", "Privacy & PR"],
      backHome: "← Back to Home",
      kicker: "Independent Editorial in Japan",
      h1: "About San Deal Nhat",
      lead:
        "San Deal Nhat is an independent deal aggregator compiling price drops, point-return campaigns, buyback comparisons, and practical shopping guides across Japan's three largest marketplaces: Amazon Japan, Rakuten Ichiba, and Yahoo! Shopping.",
      sectionsHtml: `
        <section class="legal-section">
          <h2>1. Our Mission</h2>
          <p>Japan's e-commerce ecosystem offers generous sales, coupons, and point-reward mechanics (Rakuten SPU, PayPay Points, Amazon Time Sales), yet details are scattered and change daily. San Deal Nhat helps shoppers in Japan:</p>
          <ul class="legal-list">
            <li>Track notable discounts quickly by 13-digit JAN code and clear product categories.</li>
            <li>Compare retail prices across major Japanese marketplaces alongside Kaitori X buyback references.</li>
            <li>Stay ahead of campaign schedules, Entry requirements, and point-earning rules.</li>
          </ul>
        </section>
        <section class="legal-section">
          <h2>2. Price Sourcing &amp; Transparency Principles</h2>
          <p>Every deal card on San Deal Nhat follows three clear rules:</p>
          <ul class="legal-list">
            <li><strong>Clear source and recorded date:</strong> Retail prices and points are compiled from marketplace listings and mottoku, always displaying the recorded date.</li>
            <li><strong>Transparent buyback comparison:</strong> Highest buyback prices from Kaitori X list the exact shop name and date; displayed spreads are reference calculations only and exclude shipping.</li>
            <li><strong>Direct store links:</strong> Every listing links directly to the marketplace page so you can verify live pricing, stock, and seller terms before buying.</li>
          </ul>
        </section>
        <section class="legal-section">
          <h2>3. Operating Model &amp; PR/Affiliate Disclosure</h2>
          <p>San Deal Nhat is 100% free for readers and covers operating costs through official Japanese affiliate programs (Amazon Associates, Rakuten Affiliate, Yahoo! Shopping / ValueCommerce, Moshimo Affiliate).</p>
          <div class="legal-notice-box" role="note">
            <p><strong>Compliant with Japan's Stealth Marketing Regulation (ステマ規制):</strong> Every affiliate link on this site is clearly marked with a <strong>PR</strong> badge. Read full details on our <a href="privacy.html?lang=en">Privacy &amp; PR/Affiliate Disclosure</a> page.</p>
          </div>
          <p>Editorial selections are made independently based on real pricing and value, never paid placements hiding unfavorable terms.</p>
        </section>
        <section class="legal-section">
          <h2>4. Operations &amp; Community Contact</h2>
          <ul class="legal-list">
            <li><strong>Site name:</strong> San Deal Nhat</li>
            <li><strong>Operating region:</strong> Osaka, Japan</li>
            <li><strong>Content scope:</strong> Curated Japan discounts, campaigns, and shopping guides (we do not sell goods directly).</li>
            <li><strong>Community channel:</strong> San Deal Nhat Discord — <a href="${DISCORD_URL}" target="_blank" rel="noopener">${DISCORD_URL}</a>.</li>
          </ul>
        </section>
      `,
      footerLinks: ["Today's Deals", "Campaigns", "Guides", "About", "Privacy & PR Policy"]
    },
    ja: {
      metaTitle: "サイトについて — サンディール日本",
      metaDesc:
        "サンディール日本について：Amazon・楽天市場・Yahoo!ショッピングのセール・買取価格比較・買い物ガイドを透明な出典表記とPR開示のもとで発信しています。",
      nav: ["本日のディール", "キャンペーン", "ガイド", "プライバシー・PR"],
      backHome: "← トップへ戻る",
      kicker: "日本発・独自編集メディア",
      h1: "サンディール日本について",
      lead:
        "サンディール日本は、Amazon・楽天市場・Yahoo!ショッピングの3大ECモールを中心に、値下げ情報・ポイント還元キャンペーン・買取価格比較・実用買い物ガイドを分かりやすくまとめる情報メディアです。",
      sectionsHtml: `
        <section class="legal-section">
          <h2>1. 運営の目的</h2>
          <p>日本のEC市場には楽天SPU、PayPayポイント、Amazonタイムセールなど多様なセール・ポイント制度がありますが、情報が分散し日々変動します。サンディール日本は次の3点をサポートします。</p>
          <ul class="legal-list">
            <li>JANコード・カテゴリ別に注目のお得商品をすばやく確認できること。</li>
            <li>複数モールの販売価格と日本国内の買取参考価格をひと目で比較できること。</li>
            <li>主要キャンペーン日程・エントリー要否・効率的なポイント活用法を整理して伝えること。</li>
          </ul>
        </section>
        <section class="legal-section">
          <h2>2. 価格集計・出典表記の3原則</h2>
          <p>掲載するすべてのディールカードは以下の3原則に基づいています。</p>
          <ul class="legal-list">
            <li><strong>出典と取得日の明記：</strong>販売価格および付与ポイントは各ECモール・mottokuより集計し、必ず取得日を併記します。</li>
            <li><strong>透明な買取比較：</strong>Kaitori X参照の最高買取価格は店舗名と取得日を明記します。表示差額は取得時点の参考計算であり送料等は含みません。</li>
            <li><strong>販売ページへの直接リンク：</strong>購入前にご自身で最新価格・在庫・販売元条件を確認できるよう、各モールへのリンクを設置しています。</li>
          </ul>
        </section>
        <section class="legal-section">
          <h2>3. 運営モデル・PR（アフィリエイト）表記</h2>
          <p>サンディール日本は読者の皆様に完全無料で公開しており、運営費は日本の正規アフィリエイトプログラム（Amazonアソシエイト、楽天アフィリエイト、Yahoo!ショッピング／バリューコマース、もしもアフィリエイト等）の収益により賄っています。</p>
          <div class="legal-notice-box" role="note">
            <p><strong>景品表示法（ステマ規制）への対応：</strong>アフィリエイトリンクにはすべて明確な <strong>PR</strong> ラベルを表示しています。詳細は <a href="privacy.html?lang=ja">プライバシーポリシー・PR表記</a> をご覧ください。</p>
          </div>
          <p>掲載商品の選定および記事編集は独立して行っており、不利な価格情報を隠すタイアップ掲載は行っておりません。</p>
        </section>
        <section class="legal-section">
          <h2>4. 運営情報・コミュニティ連絡先</h2>
          <ul class="legal-list">
            <li><strong>サイト名：</strong>サンディール日本（Săn Deal Nhật）</li>
            <li><strong>運営拠点：</strong>日本・大阪府</li>
            <li><strong>運営内容：</strong>日本の割引・キャンペーン・買い物ガイドの情報提供（商品の直接販売は行っておりません）。</li>
            <li><strong>コミュニティ：</strong>公式Discordコミュニティ — <a href="${DISCORD_URL}" target="_blank" rel="noopener">${DISCORD_URL}</a></li>
          </ul>
        </section>
      `,
      footerLinks: ["本日のディール", "キャンペーン", "ガイド", "サイトについて", "プライバシー・PR表記"]
    }
  };

  const PRIVACY_PAGES = {
    vi: {
      metaTitle: "Chính sách bảo mật & Công khai PR/Affiliate — Săn Deal Nhật",
      metaDesc:
        "Chính sách bảo mật, công khai liên kết tiếp thị (PR/Affiliate) theo quy định tại Nhật Bản (ステマ規制, Amazon Associates, Rakuten, Yahoo! Shopping) và miễn trừ trách nhiệm của Săn Deal Nhật.",
      nav: ["Deal hôm nay", "Chương trình", "Hướng dẫn", "Giới thiệu"],
      backHome: "← Về trang chủ",
      kicker: "Minh bạch thông tin · Cập nhật 20/12/2026",
      h1: "Chính sách bảo mật & Công khai PR/Affiliate",
      lead:
        "Trang này trình bày cách Săn Deal Nhật vận hành liên kết tiếp thị theo quy định tại Nhật Bản, phạm vi dữ liệu lưu trữ trên trình duyệt và nguyên tắc miễn trừ trách nhiệm.",
      sectionsHtml: `
        <div class="legal-notice-box" role="note">
          <p><strong>Tuyên bố Amazon Associates (Nhật Bản):</strong></p>
          <p>Amazonのアソシエイトとして、Săn Deal Nhậtは適格販売により収入を得ています。</p>
          <p class="legal-subnote">(Với tư cách là đối tác Amazon Associates, Săn Deal Nhật nhận hoa hồng từ các giao dịch mua hàng hợp lệ qua liên kết trên trang. Giá sản phẩm bạn thanh toán trên Amazon hoàn toàn không thay đổi.)</p>
        </div>
        <section class="legal-section" id="pr-disclosure">
          <h2>1. Công khai PR &amp; Tiếp thị liên kết (Tuân thủ quy định ステマ規制 tại Nhật)</h2>
          <p>Săn Deal Nhật tham gia các chương trình tiếp thị liên kết (Affiliate) và mạng lưới đối tác (ASP) tại Nhật Bản, bao gồm nhưng không giới hạn ở:</p>
          <ul class="legal-list">
            <li><strong>Amazon Associates Japan</strong> (Amazon.co.jp)</li>
            <li><strong>Rakuten Affiliate</strong> (Rakuten Ichiba và các dịch vụ thuộc hệ sinh thái Rakuten)</li>
            <li><strong>Yahoo! Shopping Affiliate</strong> (thông qua ValueCommerce / mạng lưới đối tác liên kết)</li>
            <li><strong>Moshimo Affiliate</strong> và các nền tảng ASP hợp pháp khác tại Nhật Bản</li>
          </ul>
          <p>Tuân thủ quy định về cấm quảng cáo ẩn của Cơ quan Bảo vệ Người tiêu dùng Nhật Bản (景品表示法・ステルスマーケティング規制, có hiệu lực từ ngày 01/10/2023), mọi liên kết có gắn mã tiếp thị đều được hiển thị rõ nhãn <strong>PR</strong> ngay cạnh nút mua hàng và thuộc tính liên kết <code>rel="sponsored noopener"</code>.</p>
          <p>Khi bạn nhấp vào liên kết và phát sinh đơn hàng hợp lệ trên sàn thương mại điện tử, Săn Deal Nhật có thể nhận một khoản hoa hồng giới thiệu từ sàn hoặc ASP. Khoản hoa hồng này <strong>không làm tăng giá bán</strong> hay thay đổi quyền lợi hoàn điểm của người mua.</p>
        </section>
        <section class="legal-section" id="privacy-data">
          <h2>2. Chính sách bảo mật &amp; Dữ liệu người dùng</h2>
          <p>Săn Deal Nhật là website biên tập thông tin mở, <strong>không yêu cầu đăng ký tài khoản</strong> và <strong>không thu thập thông tin thanh toán</strong> hay dữ liệu cá nhân nhạy cảm (họ tên, số điện thoại, địa chỉ, thẻ tín dụng) của độc giả.</p>
          <ul class="legal-list">
            <li><strong>Lưu trữ cục bộ (LocalStorage):</strong> Khi bạn bấm biểu tượng trái tim để lưu deal yêu thích hoặc chọn ngôn ngữ, dữ liệu chỉ được lưu trực tiếp trong trình duyệt của chính bạn (<code>localStorage</code>) và không gửi về máy chủ của Săn Deal Nhật. Bạn có thể xóa bất cứ lúc nào bằng cách xóa dữ liệu trình duyệt.</li>
            <li><strong>Cookie của bên thứ ba (Sàn TMĐT &amp; ASP):</strong> Khi bạn bấm liên kết chuyển sang Amazon, Rakuten, Yahoo! Shopping hoặc mạng lưới ASP, các nền tảng đó có thể đặt cookie để ghi nhận lượt giới thiệu đơn hàng và thống kê hiệu suất. Việc xử lý cookie tuân theo chính sách bảo mật của từng sàn tương ứng.</li>
            <li><strong>Nhật ký truy cập cơ bản:</strong> Hạ tầng lưu trữ web có thể ghi nhận dữ liệu kỹ thuật ẩn danh (như địa chỉ IP rút gọn, loại trình duyệt, thời điểm truy cập) nhằm bảo vệ hệ thống và đảm bảo tốc độ tải trang.</li>
          </ul>
        </section>
        <section class="legal-section" id="disclaimer">
          <h2>3. Miễn trừ trách nhiệm về giá bán &amp; giá thu mua tham khảo</h2>
          <ul class="legal-list">
            <li><strong>Không bán hàng trực tiếp:</strong> Săn Deal Nhật không phải nhà bán lẻ, không giữ hàng và không xử lý giao dịch mua bán, giao hàng, bảo hành hay đổi trả. Mọi giao dịch đều được thực hiện trực tiếp giữa bạn và nhà bán hàng trên sàn thương mại điện tử tương ứng.</li>
            <li><strong>Biến động giá và tồn kho:</strong> Giá bán, mức giảm giá, phiếu giảm giá (coupon), tỷ lệ hoàn điểm (SPU, chiến dịch hoàn điểm) và tình trạng tồn kho có thể thay đổi bất cứ lúc nào mà không cần báo trước. Vui lòng xem lại giá cuối cùng và điều kiện đơn hàng trên trang bán gốc trước khi thanh toán.</li>
            <li><strong>Dữ liệu đối chiếu giá thu mua:</strong> Giá thu mua cao nhất hiển thị trên thẻ deal được tham chiếu từ Kaitori X kèm ngày ghi nhận. Mức chênh lệch hiển thị chỉ là phép tính tham khảo dựa trên số liệu tại thời điểm sao chép (chưa bao gồm phí vận chuyển, điều kiện hộp nguyên seal hay giới hạn số lượng của cửa hàng thu mua) và <strong>không phải cam kết lợi nhuận</strong>.</li>
          </ul>
        </section>
        <section class="legal-section" id="copyright">
          <h2>4. Bản quyền nội dung &amp; Hình ảnh sản phẩm</h2>
          <p>Tên thương hiệu, nhãn hiệu và hình ảnh sản phẩm thuộc quyền sở hữu của các nhà sản xuất, nhà bán lẻ và sàn thương mại điện tử tương ứng. Bài viết hướng dẫn và cấu trúc biên tập thuộc quyền quản lý của Săn Deal Nhật. Nếu có yêu cầu chỉnh sửa hoặc gỡ bỏ liên quan đến bản quyền, vui lòng liên hệ để chúng tôi xử lý kịp thời.</p>
        </section>
        <section class="legal-section" id="changes-contact">
          <h2>5. Thay đổi chính sách &amp; Liên hệ</h2>
          <p>Chính sách này có thể được cập nhật khi có thay đổi về đối tác tiếp thị liên kết hoặc quy định pháp lý tại Nhật Bản. Phiên bản mới nhất luôn được công bố công khai tại trang này kèm ngày cập nhật.</p>
          <p>Mọi thắc mắc về nội dung, đề nghị hợp tác hoặc yêu cầu gỡ bỏ thông tin, bạn có thể xem thêm tại trang <a href="about.html">Giới thiệu &amp; Liên hệ Săn Deal Nhật</a>.</p>
        </section>
      `,
      footerLinks: ["Deal hôm nay", "Chương trình", "Hướng dẫn", "Giới thiệu", "Chính sách bảo mật & PR"]
    },
    en: {
      metaTitle: "Privacy Policy & PR/Affiliate Disclosure — San Deal Nhat",
      metaDesc:
        "Privacy policy, Japan-compliant PR/Affiliate disclosures (Stealth Marketing Act, Amazon Associates, Rakuten, Yahoo! Shopping), and disclaimers for San Deal Nhat.",
      nav: ["Today's Deals", "Campaigns", "Guides", "About"],
      backHome: "← Back to Home",
      kicker: "Transparency · Updated 20/12/2026",
      h1: "Privacy Policy & PR/Affiliate Disclosure",
      lead:
        "This page explains how San Deal Nhat handles affiliate links under Japanese regulations, what browser data is stored locally, and our price & buyback disclaimers.",
      sectionsHtml: `
        <div class="legal-notice-box" role="note">
          <p><strong>Amazon Associates Disclosure (Japan):</strong></p>
          <p>Amazonのアソシエイトとして、Săn Deal Nhậtは適格販売により収入を得ています。</p>
          <p class="legal-subnote">(As an Amazon Associate, San Deal Nhat earns from qualifying purchases made through links on this site. The price you pay on Amazon does not change.)</p>
        </div>
        <section class="legal-section" id="pr-disclosure">
          <h2>1. PR &amp; Affiliate Disclosure (Japan Stealth Marketing Regulation)</h2>
          <p>San Deal Nhat participates in authorized affiliate programs and partner networks (ASPs) in Japan, including but not limited to:</p>
          <ul class="legal-list">
            <li><strong>Amazon Associates Japan</strong> (Amazon.co.jp)</li>
            <li><strong>Rakuten Affiliate</strong> (Rakuten Ichiba and Rakuten ecosystem services)</li>
            <li><strong>Yahoo! Shopping Affiliate</strong> (via ValueCommerce and partner networks)</li>
            <li><strong>Moshimo Affiliate</strong> and other authorized Japanese ASPs</li>
          </ul>
          <p>In compliance with Japan's Consumer Affairs Agency Stealth Marketing Regulation (景品表示法・ステルスマーケティング規制, effective October 1, 2023), every affiliate link is clearly labeled with a <strong>PR</strong> badge next to the purchase button and includes <code>rel="sponsored noopener"</code>.</p>
          <p>When you click an affiliate link and complete a qualifying order, San Deal Nhat may earn a referral commission. This commission <strong>never increases your price</strong> or reduces your store points.</p>
        </section>
        <section class="legal-section" id="privacy-data">
          <h2>2. Privacy Policy &amp; Browser Data</h2>
          <p>San Deal Nhat is an open editorial website. We <strong>do not require user accounts</strong> and <strong>do not collect payment details</strong> or sensitive personal information (names, phone numbers, addresses, or credit cards).</p>
          <ul class="legal-list">
            <li><strong>Local browser storage (LocalStorage):</strong> Saved favorite deal IDs and your selected language preference are stored strictly inside your own browser (<code>localStorage</code>) and never sent to our servers. You can clear them anytime via browser settings.</li>
            <li><strong>Third-party cookies (Marketplaces &amp; ASPs):</strong> When you click out to Amazon, Rakuten, Yahoo! Shopping, or an ASP, those platforms may set cookies to attribute referrals and measure performance under their own privacy policies.</li>
            <li><strong>Basic access logs:</strong> Web hosting infrastructure may log standard anonymized technical metadata (such as browser type and request timestamps) for security and uptime.</li>
          </ul>
        </section>
        <section class="legal-section" id="disclaimer">
          <h2>3. Price &amp; Buyback Reference Disclaimer</h2>
          <ul class="legal-list">
            <li><strong>No direct sales:</strong> San Deal Nhat is not a retailer, holds no inventory, and does not handle checkout, shipping, warranty, or returns. All transactions take place directly between you and the marketplace seller.</li>
            <li><strong>Price and stock volatility:</strong> Retail prices, discounts, coupons, point multipliers (SPU, campaigns), and inventory may change without notice. Always check final checkout terms on the seller's page before ordering.</li>
            <li><strong>Buyback comparison data:</strong> Top buyback prices are referenced from Kaitori X with their recorded date. Displayed spreads are arithmetic references based on recorded figures (excluding shipping, seal condition rules, or shop quantity caps) and are <strong>not a guarantee of profit</strong>.</li>
          </ul>
        </section>
        <section class="legal-section" id="copyright">
          <h2>4. Copyright &amp; Product Trademarks</h2>
          <p>Product names, trademarks, and images belong to their respective manufacturers, retailers, and marketplaces. Original guides and editorial structure are maintained by San Deal Nhat. Contact us promptly for any correction or takedown request.</p>
        </section>
        <section class="legal-section" id="changes-contact">
          <h2>5. Policy Updates &amp; Contact</h2>
          <p>This policy may be updated as affiliate partners or Japanese regulations evolve. The latest version is always published on this page with its update date.</p>
          <p>For questions, partnership inquiries, or content removal requests, please visit our <a href="about.html?lang=en">About &amp; Contact</a> page.</p>
        </section>
      `,
      footerLinks: ["Today's Deals", "Campaigns", "Guides", "About", "Privacy & PR Policy"]
    },
    ja: {
      metaTitle: "プライバシーポリシー・PR表記 — サンディール日本",
      metaDesc:
        "サンディール日本のプライバシーポリシー、景品表示法（ステマ規制）に基づくPR・アフィリエイト表記、および価格・買取データに関する免責事項。",
      nav: ["本日のディール", "キャンペーン", "ガイド", "サイトについて"],
      backHome: "← トップへ戻る",
      kicker: "透明性の確保 · 更新 2026/12/20",
      h1: "プライバシーポリシー・PR（アフィリエイト）表記",
      lead:
        "本ページでは、日本の法令に基づくアフィリエイトリンクの表記方針、ブラウザ内に保存される情報の範囲、および免責事項について説明します。",
      sectionsHtml: `
        <div class="legal-notice-box" role="note">
          <p><strong>Amazonアソシエイト表記:</strong></p>
          <p>Amazonのアソシエイトとして、Săn Deal Nhậtは適格販売により収入を得ています。</p>
          <p class="legal-subnote">（当サイトのリンク経由でAmazonにて適格販売が行われた場合、紹介料を受け取ることがありますが、お客様の購入価格は一切変わりません。）</p>
        </div>
        <section class="legal-section" id="pr-disclosure">
          <h2>1. PR・アフィリエイト表記（ステマ規制への対応）</h2>
          <p>サンディール日本は、日本国内の以下の正規アフィリエイトプログラムおよびASPに参加しています。</p>
          <ul class="legal-list">
            <li><strong>Amazonアソシエイト</strong>（Amazon.co.jp）</li>
            <li><strong>楽天アフィリエイト</strong>（楽天市場および楽天グループ各サービス）</li>
            <li><strong>Yahoo!ショッピング アフィリエイト</strong>（バリューコマース等の提携ASP経由）</li>
            <li><strong>もしもアフィリエイト</strong>およびその他正規ASP</li>
          </ul>
          <p>消費者庁の「景品表示法・ステルスマーケティング規制」（2023年10月1日施行）に基づき、アフィリエイトコードを含むすべての購入リンクには明確な <strong>PR</strong> ラベルおよび <code>rel="sponsored noopener"</code> 属性を付与しています。</p>
          <p>リンク経由で適格なご購入が行われた場合、当サイトがモールまたはASPより紹介料を受け取ることがあります。これにより<strong>販売価格が上がったり、お客様のポイント還元が減ることはありません</strong>。</p>
        </section>
        <section class="legal-section" id="privacy-data">
          <h2>2. プライバシーポリシー・利用者データ</h2>
          <p>サンディール日本は会員登録不要の公開情報サイトであり、読者の<strong>決済情報や機微な個人情報</strong>（氏名・電話番号・住所・クレジットカード番号等）を一切収集しません。</p>
          <ul class="legal-list">
            <li><strong>ブラウザのローカル保存（LocalStorage）：</strong>お気に入りディールIDおよび選択した表示言語のみをお使いのブラウザ内（<code>localStorage</code>）に保存します。当サイトサーバーへ送信されることはなく、ブラウザ設定からいつでも削除できます。</li>
            <li><strong>第三者Cookie（ECモール・ASP）：</strong>Amazon・楽天・Yahoo!ショッピング・ASPのリンクをクリックした際、成果計測のために各社がCookieを設定する場合があります。取り扱いは各社のプライバシーポリシーに従います。</li>
            <li><strong>アクセスログ：</strong>ホスティング基盤において不正アクセス防止・安定稼働のため匿名化された技術ログが記録される場合があります。</li>
          </ul>
        </section>
        <section class="legal-section" id="disclaimer">
          <h2>3. 販売価格・買取参考価格に関する免責事項</h2>
          <ul class="legal-list">
            <li><strong>直接販売は行っておりません：</strong>当サイトは小売業者ではなく、在庫保有・決済・配送・保証・返品対応は行いません。すべての取引はお客様と各ECモール販売店との間で直接成立します。</li>
            <li><strong>価格・在庫の変動：</strong>販売価格、割引額、クーポン、ポイント還元率（SPU・キャンペーン）、在庫状況は予告なく変更される場合があります。購入前に必ず販売ページで最新条件をご確認ください。</li>
            <li><strong>買取参考価格データ：</strong>最高買取価格はKaitori Xより取得日付きで参照しています。表示差額は取得時点の数値に基づく参考計算であり（送料・未開封条件・買取上限台数等は含まず）、<strong>利益を保証するものではありません</strong>。</li>
          </ul>
        </section>
        <section class="legal-section" id="copyright">
          <h2>4. 著作権・商品商標について</h2>
          <p>商品名・ブランドロゴ・商品画像の著作権および商標権は各メーカー・販売店・ECモールに帰属します。ガイド記事および構成の編集権はサンディール日本が管理しています。権利者様からの修正・削除要請には速やかに対応いたします。</p>
        </section>
        <section class="legal-section" id="changes-contact">
          <h2>5. ポリシーの変更・お問い合わせ</h2>
          <p>提携ASPや関連法令の変更に応じて本ポリシーを改定する場合があります。最新版は常に本ページに更新日とともに掲載します。</p>
          <p>内容に関するお問い合わせ・削除依頼等は <a href="about.html?lang=ja">サイトについて・お問い合わせ</a> をご確認ください。</p>
        </section>
      `,
      footerLinks: ["本日のディール", "キャンペーン", "ガイド", "サイトについて", "プライバシー・PR表記"]
    }
  };

  function detectInitialLang() {
    try {
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      if (urlLang && SUPPORTED.includes(urlLang)) return urlLang;
    } catch (_) {}
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {}
    return "vi";
  }

  let currentLang = detectInitialLang();

  function t(key, vars) {
    const pack = UI[currentLang] || UI.vi;
    let str = pack[key] !== undefined ? pack[key] : (UI.vi[key] !== undefined ? UI.vi[key] : key);
    if (vars && typeof str === "string") {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return str;
  }

  function getCategoryName(categoryId, fallback) {
    const pack = CATEGORIES[currentLang] || CATEGORIES.vi;
    return pack[categoryId] || CATEGORIES.vi[categoryId] || fallback || categoryId;
  }

  function getStoreLabel(store, countFallback) {
    if (!store) return "";
    const match = String(store).match(/^(\d+)\s*sàn$/i);
    if (match) {
      return t("storesBadge", { n: match[1] });
    }
    if (typeof countFallback === "number" && countFallback > 1) {
      return t("storesBadge", { n: countFallback });
    }
    return store;
  }

  function getDealText(deal) {
    if (!deal) return { title: "", note: "" };
    if (currentLang === "vi") {
      return { title: deal.title || "", note: deal.note || "" };
    }
    const map = window.DEALS_I18N;
    const entry = map && map[deal.id];
    if (Array.isArray(entry)) {
      if (currentLang === "en") {
        return {
          title: entry[0] || deal.title || "",
          note: entry[1] !== undefined ? entry[1] : (deal.note || "")
        };
      }
      if (currentLang === "ja") {
        return {
          title: entry[2] || deal.title || "",
          note: entry[3] !== undefined ? entry[3] : (deal.note || "")
        };
      }
    }
    return { title: deal.title || "", note: deal.note || "" };
  }

  function getSlideText(slide) {
    if (!slide) return {};
    if (currentLang === "vi") return slide;
    const overrides = SLIDES[currentLang] && SLIDES[currentLang][slide.id];
    return overrides ? Object.assign({}, slide, overrides) : slide;
  }

  function getCampaignText(camp) {
    if (!camp) return {};
    if (currentLang === "vi") return camp;
    const overrides = CAMPAIGNS[currentLang] && CAMPAIGNS[currentLang][camp.id];
    return overrides ? Object.assign({}, camp, overrides) : camp;
  }

  function getUpcomingText(item) {
    if (!item) return {};
    if (currentLang === "vi") return item;
    const overrides = UPCOMING[currentLang] && UPCOMING[currentLang][item.id];
    return overrides ? Object.assign({}, item, overrides) : item;
  }

  function getGuideTopicLabel(topic) {
    if (!topic) return "";
    if (currentLang === "vi") return topic.label;
    const topics = window.GUIDES_I18N && window.GUIDES_I18N.topics && window.GUIDES_I18N.topics[currentLang];
    return (topics && topics[topic.id]) || topic.label;
  }

  function getGuideData(guide) {
    if (!guide) return null;
    if (currentLang === "vi") return guide;
    const guides = window.GUIDES_I18N && window.GUIDES_I18N.guides && window.GUIDES_I18N.guides[currentLang];
    const override = guides && guides[guide.id];
    return override ? Object.assign({}, guide, override) : guide;
  }

  function formatCountdown(isoStr) {
    if (!isoStr) return "";
    const diffMs = new Date(isoStr).getTime() - Date.now();
    if (Number.isNaN(diffMs)) return "";
    if (diffMs <= 0) return t("expired");
    const totalHours = Math.floor(diffMs / 3600000);
    if (totalHours >= 24) {
      return t("leftDays", { n: Math.ceil(totalHours / 24) });
    }
    if (totalHours >= 1) {
      return t("leftHours", { n: totalHours });
    }
    return t("leftUnderHour");
  }

  function formatStartCountdown(isoStr) {
    if (!isoStr) return "";
    const diffMs = new Date(isoStr).getTime() - Date.now();
    if (Number.isNaN(diffMs)) return "";
    if (diffMs <= 0) return t("started");
    const totalHours = Math.floor(diffMs / 3600000);
    if (totalHours >= 24) {
      return t("startsInDays", { n: Math.ceil(totalHours / 24) });
    }
    return t("startsInHours", { n: Math.max(1, totalHours) });
  }

  function setText(sel, val) {
    const el = document.querySelector(sel);
    if (el && val !== undefined) el.textContent = val;
  }

  function setHtml(sel, val) {
    const el = document.querySelector(sel);
    if (el && val !== undefined) el.innerHTML = val;
  }

  function syncInternalLinks(lang) {
    const suffix = lang === "vi" ? "" : `?lang=${lang}`;
    document.querySelectorAll('a[href]').forEach((a) => {
      const raw = a.getAttribute("href");
      if (!raw || raw.startsWith("http") || raw.startsWith("#") || raw.startsWith("mailto:")) return;
      const m = raw.match(/^(index\.html|about\.html|privacy\.html)(?:\?[^#]*)?(#.*)?$/);
      if (m) {
        a.setAttribute("href", `${m[1]}${suffix}${m[2] || ""}`);
      }
    });
  }

  function applyIndexChrome(lang) {
    const d = INDEX_CHROME[lang] || INDEX_CHROME.vi;
    const brandName = BRAND_NAMES[lang] || BRAND_NAMES.vi;

    document.title = d.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", d.metaDesc);

    document.querySelectorAll(".brand-name").forEach((el) => {
      el.textContent = brandName;
    });
    document.querySelectorAll(".brand-tagline").forEach((el) => {
      el.textContent = d.brandTagline;
    });

    document.querySelectorAll("#main-nav .nav-link").forEach((el, i) => {
      if (d.nav[i]) el.textContent = d.nav[i];
    });
    document.querySelectorAll("#mobile-drawer .mobile-nav-link").forEach((el, i) => {
      if (d.nav[i]) el.textContent = d.nav[i];
    });

    const headerDiscordSpan = document.querySelector(".header-actions .discord-cta-wrap a span");
    if (headerDiscordSpan) headerDiscordSpan.textContent = d.discordCta;
    const mobileDiscordBtn = document.querySelector(".mobile-drawer-cta a");
    if (mobileDiscordBtn) mobileDiscordBtn.textContent = d.discordCta;
    document.querySelectorAll(".cta-subnote, .banner-subnote").forEach((el) => {
      el.textContent = d.discordSubnote;
    });

    const kicker = document.querySelector(".hero-kicker");
    if (kicker) {
      kicker.innerHTML = `<span class="kicker-dot" aria-hidden="true"></span>${d.heroKicker}`;
    }
    setText(".hero h1", d.heroH1);
    document.querySelectorAll(".hero-subtitle > span:not(.dot-sep)").forEach((el, i) => {
      if (d.heroSub[i]) el.textContent = d.heroSub[i];
    });

    document.querySelectorAll(".shortcut-card").forEach((card, i) => {
      if (!d.shortcuts[i]) return;
      const tEl = card.querySelector(".shortcut-title");
      const sEl = card.querySelector(".shortcut-desc");
      if (tEl) tEl.textContent = d.shortcuts[i][0];
      if (sEl) sEl.textContent = d.shortcuts[i][1];
    });

    setText("#featured .section-eyebrow", d.featuredEyebrow);
    setText("#featured .section-title", d.featuredTitle);
    const pauseBtn = document.getElementById("carousel-pause");
    if (pauseBtn) {
      const isPaused = pauseBtn.getAttribute("aria-pressed") === "true";
      const label = pauseBtn.querySelector(".pause-label");
      if (label) label.textContent = isPaused ? t("resumeLabel") : t("pauseLabel");
    }

    setText('label[for="deal-search"]', d.searchLabel);
    const searchInput = document.getElementById("deal-search");
    if (searchInput) searchInput.setAttribute("placeholder", d.searchPlaceholder);
    setText(".search-submit", d.searchBtn);
    setText(".search-hint", d.searchHint);
    setText(".quick-cats-col .panel-label", d.quickCatsLabel);

    document.querySelectorAll(".trust-item > span:last-child").forEach((el, i) => {
      if (d.trustItems[i]) el.innerHTML = d.trustItems[i];
    });

    setText("#deals .section-eyebrow", d.dealsEyebrow);
    setText("#deals .section-title", d.dealsTitle);
    setText("#deals .sample-notice-badge", d.dealsBadge);
    setHtml("#deals .sample-notice > span:last-child", d.dealsNoticeHtml);

    if (d.profitOnlyLabel) setText("#profit-only-label", d.profitOnlyLabel);
    if (d.savedOnlyLabel) {
      setText("#saved-only-label", d.savedOnlyLabel);
      setText(".header-saved-label", d.savedOnlyLabel);
    }
    if (d.sortLabel) setText("#sort-label", d.sortLabel);
    if (Array.isArray(d.sortOptions)) {
      document.querySelectorAll("#deal-sort option").forEach((opt, i) => {
        if (d.sortOptions[i]) opt.textContent = d.sortOptions[i];
      });
    }

    const filterLabels = document.querySelectorAll(".filter-label");
    if (filterLabels[0]) filterLabels[0].textContent = d.storeFilterLabel;
    if (filterLabels[1]) filterLabels[1].textContent = d.catFilterLabel;
    const allStoreBtn = document.querySelector('#store-filters [data-store="all"]');
    if (allStoreBtn) allStoreBtn.textContent = t("allStores");

    setText("#deals-empty .empty-title", d.emptyTitle);
    setText("#deals-empty .empty-desc", d.emptyDesc);
    setText("#reset-filters-btn", d.resetBtn);

    setText("#campaigns .section-eyebrow", d.campEyebrow);
    setText("#campaigns .section-title", d.campTitle);
    setText("#campaigns .sample-pill-inline", d.campInline);
    setText("#campaigns .sample-notice-badge", d.campNoticeBadge);
    setText("#campaigns .sample-notice > span:last-child", d.campNoticeText);
    setText("#upcoming .upcoming-head h3", d.upcomingH3);
    setText("#upcoming .upcoming-note", d.upcomingNote);

    setText("#categories .section-eyebrow", d.catEyebrow);
    setText("#categories .section-title", d.catTitle);
    setText("#categories .section-sub", d.catSub);

    setText("#guides .section-eyebrow", d.guidesEyebrow);
    setText("#guides .section-title", d.guidesTitle);

    setText("#tra-deal .section-eyebrow", d.howEyebrow);
    setText("#tra-deal .section-title", d.howTitle);
    setText("#tra-deal .section-sub", d.howSub);
    document.querySelectorAll("#tra-deal .step-card").forEach((card, i) => {
      if (!d.steps[i]) return;
      const h3 = card.querySelector("h3");
      const p = card.querySelector("p");
      if (h3) h3.textContent = d.steps[i][0];
      if (p) p.innerHTML = d.steps[i][1];
    });

    setText("#discord .banner-eyebrow", d.discordEyebrow);
    setText("#discord .discord-banner-copy h2", d.discordH2);
    setText("#discord .discord-banner-copy > p:last-of-type", d.discordDesc);
    const bannerBtnSpan = document.querySelector("#discord .discord-banner-action a span");
    if (bannerBtnSpan) bannerBtnSpan.textContent = d.discordBannerBtn;

    document.querySelectorAll(".footer-links a").forEach((a, i) => {
      if (d.footerLinks[i]) a.textContent = d.footerLinks[i];
    });
    const disclosures = document.querySelectorAll(".footer-disclosures p");
    if (disclosures[0]) disclosures[0].innerHTML = d.footerPR;
    if (disclosures[1]) disclosures[1].innerHTML = d.footerDisclaimer;
    setText(".footer-bottom p", d.footerCopyright);

    // Modal header labels
    const guideCopySpan = document.querySelector("#guide-copy-link span");
    if (guideCopySpan) guideCopySpan.textContent = t("copyLinkBtn");
    const guideCopyBtn = document.getElementById("guide-copy-link");
    if (guideCopyBtn) {
      guideCopyBtn.setAttribute("aria-label", t("copyGuideLinkAria"));
      guideCopyBtn.setAttribute("title", t("copyLinkBtn"));
    }
    const guideCloseBtn = document.getElementById("guide-modal-close");
    if (guideCloseBtn) guideCloseBtn.setAttribute("aria-label", t("closeGuideModalAria"));

    const dealCopySpan = document.querySelector("#deal-copy-link span");
    if (dealCopySpan) dealCopySpan.textContent = t("copyLinkBtn");
    const dealCopyBtn = document.getElementById("deal-copy-link");
    if (dealCopyBtn) {
      dealCopyBtn.setAttribute("aria-label", t("copyDealLinkAria"));
      dealCopyBtn.setAttribute("title", t("copyLinkBtn"));
    }
    const dealCloseBtn = document.getElementById("deal-modal-close");
    if (dealCloseBtn) dealCloseBtn.setAttribute("aria-label", t("closeDealModalAria"));
  }

  function applyLegalPage(pageType, lang) {
    const pages = pageType === "privacy" ? PRIVACY_PAGES : ABOUT_PAGES;
    const p = pages[lang] || pages.vi;
    const chrome = INDEX_CHROME[lang] || INDEX_CHROME.vi;
    const brandName = BRAND_NAMES[lang] || BRAND_NAMES.vi;

    document.title = p.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", p.metaDesc);

    document.querySelectorAll(".brand-name").forEach((el) => {
      el.textContent = brandName;
    });
    document.querySelectorAll(".brand-tagline").forEach((el) => {
      el.textContent = chrome.brandTagline;
    });
    document.querySelectorAll(".main-nav .nav-link").forEach((el, i) => {
      if (p.nav[i]) el.textContent = p.nav[i];
    });
    const backBtn = document.querySelector(".header-actions a.btn");
    if (backBtn) backBtn.textContent = p.backHome;

    const kicker = document.querySelector(".legal-hero .hero-kicker");
    if (kicker) {
      kicker.innerHTML = `<span class="kicker-dot" aria-hidden="true"></span>${p.kicker}`;
    }
    setText(".legal-hero h1", p.h1);
    setText(".legal-hero .legal-lead", p.lead);
    setHtml(".legal-card", p.sectionsHtml);

    document.querySelectorAll(".footer-links a").forEach((a, i) => {
      if (p.footerLinks[i]) a.textContent = p.footerLinks[i];
    });
    setText(".footer-bottom p", chrome.footerCopyright);
  }

  function updateSwitcherUI(lang) {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function applyStaticChrome(lang) {
    document.documentElement.lang = lang;
    updateSwitcherUI(lang);
    const pageType = document.body && document.body.dataset ? document.body.dataset.page : "";
    if (pageType === "about" || pageType === "privacy") {
      applyLegalPage(pageType, lang);
    } else {
      applyIndexChrome(lang);
    }
    syncInternalLinks(lang);
  }

  function setLang(lang, options) {
    const opts = options || {};
    if (!SUPPORTED.includes(lang)) lang = "vi";
    currentLang = lang;

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}

    if (!opts.skipUrlUpdate) {
      try {
        const url = new URL(window.location.href);
        if (lang === "vi") {
          url.searchParams.delete("lang");
        } else {
          url.searchParams.set("lang", lang);
        }
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (_) {}
    }

    if (document.body) {
      applyStaticChrome(lang);
    }

    if (!opts.silent) {
      window.dispatchEvent(new CustomEvent("sandeal:langchange", { detail: { lang } }));
    }
  }

  function bindLangSwitcher() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLang(btn.dataset.lang);
      });
    });
  }

  window.SanDealI18n = {
    DISCORD_URL,
    getLang: () => currentLang,
    setLang,
    t,
    getCategoryName,
    getStoreLabel,
    getDealText,
    getSlideText,
    getCampaignText,
    getUpcomingText,
    getGuideTopicLabel,
    getGuideData,
    formatCountdown,
    formatStartCountdown,
    formatZeroYen: () => t("zeroYen")
  };

  document.addEventListener("DOMContentLoaded", () => {
    bindLangSwitcher();
    applyStaticChrome(currentLang);
  });
})();
