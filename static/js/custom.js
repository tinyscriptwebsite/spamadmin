$(document).on("click", ".sidebar-link-item.has-submenu", function () {
  if ($(this).hasClass("active")) {
    $(this).removeClass("active");
    $(this).find(".sidebar-link-item-submenu-holder").slideUp(300);
  } else {
    $(".sidebar-link-item.has-submenu").removeClass("active");
    $(".sidebar-link-item-submenu-holder").slideUp(300);
    $(this).addClass("active");
    $(this).find(".sidebar-link-item-submenu-holder").slideDown(300);
  }
});
function textareaautosize() {
  var textareaelem = $(".textareaautoresize");
  textareaelem.each(function () {
    $(this).attr("rows", 1);
    resize($(this));
  });
  textareaelem.on("input", function () {
    resize($(this));
  });
  function resize($text) {
    $text.css("height", "30px");
    $text.css("height", $text[0].scrollHeight + "px");
  }
}
textareaautosize();

function textareaautosize2() {
  var textareaelem2 = $(".textareaautoresize2");
  textareaelem2.each(function () {
    $(this).attr("rows", 1);
    resize2($(this));
  });
  textareaelem2.on("input", function () {
    resize2($(this));
  });
  function resize2($text2) {
    $text2.css("height", "42px");
    $text2.css("height", $text2[0].scrollHeight + "px");
  }
}
textareaautosize2();

// support chat
$(document).on("click", ".scph-closer", function () {
  $(".support-chat-opener").parent(".sidebar-link-item").removeClass("active");
  $(".support-chat-popup").removeClass("active");
});
$(document).on("click", ".support-chat-opener", function (event) {
  event.stopPropagation();
  if ($(this).parent(".sidebar-link-item").hasClass("active")) {
    $(".scph-closer").trigger("click");
  } else {
    $(this).parent(".sidebar-link-item").addClass("active");
    $(".support-chat-popup").addClass("active");
  }
});
$(document).on("click", ".support-chat-popup", function (event) {
  event.stopPropagation();
});
$(document).on("click", function () {
  if ($(".support-chat-popup").hasClass("active")) {
    $(".scph-closer").trigger("click");
  }
});

function customscrollbar() {
  if ($(".support-chat-popup-body").length) {
    scrollbar = Scrollbar.init(
      document.querySelector(".support-chat-popup-body"),
      {
        // damping: 0.1,
      }
    );
    setTimeout(function () {
      scrollbar.update();
      const scrollHeight = scrollbar.contentEl.scrollHeight;
      scrollbar.scrollTo(0, scrollHeight, 500);
    }, 150);
  }
}
customscrollbar();

// notification slider
$(document).on("click", ".noti-opener", function (event) {
  event.stopPropagation();
  $(".crm-right-area").addClass("overflow-hidden");
  $(".noti-slider").addClass("active");
  $("body").append("<div class='backdrop'></div>");
});
$(document).on("click", ".noti-closer", function () {
  $(".crm-right-area").removeClass("overflow-hidden");
  $(".noti-slider").removeClass("active");
  $(".backdrop").fadeOut();
  setTimeout(() => {
    $(".backdrop").remove();
  }, 300);
});
$(document).on("click", ".noti-slider", function (event) {
  event.stopPropagation();
});
$(document).on("click", function () {
  if ($(".noti-slider").hasClass("active")) {
    $(".noti-closer").trigger("click");
  }
});
