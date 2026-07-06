// document.addEventListener("DOMContentLoaded", () => {
//   const menuButton = document.querySelector(".menu-button");
//   const headerMenu = document.querySelector(".header-menu");
//   const navLinks = document.querySelectorAll(".nav-menu a");
//   const water = document.getElementById("water");

//   let isOpen = false;
//   const waterDuration = 600; // match your CSS animation duration in ms

//   menuButton.addEventListener("click", () => {
//     isOpen = !isOpen;

//     if (isOpen) {
//       // Start water fill
//       water.classList.remove("drain");
//       water.classList.add("fill");

//       // Wait for water fill before opening menu
//       setTimeout(() => {
//         headerMenu.classList.add("open");
//       }, waterDuration);

//       menuButton.textContent = "CLOSE";
//       menuButton.classList.add("open");
//     } else {
//       // Close menu first
//       headerMenu.classList.remove("open");

//       // Start water drain
//       water.classList.remove("fill");
//       water.classList.add("drain");

//       menuButton.textContent = "MENU";
//       menuButton.classList.remove("open");
//     }
//   });

//   // Close menu when clicking nav links
//   navLinks.forEach(link => {
//     link.addEventListener("click", () => {
//       isOpen = false;
//       headerMenu.classList.remove("open");
//       water.classList.remove("fill");
//       water.classList.add("drain");
//       menuButton.textContent = "MENU";
//       menuButton.classList.remove("open");
//     });
//   });
// });




// // Run animation on page load and while scrolling
// window.addEventListener("load", animateOnScroll);
// window.addEventListener("scroll", animateOnScroll);

// function animateOnScroll() {
//   const items = document.querySelectorAll(".circle-container, .en-text, .jp-text, .en-text-tab, .jp-text-tab, .contact-circle-container");

//   items.forEach((item, i) => {
//     const position = item.getBoundingClientRect();
//     const isVisible = position.top < window.innerHeight && position.bottom > 0;

//     if (isVisible) {
//       // Add "visible" with delay so items fade in like a wave
//       if (!item.classList.contains("visible")) {
//         setTimeout(() => {
//           item.classList.add("visible");
//         }, i * 40);
//       }
//     } else {
//       // Remove the class when out of view (so animation can repeat)
//       item.classList.remove("visible");
//     }
//   });
// }


$(document).ready(function() {
  const $menuButton = $(".menu-button");
  const $headerMenu = $(".header-menu");
  const $navLinks = $(".nav-menu a");
  const $water = $("#water");

  let isOpen = false;
  const waterDuration = 600; // match your CSS animation duration in ms

  $menuButton.on("click", function() {
    isOpen = !isOpen;

    if (isOpen) {
      // Start water fill
      $water.removeClass("drain").addClass("fill");

      // Wait for water fill before opening menu
      setTimeout(() => {
        $headerMenu.addClass("open");
      }, waterDuration);

      $menuButton.text("CLOSE").addClass("open");
    } else {
      // Close menu first
      $headerMenu.removeClass("open");

      // Start water drain
      $water.removeClass("fill").addClass("drain");

      $menuButton.text("MENU").removeClass("open");
    }
  });

  // Close menu when clicking nav links
  $navLinks.on("click", function() {
    isOpen = false;
    $headerMenu.removeClass("open");
    $water.removeClass("fill").addClass("drain");
    $menuButton.text("MENU").removeClass("open");
  });

  // Run animation on page load and while scrolling
  $(window).on("load scroll", function() {
    const $items = $(".circle-container, .en-text, .jp-text, .en-text-tab, .jp-text-tab, .contact-circle-container");

    $items.each(function(i) {
      const $item = $(this);
      const position = this.getBoundingClientRect();
      const isVisible = position.top < window.innerHeight && position.bottom > 0;

      if (isVisible) {
        // Add "visible" with delay so items fade in like a wave
        if (!$item.hasClass("visible")) {
          setTimeout(() => {
            $item.addClass("visible");
          }, i * 40);
        }
      } else {
        // Remove the class when out of view (so animation can repeat)
        $item.removeClass("visible");
      }
    });
  });
});













