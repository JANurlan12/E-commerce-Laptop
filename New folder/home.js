// Үндсэн хэсгүүд:

// Header Section - Цэс, mobile menu

// Cart Menu - Сагсны функционал

// Scroll Animations - Бүх section animation

// Wishlist Functionality - Дуртай бүтээгдэхүүн нэмэх

// Product Overlay - Бүтээгдэхүүн hover эффект

// News Modal - Мэдээний modal систем

// Shopping Cart - Сагсны тоолуур

// Utility Functions - Нэмэлт функцууд

//Header Section

const navOpen = document.querySelector(".mobile-open-btn");
const navClose = document.querySelector(".mobile-close-btn");
const primaryNavigation = document.getElementById("primary-navigation");

navOpen.addEventListener("click", () => {
  const visibility = primaryNavigation.getAttribute("data-visible");

  if (visibility === "false") {
    primaryNavigation.setAttribute("data-visible", true);
    navClose.setAttribute("data-visible", true);
  } else {
    primaryNavigation.setAttribute("data-visible", false);
    navClose.setAttribute("data-visible", false);
  }
});
// gargah heseg
navClose.addEventListener("click", () => {
  const visibility = primaryNavigation.getAttribute("data-visible");

  if (visibility === "true") {
    primaryNavigation.setAttribute("data-visible", false);
    navClose.setAttribute("data-visible", false);
  }
});

//========Cart Menu=========

const shoppingBag = document.getElementById("cart-box");
const CartItem = document.getElementById("cart-icon");
const crossBtn = document.getElementById("cross-btn");

shoppingBag.addEventListener("click", () => {
  const showCart = CartItem.getAttribute("data-visible");

  if (showCart === "false") {
    CartItem.setAttribute("data-visible", true);
  } else {
    CartItem.setAttribute("data-visible", false);
  }
});

crossBtn.addEventListener("click", () => {
  const showCart = CartItem.getAttribute("data-visible");

  if (showCart === "true") {
    CartItem.setAttribute("data-visible", false);
  }
});

// ============ SCROLL ANIMATIONS ============

// Scroll animations for all sections
function initScrollAnimations() {
  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");

          // Service items animation
          if (entry.target.classList.contains("service-section")) {
            animateServiceItems(entry.target);
          }

          // Product items animation
          if (entry.target.classList.contains("product-section")) {
            animateProductItems(entry.target);
          }

          // Feature section animation
          if (entry.target.classList.contains("feature-section")) {
            animateFeatureSection(entry.target);
          }

          // Best seller animation
          if (entry.target.classList.contains("best-Seller")) {
            animateBestSeller(entry.target);
          }

          // News section animation
          if (entry.target.classList.contains("recent-news-section")) {
            // animateNewsItems(entry.target);
          }
        } else {
          // Scroll буцахад animation дахин ажиллах
          entry.target.classList.remove("in-view");

          // Service items reset
          if (entry.target.classList.contains("service-section")) {
            resetServiceItems(entry.target);
          }

          // Product items reset
          if (entry.target.classList.contains("product-section")) {
            resetProductItems(entry.target);
          }

          // Best seller reset
          if (entry.target.classList.contains("best-Seller")) {
            resetBestSeller(entry.target);
          }
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  sections.forEach((section) => {
    observer.observe(section);
  });
}

// Service items animation
function animateServiceItems(section) {
  const services = section.querySelectorAll(".service");
  services.forEach((service, index) => {
    service.style.animationDelay = `${index * 0.2}s`;
    service.classList.add("slide-in-up");
  });
}

// Service items reset
function resetServiceItems(section) {
  const services = section.querySelectorAll(".service");
  services.forEach((service) => {
    service.classList.remove("slide-in-up");
    service.style.animationDelay = "";
  });
}

// Product items animation
function animateProductItems(section) {
  const products = section.querySelectorAll(".category");
  products.forEach((product, index) => {
    product.style.animationDelay = `${index * 0.1}s`;
    product.classList.add("slide-in-up");
  });
}

// Product items reset
function resetProductItems(section) {
  const products = section.querySelectorAll(".category");
  products.forEach((product) => {
    product.classList.remove("slide-in-up");
    product.style.animationDelay = "";
  });
}

// Feature section animation
function animateFeatureSection(section) {
  const elements = section.querySelectorAll(".feature-content, .feature-image");
  elements.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.3}s`;
    element.classList.add("fade-in-up");
  });
}

// Best seller animation
function animateBestSeller(section) {
  const products = section.querySelectorAll(".product-card");
  products.forEach((product, index) => {
    product.style.animationDelay = `${index * 0.15}s`;
    product.classList.add("slide-in-up");
  });
}

// Best seller reset
function resetBestSeller(section) {
  const products = section.querySelectorAll(".product-card");
  products.forEach((product) => {
    product.classList.remove("slide-in-up");
    product.style.animationDelay = "";
  });
}

// News items animation
function animateNewsItems(section) {
  const newsCards = section.querySelectorAll(".news-card");
  newsCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
    card.classList.add("slide-in-up");
  });
}

// ============ WISHLIST FUNCTIONALITY ============

// Wishlist functionality
function initWishlist() {
  const wishlistBtns = document.querySelectorAll(".wishlist-btn, .cart-btn");

  wishlistBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      this.classList.toggle("active");

      if (this.classList.contains("active")) {
        if (this.classList.contains("wishlist-btn")) {
          this.innerHTML = '<i class="uil uil-heart"></i>';
        }
        // Add to wishlist/cart logic here
        console.log("Added to favorites/cart");
      } else {
        if (this.classList.contains("wishlist-btn")) {
          this.innerHTML = '<i class="uil uil-heart-alt"></i>';
        }
        // Remove from wishlist/cart logic here
        console.log("Removed from favorites/cart");
      }
    });
  });
}

// ============ PRODUCT OVERLAY FUNCTIONALITY ============

// Product overlay functionality
function initProductOverlay() {
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      console.log(
        "Hovering product:",
        this.querySelector(".product-name").textContent
      );
    });

    card.addEventListener("mouseleave", function () {
      console.log(
        "Leaving product:",
        this.querySelector(".product-name").textContent
      );
    });
  });
}

// ============ NEWS MODAL FUNCTIONALITY ============

// ==================== NEWS CAROUSEL JAVASCRIPT - IMPROVED ====================

// News Carousel functionality
function initNewsCarousel() {
  const carouselTrack = document.querySelector(".news-track");
  const prevBtn = document.querySelector(".carousel-btn.prev");
  const nextBtn = document.querySelector(".carousel-btn.next");
  const dotsContainer = document.querySelector(".carousel-dots");
  const autoPlayToggle = document.querySelector(".auto-play-toggle");

  if (!carouselTrack) return;

  const newsCards = document.querySelectorAll(".news-card");
  const cardCount = newsCards.length;
  let cardsPerView = getCardsPerView();
  let currentIndex = 0;
  let autoPlayInterval;
  let isAutoPlay = true;

  // Create dots
  function createDots() {
    if (!dotsContainer) return;

    dotsContainer.innerHTML = "";
    const dotCount = Math.ceil(cardCount / cardsPerView);

    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement("button");
      dot.className = "carousel-dot";
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  // Get cards per view based on screen size
  function getCardsPerView() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  // Update carousel position
  function updateCarousel() {
    if (newsCards.length === 0) return;

    const cardWidth = newsCards[0].offsetWidth + 24; // card width + gap (багасгасан)
    const translateX = -currentIndex * cardWidth;
    carouselTrack.style.transform = `translateX(${translateX}px)`;

    // Update dots
    const dots = document.querySelectorAll(".carousel-dot");
    dots.forEach((dot, index) => {
      dot.classList.toggle(
        "active",
        index === Math.floor(currentIndex / cardsPerView)
      );
    });

    // Update button states
    if (prevBtn) {
      prevBtn.disabled = currentIndex === 0;
    }
    if (nextBtn) {
      nextBtn.disabled = currentIndex >= cardCount - cardsPerView;
    }
  }

  // Go to specific slide
  function goToSlide(index) {
    currentIndex = index * cardsPerView;
    updateCarousel();
  }

  // Next slide - УДААШРУУЛСАН
  function nextSlide() {
    if (currentIndex < cardCount - cardsPerView) {
      currentIndex += cardsPerView;
    } else {
      currentIndex = 0; // Loop to start
    }
    updateCarousel();
  }

  // Previous slide - УДААШРУУЛСАН
  function prevSlide() {
    if (currentIndex > 0) {
      currentIndex -= cardsPerView;
    } else {
      currentIndex = Math.floor((cardCount - 1) / cardsPerView) * cardsPerView;
    }
    updateCarousel();
  }

  // Auto-play functionality - УДААШРУУЛСАН
  function startAutoPlay() {
    if (isAutoPlay) {
      autoPlayInterval = setInterval(nextSlide, 8000); // 8 секунд болгосон
    }
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  // Toggle auto-play
  function toggleAutoPlay() {
    isAutoPlay = !isAutoPlay;
    if (autoPlayToggle) {
      autoPlayToggle.classList.toggle("active", isAutoPlay);
    }

    if (isAutoPlay) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }
  }

  // Event listeners
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stopAutoPlay();
      prevSlide();
      if (isAutoPlay) setTimeout(startAutoPlay, 12000);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stopAutoPlay();
      nextSlide();
      if (isAutoPlay) setTimeout(startAutoPlay, 12000);
    });
  }

  if (autoPlayToggle) {
    autoPlayToggle.addEventListener("click", toggleAutoPlay);
  }

  // Touch/swipe support
  let startX = 0;
  let isDragging = false;

  carouselTrack.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
    stopAutoPlay();
  });

  carouselTrack.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = startX - currentX;

    // Хазайлтыг харуулах
    if (Math.abs(diff) > 10) {
      carouselTrack.style.transform = `translateX(calc(-${
        currentIndex * (newsCards[0].offsetWidth + 24)
      }px - ${diff * 0.5}px))`;
    }
  });

  carouselTrack.addEventListener("touchend", (e) => {
    if (!isDragging) return;
    isDragging = false;

    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    const swipeThreshold = 50;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    } else {
      // Reset position
      updateCarousel();
    }

    if (isAutoPlay) setTimeout(startAutoPlay, 8000);
  });

  // Initialize
  createDots();
  updateCarousel();
  startAutoPlay();

  // Handle resize
  window.addEventListener("resize", () => {
    const newCardsPerView = getCardsPerView();
    if (newCardsPerView !== cardsPerView) {
      cardsPerView = newCardsPerView;
      currentIndex = 0;
      createDots();
      updateCarousel();
    }
  });
}

// Initialize when page loads
document.addEventListener("DOMContentLoaded", function () {
  initNewsCarousel();
});

// ============ SHOPPING CART FUNCTIONALITY ============

// Shopping cart functionality
function initShoppingCart() {
  const addToCartButtons = document.querySelectorAll(
    ".buy-btn, .action-btn.cart-btn"
  );
  const cartCount = document.querySelector(".cart-count");

  let cartItems = 0;

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      cartItems++;

      if (cartCount) {
        cartCount.textContent = cartItems;
      }

      // Cart animation
      this.style.transform = "scale(0.9)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 150);

      console.log("Product added to cart. Total items:", cartItems);
    });
  });
}

// ============ INITIALIZE ALL FUNCTIONALITIES ============

// Initialize when page loads
document.addEventListener("DOMContentLoaded", function () {
  initScrollAnimations();
  initWishlist();
  initProductOverlay();
  initNewsModal();
  initShoppingCart();

  console.log("All JavaScript functionalities initialized successfully!");
});

// ============ UTILITY FUNCTIONS ============

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Smooth scroll to section
function smoothScrollTo(target) {
  const element = document.querySelector(target);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Mobile menu close when clicking on links
function initMobileMenuClose() {
  const navLinks = document.querySelectorAll(".primary-navigation a");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        primaryNavigation.setAttribute("data-visible", "false");
        navClose.setAttribute("data-visible", "false");
      }
    });
  });
}

// Initialize mobile menu close
document.addEventListener("DOMContentLoaded", function () {
  initMobileMenuClose();
});

// ==================== SCROLL ANIMATIONS JAVASCRIPT ====================

// ==================== SCROLL ANIMATIONS JAVASCRIPT ====================

// Scroll animations for all sections
function initScrollAnimations() {
  const sections = document.querySelectorAll("section");
  const heroSection = document.querySelector(".hero-section");
  const brands = document.querySelector(".brands");
  const footer = document.querySelector(".footer");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");

          // Service items animation
          if (entry.target.classList.contains("service-section")) {
            animateServiceItems(entry.target);
          }

          // Product items animation
          if (entry.target.classList.contains("product-section")) {
            animateProductItems(entry.target);
          }

          // Feature section animation
          if (entry.target.classList.contains("feature-section")) {
            animateFeatureSection(entry.target);
          }

          // Best seller animation
          if (entry.target.classList.contains("best-Seller")) {
            animateBestSeller(entry.target);
          }

          // News section animation
          if (entry.target.classList.contains("recent-news-section")) {
            animateNewsSection(entry.target);
          }
        } else {
          // Дахин гарч ирэхэд бэлтгэх - animation классуудыг хадгална
          entry.target.classList.remove("in-view");

          // Дахин гарч ирэхэд animation сэргээх
          if (entry.target.classList.contains("service-section")) {
            resetServiceItems(entry.target);
          }
          if (entry.target.classList.contains("product-section")) {
            resetProductItems(entry.target);
          }
          if (entry.target.classList.contains("best-Seller")) {
            resetBestSeller(entry.target);
          }
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -10px 0px",
    }
  );

  // Observe all sections
  sections.forEach((section) => {
    observer.observe(section);
  });

  // Observe additional elements
  if (heroSection) observer.observe(heroSection);
  if (brands) observer.observe(brands);
  if (footer) observer.observe(footer);
}

// Service items animation
function animateServiceItems(section) {
  const services = section.querySelectorAll(".service");
  services.forEach((service, index) => {
    service.style.transitionDelay = `${index * 0.2}s`;
    service.classList.add("slide-in-up");
  });
}

// Service items reset
function resetServiceItems(section) {
  const services = section.querySelectorAll(".service");
  services.forEach((service) => {
    service.classList.remove("slide-in-up");
    service.style.transitionDelay = "";
  });
}

// Product items animation
function animateProductItems(section) {
  const products = section.querySelectorAll(".category");
  products.forEach((product, index) => {
    product.style.transitionDelay = `${index * 0.1}s`;
    product.classList.add("slide-in-up");
  });
}

// Product items reset
function resetProductItems(section) {
  const products = section.querySelectorAll(".category");
  products.forEach((product) => {
    product.classList.remove("slide-in-up");
    product.style.transitionDelay = "";
  });
}

// Feature section animation
function animateFeatureSection(section) {
  const elements = section.querySelectorAll(".feature-content, .feature-image");
  elements.forEach((element, index) => {
    element.style.transitionDelay = `${index * 0.3}s`;
    element.classList.add("fade-in-up");
  });
}

// Best seller animation
function animateBestSeller(section) {
  const products = section.querySelectorAll(".product-card");
  products.forEach((product, index) => {
    product.style.transitionDelay = `${index * 0.15}s`;
    product.classList.add("scale-in");
  });
}

// Best seller reset
function resetBestSeller(section) {
  const products = section.querySelectorAll(".product-card");
  products.forEach((product) => {
    product.classList.remove("scale-in");
    product.style.transitionDelay = "";
  });
}

// News section animation
function animateNewsSection(section) {
  const sectionHeader = section.querySelector(".section-header");
  if (sectionHeader) {
    sectionHeader.classList.add("fade-in-up");
  }
}

// Initialize scroll animations when page loads
document.addEventListener("DOMContentLoaded", function () {
  initScrollAnimations();

  // Hero section animation - immediately show
  setTimeout(() => {
    const heroSection = document.querySelector(".hero-section");
    if (heroSection) {
      heroSection.classList.add("in-view");
    }
  }, 100);
});

// Smooth scroll behavior
document.addEventListener("DOMContentLoaded", function () {
  // Add smooth scrolling to all links
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Дахин animation үзүүлэх
        setTimeout(() => {
          targetElement.classList.add("in-view");
        }, 600);
      }
    });
  });
});

// Scroll дахин animation үзүүлэх
function reanimateOnScroll() {
  let lastScrollTop = 0;

  window.addEventListener(
    "scroll",
    function () {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const scrollDirection = scrollTop > lastScrollTop ? "down" : "up";

      // Дээш гүйлгэх үед дахин animation үзүүлэх
      if (scrollDirection === "up") {
        const sections = document.querySelectorAll("section");
        sections.forEach((section) => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          const windowHeight = window.innerHeight;

          // Section дэлгэцэн дээр харагдах үед
          if (
            scrollTop < sectionTop + sectionHeight - 100 &&
            scrollTop + windowHeight > sectionTop + 100
          ) {
            section.classList.add("in-view");
          }
        });
      }

      lastScrollTop = scrollTop;
    },
    { passive: true }
  );
}

// Initialize reanimation
document.addEventListener("DOMContentLoaded", reanimateOnScroll);

// ==================== NEWS CAROUSEL JAVASCRIPT ====================

// News Carousel functionality
function initNewsCarousel() {
  const carouselTrack = document.querySelector(".news-track");
  const prevBtn = document.querySelector(".carousel-btn.prev");
  const nextBtn = document.querySelector(".carousel-btn.next");
  const dotsContainer = document.querySelector(".carousel-dots");
  const autoPlayToggle = document.querySelector(".auto-play-toggle");

  if (!carouselTrack) return;

  const newsCards = document.querySelectorAll(".news-card");
  const cardCount = newsCards.length;
  let cardsPerView = getCardsPerView();
  let currentIndex = 0;
  let autoPlayInterval;
  let isAutoPlay = true;

  // Create dots
  function createDots() {
    if (!dotsContainer) return;

    dotsContainer.innerHTML = "";
    const dotCount = Math.ceil(cardCount / cardsPerView);

    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement("button");
      dot.className = "carousel-dot";
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  // Get cards per view based on screen size
  function getCardsPerView() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  // Update carousel position
  function updateCarousel() {
    if (newsCards.length === 0) return;

    const cardWidth = newsCards[0].offsetWidth + 24;
    const translateX = -currentIndex * cardWidth;
    carouselTrack.style.transform = `translateX(${translateX}px)`;

    // Update dots
    const dots = document.querySelectorAll(".carousel-dot");
    dots.forEach((dot, index) => {
      dot.classList.toggle(
        "active",
        index === Math.floor(currentIndex / cardsPerView)
      );
    });

    // Update button states
    if (prevBtn) {
      prevBtn.disabled = currentIndex === 0;
    }
    if (nextBtn) {
      nextBtn.disabled = currentIndex >= cardCount - cardsPerView;
    }
  }

  // Go to specific slide
  function goToSlide(index) {
    currentIndex = index * cardsPerView;
    updateCarousel();
  }

  // Next slide
  function nextSlide() {
    if (currentIndex < cardCount - cardsPerView) {
      currentIndex += cardsPerView;
    } else {
      currentIndex = 0;
    }
    updateCarousel();
  }

  // Previous slide
  function prevSlide() {
    if (currentIndex > 0) {
      currentIndex -= cardsPerView;
    } else {
      currentIndex = Math.floor((cardCount - 1) / cardsPerView) * cardsPerView;
    }
    updateCarousel();
  }

  // Auto-play functionality
  function startAutoPlay() {
    if (isAutoPlay) {
      autoPlayInterval = setInterval(nextSlide, 8000);
    }
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  // Toggle auto-play
  function toggleAutoPlay() {
    isAutoPlay = !isAutoPlay;
    if (autoPlayToggle) {
      autoPlayToggle.classList.toggle("active", isAutoPlay);
    }

    if (isAutoPlay) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }
  }

  // Event listeners
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stopAutoPlay();
      prevSlide();
      if (isAutoPlay) setTimeout(startAutoPlay, 12000);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stopAutoPlay();
      nextSlide();
      if (isAutoPlay) setTimeout(startAutoPlay, 12000);
    });
  }

  if (autoPlayToggle) {
    autoPlayToggle.addEventListener("click", toggleAutoPlay);
  }

  // Touch/swipe support
  let startX = 0;
  let isDragging = false;

  carouselTrack.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
    stopAutoPlay();
  });

  carouselTrack.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = startX - currentX;

    if (Math.abs(diff) > 10) {
      carouselTrack.style.transform = `translateX(calc(-${
        currentIndex * (newsCards[0].offsetWidth + 24)
      }px - ${diff * 0.5}px))`;
    }
  });

  carouselTrack.addEventListener("touchend", (e) => {
    if (!isDragging) return;
    isDragging = false;

    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    const swipeThreshold = 50;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    } else {
      updateCarousel();
    }

    if (isAutoPlay) setTimeout(startAutoPlay, 8000);
  });

  // Initialize
  createDots();
  updateCarousel();
  startAutoPlay();

  // Handle resize
  window.addEventListener("resize", () => {
    const newCardsPerView = getCardsPerView();
    if (newCardsPerView !== cardsPerView) {
      cardsPerView = newCardsPerView;
      currentIndex = 0;
      createDots();
      updateCarousel();
    }
  });
}

// Initialize when page loads
document.addEventListener("DOMContentLoaded", function () {
  initNewsCarousel();
});

// ==================== OTHER FUNCTIONALITIES ====================

// Shopping cart functionality
function initShoppingCart() {
  const addToCartButtons = document.querySelectorAll(
    ".buy-btn, .action-btn.cart-btn"
  );
  const cartCount = document.querySelector(".cart-count");

  let cartItems = 0;

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      cartItems++;

      if (cartCount) {
        cartCount.textContent = cartItems;
      }

      this.style.transform = "scale(0.9)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 150);
    });
  });
}

// Wishlist functionality
function initWishlist() {
  const wishlistBtns = document.querySelectorAll(".wishlist-btn, .cart-btn");

  wishlistBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      this.classList.toggle("active");

      if (this.classList.contains("active")) {
        if (this.classList.contains("wishlist-btn")) {
          this.innerHTML = '<i class="uil uil-heart"></i>';
        }
      } else {
        if (this.classList.contains("wishlist-btn")) {
          this.innerHTML = '<i class="uil uil-heart-alt"></i>';
        }
      }
    });
  });
}

// Initialize all functionalities
document.addEventListener("DOMContentLoaded", function () {
  initScrollAnimations();
  initNewsCarousel();
  initShoppingCart();
  initWishlist();
  reanimateOnScroll();
});

// ==================== SCROLL ANIMATIONS JAVASCRIPT END====================

