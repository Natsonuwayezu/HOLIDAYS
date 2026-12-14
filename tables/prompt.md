Locked. **Option B**: reference look verbatim, section visibility filtered by `state.currentUser.role`.

Here's the complete replacement. Paste in order.

---

## PART 1 — CSS

Open `index.html`. Scroll to the bottom of the `<style>` block (right before `</style>`). **Delete everything after the current `SECTION 22 — ATTENDANCE MODULE` block and everything you've added since.** Then append this **verbatim**:

```css
/* ═══════════════════════════════════════════════════════════════════
   SHELL v10 — Reference topbar-sidebar.html (verbatim, Option B)
   Sidebar + Topbar + Hub + Year/Term pills + Help Center + WhatsApp.
   This block supersedes all previous shell styles.
   ═══════════════════════════════════════════════════════════════════ */

* { margin: 0; padding: 0; box-sizing: border-box; }

:root {
    --bg-body: #0a1628;
    --bg-main: #f1f5f9;
    --text-body: #f1f5f9;

    --sidebar-w: 272px;
    --sidebar-bg: #080f1e;
    --sidebar-surface: #0d1625;
    --sidebar-border: rgba(255, 255, 255, 0.06);
    --sidebar-hover: rgba(255, 255, 255, 0.04);
    --sidebar-text: #f1f5f9;
    --sidebar-text-muted: #64748b;
    --sidebar-text-dim: #94a3b8;
    --sidebar-active-bg: rgba(59, 130, 246, 0.18);
    --sidebar-active-color: #60a5fa;

    --topbar-bg: #0f1f33;
    --topbar-border: rgba(255, 255, 255, 0.06);
    --topbar-text: #f1f5f9;
    --topbar-text-muted: #94a3b8;
    --topbar-text-dim: #475569;
    --topbar-hover: rgba(255, 255, 255, 0.06);

    --card-bg: rgba(255, 255, 255, 0.03);
    --card-border: rgba(255, 255, 255, 0.07);
    --card-hover: rgba(59, 130, 246, 0.08);
    --card-text: #e2e8f0;
    --card-text-muted: #475569;

    --page-body-bg: #f1f5f9;
    --page-body-text: #1e293b;

    --toast-bg: #1e293b;
    --toast-text: #f1f5f9;
    --toast-text-muted: #94a3b8;

    --dropdown-bg: #0f1f33;
    --dropdown-border: rgba(255, 255, 255, 0.06);
    --dropdown-text: #94a3b8;
    --dropdown-hover: rgba(255, 255, 255, 0.06);

    --badge-dropdown-bg: #0d1a2e;

    --accent: #3b82f6;
    --accent-glow: rgba(59, 130, 246, 0.18);
    --accent-light: #60a5fa;
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
    --transition: 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    --radius: 10px;
    --shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

[data-theme="light"] {
    --bg-body: #eef2f5;
    --bg-main: #ffffff;
    --text-body: #1e293b;

    --sidebar-bg: #ffffff;
    --sidebar-surface: #f8fafc;
    --sidebar-border: #e2e8f0;
    --sidebar-hover: #f1f5f9;
    --sidebar-text: #1e293b;
    --sidebar-text-muted: #64748b;
    --sidebar-text-dim: #94a3b8;
    --sidebar-active-bg: rgba(59, 130, 246, 0.1);
    --sidebar-active-color: #3b82f6;

    --topbar-bg: #ffffff;
    --topbar-border: #e2e8f0;
    --topbar-text: #1e293b;
    --topbar-text-muted: #64748b;
    --topbar-text-dim: #94a3b8;
    --topbar-hover: #f1f5f9;

    --card-bg: #ffffff;
    --card-border: #e2e8f0;
    --card-hover: #f8fafc;
    --card-text: #1e293b;
    --card-text-muted: #64748b;

    --page-body-bg: #f1f5f9;
    --page-body-text: #1e293b;

    --toast-bg: #ffffff;
    --toast-text: #1e293b;
    --toast-text-muted: #64748b;

    --dropdown-bg: #ffffff;
    --dropdown-border: #e2e8f0;
    --dropdown-text: #64748b;
    --dropdown-hover: #f1f5f9;

    --badge-dropdown-bg: #ffffff;

    --shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}

body {
    font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: var(--bg-body);
    color: var(--text-body);
    display: flex;
    height: 100vh;
    overflow: hidden;
}

/* Sidebar */
.sidebar {
    width: var(--sidebar-w, 272px);
    min-width: var(--sidebar-w, 272px);
    background: var(--sidebar-bg);
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow: hidden;
    position: relative;
    z-index: 100;
    box-shadow: 4px 0 40px rgba(0, 0, 0, 0.35);
    transition: background var(--transition), border-color var(--transition);
}
[data-theme="light"] .sidebar { box-shadow: 4px 0 40px rgba(0, 0, 0, 0.06); }
.sidebar::after {
    content: '';
    position: absolute;
    top: 0; right: 0; bottom: 0;
    width: 1px;
    background: linear-gradient(180deg, transparent 0%, rgba(59, 130, 246, 0.4) 30%, rgba(139, 92, 246, 0.4) 60%, transparent 100%);
    animation: borderGlow 4s ease-in-out infinite alternate;
}
@keyframes borderGlow { 0% { opacity: 0.3; } 100% { opacity: 0.8; } }

.sidebar-header {
    padding: 16px 16px 12px;
    flex-shrink: 0;
    border-bottom: 1px solid var(--sidebar-border);
    transition: border-color var(--transition);
}
.school-brand { display: flex; align-items: center; gap: 10px; }
.logo-box {
    width: 46px; height: 46px;
    border-radius: 12px;
    background: linear-gradient(135deg, #1a3a5c 0%, #3b82f6 100%);
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
    box-shadow: 0 4px 16px rgba(59, 130, 246, 0.3);
    position: relative;
    overflow: hidden;
}
.logo-box::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, transparent 60%);
}
.brand-text { flex: 1; min-width: 0; }
.brand-name {
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 700;
    color: var(--sidebar-text);
    letter-spacing: 0.3px;
    line-height: 1.2;
    transition: color var(--transition);
}
.brand-sub {
    font-size: 10px;
    color: var(--sidebar-text-muted);
    letter-spacing: 0.2px;
    margin-top: 1px;
    transition: color var(--transition);
}

.badge-row {
    display: flex;
    gap: 6px;
    margin-top: 10px;
    position: relative;
    flex-wrap: wrap;
    z-index: 50;
    align-items: center;
}
.badge-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px 4px 8px;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--sidebar-border);
    font-size: 10.5px;
    font-weight: 500;
    color: var(--sidebar-text-dim);
    cursor: pointer;
    user-select: none;
    transition: background var(--transition), border-color var(--transition), color var(--transition);
    position: relative;
    z-index: 10;
}
.badge-pill:hover { background: rgba(255, 255, 255, 0.12); border-color: rgba(255, 255, 255, 0.2); }
[data-theme="light"] .badge-pill { background: rgba(0, 0, 0, 0.04); border-color: #e2e8f0; }
[data-theme="light"] .badge-pill:hover { background: rgba(0, 0, 0, 0.08); border-color: #cbd5e1; }
.badge-pill strong { color: var(--sidebar-text); font-weight: 600; transition: color var(--transition); }
.badge-pill .dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
.badge-pill .dot.green { background: var(--success); }
.badge-pill .dot.blue { background: var(--accent); }
.badge-pill .dot.amber { background: var(--warning); }
.badge-pill .dot.locked {
    background: var(--warning);
    font-size: 8px;
    display: inline-flex; align-items: center; justify-content: center;
    width: 14px; height: 14px;
    border-radius: 50%;
    color: #0a1628;
    font-weight: 700;
    line-height: 1;
}
.badge-pill .badge-chevron { font-size: 9px; opacity: 0.5; transition: transform 0.25s ease; }
.badge-pill.open .badge-chevron { transform: rotate(180deg); }

.badge-dropdown {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    min-width: 200px;
    background: var(--badge-dropdown-bg) !important;
    border: 1px solid var(--sidebar-border);
    border-radius: 12px;
    padding: 8px 0;
    box-shadow: var(--shadow);
    z-index: 99999;
    display: none;
    animation: dropIn 0.18s cubic-bezier(0.22, 1, 0.36, 1);
    transition: background var(--transition), border-color var(--transition);
}
[data-theme="light"] .badge-dropdown { background: #ffffff !important; border-color: #e2e8f0; }
.badge-dropdown.open { display: block; }
@keyframes dropIn {
    from { opacity: 0; transform: translateY(-6px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}
.badge-dropdown-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px;
    font-size: 13px;
    color: var(--sidebar-text-dim);
    cursor: pointer;
    transition: background 0.15s, color 0.15s;
    white-space: nowrap;
    background: transparent;
    border-radius: 0;
}
.badge-dropdown-item:hover { background: rgba(59, 130, 246, 0.2); color: var(--sidebar-text); }
[data-theme="light"] .badge-dropdown-item:hover { background: #f1f5f9; }
.badge-dropdown-item.active { color: var(--sidebar-text); background: rgba(59, 130, 246, 0.15); }
[data-theme="light"] .badge-dropdown-item.active { background: #dbeafe; }
.badge-dropdown-item .check { font-size: 13px; color: var(--accent-light); opacity: 0; transition: opacity 0.15s; margin-left: auto; }
.badge-dropdown-item.active .check { opacity: 1; }

.faq-button {
    width: 28px; height: 28px;
    border-radius: 50%;
    border: none;
    background-color: #ffe53b;
    background-image: linear-gradient(147deg, #ffe53b 0%, #ff2525 74%);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);
    position: relative;
    flex-shrink: 0;
    transition: transform 0.2s;
    padding: 0;
}
.faq-button:hover { transform: scale(1.1); }
.faq-button svg { height: 14px; width: 14px; fill: white; }
.faq-button:hover svg { animation: jello-vertical 0.7s both; }
@keyframes jello-vertical {
    0% { transform: scale3d(1, 1, 1); }
    30% { transform: scale3d(0.75, 1.25, 1); }
    40% { transform: scale3d(1.25, 0.75, 1); }
    50% { transform: scale3d(0.85, 1.15, 1); }
    65% { transform: scale3d(1.05, 0.95, 1); }
    75% { transform: scale3d(0.95, 1.05, 1); }
    100% { transform: scale3d(1, 1, 1); }
}
.faq-button .tooltip {
    position: absolute;
    top: -30px;
    opacity: 0;
    background-color: #ffe53b;
    background-image: linear-gradient(147deg, #ffe53b 0%, #ff2525 74%);
    color: white;
    padding: 3px 8px;
    border-radius: 4px;
    font-size: 9px;
    font-weight: 600;
    display: flex; align-items: center; justify-content: center;
    transition-duration: 0.2s;
    pointer-events: none;
    letter-spacing: 0.3px;
    white-space: nowrap;
}
.faq-button .tooltip::before {
    position: absolute;
    content: "";
    width: 6px; height: 6px;
    background-color: #ff2525;
    transform: rotate(45deg);
    bottom: -3px;
    transition-duration: 0.3s;
}
.faq-button:hover .tooltip { top: -35px; opacity: 1; transition-duration: 0.3s; }

.sidebar-nav {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 8px 8px 12px;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.06) transparent;
}
.sidebar-nav::-webkit-scrollbar { width: 3px; }
.sidebar-nav::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.08); border-radius: 10px; }
[data-theme="light"] .sidebar-nav::-webkit-scrollbar-thumb { background: #cbd5e1; }

.nav-section-label {
    padding: 12px 10px 4px;
    font-size: 9px;
    font-weight: 700;
    color: var(--sidebar-text-muted);
    text-transform: uppercase;
    letter-spacing: 1.4px;
    transition: color var(--transition);
}
[data-theme="light"] .nav-section-label { color: #94a3b8; }

.nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 8px;
    cursor: pointer;
    color: var(--sidebar-text-muted);
    font-size: 13px;
    font-weight: 500;
    margin: 1px 0;
    transition: background 0.18s, color 0.18s;
    text-decoration: none;
    position: relative;
}
.nav-item i { width: 18px; font-size: 14px; text-align: center; flex-shrink: 0; color: var(--sidebar-text-muted); transition: color 0.18s; }
.nav-item:hover { background: var(--sidebar-hover); color: var(--sidebar-text); }
.nav-item:hover i { color: var(--sidebar-text-dim); }
.nav-item.active { background: var(--sidebar-active-bg); color: var(--sidebar-text); }
.nav-item.active i { color: var(--sidebar-active-color); }
.nav-item.active::before {
    content: '';
    position: absolute;
    left: 0; top: 20%; bottom: 20%;
    width: 3px;
    background: var(--accent);
    border-radius: 0 3px 3px 0;
}

.nav-group { margin: 1px 0; }
.nav-group-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 8px;
    cursor: pointer;
    color: var(--sidebar-text-muted);
    font-size: 13px;
    font-weight: 500;
    user-select: none;
    transition: background 0.18s, color 0.18s;
}
.nav-group-header svg { width: 18px; height: 18px; flex-shrink: 0; stroke: var(--sidebar-text-muted); transition: stroke 0.2s; }
.nav-group-header .label { flex: 1; }
.nav-group-header:hover { background: var(--sidebar-hover); color: var(--sidebar-text); }
.nav-group-header:hover svg { stroke: var(--sidebar-text-dim); }
.nav-group-header.open { color: var(--sidebar-text); }
.nav-group-header.open svg:first-of-type { stroke: var(--sidebar-active-color); }
.nav-chevron { font-size: 10px; color: var(--sidebar-text-muted); transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s; flex-shrink: 0; }
.nav-group-header.open .nav-chevron { transform: rotate(90deg); color: var(--sidebar-text-dim); }
.nav-group-header i { width: 18px; font-size: 16px; text-align: center; flex-shrink: 0; color: var(--sidebar-text-muted); transition: color 0.2s; }
.nav-group-header:hover i { color: var(--sidebar-text-dim); }
.nav-group-header.open i { color: var(--sidebar-active-color); }

.nav-children {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease, margin 0.25s ease;
    opacity: 0;
    margin-left: 22px;
    padding-left: 10px;
    border-left: 1px solid var(--sidebar-border);
}
.nav-children.open { grid-template-rows: 1fr; opacity: 1; margin-bottom: 4px; }
.nav-children-inner { overflow: hidden; padding: 3px 0 3px 2px; }

.nav-child {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border-radius: 6px;
    cursor: pointer;
    color: var(--sidebar-text-muted);
    font-size: 12.5px;
    margin: 1px 0;
    transition: background 0.15s, color 0.15s;
    position: relative;
}
.nav-child .child-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--sidebar-text-muted); flex-shrink: 0; transition: background 0.2s, transform 0.2s; }
.nav-child .child-label { flex: 1; }
.nav-child:hover { background: rgba(255, 255, 255, 0.03); color: var(--sidebar-text-dim); }
.nav-child:hover .child-dot { background: var(--sidebar-text-dim); }
.nav-child.active { color: var(--sidebar-active-color); }
.nav-child.active .child-dot { background: var(--accent); transform: scale(1.4); }
[data-theme="light"] .nav-child:hover { background: #f8fafc; }
.child-badge { margin-left: auto; font-size: 9px; font-weight: 700; padding: 1px 6px; border-radius: 99px; line-height: 16px; background: #1e3a8a; color: #93c5fd; flex-shrink: 0; }
.child-badge.red { background: #7f1d1d; color: #fca5a5; }
.child-badge.green { background: #064e3b; color: #6ee7b7; }
.child-badge.amber { background: #78350f; color: #fde68a; }
[data-theme="light"] .child-badge { background: #dbeafe; color: #1e40af; }
[data-theme="light"] .child-badge.red { background: #fee2e2; color: #991b1b; }
[data-theme="light"] .child-badge.green { background: #d1fae5; color: #065f46; }
[data-theme="light"] .child-badge.amber { background: #fef3c7; color: #92400e; }

.user-profile {
    flex-shrink: 0;
    padding: 12px 14px;
    border-top: 1px solid var(--sidebar-border);
    display: flex;
    align-items: center;
    gap: 10px;
    background: var(--sidebar-surface);
    position: relative;
    transition: background var(--transition), border-color var(--transition);
}
[data-theme="light"] .user-profile { background: #f8fafc; border-top-color: #e2e8f0; }
.user-profile .user-avatar {
    width: 34px; height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, #1e3a5f, #3b82f6);
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700;
    color: #93c5fd;
    flex-shrink: 0;
    border: 1.5px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 0 12px rgba(59, 130, 246, 0.2);
}
.user-profile .user-info { flex: 1; min-width: 0; }
.user-profile .user-name { font-size: 12.5px; font-weight: 600; color: var(--sidebar-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color var(--transition); }
.user-profile .user-role { font-size: 10px; color: var(--sidebar-text-muted); text-transform: capitalize; letter-spacing: 0.2px; transition: color var(--transition); }
.user-profile .logout-btn { width: 28px; height: 28px; border-radius: 7px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--sidebar-text-muted); transition: background 0.2s, color 0.2s; flex-shrink: 0; }
.user-profile .logout-btn:hover { background: rgba(239, 68, 68, 0.12); color: #ef4444; }
.user-profile .logout-btn i { font-size: 13px; }

.topbar {
    background: var(--topbar-bg);
    border-bottom: 1px solid var(--topbar-border);
    padding: 10px 28px 8px;
    position: sticky;
    top: 0;
    z-index: 50;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 rgba(255, 255, 255, 0.03), 0 4px 24px rgba(0, 0, 0, 0.15);
    transition: background var(--transition), border-color var(--transition);
}
[data-theme="light"] .topbar { background: #ffffff; border-bottom-color: #e2e8f0; box-shadow: 0 1px 0 rgba(0, 0, 0, 0.03), 0 4px 24px rgba(0, 0, 0, 0.06); }
.topbar-row1 { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 44px; }
.topbar-left { display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; }
.topbar-center { display: flex; align-items: center; gap: 14px; flex-shrink: 0; }
.topbar-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
.hamburger-btn { display: none; width: 38px; height: 38px; border-radius: var(--radius); border: 1px solid var(--topbar-border); background: var(--topbar-hover); color: var(--topbar-text-muted); align-items: center; justify-content: center; cursor: pointer; transition: all var(--transition); font-size: 16px; flex-shrink: 0; }
.hamburger-btn:hover { background: var(--topbar-hover); border-color: var(--topbar-border); color: var(--topbar-text); }
.hamburger-btn:active { transform: scale(0.95); }
.page-title-group { display: flex; flex-direction: column; min-width: 0; }
.page-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: var(--topbar-text); letter-spacing: -0.3px; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color var(--transition); }
.page-title .highlight { color: var(--accent); }
.page-subtitle { font-size: 11px; color: var(--topbar-text-dim); letter-spacing: 0.2px; font-weight: 400; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color var(--transition); }
.date-display { display: flex; align-items: center; gap: 8px; background: var(--topbar-hover); padding: 4px 14px 4px 12px; border-radius: 99px; border: 1px solid var(--topbar-border); transition: all var(--transition); }
.date-display:hover { background: var(--topbar-hover); border-color: var(--topbar-border); }
.date-display .date-icon { color: var(--topbar-text-dim); font-size: 13px; opacity: 0.6; }
.date-display .date-text { font-size: 13px; font-weight: 500; color: var(--topbar-text-muted); transition: color var(--transition); }
.date-display .date-text .day { color: var(--topbar-text); }
.date-display .date-text .year { color: var(--topbar-text-dim); }
.date-display .divider { width: 1px; height: 16px; background: var(--topbar-border); transition: background var(--transition); }
.date-display .time-text { font-size: 12px; font-weight: 500; color: var(--topbar-text-dim); font-variant-numeric: tabular-nums; transition: color var(--transition); }
.install-btn { display: none; align-items: center; gap: 8px; padding: 6px 14px 6px 12px; border-radius: 99px; border: 1px solid var(--topbar-border); background: var(--accent-glow); color: var(--accent); font-size: 12px; font-weight: 600; cursor: pointer; transition: all var(--transition); font-family: inherit; }
.install-btn:hover { background: rgba(59, 130, 246, 0.2); border-color: var(--accent); transform: translateY(-1px); }
.install-btn.show { display: flex; }
.install-btn i { font-size: 14px; }
.icon-btn { width: 38px; height: 38px; border-radius: var(--radius); border: 1px solid var(--topbar-border); background: transparent; color: var(--topbar-text-muted); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all var(--transition); position: relative; font-size: 15px; }
.icon-btn:hover { background: var(--topbar-hover); border-color: var(--topbar-border); color: var(--topbar-text); }
.icon-btn:active { transform: scale(0.95); }
.icon-btn .notif-count { position: absolute; top: -4px; right: -4px; font-size: 9px; font-weight: 700; background: var(--danger); color: white; min-width: 18px; height: 18px; border-radius: 99px; display: flex; align-items: center; justify-content: center; border: 2px solid var(--topbar-bg); transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
[data-theme="light"] .icon-btn .notif-count { border-color: #ffffff; }
.icon-btn .notif-count.hidden { transform: scale(0); }
.user-avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, #1a3a5c, var(--accent)); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: #93c5fd; flex-shrink: 0; border: 1.5px solid rgba(255, 255, 255, 0.08); }
.user-menu { display: flex; align-items: center; gap: 10px; padding: 3px 14px 3px 3px; border-radius: 99px; border: 1px solid var(--topbar-border); background: transparent; cursor: pointer; transition: all var(--transition); position: relative; }
.user-menu:hover { background: var(--topbar-hover); border-color: var(--topbar-border); }
.user-menu .user-avatar { width: 32px; height: 32px; font-size: 11px; }
.user-menu .user-info .name { font-size: 12.5px; font-weight: 600; color: var(--topbar-text); line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100px; transition: color var(--transition); }
.user-menu .user-info .role { font-size: 9.5px; font-weight: 500; color: var(--topbar-text-dim); text-transform: uppercase; letter-spacing: 0.5px; transition: color var(--transition); }
.user-menu .chevron { font-size: 10px; color: var(--topbar-text-dim); transition: transform var(--transition), color var(--transition); margin-left: 2px; }
.user-menu.open .chevron { transform: rotate(180deg); }
.dropdown { position: absolute; top: calc(100% + 8px); right: 0; min-width: 220px; background: var(--dropdown-bg); border: 1px solid var(--dropdown-border); border-radius: var(--radius); padding: 6px 0; box-shadow: var(--shadow); opacity: 0; visibility: hidden; transform: translateY(-8px) scale(0.97); transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1); z-index: 200; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
.dropdown.open { opacity: 1; visibility: visible; transform: translateY(0) scale(1); }
.dropdown-item { display: flex; align-items: center; gap: 10px; padding: 8px 16px; font-size: 12.5px; color: var(--dropdown-text); cursor: pointer; transition: all 0.15s; border: none; background: transparent; width: 100%; text-align: left; font-family: inherit; }
.dropdown-item:hover { background: var(--dropdown-hover); color: var(--topbar-text); }
.dropdown-item .icon { font-size: 14px; width: 20px; text-align: center; opacity: 0.6; }
.dropdown-item .label { flex: 1; }
.dropdown-item .shortcut { font-size: 9px; color: var(--topbar-text-dim); background: var(--topbar-hover); padding: 1px 6px; border-radius: 4px; }
.dropdown-divider { height: 1px; background: var(--dropdown-border); margin: 4px 12px; }
.dropdown-item.danger { color: var(--danger); }
.dropdown-item.danger:hover { background: rgba(239, 68, 68, 0.08); color: var(--danger); }
.dropdown-header { display: flex; align-items: center; gap: 12px; padding: 10px 16px 8px; margin-bottom: 4px; }
.dropdown-header .user-avatar { width: 36px; height: 36px; font-size: 12px; }
.dropdown-header .user-info { flex: 1; min-width: 0; }
.dropdown-header .user-info .name { font-size: 13px; font-weight: 600; color: var(--topbar-text); line-height: 1.2; }
.dropdown-header .user-info .role { font-size: 10px; font-weight: 500; color: var(--topbar-text-dim); text-transform: capitalize; letter-spacing: 0.5px; }
[data-theme="light"] .dropdown-header .user-info .name { color: #1e293b; }
[data-theme="light"] .dropdown-header .user-info .role { color: #94a3b8; }

.topbar-row2 { display: flex; align-items: center; gap: 16px; margin-top: 6px; padding-top: 8px; border-top: 1px solid var(--topbar-border); flex-wrap: wrap; transition: border-color var(--transition); }
.year-badge { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 500; color: var(--topbar-text-dim); transition: color var(--transition); }
.year-badge strong { color: var(--topbar-text); font-weight: 600; transition: color var(--transition); }
.year-badge .status-dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
.year-badge .status-dot.active { background: var(--success); animation: pulse 2s ease-in-out infinite; }
.year-badge .status-dot.inactive { background: var(--topbar-text-dim); }
.year-badge .status-dot.locked { background: var(--warning); }
@keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.3; transform: scale(0.7); } }
.term-badge { font-size: 12px; font-weight: 600; color: var(--topbar-text-dim); padding: 3px 12px; border-radius: 99px; background: var(--topbar-hover); border: 1px solid var(--topbar-border); transition: all var(--transition); }
.term-badge strong { color: var(--topbar-text); transition: color var(--transition); }
.progress-container { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 140px; max-width: 300px; }
.progress-container .progress-bar { flex: 1; height: 4px; background: var(--topbar-hover); border-radius: 99px; overflow: hidden; position: relative; transition: background var(--transition); }
.progress-container .progress-bar .progress-fill { height: 100%; border-radius: 99px; background: linear-gradient(90deg, var(--accent), var(--success)); transition: width 0.8s cubic-bezier(0.22, 1, 0.36, 1); width: 0%; }
.progress-container .progress-text { font-size: 11px; font-weight: 600; color: var(--topbar-text-dim); min-width: 36px; text-align: right; font-variant-numeric: tabular-nums; transition: color var(--transition); }
.phase-badge { font-size: 10px; font-weight: 600; padding: 3px 12px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.5px; background: var(--accent-glow); color: var(--accent); border: 1px solid rgba(59, 130, 246, 0.15); white-space: nowrap; transition: all var(--transition); }
.phase-badge.pre { background: rgba(16, 185, 129, 0.1); color: var(--success); border-color: rgba(16, 185, 129, 0.15); }
.phase-badge.post { background: rgba(245, 158, 11, 0.1); color: var(--warning); border-color: rgba(245, 158, 11, 0.15); }
.phase-badge.complete { background: rgba(16, 185, 129, 0.08); color: var(--success); border-color: rgba(16, 185, 129, 0.1); }
.phase-badge.upcoming { background: rgba(255, 255, 255, 0.03); color: var(--topbar-text-dim); border-color: rgba(255, 255, 255, 0.05); }
[data-theme="light"] .phase-badge.upcoming { background: #f1f5f9; color: #94a3b8; border-color: #e2e8f0; }
.days-remaining { font-size: 11px; font-weight: 500; color: var(--topbar-text-dim); white-space: nowrap; display: flex; align-items: center; gap: 4px; transition: color var(--transition); }
.days-remaining strong { color: var(--topbar-text-muted); font-weight: 600; transition: color var(--transition); }

.sidebar-overlay { display: none; position: fixed; inset: 0; background: rgba(0, 0, 0, 0); backdrop-filter: blur(0px); z-index: 90; transition: background 0.35s ease, backdrop-filter 0.35s ease; }
.sidebar-overlay.show { display: block; background: rgba(0, 0, 0, 0.45); backdrop-filter: blur(4px); }
[data-theme="light"] .sidebar-overlay.show { background: rgba(0, 0, 0, 0.25); }

.main-content { flex: 1; display: flex; flex-direction: column; background: var(--page-body-bg); overflow: hidden; transition: background var(--transition); min-width: 0; }
.page-body { flex: 1; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 6px; padding: 40px; text-align: center; overflow-y: auto; transition: color var(--transition); }
.page-body h2 { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: var(--page-body-text); transition: color var(--transition); }
.page-body p { font-size: 13px; max-width: 380px; color: var(--topbar-text-dim); transition: color var(--transition); }

#toast-container { position: fixed; bottom: 20px; right: 20px; z-index: 9999; display: flex; flex-direction: column-reverse; gap: 10px; max-width: 380px; width: 100%; pointer-events: none; }
.toast { pointer-events: auto; background: var(--toast-bg); border-radius: 12px; box-shadow: var(--shadow); padding: 13px 16px; display: flex; align-items: flex-start; gap: 12px; border: 1px solid var(--topbar-border); animation: toastIn 0.35s cubic-bezier(0.22, 1, 0.36, 1); position: relative; overflow: hidden; transition: background var(--transition), border-color var(--transition); }
.toast.hiding { animation: toastOut 0.3s ease forwards; }
@keyframes toastIn { from { opacity: 0; transform: translateX(60px) scale(0.95); } to { opacity: 1; transform: translateX(0) scale(1); } }
@keyframes toastOut { from { opacity: 1; transform: translateX(0) scale(1); } to { opacity: 0; transform: translateX(60px) scale(0.95); } }
.toast-icon-wrap { width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
.toast-body { flex: 1; min-width: 0; }
.toast-title { font-size: 13px; font-weight: 600; color: var(--toast-text); margin-bottom: 2px; transition: color var(--transition); }
.toast-msg { font-size: 12px; color: var(--toast-text-muted); line-height: 1.4; transition: color var(--transition); }
.toast-close { background: none; border: none; cursor: pointer; color: var(--toast-text-muted); font-size: 14px; padding: 3px; border-radius: 5px; flex-shrink: 0; transition: color 0.2s, background 0.2s; }
.toast-close:hover { color: var(--toast-text); background: var(--topbar-hover); }
.toast-progress { position: absolute; bottom: 0; left: 0; height: 3px; border-radius: 0 0 0 12px; animation: toastProgress var(--dur, 3.5s) linear forwards; }
@keyframes toastProgress { from { width: 100%; } to { width: 0; } }
.toast.success .toast-icon-wrap { background: rgba(16, 185, 129, 0.2); color: #34d399; }
.toast.success .toast-progress { background: #10b981; }
.toast.error .toast-icon-wrap { background: rgba(239, 68, 68, 0.2); color: #f87171; }
.toast.error .toast-progress { background: #ef4444; }
.toast.warning .toast-icon-wrap { background: rgba(245, 158, 11, 0.2); color: #fbbf24; }
.toast.warning .toast-progress { background: #f59e0b; }
.toast.info .toast-icon-wrap { background: rgba(59, 130, 246, 0.2); color: #60a5fa; }
.toast.info .toast-progress { background: #3b82f6; }

.hub-overlay { position: fixed; inset: 0; background: rgba(5, 10, 20, 0.85); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); z-index: 500; display: none; align-items: center; justify-content: center; padding: 20px; animation: hubFadeIn 0.25s ease; }
[data-theme="light"] .hub-overlay { background: rgba(255, 255, 255, 0.85); }
.hub-overlay.show { display: flex; }
@keyframes hubFadeIn { from { opacity: 0; } to { opacity: 1; } }
.hub-panel { background: linear-gradient(145deg, #0d1625 0%, #0f1f33 100%); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; width: 100%; max-width: 860px; max-height: 85vh; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 20px 80px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(59, 130, 246, 0.08); animation: hubSlideUp 0.35s cubic-bezier(0.22, 1, 0.36, 1); transition: background var(--transition), border-color var(--transition); }
[data-theme="light"] .hub-panel { background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%); border-color: #e2e8f0; box-shadow: 0 20px 80px rgba(0, 0, 0, 0.1); }
@keyframes hubSlideUp { from { opacity: 0; transform: translateY(30px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
.hub-header { display: flex; align-items: center; gap: 12px; padding: 20px 24px 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.07); flex-shrink: 0; }
[data-theme="light"] .hub-header { border-bottom-color: #e2e8f0; }
.hub-header-icon { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
.hub-header h2 { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: var(--sidebar-text); flex: 1; transition: color var(--transition); }
[data-theme="light"] .hub-header h2 { color: #1e293b; }
.hub-header-sub { font-size: 12px; color: var(--sidebar-text-muted); margin-top: 1px; transition: color var(--transition); }
.hub-close { width: 34px; height: 34px; border-radius: 8px; border: none; background: rgba(255, 255, 255, 0.06); color: var(--sidebar-text-muted); font-size: 16px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background 0.2s, color 0.2s; flex-shrink: 0; }
[data-theme="light"] .hub-close { background: #f1f5f9; color: #64748b; }
.hub-close:hover { background: rgba(239, 68, 68, 0.15); color: #ef4444; }
.hub-body { overflow-y: auto; padding: 20px 24px 24px; scrollbar-width: thin; scrollbar-color: rgba(255, 255, 255, 0.08) transparent; }
[data-theme="light"] .hub-body::-webkit-scrollbar-thumb { background: #cbd5e1; }
.hub-body::-webkit-scrollbar { width: 4px; }
.hub-body::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.08); border-radius: 99px; }
.hub-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px; }
.hub-card { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 14px; padding: 16px 14px 14px; cursor: pointer; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; transition: all 0.22s; position: relative; overflow: hidden; }
.hub-card::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(59, 130, 246, 0) 0%, rgba(59, 130, 246, 0) 100%); transition: background 0.3s; border-radius: inherit; }
.hub-card:hover { background: var(--card-hover); border-color: rgba(59, 130, 246, 0.3); transform: translateY(-3px); box-shadow: 0 8px 28px rgba(59, 130, 246, 0.15); }
[data-theme="light"] .hub-card:hover { background: #f8fafc; box-shadow: 0 8px 28px rgba(0, 0, 0, 0.06); }
.hub-card:hover::before { background: linear-gradient(135deg, rgba(59, 130, 246, 0.06) 0%, rgba(139, 92, 246, 0.04) 100%); }
.hub-card:active { transform: translateY(-1px); }
.hub-card-icon { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; margin-bottom: 2px; }
.hub-card-title { font-size: 13px; font-weight: 600; color: var(--card-text); line-height: 1.3; transition: color var(--transition); }
[data-theme="light"] .hub-card-title { color: #1e293b; }
.hub-card-desc { font-size: 11px; color: var(--card-text-muted); line-height: 1.4; transition: color var(--transition); }
[data-theme="light"] .hub-card-desc { color: #64748b; }

/* Help Center module */
.help-container { width: 100%; max-width: 1000px; margin: 0 auto; background: var(--card-bg); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-radius: 24px; border: 1px solid var(--card-border); padding: 32px 36px 36px; box-shadow: var(--shadow); position: relative; overflow: hidden; }
[data-theme="light"] .help-container { background: #ffffff; border-color: #e2e8f0; }
.help-container::before { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.03) 0%, transparent 60%); pointer-events: none; }
.help-header { display: flex; align-items: center; gap: 12px; margin-bottom: 28px; position: relative; z-index: 1; }
.help-header .back-btn { width: 40px; height: 40px; border-radius: 12px; border: 1px solid var(--card-border); background: var(--card-bg); color: var(--card-text-muted); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.2s, color 0.2s, transform 0.2s; font-size: 16px; flex-shrink: 0; }
.help-header .back-btn:hover { background: var(--card-hover); color: var(--card-text); transform: scale(1.05); }
.help-header .title-group { flex: 1; }
.help-header h1 { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 700; color: var(--card-text); letter-spacing: -0.3px; }
.help-header .sub { font-size: 13px; color: var(--card-text-muted); margin-top: 2px; }
.help-header .close-btn { width: 40px; height: 40px; border-radius: 12px; border: none; background: rgba(239, 68, 68, 0.08); color: var(--card-text-muted); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.2s, color 0.2s; font-size: 18px; flex-shrink: 0; }
.help-header .close-btn:hover { background: rgba(239, 68, 68, 0.2); color: #ef4444; }
.help-search-wrapper { position: relative; margin-bottom: 32px; z-index: 1; }
.help-search-input { width: 100%; padding: 16px 56px 16px 56px; font-size: 15px; border-radius: 14px; background: var(--card-bg); color: var(--card-text); border: 1px solid var(--card-border); outline: none; font-family: inherit; transition: box-shadow 0.3s; }
[data-theme="light"] .help-search-input { background: #f8fafc; }
.help-search-input::placeholder { color: var(--card-text-muted); }
.help-search-input:focus { box-shadow: 0 0 0 2px var(--accent-glow); border-color: var(--accent); }
.help-search-icon { position: absolute; left: 18px; top: 50%; transform: translateY(-50%); color: var(--card-text-muted); font-size: 18px; pointer-events: none; }
.help-section-label { font-size: 11px; font-weight: 700; color: var(--card-text-muted); text-transform: uppercase; letter-spacing: 1.2px; margin-bottom: 14px; margin-top: 6px; display: flex; align-items: center; gap: 10px; position: relative; z-index: 1; }
.help-section-label::after { content: ''; flex: 1; height: 1px; background: var(--card-border); }
.help-quick-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px; margin-bottom: 28px; position: relative; z-index: 1; }
.help-quick-card { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 14px; padding: 16px 14px 14px; cursor: pointer; transition: background 0.25s, border-color 0.25s, transform 0.2s, box-shadow 0.25s; display: flex; flex-direction: column; gap: 4px; position: relative; overflow: hidden; }
.help-quick-card:hover { background: rgba(59, 130, 246, 0.06); border-color: rgba(59, 130, 246, 0.2); transform: translateY(-3px); box-shadow: 0 8px 28px rgba(59, 130, 246, 0.08); }
.help-quick-card .qc-icon { width: 34px; height: 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 14px; margin-bottom: 4px; flex-shrink: 0; }
.help-quick-card .qc-title { font-size: 13px; font-weight: 600; color: var(--card-text); line-height: 1.3; }
.help-quick-card .qc-desc { font-size: 11px; color: var(--card-text-muted); line-height: 1.4; }
.help-quick-card .qc-badge { position: absolute; top: 10px; right: 10px; font-size: 8px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: var(--accent); background: var(--accent-glow); padding: 2px 8px; border-radius: 20px; }
.help-steps-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; position: relative; z-index: 1; }
.help-step-card { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 12px; padding: 14px 16px; cursor: pointer; transition: background 0.25s, border-color 0.25s, transform 0.2s; display: flex; align-items: center; gap: 12px; }
.help-step-card:hover { background: var(--card-hover); border-color: var(--accent); transform: translateX(4px); }
.help-step-card .step-num { font-size: 10px; font-weight: 700; color: var(--accent); background: var(--accent-glow); width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.help-step-card .step-content { flex: 1; min-width: 0; }
.help-step-card .step-title { font-size: 13px; font-weight: 500; color: var(--card-text); line-height: 1.3; }
.help-step-card .step-desc { font-size: 11px; color: var(--card-text-muted); margin-top: 1px; }
.help-step-card .step-icon { color: var(--card-text-muted); font-size: 14px; opacity: 0.4; transition: opacity 0.2s, transform 0.2s; }
.help-step-card:hover .step-icon { opacity: 0.8; transform: translateX(4px); }

.whatsapp-float { position: fixed; bottom: 32px; right: 32px; z-index: 999; width: 56px; height: 56px; border-radius: 50%; background: #25d366; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; color: white; box-shadow: 0 8px 32px rgba(37, 211, 102, 0.4); text-decoration: none; transition: transform 0.3s, box-shadow 0.3s; animation: whatsappPulse 3s infinite; }
.whatsapp-float:hover { transform: scale(1.1); box-shadow: 0 16px 48px rgba(37, 211, 102, 0.6); }
@keyframes whatsappPulse { 0%, 100% { box-shadow: 0 8px 32px rgba(37, 211, 102, 0.4), 0 0 0 0 rgba(37, 211, 102, 0.4); } 50% { box-shadow: 0 8px 32px rgba(37, 211, 102, 0.4), 0 0 0 16px rgba(37, 211, 102, 0); } }

@media (max-width: 820px) {
    .hamburger-btn { display: flex; }
    .sidebar { position: fixed; top: 0; left: 0; bottom: 0; transform: translateX(-100%); transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.38s ease; border-radius: 0 20px 20px 0; }
    .sidebar.mobile-open { transform: translateX(0); box-shadow: 8px 0 60px rgba(0, 0, 0, 0.4); }
    .sidebar-overlay.show { display: block; }
    .topbar { padding: 10px 20px 8px; }
    .page-title { font-size: 16px; }
    .progress-container { max-width: 200px; }
    .help-container { padding: 24px 18px 28px; border-radius: 20px; }
    .help-header h1 { font-size: 18px; }
}
@media (max-width: 640px) {
    .topbar { padding: 8px 16px 6px; }
    .topbar-row1 { min-height: 38px; }
    .hamburger-btn { width: 34px; height: 34px; font-size: 14px; }
    .page-title { font-size: 15px; }
    .page-subtitle { font-size: 10px; }
    .user-menu .user-info .name,
    .user-menu .user-info .role { display: none !important; }
    .user-menu { padding: 2px 8px 2px 2px !important; gap: 4px !important; }
    .user-menu .chevron { font-size: 9px !important; margin-left: 0 !important; }
    .icon-btn { width: 34px; height: 34px; font-size: 13px; }
    .page-body { padding: 24px 16px; }
    .help-quick-grid { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); }
    .help-steps-grid { grid-template-columns: 1fr; }
    .topbar-row2 { gap: 10px; margin-top: 4px; padding-top: 6px; }
    .year-badge, .term-badge { font-size: 11px; }
    .phase-badge { font-size: 9px; padding: 2px 10px; }
    .days-remaining { font-size: 10px; }
    .whatsapp-float { width: 48px; height: 48px; font-size: 1.4rem; bottom: 20px; right: 20px; }
}
@media (max-width: 480px) {
    .topbar { padding: 6px 12px 4px; }
    .topbar-row1 { min-height: 32px; gap: 10px; }
    .hamburger-btn { width: 30px; height: 30px; font-size: 12px; }
    .page-title { font-size: 13px; }
    .page-subtitle { display: none; }
    .date-display .date-text .year { display: none; }
    .date-display .divider { display: none; }
    .date-display .date-text { font-size: 11px; }
    .date-display .time-text { font-size: 10px; }
    .user-menu .user-avatar { width: 28px !important; height: 28px !important; font-size: 9px !important; }
    .user-menu { padding: 2px 6px 2px 2px !important; }
    .icon-btn { width: 30px; height: 30px; font-size: 12px; }
    .icon-btn .notif-count { font-size: 7px; min-width: 14px; height: 14px; top: -3px; right: -3px; }
    .dropdown { min-width: 180px; right: -10px; }
    .topbar-row2 { gap: 6px; margin-top: 2px; padding-top: 4px; flex-wrap: wrap; }
    .year-badge, .term-badge { font-size: 10px; }
    .progress-container { min-width: 80px; max-width: 120px; }
    .progress-container .progress-text { font-size: 9px; min-width: 24px; }
    .phase-badge { font-size: 8px; padding: 2px 8px; }
    .days-remaining { display: none; }
    .date-display .date-text .day { display: none; }
    .date-display .date-text { font-size: 10px; }
    .sidebar { width: 260px; min-width: 260px; }
    .help-quick-grid { grid-template-columns: 1fr 1fr; gap: 8px; }
    .help-quick-card { padding: 12px 10px; }
    .help-quick-card .qc-icon { width: 28px; height: 28px; font-size: 12px; }
    .help-header h1 { font-size: 16px; }
    .help-header .back-btn, .help-header .close-btn { width: 34px; height: 34px; font-size: 14px; }
    .help-search-input { font-size: 13px; height: 44px; padding-inline: 40px 40px; border-radius: 12px; }
    .help-search-icon { left: 12px; font-size: 16px; }
}
```

---

## PART 2 — HTML

Find and **delete** the entire `<div id="app-page">...</div>` block and the `<button id="back-to-top">` after it. Also delete `<div id="sidebar-overlay" onclick="toggleSidebar()"></div>` further up in `<body>`.

Then, right after `<body>` (and after the `<div id="toast-container"></div>` and `<div id="modals-container"></div>` if they already exist, else create them), insert:

```html
<div id="toast-container"></div>
<div id="modals-container"></div>

<!-- ═══ SIDEBAR OVERLAY (mobile) ═══ -->
<div class="sidebar-overlay" id="sidebarOverlay"></div>

<!-- ═══ MAIN APP ═══ -->
<div id="app-page" style="display:none">

    <!-- ═══ SIDEBAR ═══ -->
    <aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
            <div class="school-brand">
                <div class="logo-box" id="logoBox">🏫</div>
                <div class="brand-text">
                    <div class="brand-name">ECOLE LA FONTAINE</div>
                    <div class="brand-sub">School Management System</div>
                </div>
            </div>

            <div class="badge-row">
                <span class="badge-pill" id="yearBadge" onclick="toggleBadgeDropdown('yearDropdown')">
                    <span class="dot green" id="yearDot"></span>
                    <strong id="currentYearLabel">2025 – 2026</strong>
                    <i class="fa-solid fa-chevron-down badge-chevron"></i>
                </span>
                <div class="badge-dropdown" id="yearDropdown"></div>

                <span class="badge-pill" id="termBadge" onclick="toggleBadgeDropdown('termDropdown')">
                    <span class="dot blue" id="termDot"></span>
                    <strong id="currentTermLabel">Term 3</strong>
                    <i class="fa-solid fa-chevron-down badge-chevron"></i>
                </span>
                <div class="badge-dropdown" id="termDropdown"></div>

                <button class="faq-button" onclick="navigateTo('help')" title="Help">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                        <path d="M80 160c0-35.3 28.7-64 64-64h32c35.3 0 64 28.7 64 64v3.6c0 21.8-11.1 42.1-29.4 53.8l-42.2 27.1c-25.2 16.2-40.4 44.1-40.4 74V320c0 17.7 14.3 32 32 32s32-14.3 32-32v-1.4c0-8.2 4.2-15.8 11-20.2l42.2-27.1c36.6-23.6 58.8-64.1 58.8-107.7V160c0-70.7-57.3-128-128-128H144C73.3 32 16 89.3 16 160c0 17.7 14.3 32 32 32s32-14.3 32-32zm80 320a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"></path>
                    </svg>
                    <span class="tooltip">HELP</span>
                </button>
            </div>
        </div>

        <nav class="sidebar-nav" id="sidebarNav"></nav>

        <div class="user-profile">
            <div class="user-avatar" id="userAvatar">UG</div>
            <div class="user-info">
                <div class="user-name" id="userName">UWAYO GANZA Eugene</div>
                <div class="user-role" id="userRole">Administrator</div>
            </div>
            <div class="logout-btn" title="Logout" onclick="logout()">
                <i class="fa-solid fa-right-from-bracket"></i>
            </div>
        </div>
    </aside>

    <!-- ═══ MAIN CONTENT ═══ -->
    <div class="main-content">
        <header class="topbar" id="topbar">
            <div class="topbar-row1">
                <div class="topbar-left">
                    <button class="hamburger-btn" id="hamburgerBtn" aria-label="Toggle sidebar">
                        <i class="fa-solid fa-bars"></i>
                    </button>
                    <div class="page-title-group">
                        <div class="page-title" id="pageTitle"><span class="highlight">Dashboard</span></div>
                        <div class="page-subtitle" id="pageSubtitle">School Management System</div>
                    </div>
                </div>
                <div class="topbar-center">
                    <div class="date-display">
                        <span class="date-icon"><i class="fa-regular fa-calendar"></i></span>
                        <span class="date-text">
                            <span class="day" id="currentDay">--</span>
                            <span id="currentMonth">---</span>
                            <span class="year" id="currentYear">----</span>
                        </span>
                        <span class="divider"></span>
                        <span class="time-text" id="currentTime">--:--</span>
                    </div>
                </div>
                <div class="topbar-right">
                    <button class="install-btn" id="installBtn" onclick="installApp()">
                        <i class="fa-solid fa-download"></i> Install
                    </button>
                    <button class="icon-btn" id="notifBtn" onclick="openNotifications()" title="Notifications">
                        <i class="fa-solid fa-bell"></i>
                        <span class="notif-count hidden" id="notifCount">0</span>
                    </button>
                    <div class="user-menu" id="userMenu" onclick="toggleUserDropdown()">
                        <div class="user-avatar" id="topbarUserAvatar">UG</div>
                        <div class="user-info">
                            <span class="name" id="topbarUserName">User</span>
                            <span class="role" id="topbarUserRole">Admin</span>
                        </div>
                        <span class="chevron"><i class="fa-solid fa-chevron-down"></i></span>
                        <div class="dropdown" id="userDropdown">
                            <div class="dropdown-header">
                                <div class="user-avatar" id="dropdownAvatar">UG</div>
                                <div class="user-info">
                                    <span class="name" id="dropdownUserName">UWAYO GANZA Eugene</span>
                                    <span class="role" id="dropdownUserRole">Administrator</span>
                                </div>
                            </div>
                            <div class="dropdown-divider"></div>
                            <button class="dropdown-item" onclick="showProfile()"><span class="icon"><i class="fa-solid fa-user"></i></span><span class="label">My Profile</span></button>
                            <button class="dropdown-item" onclick="changePassword()"><span class="icon"><i class="fa-solid fa-key"></i></span><span class="label">Change Password</span></button>
                            <button class="dropdown-item" onclick="toggleTheme()"><span class="icon"><i class="fa-solid fa-moon" id="dropdownThemeIcon"></i></span><span class="label" id="dropdownThemeLabel">Dark Mode</span></button>
                            <div class="dropdown-divider"></div>
                            <button class="dropdown-item" onclick="navigateTo('biometrics')"><span class="icon"><i class="fa-solid fa-fingerprint"></i></span><span class="label">Biometrics</span></button>
                            <button class="dropdown-item" onclick="navigateTo('settings')"><span class="icon"><i class="fa-solid fa-gear"></i></span><span class="label">Settings</span></button>
                            <button class="dropdown-item" onclick="navigateTo('help')"><span class="icon"><i class="fa-solid fa-circle-question"></i></span><span class="label">Help Center</span></button>
                            <div class="dropdown-divider"></div>
                            <button class="dropdown-item danger" onclick="logout()"><span class="icon"><i class="fa-solid fa-right-from-bracket"></i></span><span class="label">Sign Out</span></button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="topbar-row2">
                <div class="year-badge">
                    <span class="status-dot active" id="yearStatus"></span>
                    <span>Year:</span>
                    <strong id="academicYear">—</strong>
                </div>
                <div class="term-badge">
                    <strong id="termDisplay">—</strong>
                </div>
                <div class="progress-container">
                    <div class="progress-bar"><div class="progress-fill" id="progressFill" style="width:0%"></div></div>
                    <span class="progress-text" id="progressText">0%</span>
                </div>
                <span class="phase-badge upcoming" id="phaseBadge">Upcoming</span>
                <span class="days-remaining">
                    <i class="fa-regular fa-clock" style="opacity:0.5;"></i>
                    <strong id="daysLeft">—</strong> days left
                </span>
            </div>
        </header>

        <div class="page-body" id="pageBody">
            <div style="font-size:48px;margin-bottom:12px;">🏫</div>
            <h2 id="pageHeading">Dashboard</h2>
            <p id="pageSub">Select a module from the sidebar to get started.</p>
        </div>
    </div>
</div>

<!-- ═══ HUB OVERLAY ═══ -->
<div class="hub-overlay" id="hubOverlay">
    <div class="hub-panel" id="hubPanel">
        <div class="hub-header">
            <div class="hub-header-icon" id="hubHeaderIcon"></div>
            <div style="flex:1;min-width:0;">
                <h2 id="hubTitle">Section</h2>
                <div class="hub-header-sub" id="hubSub">Select a module below</div>
            </div>
            <button class="hub-close" id="hubClose" onclick="closeHub()"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="hub-body">
            <div class="hub-grid" id="hubGrid"></div>
        </div>
    </div>
</div>

<!-- ═══ WHATSAPP FLOAT ═══ -->
<a href="https://wa.me/250798791859?text=Hello%20NATSON%2C%20I%20would%20like%20to%20request%20for%20help%20about%20"
   class="whatsapp-float" target="_blank" title="Chat on WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
```

Keep your existing login page `<div id="login-page">` **above** this block, unchanged.

---

## PART 3 — JS

Delete your existing `getNavConfig`, `buildSidebar`, `toggleNavSection`, `setActiveNav`, `navigateTo`, `toggleSidebar`, `toggleUserDropdown`, `initTheme`, `toggleTheme`, `showNotificationsModal`, `bootApp`, and the session-progress-bar updater. Keep everything else (`state`, `getAll`, `insert`, `update`, `esc`, `fmt*`, `loadDataForPeriod`, `loadModule`'s module map, auth, etc.).

Then paste **this** block in their place — near where `buildSidebar` used to be:

```javascript
/* ═══════════════════════════════════════════════════════════════════
   NAV_SECTIONS — Role-filtered. Hub + accordion both read from this.
   ═══════════════════════════════════════════════════════════════════ */

const ALL_NAV_SECTIONS = {
    dashboard: {
        label: 'Dashboard',
        icon: 'fa-solid fa-table-cells-large',
        color: '#3b82f6', bg: 'rgba(59,130,246,0.15)',
        desc: 'Your central command center. Quick access to all role-specific dashboards and live school metrics.',
        roles: ['admin', 'accountant', 'teacher'],
        items: [
            { id: 'admin-dashboard',      label: 'Admin Dashboard',      icon: 'fa-solid fa-gauge-high',         desc: 'School-wide overview', roles: ['admin'] },
            { id: 'accountant-dashboard', label: 'Accountant Dashboard', icon: 'fa-solid fa-chart-pie',          desc: 'Collection rates, overdue alerts', roles: ['admin', 'accountant'] },
            { id: 'teacher-dashboard',    label: 'Teacher Dashboard',    icon: 'fa-solid fa-table',              desc: 'My classes, pending marks', roles: ['admin', 'teacher'] },
            { id: 'analytics',            label: 'Academic Analytics',   icon: 'fa-solid fa-chart-line',         desc: 'Performance trends', roles: ['admin'] },
            { id: 'financial-reports',    label: 'Finance Dashboard',    icon: 'fa-solid fa-sack-dollar',        desc: 'Real-time financial overview', roles: ['admin', 'accountant'] }
        ]
    },
    comms: {
        label: 'Communication', icon: 'fa-solid fa-comments',
        color: '#3b82f6', bg: 'rgba(59,130,246,0.15)',
        desc: 'School-wide communication tools — notifications, announcements, and personal reminders.',
        roles: ['admin', 'accountant', 'teacher'],
        items: [
            { id: 'notifications', label: 'Notifications', icon: 'fa-solid fa-bell',       desc: 'System alerts and updates' },
            { id: 'announcements', label: 'Announcements', icon: 'fa-solid fa-bullhorn',   desc: 'Publish school-wide announcements' },
            { id: 'reminders',     label: 'Reminders',     icon: 'fa-solid fa-clock',      desc: 'Personal task reminders' }
        ]
    },
    attendance: {
        label: 'Attendance', icon: 'fa-solid fa-clipboard-check',
        color: '#10b981', bg: 'rgba(16,185,129,0.15)',
        desc: 'Record, monitor, and analyze daily student attendance with holiday-aware calculations.',
        roles: ['admin', 'accountant', 'teacher'],
        items: [
            { id: 'attendance-entry',     label: 'Record Attendance',   icon: 'fa-solid fa-pen-to-square',           desc: 'Mark daily attendance' },
            { id: 'attendance-reports',   label: 'Reports',             icon: 'fa-solid fa-file-lines',              desc: 'Attendance reports', roles: ['admin'] },
            { id: 'attendance-summary',   label: 'Summary',             icon: 'fa-solid fa-chart-bar',               desc: 'Attendance rates',    roles: ['admin', 'accountant'] },
            { id: 'attendance-dashboard', label: 'Dashboard',           icon: 'fa-solid fa-chart-column',            desc: 'Today across classes', roles: ['admin'] },
            { id: 'attendance-audit',     label: 'Audit',               icon: 'fa-solid fa-magnifying-glass-chart',  desc: 'Change history',      roles: ['admin'] }
        ]
    },
    students: {
        label: 'Students', icon: 'fa-solid fa-users',
        color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)',
        desc: 'Manage the complete student lifecycle — from enrollment to graduation, families, and archives.',
        roles: ['admin', 'accountant'],
        items: [
            { id: 'student-list',       label: 'All Students',        icon: 'fa-solid fa-users',                    desc: 'Search and filter students' },
            { id: 'enroll-student',     label: 'Enroll Student',      icon: 'fa-solid fa-user-plus',                desc: 'Register a new student' },
            { id: 'student-details',    label: 'Student Profile',     icon: 'fa-solid fa-id-card',                  desc: 'Full profile' },
            { id: 'student-fees',       label: 'Student Fee Status',  icon: 'fa-solid fa-coins',                    desc: 'Per-student balance' },
            { id: 'sibling-linking',    label: 'Family / Siblings',   icon: 'fa-solid fa-house-chimney-user',       desc: 'Link siblings to families' },
            { id: 'student-archive',    label: 'Archive',             icon: 'fa-solid fa-box-archive',              desc: 'Graduated / transferred' },
            { id: 'bulk-import',        label: 'Bulk Import',         icon: 'fa-solid fa-file-import',              desc: 'Import from Excel' },
            { id: 'bulk-export',        label: 'Bulk Export',         icon: 'fa-solid fa-file-export',              desc: 'Export to Excel' },
            { id: 'student-promotion',  label: 'Student Promotion',   icon: 'fa-solid fa-arrow-up-right-dots',      desc: 'End-of-year promotion' }
        ]
    },
    academics: {
        label: 'Academics', icon: 'fa-solid fa-graduation-cap',
        color: '#f59e0b', bg: 'rgba(245,158,11,0.15)',
        desc: 'Complete academic workflow — assessments, marks entry, registers, report cards, and transcripts.',
        roles: ['admin', 'teacher'],
        items: [
            { id: 'assessments',            label: 'Assessments',           icon: 'fa-solid fa-clipboard-list',     desc: 'Create and manage assessments' },
            { id: 'marks-entry',            label: 'Marks Entry',           icon: 'fa-solid fa-pencil',             desc: 'Enter student marks' },
            { id: 'marks-database',         label: 'Marks Database',        icon: 'fa-solid fa-database',           desc: 'Browse all marks' },
            { id: 'class-register',         label: 'Class Register',        icon: 'fa-solid fa-table-list',         desc: 'Full class registers' },
            { id: 'report-cards',           label: 'Report Cards',          icon: 'fa-solid fa-file-invoice',       desc: 'Generate report cards' },
            { id: 'transcripts',            label: 'Transcripts',           icon: 'fa-solid fa-scroll',             desc: 'Academic transcripts' },
            { id: 'statistics',             label: 'Statistics',            icon: 'fa-solid fa-chart-pie',          desc: 'Performance analysis' },
            { id: 'timetable',              label: 'Timetable',             icon: 'fa-solid fa-calendar-days',      desc: 'Class / teacher schedule' },
            { id: 'holiday-marks-entry',    label: 'Holiday Marks Entry',   icon: 'fa-solid fa-pencil',             desc: 'Holiday coaching marks', roles: ['admin'] },
            { id: 'holiday-marks-database', label: 'Holiday Marks Database',icon: 'fa-solid fa-database',           desc: 'Holiday marks',          roles: ['admin'] },
            { id: 'holiday-class-register', label: 'Holiday Class Register',icon: 'fa-solid fa-table-list',         desc: 'Holiday register',       roles: ['admin'] },
            { id: 'holiday-report-cards',   label: 'Holiday Report Cards',  icon: 'fa-solid fa-file-invoice',       desc: 'Holiday reports',        roles: ['admin'] }
        ]
    },
    finance: {
        label: 'Finance', icon: 'fa-solid fa-sack-dollar',
        color: '#10b981', bg: 'rgba(16,185,129,0.15)',
        desc: 'Full financial management — fee collection, receipts, waivers, overdue alerts, and reporting.',
        roles: ['admin', 'accountant'],
        items: [
            { id: 'fee-structure',       label: 'Fee Structure',       icon: 'fa-solid fa-list-ol',              desc: 'Categories and amounts' },
            { id: 'record-payment',      label: 'Record Payment',      icon: 'fa-solid fa-money-bill-wave',      desc: 'Add a payment' },
            { id: 'payment-history',     label: 'Payment History',     icon: 'fa-solid fa-clock-rotate-left',    desc: 'All transactions' },
            { id: 'receipts',            label: 'Receipts',            icon: 'fa-solid fa-receipt',              desc: 'Print / reprint receipts' },
            { id: 'fee-waivers',         label: 'Fee Waivers',         icon: 'fa-solid fa-tag',                  desc: 'Waivers and discounts' },
            { id: 'overdue-payments',    label: 'Overdue Payments',    icon: 'fa-solid fa-triangle-exclamation', desc: 'Late fees' },
            { id: 'fee-approvals',       label: 'Fee Approvals',       icon: 'fa-solid fa-circle-check',         desc: 'Approve pending fee requests' }
        ]
    },
    staff: {
        label: 'Staff', icon: 'fa-solid fa-chalkboard-user',
        color: '#ef4444', bg: 'rgba(239,68,68,0.15)',
        desc: 'Manage staff accounts, subject assignments, performance tracking, and the master timetable.',
        roles: ['admin'],
        items: [
            { id: 'user-management',       label: 'User Management',       icon: 'fa-solid fa-users-gear',          desc: 'Add / edit user accounts' },
            { id: 'class-management',      label: 'Class / Subjects',      icon: 'fa-solid fa-book',                desc: 'Classes and class teachers' },
            { id: 'teacher-assignments',   label: 'Teacher Assignments',   icon: 'fa-solid fa-person-chalkboard',   desc: 'Class-subject matrix' },
            { id: 'teacher-performance',   label: 'Teacher Performance',   icon: 'fa-solid fa-chart-line',          desc: 'Completion and averages' },
            { id: 'teachers-list',         label: 'Teachers List',         icon: 'fa-solid fa-users',               desc: 'All staff accounts' },
            { id: 'subjects',              label: 'Subjects',              icon: 'fa-solid fa-book-open',           desc: 'Subject management' }
        ]
    },
    bulk: {
        label: 'Bulk Operations', icon: 'fa-solid fa-layer-group',
        color: '#94a3b8', bg: 'rgba(148,163,184,0.12)',
        desc: 'Mass operations — import data from Excel, export reports, and run year-end workflows.',
        roles: ['admin'],
        items: [
            { id: 'bulk-import',        label: 'Bulk Import',        icon: 'fa-solid fa-file-import',           desc: 'Import from Excel' },
            { id: 'bulk-export',        label: 'Bulk Export',        icon: 'fa-solid fa-file-export',           desc: 'Export to Excel / JSON' },
            { id: 'student-promotion',  label: 'Student Promotion',  icon: 'fa-solid fa-arrow-up-right-dots',   desc: 'Promote or repeat' }
        ]
    },
    settings: {
        label: 'Settings', icon: 'fa-solid fa-gear',
        color: '#64748b', bg: 'rgba(100,116,139,0.12)',
        desc: 'System configuration — school profile, academic years, grading rules, and maintenance tools.',
        roles: ['admin'],
        items: [
            { id: 'school-settings',     label: 'School Settings',     icon: 'fa-solid fa-school',                desc: 'Name, logo, contacts' },
            { id: 'academic-calendar',   label: 'Academic Calendar',   icon: 'fa-solid fa-calendar',              desc: 'Years and terms' },
            { id: 'grading-scale',       label: 'Grading Scale',       icon: 'fa-solid fa-star-half-stroke',      desc: 'Grade boundaries' },
            { id: 'backup-restore',      label: 'Backup & Restore',    icon: 'fa-solid fa-hard-drive',            desc: 'Database backup' },
            { id: 'system-logs',         label: 'System Logs',         icon: 'fa-solid fa-list-check',            desc: 'Activity audit' },
            { id: 'api-settings',        label: 'API Settings',        icon: 'fa-solid fa-plug',                  desc: 'Supabase config' }
        ]
    },
    help: {
        label: 'Help', icon: 'fa-solid fa-circle-question',
        color: '#06b6d4', bg: 'rgba(6,182,212,0.15)',
        desc: 'Help, search, and quick actions across the entire system.',
        roles: ['admin', 'accountant', 'teacher'],
        items: [
            { id: 'help', label: 'Help Center', icon: 'fa-solid fa-circle-question', desc: 'Search modules and quick actions' }
        ]
    }
};

function getFilteredNav() {
    const role = state.currentUser?.role || 'admin';
    const isHoliday = isHolidayMode();
    const sections = [];

    for (const key of Object.keys(ALL_NAV_SECTIONS)) {
        const sec = ALL_NAV_SECTIONS[key];
        if (!sec.roles.includes(role)) continue;

        // Filter items by role, and by holiday mode for the Academics section
        let items = sec.items.filter(it => !it.roles || it.roles.includes(role));

        if (key === 'academics') {
            items = items.filter(it => {
                const isHolidayItem = it.id.startsWith('holiday-');
                return isHoliday ? isHolidayItem || !it.id.match(/^(marks-entry|marks-database|class-register|report-cards|statistics|transcripts|assessments)$/) : !isHolidayItem;
            });
        }
        if (key === 'finance' && isHoliday) {
            // fine as-is
        }

        if (items.length === 0) continue;
        sections.push({ ...sec, items });
    }

    return sections;
}

/* ═══════════════════════════════════════════════════════════════════
   SIDEBAR BUILD + NAV GROUP + HUB
   ═══════════════════════════════════════════════════════════════════ */

let _openGroup = null;

function buildSidebar() {
    const nav = document.getElementById('sidebarNav');
    if (!nav) return;
    const config = getFilteredNav();

    nav.innerHTML = config.map(sec => {
        const isDashboard = sec.id === 'dashboard';
        return `
        <div class="nav-group" id="grp-${sec.id}" data-section-id="${sec.id}">
            <div class="nav-group-header ${isDashboard ? 'no-chevron' : ''}"
                 onclick="onGroupClick('${sec.id}', event)">
                <i class="${sec.icon}" style="width:18px;font-size:16px;color:var(--sidebar-text-muted);"></i>
                <span class="label">${esc(sec.label)}</span>
                ${isDashboard ? '' : `<span class="nav-chevron"><i class="fa-solid fa-chevron-right"></i></span>`}
            </div>
            ${isDashboard ? '' : `
            <div class="nav-children" id="ch-${sec.id}">
                <div class="nav-children-inner">
                    ${sec.items.map(item => `
                        <div class="nav-child" data-module="${item.id}" onclick="navigate(this, '${item.id}')">
                            <span class="child-dot"></span>
                            <span class="child-label">${esc(item.label)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>`}
        </div>`;
    }).join('');
}

function onGroupClick(sectionId, event) {
    const sec = getFilteredNav().find(s => s.id === sectionId);
    if (!sec) return;

    // Dashboard group has no accordion, no hub — goes straight to the role's dashboard.
    if (sectionId === 'dashboard') {
        const role = state.currentUser?.role || 'admin';
        const dashboardId = role === 'accountant' ? 'accountant-dashboard'
                          : role === 'teacher'    ? 'teacher-dashboard'
                          : 'admin-dashboard';
        navigateTo(dashboardId);
        return;
    }

    // Everything else: toggle accordion AND open the hub.
    const header = document.querySelector(`#grp-${sectionId} .nav-group-header`);
    const children = document.getElementById(`ch-${sectionId}`);
    if (header && children) {
        const isOpen = children.classList.contains('open');
        if (_openGroup && _openGroup !== sectionId) {
            const ph = document.querySelector(`#grp-${_openGroup} .nav-group-header`);
            const pc = document.getElementById(`ch-${_openGroup}`);
            if (ph) ph.classList.remove('open');
            if (pc) pc.classList.remove('open');
        }
        header.classList.toggle('open', !isOpen);
        children.classList.toggle('open', !isOpen);
        _openGroup = isOpen ? null : sectionId;
    }
    openHub(sectionId);
}

function openHub(sectionId) {
    const sec = getFilteredNav().find(s => s.id === sectionId);
    if (!sec) return;

    document.getElementById('hubTitle').textContent = sec.label;
    document.getElementById('hubSub').textContent = sec.desc;

    const iconEl = document.getElementById('hubHeaderIcon');
    iconEl.style.background = sec.bg;
    iconEl.style.color = sec.color;
    iconEl.innerHTML = `<i class="${sec.icon}" style="font-size:18px"></i>`;

    const grid = document.getElementById('hubGrid');
    grid.innerHTML = sec.items.map(item => `
        <div class="hub-card" onclick="closeHub(); navigateTo('${item.id}')">
            <div class="hub-card-icon" style="background:${sec.bg};color:${sec.color}">
                <i class="${item.icon}"></i>
            </div>
            <div class="hub-card-title">${esc(item.label)}</div>
            <div class="hub-card-desc">${esc(item.desc || '')}</div>
        </div>
    `).join('');

    document.getElementById('hubOverlay').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeHub() {
    document.getElementById('hubOverlay').classList.remove('show');
    document.body.style.overflow = '';
}

document.getElementById('hubOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('hubOverlay')) closeHub();
});

function navigate(el, moduleId) {
    document.querySelectorAll('.nav-child.active, .nav-item.active').forEach(x => x.classList.remove('active'));
    if (el) el.classList.add('active');
    navigateTo(moduleId);
}

/* ═══════════════════════════════════════════════════════════════════
   ROUTER — navigateTo
   ═══════════════════════════════════════════════════════════════════ */

async function navigateTo(moduleId) {
    closeMobileSidebar();
    closeHub();

    // Highlight in sidebar if this module has a nav child
    document.querySelectorAll('.nav-child').forEach(el => {
        el.classList.toggle('active', el.dataset.module === moduleId);
    });

    // Update topbar title
    const label = findNavLabel(moduleId);
    const titleEl = document.getElementById('pageTitle');
    if (titleEl) titleEl.innerHTML = `<span class="highlight">${esc(label)}</span>`;
    const headingEl = document.getElementById('pageHeading');
    if (headingEl) headingEl.textContent = label;

    // Load the module
    const body = document.getElementById('pageBody');
    if (!body) return;
    body.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:16px"><div style="width:40px;height:40px;border:3px solid rgba(148,163,184,0.15);border-top-color:#3b82f6;border-radius:50%;animation:spin 0.8s linear infinite"></div><p style="color:var(--topbar-text-dim);font-size:13px">Loading…</p></div>`;

    // Special-case: help center
    if (moduleId === 'help') {
        body.innerHTML = renderHelpCenterHTML();
        wireHelpCenter();
        _activeModuleId = 'help';
        localStorage.setItem('elf_module', 'help');
        return;
    }

    // Route the rest to your existing loadModule — it knows how to render each module.
    try {
        const loader = loadModule;
        if (typeof loader === 'function') {
            await loader(moduleId);
        } else {
            body.innerHTML = `<div style="padding:40px;text-align:center;color:var(--topbar-text-dim)"><h2 style="font-family:Syne;color:var(--page-body-text)">${esc(label)}</h2><p style="margin-top:8px">Module loading will be wired here.</p></div>`;
        }
    } catch (e) {
        console.error('[Router]', e);
        body.innerHTML = `<div style="padding:40px;text-align:center;color:#ef4444">Error: ${esc(e.message)}</div>`;
    }

    _activeModuleId = moduleId;
    localStorage.setItem('elf_module', moduleId);
}

let _activeModuleId = '';

function findNavLabel(id) {
    for (const sec of Object.values(ALL_NAV_SECTIONS)) {
        const item = sec.items.find(i => i.id === id);
        if (item) return item.label;
    }
    return id;
}

/* ═══════════════════════════════════════════════════════════════════
   MOBILE SIDEBAR
   ═══════════════════════════════════════════════════════════════════ */

const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
const hamburgerBtn = document.getElementById('hamburgerBtn');

function openMobileSidebar() {
    sidebar.classList.add('mobile-open');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}
function closeMobileSidebar() {
    if (window.innerWidth > 820) return;
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
}
hamburgerBtn.addEventListener('click', openMobileSidebar);
overlay.addEventListener('click', closeMobileSidebar);
window.addEventListener('resize', () => {
    if (window.innerWidth > 820) {
        sidebar.classList.remove('mobile-open');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
    }
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeMobileSidebar(); closeHub(); }
});

/* ═══════════════════════════════════════════════════════════════════
   YEAR + TERM PILLS
   ═══════════════════════════════════════════════════════════════════ */

const YEAR_TERM_DATA = {
    'last_year': { label: '2025 – 2026', locked: false },
    'next_year': { label: '2026 – 2027', locked: true  }
};

function buildBadgeDropdowns() {
    const yearDD = document.getElementById('yearDropdown');
    const termDD = document.getElementById('termDropdown');
    if (!yearDD || !termDD) return;

    const currentPeriodId = getCurrentPeriod().id;

    yearDD.innerHTML = Object.entries(YEAR_TERM_DATA).map(([id, data]) => `
        <div class="badge-dropdown-item ${id === currentPeriodId ? 'active' : ''}"
             data-value="${id}"
             data-locked="${data.locked}"
             onclick="selectYear(this, '${id}', ${data.locked})">
            <span class="check">✓</span>
            <span>${esc(data.label)}</span>
            ${data.locked ? '<span class="lock-badge">🔒</span>' : ''}
        </div>
    `).join('');

    const terms = state.terms.filter(t => t.academic_year_id == getCurrentYearId());
    if (terms.length === 0) {
        termDD.innerHTML = `<div class="badge-dropdown-item" style="opacity:0.5;cursor:default">No terms configured</div>`;
    } else {
        termDD.innerHTML = terms.map(t => `
            <div class="badge-dropdown-item ${state.currentTerm?.id === t.id ? 'active' : ''}"
                 data-value="${esc(t.name)}"
                 onclick="selectTerm(this, '${esc(t.name)}')">
                <span class="check">✓</span>
                <span class="term-label">${esc(t.name)}</span>
            </div>
        `).join('');
    }

    const period = getCurrentPeriod();
    document.getElementById('currentYearLabel').textContent = period.label.replace(/^\S+\s/, '').replace('-', ' – ');
    document.getElementById('currentTermLabel').textContent = state.currentTerm?.name || '—';
}

function toggleBadgeDropdown(id) {
    const dd = document.getElementById(id);
    if (!dd) return;
    document.querySelectorAll('.badge-dropdown.open').forEach(d => {
        if (d.id !== id) {
            d.classList.remove('open');
            document.getElementById(d.id === 'yearDropdown' ? 'yearBadge' : 'termBadge').classList.remove('open');
        }
    });
    dd.classList.toggle('open');
    document.getElementById(id === 'yearDropdown' ? 'yearBadge' : 'termBadge').classList.toggle('open');
    if (dd.classList.contains('open')) buildBadgeDropdowns();
}

document.addEventListener('click', e => {
    const yearBadge = document.getElementById('yearBadge');
    const yearDD = document.getElementById('yearDropdown');
    const termBadge = document.getElementById('termBadge');
    const termDD = document.getElementById('termDropdown');
    if (!yearBadge || !yearDD || !termBadge || !termDD) return;
    if (!yearBadge.contains(e.target) && !yearDD.contains(e.target)) {
        yearDD.classList.remove('open'); yearBadge.classList.remove('open');
    }
    if (!termBadge.contains(e.target) && !termDD.contains(e.target)) {
        termDD.classList.remove('open'); termBadge.classList.remove('open');
    }
});

function selectYear(el, periodId, locked) {
    document.getElementById('yearDropdown').classList.remove('open');
    document.getElementById('yearBadge').classList.remove('open');
    const data = YEAR_TERM_DATA[periodId];
    if (!data) return;
    document.getElementById('currentYearLabel').textContent = data.label;

    const dot = document.getElementById('yearDot');
    if (locked) {
        dot.className = 'dot locked';
        dot.textContent = '🔒';
    } else {
        dot.className = 'dot green';
        dot.textContent = '';
    }

    const parent = el.closest('.badge-dropdown');
    parent.querySelectorAll('.badge-dropdown-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');

    // Reuse existing period switching
    setCurrentPeriod(periodId);
}

function selectTerm(el, termName) {
    document.getElementById('termDropdown').classList.remove('open');
    document.getElementById('termBadge').classList.remove('open');
    document.getElementById('currentTermLabel').textContent = termName;

    const term = state.terms.find(t => t.name === termName);
    if (term) {
        state.currentTerm = term;
        updateSchoolSetting('current_term', termName);
    }

    const parent = el.closest('.badge-dropdown');
    parent.querySelectorAll('.badge-dropdown-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');

    syncTopbarRow2();
    if (_activeModuleId) navigateTo(_activeModuleId);
}

/* ═══════════════════════════════════════════════════════════════════
   TOPBAR ROW 2 SYNC
   ═══════════════════════════════════════════════════════════════════ */

function syncTopbarRow2() {
    const yearEl = document.getElementById('academicYear');
    const termEl = document.getElementById('termDisplay');
    const statusDot = document.getElementById('yearStatus');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const phaseEl = document.getElementById('phaseBadge');
    const daysEl = document.getElementById('daysLeft');

    const period = getCurrentPeriod();
    if (yearEl) yearEl.textContent = period.label.replace(/^\S+\s/, '').replace('-', ' – ');
    if (termEl) termEl.textContent = state.currentTerm?.name || '—';

    const term = state.currentTerm;
    let pct = 0, daysLeft = 0;
    if (term?.start_date && term?.end_date) {
        const start = new Date(term.start_date);
        const end = new Date(term.end_date);
        const now = new Date();
        const total = Math.max(1, Math.round((end - start) / 86400000));
        const elapsed = Math.min(total, Math.max(0, Math.round((now - start) / 86400000)));
        pct = Math.min(100, Math.round((elapsed / total) * 100));
        daysLeft = Math.max(0, Math.round((end - now) / 86400000));
    }
    if (progressFill) progressFill.style.width = pct + '%';
    if (progressText) progressText.textContent = pct + '%';
    if (daysEl) daysEl.textContent = daysLeft;
    if (statusDot) statusDot.className = 'status-dot active';

    if (phaseEl) {
        const midterm = term?.midterm_date ? new Date(term.midterm_date) : null;
        const today = new Date();
        if (pct >= 100) {
            phaseEl.textContent = '✅ Complete';
            phaseEl.className = 'phase-badge complete';
        } else if (midterm && today > midterm) {
            phaseEl.textContent = '📝 Post-Midterm';
            phaseEl.className = 'phase-badge post';
        } else if (midterm && today <= midterm) {
            phaseEl.textContent = '📋 Pre-Midterm';
            phaseEl.className = 'phase-badge pre';
        } else {
            phaseEl.textContent = '⏳ Upcoming';
            phaseEl.className = 'phase-badge upcoming';
        }
    }
}

/* ═══════════════════════════════════════════════════════════════════
   USER DROPDOWN
   ═══════════════════════════════════════════════════════════════════ */

function toggleUserDropdown() {
    const dd = document.getElementById('userDropdown');
    const menu = document.getElementById('userMenu');
    dd.classList.toggle('open');
    menu.classList.toggle('open');
}

document.addEventListener('click', e => {
    const menu = document.getElementById('userMenu');
    const dd = document.getElementById('userDropdown');
    if (menu && dd && !menu.contains(e.target)) {
        dd.classList.remove('open');
        menu.classList.remove('open');
    }
});

/* ═══════════════════════════════════════════════════════════════════
   THEME
   ═══════════════════════════════════════════════════════════════════ */

function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    const icon = document.getElementById('dropdownThemeIcon');
    const label = document.getElementById('dropdownThemeLabel');
    if (next === 'dark') {
        icon.className = 'fa-solid fa-sun';
        label.textContent = 'Light Mode';
        showToast('Dark mode activated', 'info');
    } else {
        icon.className = 'fa-solid fa-moon';
        label.textContent = 'Dark Mode';
        showToast('Light mode activated', 'info');
    }
    localStorage.setItem('elf_theme', next);
}

function loadTheme() {
    const saved = localStorage.getItem('elf_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('dropdownThemeIcon');
    const label = document.getElementById('dropdownThemeLabel');
    if (icon && label) {
        if (theme === 'dark') { icon.className = 'fa-solid fa-moon'; label.textContent = 'Dark Mode'; }
        else { icon.className = 'fa-solid fa-sun'; label.textContent = 'Light Mode'; }
    }
}

/* ═══════════════════════════════════════════════════════════════════
   DATE & TIME
   ═══════════════════════════════════════════════════════════════════ */

function updateDateTime() {
    const now = new Date();
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const d = document.getElementById('currentDay');
    const m = document.getElementById('currentMonth');
    const y = document.getElementById('currentYear');
    const t = document.getElementById('currentTime');
    if (d) d.textContent = now.getDate();
    if (m) m.textContent = months[now.getMonth()];
    if (y) y.textContent = now.getFullYear();
    if (t) t.textContent = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
}

/* ═══════════════════════════════════════════════════════════════════
   PWA INSTALL
   ═══════════════════════════════════════════════════════════════════ */

let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('installBtn')?.classList.add('show');
});
window.addEventListener('appinstalled', () => {
    document.getElementById('installBtn')?.classList.remove('show');
    deferredPrompt = null;
});
function installApp() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(r => {
        if (r.outcome === 'accepted') document.getElementById('installBtn')?.classList.remove('show');
        deferredPrompt = null;
    });
}

/* ═══════════════════════════════════════════════════════════════════
   TOAST
   ═══════════════════════════════════════════════════════════════════ */

const TOAST_ICONS = {
    success: 'fa-circle-check',
    error: 'fa-circle-xmark',
    warning: 'fa-triangle-exclamation',
    info: 'fa-circle-info',
    payment: 'fa-money-bill-wave'
};

function showToast(title, type = 'info', message = '', duration = 3500) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.style.setProperty('--dur', (duration / 1000) + 's');
    toast.innerHTML = `
        <div class="toast-icon-wrap"><i class="fa-solid ${TOAST_ICONS[type] || 'fa-circle-info'}"></i></div>
        <div class="toast-body">
            <div class="toast-title">${esc(title)}</div>
            ${message ? `<div class="toast-msg">${esc(message)}</div>` : ''}
        </div>
        <button class="toast-close" onclick="dismissToast(this.closest('.toast'))"><i class="fa-solid fa-xmark"></i></button>
        <div class="toast-progress"></div>
    `;
    container.appendChild(toast);
    toast._timer = setTimeout(() => dismissToast(toast), duration);
}

function dismissToast(toast) {
    if (!toast || toast.classList.contains('hiding')) return;
    clearTimeout(toast._timer);
    toast.classList.add('hiding');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 400);
}

/* ═══════════════════════════════════════════════════════════════════
   PLACEHOLDER HANDLERS (kept for reference; will be replaced per module)
   ═══════════════════════════════════════════════════════════════════ */

function openNotifications() {
    const count = document.getElementById('notifCount');
    if (count) count.classList.add('hidden');
    showToast('Notifications', 'info', 'You have no unread notifications.');
}
function showProfile() {
    showToast('Profile', 'info', 'Loading profile…');
}
function changePassword() {
    showToast('Change Password', 'info', 'Opening password change dialog…');
}

/* ═══════════════════════════════════════════════════════════════════
   HELP CENTER
   ═══════════════════════════════════════════════════════════════════ */

function renderHelpCenterHTML() {
    return `
    <div class="help-container">
        <div class="help-header">
            <div class="back-btn" onclick="navigateTo('${state.currentUser?.role || 'admin'}-dashboard')">
                <i class="fa-solid fa-arrow-left"></i>
            </div>
            <div class="title-group">
                <h1>Help &amp; Search</h1>
                <div class="sub">Find anything across the system — modules, students, actions</div>
            </div>
            <div class="close-btn" onclick="navigateTo('${state.currentUser?.role || 'admin'}-dashboard')">
                <i class="fa-solid fa-xmark"></i>
            </div>
        </div>

        <div class="help-search-wrapper">
            <span class="help-search-icon"><i class="fa-solid fa-magnifying-glass"></i></span>
            <input type="text" class="help-search-input" id="helpSearchInput"
                   placeholder="Search for modules, students, actions…"
                   oninput="helpFilter(this.value)" />
        </div>

        <div class="help-section-label">⚡ Recently Accessed</div>
        <div class="help-quick-grid" id="helpQuickGrid"></div>

        <div class="help-section-label">📋 Quick Actions</div>
        <div class="help-steps-grid" id="helpStepsGrid"></div>
    </div>`;
}

function wireHelpCenter() {
    const qg = document.getElementById('helpQuickGrid');
    const sg = document.getElementById('helpStepsGrid');
    if (qg) {
        const recent = [
            { icon: 'fa-solid fa-pencil',           label: 'Marks Entry',     desc: 'Enter student marks',  module: 'marks-entry',     badge: 'now',  color: 'rgba(59,130,246,0.12)',  iconColor: '#60a5fa' },
            { icon: 'fa-solid fa-user',             label: 'Student Profile', desc: 'View student details', module: 'student-list',    badge: '2m',   color: 'rgba(16,185,129,0.12)',  iconColor: '#34d399' },
            { icon: 'fa-solid fa-money-bill-wave',  label: 'Record Payment',  desc: 'Add a payment',        module: 'record-payment',  badge: '5m',   color: 'rgba(245,158,11,0.12)',  iconColor: '#fbbf24' },
            { icon: 'fa-solid fa-chart-line',       label: 'Analytics',       desc: 'Performance trends',   module: 'analytics',       badge: '12m',  color: 'rgba(139,92,246,0.12)',  iconColor: '#a78bfa' },
            { icon: 'fa-solid fa-calendar-days',    label: 'Timetable',       desc: 'Weekly schedule',      module: 'timetable',       badge: '1h',   color: 'rgba(236,72,153,0.12)',  iconColor: '#f472b6' },
            { icon: 'fa-solid fa-receipt',          label: 'Receipts',        desc: 'Print receipts',       module: 'receipts',        badge: '2h',   color: 'rgba(56,189,248,0.12)',  iconColor: '#38bdf8' }
        ];
        qg.innerHTML = recent.map(r => `
            <div class="help-quick-card" onclick="navigateTo('${r.module}')">
                <div class="qc-icon" style="background:${r.color};color:${r.iconColor};"><i class="${r.icon}"></i></div>
                <div class="qc-title">${esc(r.label)}</div>
                <div class="qc-desc">${esc(r.desc)}</div>
                <span class="qc-badge">${esc(r.badge)}</span>
            </div>`).join('');
    }
    if (sg) {
        const steps = [
            { n: 1, title: 'Reset Password',       desc: 'Change your account password',            action: "changePassword()" },
            { n: 2, title: 'Change Theme',         desc: 'Switch between light / dark mode',        action: "toggleTheme()" },
            { n: 3, title: 'Insert Marks',         desc: 'Enter marks for a subject / class',       action: "navigateTo('marks-entry')" },
            { n: 4, title: 'Record Payment',       desc: 'Log a fee payment transaction',           action: "navigateTo('record-payment')" },
            { n: 5, title: 'Record Attendance',    desc: 'Mark daily attendance by class',          action: "navigateTo('attendance-entry')" },
            { n: 6, title: 'My Timetable',         desc: 'View your weekly class schedule',         action: "navigateTo('timetable')" },
            { n: 7, title: 'Print Receipt',        desc: 'Generate and print a payment receipt',    action: "navigateTo('receipts')" },
            { n: 8, title: 'View Class Register',  desc: 'See full class performance register',     action: "navigateTo('class-register')" }
        ];
        sg.innerHTML = steps.map(s => `
            <div class="help-step-card" onclick="${s.action}">
                <div class="step-num">${s.n}</div>
                <div class="step-content">
                    <div class="step-title">${esc(s.title)}</div>
                    <div class="step-desc">${esc(s.desc)}</div>
                </div>
                <div class="step-icon"><i class="fa-solid fa-chevron-right"></i></div>
            </div>`).join('');
    }
}

function helpFilter(q) {
    const query = String(q || '').trim().toLowerCase();
    document.querySelectorAll('.help-quick-card, .help-step-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = (!query || text.includes(query)) ? '' : 'none';
    });
}

/* ═══════════════════════════════════════════════════════════════════
   BOOT APP
   ═══════════════════════════════════════════════════════════════════ */

async function bootApp(user) {
    document.getElementById('login-page').style.display = 'none';
    document.getElementById('app-page').style.display = 'flex';

    // Brand / logo
    const schoolName = state.schoolSettings?.school_name || 'ECOLE LA FONTAINE';
    const brandName = document.querySelector('.brand-name');
    if (brandName) brandName.textContent = schoolName;
    if (state.schoolSettings?.school_logo) {
        const logo = state.schoolSettings.school_logo;
        const box = document.getElementById('logoBox');
        if (box) {
            if (logo.startsWith('data:') || logo.startsWith('http')) {
                box.innerHTML = `<img src="${logo}" alt="Logo" style="width:100%;height:100%;object-fit:cover;">`;
            } else {
                box.textContent = logo;
            }
        }
    }

    // User
    const initials = (user.name || 'User').split(/\s+/).map(w => w[0]).join('').slice(0,2).toUpperCase();
    document.getElementById('userAvatar').textContent = initials;
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userRole').textContent = user.role;
    document.getElementById('topbarUserAvatar').textContent = initials;
    document.getElementById('topbarUserName').textContent = user.name.split(' ')[0];
    document.getElementById('topbarUserRole').textContent = user.role;
    document.getElementById('dropdownAvatar').textContent = initials;
    document.getElementById('dropdownUserName').textContent = user.name;
    document.getElementById('dropdownUserRole').textContent = user.role;

    // Build sidebar, badges, topbar row 2
    buildSidebar();
    buildBadgeDropdowns();
    syncTopbarRow2();
    updateDateTime();
    setInterval(updateDateTime, 30000);
    loadTheme();

    // Route to the last module or the role's dashboard
    const lastModule = localStorage.getItem('elf_module') || `${user.role}-dashboard`;
    await navigateTo(lastModule);

    console.log('🏫 ECOLE LA FONTAINE — Shell v10 ready');
}

/* ═══════════════════════════════════════════════════════════════════
   EXPOSE GLOBALLY
   ═══════════════════════════════════════════════════════════════════ */

window.toggleBadgeDropdown = toggleBadgeDropdown;
window.selectYear = selectYear;
window.selectTerm = selectTerm;
window.navigate = navigate;
window.navigateTo = navigateTo;
window.openHub = openHub;
window.closeHub = closeHub;
window.toggleUserDropdown = toggleUserDropdown;
window.toggleTheme = toggleTheme;
window.installApp = installApp;
window.openNotifications = openNotifications;
window.showProfile = showProfile;
window.changePassword = changePassword;
window.showToast = showToast;
window.dismissToast = dismissToast;
window.helpFilter = helpFilter;
window.bootApp = bootApp;
```

**Also delete** the old `<script>` line that adds the `#login-page` `display:flex` fallback on the way out — not needed.

---

## PART 4 — Final wiring

**Edit 1** — In the login flow, after `state.currentUser = result.user; saveSession(...)`, replace the old `bootApp` call with:

```javascript
await bootApp(result.user);
```

**Edit 2** — If your existing `loadModule(moduleId)` function expects to write into `#dynamic-content`, change it to write into `#pageBody`. Simplest fix: add this line at the top of `loadModule`:

```javascript
const dynamicContent = document.getElementById('pageBody') || document.getElementById('dynamic-content');
```

…and replace every `document.getElementById('dynamic-content')` inside `loadModule` with that local `dynamicContent`.

That's the one surgical touch needed to make the existing modules render into the new body container.

---
