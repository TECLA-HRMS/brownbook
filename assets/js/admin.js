// Brownbook Housing - Admin Interface Engine
document.addEventListener("DOMContentLoaded", function() {
  // 1. Inject Admin Layout parts
  injectAdminSidebar();
  injectAdminTopbar();

  // 2. Initialize Lucide Icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // 3. Highlight Active Sidebar item
  highlightActiveSidebar();

  // 4. Setup table sorting & searching
  setupTableUtilities();

  // 5. Setup admin actions
  setupAdminActions();
});

// Inject Sidebar Navigation
function injectAdminSidebar() {
  const sidebarRoot = document.getElementById("admin-sidebar-root");
  if (!sidebarRoot) return;

  sidebarRoot.innerHTML = `
    <div class="admin-sidebar">
      <div class="admin-sidebar-header">
        <a href="dashboard.html" class="admin-logo">
          Brownbook<span>Admin</span>
        </a>
      </div>
      
      <ul class="admin-menu">
        <li class="admin-menu-item">
          <a href="dashboard.html" class="admin-menu-link" data-admin-page="dashboard">
            <i data-lucide="layout-dashboard" style="width:18px;"></i> Dashboard
          </a>
        </li>

        <li class="admin-menu-header">Users</li>
        <li class="admin-menu-item">
          <a href="users-all.html" class="admin-menu-link" data-admin-page="users-all">
            <i data-lucide="users" style="width:18px;"></i> All Students
          </a>
        </li>
        <li class="admin-menu-item">
          <a href="users-verified.html" class="admin-menu-link" data-admin-page="users-verified">
            <i data-lucide="user-check" style="width:18px;"></i> Verified Students
          </a>
        </li>

        <li class="admin-menu-header">Listings</li>
        <li class="admin-menu-item">
          <a href="listings-all.html" class="admin-menu-link" data-admin-page="listings-all">
            <i data-lucide="home" style="width:18px;"></i> All Listings
          </a>
        </li>

        <li class="admin-menu-header">Directory</li>
        <li class="admin-menu-item">
          <a href="universities.html" class="admin-menu-link" data-admin-page="universities">
            <i data-lucide="graduation-cap" style="width:18px;"></i> Universities
          </a>
        </li>
        <li class="admin-menu-item">
          <a href="neighborhoods.html" class="admin-menu-link" data-admin-page="neighborhoods">
            <i data-lucide="map" style="width:18px;"></i> Neighborhoods
          </a>
        </li>
        <li class="admin-menu-item">
          <a href="transportation.html" class="admin-menu-link" data-admin-page="transportation">
            <i data-lucide="train" style="width:18px;"></i> Transportation
          </a>
        </li>
        <li class="admin-menu-item">
          <a href="resources.html" class="admin-menu-link" data-admin-page="resources">
            <i data-lucide="shopping-bag" style="width:18px;"></i> Resources
          </a>
        </li>

        <li class="admin-menu-header">Site Content</li>
        <li class="admin-menu-item">
          <a href="content-homepage.html" class="admin-menu-link" data-admin-page="content-homepage">
            <i data-lucide="file-edit" style="width:18px;"></i> Homepage
          </a>
        </li>
        <li class="admin-menu-item">
          <a href="content-about.html" class="admin-menu-link" data-admin-page="content-about">
            <i data-lucide="file-text" style="width:18px;"></i> About / Contact
          </a>
        </li>
        <li class="admin-menu-item">
          <a href="media-library.html" class="admin-menu-link" data-admin-page="media-library">
            <i data-lucide="image" style="width:18px;"></i> Media Library
          </a>
        </li>

        <li class="admin-menu-header">Safety & Comm</li>
        <li class="admin-menu-item">
          <a href="messages-overview.html" class="admin-menu-link" data-admin-page="messages-overview">
            <i data-lucide="messages-square" style="width:18px;"></i> Chat Monitor
          </a>
        </li>
        <li class="admin-menu-item">
          <a href="reported-messages.html" class="admin-menu-link" data-admin-page="reported-messages">
            <i data-lucide="alert-octagon" style="width:18px;"></i> Reported Messages
          </a>
        </li>
        <li class="admin-menu-item">
          <a href="activity-log.html" class="admin-menu-link" data-admin-page="activity-log">
            <i data-lucide="activity" style="width:18px;"></i> Audit Activity Log
          </a>
        </li>

        <li class="admin-menu-header">System Settings</li>
        <li class="admin-menu-item">
          <a href="site-settings.html" class="admin-menu-link" data-admin-page="site-settings">
            <i data-lucide="sliders" style="width:18px;"></i> Site Settings
          </a>
        </li>
        <li class="admin-menu-item">
          <a href="seo-settings.html" class="admin-menu-link" data-admin-page="seo-settings">
            <i data-lucide="globe" style="width:18px;"></i> SEO / Social Settings
          </a>
        </li>
        <li class="admin-menu-item" style="border-top:1px solid rgba(255,255,255,0.1); margin-top:20px;">
          <a href="../frontend/index.html" class="admin-menu-link">
            <i data-lucide="external-link" style="width:18px;color:var(--color-accent-gold);"></i> View Public Site
          </a>
        </li>
      </ul>
    </div>
  `;
}

// Inject Top header bar
function injectAdminTopbar() {
  const topbarRoot = document.getElementById("admin-topbar-root");
  if (!topbarRoot) return;

  topbarRoot.innerHTML = `
    <header class="admin-topbar">
      <div class="admin-search">
        <i data-lucide="search" style="width:18px;height:18px;"></i>
        <input type="text" class="form-control" placeholder="Search tables globally..." id="global-table-search">
      </div>

      <div class="admin-profile-menu">
        <!-- Message Notification Indicator -->
        <button class="header-icon-btn" aria-label="Alerts" style="background-color:var(--color-bg-cream-1);">
          <i data-lucide="bell" style="width:18px;"></i>
          <span class="notification-badge-dot"></span>
        </button>

        <!-- Admin Profile -->
        <a href="admin-profile.html" style="display:flex; align-items:center; gap:8px;">
          <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80" alt="Admin Avatar" class="admin-avatar">
          <div style="font-size: 0.85rem; line-height:1.2;">
            <div style="font-weight: 700; color: var(--color-text-near-black);">Anand Mehta</div>
            <div style="font-size: 0.75rem; color: var(--color-text-muted);">Super Admin</div>
          </div>
        </a>
      </div>
    </header>
  `;
}

// Highlight sidebar items
function highlightActiveSidebar() {
  const currentPath = window.location.pathname;
  const pageName = currentPath.split("/").pop().replace(".html", "");
  
  const links = document.querySelectorAll(".admin-menu-link");
  links.forEach(link => {
    const pageAttr = link.getAttribute("data-admin-page");
    if (pageAttr === pageName) {
      link.classList.add("active");
    } else {
      // Sub-route match logic (e.g. users-verified match users link if needed, or university-form matches universities)
      if (pageName === "users-verified" && pageAttr === "users-verified") {
        link.classList.add("active");
      }
      if (pageName === "university-form" && pageAttr === "universities") {
        link.classList.add("active");
      }
      if (pageName === "neighborhood-form" && pageAttr === "neighborhoods") {
        link.classList.add("active");
      }
    }
  });
}

// Data sorting, search, and table operations
function setupTableUtilities() {
  // 1. Column Sorting
  const tables = document.querySelectorAll(".admin-table");
  tables.forEach(table => {
    const headers = table.querySelectorAll("th[data-sort]");
    headers.forEach(header => {
      // Append sort icon
      const icon = document.createElement("span");
      icon.innerHTML = '<i data-lucide="chevrons-up-down" style="width:14px;height:14px;display:inline;"></i>';
      header.appendChild(icon);

      let asc = true;
      header.style.cursor = "pointer";
      header.addEventListener("click", function() {
        const columnIndex = Array.from(header.parentElement.children).indexOf(header);
        const sortType = header.getAttribute("data-sort");
        const tbody = table.querySelector("tbody");
        const rows = Array.from(tbody.querySelectorAll("tr"));

        rows.sort((a, b) => {
          let cellA = a.children[columnIndex].textContent.trim();
          let cellB = b.children[columnIndex].textContent.trim();

          // Strip currency signs
          if (cellA.startsWith("$")) cellA = cellA.replace("$", "");
          if (cellB.startsWith("$")) cellB = cellB.replace("$", "");

          if (sortType === "number") {
            return asc ? parseFloat(cellA) - parseFloat(cellB) : parseFloat(cellB) - parseFloat(cellA);
          } else {
            return asc ? cellA.localeCompare(cellB) : cellB.localeCompare(cellA);
          }
        });

        // Re-append sorted rows
        tbody.innerHTML = "";
        rows.forEach(r => tbody.appendChild(r));
        asc = !asc;

        // Toggle sort icons
        headers.forEach(h => {
          const hIcon = h.querySelector("span");
          if (h === header) {
            hIcon.innerHTML = `<i data-lucide="${asc ? 'chevron-up' : 'chevron-down'}" style="width:14px;height:14px;display:inline;"></i>`;
          } else {
            hIcon.innerHTML = '<i data-lucide="chevrons-up-down" style="width:14px;height:14px;display:inline;"></i>';
          }
        });
        if (typeof lucide !== "undefined") lucide.createIcons();
      });
    });
  });

  // 2. Global Table search input handler
  const searchInput = document.getElementById("global-table-search");
  if (searchInput) {
    searchInput.addEventListener("input", function() {
      const query = searchInput.value.toLowerCase();
      const rows = document.querySelectorAll(".admin-table tbody tr");
      
      rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(query)) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
    });
  }

  // 3. Tab Filter for listings-all.html
  const listTabs = document.querySelectorAll(".listings-tab-btn");
  if (listTabs.length > 0) {
    listTabs.forEach(tab => {
      tab.addEventListener("click", function() {
        listTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const filterType = tab.getAttribute("data-filter-type"); // all, room, roommate, lease
        const rows = document.querySelectorAll(".admin-table tbody tr");

        rows.forEach(row => {
          const rowType = row.getAttribute("data-type");
          if (filterType === "all" || rowType === filterType) {
            row.style.display = "";
          } else {
            row.style.display = "none";
          }
        });
      });
    });
  }
}

// Administrative Actions Mock triggers
function setupAdminActions() {
  // Verification updates
  const verifBtn = document.getElementById("admin-verify-btn");
  const statusBadge = document.getElementById("admin-status-badge");
  if (verifBtn && statusBadge) {
    verifBtn.addEventListener("click", function() {
      statusBadge.textContent = "Verified";
      statusBadge.className = "status-pill status-verified";
      verifBtn.style.display = "none";
      
      // Notify parent/toast
      if (window.showToast) {
        window.showToast("Student profile approved and verified!", "success");
      }
    });
  }

  // Flag/Hide Toggle on listings
  const flagBtn = document.getElementById("admin-flag-btn");
  const listStatusBadge = document.getElementById("admin-list-status-badge");
  if (flagBtn && listStatusBadge) {
    flagBtn.addEventListener("click", function() {
      if (flagBtn.textContent.includes("Flag")) {
        listStatusBadge.textContent = "Flagged";
        listStatusBadge.className = "status-pill status-flagged";
        flagBtn.innerHTML = '<i data-lucide="eye" style="width:14px;"></i> Restore Listing';
        if (window.showToast) window.showToast("Listing has been flagged for review.", "warning");
      } else {
        listStatusBadge.textContent = "Active";
        listStatusBadge.className = "status-pill status-active";
        flagBtn.innerHTML = '<i data-lucide="flag" style="width:14px;"></i> Flag Listing';
        if (window.showToast) window.showToast("Listing restored to active view.", "success");
      }
      if (typeof lucide !== "undefined") lucide.createIcons();
    });
  }

  // Generic Row delete action
  document.body.addEventListener("click", function(e) {
    const deleteBtn = e.target.closest(".row-delete-btn");
    if (!deleteBtn) return;

    if (confirm("Are you sure you want to delete this item? This action is mock-only but irreversible.")) {
      const row = deleteBtn.closest("tr");
      if (row) {
        row.style.opacity = "0.3";
        setTimeout(() => {
          row.remove();
          if (window.showToast) window.showToast("Selected item removed successfully.", "success");
        }, 500);
      }
    }
  });

  // Load audit logs dynamically if activity logs container exists
  const logsList = document.getElementById("activity-logs-list");
  if (logsList && window.BrownbookData) {
    logsList.innerHTML = window.BrownbookData.activityLogs.map(log => `
      <li class="activity-item">
        <div class="activity-time">${log.timestamp} &bull; Admin: ${log.admin}</div>
        <div style="font-weight: 600; color: var(--color-text-near-black);">${log.action}</div>
      </li>
    `).join("");
  }
}
