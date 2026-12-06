(function () {
  "use strict";

  function initialize() {
    var marquee = document.querySelector(".travel-marquee");
    var toggleBtn = document.querySelector(".travel-marquee__toggle");
    var toggleText = document.querySelector(".travel-marquee__toggle-text");
    if (!marquee) return;

    var track = marquee.querySelector(".travel-marquee__track");
    var baseGroup = marquee.querySelector(".travel-marquee__group");
    if (!track || !baseGroup) return;

    var cards = Array.prototype.slice.call(baseGroup.querySelectorAll(".travel-marquee__card"));
    if (!cards.length) return;

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var paused = !!reduceMotion;

    if (!reduceMotion) {
      var clone = baseGroup.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("button").forEach(function (btn) {
        btn.setAttribute("tabindex", "-1");
      });
      track.appendChild(clone);
      marquee.classList.add("is-ready");
    }

    var lightbox = document.querySelector(".travel-lightbox");
    if (lightbox && lightbox.parentNode !== document.body) {
      document.body.appendChild(lightbox);
    }
    var lbImg = lightbox ? lightbox.querySelector(".travel-lightbox__img") : null;
    var lbCaption = lightbox ? lightbox.querySelector(".travel-lightbox__caption") : null;
    var lbClose = lightbox ? lightbox.querySelector(".travel-lightbox__close") : null;
    var lbPrev = lightbox ? lightbox.querySelector(".travel-lightbox__nav--prev") : null;
    var lbNext = lightbox ? lightbox.querySelector(".travel-lightbox__nav--next") : null;
    var lbIndex = 0;

    function isChinese() {
      return document.body.getAttribute("data-language") === "zh";
    }

    function getCaption(card, zh) {
      return card.getAttribute(zh ? "data-caption-zh" : "data-caption-en") || "";
    }

    function syncCaptions() {
      var zh = isChinese();
      marquee.setAttribute("aria-label", zh ? "旅行足迹" : "Travel Gallery");

      marquee.querySelectorAll(".travel-marquee__card").forEach(function (card) {
        var text = getCaption(card, zh);
        var capEl = card.querySelector(".travel-marquee__caption");
        if (capEl) capEl.textContent = text;
        card.setAttribute("aria-label", text);
      });

      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
        toggleBtn.setAttribute(
          "aria-label",
          paused ? (zh ? "继续滚动" : "Resume gallery") : (zh ? "暂停滚动" : "Pause gallery")
        );
      }
      if (toggleText) {
        toggleText.textContent = paused ? (zh ? "播放" : "Play") : (zh ? "暂停" : "Pause");
      }

      if (lightbox && !lightbox.hidden && cards[lbIndex] && lbCaption) {
        lbCaption.textContent = getCaption(cards[lbIndex], zh);
      }
      if (lbClose) lbClose.setAttribute("aria-label", zh ? "关闭" : "Close");
      if (lbPrev) lbPrev.setAttribute("aria-label", zh ? "上一张" : "Previous photo");
      if (lbNext) lbNext.setAttribute("aria-label", zh ? "下一张" : "Next photo");
    }

    function applyPauseState() {
      marquee.classList.toggle("is-paused", paused);
      syncCaptions();
    }

    function openLightbox(index) {
      if (!lightbox || !lbImg || !lbCaption) return;
      lbIndex = ((index % cards.length) + cards.length) % cards.length;
      var card = cards[lbIndex];
      var img = card.querySelector("img");
      if (!img) return;
      lbImg.src = img.getAttribute("src") || "";
      lbImg.alt = img.getAttribute("alt") || "";
      lbCaption.textContent = getCaption(card, isChinese());
      lightbox.hidden = false;
      marquee.classList.add("is-paused");
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      marquee.classList.toggle("is-paused", paused);
    }

    marquee.addEventListener("click", function (event) {
      var card = event.target.closest ? event.target.closest(".travel-marquee__card") : null;
      if (!card) return;
      var idx = parseInt(card.getAttribute("data-index") || "0", 10);
      openLightbox(isNaN(idx) ? 0 : idx);
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        paused = !paused;
        applyPauseState();
      });
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { openLightbox(lbIndex - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { openLightbox(lbIndex + 1); });
    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", function (event) {
      if (!lightbox || lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      else if (event.key === "ArrowLeft") openLightbox(lbIndex - 1);
      else if (event.key === "ArrowRight") openLightbox(lbIndex + 1);
    });

    document.addEventListener("site-language-change", syncCaptions);

    applyPauseState();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
}());
