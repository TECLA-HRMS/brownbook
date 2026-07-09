// Brownbook Housing - Navigation & Tab Switching Handlers
document.addEventListener("DOMContentLoaded", function() {
  setupTabs();
  setupBookmarks();
  setupModals();
});

// 1. Generic Tab Switcher
// Elements with class .tab-btn and data-tab-target="my-pane-id" will trigger display of #my-pane-id
function setupTabs() {
  const tabContainers = document.querySelectorAll("[data-tabs]");
  tabContainers.forEach(container => {
    const tabButtons = container.querySelectorAll(".tab-btn, .table-tab-btn");
    const activeClass = container.getAttribute("data-active-class") || "active";
    
    tabButtons.forEach(btn => {
      btn.addEventListener("click", function() {
        const targetId = btn.getAttribute("data-tab-target");
        const targetPane = document.getElementById(targetId);
        
        if (!targetPane) return;

        // Deactivate all sibling buttons
        tabButtons.forEach(b => b.classList.remove(activeClass));
        
        // Deactivate all sibling panels
        const parentSection = targetPane.parentElement;
        const siblingPanels = parentSection.querySelectorAll(".tab-pane");
        siblingPanels.forEach(pane => pane.classList.remove("active"));
        
        // Activate target button and panel
        btn.classList.add(activeClass);
        targetPane.classList.add("active");
      });
    });
  });
}

// 2. Mock Bookmarks / Save Listings Handler
function setupBookmarks() {
  document.body.addEventListener("click", function(e) {
    const bookmarkBtn = e.target.closest(".bookmark-btn");
    if (!bookmarkBtn) return;

    e.preventDefault();
    e.stopPropagation();

    bookmarkBtn.classList.toggle("active");
    const icon = bookmarkBtn.querySelector("i");
    
    // Toggle active state
    if (bookmarkBtn.classList.contains("active")) {
      if (icon) {
        icon.setAttribute("data-lucide", "bookmark-check");
        icon.style.fill = "currentColor";
      }
      if (window.showToast) {
        window.showToast("Listing saved to your bookmarks!", "success");
      }
    } else {
      if (icon) {
        icon.setAttribute("data-lucide", "bookmark");
        icon.style.fill = "none";
      }
      if (window.showToast) {
        window.showToast("Listing removed from bookmarks.", "info");
      }
    }

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  });
}

// 3. Modal Toggles
// Triggers with class .modal-trigger and data-modal-target="my-modal-id" open the #my-modal-id modal
function setupModals() {
  document.body.addEventListener("click", function(e) {
    const trigger = e.target.closest(".modal-trigger");
    if (!trigger) return;

    const modalId = trigger.getAttribute("data-modal-target");
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add("active");
      document.body.style.overflow = "hidden"; // disable scroll
    }
  });

  document.body.addEventListener("click", function(e) {
    const closeBtn = e.target.closest(".modal-close, .modal-cancel-btn");
    const overlay = e.target.closest(".modal-overlay");
    
    // Close modal if close button clicked OR overlay itself is clicked
    if (closeBtn) {
      const modal = closeBtn.closest(".modal-overlay");
      if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = ""; // restore scroll
      }
    } else if (e.target.classList.contains("modal-overlay")) {
      e.target.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
}
