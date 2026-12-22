/* Săn Deal Nhật — nút Chia sẻ trên từng thẻ deal + UTM đo nguồn traffic.
   Link chia sẻ: /?utm_source=<kenh>&utm_medium=social&utm_campaign=deal_share&utm_content=<deal-id>#deal=<deal-id>
   Mở link sẽ nhảy thẳng vào bảng giá của đúng sản phẩm (app.js xử lý #deal=). */
(function () {
  "use strict";

  var LABELS = {
    vi: { share: "Chia sẻ", copy: "Sao chép link", copied: "Đã sao chép link deal.", other: "Chia sẻ khác…", close: "Đóng" },
    ja: { share: "共有", copy: "リンクをコピー", copied: "リンクをコピーしました。", other: "その他で共有…", close: "閉じる" },
    en: { share: "Share", copy: "Copy link", copied: "Deal link copied.", other: "More sharing…", close: "Close" }
  };

  function lang() {
    var l = (document.documentElement.lang || "vi").slice(0, 2).toLowerCase();
    return LABELS[l] ? l : "vi";
  }
  function t(key) { return LABELS[lang()][key]; }

  /* Ghi nhận UTM khi khách đến từ link chia sẻ (để sau này gắn analytics đọc được nguồn). */
  try {
    var params = new URLSearchParams(window.location.search);
    if (params.get("utm_source")) {
      sessionStorage.setItem("sdn_utm", JSON.stringify({
        source: params.get("utm_source"),
        medium: params.get("utm_medium") || "",
        campaign: params.get("utm_campaign") || "",
        content: params.get("utm_content") || "",
        at: new Date().toISOString()
      }));
    }
  } catch (_) { /* bỏ qua nếu trình duyệt chặn storage */ }

  var SHARE_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>';

  var style = document.createElement("style");
  style.textContent = [
    ".sdn-share-btn{display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:6px 11px;border:1px solid rgba(0,0,0,.14);border-radius:999px;background:rgba(255,255,255,.92);color:#1a1a1a;font-size:13px;font-weight:600;cursor:pointer;line-height:1}",
    ".sdn-share-btn:hover{background:#fff;border-color:rgba(0,0,0,.3)}",
    ".sdn-share-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9998;display:flex;align-items:flex-end;justify-content:center}",
    ".sdn-share-sheet{background:#fff;color:#1a1a1a;width:100%;max-width:420px;border-radius:18px 18px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 32px rgba(0,0,0,.25)}",
    "@media(min-width:640px){.sdn-share-backdrop{align-items:center}.sdn-share-sheet{border-radius:18px}}",
    ".sdn-share-title{font-size:15px;font-weight:700;margin:0 0 4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".sdn-share-price{font-size:14px;color:#c2410c;font-weight:700;margin:0 0 14px}",
    ".sdn-share-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    ".sdn-share-opt{display:flex;align-items:center;justify-content:center;gap:8px;padding:13px 10px;border:1px solid rgba(0,0,0,.12);border-radius:12px;background:#fafafa;color:#1a1a1a;font-size:15px;font-weight:600;cursor:pointer;text-decoration:none}",
    ".sdn-share-opt:hover{background:#f0f0f0}",
    ".sdn-share-close{width:100%;margin-top:10px;padding:12px;border:0;border-radius:12px;background:#f3f4f6;color:#374151;font-size:15px;font-weight:600;cursor:pointer}",
    ".sdn-share-toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#111827;color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;font-weight:600;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,.3)}"
  ].join("\n");
  document.head.appendChild(style);

  function dealUrl(dealId, source) {
    var u = new URL(window.location.origin + window.location.pathname);
    u.searchParams.set("utm_source", source);
    u.searchParams.set("utm_medium", source === "copy_link" ? "share" : "social");
    u.searchParams.set("utm_campaign", "deal_share");
    u.searchParams.set("utm_content", dealId);
    u.hash = "deal=" + encodeURIComponent(dealId);
    return u.toString();
  }

  function toast(msg) {
    var el = document.createElement("div");
    el.className = "sdn-share-toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(new Error("copy failed")); }
      catch (e) { reject(e); }
      ta.remove();
    });
  }

  function openShareSheet(dealId, title, price) {
    closeShareSheet();
    var backdrop = document.createElement("div");
    backdrop.className = "sdn-share-backdrop";
    backdrop.id = "sdn-share-backdrop";

    var shareText = title + (price ? " — " + price : "");
    var options = [
      { label: "Facebook", href: "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(dealUrl(dealId, "facebook")) },
      { label: "Threads", href: "https://www.threads.net/intent/post?text=" + encodeURIComponent(shareText + "\n" + dealUrl(dealId, "threads")) },
      { label: "X", href: "https://twitter.com/intent/tweet?text=" + encodeURIComponent(shareText) + "&url=" + encodeURIComponent(dealUrl(dealId, "x")) },
      { label: "LINE", href: "https://social-plugins.line.me/lineit/share?url=" + encodeURIComponent(dealUrl(dealId, "line")) }
    ];

    var sheet = document.createElement("div");
    sheet.className = "sdn-share-sheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-label", t("share"));

    var h = document.createElement("p");
    h.className = "sdn-share-title";
    h.textContent = title;
    sheet.appendChild(h);

    if (price) {
      var p = document.createElement("p");
      p.className = "sdn-share-price";
      p.textContent = price;
      sheet.appendChild(p);
    }

    var grid = document.createElement("div");
    grid.className = "sdn-share-grid";
    options.forEach(function (opt) {
      var a = document.createElement("a");
      a.className = "sdn-share-opt";
      a.href = opt.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = opt.label;
      a.addEventListener("click", closeShareSheet);
      grid.appendChild(a);
    });

    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "sdn-share-opt";
    copyBtn.textContent = t("copy");
    copyBtn.addEventListener("click", function () {
      copyText(dealUrl(dealId, "copy_link")).then(function () {
        closeShareSheet();
        toast(t("copied"));
      }).catch(function () {
        window.prompt(t("copy"), dealUrl(dealId, "copy_link"));
      });
    });
    grid.appendChild(copyBtn);

    if (navigator.share) {
      var moreBtn = document.createElement("button");
      moreBtn.type = "button";
      moreBtn.className = "sdn-share-opt";
      moreBtn.textContent = t("other");
      moreBtn.addEventListener("click", function () {
        closeShareSheet();
        navigator.share({ title: title, text: shareText, url: dealUrl(dealId, "share_sheet") }).catch(function () {});
      });
      grid.appendChild(moreBtn);
    }
    sheet.appendChild(grid);

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "sdn-share-close";
    closeBtn.textContent = t("close");
    closeBtn.addEventListener("click", closeShareSheet);
    sheet.appendChild(closeBtn);

    backdrop.appendChild(sheet);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeShareSheet();
    });
    document.body.appendChild(backdrop);
  }

  function closeShareSheet() {
    var el = document.getElementById("sdn-share-backdrop");
    if (el) el.remove();
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeShareSheet();
  });

  function injectButtons() {
    var cards = document.querySelectorAll(".deal-card[data-deal-id]");
    cards.forEach(function (card) {
      if (card.querySelector(".sdn-share-btn")) return;
      var top = card.querySelector(".deal-card-top");
      if (!top) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sdn-share-btn";
      btn.innerHTML = SHARE_SVG + "<span></span>";
      btn.querySelector("span").textContent = t("share");
      btn.setAttribute("aria-label", t("share"));
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var titleEl = card.querySelector(".deal-title");
        var priceEl = card.querySelector(".price-new") || card.querySelector(".deal-panel-effective strong");
        openShareSheet(
          card.getAttribute("data-deal-id"),
          titleEl ? titleEl.textContent.trim() : document.title,
          priceEl ? priceEl.textContent.trim() : ""
        );
      });
      top.appendChild(btn);
    });
  }

  var scheduled = false;
  function scheduleInject() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      injectButtons();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleInject);
  } else {
    scheduleInject();
  }
  new MutationObserver(scheduleInject).observe(document.body, { childList: true, subtree: true });
})();
