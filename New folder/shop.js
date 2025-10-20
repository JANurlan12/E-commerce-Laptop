// Shop Page JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Category Toggle
  const categoryToggle = document.getElementById("category-toggle");
  const categoryList = document.getElementById("category-list");

  if (categoryToggle && categoryList) {
    categoryToggle.addEventListener("click", function () {
      categoryList.classList.toggle("active");
      const icon = this.querySelector("i");
      icon.classList.toggle("uil-angle-down");
      icon.classList.toggle("uil-angle-up");
    });
  }

  // Price Range Slider
  const priceSlider = document.querySelector(".price-slider");
  if (priceSlider) {
    priceSlider.addEventListener("input", function () {
      const value = this.value;
      // Update price display if needed
      console.log("Selected price:", value);
    });
  }

  // Add to Cart Functionality
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
  const cartCount = document.querySelector(".cart-count");
  let cartItems = 0;

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      cartItems++;

      if (cartCount) {
        cartCount.textContent = cartItems;
      }

      // Add animation
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 150);

      // Show success message
      showToast("Бараа сагсанд амжилттай нэмэгдлээ!");
    });
  });

  // Wishlist Functionality
  const wishlistButtons = document.querySelectorAll(".wishlist-btn");

  wishlistButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const icon = this.querySelector("i");

      if (icon.classList.contains("uil-heart")) {
        icon.classList.remove("uil-heart");
        icon.classList.add("uil-heart-alt");
        this.style.color = "#64748b";
        this.style.borderColor = "#e2e8f0";
        this.style.background = "#f8fafc";
        showToast("Бараа дуртай жагсаалтаас хасагдлаа");
      } else {
        icon.classList.remove("uil-heart-alt");
        icon.classList.add("uil-heart");
        this.style.color = "#ef4444";
        this.style.borderColor = "#ef4444";
        this.style.background = "#fef2f2";
        showToast("Бараа дуртай жагсаалтад амжилттай нэмэгдлээ!");
      }
    });
  });

  // Sort Functionality
  const sortSelect = document.querySelector(".sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      const sortValue = this.value;
      // Implement sorting logic here
      console.log("Sort by:", sortValue);
      showToast(`Эрэмбэлэлт: ${this.options[this.selectedIndex].text}`);
    });
  }

  // Search Functionality
  const searchInput = document.querySelector(".search-input");
  const searchBtn = document.querySelector(".search-btn");

  function performSearch() {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
      console.log("Searching for:", searchTerm);
      showToast(`"${searchTerm}" гэсэн үгээр хайлт хийж байна`);
    }
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", performSearch);
  }

  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        performSearch();
      }
    });
  }

  // Filter by Category
  const categoryCheckboxes = document.querySelectorAll(".category-checkbox");

  categoryCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      const category = this.nextElementSibling.textContent;
      if (this.checked) {
        console.log("Filter by category:", category);
        showToast(`${category} ангилалд шүүж байна`);
      }
    });
  });

  // Pagination
  const paginationButtons = document.querySelectorAll(".pagination-btn");

  paginationButtons.forEach((button) => {
    button.addEventListener("click", function () {
      if (!this.classList.contains("active")) {
        paginationButtons.forEach((btn) => btn.classList.remove("active"));
        this.classList.add("active");

        const pageNumber = this.textContent.trim();
        if (pageNumber && !isNaN(pageNumber)) {
          console.log("Go to page:", pageNumber);
          showToast(`${pageNumber} хуудас руу шилжиж байна`);
        }
      }
    });
  });

  // Toast Notification Function
  function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector(".toast-notification");
    if (existingToast) {
      existingToast.remove();
    }

    // Create new toast
    const toast = document.createElement("div");
    toast.className = "toast-notification";
    toast.innerHTML = `
            <div class="toast-content">
                <i class="uil uil-check-circle"></i>
                <span>${message}</span>
            </div>
        `;

    // Add styles
    toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            color: #1e293b;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            border-left: 4px solid #10b981;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;

    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
      toast.style.transform = "translateX(0)";
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
      toast.style.transform = "translateX(400px)";
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 3000);
  }

  // Product Card Hover Effects
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  // Newsletter Form
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      console.log("Newsletter subscription:", email);
      showToast("Мэдээллийн товчоонд амжилттай бүртгүүллээ!");
      this.reset();
    });
  }

  // Initialize animations
  initializeAnimations();
});

// Scroll Animations
function initializeAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(
    ".product-card, .sidebar-section, .brand-logo"
  );
  animatedElements.forEach((el) => {
    observer.observe(el);
  });
}

// Add CSS for animations
const style = document.createElement("style");
style.textContent = `
    .product-card, .sidebar-section, .brand-logo {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .product-card.animate-in, 
    .sidebar-section.animate-in, 
    .brand-logo.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .product-card:nth-child(1) { transition-delay: 0.1s; }
    .product-card:nth-child(2) { transition-delay: 0.2s; }
    .product-card:nth-child(3) { transition-delay: 0.3s; }
    .product-card:nth-child(4) { transition-delay: 0.4s; }
    .product-card:nth-child(5) { transition-delay: 0.5s; }
    .product-card:nth-child(6) { transition-delay: 0.6s; }
    .product-card:nth-child(7) { transition-delay: 0.7s; }
    .product-card:nth-child(8) { transition-delay: 0.8s; }
`;
document.head.appendChild(style);
