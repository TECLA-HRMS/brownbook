// Brownbook Housing - Main Frontend Script
document.addEventListener("DOMContentLoaded", function() {
  // 1. Inject common HTML elements
  injectHeader();
  injectFooter();
  injectMobileDrawer();

  // 2. Initialize Lucide Icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // 3. Highlight Active Navigation Links
  highlightActiveLink();

  // 4. Set up universal interactions
  setupGlobalInteractions();

  // 5. Intercept form submissions for visual responses
  interceptForms();
});

// Inject Common Header / Navbar
function injectHeader() {
  const headerRoot = document.getElementById("header-root");
  if (!headerRoot) return;

  headerRoot.innerHTML = `
    <header class="header-nav">
      <div class="container header-container">
        <a href="index.html" class="logo">
          Brownbook<span>Housing</span>
        </a>
        
        <nav>
          <ul class="nav-links">
            <li><a href="index.html" class="nav-link" data-page="index">Home</a></li>
            <li><a href="universities.html" class="nav-link" data-page="universities">Universities</a></li>
            <li><a href="find-a-place.html" class="nav-link" data-page="find-a-place">Find a Place</a></li>
            <li><a href="post-a-place.html" class="nav-link" data-page="post-a-place">Post a Place</a></li>
            <li><a href="messages.html" class="nav-link" data-page="messages">Messages</a></li>
          </ul>
        </nav>

        <div class="header-actions">
          <!-- Notifications Bell Widget Trigger -->
          <div style="position: relative;">
            <button class="header-icon-btn" id="noti-trigger" aria-label="Notifications">
              <i data-lucide="bell"></i>
              <span class="notification-badge-dot"></span>
            </button>
            
            <!-- Dynamic Notifications Panel -->
            <div class="widget-dropdown" id="noti-dropdown">
              <div class="widget-header">Recent Alerts</div>
              <div class="widget-body" id="noti-list-body">
                <!-- Populated via JS -->
              </div>
              <div class="widget-footer">
                <a href="notifications.html" style="font-size: 0.8rem; font-weight: 600;">View All Notifications</a>
              </div>
            </div>
          </div>

          <!-- Saved Listings Icon -->
          <a href="saved-listings.html" class="header-icon-btn" aria-label="Saved Listings">
            <i data-lucide="bookmark"></i>
          </a>

          <!-- User Menu Dropdown -->
          <div style="position: relative;">
            <button class="user-menu-trigger" id="user-menu-trigger">
              <div class="avatar-wrapper">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" alt="Student Profile Avatar" class="avatar-img">
                <div class="avatar-badge"><i data-lucide="check" style="width:10px;height:10px;"></i></div>
              </div>
              <i data-lucide="chevron-down" style="width: 16px; height: 16px; color: var(--color-text-muted);"></i>
            </button>
            
            <div class="widget-dropdown" id="user-dropdown" style="width: 200px;">
              <div class="widget-header" style="font-size: 0.95rem;">Riya Sharma <span style="font-size: 0.75rem; color:var(--color-success-green); display:block; font-weight:normal;">Verified Student</span></div>
              <div class="widget-body">
                <a href="profile-student.html" class="widget-item" style="padding: 10px 16px; display: flex; align-items: center; gap: 8px;">
                  <i data-lucide="user" style="width:16px;"></i> My Profile
                </a>
                <a href="my-listings.html" class="widget-item" style="padding: 10px 16px; display: flex; align-items: center; gap: 8px;">
                  <i data-lucide="home" style="width:16px;"></i> My Listings
                </a>
                <a href="edit-profile.html" class="widget-item" style="padding: 10px 16px; display: flex; align-items: center; gap: 8px;">
                  <i data-lucide="settings" style="width:16px;"></i> Edit Profile
                </a>
                <a href="../admin/login.html" class="widget-item" style="padding: 10px 16px; display: flex; align-items: center; gap: 8px; border-top: 1px solid var(--color-border-soft);">
                  <i data-lucide="shield" style="width:16px;"></i> Admin Panel
                </a>
              </div>
              <div class="widget-footer" style="padding: 0;">
                <a href="login.html" class="widget-item" style="padding: 10px 16px; color: var(--color-danger); display: flex; align-items: center; gap: 8px; justify-content:center;">
                  <i data-lucide="log-out" style="width:16px;"></i> Sign Out
                </a>
              </div>
            </div>
          </div>

          <!-- Mobile Nav Toggler -->
          <button class="mobile-nav-btn" id="mobile-drawer-trigger" aria-label="Open Menu">
            <i data-lucide="menu"></i>
          </button>
        </div>
      </div>
    </header>
  `;
}

// Inject Common Footer
function injectFooter() {
  const footerRoot = document.getElementById("footer-root");
  if (!footerRoot) return;

  footerRoot.innerHTML = `
    <footer class="footer">
      <div class="container grid grid-4 grid-gap-lg">
        <div>
          <h3 style="font-family: var(--font-display); font-size: 1.4rem; font-weight:800; color: white;">Brownbook<span style="color:var(--color-accent-gold); font-style:italic;">Housing</span></h3>
          <p style="margin-top: 12px; font-size: 0.9rem;">Helping Indian international students transition smoothly into university life abroad. Real listings. Real students.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul class="footer-links">
            <li><a href="find-a-place.html">Find a Room</a></li>
            <li><a href="universities.html">University Guides</a></li>
            <li><a href="post-a-place.html">Post a Listing</a></li>
            <li><a href="messages.html">Messaging Portal</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul class="footer-links">
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="components.html">Style Guide Reference</a></li>
            <li><a href="../admin/login.html">Administrative portal</a></li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul class="footer-links">
            <li><a href="privacy.html">Privacy Policy</a></li>
            <li><a href="terms.html">Terms & Conditions</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Brownbook Housing. Crafted for Indian Students Worldwide. Built UI-only.</p>
      </div>
    </footer>
  `;
}

// Inject Mobile Drawer Overlay
function injectMobileDrawer() {
  if (!document.getElementById("header-root")) return;
  if (document.getElementById("mobile-drawer-overlay")) return;

  const overlay = document.createElement("div");
  overlay.id = "mobile-drawer-overlay";
  overlay.className = "mobile-drawer-overlay";
  overlay.innerHTML = `
    <div class="mobile-drawer">
      <div class="drawer-header">
        <a href="index.html" class="logo">Brownbook<span>Housing</span></a>
        <button class="header-icon-btn" id="drawer-close" aria-label="Close Menu">
          <i data-lucide="x"></i>
        </button>
      </div>
      <ul class="drawer-links">
        <li><a href="index.html" class="drawer-link">Home</a></li>
        <li><a href="universities.html" class="drawer-link">Universities</a></li>
        <li><a href="find-a-place.html" class="drawer-link">Find a Place</a></li>
        <li><a href="post-a-place.html" class="drawer-link">Post a Place</a></li>
        <li><a href="messages.html" class="drawer-link">Messages</a></li>
        <li><a href="saved-listings.html" class="drawer-link">Saved Listings</a></li>
        <li><a href="profile-student.html" class="drawer-link">My Profile</a></li>
        <li style="margin-top: 24px; border-top: 1px solid var(--color-border-soft); padding-top: 16px;"><a href="login.html" class="drawer-link" style="color:var(--color-brand-brown);">Sign In</a></li>
      </ul>
    </div>
  `;
  document.body.appendChild(overlay);
}

// Highlight Current Active Navigation Tab
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  const pageName = currentPath.split("/").pop().replace(".html", "") || "index";
  
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    if (link.getAttribute("data-page") === pageName) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Populate Notification Panel & Dropdown handlers
function setupGlobalInteractions() {
  // Setup notifications mockup list
  const notiListBody = document.getElementById("noti-list-body");
  if (notiListBody && window.BrownbookData) {
    notiListBody.innerHTML = window.BrownbookData.notifications.map(noti => `
      <div class="widget-item ${noti.read ? '' : 'unread'}">
        <div style="background-color: var(--color-bg-cream-2); border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
          <i data-lucide="${noti.type === 'message' ? 'message-square' : noti.type === 'verification' ? 'shield-check' : 'heart'}" style="width: 16px; color: var(--color-brand-brown);"></i>
        </div>
        <div>
          <div>${noti.text}</div>
          <div style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 2px;">${noti.time}</div>
        </div>
      </div>
    `).join("");
  }

  // Bind notification toggle
  const notiTrigger = document.getElementById("noti-trigger");
  const notiDropdown = document.getElementById("noti-dropdown");
  if (notiTrigger && notiDropdown) {
    notiTrigger.addEventListener("click", function(e) {
      e.stopPropagation();
      closeAllDropdowns(notiDropdown);
      notiDropdown.classList.toggle("active");
    });
  }

  // Bind user dropdown toggle
  const userTrigger = document.getElementById("user-menu-trigger");
  const userDropdown = document.getElementById("user-dropdown");
  if (userTrigger && userDropdown) {
    userTrigger.addEventListener("click", function(e) {
      e.stopPropagation();
      closeAllDropdowns(userDropdown);
      userDropdown.classList.toggle("active");
    });
  }

  // Document listener to close widgets
  document.addEventListener("click", function() {
    closeAllDropdowns();
  });

  // Mobile navigation drawer toggle
  const drawerTrigger = document.getElementById("mobile-drawer-trigger");
  const drawerOverlay = document.getElementById("mobile-drawer-overlay");
  const drawerClose = document.getElementById("drawer-close");

  if (drawerTrigger && drawerOverlay) {
    drawerTrigger.addEventListener("click", function() {
      drawerOverlay.classList.add("active");
    });
  }
  if (drawerClose && drawerOverlay) {
    drawerClose.addEventListener("click", function() {
      drawerOverlay.classList.remove("active");
    });
  }
  if (drawerOverlay) {
    drawerOverlay.addEventListener("click", function(e) {
      if (e.target === drawerOverlay) {
        drawerOverlay.classList.remove("active");
      }
    });
  }
}

function closeAllDropdowns(exceptElement) {
  const dropdowns = document.querySelectorAll(".widget-dropdown");
  dropdowns.forEach(drop => {
    if (drop !== exceptElement) {
      drop.classList.remove("active");
    }
  });
}

// Display Toast Alert Notification
function showToast(message, type = "success") {
  let container = document.getElementById("toast-holder");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-holder";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  
  let iconName = "check-circle";
  if (type === "error") iconName = "x-circle";
  if (type === "warning") iconName = "alert-triangle";
  if (type === "info") iconName = "info";

  toast.innerHTML = `
    <i data-lucide="${iconName}"></i>
    <div>${message}</div>
  `;
  container.appendChild(toast);
  
  if (typeof lucide !== "undefined") {
    lucide.createIcons({
      attrs: { class: 'lucide-icon-class' },
      nameAttr: 'data-lucide'
    });
  }

  setTimeout(() => {
    toast.style.animation = "slideInRight 0.3s ease reverse";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Form Interceptor for Visual Response loading states
function interceptForms() {
  const forms = document.querySelectorAll("form:not([action])");
  forms.forEach(form => {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      
      const submitBtn = form.querySelector('button[type="submit"]');
      if (!submitBtn) return;
      
      const originalText = submitBtn.innerHTML;
      submitBtn.classList.add("btn-loading");
      
      setTimeout(() => {
        submitBtn.classList.remove("btn-loading");
        showToast("Action completed successfully! (Mock submission success)");
        form.reset();
      }, 1200);
    });
  });
}

// Export Toast globally
window.showToast = showToast;
