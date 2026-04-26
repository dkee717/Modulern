// Profile.jsx — Edit Profile screen
const Profile = ({ user, onSave }) => {
  const [name, setName] = React.useState(user?.name || '');
  const [bio, setBio] = React.useState(user?.bio || '');
  const [subject, setSubject] = React.useState(user?.subject || 'Mathematics');
  const [saved, setSaved] = React.useState(false);

  const handleSave = () => {
    onSave({ name, bio, subject });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const profileStyles = {
    root: { flex: 1, display: 'flex', flexDirection: 'column', background: '#F5F6F8', overflow: 'auto' },
    header: { background: '#fff', borderBottom: '1px solid #E2E5EC', padding: '18px 28px' },
    pageTitle: { fontFamily: "'Nunito', sans-serif", fontSize: 22, fontWeight: 800, color: '#152340' },
    pageSubtitle: { fontSize: 13, color: '#6B7385', marginTop: 2 },
    body: { padding: 28, maxWidth: 600 },
    card: { background: '#fff', borderRadius: 10, border: '1px solid #E2E5EC', boxShadow: '0 2px 8px rgba(21,35,64,.08)', padding: 24, marginBottom: 20 },
    cardTitle: { fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700, color: '#152340', marginBottom: 16 },
    avatarRow: { display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 },
    avatar: { width: 64, height: 64, borderRadius: '50%', background: '#7B8CB8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700, color: '#fff', flexShrink: 0 },
    avatarHint: { fontSize: 12, color: '#8E97A8' },
    changeBtn: { marginTop: 6, padding: '6px 12px', background: 'transparent', border: '1.5px solid #E2E5EC', borderRadius: 6, fontSize: 12, fontWeight: 600, color: '#2D3F5E', cursor: 'pointer' },
    field: { marginBottom: 16 },
    label: { display: 'block', fontSize: 12, fontWeight: 600, color: '#2D3F5E', marginBottom: 5 },
    input: { width: '100%', padding: '10px 12px', border: '1.5px solid #E2E5EC', borderRadius: 8, fontSize: 14, color: '#152340', fontFamily: "'DM Sans', sans-serif", outline: 'none', transition: 'border-color 150ms', boxSizing: 'border-box' },
    saveBtn: { padding: '11px 24px', borderRadius: 8, border: 'none', background: '#152340', color: '#fff', fontSize: 14, fontWeight: 700, fontFamily: "'Nunito', sans-serif", cursor: 'pointer' },
    savedMsg: { display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#3DA87A', marginLeft: 12 },
  };

  return (
    <div style={profileStyles.root}>
      <div style={profileStyles.header}>
        <div style={profileStyles.pageTitle}>Edit profile</div>
        <div style={profileStyles.pageSubtitle}>Update your public educator profile</div>
      </div>
      <div style={profileStyles.body}>
        <div style={profileStyles.card}>
          <div style={profileStyles.cardTitle}>Profile photo</div>
          <div style={profileStyles.avatarRow}>
            <div style={profileStyles.avatar}>{name ? name[0].toUpperCase() : 'E'}</div>
            <div>
              <div style={profileStyles.avatarHint}>Your photo is shown to students on your lessons</div>
              <button style={profileStyles.changeBtn}>Change photo</button>
            </div>
          </div>
        </div>

        <div style={profileStyles.card}>
          <div style={profileStyles.cardTitle}>Basic information</div>
          <div style={profileStyles.field}>
            <label style={profileStyles.label}>Full name</label>
            <input style={profileStyles.input} type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" />
          </div>
          <div style={profileStyles.field}>
            <label style={profileStyles.label}>Primary subject</label>
            <select style={profileStyles.input} value={subject} onChange={e => setSubject(e.target.value)}>
              {['Mathematics','Science','History','English','Arts','Technology','Other'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div style={profileStyles.field}>
            <label style={profileStyles.label}>Bio</label>
            <textarea style={{ ...profileStyles.input, resize: 'vertical', minHeight: 90 }} placeholder="Tell students a bit about yourself…" value={bio} onChange={e => setBio(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button style={profileStyles.saveBtn} onClick={handleSave}>Save changes</button>
            {saved && (
              <span style={profileStyles.savedMsg}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3DA87A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Saved!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { Profile });
