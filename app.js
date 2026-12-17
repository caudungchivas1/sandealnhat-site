/* ==========================================================================
   DỮ LIỆU DEAL — Đặt ở đầu file để dễ cập nhật deal thật
   Lưu ý: Mọi chuỗi ngày dùng định dạng ISO 8601 (+09:00 giờ Nhật Bản JST)
   để hệ thống tự tính chữ đếm ngược hạn chót.
   ========================================================================== */

const CATEGORIES_DATA = [
  { id: "electronics", name: "Điện tử & máy ảnh", icon: "camera" },
  { id: "pc", name: "PC & phụ kiện", icon: "laptop" },
  { id: "apps", name: "App & dịch vụ số", icon: "apps" },
  { id: "games", name: "Game & máy chơi game", icon: "games" },
  { id: "appliances", name: "Gia dụng", icon: "appliance" },
  { id: "living", name: "Đời sống & nhà ở", icon: "home" },
  { id: "beauty", name: "Làm đẹp", icon: "sparkle" },
  { id: "food", name: "Thực phẩm", icon: "coffee" },
  { id: "outdoor", name: "Ngoài trời & xe", icon: "tent" },
  { id: "fashion", name: "Thời trang", icon: "shirt" }
];

const FEATURED_SLIDES_DATA = [
  {
    id: "feat-oisix-20261217",
    store: "Oisix",
    isNew: true,
    isSample: false,
    title: "Bộ dùng thử Oisix 16 món giảm 77% còn ¥1,980, miễn phí giao hàng",
    description:
      "Bộ thực phẩm dùng thử lần đầu của Oisix gồm 16 món trị giá ¥8,900, nay còn ¥1,980 đã gồm thuế và miễn phí giao hàng. Chỉ dành cho khách chưa từng đặt Oisix, mỗi hộ một lần, số lượng có hạn.",
    deadline: "2026-12-24T10:00:00+09:00",
    highlightNumber: "77%",
    highlightUnit: "OFF",
    highlightTag: "Thực phẩm",
    highlightCaption: "¥1,980 cho 16 món trị giá ¥8,900, miễn phí giao hàng",
    editorialNote: "Không hủy được sau khi đặt; chuẩn bị cơm và trứng để nấu kèm hai món Kit trong bộ.",
    category: "food",
    url: "https://www.oisix.com/otameshi/lp/domo13?hosid=630"
  },
  {
    id: "feat-audible-20261217",
    store: "Amazon",
    isNew: true,
    isSample: false,
    title: "Audible Premium 3 tháng ¥99/tháng, tặng thẻ quà tặng Amazon ¥500",
    description:
      "Đăng ký Audible qua trang chiến dịch trước 23:59 ngày 23/12: ba tháng đầu chỉ ¥99/tháng và nhận thêm thẻ quà tặng Amazon ¥500 gửi qua email chậm nhất 31/01/2027. Từ tháng thứ tư tự động gia hạn ¥1,500/tháng, hủy bất cứ lúc nào.",
    deadline: "2026-12-23T23:59:00+09:00",
    highlightNumber: "¥500",
    highlightUnit: "quà tặng",
    highlightTag: "App & dịch vụ số",
    highlightCaption: "3 tháng đầu ¥99/tháng thay vì ¥1,500",
    editorialNote: "Áp dụng cho đối tượng đủ điều kiện của chiến dịch; không kết hợp được với dùng thử miễn phí 30 ngày.",
    category: "apps",
    url: "https://www.audible.co.jp/ep/AudibleCampaign_2026"
  },
  {
    id: "feat-music-20261217",
    store: "Amazon",
    isNew: true,
    isSample: false,
    title: "Amazon Music Unlimited miễn phí 3 tháng đầu cho thành viên mới",
    description:
      "Nghe nhạc không giới hạn với Amazon Music Unlimited: ba tháng đầu 0 yên cho đăng ký thành viên mới đến 11/01. Hết thời gian miễn phí, gói tự động gia hạn ¥1,180/tháng cho tới khi hủy.",
    deadline: "2027-01-11T23:59:00+09:00",
    highlightNumber: "3",
    highlightUnit: "tháng 0¥",
    highlightTag: "App & dịch vụ số",
    highlightCaption: "Sau đó ¥1,180/tháng, hủy bất cứ lúc nào",
    editorialNote: "Chỉ áp dụng cho đăng ký thành viên mới; đặt nhắc hủy trước khi hết 3 tháng nếu không muốn gia hạn.",
    category: "apps",
    url: "https://music.amazon.co.jp/"
  },
  {
    id: "slide-xbox-series-x",
    store: "Sofmap",
    category: "games",
    title: "Xbox Series X 1TB: mua ¥117,980 — Morimori thu ¥134,300",
    note: "Chênh lệch khoảng ¥16,320 trước phí vận chuyển. Giá bán theo dữ liệu mottoku ghi nhận 06/11/2026, giá thu mua Morimori ngày 17/12/2026.",
    priceLabel: "¥117,980",
    badge: "Chênh ¥16,320",
    deadline: "",
    url: "https://a.sofmap.com/product_detail.aspx?sku=101921147",
    isSample: false,
    illustration: "charger"
  }
];

const DEALS_DATA = [
  {
    id: "deal-oisix-otameshi-20261217",
    store: "Oisix",
    category: "food",
    title: "Bộ dùng thử Oisix 16 món (giá trị ¥8,900) giảm 77% còn ¥1,980",
    note: "Chỉ khách lần đầu, mỗi hộ 1 lần, miễn phí giao hàng, không phải đơn định kỳ. Không hủy được sau khi đặt.",
    oldPrice: 8900,
    newPrice: 1980,
    discountPercent: 77,
    deadline: "2026-12-24T10:00:00+09:00",
    url: "https://www.oisix.com/otameshi/lp/domo13?hosid=630",
    isSample: false,
    illustration: "coffee",
    jan: "",
    image: "images/oisix-otameshi.jpg",
    buybackPrice: null,
    verifiedAt: "2026-12-17T19:18:00+09:00",
    source: "mottoku"
  },
  {
    id: "deal-audible-20261217",
    store: "Amazon",
    category: "apps",
    title: "Audible Premium 3 tháng ¥99/tháng + thẻ quà tặng Amazon ¥500",
    note: "Đăng ký qua trang chiến dịch đến 23:59 ngày 23/12. Từ tháng 4 tự động gia hạn ¥1,500/tháng; thẻ quà tặng gửi email chậm nhất 31/01/2027.",
    oldPrice: 1500,
    newPrice: 99,
    discountPercent: 93,
    deadline: "2026-12-23T23:59:00+09:00",
    url: "https://www.audible.co.jp/ep/AudibleCampaign_2026",
    isSample: false,
    illustration: "headphones",
    jan: "",
    image: "",
    buybackPrice: null,
    verifiedAt: "2026-12-17T19:18:00+09:00",
    source: "mottoku"
  },
  {
    id: "deal-music-unlimited-20261217",
    store: "Amazon",
    category: "apps",
    title: "Amazon Music Unlimited: 3 tháng đầu 0 yên cho thành viên mới",
    note: "Hết 3 tháng miễn phí tự động gia hạn ¥1,180/tháng tới khi hủy. Hạn đăng ký 11/01.",
    oldPrice: 1180,
    newPrice: 0,
    discountPercent: 100,
    deadline: "2027-01-11T23:59:00+09:00",
    url: "https://music.amazon.co.jp/",
    isSample: false,
    illustration: "headphones",
    jan: "",
    image: "",
    buybackPrice: null,
    verifiedAt: "2026-12-17T19:18:00+09:00",
    source: "mottoku"
  },
  {
    id: "deal-kotatsu-cord-20261217",
    store: "Yahoo!",
    category: "appliances",
    title: "Dây nguồn kotatsu METRO 3m BC-2PL(A) thay thế, miễn phí vận chuyển",
    note: "Dây kotatsu 3m chuyên dụng METRO, công tắc giữa, 2 chân. Đánh giá 4.57/5 từ 81 lượt, hoàn 4% điểm PayPay tại cửa hàng くらしのeショップ.",
    oldPrice: 2280,
    newPrice: 2280,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/e-kurashi/qxe56.html",
    isSample: false,
    illustration: "charger",
    jan: "4948309102345",
    image: "images/4948309102345.jpg",
    buybackPrice: null,
    verifiedAt: "2026-12-17T19:18:00+09:00",
    source: "mottoku"
  },
  {
    id: "deal-barth-30-20261217",
    store: "Rakuten",
    category: "beauty",
    title: "Viên tắm BARTH trung tính bicarbonate 30 viên (10 lần dùng)",
    note: "Cửa hàng chính thức BARTH trên Rakuten, miễn phí vận chuyển toàn shop, đánh giá 4.47/5 từ 1,350 lượt. Mua từ 2 sản phẩm chỉ định được giảm thêm 3% bằng coupon.",
    oldPrice: 2750,
    newPrice: 2750,
    discountPercent: 0,
    deadline: "",
    url: "https://item.rakuten.co.jp/sleepdays/20000002/",
    isSample: false,
    illustration: "skincare",
    jan: "",
    image: "images/barth-30.jpg",
    buybackPrice: null,
    verifiedAt: "2026-12-17T19:19:00+09:00",
    source: "mottoku"
  },
  {
    id: "deal-hair-towel-20261217",
    store: "Rakuten",
    category: "living",
    title: "Khăn quấn tóc khô nhanh Trade-ABC 25×65cm, 4 màu",
    note: "Khăn lông cừu san hô thấm nước nhanh, đánh giá 4.62/5 từ 2,716 lượt. Miễn phí vận chuyển theo hướng dẫn của shop, trừ Okinawa và đảo xa.",
    oldPrice: 1080,
    newPrice: 1080,
    discountPercent: 0,
    deadline: "",
    url: "https://item.rakuten.co.jp/trade-abc/022-k016-n02/",
    isSample: false,
    illustration: "bottle",
    jan: "",
    image: "images/hair-towel.jpg",
    buybackPrice: null,
    verifiedAt: "2026-12-17T19:19:00+09:00",
    source: "mottoku"
  },
  {
    id: "deal-sel14tc-20261217",
    store: "Yahoo!",
    category: "electronics",
    title: "Ống chuyển tiêu cự Sony SEL14TC 1.4x — Morimori thu mua ¥60,300",
    note: "Giá ¥68,178 tại イーベスト Yahoo!店, miễn phí vận chuyển, hàng đặt trước giao trong 1 tháng, mỗi người 1 chiếc. Điểm hoàn hiển thị 6,462pt (10.3%): ở mức này bán lại cho Morimori lỗ khoảng ¥1,416. Đăng ký đủ chiến dịch điểm của Yahoo! (tới 14.3%, khoảng 8,941pt) thì chuyển thành lời khoảng ¥1,063. Điểm thực tế tùy tài khoản và giới hạn từng chiến dịch.",
    oldPrice: 68178,
    newPrice: 68178,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/ebest/4548736038462.html",
    isSample: false,
    illustration: "charger",
    jan: "4548736038462",
    image: "images/4548736038462.jpg",
    buybackPrice: 60300,
    points: 6462,
    verifiedAt: "2026-12-17T19:41:00+09:00",
    source: "買取X"
  },
  {
    id: "deal-xbox-series-x-20261217",
    store: "Sofmap",
    category: "games",
    title: "Xbox Series X 1TB bản đĩa EP2-63835 — Morimori thu mua ¥134,300",
    note: "Giá bán ¥117,980 tại Sofmap theo dữ liệu mottoku ghi nhận ngày 06/11/2026. Morimori thu mua máy mới ¥134,300 (giá ngày 17/12/2026), chênh lệch khoảng ¥16,320 trước phí vận chuyển. Giá bán có thể đã thay đổi từ ngày ghi nhận.",
    oldPrice: 117980,
    newPrice: 117980,
    discountPercent: 0,
    deadline: "",
    url: "https://a.sofmap.com/product_detail.aspx?sku=101921147",
    isSample: false,
    illustration: "charger",
    jan: "4549576275383",
    image: "images/4549576275383.jpg",
    buybackPrice: 134300,
    points: 0,
    verifiedAt: "2026-12-17T20:13:00+09:00",
    source: "mottoku + Morimori"
  },
  {
    id: "deal-ps5-slim-disc-20261217",
    store: "Qoo10",
    category: "games",
    title: "PS5 Slim bản đĩa CFI-2000A01 — Morimori thu mua ¥136,000",
    note: "Giá bán ¥124,948 trên Qoo10 theo dữ liệu mottoku ghi nhận ngày 27/11/2026. Morimori thu mua máy mới ¥136,000 (giá ngày 17/12/2026), chênh lệch khoảng ¥11,052 trước phí vận chuyển. Giá bán có thể đã thay đổi từ ngày ghi nhận.",
    oldPrice: 124948,
    newPrice: 124948,
    discountPercent: 0,
    deadline: "",
    url: "https://www.qoo10.jp/g/1074438568",
    isSample: false,
    illustration: "charger",
    jan: "4948872415934",
    image: "images/4948872415934.jpg",
    buybackPrice: 136000,
    points: 0,
    verifiedAt: "2026-12-17T20:13:00+09:00",
    source: "mottoku + Morimori"
  },
  {
    id: "deal-ps5-digital-b02s-20261217",
    store: "Qoo10",
    category: "games",
    title: "PS5 Digital Edition bản Nhật CFI-2200B02S — Morimori thu mua ¥55,300",
    note: "Giá bán ¥51,129 trên Qoo10 theo dữ liệu mottoku ghi nhận ngày 28/11/2026 (Costco ghi nhận ¥54,280 ngày 03/12). Morimori thu mua ¥55,300 cho máy mới thuộc lô sản xuất đến tháng 9/2026 — kiểm tra số serial ở đáy hộp trước khi bán lại. Chênh lệch khoảng ¥4,171 trước phí vận chuyển.",
    oldPrice: 51129,
    newPrice: 51129,
    discountPercent: 0,
    deadline: "",
    url: "https://www.qoo10.jp/g/1074356870",
    isSample: false,
    illustration: "charger",
    jan: "4948872418249",
    image: "images/4948872418249.jpg",
    buybackPrice: 55300,
    points: 0,
    verifiedAt: "2026-12-17T20:13:00+09:00",
    source: "mottoku + Morimori"
  },
  {
    id: "deal-dualsense-gta6-20261217",
    store: "Edion",
    category: "games",
    title: "Tay cầm DualSense GTA VI trắng giới hạn — Morimori thu mua ¥15,300",
    note: "Giá bán ¥12,470 tại Edion theo dữ liệu mottoku ghi nhận ngày 10/12/2026 (Costco ¥10,980 nhưng cần thẻ thành viên). Morimori thu mua ¥15,300, chênh lệch khoảng ¥2,830. Lưu ý: Morimori chỉ nhận thu mua mã này tại cửa hàng sau khi đặt lịch và được duyệt, không nhận gửi trực tiếp.",
    oldPrice: 12470,
    newPrice: 12470,
    discountPercent: 0,
    deadline: "",
    url: "https://www.edion.com/detail.html?p_cd=00086877305",
    isSample: false,
    illustration: "charger",
    jan: "4948872417501",
    image: "images/4948872417501.jpg",
    buybackPrice: 15300,
    points: 0,
    verifiedAt: "2026-12-17T20:13:00+09:00",
    source: "mottoku + Morimori"
  }
];

/* ==========================================================================
   TRƯỜNG MỞ RỘNG CHO DEAL THẬT
   Mỗi deal thật bổ sung các trường sau vào object trong DEALS_DATA:
   - jan: mã JAN 13 số (chuỗi), hiển thị trên thẻ khi có
   - image: đường dẫn/URL ảnh sản phẩm (ảnh từ sàn hoặc ảnh tạo bằng AI);
     trống thì thẻ dùng hình minh họa SVG như trước
   - buybackPrice: giá thu mua cao nhất đã kiểm chứng (¥, số);
     có giá trị thì thẻ tự tính Lời/Lỗ = buybackPrice - (newPrice - points)
   - url: link mua hàng thật (link affiliate khi đã đăng ký);
     khác "#" thì nút "Xem deal" mở thẳng link, không còn là placeholder
   - verifiedAt: thời điểm kiểm chứng giá (ISO 8601 +09:00)
   - source: nguồn deal (ví dụ "買取X", "kaitorix.app")
   Mẫu một deal thật:
   {
     id: "deal-20261218-001", store: "Amazon", category: "electronics",
     title: "...", note: "...", oldPrice: 0, newPrice: 0, discountPercent: 0,
     deadline: "2026-12-20T23:59:00+09:00", url: "https://...",
     isSample: false, illustration: "headphones",
     jan: "4900000000000", image: "images/4900000000000.jpg",
     buybackPrice: 0, verifiedAt: "2026-12-18T10:00:00+09:00", source: "買取X"
   }
   ========================================================================== */
DEALS_DATA.forEach((deal) => {
  deal.jan = deal.jan || "";
  deal.image = deal.image || "";
  deal.buybackPrice = typeof deal.buybackPrice === "number" ? deal.buybackPrice : null;
  deal.points = typeof deal.points === "number" ? deal.points : 0;
  deal.verifiedAt = deal.verifiedAt || "";
  deal.source = deal.source || "";
});


const CAMPAIGNS_DATA = [
  {
    id: "camp-paypay-20261218",
    store: "Yahoo!",
    requiresEntry: true,
    title: "Siêu lễ hội PayPay trên Yahoo! Shopping",
    jpSubtitle: "超PayPay祭",
    benefit: "12/18–12/20",
    endDate: "2026-12-20T23:59:00+09:00",
    isSample: false
  },
  {
    id: "camp-audible-20261217",
    store: "Amazon",
    requiresEntry: false,
    title: "Audible Premium 3 tháng ¥99/tháng + thẻ quà tặng Amazon ¥500",
    jpSubtitle: "Audible プレミアムプラン キャンペーン",
    benefit: "¥500 quà tặng",
    endDate: "2026-12-23T23:59:00+09:00",
    isSample: false
  },
  {
    id: "camp-oisix-20261217",
    store: "Oisix",
    requiresEntry: false,
    title: "Bộ dùng thử Oisix 16 món giảm 77% còn ¥1,980",
    jpSubtitle: "Oisix おためしセット",
    benefit: "77% OFF",
    endDate: "2026-12-24T10:00:00+09:00",
    isSample: false
  },
  {
    id: "camp-music-20261217",
    store: "Amazon",
    requiresEntry: false,
    title: "Amazon Music Unlimited miễn phí 3 tháng đầu cho thành viên mới",
    jpSubtitle: "Amazon Music Unlimited 3か月無料",
    benefit: "3 tháng 0¥",
    endDate: "2027-01-11T23:59:00+09:00",
    isSample: false
  }
];

const UPCOMING_CAMPAIGNS_DATA = [
  {
    id: "up-yahoo-5-20261225",
    store: "Yahoo!",
    title: "Ngày 25 — nhân điểm PayPay trên Yahoo! Shopping (ngày có số 5)",
    jpSubtitle: "Yahoo!ショッピング 5のつく日",
    benefit: "Nhân điểm",
    startDate: "2026-12-25T00:00:00+09:00",
    endDate: "2026-12-25T23:59:00+09:00"
  }
];

/* ==========================================================================
   TRẠNG THÁI ỨNG DỤNG & TIỆN ÍCH
   ========================================================================== */

const state = {
  store: "all",
  category: "all",
  query: "",
  favorites: new Set(),
  slideIndex: 0,
  carouselPaused: false,
  carouselTimer: null
};

const FAVORITES_STORAGE_KEY = "sandealnhat_sample_favorites_v1";

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        arr.forEach((id) => state.favorites.add(id));
      }
    }
  } catch (_) {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...state.favorites]));
  } catch (_) {
    // Bỏ qua nếu không lưu được
  }
}

function normalizeVietnamese(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

function formatYen(amount) {
  return "¥" + Number(amount).toLocaleString("en-US");
}

function formatShortDate(isoStr) {
  const d = new Date(isoStr);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}`;
}

function formatDateTime(isoStr) {
  const d = new Date(isoStr);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${dd}/${mm} ${hh}:${min}`;
}

function getDeadlineCountdown(isoStr) {
  const now = Date.now();
  const target = new Date(isoStr).getTime();
  const diffMs = target - now;

  if (Number.isNaN(target)) return "Đang cập nhật";
  if (diffMs <= 0) return `Đã hết hạn (${formatShortDate(isoStr)})`;

  const totalHours = Math.ceil(diffMs / (1000 * 60 * 60));
  if (totalHours < 24) {
    return `Còn ${totalHours} giờ`;
  }
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return `Còn ${days} ngày`;
}

function getStartCountdown(isoStr) {
  const now = Date.now();
  const target = new Date(isoStr).getTime();
  const diffMs = target - now;

  if (Number.isNaN(target)) return "Sắp mở";
  if (diffMs <= 0) return "Đang mở";

  const totalHours = Math.ceil(diffMs / (1000 * 60 * 60));
  if (totalHours < 24) {
    return `Bắt đầu sau ${totalHours} giờ`;
  }
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return `Bắt đầu sau ${days} ngày`;
}

function getStorePillClass(store) {
  if (store === "Amazon") return "pill-store-amazon";
  if (store === "Rakuten") return "pill-store-rakuten";
  if (store === "Yahoo!") return "pill-store-yahoo";
  return "pill-store-other";
}

function getCategoryName(categoryId) {
  const found = CATEGORIES_DATA.find((c) => c.id === categoryId);
  return found ? found.name : categoryId;
}

/* ==========================================================================
   ICON & MINH HỌA SVG NỘI TUYẾN
   ========================================================================== */

const CLOCK_SVG = `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="6.2"/><path d="M8 4.8V8l2.2 1.3"/></svg>`;

const HEART_SVG = `<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 16.8s-6-3.7-6-8.2A3.4 3.4 0 0 1 10 6.2a3.4 3.4 0 0 1 6 2.4c0 4.5-6 8.2-6 8.2Z"/></svg>`;

function getCategoryIconSvg(iconKey) {
  const icons = {
    camera: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    laptop: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>`,
    appliance: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16"/><circle cx="8" cy="6" r="0.9" fill="currentColor"/><circle cx="12" cy="15" r="3"/></svg>`,
    home: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/></svg>`,
    sparkle: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>`,
    coffee: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1.5a3.5 3.5 0 0 1 0 7H17"/><path d="M3 8h14v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><path d="M7 2v3M11 2v3"/></svg>`,
    tent: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L12 4l9 16H3z"/><path d="M12 12l3.5 8M12 12l-3.5 8"/></svg>`,
    shirt: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l5 3-2 4-3-1.5V21H8V8.5L5 10 3 6l5-3a4 4 0 0 0 8 0z"/></svg>`,
    apps: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 5.5h3"/><rect x="9" y="9" width="2.6" height="2.6" rx="0.7"/><rect x="13" y="9" width="2.6" height="2.6" rx="0.7"/><rect x="9" y="13" width="2.6" height="2.6" rx="0.7"/><rect x="13" y="13" width="2.6" height="2.6" rx="0.7"/></svg>`,
    games: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12h4M8 10v4M15 13h.01M18 11h.01"/><path d="M17.3 5H6.7a4.7 4.7 0 0 0-4.6 5.6l.9 4.6A3 3 0 0 0 5.9 17.5c.8 0 1.6-.3 2.1-.9L9.4 15h5.2l1.4 1.6c.5.6 1.3.9 2.1.9a3 3 0 0 0 2.9-2.3l.9-4.6A4.7 4.7 0 0 0 17.3 5Z"/></svg>`
  };
  return icons[iconKey] || icons.camera;
}

function getProductIllustrationSvg(key) {
  const illustrations = {
    headphones: `<svg viewBox="0 0 180 110" width="160" height="98" fill="none" aria-hidden="true">
      <circle cx="90" cy="56" r="42" fill="#d9efe6" opacity="0.7"/>
      <path d="M54 62v-6a36 36 0 0 1 72 0v6" stroke="#147a5e" stroke-width="7" stroke-linecap="round"/>
      <rect x="44" y="56" width="18" height="32" rx="9" fill="#13231d"/>
      <rect x="118" y="56" width="18" height="32" rx="9" fill="#13231d"/>
      <rect x="59" y="61" width="6" height="22" rx="3" fill="#147a5e"/>
      <rect x="115" y="61" width="6" height="22" rx="3" fill="#147a5e"/>
    </svg>`,
    ssd: `<svg viewBox="0 0 180 110" width="160" height="98" fill="none" aria-hidden="true">
      <rect x="42" y="26" width="96" height="58" rx="12" fill="#1c352d"/>
      <rect x="50" y="34" width="80" height="42" rx="7" fill="#274b40"/>
      <circle cx="62" cy="45" r="3.5" fill="#d9481f"/>
      <rect x="58" y="60" width="44" height="5" rx="2.5" fill="#9bd4c0"/>
      <rect x="138" y="48" width="12" height="14" rx="3" fill="#147a5e"/>
      <path d="M150 55h14" stroke="#147a5e" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
    ricecooker: `<svg viewBox="0 0 180 110" width="160" height="98" fill="none" aria-hidden="true">
      <ellipse cx="90" cy="86" rx="46" ry="7" fill="#cfe5dc"/>
      <path d="M50 42h80v28c0 11-10 18-24 18H74c-14 0-24-7-24-18V42z" fill="#ffffff" stroke="#147a5e" stroke-width="3"/>
      <path d="M46 42c0-11 12-18 44-18s44 7 44 18H46z" fill="#147a5e"/>
      <rect x="70" y="54" width="40" height="14" rx="4" fill="#eef7f3" stroke="#9ec9b8" stroke-width="1.5"/>
      <circle cx="90" cy="61" r="3" fill="#d9481f"/>
      <path d="M78 19c0-4 3-5 3-9M92 17c0-4 3-5 3-9" stroke="#7fb9a4" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    lamp: `<svg viewBox="0 0 180 110" width="160" height="98" fill="none" aria-hidden="true">
      <path d="M56 88h68" stroke="#147a5e" stroke-width="5" stroke-linecap="round"/>
      <path d="M64 88V52l22-24h42" stroke="#13231d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="108" y="22" width="34" height="11" rx="5.5" fill="#147a5e"/>
      <path d="M112 35l-12 34h48l-10-34H112z" fill="#f9e2b3" opacity="0.65"/>
    </svg>`,
    skincare: `<svg viewBox="0 0 180 110" width="160" height="98" fill="none" aria-hidden="true">
      <rect x="46" y="34" width="28" height="54" rx="8" fill="#ffffff" stroke="#147a5e" stroke-width="2.5"/>
      <rect x="54" y="23" width="12" height="11" rx="3" fill="#147a5e"/>
      <rect x="82" y="28" width="24" height="60" rx="8" fill="#e2f3ec" stroke="#147a5e" stroke-width="2.5"/>
      <rect x="89" y="18" width="10" height="10" rx="3" fill="#13231d"/>
      <rect x="114" y="54" width="32" height="34" rx="9" fill="#fcf2e3" stroke="#d9481f" stroke-width="2.2"/>
      <rect x="118" y="46" width="24" height="8" rx="3" fill="#d9481f"/>
    </svg>`,
    coffee: `<svg viewBox="0 0 180 110" width="160" height="98" fill="none" aria-hidden="true">
      <rect x="52" y="24" width="52" height="64" rx="8" fill="#fcf2e3" stroke="#b98a52" stroke-width="2.5"/>
      <rect x="61" y="37" width="34" height="22" rx="4" fill="#147a5e"/>
      <circle cx="78" cy="48" r="5" fill="#fcf2e3"/>
      <path d="M112 52h24v20a12 12 0 0 1-24 0V52z" fill="#ffffff" stroke="#13231d" stroke-width="2.5"/>
      <path d="M136 56h5a5 5 0 0 1 0 10h-5" stroke="#13231d" stroke-width="2.5"/>
      <path d="M120 44c0-3 2-4 2-7M128 44c0-3 2-4 2-7" stroke="#d9481f" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    bottle: `<svg viewBox="0 0 180 110" width="160" height="98" fill="none" aria-hidden="true">
      <circle cx="90" cy="56" r="38" fill="#dcefe7" opacity="0.7"/>
      <rect x="74" y="28" width="32" height="64" rx="10" fill="#147a5e"/>
      <rect x="78" y="16" width="24" height="12" rx="4" fill="#13231d"/>
      <rect x="82" y="42" width="16" height="30" rx="4" fill="#ffffff" opacity="0.22"/>
      <path d="M102 22h7a4 4 0 0 1 4 4v6" stroke="#13231d" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    jacket: `<svg viewBox="0 0 180 110" width="160" height="98" fill="none" aria-hidden="true">
      <path d="M72 24l18 8 18-8 24 14-8 22-14-6v36H70V54l-14 6-8-22 24-14z" fill="#147a5e"/>
      <path d="M90 32v58" stroke="#e6f4ef" stroke-width="2.5" stroke-dasharray="4 4"/>
      <circle cx="78" cy="24" r="5" fill="#13231d"/>
      <circle cx="102" cy="24" r="5" fill="#13231d"/>
      <path d="M76 64h10M94 64h10" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    charger: `<svg viewBox="0 0 180 110" width="160" height="98" fill="none" aria-hidden="true">
      <rect x="58" y="24" width="64" height="62" rx="14" fill="#ffffff" stroke="#147a5e" stroke-width="3"/>
      <rect x="72" y="38" width="14" height="6" rx="3" fill="#13231d"/>
      <rect x="94" y="38" width="14" height="6" rx="3" fill="#13231d"/>
      <rect x="72" y="52" width="14" height="6" rx="3" fill="#147a5e"/>
      <rect x="94" y="52" width="14" height="6" rx="3" fill="#d9481f"/>
      <path d="M84 72h12" stroke="#9ec9b8" stroke-width="3" stroke-linecap="round"/>
      <rect x="46" y="42" width="12" height="6" rx="2" fill="#89a89d"/>
      <rect x="46" y="60" width="12" height="6" rx="2" fill="#89a89d"/>
    </svg>`
  };
  return illustrations[key] || illustrations.headphones;
}

/* ==========================================================================
   RENDER CÁC KHU VỰC
   ========================================================================== */

function renderCarousel() {
  const stage = document.getElementById("carousel-stage");
  const dotsWrap = document.getElementById("carousel-dots");
  const statusEl = document.getElementById("carousel-status");
  if (!stage || !dotsWrap || !statusEl) return;

  const slide = FEATURED_SLIDES_DATA[state.slideIndex];
  const countdown = getDeadlineCountdown(slide.deadline);
  const shortDate = formatShortDate(slide.deadline);

  stage.innerHTML = `
    <article class="featured-slide">
      <div class="featured-left">
        <div>
          <div class="featured-badges">
            <span class="pill ${getStorePillClass(slide.store)}">${slide.store}</span>
            ${slide.isNew ? `<span class="pill pill-new">Mới</span>` : ""}
            ${slide.isSample ? `<span class="pill pill-sample">Mẫu</span>` : ""}
          </div>
          <h3 class="featured-title" style="margin-top: 12px;">${slide.title}</h3>
          <p class="featured-desc" style="margin-top: 10px;">${slide.description}</p>
        </div>

        <div>
          <div class="featured-meta">
            <span class="pill pill-deadline">
              ${CLOCK_SVG}
              <span>${countdown} · Hạn ${shortDate}</span>
            </span>
          </div>

          <div class="featured-actions">
            <a href="${slide.url}" class="btn btn-primary" data-featured-category="${slide.category}" data-placeholder="featured-deal">Xem deal</a>
            <span class="featured-editorial-note">${slide.editorialNote}</span>
          </div>
        </div>
      </div>

      <div class="featured-right" aria-label="Mức ưu đãi nổi bật ${slide.highlightNumber} ${slide.highlightUnit}">
        <div class="cream-top">
          <span>${slide.highlightTag}</span>
          <span>#${String(state.slideIndex + 1).padStart(2, "0")}</span>
        </div>
        <div class="cream-figure">
          <span class="cream-number">${slide.highlightNumber}</span>
          <span class="cream-unit">${slide.highlightUnit}</span>
        </div>
        <p class="cream-caption">${slide.highlightCaption}</p>
      </div>
    </article>
  `;

  dotsWrap.innerHTML = FEATURED_SLIDES_DATA.map(
    (item, idx) => `
      <button
        type="button"
        class="carousel-dot ${idx === state.slideIndex ? "is-active" : ""}"
        role="tab"
        aria-selected="${idx === state.slideIndex ? "true" : "false"}"
        aria-label="Chuyển tới slide ${idx + 1}: ${item.title}"
        data-slide-index="${idx}"
      ></button>
    `
  ).join("");

  statusEl.textContent = `${state.slideIndex + 1} / ${FEATURED_SLIDES_DATA.length}`;
}

function goToSlide(index) {
  const total = FEATURED_SLIDES_DATA.length;
  state.slideIndex = ((index % total) + total) % total;
  renderCarousel();
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  if (state.carouselPaused) return;
  state.carouselTimer = window.setInterval(() => {
    goToSlide(state.slideIndex + 1);
  }, 6000);
}

function stopCarouselAutoplay() {
  if (state.carouselTimer) {
    window.clearInterval(state.carouselTimer);
    state.carouselTimer = null;
  }
}

function renderQuickCategoriesAndFilters() {
  const quickWrap = document.getElementById("quick-cat-links");
  const filterWrap = document.getElementById("category-filters");

  if (quickWrap) {
    quickWrap.innerHTML = CATEGORIES_DATA.map(
      (cat) => `
        <a href="#deals" class="quick-cat-link" data-jump-category="${cat.id}">
          ${cat.name}
        </a>
      `
    ).join("");
  }

  if (filterWrap) {
    const pills = [
      `<button type="button" class="filter-pill ${state.category === "all" ? "is-active" : ""}" data-category="all">Tất cả danh mục</button>`,
      ...CATEGORIES_DATA.map(
        (cat) => `
          <button type="button" class="filter-pill ${state.category === cat.id ? "is-active" : ""}" data-category="${cat.id}">
            ${cat.name}
          </button>
        `
      )
    ];
    filterWrap.innerHTML = pills.join("");
  }
}

function getFilteredDeals() {
  const normQuery = normalizeVietnamese(state.query);
  return DEALS_DATA.filter((deal) => {
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (normQuery) {
      const haystack = normalizeVietnamese(
        `${deal.title} ${deal.note} ${deal.store} ${getCategoryName(deal.category)}`
      );
      if (!haystack.includes(normQuery)) return false;
    }
    return true;
  });
}

function renderDeals() {
  const grid = document.getElementById("deals-grid");
  const empty = document.getElementById("deals-empty");
  const counter = document.getElementById("deals-counter");
  if (!grid || !empty || !counter) return;

  const filtered = getFilteredDeals();
  counter.textContent = `Hiển thị ${filtered.length} / ${DEALS_DATA.length} deal`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered
    .map((deal) => {
      const isFav = state.favorites.has(deal.id);
      const countdown = getDeadlineCountdown(deal.deadline);
      const shortDate = formatShortDate(deal.deadline);
      const catName = getCategoryName(deal.category);

      return `
        <article class="deal-card">
          <div class="deal-card-top">
            <div class="deal-badges">
              <span class="pill ${getStorePillClass(deal.store)}">${deal.store}</span>
              ${deal.isSample ? `<span class="pill pill-sample">Mẫu</span>` : ""}
            </div>
            <button
              type="button"
              class="fav-btn"
              data-fav-id="${deal.id}"
              aria-pressed="${isFav ? "true" : "false"}"
              aria-label="${isFav ? "Bỏ yêu thích" : "Thêm vào yêu thích"}"
              title="${isFav ? "Đã lưu" : "Lưu deal"}"
            >
              ${HEART_SVG}
            </button>
          </div>

          <div class="deal-thumb">
            ${deal.image ? `<img class="deal-img" src="${deal.image}" alt="${deal.title}" loading="lazy">` : getProductIllustrationSvg(deal.illustration)}
            <span class="deal-thumb-cat">${catName}</span>
          </div>

          <h3 class="deal-title">${deal.title}</h3>
          <p class="deal-note">${deal.note}</p>

          <div class="deal-pricing">
            ${deal.oldPrice > deal.newPrice ? `<span class="price-old">${formatYen(deal.oldPrice)}</span>` : ""}
            <span class="price-new">${deal.newPrice === 0 ? "0 yên" : formatYen(deal.newPrice)}</span>
            ${deal.discountPercent > 0 ? `<span class="price-off">-${deal.discountPercent}%</span>` : ""}
          </div>

          ${deal.jan ? `<div class="deal-meta"><span class="deal-jan">JAN ${deal.jan}</span>${deal.verifiedAt ? `<span class="deal-verified">Kiểm chứng ${formatShortDate(deal.verifiedAt)}</span>` : ""}</div>` : ""}
          ${deal.buybackPrice !== null ? `<div class="deal-buyback"><span>Thu mua ${formatYen(deal.buybackPrice)}${deal.points > 0 ? ` · Điểm hoàn ${formatYen(deal.points)}` : ""}</span><span class="${deal.buybackPrice - (deal.newPrice - deal.points) >= 0 ? "profit-pos" : "profit-neg"}">${deal.buybackPrice - (deal.newPrice - deal.points) >= 0 ? "Lời" : "Lỗ"} ${formatYen(Math.abs(deal.buybackPrice - (deal.newPrice - deal.points)))}</span></div>` : ""}

          <div class="deal-footer">
            <span class="deal-deadline">
              ${CLOCK_SVG}
              <span>${deal.deadline ? `${countdown} · ${shortDate}` : "Đang bán"}</span>
            </span>
            ${deal.url && deal.url !== "#" ? `<a href="${deal.url}" class="deal-link" target="_blank" rel="noopener sponsored">Xem deal →</a>` : `<a href="#" class="deal-link" data-placeholder="deal">Xem deal →</a>`}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCampaigns() {
  const listEl = document.getElementById("campaign-list");
  const timelineEl = document.getElementById("upcoming-timeline");

  if (listEl) {
    const sorted = [...CAMPAIGNS_DATA].sort(
      (a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime()
    );

    listEl.innerHTML = sorted
      .map((camp) => {
        const countdown = getDeadlineCountdown(camp.endDate);
        const endFormatted = formatDateTime(camp.endDate);
        const entryPill = camp.requiresEntry
          ? `<span class="pill pill-entry-yes">Cần đăng ký</span>`
          : `<span class="pill pill-entry-no">Không cần đăng ký</span>`;

        return `
          <article class="campaign-row">
            <div class="campaign-pills">
              <span class="pill ${getStorePillClass(camp.store)}">${camp.store}</span>
              ${entryPill}
            </div>
            <div class="campaign-info">
              <h3>${camp.title}</h3>
              <p class="campaign-jp">${camp.jpSubtitle}</p>
            </div>
            <div class="campaign-benefit">${camp.benefit}</div>
            <div class="campaign-deadline">
              <span class="campaign-countdown">${countdown}</span>
              <span class="campaign-date">Hết hạn ${endFormatted}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  if (timelineEl) {
    const sortedUpcoming = [...UPCOMING_CAMPAIGNS_DATA].sort(
      (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );

    timelineEl.innerHTML = sortedUpcoming
      .map((item) => {
        const startLabel = getStartCountdown(item.startDate);
        const rangeText = `${formatShortDate(item.startDate)} – ${formatShortDate(item.endDate)}`;

        return `
          <li class="timeline-item">
            <span class="timeline-dot" aria-hidden="true"></span>
            <div class="timeline-when">
              <span class="timeline-start">${startLabel}</span>
              <span class="timeline-dates">${rangeText}</span>
            </div>
            <div class="timeline-content">
              <div class="timeline-title-row">
                <span class="pill ${getStorePillClass(item.store)}">${item.store}</span>
                <span class="timeline-title">${item.title}</span>
              </div>
              <span class="timeline-jp">${item.jpSubtitle}</span>
            </div>
            <div class="timeline-benefit">${item.benefit}</div>
          </li>
        `;
      })
      .join("");
  }
}

function renderCategoriesGrid() {
  const grid = document.getElementById("category-grid");
  if (!grid) return;

  grid.innerHTML = CATEGORIES_DATA.map((cat) => {
    const count = DEALS_DATA.filter((d) => d.category === cat.id).length;
    return `
      <button type="button" class="category-card" data-jump-category="${cat.id}">
        <span class="category-icon" aria-hidden="true">${getCategoryIconSvg(cat.icon)}</span>
        <span class="category-meta">
          <span class="category-name">${cat.name}</span>
          <span class="category-count">${count} deal</span>
        </span>
      </button>
    `;
  }).join("");
}

function syncFilterPillStates() {
  document.querySelectorAll("#store-filters .filter-pill").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.store === state.store);
  });
  document.querySelectorAll("#category-filters .filter-pill").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.category === state.category);
  });
}

/* ==========================================================================
   TOAST THÔNG BÁO
   ========================================================================== */

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

/* ==========================================================================
   SỰ KIỆN TƯƠNG TÁC
   ========================================================================== */

function bindEvents() {
  // Mobile menu
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileDrawer.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Carousel controls
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const pauseBtn = document.getElementById("carousel-pause");
  const dotsWrap = document.getElementById("carousel-dots");
  const stage = document.getElementById("carousel-stage");

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(state.slideIndex - 1);
      startCarouselAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(state.slideIndex + 1);
      startCarouselAutoplay();
    });
  }

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      state.carouselPaused = !state.carouselPaused;
      pauseBtn.setAttribute("aria-pressed", String(state.carouselPaused));
      const icon = pauseBtn.querySelector(".pause-icon");
      const label = pauseBtn.querySelector(".pause-label");
      if (icon) icon.textContent = state.carouselPaused ? "▶" : "❚❚";
      if (label) label.textContent = state.carouselPaused ? "Tiếp tục" : "Tạm dừng";

      if (state.carouselPaused) {
        stopCarouselAutoplay();
      } else {
        startCarouselAutoplay();
      }
    });
  }

  if (dotsWrap) {
    dotsWrap.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-slide-index]");
      if (!dot) return;
      goToSlide(Number(dot.dataset.slideIndex));
      startCarouselAutoplay();
    });
  }

  if (stage) {
    stage.addEventListener("mouseenter", stopCarouselAutoplay);
    stage.addEventListener("mouseleave", startCarouselAutoplay);
  }

  // Search form & live filter
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("deal-search");
  const clearBtn = document.getElementById("clear-search-btn");

  const updateSearch = (value) => {
    state.query = value;
    if (clearBtn) clearBtn.hidden = !value.trim();
    renderDeals();
  };

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      updateSearch(e.target.value);
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      updateSearch("");
      searchInput.focus();
    });
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      updateSearch(searchInput.value);
      const dealsSection = document.getElementById("deals");
      if (dealsSection) {
        dealsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // Store filter pills
  const storeFilters = document.getElementById("store-filters");
  if (storeFilters) {
    storeFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-store]");
      if (!btn) return;
      state.store = btn.dataset.store;
      syncFilterPillStates();
      renderDeals();
    });
  }

  // Category filter pills
  const categoryFilters = document.getElementById("category-filters");
  if (categoryFilters) {
    categoryFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.dataset.category;
      syncFilterPillStates();
      renderDeals();
    });
  }

  // Reset filters button
  const resetBtn = document.getElementById("reset-filters-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.store = "all";
      state.category = "all";
      state.query = "";
      if (searchInput) searchInput.value = "";
      if (clearBtn) clearBtn.hidden = true;
      syncFilterPillStates();
      renderDeals();
    });
  }

  // Favorite toggle & jump-to-category & placeholder links (event delegation)
  document.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav-id]");
    if (favBtn) {
      const id = favBtn.dataset.favId;
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
        favBtn.setAttribute("aria-pressed", "false");
        favBtn.setAttribute("aria-label", "Thêm vào yêu thích");
        showToast("Đã bỏ khỏi danh sách yêu thích.");
      } else {
        state.favorites.add(id);
        favBtn.setAttribute("aria-pressed", "true");
        favBtn.setAttribute("aria-label", "Bỏ yêu thích");
        showToast("Đã lưu vào danh sách yêu thích.");
      }
      saveFavorites();
      return;
    }

    const catJump = e.target.closest("[data-jump-category]");
    if (catJump) {
      e.preventDefault();
      state.category = catJump.dataset.jumpCategory;
      syncFilterPillStates();
      renderDeals();
      const dealsSection = document.getElementById("deals");
      if (dealsSection) {
        dealsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    const placeholder = e.target.closest("[data-placeholder]");
    if (placeholder) {
      e.preventDefault();
      const kind = placeholder.dataset.placeholder;
      if (kind === "discord") {
        showToast("Link mời Discord Săn Deal Nhật sẽ được cập nhật tại đây.");
      } else if (kind === "featured-deal") {
        const cat = placeholder.dataset.featuredCategory;
        if (cat) {
          state.category = cat;
          syncFilterPillStates();
          renderDeals();
          const dealsSection = document.getElementById("deals");
          if (dealsSection) dealsSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        showToast("Đã lọc tới danh mục tương ứng bên dưới.");
      } else if (kind === "guide") {
        showToast("Bài hướng dẫn chi tiết sẽ được xuất bản trong bản cập nhật tới.");
      } else {
        showToast("Deal này chưa gắn liên kết mua hàng.");
      }
    }
  });
}

/* ==========================================================================
   KHỞI TẠO
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  loadFavorites();
  renderCarousel();
  renderQuickCategoriesAndFilters();
  renderDeals();
  renderCampaigns();
  renderCategoriesGrid();
  bindEvents();
  startCarouselAutoplay();
});
