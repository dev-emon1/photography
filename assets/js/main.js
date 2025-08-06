// jQuery for smooth submenu fade in/out and responsive navbar
$(function () {
  // For desktop hover
  $(".menu-item.has-submenu").hover(
    function () {
      if (window.innerWidth >= 1200) {
        $(this).addClass("submenu-open");
        $(this).find(".submenu").stop(true, true).fadeIn(200);
      }
    },
    function () {
      if (window.innerWidth >= 1200) {
        $(this).removeClass("submenu-open");
        $(this).find(".submenu").stop(true, true).fadeOut(200);
      }
    }
  );
  // For accessibility: show submenu on focus
  $(".menu-item.has-submenu > a").on("focus", function () {
    if (window.innerWidth >= 1200) {
      $(this).parent().addClass("submenu-open");
      $(this).siblings(".submenu").stop(true, true).fadeIn(200);
    }
  });
  $(".menu-item.has-submenu > a").on("blur", function () {
    if (window.innerWidth >= 1200) {
      $(this).parent().removeClass("submenu-open");
      $(this).siblings(".submenu").stop(true, true).fadeOut(200);
    }
  });

  // Responsive Navbar Toggle
  $(".navbar-toggle").on("click", function (e) {
    e.stopPropagation();
    $(".main-menu").toggleClass("open");
    $("body").toggleClass("nav-open");
    $(this).toggleClass("active");
  });

  // Hide menu on outside click (mobile only)
  $(document).on("click", function (e) {
    if (
      window.innerWidth < 1200 &&
      $(".main-menu").hasClass("open") &&
      !$(e.target).closest(".main-menu, .navbar-toggle").length
    ) {
      $(".main-menu").removeClass("open");
      $("body").removeClass("nav-open");
      $(".navbar-toggle").removeClass("active");
    }
  });

  // Submenu toggle for mobile
  $(".menu-item.has-submenu > a").on("click", function (e) {
    if (window.innerWidth < 1200) {
      e.preventDefault();
      var $submenu = $(this).siblings(".submenu");
      if ($submenu.is(":visible")) {
        $submenu.slideUp(200);
        $(this).parent().removeClass("submenu-open");
      } else {
        $(".submenu:visible").slideUp(200);
        $(".menu-item").removeClass("submenu-open");
        $submenu.slideDown(200);
        $(this).parent().addClass("submenu-open");
      }
    }
  });

  // Sticky header with shadow on scroll
  var $header = $(".global-header");
  $(window).on("scroll", function () {
    if ($(window).scrollTop() > 10) {
      $header.addClass("sticky shadow-sm");
    } else {
      $header.removeClass("sticky shadow-sm");
    }
  });
});

// Highlight active menu link based on current page
$(function () {
  var path = window.location.pathname.split("/").pop();
  if (path === "" || path === "index.html") path = "index.html";
  $(".menu-list a").each(function () {
    var href = $(this).attr("href");
    if (href === path) {
      $(this).addClass("active");
      // If submenu, also highlight parent
      $(this).closest(".has-submenu").children("a").addClass("active");
    }
  });
});

var swiperFirstRow = new Swiper(".first-row", {
  slidesPerView: 3,
  spaceBetween: 15,
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  speed: 800,
});

// Second row slider (right to left)
var swiperSecondRow = new Swiper(".second-row", {
  slidesPerView: 3,
  spaceBetween: 15,
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
    reverseDirection: true,
  },
  speed: 800,
});

// Counter Up
$(document).ready(function () {
  $(".counter").counterUp({
    delay: 20, // Delay in milliseconds between each count
    time: 2000, // Total duration of animation in milliseconds
  });
});

// Testimonials Swiper
var testimonialsSwiper = new Swiper(".testimonialsSwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  speed: 800,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 1,
      spaceBetween: 40,
    },
    1024: {
      slidesPerView: 1,
      spaceBetween: 50,
    },
  },
  effect: "slide",
  grabCursor: true,
});

// select input
const select = document.getElementById("select-service");

function updateSelectColor() {
  if (select.value === "") {
    select.classList.add("placeholder-selected");
  } else {
    select.classList.remove("placeholder-selected");
  }
}

// Initial load
updateSelectColor();

// On change
select.addEventListener("change", updateSelectColor);
