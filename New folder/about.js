// ==================== INTERACTIVE STATS COUNTER ====================
function initStatsCounter() {
  const statCards = document.querySelectorAll(".stat-card");

  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statCard = entry.target;
        const targetNumber = parseInt(statCard.getAttribute("data-target"));
        const numberElement = statCard.querySelector(".stat-number");

        animateCounter(numberElement, targetNumber);
        observer.unobserve(statCard);
      }
    });
  }, observerOptions);

  statCards.forEach((card) => {
    observer.observe(card);
  });
}

function animateCounter(element, target) {
  const duration = 2000; // 2 seconds
  const step = target / (duration / 16); // 60fps
  let current = 0;

  element.classList.add("animated");

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

// ==================== TESTIMONIALS CAROUSEL ====================
function initTestimonialsCarousel() {
  const track = document.querySelector(".testimonial-track");
  const cards = document.querySelectorAll(".testimonial-card");
  const dots = document.querySelectorAll(".carousel-dot");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  let currentIndex = 0;
  const cardWidth = cards[0].offsetWidth + 32; // card width + gap

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    // Update dots
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  }

  // Next button
  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % cards.length;
    updateCarousel();
  });

  // Previous button
  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    updateCarousel();
  });

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentIndex = index;
      updateCarousel();
    });
  });

  // Auto-play
  let autoPlayInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % cards.length;
    updateCarousel();
  }, 5000);

  // Pause auto-play on hover
  const carousel = document.querySelector(".testimonials-carousel");
  carousel.addEventListener("mouseenter", () => {
    clearInterval(autoPlayInterval);
  });

  carousel.addEventListener("mouseleave", () => {
    autoPlayInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % cards.length;
      updateCarousel();
    }, 5000);
  });
}

// ==================== INITIALIZE EVERYTHING ====================
document.addEventListener("DOMContentLoaded", function () {
  initStatsCounter();
  initTestimonialsCarousel();
});

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
  const sections = document.querySelectorAll("section");
  const animatedElements = document.querySelectorAll(
    ".slide-in-up, .slide-in-left, .slide-in-right, .scale-in, .fade-in, .rotate-in, .bounce-in"
  );

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  // Section observer
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      } else {
        // Remove this line if you don't want animations to reset when scrolling up
        // entry.target.classList.remove('in-view');
      }
    });
  }, observerOptions);

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

  // Individual element observer for more precise control
  const elementObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Add delay based on data attributes
          const delay = entry.target.getAttribute("data-delay") || 0;

          setTimeout(() => {
            entry.target.classList.add("in-view");
          }, delay);
        } else {
          // Remove this line if you don't want animations to reset
          // entry.target.classList.remove('in-view');
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  animatedElements.forEach((element) => {
    elementObserver.observe(element);
  });
}

// ==================== PARALLAX EFFECT ====================
function initParallax() {
  const heroSection = document.querySelector(".about-hero-section");

  window.addEventListener("scroll", () => {
    if (heroSection) {
      const scrolled = window.pageYOffset;
      const parallaxSpeed = 0.5;
      heroSection.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
  });
}

// ==================== ENHANCED STATS COUNTER ====================
function initEnhancedStatsCounter() {
  const statCards = document.querySelectorAll(".stat-card");

  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statCard = entry.target;
        const targetNumber = parseInt(statCard.getAttribute("data-target"));
        const numberElement = statCard.querySelector(".stat-number");

        // Add glow effect
        statCard.style.animation = "pulse-glow 2s infinite";

        // Start counting
        animateEnhancedCounter(numberElement, targetNumber);
        observer.unobserve(statCard);
      }
    });
  }, observerOptions);

  statCards.forEach((card) => {
    observer.observe(card);
  });
}

function animateEnhancedCounter(element, target) {
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  element.classList.add("animated");

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);

      // Add celebration effect when counting completes
      element.parentElement.parentElement.style.background =
        "linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))";
      setTimeout(() => {
        element.parentElement.parentElement.style.background = "";
      }, 1000);
    }
    element.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

// ==================== ENHANCED TESTIMONIALS ====================
function initEnhancedTestimonials() {
  const track = document.querySelector(".testimonial-track");
  const cards = document.querySelectorAll(".testimonial-card");
  const dots = document.querySelectorAll(".carousel-dot");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  let currentIndex = 0;
  let isAnimating = false;

  function updateCarousel() {
    if (isAnimating) return;

    isAnimating = true;
    const cardWidth = cards[0].offsetWidth + 32;

    // Add slide animation
    track.style.transition =
      "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    // Update active card with animation
    cards.forEach((card, index) => {
      if (index === currentIndex) {
        card.style.transform = "scale(1.05)";
        card.style.zIndex = "2";
      } else {
        card.style.transform = "scale(0.95)";
        card.style.zIndex = "1";
      }
    });

    // Update dots
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });

    setTimeout(() => {
      isAnimating = false;
    }, 600);
  }

  // Enhanced event listeners with animation
  nextBtn.addEventListener("click", () => {
    if (isAnimating) return;
    currentIndex = (currentIndex + 1) % cards.length;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    if (isAnimating) return;
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    updateCarousel();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      if (isAnimating || index === currentIndex) return;
      currentIndex = index;
      updateCarousel();
    });
  });

  // Enhanced auto-play with pause on interaction
  let autoPlayInterval = setInterval(() => {
    if (!isAnimating) {
      currentIndex = (currentIndex + 1) % cards.length;
      updateCarousel();
    }
  }, 5000);

  const carousel = document.querySelector(".testimonials-carousel");
  carousel.addEventListener("mouseenter", () => {
    clearInterval(autoPlayInterval);
  });

  carousel.addEventListener("mouseleave", () => {
    autoPlayInterval = setInterval(() => {
      if (!isAnimating) {
        currentIndex = (currentIndex + 1) % cards.length;
        updateCarousel();
      }
    }, 5000);
  });
}

// ==================== INITIALIZE EVERYTHING ====================
document.addEventListener("DOMContentLoaded", function () {
  initScrollAnimations();
  initParallax();
  initEnhancedStatsCounter();
  initEnhancedTestimonials();

  // Add loading animation
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// ==================== RESET ANIMATIONS ON PAGE RELOAD ====================
window.addEventListener("beforeunload", function () {
  // Reset scroll position
  window.scrollTo(0, 0);
});

// ==================== PERFORMANCE OPTIMIZATION ====================
let ticking = false;

function updateAnimations() {
  ticking = false;
  // Animation updates here if needed
}

function requestTick() {
  if (!ticking) {
    requestAnimationFrame(updateAnimations);
    ticking = true;
  }
}

// Optimized scroll listener
window.addEventListener("scroll", requestTick, { passive: true });
