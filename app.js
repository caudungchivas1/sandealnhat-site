/* ==========================================================================
   DỮ LIỆU DEAL — Đặt ở đầu file để dễ cập nhật deal thật
   Lưu ý: Mọi chuỗi ngày dùng định dạng ISO 8601 (+09:00 giờ Nhật Bản JST)
   để hệ thống tự tính chữ đếm ngược hạn chót.
   ========================================================================== */

// Ghi chú thông tin tài khoản tiếp thị liên kết (chỉ để tham chiếu, không tự sinh link từ object này)
const AFFILIATE = { rakuten: "", yahoo: "", moshimo: "" };

const CATEGORIES_DATA = [
  { id: "camera", name: "Máy ảnh & ống kính", icon: "camera" },
  { id: "phone", name: "Điện thoại", icon: "phone" },
  { id: "audio", name: "Âm thanh", icon: "audio" },
  { id: "games", name: "Game & máy chơi game", icon: "games" },
  { id: "pc", name: "PC & phụ kiện", icon: "laptop" },
  { id: "electronics", name: "Điện tử", icon: "electronics" },
  { id: "apps", name: "App & dịch vụ số", icon: "apps" },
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
    isNew: true,
    isSample: false,
    category: "games",
    title: "Xbox Series X 1TB: giá bán ¥117,980 — Kaitori X thu ¥134,700",
    description:
      "Tính trên số sao chép, giá thu mua cao nhất trên Kaitori X (携帯空間, 18/12/2026) cao hơn giá bán tại Sofmap ghi nhận trên mottoku (06/11/2026) khoảng ¥16,720 trước phí vận chuyển.",
    deadline: "",
    dateLabel: "Nguồn: mottoku (06/11) + Kaitori X (18/12)",
    highlightNumber: "+¥16,720",
    highlightUnit: "chênh lệch",
    highlightTag: "Game & máy chơi game",
    highlightCaption: "Phép tính trên số đã sao chép (chưa gồm phí ship)",
    editorialNote: "Chênh lệch tính từ số liệu nguồn, không phải cam kết lợi nhuận; tự xem lại giá tại trang bán trước khi đặt.",
    url: "https://a.sofmap.com/product_detail.aspx?sku=101921147"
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
    affiliateUrl: "",
    isSample: false,
    illustration: "coffee",
    jan: "",
    image: "images/oisix-otameshi.jpg",
    buybackPrice: null,
    priceDate: "17/12/2026",
    updatedAt: "2026-12-17T19:18:00+09:00",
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
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "",
    image: "",
    buybackPrice: null,
    priceDate: "17/12/2026",
    updatedAt: "2026-12-17T19:18:00+09:00",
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
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "",
    image: "",
    buybackPrice: null,
    priceDate: "17/12/2026",
    updatedAt: "2026-12-17T19:18:00+09:00",
    source: "mottoku"
  },
  {
    id: "deal-kotatsu-cord-20261217",
    store: "Yahoo!",
    category: "appliances",
    title: "Dây nguồn kotatsu METRO 3m BC-2PL(A) thay thế, miễn phí vận chuyển",
    note: "Dây kotatsu 3m chuyên dụng METRO, công tắc giữa, 2 chân. Đánh giá 4.57/5 từ 81 lượt, điểm hoàn theo nguồn 4% PayPay tại cửa hàng くらしのeショップ.",
    oldPrice: 2280,
    newPrice: 2280,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/e-kurashi/qxe56.html",
    affiliateUrl: "https://yahoo.jp/udzoUjR",
    isSample: false,
    illustration: "charger",
    jan: "4948309102345",
    image: "images/4948309102345.jpg",
    buybackPrice: null,
    buybackShop: "",
    buybackDate: "",
    priceDate: "17/12/2026",
    updatedAt: "2026-12-17T19:18:00+09:00",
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
    affiliateUrl: "https://a.r10.to/hPf512",
    isSample: false,
    illustration: "skincare",
    jan: "",
    image: "images/barth-30.jpg",
    imageHtml: '<a href="https://hb.afl.rakuten.co.jp/ichiba/5b1abac4.05ea88ac.5b1abac5.f5f609ae/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fsleepdays%2F20000002%2F&link_type=pict&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0IiwibWVJZCI6MTMzMjQyNiwiaXRlbUlkIjoxMDAwMDAxMn0%3D" target="_blank" rel="nofollow sponsored noopener" style="word-wrap:break-word;" ><img src="https://thumbnail.image.rakuten.co.jp/@0_mall/sleepdays/cabinet/07987333/07987346/09272239/09192553/imgrc0112377612.jpg?_ex=300x300" border="0" style="margin:2px" alt="BARTH 中性重炭酸入浴剤 30錠 バース 10回分 | 入浴剤 ギフト プレゼント 女性 男性 美肌 重炭酸 炭酸入浴剤 高級 リラックス 温泉 無香料 塩素除去 乾燥肌 肩こり 贈り物 薬用 お風呂 クリスマス 最強配送" title="BARTH 中性重炭酸入浴剤 30錠 バース 10回分 | 入浴剤 ギフト プレゼント 女性 男性 美肌 重炭酸 炭酸入浴剤 高級 リラックス 温泉 無香料 塩素除去 乾燥肌 肩こり 贈り物 薬用 お風呂 クリスマス 最強配送"></a>',
    buybackPrice: null,
    buybackShop: "",
    buybackDate: "",
    priceDate: "17/12/2026",
    updatedAt: "2026-12-17T19:19:00+09:00",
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
    affiliateUrl: "https://a.r10.to/h5ZhTr",
    isSample: false,
    illustration: "bottle",
    jan: "",
    image: "images/hair-towel.jpg",
    imageHtml: '<a href="https://hb.afl.rakuten.co.jp/ichiba/5b1abee6.d6013e9a.5b1abee7.63e9d587/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftrade-abc%2F022-k016-n02%2F&link_type=pict&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0IiwibWVJZCI6MTM5NzkzMywiaXRlbUlkIjoxMDAxMjI0NX0%3D" target="_blank" rel="nofollow sponsored noopener" style="word-wrap:break-word;" ><img src="https://thumbnail.image.rakuten.co.jp/@0_mall/trade-abc/cabinet/j_6/022-k016/022-k016-n02_03.jpg?_ex=300x300" border="0" style="margin:2px" alt="＼2,716件レビュー突破！／ヘアドライタオル 髪 ヘアターバン ドライヤー 吸水 速乾 子供 タオル キャップ ヘアタオル ヘアドライキャップ 厚手 超吸水 時短 髪が早く乾く 肌触り ふわふわ 長い髪 ふんわり お風呂上がり マイクロファイバーBB 022-K016-N02" title="＼2,716件レビュー突破！／ヘアドライタオル 髪 ヘアターバン ドライヤー 吸水 速乾 子供 タオル キャップ ヘアタオル ヘアドライキャップ 厚手 超吸水 時短 髪が早く乾く 肌触り ふわふわ 長い髪 ふんわり お風呂上がり マイクロファイバーBB 022-K016-N02"></a>',
    buybackPrice: null,
    buybackShop: "",
    buybackDate: "",
    priceDate: "17/12/2026",
    updatedAt: "2026-12-17T19:19:00+09:00",
    source: "mottoku"
  },
  {
    id: "deal-sel14tc-20261217",
    store: "Yahoo!",
    category: "camera",
    title: "Ống chuyển tiêu cự Sony SEL14TC 1.4x — Kaitori X: 買取wiki thu ¥60,800",
    note: "Giá bán ¥68,178 tại イーベスト Yahoo!店, miễn phí vận chuyển, hàng đặt trước giao trong 1 tháng, mỗi người 1 chiếc. Điểm hoàn theo nguồn 6,462pt (10.3%): tính trên mức này chênh lệch với giá thu mua cao nhất trên Kaitori X là −¥916; nếu đạt mức điểm chiến dịch Yahoo! ghi trên nguồn (14.3%, khoảng 8,941pt) thì phép tính chênh lệch là +¥1,563. Một số shop trừ tiền nếu giấy bảo hành có dấu cửa hàng (theo ghi chú của shop trên Kaitori X). Số điểm thực nhận phụ thuộc tài khoản và giới hạn chiến dịch.",
    oldPrice: 68178,
    newPrice: 68178,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/ebest/4548736038462.html",
    affiliateUrl: "https://yahoo.jp/RBkzAe",
    isSample: false,
    illustration: "charger",
    jan: "4548736038462",
    image: "images/4548736038462.jpg",
    buybackPrice: 60800,
    buybackShop: "買取wiki",
    buybackDate: "18/12/2026",
    points: 6462,
    priceDate: "17/12/2026",
    updatedAt: "2026-12-18T22:54:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-xbox-series-x-20261217",
    store: "Sofmap",
    category: "games",
    title: "Xbox Series X 1TB bản đĩa EP2-63835 — Kaitori X: 携帯空間 thu ¥134,700",
    note: "Giá bán ¥117,980 tại Sofmap theo dữ liệu mottoku ghi nhận ngày 06/11/2026. Kaitori X ghi nhận giá thu mua cao nhất ¥134,700 tại 携帯空間 (18/12/2026); tính trên hai số này chênh lệch +¥16,720 trước phí vận chuyển.",
    oldPrice: 117980,
    newPrice: 117980,
    discountPercent: 0,
    deadline: "",
    url: "https://a.sofmap.com/product_detail.aspx?sku=101921147",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549576275383",
    image: "images/4549576275383.jpg",
    buybackPrice: 134700,
    buybackShop: "携帯空間",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "06/11/2026",
    updatedAt: "2026-12-18T22:54:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-ps5-slim-disc-20261217",
    store: "Qoo10",
    category: "games",
    title: "PS5 Slim bản đĩa CFI-2000A01 — Kaitori X: 携帯空間 thu ¥136,000",
    note: "Giá bán ¥124,948 trên Qoo10 theo dữ liệu mottoku ghi nhận ngày 27/11/2026. Kaitori X ghi nhận giá thu mua cao nhất ¥136,000 tại 携帯空間 (18/12/2026); tính trên hai số này chênh lệch +¥11,052 trước phí vận chuyển.",
    oldPrice: 124948,
    newPrice: 124948,
    discountPercent: 0,
    deadline: "",
    url: "https://www.qoo10.jp/g/1074438568",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4948872415934",
    image: "images/4948872415934.jpg",
    buybackPrice: 136000,
    buybackShop: "携帯空間",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "27/11/2026",
    updatedAt: "2026-12-18T22:54:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-ps5-digital-b02s-20261217",
    store: "Qoo10",
    category: "games",
    title: "PS5 Digital Edition bản Nhật CFI-2200B02S — Kaitori X: ジェーシカモバイル thu ¥57,000",
    note: "Giá bán ¥51,129 trên Qoo10 theo dữ liệu mottoku ghi nhận ngày 28/11/2026 (Costco ghi nhận ¥54,280 ngày 03/12). Kaitori X ghi nhận giá thu mua cao nhất ¥57,000 tại ジェーシカモバイル (18/12/2026); điều kiện của shop trên Kaitori X: máy sản xuất từ tháng 10/2026 trở đi không bị trừ giá — nên xem số serial ở đáy hộp trước khi gửi bán. Tính trên hai số nguồn, chênh lệch +¥5,871 trước phí vận chuyển.",
    oldPrice: 51129,
    newPrice: 51129,
    discountPercent: 0,
    deadline: "",
    url: "https://www.qoo10.jp/g/1074356870",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4948872418249",
    image: "images/4948872418249.jpg",
    buybackPrice: 57000,
    buybackShop: "ジェーシカモバイル",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "28/11/2026",
    updatedAt: "2026-12-18T22:54:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-dualsense-gta6-20261217",
    store: "Edion",
    category: "games",
    title: "Tay cầm DualSense GTA VI trắng giới hạn — Kaitori X: 家電市場 thu ¥15,100",
    note: "Giá bán ¥12,470 tại Edion theo dữ liệu mottoku ghi nhận ngày 10/12/2026 (Costco ghi nhận ¥10,980, yêu cầu thẻ thành viên). Kaitori X ghi nhận giá thu mua cao nhất ¥15,100 tại 家電市場 (18/12/2026); tính trên hai số nguồn chênh lệch +¥2,630 trước phí vận chuyển.",
    oldPrice: 12470,
    newPrice: 12470,
    discountPercent: 0,
    deadline: "",
    url: "https://www.edion.com/detail.html?p_cd=00086877305",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4948872417501",
    image: "images/4948872417501.jpg",
    buybackPrice: 15100,
    buybackShop: "家電市場",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "10/12/2026",
    updatedAt: "2026-12-18T22:54:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-ps5-slim-digital-20261218",
    store: "Qoo10",
    category: "games",
    title: "PS5 Slim Digital Edition 1TB CFI-2000B01 — Kaitori X: 携帯空間 thu ¥127,500",
    note: "Giá bán ¥125,229 trên Qoo10 theo dữ liệu mottoku ghi nhận ngày 08/12/2026 (điểm hoàn trên nguồn: 0pt; Yahoo! PCボンバー từng ghi nhận ¥98,880 ngày 14/09/2026). Kaitori X ghi nhận giá thu mua cao nhất ¥127,500 tại 携帯空間 (18/12/2026); tính trên hai số nguồn chênh lệch +¥2,271 trước phí vận chuyển. Lưu ý giữ hộp nguyên vẹn, không rách tem hay gạch mã vạch theo điều kiện của shop thu mua.",
    oldPrice: 125229,
    newPrice: 125229,
    discountPercent: 0,
    deadline: "",
    url: "https://www.qoo10.jp/g/1082983202",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4948872415910",
    image: "images/4948872415910.jpg",
    buybackPrice: 127500,
    buybackShop: "携帯空間",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "08/12/2026",
    updatedAt: "2026-12-18T22:54:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-switch-oled-neon-20261218",
    store: "Yahoo!",
    category: "games",
    title: "Nintendo Switch OLED Neon Blue/Red HEG-S-KABAA — Kaitori X: 森森買取 thu ¥45,400",
    note: "Giá bán ¥45,100 tại おやま質店ヤフーショップ trên Yahoo! theo dữ liệu mottoku ghi nhận ngày 18/12/2026 (điểm hoàn trên nguồn: 0pt; tin đăng ghi hàng chưa qua sử dụng). Kaitori X ghi nhận giá thu mua cao nhất ¥45,400 tại 森森買取 (18/12/2026); điều kiện của shop thu mua cao nhất: không trừ tiền dấu cửa hàng nhưng chỉ nhận máy sản xuất năm 2025–2026 (từ 2024 trở về trước không thu mua). Phép tính chênh lệch trên hai số nguồn là +¥300 trước phí vận chuyển và điểm thành viên.",
    oldPrice: 45100,
    newPrice: 45100,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/oyama/0-26-1706.html",
    affiliateUrl: "https://yahoo.jp/Sun6Qn",
    isSample: false,
    illustration: "charger",
    jan: "4902370548501",
    image: "images/4902370548501.jpg",
    buybackPrice: 45400,
    buybackShop: "森森買取",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T22:54:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-ringfit-20261218",
    store: "Yahoo!",
    category: "games",
    title: "Ring Fit Adventure Switch — Kaitori X thu ¥6.500",
    note: "Giá mottoku ghi nhận tại 一休さん 2号館 (Yahoo!) ngày 18/12/2026. Kaitori X: ゲストモバイル thu ¥6.500 (gửi bưu điện dưới 5 máy trừ ¥500). Chênh lệch trên hai số nguồn −¥1.180 trước phí vận chuyển.",
    oldPrice: 7680,
    newPrice: 7680,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/joshin/4902370543278-54-46585.html",
    affiliateUrl: "https://yahoo.jp/sdSdbf",
    isSample: false,
    illustration: "charger",
    jan: "4902370543278",
    image: "images/4902370543278.jpg",
    buybackPrice: 6500,
    buybackShop: "ゲストモバイル",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-instax-square-100-20261218",
    store: "Yahoo!",
    category: "camera",
    title: "Film instax SQUARE 100枚 (5 gói 20枚) — Kaitori X thu ¥11.700",
    note: "Bộ 5 gói film 20枚 tại トキワカメラ, giá mottoku ghi nhận 18/12/2026. Kaitori X thu ¥2.340 mỗi gói (PANDA買取), 5 gói là ¥11.700. Chênh lệch trên hai số nguồn −¥550 trước phí vận chuyển.",
    oldPrice: 12250,
    newPrice: 12250,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/tokutokutokiwa/7410370003-5.html",
    affiliateUrl: "https://yahoo.jp/VCuZzR",
    isSample: false,
    illustration: "charger",
    jan: "4547410370003",
    image: "images/4547410370003.jpg",
    buybackPrice: 11700,
    buybackShop: "PANDA買取",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-switch2-softset-20261218",
    store: "Yahoo!",
    category: "games",
    title: "Nintendo Switch 2 kèm chọn game — Kaitori X thu ¥57.400",
    note: "Giá mottoku ghi nhận tại モバイル販売 ngày 18/12/2026; tin đăng Joshin lúc tra cứu đang hết hàng. Kaitori X: ジェーシカモバイル thu ¥57.400 (không có phiếu đổi game trừ ¥8.000). Chênh lệch trên hai số nguồn −¥6.526 trước phí vận chuyển.",
    oldPrice: 63926,
    newPrice: 63926,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/joshin/4902370555257-54-73608.html",
    affiliateUrl: "https://yahoo.jp/8SXV57",
    isSample: false,
    illustration: "charger",
    jan: "4902370555257",
    image: "images/4902370555257.jpg",
    buybackPrice: 57400,
    buybackShop: "ジェーシカモバイル",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-ryzen5800x3d-20261218",
    store: "Yahoo!",
    category: "pc",
    title: "AMD Ryzen 7 5800X3D 10th Edition — Kaitori X thu ¥45.000",
    note: "Giá mottoku ghi nhận tại ECJOY! ngày 18/12/2026. Kaitori X: 買取楽園 thu ¥45.000 (chỉ nhận hàng có tem bảo hành chính hãng Nhật). Chênh lệch trên hai số nguồn −¥8.569 trước phí vận chuyển.",
    oldPrice: 53569,
    newPrice: 53569,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/joshin/0730143318471-44-22814.html",
    affiliateUrl: "https://yahoo.jp/8_PDzB",
    isSample: false,
    illustration: "charger",
    jan: "0730143318471",
    image: "images/0730143318471.jpg",
    buybackPrice: 45000,
    buybackShop: "買取楽園",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-lumix-tz99k-20261218",
    store: "Yahoo!",
    category: "camera",
    title: "Panasonic LUMIX DC-TZ99-K đen — Kaitori X thu ¥63.500",
    note: "Giá mottoku ghi nhận tại ノア商社Yahoo!店 ngày 18/12/2026. Kaitori X: 森森買取 thu ¥63.500 (giấy bảo hành có dấu cửa hàng thì không thu). Chênh lệch trên hai số nguồn −¥8.780 trước phí vận chuyển.",
    oldPrice: 72280,
    newPrice: 72280,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/murauchi/4549980888247.html",
    affiliateUrl: "https://yahoo.jp/tDZ5JT",
    isSample: false,
    illustration: "charger",
    jan: "4549980888247",
    image: "images/4549980888247.jpg",
    buybackPrice: 63500,
    buybackShop: "森森買取",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-ixy650m-20261218",
    store: "Qoo10",
    category: "camera",
    title: "Canon IXY 650 m bạc — Kaitori X thu ¥43.500",
    note: "Giá mottoku ghi nhận trên Qoo10 ngày 18/12/2026. Kaitori X: 森森買取 thu ¥43.500 (giấy bảo hành ghi tên thì không thu). Chênh lệch trên hai số nguồn −¥2.440 trước phí vận chuyển và điểm thành viên.",
    oldPrice: 45940,
    newPrice: 45940,
    discountPercent: 0,
    deadline: "",
    url: "https://www.qoo10.jp/g/1179625265",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292250961",
    image: "images/4549292250961.jpg",
    buybackPrice: 43500,
    buybackShop: "森森買取",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-switch2-duskbloods-20261218",
    store: "Yahoo!",
    category: "games",
    title: "Nintendo Switch 2 The Duskbloods Limited Edition — đặt trước",
    note: "Giá tại SPW Yahoo!店 ngày 18/12/2026, hàng đặt trước dự kiến giao tháng 3/2027. Kaitori X chưa có shop báo giá thu mua cho mã này.",
    oldPrice: 71500,
    newPrice: 71500,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/speedwagon/10015352.html",
    affiliateUrl: "https://yahoo.jp/N_uByJ",
    isSample: false,
    illustration: "charger",
    jan: "4902370554687",
    image: "images/4902370554687.jpg",
    buybackPrice: null,
    buybackShop: "",
    buybackDate: "",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "Yahoo!ショッピング"
  },
  {
    id: "deal-switch2-body-20261218",
    store: "Yahoo!",
    category: "games",
    title: "Nintendo Switch 2 bản Nhật — Kaitori X thu ¥55.300",
    note: "Giá mottoku ghi nhận tại Joshin web ngày 18/12/2026; tin đăng lúc tra cứu đang hết hàng. Kaitori X: ジェーシカモバイル thu ¥55.300. Chênh lệch trên hai số nguồn −¥4.680 trước phí vận chuyển.",
    oldPrice: 59980,
    newPrice: 59980,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/joshin/4902370553024-54-73608.html",
    affiliateUrl: "https://yahoo.jp/QX3XQ6",
    isSample: false,
    illustration: "charger",
    jan: "4902370553024",
    image: "images/4902370553024.jpg",
    buybackPrice: 55300,
    buybackShop: "ジェーシカモバイル",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-lumix-tz99w-20261218",
    store: "Yahoo!",
    category: "camera",
    title: "Panasonic LUMIX DC-TZ99-W trắng — Kaitori X thu ¥62.700",
    note: "Giá mottoku ghi nhận tại らいぶshop ngày 25/06/2026. Kaitori X: 買取SHOYO thu ¥62.700 (chỉ nhận máy không dấu). Chênh lệch trên hai số nguồn −¥8.555 trước phí vận chuyển.",
    oldPrice: 71255,
    newPrice: 71255,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/ebest/4549980888254.html",
    affiliateUrl: "https://yahoo.jp/vkGkrt",
    isSample: false,
    illustration: "charger",
    jan: "4549980888254",
    image: "images/4549980888254.jpg",
    buybackPrice: 62700,
    buybackShop: "買取SHOYO",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "25/06/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-utsurundesu-10-20261218",
    store: "Yahoo!",
    category: "camera",
    title: "Máy ảnh dùng một lần 写ルンです 27枚撮 bộ 10 — Kaitori X thu ¥25.700",
    note: "Giá bộ 10 mottoku ghi nhận tại アールアイジャパンダイレクト ngày 17/12/2026. Kaitori X thu ¥2.570 mỗi chiếc (SY買取センター), 10 chiếc là ¥25.700. Chênh lệch trên hai số nguồn −¥2.800 trước phí vận chuyển.",
    oldPrice: 28500,
    newPrice: 28500,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/photofine/27exfl-10.html",
    affiliateUrl: "https://yahoo.jp/RRRDJ7",
    isSample: false,
    illustration: "charger",
    jan: "4547410550955",
    image: "images/4547410550955.jpg",
    buybackPrice: 25700,
    buybackShop: "SY買取センター",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "17/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-tamron35150z-20261218",
    store: "Yahoo!",
    category: "camera",
    title: "Tamron 35-150mm F/2-2.8 Di III VXD (Nikon Z) — Kaitori X thu ¥153.000",
    note: "Giá mottoku ghi nhận tại Joshin web ngày 18/12/2026 (コジマ cùng mức giá). Kaitori X: PANDA買取 thu ¥153.000 (có dấu trừ ¥6.000). Chênh lệch trên hai số nguồn −¥37.552 trước phí vận chuyển.",
    oldPrice: 190552,
    newPrice: 190552,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/y-kojima/4960371006888.html",
    affiliateUrl: "https://yahoo.jp/ND4aCDd",
    isSample: false,
    illustration: "charger",
    jan: "4960371006888",
    image: "images/4960371006888.jpg",
    buybackPrice: 153000,
    buybackShop: "PANDA買取",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-motog37j-20261218",
    store: "Yahoo!",
    category: "phone",
    title: "Motorola moto g37j SIM-free — Kaitori X thu ¥22.600",
    note: "Giá mottoku ghi nhận tại ECカレント ngày 19/11/2026 kèm 1.400 điểm Ponta. Kaitori X: ゲストモバイル thu ¥22.600 (cần chứng từ mua hàng, mở hộp tính hàng cũ). Chênh lệch sau điểm trên hai số nguồn −¥4.000 trước phí vận chuyển.",
    oldPrice: 28000,
    newPrice: 28000,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/y-kojima/4582239434284.html",
    affiliateUrl: "https://yahoo.jp/SQHiuP",
    isSample: false,
    illustration: "charger",
    jan: "4582239434284",
    image: "images/4582239434284.jpg",
    buybackPrice: 22600,
    buybackShop: "ゲストモバイル",
    buybackDate: "18/12/2026",
    points: 1400,
    priceDate: "19/11/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-tkas47h-20261218",
    store: "Yahoo!",
    category: "appliances",
    title: "Máy lọc nước Panasonic TK-AS47-H — Kaitori X thu ¥49.000",
    note: "Giá mottoku ghi nhận tại ア-チホ-ルセ-ル ngày 18/12/2026. Kaitori X: 森森買取 thu ¥49.000. Chênh lệch trên hai số nguồn −¥5.779 trước phí vận chuyển.",
    oldPrice: 54779,
    newPrice: 54779,
    discountPercent: 0,
    deadline: "",
    url: "https://store.shopping.yahoo.co.jp/joshin/4549980466506-24-398.html",
    affiliateUrl: "https://yahoo.jp/zZpdtb",
    isSample: false,
    illustration: "charger",
    jan: "4549980466506",
    image: "images/4549980466506.jpg",
    buybackPrice: 49000,
    buybackShop: "森森買取",
    buybackDate: "18/12/2026",
    points: 0,
    priceDate: "18/12/2026",
    updatedAt: "2026-12-18T23:10:00+09:00",
    source: "mottoku + Kaitori X"
  },
  {
    id: "deal-ps5-cfi2200b01-20261219",
    store: "3 sàn",
    category: "games",
    title: "PS5 Digital Edition bản Nhật CFI-2200B01 825GB",
    note: "Giá bán thấp nhất ¥55,000 (Rakuten và Amazon), thu mua ¥57,500 — chênh lệch +¥2,500 trước điểm/phí; Yahoo! điểm 9%.",
    oldPrice: 55000,
    newPrice: 55000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4948872417419",
    image: "images/4948872417419.jpg",
    buybackPrice: 57500,
    buybackShop: "SY買取センター",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "Yahoo!ショッピング", price: 62130, url: "", affiliateUrl: "https://yahoo.jp/nHvygaa" },
      { name: "楽天市場", price: 55000, url: "", affiliateUrl: "https://a.r10.to/hko9ki" },
      { name: "Amazon.co.jp", price: 55000, url: "https://www.amazon.co.jp/dp/B0FX2GKFP8", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-kindle-pw-signature-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Kindle Paperwhite Signature Edition 32GB 2024 đen kim loại",
    note: "Bản Signature 32GB không quảng cáo; giá thấp nhất ¥34,489 tại Rakuten, chênh lệch so với thu mua khoảng −¥4,789; Yahoo! điểm 9% (còn 4 chiếc); giá Amazon theo panel 18/12.",
    oldPrice: 34489,
    newPrice: 34489,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0840268929282",
    image: "images/0840268929282.jpg",
    buybackPrice: 29700,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "Amazon.co.jp", price: 34980, url: "https://www.amazon.co.jp/dp/B0CFPHTMDX", affiliateUrl: "" },
      { name: "Yahoo!ショッピング", price: 34691, url: "", affiliateUrl: "https://yahoo.jp/x6Jjuc" },
      { name: "楽天市場", price: 34489, url: "", affiliateUrl: "https://a.r10.to/hYNyil" }
    ]
  },
  {
    id: "deal-instax-mini-jp1-20261219",
    store: "3 sàn",
    category: "camera",
    title: "Film instax mini JP1 hộp 10 tấm",
    note: "Giá Rakuten ¥1,400 là thấp nhất, thu mua ¥1,220/hộp — chênh lệch −¥180; Yahoo! cộng phí vận chuyển ¥660.",
    oldPrice: 1400,
    newPrice: 1400,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410377224",
    image: "images/4547410377224.jpg",
    buybackPrice: 1220,
    buybackShop: "買取エノキング",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 1400, url: "", affiliateUrl: "https://a.r10.to/h97Kei" },
      { name: "Yahoo!ショッピング", price: 1520, url: "", affiliateUrl: "https://yahoo.jp/9A9YU6" },
      { name: "Amazon.co.jp", price: 1980, url: "https://www.amazon.co.jp/dp/B0000A7PEL", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-kindle-pw16-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Kindle Paperwhite 16GB 2024 đen",
    note: "Giá Rakuten ¥27,980 thấp nhất trong 3 sàn, chênh lệch so với thu mua ¥23,700 là −¥4,280.",
    oldPrice: 27980,
    newPrice: 27980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0840268942847",
    image: "images/0840268942847.jpg",
    buybackPrice: 23700,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "Amazon.co.jp", price: 29980, url: "https://www.amazon.co.jp/dp/B0CFPL6CFY", affiliateUrl: "" },
      { name: "楽天市場", price: 27980, url: "", affiliateUrl: "https://a.r10.to/h5py9N" },
      { name: "Yahoo!ショッピング", price: 28261, url: "", affiliateUrl: "https://yahoo.jp/zcF4yW" }
    ]
  },
  {
    id: "deal-starlink-mini-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Starlink Mini WiFi tích hợp",
    note: "Giá thấp nhất ¥31,980 tại Rakuten, chênh lệch so với thu mua khoảng −¥4,980; Yahoo! điểm 9%.",
    oldPrice: 31980,
    newPrice: 31980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0850049670302",
    image: "images/0850049670302.jpg",
    buybackPrice: 27000,
    buybackShop: "買取エノキング",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 31980, url: "", affiliateUrl: "https://a.r10.to/hPohBo" },
      { name: "Yahoo!ショッピング", price: 33000, url: "", affiliateUrl: "https://yahoo.jp/xuXZEk" },
      { name: "Amazon.co.jp", price: 34980, url: "https://www.amazon.co.jp/dp/B0D7LVB8K6", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-switch2-pro-zelda-20261219",
    store: "3 sàn",
    category: "games",
    title: "Tay cầm Switch 2 Pro Controller Zelda 40周年",
    note: "Giá thấp nhất ¥16,341 tại Rakuten, chênh lệch so với thu mua ¥13,200 là −¥3,141; Yahoo! điểm 9%.",
    oldPrice: 16341,
    newPrice: 16341,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4902370554564",
    image: "images/4902370554564.jpg",
    buybackPrice: 13200,
    buybackShop: "買取エノキング",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 16341, url: "", affiliateUrl: "https://a.r10.to/hgOEuR" },
      { name: "Yahoo!ショッピング", price: 16500, url: "", affiliateUrl: "https://yahoo.jp/VismG4" },
      { name: "Amazon.co.jp", price: 17226, url: "https://www.amazon.co.jp/dp/B0HJ85N3JC", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-ps5-pro-20261219",
    store: "3 sàn",
    category: "games",
    title: "PS5 Pro CFI-7100B01 bản 2025",
    note: "Giá chợ hiện quanh ¥285,000–290,000 (Yahoo! còn 1 chiếc), thu mua ¥257,200 (chênh −¥27,800 so với Rakuten); giá Amazon ¥119,980 là giá niêm yết theo panel, hàng Amazon có thể hết.",
    oldPrice: 119980,
    newPrice: 119980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4948872417075",
    image: "images/4948872417075.jpg",
    buybackPrice: 257200,
    buybackShop: "買取ホムラ",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 285000, url: "", affiliateUrl: "https://a.r10.to/hY3q8Y" },
      { name: "Yahoo!ショッピング", price: 290000, url: "", affiliateUrl: "https://yahoo.jp/YijqC9" },
      { name: "Amazon.co.jp", price: 119980, url: "https://www.amazon.co.jp/dp/B0G4RR4DM7", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-sx740-silver-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Canon PowerShot SX740 HS bạc",
    note: "Giá thấp nhất ¥77,589 tại Rakuten, chênh lệch so với thu mua ¥69,100 là −¥8,489; Yahoo! điểm 9%, còn 3 chiếc.",
    oldPrice: 77589,
    newPrice: 77589,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292119060",
    image: "images/4549292119060.jpg",
    buybackPrice: 69100,
    buybackShop: "買取エノキング",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 77589, url: "", affiliateUrl: "https://a.r10.to/hgiCRi" },
      { name: "Yahoo!ショッピング", price: 80000, url: "", affiliateUrl: "https://yahoo.jp/596MWn" }
    ]
  },
  {
    id: "deal-sx740-black-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Canon PowerShot SX740 HS đen",
    note: "Giá thấp nhất ¥79,400 tại Rakuten, chênh lệch so với thu mua ¥74,200 là −¥5,200; Yahoo! còn 4 chiếc.",
    oldPrice: 79400,
    newPrice: 79400,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292119008",
    image: "images/4549292119008.jpg",
    buybackPrice: 74200,
    buybackShop: "買取エノキング",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 79400, url: "", affiliateUrl: "https://a.r10.to/hPCFMp" },
      { name: "Yahoo!ショッピング", price: 81492, url: "", affiliateUrl: "https://yahoo.jp/wTepzj" }
    ]
  },
  {
    id: "deal-switch-lite-coral-20261219",
    store: "3 sàn",
    category: "games",
    title: "Nintendo Switch Lite màu Coral",
    note: "Giá thấp nhất ¥33,190 tại Rakuten, chênh lệch so với thu mua ¥29,550 là −¥3,640.",
    oldPrice: 33190,
    newPrice: 33190,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4902370545302",
    image: "images/4902370545302.jpg",
    buybackPrice: 29550,
    buybackShop: "買取ギルド",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 33190, url: "", affiliateUrl: "https://a.r10.to/hPGc7A" },
      { name: "Yahoo!ショッピング", price: 33308, url: "", affiliateUrl: "https://yahoo.jp/6ehPFQ" },
      { name: "Amazon.co.jp", price: 34980, url: "https://www.amazon.co.jp/dp/B085GGZ5GS", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-iphone18-promax-20261219",
    store: "2 sàn",
    category: "phone",
    title: "iPhone 18 Pro Max 256GB Burgundy SIM-free",
    note: "Giá thấp nhất ¥243,980 tại Rakuten, chênh lệch so với thu mua khoảng −¥9,880; Yahoo! còn 12 chiếc.",
    oldPrice: 243980,
    newPrice: 243980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549995734645",
    image: "images/4549995734645.jpg",
    buybackPrice: 234100,
    buybackShop: "買取コレクターズ",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 243980, url: "", affiliateUrl: "https://a.r10.to/hYB6jG" },
      { name: "Yahoo!ショッピング", price: 253079, url: "", affiliateUrl: "https://yahoo.jp/oADMMaZ" }
    ]
  },
  {
    id: "deal-quest3s-20261219",
    store: "3 sàn",
    category: "games",
    title: "Meta Quest 3S 128GB",
    note: "Giá Amazon ¥47,800 thấp hơn thu mua ¥50,000 — chênh lệch +¥2,200 trước phí; Yahoo! điểm 9%.",
    oldPrice: 47800,
    newPrice: 47800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0815820025238",
    image: "images/0815820025238.jpg",
    buybackPrice: 50000,
    buybackShop: "ケータイゴッド",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "Amazon.co.jp", price: 47800, url: "https://www.amazon.co.jp/dp/B09MJQKS5D", affiliateUrl: "" },
      { name: "楽天市場", price: 54900, url: "", affiliateUrl: "https://a.r10.to/hPg8Tz" },
      { name: "Yahoo!ショッピング", price: 57800, url: "", affiliateUrl: "https://yahoo.jp/RPunEw" }
    ]
  },
  {
    id: "deal-pokemon-hadou-20261219",
    store: "3 sàn",
    category: "games",
    title: "Pokemon Card MEGA ハドウシーカー BOX",
    note: "Rakuten Books đặt trước ¥6,006, thu mua ¥6,200/box — chênh lệch +¥194 trước phí.",
    oldPrice: 6006,
    newPrice: 6006,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4521329462448",
    image: "images/4521329462448.jpg",
    buybackPrice: 6200,
    buybackShop: "買取エノキング",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 6006, url: "", affiliateUrl: "https://a.r10.to/hPmaIK" },
      { name: "Amazon.co.jp", price: 7345, url: "https://www.amazon.co.jp/dp/B0H4PQ6LR5", affiliateUrl: "" },
      { name: "Yahoo!ショッピング", price: 9160, url: "", affiliateUrl: "https://yahoo.jp/TyzziV" }
    ]
  },
  {
    id: "deal-dualsense-gta-black-20261219",
    store: "2 sàn",
    category: "games",
    title: "DualSense GTA VI Limited Edition đen",
    note: "Giá thấp nhất ¥19,795 tại Yahoo! (điểm 9%), chênh lệch so với thu mua ¥17,000 là −¥2,795 trước điểm.",
    oldPrice: 19795,
    newPrice: 19795,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4948872417525",
    image: "images/4948872417525.jpg",
    buybackPrice: 17000,
    buybackShop: "買取ソムリエ",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "Yahoo!ショッピング", price: 19795, url: "", affiliateUrl: "https://yahoo.jp/x87Ju5x" },
      { name: "楽天市場", price: 19969, url: "", affiliateUrl: "https://a.r10.to/hFw1DZ" }
    ]
  },
  {
    id: "deal-g7x3-silver-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Canon PowerShot G7 X Mark III bạc",
    note: "Giá thấp nhất ¥165,999 tại Rakuten, chênh lệch so với thu mua ¥149,200 là −¥16,799; Yahoo! điểm 6.6%, còn 6 chiếc.",
    oldPrice: 165999,
    newPrice: 165999,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292137804",
    image: "images/4549292137804.jpg",
    buybackPrice: 149200,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 165999, url: "", affiliateUrl: "https://a.r10.to/h5gY2u" },
      { name: "Yahoo!ショッピング", price: 167000, url: "", affiliateUrl: "https://yahoo.jp/xcHCBV" }
    ]
  },
  {
    id: "deal-switch-lite-gray-20261219",
    store: "2 sàn",
    category: "games",
    title: "Nintendo Switch Lite màu xám",
    note: "Giá thấp nhất ¥32,990 tại Rakuten, chênh lệch so với thu mua ¥29,550 là −¥3,440; Yahoo! còn 1 chiếc.",
    oldPrice: 32990,
    newPrice: 32990,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4902370542929",
    image: "images/4902370542929.jpg",
    buybackPrice: 29550,
    buybackShop: "買取ギルド",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 32990, url: "", affiliateUrl: "https://a.r10.to/hYcGj3" },
      { name: "Yahoo!ショッピング", price: 33980, url: "", affiliateUrl: "https://yahoo.jp/nHzZ3y" }
    ]
  },
  {
    id: "deal-quest3-512-20261219",
    store: "3 sàn",
    category: "games",
    title: "Meta Quest 3 512GB",
    note: "Giá thấp nhất ¥100,430 tại Rakuten, chênh lệch so với thu mua ¥93,850 là −¥6,580; Yahoo! điểm 9%.",
    oldPrice: 100430,
    newPrice: 100430,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0815820024170",
    image: "images/0815820024170.jpg",
    buybackPrice: 93850,
    buybackShop: "買取ギルド",
    buybackDate: "19/12/2026",
    points: 0,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 100430, url: "", affiliateUrl: "https://a.r10.to/h5GCVA" },
      { name: "Amazon.co.jp", price: 102300, url: "https://www.amazon.co.jp/dp/B0CF1DLZPY", affiliateUrl: "" },
      { name: "Yahoo!ショッピング", price: 107500, url: "", affiliateUrl: "https://yahoo.jp/8ubGNCR" }
    ]
  },
  {
    id: "deal-aquos-sense11-copper-20261219",
    store: "2 sàn",
    category: "phone",
    title: "AQUOS sense11 128GB màu đồng SH-M37A-C",
    note: "Giá Rakuten ¥94,604; Yahoo! ¥103,840 có điểm 22% (≈ 20,862pt, giao từ đầu 01/2027), giá hiệu dụng sau điểm khoảng ¥82,978 — chênh lệch với thu mua ¥78,200 khoảng −¥4,778.",
    oldPrice: 94604,
    newPrice: 94604,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556212335",
    image: "images/4550556212335.jpg",
    buybackPrice: 78200,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 82978,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T07:36:00+09:00",
    source: "Kaitori X",
    stores: [
      { name: "楽天市場", price: 94604, url: "", affiliateUrl: "https://a.r10.to/hgvWwi" },
      { name: "Yahoo!ショッピング", price: 103840, url: "", affiliateUrl: "https://yahoo.jp/vdY6G7" }
    ]
  },
  {
    id: "deal-4580652114158-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "TV REGZA 50Z670R 50 inch 4K",
    note: "Yahoo! điểm 22% (21,692pt), giá hiệu quả ¥86,296 → chênh lệch ¥102,000 − ¥86,296 = +¥15,704; còn hàng, giao trong 20 ngày sau xác nhận.",
    oldPrice: 107988,
    newPrice: 107988,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580652114158",
    image: "images/4580652114158.jpg",
    buybackPrice: 102000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 86296,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 107988, url: "", affiliateUrl: "https://yahoo.jp/P7-vtt" },
      { name: "楽天市場", price: 153589, url: "", affiliateUrl: "https://a.r10.to/h5V9Xe" }
    ]
  },
  {
    id: "deal-4988617529939-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy chiếu EPSON EB-FH54",
    note: "Yahoo! điểm 19.4% (27,721pt), giá hiệu quả ¥128,079 → chênh lệch ¥130,000 − ¥128,079 = +¥1,921; còn 85 chiếc.",
    oldPrice: 154797,
    newPrice: 154797,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988617529939",
    image: "images/4988617529939.jpg",
    buybackPrice: 130000,
    buybackShop: "ドラゴンモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 128079,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 155800, url: "", affiliateUrl: "https://yahoo.jp/64epc3" },
      { name: "楽天市場", price: 154797, url: "", affiliateUrl: "https://a.r10.to/h5aUy4" }
    ]
  },
  {
    id: "deal-4549292229332-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in Canon Satera LBP811C",
    note: "Yahoo! điểm 22% (12,110pt), giá hiệu quả ¥48,170 → chênh lệch ¥57,000 − ¥48,170 = +¥8,830 (theo giá Yahoo sau điểm); hàng đặt trước.",
    oldPrice: 57382,
    newPrice: 57382,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292229332",
    image: "images/4549292229332.jpg",
    buybackPrice: 57000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 48170,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 60280, url: "", affiliateUrl: "https://yahoo.jp/5Sm_8o" },
      { name: "楽天市場", price: 57382, url: "", affiliateUrl: "https://a.r10.to/hYPM6M" }
    ]
  },
  {
    id: "deal-4580652114141-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "TV REGZA 43Z670R 43 inch 4K",
    note: "Yahoo! điểm 22% (21,270pt), giá hiệu quả ¥84,609 → chênh lệch ¥90,000 − ¥84,609 = +¥5,391; đặt trước, giao trong 21 ngày.",
    oldPrice: 105879,
    newPrice: 105879,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580652114141",
    image: "images/4580652114141.jpg",
    buybackPrice: 90000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 84609,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 105879, url: "", affiliateUrl: "https://yahoo.jp/9gCGmN" },
      { name: "楽天市場", price: 110878, url: "", affiliateUrl: "https://a.r10.to/h8811w" }
    ]
  },
  {
    id: "deal-4975514066902-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi ô tô KENWOOD MDV-M812L",
    note: "Yahoo! điểm 16.2% (18,292pt), giá hiệu quả ¥104,708 → chênh lệch ¥107,800 − ¥104,708 = +¥3,092; còn 89 chiếc.",
    oldPrice: 123000,
    newPrice: 123000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4975514066902",
    image: "images/4975514066902.jpg",
    buybackPrice: 107800,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 104708,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 123000, url: "", affiliateUrl: "https://yahoo.jp/TKZNiz" },
      { name: "楽天市場", price: 126205, url: "", affiliateUrl: "https://a.r10.to/hgmXQm" }
    ]
  },
  {
    id: "deal-4988028542268-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi Pioneer AVIC-RL723",
    note: "Yahoo! điểm 20.6% (25,778pt), giá hiệu quả ¥111,022 → chênh lệch ¥110,500 − ¥111,022 = −¥522; còn 92 chiếc.",
    oldPrice: 134500,
    newPrice: 134500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028542268",
    image: "images/4988028542268.jpg",
    buybackPrice: 110500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 111022,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 136800, url: "", affiliateUrl: "https://yahoo.jp/6ok8hfC" },
      { name: "楽天市場", price: 134500, url: "", affiliateUrl: "https://a.r10.to/hg7rxT" }
    ]
  },
  {
    id: "deal-4988028532610-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi Pioneer AVIC-RQ722-DC",
    note: "Yahoo! điểm 14.9% (20,085pt), giá hiệu quả ¥125,715 → chênh lệch ¥127,400 − ¥125,715 = +¥1,685; còn 98 chiếc.",
    oldPrice: 145800,
    newPrice: 145800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028532610",
    image: "images/4988028532610.jpg",
    buybackPrice: 127400,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 125715,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 145800, url: "", affiliateUrl: "https://yahoo.jp/Wm5UWX" },
      { name: "楽天市場", price: 153800, url: "", affiliateUrl: "https://a.r10.to/T3iwxD" }
    ]
  },
  {
    id: "deal-4521329462424-20261219",
    store: "2 sàn",
    category: "games",
    title: "Pokemon Card MEGA 30th CELEBRATION BOX (nguyên seal)",
    note: "Yahoo! điểm 9% (1,915pt), giá hiệu quả ¥21,265 → chênh lệch ¥18,000 − ¥21,265 = −¥3,265; còn 3 hộp.",
    oldPrice: 23170,
    newPrice: 23170,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4521329462424",
    image: "images/4521329462424.jpg",
    buybackPrice: 18000,
    buybackShop: "ポケチョップ立川",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 21265,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 23180, url: "", affiliateUrl: "https://yahoo.jp/wk7zKy" },
      { name: "楽天市場", price: 23170, url: "", affiliateUrl: "https://a.r10.to/hgShIa" }
    ]
  },
  {
    id: "deal-4988028542237-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi Pioneer AVIC-RF723",
    note: "Yahoo! điểm 20% (26,631pt), giá hiệu quả ¥118,369 → chênh lệch ¥117,000 − ¥118,369 = −¥1,369; còn 94 chiếc.",
    oldPrice: 139000,
    newPrice: 139000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028542237",
    image: "images/4988028542237.jpg",
    buybackPrice: 117000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 118369,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 145000, url: "", affiliateUrl: "https://yahoo.jp/UU7G8o" },
      { name: "楽天市場", price: 139000, url: "", affiliateUrl: "https://a.r10.to/hg7rf9" }
    ]
  },
  {
    id: "deal-4545350057640-20261219",
    store: "2 sàn",
    category: "camera",
    title: "OM SYSTEM PEN double zoom kit bạc",
    note: "Yahoo! điểm 19.2% (28,130pt), giá hiệu quả ¥131,724 → chênh lệch ¥126,500 − ¥131,724 = −¥5,224; đặt trước, giao cuối 01/2027.",
    oldPrice: 159854,
    newPrice: 159854,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4545350057640",
    image: "images/4545350057640.jpg",
    buybackPrice: 126500,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 131724,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 159854, url: "", affiliateUrl: "https://yahoo.jp/pVdGNR" },
      { name: "楽天市場", price: 160000, url: "", affiliateUrl: "https://a.r10.to/hgUxUH" }
    ]
  },
  {
    id: "deal-4550556170246-20261219",
    store: "2 sàn",
    category: "phone",
    title: "AQUOS R10 256GB beige SH-M31A-C",
    note: "Yahoo! điểm 22% (20,024pt), giá hiệu quả ¥79,656 → chênh lệch ¥78,200 − ¥79,656 = −¥1,456; còn 74 chiếc.",
    oldPrice: 99679,
    newPrice: 99679,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556170246",
    image: "images/4550556170246.jpg",
    buybackPrice: 78200,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 79656,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 99680, url: "", affiliateUrl: "https://yahoo.jp/yNDXX9" },
      { name: "楽天市場", price: 99679, url: "", affiliateUrl: "https://a.r10.to/h5tW6Z" }
    ]
  },
  {
    id: "deal-4550556170253-20261219",
    store: "2 sàn",
    category: "phone",
    title: "AQUOS R10 256GB trắng SH-M31A-W",
    note: "Yahoo! điểm 22% (20,024pt), giá hiệu quả ¥79,656 → chênh lệch ¥78,200 − ¥79,656 = −¥1,456; còn 72 chiếc.",
    oldPrice: 99679,
    newPrice: 99679,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556170253",
    image: "images/4550556170253.jpg",
    buybackPrice: 78200,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 79656,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 99680, url: "", affiliateUrl: "https://yahoo.jp/rdTt-ze" },
      { name: "楽天市場", price: 99679, url: "", affiliateUrl: "https://a.r10.to/h9fnct" }
    ]
  },
  {
    id: "deal-4550556170260-20261219",
    store: "2 sàn",
    category: "phone",
    title: "AQUOS R10 256GB đen SH-M31A-B",
    note: "Yahoo! điểm 22% (20,024pt), giá hiệu quả ¥79,656 → chênh lệch ¥78,200 − ¥79,656 = −¥1,456; còn 38 chiếc.",
    oldPrice: 99680,
    newPrice: 99680,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556170260",
    image: "images/4550556170260.jpg",
    buybackPrice: 78200,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 79656,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 99680, url: "", affiliateUrl: "https://yahoo.jp/xxj6Q7y" },
      { name: "楽天市場", price: 99680, url: "", affiliateUrl: "https://a.r10.to/h554cL" }
    ]
  },
  {
    id: "deal-4550556174824-20261219",
    store: "2 sàn",
    category: "phone",
    title: "AQUOS R10 512GB beige SH-M31B-C",
    note: "Yahoo! điểm 22% (21,054pt), giá hiệu quả ¥83,746 → chênh lệch ¥81,700 − ¥83,746 = −¥2,046; còn 83 chiếc.",
    oldPrice: 104800,
    newPrice: 104800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556174824",
    image: "images/4550556174824.jpg",
    buybackPrice: 81700,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 83746,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 104800, url: "", affiliateUrl: "https://yahoo.jp/vnsEUS" },
      { name: "楽天市場", price: 104800, url: "", affiliateUrl: "https://a.r10.to/hPO1Fm" }
    ]
  },
  {
    id: "deal-4550556174848-20261219",
    store: "2 sàn",
    category: "phone",
    title: "AQUOS R10 512GB đen SH-M31B-B",
    note: "Yahoo! điểm 22% (21,054pt), giá hiệu quả ¥83,746 → chênh lệch ¥81,700 − ¥83,746 = −¥2,046; còn 64 chiếc.",
    oldPrice: 104800,
    newPrice: 104800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556174848",
    image: "images/4550556174848.jpg",
    buybackPrice: 81700,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 83746,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 104800, url: "", affiliateUrl: "https://yahoo.jp/vDKA6m" },
      { name: "楽天市場", price: 104800, url: "", affiliateUrl: "https://a.r10.to/hPyTHQ" }
    ]
  },
  {
    id: "deal-4550556174831-20261219",
    store: "2 sàn",
    category: "phone",
    title: "AQUOS R10 512GB trắng SH-M31B-W",
    note: "Yahoo! điểm 22% (21,054pt), giá hiệu quả ¥83,746 → chênh lệch ¥81,700 − ¥83,746 = −¥2,046; còn 69 chiếc.",
    oldPrice: 104800,
    newPrice: 104800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556174831",
    image: "images/4550556174831.jpg",
    buybackPrice: 81700,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 83746,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 104800, url: "", affiliateUrl: "https://yahoo.jp/QiJm6h" },
      { name: "楽天市場", price: 104800, url: "", affiliateUrl: "https://a.r10.to/h5gRnP" }
    ]
  },
  {
    id: "deal-4986773267252-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Bàn phím Galaxy Tab S11 Ultra Pro Keyboard",
    note: "Yahoo! điểm 22% (13,126pt), giá hiệu quả ¥52,214 → chênh lệch ¥57,000 − ¥52,214 = +¥4,786; còn 9 chiếc.",
    oldPrice: 65340,
    newPrice: 65340,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4986773267252",
    image: "images/4986773267252.jpg",
    buybackPrice: 57000,
    buybackShop: "カウモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 52214,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 65340, url: "", affiliateUrl: "https://yahoo.jp/r3Bjqn" },
      { name: "楽天市場", price: 65340, url: "", affiliateUrl: "https://a.r10.to/hPOjmI" }
    ]
  },
  {
    id: "deal-4582239434659-20261219",
    store: "2 sàn",
    category: "phone",
    title: "motorola edge 70 fusion đen",
    note: "Yahoo! điểm 13% (8,549pt), giá hiệu quả ¥63,251 → chênh lệch ¥59,000 − ¥63,251 = −¥4,251; còn 9 chiếc.",
    oldPrice: 71800,
    newPrice: 71800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4582239434659",
    image: "images/4582239434659.jpg",
    buybackPrice: 59000,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 63251,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 71800, url: "", affiliateUrl: "https://yahoo.jp/z-M3hV" },
      { name: "楽天市場", price: 71800, url: "", affiliateUrl: "https://a.r10.to/hYCRLs" }
    ]
  },
  {
    id: "deal-4582239434666-20261219",
    store: "2 sàn",
    category: "phone",
    title: "motorola edge 70 fusion trắng",
    note: "Yahoo! điểm 13% (8,549pt), giá hiệu quả ¥63,251 → chênh lệch ¥59,000 − ¥63,251 = −¥4,251; còn 4 chiếc.",
    oldPrice: 71800,
    newPrice: 71800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4582239434666",
    image: "images/4582239434666.jpg",
    buybackPrice: 59000,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 63251,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 71800, url: "", affiliateUrl: "https://yahoo.jp/XxKKHU" },
      { name: "楽天市場", price: 71800, url: "", affiliateUrl: "https://a.r10.to/hFBa3v" }
    ]
  },
  {
    id: "deal-4582239434673-20261219",
    store: "2 sàn",
    category: "phone",
    title: "motorola edge 70 fusion xanh",
    note: "Yahoo! điểm 13% (8,549pt), giá hiệu quả ¥63,251 → chênh lệch ¥59,000 − ¥63,251 = −¥4,251; còn 8 chiếc.",
    oldPrice: 71800,
    newPrice: 71800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4582239434673",
    image: "images/4582239434673.jpg",
    buybackPrice: 59000,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 63251,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 71800, url: "", affiliateUrl: "https://yahoo.jp/7iNeL8" },
      { name: "楽天市場", price: 71800, url: "", affiliateUrl: "https://a.r10.to/hFUPUC" }
    ]
  },
  {
    id: "deal-0753759344665-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Garmin Instinct 3 AMOLED 45mm đen",
    note: "Yahoo! ¥64,800 − 13,018pt (22%) − coupon ¥1,500 = giá hiệu quả ¥50,282 → chênh lệch ¥56,200 − ¥50,282 = +¥5,918; còn 97 chiếc.",
    oldPrice: 61606,
    newPrice: 61606,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759344665",
    image: "images/0753759344665.jpg",
    buybackPrice: 56200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 50282,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 64800, url: "", affiliateUrl: "https://yahoo.jp/vH6gPy" },
      { name: "楽天市場", price: 61606, url: "", affiliateUrl: "https://a.r10.to/hPsblC" }
    ]
  },
  {
    id: "deal-4548736092204-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Sony α6400 kit zoom ILCE-6400M-B",
    note: "Yahoo! ¥151,800 − 27,318pt (19.6%) − coupon ¥3,000 = giá hiệu quả ¥121,482 → chênh lệch ¥123,100 − ¥121,482 = +¥1,618; còn 21 chiếc.",
    oldPrice: 140000,
    newPrice: 140000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736092204",
    image: "images/4548736092204.jpg",
    buybackPrice: 123100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 121482,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 151800, url: "", affiliateUrl: "https://yahoo.jp/7jbAr4" },
      { name: "楽天市場", price: 140000, url: "", affiliateUrl: "https://a.r10.to/hgC3Gs" }
    ]
  },
  {
    id: "deal-4988617529915-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy chiếu EPSON EB-W55",
    note: "Yahoo! ¥85,498 − 17,175pt (22%) − coupon ¥5,000 = giá hiệu quả ¥63,323 → chênh lệch ¥69,000 − ¥63,323 = +¥5,677; còn 90 chiếc.",
    oldPrice: 85498,
    newPrice: 85498,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988617529915",
    image: "images/4988617529915.jpg",
    buybackPrice: 69000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 63323,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 85498, url: "", affiliateUrl: "https://yahoo.jp/W_KnbY" },
      { name: "楽天市場", price: 89450, url: "", affiliateUrl: "https://a.r10.to/hY3AXw" }
    ]
  },
  {
    id: "deal-4550556109697-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "TV AQUOS 4T-C50GP2 50V (bao bì hạng B)",
    note: "Yahoo! ¥124,981 − 9,384pt (8.1%) − coupon ¥1,500 = giá hiệu quả ¥114,097 → chênh lệch ¥118,000 − ¥114,097 = +¥3,903; còn 1 chiếc, hàng 梱包B級品 (chỉ bao bì hạng B).",
    oldPrice: 124981,
    newPrice: 124981,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556109697",
    image: "images/4550556109697.jpg",
    buybackPrice: 118000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 114097,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 124981, url: "", affiliateUrl: "https://yahoo.jp/v9gr4x" },
      { name: "楽天市場", price: 159060, url: "", affiliateUrl: "https://a.r10.to/hYNqR8" }
    ]
  },
  {
    id: "deal-4548736179844-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Sony Walkman ZX900 64GB",
    note: "Yahoo! ¥214,500 − 33,644pt (17%) − coupon ¥1,500 = giá hiệu quả ¥179,356 → chênh lệch ¥174,000 − ¥179,356 = −¥5,356; còn 100 chiếc.",
    oldPrice: 174969,
    newPrice: 174969,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736179844",
    image: "images/4548736179844.jpg",
    buybackPrice: 174000,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 179356,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 214500, url: "", affiliateUrl: "https://yahoo.jp/tNq99e" },
      { name: "楽天市場", price: 174969, url: "", affiliateUrl: "https://a.r10.to/hkopCP" }
    ]
  },
  {
    id: "deal-4571637983869-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "TV Hisense RGB75U9S 75V",
    note: "Yahoo! ¥327,800 − 45,078pt (14.9%) − coupon ¥5,000 = giá hiệu quả ¥277,722 → chênh lệch ¥281,000 − ¥277,722 = +¥3,278; giao 4–7 ngày.",
    oldPrice: 327800,
    newPrice: 327800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4571637983869",
    image: "images/4571637983869.jpg",
    buybackPrice: 281000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 277722,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 327800, url: "", affiliateUrl: "https://yahoo.jp/smprYZ" },
      { name: "楽天市場", price: 328988, url: "", affiliateUrl: "https://a.r10.to/hgLAHc" }
    ]
  },
  {
    id: "deal-4975514067275-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi KENWOOD MDV-MX12F",
    note: "Yahoo! ¥179,800 − 21,970pt (13.2%) − coupon ¥5,000 = giá hiệu quả ¥152,830 → chênh lệch ¥153,100 − ¥152,830 = +¥270; còn 93 chiếc.",
    oldPrice: 174969,
    newPrice: 174969,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4975514067275",
    image: "images/4975514067275.jpg",
    buybackPrice: 153100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 152830,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 179800, url: "", affiliateUrl: "https://yahoo.jp/o4EJqj" },
      { name: "楽天市場", price: 174969, url: "", affiliateUrl: "https://a.r10.to/hRAkOP" }
    ]
  },
  {
    id: "deal-4951035074244-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Soundbar Denon Home Sound Bar 550",
    note: "Yahoo! ¥49,500 − 9,944pt (22%) − coupon ¥1,500 = giá hiệu quả ¥38,056 → chênh lệch ¥45,200 − ¥38,056 = +¥7,144; còn hàng.",
    oldPrice: 44959,
    newPrice: 44959,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4951035074244",
    image: "images/4951035074244.jpg",
    buybackPrice: 45200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 38056,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49500, url: "", affiliateUrl: "https://yahoo.jp/VMSdZZ" },
      { name: "楽天市場", price: 44959, url: "", affiliateUrl: "https://a.r10.to/hYSlkL" }
    ]
  },
  {
    id: "deal-4548736141438-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony FE 24-50mm F2.8 G",
    note: "Yahoo! ¥163,849 − 28,533pt (18.9%) − coupon ¥3,000 = giá hiệu quả ¥132,316 → chênh lệch ¥132,600 − ¥132,316 = +¥284; đặt trước, giao trong 28 ngày.",
    oldPrice: 162439,
    newPrice: 162439,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736141438",
    image: "images/4548736141438.jpg",
    buybackPrice: 132600,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 132316,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 163849, url: "", affiliateUrl: "https://yahoo.jp/Soxzv7" },
      { name: "楽天市場", price: 162439, url: "", affiliateUrl: "https://a.r10.to/hgG3KB" }
    ]
  },
  {
    id: "deal-4954628473790-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ Seiko PROSPEX HBJ001P",
    note: "Yahoo! ¥88,880 − 17,856pt (22%) − coupon ¥1,500 = giá hiệu quả ¥69,524 → chênh lệch ¥82,800 − ¥69,524 = +¥13,276; còn 10 chiếc.",
    oldPrice: 88880,
    newPrice: 88880,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4954628473790",
    image: "images/4954628473790.jpg",
    buybackPrice: 82800,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 69524,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 88880, url: "", affiliateUrl: "https://yahoo.jp/XQTUJ9" },
      { name: "楽天市場", price: 88880, url: "", affiliateUrl: "https://a.r10.to/h8FbZO" }
    ]
  },
  {
    id: "deal-4548736106284-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Sony Cyber-shot RX100M7",
    note: "Yahoo! ¥188,100 − 30,980pt (17.9%) − coupon ¥5,000 = giá hiệu quả ¥152,120 → chênh lệch ¥152,100 − ¥152,120 = −¥20; đặt trước, giao 3–4 tuần.",
    oldPrice: 170000,
    newPrice: 170000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736106284",
    image: "images/4548736106284.jpg",
    buybackPrice: 152100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 152120,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 188100, url: "", affiliateUrl: "https://yahoo.jp/U2_if8" },
      { name: "楽天市場", price: 170000, url: "", affiliateUrl: "https://a.r10.to/h5tWZq" }
    ]
  },
  {
    id: "deal-4548736099814-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony E 70-350mm G SEL70350G",
    note: "Yahoo! ¥98,500 − 8,147pt (9%) − coupon ¥1,500 = giá hiệu quả ¥88,853 → chênh lệch ¥89,600 − ¥88,853 = +¥747; còn 32 chiếc.",
    oldPrice: 98500,
    newPrice: 98500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736099814",
    image: "images/4548736099814.jpg",
    buybackPrice: 89600,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 88853,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 98500, url: "", affiliateUrl: "https://yahoo.jp/xRVzUA" },
      { name: "楽天市場", price: 106300, url: "", affiliateUrl: "https://a.r10.to/hYOlkB" }
    ]
  },
  {
    id: "deal-4550556109703-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "TV AQUOS 4T-C43GP2 43V (bao bì hạng B)",
    note: "Yahoo! ¥109,980 − 9,095pt (9%) − coupon ¥1,500 = giá hiệu quả ¥99,385 → chênh lệch ¥103,000 − ¥99,385 = +¥3,615; còn 10 chiếc, hàng 梱包B級品, bảo hành hãng 1 năm.",
    oldPrice: 109980,
    newPrice: 109980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556109703",
    image: "images/4550556109703.jpg",
    buybackPrice: 103000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 99385,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 109980, url: "", affiliateUrl: "https://yahoo.jp/zrqS-cf" },
      { name: "楽天市場", price: 146968, url: "", affiliateUrl: "https://a.r10.to/hYNqN3" }
    ]
  },
  {
    id: "deal-4988028542299-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi Pioneer AVIC-RQ723",
    note: "Yahoo! ¥153,000 − 20,484pt (14.5%) − coupon ¥5,000 = giá hiệu quả ¥127,516 → chênh lệch ¥128,000 − ¥127,516 = +¥484; hàng đặt trước.",
    oldPrice: 153000,
    newPrice: 153000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028542299",
    image: "images/4988028542299.jpg",
    buybackPrice: 128000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 127516,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 153000, url: "", affiliateUrl: "https://yahoo.jp/zKj97e" },
      { name: "楽天市場", price: 154799, url: "", affiliateUrl: "https://a.r10.to/h5tWj7" }
    ]
  },
  {
    id: "deal-0747192135881-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa trầm Denon Home Subwoofer",
    note: "Yahoo! ¥37,148 − 6,446pt (19%) − coupon ¥1,500 = giá hiệu quả ¥29,202 → chênh lệch ¥35,100 − ¥29,202 = +¥5,898; còn 1 chiếc.",
    oldPrice: 37148,
    newPrice: 37148,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "0747192135881",
    image: "images/0747192135881.jpg",
    buybackPrice: 35100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 29202,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 37148, url: "", affiliateUrl: "https://yahoo.jp/RJcq3G" },
      { name: "楽天市場", price: 39600, url: "", affiliateUrl: "https://a.r10.to/h5pqbA" }
    ]
  },
  {
    id: "deal-4548736158757-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Soundbar Sony BRAVIA Theatre Bar 9 HT-A9000",
    note: "Yahoo! ¥135,000 − 25,531pt (20.7%) − coupon ¥7,000 = giá hiệu quả ¥102,469 → chênh lệch ¥110,000 − ¥102,469 = +¥7,531; đặt trước, giao trong 28 ngày.",
    oldPrice: 126479,
    newPrice: 126479,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736158757",
    image: "images/4548736158757.jpg",
    buybackPrice: 110000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 102469,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 135000, url: "", affiliateUrl: "https://yahoo.jp/6pTJcS" },
      { name: "楽天市場", price: 126479, url: "", affiliateUrl: "https://a.r10.to/hgCTSf" }
    ]
  },
  {
    id: "deal-4549980725795-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "TV Panasonic TH-50MR770 50V",
    note: "Yahoo! ¥181,800 − 30,345pt (18.2%) − coupon ¥5,000 = giá hiệu quả ¥146,455 → chênh lệch ¥150,000 − ¥146,455 = +¥3,545; giao 4–7 ngày.",
    oldPrice: 180000,
    newPrice: 180000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980725795",
    image: "images/4549980725795.jpg",
    buybackPrice: 150000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 146455,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 181800, url: "", affiliateUrl: "https://yahoo.jp/xqfQTC" },
      { name: "楽天市場", price: 180000, url: "", affiliateUrl: "https://a.r10.to/h91wV6" }
    ]
  },
  {
    id: "deal-4548736169791-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony FE 100mm F2.8 Macro GM",
    note: "Yahoo! ¥181,197 − 30,282pt (18.2%) − coupon ¥3,000 = giá hiệu quả ¥147,915 → chênh lệch ¥146,800 − ¥147,915 = −¥1,115; còn 25 chiếc.",
    oldPrice: 173700,
    newPrice: 173700,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736169791",
    image: "images/4548736169791.jpg",
    buybackPrice: 146800,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 147915,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 181197, url: "", affiliateUrl: "https://yahoo.jp/VHZsFJ" },
      { name: "楽天市場", price: 173700, url: "", affiliateUrl: "https://a.r10.to/hgh0St" }
    ]
  },
  {
    id: "deal-0199291439955-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Router ASUS RT-BE18000 WiFi 7",
    note: "Yahoo! ¥53,980 − 10,842pt (22%) − coupon ¥1,500 = giá hiệu quả ¥41,638 → chênh lệch ¥46,000 − ¥41,638 = +¥4,362; hàng đặt trước.",
    oldPrice: 53980,
    newPrice: 53980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0199291439955",
    image: "images/0199291439955.jpg",
    buybackPrice: 46000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 41638,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 53980, url: "", affiliateUrl: "https://yahoo.jp/TenpiW" },
      { name: "楽天市場", price: 64063, url: "", affiliateUrl: "https://a.r10.to/h5XazD" }
    ]
  },
  {
    id: "deal-4960371006789-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 35-150mm Sony E A058S",
    note: "Yahoo! ¥162,500 − 10,101pt (6.7%) − coupon ¥1,500 = giá hiệu quả ¥150,899 → chênh lệch ¥150,100 − ¥150,899 = −¥799; còn 7 chiếc.",
    oldPrice: 162500,
    newPrice: 162500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006789",
    image: "images/4960371006789.jpg",
    buybackPrice: 150100,
    buybackShop: "SY買取センター",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 150899,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 162500, url: "", affiliateUrl: "https://yahoo.jp/X9ADJR" },
      { name: "楽天市場", price: 176680, url: "", affiliateUrl: "https://a.r10.to/h4iwji" }
    ]
  },
  {
    id: "deal-4548736146723-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Sony α6700 kit zoom ILCE-6700M",
    note: "Yahoo! ¥246,500 − 36,873pt (16.3%) − coupon ¥5,000 = giá hiệu quả ¥204,627 → chênh lệch ¥202,400 − ¥204,627 = −¥2,227; đặt trước, giao 1–2 tháng.",
    oldPrice: 232999,
    newPrice: 232999,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736146723",
    image: "images/4548736146723.jpg",
    buybackPrice: 202400,
    buybackShop: "SY買取センター",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 204627,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 246500, url: "", affiliateUrl: "https://yahoo.jp/5KF7jZ" },
      { name: "楽天市場", price: 232999, url: "", affiliateUrl: "https://a.r10.to/hRA9kU" }
    ]
  },
  {
    id: "deal-0085126206659-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 16-28mm F2.8 Sony E",
    note: "Yahoo! ¥114,894 − 22,771pt (21.7%) − coupon ¥1,500 = giá hiệu quả ¥90,623 → chênh lệch ¥89,600 − ¥90,623 = −¥1,023; hàng đặt trước.",
    oldPrice: 112170,
    newPrice: 112170,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126206659",
    image: "images/0085126206659.jpg",
    buybackPrice: 89600,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 90623,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 114894, url: "", affiliateUrl: "https://yahoo.jp/UfwAmg" },
      { name: "楽天市場", price: 112170, url: "", affiliateUrl: "https://a.r10.to/hPcizn" }
    ]
  },
  {
    id: "deal-4550719183809-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy làm đẹp Panasonic VITALIFT RF LUXE",
    note: "Yahoo! ¥103,714 − 20,835pt (22%) − coupon ¥1,500 = giá hiệu quả ¥81,379 → chênh lệch ¥83,100 − ¥81,379 = +¥1,721; còn 253 chiếc.",
    oldPrice: 94288,
    newPrice: 94288,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4550719183809",
    image: "images/4550719183809.jpg",
    buybackPrice: 83100,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 81379,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 103714, url: "", affiliateUrl: "https://yahoo.jp/o8uY7P" },
      { name: "楽天市場", price: 94288, url: "", affiliateUrl: "https://a.r10.to/h5xnEs" }
    ]
  },
  {
    id: "deal-4573535366287-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí Daikin MCK705AKS-T",
    note: "Yahoo! ¥58,080 − 11,668pt (22%) − coupon ¥1,500 = giá hiệu quả ¥44,912 → chênh lệch ¥50,000 − ¥44,912 = +¥5,088; còn 15 chiếc.",
    oldPrice: 58080,
    newPrice: 58080,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4573535366287",
    image: "images/4573535366287.jpg",
    buybackPrice: 50000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 44912,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 58080, url: "", affiliateUrl: "https://yahoo.jp/vHrCck" },
      { name: "楽天市場", price: 58080, url: "", affiliateUrl: "https://a.r10.to/hR1jSm" }
    ]
  },
  {
    id: "deal-4988028542336-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi Pioneer AVIC-RW523",
    note: "Yahoo! ¥99,800 − 15,513pt (17%) − coupon ¥1,500 = giá hiệu quả ¥82,787 → chênh lệch ¥84,500 − ¥82,787 = +¥1,713; còn 99 chiếc.",
    oldPrice: 99800,
    newPrice: 99800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028542336",
    image: "images/4988028542336.jpg",
    buybackPrice: 84500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 82787,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 99800, url: "", affiliateUrl: "https://yahoo.jp/Q8Vsef" },
      { name: "楽天市場", price: 103600, url: "", affiliateUrl: "https://a.r10.to/h5pA1N" }
    ]
  },
  {
    id: "deal-4548736176607-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony FE 100-400mm F5.6-8 OSS",
    note: "Yahoo! ¥127,000 − 24,433pt (21%) − coupon ¥1,500 = giá hiệu quả ¥101,067 → chênh lệch ¥102,500 − ¥101,067 = +¥1,433; giao từ giữa 01/2027 nếu đặt trước.",
    oldPrice: 118069,
    newPrice: 118069,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736176607",
    image: "images/4548736176607.jpg",
    buybackPrice: 102500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 101067,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 127000, url: "", affiliateUrl: "https://yahoo.jp/Rxu5W9" },
      { name: "楽天市場", price: 118069, url: "", affiliateUrl: "https://a.r10.to/hg1Je2" }
    ]
  },
  {
    id: "deal-4975514066858-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Màn hình ô tô KENWOOD DMX7509XS",
    note: "Yahoo! ¥76,980 − 15,463pt (22%) − coupon ¥3,000 = giá hiệu quả ¥58,517 → chênh lệch ¥61,700 − ¥58,517 = +¥3,183; hàng đặt trước.",
    oldPrice: 70094,
    newPrice: 70094,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4975514066858",
    image: "images/4975514066858.jpg",
    buybackPrice: 61700,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 58517,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 76980, url: "", affiliateUrl: "https://yahoo.jp/NQhuRb" },
      { name: "楽天市場", price: 70094, url: "", affiliateUrl: "https://a.r10.to/hPrToq" }
    ]
  },
  {
    id: "deal-4550556208307-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng Sharp RE-WF187 18L",
    note: "Yahoo! ¥33,182 − 6,663pt (22%) − coupon ¥1,500 = giá hiệu quả ¥25,019 → chênh lệch ¥30,000 − ¥25,019 = +¥4,981; giao 24–26/12.",
    oldPrice: 33182,
    newPrice: 33182,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550556208307",
    image: "images/4550556208307.jpg",
    buybackPrice: 30000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25019,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33182, url: "", affiliateUrl: "https://yahoo.jp/6SY3Su" },
      { name: "楽天市場", price: 33779, url: "", affiliateUrl: "https://a.r10.to/hgh0Lu" }
    ]
  },
  {
    id: "deal-4975514066889-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi KENWOOD MDV-M812F",
    note: "Yahoo! ¥124,800 − 18,458pt (16.1%) − coupon ¥5,000 = giá hiệu quả ¥101,342 → chênh lệch ¥101,700 − ¥101,342 = +¥358; còn 100 chiếc.",
    oldPrice: 124800,
    newPrice: 124800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4975514066889",
    image: "images/4975514066889.jpg",
    buybackPrice: 101700,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 101342,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 124800, url: "", affiliateUrl: "https://yahoo.jp/wxshgr" },
      { name: "楽天市場", price: 128000, url: "", affiliateUrl: "https://a.r10.to/hg4baS" }
    ]
  },
  {
    id: "deal-0085126592653-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 28-70mm F2.8 Sony E",
    note: "Yahoo! ¥83,200 − 6,882pt (9%) − coupon ¥1,500 = giá hiệu quả ¥74,818 → chênh lệch ¥72,100 − ¥74,818 = −¥2,718; còn 1 chiếc.",
    oldPrice: 83008,
    newPrice: 83008,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126592653",
    image: "images/0085126592653.jpg",
    buybackPrice: 72100,
    buybackShop: "SY買取センター",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 74818,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 83200, url: "", affiliateUrl: "https://yahoo.jp/tTHFST" },
      { name: "楽天市場", price: 83008, url: "", affiliateUrl: "https://a.r10.to/hgpj6z" }
    ]
  },
  {
    id: "deal-4571137583989-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Ống nhòm Nikon EDG 7x42",
    note: "Yahoo! ¥200,000 − 32,181pt (17.5%) − coupon ¥1,500 = giá hiệu quả ¥166,319 → chênh lệch ¥165,000 − ¥166,319 = −¥1,319; đặt trước, giao 1–2 tháng.",
    oldPrice: 198000,
    newPrice: 198000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4571137583989",
    image: "images/4571137583989.jpg",
    buybackPrice: 165000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 166319,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 200000, url: "", affiliateUrl: "https://yahoo.jp/zKYem8" },
      { name: "楽天市場", price: 198000, url: "", affiliateUrl: "https://a.r10.to/heGhxU" }
    ]
  },
  {
    id: "deal-4550556207607-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng Sharp RE-WF277 27L",
    note: "Yahoo! ¥43,001 − 8,638pt (22%) − coupon ¥1,500 = giá hiệu quả ¥32,863 → chênh lệch ¥38,000 − ¥32,863 = +¥5,137; giao 24–26/12.",
    oldPrice: 43001,
    newPrice: 43001,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550556207607",
    image: "images/4550556207607.jpg",
    buybackPrice: 38000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 32863,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 43001, url: "", affiliateUrl: "https://yahoo.jp/rarYzJ" },
      { name: "楽天市場", price: 44200, url: "", affiliateUrl: "https://a.r10.to/hg4bsO" }
    ]
  },
  {
    id: "deal-4550719168554-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm Panasonic Bistro SR-X710E-K",
    note: "Yahoo! ¥67,414 − 13,543pt (22%) − coupon ¥1,500 = giá hiệu quả ¥52,371 → chênh lệch ¥55,100 − ¥52,371 = +¥2,729; còn 97 chiếc.",
    oldPrice: 64940,
    newPrice: 64940,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719168554",
    image: "images/4550719168554.jpg",
    buybackPrice: 55100,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 52371,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 67414, url: "", affiliateUrl: "https://yahoo.jp/Zbh2TU" },
      { name: "楽天市場", price: 64940, url: "", affiliateUrl: "https://a.r10.to/hPa2QQ" }
    ]
  },
  {
    id: "deal-4548736161061-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Sony VLOGCAM ZV-E10 II kit",
    note: "Yahoo! ¥146,000 − 26,732pt (19.9%) − coupon ¥1,500 = giá hiệu quả ¥117,768 → chênh lệch ¥117,500 − ¥117,768 = −¥268; còn 94 chiếc.",
    oldPrice: 134710,
    newPrice: 134710,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736161061",
    image: "images/4548736161061.jpg",
    buybackPrice: 117500,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 117768,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 146000, url: "", affiliateUrl: "https://yahoo.jp/9ohi6k" },
      { name: "楽天市場", price: 134710, url: "", affiliateUrl: "https://a.r10.to/hPsbP4" }
    ]
  },
  {
    id: "deal-4580130923197-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy đo khoảng cách Nikon COOLSHOT PROIII",
    note: "Yahoo! ¥58,945 − 11,840pt (22%) − coupon ¥1,500 = giá hiệu quả ¥45,605 → chênh lệch ¥48,500 − ¥45,605 = +¥2,895; đặt trước, giao 1–2 tháng.",
    oldPrice: 57678,
    newPrice: 57678,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580130923197",
    image: "images/4580130923197.jpg",
    buybackPrice: 48500,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 45605,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 58945, url: "", affiliateUrl: "https://yahoo.jp/oMPTmz" },
      { name: "楽天市場", price: 57678, url: "", affiliateUrl: "https://a.r10.to/TZ2TVG" }
    ]
  },
  {
    id: "deal-4957812718479-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa trầm Yamaha DXS18 mk3",
    note: "Yahoo! ¥252,800 − 16,826pt (7.1%) − coupon ¥10,000 = giá hiệu quả ¥225,974 → chênh lệch ¥250,000 − ¥225,974 = +¥24,026; còn 2 chiếc.",
    oldPrice: 252800,
    newPrice: 252800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4957812718479",
    image: "images/4957812718479.jpg",
    buybackPrice: 250000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 225974,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 252800, url: "", affiliateUrl: "https://yahoo.jp/rsDmnf" },
      { name: "楽天市場", price: 281110, url: "", affiliateUrl: "https://a.r10.to/hPC55f" }
    ]
  },
  {
    id: "deal-0085126747657-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 150-600mm Sony E",
    note: "Yahoo! ¥159,853 − 28,130pt (19.2%) − coupon ¥1,500 = giá hiệu quả ¥130,223 → chênh lệch ¥129,200 − ¥130,223 = −¥1,023; đặt trước, giao 3–4 tháng.",
    oldPrice: 149000,
    newPrice: 149000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126747657",
    image: "images/0085126747657.jpg",
    buybackPrice: 129200,
    buybackShop: "SY買取センター",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 130223,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 159853, url: "", affiliateUrl: "https://yahoo.jp/5L9hEw" },
      { name: "楽天市場", price: 149000, url: "", affiliateUrl: "https://a.r10.to/h5e0YU" }
    ]
  },
  {
    id: "deal-4549980888292-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Panasonic LUMIX G99II kit",
    note: "Yahoo! ¥144,917 − 26,622pt (20%) − coupon ¥1,500 = giá hiệu quả ¥116,795 → chênh lệch ¥115,100 − ¥116,795 = −¥1,695; hàng đặt trước.",
    oldPrice: 139871,
    newPrice: 139871,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980888292",
    image: "images/4549980888292.jpg",
    buybackPrice: 115100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 116795,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 144917, url: "", affiliateUrl: "https://yahoo.jp/rBJ_pB" },
      { name: "楽天市場", price: 139871, url: "", affiliateUrl: "https://a.r10.to/h5Xatf" }
    ]
  },
  {
    id: "deal-4550556207201-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí Sharp KC-W50-W",
    note: "Yahoo! ¥44,800 − 8,999pt (22%) − coupon ¥2,240 = giá hiệu quả ¥33,561 → chênh lệch ¥34,000 − ¥33,561 = +¥439; còn 34 chiếc.",
    oldPrice: 41244,
    newPrice: 41244,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550556207201",
    image: "images/4550556207201.jpg",
    buybackPrice: 34000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33561,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 44800, url: "", affiliateUrl: "https://yahoo.jp/Q4wvXT" },
      { name: "楽天市場", price: 41244, url: "", affiliateUrl: "https://a.r10.to/hP4Ixw" }
    ]
  },
  {
    id: "deal-0753759348762-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Garmin Instinct 3 50mm AMOLED",
    note: "Yahoo! ¥87,800 − 17,638pt (22%) − coupon ¥13,170 = giá hiệu quả ¥56,992 → chênh lệch ¥60,000 − ¥56,992 = +¥3,008; còn 10 chiếc.",
    oldPrice: 76190,
    newPrice: 76190,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759348762",
    image: "images/0753759348762.jpg",
    buybackPrice: 60000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 56992,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T03:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 87800, url: "", affiliateUrl: "https://yahoo.jp/Z3d74Nv" },
      { name: "楽天市場", price: 76190, url: "", affiliateUrl: "https://a.r10.to/hFYefo" }
    ]
  },
  {
    id: "deal-4550556212359-20261219",
    store: "2 sàn",
    category: "phone",
    title: "SHARP AQUOS sense11 Gold SH-M37 128GB",
    note: "Yahoo! ¥94,800 − 19,045pt − coupon ¥1,500 = giá hiệu quả ¥74,255 → chênh lệch ¥78,200 − ¥74,255 = +¥3,945; tạm hết hàng tại Joshin, đặt trước 1–2 tháng.",
    oldPrice: 94789,
    newPrice: 94789,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556212359",
    image: "images/4550556212359.jpg",
    buybackPrice: 78200,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 74255,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T00:26:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 94800, url: "https://store.shopping.yahoo.co.jp/joshin/4550556212359-45-39117.html", affiliateUrl: "https://yahoo.jp/x-_Czh" },
      { name: "楽天市場", price: 94789, url: "", affiliateUrl: "https://a.r10.to/hFJ2Yb" }
    ]
  },
  {
    id: "deal-0085126750657-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 100-400mm F5-6.3 DG DN OS Sony E",
    note: "Yahoo! ¥108,000 − 21,697pt − coupon ¥1,500 = giá hiệu quả ¥84,803 → chênh lệch ¥90,100 − ¥84,803 = +¥5,297; đặt trước, giao 3–4 tháng.",
    oldPrice: 108000,
    newPrice: 108000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126750657",
    image: "images/0085126750657.jpg",
    buybackPrice: 90100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 84803,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T00:26:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 108000, url: "https://store.shopping.yahoo.co.jp/joshin/0085126750657-34-52215.html", affiliateUrl: "https://yahoo.jp/89QG2N" },
      { name: "楽天市場", price: 113400, url: "", affiliateUrl: "https://a.r10.to/h5cH8G" }
    ]
  },
  {
    id: "deal-4550556204675-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS R11 12GB/512GB màu ngà (アイボリー)",
    note: "Yahoo! ¥163,200 − 28,468pt (19%) − coupon ¥8,000 (chưa nhận, hạn 21/12 2:00) = giá hiệu quả ¥126,732 → chênh lệch ¥125,000 − ¥126,732 = −¥1,732; hàng đặt (お取り寄せ).",
    oldPrice: 153459,
    newPrice: 153459,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556204675",
    image: "images/4550556204675.jpg",
    buybackPrice: 125000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 126732,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 163200, url: "", affiliateUrl: "https://yahoo.jp/WCnDJ2" },
      { name: "楽天市場", price: 153459, url: "", affiliateUrl: "https://a.r10.to/hPrVnB" }
    ]
  },
  {
    id: "deal-4550556204668-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS R11 12GB/512GB xanh navy SH-M35-A",
    note: "Yahoo! ¥163,200 − 28,468pt (19%) − coupon ¥1,500 = giá hiệu quả ¥133,232 → chênh lệch ¥125,000 − ¥133,232 = −¥8,232; còn 100 chiếc.",
    oldPrice: 143980,
    newPrice: 143980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556204668",
    image: "images/4550556204668.jpg",
    buybackPrice: 125000,
    buybackShop: "森森買取・家電市場・買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 133232,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 163200, url: "", affiliateUrl: "https://yahoo.jp/Qae3kG" },
      { name: "楽天市場", price: 143980, url: "", affiliateUrl: "https://a.r10.to/h96CYX" }
    ]
  },
  {
    id: "deal-4548736123151-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony FE 35mm F1.4 GM",
    note: "Yahoo! ¥195,820 − 31,759pt (17.7%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥159,061 → chênh lệch ¥156,300 − ¥159,061 = −¥2,761; còn ít hàng.",
    oldPrice: 187690,
    newPrice: 187690,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736123151",
    image: "images/4548736123151.jpg",
    buybackPrice: 156300,
    buybackShop: "携帯空間・買取ルデヤ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 159061,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 195820, url: "", affiliateUrl: "https://yahoo.jp/rhCL4q9" },
      { name: "楽天市場", price: 187690, url: "", affiliateUrl: "https://a.r10.to/hgN1a8" }
    ]
  },
  {
    id: "deal-4550719174753-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Panasonic LUMIX S 20mm F2.5 bạc",
    note: "Yahoo! ¥79,860 − 16,044pt (22%) − coupon ¥1,500 = giá hiệu quả ¥62,316 → chênh lệch ¥65,000 − ¥62,316 = +¥2,684; đặt trước, giao khoảng 2 tuần.",
    oldPrice: 76929,
    newPrice: 76929,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719174753",
    image: "images/4550719174753.jpg",
    buybackPrice: 65000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 62316,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 79860, url: "", affiliateUrl: "https://yahoo.jp/7LtWJZ" },
      { name: "楽天市場", price: 76929, url: "", affiliateUrl: "https://a.r10.to/hPvFA9" }
    ]
  },
  {
    id: "deal-4548736132528-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Sony WH-1000XM4 xanh đêm (hộp móp, hàng mới)",
    note: "Yahoo! ¥50,000 − 4,135pt (9%) − coupon ¥1,500 = giá hiệu quả ¥44,365 → chênh lệch ¥44,000 − ¥44,365 = −¥365; còn 1 chiếc, ghi rõ hộp móp.",
    oldPrice: 40950,
    newPrice: 40950,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736132528",
    image: "images/4548736132528.jpg",
    buybackPrice: 44000,
    buybackShop: "買取楽園",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 44365,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 50000, url: "", affiliateUrl: "https://yahoo.jp/VGBkKV" },
      { name: "楽天市場", price: 40950, url: "", affiliateUrl: "https://a.r10.to/hYF3UP" }
    ]
  },
  {
    id: "deal-4986773253675-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Samsung Galaxy Tab S10 FE+ 13.1\" 8GB/128GB bạc",
    note: "Yahoo! ¥103,300 − 20,752pt (22%) − coupon ¥1,500 = giá hiệu quả ¥81,048 → chênh lệch ¥82,500 − ¥81,048 = +¥1,452; còn 99 chiếc.",
    oldPrice: 103197,
    newPrice: 103197,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4986773253675",
    image: "images/4986773253675.jpg",
    buybackPrice: 82500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 81048,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 103300, url: "", affiliateUrl: "https://yahoo.jp/N7yCdp" },
      { name: "楽天市場", price: 103197, url: "", affiliateUrl: "https://a.r10.to/h8ztre" }
    ]
  },
  {
    id: "deal-4549292214666-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Canon EOS R100 kit RF-S18-45 IS STM",
    note: "Yahoo! ¥71,000 − 14,263pt (22%) − coupon ¥1,500 = giá hiệu quả ¥55,237 → chênh lệch ¥57,100 − ¥55,237 = +¥1,863; đặt trước 1–2 tuần.",
    oldPrice: 71000,
    newPrice: 71000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292214666",
    image: "images/4549292214666.jpg",
    buybackPrice: 57100,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 55237,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 71000, url: "", affiliateUrl: "https://yahoo.jp/XWPiTYb" },
      { name: "楽天市場", price: 75279, url: "", affiliateUrl: "https://a.r10.to/hgJiPh" }
    ]
  },
  {
    id: "deal-0085126585723-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 18-50mm F2.8 DC DN Canon RF",
    note: "Yahoo! ¥70,220 − 14,106pt (22%) − coupon ¥1,500 = giá hiệu quả ¥54,614 → chênh lệch ¥56,500 − ¥54,614 = +¥1,886; đặt trước, giao 4–5 tháng.",
    oldPrice: 64870,
    newPrice: 64870,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126585723",
    image: "images/0085126585723.jpg",
    buybackPrice: 56500,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 54614,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 70220, url: "", affiliateUrl: "https://yahoo.jp/nnQksq" },
      { name: "楽天市場", price: 64870, url: "", affiliateUrl: "https://a.r10.to/hYFI40" }
    ]
  },
  {
    id: "deal-7340055409384-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa Bluetooth Marshall Bromley 450 Black & Brass",
    note: "Yahoo! ¥119,990 − 23,469pt (21.4%) − coupon ¥5,999 (chưa nhận, hạn 21/12 2:00) = giá hiệu quả ¥90,522 → chênh lệch ¥95,500 − ¥90,522 = +¥4,978; đặt trước, giao trong 1 tháng.",
    oldPrice: 119900,
    newPrice: 119900,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "7340055409384",
    image: "images/7340055409384.jpg",
    buybackPrice: 95500,
    buybackShop: "携帯空間・買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 90522,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 119990, url: "", affiliateUrl: "https://yahoo.jp/pAFSRq" },
      { name: "楽天市場", price: 119900, url: "", affiliateUrl: "https://a.r10.to/hg7iOK" }
    ]
  },
  {
    id: "deal-4960371006734-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 17-70mm F2.8 Sony E (B070)",
    note: "Yahoo! ¥82,333 − 16,538pt (22%) − coupon ¥1,500 = giá hiệu quả ¥64,295 → chênh lệch ¥65,500 − ¥64,295 = +¥1,205; đặt trước, giao trong 1 tháng.",
    oldPrice: 74396,
    newPrice: 74396,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006734",
    image: "images/4960371006734.jpg",
    buybackPrice: 65500,
    buybackShop: "買取wiki・トゥインクルモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 64295,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 82333, url: "", affiliateUrl: "https://yahoo.jp/SWyMb3" },
      { name: "楽天市場", price: 74396, url: "", affiliateUrl: "https://a.r10.to/hgU94d" }
    ]
  },
  {
    id: "deal-4580038873723-20261219",
    store: "2 sàn",
    category: "phone",
    title: "OPPO Find X10 Pro Max 12GB/512GB trắng (ルナホワイト)",
    note: "Yahoo! ¥249,800 − 37,207pt (16.2%) − coupon ¥15,000 (chưa nhận) = giá hiệu quả ¥197,593 → chênh lệch ¥195,000 − ¥197,593 = −¥2,593; đặt trước, giao từ cuối 01/2027.",
    oldPrice: 249800,
    newPrice: 249800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580038873723",
    image: "images/4580038873723.jpg",
    buybackPrice: 195000,
    buybackShop: "森森買取・携帯空間・買取wiki・買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 197593,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 249800, url: "", affiliateUrl: "https://yahoo.jp/U2beAT" },
      { name: "楽天市場", price: 249800, url: "", affiliateUrl: "https://a.r10.to/h5fOzZ" }
    ]
  },
  {
    id: "deal-4960371006840-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 70-300mm F4.5-6.3 Nikon Z (A047)",
    note: "Yahoo! ¥68,537 − 13,767pt (22%) − coupon ¥1,500 = giá hiệu quả ¥53,270 → chênh lệch ¥55,100 − ¥53,270 = +¥1,830; hàng đặt trước.",
    oldPrice: 65979,
    newPrice: 65979,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006840",
    image: "images/4960371006840.jpg",
    buybackPrice: 55100,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 53270,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 68537, url: "", affiliateUrl: "https://yahoo.jp/tnuMNb" },
      { name: "楽天市場", price: 65979, url: "", affiliateUrl: "https://a.r10.to/hkmyiZ" }
    ]
  },
  {
    id: "deal-0753759348823-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Garmin Instinct 3 AMOLED 50mm Tactical Black",
    note: "Yahoo! ¥85,800 − 17,238pt (22%) − coupon ¥1,500 = giá hiệu quả ¥67,062 → chênh lệch ¥68,000 − ¥67,062 = +¥938; còn 100 chiếc.",
    oldPrice: 80135,
    newPrice: 80135,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759348823",
    image: "images/0753759348823.jpg",
    buybackPrice: 68000,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 67062,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 85800, url: "", affiliateUrl: "https://yahoo.jp/Pjx6xP" },
      { name: "楽天市場", price: 80135, url: "", affiliateUrl: "https://a.r10.to/hgrxol" }
    ]
  },
  {
    id: "deal-4549576293936-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Microsoft Surface Pro 12\" Snapdragon X2 Plus 24GB/512GB bạch kim",
    note: "Yahoo! ¥271,357 − 44,248pt (17.8%) − coupon ¥1,500 = giá hiệu quả ¥225,609 → chênh lệch ¥222,000 − ¥225,609 = −¥3,609; đặt trước, giao 24–26/12.",
    oldPrice: 271357,
    newPrice: 271357,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549576293936",
    image: "images/4549576293936.jpg",
    buybackPrice: 222000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 225609,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 271357, url: "", affiliateUrl: "https://yahoo.jp/XC59NgX" },
      { name: "楽天市場", price: 271357, url: "", affiliateUrl: "https://a.r10.to/TCjiok" }
    ]
  },
  {
    id: "deal-5025155106518-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi Dyson V12 Detect Slim Fluffy (SV46FF)",
    note: "Yahoo! ¥49,800 − 10,004pt (22%) − coupon ¥1,500 = giá hiệu quả ¥38,296 → chênh lệch ¥43,700 − ¥38,296 = +¥5,404; còn 13 chiếc.",
    oldPrice: 47690,
    newPrice: 47690,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "5025155106518",
    image: "images/5025155106518.jpg",
    buybackPrice: 43700,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 38296,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49800, url: "", affiliateUrl: "https://yahoo.jp/7XoqFE" },
      { name: "楽天市場", price: 47690, url: "", affiliateUrl: "https://a.r10.to/h5gPjs" }
    ]
  },
  {
    id: "deal-4550719167571-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Panasonic LUMIX TX3 bạc (DC-TX3-S), kèm bảo hành 5 năm",
    note: "Yahoo! ¥129,880 − 21,285pt (17.9%) − coupon ¥7,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥101,595 → chênh lệch ¥102,100 − ¥101,595 = +¥505; còn 51 chiếc.",
    oldPrice: 119683,
    newPrice: 119683,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719167571",
    image: "images/4550719167571.jpg",
    buybackPrice: 102100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 101595,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 129880, url: "", affiliateUrl: "https://yahoo.jp/RkuAe4" },
      { name: "楽天市場", price: 119683, url: "", affiliateUrl: "https://a.r10.to/hPUuJ1" }
    ]
  },
  {
    id: "deal-4548736174443-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa trầm Sony BRAVIA Theatre Sub 9 (SA-SW9)",
    note: "Yahoo! ¥88,800 − 17,839pt (22%) − coupon ¥5,000 (chưa nhận) = giá hiệu quả ¥65,961 → chênh lệch ¥67,500 − ¥65,961 = +¥1,539; còn 99 chiếc.",
    oldPrice: 87580,
    newPrice: 87580,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736174443",
    image: "images/4548736174443.jpg",
    buybackPrice: 67500,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 65961,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 88800, url: "", affiliateUrl: "https://yahoo.jp/vWtGfE" },
      { name: "楽天市場", price: 87580, url: "", affiliateUrl: "https://a.r10.to/h5xH6E" }
    ]
  },
  {
    id: "deal-4571637983883-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "TV Hisense RGB55U9S 55\" RGB Mini LED 4K",
    note: "Yahoo! ¥205,800 − 32,767pt (17.3%) − coupon ¥20,000 (chưa nhận, hạn 21/12 2:00) = giá hiệu quả ¥153,033 → chênh lệch ¥169,000 − ¥153,033 = +¥15,967; còn ít hàng, lắp đặt miễn phí khu vực A.",
    oldPrice: 205800,
    newPrice: 205800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4571637983883",
    image: "images/4571637983883.jpg",
    buybackPrice: 169000,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 153033,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 205800, url: "", affiliateUrl: "https://yahoo.jp/NNwFSh" },
      { name: "楽天市場", price: 208789, url: "", affiliateUrl: "https://a.r10.to/hPIjdz" }
    ]
  },
  {
    id: "deal-4549980684078-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi nấu tự động Panasonic Bistro NF-AC1000-K 2.4L",
    note: "Yahoo! ¥77,785 − 15,624pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥57,161 → chênh lệch ¥59,200 − ¥57,161 = +¥2,039; còn 100 chiếc.",
    oldPrice: 69498,
    newPrice: 69498,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980684078",
    image: "images/4549980684078.jpg",
    buybackPrice: 59200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 57161,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 77785, url: "", affiliateUrl: "https://yahoo.jp/9zMTrZ" },
      { name: "楽天市場", price: 69498, url: "", affiliateUrl: "https://a.r10.to/hYNRba" }
    ]
  },
  {
    id: "deal-4548736132238-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony E 15mm F1.4 G",
    note: "Yahoo! ¥85,751 − 14,886pt (19%) − coupon ¥1,500 = giá hiệu quả ¥69,365 → chênh lệch ¥70,000 − ¥69,365 = +¥635; đặt trước, giao trong 1 tháng.",
    oldPrice: 80927,
    newPrice: 80927,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736132238",
    image: "images/4548736132238.jpg",
    buybackPrice: 70000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 69365,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 85751, url: "", affiliateUrl: "https://yahoo.jp/VtiWiqa" },
      { name: "楽天市場", price: 80927, url: "", affiliateUrl: "https://a.r10.to/h5zmTd" }
    ]
  },
  {
    id: "deal-4549980872321-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy triệt lông Panasonic Smooth Epi ES-WG0B-H xám",
    note: "Yahoo! ¥119,889 − 16,917pt (15%) − coupon ¥1,500 = giá hiệu quả ¥101,472 → chênh lệch ¥97,500 − ¥101,472 = −¥3,972; đặt được, giao đến 22/12.",
    oldPrice: 117000,
    newPrice: 117000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4549980872321",
    image: "images/4549980872321.jpg",
    buybackPrice: 97500,
    buybackShop: "買取商店・買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 101472,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 119889, url: "", affiliateUrl: "https://yahoo.jp/zFymQF" },
      { name: "楽天市場", price: 117000, url: "", affiliateUrl: "https://a.r10.to/hgMsBb" }
    ]
  },
  {
    id: "deal-0085126585655-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 18-50mm F2.8 DC DN Sony E (kèm kính lọc Hakuba)",
    note: "Yahoo! ¥70,220 − 14,106pt (22%) − coupon ¥1,500 = giá hiệu quả ¥54,614 → chênh lệch ¥56,000 − ¥54,614 = +¥1,386; còn 11 chiếc.",
    oldPrice: 63489,
    newPrice: 63489,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126585655",
    image: "images/0085126585655.jpg",
    buybackPrice: 56000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 54614,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 70220, url: "", affiliateUrl: "https://yahoo.jp/NZb9gG" },
      { name: "楽天市場", price: 63489, url: "", affiliateUrl: "https://a.r10.to/hPMgzU" }
    ]
  },
  {
    id: "deal-0085126941413-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 24-70mm F2.8 DG DN II Sony E (Art)",
    note: "Yahoo! ¥179,834 − 30,146pt (18.2%) − coupon ¥1,500 = giá hiệu quả ¥148,188 → chênh lệch ¥144,600 − ¥148,188 = −¥3,588; đặt trước, giao 3–4 tháng.",
    oldPrice: 174000,
    newPrice: 174000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126941413",
    image: "images/0085126941413.jpg",
    buybackPrice: 144600,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 148188,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 179834, url: "", affiliateUrl: "https://yahoo.jp/PXr2qa" },
      { name: "楽天市場", price: 174000, url: "", affiliateUrl: "https://a.r10.to/hYspCb" }
    ]
  },
  {
    id: "deal-0085126214753-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 17-40mm F1.8 DC Fujifilm X",
    note: "Yahoo! ¥134,876 − 25,513pt (20.4%) − coupon ¥1,500 = giá hiệu quả ¥107,863 → chênh lệch ¥107,100 − ¥107,863 = −¥763; đặt trước, giao 3–4 tháng.",
    oldPrice: 124962,
    newPrice: 124962,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126214753",
    image: "images/0085126214753.jpg",
    buybackPrice: 107100,
    buybackShop: "SY買取センター",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 107863,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 134876, url: "", affiliateUrl: "https://yahoo.jp/UAUdrC" },
      { name: "楽天市場", price: 124962, url: "", affiliateUrl: "https://a.r10.to/h57KJc" }
    ]
  },
  {
    id: "deal-4988028532696-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi Pioneer carrozzeria AVIC-RZ722",
    note: "Yahoo! ¥95,800 − 14,891pt (17%) − coupon ¥1,500 = giá hiệu quả ¥79,409 → chênh lệch ¥79,400 − ¥79,409 = −¥9; còn 97 chiếc.",
    oldPrice: 95799,
    newPrice: 95799,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028532696",
    image: "images/4988028532696.jpg",
    buybackPrice: 79400,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 79409,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 95800, url: "", affiliateUrl: "https://yahoo.jp/xZdc9N" },
      { name: "楽天市場", price: 95799, url: "", affiliateUrl: "https://a.r10.to/hYx9Kr" }
    ]
  },
  {
    id: "deal-4977766846158-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in Brother A3 MFC-J7510CDW",
    note: "Yahoo! ¥74,932 − 15,052pt (22%) − coupon ¥3,746 (chưa nhận, hạn 21/12 2:00) = giá hiệu quả ¥56,134 → chênh lệch ¥60,600 − ¥56,134 = +¥4,466; còn 13 chiếc.",
    oldPrice: 74932,
    newPrice: 74932,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4977766846158",
    image: "images/4977766846158.jpg",
    buybackPrice: 60600,
    buybackShop: "森森買取・携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 56134,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 74932, url: "", affiliateUrl: "https://yahoo.jp/Nvv6JoE" },
      { name: "楽天市場", price: 74932, url: "", affiliateUrl: "https://a.r10.to/h8DufT" }
    ]
  },
  {
    id: "deal-4573640720073-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy tính bảng NEC LAVIE Tab T11N xám (ルナグレー)",
    note: "Yahoo! ¥65,800 − 13,218pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥47,582 → chênh lệch ¥50,000 − ¥47,582 = +¥2,418; còn 78 chiếc.",
    oldPrice: 65800,
    newPrice: 65800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4573640720073",
    image: "images/4573640720073.jpg",
    buybackPrice: 50000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 47582,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 65800, url: "", affiliateUrl: "https://yahoo.jp/rA5rxM" },
      { name: "楽天市場", price: 67788, url: "", affiliateUrl: "https://a.r10.to/hYPXED" }
    ]
  },
  {
    id: "deal-4573640720080-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy tính bảng NEC LAVIE Tab T11N hồng cát (サンドローズ)",
    note: "Yahoo! ¥65,800 − 13,218pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥47,582 → chênh lệch ¥50,000 − ¥47,582 = +¥2,418; còn 96 chiếc.",
    oldPrice: 65800,
    newPrice: 65800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4573640720080",
    image: "images/4573640720080.jpg",
    buybackPrice: 50000,
    buybackShop: "買取一丁目・アバウテック",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 47582,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 65800, url: "", affiliateUrl: "https://yahoo.jp/zX93Aw" },
      { name: "楽天市場", price: 70512, url: "", affiliateUrl: "https://a.r10.to/hPqWkX" }
    ]
  },
  {
    id: "deal-4975514067534-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi KENWOOD MDV-L613",
    note: "Yahoo! ¥82,800 − 9,859pt (13%) − coupon ¥1,500 = giá hiệu quả ¥71,441 → chênh lệch ¥72,200 − ¥71,441 = +¥759; đặt được hàng.",
    oldPrice: 82800,
    newPrice: 82800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4975514067534",
    image: "images/4975514067534.jpg",
    buybackPrice: 72200,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 71441,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 82800, url: "", affiliateUrl: "https://yahoo.jp/Wys5Zg" },
      { name: "楽天市場", price: 87800, url: "", affiliateUrl: "https://a.r10.to/hYX450" }
    ]
  },
  {
    id: "deal-4550556212342-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS sense11 8GB/128GB đen (SH-M37A-B)",
    note: "Yahoo! ¥91,080 − 7,534pt (9%) − coupon ¥6,000 (chưa nhận) = giá hiệu quả ¥77,546 → chênh lệch ¥78,200 − ¥77,546 = +¥654; còn 80 chiếc.",
    oldPrice: 91080,
    newPrice: 91080,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556212342",
    image: "images/4550556212342.jpg",
    buybackPrice: 78200,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 77546,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 91080, url: "", affiliateUrl: "https://yahoo.jp/Uta6AC" },
      { name: "楽天市場", price: 94800, url: "", affiliateUrl: "https://a.r10.to/h9D6L5" }
    ]
  },
  {
    id: "deal-4550556212366-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS sense11 8GB/128GB bạc (SH-M37A-S)",
    note: "Yahoo! ¥91,080 − 7,534pt (9%) − coupon ¥6,000 (chưa nhận) = giá hiệu quả ¥77,546 → chênh lệch ¥78,200 − ¥77,546 = +¥654; còn 103 chiếc.",
    oldPrice: 91080,
    newPrice: 91080,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556212366",
    image: "images/4550556212366.jpg",
    buybackPrice: 78200,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 77546,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 91080, url: "", affiliateUrl: "https://yahoo.jp/8nMrsL" },
      { name: "楽天市場", price: 94607, url: "", affiliateUrl: "https://a.r10.to/hRAjEE" }
    ]
  },
  {
    id: "deal-4548736038400-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony FE 70-200mm F2.8 GM OSS",
    note: "Yahoo! ¥231,406 − 11,417pt (5.3%) − coupon ¥1,500 = giá hiệu quả ¥218,489 → chênh lệch ¥215,200 − ¥218,489 = −¥3,289; còn 1 chiếc.",
    oldPrice: 231406,
    newPrice: 231406,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736038400",
    image: "images/4548736038400.jpg",
    buybackPrice: 215200,
    buybackShop: "買取一丁目・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 218489,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 231406, url: "", affiliateUrl: "https://yahoo.jp/QnPtQ2" },
      { name: "楽天市場", price: 237307, url: "", affiliateUrl: "https://a.r10.to/hPFSi6" }
    ]
  },
  {
    id: "deal-4550556212373-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS sense11 12GB/256GB đồng (SH-M37B-C)",
    note: "Yahoo! ¥119,680 − 9,284pt (8.4%) − coupon ¥15,000 (chưa nhận) = giá hiệu quả ¥95,396 → chênh lệch ¥92,200 − ¥95,396 = −¥3,196; còn 43 chiếc.",
    oldPrice: 119680,
    newPrice: 119680,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556212373",
    image: "images/4550556212373.jpg",
    buybackPrice: 92200,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 95396,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 119680, url: "", affiliateUrl: "https://yahoo.jp/Pa6XVN" },
      { name: "楽天市場", price: 120898, url: "", affiliateUrl: "https://a.r10.to/hgG1JE" }
    ]
  },
  {
    id: "deal-4550556212397-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS sense11 12GB/256GB vàng (SH-M37)",
    note: "Yahoo! ¥114,494 − 19,593pt (18.7%) − coupon ¥1,500 = giá hiệu quả ¥93,401 → chênh lệch ¥92,200 − ¥93,401 = −¥1,201; còn 8 chiếc.",
    oldPrice: 114494,
    newPrice: 114494,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556212397",
    image: "images/4550556212397.jpg",
    buybackPrice: 92200,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 93401,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 114494, url: "", affiliateUrl: "https://yahoo.jp/wfDAYm" },
      { name: "楽天市場", price: 114494, url: "", affiliateUrl: "https://a.r10.to/h5gCcb" }
    ]
  },
  {
    id: "deal-4550556212403-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS sense11 12GB/256GB bạc (SH-M37)",
    note: "Yahoo! ¥114,494 − 19,593pt (18.7%) − coupon ¥1,500 = giá hiệu quả ¥93,401 → chênh lệch ¥92,200 − ¥93,401 = −¥1,201; còn 2 chiếc.",
    oldPrice: 114494,
    newPrice: 114494,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556212403",
    image: "images/4550556212403.jpg",
    buybackPrice: 92200,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 93401,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 114494, url: "", affiliateUrl: "https://yahoo.jp/Yra2TL" },
      { name: "楽天市場", price: 114494, url: "", affiliateUrl: "https://a.r10.to/hPfPJJ" }
    ]
  },
  {
    id: "deal-4550556212380-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS sense11 12GB/256GB đen (SH-M37B-B)",
    note: "Yahoo! ¥119,680 − 9,284pt (8.4%) − coupon ¥15,000 (chưa nhận) = giá hiệu quả ¥95,396 → chênh lệch ¥92,200 − ¥95,396 = −¥3,196; còn 26 chiếc.",
    oldPrice: 119680,
    newPrice: 119680,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556212380",
    image: "images/4550556212380.jpg",
    buybackPrice: 92200,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 95396,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 119680, url: "", affiliateUrl: "https://yahoo.jp/YGoULx" },
      { name: "楽天市場", price: 124800, url: "", affiliateUrl: "https://a.r10.to/hPv5FC" }
    ]
  },
  {
    id: "deal-4549980488416-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy rửa bát âm tủ Panasonic NP-45MS9S",
    note: "Yahoo! ¥87,764 − 8,854pt (11%) − coupon ¥1,500 = giá hiệu quả ¥77,410 → chênh lệch ¥80,400 − ¥77,410 = +¥2,990; còn 201 chiếc.",
    oldPrice: 85990,
    newPrice: 85990,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980488416",
    image: "images/4549980488416.jpg",
    buybackPrice: 80400,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 77410,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 87764, url: "", affiliateUrl: "https://yahoo.jp/WCsW_R2" },
      { name: "楽天市場", price: 85990, url: "", affiliateUrl: "https://a.r10.to/h5ds1Y" }
    ]
  },
  {
    id: "deal-4969929259660-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa Bose SoundLink Max xanh Blue Dusk",
    note: "Yahoo! ¥48,620 − 9,768pt (22%) − coupon ¥3,500 (chưa nhận, hạn 21/12 2:00) = giá hiệu quả ¥35,352 → chênh lệch ¥38,000 − ¥35,352 = +¥2,648; giao 24–26/12.",
    oldPrice: 44210,
    newPrice: 44210,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4969929259660",
    image: "images/4969929259660.jpg",
    buybackPrice: 38000,
    buybackShop: "買取一丁目・森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35352,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 48620, url: "", affiliateUrl: "https://yahoo.jp/Yhct2h" },
      { name: "楽天市場", price: 44210, url: "", affiliateUrl: "https://a.r10.to/hgg0kT" }
    ]
  },
  {
    id: "deal-4969929259653-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa Bose SoundLink Max đen",
    note: "Yahoo! ¥48,620 − 9,768pt (22%) − coupon ¥3,500 (chưa nhận, hạn 21/12 2:00) = giá hiệu quả ¥35,352 → chênh lệch ¥38,000 − ¥35,352 = +¥2,648; giao 24–26/12.",
    oldPrice: 48619,
    newPrice: 48619,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4969929259653",
    image: "images/4969929259653.jpg",
    buybackPrice: 38000,
    buybackShop: "買取一丁目・森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35352,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 48620, url: "", affiliateUrl: "https://yahoo.jp/Unj7SY" },
      { name: "楽天市場", price: 48619, url: "", affiliateUrl: "https://a.r10.to/h5gdmK" }
    ]
  },
  {
    id: "deal-4988028526657-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Navi Pioneer Cyber Navi AVIC-CQ912IV-DC",
    note: "Yahoo! ¥213,980 − 6,028pt (3%) − coupon ¥1,500 = giá hiệu quả ¥206,452 → chênh lệch ¥164,000 − ¥206,452 = −¥42,452; còn 2 chiếc.",
    oldPrice: 169066,
    newPrice: 169066,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028526657",
    image: "images/4988028526657.jpg",
    buybackPrice: 164000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 206452,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T08:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 213980, url: "", affiliateUrl: "https://yahoo.jp/xJg3m8" },
      { name: "楽天市場", price: 169066, url: "", affiliateUrl: "https://a.r10.to/hYC9fj" }
    ]
  },
  {
    id: "deal-0753759345624-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Garmin Instinct 3 45mm Dual Power đen",
    note: "Yahoo! ¥71,800 − 14,424pt (22%) − coupon ¥10,770 (chưa nhận) = giá hiệu quả ¥46,606 → chênh lệch ¥48,700 − ¥46,606 = +¥2,094; còn 9 chiếc.",
    oldPrice: 55428,
    newPrice: 55428,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759345624",
    image: "images/0753759345624.jpg",
    buybackPrice: 48700,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 46606,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 71800, url: "", affiliateUrl: "https://yahoo.jp/NmHrv7" },
      { name: "楽天市場", price: 55428, url: "", affiliateUrl: "https://a.r10.to/hYBLvB" },
      { name: "Amazon.co.jp", price: 55476, url: "https://www.amazon.co.jp/dp/B0DRJH793T", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4573640715383-20261219",
    store: "3 sàn",
    category: "pc",
    title: "Laptop NEC LAVIE N15 (Core i7, 16GB/256GB)",
    note: "Yahoo! ¥153,280 − 27,466pt (19.5%) − coupon ¥1,500 = giá hiệu quả ¥124,314 → chênh lệch ¥122,000 − ¥124,314 = −¥2,314; đặt được hàng.",
    oldPrice: 153280,
    newPrice: 153280,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4573640715383",
    image: "images/4573640715383.jpg",
    buybackPrice: 122000,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 124314,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 153280, url: "", affiliateUrl: "https://yahoo.jp/X8y3SL" },
      { name: "楽天市場", price: 163000, url: "", affiliateUrl: "https://a.r10.to/hYBLBR" },
      { name: "Amazon.co.jp", price: 159800, url: "https://www.amazon.co.jp/dp/B0HK31TQ3F", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4975514067527-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Navi KENWOOD MDV-L613W",
    note: "Yahoo! ¥86,800 − 13,492pt (17%) − coupon ¥1,500 = giá hiệu quả ¥71,808 → chênh lệch ¥73,000 − ¥71,808 = +¥1,192; còn hàng.",
    oldPrice: 84800,
    newPrice: 84800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4975514067527",
    image: "images/4975514067527.jpg",
    buybackPrice: 73000,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 71808,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 86800, url: "", affiliateUrl: "https://yahoo.jp/zzL39F" },
      { name: "楽天市場", price: 88976, url: "", affiliateUrl: "https://a.r10.to/hPP3iM" },
      { name: "Amazon.co.jp", price: 84800, url: "https://www.amazon.co.jp/dp/B0H1VY2TP5", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4548736099791-20261219",
    store: "3 sàn",
    category: "camera",
    title: "Ống kính Sony FE 200-600mm F5.6-6.3 G OSS",
    note: "Yahoo! ¥273,748 − 39,622pt (15.8%) − coupon ¥7,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥227,126 → chênh lệch ¥222,000 − ¥227,126 = −¥5,126; đặt trước, giao khoảng 4 tuần.",
    oldPrice: 262800,
    newPrice: 262800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736099791",
    image: "images/4548736099791.jpg",
    buybackPrice: 222000,
    buybackShop: "森森買取・買取ルデヤ・SY買取センター",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 227126,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 273748, url: "", affiliateUrl: "https://yahoo.jp/pvRiMM" },
      { name: "楽天市場", price: 262800, url: "", affiliateUrl: "https://a.r10.to/hPmxb4" },
      { name: "Amazon.co.jp", price: 271200, url: "https://www.amazon.co.jp/dp/B07TB8GFXV", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4549292186765-20261219",
    store: "3 sàn",
    category: "camera",
    title: "Ống kính Canon RF100-400mm F5.6-8 IS USM",
    note: "Yahoo! ¥109,800 − 22,058pt (22%) − coupon ¥1,500 = giá hiệu quả ¥86,242 → chênh lệch ¥85,200 − ¥86,242 = −¥1,042; còn 25 chiếc.",
    oldPrice: 99070,
    newPrice: 99070,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292186765",
    image: "images/4549292186765.jpg",
    buybackPrice: 85200,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 86242,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 109800, url: "", affiliateUrl: "https://yahoo.jp/SCjb9Ye" },
      { name: "楽天市場", price: 99070, url: "", affiliateUrl: "https://a.r10.to/hgpnj5" },
      { name: "Amazon.co.jp", price: 102620, url: "https://www.amazon.co.jp/dp/B09G8J5WNZ", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4549292250954-20261219",
    store: "3 sàn",
    category: "camera",
    title: "Canon IXY 650 m đen",
    note: "Yahoo! ¥55,000 − 11,050pt (22%) − coupon ¥1,500 = giá hiệu quả ¥42,450 → chênh lệch ¥44,000 − ¥42,450 = +¥1,550; đặt trước, giao 5–6 tháng.",
    oldPrice: 49000,
    newPrice: 49000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292250954",
    image: "images/4549292250954.jpg",
    buybackPrice: 44000,
    buybackShop: "買取一丁目・森森買取・携帯空間・SY買取センター",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 42450,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 55000, url: "", affiliateUrl: "https://yahoo.jp/6v-UrA" },
      { name: "楽天市場", price: 49199, url: "", affiliateUrl: "https://a.r10.to/h5ov2r" },
      { name: "Amazon.co.jp", price: 49000, url: "https://www.amazon.co.jp/dp/B0FWRQZLHM", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4548736175693-20261219",
    store: "3 sàn",
    category: "audio",
    title: "Tai nghe kiểm âm Sony MDR-M1",
    note: "Yahoo! ¥37,980 − 7,627pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥25,353 → chênh lệch ¥28,600 − ¥25,353 = +¥3,247; còn 403 chiếc.",
    oldPrice: 35090,
    newPrice: 35090,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736175693",
    image: "images/4548736175693.jpg",
    buybackPrice: 28600,
    buybackShop: "買取ルデヤ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25353,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 37980, url: "", affiliateUrl: "https://yahoo.jp/vEFTqgH" },
      { name: "楽天市場", price: 35389, url: "", affiliateUrl: "https://a.r10.to/hekl0T" },
      { name: "Amazon.co.jp", price: 35090, url: "https://www.amazon.co.jp/dp/B0FN6M6QZH", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4549980782118-20261219",
    store: "3 sàn",
    category: "appliances",
    title: "Máy rửa bát Panasonic NP-TH5-W trắng",
    note: "Yahoo! ¥88,918 − 12,204pt (15%) − coupon ¥1,500 = giá hiệu quả ¥75,214 → chênh lệch ¥73,000 − ¥75,214 = −¥2,214; đặt được hàng.",
    oldPrice: 88110,
    newPrice: 88110,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980782118",
    image: "images/4549980782118.jpg",
    buybackPrice: 73000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 75214,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 88918, url: "", affiliateUrl: "https://yahoo.jp/Xom-cC" },
      { name: "楽天市場", price: 88110, url: "", affiliateUrl: "https://a.r10.to/hPfJe6" },
      { name: "Amazon.co.jp", price: 88110, url: "https://www.amazon.co.jp/dp/B0D6MW69KR", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-0753759349356-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Garmin Instinct 3 Dual Power 50mm Black/Charcoal",
    note: "Yahoo! ¥65,800 − 13,218pt (22%) − coupon ¥1,500 = giá hiệu quả ¥51,082 → chênh lệch ¥52,000 − ¥51,082 = +¥918; còn 98 chiếc.",
    oldPrice: 61607,
    newPrice: 61607,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759349356",
    image: "images/0753759349356.jpg",
    buybackPrice: 52000,
    buybackShop: "携帯空間・家電市場・買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 51082,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 65800, url: "", affiliateUrl: "https://yahoo.jp/WZqXkT" },
      { name: "楽天市場", price: 61607, url: "", affiliateUrl: "https://a.r10.to/hPpX3J" },
      { name: "Amazon.co.jp", price: 61658, url: "https://www.amazon.co.jp/dp/B0DRJHJ5Y4", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4904530146619-20261219",
    store: "3 sàn",
    category: "appliances",
    title: "Lò vi sóng Toshiba ER-S8C(W) 20L trắng (mẫu 2026)",
    note: "Yahoo! ¥34,280 − 6,885pt (22%) − coupon ¥1,500 = giá hiệu quả ¥25,895 → chênh lệch ¥29,500 − ¥25,895 = +¥3,605; đặt được hàng.",
    oldPrice: 31789,
    newPrice: 31789,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904530146619",
    image: "images/4904530146619.jpg",
    buybackPrice: 29500,
    buybackShop: "携帯空間・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25895,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 34280, url: "", affiliateUrl: "https://yahoo.jp/nGnkFZ" },
      { name: "楽天市場", price: 31789, url: "", affiliateUrl: "https://a.r10.to/hPmbfH" },
      { name: "Amazon.co.jp", price: 34452, url: "https://www.amazon.co.jp/dp/B0HTJGJS1R", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4548736156623-20261219",
    store: "3 sàn",
    category: "camera",
    title: "Ống kính Sony FE 16-25mm F2.8 G",
    note: "Yahoo! ¥167,845 − 28,936pt (18.7%) − coupon ¥3,000 = giá hiệu quả ¥135,909 → chênh lệch ¥132,000 − ¥135,909 = −¥3,909; còn 100 chiếc.",
    oldPrice: 158202,
    newPrice: 158202,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736156623",
    image: "images/4548736156623.jpg",
    buybackPrice: 132000,
    buybackShop: "買取一丁目・森森買取・家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 135909,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 167845, url: "", affiliateUrl: "https://yahoo.jp/xqugXT" },
      { name: "楽天市場", price: 167845, url: "", affiliateUrl: "https://a.r10.to/hYpPyL" },
      { name: "Amazon.co.jp", price: 158202, url: "https://www.amazon.co.jp/dp/B0D1X89TH8", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-0085126750756-20261219",
    store: "3 sàn",
    category: "camera",
    title: "Ống kính Sigma 100-400mm F5-6.3 Fujifilm X",
    note: "Yahoo! ¥107,900 − 21,676pt (22%) − coupon ¥1,500 = giá hiệu quả ¥84,724 → chênh lệch ¥84,600 − ¥84,724 = −¥124; hàng đặt trước.",
    oldPrice: 98445,
    newPrice: 98445,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126750756",
    image: "images/0085126750756.jpg",
    buybackPrice: 84600,
    buybackShop: "家電市場・SY買取センター",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 84724,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 107900, url: "", affiliateUrl: "https://yahoo.jp/Xw4jJh" },
      { name: "楽天市場", price: 99347, url: "", affiliateUrl: "https://a.r10.to/hgpnWJ" },
      { name: "Amazon.co.jp", price: 98445, url: "https://www.amazon.co.jp/dp/B0CH1JSJ6V", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4545350057633-20261219",
    store: "3 sàn",
    category: "camera",
    title: "OM SYSTEM PEN kit 14-42mm III bạc",
    note: "Yahoo! ¥149,863 − 27,122pt (19.7%) − coupon ¥1,500 = giá hiệu quả ¥121,241 → chênh lệch ¥119,000 − ¥121,241 = −¥2,241; đặt trước, giao từ cuối 02/2027.",
    oldPrice: 149862,
    newPrice: 149862,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4545350057633",
    image: "images/4545350057633.jpg",
    buybackPrice: 119000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 121241,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 149863, url: "", affiliateUrl: "https://yahoo.jp/vYFt-rF" },
      { name: "楽天市場", price: 149862, url: "", affiliateUrl: "https://a.r10.to/hg3zQQ" },
      { name: "Amazon.co.jp", price: 150000, url: "https://www.amazon.co.jp/dp/B0HHFLBBJW", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4975514066841-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Màn hình ô tô KENWOOD DMX7525S",
    note: "Yahoo! ¥52,800 − 10,608pt (22%) − coupon ¥3,000 = giá hiệu quả ¥39,192 → chênh lệch ¥41,000 − ¥39,192 = +¥1,808; còn 95 chiếc.",
    oldPrice: 47800,
    newPrice: 47800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4975514066841",
    image: "images/4975514066841.jpg",
    buybackPrice: 41000,
    buybackShop: "携帯空間・買取wiki・トゥインクルモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 39192,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 52800, url: "", affiliateUrl: "https://yahoo.jp/7DXfcy" },
      { name: "楽天市場", price: 49890, url: "", affiliateUrl: "https://a.r10.to/hP9lzD" },
      { name: "Amazon.co.jp", price: 47800, url: "https://www.amazon.co.jp/dp/B0G8ZBK2LG", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4904530137822-20261219",
    store: "3 sàn",
    category: "appliances",
    title: "Bồn cầu rửa Toshiba Clean Wash SCS-SRA7020(W) trắng",
    note: "Yahoo! ¥39,800 − 7,995pt (22%) − coupon ¥1,500 = giá hiệu quả ¥30,305 → chênh lệch ¥33,500 − ¥30,305 = +¥3,195; còn 97 chiếc.",
    oldPrice: 39800,
    newPrice: 39800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904530137822",
    image: "images/4904530137822.jpg",
    buybackPrice: 33500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 30305,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39800, url: "", affiliateUrl: "https://yahoo.jp/TjdUh3" },
      { name: "楽天市場", price: 44330, url: "", affiliateUrl: "https://a.r10.to/h5DkjC" },
      { name: "Amazon.co.jp", price: 44795, url: "https://www.amazon.co.jp/dp/B0G23Q1DBP", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-5025155139349-20261219",
    store: "3 sàn",
    category: "appliances",
    title: "Máy hút bụi Dyson V12 Detect Slim Fluffy (SV46FF2)",
    note: "Yahoo! ¥49,800 − 10,004pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥36,796 → chênh lệch ¥38,700 − ¥36,796 = +¥1,904; còn 372 chiếc.",
    oldPrice: 46980,
    newPrice: 46980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "5025155139349",
    image: "images/5025155139349.jpg",
    buybackPrice: 38700,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 36796,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49800, url: "", affiliateUrl: "https://yahoo.jp/nidtaR" },
      { name: "楽天市場", price: 46980, url: "", affiliateUrl: "https://a.r10.to/hgTOUD" },
      { name: "Amazon.co.jp", price: 49999, url: "https://www.amazon.co.jp/dp/B0HHN8HTLL", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-0085126694722-20261219",
    store: "3 sàn",
    category: "camera",
    title: "Ống kính Sigma 50-120mm F2.8 DC OS Canon RF",
    note: "Yahoo! ¥114,894 − 22,771pt (21.7%) − coupon ¥1,500 = giá hiệu quả ¥90,623 → chênh lệch ¥90,000 − ¥90,623 = −¥623; đặt trước, giao 4–5 tháng.",
    oldPrice: 113850,
    newPrice: 113850,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126694722",
    image: "images/0085126694722.jpg",
    buybackPrice: 90000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 90623,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 114894, url: "", affiliateUrl: "https://yahoo.jp/s8daMyM" },
      { name: "楽天市場", price: 114894, url: "", affiliateUrl: "https://a.r10.to/hP6kCa" },
      { name: "Amazon.co.jp", price: 113850, url: "https://www.amazon.co.jp/dp/B0HN73ZDB8", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-0085126694654-20261219",
    store: "3 sàn",
    category: "camera",
    title: "Ống kính Sigma 50-120mm F2.8 DC OS Sony E",
    note: "Yahoo! ¥114,894 − 22,771pt (21.7%) − coupon ¥1,500 = giá hiệu quả ¥90,623 → chênh lệch ¥90,000 − ¥90,623 = −¥623; đặt trước, giao 3–4 tháng.",
    oldPrice: 113850,
    newPrice: 113850,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126694654",
    image: "images/0085126694654.jpg",
    buybackPrice: 90000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 90623,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 114894, url: "", affiliateUrl: "https://yahoo.jp/W7UzRQ" },
      { name: "楽天市場", price: 114894, url: "", affiliateUrl: "https://a.r10.to/h8zhfo" },
      { name: "Amazon.co.jp", price: 113850, url: "https://www.amazon.co.jp/dp/B0HN73Y63G", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-0753759352134-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Garmin vivoactive 6 Pink Dawn",
    note: "Yahoo! ¥46,740 − 9,388pt (22%) − coupon ¥1,500 = giá hiệu quả ¥35,852 → chênh lệch ¥37,500 − ¥35,852 = +¥1,648; còn hàng.",
    oldPrice: 42491,
    newPrice: 42491,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759352134",
    image: "images/0753759352134.jpg",
    buybackPrice: 37500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35852,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 46740, url: "", affiliateUrl: "https://yahoo.jp/pjFijX" },
      { name: "楽天市場", price: 43000, url: "", affiliateUrl: "https://a.r10.to/hYXilC" },
      { name: "Amazon.co.jp", price: 42491, url: "https://www.amazon.co.jp/dp/B0F2HX7MLK", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4573535366683-20261219",
    store: "3 sàn",
    category: "appliances",
    title: "Máy lọc không khí Daikin MCK555AKS-W (mẫu riêng K's Denki)",
    note: "Yahoo! ¥47,080 − 9,458pt (22%) − coupon ¥1,500 = giá hiệu quả ¥36,122 → chênh lệch ¥40,500 − ¥36,122 = +¥4,378; còn 59 chiếc.",
    oldPrice: 47080,
    newPrice: 47080,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4573535366683",
    image: "images/4573535366683.jpg",
    buybackPrice: 40500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 36122,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 47080, url: "", affiliateUrl: "https://yahoo.jp/rstJWv" },
      { name: "楽天市場", price: 47080, url: "", affiliateUrl: "https://a.r10.to/hYDsx3" },
      { name: "Amazon.co.jp", price: 51300, url: "https://www.amazon.co.jp/dp/B0HS3MC54N", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-6932554471224-20261219",
    store: "3 sàn",
    category: "pc",
    title: "Xiaomi Pad 8 Pro 11.2\" 12GB/512GB xám (Matte Glass)",
    note: "Yahoo! ¥106,200 − 21,335pt (22%) − coupon ¥1,500 (chưa nhận) = giá hiệu quả ¥83,365 → chênh lệch ¥82,000 − ¥83,365 = −¥1,365; còn hàng.",
    oldPrice: 106200,
    newPrice: 106200,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "6932554471224",
    image: "images/6932554471224.jpg",
    buybackPrice: 82000,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 83365,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 106200, url: "", affiliateUrl: "https://yahoo.jp/TGv3ku" },
      { name: "楽天市場", price: 106200, url: "", affiliateUrl: "https://a.r10.to/h5pJ9L" },
      { name: "Amazon.co.jp", price: 139800, url: "https://www.amazon.co.jp/dp/B0GKFDDR81", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-0085126666651-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 20-60mm F2.8-4 DG Sony E",
    note: "Yahoo! ¥119,890 − 23,456pt (21.4%) − coupon ¥1,500 = giá hiệu quả ¥94,934 → chênh lệch ¥94,000 − ¥94,934 = −¥934; đặt trước, giao 4–5 tháng.",
    oldPrice: 111955,
    newPrice: 111955,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126666651",
    image: "images/0085126666651.jpg",
    buybackPrice: 94000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 94934,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 119890, url: "", affiliateUrl: "https://yahoo.jp/WbvXjph" },
      { name: "楽天市場", price: 111955, url: "", affiliateUrl: "https://a.r10.to/hgS8Y8" }
    ]
  },
  {
    id: "deal-4549292205053-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Canon EOS R50 kit đôi zoom đen",
    note: "Yahoo! ¥140,200 − 22,323pt (17.3%) − coupon ¥1,500 = giá hiệu quả ¥116,377 → chênh lệch ¥113,100 − ¥116,377 = −¥3,277; còn 4 chiếc.",
    oldPrice: 132700,
    newPrice: 132700,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292205053",
    image: "images/4549292205053.jpg",
    buybackPrice: 113100,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 116377,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 140200, url: "", affiliateUrl: "https://yahoo.jp/WzSkTJW" },
      { name: "楽天市場", price: 132700, url: "", affiliateUrl: "https://a.r10.to/hRoPSl" }
    ]
  },
  {
    id: "deal-4550719429679-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Panasonic LUMIX S PRO 70-200mm F4 O.I.S.",
    note: "Yahoo! ¥204,862 − 27,084pt (14.3%) − coupon ¥1,500 = giá hiệu quả ¥176,278 → chênh lệch ¥167,000 − ¥176,278 = −¥9,278; còn 1 chiếc.",
    oldPrice: 199816,
    newPrice: 199816,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719429679",
    image: "images/4550719429679.jpg",
    buybackPrice: 167000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 176278,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 204862, url: "", affiliateUrl: "https://yahoo.jp/Rka_y4" },
      { name: "楽天市場", price: 199816, url: "", affiliateUrl: "https://a.r10.to/hFTytE" }
    ]
  },
  {
    id: "deal-4550719169216-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Technics EAH-A1000-K đen",
    note: "Yahoo! ¥59,944 − 8,771pt (16%) − coupon ¥1,500 = giá hiệu quả ¥49,673 → chênh lệch ¥49,000 − ¥49,673 = −¥673; còn 27 chiếc.",
    oldPrice: 59944,
    newPrice: 59944,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4550719169216",
    image: "images/4550719169216.jpg",
    buybackPrice: 49000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 49673,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 59944, url: "", affiliateUrl: "https://yahoo.jp/5ot6VuU" },
      { name: "楽天市場", price: 59944, url: "", affiliateUrl: "https://a.r10.to/h5fDXZ" }
    ]
  },
  {
    id: "deal-4548736174344-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa sau Sony BRAVIA Theatre Rear 9 (SA-RS9)",
    note: "Yahoo! ¥79,800 − 16,031pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥58,769 → chênh lệch ¥60,000 − ¥58,769 = +¥1,231; đặt trước, giao khoảng 4 tuần.",
    oldPrice: 79800,
    newPrice: 79800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736174344",
    image: "images/4548736174344.jpg",
    buybackPrice: 60000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 58769,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 79800, url: "", affiliateUrl: "https://yahoo.jp/oognti" },
      { name: "楽天市場", price: 79800, url: "", affiliateUrl: "https://a.r10.to/hPtPtO" }
    ]
  },
  {
    id: "deal-4573535366225-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí Daikin MCK705AKS-W (mẫu riêng K's Denki)",
    note: "Yahoo! ¥62,480 − 12,552pt (22%) − coupon ¥1,500 = giá hiệu quả ¥48,428 → chênh lệch ¥47,000 − ¥48,428 = −¥1,428; còn 11 chiếc.",
    oldPrice: 62480,
    newPrice: 62480,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4573535366225",
    image: "images/4573535366225.jpg",
    buybackPrice: 47000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 48428,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 62480, url: "", affiliateUrl: "https://yahoo.jp/oC7wF5" },
      { name: "楽天市場", price: 62480, url: "", affiliateUrl: "https://a.r10.to/hPnzph" }
    ]
  },
  {
    id: "deal-4988028514760-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Màn hình ô tô Pioneer carrozzeria DMH-SZ500",
    note: "Yahoo! ¥46,800 − 9,401pt (22%) − coupon ¥3,000 = giá hiệu quả ¥34,399 → chênh lệch ¥36,300 − ¥34,399 = +¥1,901; còn 80 chiếc.",
    oldPrice: 43720,
    newPrice: 43720,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028514760",
    image: "images/4988028514760.jpg",
    buybackPrice: 36300,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 34399,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 46800, url: "", affiliateUrl: "https://yahoo.jp/SYyJ3A" },
      { name: "楽天市場", price: 43720, url: "", affiliateUrl: "https://a.r10.to/h5okYz" }
    ]
  },
  {
    id: "deal-0753759356460-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Garmin Venu X1 đen",
    note: "Yahoo! ¥97,200 − 15,993pt (18%) − coupon ¥9,720 (chưa nhận) = giá hiệu quả ¥71,487 → chênh lệch ¥73,000 − ¥71,487 = +¥1,513; còn ít hàng.",
    oldPrice: 88282,
    newPrice: 88282,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759356460",
    image: "images/0753759356460.jpg",
    buybackPrice: 73000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 71487,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 97200, url: "", affiliateUrl: "https://yahoo.jp/S-KxBC" },
      { name: "楽天市場", price: 88282, url: "", affiliateUrl: "https://a.r10.to/TCjYnf" }
    ]
  },
  {
    id: "deal-4549980852361-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy cạo râu Panasonic Lamdash Pro6 ES-L690U-K",
    note: "Yahoo! ¥72,251 − 12,543pt (19%) − coupon ¥10,000 (chưa nhận) = giá hiệu quả ¥49,708 → chênh lệch ¥49,600 − ¥49,708 = −¥108; còn 12 chiếc.",
    oldPrice: 56997,
    newPrice: 56997,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4549980852361",
    image: "images/4549980852361.jpg",
    buybackPrice: 49600,
    buybackShop: "買取楽園",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 49708,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 72251, url: "", affiliateUrl: "https://yahoo.jp/NeVG6Fw" },
      { name: "楽天市場", price: 56997, url: "", affiliateUrl: "https://a.r10.to/hguGfS" }
    ]
  },
  {
    id: "deal-4547410440799-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Ống nhòm Fujinon Hyper-Clarity HC 10x42",
    note: "Yahoo! ¥94,820 − 19,050pt (22%) − coupon ¥1,500 = giá hiệu quả ¥74,270 → chênh lệch ¥74,500 − ¥74,270 = +¥230; hàng đặt trước.",
    oldPrice: 94820,
    newPrice: 94820,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410440799",
    image: "images/4547410440799.jpg",
    buybackPrice: 74500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 74270,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 94820, url: "", affiliateUrl: "https://yahoo.jp/pyfuw5" },
      { name: "楽天市場", price: 94820, url: "", affiliateUrl: "https://a.r10.to/hPRhAH" }
    ]
  },
  {
    id: "deal-0840080548203-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Amazon Kindle Paperwhite Signature Edition 32GB graphite",
    note: "Yahoo! ¥44,980 − 5,353pt (13%) − coupon ¥1,500 = giá hiệu quả ¥38,127 → chênh lệch ¥39,600 − ¥38,127 = +¥1,473; đặt trước, giao trong 1 tháng.",
    oldPrice: 44980,
    newPrice: 44980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0840080548203",
    image: "images/0840080548203.jpg",
    buybackPrice: 39600,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 38127,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 44980, url: "", affiliateUrl: "https://yahoo.jp/v_ZGrN" },
      { name: "楽天市場", price: 44980, url: "", affiliateUrl: "https://a.r10.to/hgnK8J" },
      { name: "Amazon.co.jp", price: 44980, url: "https://www.amazon.co.jp/dp/B0GV61RZK8", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4547410455465-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Fujifilm XF33mm F1.4 R LM WR",
    note: "Yahoo! ¥114,000 − 22,648pt (21.7%) − coupon ¥1,500 = giá hiệu quả ¥89,852 → chênh lệch ¥89,100 − ¥89,852 = −¥752; đặt trước, giao 1–2 tháng.",
    oldPrice: 113895,
    newPrice: 113895,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410455465",
    image: "images/4547410455465.jpg",
    buybackPrice: 89100,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 89852,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 114000, url: "", affiliateUrl: "https://yahoo.jp/nWZfNj" },
      { name: "楽天市場", price: 113895, url: "", affiliateUrl: "https://a.r10.to/h5h6cZ" }
    ]
  },
  {
    id: "deal-4548736170100-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony FE 16mm F1.8 G",
    note: "Yahoo! ¥123,886 − 24,004pt (21.2%) − coupon ¥1,500 = giá hiệu quả ¥98,382 → chênh lệch ¥97,100 − ¥98,382 = −¥1,282; còn ít hàng.",
    oldPrice: 123886,
    newPrice: 123886,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736170100",
    image: "images/4548736170100.jpg",
    buybackPrice: 97100,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 98382,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 123886, url: "", affiliateUrl: "https://yahoo.jp/Y8L9Uc" },
      { name: "楽天市場", price: 123886, url: "", affiliateUrl: "https://a.r10.to/h9v7JA" }
    ]
  },
  {
    id: "deal-4549980500422-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy làm bánh mì Panasonic Bistro SD-MDX4-K đen",
    note: "Yahoo! ¥49,954 − 9,125pt (20%) − coupon ¥1,500 = giá hiệu quả ¥39,329 → chênh lệch ¥40,000 − ¥39,329 = +¥671; đặt trước, giao 5–7 ngày.",
    oldPrice: 49954,
    newPrice: 49954,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980500422",
    image: "images/4549980500422.jpg",
    buybackPrice: 40000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 39329,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49954, url: "", affiliateUrl: "https://yahoo.jp/6oawhY" },
      { name: "楽天市場", price: 49954, url: "", affiliateUrl: "https://a.r10.to/hgpeMY" }
    ]
  },
  {
    id: "deal-4550556201605-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS wish6 4GB/128GB màu lụa (キヌ)",
    note: "Yahoo! ¥48,800 − 9,803pt (22%) − coupon ¥3,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥35,997 → chênh lệch ¥37,700 − ¥35,997 = +¥1,703; còn 88 chiếc.",
    oldPrice: 48800,
    newPrice: 48800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556201605",
    image: "images/4550556201605.jpg",
    buybackPrice: 37700,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35997,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 48800, url: "", affiliateUrl: "https://yahoo.jp/V5jZ6F" },
      { name: "楽天市場", price: 48800, url: "", affiliateUrl: "https://a.r10.to/hRoPFD" }
    ]
  },
  {
    id: "deal-4549980769232-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi Panasonic MC-NX700K-W trắng",
    note: "Yahoo! ¥48,670 − 4,025pt (9%) − coupon ¥1,500 = giá hiệu quả ¥43,145 → chênh lệch ¥39,300 − ¥43,145 = −¥3,845; đặt được hàng.",
    oldPrice: 47950,
    newPrice: 47950,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980769232",
    image: "images/4549980769232.jpg",
    buybackPrice: 39300,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 43145,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 48670, url: "", affiliateUrl: "https://yahoo.jp/UkiGbV" },
      { name: "楽天市場", price: 47950, url: "", affiliateUrl: "https://a.r10.to/hFBsFg" }
    ]
  },
  {
    id: "deal-6932554497613-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Xiaomi 17T Pro 12GB/256GB xanh đậm (ディープブルー)",
    note: "Yahoo! ¥119,800 − 23,445pt (21.4%) − coupon ¥1,500 = giá hiệu quả ¥94,855 → chênh lệch ¥92,500 − ¥94,855 = −¥2,355; còn 63 chiếc.",
    oldPrice: 119800,
    newPrice: 119800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "6932554497613",
    image: "images/6932554497613.jpg",
    buybackPrice: 92500,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 94855,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 119800, url: "", affiliateUrl: "https://yahoo.jp/ygYMZG" },
      { name: "楽天市場", price: 121627, url: "", affiliateUrl: "https://a.r10.to/h5fDt7" }
    ]
  },
  {
    id: "deal-6932554497897-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Xiaomi 17T Pro 12GB/256GB tím đậm (ディープバイオレット)",
    note: "Yahoo! ¥119,800 − 23,445pt (21.4%) − coupon ¥1,500 = giá hiệu quả ¥94,855 → chênh lệch ¥92,500 − ¥94,855 = −¥2,355; còn 180 chiếc.",
    oldPrice: 119800,
    newPrice: 119800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "6932554497897",
    image: "images/6932554497897.jpg",
    buybackPrice: 92500,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 94855,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 119800, url: "", affiliateUrl: "https://yahoo.jp/WBRP67h" },
      { name: "楽天市場", price: 121627, url: "", affiliateUrl: "https://a.r10.to/hPA24e" }
    ]
  },
  {
    id: "deal-6932554470647-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Xiaomi 17T Pro 12GB/256GB đen",
    note: "Yahoo! ¥119,800 − 23,445pt (21.4%) − coupon ¥1,500 = giá hiệu quả ¥94,855 → chênh lệch ¥92,500 − ¥94,855 = −¥2,355; còn 27 chiếc.",
    oldPrice: 119800,
    newPrice: 119800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "6932554470647",
    image: "images/6932554470647.jpg",
    buybackPrice: 92500,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 94855,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T09:45:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 119800, url: "", affiliateUrl: "https://yahoo.jp/zPgXXt" },
      { name: "楽天市場", price: 121627, url: "", affiliateUrl: "https://a.r10.to/hPHYyt" }
    ]
  },
  {
    id: "deal-4951272037293-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm Dainichi HD-LX1226 màu rêu xám",
    note: "Yahoo! ¥40,184 − 8,071pt (22%) − coupon ¥5,000 (chưa nhận) − coupon shop ¥1,500 = giá hiệu quả ¥25,613 → chênh lệch ¥29,700 − ¥25,613 = +¥4,087; đặt được hàng.",
    oldPrice: 40184,
    newPrice: 40184,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4951272037293",
    image: "images/4951272037293.jpg",
    buybackPrice: 29700,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25613,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 40184, url: "", affiliateUrl: "https://yahoo.jp/s5Eq8g" },
      { name: "楽天市場", price: 40184, url: "", affiliateUrl: "https://a.r10.to/hYPhjf" }
    ]
  },
  {
    id: "deal-4951272037286-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm Dainichi HD-LX1226 màu trắng tuyết",
    note: "Yahoo! ¥40,184 − 8,071pt (22%) − coupon ¥5,000 (chưa nhận) − coupon shop ¥1,500 = giá hiệu quả ¥25,613 → chênh lệch ¥29,700 − ¥25,613 = +¥4,087; đặt được hàng.",
    oldPrice: 40184,
    newPrice: 40184,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4951272037286",
    image: "images/4951272037286.jpg",
    buybackPrice: 29700,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25613,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 40184, url: "", affiliateUrl: "https://yahoo.jp/xFSk-t" },
      { name: "楽天市場", price: 40184, url: "", affiliateUrl: "https://a.r10.to/hYNxqh" }
    ]
  },
  {
    id: "deal-0753759362706-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Garmin Venu 4 41mm Lunar Gold/Bone",
    note: "Yahoo! ¥69,800 − 14,022pt (22%) − coupon ¥1,500 = giá hiệu quả ¥54,278 → chênh lệch ¥54,500 − ¥54,278 = +¥222; còn hàng.",
    oldPrice: 65227,
    newPrice: 65227,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759362706",
    image: "images/0753759362706.jpg",
    buybackPrice: 54500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 54278,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 69800, url: "", affiliateUrl: "https://yahoo.jp/tP8BD4" },
      { name: "楽天市場", price: 65227, url: "", affiliateUrl: "https://a.r10.to/hPIf6p" }
    ]
  },
  {
    id: "deal-4571137587307-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Ống nhòm Nikon Monarch 5 20x56",
    note: "Yahoo! ¥83,000 − 16,674pt (22%) − coupon ¥1,500 = giá hiệu quả ¥64,826 → chênh lệch ¥65,500 − ¥64,826 = +¥674; đặt trước, giao 1–2 tuần.",
    oldPrice: 80980,
    newPrice: 80980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4571137587307",
    image: "images/4571137587307.jpg",
    buybackPrice: 65500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 64826,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 83000, url: "", affiliateUrl: "https://yahoo.jp/9gmUXo" },
      { name: "楽天市場", price: 80980, url: "", affiliateUrl: "https://a.r10.to/h9z4DX" }
    ]
  },
  {
    id: "deal-4969929259639-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa soundbar Bose Smart Ultra đen",
    note: "Yahoo! ¥75,800 − 9,026pt (13%) − coupon ¥1,500 = giá hiệu quả ¥65,274 → chênh lệch ¥60,100 − ¥65,274 = −¥5,174; còn 136 chiếc.",
    oldPrice: 75800,
    newPrice: 75800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4969929259639",
    image: "images/4969929259639.jpg",
    buybackPrice: 60100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 65274,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 75800, url: "", affiliateUrl: "https://yahoo.jp/VNBcDiJ" },
      { name: "楽天市場", price: 75800, url: "", affiliateUrl: "https://a.r10.to/hPu7th" }
    ]
  },
  {
    id: "deal-4960371006802-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 17-70mm F/2.8 Di III-A VC RXD Fuji X (kèm lọc kính Hakuba bản Joshin)",
    note: "Yahoo! ¥82,342 − 16,540pt (22%) − coupon ¥1,500 = giá hiệu quả ¥64,302 → chênh lệch ¥65,000 − ¥64,302 = +¥698; hàng đặt trước.",
    oldPrice: 75209,
    newPrice: 75209,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006802",
    image: "images/4960371006802.jpg",
    buybackPrice: 65000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 64302,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 82342, url: "", affiliateUrl: "https://yahoo.jp/uT_JvH" },
      { name: "楽天市場", price: 75209, url: "", affiliateUrl: "https://a.r10.to/hgvCFX" }
    ]
  },
  {
    id: "deal-4549980888285-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Panasonic LUMIX DC-G99M2 body",
    note: "Yahoo! ¥91,800 − 9,262pt (11%) − coupon ¥1,500 = giá hiệu quả ¥81,038 → chênh lệch ¥81,000 − ¥81,038 = −¥38; còn ít hàng.",
    oldPrice: 91800,
    newPrice: 91800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980888285",
    image: "images/4549980888285.jpg",
    buybackPrice: 81000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 81038,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 91800, url: "", affiliateUrl: "https://yahoo.jp/xFxjZv" },
      { name: "楽天市場", price: 93799, url: "", affiliateUrl: "https://a.r10.to/hPtxXr" }
    ]
  },
  {
    id: "deal-4550719152676-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đầu ghi Blu-ray Panasonic DIGA DMR-4T405 4TB",
    note: "Yahoo! ¥151,577 − 23,159pt (16.6%) − coupon ¥1,500 = giá hiệu quả ¥126,918 → chênh lệch ¥120,000 − ¥126,918 = −¥6,918; còn 5 chiếc.",
    oldPrice: 145055,
    newPrice: 145055,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719152676",
    image: "images/4550719152676.jpg",
    buybackPrice: 120000,
    buybackShop: "買取楽園",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 126918,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 151577, url: "", affiliateUrl: "https://yahoo.jp/UAr-gK" },
      { name: "楽天市場", price: 145055, url: "", affiliateUrl: "https://a.r10.to/h5tXs5" }
    ]
  },
  {
    id: "deal-4550556122146-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi Sharp AQUOS 4K 4T-C55GL1 55 inch",
    note: "Yahoo! ¥121,660 − 9,322pt (8.3%) − coupon ¥1,500 = giá hiệu quả ¥110,838 → chênh lệch ¥90,000 − ¥110,838 = −¥20,838; còn 26 chiếc.",
    oldPrice: 118280,
    newPrice: 118280,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556122146",
    image: "images/4550556122146.jpg",
    buybackPrice: 90000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 110838,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 121660, url: "", affiliateUrl: "https://yahoo.jp/Z2Cm_f" },
      { name: "楽天市場", price: 118280, url: "", affiliateUrl: "https://a.r10.to/hkgVLL" }
    ]
  },
  {
    id: "deal-4549804986500-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Webcam 360° SOURCENEXT KAIGIO CAM360 đen",
    note: "Yahoo! ¥90,671 − 18,215pt (22%) − coupon ¥1,500 = giá hiệu quả ¥70,956 → chênh lệch ¥71,200 − ¥70,956 = +¥244; hàng đặt trước.",
    oldPrice: 90669,
    newPrice: 90669,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549804986500",
    image: "images/4549804986500.jpg",
    buybackPrice: 71200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 70956,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 90671, url: "", affiliateUrl: "https://yahoo.jp/oAfUtU" },
      { name: "楽天市場", price: 90669, url: "", affiliateUrl: "https://a.r10.to/hPIf0n" }
    ]
  },
  {
    id: "deal-4549980782132-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy rửa bát Panasonic NP-TA5-W trắng",
    note: "Yahoo! ¥71,933 − 9,872pt (15%) − coupon ¥1,500 = giá hiệu quả ¥60,561 → chênh lệch ¥59,200 − ¥60,561 = −¥1,361; đặt trước, giao 5–7 ngày.",
    oldPrice: 71500,
    newPrice: 71500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980782132",
    image: "images/4549980782132.jpg",
    buybackPrice: 59200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 60561,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 71933, url: "", affiliateUrl: "https://yahoo.jp/RcVCqBk" },
      { name: "楽天市場", price: 71500, url: "", affiliateUrl: "https://a.r10.to/h5CMJw" }
    ]
  },
  {
    id: "deal-0730143318280-20261219",
    store: "2 sàn",
    category: "pc",
    title: "CPU AMD Ryzen 7 9850X3D BOX",
    note: "Yahoo! ¥81,800 − 16,433pt (22%) − coupon ¥1,500 = giá hiệu quả ¥63,867 → chênh lệch ¥63,400 − ¥63,867 = −¥467; còn 99 chiếc.",
    oldPrice: 80229,
    newPrice: 80229,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0730143318280",
    image: "images/0730143318280.jpg",
    buybackPrice: 63400,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 63867,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 81800, url: "", affiliateUrl: "https://yahoo.jp/zzFyDP" },
      { name: "楽天市場", price: 80229, url: "", affiliateUrl: "https://a.r10.to/hgMBfe" }
    ]
  },
  {
    id: "deal-4549292242195-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in đa chức năng laser màu A4 Canon MF663CDW trắng",
    note: "Yahoo! ¥57,799 − 11,610pt (22%) − coupon ¥1,500 = giá hiệu quả ¥44,689 → chênh lệch ¥46,500 − ¥44,689 = +¥1,811; đặt được hàng.",
    oldPrice: 55800,
    newPrice: 55800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292242195",
    image: "images/4549292242195.jpg",
    buybackPrice: 46500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 44689,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 57799, url: "", affiliateUrl: "https://yahoo.jp/oGeFS9" },
      { name: "楽天市場", price: 55800, url: "", affiliateUrl: "https://a.r10.to/h9zi4i" }
    ]
  },
  {
    id: "deal-4969929261311-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Bose QuietComfort Ultra Headphones 2nd Gen đen",
    note: "Yahoo! ¥50,490 − 10,143pt (22%) − coupon ¥4,000 (chưa nhận, hạn 20/12 0:00) − coupon ¥1,500 = giá hiệu quả ¥34,847 → chênh lệch ¥41,200 − ¥34,847 = +¥6,353; đặt được hàng.",
    oldPrice: 43500,
    newPrice: 43500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4969929261311",
    image: "images/4969929261311.jpg",
    buybackPrice: 41200,
    buybackShop: "ハチ買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 34847,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 50490, url: "", affiliateUrl: "https://yahoo.jp/sinAJ2t" },
      { name: "楽天市場", price: 43500, url: "", affiliateUrl: "https://a.r10.to/h8zbCz" }
    ]
  },
  {
    id: "deal-4550556208314-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng kiêm nướng Sharp RE-WF187-W 18L trắng (mẫu 2026)",
    note: "Yahoo! ¥33,182 − 6,663pt (22%) − coupon ¥1,500 = giá hiệu quả ¥25,019 → chênh lệch ¥28,000 − ¥25,019 = +¥2,981; đặt được, giao 24–26/12.",
    oldPrice: 33182,
    newPrice: 33182,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550556208314",
    image: "images/4550556208314.jpg",
    buybackPrice: 28000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25019,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33182, url: "", affiliateUrl: "https://yahoo.jp/7-ARgV" },
      { name: "楽天市場", price: 34446, url: "", affiliateUrl: "https://a.r10.to/hgHMMK" }
    ]
  },
  {
    id: "deal-4550556209786-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng kiêm nướng Sharp RE-WF237-W 23L trắng (mẫu 2026)",
    note: "Yahoo! ¥40,273 − 8,089pt (22%) − coupon ¥1,500 = giá hiệu quả ¥30,684 → chênh lệch ¥33,300 − ¥30,684 = +¥2,616; đặt được, giao 24–26/12.",
    oldPrice: 40273,
    newPrice: 40273,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550556209786",
    image: "images/4550556209786.jpg",
    buybackPrice: 33300,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 30684,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 40273, url: "", affiliateUrl: "https://yahoo.jp/YG3it3" },
      { name: "楽天市場", price: 42187, url: "", affiliateUrl: "https://a.r10.to/hPRb6l" }
    ]
  },
  {
    id: "deal-4550556209793-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng kiêm nướng Sharp RE-WF237-B 23L đen (mẫu 2026)",
    note: "Yahoo! ¥40,273 − 8,089pt (22%) − coupon ¥1,500 = giá hiệu quả ¥30,684 → chênh lệch ¥33,300 − ¥30,684 = +¥2,616; đặt được, giao 24–26/12.",
    oldPrice: 40273,
    newPrice: 40273,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550556209793",
    image: "images/4550556209793.jpg",
    buybackPrice: 33300,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 30684,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 40273, url: "", affiliateUrl: "https://yahoo.jp/yyBa-z" },
      { name: "楽天市場", price: 43259, url: "", affiliateUrl: "https://a.r10.to/hR1e09" }
    ]
  },
  {
    id: "deal-4974305230409-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm áp suất IH Zojirushi NW-NB18-BZ 1 thăng đen",
    note: "Yahoo! ¥69,800 − 6,408pt (10%) − coupon ¥1,500 = giá hiệu quả ¥61,892 → chênh lệch ¥63,000 − ¥61,892 = +¥1,108; còn 31 chiếc.",
    oldPrice: 69800,
    newPrice: 69800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305230409",
    image: "images/4974305230409.jpg",
    buybackPrice: 63000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 61892,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 69800, url: "", affiliateUrl: "https://yahoo.jp/UzPpFA" },
      { name: "楽天市場", price: 69800, url: "", affiliateUrl: "https://a.r10.to/hPu7U4" }
    ]
  },
  {
    id: "deal-4549980974766-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đầu phát Blu-ray Panasonic DP-UB45S-K đen (kèm bảo hành dài)",
    note: "Yahoo! ¥40,480 − 8,132pt (22%) − coupon ¥1,500 = giá hiệu quả ¥30,848 → chênh lệch ¥32,350 − ¥30,848 = +¥1,502; đặt được (nếu phải đặt trước thì giao từ cuối 01/2027).",
    oldPrice: 40480,
    newPrice: 40480,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980974766",
    image: "images/4549980974766.jpg",
    buybackPrice: 32350,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 30848,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 40480, url: "", affiliateUrl: "https://yahoo.jp/QJXbAM" },
      { name: "楽天市場", price: 40480, url: "", affiliateUrl: "https://a.r10.to/hPHlgI" }
    ]
  },
  {
    id: "deal-4960371007014-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 25-200mm F/2.8-5.6 Di III VXD G2 Sony E",
    note: "Yahoo! ¥98,500 − 8,147pt (9%) − coupon ¥1,500 = giá hiệu quả ¥88,853 → chênh lệch ¥88,500 − ¥88,853 = −¥353; còn 16 chiếc.",
    oldPrice: 98500,
    newPrice: 98500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371007014",
    image: "images/4960371007014.jpg",
    buybackPrice: 88500,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 88853,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:20:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 98500, url: "", affiliateUrl: "https://yahoo.jp/r_ad2m" },
      { name: "楽天市場", price: 101992, url: "", affiliateUrl: "https://a.r10.to/hgGLBL" }
    ]
  },
  {
    id: "deal-4974305232427-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng kiêm nướng Zojirushi EU-FC23-BM đen (kèm bảo hành dài)",
    note: "Yahoo! ¥42,622 − 8,561pt (22%) − coupon ¥2,100 (chưa nhận, hạn 20/12 0:00) = giá hiệu quả ¥31,961 → chênh lệch ¥35,000 − ¥31,961 = +¥3,039; đặt được hàng.",
    oldPrice: 39199,
    newPrice: 39199,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305232427",
    image: "images/4974305232427.jpg",
    buybackPrice: 35000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 31961,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 42622, url: "", affiliateUrl: "https://yahoo.jp/YrP5BX" },
      { name: "楽天市場", price: 39199, url: "", affiliateUrl: "https://a.r10.to/h8DZwv" }
    ]
  },
  {
    id: "deal-0085126207694-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 10-18mm F2.8 DC DN L-mount",
    note: "Yahoo! ¥97,357 − 19,557pt (22%) − coupon ¥1,500 = giá hiệu quả ¥76,300 → chênh lệch ¥76,000 − ¥76,300 = −¥300; đặt trước, giao 1–2 tuần.",
    oldPrice: 97357,
    newPrice: 97357,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126207694",
    image: "images/0085126207694.jpg",
    buybackPrice: 76000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 76300,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 97357, url: "", affiliateUrl: "https://yahoo.jp/zGHk-Y" },
      { name: "楽天市場", price: 97357, url: "", affiliateUrl: "https://a.r10.to/hPmKgt" }
    ]
  },
  {
    id: "deal-4960371006826-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 20-40mm F/2.8 Di III VXD Sony E",
    note: "Yahoo! ¥87,919 − 17,661pt (22%) − coupon ¥1,500 = giá hiệu quả ¥68,758 → chênh lệch ¥68,900 − ¥68,758 = +¥142; đặt trước, giao từ cuối 01/2027.",
    oldPrice: 81069,
    newPrice: 81069,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006826",
    image: "images/4960371006826.jpg",
    buybackPrice: 68900,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 68758,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 87919, url: "", affiliateUrl: "https://yahoo.jp/PSu2N6" },
      { name: "楽天市場", price: 81069, url: "", affiliateUrl: "https://a.r10.to/hggc7M" }
    ]
  },
  {
    id: "deal-4550556127097-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi OLED 4K Sharp AQUOS 4T-C55GQ3 55 inch",
    note: "Yahoo! ¥153,759 − 2,933pt (2%) − coupon ¥1,500 = giá hiệu quả ¥149,326 → chênh lệch ¥117,000 − ¥149,326 = −¥32,326; còn 1 chiếc.",
    oldPrice: 153759,
    newPrice: 153759,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556127097",
    image: "images/4550556127097.jpg",
    buybackPrice: 117000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 149326,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 153759, url: "", affiliateUrl: "https://yahoo.jp/TvCBWQ" },
      { name: "楽天市場", price: 159800, url: "", affiliateUrl: "https://a.r10.to/hPgA5G" }
    ]
  },
  {
    id: "deal-4548736147812-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe monitor Sony MDR-MV1",
    note: "Yahoo! ¥44,880 − 9,016pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥30,864 → chênh lệch ¥32,800 − ¥30,864 = +¥1,936; còn 452 chiếc.",
    oldPrice: 43000,
    newPrice: 43000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736147812",
    image: "images/4548736147812.jpg",
    buybackPrice: 32800,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 30864,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 44880, url: "", affiliateUrl: "https://yahoo.jp/RU_3v7" },
      { name: "楽天市場", price: 43000, url: "", affiliateUrl: "https://a.r10.to/h5Zy5z" }
    ]
  },
  {
    id: "deal-4550556148344-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi Sharp AQUOS XLED 4T-C43HP2 43 inch",
    note: "Yahoo! ¥164,616 − 10,142pt (6.6%) − coupon ¥1,500 = giá hiệu quả ¥152,974 → chênh lệch ¥117,000 − ¥152,974 = −¥35,974; còn 1 chiếc.",
    oldPrice: 164616,
    newPrice: 164616,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556148344",
    image: "images/4550556148344.jpg",
    buybackPrice: 117000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 152974,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 164616, url: "", affiliateUrl: "https://yahoo.jp/qLV-mm" },
      { name: "楽天市場", price: 171413, url: "", affiliateUrl: "https://a.r10.to/hPa5Ug" }
    ]
  },
  {
    id: "deal-4962886031461-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Radar ô tô Cellstar AR-926AW màn hình 3.97 inch",
    note: "Yahoo! ¥33,557 − 6,739pt (22%) − coupon ¥1,500 = giá hiệu quả ¥25,318 → chênh lệch ¥27,000 − ¥25,318 = +¥1,682; còn 74 chiếc.",
    oldPrice: 32500,
    newPrice: 32500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4962886031461",
    image: "images/4962886031461.jpg",
    buybackPrice: 27000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25318,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33557, url: "", affiliateUrl: "https://yahoo.jp/Y2uNsV" },
      { name: "楽天市場", price: 32500, url: "", affiliateUrl: "https://a.r10.to/hPoIk5" }
    ]
  },
  {
    id: "deal-4550719178386-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy cạo râu Panasonic Lamdash Palm In PRO ES-P690U-S",
    note: "Yahoo! ¥84,922 − 7,024pt (9%) − coupon ¥8,492 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥69,406 → chênh lệch ¥69,000 − ¥69,406 = −¥406; đặt trước, giao trong 1 tháng.",
    oldPrice: 78934,
    newPrice: 78934,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4550719178386",
    image: "images/4550719178386.jpg",
    buybackPrice: 69000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 69406,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 84922, url: "", affiliateUrl: "https://yahoo.jp/VPXFuU" },
      { name: "楽天市場", price: 78934, url: "", affiliateUrl: "https://a.r10.to/hgCOLa" }
    ]
  },
  {
    id: "deal-4549292242133-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in đa chức năng laser màu A4 Canon Satera MF665CDW (có fax)",
    note: "Yahoo! ¥62,800 − 12,616pt (22%) − coupon ¥2,500 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥47,684 → chênh lệch ¥50,000 − ¥47,684 = +¥2,316; còn 99 chiếc.",
    oldPrice: 60308,
    newPrice: 60308,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292242133",
    image: "images/4549292242133.jpg",
    buybackPrice: 50000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 47684,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 62800, url: "", affiliateUrl: "https://yahoo.jp/X2P8-o" },
      { name: "楽天市場", price: 60308, url: "", affiliateUrl: "https://a.r10.to/hF5mcC" }
    ]
  },
  {
    id: "deal-4530076132771-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Voigtländer APO-LANTHAR 50mm F3.5 Type I VM hai tông màu",
    note: "Yahoo! ¥82,180 − 6,796pt (9%) − coupon ¥1,500 = giá hiệu quả ¥73,884 → chênh lệch ¥78,000 − ¥73,884 = +¥4,116; còn 2 chiếc.",
    oldPrice: 82180,
    newPrice: 82180,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4530076132771",
    image: "images/4530076132771.jpg",
    buybackPrice: 78000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 73884,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 82180, url: "", affiliateUrl: "https://yahoo.jp/oP__sV" },
      { name: "楽天市場", price: 97920, url: "", affiliateUrl: "https://a.r10.to/hPInfJ" }
    ]
  },
  {
    id: "deal-4550556144315-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS sense9 6GB/128GB trắng",
    note: "Yahoo! ¥58,740 − 11,800pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥41,940 → chênh lệch ¥43,200 − ¥41,940 = +¥1,260; còn 85 chiếc.",
    oldPrice: 50775,
    newPrice: 50775,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556144315",
    image: "images/4550556144315.jpg",
    buybackPrice: 43200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 41940,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 58740, url: "", affiliateUrl: "https://yahoo.jp/vuNcWL" },
      { name: "楽天市場", price: 50775, url: "", affiliateUrl: "https://a.r10.to/hPi4DF" }
    ]
  },
  {
    id: "deal-4550556144285-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS sense9 6GB/128GB xanh dương",
    note: "Yahoo! ¥58,740 − 11,800pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥41,940 → chênh lệch ¥43,200 − ¥41,940 = +¥1,260; còn 166 chiếc.",
    oldPrice: 52483,
    newPrice: 52483,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556144285",
    image: "images/4550556144285.jpg",
    buybackPrice: 43200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 41940,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 58740, url: "", affiliateUrl: "https://yahoo.jp/pKZZT8" },
      { name: "楽天市場", price: 52483, url: "", affiliateUrl: "https://a.r10.to/h9v2f5" }
    ]
  },
  {
    id: "deal-4550556144292-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS sense9 6GB/128GB san hô",
    note: "Yahoo! ¥58,740 − 11,800pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥41,940 → chênh lệch ¥43,200 − ¥41,940 = +¥1,260; còn 330 chiếc.",
    oldPrice: 52824,
    newPrice: 52824,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556144292",
    image: "images/4550556144292.jpg",
    buybackPrice: 43200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 41940,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 58740, url: "", affiliateUrl: "https://yahoo.jp/9hY6YV" },
      { name: "楽天市場", price: 52824, url: "", affiliateUrl: "https://a.r10.to/h5x4Le" }
    ]
  },
  {
    id: "deal-4550556144322-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Sharp AQUOS sense9 6GB/128GB đen",
    note: "Yahoo! ¥58,740 − 11,800pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥41,940 → chênh lệch ¥43,200 − ¥41,940 = +¥1,260; còn 75 chiếc.",
    oldPrice: 50979,
    newPrice: 50979,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556144322",
    image: "images/4550556144322.jpg",
    buybackPrice: 43200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 41940,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 58740, url: "", affiliateUrl: "https://yahoo.jp/z4axrF" },
      { name: "楽天市場", price: 50979, url: "", affiliateUrl: "https://a.r10.to/h5g1kD" }
    ]
  },
  {
    id: "deal-4978877387950-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh compact Kodak PIXPRO FZ55 đỏ",
    note: "Yahoo! ¥25,080 − 5,038pt (22%) = giá hiệu quả ¥20,042 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥21,600 − ¥20,042 = +¥1,558; đặt được hàng.",
    oldPrice: 25080,
    newPrice: 25080,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4978877387950",
    image: "images/4978877387950.jpg",
    buybackPrice: 21600,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20042,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 25080, url: "", affiliateUrl: "https://yahoo.jp/UdW2zN" },
      { name: "楽天市場", price: 25390, url: "", affiliateUrl: "https://a.r10.to/hg8kjR" }
    ]
  },
  {
    id: "deal-4988028542251-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Màn hình ô tô Pioneer carrozzeria AVIC-RL523 8 inch",
    note: "Yahoo! ¥128,000 − 24,570pt (21%) − coupon ¥3,000 = giá hiệu quả ¥100,430 → chênh lệch ¥97,500 − ¥100,430 = −¥2,930; còn 99 chiếc.",
    oldPrice: 128000,
    newPrice: 128000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028542251",
    image: "images/4988028542251.jpg",
    buybackPrice: 97500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 100430,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 128000, url: "", affiliateUrl: "https://yahoo.jp/wBTDMD" },
      { name: "楽天市場", price: 129800, url: "", affiliateUrl: "https://a.r10.to/hgRimk" }
    ]
  },
  {
    id: "deal-4573525920444-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy tính bảng NEC LAVIE Tab T10 10.1 inch 4GB/128GB",
    note: "Yahoo! ¥36,800 − 7,392pt (22%) − coupon ¥3,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥26,408 → chênh lệch ¥28,200 − ¥26,408 = +¥1,792; còn 73 chiếc.",
    oldPrice: 34117,
    newPrice: 34117,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4573525920444",
    image: "images/4573525920444.jpg",
    buybackPrice: 28200,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 26408,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 36800, url: "", affiliateUrl: "https://yahoo.jp/Wffvh4" },
      { name: "楽天市場", price: 34117, url: "", affiliateUrl: "https://a.r10.to/hPi4J0" }
    ]
  },
  {
    id: "deal-4548736130623-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony FE 40mm F2.5 G",
    note: "Yahoo! ¥85,921 − 17,260pt (22%) − coupon ¥1,500 = giá hiệu quả ¥67,161 → chênh lệch ¥67,200 − ¥67,161 = +¥39; đặt trước, giao khoảng 4 tuần.",
    oldPrice: 82380,
    newPrice: 82380,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736130623",
    image: "images/4548736130623.jpg",
    buybackPrice: 67200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 67161,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 85921, url: "", affiliateUrl: "https://yahoo.jp/RtjxSp" },
      { name: "楽天市場", price: 82380, url: "", affiliateUrl: "https://a.r10.to/h88aBS" }
    ]
  },
  {
    id: "deal-4548736155718-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Sony VLOGCAM ZV-1 II đen",
    note: "Yahoo! ¥112,800 − 22,483pt (21.8%) − coupon ¥1,500 = giá hiệu quả ¥88,817 → chênh lệch ¥88,000 − ¥88,817 = −¥817; còn 88 chiếc.",
    oldPrice: 107298,
    newPrice: 107298,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736155718",
    image: "images/4548736155718.jpg",
    buybackPrice: 88000,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 88817,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 112800, url: "", affiliateUrl: "https://yahoo.jp/5VXqXy" },
      { name: "楽天市場", price: 107298, url: "", affiliateUrl: "https://a.r10.to/hgv9E2" }
    ]
  },
  {
    id: "deal-4549980878972-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đầu ghi Blu-ray Panasonic DIGA DMR-2W203 2TB",
    note: "Yahoo! ¥78,816 − 10,818pt (15%) − coupon ¥1,500 = giá hiệu quả ¥66,498 → chênh lệch ¥64,100 − ¥66,498 = −¥2,398; đặt trước, giao 5–7 ngày.",
    oldPrice: 78021,
    newPrice: 78021,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980878972",
    image: "images/4549980878972.jpg",
    buybackPrice: 64100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 66498,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T10:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 78816, url: "", affiliateUrl: "https://yahoo.jp/VSw6EN" },
      { name: "楽天市場", price: 78021, url: "", affiliateUrl: "https://a.r10.to/hPOHm0" }
    ]
  },
  {
    id: "deal-0878076001944-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Audio interface Solid State Logic SSL2 MKII",
    note: "Yahoo! ¥36,300 − 7,292pt − coupon ¥1,500 (chưa nhận) = giá hiệu quả ¥27,508 → chênh lệch ¥30,000 − ¥27,508 = +¥2,492; đặt trước, giao 3–5 ngày.",
    oldPrice: 36300,
    newPrice: 36300,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "0878076001944",
    image: "images/0878076001944.jpg",
    buybackPrice: 30000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27508,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 36300, url: "", affiliateUrl: "https://yahoo.jp/rJ_J5e" },
      { name: "楽天市場", price: 36300, url: "", affiliateUrl: "https://a.r10.to/hY9dkz" }
    ]
  },
  {
    id: "deal-6978515255687-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi không dây Dreame X1 Slim",
    note: "Yahoo! ¥35,055 − 6,084pt (19%) − coupon ¥1,500 = giá hiệu quả ¥27,471 → chênh lệch ¥30,000 − ¥27,471 = +¥2,529; còn 1 chiếc.",
    oldPrice: 34800,
    newPrice: 34800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "6978515255687",
    image: "images/6978515255687.jpg",
    buybackPrice: 30000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27471,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 35055, url: "", affiliateUrl: "https://yahoo.jp/rxV9VJm" },
      { name: "楽天市場", price: 34800, url: "", affiliateUrl: "https://a.r10.to/hFkbjK" }
    ]
  },
  {
    id: "deal-4960371006970-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 16-30mm F/2.8 Di III VXD G2 Sony E",
    note: "Yahoo! ¥122,106 − 23,760pt (21.3%) − coupon ¥1,500 = giá hiệu quả ¥96,846 → chênh lệch ¥95,000 − ¥96,846 = −¥1,846; đặt trước, giao trong 1 tháng.",
    oldPrice: 106721,
    newPrice: 106721,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006970",
    image: "images/4960371006970.jpg",
    buybackPrice: 95000,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 96846,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 122106, url: "", affiliateUrl: "https://yahoo.jp/YQwHVk" },
      { name: "楽天市場", price: 106721, url: "", affiliateUrl: "https://a.r10.to/hYPsPI" }
    ]
  },
  {
    id: "deal-4548736146563-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Sony α6700 body",
    note: "Yahoo! ¥206,792 − 32,865pt (17.3%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥168,927 → chênh lệch ¥163,500 − ¥168,927 = −¥5,427; còn ít hàng.",
    oldPrice: 194459,
    newPrice: 194459,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736146563",
    image: "images/4548736146563.jpg",
    buybackPrice: 163500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 168927,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 206792, url: "", affiliateUrl: "https://yahoo.jp/7q88Cg" },
      { name: "楽天市場", price: 194459, url: "", affiliateUrl: "https://a.r10.to/hgEtvu" }
    ]
  },
  {
    id: "deal-4550719165652-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi LCD Panasonic TV-40S60C 40 inch",
    note: "Yahoo! ¥72,600 − 14,586pt (22%) − coupon ¥1,500 = giá hiệu quả ¥56,514 → chênh lệch ¥56,000 − ¥56,514 = −¥514; đặt trước, giao trong 2 tháng.",
    oldPrice: 69935,
    newPrice: 69935,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719165652",
    image: "images/4550719165652.jpg",
    buybackPrice: 56000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 56514,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 72600, url: "", affiliateUrl: "https://yahoo.jp/UrhLx6" },
      { name: "楽天市場", price: 69935, url: "", affiliateUrl: "https://a.r10.to/hgURPb" }
    ]
  },
  {
    id: "deal-4550719155745-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi Panasonic MC-PB60JY-C ngà voi",
    note: "Yahoo! ¥23,080 − 4,635pt (22%) − coupon ¥200 (chưa nhận) = giá hiệu quả ¥18,245 → chênh lệch ¥20,000 − ¥18,245 = +¥1,755; còn 15 chiếc, giao 24–26/12.",
    oldPrice: 23080,
    newPrice: 23080,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719155745",
    image: "images/4550719155745.jpg",
    buybackPrice: 20000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 18245,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 23080, url: "", affiliateUrl: "https://yahoo.jp/Xkdhkp" },
      { name: "楽天市場", price: 25080, url: "", affiliateUrl: "https://a.r10.to/hPgRcY" }
    ]
  },
  {
    id: "deal-4904530137815-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nắp bồn cầu rửa nước ấm Toshiba Clean Wash SCS-SRA7020(N) ngà pastel",
    note: "Yahoo! ¥39,800 − 7,995pt (22%) − coupon ¥1,500 = giá hiệu quả ¥30,305 → chênh lệch ¥32,500 − ¥30,305 = +¥2,195; còn hàng.",
    oldPrice: 39800,
    newPrice: 39800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904530137815",
    image: "images/4904530137815.jpg",
    buybackPrice: 32500,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 30305,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39800, url: "", affiliateUrl: "https://yahoo.jp/W2xnJj" },
      { name: "楽天市場", price: 44352, url: "", affiliateUrl: "https://a.r10.to/h5axev" }
    ]
  },
  {
    id: "deal-4960371006727-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 70-300mm F/4.5-6.3 Di III RXD Sony E",
    note: "Yahoo! ¥56,202 − 11,290pt (22%) − coupon ¥1,500 = giá hiệu quả ¥43,412 → chênh lệch ¥43,600 − ¥43,412 = +¥188; đặt trước, giao trong 1 tháng.",
    oldPrice: 56197,
    newPrice: 56197,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006727",
    image: "images/4960371006727.jpg",
    buybackPrice: 43600,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 43412,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 56202, url: "", affiliateUrl: "https://yahoo.jp/7piLDP" },
      { name: "楽天市場", price: 56197, url: "", affiliateUrl: "https://a.r10.to/h88BzJ" }
    ]
  },
  {
    id: "deal-4550719167557-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh compact Panasonic LUMIX TX3 đen (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥129,880 − 21,285pt (17.9%) − coupon ¥7,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥101,595 → chênh lệch ¥101,000 − ¥101,595 = −¥595; còn 40 chiếc.",
    oldPrice: 123353,
    newPrice: 123353,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719167557",
    image: "images/4550719167557.jpg",
    buybackPrice: 101000,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 101595,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 129880, url: "", affiliateUrl: "https://yahoo.jp/9ifjXa" },
      { name: "楽天市場", price: 123353, url: "", affiliateUrl: "https://a.r10.to/h5x4Vq" }
    ]
  },
  {
    id: "deal-4988617536012-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy chiếu Epson LIFeSTUDIO POP EF-61G",
    note: "Yahoo! ¥91,280 − 18,337pt (22%) − coupon ¥5,000 (chưa nhận, hạn 21/12 0:00) = giá hiệu quả ¥67,943 → chênh lệch ¥71,000 − ¥67,943 = +¥3,057; đặt trước, giao 3–4 tháng.",
    oldPrice: 91280,
    newPrice: 91280,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988617536012",
    image: "images/4988617536012.jpg",
    buybackPrice: 71000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 67943,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 91280, url: "", affiliateUrl: "https://yahoo.jp/vnfSKNh" },
      { name: "楽天市場", price: 99800, url: "", affiliateUrl: "https://a.r10.to/hFkb71" }
    ]
  },
  {
    id: "deal-4960371006918-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 50-300mm F/4.5-6.3 Di III VC VXD Sony E (kèm lọc kính Hakuba bản Joshin)",
    note: "Yahoo! ¥116,256 − 22,957pt (21.6%) − coupon ¥1,500 = giá hiệu quả ¥91,799 → chênh lệch ¥90,100 − ¥91,799 = −¥1,699; còn ít hàng.",
    oldPrice: 116256,
    newPrice: 116256,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006918",
    image: "images/4960371006918.jpg",
    buybackPrice: 90100,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 91799,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 116256, url: "", affiliateUrl: "https://yahoo.jp/ueXx29" },
      { name: "楽天市場", price: 116256, url: "", affiliateUrl: "https://a.r10.to/hgJwql" }
    ]
  },
  {
    id: "deal-4550719169223-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Technics EAH-A1000-S xám bạch kim",
    note: "Yahoo! ¥59,944 − 8,771pt (16%) − coupon ¥1,500 = giá hiệu quả ¥49,673 → chênh lệch ¥49,200 − ¥49,673 = −¥473; còn 5 chiếc.",
    oldPrice: 59944,
    newPrice: 59944,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4550719169223",
    image: "images/4550719169223.jpg",
    buybackPrice: 49200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 49673,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 59944, url: "", affiliateUrl: "https://yahoo.jp/u8doH5" },
      { name: "楽天市場", price: 59944, url: "", affiliateUrl: "https://a.r10.to/hPZXeg" }
    ]
  },
  {
    id: "deal-4548736158375-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Sony ULT WEAR WH-ULT900N xám rừng",
    note: "Yahoo! ¥24,280 − 4,876pt (22%) − coupon ¥3,000 = giá hiệu quả ¥16,404 → chênh lệch ¥18,000 − ¥16,404 = +¥1,596; còn 74 chiếc.",
    oldPrice: 21980,
    newPrice: 21980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736158375",
    image: "images/4548736158375.jpg",
    buybackPrice: 18000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 16404,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 24280, url: "", affiliateUrl: "https://yahoo.jp/RgqHER" },
      { name: "楽天市場", price: 21980, url: "", affiliateUrl: "https://a.r10.to/h59pT0" }
    ]
  },
  {
    id: "deal-4549980458181-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Panasonic LUMIX S 85mm F1.8 L-mount (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥77,486 − 13,451pt (19%) − coupon ¥1,500 = giá hiệu quả ¥62,535 → chênh lệch ¥60,000 − ¥62,535 = −¥2,535; còn 1 chiếc.",
    oldPrice: 73932,
    newPrice: 73932,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980458181",
    image: "images/4549980458181.jpg",
    buybackPrice: 60000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 62535,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 77486, url: "", affiliateUrl: "https://yahoo.jp/WAmZYS" },
      { name: "楽天市場", price: 73932, url: "", affiliateUrl: "https://a.r10.to/hRAepe" }
    ]
  },
  {
    id: "deal-4545350055844-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Olympus PEN E-P7 kit đôi zoom bạc",
    note: "Yahoo! ¥101,463 − 20,383pt (22%) − coupon ¥1,500 = giá hiệu quả ¥79,580 → chênh lệch ¥78,500 − ¥79,580 = −¥1,080; còn 145 chiếc.",
    oldPrice: 98819,
    newPrice: 98819,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4545350055844",
    image: "images/4545350055844.jpg",
    buybackPrice: 78500,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 79580,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 101463, url: "", affiliateUrl: "https://yahoo.jp/ZuyUnu" },
      { name: "楽天市場", price: 98819, url: "", affiliateUrl: "https://a.r10.to/hPI3A1" }
    ]
  },
  {
    id: "deal-4549292214628-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Canon EOS R100 kit đôi zoom",
    note: "Yahoo! ¥102,085 − 12,156pt (13%) − coupon ¥1,500 = giá hiệu quả ¥88,429 → chênh lệch ¥89,000 − ¥88,429 = +¥571; còn 2 chiếc.",
    oldPrice: 102085,
    newPrice: 102085,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292214628",
    image: "images/4549292214628.jpg",
    buybackPrice: 89000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 88429,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 102085, url: "", affiliateUrl: "https://yahoo.jp/YCA48o" },
      { name: "楽天市場", price: 116600, url: "", affiliateUrl: "https://a.r10.to/hP9fJ0" }
    ]
  },
  {
    id: "deal-4974437027830-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm khử mùi Fujitsu General DAS-303V-T nâu",
    note: "Yahoo! ¥39,590 − 4,711pt (13%) − coupon ¥1,500 = giá hiệu quả ¥33,379 → chênh lệch ¥36,000 − ¥33,379 = +¥2,621; còn ít hàng.",
    oldPrice: 37348,
    newPrice: 37348,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974437027830",
    image: "images/4974437027830.jpg",
    buybackPrice: 36000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33379,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39590, url: "", affiliateUrl: "https://yahoo.jp/wRFYfG" },
      { name: "楽天市場", price: 37348, url: "", affiliateUrl: "https://a.r10.to/hg9UWy" }
    ]
  },
  {
    id: "deal-4969929261328-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Bose QuietComfort Ultra Headphones 2nd Gen trắng khói",
    note: "Yahoo! ¥50,490 − 10,143pt (22%) − coupon ¥4,000 (chưa nhận, hạn 20/12 0:00) = giá hiệu quả ¥36,347 → chênh lệch ¥41,200 − ¥36,347 = +¥4,853; còn hàng.",
    oldPrice: 46299,
    newPrice: 46299,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4969929261328",
    image: "images/4969929261328.jpg",
    buybackPrice: 41200,
    buybackShop: "ハチ買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 36347,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 50490, url: "", affiliateUrl: "https://yahoo.jp/ncgUXGS" },
      { name: "楽天市場", price: 46299, url: "", affiliateUrl: "https://a.r10.to/hPPmN1" }
    ]
  },
  {
    id: "deal-0085126585754-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 18-50mm F2.8 DC DN Fuji X (kèm lọc kính Hakuba bản Joshin)",
    note: "Yahoo! ¥70,220 − 14,106pt (22%) − coupon ¥1,500 = giá hiệu quả ¥54,614 → chênh lệch ¥55,000 − ¥54,614 = +¥386; còn ít hàng.",
    oldPrice: 63099,
    newPrice: 63099,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126585754",
    image: "images/0085126585754.jpg",
    buybackPrice: 55000,
    buybackShop: "モバイル一番",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 54614,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 70220, url: "", affiliateUrl: "https://yahoo.jp/smNX_sd" },
      { name: "楽天市場", price: 63099, url: "", affiliateUrl: "https://a.r10.to/hPzDaD" }
    ]
  },
  {
    id: "deal-4547410540208-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Fujifilm XF16-55mm F2.8 R LM WR II",
    note: "Yahoo! ¥176,000 − 13,560pt (8.3%) − coupon ¥1,500 = giá hiệu quả ¥160,940 → chênh lệch ¥158,500 − ¥160,940 = −¥2,440; còn 7 chiếc.",
    oldPrice: 171720,
    newPrice: 171720,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410540208",
    image: "images/4547410540208.jpg",
    buybackPrice: 158500,
    buybackShop: "じゃんぱら",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 160940,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 176000, url: "", affiliateUrl: "https://yahoo.jp/6qWsrg" },
      { name: "楽天市場", price: 171720, url: "", affiliateUrl: "https://a.r10.to/hg9jSm" }
    ]
  },
  {
    id: "deal-4951272037323-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm lai Dainichi HD-LXC1200E-W trắng tuyết",
    note: "Yahoo! ¥36,800 − 3,043pt (9%) − coupon ¥1,500 = giá hiệu quả ¥32,257 → chênh lệch ¥33,000 − ¥32,257 = +¥743; đặt được hàng.",
    oldPrice: 36800,
    newPrice: 36800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4951272037323",
    image: "images/4951272037323.jpg",
    buybackPrice: 33000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 32257,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 36800, url: "", affiliateUrl: "https://yahoo.jp/5LAfH7" },
      { name: "楽天市場", price: 46915, url: "", affiliateUrl: "https://a.r10.to/hYPs6D" }
    ]
  },
  {
    id: "deal-4550719178201-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng kiêm nướng Panasonic Bistro NE-BS5E-W 26L trắng",
    note: "Yahoo! ¥59,944 − 7,681pt (14%) − coupon ¥1,500 = giá hiệu quả ¥50,763 → chênh lệch ¥49,000 − ¥50,763 = −¥1,763; đặt được hàng.",
    oldPrice: 59944,
    newPrice: 59944,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719178201",
    image: "images/4550719178201.jpg",
    buybackPrice: 49000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 50763,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 59944, url: "", affiliateUrl: "https://yahoo.jp/6oS5dn" },
      { name: "楽天市場", price: 59944, url: "", affiliateUrl: "https://a.r10.to/h5ZqVe" }
    ]
  },
  {
    id: "deal-4550719178188-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng kiêm nướng Panasonic Bistro NE-BS5E-K đen",
    note: "Yahoo! ¥62,826 − 10,908pt (19%) − coupon ¥1,500 = giá hiệu quả ¥50,418 → chênh lệch ¥49,000 − ¥50,418 = −¥1,418; còn 38 chiếc.",
    oldPrice: 59944,
    newPrice: 59944,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719178188",
    image: "images/4550719178188.jpg",
    buybackPrice: 49000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 50418,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 62826, url: "", affiliateUrl: "https://yahoo.jp/SsFKW2" },
      { name: "楽天市場", price: 59944, url: "", affiliateUrl: "https://a.r10.to/hgyxP7" }
    ]
  },
  {
    id: "deal-4550556109680-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi Sharp AQUOS XLED 4T-C55GP1 55 inch mini LED (hàng vỏ hộp hạng B, chưa mở)",
    note: "Yahoo! ¥149,981 − 9,861pt (7.1%) − coupon ¥1,500 = giá hiệu quả ¥138,620 → chênh lệch ¥135,000 − ¥138,620 = −¥3,620; còn 1 chiếc, vỏ hộp móp/bẩn, máy chưa mở, bảo hành hãng 1 năm.",
    oldPrice: 149981,
    newPrice: 149981,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556109680",
    image: "images/4550556109680.jpg",
    buybackPrice: 135000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 138620,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 149981, url: "", affiliateUrl: "https://yahoo.jp/VtQfdt" },
      { name: "楽天市場", price: 180480, url: "", affiliateUrl: "https://a.r10.to/hYF7u3" }
    ]
  },
  {
    id: "deal-4988617184428-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy quét phẳng A4 Epson GT-X980",
    note: "Yahoo! ¥83,600 − 16,796pt (22%) − coupon ¥1,500 = giá hiệu quả ¥65,304 → chênh lệch ¥65,000 − ¥65,304 = −¥304; đặt trước, giao trong 30 ngày.",
    oldPrice: 82700,
    newPrice: 82700,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988617184428",
    image: "images/4988617184428.jpg",
    buybackPrice: 65000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 65304,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 83600, url: "", affiliateUrl: "https://yahoo.jp/UmtLpu" },
      { name: "楽天市場", price: 82700, url: "", affiliateUrl: "https://a.r10.to/hPIeU6" }
    ]
  },
  {
    id: "deal-4951309394573-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm gas thương mại Rinnai RR-S100GS-A (gas đô thị 13A)",
    note: "Yahoo! ¥29,480 − 2,706pt (10%) = giá hiệu quả ¥26,774 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥30,000 − ¥26,774 = +¥3,226; còn 2 chiếc.",
    oldPrice: 27890,
    newPrice: 27890,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4951309394573",
    image: "images/4951309394573.jpg",
    buybackPrice: 30000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 26774,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 29480, url: "", affiliateUrl: "https://yahoo.jp/PzViEj" },
      { name: "楽天市場", price: 27890, url: "", affiliateUrl: "https://a.r10.to/hPZt9I" }
    ]
  },
  {
    id: "deal-4580038873082-20261219",
    store: "2 sàn",
    category: "phone",
    title: "OPPO Reno15 A 8GB/128GB xanh aurora",
    note: "Yahoo! ¥52,800 − 9,168pt (19%) − coupon ¥1,500 = giá hiệu quả ¥42,132 → chênh lệch ¥42,200 − ¥42,132 = +¥68; còn 116 chiếc.",
    oldPrice: 47828,
    newPrice: 47828,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580038873082",
    image: "images/4580038873082.jpg",
    buybackPrice: 42200,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 42132,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 52800, url: "", affiliateUrl: "https://yahoo.jp/VCf8NP" },
      { name: "楽天市場", price: 47828, url: "", affiliateUrl: "https://a.r10.to/hg9yN5" }
    ]
  },
  {
    id: "deal-4580038873099-20261219",
    store: "2 sàn",
    category: "phone",
    title: "OPPO Reno15 A 128GB xanh navy",
    note: "Yahoo! ¥47,371 − 3,916pt (9%) − coupon ¥1,500 = giá hiệu quả ¥41,955 → chênh lệch ¥42,200 − ¥41,955 = +¥245; còn 6 chiếc.",
    oldPrice: 47371,
    newPrice: 47371,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580038873099",
    image: "images/4580038873099.jpg",
    buybackPrice: 42200,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 41955,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 47371, url: "", affiliateUrl: "https://yahoo.jp/pCBeeg" },
      { name: "楽天市場", price: 49616, url: "", affiliateUrl: "https://a.r10.to/h5gI2m" }
    ]
  },
  {
    id: "deal-0840268907280-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Amazon Kindle Paperwhite 16GB 2026 graphite",
    note: "Yahoo! ¥39,980 − 4,758pt (13%) − coupon ¥1,500 = giá hiệu quả ¥33,722 → chênh lệch ¥34,300 − ¥33,722 = +¥578; đặt trước, giao 1–2 tháng.",
    oldPrice: 39980,
    newPrice: 39980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0840268907280",
    image: "images/0840268907280.jpg",
    buybackPrice: 34300,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33722,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39980, url: "", affiliateUrl: "https://yahoo.jp/WFkvip" },
      { name: "楽天市場", price: 39980, url: "", affiliateUrl: "https://a.r10.to/h5lPfo" }
    ]
  },
  {
    id: "deal-4548736147041-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Sony VLOGCAM ZV-1F đen",
    note: "Yahoo! ¥75,000 − 15,067pt (22%) − coupon ¥1,500 = giá hiệu quả ¥58,433 → chênh lệch ¥58,500 − ¥58,433 = +¥67; còn 100 chiếc.",
    oldPrice: 71249,
    newPrice: 71249,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736147041",
    image: "images/4548736147041.jpg",
    buybackPrice: 58500,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 58433,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 75000, url: "", affiliateUrl: "https://yahoo.jp/zooG2J" },
      { name: "楽天市場", price: 71249, url: "", affiliateUrl: "https://a.r10.to/hg8VQV" }
    ]
  },
  {
    id: "deal-4977766814409-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in đa chức năng A3 Brother MFC-J7500CDW",
    note: "Yahoo! ¥53,980 − 4,463pt (9%) − coupon ¥1,500 = giá hiệu quả ¥48,017 → chênh lệch ¥49,100 − ¥48,017 = +¥1,083; còn 1 chiếc.",
    oldPrice: 53980,
    newPrice: 53980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4977766814409",
    image: "images/4977766814409.jpg",
    buybackPrice: 49100,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 48017,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 53980, url: "", affiliateUrl: "https://yahoo.jp/YsaTmc" },
      { name: "楽天市場", price: 56480, url: "", affiliateUrl: "https://a.r10.to/hPo52V" }
    ]
  },
  {
    id: "deal-4548736038615-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống chuyển tiêu cự Sony SEL20TC 2x",
    note: "Yahoo! ¥73,499 − 14,764pt (22%) − coupon ¥1,500 = giá hiệu quả ¥57,235 → chênh lệch ¥56,000 − ¥57,235 = −¥1,235; đặt trước, giao từ giữa 01/2027.",
    oldPrice: 63799,
    newPrice: 63799,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736038615",
    image: "images/4548736038615.jpg",
    buybackPrice: 56000,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 57235,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 73499, url: "", affiliateUrl: "https://yahoo.jp/Z5FCas" },
      { name: "楽天市場", price: 63799, url: "", affiliateUrl: "https://a.r10.to/hg3avz" }
    ]
  },
  {
    id: "deal-4549980797297-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Panasonic Technics EAH-AZ100-S bạc",
    note: "Yahoo! ¥32,670 − 6,563pt (22%) − coupon ¥2,000 (chưa nhận, hạn 20/12 0:00) = giá hiệu quả ¥24,107 → chênh lệch ¥24,500 − ¥24,107 = +¥393; còn 9 chiếc, giao 24–26/12.",
    oldPrice: 28474,
    newPrice: 28474,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4549980797297",
    image: "images/4549980797297.jpg",
    buybackPrice: 24500,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 24107,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 32670, url: "", affiliateUrl: "https://yahoo.jp/RhXz4e" },
      { name: "楽天市場", price: 28474, url: "", affiliateUrl: "https://a.r10.to/hPIQ4S" }
    ]
  },
  {
    id: "deal-4549980797280-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Panasonic Technics EAH-AZ100-K đen",
    note: "Yahoo! ¥34,427 − 8,479pt (27%) − coupon ¥1,500 = giá hiệu quả ¥24,448 → chênh lệch ¥24,500 − ¥24,448 = +¥52; còn 19 chiếc, giao 21–22/12.",
    oldPrice: 29180,
    newPrice: 29180,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4549980797280",
    image: "images/4549980797280.jpg",
    buybackPrice: 24500,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 24448,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 34427, url: "", affiliateUrl: "https://yahoo.jp/8dUhSY7" },
      { name: "楽天市場", price: 29180, url: "", affiliateUrl: "https://a.r10.to/hPnF21" }
    ]
  },
  {
    id: "deal-4550719162293-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy sấy tóc Panasonic Nanocare EH-NB70-P hồng sương",
    note: "Yahoo! ¥42,931 − 7,453pt (19%) − coupon ¥1,500 = giá hiệu quả ¥33,978 → chênh lệch ¥33,000 − ¥33,978 = −¥978; còn 140 chiếc.",
    oldPrice: 38196,
    newPrice: 38196,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4550719162293",
    image: "images/4550719162293.jpg",
    buybackPrice: 33000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33978,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 42931, url: "", affiliateUrl: "https://yahoo.jp/zBWcwF" },
      { name: "楽天市場", price: 38196, url: "", affiliateUrl: "https://a.r10.to/hPqcSQ" }
    ]
  },
  {
    id: "deal-4550719162279-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy sấy tóc Panasonic Nanocare EH-NB70-E be nhạt",
    note: "Yahoo! ¥42,931 − 7,453pt (19%) − coupon ¥1,500 = giá hiệu quả ¥33,978 → chênh lệch ¥33,000 − ¥33,978 = −¥978; còn 206 chiếc.",
    oldPrice: 37587,
    newPrice: 37587,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4550719162279",
    image: "images/4550719162279.jpg",
    buybackPrice: 33000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33978,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 42931, url: "", affiliateUrl: "https://yahoo.jp/XMrUWh" },
      { name: "楽天市場", price: 37587, url: "", affiliateUrl: "https://a.r10.to/hPzIaT" }
    ]
  },
  {
    id: "deal-4550719162286-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy sấy tóc Panasonic Nanocare EH-NB70-K đen hổ phách",
    note: "Yahoo! ¥42,931 − 7,453pt (19%) − coupon ¥1,500 = giá hiệu quả ¥33,978 → chênh lệch ¥33,000 − ¥33,978 = −¥978; còn 191 chiếc.",
    oldPrice: 38191,
    newPrice: 38191,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4550719162286",
    image: "images/4550719162286.jpg",
    buybackPrice: 33000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33978,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 42931, url: "", affiliateUrl: "https://yahoo.jp/XB_Zdr" },
      { name: "楽天市場", price: 38191, url: "", affiliateUrl: "https://a.r10.to/h5R1Gp" }
    ]
  },
  {
    id: "deal-4550719159361-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng kiêm nướng Panasonic NE-FS2E-W 15L trắng (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥34,554 − 5,996pt (19%) − coupon ¥1,500 = giá hiệu quả ¥27,058 → chênh lệch ¥27,900 − ¥27,058 = +¥842; còn 57 chiếc.",
    oldPrice: 32969,
    newPrice: 32969,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719159361",
    image: "images/4550719159361.jpg",
    buybackPrice: 27900,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27058,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 34554, url: "", affiliateUrl: "https://yahoo.jp/RaXrsQ" },
      { name: "楽天市場", price: 32969, url: "", affiliateUrl: "https://a.r10.to/hekf04" }
    ]
  },
  {
    id: "deal-4549212306488-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh chống nước Pentax WG-90 xanh dương",
    note: "Yahoo! ¥49,319 − 9,906pt (22%) − coupon ¥2,100 (chưa nhận, hạn 20/12 0:00) = giá hiệu quả ¥37,313 → chênh lệch ¥39,200 − ¥37,313 = +¥1,887; đặt được hàng.",
    oldPrice: 43969,
    newPrice: 43969,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549212306488",
    image: "images/4549212306488.jpg",
    buybackPrice: 39200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 37313,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T11:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49319, url: "", affiliateUrl: "https://yahoo.jp/wLG5R-g" },
      { name: "楽天市場", price: 43969, url: "", affiliateUrl: "https://a.r10.to/hF5mbm" }
    ]
  },
  {
    id: "deal-4580038873198-20261219",
    store: "2 sàn",
    category: "phone",
    title: "OPPO Reno15 A 12GB/256GB hồng afterglow",
    note: "Yahoo! ¥62,370 − 10,828pt (19%) − coupon ¥1,500 = giá hiệu quả ¥50,042 → chênh lệch ¥49,500 − ¥50,042 = −¥542; còn 146 chiếc.",
    oldPrice: 59799,
    newPrice: 59799,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580038873198",
    image: "images/4580038873198.jpg",
    buybackPrice: 49500,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 50042,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 62370, url: "", affiliateUrl: "https://yahoo.jp/oEKHzA" },
      { name: "楽天市場", price: 59799, url: "", affiliateUrl: "https://a.r10.to/hPToT9" }
    ]
  },
  {
    id: "deal-4580038873204-20261219",
    store: "2 sàn",
    category: "phone",
    title: "OPPO Reno15 A 12GB/256GB xanh aurora",
    note: "Yahoo! ¥62,370 − 10,828pt (19%) − coupon ¥1,500 = giá hiệu quả ¥50,042 → chênh lệch ¥49,500 − ¥50,042 = −¥542; còn 103 chiếc.",
    oldPrice: 60949,
    newPrice: 60949,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580038873204",
    image: "images/4580038873204.jpg",
    buybackPrice: 49500,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 50042,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 62370, url: "", affiliateUrl: "https://yahoo.jp/r2Ndbz" },
      { name: "楽天市場", price: 60949, url: "", affiliateUrl: "https://a.r10.to/h5ZRZU" }
    ]
  },
  {
    id: "deal-4960759911421-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Nikon Z fc + ống 16-50 VR đen",
    note: "Yahoo! ¥120,598 − 9,300pt (8.3%) − coupon ¥1,500 = giá hiệu quả ¥109,798 → chênh lệch ¥107,500 − ¥109,798 = −¥2,298; còn 1 chiếc, gửi trước 25/12.",
    oldPrice: 120598,
    newPrice: 120598,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960759911421",
    image: "images/4960759911421.jpg",
    buybackPrice: 107500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 109798,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 120598, url: "", affiliateUrl: "https://yahoo.jp/zzXNa9" },
      { name: "楽天市場", price: 133000, url: "", affiliateUrl: "https://a.r10.to/hYFW46" }
    ]
  },
  {
    id: "deal-0085126370657-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 35mm F1.2 DG II Art Sony E",
    note: "Yahoo! ¥218,830 − 34,081pt (17%) − coupon ¥5,000 (chưa nhận) = giá hiệu quả ¥179,749 → chênh lệch ¥178,000 − ¥179,749 = −¥1,749; đặt trước, giao 1–2 tuần.",
    oldPrice: 211651,
    newPrice: 211651,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126370657",
    image: "images/0085126370657.jpg",
    buybackPrice: 178000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 179749,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 218830, url: "", affiliateUrl: "https://yahoo.jp/SsJztN" },
      { name: "楽天市場", price: 211651, url: "", affiliateUrl: "https://a.r10.to/hPxqie" }
    ]
  },
  {
    id: "deal-4988617536050-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy chiếu gia đình Epson Lifestudio Flex EF-72 màu oak",
    note: "Yahoo! ¥161,800 − 28,327pt (19%) − coupon 5% ¥8,090 (chưa nhận) = giá hiệu quả ¥125,383 → chênh lệch ¥126,000 − ¥125,383 = +¥617; còn 44 chiếc.",
    oldPrice: 158000,
    newPrice: 158000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988617536050",
    image: "images/4988617536050.jpg",
    buybackPrice: 126000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 125383,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 161800, url: "", affiliateUrl: "https://yahoo.jp/RG5RAKz" },
      { name: "楽天市場", price: 158000, url: "", affiliateUrl: "https://a.r10.to/hYPGMd" }
    ]
  },
  {
    id: "deal-4978877387967-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh compact Kodak PIXPRO FZ55 đen",
    note: "Yahoo! ¥25,080 − 5,038pt (22%) = giá hiệu quả ¥20,042 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥21,000 − ¥20,042 = +¥958; đặt được hàng.",
    oldPrice: 25080,
    newPrice: 25080,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4978877387967",
    image: "images/4978877387967.jpg",
    buybackPrice: 21000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20042,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 25080, url: "", affiliateUrl: "https://yahoo.jp/WQVVrT" },
      { name: "楽天市場", price: 26299, url: "", affiliateUrl: "https://a.r10.to/h8F5y7" }
    ]
  },
  {
    id: "deal-4977766836876-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in đa chức năng laser A4 Brother JUSTIO MFC-L8970CDW",
    note: "Yahoo! ¥98,499 − 19,787pt (22%) − coupon ¥1,500 = giá hiệu quả ¥77,212 → chênh lệch ¥76,000 − ¥77,212 = −¥1,212; hàng đặt trước.",
    oldPrice: 93000,
    newPrice: 93000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4977766836876",
    image: "images/4977766836876.jpg",
    buybackPrice: 76000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 77212,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 98499, url: "", affiliateUrl: "https://yahoo.jp/YPGxbU" },
      { name: "楽天市場", price: 93000, url: "", affiliateUrl: "https://a.r10.to/heIAIc" }
    ]
  },
  {
    id: "deal-0753759362720-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ thông minh Garmin Venu 4 41mm slate/đen",
    note: "Yahoo! ¥79,800 − 16,031pt (22%) − coupon 10% ¥7,980 (chưa nhận) = giá hiệu quả ¥55,789 → chênh lệch ¥54,500 − ¥55,789 = −¥1,289; còn 10 chiếc, gửi 21/12.",
    oldPrice: 65227,
    newPrice: 65227,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759362720",
    image: "images/0753759362720.jpg",
    buybackPrice: 54500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 55789,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 79800, url: "", affiliateUrl: "https://yahoo.jp/PEVgjPa" },
      { name: "楽天市場", price: 65227, url: "", affiliateUrl: "https://a.r10.to/hgSFum" }
    ]
  },
  {
    id: "deal-4550719040447-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi túi giấy Panasonic MC-JP890K-W trắng",
    note: "Yahoo! ¥47,955 − 3,964pt (9%) − coupon 10% ¥4,795 (chưa nhận) = giá hiệu quả ¥39,196 → chênh lệch ¥39,500 − ¥39,196 = +¥304; còn 11 chiếc, gửi trước 30/12.",
    oldPrice: 47907,
    newPrice: 47907,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719040447",
    image: "images/4550719040447.jpg",
    buybackPrice: 39500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 39196,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 47955, url: "", affiliateUrl: "https://yahoo.jp/85Azax" },
      { name: "楽天市場", price: 47907, url: "", affiliateUrl: "https://a.r10.to/hg45aP" }
    ]
  },
  {
    id: "deal-0828831843166-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe liên lạc Cardo PACKTALK EDGE đơn",
    note: "Yahoo! ¥49,842 (+ ship ¥539) − 951pt (2%) − coupon ¥1,500 = giá hiệu quả ¥47,391 (chưa gồm ship ¥539) → chênh lệch ¥43,000 − ¥47,391 = −¥4,391; còn 4 chiếc, gửi 21/12.",
    oldPrice: 49842,
    newPrice: 49842,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "0828831843166",
    image: "images/0828831843166.jpg",
    buybackPrice: 43000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 47391,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49842, url: "", affiliateUrl: "https://yahoo.jp/osE2Nw" },
      { name: "楽天市場", price: 52556, url: "", affiliateUrl: "https://a.r10.to/hgp7sJ" }
    ]
  },
  {
    id: "deal-4549212304378-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh chống nước Ricoh WG-80 đen",
    note: "Yahoo! ¥40,780 − 3,371pt (9%) − coupon ¥1,500 = giá hiệu quả ¥35,909 → chênh lệch ¥36,200 − ¥35,909 = +¥291; còn 72 chiếc.",
    oldPrice: 40780,
    newPrice: 40780,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549212304378",
    image: "images/4549212304378.jpg",
    buybackPrice: 36200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35909,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 40780, url: "", affiliateUrl: "https://yahoo.jp/pMowvS" },
      { name: "楽天市場", price: 40931, url: "", affiliateUrl: "https://a.r10.to/hYcqsI" }
    ]
  },
  {
    id: "deal-4968929225279-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa Harman Kardon SoundSticks 5 trắng",
    note: "Yahoo! ¥44,550 − 8,949pt (22%) − coupon ¥1,500 = giá hiệu quả ¥34,101 → chênh lệch ¥35,500 − ¥34,101 = +¥1,399; hàng đặt trước.",
    oldPrice: 44550,
    newPrice: 44550,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4968929225279",
    image: "images/4968929225279.jpg",
    buybackPrice: 35500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 34101,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 44550, url: "", affiliateUrl: "https://yahoo.jp/ZRGnqo" },
      { name: "楽天市場", price: 49500, url: "", affiliateUrl: "https://a.r10.to/hPn5IF" }
    ]
  },
  {
    id: "deal-4550719008966-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy rửa bát sấy Panasonic NP-TSK2-W trắng",
    note: "Yahoo! ¥69,935 − 9,598pt (15%) − coupon ¥1,500 = giá hiệu quả ¥58,837 → chênh lệch ¥56,500 − ¥58,837 = −¥2,337; đặt trước, gửi 5–7 ngày.",
    oldPrice: 69300,
    newPrice: 69300,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719008966",
    image: "images/4550719008966.jpg",
    buybackPrice: 56500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 58837,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 69935, url: "", affiliateUrl: "https://yahoo.jp/5SrBcm" },
      { name: "楽天市場", price: 69300, url: "", affiliateUrl: "https://a.r10.to/hYVDOe" }
    ]
  },
  {
    id: "deal-4549292236156-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun Canon PIXUS TR9530a đen",
    note: "Yahoo! ¥39,900 − 8,014pt (22%) − coupon ¥1,500 = giá hiệu quả ¥30,386 → chênh lệch ¥32,000 − ¥30,386 = +¥1,614; đặt được, gửi 24–26/12.",
    oldPrice: 38199,
    newPrice: 38199,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292236156",
    image: "images/4549292236156.jpg",
    buybackPrice: 32000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 30386,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39900, url: "", affiliateUrl: "https://yahoo.jp/XRm7b-H" },
      { name: "楽天市場", price: 38199, url: "", affiliateUrl: "https://a.r10.to/hg3X9G" }
    ]
  },
  {
    id: "deal-4549980782101-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy rửa bát sấy Panasonic NP-TZ500-W trắng",
    note: "Yahoo! ¥99,908 − 13,712pt (15%) − coupon ¥1,500 = giá hiệu quả ¥84,696 → chênh lệch ¥79,800 − ¥84,696 = −¥4,896; đặt trước, gửi 5–7 ngày.",
    oldPrice: 98000,
    newPrice: 98000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980782101",
    image: "images/4549980782101.jpg",
    buybackPrice: 79800,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 84696,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 99908, url: "", affiliateUrl: "https://yahoo.jp/8DCW5Sj" },
      { name: "楽天市場", price: 98000, url: "", affiliateUrl: "https://a.r10.to/hPsFbj" }
    ]
  },
  {
    id: "deal-4549980649985-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Panasonic Leica DG Summilux 9mm F1.7 ASPH.",
    note: "Yahoo! ¥55,349 − 6,589pt (13%) − coupon ¥1,500 = giá hiệu quả ¥47,260 → chênh lệch ¥45,100 − ¥47,260 = −¥2,160; đặt trước, gửi trong 21 ngày.",
    oldPrice: 55263,
    newPrice: 55263,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980649985",
    image: "images/4549980649985.jpg",
    buybackPrice: 45100,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 47260,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 55349, url: "", affiliateUrl: "https://yahoo.jp/QaiNJA" },
      { name: "楽天市場", price: 55263, url: "", affiliateUrl: "https://a.r10.to/hP1Ntg" }
    ]
  },
  {
    id: "deal-4530076132887-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Voigtlander Nokton 35mm F1.2 Aspherical IV VM",
    note: "Yahoo! ¥123,000 − 23,883pt (21.2%) − coupon 3% ¥3,690 (chưa nhận) = giá hiệu quả ¥95,427 → chênh lệch ¥95,000 − ¥95,427 = −¥427; còn 9 chiếc.",
    oldPrice: 118500,
    newPrice: 118500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4530076132887",
    image: "images/4530076132887.jpg",
    buybackPrice: 95000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 95427,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 123000, url: "", affiliateUrl: "https://yahoo.jp/RfBZBr" },
      { name: "楽天市場", price: 118500, url: "", affiliateUrl: "https://a.r10.to/hPiOEs" }
    ]
  },
  {
    id: "deal-4548736158320-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Sony ULT WEAR WH-ULT900N trắng ngà",
    note: "Yahoo! ¥23,680 − 4,755pt (22%) − coupon ¥3,000 = giá hiệu quả ¥15,925 → chênh lệch ¥17,500 − ¥15,925 = +¥1,575; còn 48 chiếc.",
    oldPrice: 20898,
    newPrice: 20898,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736158320",
    image: "images/4548736158320.jpg",
    buybackPrice: 17500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 15925,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 23680, url: "", affiliateUrl: "https://yahoo.jp/wCBVTe" },
      { name: "楽天市場", price: 20898, url: "", affiliateUrl: "https://a.r10.to/hPo6k0" }
    ]
  },
  {
    id: "deal-4549995734591-20261219",
    store: "2 sàn",
    category: "phone",
    title: "iPhone 18 Pro Max 256GB bạc SIM-free (trang ghi mã MJX64J/A; một số shop ghi MJX74J/A cho cùng JAN)",
    note: "Yahoo! ¥251,930 − 11,808pt (5%) − coupon ¥1,500 = giá hiệu quả ¥238,622 → chênh lệch ¥228,500 − ¥238,622 = −¥10,122; còn 8 chiếc.",
    oldPrice: 247830,
    newPrice: 247830,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549995734591",
    image: "images/4549995734591.jpg",
    buybackPrice: 228500,
    buybackShop: "モバステ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 238622,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 251930, url: "", affiliateUrl: "https://yahoo.jp/7jr3xYU" },
      { name: "楽天市場", price: 247830, url: "", affiliateUrl: "https://a.r10.to/hgAZdp" }
    ]
  },
  {
    id: "deal-4961607407028-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Ống nhòm chống rung Kenko VC Smart 10×30 Cellarto WP",
    note: "Yahoo! ¥71,021 − 8,456pt (13%) − coupon ¥1,500 = giá hiệu quả ¥61,065 → chênh lệch ¥62,300 − ¥61,065 = +¥1,235; còn 1 chiếc, gửi 21–22/12.",
    oldPrice: 70841,
    newPrice: 70841,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4961607407028",
    image: "images/4961607407028.jpg",
    buybackPrice: 62300,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 61065,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 71021, url: "", affiliateUrl: "https://yahoo.jp/xY6Gqj" },
      { name: "楽天市場", price: 70841, url: "", affiliateUrl: "https://a.r10.to/hPu4t8" }
    ]
  },
  {
    id: "deal-4541607100893-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Ống nhòm Sightron Comet Scan 25×100",
    note: "Yahoo! ¥57,420 − 11,536pt (22%) − coupon ¥1,500 = giá hiệu quả ¥44,384 → chênh lệch ¥45,000 − ¥44,384 = +¥616; đặt trước.",
    oldPrice: 56000,
    newPrice: 56000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4541607100893",
    image: "images/4541607100893.jpg",
    buybackPrice: 45000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 44384,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 57420, url: "", affiliateUrl: "https://yahoo.jp/UMKgX8" },
      { name: "楽天市場", price: 56000, url: "", affiliateUrl: "https://a.r10.to/hgHX0F" }
    ]
  },
  {
    id: "deal-0753759352110-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ thông minh Garmin vivoactive 6 Bone/Lunar Gold",
    note: "Yahoo! ¥46,740 − 9,388pt (22%) − coupon ¥1,500 = giá hiệu quả ¥35,852 → chênh lệch ¥37,000 − ¥35,852 = +¥1,148; còn hàng, giao 22/12.",
    oldPrice: 43159,
    newPrice: 43159,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759352110",
    image: "images/0753759352110.jpg",
    buybackPrice: 37000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35852,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 46740, url: "", affiliateUrl: "https://yahoo.jp/ruoYMy" },
      { name: "楽天市場", price: 43159, url: "", affiliateUrl: "https://a.r10.to/h5eRAq" }
    ]
  },
  {
    id: "deal-0753759352103-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ thông minh Garmin vivoactive 6 Black/Slate",
    note: "Yahoo! ¥46,740 − 9,388pt (22%) − coupon ¥1,500 = giá hiệu quả ¥35,852 → chênh lệch ¥37,000 − ¥35,852 = +¥1,148; còn hàng, giao 22/12.",
    oldPrice: 43158,
    newPrice: 43158,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759352103",
    image: "images/0753759352103.jpg",
    buybackPrice: 37000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35852,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 46740, url: "", affiliateUrl: "https://yahoo.jp/zwJDxb" },
      { name: "楽天市場", price: 43158, url: "", affiliateUrl: "https://a.r10.to/h5aEXg" }
    ]
  },
  {
    id: "deal-4957812640510-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Ampli guitar không dây Yamaha THR30II Wireless 30W",
    note: "Yahoo! ¥58,230 − 11,697pt (22%) − coupon ¥1,500 = giá hiệu quả ¥45,033 → chênh lệch ¥45,600 − ¥45,033 = +¥567; còn ít, giao 22/12.",
    oldPrice: 58230,
    newPrice: 58230,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4957812640510",
    image: "images/4957812640510.jpg",
    buybackPrice: 45600,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 45033,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 58230, url: "", affiliateUrl: "https://yahoo.jp/7-oY3J" },
      { name: "楽天市場", price: 58238, url: "", affiliateUrl: "https://a.r10.to/hPc3HT" }
    ]
  },
  {
    id: "deal-0747192143404-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa soundbar Denon DHT-S218K Dolby Atmos đen",
    note: "Yahoo! ¥24,396 − 4,898pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥16,498 → chênh lệch ¥18,000 − ¥16,498 = +¥1,502; đặt được, giao 19/1/2027.",
    oldPrice: 22110,
    newPrice: 22110,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "0747192143404",
    image: "images/0747192143404.jpg",
    buybackPrice: 18000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 16498,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 24396, url: "", affiliateUrl: "https://yahoo.jp/tHbU32" },
      { name: "楽天市場", price: 22110, url: "", affiliateUrl: "https://a.r10.to/hPpGrq" }
    ]
  },
  {
    id: "deal-4573626004166-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy tính bảng NEC LAVIE Tab T11N 11 inch xám luna",
    note: "Yahoo! ¥59,180 − 11,888pt (22%) − coupon ¥1,500 = giá hiệu quả ¥45,792 → chênh lệch ¥46,300 − ¥45,792 = +¥508; còn 78 chiếc, giao 24/12.",
    oldPrice: 57800,
    newPrice: 57800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4573626004166",
    image: "images/4573626004166.jpg",
    buybackPrice: 46300,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 45792,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 59180, url: "", affiliateUrl: "https://yahoo.jp/wZnC-Z" },
      { name: "楽天市場", price: 57800, url: "", affiliateUrl: "https://a.r10.to/hgajnq" }
    ]
  },
  {
    id: "deal-4548736172098-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Đầu đĩa than Bluetooth Sony PS-LX3BT",
    note: "Yahoo! ¥32,760 − 6,579pt (22%) − coupon ¥1,500 = giá hiệu quả ¥24,681 → chênh lệch ¥26,500 − ¥24,681 = +¥1,819; đặt được, giao 24/12.",
    oldPrice: 32760,
    newPrice: 32760,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736172098",
    image: "images/4548736172098.jpg",
    buybackPrice: 26500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 24681,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 32760, url: "", affiliateUrl: "https://yahoo.jp/xHGEPB" },
      { name: "楽天市場", price: 33237, url: "", affiliateUrl: "https://a.r10.to/h5DIBQ" }
    ]
  },
  {
    id: "deal-4549212306396-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh chống nước Pentax WG-90 đen",
    note: "Yahoo! ¥49,319 − 9,906pt (22%) − coupon ¥2,100 (chưa nhận, hạn 20/12 0:00) = giá hiệu quả ¥37,313 → chênh lệch ¥38,900 − ¥37,313 = +¥1,587; đặt được, giao 24/12.",
    oldPrice: 43980,
    newPrice: 43980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549212306396",
    image: "images/4549212306396.jpg",
    buybackPrice: 38900,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 37313,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49319, url: "", affiliateUrl: "https://yahoo.jp/5Yok_b" },
      { name: "楽天市場", price: 43980, url: "", affiliateUrl: "https://a.r10.to/h9wuPF" }
    ]
  },
  {
    id: "deal-4960371006871-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 70-180mm F2.8 Di III VC VXD G2 Sony E",
    note: "Yahoo! ¥150,000 − 27,136pt (19.7%) − coupon ¥1,500 = giá hiệu quả ¥121,364 → chênh lệch ¥117,300 − ¥121,364 = −¥4,064; còn 16 chiếc, giao 20/12.",
    oldPrice: 148474,
    newPrice: 148474,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006871",
    image: "images/4960371006871.jpg",
    buybackPrice: 117300,
    buybackShop: "SY買取センター",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 121364,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 150000, url: "", affiliateUrl: "https://yahoo.jp/vB-uwn" },
      { name: "楽天市場", price: 148474, url: "", affiliateUrl: "https://a.r10.to/hFJ4IN" }
    ]
  },
  {
    id: "deal-4951272037255-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm Dainichi HD-LX1026-H xám rêu",
    note: "Yahoo! ¥36,165 − 7,263pt (22%) − coupon ¥1,500 = giá hiệu quả ¥27,402 → chênh lệch ¥29,000 − ¥27,402 = +¥1,598; đặt được, giao 27/12.",
    oldPrice: 36165,
    newPrice: 36165,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4951272037255",
    image: "images/4951272037255.jpg",
    buybackPrice: 29000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27402,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 36165, url: "", affiliateUrl: "https://yahoo.jp/55bXPH" },
      { name: "楽天市場", price: 40163, url: "", affiliateUrl: "https://a.r10.to/hgpry2" }
    ]
  },
  {
    id: "deal-4951272037279-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm Dainichi HD-LX1026-K đen than",
    note: "Yahoo! ¥36,165 − 7,263pt (22%) − coupon ¥1,500 = giá hiệu quả ¥27,402 → chênh lệch ¥29,000 − ¥27,402 = +¥1,598; đặt được, giao 27/12.",
    oldPrice: 36165,
    newPrice: 36165,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4951272037279",
    image: "images/4951272037279.jpg",
    buybackPrice: 29000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27402,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 36165, url: "", affiliateUrl: "https://yahoo.jp/uT9wzTv" },
      { name: "楽天市場", price: 40165, url: "", affiliateUrl: "https://a.r10.to/h5Lehy" }
    ]
  },
  {
    id: "deal-4951272037248-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm Dainichi HD-LX1026-W trắng tuyết",
    note: "Yahoo! ¥36,165 − 7,263pt (22%) − coupon ¥1,500 = giá hiệu quả ¥27,402 → chênh lệch ¥29,000 − ¥27,402 = +¥1,598; đặt được, giao 27/12.",
    oldPrice: 36165,
    newPrice: 36165,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4951272037248",
    image: "images/4951272037248.jpg",
    buybackPrice: 29000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27402,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 36165, url: "", affiliateUrl: "https://yahoo.jp/N87iFR" },
      { name: "楽天市場", price: 40165, url: "", affiliateUrl: "https://a.r10.to/hgyJhe" }
    ]
  },
  {
    id: "deal-4549873197470-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi không dây Hitachi PV-BH900SM-K đen satin",
    note: "Yahoo! ¥51,700 − 6,626pt (14%) − coupon ¥1,500 = giá hiệu quả ¥43,574 → chênh lệch ¥45,000 − ¥43,574 = +¥1,426; còn 6 chiếc, giao 22/12.",
    oldPrice: 51700,
    newPrice: 51700,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549873197470",
    image: "images/4549873197470.jpg",
    buybackPrice: 45000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 43574,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 51700, url: "", affiliateUrl: "https://yahoo.jp/XpSYaXV" },
      { name: "楽天市場", price: 51980, url: "", affiliateUrl: "https://a.r10.to/hYxeCz" }
    ]
  },
  {
    id: "deal-4550533236866-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng kiêm nướng Yamazen ERGB-F020TV-H 20L đen",
    note: "Yahoo! ¥22,000 − 4,420pt (22%) − coupon ¥1,500 (chưa nhận) = giá hiệu quả ¥16,080 → chênh lệch ¥17,600 − ¥16,080 = +¥1,520; đặt được, giao 27/12.",
    oldPrice: 22000,
    newPrice: 22000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550533236866",
    image: "images/4550533236866.jpg",
    buybackPrice: 17600,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 16080,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 22000, url: "", affiliateUrl: "https://yahoo.jp/SgfnP4u" },
      { name: "楽天市場", price: 22000, url: "", affiliateUrl: "https://a.r10.to/hgGBBG" }
    ]
  },
  {
    id: "deal-4974305220318-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm điện Zojirushi Kiwamedaki NP-ZW18-TD nâu đậm",
    note: "Yahoo! ¥27,253 − 2,253pt (9%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥25,000 → chênh lệch ¥25,500 − ¥25,000 = +¥500; còn 1 chiếc, giao 22/12.",
    oldPrice: 27253,
    newPrice: 27253,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305220318",
    image: "images/4974305220318.jpg",
    buybackPrice: 25500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25000,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 27253, url: "", affiliateUrl: "https://yahoo.jp/ZHd5gU" },
      { name: "楽天市場", price: 29867, url: "", affiliateUrl: "https://a.r10.to/h5AQrh" }
    ]
  },
  {
    id: "deal-4960759149084-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh DSLR Nikon D7500 thân máy",
    note: "Yahoo! ¥115,830 − 22,900pt (22%) − coupon ¥1,500 = giá hiệu quả ¥91,430 → chênh lệch ¥89,000 − ¥91,430 = −¥2,430; đặt được, giao 24/12.",
    oldPrice: 106800,
    newPrice: 106800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960759149084",
    image: "images/4960759149084.jpg",
    buybackPrice: 89000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 91430,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 115830, url: "", affiliateUrl: "https://yahoo.jp/WD9b2a" },
      { name: "楽天市場", price: 106800, url: "", affiliateUrl: "https://a.r10.to/hYqtAx" }
    ]
  },
  {
    id: "deal-4549212309991-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh chống nước Pentax WG-1000 xám",
    note: "Yahoo! ¥33,423 − 6,713pt (22%) − coupon ¥1,500 = giá hiệu quả ¥25,210 → chênh lệch ¥26,900 − ¥25,210 = +¥1,690; đặt được, giao 24/12.",
    oldPrice: 30400,
    newPrice: 30400,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549212309991",
    image: "images/4549212309991.jpg",
    buybackPrice: 26900,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25210,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33423, url: "", affiliateUrl: "https://yahoo.jp/wJ85s9" },
      { name: "楽天市場", price: 30400, url: "", affiliateUrl: "https://a.r10.to/heGUFO" }
    ]
  },
  {
    id: "deal-0085126941987-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 45mm F2.8 DG L-mount đen",
    note: "Yahoo! ¥70,934 − 14,249pt (22%) − coupon ¥1,500 = giá hiệu quả ¥55,185 → chênh lệch ¥55,000 − ¥55,185 = −¥185; đặt trước, giao 3–4 tháng.",
    oldPrice: 70934,
    newPrice: 70934,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126941987",
    image: "images/0085126941987.jpg",
    buybackPrice: 55000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 55185,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 70934, url: "", affiliateUrl: "https://yahoo.jp/Q35hW6" },
      { name: "楽天市場", price: 70934, url: "", affiliateUrl: "https://a.r10.to/hP46og" }
    ]
  },
  {
    id: "deal-0085126941994-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 45mm F2.8 DG L-mount bạc",
    note: "Yahoo! ¥70,934 − 14,249pt (22%) − coupon ¥1,500 = giá hiệu quả ¥55,185 → chênh lệch ¥55,000 − ¥55,185 = −¥185; đặt trước, giao 3–4 tháng.",
    oldPrice: 70934,
    newPrice: 70934,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126941994",
    image: "images/0085126941994.jpg",
    buybackPrice: 55000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 55185,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 70934, url: "", affiliateUrl: "https://yahoo.jp/XzRVBrf" },
      { name: "楽天市場", price: 70934, url: "", affiliateUrl: "https://a.r10.to/h8x7p4" }
    ]
  },
  {
    id: "deal-4549576241784-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Bàn phím Microsoft Surface Pro Flex Keyboard đen",
    note: "Yahoo! ¥41,887 − 8,414pt (22%) − coupon ¥1,500 = giá hiệu quả ¥31,973 → chênh lệch ¥33,200 − ¥31,973 = +¥1,227; còn ít, giao 22/12.",
    oldPrice: 41887,
    newPrice: 41887,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4549576241784",
    image: "images/4549576241784.jpg",
    buybackPrice: 33200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 31973,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T12:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 41887, url: "", affiliateUrl: "https://yahoo.jp/P5fQgC" },
      { name: "楽天市場", price: 41888, url: "", affiliateUrl: "https://a.r10.to/hPrnpc" }
    ]
  },
  {
    id: "deal-0753759334741-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Đồng hồ thông minh Garmin Lily 2 Classic dây da mulberry",
    note: "Yahoo! ¥38,290 − 7,691pt (20%) − coupon ¥1,500 (chưa nhận) = giá hiệu quả ¥29,099 → chênh lệch ¥30,500 − ¥29,099 = +¥1,401; còn hàng, giao 20/12.",
    oldPrice: 34809,
    newPrice: 34809,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759334741",
    image: "images/0753759334741.jpg",
    buybackPrice: 30500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 29099,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 38290, url: "", affiliateUrl: "https://yahoo.jp/RkZ6VR" },
      { name: "楽天市場", price: 38290, url: "", affiliateUrl: "https://a.r10.to/h5WVvM" },
      { name: "Amazon.co.jp", price: 34809, url: "https://www.amazon.co.jp/dp/B0CR41N69K", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4549292222012-20261219",
    store: "3 sàn",
    category: "camera",
    title: "Ống kính Canon RF-S10-18mm F4.5-6.3 IS STM",
    note: "Yahoo! ¥55,000 − 11,050pt (22%) − coupon ¥1,500 = giá hiệu quả ¥42,450 → chênh lệch ¥43,000 − ¥42,450 = +¥550; còn ít, giao đến 21/12.",
    oldPrice: 50667,
    newPrice: 50667,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292222012",
    image: "images/4549292222012.jpg",
    buybackPrice: 43000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 42450,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 55000, url: "", affiliateUrl: "https://yahoo.jp/84jJ6L" },
      { name: "楽天市場", price: 50667, url: "", affiliateUrl: "https://a.r10.to/hFP9in" },
      { name: "Amazon.co.jp", price: 55000, url: "https://www.amazon.co.jp/dp/B0CN7BMG2H", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4548736134805-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony FE 20-70mm F4 G",
    note: "Yahoo! ¥173,840 − 29,541pt (18.5%) − coupon ¥3,000 = giá hiệu quả ¥141,299 → chênh lệch ¥137,900 − ¥141,299 = −¥3,399; đặt trước, giao khoảng 4 tuần.",
    oldPrice: 156000,
    newPrice: 156000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736134805",
    image: "images/4548736134805.jpg",
    buybackPrice: 137900,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 141299,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 173840, url: "", affiliateUrl: "https://yahoo.jp/vB7KMn" },
      { name: "楽天市場", price: 156000, url: "", affiliateUrl: "https://a.r10.to/h5LQnr" }
    ]
  },
  {
    id: "deal-4966376410545-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy siết bu lông pin HiKOKI WR36DH 2XPSZ 36V (2 pin + sạc + hộp)",
    note: "Yahoo! ¥48,730 − 4,030pt (9%) − coupon ¥1,500 = giá hiệu quả ¥43,200 → chênh lệch ¥44,000 − ¥43,200 = +¥800; còn 2 bộ, gửi 23/12.",
    oldPrice: 48730,
    newPrice: 48730,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4966376410545",
    image: "images/4966376410545.jpg",
    buybackPrice: 44000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 43200,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 48730, url: "", affiliateUrl: "https://yahoo.jp/8hd8sE" },
      { name: "楽天市場", price: 48730, url: "", affiliateUrl: "https://a.r10.to/h8z0F2" }
    ]
  },
  {
    id: "deal-4547410206159-20261219",
    store: "3 sàn",
    category: "camera",
    title: "Ống kính Fujifilm XF35mm F1.4 R",
    note: "Yahoo! ¥85,922 − 17,260pt (22%) − coupon ¥1,500 = giá hiệu quả ¥67,162 → chênh lệch ¥66,100 − ¥67,162 = −¥1,062; đặt trước, giao 1–2 tháng.",
    oldPrice: 79500,
    newPrice: 79500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410206159",
    image: "images/4547410206159.jpg",
    buybackPrice: 66100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 67162,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 85922, url: "", affiliateUrl: "https://yahoo.jp/SCYcRP" },
      { name: "楽天市場", price: 79500, url: "", affiliateUrl: "https://a.r10.to/hPrA1n" },
      { name: "Amazon.co.jp", price: 86000, url: "https://www.amazon.co.jp/dp/B006ZSNSRI", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4902704892058-20261219",
    store: "3 sàn",
    category: "appliances",
    title: "Máy khử mùi khử trùng không gian Panasonic Ziaino F-MV5000C-H xám đậm",
    note: "Yahoo! ¥105,758 − 18,361pt (19%) − coupon ¥10,000 (chưa nhận) = giá hiệu quả ¥77,397 → chênh lệch ¥80,200 − ¥77,397 = +¥2,803; còn 30 chiếc, giao ngày mai.",
    oldPrice: 100900,
    newPrice: 100900,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4902704892058",
    image: "images/4902704892058.jpg",
    buybackPrice: 80200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 77397,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 105758, url: "", affiliateUrl: "https://yahoo.jp/7Vc6oV" },
      { name: "楽天市場", price: 100900, url: "", affiliateUrl: "https://a.r10.to/hPQK3K" },
      { name: "Amazon.co.jp", price: 101000, url: "https://www.amazon.co.jp/dp/B0FNQYCC63", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4550556192897-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi Sharp AQUOS XLED 55 inch mini LED 4T-55X7A",
    note: "Yahoo! ¥256,010 − 16,887pt (7.1%) − coupon ¥1,500 = giá hiệu quả ¥237,623 → chênh lệch ¥163,000 − ¥237,623 = −¥74,623; còn 1 chiếc, gửi 22–24/12.",
    oldPrice: 212750,
    newPrice: 212750,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556192897",
    image: "images/4550556192897.jpg",
    buybackPrice: 163000,
    buybackShop: "アバウテック",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 237623,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 256010, url: "", affiliateUrl: "https://yahoo.jp/VR2kdFj" },
      { name: "楽天市場", price: 212750, url: "", affiliateUrl: "https://a.r10.to/hPTKCn" }
    ]
  },
  {
    id: "deal-4961310149543-20261219",
    store: "3 sàn",
    category: "audio",
    title: "Mâm đĩa than tự động Audio-Technica AT-LP60X xám súng",
    note: "Yahoo! ¥17,983 − 3,609pt (22%) − coupon 5% ¥899 (chưa nhận) = giá hiệu quả ¥13,475 → chênh lệch ¥15,200 − ¥13,475 = +¥1,725; còn 107 chiếc, giao ngày mai.",
    oldPrice: 17590,
    newPrice: 17590,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4961310149543",
    image: "images/4961310149543.jpg",
    buybackPrice: 15200,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 13475,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 17983, url: "", affiliateUrl: "https://yahoo.jp/uA3JTf" },
      { name: "楽天市場", price: 17983, url: "", affiliateUrl: "https://a.r10.to/hPgSl7" },
      { name: "Amazon.co.jp", price: 17590, url: "https://www.amazon.co.jp/dp/B07QKTWB6H", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4550556192910-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi Sharp AQUOS XLED 43 inch 4T-43X7A",
    note: "Yahoo! ¥196,195 + ship ¥14,355 − 3,743pt (2%) − coupon ¥1,500 = giá hiệu quả ¥205,307 (đã gồm ship) → chênh lệch ¥139,000 − ¥205,307 = −¥66,307; còn 1 chiếc, gửi đến 23/12.",
    oldPrice: 154980,
    newPrice: 154980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556192910",
    image: "images/4550556192910.jpg",
    buybackPrice: 139000,
    buybackShop: "アバウテック",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 205307,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 196195, url: "", affiliateUrl: "https://yahoo.jp/qwz6uP" },
      { name: "楽天市場", price: 154980, url: "", affiliateUrl: "https://a.r10.to/h55EE0" }
    ]
  },
  {
    id: "deal-4548736156425-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Sony ULT WEAR WH-ULT900N đen",
    note: "Yahoo! ¥23,680 − 4,755pt (22%) − coupon ¥3,000 = giá hiệu quả ¥15,925 → chênh lệch ¥17,200 − ¥15,925 = +¥1,275; còn 41 chiếc, gửi đến 21/12.",
    oldPrice: 23680,
    newPrice: 23680,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736156425",
    image: "images/4548736156425.jpg",
    buybackPrice: 17200,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 15925,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 23680, url: "", affiliateUrl: "https://yahoo.jp/RBPNP2" },
      { name: "楽天市場", price: 23680, url: "", affiliateUrl: "https://a.r10.to/hgaoMx" }
    ]
  },
  {
    id: "deal-4571526735098-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Điều hòa cửa sổ Haier JA-W18B-W trắng",
    note: "Yahoo! ¥43,588 − 3,999pt (10%) − coupon ¥1,500 = giá hiệu quả ¥38,089 → chênh lệch ¥41,500 − ¥38,089 = +¥3,411; còn 28 chiếc, gửi 21–22/12.",
    oldPrice: 43588,
    newPrice: 43588,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4571526735098",
    image: "images/4571526735098.jpg",
    buybackPrice: 41500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 38089,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 43588, url: "", affiliateUrl: "https://yahoo.jp/ZSeSHR" },
      { name: "楽天市場", price: 46935, url: "", affiliateUrl: "https://a.r10.to/hF79YW" }
    ]
  },
  {
    id: "deal-0810150544824-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Robot hút bụi SwitchBot K11+ trắng",
    note: "Yahoo! ¥42,510 − 8,538pt (22%) − coupon ¥4,000 (chưa nhận) = giá hiệu quả ¥29,972 → chênh lệch ¥32,500 − ¥29,972 = +¥2,528; còn hàng, gửi 24–26/12.",
    oldPrice: 42510,
    newPrice: 42510,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "0810150544824",
    image: "images/0810150544824.jpg",
    buybackPrice: 32500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 29972,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 42510, url: "", affiliateUrl: "https://yahoo.jp/TiDtZf" },
      { name: "楽天市場", price: 42510, url: "", affiliateUrl: "https://a.r10.to/hFz7Oe" }
    ]
  },
  {
    id: "deal-4940577978028-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử TOTO Washlet KM TCF8FKM12 hồng pastel",
    note: "Yahoo! ¥49,799 − 10,002pt (22%) − coupon ¥1,500 = giá hiệu quả ¥38,297 → chênh lệch ¥39,000 − ¥38,297 = +¥703; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 49799,
    newPrice: 49799,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4940577978028",
    image: "images/4940577978028.jpg",
    buybackPrice: 39000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 38297,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49799, url: "", affiliateUrl: "https://yahoo.jp/XZLcFZ" },
      { name: "楽天市場", price: 49800, url: "", affiliateUrl: "https://a.r10.to/hP5jet" }
    ]
  },
  {
    id: "deal-4974019187112-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi nấu tự động Sharp Hotcook KN-HW10G-W 1.0L trắng",
    note: "Yahoo! ¥34,999 − 7,028pt (22%) − coupon ¥1,500 = giá hiệu quả ¥26,471 → chênh lệch ¥27,700 − ¥26,471 = +¥1,229; còn 13 chiếc, gửi 24–26/12.",
    oldPrice: 34999,
    newPrice: 34999,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974019187112",
    image: "images/4974019187112.jpg",
    buybackPrice: 27700,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 26471,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 34999, url: "", affiliateUrl: "https://yahoo.jp/SQU43T" },
      { name: "楽天市場", price: 34999, url: "", affiliateUrl: "https://a.r10.to/h8eaUI" }
    ]
  },
  {
    id: "deal-4549980655245-20261219",
    store: "3 sàn",
    category: "appliances",
    title: "Máy rửa bát sấy Panasonic SOLOTA NP-TML1 (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥39,790 − 6,906pt (19%) − coupon ¥1,500 = giá hiệu quả ¥31,384 → chênh lệch ¥31,200 − ¥31,384 = −¥184; còn 39 chiếc, giao ngày mai.",
    oldPrice: 38000,
    newPrice: 38000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980655245",
    image: "images/4549980655245.jpg",
    buybackPrice: 31200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 31384,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39790, url: "", affiliateUrl: "https://yahoo.jp/sbpg2z" },
      { name: "楽天市場", price: 39411, url: "", affiliateUrl: "https://a.r10.to/hPFKvN" },
      { name: "Amazon.co.jp", price: 38000, url: "https://www.amazon.co.jp/dp/B0BSGFTN29", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4550719030325-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy trị liệu cao tần Panasonic Coricoran Wide 3D EW-RA560-K đen",
    note: "Yahoo! ¥57,445 − 14,150pt (27%) − coupon ¥2,000 (chưa nhận) = giá hiệu quả ¥41,295 → chênh lệch ¥40,500 − ¥41,295 = −¥795; còn 10 chiếc, gửi 21–22/12.",
    oldPrice: 52063,
    newPrice: 52063,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4550719030325",
    image: "images/4550719030325.jpg",
    buybackPrice: 40500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 41295,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 57445, url: "", affiliateUrl: "https://yahoo.jp/8gUskQ" },
      { name: "楽天市場", price: 52063, url: "", affiliateUrl: "https://a.r10.to/h54KsM" }
    ]
  },
  {
    id: "deal-4906128588832-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy sưởi dầu Corona FH-S3226Y(WM) trắng mờ",
    note: "Yahoo! ¥16,490 − 3,311pt (22%) − coupon ¥1,500 (chưa nhận) = giá hiệu quả ¥11,679 → chênh lệch ¥14,000 − ¥11,679 = +¥2,321; còn hàng, gửi 24–26/12.",
    oldPrice: 16490,
    newPrice: 16490,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4906128588832",
    image: "images/4906128588832.jpg",
    buybackPrice: 14000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 11679,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 16490, url: "", affiliateUrl: "https://yahoo.jp/PRjJJp" },
      { name: "楽天市場", price: 16490, url: "", affiliateUrl: "https://a.r10.to/h5lEp5" }
    ]
  },
  {
    id: "deal-4580130922732-20261219",
    store: "3 sàn",
    category: "electronics",
    title: "Ống nhòm Nikon Monarch M5 10x50",
    note: "Yahoo! ¥47,000 − 9,441pt (22%) − coupon ¥1,500 = giá hiệu quả ¥36,059 → chênh lệch ¥36,500 − ¥36,059 = +¥441; còn ít, gửi đến 21/12.",
    oldPrice: 46300,
    newPrice: 46300,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580130922732",
    image: "images/4580130922732.jpg",
    buybackPrice: 36500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 36059,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 47000, url: "", affiliateUrl: "https://yahoo.jp/5L8Gxn" },
      { name: "楽天市場", price: 46300, url: "", affiliateUrl: "https://a.r10.to/h9DpRl" },
      { name: "Amazon.co.jp", price: 47000, url: "https://www.amazon.co.jp/dp/B0GNZRSVNT", affiliateUrl: "" }
    ]
  },
  {
    id: "deal-4967576732918-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi cầm tay Iris Ohyama SCD-L3P-DHC xám be",
    note: "Yahoo! ¥39,242 − 4,672pt (13%) − coupon ¥1,500 = giá hiệu quả ¥33,070 → chênh lệch ¥25,700 − ¥33,070 = −¥7,370; còn 3 chiếc, gửi 21–22/12.",
    oldPrice: 39242,
    newPrice: 39242,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4967576732918",
    image: "images/4967576732918.jpg",
    buybackPrice: 25700,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33070,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39242, url: "", affiliateUrl: "https://yahoo.jp/UMd8qu" },
      { name: "楽天市場", price: 40610, url: "", affiliateUrl: "https://a.r10.to/hP6Io9" }
    ]
  },
  {
    id: "deal-4904530137839-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Toshiba SCS-SRU7020(N) ngà pastel",
    note: "Yahoo! ¥33,182 − 2,742pt (9%) − coupon ¥1,500 = giá hiệu quả ¥28,940 → chênh lệch ¥30,700 − ¥28,940 = +¥1,760; còn 6 chiếc, giao sáng mai.",
    oldPrice: 33182,
    newPrice: 33182,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904530137839",
    image: "images/4904530137839.jpg",
    buybackPrice: 30700,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 28940,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33182, url: "", affiliateUrl: "https://yahoo.jp/pMwUoW" },
      { name: "楽天市場", price: 34036, url: "", affiliateUrl: "https://a.r10.to/TCjfTv" }
    ]
  },
  {
    id: "deal-6972835393494-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Máy phát CD di động Shanling EC Zero",
    note: "Yahoo! ¥52,550 − 10,555pt (22%) − coupon ¥1,500 = giá hiệu quả ¥40,495 → chênh lệch ¥41,000 − ¥40,495 = +¥505; đặt trước, giao 1–2 tháng.",
    oldPrice: 51975,
    newPrice: 51975,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "6972835393494",
    image: "images/6972835393494.jpg",
    buybackPrice: 41000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 40495,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 52550, url: "", affiliateUrl: "https://yahoo.jp/xoLH5N" },
      { name: "楽天市場", price: 51975, url: "", affiliateUrl: "https://a.r10.to/hgajVO" }
    ]
  },
  {
    id: "deal-4549873214542-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi túi giấy không dây Hitachi PKV-BK50P-C be",
    note: "Yahoo! ¥51,700 − 6,626pt (14%) − coupon ¥1,500 = giá hiệu quả ¥43,574 → chênh lệch ¥44,800 − ¥43,574 = +¥1,226; còn 63 chiếc, giao 21/12.",
    oldPrice: 51700,
    newPrice: 51700,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549873214542",
    image: "images/4549873214542.jpg",
    buybackPrice: 44800,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 43574,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 51700, url: "", affiliateUrl: "https://yahoo.jp/xnNUia" },
      { name: "楽天市場", price: 51978, url: "", affiliateUrl: "https://a.r10.to/hgvdHD" }
    ]
  },
  {
    id: "deal-4549292189711-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Canon EOS R10 thân máy",
    note: "Yahoo! ¥134,500 − 21,793pt (17.7%) − coupon ¥1,500 = giá hiệu quả ¥111,207 → chênh lệch ¥107,600 − ¥111,207 = −¥3,607; đặt trước, gửi trong 1 tháng.",
    oldPrice: 130030,
    newPrice: 130030,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292189711",
    image: "images/4549292189711.jpg",
    buybackPrice: 107600,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 111207,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 134500, url: "", affiliateUrl: "https://yahoo.jp/SUT7Nd" },
      { name: "楽天市場", price: 130030, url: "", affiliateUrl: "https://a.r10.to/hgGXBP" }
    ]
  },
  {
    id: "deal-4550719176306-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Panasonic Beauty Toilette DL-EVX20-WS trắng",
    note: "Yahoo! ¥26,190 − 6,449pt (27%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥19,741 → chênh lệch ¥21,000 − ¥19,741 = +¥1,259; còn 1 chiếc, gửi 21–22/12.",
    oldPrice: 24977,
    newPrice: 24977,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719176306",
    image: "images/4550719176306.jpg",
    buybackPrice: 21000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 19741,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 26190, url: "", affiliateUrl: "https://yahoo.jp/v94ReY" },
      { name: "楽天市場", price: 24977, url: "", affiliateUrl: "https://a.r10.to/h5XzYQ" }
    ]
  },
  {
    id: "deal-4988617350069-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in di động A4 Epson PX-S06B đen",
    note: "Yahoo! ¥27,280 − 5,480pt (22%) − coupon ¥200 (chưa nhận) = giá hiệu quả ¥21,600 → chênh lệch ¥20,000 − ¥21,600 = −¥1,600; đặt được, gửi đến 23/12.",
    oldPrice: 25674,
    newPrice: 25674,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4988617350069",
    image: "images/4988617350069.jpg",
    buybackPrice: 20000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 21600,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 27280, url: "", affiliateUrl: "https://yahoo.jp/PcWFfc" },
      { name: "楽天市場", price: 25674, url: "", affiliateUrl: "https://a.r10.to/hgnaxh" }
    ]
  },
  {
    id: "deal-4550719176283-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Panasonic Beauty Toilette DL-EVX20-P hồng pastel",
    note: "Yahoo! ¥25,928 − 3,084pt (13%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥22,844 → chênh lệch ¥21,000 − ¥22,844 = −¥1,844; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 24977,
    newPrice: 24977,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719176283",
    image: "images/4550719176283.jpg",
    buybackPrice: 21000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 22844,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 25928, url: "", affiliateUrl: "https://yahoo.jp/txFF9t" },
      { name: "楽天市場", price: 24977, url: "", affiliateUrl: "https://a.r10.to/hgYOuU" }
    ]
  },
  {
    id: "deal-4549980866566-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi không dây Panasonic MC-NX810KM-W kèm hộp sạch",
    note: "Yahoo! ¥59,800 − 10,382pt (19%) − coupon ¥1,500 = giá hiệu quả ¥47,918 → chênh lệch ¥48,000 − ¥47,918 = +¥82; còn 134 chiếc, giao ngày mai.",
    oldPrice: 59800,
    newPrice: 59800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980866566",
    image: "images/4549980866566.jpg",
    buybackPrice: 48000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 47918,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 59800, url: "", affiliateUrl: "https://yahoo.jp/zWcCYY" },
      { name: "楽天市場", price: 64800, url: "", affiliateUrl: "https://a.r10.to/hPMDrP" }
    ]
  },
  {
    id: "deal-4547333451278-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Bộ gậy golf Bridgestone BG-100 11 gậy kèm túi",
    note: "Yahoo! ¥82,500 − 13,574pt (18%) − coupon 15% ¥12,375 (chưa nhận) = giá hiệu quả ¥56,551 → chênh lệch ¥65,000 − ¥56,551 = +¥8,449; đặt được, giao 21/12.",
    oldPrice: 72910,
    newPrice: 72910,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547333451278",
    image: "images/4547333451278.jpg",
    buybackPrice: 65000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 56551,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 82500, url: "", affiliateUrl: "https://yahoo.jp/QXtQya" },
      { name: "楽天市場", price: 72910, url: "", affiliateUrl: "https://a.r10.to/h8JkCg" }
    ]
  },
  {
    id: "deal-4969929259127-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Bose QuietComfort Headphones đen",
    note: "Yahoo! ¥32,780 − 6,584pt (22%) − coupon ¥1,500 = giá hiệu quả ¥24,696 → chênh lệch ¥24,000 − ¥24,696 = −¥696; còn 103 chiếc, gửi đến 23/12.",
    oldPrice: 29259,
    newPrice: 29259,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4969929259127",
    image: "images/4969929259127.jpg",
    buybackPrice: 24000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 24696,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 32780, url: "", affiliateUrl: "https://yahoo.jp/pR-rtq" },
      { name: "楽天市場", price: 29259, url: "", affiliateUrl: "https://a.r10.to/hPZuO4" }
    ]
  },
  {
    id: "deal-6932554467388-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy tính bảng Xiaomi Redmi Pad 2 Pro 8GB/256GB bạc",
    note: "Yahoo! ¥49,982 − 10,038pt (22%) − coupon ¥1,500 = giá hiệu quả ¥38,444 → chênh lệch ¥39,000 − ¥38,444 = +¥556; còn 9 chiếc, giao ngày mai.",
    oldPrice: 49982,
    newPrice: 49982,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "6932554467388",
    image: "images/6932554467388.jpg",
    buybackPrice: 39000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 38444,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49982, url: "", affiliateUrl: "https://yahoo.jp/YsTQUo" },
      { name: "楽天市場", price: 52613, url: "", affiliateUrl: "https://a.r10.to/hgnav4" }
    ]
  },
  {
    id: "deal-0885155054982-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Robot hút bụi lau nhà iRobot Roomba Plus 515 Combo + trạm AutoWash đen",
    note: "Yahoo! ¥99,800 − 20,049pt (22%) − coupon ¥2,500 (chưa nhận) = giá hiệu quả ¥77,251 → chênh lệch ¥76,300 − ¥77,251 = −¥951; đặt được, gửi 24–26/12.",
    oldPrice: 99800,
    newPrice: 99800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "0885155054982",
    image: "images/0885155054982.jpg",
    buybackPrice: 76300,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 77251,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 99800, url: "", affiliateUrl: "https://yahoo.jp/TCJyZo" },
      { name: "楽天市場", price: 99800, url: "", affiliateUrl: "https://a.r10.to/hPIolj" }
    ]
  },
  {
    id: "deal-4961310149536-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Mâm đĩa than tự động Audio-Technica AT-LP60X đỏ",
    note: "Yahoo! ¥17,983 − 3,609pt (22%) − coupon ¥200 (chưa nhận) = giá hiệu quả ¥14,174 → chênh lệch ¥15,000 − ¥14,174 = +¥826; đặt trước.",
    oldPrice: 17983,
    newPrice: 17983,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4961310149536",
    image: "images/4961310149536.jpg",
    buybackPrice: 15000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 14174,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 17983, url: "", affiliateUrl: "https://yahoo.jp/rpaTu4" },
      { name: "楽天市場", price: 17983, url: "", affiliateUrl: "https://a.r10.to/h92N0G" }
    ]
  },
  {
    id: "deal-4548736132566-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe chống ồn Sony WH-1000XM5 đen",
    note: "Yahoo! ¥38,980 − 7,828pt (22%) − coupon ¥1,500 = giá hiệu quả ¥29,652 → chênh lệch ¥29,600 − ¥29,652 = −¥52; còn 352 chiếc, gửi đến 6/1.",
    oldPrice: 33892,
    newPrice: 33892,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736132566",
    image: "images/4548736132566.jpg",
    buybackPrice: 29600,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 29652,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 38980, url: "", affiliateUrl: "https://yahoo.jp/xKRZYh" },
      { name: "楽天市場", price: 33892, url: "", affiliateUrl: "https://a.r10.to/hg3tdO" }
    ]
  },
  {
    id: "deal-4978877545404-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh compact Kodak PIXPRO FZ55 bạc",
    note: "Yahoo! ¥25,080 − 5,038pt (22%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥20,042 → chênh lệch ¥20,300 − ¥20,042 = +¥258; đặt được, gửi đến 23/12.",
    oldPrice: 25079,
    newPrice: 25079,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4978877545404",
    image: "images/4978877545404.jpg",
    buybackPrice: 20300,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20042,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 25080, url: "", affiliateUrl: "https://yahoo.jp/qc7s5r" },
      { name: "楽天市場", price: 25079, url: "", affiliateUrl: "https://a.r10.to/hPFCe7" }
    ]
  },
  {
    id: "deal-4549980751800-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí tạo ẩm Panasonic nanoeX F-VXW90-W trắng (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥95,287 − 16,543pt (19%) − coupon ¥1,500 = giá hiệu quả ¥77,244 → chênh lệch ¥72,200 − ¥77,244 = −¥5,044; còn 15 chiếc, giao ngày mai.",
    oldPrice: 90916,
    newPrice: 90916,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980751800",
    image: "images/4549980751800.jpg",
    buybackPrice: 72200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 77244,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 95287, url: "", affiliateUrl: "https://yahoo.jp/YB5DAD" },
      { name: "楽天市場", price: 90916, url: "", affiliateUrl: "https://a.r10.to/h5cZ2y" }
    ]
  },
  {
    id: "deal-4548736161634-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Thiết bị truyền dữ liệu di động Sony PDT-FP1",
    note: "Yahoo! ¥144,866 − 26,617pt (20%) − coupon ¥1,500 = giá hiệu quả ¥116,749 → chênh lệch ¥112,500 − ¥116,749 = −¥4,249; đặt trước.",
    oldPrice: 139325,
    newPrice: 139325,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736161634",
    image: "images/4548736161634.jpg",
    buybackPrice: 112500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 116749,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 144866, url: "", affiliateUrl: "https://yahoo.jp/tsrB-K" },
      { name: "楽天市場", price: 139325, url: "", affiliateUrl: "https://a.r10.to/hFPpv3" }
    ]
  },
  {
    id: "deal-4580130922756-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Ống nhòm Nikon Monarch M5 12x50",
    note: "Yahoo! ¥48,469 − 9,736pt (22%) − coupon ¥1,500 = giá hiệu quả ¥37,233 → chênh lệch ¥37,800 − ¥37,233 = +¥567; còn ít, gửi đến 21/12.",
    oldPrice: 48469,
    newPrice: 48469,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580130922756",
    image: "images/4580130922756.jpg",
    buybackPrice: 37800,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 37233,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 48469, url: "", affiliateUrl: "https://yahoo.jp/6C2zsz" },
      { name: "楽天市場", price: 48469, url: "", affiliateUrl: "https://a.r10.to/h5WdyC" }
    ]
  },
  {
    id: "deal-4906128578239-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút ẩm sấy quần áo Corona CD-H1026(AE)",
    note: "Yahoo! ¥35,530 − 7,137pt (22%) − coupon ¥1,500 = giá hiệu quả ¥26,893 → chênh lệch ¥31,000 − ¥26,893 = +¥4,107; còn 135 chiếc, gửi đến 23/12.",
    oldPrice: 35530,
    newPrice: 35530,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4906128578239",
    image: "images/4906128578239.jpg",
    buybackPrice: 31000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 26893,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 35530, url: "", affiliateUrl: "https://yahoo.jp/qVV6RV" },
      { name: "楽天市場", price: 36365, url: "", affiliateUrl: "https://a.r10.to/hgvduW" }
    ]
  },
  {
    id: "deal-4960371006765-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 18-300mm F3.5-6.3 Di III-A VC VXD Sony E",
    note: "Yahoo! ¥74,931 − 15,052pt (22%) − coupon ¥1,500 = giá hiệu quả ¥58,379 → chênh lệch ¥57,600 − ¥58,379 = −¥779; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 73000,
    newPrice: 73000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006765",
    image: "images/4960371006765.jpg",
    buybackPrice: 57600,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 58379,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 74931, url: "", affiliateUrl: "https://yahoo.jp/6oXiCk" },
      { name: "楽天市場", price: 73000, url: "", affiliateUrl: "https://a.r10.to/hR14Z3" }
    ]
  },
  {
    id: "deal-4977766841245-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in laser màu A4 Brother JUSTIO HL-L8430CDW",
    note: "Yahoo! ¥48,500 − 9,742pt (22%) − coupon ¥1,500 = giá hiệu quả ¥37,258 → chênh lệch ¥37,800 − ¥37,258 = +¥542; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 48455,
    newPrice: 48455,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4977766841245",
    image: "images/4977766841245.jpg",
    buybackPrice: 37800,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 37258,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:30:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 48500, url: "", affiliateUrl: "https://yahoo.jp/uy6vzh" },
      { name: "楽天市場", price: 48455, url: "", affiliateUrl: "https://a.r10.to/hYxQow" }
    ]
  },
  {
    id: "deal-4904530146596-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng lò nướng Toshiba ER-40C(K) 18L đen",
    note: "Yahoo! ¥34,760 − 6,982pt (22%) − coupon ¥3,500 (chưa nhận) = giá hiệu quả ¥24,278 → chênh lệch ¥24,500 − ¥24,278 = +¥222; đặt được, giao 24–26/12.",
    oldPrice: 28964,
    newPrice: 28964,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904530146596",
    image: "images/4904530146596.jpg",
    buybackPrice: 24500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 24278,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 34760, url: "", affiliateUrl: "https://yahoo.jp/ncN_ks" },
      { name: "楽天市場", price: 28964, url: "", affiliateUrl: "https://a.r10.to/hP87zz" }
    ]
  },
  {
    id: "deal-4573626005361-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy tính bảng NEC LAVIE Tab T11N 8GB/256GB",
    note: "Yahoo! ¥54,800 − 11,008pt (22%) − coupon ¥1,500 = giá hiệu quả ¥42,292 → chênh lệch ¥42,500 − ¥42,292 = +¥208; còn 15 chiếc, giao đến 21/12.",
    oldPrice: 54800,
    newPrice: 54800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4573626005361",
    image: "images/4573626005361.jpg",
    buybackPrice: 42500,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 42292,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 54800, url: "", affiliateUrl: "https://yahoo.jp/oeRVog" },
      { name: "楽天市場", price: 57799, url: "", affiliateUrl: "https://a.r10.to/h4rQdB" }
    ]
  },
  {
    id: "deal-4988617516021-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun màu A4 Epson EP-887AW trắng",
    note: "Yahoo! ¥31,190 − 6,263pt (22%) − coupon ¥1,500 = giá hiệu quả ¥23,427 → chênh lệch ¥24,500 − ¥23,427 = +¥1,073; giá sale đến 18:00 ngày 19/12; đặt được, giao 21/12.",
    oldPrice: 31190,
    newPrice: 31190,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4988617516021",
    image: "images/4988617516021.jpg",
    buybackPrice: 24500,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 23427,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 31190, url: "", affiliateUrl: "https://yahoo.jp/XSujMUp" },
      { name: "楽天市場", price: 33212, url: "", affiliateUrl: "https://a.r10.to/hPqsjE" }
    ]
  },
  {
    id: "deal-4573640720127-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy tính bảng NEC LAVIE Tab T8 4GB/128GB xám",
    note: "Yahoo! ¥36,800 − 7,392pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥26,408 → chênh lệch ¥28,200 − ¥26,408 = +¥1,792; còn 100 chiếc, giao đến 21/12.",
    oldPrice: 36789,
    newPrice: 36789,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4573640720127",
    image: "images/4573640720127.jpg",
    buybackPrice: 28200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 26408,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 36800, url: "", affiliateUrl: "https://yahoo.jp/sDo3vXf" },
      { name: "楽天市場", price: 36789, url: "", affiliateUrl: "https://a.r10.to/hRrhaT" }
    ]
  },
  {
    id: "deal-4573318491960-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy chiếu BLUEWIDE BW-NP01 trắng",
    note: "Yahoo! ¥24,799 − 4,979pt (22%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥19,820 → chênh lệch ¥20,000 − ¥19,820 = +¥180; đặt trước, giao trong 21 ngày.",
    oldPrice: 24799,
    newPrice: 24799,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4573318491960",
    image: "images/4573318491960.jpg",
    buybackPrice: 20000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 19820,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 24799, url: "", affiliateUrl: "https://yahoo.jp/xgPkm5y" },
      { name: "楽天市場", price: 24799, url: "", affiliateUrl: "https://a.r10.to/hgv0p6" }
    ]
  },
  {
    id: "deal-4549980858912-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Panasonic Beauty Toilette DL-RT20-CP ngà pastel (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥41,884 − 7,271pt (19%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥31,613 → chênh lệch ¥32,500 − ¥31,613 = +¥887; còn 11 chiếc, giao ngày mai.",
    oldPrice: 38789,
    newPrice: 38789,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980858912",
    image: "images/4549980858912.jpg",
    buybackPrice: 32500,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 31613,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 41884, url: "", affiliateUrl: "https://yahoo.jp/nQ_7aV" },
      { name: "楽天市場", price: 38789, url: "", affiliateUrl: "https://a.r10.to/hgv0SL" }
    ]
  },
  {
    id: "deal-4549980858936-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Panasonic Beauty Toilette DL-RT20-WS trắng (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥41,884 − 7,271pt (19%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥31,613 → chênh lệch ¥32,500 − ¥31,613 = +¥887; còn 14 chiếc, giao ngày mai.",
    oldPrice: 39963,
    newPrice: 39963,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980858936",
    image: "images/4549980858936.jpg",
    buybackPrice: 32500,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 31613,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 41884, url: "", affiliateUrl: "https://yahoo.jp/y6uJpa" },
      { name: "楽天市場", price: 39963, url: "", affiliateUrl: "https://a.r10.to/hYN9B3" }
    ]
  },
  {
    id: "deal-4904710453667-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm áp suất IH Tiger JRD-A060 trắng ngà 3.5合",
    note: "Yahoo! ¥43,490 − 8,735pt (22%) − coupon ¥1,500 = giá hiệu quả ¥33,255 → chênh lệch ¥34,000 − ¥33,255 = +¥745; đặt được, giao đến 23/12.",
    oldPrice: 42699,
    newPrice: 42699,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904710453667",
    image: "images/4904710453667.jpg",
    buybackPrice: 34000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33255,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 43490, url: "", affiliateUrl: "https://yahoo.jp/oWTqn2" },
      { name: "楽天市場", price: 42699, url: "", affiliateUrl: "https://a.r10.to/hgu5mq" }
    ]
  },
  {
    id: "deal-4904710453650-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm áp suất IH Tiger JRD-A060 đen 3.5合",
    note: "Yahoo! ¥43,490 − 8,735pt (22%) − coupon ¥1,500 = giá hiệu quả ¥33,255 → chênh lệch ¥34,000 − ¥33,255 = +¥745; đặt được, giao đến 23/12.",
    oldPrice: 42699,
    newPrice: 42699,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904710453650",
    image: "images/4904710453650.jpg",
    buybackPrice: 34000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33255,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 43490, url: "", affiliateUrl: "https://yahoo.jp/ZvZ3ujP" },
      { name: "楽天市場", price: 42699, url: "", affiliateUrl: "https://a.r10.to/hP6A2H" }
    ]
  },
  {
    id: "deal-4902370552843-20261219",
    store: "2 sàn",
    category: "games",
    title: "Tay cầm Nintendo Switch 2 Pro Controller",
    note: "Yahoo! ¥9,980 − 1,276pt (14%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥8,704 → chênh lệch ¥8,800 − ¥8,704 = +¥96; còn 1,191 chiếc, giao đến 21/12.",
    oldPrice: 9890,
    newPrice: 9890,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4902370552843",
    image: "images/4902370552843.jpg",
    buybackPrice: 8800,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 8704,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 9980, url: "", affiliateUrl: "https://yahoo.jp/QGh-dG" },
      { name: "楽天市場", price: 9890, url: "", affiliateUrl: "https://a.r10.to/hghPK2" }
    ]
  },
  {
    id: "deal-4940577975201-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử TOTO Washlet K TCF8FK57#SC1 ngà pastel",
    note: "Yahoo! ¥27,500 − 5,524pt (22%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥21,976 → chênh lệch ¥22,000 − ¥21,976 = +¥24; còn 98 chiếc, giao đến 21/12.",
    oldPrice: 27500,
    newPrice: 27500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4940577975201",
    image: "images/4940577975201.jpg",
    buybackPrice: 22000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 21976,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 27500, url: "", affiliateUrl: "https://yahoo.jp/9H5jFz" },
      { name: "楽天市場", price: 28790, url: "", affiliateUrl: "https://a.r10.to/hghxlV" }
    ]
  },
  {
    id: "deal-4549980858943-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Panasonic Beauty Toilette DL-RT40-CP ngà pastel (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥54,450 − 9,454pt (19%) − coupon ¥4,000 (chưa nhận) = giá hiệu quả ¥40,996 → chênh lệch ¥41,800 − ¥40,996 = +¥804; còn 11 chiếc, giao ngày mai.",
    oldPrice: 51952,
    newPrice: 51952,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980858943",
    image: "images/4549980858943.jpg",
    buybackPrice: 41800,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 40996,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 54450, url: "", affiliateUrl: "https://yahoo.jp/umMBeb" },
      { name: "楽天市場", price: 51952, url: "", affiliateUrl: "https://a.r10.to/hgMGui" }
    ]
  },
  {
    id: "deal-4549980858967-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Panasonic Beauty Toilette DL-RT40-WS trắng (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥54,450 − 9,454pt (19%) − coupon ¥4,000 (chưa nhận) = giá hiệu quả ¥40,996 → chênh lệch ¥41,800 − ¥40,996 = +¥804; còn 17 chiếc, giao ngày mai.",
    oldPrice: 51952,
    newPrice: 51952,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980858967",
    image: "images/4549980858967.jpg",
    buybackPrice: 41800,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 40996,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 54450, url: "", affiliateUrl: "https://yahoo.jp/zatkji" },
      { name: "楽天市場", price: 51952, url: "", affiliateUrl: "https://a.r10.to/h8JV2l" }
    ]
  },
  {
    id: "deal-4904530140679-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Toshiba SCS-SCK7020-N ngà pastel (kèm bảo hành dài)",
    note: "Yahoo! ¥30,836 − 5,353pt (19%) − coupon ¥1,500 = giá hiệu quả ¥23,983 → chênh lệch ¥24,200 − ¥23,983 = +¥217; còn 2 chiếc, giao ngày mai.",
    oldPrice: 29799,
    newPrice: 29799,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904530140679",
    image: "images/4904530140679.jpg",
    buybackPrice: 24200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 23983,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 30836, url: "", affiliateUrl: "https://yahoo.jp/NA6NKV" },
      { name: "楽天市場", price: 29799, url: "", affiliateUrl: "https://a.r10.to/hPZYkv" }
    ]
  },
  {
    id: "deal-4549980769508-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Panasonic LUMIX G100D kèm ống kit 12-32mm",
    note: "Yahoo! ¥87,800 − 8,859pt (11%) − coupon ¥1,500 = giá hiệu quả ¥77,441 → chênh lệch ¥75,200 − ¥77,441 = −¥2,241; còn ít, giao 21/12.",
    oldPrice: 87800,
    newPrice: 87800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980769508",
    image: "images/4549980769508.jpg",
    buybackPrice: 75200,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 77441,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 87800, url: "", affiliateUrl: "https://yahoo.jp/unA4JR" },
      { name: "楽天市場", price: 94912, url: "", affiliateUrl: "https://a.r10.to/h556vO" }
    ]
  },
  {
    id: "deal-4550719151181-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bếp IH âm Panasonic KZ-F1T6XST 60cm bạc",
    note: "Yahoo! ¥102,095 − 20,509pt (22%) − coupon ¥1,500 = giá hiệu quả ¥80,086 → chênh lệch ¥78,000 − ¥80,086 = −¥2,086; còn 100 chiếc, giao đến 21/12.",
    oldPrice: 102095,
    newPrice: 102095,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719151181",
    image: "images/4550719151181.jpg",
    buybackPrice: 78000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 80086,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 102095, url: "", affiliateUrl: "https://yahoo.jp/RoCds5" },
      { name: "楽天市場", price: 102270, url: "", affiliateUrl: "https://a.r10.to/hgfvzJ" }
    ]
  },
  {
    id: "deal-0085126260651-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 105mm F2.8 DG DN MACRO Sony E",
    note: "Yahoo! ¥84,922 − 17,060pt (22%) − coupon ¥1,500 = giá hiệu quả ¥66,362 → chênh lệch ¥65,000 − ¥66,362 = −¥1,362; đặt trước, giao 1–2 tuần.",
    oldPrice: 84922,
    newPrice: 84922,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126260651",
    image: "images/0085126260651.jpg",
    buybackPrice: 65000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 66362,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 84922, url: "", affiliateUrl: "https://yahoo.jp/Zjj_it" },
      { name: "楽天市場", price: 84922, url: "", affiliateUrl: "https://a.r10.to/hPIqpC" }
    ]
  },
  {
    id: "deal-4904710453988-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi nướng đa năng Tiger CLX-A400KM 4.0L đen mờ",
    note: "Yahoo! ¥37,688 + ship ¥1,408 − 718pt (2%) − coupon ¥1,500 = giá hiệu quả ¥36,878 (gồm ship) → chênh lệch ¥39,000 − ¥36,878 = +¥2,122; còn 5 chiếc, giao trong 3 ngày.",
    oldPrice: 37688,
    newPrice: 37688,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904710453988",
    image: "images/4904710453988.jpg",
    buybackPrice: 39000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 36878,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 37688, url: "", affiliateUrl: "https://yahoo.jp/68YzJ7" },
      { name: "楽天市場", price: 49500, url: "", affiliateUrl: "https://a.r10.to/hg8SlP" }
    ]
  },
  {
    id: "deal-4974305224071-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng lò nướng Zojirushi EVERINO ES-GU26-WA trắng",
    note: "Yahoo! ¥39,341 − 3,252pt (9%) − coupon ¥1,500 = giá hiệu quả ¥34,589 → chênh lệch ¥35,500 − ¥34,589 = +¥911; còn 1 chiếc, giao trong ngày.",
    oldPrice: 39341,
    newPrice: 39341,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305224071",
    image: "images/4974305224071.jpg",
    buybackPrice: 35500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 34589,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39341, url: "", affiliateUrl: "https://yahoo.jp/v-Rc2H" },
      { name: "楽天市場", price: 43140, url: "", affiliateUrl: "https://a.r10.to/hgY0X4" }
    ]
  },
  {
    id: "deal-4550719418154-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm bay hơi Panasonic FE-KX07D-W trắng",
    note: "Yahoo! ¥29,207 − 5,867pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥20,340 → chênh lệch ¥21,000 − ¥20,340 = +¥660; đặt được, giao 24–26/12.",
    oldPrice: 26278,
    newPrice: 26278,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719418154",
    image: "images/4550719418154.jpg",
    buybackPrice: 21000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20340,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T13:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 29207, url: "", affiliateUrl: "https://yahoo.jp/WmpG4n" },
      { name: "楽天市場", price: 26278, url: "", affiliateUrl: "https://a.r10.to/hPsUb0" }
    ]
  },
  {
    id: "deal-4904710451816-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm áp suất IH Tiger JRT-A100KS 5.5合 đen",
    note: "Yahoo! ¥96,380 − 7,971pt (9%) − coupon ¥1,500 = giá hiệu quả ¥86,909 → chênh lệch ¥87,100 − ¥86,909 = +¥191; còn ít, giao ngày mai.",
    oldPrice: 96380,
    newPrice: 96380,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904710451816",
    image: "images/4904710451816.jpg",
    buybackPrice: 87100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 86909,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 96380, url: "", affiliateUrl: "https://yahoo.jp/oM2Cpd" },
      { name: "楽天市場", price: 98949, url: "", affiliateUrl: "https://a.r10.to/h9GgWd" }
    ]
  },
  {
    id: "deal-4011822320876-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa active tích hợp DAC ELAC Debut ConneX Adsum trắng (cặp)",
    note: "Yahoo! ¥100,980 − 20,286pt (22%) − coupon ¥1,500 = giá hiệu quả ¥79,194 → chênh lệch ¥77,000 − ¥79,194 = −¥2,194; đặt trước.",
    oldPrice: 94149,
    newPrice: 94149,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4011822320876",
    image: "images/4011822320876.jpg",
    buybackPrice: 77000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 79194,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 100980, url: "", affiliateUrl: "https://yahoo.jp/zPVXFtS" },
      { name: "楽天市場", price: 94149, url: "", affiliateUrl: "https://a.r10.to/hPT9nm" }
    ]
  },
  {
    id: "deal-4977766846172-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun A3 Brother PRIVIO MFC-J7110CDW",
    note: "Yahoo! ¥36,377 − 7,305pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥26,072 → chênh lệch ¥27,200 − ¥26,072 = +¥1,128; đặt được, gửi đến 23/12.",
    oldPrice: 36377,
    newPrice: 36377,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4977766846172",
    image: "images/4977766846172.jpg",
    buybackPrice: 27200,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 26072,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 36377, url: "", affiliateUrl: "https://yahoo.jp/X8hyQ6" },
      { name: "楽天市場", price: 37278, url: "", affiliateUrl: "https://a.r10.to/h5i1Dg" }
    ]
  },
  {
    id: "deal-4549873214559-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi túi giấy không dây Hitachi PKV-BK3P-C be",
    note: "Yahoo! ¥38,500 − 4,934pt (14%) − coupon ¥1,500 = giá hiệu quả ¥32,066 → chênh lệch ¥33,700 − ¥32,066 = +¥1,634; còn hàng, gửi 21/12.",
    oldPrice: 38500,
    newPrice: 38500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549873214559",
    image: "images/4549873214559.jpg",
    buybackPrice: 33700,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 32066,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 38500, url: "", affiliateUrl: "https://yahoo.jp/WExh7H" },
      { name: "楽天市場", price: 41400, url: "", affiliateUrl: "https://a.r10.to/hg9RjP" }
    ]
  },
  {
    id: "deal-4988617516045-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun màu A4 Epson Colorio EP-817A",
    note: "Yahoo! ¥29,150 − 5,855pt (22%) − coupon ¥2,100 (chưa nhận) = giá hiệu quả ¥21,195 → chênh lệch ¥21,000 − ¥21,195 = −¥195; đặt được, gửi đến 23/12.",
    oldPrice: 29068,
    newPrice: 29068,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4988617516045",
    image: "images/4988617516045.jpg",
    buybackPrice: 21000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 21195,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 29150, url: "", affiliateUrl: "https://yahoo.jp/UwvoJm" },
      { name: "楽天市場", price: 29068, url: "", affiliateUrl: "https://a.r10.to/h88bDA" }
    ]
  },
  {
    id: "deal-4547410310412-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Fujinon XF35mmF2 R WR bạc",
    note: "Yahoo! ¥56,947 − 11,438pt (22%) − coupon ¥1,500 = giá hiệu quả ¥44,009 → chênh lệch ¥44,000 − ¥44,009 = −¥9; sắp hết, gửi đến 21/12.",
    oldPrice: 52177,
    newPrice: 52177,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410310412",
    image: "images/4547410310412.jpg",
    buybackPrice: 44000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 44009,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 56947, url: "", affiliateUrl: "https://yahoo.jp/X5Axxu" },
      { name: "楽天市場", price: 52177, url: "", affiliateUrl: "https://a.r10.to/hPl5Ob" }
    ]
  },
  {
    id: "deal-4549980869505-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy pha cà phê Panasonic NC-A58-K đen",
    note: "Yahoo! ¥23,036 − 3,997pt (19%) − coupon ¥2,000 (chưa nhận) = giá hiệu quả ¥17,039 → chênh lệch ¥17,800 − ¥17,039 = +¥761; còn hàng, giao ngày mai.",
    oldPrice: 21979,
    newPrice: 21979,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980869505",
    image: "images/4549980869505.jpg",
    buybackPrice: 17800,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 17039,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 23036, url: "", affiliateUrl: "https://yahoo.jp/pRZ8GRp" },
      { name: "楽天市場", price: 21979, url: "", affiliateUrl: "https://a.r10.to/hYxHTE" }
    ]
  },
  {
    id: "deal-4988028542343-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Màn hình định vị ô tô Pioneer AVIC-RW723 7V HD",
    note: "Yahoo! ¥119,980 − 18,013pt (16%) − coupon ¥5,000 (chưa nhận) = giá hiệu quả ¥96,967 → chênh lệch ¥93,000 − ¥96,967 = −¥3,967; còn hàng, gửi đến 21/12.",
    oldPrice: 117680,
    newPrice: 117680,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028542343",
    image: "images/4988028542343.jpg",
    buybackPrice: 93000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 96967,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 119980, url: "", affiliateUrl: "https://yahoo.jp/xJCRAtJ" },
      { name: "楽天市場", price: 117680, url: "", affiliateUrl: "https://a.r10.to/hYcSgK" }
    ]
  },
  {
    id: "deal-4548736155725-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Sony VLOGCAM ZV-1 II trắng",
    note: "Yahoo! ¥112,800 − 22,483pt (22%) − coupon ¥1,500 = giá hiệu quả ¥88,817 → chênh lệch ¥86,000 − ¥88,817 = −¥2,817; còn hàng, gửi đến 21/12.",
    oldPrice: 107300,
    newPrice: 107300,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736155725",
    image: "images/4548736155725.jpg",
    buybackPrice: 86000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 88817,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 112800, url: "", affiliateUrl: "https://yahoo.jp/zTu3oC" },
      { name: "楽天市場", price: 107300, url: "", affiliateUrl: "https://a.r10.to/h5RLst" }
    ]
  },
  {
    id: "deal-4978877545381-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh compact Kodak PIXPRO FZ55 xanh dương",
    note: "Yahoo! ¥25,080 − 5,038pt (22%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥20,042 → chênh lệch ¥20,100 − ¥20,042 = +¥58; đặt được, gửi đến 23/12.",
    oldPrice: 24551,
    newPrice: 24551,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4978877545381",
    image: "images/4978877545381.jpg",
    buybackPrice: 20100,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20042,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 25080, url: "", affiliateUrl: "https://yahoo.jp/wQWwFx" },
      { name: "楽天市場", price: 24551, url: "", affiliateUrl: "https://a.r10.to/h9rM8M" }
    ]
  },
  {
    id: "deal-4550719153451-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Chuông cửa có hình Panasonic VL-N35BHL kèm màn hình không dây",
    note: "Yahoo! ¥34,967 − 4,798pt (15%) − coupon ¥1,500 = giá hiệu quả ¥28,669 → chênh lệch ¥28,500 − ¥28,669 = −¥169; đặt trước.",
    oldPrice: 34967,
    newPrice: 34967,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719153451",
    image: "images/4550719153451.jpg",
    buybackPrice: 28500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 28669,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 34967, url: "", affiliateUrl: "https://yahoo.jp/vL3mnx" },
      { name: "楽天市場", price: 34967, url: "", affiliateUrl: "https://a.r10.to/hg8IPV" }
    ]
  },
  {
    id: "deal-4549980725788-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi LCD 4K Panasonic TH-43MR770 43 inch kèm HDD 2TB và đầu Blu-ray",
    note: "Yahoo! ¥139,800 − 26,107pt (20%) − coupon ¥5,000 (chưa nhận) = giá hiệu quả ¥108,693 → chênh lệch ¥108,000 − ¥108,693 = −¥693; còn hàng, gửi trong 7 ngày.",
    oldPrice: 139800,
    newPrice: 139800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980725788",
    image: "images/4549980725788.jpg",
    buybackPrice: 108000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 108693,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 139800, url: "", affiliateUrl: "https://yahoo.jp/S3cKoU" },
      { name: "楽天市場", price: 152753, url: "", affiliateUrl: "https://a.r10.to/hPCKT6" }
    ]
  },
  {
    id: "deal-4989027027015-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi OLED 4K LG OLED55C4PJA 55 inch",
    note: "Yahoo! ¥315,800 − 13,028pt (5%) − coupon ¥1,500 = giá hiệu quả ¥301,272 → chênh lệch ¥166,000 − ¥301,272 = −¥135,272; còn 2 chiếc, gửi 21/12.",
    oldPrice: 315800,
    newPrice: 315800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4989027027015",
    image: "images/4989027027015.jpg",
    buybackPrice: 166000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 301272,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 315800, url: "", affiliateUrl: "https://yahoo.jp/6sej7p" },
      { name: "楽天市場", price: 315800, url: "", affiliateUrl: "https://a.r10.to/h8x2pC" }
    ]
  },
  {
    id: "deal-4549576296715-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy tính bảng Microsoft Surface Pro 12 inch 16GB/256GB đen",
    note: "Yahoo! ¥223,526 − 37,682pt (18%) − coupon ¥1,500 = giá hiệu quả ¥184,344 → chênh lệch ¥181,200 − ¥184,344 = −¥3,144; đặt trước, gửi 24–26/12.",
    oldPrice: 218067,
    newPrice: 218067,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4549576296715",
    image: "images/4549576296715.jpg",
    buybackPrice: 181200,
    buybackShop: "買取ルデヤ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 184344,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 223526, url: "", affiliateUrl: "https://yahoo.jp/5BKKH3" },
      { name: "楽天市場", price: 218067, url: "", affiliateUrl: "https://a.r10.to/hg8SyS" }
    ]
  },
  {
    id: "deal-4969929262080-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa tivi Bose TV Speaker thế hệ 2",
    note: "Yahoo! ¥33,660 − 6,762pt (22%) − coupon ¥1,600 (chưa nhận) = giá hiệu quả ¥25,298 → chênh lệch ¥26,500 − ¥25,298 = +¥1,202; đặt được, gửi đến 23/12.",
    oldPrice: 33389,
    newPrice: 33389,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4969929262080",
    image: "images/4969929262080.jpg",
    buybackPrice: 26500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25298,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33660, url: "", affiliateUrl: "https://yahoo.jp/V5d-Qw" },
      { name: "楽天市場", price: 33389, url: "", affiliateUrl: "https://a.r10.to/hYXBFN" }
    ]
  },
  {
    id: "deal-4582239434642-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Điện thoại Motorola edge 60 8GB/128GB xanh shamrock",
    note: "Yahoo! ¥45,569 − 7,909pt (19%) − coupon ¥1,500 = giá hiệu quả ¥36,160 → chênh lệch ¥35,500 − ¥36,160 = −¥660; còn hàng, giao ngày mai.",
    oldPrice: 44322,
    newPrice: 44322,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4582239434642",
    image: "images/4582239434642.jpg",
    buybackPrice: 35500,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 36160,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 45569, url: "", affiliateUrl: "https://yahoo.jp/5fDTUi" },
      { name: "楽天市場", price: 44322, url: "", affiliateUrl: "https://a.r10.to/hg0u0S" }
    ]
  },
  {
    id: "deal-4548736175624-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony FE 28-70mm F3.5-5.6 OSS II",
    note: "Yahoo! ¥38,610 − 7,757pt (22%) − coupon ¥1,500 = giá hiệu quả ¥29,353 → chênh lệch ¥30,200 − ¥29,353 = +¥847; đặt trước, giao từ cuối 1/2027.",
    oldPrice: 38610,
    newPrice: 38610,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736175624",
    image: "images/4548736175624.jpg",
    buybackPrice: 30200,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 29353,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 38610, url: "", affiliateUrl: "https://yahoo.jp/XtA7XT" },
      { name: "楽天市場", price: 38964, url: "", affiliateUrl: "https://a.r10.to/hPqyTk" }
    ]
  },
  {
    id: "deal-4549980769492-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Panasonic LUMIX G100DW kèm hai ống kit",
    note: "Yahoo! ¥107,900 − 21,676pt (22%) − coupon ¥1,500 = giá hiệu quả ¥84,724 → chênh lệch ¥82,100 − ¥84,724 = −¥2,624; đặt trước, gửi 5–7 ngày.",
    oldPrice: 107900,
    newPrice: 107900,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980769492",
    image: "images/4549980769492.jpg",
    buybackPrice: 82100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 84724,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 107900, url: "", affiliateUrl: "https://yahoo.jp/UYEUPh" },
      { name: "楽天市場", price: 107900, url: "", affiliateUrl: "https://a.r10.to/h9rMRF" }
    ]
  },
  {
    id: "deal-4977766784115-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in nhãn Brother QL-1115NWB",
    note: "Yahoo! ¥43,712 − 8,779pt (22%) − coupon ¥1,500 = giá hiệu quả ¥33,433 → chênh lệch ¥34,000 − ¥33,433 = +¥567; còn hàng, gửi đến 21/12.",
    oldPrice: 42922,
    newPrice: 42922,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4977766784115",
    image: "images/4977766784115.jpg",
    buybackPrice: 34000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33433,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 43712, url: "", affiliateUrl: "https://yahoo.jp/SHJ-5D" },
      { name: "楽天市場", price: 42922, url: "", affiliateUrl: "https://a.r10.to/h5fr2i" }
    ]
  },
  {
    id: "deal-4904710441084-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm áp suất IH Tiger JPL-T100-KG 5.5合 đen",
    note: "Yahoo! ¥62,280 − 5,717pt (10%) − coupon ¥1,500 = giá hiệu quả ¥55,063 → chênh lệch ¥54,700 − ¥55,063 = −¥363; đặt trước, gửi 5–7 ngày.",
    oldPrice: 62280,
    newPrice: 62280,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904710441084",
    image: "images/4904710441084.jpg",
    buybackPrice: 54700,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 55063,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 62280, url: "", affiliateUrl: "https://yahoo.jp/PDVAoKu" },
      { name: "楽天市場", price: 64799, url: "", affiliateUrl: "https://a.r10.to/hekoif" }
    ]
  },
  {
    id: "deal-4904710443446-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm áp suất IH Tiger JPV-Y180 10合",
    note: "Yahoo! ¥30,480 − 3,628pt (13%) − coupon ¥1,500 = giá hiệu quả ¥25,352 → chênh lệch ¥26,500 − ¥25,352 = +¥1,148; còn 4 chiếc, gửi 21/12.",
    oldPrice: 29470,
    newPrice: 29470,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904710443446",
    image: "images/4904710443446.jpg",
    buybackPrice: 26500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25352,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 30480, url: "", affiliateUrl: "https://yahoo.jp/T_F_Rw" },
      { name: "楽天市場", price: 29470, url: "", affiliateUrl: "https://a.r10.to/h5ZJWi" }
    ]
  },
  {
    id: "deal-4550719207710-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy xử lý rác hữu cơ Panasonic MS-N25 H",
    note: "Yahoo! ¥65,939 − 9,050pt (15%) − coupon ¥1,500 = giá hiệu quả ¥55,389 → chênh lệch ¥52,500 − ¥55,389 = −¥2,889; đặt trước, gửi 22–24/12.",
    oldPrice: 65800,
    newPrice: 65800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719207710",
    image: "images/4550719207710.jpg",
    buybackPrice: 52500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 55389,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 65939, url: "", affiliateUrl: "https://yahoo.jp/u6DA6u" },
      { name: "楽天市場", price: 65800, url: "", affiliateUrl: "https://a.r10.to/hgTOx2" }
    ]
  },
  {
    id: "deal-4549980858974-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Panasonic Beauty Toilette DL-RT50-CP ngà pastel (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥59,686 − 10,362pt (19%) − coupon ¥5,000 = giá hiệu quả ¥44,324 → chênh lệch ¥45,500 − ¥44,324 = +¥1,176; còn 13 chiếc, giao ngày mai.",
    oldPrice: 55570,
    newPrice: 55570,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980858974",
    image: "images/4549980858974.jpg",
    buybackPrice: 45500,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 44324,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 59686, url: "", affiliateUrl: "https://yahoo.jp/8BqdGA" },
      { name: "楽天市場", price: 55570, url: "", affiliateUrl: "https://a.r10.to/hFIG5K" }
    ]
  },
  {
    id: "deal-4549980858998-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Panasonic Beauty Toilette DL-RT50-WS trắng (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥59,686 − 10,362pt (19%) − coupon ¥5,000 = giá hiệu quả ¥44,324 → chênh lệch ¥45,500 − ¥44,324 = +¥1,176; còn 8 chiếc, giao ngày mai.",
    oldPrice: 55910,
    newPrice: 55910,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980858998",
    image: "images/4549980858998.jpg",
    buybackPrice: 45500,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 44324,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 59686, url: "", affiliateUrl: "https://yahoo.jp/RMJhKe" },
      { name: "楽天市場", price: 55910, url: "", affiliateUrl: "https://a.r10.to/hFkccj" }
    ]
  },
  {
    id: "deal-4978877545398-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh compact Kodak PIXPRO FZ55 hồng",
    note: "Yahoo! ¥25,080 − 5,038pt (22%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥20,042 → chênh lệch ¥20,000 − ¥20,042 = −¥42; đặt được, gửi đến 23/12.",
    oldPrice: 25079,
    newPrice: 25079,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4978877545398",
    image: "images/4978877545398.jpg",
    buybackPrice: 20000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20042,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 25080, url: "", affiliateUrl: "https://yahoo.jp/r7FL98" },
      { name: "楽天市場", price: 25079, url: "", affiliateUrl: "https://a.r10.to/hgvjSh" }
    ]
  },
  {
    id: "deal-0753759362713-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ thông minh Garmin Venu 4 41mm bạc/tím",
    note: "Yahoo! ¥79,800 − 16,031pt (22%) − coupon 10% ¥7,980 (chưa nhận) = giá hiệu quả ¥55,789 → chênh lệch ¥53,500 − ¥55,789 = −¥2,289; còn 5 chiếc, gửi 21/12.",
    oldPrice: 65227,
    newPrice: 65227,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759362713",
    image: "images/0753759362713.jpg",
    buybackPrice: 53500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 55789,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 79800, url: "", affiliateUrl: "https://yahoo.jp/5vdczf" },
      { name: "楽天市場", price: 65227, url: "", affiliateUrl: "https://a.r10.to/heko58" }
    ]
  },
  {
    id: "deal-4550719178447-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy cạo râu Panasonic Lamdash Palm In ES-P530U-K đen mờ",
    note: "Yahoo! ¥33,968 − 4,043pt (13%) − coupon ¥1,500 = giá hiệu quả ¥28,425 → chênh lệch ¥26,500 − ¥28,425 = −¥1,925; đặt trước, gửi 5–7 ngày.",
    oldPrice: 33414,
    newPrice: 33414,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4550719178447",
    image: "images/4550719178447.jpg",
    buybackPrice: 26500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 28425,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33968, url: "", affiliateUrl: "https://yahoo.jp/9pKoGX" },
      { name: "楽天市場", price: 33414, url: "", affiliateUrl: "https://a.r10.to/hPG9le" }
    ]
  },
  {
    id: "deal-4550719040454-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi túi giấy Panasonic MC-JP890K-H xám nhạt",
    note: "Yahoo! ¥47,955 − 6,580pt (15%) − coupon ¥1,500 = giá hiệu quả ¥39,875 → chênh lệch ¥38,500 − ¥39,875 = −¥1,375; đặt trước, gửi 5–7 ngày.",
    oldPrice: 47843,
    newPrice: 47843,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719040454",
    image: "images/4550719040454.jpg",
    buybackPrice: 38500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 39875,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 47955, url: "", affiliateUrl: "https://yahoo.jp/RpB97Z" },
      { name: "楽天市場", price: 47843, url: "", affiliateUrl: "https://a.r10.to/h5gHf1" }
    ]
  },
  {
    id: "deal-4906128588931-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Quạt sưởi dầu Corona FH-M2526Y(W) mini trắng mờ",
    note: "Yahoo! ¥19,674 − 3,951pt (22%) − coupon ¥200 (chưa nhận) = giá hiệu quả ¥15,523 → chênh lệch ¥15,500 − ¥15,523 = −¥23; đặt được, gửi đến 23/12.",
    oldPrice: 18790,
    newPrice: 18790,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4906128588931",
    image: "images/4906128588931.jpg",
    buybackPrice: 15500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 15523,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 19674, url: "", affiliateUrl: "https://yahoo.jp/p5ojYq" },
      { name: "楽天市場", price: 18790, url: "", affiliateUrl: "https://a.r10.to/h5gHtt" }
    ]
  },
  {
    id: "deal-4549292240238-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun A4 Canon GX7130 trắng",
    note: "Yahoo! ¥78,500 − 15,769pt (22%) − coupon ¥2,500 (chưa nhận) = giá hiệu quả ¥60,231 → chênh lệch ¥60,000 − ¥60,231 = −¥231; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 74473,
    newPrice: 74473,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4549292240238",
    image: "images/4549292240238.jpg",
    buybackPrice: 60000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 60231,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 78500, url: "", affiliateUrl: "https://yahoo.jp/NvVwJJ" },
      { name: "楽天市場", price: 74473, url: "", affiliateUrl: "https://a.r10.to/hFw8Yz" }
    ]
  },
  {
    id: "deal-0753759350741-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ golf Garmin Approach S50 đen",
    note: "Yahoo! ¥49,800 − 10,004pt (22%) − coupon 10% ¥4,980 (chưa nhận) = giá hiệu quả ¥34,816 → chênh lệch ¥38,500 − ¥34,816 = +¥3,684; đặt trước.",
    oldPrice: 44999,
    newPrice: 44999,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759350741",
    image: "images/0753759350741.jpg",
    buybackPrice: 38500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 34816,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49800, url: "", affiliateUrl: "https://yahoo.jp/p9pAy9n" },
      { name: "楽天市場", price: 44999, url: "", affiliateUrl: "https://a.r10.to/hYFauE" }
    ]
  },
  {
    id: "deal-4549292219708-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun A4 Canon GIGA TANK GX2030",
    note: "Yahoo! ¥39,800 − 7,995pt (22%) − coupon ¥2,500 (chưa nhận) = giá hiệu quả ¥29,305 → chênh lệch ¥31,000 − ¥29,305 = +¥1,695; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 37777,
    newPrice: 37777,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4549292219708",
    image: "images/4549292219708.jpg",
    buybackPrice: 31000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 29305,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39800, url: "", affiliateUrl: "https://yahoo.jp/yamGBw" },
      { name: "楽天市場", price: 37777, url: "", affiliateUrl: "https://a.r10.to/hgfkgP" }
    ]
  },
  {
    id: "deal-4902370553260-20261219",
    store: "2 sàn",
    category: "games",
    title: "Game Nintendo Switch 2 Mario Kart World",
    note: "Yahoo! ¥8,880 − 1,297pt (16%) − coupon ¥400 = giá hiệu quả ¥7,183 → chênh lệch ¥8,000 − ¥7,183 = +¥817; còn 3,552 chiếc, gửi đến 21/12.",
    oldPrice: 8700,
    newPrice: 8700,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4902370553260",
    image: "images/4902370553260.jpg",
    buybackPrice: 8000,
    buybackShop: "モバイル一番",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 7183,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 8880, url: "", affiliateUrl: "https://yahoo.jp/tpmCZ9" },
      { name: "楽天市場", price: 8700, url: "", affiliateUrl: "https://a.r10.to/h5XFCW" }
    ]
  },
  {
    id: "deal-4548848377077-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy sưởi hồng ngoại Daikin Ceramheat ERKS10NS",
    note: "Yahoo! ¥50,300 − 4,159pt (9%) − coupon ¥1,500 = giá hiệu quả ¥44,641 → chênh lệch ¥48,000 − ¥44,641 = +¥3,359; còn 118 chiếc, gửi 1–3 ngày.",
    oldPrice: 48499,
    newPrice: 48499,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4548848377077",
    image: "images/4548848377077.jpg",
    buybackPrice: 48000,
    buybackShop: "ドラゴンモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 44641,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 50300, url: "", affiliateUrl: "https://yahoo.jp/WqVsqy" },
      { name: "楽天市場", price: 48499, url: "", affiliateUrl: "https://a.r10.to/h5rB9T" }
    ]
  },
  {
    id: "deal-4547410437980-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Fujinon XF70-300mm F4-5.6 R LM OIS WR",
    note: "Yahoo! ¥104,800 − 10,575pt (11%) − coupon ¥1,500 = giá hiệu quả ¥92,725 → chênh lệch ¥92,600 − ¥92,725 = −¥125; đặt trước, gửi 3 ngày nếu có hàng hãng.",
    oldPrice: 104800,
    newPrice: 104800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410437980",
    image: "images/4547410437980.jpg",
    buybackPrice: 92600,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 92725,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 104800, url: "", affiliateUrl: "https://yahoo.jp/SSVZSP" },
      { name: "楽天市場", price: 112860, url: "", affiliateUrl: "https://a.r10.to/hY9nA5" }
    ]
  },
  {
    id: "deal-4902370554892-20261219",
    store: "2 sàn",
    category: "games",
    title: "Game Nintendo Switch 2 Switch Sports Resort",
    note: "Yahoo! ¥6,350 − 753pt (13%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥5,597 → chênh lệch ¥5,700 − ¥5,597 = +¥103; đặt trước, gửi 3–5 ngày.",
    oldPrice: 6210,
    newPrice: 6210,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4902370554892",
    image: "images/4902370554892.jpg",
    buybackPrice: 5700,
    buybackShop: "買取ホムラ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 5597,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 6350, url: "", affiliateUrl: "https://yahoo.jp/w48d3P" },
      { name: "楽天市場", price: 6210, url: "", affiliateUrl: "https://a.r10.to/hPbvwR" }
    ]
  },
  {
    id: "deal-4550719030349-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy trị liệu cao tần Panasonic Coricoran Wide 3D EW-RA561-K đen",
    note: "Yahoo! ¥56,911 − 14,018pt (27%) − coupon ¥2,000 (chưa nhận) = giá hiệu quả ¥40,893 → chênh lệch ¥40,000 − ¥40,893 = −¥893; còn 9 chiếc, gửi 21–22/12.",
    oldPrice: 48850,
    newPrice: 48850,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4550719030349",
    image: "images/4550719030349.jpg",
    buybackPrice: 40000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 40893,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 56911, url: "", affiliateUrl: "https://yahoo.jp/6RMu6yL" },
      { name: "楽天市場", price: 48850, url: "", affiliateUrl: "https://a.r10.to/hgvjmC" }
    ]
  },
  {
    id: "deal-4549980997178-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Đèn trần LED Panasonic Palook HH-CM2037A 20畳",
    note: "Yahoo! ¥49,954 − 4,130pt (9%) − coupon 10% ¥4,995 (chưa nhận) = giá hiệu quả ¥40,829 → chênh lệch ¥40,000 − ¥40,829 = −¥829; còn 8 chiếc, gửi đến 12/1.",
    oldPrice: 49954,
    newPrice: 49954,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980997178",
    image: "images/4549980997178.jpg",
    buybackPrice: 40000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 40829,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49954, url: "", affiliateUrl: "https://yahoo.jp/SqZD3j" },
      { name: "楽天市場", price: 49954, url: "", affiliateUrl: "https://a.r10.to/hP9WCM" }
    ]
  },
  {
    id: "deal-4573525920420-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy tính bảng NEC LAVIE Tab T8 PC-T0855KAS 8.7 inch",
    note: "Yahoo! ¥32,780 − 6,584pt (22%) − coupon ¥1,500 = giá hiệu quả ¥24,696 → chênh lệch ¥25,700 − ¥24,696 = +¥1,004; còn 47 chiếc, gửi đến 23/12.",
    oldPrice: 31700,
    newPrice: 31700,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4573525920420",
    image: "images/4573525920420.jpg",
    buybackPrice: 25700,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 24696,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 32780, url: "", affiliateUrl: "https://yahoo.jp/pJ_WF7" },
      { name: "楽天市場", price: 31700, url: "", affiliateUrl: "https://a.r10.to/heGSpi" }
    ]
  },
  {
    id: "deal-4936080896829-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Camera hành trình GoPro HERO9 Black gói giới hạn",
    note: "Yahoo! ¥32,960 − 2,724pt (9%) − coupon ¥1,500 = giá hiệu quả ¥28,736 → chênh lệch ¥31,000 − ¥28,736 = +¥2,264; còn 7 chiếc, gửi 22–23/12.",
    oldPrice: 32960,
    newPrice: 32960,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4936080896829",
    image: "images/4936080896829.jpg",
    buybackPrice: 31000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 28736,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 32960, url: "", affiliateUrl: "https://yahoo.jp/PkTuj2" },
      { name: "楽天市場", price: 34140, url: "", affiliateUrl: "https://a.r10.to/hP5IJp" }
    ]
  },
  {
    id: "deal-4550556201568-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Điện thoại Sharp AQUOS wish6 4GB/128GB xanh sora",
    note: "Yahoo! ¥48,800 − 9,803pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥35,997 → chênh lệch ¥37,700 − ¥35,997 = +¥1,703; còn 99 chiếc, gửi đến 21/12.",
    oldPrice: 48800,
    newPrice: 48800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556201568",
    image: "images/4550556201568.jpg",
    buybackPrice: 37700,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35997,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 48800, url: "", affiliateUrl: "https://yahoo.jp/9sRYqF" },
      { name: "楽天市場", price: 48800, url: "", affiliateUrl: "https://a.r10.to/hP4mHS" }
    ]
  },
  {
    id: "deal-4550556201575-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Điện thoại Sharp AQUOS wish6 4GB/128GB đen sumi",
    note: "Yahoo! ¥48,800 − 9,803pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥35,997 → chênh lệch ¥37,700 − ¥35,997 = +¥1,703; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 48800,
    newPrice: 48800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550556201575",
    image: "images/4550556201575.jpg",
    buybackPrice: 37700,
    buybackShop: "ゲストモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35997,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 48800, url: "", affiliateUrl: "https://yahoo.jp/zN7upq" },
      { name: "楽天市場", price: 48800, url: "", affiliateUrl: "https://a.r10.to/hPCCFe" }
    ]
  },
  {
    id: "deal-4977766846141-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun A3 Brother MFC-J7310CDW hai khay",
    note: "Yahoo! ¥47,955 − 9,631pt (22%) − coupon ¥1,500 = giá hiệu quả ¥36,824 → chênh lệch ¥37,000 − ¥36,824 = +¥176; sắp hết, gửi đến 21/12.",
    oldPrice: 47955,
    newPrice: 47955,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4977766846141",
    image: "images/4977766846141.jpg",
    buybackPrice: 37000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 36824,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 47955, url: "", affiliateUrl: "https://yahoo.jp/vfN5UG" },
      { name: "楽天市場", price: 47955, url: "", affiliateUrl: "https://a.r10.to/hPLUPG" }
    ]
  },
  {
    id: "deal-4550719008973-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy rửa bát Panasonic NP-TSK2-C be nhạt",
    note: "Yahoo! ¥69,935 − 5,783pt (9%) − coupon 10% ¥6,993 (chưa nhận) = giá hiệu quả ¥57,159 → chênh lệch ¥55,500 − ¥57,159 = −¥1,659; còn 10 chiếc, gửi đến 30/12.",
    oldPrice: 69935,
    newPrice: 69935,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719008973",
    image: "images/4550719008973.jpg",
    buybackPrice: 55500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 57159,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 69935, url: "", affiliateUrl: "https://yahoo.jp/NRmxQTx" },
      { name: "楽天市場", price: 69935, url: "", affiliateUrl: "https://a.r10.to/hRVBNS" }
    ]
  },
  {
    id: "deal-4515777627450-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy chiếu gia đình Acer H6815P 4K",
    note: "Yahoo! ¥154,150 − 27,553pt (19%) − coupon ¥1,500 = giá hiệu quả ¥125,097 → chênh lệch ¥120,000 − ¥125,097 = −¥5,097; đặt trước, gửi 2–3 tháng.",
    oldPrice: 139167,
    newPrice: 139167,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4515777627450",
    image: "images/4515777627450.jpg",
    buybackPrice: 120000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 125097,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 154150, url: "", affiliateUrl: "https://yahoo.jp/ZG8Tpa" },
      { name: "楽天市場", price: 139167, url: "", affiliateUrl: "https://a.r10.to/hYFaO7" }
    ]
  },
  {
    id: "deal-4549980975022-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy sấy tóc Panasonic Nanocare EH-NA0K-K đen than",
    note: "Yahoo! ¥32,223 − 2,664pt (9%) − coupon ¥1,500 = giá hiệu quả ¥28,059 → chênh lệch ¥28,300 − ¥28,059 = +¥241; còn 1 chiếc, gửi đến 23/12.",
    oldPrice: 31631,
    newPrice: 31631,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4549980975022",
    image: "images/4549980975022.jpg",
    buybackPrice: 28300,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 28059,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 32223, url: "", affiliateUrl: "https://yahoo.jp/64PoSz" },
      { name: "楽天市場", price: 31631, url: "", affiliateUrl: "https://a.r10.to/hP5nXI" }
    ]
  },
  {
    id: "deal-0753759352127-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ thông minh Garmin vivoactive 6 xanh jasper",
    note: "Yahoo! ¥46,740 − 9,388pt (22%) − coupon ¥1,500 = giá hiệu quả ¥35,852 → chênh lệch ¥35,000 − ¥35,852 = −¥852; còn hàng, gửi đến 21/12.",
    oldPrice: 43147,
    newPrice: 43147,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759352127",
    image: "images/0753759352127.jpg",
    buybackPrice: 35000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35852,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 46740, url: "", affiliateUrl: "https://yahoo.jp/NPa8HU" },
      { name: "楽天市場", price: 43147, url: "", affiliateUrl: "https://a.r10.to/h8zFOo" }
    ]
  },
  {
    id: "deal-4549550413084-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa hội nghị Elecom LBT-SP02M2BK đen",
    note: "Yahoo! ¥7,866 − 1,579pt (22%) − coupon 5% ¥393 (chưa nhận) = giá hiệu quả ¥5,894 → chênh lệch ¥7,000 − ¥5,894 = +¥1,106; đặt được, gửi 24–26/12.",
    oldPrice: 7866,
    newPrice: 7866,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4549550413084",
    image: "images/4549550413084.jpg",
    buybackPrice: 7000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 5894,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 7866, url: "", affiliateUrl: "https://yahoo.jp/7bnvYm" },
      { name: "楽天市場", price: 7866, url: "", affiliateUrl: "https://a.r10.to/hPnq0K" }
    ]
  },
  {
    id: "deal-4054278300320-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy xịt rửa áp lực Kärcher K2 Silent",
    note: "Yahoo! ¥27,280 − 5,480pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥18,800 → chênh lệch ¥20,000 − ¥18,800 = +¥1,200; đặt được, gửi 24–26/12.",
    oldPrice: 26342,
    newPrice: 26342,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4054278300320",
    image: "images/4054278300320.jpg",
    buybackPrice: 20000,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 18800,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 27280, url: "", affiliateUrl: "https://yahoo.jp/UxFsbE" },
      { name: "楽天市場", price: 26342, url: "", affiliateUrl: "https://a.r10.to/hF5ZGT" }
    ]
  },
  {
    id: "deal-4951272037309-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm Dainichi HD-LX1226 đen than",
    note: "Yahoo! ¥40,184 − 8,071pt (22%) − coupon ¥5,000 (chưa nhận) = giá hiệu quả ¥27,113 → chênh lệch ¥29,700 − ¥27,113 = +¥2,587; đặt được, gửi 24–26/12.",
    oldPrice: 40184,
    newPrice: 40184,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4951272037309",
    image: "images/4951272037309.jpg",
    buybackPrice: 29700,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27113,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 40184, url: "", affiliateUrl: "https://yahoo.jp/snxejs" },
      { name: "楽天市場", price: 40184, url: "", affiliateUrl: "https://a.r10.to/hPppiB" }
    ]
  },
  {
    id: "deal-4549980789155-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Panasonic LUMIX FZ85D đen",
    note: "Yahoo! ¥64,940 − 10,683pt (18%) − coupon ¥1,500 = giá hiệu quả ¥52,757 → chênh lệch ¥57,000 − ¥52,757 = +¥4,243; đặt trước, gửi 29/12–2/1.",
    oldPrice: 64940,
    newPrice: 64940,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980789155",
    image: "images/4549980789155.jpg",
    buybackPrice: 57000,
    buybackShop: "買取王国",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 52757,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 64940, url: "", affiliateUrl: "https://yahoo.jp/6XFVHn" },
      { name: "楽天市場", price: 64940, url: "", affiliateUrl: "https://a.r10.to/hgDg7i" }
    ]
  },
  {
    id: "deal-4955295115136-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Ống nhòm chống rung Vixen ATERA II H14×42WP đen",
    note: "Yahoo! ¥118,000 − 23,197pt (21.5%) − coupon 5% ¥5,900 = giá hiệu quả ¥88,903 → chênh lệch ¥90,000 − ¥88,903 = +¥1,097; còn 306 chiếc, giao ngày mai.",
    oldPrice: 108000,
    newPrice: 108000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4955295115136",
    image: "images/4955295115136.jpg",
    buybackPrice: 90000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 88903,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 118000, url: "", affiliateUrl: "https://yahoo.jp/55yk2f" },
      { name: "楽天市場", price: 108000, url: "", affiliateUrl: "https://a.r10.to/h5onor" }
    ]
  },
  {
    id: "deal-4549980502051-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Thảm sưởi điện Panasonic DC-2NKC1-C be 2畳",
    note: "Yahoo! ¥17,223 − 3,459pt (22%) − coupon ¥1,000 (chưa nhận) = giá hiệu quả ¥12,764 → chênh lệch ¥14,000 − ¥12,764 = +¥1,236; đặt được, gửi 24–26/12.",
    oldPrice: 17223,
    newPrice: 17223,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980502051",
    image: "images/4549980502051.jpg",
    buybackPrice: 14000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 12764,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 17223, url: "", affiliateUrl: "https://yahoo.jp/wFGxD5" },
      { name: "楽天市場", price: 17223, url: "", affiliateUrl: "https://a.r10.to/h5ZnAr" }
    ]
  },
  {
    id: "deal-4988028542374-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Màn hình định vị ô tô Pioneer AVIC-RZ523 7V HD",
    note: "Yahoo! ¥107,000 − 21,496pt (22%) − coupon ¥3,000 = giá hiệu quả ¥82,504 → chênh lệch ¥79,000 − ¥82,504 = −¥3,504; còn 99 chiếc, gửi đến 21/12.",
    oldPrice: 107000,
    newPrice: 107000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028542374",
    image: "images/4988028542374.jpg",
    buybackPrice: 79000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 82504,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 107000, url: "", affiliateUrl: "https://yahoo.jp/WEnqjk" },
      { name: "楽天市場", price: 109800, url: "", affiliateUrl: "https://a.r10.to/h4rHBA" }
    ]
  },
  {
    id: "deal-4530076132351-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Voigtländer Nokton classic 35mm F1.4 II ngàm VM",
    note: "Yahoo! ¥60,830 − 5,032pt (9%) − coupon ¥1,500 = giá hiệu quả ¥54,298 → chênh lệch ¥52,000 − ¥54,298 = −¥2,298; đặt trước, gửi 29/12–2/1.",
    oldPrice: 60830,
    newPrice: 60830,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4530076132351",
    image: "images/4530076132351.jpg",
    buybackPrice: 52000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 54298,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 60830, url: "", affiliateUrl: "https://yahoo.jp/WsA5cU" },
      { name: "楽天市場", price: 61352, url: "", affiliateUrl: "https://a.r10.to/hgvjHb" }
    ]
  },
  {
    id: "deal-4549292205251-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Canon EOS R50 kèm ống RF-S18-45 trắng",
    note: "Yahoo! ¥115,500 − 19,704pt (19%) − coupon ¥1,500 = giá hiệu quả ¥94,296 → chênh lệch ¥100,000 − ¥94,296 = +¥5,704; đặt trước, gửi trong 1 tháng.",
    oldPrice: 115500,
    newPrice: 115500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292205251",
    image: "images/4549292205251.jpg",
    buybackPrice: 100000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 94296,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 115500, url: "", affiliateUrl: "https://yahoo.jp/qtkksD" },
      { name: "楽天市場", price: 120999, url: "", affiliateUrl: "https://a.r10.to/hg2Io3" }
    ]
  },
  {
    id: "deal-4521576900106-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy hủy tài liệu Fellowes 310MC-R",
    note: "Yahoo! ¥37,270 − 7,486pt (22%) − coupon ¥1,500 = giá hiệu quả ¥28,284 → chênh lệch ¥29,000 − ¥28,284 = +¥716; còn 9 chiếc, giao ngày mai.",
    oldPrice: 37270,
    newPrice: 37270,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4521576900106",
    image: "images/4521576900106.jpg",
    buybackPrice: 29000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 28284,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 37270, url: "", affiliateUrl: "https://yahoo.jp/pspTzM" },
      { name: "楽天市場", price: 37270, url: "", affiliateUrl: "https://a.r10.to/hYXXTs" }
    ]
  },
  {
    id: "deal-4988028532658-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Màn hình định vị ô tô Pioneer AVIC-RW722 7V HD",
    note: "Yahoo! ¥94,800 − 14,736pt (17%) − coupon ¥3,000 = giá hiệu quả ¥77,064 → chênh lệch ¥76,400 − ¥77,064 = −¥664; còn hàng, gửi đến 21/12.",
    oldPrice: 90083,
    newPrice: 90083,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028532658",
    image: "images/4988028532658.jpg",
    buybackPrice: 76400,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 77064,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 94800, url: "", affiliateUrl: "https://yahoo.jp/yFQk2m" },
      { name: "楽天市場", price: 90083, url: "", affiliateUrl: "https://a.r10.to/hgSqnf" }
    ]
  },
  {
    id: "deal-4550719153352-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Chuông cửa có hình Panasonic VL-X70AHF kèm màn hình không dây",
    note: "Yahoo! ¥94,240 − 16,362pt (19%) − coupon ¥1,500 = giá hiệu quả ¥76,378 → chênh lệch ¥71,000 − ¥76,378 = −¥5,378; còn 4 chiếc, giao ngày mai.",
    oldPrice: 89917,
    newPrice: 89917,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719153352",
    image: "images/4550719153352.jpg",
    buybackPrice: 71000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 76378,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 94240, url: "", affiliateUrl: "https://yahoo.jp/S7_-Bm" },
      { name: "楽天市場", price: 89917, url: "", affiliateUrl: "https://a.r10.to/hPAwOU" }
    ]
  },
  {
    id: "deal-4549980769485-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Panasonic LUMIX G100D kèm ống kit 12-32mm",
    note: "Yahoo! ¥82,800 − 6,849pt (9%) − coupon ¥1,500 = giá hiệu quả ¥74,451 → chênh lệch ¥71,000 − ¥74,451 = −¥3,451; còn 3 chiếc, giao 21/12.",
    oldPrice: 82800,
    newPrice: 82800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980769485",
    image: "images/4549980769485.jpg",
    buybackPrice: 71000,
    buybackShop: "ドラゴンモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 74451,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T14:55:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 82800, url: "", affiliateUrl: "https://yahoo.jp/T2wKYh" },
      { name: "楽天市場", price: 86980, url: "", affiliateUrl: "https://a.r10.to/hPMnpR" }
    ]
  },
  {
    id: "deal-4960371006895-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Tamron 150-500mm F5-6.7 Di III VC VXD ngàm Nikon Z kèm kính lọc Hakuba",
    note: "Yahoo! ¥158,854 − 28,029pt (19.2%) − coupon ¥3,000 = giá hiệu quả ¥127,825 → chênh lệch ¥124,000 − ¥127,825 = −¥3,825; sắp hết, gửi đến 21/12.",
    oldPrice: 147979,
    newPrice: 147979,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960371006895",
    image: "images/4960371006895.jpg",
    buybackPrice: 124000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 127825,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 158854, url: "", affiliateUrl: "https://yahoo.jp/x4RYGiX" },
      { name: "楽天市場", price: 147979, url: "", affiliateUrl: "https://a.r10.to/hPrCzX" }
    ]
  },
  {
    id: "deal-4573625999319-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy tính bảng NEC LAVIE Tab T12N 12GB/256GB xám",
    note: "Yahoo! ¥68,000 − 13,660pt (22%) − coupon ¥1,500 = giá hiệu quả ¥52,840 → chênh lệch ¥52,000 − ¥52,840 = −¥840; còn 39 chiếc, gửi đến 21/12.",
    oldPrice: 65909,
    newPrice: 65909,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4573625999319",
    image: "images/4573625999319.jpg",
    buybackPrice: 52000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 52840,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 68000, url: "", affiliateUrl: "https://yahoo.jp/pB4ZSA" },
      { name: "楽天市場", price: 65909, url: "", affiliateUrl: "https://a.r10.to/h573CP" }
    ]
  },
  {
    id: "deal-4957812672986-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa thanh Yamaha SR-X40A Dolby Atmos",
    note: "Yahoo! ¥35,990 − 6,246pt (19%) − coupon ¥1,500 = giá hiệu quả ¥28,244 → chênh lệch ¥29,000 − ¥28,244 = +¥756; còn 84 chiếc, giao ngày mai.",
    oldPrice: 35990,
    newPrice: 35990,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4957812672986",
    image: "images/4957812672986.jpg",
    buybackPrice: 29000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 28244,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 35990, url: "", affiliateUrl: "https://yahoo.jp/VJ9pZF" },
      { name: "楽天市場", price: 38867, url: "", affiliateUrl: "https://a.r10.to/hguyHz" }
    ]
  },
  {
    id: "deal-4988028531491-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Camera hành trình gương Pioneer VREC-MS700D",
    note: "Yahoo! ¥45,980 − 9,236pt (22%) − coupon ¥3,000 = giá hiệu quả ¥33,744 → chênh lệch ¥35,500 − ¥33,744 = +¥1,756; còn 98 chiếc, gửi đến 21/12.",
    oldPrice: 45980,
    newPrice: 45980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028531491",
    image: "images/4988028531491.jpg",
    buybackPrice: 35500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33744,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 45980, url: "", affiliateUrl: "https://yahoo.jp/SbttUw" },
      { name: "楽天市場", price: 49800, url: "", affiliateUrl: "https://a.r10.to/ho4ArT" }
    ]
  },
  {
    id: "deal-4519389602621-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Pin xe đạp trợ lực điện Panasonic 12Ah đen",
    note: "Yahoo! ¥39,990 − 8,031pt (22%) − coupon ¥1,500 = giá hiệu quả ¥30,459 → chênh lệch ¥31,000 − ¥30,459 = +¥541; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 38767,
    newPrice: 38767,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4519389602621",
    image: "images/4519389602621.jpg",
    buybackPrice: 31000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 30459,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39990, url: "", affiliateUrl: "https://yahoo.jp/rzWrE8" },
      { name: "楽天市場", price: 38767, url: "", affiliateUrl: "https://a.r10.to/hFY3Ew" }
    ]
  },
  {
    id: "deal-4904530146558-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng Toshiba ER-S6C(W) 19L trắng",
    note: "Yahoo! ¥26,180 − 5,258pt (22%) − coupon ¥2,000 (chưa nhận) = giá hiệu quả ¥18,922 → chênh lệch ¥19,500 − ¥18,922 = +¥578; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 23980,
    newPrice: 23980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904530146558",
    image: "images/4904530146558.jpg",
    buybackPrice: 19500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 18922,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 26180, url: "", affiliateUrl: "https://yahoo.jp/zDiU2y" },
      { name: "楽天市場", price: 23980, url: "", affiliateUrl: "https://a.r10.to/hPtpxe" }
    ]
  },
  {
    id: "deal-4550719165683-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi LCD Panasonic TV-24N50C 24 inch",
    note: "Yahoo! ¥44,958 − 6,168pt (15%) − coupon ¥1,500 = giá hiệu quả ¥37,290 → chênh lệch ¥36,000 − ¥37,290 = −¥1,290; đặt trước, gửi 5–7 ngày.",
    oldPrice: 44958,
    newPrice: 44958,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719165683",
    image: "images/4550719165683.jpg",
    buybackPrice: 36000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 37290,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 44958, url: "", affiliateUrl: "https://yahoo.jp/roj-KN" },
      { name: "楽天市場", price: 44958, url: "", affiliateUrl: "https://a.r10.to/h559j8" }
    ]
  },
  {
    id: "deal-4519389602911-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Pin xe đạp trợ lực điện Panasonic 16Ah trắng",
    note: "Yahoo! ¥44,940 − 9,026pt (22%) − coupon ¥1,500 = giá hiệu quả ¥34,414 → chênh lệch ¥34,700 − ¥34,414 = +¥286; đặt trước, gửi 2–3 tuần.",
    oldPrice: 44940,
    newPrice: 44940,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4519389602911",
    image: "images/4519389602911.jpg",
    buybackPrice: 34700,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 34414,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 44940, url: "", affiliateUrl: "https://yahoo.jp/6ojWfr" },
      { name: "楽天市場", price: 44940, url: "", affiliateUrl: "https://a.r10.to/heGSoY" }
    ]
  },
  {
    id: "deal-4550719164655-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy pha cà phê tự động Panasonic NC-A58-W trắng",
    note: "Yahoo! ¥23,036 − 3,997pt (19%) − coupon ¥2,000 (chưa nhận) = giá hiệu quả ¥17,039 → chênh lệch ¥17,500 − ¥17,039 = +¥461; còn 177 chiếc, giao ngày mai.",
    oldPrice: 21979,
    newPrice: 21979,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719164655",
    image: "images/4550719164655.jpg",
    buybackPrice: 17500,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 17039,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 23036, url: "", affiliateUrl: "https://yahoo.jp/sheMkC" },
      { name: "楽天市場", price: 21979, url: "", affiliateUrl: "https://a.r10.to/hgmA9K" }
    ]
  },
  {
    id: "deal-4562314021608-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Máy nghe nhạc FiiO Snowsky DISC xanh dương",
    note: "Yahoo! ¥19,980 − 4,011pt (22%) − coupon ¥1,000 (chưa nhận) = giá hiệu quả ¥14,969 → chênh lệch ¥16,000 − ¥14,969 = +¥1,031; đặt được, gửi 24–26/12.",
    oldPrice: 19550,
    newPrice: 19550,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4562314021608",
    image: "images/4562314021608.jpg",
    buybackPrice: 16000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 14969,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 19980, url: "", affiliateUrl: "https://yahoo.jp/XTRz44" },
      { name: "楽天市場", price: 19550, url: "", affiliateUrl: "https://a.r10.to/hg4czU" }
    ]
  },
  {
    id: "deal-4562314021615-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Máy nghe nhạc FiiO Snowsky DISC hồng",
    note: "Yahoo! ¥19,980 − 4,011pt (22%) − coupon ¥200 (chưa nhận) = giá hiệu quả ¥15,769 → chênh lệch ¥16,000 − ¥15,769 = +¥231; còn 9 chiếc, giao ngày mai.",
    oldPrice: 19550,
    newPrice: 19550,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4562314021615",
    image: "images/4562314021615.jpg",
    buybackPrice: 16000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 15769,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 19980, url: "", affiliateUrl: "https://yahoo.jp/smv4eT" },
      { name: "楽天市場", price: 19550, url: "", affiliateUrl: "https://a.r10.to/hgNs83" }
    ]
  },
  {
    id: "deal-4549980500439-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy làm bánh mì Panasonic SD-MT4-W trắng 1斤",
    note: "Yahoo! ¥42,960 − 8,238pt (21%) − coupon ¥1,500 = giá hiệu quả ¥33,222 → chênh lệch ¥33,600 − ¥33,222 = +¥378; đặt trước, gửi 5–7 ngày.",
    oldPrice: 42960,
    newPrice: 42960,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980500439",
    image: "images/4549980500439.jpg",
    buybackPrice: 33600,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33222,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 42960, url: "", affiliateUrl: "https://yahoo.jp/xqzW-7c" },
      { name: "楽天市場", price: 42960, url: "", affiliateUrl: "https://a.r10.to/h5rBgj" }
    ]
  },
  {
    id: "deal-4560323452284-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy đo khoảng cách golf Greenon LASER CADDIE GL04 trắng",
    note: "Yahoo! ¥20,800 − 4,178pt (22%; coupon có điều kiện, không áp dụng) = giá hiệu quả ¥16,622 → chênh lệch ¥16,600 − ¥16,622 = −¥22; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 20800,
    newPrice: 20800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4560323452284",
    image: "images/4560323452284.jpg",
    buybackPrice: 16600,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 16622,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 20800, url: "", affiliateUrl: "https://yahoo.jp/wVaywm" },
      { name: "楽天市場", price: 20800, url: "", affiliateUrl: "https://a.r10.to/h8z5hJ" }
    ]
  },
  {
    id: "deal-4550719040492-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi lốc xoáy Panasonic MC-SR44K-A xanh đá",
    note: "Yahoo! ¥43,959 − 3,634pt (9%) − coupon 10% ¥4,395 (chưa nhận) = giá hiệu quả ¥35,930 → chênh lệch ¥35,200 − ¥35,930 = −¥730; còn 10 chiếc, gửi đến 30/12.",
    oldPrice: 43959,
    newPrice: 43959,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719040492",
    image: "images/4550719040492.jpg",
    buybackPrice: 35200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35930,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 43959, url: "", affiliateUrl: "https://yahoo.jp/tNVotW" },
      { name: "楽天市場", price: 43959, url: "", affiliateUrl: "https://a.r10.to/hg0YVE" }
    ]
  },
  {
    id: "deal-0730143316040-20261219",
    store: "2 sàn",
    category: "pc",
    title: "CPU AMD Ryzen 5 5500GT BOX chính hãng trong nước",
    note: "Yahoo! ¥23,480 − 4,715pt (22%; coupon có điều kiện, không áp dụng) = giá hiệu quả ¥18,765 → chênh lệch ¥18,600 − ¥18,765 = −¥165; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 23480,
    newPrice: 23480,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "0730143316040",
    image: "images/0730143316040.jpg",
    buybackPrice: 18600,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 18765,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 23480, url: "", affiliateUrl: "https://yahoo.jp/QwnWZr" },
      { name: "楽天市場", price: 23480, url: "", affiliateUrl: "https://a.r10.to/hRnelx" }
    ]
  },
  {
    id: "deal-4580130921902-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy đo khoảng cách golf Nikon COOLSHOT PROIII STABILIZED trắng",
    note: "Yahoo! ¥58,945 − 11,840pt (22%) − coupon 7% ¥4,126 (chưa nhận) = giá hiệu quả ¥42,979 → chênh lệch ¥42,100 − ¥42,979 = −¥879; đặt được, gửi đến 23/12.",
    oldPrice: 50199,
    newPrice: 50199,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580130921902",
    image: "images/4580130921902.jpg",
    buybackPrice: 42100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 42979,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 58945, url: "", affiliateUrl: "https://yahoo.jp/NDm4Jr" },
      { name: "楽天市場", price: 50199, url: "", affiliateUrl: "https://a.r10.to/hgpxsc" }
    ]
  },
  {
    id: "deal-4974305232380-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm IH Zojirushi NV-KA18-BA 1升 đen",
    note: "Yahoo! ¥30,370 − 6,099pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥21,271 → chênh lệch ¥21,500 − ¥21,271 = +¥229; còn 100 chiếc, gửi đến 21/12.",
    oldPrice: 26233,
    newPrice: 26233,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305232380",
    image: "images/4974305232380.jpg",
    buybackPrice: 21500,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 21271,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 30370, url: "", affiliateUrl: "https://yahoo.jp/XpddYe" },
      { name: "楽天市場", price: 26233, url: "", affiliateUrl: "https://a.r10.to/hPOJ9P" }
    ]
  },
  {
    id: "deal-4977766847186-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun A3 Brother DCP-J7205CDW",
    note: "Yahoo! ¥37,965 − 7,624pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥27,341 → chênh lệch ¥29,300 − ¥27,341 = +¥1,959; đặt trước, gửi trong 2 tháng.",
    oldPrice: 37965,
    newPrice: 37965,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4977766847186",
    image: "images/4977766847186.jpg",
    buybackPrice: 29300,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27341,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 37965, url: "", affiliateUrl: "https://yahoo.jp/zQR5b4" },
      { name: "楽天市場", price: 39967, url: "", affiliateUrl: "https://a.r10.to/hPAwl6" }
    ]
  },
  {
    id: "deal-4960759900067-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Nikon NIKKOR Z 50mm f/1.8 S",
    note: "Yahoo! ¥82,923 − 16,657pt (22%) − coupon ¥1,500 = giá hiệu quả ¥64,766 → chênh lệch ¥63,100 − ¥64,766 = −¥1,666; đặt trước, gửi 1–2 tuần.",
    oldPrice: 81770,
    newPrice: 81770,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960759900067",
    image: "images/4960759900067.jpg",
    buybackPrice: 63100,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 64766,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 82923, url: "", affiliateUrl: "https://yahoo.jp/oKpsuP" },
      { name: "楽天市場", price: 81770, url: "", affiliateUrl: "https://a.r10.to/hYrgU3" }
    ]
  },
  {
    id: "deal-4549980961766-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò nướng hơi nước Panasonic Bistro NE-BS8D-K đen (kèm bảo hành 5 năm)",
    note: "Yahoo! ¥80,627 − 13,997pt (19%) − coupon ¥1,500 = giá hiệu quả ¥65,130 → chênh lệch ¥60,800 − ¥65,130 = −¥4,330; còn 48 chiếc, giao 21/12.",
    oldPrice: 76929,
    newPrice: 76929,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980961766",
    image: "images/4549980961766.jpg",
    buybackPrice: 60800,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 65130,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:15:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 80627, url: "", affiliateUrl: "https://yahoo.jp/SCUer8" },
      { name: "楽天市場", price: 76929, url: "", affiliateUrl: "https://a.r10.to/hgEzKH" }
    ]
  },
  {
    id: "deal-4549212310065-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh phim Pentax 17 bạc tối",
    note: "Yahoo! ¥71,980 − 5,952pt (9%) − coupon ¥1,500 = giá hiệu quả ¥64,528 → chênh lệch ¥63,400 − ¥64,528 = −¥1,128; còn 3 chiếc, gửi trước 22/12.",
    oldPrice: 71980,
    newPrice: 71980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549212310065",
    image: "images/4549212310065.jpg",
    buybackPrice: 63400,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 64528,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 71980, url: "", affiliateUrl: "https://yahoo.jp/RpT-Df" },
      { name: "楽天市場", price: 74450, url: "", affiliateUrl: "https://a.r10.to/hPO0nC" }
    ]
  },
  {
    id: "deal-4549292250756-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun A4 Canon PIXUS XK140",
    note: "Yahoo! ¥41,250 − 8,287pt (22%) − coupon ¥3,600 (chưa nhận) = giá hiệu quả ¥29,363 → chênh lệch ¥30,000 − ¥29,363 = +¥637; còn 100 chiếc, gửi trước 21/12.",
    oldPrice: 36619,
    newPrice: 36619,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4549292250756",
    image: "images/4549292250756.jpg",
    buybackPrice: 30000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 29363,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 41250, url: "", affiliateUrl: "https://yahoo.jp/8UZvhC" },
      { name: "楽天市場", price: 36619, url: "", affiliateUrl: "https://a.r10.to/hPxPBN" }
    ]
  },
  {
    id: "deal-4549873197463-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi cầm tay Hitachi PV-BS1M-H xám nhạt",
    note: "Yahoo! ¥28,800 − 3,690pt (14%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥25,110 → chênh lệch ¥25,000 − ¥25,110 = −¥110; còn 2 chiếc, gửi 21/12.",
    oldPrice: 28800,
    newPrice: 28800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549873197463",
    image: "images/4549873197463.jpg",
    buybackPrice: 25000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25110,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 28800, url: "", affiliateUrl: "https://yahoo.jp/RU_axc" },
      { name: "楽天市場", price: 32980, url: "", affiliateUrl: "https://a.r10.to/hgGbUe" }
    ]
  },
  {
    id: "deal-4968929229369-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa Bluetooth Harman Kardon Luna 2 đen",
    note: "Yahoo! ¥24,750 − 4,971pt (22%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥19,779 → chênh lệch ¥18,800 − ¥19,779 = −¥979; còn 100 chiếc, gửi trước 21/12.",
    oldPrice: 24739,
    newPrice: 24739,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4968929229369",
    image: "images/4968929229369.jpg",
    buybackPrice: 18800,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 19779,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 24750, url: "", affiliateUrl: "https://yahoo.jp/Us6gDr" },
      { name: "楽天市場", price: 24739, url: "", affiliateUrl: "https://a.r10.to/hPIAAj" }
    ]
  },
  {
    id: "deal-4940577977984-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử TOTO Washlet KM TCF8FKM22 trắng",
    note: "Yahoo! ¥62,799 − 12,614pt (22%) − coupon ¥1,500 = giá hiệu quả ¥48,685 → chênh lệch ¥48,000 − ¥48,685 = −¥685; còn 100 chiếc, gửi trước 21/12.",
    oldPrice: 62799,
    newPrice: 62799,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4940577977984",
    image: "images/4940577977984.jpg",
    buybackPrice: 48000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 48685,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 62799, url: "", affiliateUrl: "https://yahoo.jp/Y8MpMD" },
      { name: "楽天市場", price: 64981, url: "", affiliateUrl: "https://a.r10.to/hYStEX" }
    ]
  },
  {
    id: "deal-4548736161078-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Sony VLOGCAM ZV-E10 II kèm ống kit trắng",
    note: "Yahoo! ¥147,510 − 26,884pt (19.9%) − coupon ¥1,500 = giá hiệu quả ¥119,126 → chênh lệch ¥114,100 − ¥119,126 = −¥5,026; đặt được, gửi trước 23/12.",
    oldPrice: 130900,
    newPrice: 130900,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736161078",
    image: "images/4548736161078.jpg",
    buybackPrice: 114100,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 119126,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 147510, url: "", affiliateUrl: "https://yahoo.jp/x2A5yN" },
      { name: "楽天市場", price: 130900, url: "", affiliateUrl: "https://a.r10.to/hPNuTc" }
    ]
  },
  {
    id: "deal-4550719416679-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí Panasonic F-PX55D-W trắng",
    note: "Yahoo! ¥38,743 − 6,724pt (19%) − coupon ¥4,000 (chưa nhận) = giá hiệu quả ¥28,019 → chênh lệch ¥29,700 − ¥28,019 = +¥1,681; còn 63 chiếc, giao 21/12.",
    oldPrice: 36930,
    newPrice: 36930,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719416679",
    image: "images/4550719416679.jpg",
    buybackPrice: 29700,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 28019,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 38743, url: "", affiliateUrl: "https://yahoo.jp/VkuY2P6" },
      { name: "楽天市場", price: 36930, url: "", affiliateUrl: "https://a.r10.to/hPEDEh" }
    ]
  },
  {
    id: "deal-0840353933019-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Google Pixel Buds 2a Hazel",
    note: "Yahoo! ¥20,579 − 391pt (2%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥20,188 → chênh lệch ¥14,400 − ¥20,188 = −¥5,788; còn 21 chiếc, gửi 21/12.",
    oldPrice: 13800,
    newPrice: 13800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "0840353933019",
    image: "images/0840353933019.jpg",
    buybackPrice: 14400,
    buybackShop: "ハチ買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20188,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 20579, url: "", affiliateUrl: "https://yahoo.jp/9W_ZX2" },
      { name: "楽天市場", price: 13800, url: "", affiliateUrl: "https://a.r10.to/hPNuAZ" }
    ]
  },
  {
    id: "deal-4977766834568-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy may điện tử Brother SENSIA135 trắng",
    note: "Yahoo! ¥23,980 − 4,816pt (22%) − coupon ¥1,500 (chưa nhận) = giá hiệu quả ¥17,664 → chênh lệch ¥18,900 − ¥17,664 = +¥1,236; đặt được, gửi 24–26/12.",
    oldPrice: 21780,
    newPrice: 21780,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4977766834568",
    image: "images/4977766834568.jpg",
    buybackPrice: 18900,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 17664,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 23980, url: "", affiliateUrl: "https://yahoo.jp/Zj87nS" },
      { name: "楽天市場", price: 21780, url: "", affiliateUrl: "https://a.r10.to/hPLyRS" }
    ]
  },
  {
    id: "deal-4548736172173-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Đầu đĩa than Sony PS-LX5BT Bluetooth",
    note: "Yahoo! ¥40,797 − 8,193pt (22%) − coupon ¥1,500 = giá hiệu quả ¥31,104 → chênh lệch ¥31,900 − ¥31,104 = +¥796; đặt trước, gửi khoảng 4 tuần.",
    oldPrice: 40797,
    newPrice: 40797,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736172173",
    image: "images/4548736172173.jpg",
    buybackPrice: 31900,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 31104,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 40797, url: "", affiliateUrl: "https://yahoo.jp/WvgQN8" },
      { name: "楽天市場", price: 40797, url: "", affiliateUrl: "https://a.r10.to/hPaNQn" }
    ]
  },
  {
    id: "deal-0753759334765-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ thông minh Garmin Lily 2 Classic xám bạc",
    note: "Yahoo! ¥36,800 − 7,392pt (22%) − coupon ¥1,500 = giá hiệu quả ¥27,908 → chênh lệch ¥28,500 − ¥27,908 = +¥592; còn 100 chiếc, gửi trước 21/12.",
    oldPrice: 36800,
    newPrice: 36800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759334765",
    image: "images/0753759334765.jpg",
    buybackPrice: 28500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27908,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 36800, url: "", affiliateUrl: "https://yahoo.jp/nAETLC" },
      { name: "楽天市場", price: 36800, url: "", affiliateUrl: "https://a.r10.to/hPP3B0" }
    ]
  },
  {
    id: "deal-4549873191645-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò nướng hơi nước Hitachi MRO-W1C-W trắng 30L",
    note: "Yahoo! ¥41,800 − 3,838pt (10%) − coupon ¥1,500 = giá hiệu quả ¥36,462 → chênh lệch ¥36,200 − ¥36,462 = −¥262; còn 2 chiếc, giao 21/12.",
    oldPrice: 41800,
    newPrice: 41800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549873191645",
    image: "images/4549873191645.jpg",
    buybackPrice: 36200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 36462,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 41800, url: "", affiliateUrl: "https://yahoo.jp/vxvHnT" },
      { name: "楽天市場", price: 41800, url: "", affiliateUrl: "https://a.r10.to/hPekr3" }
    ]
  },
  {
    id: "deal-0199291099555-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Router Wi-Fi 7 ASUS ROG Strix GS-BE7200X",
    note: "Yahoo! ¥29,480 − 5,922pt (22%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥23,558 → chênh lệch ¥23,000 − ¥23,558 = −¥558; còn 100 chiếc, gửi trước 21/12.",
    oldPrice: 29480,
    newPrice: 29480,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "0199291099555",
    image: "images/0199291099555.jpg",
    buybackPrice: 23000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 23558,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 29480, url: "", affiliateUrl: "https://yahoo.jp/95BVzp" },
      { name: "楽天市場", price: 29480, url: "", affiliateUrl: "https://a.r10.to/hPsA1j" }
    ]
  },
  {
    id: "deal-4571604941359-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe truyền xương Shokz OpenRun Pro 2 xanh dương",
    note: "Yahoo! ¥21,480 − 4,313pt (22%) − coupon ¥200 (chưa nhận) = giá hiệu quả ¥16,967 → chênh lệch ¥17,000 − ¥16,967 = +¥33; đặt được, gửi 24–26/12.",
    oldPrice: 21480,
    newPrice: 21480,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4571604941359",
    image: "images/4571604941359.jpg",
    buybackPrice: 17000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 16967,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 21480, url: "", affiliateUrl: "https://yahoo.jp/Wn7rzu" },
      { name: "楽天市場", price: 23469, url: "", affiliateUrl: "https://a.r10.to/hYG3M3" }
    ]
  },
  {
    id: "deal-4969929260970-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe Bose Ultra Open Earbuds tím mận",
    note: "Yahoo! ¥31,800 − 6,388pt (22%) − coupon ¥1,500 = giá hiệu quả ¥23,912 → chênh lệch ¥18,000 − ¥23,912 = −¥5,912; còn 19 chiếc, giao 20/12.",
    oldPrice: 31800,
    newPrice: 31800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4969929260970",
    image: "images/4969929260970.jpg",
    buybackPrice: 18000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 23912,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 31800, url: "", affiliateUrl: "https://yahoo.jp/Yq4weT" },
      { name: "楽天市場", price: 31800, url: "", affiliateUrl: "https://a.r10.to/hYEsrU" }
    ]
  },
  {
    id: "deal-4549077703712-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Camera không dây ngoài trời Panasonic VL-WD813K có đèn cảm biến",
    note: "Yahoo! ¥30,710 − 6,167pt (22%) − coupon ¥1,500 = giá hiệu quả ¥23,043 → chênh lệch ¥23,000 − ¥23,043 = −¥43; đặt được, gửi trước 23/12.",
    oldPrice: 29500,
    newPrice: 29500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549077703712",
    image: "images/4549077703712.jpg",
    buybackPrice: 23000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 23043,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 30710, url: "", affiliateUrl: "https://yahoo.jp/UuvZ7C" },
      { name: "楽天市場", price: 29500, url: "", affiliateUrl: "https://a.r10.to/h5CGDo" }
    ]
  },
  {
    id: "deal-4550719001424-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy sấy tóc Panasonic Nanocare Ultimate EH-NC50-W trắng",
    note: "Yahoo! ¥56,790 − 4,695pt (9%) − coupon ¥1,500 = giá hiệu quả ¥50,595 → chênh lệch ¥47,500 − ¥50,595 = −¥3,095; còn 6 chiếc, gửi 22–23/12.",
    oldPrice: 55065,
    newPrice: 55065,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4550719001424",
    image: "images/4550719001424.jpg",
    buybackPrice: 47500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 50595,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 56790, url: "", affiliateUrl: "https://yahoo.jp/RFUmvz" },
      { name: "楽天市場", price: 55065, url: "", affiliateUrl: "https://a.r10.to/hYBGUx" }
    ]
  },
  {
    id: "deal-3700734611141-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bàn là hơi nước SteamOne George2 đen",
    note: "Yahoo! ¥52,780 − 6,282pt (13%) − coupon ¥1,500 = giá hiệu quả ¥44,998 → chênh lệch ¥46,200 − ¥44,998 = +¥1,202; còn 100 chiếc, gửi trước 5/1.",
    oldPrice: 52780,
    newPrice: 52780,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "3700734611141",
    image: "images/3700734611141.jpg",
    buybackPrice: 46200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 44998,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 52780, url: "", affiliateUrl: "https://yahoo.jp/zFtrp6" },
      { name: "楽天市場", price: 60500, url: "", affiliateUrl: "https://a.r10.to/hkmCUB" }
    ]
  },
  {
    id: "deal-4519389764220-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Pin xe đạp trợ lực điện Panasonic NKY587B02 12Ah",
    note: "Yahoo! ¥39,000 − 744pt (2%) − coupon ¥1,500 = giá hiệu quả ¥36,756 → chênh lệch ¥34,000 − ¥36,756 = −¥2,756; đặt được, gửi 6–8/1.",
    oldPrice: 39000,
    newPrice: 39000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4519389764220",
    image: "images/4519389764220.jpg",
    buybackPrice: 34000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 36756,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T15:40:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39000, url: "", affiliateUrl: "https://yahoo.jp/uW69tQ" },
      { name: "楽天市場", price: 43010, url: "", affiliateUrl: "https://a.r10.to/h5yNrb" }
    ]
  },
  {
    id: "deal-4549980975039-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy sấy tóc Panasonic Nanocare EH-NA0K-P hồng đào",
    note: "Yahoo! ¥32,300 − 2,964pt (10%) − coupon ¥1,500 = giá hiệu quả ¥27,836 → chênh lệch ¥28,000 − ¥27,836 = +¥164; sắp hết, gửi 21/12.",
    oldPrice: 31314,
    newPrice: 31314,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4549980975039",
    image: "images/4549980975039.jpg",
    buybackPrice: 28000,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27836,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 32300, url: "", affiliateUrl: "https://yahoo.jp/XVdyPk" },
      { name: "楽天市場", price: 31314, url: "", affiliateUrl: "https://a.r10.to/hRrsad" }
    ]
  },
  {
    id: "deal-0850043739852-20261219",
    store: "Yahoo!",
    category: "appliances",
    title: "Quạt tuần hoàn thông minh SwitchBot W3800510 dùng pin",
    note: "Yahoo! ¥4,029 + phí gửi ¥550 − 698pt (19%; coupon không áp dụng) = giá hiệu quả ¥3,881 (gồm phí gửi) → chênh lệch ¥4,600 − ¥3,881 = +¥719; còn 215 chiếc, giao 21/12.",
    oldPrice: 4029,
    newPrice: 4029,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "0850043739852",
    image: "images/0850043739852.jpg",
    buybackPrice: 4600,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 3881,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 4029, url: "", affiliateUrl: "https://yahoo.jp/8wQgKQ" }
    ]
  },
  {
    id: "deal-4974305232311-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm áp suất IH Zojirushi NW-YD10 đen 5.5合",
    note: "Yahoo! ¥35,451 − 7,121pt (22%) − coupon ¥5,000 (chưa nhận) = giá hiệu quả ¥23,330 → chênh lệch ¥26,500 − ¥23,330 = +¥3,170; đặt được, gửi trước 23/12.",
    oldPrice: 32190,
    newPrice: 32190,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305232311",
    image: "images/4974305232311.jpg",
    buybackPrice: 26500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 23330,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 35451, url: "", affiliateUrl: "https://yahoo.jp/RCmdYz" },
      { name: "楽天市場", price: 32190, url: "", affiliateUrl: "https://a.r10.to/h5mjLE" }
    ]
  },
  {
    id: "deal-4550719152652-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đầu ghi Blu-ray Panasonic DMR-4T205 2TB",
    note: "Yahoo! ¥111,009 − 15,174pt (14.9%) − coupon ¥1,500 = giá hiệu quả ¥94,335 → chênh lệch ¥87,500 − ¥94,335 = −¥6,835; đặt trước, gửi 5–7 ngày.",
    oldPrice: 111009,
    newPrice: 111009,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719152652",
    image: "images/4550719152652.jpg",
    buybackPrice: 87500,
    buybackShop: "ドラゴンモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 94335,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 111009, url: "", affiliateUrl: "https://yahoo.jp/9XtjQJX" },
      { name: "楽天市場", price: 111009, url: "", affiliateUrl: "https://a.r10.to/h9EI0o" }
    ]
  },
  {
    id: "deal-4549980994474-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi cầm tay Panasonic MC-SB55K xanh đá",
    note: "Yahoo! ¥49,954 − 6,854pt (15%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥40,100 → chênh lệch ¥39,000 − ¥40,100 = −¥1,100; đặt trước, gửi 5–7 ngày.",
    oldPrice: 49954,
    newPrice: 49954,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980994474",
    image: "images/4549980994474.jpg",
    buybackPrice: 39000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 40100,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49954, url: "", affiliateUrl: "https://yahoo.jp/9Wezsb" },
      { name: "楽天市場", price: 49954, url: "", affiliateUrl: "https://a.r10.to/hghEdS" }
    ]
  },
  {
    id: "deal-4975514066872-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Màn hình định vị ô tô Kenwood MDV-M912F 9V",
    note: "Yahoo! ¥154,800 − 27,620pt (19.4%) − coupon ¥1,500 = giá hiệu quả ¥125,680 → chênh lệch ¥119,000 − ¥125,680 = −¥6,680; sắp hết, gửi trước 21/12.",
    oldPrice: 140100,
    newPrice: 140100,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4975514066872",
    image: "images/4975514066872.jpg",
    buybackPrice: 119000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 125680,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 154800, url: "", affiliateUrl: "https://yahoo.jp/9EEViQ" },
      { name: "楽天市場", price: 140100, url: "", affiliateUrl: "https://a.r10.to/hYXI4c" }
    ]
  },
  {
    id: "deal-4548736173774-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Sony α7 V thân máy",
    note: "Yahoo! ¥375,000 − 49,841pt (14.4%) − coupon ¥7,000 (chưa nhận) = giá hiệu quả ¥318,159 → chênh lệch ¥306,100 − ¥318,159 = −¥12,059; còn 25 chiếc, gửi trước 21/12.",
    oldPrice: 347000,
    newPrice: 347000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736173774",
    image: "images/4548736173774.jpg",
    buybackPrice: 306100,
    buybackShop: "買取ルデヤ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 318159,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 375000, url: "", affiliateUrl: "https://yahoo.jp/zc3nqtd" },
      { name: "楽天市場", price: 347000, url: "", affiliateUrl: "https://a.r10.to/hPAfpz" }
    ]
  },
  {
    id: "deal-4549292247978-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun A4 Canon PIXUS TS5530",
    note: "Yahoo! ¥13,200 − 2,652pt (22%) − coupon ¥1,600 (chưa nhận) = giá hiệu quả ¥8,948 → chênh lệch ¥10,200 − ¥8,948 = +¥1,252; đặt được, gửi trước 23/12.",
    oldPrice: 12505,
    newPrice: 12505,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4549292247978",
    image: "images/4549292247978.jpg",
    buybackPrice: 10200,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 8948,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 13200, url: "", affiliateUrl: "https://yahoo.jp/TwK9bg" },
      { name: "楽天市場", price: 12505, url: "", affiliateUrl: "https://a.r10.to/hRHWXS" }
    ]
  },
  {
    id: "deal-4548736147058-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh Sony VLOGCAM ZV-1F trắng",
    note: "Yahoo! ¥75,000 − 15,067pt (22%) − coupon ¥1,500 = giá hiệu quả ¥58,433 → chênh lệch ¥57,000 − ¥58,433 = −¥1,433; còn 100 chiếc, gửi trước 21/12.",
    oldPrice: 71247,
    newPrice: 71247,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736147058",
    image: "images/4548736147058.jpg",
    buybackPrice: 57000,
    buybackShop: "買取楽園",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 58433,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 75000, url: "", affiliateUrl: "https://yahoo.jp/7beu3i" },
      { name: "楽天市場", price: 71247, url: "", affiliateUrl: "https://a.r10.to/hRVt1B" }
    ]
  },
  {
    id: "deal-4550719205907-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy rửa bát Panasonic NP-TSP2-W trắng dạng bình",
    note: "Yahoo! ¥69,935 − 5,783pt (9%) − coupon 10% ¥6,993 (chưa nhận) = giá hiệu quả ¥57,159 → chênh lệch ¥55,200 − ¥57,159 = −¥1,959; còn 9 chiếc, gửi trước 12/1.",
    oldPrice: 69935,
    newPrice: 69935,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719205907",
    image: "images/4550719205907.jpg",
    buybackPrice: 55200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 57159,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 69935, url: "", affiliateUrl: "https://yahoo.jp/6jYDaS" },
      { name: "楽天市場", price: 69935, url: "", affiliateUrl: "https://a.r10.to/h576A5" }
    ]
  },
  {
    id: "deal-4550557918762-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Đèn trần LED Doshisha KCC-SW12EV trắng",
    note: "Yahoo! ¥28,480 − 2,872pt (11%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥25,608 → chênh lệch ¥25,000 − ¥25,608 = −¥608; còn 14 chiếc, gửi cùng ngày.",
    oldPrice: 28480,
    newPrice: 28480,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550557918762",
    image: "images/4550557918762.jpg",
    buybackPrice: 25000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 25608,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 28480, url: "", affiliateUrl: "https://yahoo.jp/YptyMm" },
      { name: "楽天市場", price: 29769, url: "", affiliateUrl: "https://a.r10.to/hgfdBL" }
    ]
  },
  {
    id: "deal-4550719176962-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Panasonic CH961SPF ngà pastel",
    note: "Yahoo! ¥19,500 − 1,611pt (9%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥17,889 → chênh lệch ¥17,600 − ¥17,889 = −¥289; còn 47 chiếc, gửi 21/12.",
    oldPrice: 19279,
    newPrice: 19279,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719176962",
    image: "images/4550719176962.jpg",
    buybackPrice: 17600,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 17889,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 19500, url: "", affiliateUrl: "https://yahoo.jp/q3rH7B" },
      { name: "楽天市場", price: 19279, url: "", affiliateUrl: "https://a.r10.to/hPr9m2" }
    ]
  },
  {
    id: "deal-4974305232533-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm hơi nước Zojirushi EE-DG50-WA trắng 4L",
    note: "Yahoo! ¥27,280 − 5,480pt (22%) − coupon ¥5,000 (chưa nhận) = giá hiệu quả ¥16,800 → chênh lệch ¥17,700 − ¥16,800 = +¥900; đặt được, gửi 24–26/12.",
    oldPrice: 19580,
    newPrice: 19580,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305232533",
    image: "images/4974305232533.jpg",
    buybackPrice: 17700,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 16800,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 27280, url: "", affiliateUrl: "https://yahoo.jp/9Du2rX8" },
      { name: "楽天市場", price: 19580, url: "", affiliateUrl: "https://a.r10.to/T3iBI4" }
    ]
  },
  {
    id: "deal-4549980874332-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Đèn trần LED Panasonic Palook HH-CL1492A 14畳",
    note: "Yahoo! ¥46,073 − 7,997pt (19%) − coupon ¥1,500 = giá hiệu quả ¥36,576 → chênh lệch ¥35,000 − ¥36,576 = −¥1,576; còn 15 chiếc, giao 21/12.",
    oldPrice: 43200,
    newPrice: 43200,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980874332",
    image: "images/4549980874332.jpg",
    buybackPrice: 35000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 36576,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 46073, url: "", affiliateUrl: "https://yahoo.jp/TwG3u9" },
      { name: "楽天市場", price: 43200, url: "", affiliateUrl: "https://a.r10.to/hPxPbY" }
    ]
  },
  {
    id: "deal-6959422616426-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy chiếu JMGO N3 SE",
    note: "Yahoo! ¥99,792 − 8,253pt (9%) − coupon ¥1,500 = giá hiệu quả ¥90,039 → chênh lệch ¥93,000 − ¥90,039 = +¥2,961; còn 2 chiếc, gửi 21–23/12.",
    oldPrice: 99792,
    newPrice: 99792,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "6959422616426",
    image: "images/6959422616426.jpg",
    buybackPrice: 93000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 90039,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 99792, url: "", affiliateUrl: "https://yahoo.jp/phJvhf" },
      { name: "楽天市場", price: 99792, url: "", affiliateUrl: "https://a.r10.to/hPq0yR" }
    ]
  },
  {
    id: "deal-4940577976871-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử TOTO Apricot F4 ngà pastel",
    note: "Yahoo! ¥114,070 − 9,177pt (8.7%) − coupon ¥1,500 = giá hiệu quả ¥103,393 → chênh lệch ¥100,000 − ¥103,393 = −¥3,393; còn 4 chiếc, gửi 23/12.",
    oldPrice: 113033,
    newPrice: 113033,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4940577976871",
    image: "images/4940577976871.jpg",
    buybackPrice: 100000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 103393,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 114070, url: "", affiliateUrl: "https://yahoo.jp/R3iCWW" },
      { name: "楽天市場", price: 113033, url: "", affiliateUrl: "https://a.r10.to/h9zNps" }
    ]
  },
  {
    id: "deal-4549980975046-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy sấy tóc Panasonic Nanocare EH-NA0K-H xám sương",
    note: "Yahoo! ¥32,699 − 2,703pt (9%) − coupon ¥1,500 = giá hiệu quả ¥28,496 → chênh lệch ¥28,000 − ¥28,496 = −¥496; còn 4 chiếc, gửi trước 23/12.",
    oldPrice: 31897,
    newPrice: 31897,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4549980975046",
    image: "images/4549980975046.jpg",
    buybackPrice: 28000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 28496,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 32699, url: "", affiliateUrl: "https://yahoo.jp/ncGSJp" },
      { name: "楽天市場", price: 31897, url: "", affiliateUrl: "https://a.r10.to/hPAfnR" }
    ]
  },
  {
    id: "deal-4549980782095-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy rửa bát Panasonic NP-TZ500-S bạc",
    note: "Yahoo! ¥99,908 − 13,712pt (15%) − coupon ¥1,500 = giá hiệu quả ¥84,696 → chênh lệch ¥78,500 − ¥84,696 = −¥6,196; đặt trước, gửi 5–7 ngày.",
    oldPrice: 99908,
    newPrice: 99908,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980782095",
    image: "images/4549980782095.jpg",
    buybackPrice: 78500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 84696,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 99908, url: "", affiliateUrl: "https://yahoo.jp/RwUUMT" },
      { name: "楽天市場", price: 99908, url: "", affiliateUrl: "https://a.r10.to/hY8dZ2" }
    ]
  },
  {
    id: "deal-4580130922053-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy đo khoảng cách golf Nikon COOLSHOT 50i GII",
    note: "Yahoo! ¥34,967 − 7,022pt (22%) − coupon ¥1,500 = giá hiệu quả ¥26,445 → chênh lệch ¥27,000 − ¥26,445 = +¥555; đặt trước, giao từ giữa tháng 1/2027.",
    oldPrice: 34965,
    newPrice: 34965,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580130922053",
    image: "images/4580130922053.jpg",
    buybackPrice: 27000,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 26445,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 34967, url: "", affiliateUrl: "https://yahoo.jp/TYSa2M" },
      { name: "楽天市場", price: 34965, url: "", affiliateUrl: "https://a.r10.to/hPhg7p" }
    ]
  },
  {
    id: "deal-4571604940697-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe truyền xương Shokz OpenComm2 2025 đen",
    note: "Yahoo! ¥20,491 − 4,115pt (22%) − coupon ¥3,000 (chưa nhận) = giá hiệu quả ¥13,376 → chênh lệch ¥14,200 − ¥13,376 = +¥824; đặt được, gửi trước 23/12.",
    oldPrice: 18889,
    newPrice: 18889,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4571604940697",
    image: "images/4571604940697.jpg",
    buybackPrice: 14200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 13376,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:00:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 20491, url: "", affiliateUrl: "https://yahoo.jp/ZDJ3tr" },
      { name: "楽天市場", price: 18889, url: "", affiliateUrl: "https://a.r10.to/hP5C4b" }
    ]
  },
  {
    id: "deal-4978877388025-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh compact Kodak PIXPRO FZ55BK2A đen",
    note: "Yahoo! ¥24,000 − 1,985pt (9%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) = giá hiệu quả ¥22,015 → chênh lệch ¥21,600 − ¥22,015 = −¥415; còn 8 chiếc, gửi 21/12.",
    oldPrice: 24000,
    newPrice: 24000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4978877388025",
    image: "images/4978877388025.jpg",
    buybackPrice: 21600,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 22015,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 24000, url: "", affiliateUrl: "https://yahoo.jp/VBGquU" },
      { name: "楽天市場", price: 26300, url: "", affiliateUrl: "https://a.r10.to/hgpY95" }
    ]
  },
  {
    id: "deal-4949443215229-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Mực in chính hãng OKI TC-C3BK2 đen dung lượng lớn",
    note: "Yahoo! ¥21,623 − 4,343pt (22%; coupon −¥1,500 cần đơn từ ¥30,000 nên riêng sản phẩm này không áp dụng) = giá hiệu quả ¥17,280 → chênh lệch ¥17,000 − ¥17,280 = −¥280; đặt chờ.",
    oldPrice: 21623,
    newPrice: 21623,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4949443215229",
    image: "images/4949443215229.jpg",
    buybackPrice: 17000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 17280,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 21623, url: "", affiliateUrl: "https://yahoo.jp/pfnPWA" },
      { name: "楽天市場", price: 21623, url: "", affiliateUrl: "https://a.r10.to/hYDUJH" }
    ]
  },
  {
    id: "deal-4570177942244-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Tivi REGZA 24V35T 24 inch HD",
    note: "Yahoo! ¥41,118 − 8,259pt (22%) − coupon ¥3,000 = giá hiệu quả ¥29,859 → chênh lệch ¥32,500 − ¥29,859 = +¥2,641; còn 97 chiếc, gửi trước 21/12.",
    oldPrice: 41118,
    newPrice: 41118,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4570177942244",
    image: "images/4570177942244.jpg",
    buybackPrice: 32500,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 29859,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 41118, url: "", affiliateUrl: "https://yahoo.jp/WMj_m3" },
      { name: "楽天市場", price: 41739, url: "", affiliateUrl: "https://a.r10.to/h9mnmS" }
    ]
  },
  {
    id: "deal-4550719040485-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi Cyclone Panasonic MC-SR640K-W trắng",
    note: "Yahoo! ¥54,450 − 9,454pt (19%) − coupon ¥1,500 = giá hiệu quả ¥43,496 → chênh lệch ¥41,200 − ¥43,496 = −¥2,296; còn 21 chiếc, giao 21/12.",
    oldPrice: 51952,
    newPrice: 51952,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719040485",
    image: "images/4550719040485.jpg",
    buybackPrice: 41200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 43496,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 54450, url: "", affiliateUrl: "https://yahoo.jp/qCsmiC" },
      { name: "楽天市場", price: 51952, url: "", affiliateUrl: "https://a.r10.to/ho4AOh" }
    ]
  },
  {
    id: "deal-4549292250763-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun A4 Canon PIXUS TS7630BK đen",
    note: "Yahoo! ¥21,650 − 4,348pt (22%) − coupon ¥200 (chưa nhận) = giá hiệu quả ¥17,102 → chênh lệch ¥17,000 − ¥17,102 = −¥102; đặt được, giao 21/12.",
    oldPrice: 21650,
    newPrice: 21650,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4549292250763",
    image: "images/4549292250763.jpg",
    buybackPrice: 17000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 17102,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 21650, url: "", affiliateUrl: "https://yahoo.jp/ZQ8HJ5" },
      { name: "楽天市場", price: 22098, url: "", affiliateUrl: "https://a.r10.to/hPIRT1" }
    ]
  },
  {
    id: "deal-4549292250770-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun A4 Canon PIXUS TS7630WH trắng",
    note: "Yahoo! ¥21,650 − 4,348pt (22%) − coupon ¥200 (chưa nhận) = giá hiệu quả ¥17,102 → chênh lệch ¥17,000 − ¥17,102 = −¥102; đặt được, giao 21/12.",
    oldPrice: 21650,
    newPrice: 21650,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4549292250770",
    image: "images/4549292250770.jpg",
    buybackPrice: 17000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 17102,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 21650, url: "", affiliateUrl: "https://yahoo.jp/Zf-6ef" },
      { name: "楽天市場", price: 22221, url: "", affiliateUrl: "https://a.r10.to/h8zUCo" }
    ]
  },
  {
    id: "deal-4549873218595-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi cầm tay Hitachi Rakukaru PV-BL3P-C be",
    note: "Yahoo! ¥31,780 − 2,626pt (9%) − coupon ¥1,500 = giá hiệu quả ¥27,654 → chênh lệch ¥29,400 − ¥27,654 = +¥1,746; còn 1 chiếc, giao 21/12.",
    oldPrice: 31780,
    newPrice: 31780,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549873218595",
    image: "images/4549873218595.jpg",
    buybackPrice: 29400,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 27654,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 31780, url: "", affiliateUrl: "https://yahoo.jp/rAKbrV" },
      { name: "楽天市場", price: 34589, url: "", affiliateUrl: "https://a.r10.to/hgYI7B" }
    ]
  },
  {
    id: "deal-4550719166055-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Màn hình mở rộng Panasonic VL-M670-W trắng",
    note: "Yahoo! ¥42,792 − 7,428pt (19%) − coupon ¥1,500 = giá hiệu quả ¥33,864 → chênh lệch ¥34,000 − ¥33,864 = +¥136; còn 7 chiếc, giao 21/12.",
    oldPrice: 39472,
    newPrice: 39472,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719166055",
    image: "images/4550719166055.jpg",
    buybackPrice: 34000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33864,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 42792, url: "", affiliateUrl: "https://yahoo.jp/Z6HAeP" },
      { name: "楽天市場", price: 39472, url: "", affiliateUrl: "https://a.r10.to/h5oQ7J" }
    ]
  },
  {
    id: "deal-4548736158290-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa cổ Sony HT-AN7 BRAVIA Theatre U đen",
    note: "Yahoo! ¥31,000 − 6,227pt (22%) − coupon ¥1,500 = giá hiệu quả ¥23,273 → chênh lệch ¥24,000 − ¥23,273 = +¥727; còn 94 chiếc, gửi trước 21/12.",
    oldPrice: 31000,
    newPrice: 31000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4548736158290",
    image: "images/4548736158290.jpg",
    buybackPrice: 24000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 23273,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 31000, url: "", affiliateUrl: "https://yahoo.jp/9LC7rp" },
      { name: "楽天市場", price: 31000, url: "", affiliateUrl: "https://a.r10.to/hPTBFC" }
    ]
  },
  {
    id: "deal-4550719178362-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Lò vi sóng nướng Panasonic NE-FS3E-W trắng",
    note: "Yahoo! ¥39,790 − 6,906pt (19%) − coupon ¥1,500 = giá hiệu quả ¥31,384 → chênh lệch ¥30,300 − ¥31,384 = −¥1,084; còn 48 chiếc, giao 21/12.",
    oldPrice: 37965,
    newPrice: 37965,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719178362",
    image: "images/4550719178362.jpg",
    buybackPrice: 30300,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 31384,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39790, url: "", affiliateUrl: "https://yahoo.jp/pW-Q5F" },
      { name: "楽天市場", price: 37965, url: "", affiliateUrl: "https://a.r10.to/hPEDVf" }
    ]
  },
  {
    id: "deal-4550533252095-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Quạt tháp Yamazen YA-ZT1000 trắng",
    note: "Yahoo! ¥10,980 − 1,903pt (19%) − coupon 10% ¥1,098 (chưa nhận) = giá hiệu quả ¥7,979 → chênh lệch ¥9,000 − ¥7,979 = +¥1,021; đặt được, gửi 21–22/12.",
    oldPrice: 10540,
    newPrice: 10540,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550533252095",
    image: "images/4550533252095.jpg",
    buybackPrice: 9000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 7979,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 10980, url: "", affiliateUrl: "https://yahoo.jp/R-C7Ko" },
      { name: "楽天市場", price: 10540, url: "", affiliateUrl: "https://a.r10.to/TZ2rbi" }
    ]
  },
  {
    id: "deal-4974305230478-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm áp suất IH Zojirushi NW-YC10-BZ đen đá 5.5合",
    note: "Yahoo! ¥30,000 − 2,481pt (9%) − coupon ¥1,500 = giá hiệu quả ¥26,019 → chênh lệch ¥26,000 − ¥26,019 = −¥19; còn 25 chiếc, giao 21/12.",
    oldPrice: 29400,
    newPrice: 29400,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305230478",
    image: "images/4974305230478.jpg",
    buybackPrice: 26000,
    buybackShop: "モバイル一番",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 26019,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 30000, url: "", affiliateUrl: "https://yahoo.jp/5PhVRt" },
      { name: "楽天市場", price: 29400, url: "", affiliateUrl: "https://a.r10.to/hPie0Y" }
    ]
  },
  {
    id: "deal-4545350055981-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh chống nước OM SYSTEM Tough TG-7 đỏ",
    note: "Yahoo! ¥75,204 − 15,107pt (22%) − coupon ¥1,500 = giá hiệu quả ¥58,597 → chênh lệch ¥57,100 − ¥58,597 = −¥1,497; còn 141 chiếc, gửi trước 23/12.",
    oldPrice: 67919,
    newPrice: 67919,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4545350055981",
    image: "images/4545350055981.jpg",
    buybackPrice: 57100,
    buybackShop: "買取ルデヤ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 58597,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 75204, url: "", affiliateUrl: "https://yahoo.jp/TTPEg3" },
      { name: "楽天市場", price: 67919, url: "", affiliateUrl: "https://a.r10.to/hPi6Ym" }
    ]
  },
  {
    id: "deal-4545350055974-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh chống nước OM SYSTEM Tough TG-7 đen",
    note: "Yahoo! ¥75,204 − 15,107pt (22%) − coupon ¥1,500 = giá hiệu quả ¥58,597 → chênh lệch ¥57,100 − ¥58,597 = −¥1,497; còn 143 chiếc, gửi trước 23/12.",
    oldPrice: 71256,
    newPrice: 71256,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4545350055974",
    image: "images/4545350055974.jpg",
    buybackPrice: 57100,
    buybackShop: "買取ルデヤ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 58597,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 75204, url: "", affiliateUrl: "https://yahoo.jp/t_haNe" },
      { name: "楽天市場", price: 71256, url: "", affiliateUrl: "https://a.r10.to/hFGmyy" }
    ]
  },
  {
    id: "deal-4904530148033-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm IH Toshiba RC-10HA(W) trắng 5.5合",
    note: "Yahoo! ¥18,480 − 3,712pt (22%) − coupon ¥2,000 (chưa nhận) = giá hiệu quả ¥12,768 → chênh lệch ¥12,700 − ¥12,768 = −¥68; còn 100 chiếc, gửi trước 21/12.",
    oldPrice: 14520,
    newPrice: 14520,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904530148033",
    image: "images/4904530148033.jpg",
    buybackPrice: 12700,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 12768,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 18480, url: "", affiliateUrl: "https://yahoo.jp/zeDLwP" },
      { name: "楽天市場", price: 14520, url: "", affiliateUrl: "https://a.r10.to/hgBGgc" }
    ]
  },
  {
    id: "deal-0840414689626-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy đọc sách Amazon Kindle 16GB tím ube",
    note: "Yahoo! ¥29,980 − 3,567pt (13%) − coupon ¥200 (chưa nhận) = giá hiệu quả ¥26,213 → chênh lệch ¥25,500 − ¥26,213 = −¥713; còn 94 chiếc, gửi hôm sau.",
    oldPrice: 29979,
    newPrice: 29979,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0840414689626",
    image: "images/0840414689626.jpg",
    buybackPrice: 25500,
    buybackShop: "買取ルデヤ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 26213,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 29980, url: "", affiliateUrl: "https://yahoo.jp/oxd-V8" },
      { name: "楽天市場", price: 29979, url: "", affiliateUrl: "https://a.r10.to/hgOaF4" }
    ]
  },
  {
    id: "deal-4066529179692-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy rửa áp lực cầm tay Kärcher OC5 HANDY",
    note: "Yahoo! ¥14,982 − 3,007pt (22%) − coupon ¥2,770 (chưa nhận) = giá hiệu quả ¥9,205 → chênh lệch ¥10,500 − ¥9,205 = +¥1,295; còn 373 chiếc, gửi trước 21/12.",
    oldPrice: 12800,
    newPrice: 12800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4066529179692",
    image: "images/4066529179692.jpg",
    buybackPrice: 10500,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 9205,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 14982, url: "", affiliateUrl: "https://yahoo.jp/RQw8pr" },
      { name: "楽天市場", price: 12800, url: "", affiliateUrl: "https://a.r10.to/hYXhS7" }
    ]
  },
  {
    id: "deal-4906128589334-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Quạt sưởi dầu Corona FH-ST5726BY(W) trắng ngọc",
    note: "Yahoo! ¥31,715 − 6,370pt (22%) − coupon ¥3,500 (chưa nhận) = giá hiệu quả ¥21,845 → chênh lệch ¥24,500 − ¥21,845 = +¥2,655; đặt được, gửi trước 23/12.",
    oldPrice: 30296,
    newPrice: 30296,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4906128589334",
    image: "images/4906128589334.jpg",
    buybackPrice: 24500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 21845,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 31715, url: "", affiliateUrl: "https://yahoo.jp/tACBtN" },
      { name: "楽天市場", price: 30296, url: "", affiliateUrl: "https://a.r10.to/hP6Pkl" }
    ]
  },
  {
    id: "deal-4549980001813-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Chuông cửa không dây Panasonic VL-SGZ30",
    note: "Yahoo! ¥19,050 − 3,825pt (22%) − coupon ¥300 = giá hiệu quả ¥14,925 → chênh lệch ¥15,000 − ¥14,925 = +¥75; còn 99 chiếc, gửi trước 21/12.",
    oldPrice: 18100,
    newPrice: 18100,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549980001813",
    image: "images/4549980001813.jpg",
    buybackPrice: 15000,
    buybackShop: "ドラゴンモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 14925,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 19050, url: "", affiliateUrl: "https://yahoo.jp/snf_Gv" },
      { name: "楽天市場", price: 18100, url: "", affiliateUrl: "https://a.r10.to/h5ht8N" }
    ]
  },
  {
    id: "deal-5025155140307-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy sấy tóc Dyson CameraJet OC01UBL xanh gốm",
    note: "Yahoo! ¥79,800 − 16,031pt (22%) − coupon ¥1,500 = giá hiệu quả ¥62,269 → chênh lệch ¥60,500 − ¥62,269 = −¥1,769; đặt chờ, gửi trong vòng 1 tháng.",
    oldPrice: 79800,
    newPrice: 79800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "5025155140307",
    image: "images/5025155140307.jpg",
    buybackPrice: 60500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 62269,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:25:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 79800, url: "", affiliateUrl: "https://yahoo.jp/YLRSQB" },
      { name: "楽天市場", price: 79800, url: "", affiliateUrl: "https://a.r10.to/hg9J9A" }
    ]
  },
  {
    id: "deal-4549980858929-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử Panasonic DL-RT20 hồng pastel",
    note: "Yahoo! ¥41,884 − 7,271pt (19%) − coupon ¥3,000 (chưa nhận) − 388pt (1% hoàn thêm) = giá hiệu quả ¥31,225 → chênh lệch ¥32,000 − ¥31,225 = +¥775; còn 23 chiếc, giao 21/12.",
    oldPrice: 39963,
    newPrice: 39963,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980858929",
    image: "images/4549980858929.jpg",
    buybackPrice: 32000,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 31225,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 41884, url: "", affiliateUrl: "https://yahoo.jp/XqB2AB" },
      { name: "楽天市場", price: 39963, url: "", affiliateUrl: "https://a.r10.to/hgC8Kq" }
    ]
  },
  {
    id: "deal-4549292115703-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ngàm chuyển Canon EF-EOS R",
    note: "Yahoo! ¥19,727 − 3,961pt (22%) − 197pt (1% hoàn thêm) = giá hiệu quả ¥15,569 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng sản phẩm này không áp dụng) → chênh lệch ¥15,500 − ¥15,569 = −¥69; còn 97 chiếc, gửi trước 21/12.",
    oldPrice: 18459,
    newPrice: 18459,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292115703",
    image: "images/4549292115703.jpg",
    buybackPrice: 15500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 15569,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 19727, url: "", affiliateUrl: "https://yahoo.jp/tTfPn8" },
      { name: "楽天市場", price: 18459, url: "", affiliateUrl: "https://a.r10.to/hFBAha" }
    ]
  },
  {
    id: "deal-4550719174715-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính LUMIX S 40mm F2 bạc",
    note: "Yahoo! ¥59,686 − 10,362pt (19%) − coupon ¥1,500 − 581pt (1% hoàn thêm) = giá hiệu quả ¥47,243 → chênh lệch ¥45,000 − ¥47,243 = −¥2,243; còn 2 chiếc, giao 21/12.",
    oldPrice: 56947,
    newPrice: 56947,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719174715",
    image: "images/4550719174715.jpg",
    buybackPrice: 45000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 47243,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 59686, url: "", affiliateUrl: "https://yahoo.jp/R3ceQE" },
      { name: "楽天市場", price: 56947, url: "", affiliateUrl: "https://a.r10.to/hP5T66" }
    ]
  },
  {
    id: "deal-4550719161456-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính LUMIX S 40mm F2 đen",
    note: "Yahoo! ¥59,686 − 10,362pt (19%) − coupon ¥1,500 − 581pt (1% hoàn thêm) = giá hiệu quả ¥47,243 → chênh lệch ¥45,000 − ¥47,243 = −¥2,243; còn 2 chiếc, giao 21/12.",
    oldPrice: 56947,
    newPrice: 56947,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719161456",
    image: "images/4550719161456.jpg",
    buybackPrice: 45000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 47243,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 59686, url: "", affiliateUrl: "https://yahoo.jp/u2M66eP" },
      { name: "楽天市場", price: 56947, url: "", affiliateUrl: "https://a.r10.to/hPNlEV" }
    ]
  },
  {
    id: "deal-4988617350052-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in di động A4 Epson PX-S06W trắng",
    note: "Yahoo! ¥27,280 − 5,480pt (22%) − coupon ¥200 (chưa nhận) − 270pt (1% hoàn thêm) = giá hiệu quả ¥21,330 → chênh lệch ¥19,100 − ¥21,330 = −¥2,230; đặt được, gửi trước 23/12.",
    oldPrice: 25674,
    newPrice: 25674,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4988617350052",
    image: "images/4988617350052.jpg",
    buybackPrice: 19100,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 21330,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 27280, url: "", affiliateUrl: "https://yahoo.jp/5NyYJz" },
      { name: "楽天市場", price: 25674, url: "", affiliateUrl: "https://a.r10.to/hPHoUI" }
    ]
  },
  {
    id: "deal-4549980751817-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí tạo ẩm Panasonic F-VXW90 vân gỗ",
    note: "Yahoo! ¥95,287 − 16,543pt (19%) − coupon ¥1,500 − 937pt (1% hoàn thêm) = giá hiệu quả ¥76,307 → chênh lệch ¥71,400 − ¥76,307 = −¥4,907; còn 29 chiếc, giao 21/12.",
    oldPrice: 90916,
    newPrice: 90916,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980751817",
    image: "images/4549980751817.jpg",
    buybackPrice: 71400,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 76307,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 95287, url: "", affiliateUrl: "https://yahoo.jp/oX52VN" },
      { name: "楽天市場", price: 90916, url: "", affiliateUrl: "https://a.r10.to/TCjonT" }
    ]
  },
  {
    id: "deal-4549980752241-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy trị liệu cao tần Panasonic Korikoran Wide đen",
    note: "Yahoo! ¥44,544 − 10,971pt (27%) − coupon ¥1,500 − 430pt (1% hoàn thêm) = giá hiệu quả ¥31,643 → chênh lệch ¥31,000 − ¥31,643 = −¥643; còn 10 chiếc, gửi 21–22/12.",
    oldPrice: 38964,
    newPrice: 38964,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980752241",
    image: "images/4549980752241.jpg",
    buybackPrice: 31000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 31643,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 44544, url: "", affiliateUrl: "https://yahoo.jp/o6RCea" },
      { name: "楽天市場", price: 38964, url: "", affiliateUrl: "https://a.r10.to/hPPN48" }
    ]
  },
  {
    id: "deal-4711377460880-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Card đồ họa MSI GeForce RTX 5060 8G VENTUS 2X OC",
    note: "Yahoo! ¥84,774 − 10,092pt (13%) − coupon ¥1,500 − 832pt (1% hoàn thêm) = giá hiệu quả ¥72,350 → chênh lệch ¥75,100 − ¥72,350 = +¥2,750; còn 11 chiếc, giao 21/12.",
    oldPrice: 84774,
    newPrice: 84774,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4711377460880",
    image: "images/4711377460880.jpg",
    buybackPrice: 75100,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 72350,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 84774, url: "", affiliateUrl: "https://yahoo.jp/Pz7tuE8" },
      { name: "楽天市場", price: 88305, url: "", affiliateUrl: "https://a.r10.to/hPHW9C" }
    ]
  },
  {
    id: "deal-4549873218571-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi túi giấy Hitachi Karupack CV-KP90P be",
    note: "Yahoo! ¥23,980 − 1,982pt (9%) − 239pt (1% hoàn thêm) = giá hiệu quả ¥21,759 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥21,500 − ¥21,759 = −¥259; còn 4 chiếc, giao 21/12.",
    oldPrice: 23980,
    newPrice: 23980,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549873218571",
    image: "images/4549873218571.jpg",
    buybackPrice: 21500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 21759,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 23980, url: "", affiliateUrl: "https://yahoo.jp/sbg3W7U" },
      { name: "楽天市場", price: 27280, url: "", affiliateUrl: "https://a.r10.to/hghK8r" }
    ]
  },
  {
    id: "deal-4549292115710-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ngàm chuyển vòng điều khiển Canon EF-EOS R",
    note: "Yahoo! ¥32,470 − 6,521pt (22%) − coupon ¥1,500 − 309pt (1% hoàn thêm) = giá hiệu quả ¥24,140 → chênh lệch ¥25,000 − ¥24,140 = +¥860; còn 100 chiếc, gửi trước 21/12.",
    oldPrice: 32470,
    newPrice: 32470,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549292115710",
    image: "images/4549292115710.jpg",
    buybackPrice: 25000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 24140,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 32470, url: "", affiliateUrl: "https://yahoo.jp/6zbQwj" },
      { name: "楽天市場", price: 32470, url: "", affiliateUrl: "https://a.r10.to/hHh9WQ" }
    ]
  },
  {
    id: "deal-4548736099838-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sony FE 35mm F1.8",
    note: "Yahoo! ¥79,200 − 15,912pt (22%) − coupon ¥1,500 − 777pt (1% hoàn thêm) = giá hiệu quả ¥61,011 → chênh lệch ¥60,000 − ¥61,011 = −¥1,011; đặt được, gửi trước 23/12.",
    oldPrice: 79200,
    newPrice: 79200,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4548736099838",
    image: "images/4548736099838.jpg",
    buybackPrice: 60000,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 61011,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 79200, url: "", affiliateUrl: "https://yahoo.jp/5j77oo" },
      { name: "楽天市場", price: 79200, url: "", affiliateUrl: "https://a.r10.to/hg9HVa" }
    ]
  },
  {
    id: "deal-4902370552195-20261219",
    store: "2 sàn",
    category: "games",
    title: "Đồng hồ báo thức Nintendo Alarmo",
    note: "Yahoo! ¥11,827 + phí gửi ¥850 − 977pt (9%) − 126pt (1% hoàn thêm) = giá hiệu quả ¥11,574 (gồm phí gửi; coupon không áp dụng) → chênh lệch ¥11,200 − ¥11,574 = −¥374; còn 1 chiếc, gửi 22–24/12.",
    oldPrice: 11827,
    newPrice: 11827,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4902370552195",
    image: "images/4902370552195.jpg",
    buybackPrice: 11200,
    buybackShop: "買取ルデヤ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 11574,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 11827, url: "", affiliateUrl: "https://yahoo.jp/zfEQJU" },
      { name: "楽天市場", price: 12980, url: "", affiliateUrl: "https://a.r10.to/hFBAEM" }
    ]
  },
  {
    id: "deal-4549212310140-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh chống nước Pentax WG-1000 xanh olive",
    note: "Yahoo! ¥33,423 − 6,713pt (22%) − coupon ¥1,500 − 319pt (1% hoàn thêm) = giá hiệu quả ¥24,891 → chênh lệch ¥26,500 − ¥24,891 = +¥1,609; đặt được, gửi trước 23/12.",
    oldPrice: 30400,
    newPrice: 30400,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549212310140",
    image: "images/4549212310140.jpg",
    buybackPrice: 26500,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 24891,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33423, url: "", affiliateUrl: "https://yahoo.jp/xgbtTU" },
      { name: "楽天市場", price: 30400, url: "", affiliateUrl: "https://a.r10.to/hPavpE" }
    ]
  },
  {
    id: "deal-4571604941083-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe không dây Shokz OpenFit 2+ xám",
    note: "Yahoo! ¥20,980 − 4,212pt (22%) − coupon ¥1,000 (chưa nhận) − 199pt (1% hoàn thêm) = giá hiệu quả ¥15,569 → chênh lệch ¥15,500 − ¥15,569 = −¥69; đặt được, gửi 24–26/12.",
    oldPrice: 20049,
    newPrice: 20049,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4571604941083",
    image: "images/4571604941083.jpg",
    buybackPrice: 15500,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 15569,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 20980, url: "", affiliateUrl: "https://yahoo.jp/wJXTtW" },
      { name: "楽天市場", price: 20049, url: "", affiliateUrl: "https://a.r10.to/hYX6GT" }
    ]
  },
  {
    id: "deal-4580038873303-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Điện thoại OPPO Reno16 5G 12GB/256GB tím hoàng hôn",
    note: "Yahoo! ¥71,500 − 12,414pt (19%) − coupon ¥1,500 − 700pt (1% hoàn thêm) = giá hiệu quả ¥56,886 → chênh lệch ¥55,000 − ¥56,886 = −¥1,886; còn 99 chiếc, giao 21/12.",
    oldPrice: 64628,
    newPrice: 64628,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4580038873303",
    image: "images/4580038873303.jpg",
    buybackPrice: 55000,
    buybackShop: "ドラゴンモバイル",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 56886,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 71500, url: "", affiliateUrl: "https://yahoo.jp/S68A8Tj" },
      { name: "楽天市場", price: 64628, url: "", affiliateUrl: "https://a.r10.to/h92BPA" }
    ]
  },
  {
    id: "deal-4981747088581-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Quạt sưởi Koizumi KHF-12269/W",
    note: "Yahoo! ¥17,820 − 3,580pt (22%) − coupon ¥200 (chưa nhận) − 176pt (1% hoàn thêm) = giá hiệu quả ¥13,864 → chênh lệch ¥14,000 − ¥13,864 = +¥136; đặt chờ, gửi trong vòng 1 tháng.",
    oldPrice: 17820,
    newPrice: 17820,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4981747088581",
    image: "images/4981747088581.jpg",
    buybackPrice: 14000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 13864,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 17820, url: "", affiliateUrl: "https://yahoo.jp/waPmjY" },
      { name: "楽天市場", price: 17820, url: "", affiliateUrl: "https://a.r10.to/hgpYjc" }
    ]
  },
  {
    id: "deal-4549980860274-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy mát xa chân Panasonic EW-RA192 xám đậm",
    note: "Yahoo! ¥49,954 − 4,130pt (9%) − coupon 10% ¥4,995 (chưa nhận) − 449pt (1% hoàn thêm) = giá hiệu quả ¥40,380 → chênh lệch ¥39,500 − ¥40,380 = −¥880; còn 8 chiếc, gửi trước 12/1.",
    oldPrice: 49954,
    newPrice: 49954,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980860274",
    image: "images/4549980860274.jpg",
    buybackPrice: 39500,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 40380,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49954, url: "", affiliateUrl: "https://yahoo.jp/vnzoQMY" },
      { name: "楽天市場", price: 49954, url: "", affiliateUrl: "https://a.r10.to/h8xml3" }
    ]
  },
  {
    id: "deal-4550719429617-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính LUMIX G 42.5mm F1.7 đen",
    note: "Yahoo! ¥52,355 − 9,087pt (19%) − coupon ¥1,500 − 508pt (1% hoàn thêm) = giá hiệu quả ¥41,260 → chênh lệch ¥38,500 − ¥41,260 = −¥2,760; còn 1 chiếc, giao 21/12.",
    oldPrice: 49954,
    newPrice: 49954,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719429617",
    image: "images/4550719429617.jpg",
    buybackPrice: 38500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 41260,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 52355, url: "", affiliateUrl: "https://yahoo.jp/tEcMjX" },
      { name: "楽天市場", price: 49954, url: "", affiliateUrl: "https://a.r10.to/h5zojI" }
    ]
  },
  {
    id: "deal-0077924148385-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bếp nướng than Weber Original Kettle 47cm",
    note: "Yahoo! ¥28,990 − 4,766pt (18%) − coupon 5% ¥1,449 (chưa nhận) − 275pt (1% hoàn thêm) = giá hiệu quả ¥22,500 → chênh lệch ¥22,000 − ¥22,500 = −¥500; còn 248 chiếc, gửi 22–24/12.",
    oldPrice: 28989,
    newPrice: 28989,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "0077924148385",
    image: "images/0077924148385.jpg",
    buybackPrice: 22000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 22500,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 28990, url: "", affiliateUrl: "https://yahoo.jp/RzjJKz" },
      { name: "楽天市場", price: 28989, url: "", affiliateUrl: "https://a.r10.to/hPgCae" }
    ]
  },
  {
    id: "deal-4974305232434-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bếp nướng điện Zojirushi EA-KL30-BA đen 3 khay",
    note: "Yahoo! ¥18,104 − 3,635pt (22%) − coupon ¥2,000 (chưa nhận) − 161pt (1% hoàn thêm) = giá hiệu quả ¥12,308 → chênh lệch ¥14,200 − ¥12,308 = +¥1,892; còn 99 chiếc, gửi trước 21/12.",
    oldPrice: 17067,
    newPrice: 17067,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305232434",
    image: "images/4974305232434.jpg",
    buybackPrice: 14200,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 12308,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T16:50:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 18104, url: "", affiliateUrl: "https://yahoo.jp/799mXW" },
      { name: "楽天市場", price: 17067, url: "", affiliateUrl: "https://a.r10.to/hPcLkT" }
    ]
  },
  {
    id: "deal-4904710439777-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy xay sinh tố Tiger Edge SLB-A100 đen onyx",
    note: "Yahoo! ¥33,370 − 2,758pt (9%) − coupon ¥1,500 = giá hiệu quả ¥29,112 → chênh lệch ¥29,100 − ¥29,112 = −¥12; còn 1 chiếc, gửi 22–23/12.",
    oldPrice: 33370,
    newPrice: 33370,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904710439777",
    image: "images/4904710439777.jpg",
    buybackPrice: 29100,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 29112,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33370, url: "", affiliateUrl: "https://yahoo.jp/pB8KLh" },
      { name: "楽天市場", price: 43980, url: "", affiliateUrl: "https://a.r10.to/hPImOB" }
    ]
  },
  {
    id: "deal-4547410529975-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh lấy liền Fujifilm instax WIDE 400",
    note: "Yahoo! ¥22,000 − 1,820pt (9%) = giá hiệu quả ¥20,180 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥20,200 − ¥20,180 = +¥20; còn 2 chiếc, gửi trong ngày.",
    oldPrice: 22000,
    newPrice: 22000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410529975",
    image: "images/4547410529975.jpg",
    buybackPrice: 20200,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20180,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 22000, url: "", affiliateUrl: "https://yahoo.jp/z2cBsR" },
      { name: "楽天市場", price: 22609, url: "", affiliateUrl: "https://a.r10.to/hPaosa" }
    ]
  },
  {
    id: "deal-4981254072868-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Bộ phát Wi-Fi 7 Buffalo WSR6500BE6P-BK",
    note: "Yahoo! ¥27,732 − 5,569pt (22%) = giá hiệu quả ¥22,163 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥21,600 − ¥22,163 = −¥563; còn hàng, gửi trước 21/12.",
    oldPrice: 25300,
    newPrice: 25300,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4981254072868",
    image: "images/4981254072868.jpg",
    buybackPrice: 21600,
    buybackShop: "買取SHOYO",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 22163,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 27732, url: "", affiliateUrl: "https://yahoo.jp/w4Jt4d" },
      { name: "楽天市場", price: 25300, url: "", affiliateUrl: "https://a.r10.to/hYq0cR" }
    ]
  },
  {
    id: "deal-4988617535992-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy chiếu gia đình Epson LIFeSTUDIO POP EF-61W trắng",
    note: "Yahoo! ¥91,280 − 18,337pt (22%) − coupon ¥5,000 (chưa nhận) = giá hiệu quả ¥67,943 → chênh lệch ¥69,000 − ¥67,943 = +¥1,057; còn ít, gửi trước 21/12.",
    oldPrice: 91280,
    newPrice: 91280,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988617535992",
    image: "images/4988617535992.jpg",
    buybackPrice: 69000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 67943,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 91280, url: "", affiliateUrl: "https://yahoo.jp/w-AcuV" },
      { name: "楽天市場", price: 99800, url: "", affiliateUrl: "https://a.r10.to/hRA47Y" }
    ]
  },
  {
    id: "deal-4550719154847-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Màn hình định vị ô tô Panasonic Strada CN-CE01WDA 7V",
    note: "Yahoo! ¥79,900 − 9,513pt (13%) − coupon ¥1,500 = giá hiệu quả ¥68,887 → chênh lệch ¥68,500 − ¥68,887 = −¥387; còn ít, gửi 21/12.",
    oldPrice: 78900,
    newPrice: 78900,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4550719154847",
    image: "images/4550719154847.jpg",
    buybackPrice: 68500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 68887,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 79900, url: "", affiliateUrl: "https://yahoo.jp/9d5UdE" },
      { name: "楽天市場", price: 78900, url: "", affiliateUrl: "https://a.r10.to/hgYenA" }
    ]
  },
  {
    id: "deal-4549980784358-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút ẩm sấy quần áo Panasonic F-YEX120B-W",
    note: "Yahoo! ¥69,935 − 9,598pt (15%) − coupon ¥1,500 = giá hiệu quả ¥58,837 → chênh lệch ¥55,000 − ¥58,837 = −¥3,837; đặt trước, gửi 5–7 ngày.",
    oldPrice: 69935,
    newPrice: 69935,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980784358",
    image: "images/4549980784358.jpg",
    buybackPrice: 55000,
    buybackShop: "買取けんさく君",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 58837,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 69935, url: "", affiliateUrl: "https://yahoo.jp/veBVXe" },
      { name: "楽天市場", price: 69935, url: "", affiliateUrl: "https://a.r10.to/hg38UZ" }
    ]
  },
  {
    id: "deal-0710137014268-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Phơ-đa phaser MXR Phase 90 M101",
    note: "Yahoo! ¥17,204 − 3,455pt (22%) = giá hiệu quả ¥13,749 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng sản phẩm này không áp dụng) → chênh lệch ¥13,500 − ¥13,749 = −¥249; đặt chờ.",
    oldPrice: 17204,
    newPrice: 17204,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "0710137014268",
    image: "images/0710137014268.jpg",
    buybackPrice: 13500,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 13749,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 17204, url: "", affiliateUrl: "https://yahoo.jp/xRv4me" },
      { name: "楽天市場", price: 17204, url: "", affiliateUrl: "https://a.r10.to/hg7LS9" }
    ]
  },
  {
    id: "deal-4549995734546-20261219",
    store: "2 sàn",
    category: "phone",
    title: "Điện thoại iPhone 18 Pro Max 256GB đen SIM-free",
    note: "Yahoo! ¥251,240 − 11,796pt (5%) − coupon ¥1,500 = giá hiệu quả ¥237,944 → chênh lệch ¥228,500 − ¥237,944 = −¥9,444; còn 5 chiếc, gửi 22–23/12.",
    oldPrice: 247830,
    newPrice: 247830,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549995734546",
    image: "images/4549995734546.jpg",
    buybackPrice: 228500,
    buybackShop: "モバステ",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 237944,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 251240, url: "", affiliateUrl: "https://yahoo.jp/sgmFH2" },
      { name: "楽天市場", price: 247830, url: "", affiliateUrl: "https://a.r10.to/hFziVJ" }
    ]
  },
  {
    id: "deal-0815820025290-20261219",
    store: "2 sàn",
    category: "games",
    title: "Kính thực tế ảo Meta Quest 3S 256GB",
    note: "Yahoo! ¥72,800 − 6,021pt (9%) − coupon ¥1,500 = giá hiệu quả ¥65,279 → chênh lệch ¥63,600 − ¥65,279 = −¥1,679; còn 11 chiếc, gửi trong ngày.",
    oldPrice: 70435,
    newPrice: 70435,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0815820025290",
    image: "images/0815820025290.jpg",
    buybackPrice: 63600,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 65279,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 72800, url: "", affiliateUrl: "https://yahoo.jp/w9ovsS" },
      { name: "楽天市場", price: 70435, url: "", affiliateUrl: "https://a.r10.to/hP5Hf8" }
    ]
  },
  {
    id: "deal-4549077646026-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Thảm sưởi điện Panasonic DC-3NK 3畳",
    note: "Yahoo! ¥15,989 − 3,209pt (22%) − coupon ¥1,000 (chưa nhận) = giá hiệu quả ¥11,780 → chênh lệch ¥12,500 − ¥11,780 = +¥720; đặt được, gửi 24–26/12.",
    oldPrice: 14200,
    newPrice: 14200,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549077646026",
    image: "images/4549077646026.jpg",
    buybackPrice: 12500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 11780,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 15989, url: "", affiliateUrl: "https://yahoo.jp/zww5EZ" },
      { name: "楽天市場", price: 14200, url: "", affiliateUrl: "https://a.r10.to/h8xXkL" }
    ]
  },
  {
    id: "deal-4550556111324-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí tạo ẩm Sharp KI-SX75 nâu",
    note: "Yahoo! ¥49,820 − 4,120pt (9%) − coupon ¥2,500 (chưa nhận) = giá hiệu quả ¥43,200 → chênh lệch ¥43,800 − ¥43,200 = +¥600; còn 67 chiếc, gửi 21–22/12.",
    oldPrice: 45800,
    newPrice: 45800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550556111324",
    image: "images/4550556111324.jpg",
    buybackPrice: 43800,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 43200,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49820, url: "", affiliateUrl: "https://yahoo.jp/w_V5nF" },
      { name: "楽天市場", price: 45800, url: "", affiliateUrl: "https://a.r10.to/h5k7qE" }
    ]
  },
  {
    id: "deal-4974305232557-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm hơi nước Zojirushi EE-RV35-WA trắng 2.2L",
    note: "Yahoo! ¥15,800 − 2,599pt (18%) − coupon ¥3,000 = giá hiệu quả ¥10,201 → chênh lệch ¥13,000 − ¥10,201 = +¥2,799; còn 56 chiếc, gửi trong ngày.",
    oldPrice: 14800,
    newPrice: 14800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305232557",
    image: "images/4974305232557.jpg",
    buybackPrice: 13000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 10201,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 15800, url: "", affiliateUrl: "https://yahoo.jp/8CSuXL" },
      { name: "楽天市場", price: 14800, url: "", affiliateUrl: "https://a.r10.to/hgJWB0" }
    ]
  },
  {
    id: "deal-4547410570632-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh lấy liền Fujifilm instax WIDE 400 đen tuyền",
    note: "Yahoo! ¥22,000 − 1,820pt (9%) = giá hiệu quả ¥20,180 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥20,200 − ¥20,180 = +¥20; còn 2 chiếc, gửi trong ngày.",
    oldPrice: 22000,
    newPrice: 22000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410570632",
    image: "images/4547410570632.jpg",
    buybackPrice: 20200,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20180,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 22000, url: "", affiliateUrl: "https://yahoo.jp/oMppri" },
      { name: "楽天市場", price: 22000, url: "", affiliateUrl: "https://a.r10.to/hgCrAu" }
    ]
  },
  {
    id: "deal-4573637012822-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm than Mitsubishi NJ-VW10H trắng ngọc trai",
    note: "Yahoo! ¥44,130 − 4,451pt (11%) − coupon ¥1,500 = giá hiệu quả ¥38,179 → chênh lệch ¥40,000 − ¥38,179 = +¥1,821; còn 2 chiếc, gửi 21–22/12.",
    oldPrice: 44130,
    newPrice: 44130,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4573637012822",
    image: "images/4573637012822.jpg",
    buybackPrice: 40000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 38179,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 44130, url: "", affiliateUrl: "https://yahoo.jp/rX6T3G" },
      { name: "楽天市場", price: 48273, url: "", affiliateUrl: "https://a.r10.to/hPPNBF" }
    ]
  },
  {
    id: "deal-4904710443354-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm áp suất IH Tiger JRI-G100WO trắng 5.5合",
    note: "Yahoo! ¥41,280 − 3,788pt (10%) − coupon ¥1,500 = giá hiệu quả ¥35,992 → chênh lệch ¥36,000 − ¥35,992 = +¥8; còn 83 chiếc, gửi trong ngày.",
    oldPrice: 41280,
    newPrice: 41280,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904710443354",
    image: "images/4904710443354.jpg",
    buybackPrice: 36000,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 35992,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 41280, url: "", affiliateUrl: "https://yahoo.jp/rK_fh2" },
      { name: "楽天市場", price: 41780, url: "", affiliateUrl: "https://a.r10.to/hPOvBA" }
    ]
  },
  {
    id: "deal-4940577978110-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bồn cầu rửa điện tử TOTO Washlet KM hồng pastel",
    note: "Yahoo! ¥43,701 − 7,587pt (19%) − coupon ¥1,500 = giá hiệu quả ¥34,614 → chênh lệch ¥34,500 − ¥34,614 = −¥114; còn 39 chiếc, giao 21/12.",
    oldPrice: 43701,
    newPrice: 43701,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4940577978110",
    image: "images/4940577978110.jpg",
    buybackPrice: 34500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 34614,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 43701, url: "", affiliateUrl: "https://yahoo.jp/6fGPqj" },
      { name: "楽天市場", price: 46471, url: "", affiliateUrl: "https://a.r10.to/hgCr7v" }
    ]
  },
  {
    id: "deal-4550719164525-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm áp suất IH Panasonic SR-X910E be sáng 5.5合",
    note: "Yahoo! ¥99,908 − 20,978pt (23%) − coupon ¥1,500 = giá hiệu quả ¥77,430 → chênh lệch ¥74,500 − ¥77,430 = −¥2,930; đặt được, gửi trước 22/12.",
    oldPrice: 97890,
    newPrice: 97890,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719164525",
    image: "images/4550719164525.jpg",
    buybackPrice: 74500,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 77430,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 99908, url: "", affiliateUrl: "https://yahoo.jp/VfRg5P" },
      { name: "楽天市場", price: 97890, url: "", affiliateUrl: "https://a.r10.to/h5fimG" }
    ]
  },
  {
    id: "deal-7340055417006-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Loa không dây Marshall ACTON IV kem",
    note: "Yahoo! ¥49,980 − 10,038pt (22%) − coupon ¥2,500 (chưa nhận) = giá hiệu quả ¥37,442 → chênh lệch ¥38,000 − ¥37,442 = +¥558; còn hàng, gửi trước 21/12.",
    oldPrice: 44639,
    newPrice: 44639,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "7340055417006",
    image: "images/7340055417006.jpg",
    buybackPrice: 38000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 37442,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49980, url: "", affiliateUrl: "https://yahoo.jp/78iJgh" },
      { name: "楽天市場", price: 44639, url: "", affiliateUrl: "https://a.r10.to/hgMRf0" }
    ]
  },
  {
    id: "deal-0840414603783-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Máy đọc sách Amazon Kindle 32GB xanh trời Alpine",
    note: "Yahoo! ¥36,480 − 3,016pt (9%) − coupon ¥1,500 = giá hiệu quả ¥31,964 → chênh lệch ¥30,600 − ¥31,964 = −¥1,364; còn ít, gửi 21/12.",
    oldPrice: 36480,
    newPrice: 36480,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0840414603783",
    image: "images/0840414603783.jpg",
    buybackPrice: 30600,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 31964,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 36480, url: "", affiliateUrl: "https://yahoo.jp/ZbqLcK" },
      { name: "楽天市場", price: 41162, url: "", affiliateUrl: "https://a.r10.to/hR1ljQ" }
    ]
  },
  {
    id: "deal-4549292234022-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in phun A4 Canon PIXUS TS3730 đen",
    note: "Yahoo! ¥8,250 − 1,657pt (22%) − coupon ¥600 (chưa nhận) = giá hiệu quả ¥5,993 → chênh lệch ¥6,200 − ¥5,993 = +¥207; còn hàng, gửi trước 21/12.",
    oldPrice: 8250,
    newPrice: 8250,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4549292234022",
    image: "images/4549292234022.jpg",
    buybackPrice: 6200,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 5993,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 8250, url: "", affiliateUrl: "https://yahoo.jp/Z9R7Fs" },
      { name: "楽天市場", price: 8250, url: "", affiliateUrl: "https://a.r10.to/h55LKw" }
    ]
  },
  {
    id: "deal-4933621104832-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy may điện tử Janome JN831",
    note: "Yahoo! ¥42,970 − 7,458pt (19%) − coupon ¥1,500 = giá hiệu quả ¥34,012 → chênh lệch ¥33,900 − ¥34,012 = −¥112; đặt chờ, gửi 7–9 ngày.",
    oldPrice: 42098,
    newPrice: 42098,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4933621104832",
    image: "images/4933621104832.jpg",
    buybackPrice: 33900,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 34012,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 42970, url: "", affiliateUrl: "https://yahoo.jp/sqyaiK" },
      { name: "楽天市場", price: 42098, url: "", affiliateUrl: "https://a.r10.to/hPcMSl" }
    ]
  },
  {
    id: "deal-0753759293468-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ thông minh Garmin vivomove Sport Slate/Black",
    note: "Yahoo! ¥27,280 − 5,480pt (22%) = giá hiệu quả ¥21,800 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥20,000 − ¥21,800 = −¥1,800; sắp hết, gửi trước 21/12.",
    oldPrice: 27280,
    newPrice: 27280,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759293468",
    image: "images/0753759293468.jpg",
    buybackPrice: 20000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 21800,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 27280, url: "", affiliateUrl: "https://yahoo.jp/63PrQy" },
      { name: "楽天市場", price: 27280, url: "", affiliateUrl: "https://a.r10.to/hP1BOh" }
    ]
  },
  {
    id: "deal-4960759904058-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh DSLR Nikon D780 thân máy",
    note: "Yahoo! ¥231,853 − 11,425pt (5.3%) − coupon ¥6,000 (chưa nhận) = giá hiệu quả ¥214,428 → chênh lệch ¥193,000 − ¥214,428 = −¥21,428; đặt chờ, gửi trong 14 ngày.",
    oldPrice: 231853,
    newPrice: 231853,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4960759904058",
    image: "images/4960759904058.jpg",
    buybackPrice: 193000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 214428,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 231853, url: "", affiliateUrl: "https://yahoo.jp/VsdXfn" },
      { name: "楽天市場", price: 237781, url: "", affiliateUrl: "https://a.r10.to/TZ24gy" }
    ]
  },
  {
    id: "deal-4986773256508-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe không dây Samsung Galaxy Buds4 đen",
    note: "Yahoo! ¥31,350 − 6,297pt (22%) − coupon ¥1,500 = giá hiệu quả ¥23,553 → chênh lệch ¥24,000 − ¥23,553 = +¥447; còn hàng, gửi trước 21/12.",
    oldPrice: 31350,
    newPrice: 31350,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4986773256508",
    image: "images/4986773256508.jpg",
    buybackPrice: 24000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 23553,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 31350, url: "", affiliateUrl: "https://yahoo.jp/rb4FsM" },
      { name: "楽天市場", price: 31350, url: "", affiliateUrl: "https://a.r10.to/hgfDeo" }
    ]
  },
  {
    id: "deal-4571194364088-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Bút kẻ mắt UZU BY FLOWFUSHI Eye Opening Liner",
    note: "Yahoo! ¥500 − 39pt (9%) − coupon 20% ¥100 = giá hiệu quả ¥361 → chênh lệch ¥1,000 − ¥361 = +¥639; còn hàng, giao 21/12.",
    oldPrice: 500,
    newPrice: 500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4571194364088",
    image: "images/4571194364088.jpg",
    buybackPrice: 1000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 361,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 500, url: "", affiliateUrl: "https://yahoo.jp/WKgPPW" },
      { name: "楽天市場", price: 1100, url: "", affiliateUrl: "https://a.r10.to/hPaExK" }
    ]
  },
  {
    id: "deal-4904810078982-20261219",
    store: "2 sàn",
    category: "games",
    title: "Thú bông Hatchimals Alive Puffycorn màu sữa",
    note: "Yahoo! ¥8,399 − 692pt (9%) − coupon ¥100 = giá hiệu quả ¥7,607 → chênh lệch ¥7,800 − ¥7,607 = +¥193; còn 7 chiếc, gửi trước 23/12.",
    oldPrice: 8399,
    newPrice: 8399,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4904810078982",
    image: "images/4904810078982.jpg",
    buybackPrice: 7800,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 7607,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 8399, url: "", affiliateUrl: "https://yahoo.jp/5rwZty" },
      { name: "楽天市場", price: 8399, url: "", affiliateUrl: "https://a.r10.to/hFBRTu" }
    ]
  },
  {
    id: "deal-4549980652640-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy tăm nước Panasonic Doltz EW-DJ55 trắng",
    note: "Yahoo! ¥17,983 − 2,466pt (15%) = giá hiệu quả ¥15,517 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥14,500 − ¥15,517 = −¥1,017; đặt chờ, gửi 5–7 ngày.",
    oldPrice: 16888,
    newPrice: 16888,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4549980652640",
    image: "images/4549980652640.jpg",
    buybackPrice: 14500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 15517,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 17983, url: "", affiliateUrl: "https://yahoo.jp/qLTkrH" },
      { name: "楽天市場", price: 16888, url: "", affiliateUrl: "https://a.r10.to/hg8Ei6" }
    ]
  },
  {
    id: "deal-4904530140556-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi cơm điện Toshiba RC-5AMX(W) trắng 3合",
    note: "Yahoo! ¥11,800 − 2,369pt (22%) − coupon ¥1,000 (chưa nhận) = giá hiệu quả ¥8,431 → chênh lệch ¥9,000 − ¥8,431 = +¥569; sắp hết, gửi trước 21/12.",
    oldPrice: 10935,
    newPrice: 10935,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4904530140556",
    image: "images/4904530140556.jpg",
    buybackPrice: 9000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 8431,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 11800, url: "", affiliateUrl: "https://yahoo.jp/yfc4jN" },
      { name: "楽天市場", price: 10935, url: "", affiliateUrl: "https://a.r10.to/h4r4eX" }
    ]
  },
  {
    id: "deal-4977766841412-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in laser màu A4 Brother JUSTIO MFC-L8730CDW",
    note: "Yahoo! ¥67,815 − 13,624pt (22%) − coupon ¥1,500 = giá hiệu quả ¥52,691 → chênh lệch ¥51,300 − ¥52,691 = −¥1,391; còn hàng, gửi trước 21/12.",
    oldPrice: 63000,
    newPrice: 63000,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4977766841412",
    image: "images/4977766841412.jpg",
    buybackPrice: 51300,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 52691,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 67815, url: "", affiliateUrl: "https://yahoo.jp/8fsk8a" },
      { name: "楽天市場", price: 63000, url: "", affiliateUrl: "https://a.r10.to/hPA3CY" }
    ]
  },
  {
    id: "deal-4571526731038-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lau sàn hút nước Haier MIZUKI JC-M1A-K",
    note: "Yahoo! ¥28,708 − 5,764pt (22%) − coupon ¥2,000 (chưa nhận) = giá hiệu quả ¥20,944 → chênh lệch ¥22,000 − ¥20,944 = +¥1,056; còn hàng, gửi trước 21/12.",
    oldPrice: 28704,
    newPrice: 28704,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4571526731038",
    image: "images/4571526731038.jpg",
    buybackPrice: 22000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20944,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 28708, url: "", affiliateUrl: "https://yahoo.jp/p4hSqK" },
      { name: "楽天市場", price: 28704, url: "", affiliateUrl: "https://a.r10.to/hPrED4" }
    ]
  },
  {
    id: "deal-4562337508414-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm cado STEM 700iH xám mát",
    note: "Yahoo! ¥64,700 − 12,996pt (22%) − coupon ¥1,500 = giá hiệu quả ¥50,204 → chênh lệch ¥52,400 − ¥50,204 = +¥2,196; đặt được, gửi 21/12.",
    oldPrice: 62359,
    newPrice: 62359,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4562337508414",
    image: "images/4562337508414.jpg",
    buybackPrice: 52400,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 50204,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 64700, url: "", affiliateUrl: "https://yahoo.jp/TZFRmG" },
      { name: "楽天市場", price: 62359, url: "", affiliateUrl: "https://a.r10.to/hPrEJb" }
    ]
  },
  {
    id: "deal-4969929262004-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe không dây Bose QuietComfort Earbuds xanh sương",
    note: "Yahoo! ¥21,780 − 4,374pt (22%) − coupon ¥500 (chưa nhận) = giá hiệu quả ¥16,906 → chênh lệch ¥16,800 − ¥16,906 = −¥106; đặt được, gửi 24–26/12.",
    oldPrice: 21780,
    newPrice: 21780,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4969929262004",
    image: "images/4969929262004.jpg",
    buybackPrice: 16800,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 16906,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 21780, url: "", affiliateUrl: "https://yahoo.jp/x7kn6A" },
      { name: "楽天市場", price: 21780, url: "", affiliateUrl: "https://a.r10.to/h5ZpNV" }
    ]
  },
  {
    id: "deal-4975514067657-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Loa ô tô Kenwood KFC-E1057J 10cm",
    note: "Yahoo! ¥5,680 − 881pt (17%) = giá hiệu quả ¥4,799 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng sản phẩm này không áp dụng) → chênh lệch ¥5,000 − ¥4,799 = +¥201; sắp hết, gửi trước 21/12.",
    oldPrice: 5680,
    newPrice: 5680,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4975514067657",
    image: "images/4975514067657.jpg",
    buybackPrice: 5000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 4799,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 5680, url: "", affiliateUrl: "https://yahoo.jp/yQitCE" },
      { name: "楽天市場", price: 5980, url: "", affiliateUrl: "https://a.r10.to/hgaH6z" }
    ]
  },
  {
    id: "deal-3045387292324-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Nồi áp suất điện T-fal Cook4me 3L đen",
    note: "Yahoo! ¥33,000 − 6,630pt (22%) − coupon ¥1,500 = giá hiệu quả ¥24,870 → chênh lệch ¥25,200 − ¥24,870 = +¥330; đặt được, gửi 24–26/12.",
    oldPrice: 30140,
    newPrice: 30140,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "3045387292324",
    image: "images/3045387292324.jpg",
    buybackPrice: 25200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 24870,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33000, url: "", affiliateUrl: "https://yahoo.jp/QJWDnz" },
      { name: "楽天市場", price: 30140, url: "", affiliateUrl: "https://a.r10.to/hPZNEa" }
    ]
  },
  {
    id: "deal-4977766802024-20261219",
    store: "2 sàn",
    category: "pc",
    title: "Máy in nhãn Brother P-Touch Cube PT-P910BT",
    note: "Yahoo! ¥25,550 − 5,130pt (22%) − coupon ¥1,500 (chưa nhận) = giá hiệu quả ¥18,920 → chênh lệch ¥18,500 − ¥18,920 = −¥420; đặt chờ, gửi trong 1 tháng.",
    oldPrice: 24800,
    newPrice: 24800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ssd",
    jan: "4977766802024",
    image: "images/4977766802024.jpg",
    buybackPrice: 18500,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 18920,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 25550, url: "", affiliateUrl: "https://yahoo.jp/q9bkKW" },
      { name: "楽天市場", price: 24800, url: "", affiliateUrl: "https://a.r10.to/hP6JHn" }
    ]
  },
  {
    id: "deal-4974305232588-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm hơi nước Zojirushi EE-MC20 xanh xô thơm 1.8L",
    note: "Yahoo! ¥17,380 − 3,490pt (22%) − coupon ¥2,000 (chưa nhận) = giá hiệu quả ¥11,890 → chênh lệch ¥12,300 − ¥11,890 = +¥410; còn 42 chiếc, gửi 24–26/12.",
    oldPrice: 15990,
    newPrice: 15990,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4974305232588",
    image: "images/4974305232588.jpg",
    buybackPrice: 12300,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 11890,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 17380, url: "", affiliateUrl: "https://yahoo.jp/Ym2UqJ" },
      { name: "楽天市場", price: 15990, url: "", affiliateUrl: "https://a.r10.to/hY8I0f" }
    ]
  },
  {
    id: "deal-4549995737165-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ Apple Watch Series 12 GPS 46mm vàng nhạt",
    note: "Yahoo! ¥77,859 − 6,439pt (9%) − coupon ¥1,500 = giá hiệu quả ¥69,920 → chênh lệch ¥66,200 − ¥69,920 = −¥3,720; còn 2 chiếc, gửi 21/12.",
    oldPrice: 70738,
    newPrice: 70738,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4549995737165",
    image: "images/4549995737165.jpg",
    buybackPrice: 66200,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 69920,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 77859, url: "", affiliateUrl: "https://yahoo.jp/TfMzas" },
      { name: "楽天市場", price: 70738, url: "", affiliateUrl: "https://a.r10.to/hPPhqM" }
    ]
  },
  {
    id: "deal-0753759345655-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ thông minh Garmin Instinct 3 Tactical 45mm đen",
    note: "Yahoo! ¥87,800 − 17,638pt (22%) − coupon 15% ¥13,170 (chưa nhận) = giá hiệu quả ¥56,992 → chênh lệch ¥55,000 − ¥56,992 = −¥1,992; còn 6 chiếc, gửi 21/12.",
    oldPrice: 67783,
    newPrice: 67783,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0753759345655",
    image: "images/0753759345655.jpg",
    buybackPrice: 55000,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 56992,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 87800, url: "", affiliateUrl: "https://yahoo.jp/t-muB9" },
      { name: "楽天市場", price: 67783, url: "", affiliateUrl: "https://a.r10.to/h5MT5j" }
    ]
  },
  {
    id: "deal-0085126315658-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Sigma 50mm F1.4 DG DN Art ngàm Sony E",
    note: "Yahoo! ¥122,719 − 23,844pt (21.2%) − coupon ¥1,500 = giá hiệu quả ¥97,375 → chênh lệch ¥93,200 − ¥97,375 = −¥4,175; đặt chờ, gửi trong 14 ngày.",
    oldPrice: 117476,
    newPrice: 117476,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "0085126315658",
    image: "images/0085126315658.jpg",
    buybackPrice: 93200,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 97375,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 122719, url: "", affiliateUrl: "https://yahoo.jp/umLaSq" },
      { name: "楽天市場", price: 117476, url: "", affiliateUrl: "https://a.r10.to/hPlS7h" }
    ]
  },
  {
    id: "deal-4547410541700-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Film instax mini Sprinkles 10 tấm",
    note: "Yahoo! ¥1,880 − 188pt (11%) = giá hiệu quả ¥1,692 (coupon −¥1,500 cần đơn từ ¥30,000 nên riêng sản phẩm này không áp dụng) → chênh lệch ¥1,520 − ¥1,692 = −¥172; còn 2 chiếc, gửi 21/12.",
    oldPrice: 1650,
    newPrice: 1650,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410541700",
    image: "images/4547410541700.jpg",
    buybackPrice: 1520,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 1692,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T17:35:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 1880, url: "", affiliateUrl: "https://yahoo.jp/68rNre" },
      { name: "楽天市場", price: 1650, url: "", affiliateUrl: "https://a.r10.to/hgnbzu" }
    ]
  },
  {
    id: "deal-4550719160701-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Bàn ủi hơi nước không dây Panasonic NI-WL710-K đen",
    note: "Yahoo! ¥15,985 − 2,337pt (16%) = giá hiệu quả ¥13,648 (coupon −¥1,500 đã nhận nhưng cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥13,300 − ¥13,648 = −¥348; đặt trước, gửi 5–7 ngày.",
    oldPrice: 15985,
    newPrice: 15985,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719160701",
    image: "images/4550719160701.jpg",
    buybackPrice: 13300,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 13648,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 15985, url: "", affiliateUrl: "https://yahoo.jp/8-KVqX" },
      { name: "楽天市場", price: 15985, url: "", affiliateUrl: "https://a.r10.to/hFIScF" }
    ]
  },
  {
    id: "deal-4550556164078-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí trừ ẩm SHARP KI-TD50-W trắng",
    note: "Yahoo! ¥39,380 − 3,256pt (9%) − coupon ¥2,600 (chưa nhận) = giá hiệu quả ¥33,524 → chênh lệch ¥34,600 − ¥33,524 = +¥1,076; còn 69 chiếc, giao từ 21/12.",
    oldPrice: 37800,
    newPrice: 37800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550556164078",
    image: "images/4550556164078.jpg",
    buybackPrice: 34600,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33524,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 39380, url: "", affiliateUrl: "https://yahoo.jp/ztBGxC" },
      { name: "楽天市場", price: 37800, url: "", affiliateUrl: "https://a.r10.to/hPmJlg" }
    ]
  },
  {
    id: "deal-6942103131806-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Đồng hồ thông minh HUAWEI WATCH D2 đen",
    note: "Yahoo! ¥46,580 − 10,202pt (24%) − coupon ¥1,500 = giá hiệu quả ¥34,878 → chênh lệch ¥37,000 − ¥34,878 = +¥2,122; còn đặt được, giao 21/12.",
    oldPrice: 45895,
    newPrice: 45895,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "6942103131806",
    image: "images/6942103131806.jpg",
    buybackPrice: 37000,
    buybackShop: "買取商店",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 34878,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 46580, url: "", affiliateUrl: "https://yahoo.jp/nQ2FAr" },
      { name: "楽天市場", price: 45895, url: "", affiliateUrl: "https://a.r10.to/hgPTao" }
    ]
  },
  {
    id: "deal-4571597065360-20261219",
    store: "2 sàn",
    category: "audio",
    title: "Tai nghe AVIOT WA-J1 trắng",
    note: "Yahoo! ¥32,960 − 2,724pt (9%) − coupon ¥1,500 = giá hiệu quả ¥28,736 → chênh lệch ¥24,000 − ¥28,736 = −¥4,736; còn 1 chiếc, gửi 22–23/12.",
    oldPrice: 30090,
    newPrice: 30090,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "headphones",
    jan: "4571597065360",
    image: "images/4571597065360.jpg",
    buybackPrice: 24000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 28736,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 32960, url: "", affiliateUrl: "https://yahoo.jp/tZTDED" },
      { name: "楽天市場", price: 30090, url: "", affiliateUrl: "https://a.r10.to/hgSHW3" }
    ]
  },
  {
    id: "deal-8720689030823-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy cạo râu Philips i9000 Prestige XP9204/30",
    note: "Yahoo! ¥44,800 − 8,999pt (22%) − coupon 5% ¥2,240 (chưa nhận) = giá hiệu quả ¥33,561 → chênh lệch ¥34,000 − ¥33,561 = +¥439; còn 20 chiếc, giao từ 21/12.",
    oldPrice: 44800,
    newPrice: 44800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "8720689030823",
    image: "images/8720689030823.jpg",
    buybackPrice: 34000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 33561,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 44800, url: "", affiliateUrl: "https://yahoo.jp/7DXE9kt" },
      { name: "楽天市場", price: 44800, url: "", affiliateUrl: "https://a.r10.to/hgBy35" }
    ]
  },
  {
    id: "deal-4549980515761-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy hút bụi không dây Panasonic MC-SB32J-W trắng",
    note: "Yahoo! ¥19,580 − 3,932pt (22%) = giá hiệu quả ¥15,648 (coupon −¥1,500 đã nhận nhưng cần đơn từ ¥30,000 nên riêng máy này không áp dụng) → chênh lệch ¥15,100 − ¥15,648 = −¥548; còn 771 chiếc, gửi trước 23/12.",
    oldPrice: 19580,
    newPrice: 19580,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4549980515761",
    image: "images/4549980515761.jpg",
    buybackPrice: 15100,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 15648,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 19580, url: "", affiliateUrl: "https://yahoo.jp/T4KBtf" },
      { name: "楽天市場", price: 20543, url: "", affiliateUrl: "https://a.r10.to/hgZvvZ" }
    ]
  },
  {
    id: "deal-4547410564648-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Máy ảnh lấy liền Fujifilm instax mini 13 hồng kẹo",
    note: "Yahoo! ¥12,100 − 1,000pt (9%) − coupon ¥100 (chưa nhận) = giá hiệu quả ¥11,000 → chênh lệch ¥10,800 − ¥11,000 = −¥200; còn 5 chiếc, giao 21/12.",
    oldPrice: 12100,
    newPrice: 12100,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410564648",
    image: "images/4547410564648.jpg",
    buybackPrice: 10800,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 11000,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 12100, url: "", affiliateUrl: "https://yahoo.jp/sgzPaT" },
      { name: "楽天市場", price: 12100, url: "", affiliateUrl: "https://a.r10.to/hPqRgJ" }
    ]
  },
  {
    id: "deal-4955295147236-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Ống nhòm Vixen Atrek II HR8x32WP 8x",
    note: "Yahoo! ¥24,800 − 4,981pt (22%) − coupon ¥300 (chưa nhận) = giá hiệu quả ¥19,519 → chênh lệch ¥19,000 − ¥19,519 = −¥519; còn 48 chiếc, giao từ 21/12.",
    oldPrice: 24777,
    newPrice: 24777,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4955295147236",
    image: "images/4955295147236.jpg",
    buybackPrice: 19000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 19519,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 24800, url: "", affiliateUrl: "https://yahoo.jp/SvBbxbu" },
      { name: "楽天市場", price: 24777, url: "", affiliateUrl: "https://a.r10.to/hPn9Zh" }
    ]
  },
  {
    id: "deal-4902370542943-20261219",
    store: "2 sàn",
    category: "games",
    title: "Máy chơi game Nintendo Switch Lite xanh ngọc",
    note: "Yahoo! ¥33,450 − 2,766pt (9%) − coupon ¥1,500 = giá hiệu quả ¥29,184 → chênh lệch ¥29,200 − ¥29,184 = +¥16; còn 4 chiếc, gửi 22–23/12.",
    oldPrice: 33092,
    newPrice: 33092,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4902370542943",
    image: "images/4902370542943.jpg",
    buybackPrice: 29200,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 29184,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 33450, url: "", affiliateUrl: "https://yahoo.jp/p_TnUg" },
      { name: "楽天市場", price: 33092, url: "", affiliateUrl: "https://a.r10.to/hPN1jS" }
    ]
  },
  {
    id: "deal-8720689039901-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy cạo râu Philips X9001/20 xanh xám",
    note: "Yahoo! ¥30,813 − 6,189pt (22%) − coupon ¥1,500 = giá hiệu quả ¥23,124 → chênh lệch ¥23,500 − ¥23,124 = +¥376; còn đặt được, gửi 24–26/12.",
    oldPrice: 30813,
    newPrice: 30813,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "8720689039901",
    image: "images/8720689039901.jpg",
    buybackPrice: 23500,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 23124,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 30813, url: "", affiliateUrl: "https://yahoo.jp/vMpGFm" },
      { name: "楽天市場", price: 31000, url: "", affiliateUrl: "https://a.r10.to/hY9YjE" }
    ]
  },
  {
    id: "deal-4988028542381-20261219",
    store: "2 sàn",
    category: "electronics",
    title: "Màn hình ô tô Pioneer 楽ナビ AVIC-RZ723",
    note: "Yahoo! ¥122,800 − 23,856pt (21.2%) − coupon ¥1,500 = giá hiệu quả ¥97,444 → chênh lệch ¥92,000 − ¥97,444 = −¥5,444; còn 100 chiếc, gửi 21/12.",
    oldPrice: 119500,
    newPrice: 119500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4988028542381",
    image: "images/4988028542381.jpg",
    buybackPrice: 92000,
    buybackShop: "家電市場",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 97444,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 122800, url: "", affiliateUrl: "https://yahoo.jp/TSek9K" },
      { name: "楽天市場", price: 119500, url: "", affiliateUrl: "https://a.r10.to/TZ2wq6" }
    ]
  },
  {
    id: "deal-4902370553291-20261219",
    store: "2 sàn",
    category: "games",
    title: "Game Zelda Breath of the Wild bản Switch 2",
    note: "Yahoo! ¥7,810 − 930pt (13%) = giá hiệu quả ¥6,880 (coupon −¥1,500 đã nhận nhưng cần đơn từ ¥30,000 nên riêng game này không áp dụng) → chênh lệch ¥6,850 − ¥6,880 = −¥30; còn 440 chiếc, gửi 21/12.",
    oldPrice: 7480,
    newPrice: 7480,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4902370553291",
    image: "images/4902370553291.jpg",
    buybackPrice: 6850,
    buybackShop: "エノキング",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 6880,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 7810, url: "", affiliateUrl: "https://yahoo.jp/5xHcP7" },
      { name: "楽天市場", price: 7480, url: "", affiliateUrl: "https://a.r10.to/h55hJA" }
    ]
  },
  {
    id: "deal-4562337508452-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy tạo ẩm cado STEM 300H xám lạnh",
    note: "Yahoo! ¥27,500 − 5,524pt (22%) − coupon ¥1,600 (chưa nhận) = giá hiệu quả ¥20,376 → chênh lệch ¥21,000 − ¥20,376 = +¥624; còn 21 chiếc, giao từ 21/12.",
    oldPrice: 27500,
    newPrice: 27500,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4562337508452",
    image: "images/4562337508452.jpg",
    buybackPrice: 21000,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 20376,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 27500, url: "", affiliateUrl: "https://yahoo.jp/QpPZDx" },
      { name: "楽天市場", price: 27500, url: "", affiliateUrl: "https://a.r10.to/h5oYLe" }
    ]
  },
  {
    id: "deal-4550556135856-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí tạo ẩm SHARP KC-T50-W trắng",
    note: "Yahoo! ¥21,100 − 1,743pt (9%) − coupon ¥500 (chưa nhận) = giá hiệu quả ¥18,857 → chênh lệch ¥18,700 − ¥18,857 = −¥157; còn 72 chiếc, giao từ 21/12.",
    oldPrice: 21100,
    newPrice: 21100,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550556135856",
    image: "images/4550556135856.jpg",
    buybackPrice: 18700,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 18857,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 21100, url: "", affiliateUrl: "https://yahoo.jp/u3-jwQ" },
      { name: "楽天市場", price: 21880, url: "", affiliateUrl: "https://a.r10.to/h5uV6e" }
    ]
  },
  {
    id: "deal-4550719416655-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí tạo ẩm Panasonic F-VX70D-W trắng",
    note: "Yahoo! ¥68,062 − 11,817pt (19%) − coupon ¥1,500 = giá hiệu quả ¥54,745 → chênh lệch ¥50,900 − ¥54,745 = −¥3,845; còn 30 chiếc, giao từ 21/12.",
    oldPrice: 64900,
    newPrice: 64900,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550719416655",
    image: "images/4550719416655.jpg",
    buybackPrice: 50900,
    buybackShop: "携帯空間",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 54745,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 68062, url: "", affiliateUrl: "https://yahoo.jp/TTFWaA" },
      { name: "楽天市場", price: 64900, url: "", affiliateUrl: "https://a.r10.to/hYFcL7" }
    ]
  },
  {
    id: "deal-4902370554359-20261219",
    store: "2 sàn",
    category: "games",
    title: "Game Splatoon Raiders Switch 2",
    note: "Yahoo! ¥6,620 − 1,629pt (27%) − coupon ¥400 = giá hiệu quả ¥4,591 → chênh lệch ¥5,000 − ¥4,591 = +¥409; còn 67 chiếc, gửi 21/12.",
    oldPrice: 5749,
    newPrice: 5749,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4902370554359",
    image: "images/4902370554359.jpg",
    buybackPrice: 5000,
    buybackShop: "エノキング",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 4591,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 6620, url: "", affiliateUrl: "https://yahoo.jp/6Td9PR" },
      { name: "楽天市場", price: 5749, url: "", affiliateUrl: "https://a.r10.to/hFzfZN" }
    ]
  },
  {
    id: "deal-5025155145609-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lau sàn Dyson PencilWash W1",
    note: "Yahoo! ¥46,200 − 9,282pt (22%) − coupon ¥2,010 (chưa nhận) = giá hiệu quả ¥34,908 → chênh lệch ¥35,000 − ¥34,908 = +¥92; sắp hết, gửi 21/12.",
    oldPrice: 46200,
    newPrice: 46200,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "5025155145609",
    image: "images/5025155145609.jpg",
    buybackPrice: 35000,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 34908,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 46200, url: "", affiliateUrl: "https://yahoo.jp/zaKa9N" },
      { name: "楽天市場", price: 46200, url: "", affiliateUrl: "https://a.r10.to/hPVCqa" }
    ]
  },
  {
    id: "deal-4550556111331-20261219",
    store: "2 sàn",
    category: "appliances",
    title: "Máy lọc không khí tạo ẩm SHARP KI-SX75-W trắng",
    note: "Yahoo! ¥49,820 − 4,120pt (9%) − coupon ¥2,600 (chưa nhận) = giá hiệu quả ¥43,100 → chênh lệch ¥43,600 − ¥43,100 = +¥500; còn 72 chiếc, giao từ 21/12.",
    oldPrice: 45800,
    newPrice: 45800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "ricecooker",
    jan: "4550556111331",
    image: "images/4550556111331.jpg",
    buybackPrice: 43600,
    buybackShop: "買取wiki",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 43100,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 49820, url: "", affiliateUrl: "https://yahoo.jp/zKo4e9" },
      { name: "楽天市場", price: 45800, url: "", affiliateUrl: "https://a.r10.to/hg8mGA" }
    ]
  },
  {
    id: "deal-4547410471045-20261219",
    store: "2 sàn",
    category: "camera",
    title: "Ống kính Fujifilm XF56mmF1.2 R WR ngàm X",
    note: "Yahoo! ¥142,868 − 26,416pt (20%) − coupon ¥1,500 = giá hiệu quả ¥114,952 → chênh lệch ¥109,700 − ¥114,952 = −¥5,252; đặt chờ, giao 1–2 tháng.",
    oldPrice: 129800,
    newPrice: 129800,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "charger",
    jan: "4547410471045",
    image: "images/4547410471045.jpg",
    buybackPrice: 109700,
    buybackShop: "買取一丁目",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 114952,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 142868, url: "", affiliateUrl: "https://yahoo.jp/5pefQA" },
      { name: "楽天市場", price: 129800, url: "", affiliateUrl: "https://a.r10.to/hgJVIE" }
    ]
  },
  {
    id: "deal-4549980877685-20261219",
    store: "2 sàn",
    category: "beauty",
    title: "Máy massage chân Panasonic EW-RA152-H xám",
    note: "Yahoo! ¥31,413 − 5,454pt (19%) − coupon ¥1,500 = giá hiệu quả ¥24,459 → chênh lệch ¥23,700 − ¥24,459 = −¥759; còn 6 chiếc, giao từ 21/12.",
    oldPrice: 29972,
    newPrice: 29972,
    discountPercent: 0,
    deadline: "",
    url: "",
    affiliateUrl: "",
    isSample: false,
    illustration: "skincare",
    jan: "4549980877685",
    image: "images/4549980877685.jpg",
    buybackPrice: 23700,
    buybackShop: "森森買取",
    buybackDate: "19/12/2026",
    points: 0,
    effectivePrice: 24459,
    priceDate: "19/12/2026",
    updatedAt: "2026-12-19T21:10:00+09:00",
    source: "Yahoo!ショッピング + Kaitori X (19/12/2026)",
    stores: [
      { name: "Yahoo!ショッピング", price: 31413, url: "", affiliateUrl: "https://yahoo.jp/WJL2v8" },
      { name: "楽天市場", price: 29972, url: "", affiliateUrl: "https://a.r10.to/h5XEVg" }
    ]
  }
];

/* ==========================================================================
   TRƯỜNG MỞ RỘNG CHO DEAL THẬT
   Mỗi deal bổ sung các trường sau vào object trong DEALS_DATA:
   - jan: mã JAN 13 số (chuỗi), hiển thị trên thẻ khi có
   - image: đường dẫn ảnh sản phẩm gốc lưu tại images/ (hiển thị nguyên trạng object-fit: contain);
     trống thì thẻ dùng hình minh họa SVG như trước
   - imageHtml: mã HTML ảnh nhúng nguyên văn (vd. Rakuten Affiliate pict);
     khi có giá trị sẽ render thay cho thẻ img
   - buybackPrice: giá thu mua cao nhất từ Kaitori X (¥, số);
     có giá trị thì thẻ tự tính chênh lệch = buybackPrice - (newPrice - points)
   - buybackShop: tên shop thu mua cao nhất theo Kaitori X
   - buybackDate: ngày tra giá thu mua trên Kaitori X (dd/mm/yyyy)
   - points: điểm hoàn theo nguồn mottoku (số, đơn vị pt/¥)
   - priceDate: ngày ghi nhận giá bán theo nguồn (chuỗi dd/mm/yyyy)
   - updatedAt: ngày cập nhật / sao chép giá (ISO 8601 +09:00)
   - source: nguồn giá (ví dụ "mottoku + Kaitori X", "mottoku")
   - url: link sản phẩm gốc (dùng với rel="noopener" khi chưa có affiliateUrl)
   - affiliateUrl: link tiếp thị liên kết (mặc định ""); khi khác rỗng,
     nút mua dùng affiliateUrl với rel="sponsored noopener" và thẻ hiện nhãn "PR"
   - stores: mảng tối đa 3 sàn bán [{ name, price, url, affiliateUrl }];
     khi khác rỗng, thẻ hiển thị panel kiểu Kaitori X với nút mua riêng từng sàn
     (nhãn PR chỉ hiện cạnh nút có affiliateUrl; Amazon dùng link thường không PR)
   - effectivePrice: giá thực chất sau điểm/coupon (¥, số; tùy chọn)
   ========================================================================== */
DEALS_DATA.forEach((deal) => {
  deal.jan = deal.jan || "";
  deal.image = deal.image || "";
  deal.imageHtml = deal.imageHtml || "";
  deal.buybackPrice = typeof deal.buybackPrice === "number" ? deal.buybackPrice : null;
  deal.buybackShop = deal.buybackShop || "";
  deal.buybackDate = deal.buybackDate || "";
  deal.points = typeof deal.points === "number" ? deal.points : 0;
  deal.priceDate = deal.priceDate || "";
  deal.updatedAt = deal.updatedAt || "";
  deal.source = deal.source || "";
  deal.affiliateUrl = typeof deal.affiliateUrl === "string" ? deal.affiliateUrl.trim() : "";
  deal.stores = Array.isArray(deal.stores)
    ? deal.stores
        .filter((s) => s && (s.affiliateUrl || s.url))
        .slice(0, 3)
        .map((s) => ({
          name: s.name || "",
          shop: typeof s.shop === "string" ? s.shop.trim() : "",
          price: typeof s.price === "number" ? s.price : null,
          url: typeof s.url === "string" ? s.url.trim() : "",
          affiliateUrl: typeof s.affiliateUrl === "string" ? s.affiliateUrl.trim() : ""
        }))
    : [];
  deal.effectivePrice = typeof deal.effectivePrice === "number" ? deal.effectivePrice : null;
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

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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

function getStorePlatformKey(storeName) {
  const s = String(storeName || "").toLowerCase();
  if (s.includes("amazon")) return "Amazon";
  if (s.includes("rakuten") || s.includes("楽天")) return "Rakuten";
  if (s.includes("yahoo")) return "Yahoo!";
  return storeName || "";
}

function getStorePillClass(store) {
  const key = getStorePlatformKey(store);
  if (key === "Amazon") return "pill-store-amazon";
  if (key === "Rakuten") return "pill-store-rakuten";
  if (key === "Yahoo!") return "pill-store-yahoo";
  return "pill-store-other";
}

function getStoreRowClass(storeName) {
  const key = getStorePlatformKey(storeName);
  if (key === "Amazon") return "store-row-amazon";
  if (key === "Rakuten") return "store-row-rakuten";
  if (key === "Yahoo!") return "store-row-yahoo";
  return "store-row-other";
}

function getPriceTableRowClass(storeName) {
  const key = getStorePlatformKey(storeName);
  if (key === "Amazon") return "ptw-row-amazon";
  if (key === "Rakuten") return "ptw-row-rakuten";
  if (key === "Yahoo!") return "ptw-row-yahoo";
  return "ptw-row-other";
}

function getPlatformDisplayName(storeName) {
  const key = getStorePlatformKey(storeName);
  if (key === "Yahoo!") return "Yahoo!ショッピング";
  if (key === "Rakuten") return "楽天市場";
  if (key === "Amazon") return "Amazon.co.jp";
  return storeName || "Cửa hàng";
}

function getDefaultShopLabel(storeName) {
  const key = getStorePlatformKey(storeName);
  if (key === "Amazon") return "Amazon.co.jp";
  if (key === "Yahoo!") return "Shop trên Yahoo!";
  if (key === "Rakuten") return "Shop trên Rakuten";
  return storeName || "Cửa hàng chính thức";
}

function findDealByIdOrJan(dealOrId) {
  if (dealOrId && typeof dealOrId === "object") return dealOrId;
  const key = String(dealOrId || "").trim();
  if (!key) return null;
  return DEALS_DATA.find((d) => d.id === key || (d.jan && d.jan === key)) || null;
}

function buildSellerRowsForTable(deal) {
  const rawStores =
    Array.isArray(deal.stores) && deal.stores.length > 0
      ? deal.stores.filter((s) => s && (s.affiliateUrl || s.url)).slice(0, 3)
      : [
          {
            name: getPlatformDisplayName(deal.store),
            shop: "",
            price: typeof deal.newPrice === "number" ? deal.newPrice : null,
            url: deal.url || "",
            affiliateUrl: deal.affiliateUrl || ""
          }
        ];

  const rows = rawStores.map((s) => {
    const key = getStorePlatformKey(s.name);
    const aff = typeof s.affiliateUrl === "string" ? s.affiliateUrl.trim() : "";
    const isAmazon = key === "Amazon";
    const hasAff = Boolean(aff) && !isAmazon;
    const rawUrl = typeof s.url === "string" ? s.url.trim() : "";
    const href = hasAff ? aff : rawUrl || aff || "#";
    const isPlaceholder = href === "#";
    return {
      platform: s.name || getPlatformDisplayName(deal.store),
      shop: (s.shop && s.shop.trim()) || getDefaultShopLabel(s.name),
      price: typeof s.price === "number" ? s.price : null,
      href,
      hasAffiliate: hasAff,
      rel: hasAff ? "sponsored noopener" : "noopener",
      isPlaceholder,
      rowClass: getPriceTableRowClass(s.name)
    };
  });

  rows.sort((a, b) => {
    const pa = typeof a.price === "number" ? a.price : Number.POSITIVE_INFINITY;
    const pb = typeof b.price === "number" ? b.price : Number.POSITIVE_INFINITY;
    return pa - pb;
  });

  const numericPrices = rows.map((r) => r.price).filter((p) => typeof p === "number");
  const minPrice = numericPrices.length > 0 ? Math.min(...numericPrices) : null;

  return {
    rows: rows.map((r) => ({
      ...r,
      isCheapest: minPrice !== null && typeof r.price === "number" && r.price === minPrice
    })),
    lowestPrice: minPrice
  };
}

function getDealEffectiveSummary(deal, lowestPrice) {
  const basePrice = typeof lowestPrice === "number" ? lowestPrice : deal.newPrice;
  const effectiveCost =
    typeof deal.effectivePrice === "number"
      ? deal.effectivePrice
      : typeof basePrice === "number"
        ? basePrice - (deal.points || 0)
        : null;
  const spread =
    deal.buybackPrice !== null && effectiveCost !== null
      ? deal.buybackPrice - effectiveCost
      : null;

  let formulaText = "";
  if (deal.note && deal.note.trim()) {
    formulaText = deal.note.trim();
  } else if (typeof basePrice === "number" && effectiveCost !== null) {
    formulaText =
      deal.points > 0
        ? `Giá thấp nhất ${formatYen(basePrice)} − ${deal.points.toLocaleString("en-US")}pt = giá hiệu quả ${formatYen(effectiveCost)}`
        : `Giá thấp nhất ${formatYen(basePrice)} = giá hiệu quả ${formatYen(effectiveCost)}`;
  }

  return { effectiveCost, spread, formulaText };
}

function renderDealPriceTable(dealOrId, options = {}) {
  const deal = findDealByIdOrJan(dealOrId);
  if (!deal) return "";

  const { rows, lowestPrice } = buildSellerRowsForTable(deal);
  const { effectiveCost, spread, formulaText } = getDealEffectiveSummary(deal, lowestPrice);
  const dateText = deal.priceDate || deal.buybackDate || (deal.updatedAt ? formatShortDate(deal.updatedAt) : "");
  const buybackDateText = deal.buybackDate || deal.priceDate || "";
  const titleTag = options.inModal ? "h2" : "h3";
  const titleIdAttr = options.inModal ? ` id="deal-modal-title"` : "";

  const buybackHtml =
    deal.buybackPrice !== null
      ? `
        <div class="ptw-buyback">
          <span class="ptw-buyback-label">
            Thu mua cao nhất:
            <strong class="ptw-buyback-price">${formatYen(deal.buybackPrice)}</strong>
            ${deal.buybackShop ? `tại <strong>${escapeHtml(deal.buybackShop)}</strong>` : ""}
            (<a href="https://kaitorix.app" target="_blank" rel="noopener">Kaitori X</a>${buybackDateText ? `, ${escapeHtml(buybackDateText)}` : ""})
          </span>
        </div>
      `
      : `
        <div class="ptw-buyback ptw-buyback-empty">
          <span>Chưa có dữ liệu giá thu mua đối chiếu (<a href="https://kaitorix.app" target="_blank" rel="noopener">Kaitori X</a>).</span>
        </div>
      `;

  const tbodyHtml = rows
    .map((row) => {
      const priceText =
        typeof row.price === "number"
          ? row.price === 0
            ? "0 yên"
            : formatYen(row.price)
          : "—";
      const btnHtml = row.isPlaceholder
        ? `<a href="#" class="deal-store-btn ptw-buy-btn ptw-buy-btn-plain" data-placeholder="deal">Xem →</a>`
        : `<a href="${escapeHtml(row.href)}" class="deal-store-btn ptw-buy-btn${row.hasAffiliate ? "" : " ptw-buy-btn-plain"}" target="_blank" rel="${row.rel}">Mua →</a>`;

      return `
        <tr class="${row.rowClass}${row.isCheapest ? " is-cheapest" : ""}">
          <td class="ptw-cell-platform">
            <span class="ptw-platform">
              <span class="ptw-platform-dot" aria-hidden="true"></span>
              <span>${escapeHtml(row.platform)}</span>
            </span>
          </td>
          <td class="ptw-cell-shop">
            <span class="ptw-shop">${escapeHtml(row.shop)}</span>
          </td>
          <td class="ptw-cell-price">
            <span class="ptw-price-wrap">
              ${row.isCheapest && rows.length > 1 ? `<span class="ptw-cheapest-badge">Rẻ nhất</span>` : ""}
              <strong class="ptw-price">${priceText}</strong>
            </span>
          </td>
          <td class="ptw-cell-action">
            <span class="ptw-action-wrap">
              ${row.hasAffiliate ? `<span class="pill pill-pr" aria-label="Liên kết tiếp thị PR">PR</span>` : ""}
              ${btnHtml}
            </span>
          </td>
        </tr>
      `;
    })
    .join("");

  const effectiveMetricHtml =
    effectiveCost !== null
      ? `
        <div class="ptw-metric">
          <span class="ptw-metric-label">Giá hiệu quả</span>
          <strong class="ptw-metric-value">${effectiveCost === 0 ? "0 yên" : formatYen(effectiveCost)}</strong>
          <span class="ptw-metric-sub">Giá − điểm − coupon</span>
        </div>
      `
      : "";

  const spreadMetricHtml =
    spread !== null
      ? `
        <div class="ptw-metric">
          <span class="ptw-metric-label">Chênh lệch (Thu mua − Hiệu quả)</span>
          <strong class="ptw-metric-value ${spread >= 0 ? "profit-pos" : "profit-neg"}">${spread >= 0 ? "+" : "−"}${formatYen(Math.abs(spread))}</strong>
          <span class="ptw-metric-sub">${formatYen(deal.buybackPrice)} − ${formatYen(effectiveCost)}</span>
        </div>
      `
      : "";

  return `
    <section class="price-table-widget" data-price-table-deal-id="${escapeHtml(deal.id)}" aria-label="Bảng so sánh giá ${escapeHtml(deal.title)}">
      <div class="ptw-head">
        <${titleTag} class="ptw-title"${titleIdAttr}>${escapeHtml(deal.title)}</${titleTag}>
        <div class="ptw-head-meta">
          ${deal.jan ? `<span class="deal-jan">JAN ${escapeHtml(deal.jan)}</span>` : ""}
          <span class="pill pill-cat">${escapeHtml(getCategoryName(deal.category))}</span>
          <span>${rows.length} sàn đang đối chiếu</span>
        </div>
      </div>

      ${buybackHtml}

      <div class="ptw-table-wrap">
        <table class="ptw-table">
          <thead>
            <tr>
              <th>Sàn</th>
              <th>Shop</th>
              <th class="ptw-col-price">Giá</th>
              <th class="ptw-col-action">Nút mua</th>
            </tr>
          </thead>
          <tbody>
            ${tbodyHtml}
          </tbody>
        </table>
      </div>

      <div class="ptw-summary">
        ${effectiveMetricHtml || spreadMetricHtml ? `<div class="ptw-summary-grid">${effectiveMetricHtml}${spreadMetricHtml}</div>` : ""}
        ${formulaText ? `<p class="ptw-formula"><strong>Phép tính &amp; ghi chú:</strong> ${escapeHtml(formulaText)}</p>` : ""}
      </div>

      <div class="ptw-foot">
        <span class="ptw-foot-trust">Nguồn giá rõ ràng${dateText ? ` · Cập nhật ${escapeHtml(dateText)}` : ""}</span>
        ${deal.source ? `<span>Nguồn: ${escapeHtml(deal.source)}</span>` : ""}
      </div>
    </section>
  `;
}

function hydratePriceTables(root = document) {
  if (!root || typeof root.querySelectorAll !== "function") return;
  root.querySelectorAll("[data-deal-price-table]").forEach((el) => {
    const key = el.dataset.dealPriceTable;
    const html = renderDealPriceTable(key, { inModal: false });
    if (html) {
      el.innerHTML = html;
    }
  });
}

const dealModalState = {
  activeDealId: null,
  lastFocusedEl: null
};

function openDealModal(dealOrId, updateHash = true) {
  const deal = findDealByIdOrJan(dealOrId);
  const modal = document.getElementById("deal-modal");
  const metaEl = document.getElementById("deal-modal-meta");
  const bodyEl = document.getElementById("deal-modal-body");
  if (!deal || !modal || !metaEl || !bodyEl) return;

  if (!dealModalState.activeDealId) {
    dealModalState.lastFocusedEl = document.activeElement;
  }
  dealModalState.activeDealId = deal.id;

  const { rows } = buildSellerRowsForTable(deal);
  const dateText = deal.priceDate || (deal.updatedAt ? formatShortDate(deal.updatedAt) : "");

  metaEl.innerHTML = `
    <span class="pill pill-cat">${escapeHtml(getCategoryName(deal.category))}</span>
    <span class="pill ${getStorePillClass(deal.store)}">${rows.length} sàn</span>
    ${dateText ? `<span class="guide-meta-dot" aria-hidden="true">·</span><span>Cập nhật ${escapeHtml(dateText)}</span>` : ""}
  `;

  const primaryRow = rows.find((r) => getStorePlatformKey(r.platform) === "Yahoo!") || rows[0];
  let mediaHtml = "";
  if (deal.imageHtml) {
    mediaHtml = `<div class="deal-modal-media">${deal.imageHtml}</div>`;
  } else if (deal.image) {
    const imgTag = `<img src="${escapeHtml(deal.image)}" alt="${escapeHtml(deal.title)}" loading="lazy">`;
    mediaHtml =
      primaryRow && !primaryRow.isPlaceholder
        ? `<div class="deal-modal-media"><a href="${escapeHtml(primaryRow.href)}" target="_blank" rel="${primaryRow.rel}">${imgTag}</a></div>`
        : `<div class="deal-modal-media">${imgTag}</div>`;
  }

  bodyEl.innerHTML = `
    ${mediaHtml}
    ${renderDealPriceTable(deal, { inModal: true })}
  `;
  bodyEl.scrollTop = 0;

  modal.hidden = false;
  document.body.classList.add("modal-open");

  if (updateHash) {
    try {
      window.history.replaceState(null, "", `#deal=${encodeURIComponent(deal.id)}`);
    } catch (_) {
      // Bỏ qua nếu môi trường chặn replaceState
    }
  }

  const closeBtn = document.getElementById("deal-modal-close");
  if (closeBtn && typeof closeBtn.focus === "function") closeBtn.focus();
}

function closeDealModal(clearHash = true) {
  const modal = document.getElementById("deal-modal");
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  const guideModal = document.getElementById("guide-modal");
  if (!guideModal || guideModal.hidden) {
    document.body.classList.remove("modal-open");
  }
  dealModalState.activeDealId = null;

  if (clearHash && window.location.hash.startsWith("#deal=")) {
    try {
      window.history.replaceState(null, "", "#deals");
    } catch (_) {
      // Bỏ qua
    }
  }

  if (dealModalState.lastFocusedEl && typeof dealModalState.lastFocusedEl.focus === "function") {
    dealModalState.lastFocusedEl.focus();
  }
  dealModalState.lastFocusedEl = null;
}

window.SanDealPriceTable = {
  render: renderDealPriceTable,
  mount(container, dealOrId, options = {}) {
    if (!container) return false;
    const html = renderDealPriceTable(dealOrId, options);
    if (!html) return false;
    container.innerHTML = html;
    return true;
  },
  hydrate: hydratePriceTables,
  openModal: openDealModal,
  closeModal: closeDealModal
};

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
    phone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 5.5h3"/><circle cx="12" cy="18" r="0.9" fill="currentColor"/></svg>`,
    audio: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    electronics: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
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
  const hasValidDeadline = Boolean(slide.deadline && !Number.isNaN(new Date(slide.deadline).getTime()));
  const metaBadgeText = hasValidDeadline
    ? `${getDeadlineCountdown(slide.deadline)} · Hạn ${formatShortDate(slide.deadline)}`
    : (slide.dateLabel || "");
  const slideDesc = slide.description || slide.note || "";
  const slideEditorialNote = slide.editorialNote || "";
  const slideTag = slide.highlightTag || getCategoryName(slide.category);
  const slideNumber = slide.highlightNumber || slide.priceLabel || "";
  const slideUnit = slide.highlightUnit || "";
  const slideCaption = slide.highlightCaption || slide.badge || "";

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
          ${slideDesc ? `<p class="featured-desc" style="margin-top: 10px;">${slideDesc}</p>` : ""}
        </div>

        <div>
          ${metaBadgeText ? `<div class="featured-meta">
            <span class="pill pill-deadline">
              ${CLOCK_SVG}
              <span>${metaBadgeText}</span>
            </span>
          </div>` : ""}

          <div class="featured-actions">
            <a href="${slide.url}" class="btn btn-primary" data-featured-category="${slide.category}" data-placeholder="featured-deal">Xem deal</a>
            ${slideEditorialNote ? `<span class="featured-editorial-note">${slideEditorialNote}</span>` : ""}
          </div>
        </div>
      </div>

      <div class="featured-right" aria-label="Mức ưu đãi nổi bật ${slideNumber} ${slideUnit}">
        <div class="cream-top">
          <span>${slideTag}</span>
          <span>#${String(state.slideIndex + 1).padStart(2, "0")}</span>
        </div>
        <div class="cream-figure">
          <span class="cream-number">${slideNumber}</span>
          ${slideUnit ? `<span class="cream-unit">${slideUnit}</span>` : ""}
        </div>
        ${slideCaption ? `<p class="cream-caption">${slideCaption}</p>` : ""}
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
    if (state.store !== "all") {
      const storeMatch =
        deal.store === state.store ||
        getStorePlatformKey(deal.store) === state.store ||
        (Array.isArray(deal.stores) &&
          deal.stores.some((s) => getStorePlatformKey(s.name) === state.store));
      if (!storeMatch) return false;
    }
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (normQuery) {
      const storeNames = Array.isArray(deal.stores) ? deal.stores.map((s) => s.name).join(" ") : "";
      const haystack = normalizeVietnamese(
        `${deal.title} ${deal.note} ${deal.store} ${storeNames} ${deal.jan} ${deal.source} ${deal.buybackShop} ${getCategoryName(deal.category)}`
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
      const stores = Array.isArray(deal.stores)
        ? deal.stores.filter((s) => s && (s.affiliateUrl || s.url)).slice(0, 3)
        : [];
      const hasMultiStores = stores.length > 0;

      const updatedLabel = deal.updatedAt ? `Cập nhật ${formatShortDate(deal.updatedAt)}` : "";
      const priceDateShort = deal.priceDate ? deal.priceDate.slice(0, 5) : "";
      const dateLabel = priceDateShort && (!deal.updatedAt || priceDateShort !== formatShortDate(deal.updatedAt))
        ? `Ghi nhận ${priceDateShort} · ${updatedLabel}`
        : (priceDateShort ? `Ghi nhận ${priceDateShort}` : updatedLabel);
      const affiliateHref = typeof deal.affiliateUrl === "string" ? deal.affiliateUrl.trim() : "";
      const hasAffiliate = Boolean(affiliateHref);

      // Link khi bấm vào ảnh sản phẩm (ưu tiên sàn Yahoo khi dùng stores)
      let imgHref = "";
      let imgIsAff = false;
      if (hasMultiStores) {
        const yahooStore = stores.find((s) => getStorePlatformKey(s.name) === "Yahoo!");
        const primaryStore = yahooStore || stores[0];
        const pAff = typeof primaryStore.affiliateUrl === "string" ? primaryStore.affiliateUrl.trim() : "";
        if (pAff) {
          imgHref = pAff;
          imgIsAff = true;
        } else if (primaryStore.url && primaryStore.url !== "#") {
          imgHref = primaryStore.url;
        }
      } else if (hasAffiliate) {
        imgHref = affiliateHref;
        imgIsAff = true;
      } else if (deal.url && deal.url !== "#") {
        imgHref = deal.url;
      }
      const imgRel = imgIsAff ? "sponsored noopener" : "noopener";
      const thumbInner = deal.imageHtml
        ? deal.imageHtml
        : deal.image
          ? (imgHref
              ? `<a href="${imgHref}" class="deal-thumb-link" target="_blank" rel="${imgRel}"><img class="deal-img" src="${deal.image}" alt="${deal.title}" loading="lazy"></a>`
              : `<img class="deal-img" src="${deal.image}" alt="${deal.title}" loading="lazy">`)
          : getProductIllustrationSvg(deal.illustration);

      if (hasMultiStores) {
        const pricedStores = stores.filter((s) => typeof s.price === "number");
        const lowestStorePrice = pricedStores.length > 0
          ? Math.min(...pricedStores.map((s) => s.price))
          : deal.newPrice;
        const effectiveCost = typeof deal.effectivePrice === "number"
          ? deal.effectivePrice
          : lowestStorePrice - deal.points;
        const panelSpread = deal.buybackPrice !== null ? deal.buybackPrice - effectiveCost : null;
        const panelDateText = deal.priceDate || (deal.updatedAt ? formatShortDate(deal.updatedAt) : "");
        const storeRowsHtml = stores
          .map((s) => {
            const sAff = typeof s.affiliateUrl === "string" ? s.affiliateUrl.trim() : "";
            const sHasAff = Boolean(sAff);
            const sHref = sHasAff ? sAff : (s.url || "#");
            const sRel = sHasAff ? "sponsored noopener" : "noopener";
            return `
              <div class="deal-store-row ${getStoreRowClass(s.name)}">
                <span class="deal-store-name">${s.name}</span>
                <span class="deal-store-price">${typeof s.price === "number" ? formatYen(s.price) : "—"}</span>
                <span class="deal-store-action">
                  ${sHasAff ? `<span class="pill pill-pr" aria-label="Liên kết tiếp thị PR">PR</span>` : ""}
                  <a href="${sHref}" class="deal-store-btn" target="_blank" rel="${sRel}">Mua →</a>
                </span>
              </div>
            `;
          })
          .join("");

        return `
          <article class="deal-card deal-card-panel deal-card-clickable" data-deal-id="${deal.id}">
            <div class="deal-card-top">
              <div class="deal-badges">
                ${deal.store ? `<span class="pill ${getStorePillClass(deal.store)}">${deal.store}</span>` : ""}
                <span class="pill pill-cat">${catName}</span>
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

            <div class="deal-thumb${deal.imageHtml || deal.image ? " deal-thumb-photo" : ""}">
              ${thumbInner}
            </div>

            <h3 class="deal-title">${deal.title}</h3>
            ${deal.note ? `<p class="deal-note">${deal.note}</p>` : ""}

            <div class="deal-panel">
              <div class="deal-panel-head">
                ${deal.jan ? `<span class="deal-jan">JAN ${deal.jan}</span>` : ""}
                ${deal.buybackPrice !== null ? `<span class="deal-buyback-info">Thu mua cao nhất: <strong>${formatYen(deal.buybackPrice)}</strong>${deal.buybackShop ? ` tại ${deal.buybackShop}` : ""} (<a href="https://kaitorix.app" target="_blank" rel="noopener">Kaitori X</a>${deal.buybackDate ? `, ${deal.buybackDate}` : ""})</span>` : ""}
              </div>

              <div class="deal-stores-list">
                ${storeRowsHtml}
              </div>

              ${typeof deal.effectivePrice === "number" ? `<div class="deal-panel-effective">Giá thực chất: <strong>${formatYen(deal.effectivePrice)}</strong></div>` : ""}

              ${panelSpread !== null ? `<div class="deal-panel-spread"><span>Chênh lệch: <strong class="${panelSpread >= 0 ? "profit-pos" : "profit-neg"}">${panelSpread >= 0 ? "+" : "−"}${formatYen(Math.abs(panelSpread))}</strong></span> <span class="deal-panel-disclaimer">(phép tính trên giá tại thời điểm lấy thông tin, chưa gồm phí vận chuyển)</span></div>` : ""}

              <div class="deal-panel-meta">
                ${deal.source ? `<span class="deal-source">Nguồn: ${deal.source}</span>` : ""}
                ${panelDateText ? `<span class="deal-date">Cập nhật ${panelDateText}</span>` : ""}
              </div>

              <div class="deal-detail-row">
                <button type="button" class="deal-detail-trigger" data-deal-open="${deal.id}">Bảng giá chi tiết →</button>
              </div>
            </div>
          </article>
        `;
      }

      const spread = deal.buybackPrice !== null ? deal.buybackPrice - (deal.newPrice - deal.points) : null;
      const buyLinkHtml = hasAffiliate
        ? `<a href="${affiliateHref}" class="deal-link" target="_blank" rel="sponsored noopener">Xem deal →</a>`
        : deal.url && deal.url !== "#"
          ? `<a href="${deal.url}" class="deal-link" target="_blank" rel="noopener">Xem deal →</a>`
          : `<a href="#" class="deal-link" data-placeholder="deal">Xem deal →</a>`;
      const buybackHtml = spread !== null
        ? `<div class="deal-buyback"><span class="deal-buyback-info">Thu mua cao nhất: ${formatYen(deal.buybackPrice)}${deal.buybackShop ? ` tại ${deal.buybackShop}` : ""} (<a href="https://kaitorix.app" target="_blank" rel="noopener">Kaitori X</a>${deal.buybackDate ? `, ${deal.buybackDate}` : ""})${deal.points > 0 ? ` · Điểm nguồn ${deal.points.toLocaleString("en-US")}pt` : ""}</span><span class="${spread >= 0 ? "profit-pos" : "profit-neg"}">Chênh ${spread >= 0 ? "+" : "−"}${formatYen(Math.abs(spread))}</span></div>`
        : "";

      return `
        <article class="deal-card deal-card-clickable" data-deal-id="${deal.id}">
          <div class="deal-card-top">
            <div class="deal-badges">
              <span class="pill ${getStorePillClass(deal.store)}">${deal.store}</span>
              ${hasAffiliate ? `<span class="pill pill-pr" aria-label="Liên kết tiếp thị PR">PR</span>` : ""}
              <span class="pill pill-cat">${catName}</span>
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

          <div class="deal-thumb${deal.imageHtml || deal.image ? " deal-thumb-photo" : ""}">
            ${thumbInner}
          </div>

          <h3 class="deal-title">${deal.title}</h3>
          <p class="deal-note">${deal.note}</p>

          <div class="deal-pricing">
            ${deal.oldPrice > deal.newPrice ? `<span class="price-old">${formatYen(deal.oldPrice)}</span>` : ""}
            <span class="price-new">${deal.newPrice === 0 ? "0 yên" : formatYen(deal.newPrice)}</span>
            ${deal.discountPercent > 0 ? `<span class="price-off">-${deal.discountPercent}%</span>` : ""}
          </div>

          ${(deal.jan || deal.source || dateLabel) ? `<div class="deal-meta">${deal.jan ? `<span class="deal-jan">JAN ${deal.jan}</span>` : ""}${deal.source ? `<span class="deal-source">Nguồn: ${deal.source}</span>` : ""}${dateLabel ? `<span class="deal-date">${dateLabel}</span>` : ""}</div>` : ""}
          ${buybackHtml}

          <div class="deal-footer">
            <span class="deal-deadline">
              ${CLOCK_SVG}
              <span>${deal.deadline ? `${countdown} · ${shortDate}` : "Đang bán"}</span>
            </span>
            <span class="deal-footer-actions">
              <button type="button" class="deal-detail-trigger" data-deal-open="${deal.id}">Bảng giá →</button>
              ${buyLinkHtml}
            </span>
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

    const dealOpenTrigger = e.target.closest("[data-deal-open]");
    if (dealOpenTrigger) {
      e.preventDefault();
      openDealModal(dealOpenTrigger.dataset.dealOpen);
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
      return;
    }

    const clickableCard = e.target.closest("[data-deal-id]");
    if (clickableCard && !e.target.closest("a, button, .deal-stores-list")) {
      openDealModal(clickableCard.dataset.dealId);
    }
  });

  // Deal detail modal events
  const dealModal = document.getElementById("deal-modal");
  const dealCloseBtn = document.getElementById("deal-modal-close");
  const dealCopyBtn = document.getElementById("deal-copy-link");

  if (dealCloseBtn) {
    dealCloseBtn.addEventListener("click", () => closeDealModal());
  }

  if (dealModal) {
    dealModal.addEventListener("click", (e) => {
      if (e.target === dealModal) {
        closeDealModal();
      }
    });
  }

  if (dealCopyBtn) {
    dealCopyBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
          showToast("Đã sao chép liên kết bảng giá deal.");
          return;
        }
      } catch (_) {
        // Fallback bên dưới
      }
      showToast("Bạn có thể sao chép trực tiếp đường dẫn trên thanh địa chỉ.");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dealModalState.activeDealId) {
      closeDealModal();
    }
  });

  window.addEventListener("hashchange", () => {
    if (window.location.hash.startsWith("#deal=")) {
      const id = decodeURIComponent(window.location.hash.slice("#deal=".length));
      if (id && id !== dealModalState.activeDealId) {
        openDealModal(id, false);
      }
    } else if (dealModalState.activeDealId) {
      closeDealModal(false);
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
  hydratePriceTables(document);
  bindEvents();
  startCarouselAutoplay();

  if (window.location.hash.startsWith("#deal=")) {
    const id = decodeURIComponent(window.location.hash.slice("#deal=".length));
    if (id) openDealModal(id, false);
  }
});
