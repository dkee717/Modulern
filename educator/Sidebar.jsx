// Sidebar.jsx — Modulern Educator Sidebar
const Sidebar = ({ active, onNavigate, user, onSignOut }) => {
  const navItems = [
    {
      id: 'dashboard', label: 'My Dashboard',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
          <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
        </svg>
      )
    },
    {
      id: 'upload', label: 'Upload Content',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
      )
    },
    {
      id: 'profile', label: 'Edit Profile',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      )
    },
    {
      id: 'settings', label: 'Settings',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
        </svg>
      )
    },
  ];

  const sidebarStyles = {
    sidebar: { width: 240, background: '#152340', display: 'flex', flexDirection: 'column', height: '100%', flexShrink: 0 },
    logoArea: { padding: '20px 16px 16px', borderBottom: '1px solid rgba(255,255,255,.08)', marginBottom: 8 },
    logoRow: { display: 'flex', alignItems: 'center', gap: 10 },
    logoIcon: { width: 30, height: 30, background: '#C94040', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    logoText: { fontFamily: "'Nunito', sans-serif", fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: '-.01em' },
    nav: { flex: 1, padding: '8px 10px' },
    navItem: { display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,.6)', cursor: 'pointer', transition: 'all 150ms ease', marginBottom: 2, userSelect: 'none' },
    navItemActive: { background: 'rgba(255,255,255,.12)', color: '#fff', fontWeight: 700 },
    navItemHover: { background: 'rgba(255,255,255,.06)', color: 'rgba(255,255,255,.9)' },
    footer: { padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,.08)' },
    avatar: { width: 32, height: 32, borderRadius: '50%', background: '#7B8CB8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0 },
    userRow: { display: 'flex', alignItems: 'center', gap: 10 },
    userName: { fontSize: 13, fontWeight: 600, color: '#fff' },
    userRole: { fontSize: 11, color: 'rgba(255,255,255,.45)', marginTop: 1 },
  };

  const [hovered, setHovered] = React.useState(null);

  return (
    <div style={sidebarStyles.sidebar}>
      <div style={sidebarStyles.logoArea}>
        <div style={sidebarStyles.logoRow}>
          <div style={{...sidebarStyles.logoIcon, overflow: 'hidden', padding: 0}}>
            {/* Sol face — pre-cropped icon, inverted to white lines on red */}
            <img
              src="../assets/sol-face-icon.png"
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'invert(1)', mixBlendMode: 'screen', display: 'block' }}
              alt="Sol"
            />
          </div>
          <span style={sidebarStyles.logoText}>Modulern</span>
        </div>
      </div>
      <nav style={sidebarStyles.nav}>
        {navItems.map(item => (
          <div
            key={item.id}
            style={{
              ...sidebarStyles.navItem,
              ...(active === item.id ? sidebarStyles.navItemActive : {}),
              ...(hovered === item.id && active !== item.id ? sidebarStyles.navItemHover : {}),
            }}
            onClick={() => onNavigate(item.id)}
            onMouseEnter={() => setHovered(item.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <span style={{ opacity: active === item.id ? 1 : 0.7 }}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </nav>
      <div style={sidebarStyles.footer}>
        <div style={sidebarStyles.userRow}>
          <div style={sidebarStyles.avatar}>{(user?.name || 'E')[0].toUpperCase()}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={sidebarStyles.userName}>{user?.name || 'Educator'}</div>
            <div style={sidebarStyles.userRole}>Educator</div>
          </div>
          <div
            title="Sign out"
            onClick={onSignOut}
            style={{ cursor: 'pointer', color: 'rgba(255,255,255,.4)', display: 'flex', alignItems: 'center', flexShrink: 0, transition: 'color 150ms' }}
            onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,.85)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.4)'}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { Sidebar });
