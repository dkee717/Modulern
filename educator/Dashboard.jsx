// Dashboard.jsx — Educator Dashboard Screen
const Dashboard = ({ onUpload, lessons }) => {
  const dashStyles = {
    root: { flex: 1, display: 'flex', flexDirection: 'column', background: '#F5F6F8', overflow: 'auto' },
    header: { background: '#fff', borderBottom: '1px solid #E2E5EC', padding: '18px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
    pageTitle: { fontFamily: "'Nunito', sans-serif", fontSize: 22, fontWeight: 800, color: '#152340' },
    pageSubtitle: { fontSize: 13, color: '#6B7385', marginTop: 2 },
    uploadBtn: { display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', background: '#152340', color: '#fff', borderRadius: 8, fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'background 150ms ease' },
    body: { padding: 28, flex: 1 },
    statsRow: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 },
    statCard: { background: '#fff', borderRadius: 10, border: '1px solid #E2E5EC', boxShadow: '0 2px 8px rgba(21,35,64,.08)', padding: '18px 20px' },
    statVal: { fontFamily: "'Nunito', sans-serif", fontSize: 32, fontWeight: 800, color: '#152340' },
    statLabel: { fontSize: 12, color: '#6B7385', marginTop: 3 },
    statTrend: { fontSize: 11, fontWeight: 600, color: '#3DA87A', marginTop: 4 },
    sectionTitle: { fontFamily: "'Nunito', sans-serif", fontSize: 16, fontWeight: 700, color: '#152340', marginBottom: 14 },
    lessonList: { display: 'flex', flexDirection: 'column', gap: 10 },
    lessonCard: { background: '#fff', borderRadius: 10, border: '1px solid #E2E5EC', boxShadow: '0 1px 4px rgba(21,35,64,.06)', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 16 },
    lessonThumb: { width: 56, height: 40, borderRadius: 6, background: '#E6EAF3', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    lessonInfo: { flex: 1 },
    lessonTitle: { fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 700, color: '#152340' },
    lessonMeta: { fontSize: 12, color: '#6B7385', marginTop: 2 },
    badge: { padding: '3px 10px', borderRadius: 999, fontSize: 11, fontWeight: 600 },
    emptyState: { textAlign: 'center', padding: '60px 20px', color: '#8E97A8' },
    emptyTitle: { fontFamily: "'Nunito', sans-serif", fontSize: 18, fontWeight: 700, color: '#152340', marginBottom: 8 },
    emptyBtn: { display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 16, padding: '10px 20px', background: '#C94040', color: '#fff', borderRadius: 8, fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', border: 'none' },
  };

  const getBadge = (type) => {
    if (type === 'video') return { background: '#E6EAF3', color: '#2D3F5E', label: 'Video' };
    if (type === 'link') return { background: '#FAE8E8', color: '#A83030', label: 'Link' };
    return { background: '#E8EDF6', color: '#4A5A7E', label: type };
  };

  const getThumbColor = (type) => type === 'video' ? '#E6EAF3' : '#FAE8E8';

  const PlayIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#536890" stroke="none">
      <polygon points="5,3 19,12 5,21"/>
    </svg>
  );
  const LinkIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C94040" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </svg>
  );

  return (
    <div style={dashStyles.root}>
      <div style={dashStyles.header}>
        <div>
          <div style={dashStyles.pageTitle}>My Dashboard</div>
          <div style={dashStyles.pageSubtitle}>Welcome back — here's how your content is doing</div>
        </div>
        <button style={dashStyles.uploadBtn} onClick={onUpload}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          Upload content
        </button>
      </div>
      <div style={dashStyles.body}>
        <div style={dashStyles.statsRow}>
          <div style={dashStyles.statCard}>
            <div style={dashStyles.statVal}>{lessons.length}</div>
            <div style={dashStyles.statLabel}>Lessons published</div>
          </div>
          <div style={dashStyles.statCard}>
            <div style={dashStyles.statVal}>{lessons.reduce((a, l) => a + (l.views || 0), 0).toLocaleString()}</div>
            <div style={dashStyles.statLabel}>Total views</div>
            <div style={dashStyles.statTrend}>↑ 18% this week</div>
          </div>
          <div style={dashStyles.statCard}>
            <div style={dashStyles.statVal}>94%</div>
            <div style={dashStyles.statLabel}>Avg. completion rate</div>
            <div style={dashStyles.statTrend}>↑ 3% vs last month</div>
          </div>
        </div>

        <div style={dashStyles.sectionTitle}>Your content</div>
        {lessons.length === 0 ? (
          <div style={dashStyles.emptyState}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📚</div>
            <div style={dashStyles.emptyTitle}>No content yet</div>
            <div style={{ fontSize: 14 }}>Upload your first lesson and start reaching students.</div>
            <button style={dashStyles.emptyBtn} onClick={onUpload}>Upload your first lesson</button>
          </div>
        ) : (
          <div style={dashStyles.lessonList}>
            {lessons.map((lesson, i) => {
              const badge = getBadge(lesson.type);
              return (
                <div key={i} style={dashStyles.lessonCard}>
                  <div style={{ ...dashStyles.lessonThumb, background: getThumbColor(lesson.type) }}>
                    {lesson.type === 'video' ? <PlayIcon /> : <LinkIcon />}
                  </div>
                  <div style={dashStyles.lessonInfo}>
                    <div style={dashStyles.lessonTitle}>{lesson.title}</div>
                    <div style={dashStyles.lessonMeta}>{lesson.meta}</div>
                  </div>
                  <span style={{ ...dashStyles.badge, background: badge.background, color: badge.color }}>{badge.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

Object.assign(window, { Dashboard });
