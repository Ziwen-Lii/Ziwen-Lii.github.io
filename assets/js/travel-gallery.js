(function () {
  "use strict";

  var AUTOPLAY_MS = 4000;

  function initialize() {
    var gallery = document.querySelector(".travel-gallery");
    if (!gallery) return;

    var stage = gallery.querySelector(".travel-gallery__stage");
    var slides = Array.prototype.slice.call(gallery.querySelectorAll(".travel-gallery__slide"));
    var thumbs = Array.prototype.slice.call(gallery.querySelectorAll(".travel-gallery__thumb"));
    var captionEl = gallery.querySelector(".travel-gallery__caption");
    var counterEl = gallery.querySelector(".travel-gallery__counter");
    var prevBtn = gallery.querySelector(".travel-gallery__nav--prev");
    var nextBtn = gallery.querySelector(".travel-gallery__nav--next");
    var toggleBtn = gallery.querySelector(".travel-gallery__toggle");
    var toggleTextEl = gallery.querySelector(".travel-gallery__toggle-text");
    var thumbsWrap = gallery.querySelector(".travel-gallery__thumbs");

    if (!slides.length) return;

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var activeIndex = 0;
    var paused = !!reduceMotion;
    var hovered = false;
    var focused = false;
    var timerId = null;
    var touchStartX = null;

    function isChinese() {
      return document.body.getAttribute("data-language") === "zh";
    }

    function formatCounter(index) {
      var num = index + 1;
      var total = slides.length;
      return (num < 10 ? "0" + num : String(num)) + " / " + (total < 10 ? "0" + total : String(total));
    }

    function slideCaption(slide, zh) {
      return slide.getAttribute(zh ? "data-caption-zh" : "data-caption-en") || "";
    }

    function syncLabels() {
      var zh = isChinese();
      var currentCaption = slideCaption(slides[activeIndex], zh);

      if (captionEl) captionEl.textContent = currentCaption;
      if (counterEl) counterEl.textContent = formatCounter(activeIndex);

      gallery.setAttribute("aria-label", zh ? "旅行足迹" : "Travel Gallery");
      if (prevBtn) prevBtn.setAttribute("aria-label", zh ? "上一张照片" : "Previous photo");
      if (nextBtn) nextBtn.setAttribute("aria-label", zh ? "下一张照片" : "Next photo");
      if (thumbsWrap) thumbsWrap.setAttribute("aria-label", zh ? "选择旅行照片" : "Select travel photo");

      thumbs.forEach(function (thumb, idx) {
        if (slides[idx]) {
          thumb.setAttribute("aria-label", slideCaption(slides[idx], zh));
        }
      });

      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
        toggleBtn.setAttribute(
          "aria-label",
          paused ? (zh ? "继续轮播" : "Resume slideshow") : (zh ? "暂停轮播" : "Pause slideshow")
        );
      }
      if (toggleTextEl) {
        toggleTextEl.textContent = paused ? (zh ? "播放" : "Play") : (zh ? "暂停" : "Pause");
      }
    }

    function clearTimer() {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    }

    function scheduleNext() {
      clearTimer();
      if (paused || hovered || focused || document.hidden || slides.length < 2) return;
      timerId = window.setTimeout(function () {
        goTo(activeIndex + 1);
      }, AUTOPLAY_MS);
    }

    function goTo(index) {
      var nextIndex = ((index % slides.length) + slides.length) % slides.length;
      if (nextIndex === activeIndex) {
        scheduleNext();
        return;
      }

      slides[activeIndex].classList.remove("is-active");
      slides[activeIndex].setAttribute("aria-hidden", "true");
      if (thumbs[activeIndex]) {
        thumbs[activeIndex].classList.remove("is-active");
        thumbs[activeIndex].setAttribute("aria-selected", "false");
      }

      activeIndex = nextIndex;

      slides[activeIndex].classList.add("is-active");
      slides[activeIndex].setAttribute("aria-hidden", "false");
      if (thumbs[activeIndex]) {
        thumbs[activeIndex].classList.add("is-active");
        thumbs[activeIndex].setAttribute("aria-selected", "true");
      }

      syncLabels();
      scheduleNext();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(activeIndex + 1);
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        paused = !paused;
        syncLabels();
        scheduleNext();
      });
    }

    thumbs.forEach(function (thumb, idx) {
      thumb.addEventListener("click", function () {
        goTo(idx);
      });
    });

    gallery.addEventListener("mouseenter", function () {
      hovered = true;
      clearTimer();
    });

    gallery.addEventListener("mouseleave", function () {
      hovered = false;
      scheduleNext();
    });

    gallery.addEventListener("focusin", function (event) {
      try {
        focused = !!(event.target && event.target.matches && event.target.matches(":focus-visible"));
      } catch (error) {
        focused = false;
      }
      if (focused) clearTimer();
    });

    gallery.addEventListener("focusout", function (event) {
      if (!event.relatedTarget || !gallery.contains(event.relatedTarget)) {
        focused = false;
        scheduleNext();
      }
    });

    gallery.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(activeIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(activeIndex + 1);
      }
    });

    if (stage) {
      stage.addEventListener("touchstart", function (event) {
        if (event.touches && event.touches.length === 1) {
          touchStartX = event.touches[0].clientX;
        }
      }, { passive: true });

      stage.addEventListener("touchend", function (event) {
        if (touchStartX === null || !event.changedTouches || !event.changedTouches.length) return;
        var deltaX = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(deltaX) >= 40) {
          goTo(deltaX > 0 ? activeIndex - 1 : activeIndex + 1);
        }
      }, { passive: true });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        clearTimer();
      } else {
        scheduleNext();
      }
    });

    document.addEventListener("site-language-change", function () {
      syncLabels();
    });

    syncLabels();
    scheduleNext();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
}());
