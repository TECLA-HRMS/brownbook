// Brownbook Housing - Main Frontend Script

// ─── Auth Helpers ──────────────────────────────────────────────────────────────
const AUTH_KEY = "bb_auth_user";

function isLoggedIn() {
  return !!localStorage.getItem(AUTH_KEY);
}

function getUser() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY)); } catch(e) { return null; }
}

function loginUser(userData) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
}

function logoutUser() {
  localStorage.removeItem(AUTH_KEY);
}

window.isLoggedIn = isLoggedIn;
window.getUser    = getUser;
window.loginUser  = loginUser;
window.logoutUser = logoutUser;

// ─── App Init ──────────────────────────────────────────────────────────────────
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

  const loggedIn = isLoggedIn();
  const user     = getUser();

  const userSectionHTML = loggedIn ? `
    <!-- Notifications Bell -->
    <div style="position: relative;">
      <button class="header-icon-btn" id="noti-trigger" aria-label="Notifications">
        <i data-lucide="bell"></i>
        <span class="notification-badge-dot"></span>
      </button>
      <div class="widget-dropdown" id="noti-dropdown">
        <div class="widget-header">Recent Alerts</div>
        <div class="widget-body" id="noti-list-body"></div>
        <div class="widget-footer">
          <a href="notifications.html" style="font-size: 0.8rem; font-weight: 600;">View All Notifications</a>
        </div>
      </div>
    </div>

    <!-- Saved Listings Icon -->
    <a href="saved-listings.html" class="header-icon-btn" aria-label="Saved Listings">
      <i data-lucide="bookmark"></i>
    </a>

    <!-- User Avatar Dropdown -->
    <div style="position: relative;">
      <button class="user-menu-trigger" id="user-menu-trigger" aria-label="User menu">
        <div class="avatar-wrapper">
          <img src="${user && user.avatar ? user.avatar : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}" alt="Profile Avatar" class="avatar-img">
          <div class="avatar-badge"><i data-lucide="check" style="width:10px;height:10px;"></i></div>
        </div>
        <i data-lucide="chevron-down" style="width:16px;height:16px;color:var(--color-text-muted);"></i>
      </button>

      <div class="widget-dropdown" id="user-dropdown" style="width:220px;">
        <div class="widget-header" style="font-size:0.95rem;">
          ${user ? user.name : 'Student'}
          <span style="font-size:0.75rem;color:var(--color-success-green);display:block;font-weight:normal;">Verified Student</span>
        </div>
        <div class="widget-body">
          <a href="profile-student.html" class="widget-item" style="padding:10px 16px;display:flex;align-items:center;gap:8px;">
            <i data-lucide="user" style="width:16px;"></i> My Profile
          </a>
          <a href="my-listings.html" class="widget-item" style="padding:10px 16px;display:flex;align-items:center;gap:8px;">
            <i data-lucide="home" style="width:16px;"></i> My Listings
          </a>
          <a href="edit-profile.html" class="widget-item" style="padding:10px 16px;display:flex;align-items:center;gap:8px;">
            <i data-lucide="settings" style="width:16px;"></i> Edit Profile
          </a>
          <a href="../admin/login.html" class="widget-item" style="padding:10px 16px;display:flex;align-items:center;gap:8px;border-top:1px solid var(--color-border-soft);">
            <i data-lucide="shield" style="width:16px;"></i> Admin Panel
          </a>
        </div>
        <div class="widget-footer" style="padding:0;">
          <button id="logout-btn" class="widget-item" style="padding:10px 16px;color:var(--color-danger);display:flex;align-items:center;gap:8px;justify-content:center;width:100%;background:none;border:none;cursor:pointer;font-size:inherit;">
            <i data-lucide="log-out" style="width:16px;"></i> Sign Out
          </button>
        </div>
      </div>
    </div>
  ` : `
    <!-- Guest user icon with premium dropdown -->
    <div style="position: relative;">

      <!-- Trigger pill -->
      <button id="guest-menu-trigger" aria-label="Sign in or Sign up"
        style="display:flex;align-items:center;gap:9px;background:linear-gradient(135deg,#3d2e22 0%,#6b4c37 100%);border:1.5px solid rgba(255,255,255,0.12);border-radius:40px;padding:5px 13px 5px 5px;cursor:pointer;box-shadow:0 2px 10px rgba(74,55,40,0.3);transition:all 0.22s cubic-bezier(.4,0,.2,1);outline:none;">
        <div style="width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,0.18);border:1.5px solid rgba(255,255,255,0.4);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <i data-lucide="user" style="width:15px;height:15px;color:#fff;"></i>
        </div>
        <span style="font-size:0.78rem;font-weight:600;color:#fff;letter-spacing:0.02em;">Account</span>
        <i data-lucide="chevron-down" style="width:12px;height:12px;color:rgba(255,255,255,0.6);transition:transform 0.22s ease;" id="guest-chevron"></i>
      </button>

      <!-- Dropdown panel -->
      <div class="widget-dropdown" id="guest-dropdown"
        style="width:260px;right:0;overflow:hidden;border:none;border-radius:18px;box-shadow:0 8px 32px rgba(0,0,0,0.18),0 2px 8px rgba(74,55,40,0.12);top:52px;">

        <!-- Hero banner with decorative orb -->
        <div style="position:relative;overflow:hidden;background:linear-gradient(140deg,#2d1f15 0%,#5a3d2b 45%,#8a6040 100%);padding:22px 18px 16px;">
          <!-- Decorative glow orb -->
          <div style="position:absolute;top:-20px;right:-20px;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,rgba(172,133,103,0.45) 0%,transparent 70%);pointer-events:none;"></div>
          <div style="position:absolute;bottom:-30px;left:-15px;width:70px;height:70px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,0.06) 0%,transparent 70%);pointer-events:none;"></div>

          <!-- User avatar + text -->
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;position:relative;">
            <div style="width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,0.12);border:2px solid rgba(255,255,255,0.25);box-shadow:0 0 0 4px rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i data-lucide="user" style="width:20px;color:rgba(255,255,255,0.9);"></i>
            </div>
            <div>
              <div style="font-size:0.9rem;font-weight:700;color:#fff;letter-spacing:0.01em;">Welcome back!</div>
              <div style="font-size:0.72rem;color:rgba(255,255,255,0.6);margin-top:2px;">Sign in to unlock all features</div>
            </div>
          </div>

        </div>


        <!-- CTA Buttons -->
        <div style="padding:14px 14px 10px;">

          <!-- Primary: Sign In -->
          <a href="login.html"
            style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:13px;border-radius:12px;text-decoration:none;background:linear-gradient(135deg,#4A3728 0%,#7C5C46 100%);box-shadow:0 4px 14px rgba(74,55,40,0.35);margin-bottom:10px;transition:all 0.18s ease;box-sizing:border-box;">
            <i data-lucide="log-in" style="width:16px;color:rgba(255,255,255,0.85);flex-shrink:0;"></i>
            <span style="font-size:0.875rem;font-weight:700;color:#fff;letter-spacing:0.01em;">Sign In</span>
          </a>

          <!-- Divider -->
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
            <div style="flex:1;height:1px;background:#E5E7EB;"></div>
            <span style="font-size:0.68rem;color:#9CA3AF;font-weight:500;letter-spacing:0.04em;text-transform:uppercase;">or</span>
            <div style="flex:1;height:1px;background:#E5E7EB;"></div>
          </div>

          <!-- Secondary: Create Account -->
          <a href="signup.html"
            style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:11px;border-radius:12px;text-decoration:none;background:#fff;border:1.5px solid #DDD6CE;box-shadow:0 1px 4px rgba(0,0,0,0.05);transition:all 0.18s ease;box-sizing:border-box;">
            <i data-lucide="user-plus" style="width:15px;color:#4A3728;flex-shrink:0;"></i>
            <div style="text-align:center;">
              <span style="font-size:0.875rem;font-weight:700;color:#3d2e22;">Create Account</span>
              <span style="font-size:0.68rem;color:#9CA3AF;margin-left:6px;">— it's free</span>
            </div>
          </a>
        </div>

        <!-- Footer -->
        <div style="padding:10px 14px 12px;display:flex;align-items:center;justify-content:center;gap:6px;border-top:1px solid #F0EDE9;">
          <i data-lucide="lock" style="width:11px;color:#9CA3AF;"></i>
          <span style="font-size:0.7rem;color:#9CA3AF;letter-spacing:0.01em;">Secure · Free · Student verified</span>
        </div>
      </div>
    </div>
  `;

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
          ${userSectionHTML}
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
    <footer style="background: #120E0B; color: #fff; padding: 80px 0 0 0; position: relative; overflow: hidden; margin-top: 60px;">
      <!-- Decorative Background Glow -->
      <div style="position: absolute; top: -50%; left: -20%; width: 140%; height: 140%; background: radial-gradient(circle at 30% 10%, rgba(172,133,103,0.08) 0%, transparent 60%); pointer-events: none;"></div>
      
      <div class="container" style="position: relative; z-index: 1;">
        <div style="display: grid; grid-template-columns: 2.5fr 1fr 1fr 1fr; gap: 40px; padding-bottom: 60px; border-bottom: 1px solid rgba(255,255,255,0.1);" class="footer-grid">
          
          <!-- Brand Column -->
          <div style="padding-right: 40px;" class="footer-brand">
            <a href="index.html" style="text-decoration: none; display: inline-block; margin-bottom: 20px;">
              <h3 style="font-family: var(--font-display); font-size: 1.8rem; font-weight:800; color: #fff; letter-spacing: -0.02em;">Brownbook<span style="color:#AC8567; font-style:italic; font-weight:600;">Housing</span></h3>
            </a>
            <p style="color: #9CA3AF; font-size: 0.95rem; line-height: 1.6; margin-bottom: 32px; max-width: 340px;">
              The premier, verified marketplace helping Indian international students secure safe, scam-free housing across the US before they even land.
            </p>
          </div>

          <!-- Explore -->
          <div>
            <h4 style="color: #fff; font-size: 1.1rem; font-weight: 700; margin-bottom: 24px;">Explore</h4>
            <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 16px;">
              <li><a href="find-a-place.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">Find a Room</a></li>
              <li><a href="universities.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">University Guides</a></li>
              <li><a href="post-a-place.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">Post a Listing</a></li>
              <li><a href="messages.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">Messaging Portal</a></li>
            </ul>
          </div>

          <!-- Company -->
          <div>
            <h4 style="color: #fff; font-size: 1.1rem; font-weight: 700; margin-bottom: 24px;">Company</h4>
            <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 16px;">
              <li><a href="about.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">About Us</a></li>
              <li><a href="contact.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">Contact Us</a></li>
              <li><a href="components.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">Style Guide</a></li>
              <li><a href="../admin/login.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">Admin Portal</a></li>
            </ul>
          </div>

          <!-- Legal -->
          <div>
            <h4 style="color: #fff; font-size: 1.1rem; font-weight: 700; margin-bottom: 24px;">Legal</h4>
            <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 16px;">
              <li><a href="privacy.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">Privacy Policy</a></li>
              <li><a href="terms.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">Terms & Conditions</a></li>
              <li><a href="guidelines.html" style="color: #9CA3AF; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#9CA3AF'">Community Guidelines</a></li>
            </ul>
          </div>
        </div>

        <!-- Footer Bottom -->
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 32px 0; flex-wrap: wrap; gap: 16px;">
          <p style="color: #6B7280; font-size: 0.9rem; margin: 0;">&copy; 2026 Brownbook Housing. Crafted for Indian Students Worldwide.</p>
          <div style="display: flex; align-items: center; gap: 8px; color: #9CA3AF; font-size: 0.9rem; font-weight:500;">
            <i data-lucide="globe" style="width: 16px; color:#AC8567;"></i> Made with <span style="color:#EF4444;">❤</span> in Boston
          </div>
        </div>
      </div>
      <style>
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .footer-brand { grid-column: 1 / -1; padding-right: 0 !important; margin-bottom: 20px; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      </style>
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
  // Setup notifications mockup list (only if logged in)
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

  // Bind user dropdown toggle (logged in)
  const userTrigger = document.getElementById("user-menu-trigger");
  const userDropdown = document.getElementById("user-dropdown");
  if (userTrigger && userDropdown) {
    userTrigger.addEventListener("click", function(e) {
      e.stopPropagation();
      closeAllDropdowns(userDropdown);
      userDropdown.classList.toggle("active");
    });
  }

  // Bind guest icon dropdown toggle (logged out)
  const guestTrigger  = document.getElementById("guest-menu-trigger");
  const guestDropdown = document.getElementById("guest-dropdown");
  const guestChevron  = document.getElementById("guest-chevron");

  if (guestTrigger && guestDropdown) {
    // Hover glow
    guestTrigger.addEventListener("mouseenter", () => {
      guestTrigger.style.boxShadow = "0 4px 14px rgba(74,55,40,0.4)";
      guestTrigger.style.transform = "translateY(-1px)";
    });
    guestTrigger.addEventListener("mouseleave", () => {
      if (!guestDropdown.classList.contains("active")) {
        guestTrigger.style.boxShadow = "0 2px 8px rgba(74,55,40,0.25)";
        guestTrigger.style.transform = "";
      }
    });

    guestTrigger.addEventListener("click", function(e) {
      e.stopPropagation();
      closeAllDropdowns(guestDropdown);
      const isOpen = guestDropdown.classList.toggle("active");
      // Rotate chevron
      if (guestChevron) guestChevron.style.transform = isOpen ? "rotate(180deg)" : "";
      // Keep glow while open
      guestTrigger.style.boxShadow = isOpen
        ? "0 4px 14px rgba(74,55,40,0.45)"
        : "0 2px 8px rgba(74,55,40,0.25)";
    });
  }

  // When any other dropdown opens, reset the guest chevron
  document.addEventListener("click", function() {
    if (guestChevron) guestChevron.style.transform = "";
    if (guestTrigger) {
      guestTrigger.style.boxShadow = "0 2px 8px rgba(74,55,40,0.25)";
      guestTrigger.style.transform = "";
    }
  });

  // Bind logout button
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function(e) {
      e.stopPropagation();
      logoutUser();
      if (window.showToast) window.showToast("You have been signed out.", "info");
      setTimeout(() => { window.location.href = "login.html"; }, 800);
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

// --- Wishlist / Bookmarks LocalStorage State ---
const BOOKMARKS_KEY = 'brownbook_saved_listings';

function getSavedListings() {
  const saved = localStorage.getItem(BOOKMARKS_KEY);
  return saved ? JSON.parse(saved) : [];
}

function isSavedListing(id) {
  const saved = getSavedListings();
  return saved.includes(id.toString());
}

function toggleSavedListing(id) {
  let saved = getSavedListings();
  const idStr = id.toString();
  
  if (saved.includes(idStr)) {
    saved = saved.filter(item => item !== idStr);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(saved));
    return false; // Removed
  } else {
    saved.push(idStr);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(saved));
    return true; // Added
  }
}

// Export globally
window.getSavedListings = getSavedListings;
window.isSavedListing = isSavedListing;
window.toggleSavedListing = toggleSavedListing;
