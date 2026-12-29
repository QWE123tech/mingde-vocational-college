/* =========================================================
   首页横幅轮播：三张图片按 3 秒间隔自动切换，切换用透明度过渡，
   下一张始终铺在原位置上，因此不会出现闪烁或空白帧
   ========================================================= */
var bannerSlides = document.querySelectorAll(".banner-slide");
var bannerDots = document.querySelectorAll(".banner-dots .dot");
var bannerTimer = null;
var currentIndex = 0;

function showSlide(index) {
  var i;
  for (i = 0; i < bannerSlides.length; i++) {
    bannerSlides[i].className = "banner-slide";
  }
  for (i = 0; i < bannerDots.length; i++) {
    bannerDots[i].className = "dot";
  }
  bannerSlides[index].className = "banner-slide active";
  bannerDots[index].className = "dot active";
  currentIndex = index;
}

function startBanner() {
  if (bannerSlides.length < 2) {
    return;
  }
  bannerTimer = setInterval(function () {
    var nextIndex = (currentIndex + 1) % bannerSlides.length;
    showSlide(nextIndex);
  }, 3000);
}

function stopBanner() {
  clearInterval(bannerTimer);
  bannerTimer = null;
}

/* 点击右下角小圆点手动切换，并重新计时 */
function bindDotClick() {
  var i;
  for (i = 0; i < bannerDots.length; i++) {
    bannerDots[i].onclick = function () {
      var index = parseInt(this.getAttribute("data-index"), 10);
      stopBanner();
      showSlide(index);
      startBanner();
    };
  }
}

/* 鼠标停在横幅上时暂停轮播，移开后继续，避免阅读时被打断 */
function bindBannerHover() {
  var banner = document.querySelector(".banner");
  if (!banner) {
    return;
  }
  banner.onmouseover = function () {
    stopBanner();
  };
  banner.onmouseout = function () {
    stopBanner();
    startBanner();
  };
}

/* =========================================================
   返回顶部：页面滚动超过 300 像素后显示按钮，点击平滑回到顶部
   ========================================================= */
var backToTopBtn = document.getElementById("backToTop");

function checkBackToTop() {
  if (!backToTopBtn) {
    return;
  }
  if (window.pageYOffset > 300) {
    backToTopBtn.className = "back-to-top show";
  } else {
    backToTopBtn.className = "back-to-top";
  }
}

function bindBackToTop() {
  if (!backToTopBtn) {
    return;
  }
  window.onscroll = function () {
    checkBackToTop();
  };
  backToTopBtn.onclick = function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
}

/* =========================================================
   留言表单：只有 contact.html 有表单，其他页面取不到元素时自动跳过
   ========================================================= */
function bindMessageForm() {
  var form = document.getElementById("messageForm");
  var tip = document.getElementById("formTip");
  if (!form) {
    return;
  }
  form.onsubmit = function (event) {
    event.preventDefault();
    var nameInput = document.getElementById("guestName");
    var messageInput = document.getElementById("guestMessage");
    var name = nameInput.value.replace(/^\s+|\s+$/g, "");
    var message = messageInput.value.replace(/^\s+|\s+$/g, "");
    if (name === "") {
      tip.innerHTML = "请先填写您的姓名。";
      nameInput.focus();
      return;
    }
    if (message.length < 5) {
      tip.innerHTML = "留言内容请不少于 5 个字。";
      messageInput.focus();
      return;
    }
    tip.innerHTML = "谢谢 " + name + "，您的留言已记录，我们会尽快回复。";
    form.reset();
  };
}

/* =========================================================
   页面载入后统一初始化
   ========================================================= */
window.onload = function () {
  bindDotClick();
  bindBannerHover();
  showSlide(0);
  startBanner();
  bindBackToTop();
  checkBackToTop();
  bindMessageForm();
};
