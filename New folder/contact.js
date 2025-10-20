// ==================== CONTACT PAGE JAVASCRIPT ====================

// Header functionality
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

navClose.addEventListener("click", () => {
  const visibility = primaryNavigation.getAttribute("data-visible");

  if (visibility === "true") {
    primaryNavigation.setAttribute("data-visible", false);
    navClose.setAttribute("data-visible", false);
  }
});

// Cart functionality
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

// Scroll Animations
function initScrollAnimations() {
  const sections = document.querySelectorAll("section");
  const animatedElements = document.querySelectorAll(
    ".slide-in-up, .fade-in-up, .fade-in-left, .fade-in-right, .scale-in"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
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

  animatedElements.forEach((element) => {
    observer.observe(element);
  });
}

// FAQ Modal functionality
function initFAQModal() {
  const faqModal = document.getElementById("faqModal");
  const supportBtns = document.querySelectorAll(".support-btn");
  const closeFaqModal = document.getElementById("closeFaqModal");
  const faqItems = document.querySelectorAll(".faq-item");
  const categoryBtns = document.querySelectorAll(".category-btn");
  const faqSearch = document.getElementById("faqSearch");
  const faqCategorySections = document.querySelectorAll(
    ".faq-category-section"
  );

  // Open modal when "Дэлгэрэнгүй туслах" button is clicked
  supportBtns.forEach((btn) => {
    if (
      btn.textContent.includes("Дэлгэрэнгүй") ||
      btn.closest(".support-card")?.querySelector("h3")?.textContent ===
        "Тусламж"
    ) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        openFAQModal();
      });
    }
  });

  // Close modal
  closeFaqModal.addEventListener("click", closeFAQModal);

  // Close modal when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target === faqModal) {
      closeFAQModal();
    }
  });

  // Close modal with Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && faqModal.style.display === "block") {
      closeFAQModal();
    }
  });

  // FAQ item toggle functionality
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      // Close all other items in the same category
      const category = item.closest(".faq-category-section");
      const itemsInCategory = category.querySelectorAll(".faq-item");
      itemsInCategory.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
        }
      });

      // Toggle current item
      item.classList.toggle("active");
    });
  });

  // Category filter functionality
  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const category = this.getAttribute("data-category");

      // Update active button
      categoryBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      // Filter FAQ items
      filterFAQs(category);
    });
  });

  // Search functionality
  faqSearch.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase().trim();
    filterFAQsBySearch(searchTerm);
  });

  function openFAQModal() {
    faqModal.style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent background scrolling

    // Reset search and filter
    faqSearch.value = "";
    categoryBtns.forEach((btn) => btn.classList.remove("active"));
    categoryBtns[0].classList.add("active"); // Activate "All" category
    filterFAQs("all");

    // Add animation class
    setTimeout(() => {
      faqModal.classList.add("active");
    }, 10);
  }

  function closeFAQModal() {
    faqModal.classList.remove("active");
    setTimeout(() => {
      faqModal.style.display = "none";
      document.body.style.overflow = ""; // Restore scrolling
    }, 300);
  }

  function filterFAQs(category) {
    if (category === "all") {
      faqCategorySections.forEach((section) => {
        section.style.display = "block";
        const items = section.querySelectorAll(".faq-item");
        items.forEach((item) => (item.style.display = "block"));
      });
    } else {
      faqCategorySections.forEach((section) => {
        if (section.getAttribute("data-category") === category) {
          section.style.display = "block";
          const items = section.querySelectorAll(".faq-item");
          items.forEach((item) => (item.style.display = "block"));
        } else {
          section.style.display = "none";
        }
      });
    }

    // Apply search filter if there's a search term
    const searchTerm = faqSearch.value.toLowerCase().trim();
    if (searchTerm) {
      filterFAQsBySearch(searchTerm);
    }
  }

  function filterFAQsBySearch(searchTerm) {
    let hasResults = false;

    faqCategorySections.forEach((section) => {
      if (section.style.display !== "none") {
        const items = section.querySelectorAll(".faq-item");
        let categoryHasResults = false;

        items.forEach((item) => {
          const question = item.querySelector("h4").textContent.toLowerCase();
          const answer = item.querySelector("p").textContent.toLowerCase();

          if (question.includes(searchTerm) || answer.includes(searchTerm)) {
            item.style.display = "block";
            categoryHasResults = true;
            hasResults = true;
          } else {
            item.style.display = "none";
          }
        });

        // Show/hide category title based on results
        const categoryTitle = section.querySelector(".category-title");
        if (categoryTitle) {
          categoryTitle.style.display = categoryHasResults ? "block" : "none";
        }
      }
    });

    // Show no results message
    showNoResultsMessage(!hasResults && searchTerm.length > 0);
  }

  function showNoResultsMessage(show) {
    let noResults = document.querySelector(".no-results");

    if (show && !noResults) {
      noResults = document.createElement("div");
      noResults.className = "no-results";
      noResults.innerHTML = `
                <i class="uil uil-search"></i>
                <h4>Илэрц олдсонгүй</h4>
                <p>"${faqSearch.value}" гэх асуулт олдсонгүй. Өөр асуулт асуухыг хүсвэл бидэнтэй холбогдоорой.</p>
            `;
      document.querySelector(".faq-list").appendChild(noResults);
    } else if (!show && noResults) {
      noResults.remove();
    }
  }
}

// Enhanced support buttons functionality
function initEnhancedSupportButtons() {
  const supportBtns = document.querySelectorAll(".support-btn");

  supportBtns.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const card = this.closest(".support-card");
      const service = card.querySelector("h3").textContent;

      switch (service) {
        case "Чат дэмжлэг":
          e.preventDefault();
          showNotification("Чат үйлчилгээ удахгүй эхлэх болно...", "info");
          break;
        case "Дуудлага":
          e.preventDefault();
          showNotification("Утасны дугаар: +976 604 777 17", "info");
          // Optional: Auto-dial
          // window.location.href = 'tel:+97660477717';
          break;
        case "Имэйл":
          e.preventDefault();
          window.location.href =
            "mailto:info@shakursstore.mn?subject=Тусламж асуулт&body=Сайн байна уу, би дараах асуулттай байна:";
          break;
        case "Тусламж":
          // This will be handled by FAQ modal
          e.preventDefault();
          break;
        default:
          // Do nothing for other buttons
          break;
      }
    });
  });
}

// Form validation and submission
function initContactForm() {
  const contactForm = document.querySelector(".contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      // Simple validation
      if (!name || !email || !message) {
        showNotification("Бүх талбарыг бөглөнө үү!", "error");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showNotification("Хүчингүй имэйл хаяг!", "error");
        return;
      }

      // Simulate form submission
      const submitBtn = this.querySelector(".submit-btn");
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = '<i class="uil uil-spinner"></i> Илгээж байна...';
      submitBtn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        showNotification("Таны мессеж амжилттай илгээгдлээ!", "success");
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 2000);
    });
  }
}

// Notification system
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <i class="uil ${
              type === "success"
                ? "uil-check-circle"
                : type === "error"
                ? "uil-exclamation-triangle"
                : "uil-info-circle"
            }"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="uil uil-times"></i>
        </button>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${
          type === "success"
            ? "#10b981"
            : type === "error"
            ? "#ef4444"
            : "#3b82f6"
        };
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;

  document.body.appendChild(notification);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = "slideOutRight 0.3s ease";
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);

  // Close button
  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.addEventListener("click", () => {
    notification.style.animation = "slideOutRight 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  });
}

// Add CSS animations for notifications
const style = document.createElement("style");
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex: 1;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 4px;
        transition: background 0.3s ease;
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
`;
document.head.appendChild(style);

// Smooth scrolling for anchor links
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});

// Initialize everything when page loads
document.addEventListener("DOMContentLoaded", function () {
  initScrollAnimations();
  initContactForm();
  initFAQModal();
  initEnhancedSupportButtons();

  // Add animation delays for staggered animations
  setTimeout(() => {
    const infoItems = document.querySelectorAll(".info-item");
    infoItems.forEach((item, index) => {
      item.style.transitionDelay = `${index * 0.2}s`;
    });

    const supportCards = document.querySelectorAll(".support-card");
    supportCards.forEach((card, index) => {
      card.style.transitionDelay = `${index * 0.15}s`;
    });
  }, 100);
});

// Helper function to close FAQ modal (needs to be in global scope)
function closeFAQModal() {
  const faqModal = document.getElementById("faqModal");
  if (faqModal) {
    faqModal.classList.remove("active");
    setTimeout(() => {
      faqModal.style.display = "none";
      document.body.style.overflow = "";
    }, 300);
  }
}
