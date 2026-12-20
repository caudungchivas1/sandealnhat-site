/* ==========================================================================
   Săn Deal Nhật — Chuyên mục Hướng dẫn săn deal (100% nội dung biên tập gốc)
   Đặt dữ liệu bài viết ở đầu file để dễ chỉnh sửa, bổ sung thêm bài mới.
   ========================================================================== */

const GUIDE_TOPICS = [
  { id: "all", label: "Tất cả chủ đề" },
  { id: "sale-calendar", label: "Lịch sale" },
  { id: "points", label: "Tích điểm" },
  { id: "smart-buying", label: "Gia dụng & Mua sắm" },
  { id: "tax-saving", label: "Thuế & Tiết kiệm" },
  { id: "deal-tips", label: "Mẹo săn deal" }
];

const GUIDES_DATA = [
  {
    id: "lich-sale-lon-2026",
    topicId: "sale-calendar",
    topicLabel: "Lịch sale",
    readTime: "7 phút đọc",
    updatedAt: "12/2026",
    title: "Lịch sale lớn tại Nhật 2026: Các mốc quan trọng cần nhớ trong năm",
    excerpt:
      "Nắm rõ chu kỳ giảm giá định kỳ trên Amazon, Rakuten và Yahoo! Shopping giúp bạn chủ động gom đơn đúng đợt thay vì mua vội với giá thường.",
    summary:
      "Thị trường bán lẻ trực tuyến tại Nhật vận hành theo chu kỳ khá đều đặn qua từng quý. Nếu không cần dùng gấp, chỉ cần chờ đúng đợt sale gần nhất là bạn có thể tiết kiệm từ 10% đến 35% chi phí thực tế (gồm giảm giá trực tiếp và điểm thưởng).",
    keyTakeaways: [
      "Mỗi quý (tháng 3, 6, 9, 12) đều có Rakuten Super Sale — thời điểm mạnh nhất để mua nhu yếu phẩm và Furusato Nozei.",
      "Amazon có 4 trụ cột lớn: Hatsuuri (tháng 1), Shinseikatsu (tháng 3), Prime Day (tháng 7) và Black Friday (cuối tháng 11).",
      "Yahoo! Shopping mạnh nhất vào các ngày có số 5 (5, 15, 25), Chủ Nhật ưu đãi và các đợt PayPay lớn."
    ],
    sections: [
      {
        heading: "1. Bảng tổng hợp chu kỳ sale 4 quý tại Nhật",
        paragraphs: [
          "Dưới đây là khung thời gian phổ biến mà các sàn lớn tại Nhật thường mở ưu đãi. Ngày cụ thể có thể xê dịch vài ngày tùy từng năm, vì vậy bạn nên đối chiếu lại mục Chương trình đang diễn ra trước khi xuống tiền."
        ],
        table: {
          headers: ["Giai đoạn", "Sự kiện nổi bật", "Nhóm hàng nên canh"],
          rows: [
            [
              "Quý 1 (Tháng 1–3)",
              "Hatsuuri đầu năm, Sale mùa tựu trường / chuyển nhà (Shinseikatsu), Rakuten Super Sale tháng 3",
              "Đồ gia dụng cho người mới dọn nhà, nội thất, laptop, túi may mắn Fukubukuro"
            ],
            [
              "Quý 2 (Tháng 4–6)",
              "Golden Week Sale, Rakuten Super Sale tháng 6, các đợt Smile SALE cuối tuần của Amazon",
              "Đồ dã ngoại, quạt/điều hòa đầu mùa, đồ tiêu dùng hằng ngày"
            ],
            [
              "Quý 3 (Tháng 7–9)",
              "Amazon Prime Day (tháng 7), Sale giữa năm, Rakuten Super Sale tháng 9",
              "Thiết bị Amazon, tai nghe, SSD, máy lọc không khí, xả kho đồ hè"
            ],
            [
              "Quý 4 (Tháng 10–12)",
              "Prime Big Deal Days (tháng 10), Black Friday (tháng 11), Rakuten Super Sale & Đại Cảm Tạ tháng 12",
              "Đồ công nghệ, quà tặng cuối năm, Furusato Nozei chốt hạn mức trước 31/12"
            ]
          ]
        }
      },
      {
        heading: "2. Nhịp khuyến mãi lặp lại hằng tháng",
        paragraphs: [
          "Ngoài các sự kiện lớn theo quý, cả ba sàn đều có lịch ưu đãi ngắn lặp lại hàng tháng — rất phù hợp để mua đồ tiêu hao như gạo, nước giặt, tã giấy hoặc mỹ phẩm:"
        ],
        bullets: [
          "Rakuten Ichiba: Chương trình Okaimono Marathon (mua nhiều shop tăng hệ số điểm) thường mở 1–2 lần/tháng, kết hợp thêm ngày có đuôi số 0 và số 5 (5, 10, 15, 20, 25, 30) khi thanh toán bằng thẻ Rakuten.",
          "Yahoo! Shopping: Các ngày có số 5 (5, 15, 25) và những ngày Chủ Nhật đặc biệt thường có mức cộng điểm PayPay và phiếu giảm giá theo khung giờ.",
          "Amazon Japan: Thường xuyên có đợt Smile SALE kéo dài 3–5 ngày vào cuối tháng kèm chiến dịch hoàn điểm cho tổng đơn từ ¥10,000."
        ]
      },
      {
        heading: "3. Cách chuẩn bị trước ngày mở sale 48 giờ",
        paragraphs: [
          "Nhiều mặt hàng giảm sâu thường hết suất rất nhanh trong vài giờ đầu. Chuẩn bị sớm giúp bạn không bị rối khi đến giờ mở bán:"
        ],
        bullets: [
          "Thêm sẵn sản phẩm vào danh sách yêu thích hoặc giỏ hàng và ghi lại giá ngày thường để biết mức giảm thực.",
          "Bấm nút Đăng ký tham gia (Entry) ngay khi trang sự kiện mở — nhiều chiến dịch cho phép đăng ký trước vài ngày.",
          "Thu thập trước phiếu giảm giá giới hạn lượt (ví dụ phiếu 2 giờ đầu tiên trên Rakuten) vì mã có thể hết chỉ sau vài phút."
        ]
      }
    ],
    tip: "Đừng chờ sát giờ kết thúc sale mới thanh toán: hệ thống có thể nghẽn vào khung 23:00–23:59 giờ Nhật, đặc biệt là ngày cuối cùng của đợt Super Sale hoặc cuối tháng 12."
  },
  {
    id: "cach-tich-diem-rakuten-paypay",
    topicId: "points",
    topicLabel: "Tích điểm",
    readTime: "8 phút đọc",
    updatedAt: "12/2026",
    title: "Cách tích điểm Rakuten & PayPay hiệu quả mà không rơi vào bẫy mua thừa",
    excerpt:
      "Phân biệt điểm thường và điểm có hạn dùng, hiểu rõ trần điểm tối đa và quy tắc bấm Entry để mỗi đơn hàng đều nhận trọn quyền lợi.",
    summary:
      "Tại Nhật, phần chênh lệch giữa người mua giá thường và người săn deal giỏi thường nằm ở điểm thưởng. Tuy nhiên, nếu chỉ nhìn tỷ lệ phần trăm mà bỏ qua trần điểm hoặc hạn sử dụng, bạn rất dễ mất quyền lợi đáng tiếc.",
    keyTakeaways: [
      "Luôn kiểm tra 3 thông số của mọi chiến dịch: có cần Entry không, mức chi tối thiểu là bao nhiêu, và trần điểm tối đa (上限ポイント) là bao nhiêu.",
      "Tách bạch điểm thường (ít khi hết hạn nếu có phát sinh giao dịch) với điểm có thời hạn ngắn (thường chỉ dùng được trong 30–45 ngày).",
      "Ưu tiên tiêu điểm có hạn ngắn cho chi tiêu thiết yếu như siêu thị, combini, tiền điện thoại thay vì mua thêm món đồ không cần thiết."
    ],
    sections: [
      {
        heading: "1. Hai loại điểm bạn cần phân biệt ngay từ đầu",
        paragraphs: [
          "Cả hệ sinh thái Rakuten và PayPay đều có cơ chế chia điểm thành nhiều nhóm với quy định sử dụng khác nhau:"
        ],
        table: {
          headers: ["Tiêu chí", "Điểm thường", "Điểm có hạn dùng (期間限定)"],
          rows: [
            ["Nguồn phát sinh", "Điểm cơ bản của sàn, điểm thẻ tín dụng tiêu chuẩn", "Chiến dịch Marathon, Super Sale, SPU, ngày nhân điểm"],
            ["Thời hạn", "Dài (tự gia hạn khi có điểm mới đối với Rakuten)", "Ngắn — thường hết hạn vào cuối tháng kế tiếp (khoảng 30–45 ngày)"],
            ["Phạm vi chi tiêu", "Đầu tư điểm, thanh toán hóa đơn thẻ, mua sắm rộng rãi", "Dùng tại sàn, Rakuten Pay / PayPay ở cửa hàng tiện lợi, siêu thị, ăn uống"]
          ]
        }
      },
      {
        heading: "2. Hiểu đúng trần điểm (上限) để không bị hụt hoàn điểm",
        paragraphs: [
          "Hầu hết các chương trình nhân điểm trên Rakuten và Yahoo! đều áp đặt mức điểm nhận tối đa cho mỗi tài khoản trong một đợt. Ví dụ dễ gặp nhất là khi mua một món đồ giá trị cao (như laptop ¥150,000) trong đợt Marathon có trần điểm thưởng ¥7,000:",
          "Nếu bạn mua 10 shop (+9% điểm thưởng thêm), mức chi tiêu để chạm trần ¥7,000 chỉ khoảng ¥77,700 (chưa thuế). Phần giá trị vượt quá ngưỡng này sẽ không được cộng thêm điểm Marathon. Khi đó, tách đơn sang hai đợt khác nhau hoặc chọn sàn giảm giá trực tiếp ngay lập tức thường lợi hơn."
        ]
      },
      {
        heading: "3. Những lỗi khiến đơn hàng không được cộng điểm",
        paragraphs: [
          "Rất nhiều người mua sắm tại Nhật bị mất hàng nghìn yên điểm thưởng chỉ vì một thao tác nhỏ:"
        ],
        bullets: [
          "Quên bấm nút Entry (エントリー): Trên Yahoo! Shopping, nhiều chiến dịch bắt buộc bấm Entry trước khi đặt hàng; nếu thanh toán xong mới bấm sẽ không tính.",
          "Thanh toán bằng phương thức không nằm trong điều kiện: Ví dụ ưu đãi ngày số 5 & 0 trên Rakuten yêu cầu dùng thẻ Rakuten Card; ưu đãi PayPay yêu cầu thanh toán qua số dư PayPay hoặc thẻ PayPay Card liên kết.",
          "Dùng phiếu giảm giá làm giá trị đơn rớt xuống dưới ngưỡng tối thiểu (ví dụ dưới ¥1,000/shop trong Rakuten Marathon)."
        ]
      }
    ],
    tip: "Mỗi đầu tháng, hãy mở app Rakuten PointClub hoặc ứng dụng PayPay một lần để kiểm tra mục điểm sắp hết hạn trong 30 ngày tới và bật chế độ ưu tiên trừ điểm khi đi siêu thị."
  },
  {
    id: "thoi-diem-mua-do-dien-gia-dung",
    topicId: "smart-buying",
    topicLabel: "Gia dụng & Mua sắm",
    readTime: "6 phút đọc",
    updatedAt: "12/2026",
    title: "Thời điểm mua đồ điện gia dụng tại Nhật giá tốt theo chu kỳ ra mẫu mới",
    excerpt:
      "Hầu hết hãng điện máy Nhật ra mẫu mới theo lịch cố định từng năm. Mua bản đời trước ngay giai đoạn chuyển giao thường tiết kiệm 20–40%.",
    summary:
      "Khác với nhiều mặt hàng tiêu dùng, đồ điện gia dụng của các hãng Nhật (nồi cơm, máy giặt, tủ lạnh, điều hòa, máy lọc không khí) thường có chu kỳ cập nhật mẫu mới hằng năm. Tính năng cốt lõi giữa hai đời liền kề ít thay đổi lớn, nhưng giá bán của mẫu cũ (型落ち — kataochi) lại giảm rất sâu ngay trước khi mẫu mới lên kệ.",
    keyTakeaways: [
      "Thời điểm vàng cho đồ gia dụng lớn là khoảng 1–2 tháng trước khi hãng tung dòng kế nhiệm.",
      "Tháng 3 và tháng 9 là hai kỳ chốt sổ tài chính (決算期) của nhiều chuỗi điện máy Nhật, dễ có giá tốt và quà tặng điểm.",
      "Luôn tính tổng chi phí cuối cùng bao gồm phí vận chuyển, phí lắp đặt và phí thu hồi thiết bị cũ (リサイクル料金) nếu có."
    ],
    sections: [
      {
        heading: "1. Tham khảo mùa giảm giá theo từng thiết bị phổ biến",
        paragraphs: [
          "Tùy từng dòng sản phẩm mà thời điểm các hãng Nhật công bố mẫu mới sẽ rơi vào các tháng khác nhau:"
        ],
        table: {
          headers: ["Thiết bị", "Thời điểm thường giảm mạnh", "Ghi chú chọn mua"],
          rows: [
            ["Tủ lạnh", "Tháng 8 – Tháng 10", "Đo kỹ chiều rộng cửa ra vào, thang máy và hành lang trước khi đặt"],
            ["Máy giặt lồng ngang / đứng", "Tháng 7 – Tháng 9", "Kiểm tra kích thước khay hứng nước (防水パン) và hướng mở cửa"],
            ["Điều hòa (dòng phổ thông)", "Tháng 2 – Tháng 3", "Đặt lắp sớm trước cao điểm tháng 6–7 để tránh chờ lịch thợ và tăng phí"],
            ["Nồi cơm điện cao tần (IH)", "Tháng 5 – Tháng 7", "So sánh bản năm trước: khác biệt chủ yếu ở thiết kế ngoài, lòng nồi gần như tương đương"],
            ["Máy lọc không khí / bù ẩm", "Tháng 7 – Tháng 9", "Canh mua trước mùa khô và mùa phấn hoa; nhớ xem giá màng lọc thay thế"]
          ]
        }
      },
      {
        heading: "2. Chọn mua tại siêu thị điện máy hay mua online?",
        paragraphs: [
          "Mỗi kênh bán hàng tại Nhật có một thế mạnh riêng, tùy món đồ lớn hay nhỏ:"
        ],
        bullets: [
          "Gia dụng nhỏ (nồi cơm, máy sấy, bàn ủi, máy hút bụi cầm tay): Mua online trên Amazon, Rakuten hoặc Yahoo! thường rẻ và nhanh hơn, dễ đối chiếu giá bằng mã sản phẩm.",
          "Gia dụng cồng kềnh (tủ lạnh, máy giặt, điều hòa): Nên so giá online với các hệ thống lớn như Bic Camera, Yodobashi, Yamada hoặc K's Denki vì các chuỗi này thường gói gọn dịch vụ giao lắp, thu hồi máy cũ và bảo hành dài hạn 5 năm."
        ]
      },
      {
        heading: "3. Đừng bỏ qua chi phí ẩn và bảo hành dài hạn",
        paragraphs: [
          "Khi mua đồ gia dụng trên ¥30,000, hãy đọc kỹ điều khoản bảo hành mở rộng (延長保証): có gói bảo hành theo tỷ lệ khấu hao dần mỗi năm, có gói bảo hành trọn chi phí sửa chữa. Ngoài ra, với máy giặt, tủ lạnh, TV và điều hòa cũ, luật tái chế thiết bị gia dụng tại Nhật quy định mức phí thu hồi riêng — hãy kiểm tra mục này ngay trong giỏ hàng."
        ]
      }
    ],
    tip: "Nếu bạn định mua nhiều món cùng lúc khi chuyển nhà (tháng 2–4), hãy gom danh sách và hỏi nhân viên quầy điện máy về gói combo chuyển nhà hoặc so với đợt sale Shinseikatsu trên sàn."
  },
  {
    id: "furusato-nozei-cho-nguoi-moi",
    topicId: "tax-saving",
    topicLabel: "Thuế & Tiết kiệm",
    readTime: "7 phút đọc",
    updatedAt: "12/2026",
    title: "Furusato Nozei cho người mới: Quy trình từng bước và hạn chót cuối năm",
    excerpt:
      "Cách ước tính hạn mức an toàn, phân biệt thủ tục One-Stop và Kakutei Shinkoku, cùng kinh nghiệm chọn quà thiết thực cho sinh hoạt tại Nhật.",
    summary:
      "Furusato Nozei (ふるさと納税) là cơ chế cho phép người đang đóng thuế thu nhập và thuế thị dân tại Nhật đóng góp cho các địa phương khác để nhận lại đặc sản hoặc vật dụng thiết yếu, đồng thời được khấu trừ phần lớn số tiền đó vào kỳ thuế năm sau (chỉ tự chi ¥2,000 nếu nằm trong hạn mức).",
    keyTakeaways: [
      "Mọi khoản đóng góp để tính cho năm hiện tại phải hoàn tất thanh toán trước 23:59 ngày 31/12.",
      "Nếu không thuộc diện phải tự khai thuế (確定申告) và chỉ chọn tối đa 5 địa phương, bạn có thể dùng thủ tục One-Stop gọn nhẹ (nộp trước 10/01 năm sau).",
      "Luôn chừa biên an toàn 10–15% dưới mức ước tính nếu thu nhập cuối năm hoặc tiền thưởng chưa chốt chính thức."
    ],
    sections: [
      {
        heading: "1. Quy trình 4 bước cơ bản cho người làm lần đầu",
        paragraphs: [
          "Bạn không cần phải có kinh nghiệm kế toán mới làm được Furusato Nozei. Chỉ cần đi đúng 4 bước theo thứ tự:"
        ],
        bullets: [
          "Bước 1 — Ước tính hạn mức (控除上限額): Dựa trên tổng thu nhập năm dự kiến, tình trạng hôn nhân, người phụ thuộc và các khoản khấu trừ bảo hiểm/y tế. Nên lấy con số an toàn thấp hơn một chút nếu chưa nhận bảng lương tháng 12.",
          "Bước 2 — Chọn quà và đặt đóng góp: Lưu ý nhập đúng họ tên và địa chỉ khớp 100% với thẻ cư trú / giấy chứng nhận cư trú (住民票) của người đứng tên nộp thuế.",
          "Bước 3 — Nhận quà và giấy xác nhận (寄附金受領証明書): Quà và giấy tờ thường được gửi riêng; hãy giữ lại toàn bộ phong bì giấy tờ địa phương gửi về.",
          "Bước 4 — Hoàn tất thủ tục khấu trừ: Chọn một trong hai cách là One-Stop Exception hoặc tự khai thuế Kakutei Shinkoku."
        ]
      },
      {
        heading: "2. Chọn One-Stop hay Kakutei Shinkoku?",
        paragraphs: [
          "Chọn sai phương thức là lỗi phổ biến khiến khoản đóng góp không được khấu trừ thuế:"
        ],
        table: {
          headers: ["Tiêu chí", "One-Stop Exception (ワンストップ特例)", "Khai thuế Kakutei Shinkoku (確定申告)"],
          rows: [
            ["Đối tượng phù hợp", "Nhân viên công ty đã làm điều chỉnh thuế cuối năm (年末調整)", "Người tự kinh doanh, có thu nhập phụ, khấu trừ chi phí y tế, mua nhà năm đầu"],
            ["Giới hạn địa phương", "Tối đa 5 địa phương (được đóng góp nhiều lần cho cùng 1 địa phương)", "Không giới hạn số lượng địa phương"],
            ["Hạn chót nộp hồ sơ", "Đến tay địa phương chậm nhất ngày 10/01 năm sau (hỗ trợ nộp online bằng thẻ My Number)", "Thường từ giữa tháng 2 đến giữa tháng 3 năm sau"]
          ]
        }
      },
      {
        heading: "3. Gợi ý chọn quà thiết thực, tránh lãng phí tủ lạnh",
        paragraphs: [
          "Thay vì dồn hết hạn mức vào đồ tươi sống giao cùng một tuần khiến tủ đông quá tải, bạn nên phân bổ đều thành nhiều đợt trong năm hoặc chọn gói giao định kỳ (定期便) cho gạo, giấy vệ sinh, nước đóng chai, thịt cá chia sẵn từng khay nhỏ."
        ]
      }
    ],
    tip: "Nếu bạn nộp One-Stop xong nhưng sau đó phát sinh phải làm Kakutei Shinkoku (ví dụ khai thêm chi phí y tế hoặc gửi tiền phụng dưỡng), toàn bộ hồ sơ One-Stop sẽ tự động mất hiệu lực — bạn bắt buộc phải khai lại toàn bộ khoản Furusato Nozei vào tờ khai Kakutei Shinkoku."
  },
  {
    id: "kiem-tra-gia-bang-ma-jan",
    topicId: "deal-tips",
    topicLabel: "Mẹo săn deal",
    readTime: "6 phút đọc",
    updatedAt: "12/2026",
    title: "Cách tra giá thực tế bằng mã JAN và nhận diện sale ảo trên sàn Nhật",
    excerpt:
      "Dùng mã JAN 13 chữ số để so đúng phiên bản sản phẩm trên nhiều sàn, tách bạch giá niêm yết tham khảo với giá bán thực tế 90 ngày.",
    summary:
      "Một sản phẩm gắn nhãn giảm 50% chưa chắc đã rẻ nếu mức giá gốc bị đẩy lên cao hơn giá thị trường. Với vài phút đối chiếu bằng mã JAN và công thức tính giá ròng, bạn sẽ biết ngay đâu là deal hời thật sự.",
    keyTakeaways: [
      "Mã JAN 13 số định danh duy nhất từng màu sắc, dung lượng và phiên bản phân phối tại Nhật.",
      "Không đánh giá mức hời chỉ bằng con số %OFF so với giá tham khảo; hãy so với mặt bằng giá 3 tháng gần nhất.",
      "Luôn tính giá ròng (実質価格) bằng cách cộng phí ship rồi mới trừ coupon và điểm hoàn chắc chắn nhận được."
    ],
    sections: [
      {
        heading: "1. Vì sao nên tìm kiếm bằng mã JAN thay vì tên sản phẩm?",
        paragraphs: [
          "Cùng một mẫu tai nghe hay nồi cơm, các cửa hàng trên Rakuten và Yahoo! thường đặt tiêu đề rất dài chứa nhiều từ khóa quảng cáo, dễ lẫn giữa bản năm 2024 và bản năm 2026, hoặc giữa bản nội địa chính hãng với hàng nhập khẩu song song (並行輸入品).",
          "Mã JAN (Japanese Article Number — dãy 13 chữ số, thường bắt đầu bằng 45 hoặc 49 đối với hàng Nhật) giúp bạn tra chính xác tuyệt đối cùng một mã hàng trên tất cả các sàn và bảng so sánh giá."
        ]
      },
      {
        heading: "2. Công thức tính giá ròng (実質価格) trong 10 giây",
        paragraphs: [
          "Đừng để mức giảm giá hiển thị trên banner đánh lừa. Hãy quy mọi ưu đãi về một con số duy nhất trước khi so sánh hai sàn:"
        ],
        bullets: [
          "Giá ròng = Giá sản phẩm + Phí vận chuyển − Coupon giảm trực tiếp − Điểm thưởng chắc chắn nhận được.",
          "Ví dụ: Sàn A bán ¥20,000 (freeship, không điểm). Sàn B bán ¥21,500 (freeship, coupon ¥1,000, hoàn 2,000 điểm chắc chắn dùng được). Giá ròng sàn B là ¥18,500 — lợi hơn ¥1,500 so với sàn A.",
          "Lưu ý: Chỉ tính những phần điểm thưởng bạn chắc chắn đủ điều kiện (đã trừ trường hợp vượt trần điểm hoặc thẻ không sở hữu)."
        ]
      },
      {
        heading: "3. Ba dấu hiệu nhận biết deal kém chất lượng",
        paragraphs: [
          "Trước khi chốt đơn, hãy lướt nhanh qua 3 điểm sau để tránh mất thời gian đổi trả:"
        ],
        bullets: [
          "Người bán là shop mới lập, không có địa chỉ Nhật Bản rõ ràng hoặc thời gian giao hàng kéo dài bất thường (2–3 tuần) dù sản phẩm đang phổ biến trong nước.",
          "Giá sản phẩm rẻ bất thường nhưng phí vận chuyển cộng thêm cao gấp đôi bình thường.",
          "Đánh giá sản phẩm tăng đột biến trong vài ngày với văn phong dịch máy lặp đi lặp lại."
        ]
      }
    ],
    tip: "Với sản phẩm điện tử có bảo hành chính hãng tại Nhật, ưu tiên shop ghi rõ 国内正規品 (hàng chính hãng nội địa Nhật) và có hóa đơn điện tử để thuận tiện khi cần bảo hành."
  },
  {
    id: "checklist-5-buoc-truoc-khi-thanh-toan",
    topicId: "deal-tips",
    topicLabel: "Mẹo săn deal",
    readTime: "5 phút đọc",
    updatedAt: "12/2026",
    title: "Checklist 5 bước kiểm tra nhanh trước khi bấm đặt hàng trên sàn Nhật",
    excerpt:
      "Thói quen 60 giây trước bước thanh toán giúp bạn không bỏ quên mã giảm giá, không mất oan phí ship và nhận đủ điểm thưởng.",
    summary:
      "Ngay cả người sống lâu năm tại Nhật đôi khi vẫn gặp cảnh đặt xong đơn mới thấy trang sản phẩm có ô tích coupon 10% hoặc quên chưa bấm đăng ký sự kiện ngày số 5. Lưu lại 5 bước kiểm tra ngắn gọn dưới đây trước mỗi lần thanh toán.",
    keyTakeaways: [
      "Luôn kiểm tra ô tích coupon ngay dưới giá bán trên Amazon và khu vực banner mã giảm giá trên Rakuten/Yahoo!.",
      "Kiểm tra lại điều kiện miễn phí vận chuyển (¥3,980 cho 39-Shop trên Rakuten hoặc ngưỡng freeship của Amazon).",
      "Đối chiếu ngày giao hàng dự kiến và người bán (出荷元 / 販売元) ngay ở màn hình xác nhận cuối."
    ],
    sections: [
      {
        heading: "1. Năm bước rà soát trong 60 giây",
        paragraphs: [
          "Trước khi bấm nút xác nhận thanh toán cuối cùng, hãy kiểm tra lần lượt 5 mục:"
        ],
        bullets: [
          "Bước 1 — Nút Entry chiến dịch: Mở trang chủ sàn xem hôm nay có chiến dịch nào yêu cầu bấm đăng ký hay không (ví dụ ngày số 5/0, Marathon, Point-Up).",
          "Bước 2 — Phiếu giảm giá (Coupon): Kiểm tra cả coupon của sàn lẫn coupon riêng của shop, đảm bảo đã được chọn áp dụng trong giỏ hàng.",
          "Bước 3 — Phương thức thanh toán: Xác nhận đúng thẻ tín dụng hoặc ví điện tử hưởng ưu đãi cao nhất (Rakuten Card, PayPay, thẻ Amazon...).",
          "Bước 4 — Ngưỡng miễn phí ship: Nếu đơn còn thiếu vài trăm yên để đạt mốc miễn ship ¥3,980, mua thêm một món tiêu dùng thiết yếu thường kinh tế hơn trả ¥600–¥800 tiền vận chuyển.",
          "Bước 5 — Thông tin đơn vị bán & thời gian giao: Đảm bảo không vô tình chọn nhầm gói đăng ký định kỳ (定期おトク便) nếu bạn chỉ muốn mua lẻ một lần."
        ]
      },
      {
        heading: "2. Lưu ý riêng với gói giao định kỳ (Amazon Subscribe & Save)",
        paragraphs: [
          "Amazon thường hiển thị mức giảm thêm 5%–15% cho chế độ giao định kỳ (定期おトク便) với đồ tiêu dùng. Đây là mẹo tiết kiệm rất tốt nếu bạn thực sự dùng đều hằng tháng, hoặc bạn có thể chủ động hủy/hoãn kỳ giao tiếp theo ngay sau khi nhận xong kiện hàng đầu tiên để tránh bị gửi lặp ngoài ý muốn."
        ]
      }
    ],
    tip: "Trên điện thoại, hãy chụp nhanh màn hình trang xác nhận thanh toán khi mua các món giá trị lớn có kèm chiến dịch hoàn điểm cao — rất hữu ích nếu cần đối chiếu lại số điểm dự kiến."
  },
  {
    id: "so-sanh-amazon-rakuten-yahoo",
    topicId: "smart-buying",
    topicLabel: "Gia dụng & Mua sắm",
    readTime: "6 phút đọc",
    updatedAt: "12/2026",
    title: "So sánh Amazon, Rakuten và Yahoo! Shopping: Nên mua gì ở sàn nào?",
    excerpt:
      "Mỗi sàn thương mại điện tử tại Nhật có thế mạnh khác nhau về tốc độ giao hàng, mức giảm thẳng và điểm thưởng. Chọn đúng sàn giúp tiết kiệm bền vững.",
    summary:
      "Không có một sàn duy nhất luôn rẻ nhất cho mọi món hàng. Hiểu đúng bản chất vận hành của Amazon Japan, Rakuten Ichiba và Yahoo! Shopping sẽ giúp bạn phân bổ chi tiêu hợp lý mà không phải tốn công dò giá mù quáng.",
    keyTakeaways: [
      "Amazon mạnh về giảm giá trực tiếp, giao nhanh trong 1–2 ngày và quy trình đổi trả rõ ràng.",
      "Rakuten mạnh về gom đơn theo đợt (Marathon / Super Sale), Furusato Nozei và hệ sinh thái tích điểm SPU.",
      "Yahoo! Shopping là lựa chọn sáng giá nếu bạn dùng SoftBank, Y!mobile hoặc thanh toán PayPay hằng ngày."
    ],
    sections: [
      {
        heading: "1. Bảng so sánh nhanh 3 sàn thương mại điện tử lớn tại Nhật",
        paragraphs: [
          "Bảng dưới đây tóm gọn điểm mạnh và tình huống phù hợp nhất của từng sàn cho người tiêu dùng phổ thông:"
        ],
        table: {
          headers: ["Tiêu chí", "Amazon Japan", "Rakuten Ichiba", "Yahoo! Shopping"],
          rows: [
            ["Kiểu ưu đãi chính", "Giảm thẳng vào giá + coupon tích trực tiếp", "Hoàn điểm cao theo hệ số SPU & gom nhiều shop", "Hoàn điểm PayPay + coupon theo ngày trong tuần"],
            ["Tốc độ giao hàng", "Rất nhanh (hôm sau hoặc trong ngày với Prime)", "Tùy từng shop (thường 2–4 ngày, có mục あす楽)", "Tùy từng shop (có gắn nhãn giao nhanh 優良配送)"],
            ["Đơn hàng nhỏ lẻ", "Rất tiện (đặc biệt khi có Prime)", "Dễ vướng phí ship nếu dưới ¥3,980/shop", "Phù hợp khi săn coupon theo danh mục"],
            ["Mặt hàng thế mạnh", "Đồ điện tử, phụ kiện PC, sách, nhu yếu phẩm cần gấp", "Furusato Nozei, thực phẩm địa phương, mỹ phẩm, gia dụng mua theo đợt", "Đồ tiêu dùng hằng ngày, mỹ phẩm, đồ công nghệ từ chuỗi điện máy lớn"]
          ]
        }
      },
      {
        heading: "2. Cách kết hợp cả 3 sàn không bị rối",
        paragraphs: [
          "Bạn không nhất thiết phải theo đuổi tối đa hóa điểm ở tất cả các sàn cùng lúc. Cách đơn giản và hiệu quả nhất cho đa số người dùng là:"
        ],
        bullets: [
          "Chọn 1 hệ sinh thái tích điểm chính gắn với mạng di động và thẻ ngân hàng bạn đang dùng (ví dụ Rakuten hoặc PayPay/SoftBank).",
          "Dùng Amazon cho các món cần giao gấp, đồ công nghệ giảm thẳng mạnh hoặc mặt hàng giá trị dưới ¥3,000.",
          "Dùng sàn tích điểm chính cho các đợt gom nhu yếu phẩm định kỳ 1–2 lần mỗi tháng và đóng góp Furusato Nozei."
        ]
      }
    ],
    tip: "Nhiều chuỗi điện máy lớn của Nhật (như Bic Camera, Joshin, Kojima, Yamadadenki) đều có gian hàng chính thức trên cả Rakuten lẫn Yahoo! Shopping — bạn vừa nhận được chế độ bảo hành chuẩn chuỗi lớn, vừa hưởng thêm điểm thưởng của sàn."
  },
  {
    id: "kinh-nghiem-mua-hang-outlet-va-do-cu-nhat",
    topicId: "tax-saving",
    topicLabel: "Thuế & Tiết kiệm",
    readTime: "6 phút đọc",
    updatedAt: "12/2026",
    title: "Kinh nghiệm đọc tình trạng hàng thanh lý, trưng bày và đồ cũ chất lượng cao tại Nhật",
    excerpt:
      "Hiểu đúng các thuật ngữ phân loại tình trạng hàng hóa tại Nhật để săn được đồ gần như mới với mức giá dễ chịu và ít rủi ro.",
    summary:
      "Thị trường hàng thanh lý, hàng trưng bày và đồ đã qua sử dụng tại Nhật nổi tiếng về quy chuẩn phân loại minh bạch. Nếu biết đọc đúng từ khóa và kiểm tra các hạng mục rủi ro, bạn có thể tiết kiệm 30%–50% cho máy ảnh, điện thoại, đồ gia dụng hoặc đồ nội thất.",
    keyTakeaways: [
      "Nắm rõ sự khác biệt giữa 未使用品 (chưa qua sử dụng), 展示品 (hàng trưng bày) và 訳あり (hàng có khiếm khuyết nhỏ như móp vỏ hộp).",
      "Với điện thoại/máy tính bảng cũ tại Nhật, luôn kiểm tra trạng thái giới hạn mạng (ネットワーク利用制限) phải là dấu tròn ○.",
      "Ưu tiên cửa hàng có chính sách bảo hành đổi trả rõ ràng thay vì chỉ chọn nơi rẻ nhất vài trăm yên."
    ],
    sections: [
      {
        heading: "1. Từ điển nhanh các nhãn tình trạng thường gặp",
        paragraphs: [
          "Khi xem mục hàng Outlet trên sàn hoặc tại cửa hàng tái sử dụng, bạn sẽ thường gặp các nhãn sau:"
        ],
        table: {
          headers: ["Thuật ngữ tiếng Nhật", "Nghĩa thực tế", "Lưu ý khi chọn mua"],
          rows: [
            ["新品未開封", "Mới nguyên seal chưa mở hộp", "Kiểm tra thời điểm bắt đầu tính bảo hành hãng"],
            ["未使用品 / 開封済み未使用", "Chưa qua sử dụng nhưng đã mở hộp (thường để kiểm tra)", "Rất đáng cân nhắc vì rẻ hơn hàng mới nhưng chất lượng tương đương"],
            ["展示品", "Hàng trưng bày tại quầy", "Có thể có xước nhẹ hoặc hao mòn màn hình/pin nếu là TV, laptop"],
            ["訳あり / 箱破損", "Hàng có lý do giảm giá (rách hộp, cận hạn, ngoại quan lỗi nhẹ)", "Đọc kỹ phần mô tả lý do để chắc chắn không ảnh hưởng công năng chính"],
            ["ジャンク (Junk)", "Hàng hỏng hoặc chưa kiểm tra hoạt động, không bảo hành", "Chỉ dành cho người biết tự sửa hoặc lấy linh kiện; người dùng phổ thông nên tránh"]
          ]
        }
      },
      {
        heading: "2. Bốn mục bắt buộc kiểm tra khi mua đồ công nghệ cũ",
        paragraphs: [
          "Nếu mua điện thoại, laptop hoặc máy ảnh đã qua sử dụng tại các cửa hàng uy tín (hoặc sàn đồ cũ), hãy kiểm tra kỹ:"
        ],
        bullets: [
          "Tình trạng khóa mạng (SIMフリー / SIMロック解除済み) và giới hạn mạng (ネットワーク利用制限: ưu tiên ký hiệu ○, tránh △ hoặc ×).",
          "Tình trạng pin và số lần sạc (バッテリー最大容量 đối với điện thoại, hoặc dung lượng pin thực tế của laptop).",
          "Phụ kiện đi kèm (củ sạc zin, dây cáp, hộp) và bố cục bàn phím (bàn phím JIS của Nhật hay bàn phím US).",
          "Thời hạn bảo hành của cửa hàng (nhiều cửa hàng đồ cũ lớn tại Nhật vẫn cấp bảo hành 1–6 tháng cho lỗi phần cứng)."
        ]
      }
    ],
    tip: "Với Amazon Resale (trước đây là Amazon Warehouse), nhiều sản phẩm ghi tình trạng 'Tốt' chỉ bị trầy nhẹ vỏ hộp vận chuyển nhưng vẫn hưởng đầy đủ chính sách trả hàng trong 30 ngày của Amazon."
  }
];

/* ==========================================================================
   TRẠNG THÁI & RENDER CHUYÊN MỤC HƯỚNG DẪN
   ========================================================================== */

(function initGuidesModule() {
  const guideState = {
    topic: "all",
    activeGuideId: null,
    lastFocusedEl: null
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function tr(key, vars, fallback) {
    if (window.SanDealI18n && typeof window.SanDealI18n.t === "function") {
      return window.SanDealI18n.t(key, vars);
    }
    return fallback !== undefined ? fallback : key;
  }

  function getLocalizedTopicLabel(topic) {
    if (window.SanDealI18n && typeof window.SanDealI18n.getGuideTopicLabel === "function") {
      return window.SanDealI18n.getGuideTopicLabel(topic);
    }
    return topic.label;
  }

  function getLocalizedGuide(guide) {
    if (window.SanDealI18n && typeof window.SanDealI18n.getGuideData === "function") {
      return window.SanDealI18n.getGuideData(guide);
    }
    return guide;
  }

  function renderGuideFilters() {
    const wrap = document.getElementById("guide-filters");
    if (!wrap) return;

    wrap.innerHTML = GUIDE_TOPICS.map((topic) => {
      const count =
        topic.id === "all"
          ? GUIDES_DATA.length
          : GUIDES_DATA.filter((g) => g.topicId === topic.id).length;
      const isActive = guideState.topic === topic.id;
      return `
        <button
          type="button"
          class="filter-pill ${isActive ? "is-active" : ""}"
          data-guide-topic="${topic.id}"
          aria-pressed="${isActive ? "true" : "false"}"
        >
          ${escapeHtml(getLocalizedTopicLabel(topic))} <span class="guide-pill-count">(${count})</span>
        </button>
      `;
    }).join("");
  }

  function renderGuidesGrid() {
    const grid = document.getElementById("guides-grid");
    const counter = document.getElementById("guides-counter");
    if (!grid) return;

    const filtered =
      guideState.topic === "all"
        ? GUIDES_DATA
        : GUIDES_DATA.filter((g) => g.topicId === guideState.topic);

    if (counter) {
      counter.textContent =
        guideState.topic === "all"
          ? tr("guidesCounterAll", { n: filtered.length }, `${filtered.length} bài hướng dẫn thực tế cho người mua sắm tại Nhật`)
          : tr("guidesCounterFiltered", { shown: filtered.length, total: GUIDES_DATA.length }, `Hiển thị ${filtered.length} / ${GUIDES_DATA.length} bài hướng dẫn`);
    }

    const updatedPrefix = tr("updatedPrefix", null, "Cập nhật");
    const readGuideArrow = tr("readGuideArrow", null, "Đọc hướng dẫn →");

    grid.innerHTML = filtered
      .map((rawGuide, idx) => {
        const guide = getLocalizedGuide(rawGuide);
        return `
          <article class="guide-card guide-card-interactive" data-guide-open="${guide.id}">
            <div class="guide-meta">
              <span class="pill pill-mint">${escapeHtml(guide.topicLabel)}</span>
              <span class="read-time">${escapeHtml(guide.readTime)} · ${escapeHtml(updatedPrefix)} ${escapeHtml(guide.updatedAt)}</span>
            </div>
            <h3>
              <button type="button" class="guide-title-btn" data-guide-open="${guide.id}">
                ${escapeHtml(guide.title)}
              </button>
            </h3>
            <p>${escapeHtml(guide.excerpt)}</p>
            <div class="guide-card-foot">
              <span class="guide-index">#${String(idx + 1).padStart(2, "0")}</span>
              <button type="button" class="text-link guide-read-btn" data-guide-open="${guide.id}">
                ${escapeHtml(readGuideArrow)}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderGuideArticleHtml(rawGuide) {
    const guide = getLocalizedGuide(rawGuide);
    const tocHtml = guide.sections
      .map(
        (sec, i) => `
          <li>
            <a href="#guide-sec-${i}" data-guide-scroll="guide-sec-${i}">
              ${escapeHtml(sec.heading)}
            </a>
          </li>
        `
      )
      .join("");

    const takeawaysHtml = guide.keyTakeaways
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const sectionsHtml = guide.sections
      .map((sec, i) => {
        const paras = (sec.paragraphs || [])
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join("");

        const bullets = sec.bullets
          ? `<ul class="guide-list">${sec.bullets
              .map((b) => `<li>${escapeHtml(b)}</li>`)
              .join("")}</ul>`
          : "";

        let tableHtml = "";
        if (sec.table) {
          const heads = sec.table.headers
            .map((h) => `<th>${escapeHtml(h)}</th>`)
            .join("");
          const rows = sec.table.rows
            .map(
              (row) =>
                `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
            )
            .join("");
          tableHtml = `
            <div class="guide-table-wrap">
              <table class="guide-table">
                <thead><tr>${heads}</tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
          `;
        }

        const dealEmbedHtml = sec.dealEmbed
          ? `<div class="guide-deal-embed" data-deal-price-table="${escapeHtml(sec.dealEmbed)}"></div>`
          : "";

        return `
          <section class="guide-article-section" id="guide-sec-${i}">
            <h3>${escapeHtml(sec.heading)}</h3>
            ${paras}
            ${bullets}
            ${tableHtml}
            ${dealEmbedHtml}
          </section>
        `;
      })
      .join("");

    const related = GUIDES_DATA.filter((g) => g.id !== guide.id).slice(0, 3);
    const relatedHtml = related
      .map((rawRel) => {
        const rel = getLocalizedGuide(rawRel);
        return `
          <button type="button" class="guide-related-card" data-guide-open="${rel.id}">
            <span class="pill pill-mint">${escapeHtml(rel.topicLabel)}</span>
            <span class="guide-related-title">${escapeHtml(rel.title)}</span>
            <span class="guide-related-time">${escapeHtml(rel.readTime)} →</span>
          </button>
        `;
      })
      .join("");

    return `
      <h2 class="guide-modal-title" id="guide-modal-title">${escapeHtml(guide.title)}</h2>
      <p class="guide-modal-lead">${escapeHtml(guide.summary)}</p>

      <div class="guide-takeaways">
        <p class="guide-box-title">${escapeHtml(tr("guideTakeaways", null, "Điểm chính cần nhớ"))}</p>
        <ul>${takeawaysHtml}</ul>
      </div>

      <nav class="guide-toc" aria-label="${escapeHtml(tr("guideTocAria", null, "Mục lục bài viết"))}">
        <p class="guide-box-title">${escapeHtml(tr("guideToc", null, "Mục lục nhanh"))}</p>
        <ol>${tocHtml}</ol>
      </nav>

      ${sectionsHtml}

      ${
        guide.tip
          ? `<div class="guide-tip-box">
               <p class="guide-box-title">${escapeHtml(tr("guideTipTitle", null, "Mẹo từ Săn Deal Nhật"))}</p>
               <p>${escapeHtml(guide.tip)}</p>
             </div>`
          : ""
      }

      <div class="guide-related">
        <p class="guide-box-title">${escapeHtml(tr("guideRelatedTitle", null, "Đọc tiếp hướng dẫn khác"))}</p>
        <div class="guide-related-grid">${relatedHtml}</div>
      </div>
    `;
  }

  function openGuideModal(guideId, updateHash = true) {
    const rawGuide = GUIDES_DATA.find((g) => g.id === guideId);
    const modal = document.getElementById("guide-modal");
    const metaEl = document.getElementById("guide-modal-meta");
    const bodyEl = document.getElementById("guide-modal-body");
    if (!rawGuide || !modal || !metaEl || !bodyEl) return;

    const guide = getLocalizedGuide(rawGuide);

    if (!guideState.activeGuideId) {
      guideState.lastFocusedEl = document.activeElement;
    }
    guideState.activeGuideId = guide.id;

    metaEl.innerHTML = `
      <span class="pill pill-mint">${escapeHtml(guide.topicLabel)}</span>
      <span class="guide-meta-dot" aria-hidden="true">·</span>
      <span>${escapeHtml(guide.readTime)}</span>
      <span class="guide-meta-dot" aria-hidden="true">·</span>
      <span>${escapeHtml(tr("updatedPrefix", null, "Cập nhật"))} ${escapeHtml(guide.updatedAt)}</span>
    `;

    bodyEl.innerHTML = renderGuideArticleHtml(rawGuide);
    if (window.SanDealPriceTable && typeof window.SanDealPriceTable.hydrate === "function") {
      window.SanDealPriceTable.hydrate(bodyEl);
    }
    bodyEl.scrollTop = 0;

    modal.hidden = false;
    document.body.classList.add("modal-open");

    if (updateHash) {
      try {
        window.history.replaceState(null, "", `#guide=${encodeURIComponent(guide.id)}`);
      } catch (_) {
        // Bỏ qua nếu môi trường chặn replaceState
      }
    }

    const closeBtn = document.getElementById("guide-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeGuideModal(clearHash = true) {
    const modal = document.getElementById("guide-modal");
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    const dealModal = document.getElementById("deal-modal");
    if (!dealModal || dealModal.hidden) {
      document.body.classList.remove("modal-open");
    }
    guideState.activeGuideId = null;

    if (clearHash && window.location.hash.startsWith("#guide=")) {
      try {
        window.history.replaceState(null, "", "#guides");
      } catch (_) {
        // Bỏ qua
      }
    }

    if (guideState.lastFocusedEl && typeof guideState.lastFocusedEl.focus === "function") {
      guideState.lastFocusedEl.focus();
    }
    guideState.lastFocusedEl = null;
  }

  function notify(msg) {
    if (typeof window.showToast === "function") {
      window.showToast(msg);
      return;
    }
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    window.clearTimeout(notify._timer);
    notify._timer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function bindGuideEvents() {
    const filtersWrap = document.getElementById("guide-filters");
    if (filtersWrap) {
      filtersWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-guide-topic]");
        if (!btn) return;
        guideState.topic = btn.dataset.guideTopic;
        renderGuideFilters();
        renderGuidesGrid();
      });
    }

    document.addEventListener("click", (e) => {
      const scrollLink = e.target.closest("[data-guide-scroll]");
      if (scrollLink) {
        e.preventDefault();
        const targetId = scrollLink.dataset.guideScroll;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      const openTrigger = e.target.closest("[data-guide-open]");
      if (openTrigger) {
        e.preventDefault();
        openGuideModal(openTrigger.dataset.guideOpen);
        return;
      }
    });

    const modal = document.getElementById("guide-modal");
    const closeBtn = document.getElementById("guide-modal-close");
    const copyBtn = document.getElementById("guide-copy-link");

    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeGuideModal());
    }

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          closeGuideModal();
        }
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const url = window.location.href;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(url);
            notify(tr("copiedGuideToast", null, "Đã sao chép liên kết bài hướng dẫn."));
            return;
          }
        } catch (_) {
          // Fallback bên dưới
        }
        notify(tr("copyFallbackToast", null, "Bạn có thể sao chép trực tiếp đường dẫn trên thanh địa chỉ."));
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && guideState.activeGuideId) {
        closeGuideModal();
      }
    });

    window.addEventListener("hashchange", () => {
      if (window.location.hash.startsWith("#guide=")) {
        const id = decodeURIComponent(window.location.hash.slice("#guide=".length));
        if (id && id !== guideState.activeGuideId) {
          openGuideModal(id, false);
        }
      } else if (guideState.activeGuideId) {
        closeGuideModal(false);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderGuideFilters();
    renderGuidesGrid();
    bindGuideEvents();

    window.addEventListener("sandeal:langchange", () => {
      renderGuideFilters();
      renderGuidesGrid();
      if (guideState.activeGuideId) {
        openGuideModal(guideState.activeGuideId, false);
      }
    });

    if (window.location.hash.startsWith("#guide=")) {
      const id = decodeURIComponent(window.location.hash.slice("#guide=".length));
      if (id) openGuideModal(id, false);
    }
  });
})();
