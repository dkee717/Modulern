// UploadModal.jsx — Upload Content Modal (file drop + link tab)
const UploadModal = ({ onClose, onSubmit }) => {
  const [tab, setTab] = React.useState('file'); // 'file' | 'link'
  const [dragging, setDragging] = React.useState(false);
  const [file, setFile] = React.useState(null);
  const [link, setLink] = React.useState('');
  const [title, setTitle] = React.useState('');
  const [category, setCategory] = React.useState('Mathematics');
  const [desc, setDesc] = React.useState('');
  const [linkValid, setLinkValid] = React.useState(null); // null | true | false

  const categories = ['Mathematics', 'Science', 'History', 'English', 'Arts', 'Technology', 'Other'];

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) setFile(f);
  };

  const handleFileInput = (e) => {
    const f = e.target.files[0];
    if (f) setFile(f);
  };

  const handleLinkChange = (val) => {
    setLink(val);
    setLinkValid(val.length > 10 ? true : val.length > 0 ? false : null);
  };

  const handleSubmit = () => {
    if (!title) return;
    onSubmit({
      title,
      type: tab === 'file' ? 'video' : 'link',
      meta: tab === 'file'
        ? (file ? `${file.name} · just now` : 'No file · just now')
        : `${link} · just now`,
      views: 0,
    });
    onClose();
  };

  const modalStyles = {
    overlay: { position: 'fixed', inset: 0, background: 'rgba(21,35,64,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, backdropFilter: 'blur(2px)' },
    modal: { background: '#fff', borderRadius: 14, width: 520, maxHeight: '90vh', overflow: 'auto', boxShadow: '0 16px 48px rgba(21,35,64,.22)', display: 'flex', flexDirection: 'column' },
    header: { padding: '22px 24px 0', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' },
    title: { fontFamily: "'Nunito', sans-serif", fontSize: 20, fontWeight: 800, color: '#152340' },
    subtitle: { fontSize: 13, color: '#6B7385', marginTop: 3 },
    closeBtn: { width: 32, height: 32, borderRadius: '50%', background: '#F5F6F8', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    tabs: { display: 'flex', gap: 4, margin: '20px 24px 0', background: '#F5F6F8', borderRadius: 8, padding: 4 },
    tab: { flex: 1, padding: '8px 0', borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none', background: 'transparent', color: '#6B7385', transition: 'all 150ms ease', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 },
    tabActive: { background: '#fff', color: '#152340', boxShadow: '0 1px 4px rgba(21,35,64,.08)' },
    body: { padding: 24 },
    dropzone: { border: '2px dashed #CDD4E6', borderRadius: 10, padding: '36px 20px', textAlign: 'center', cursor: 'pointer', transition: 'all 150ms ease', background: '#F0F3F9' },
    dropzoneDragging: { borderColor: '#152340', background: '#E6EAF3' },
    dropzoneHasFile: { borderColor: '#3DA87A', background: '#f0faf5' },
    dropTitle: { fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700, color: '#152340', marginTop: 10 },
    dropSub: { fontSize: 12, color: '#8E97A8', marginTop: 4 },
    field: { marginBottom: 16 },
    label: { display: 'block', fontSize: 12, fontWeight: 600, color: '#2D3F5E', marginBottom: 5 },
    input: { width: '100%', padding: '10px 12px', border: '1.5px solid #E2E5EC', borderRadius: 8, fontSize: 14, color: '#152340', fontFamily: "'DM Sans', sans-serif", outline: 'none', transition: 'border-color 150ms ease' },
    inputFocus: { borderColor: '#7B8CB8', boxShadow: '0 0 0 3px rgba(123,140,184,.15)' },
    inputSuccess: { borderColor: '#3DA87A' },
    helper: { fontSize: 11, marginTop: 4 },
    footer: { padding: '0 24px 24px', display: 'flex', gap: 10, justifyContent: 'flex-end' },
    cancelBtn: { padding: '10px 18px', borderRadius: 8, border: '1.5px solid #E2E5EC', background: 'transparent', fontSize: 13, fontWeight: 600, color: '#2D3F5E', cursor: 'pointer' },
    submitBtn: { padding: '10px 22px', borderRadius: 8, border: 'none', background: '#152340', color: '#fff', fontSize: 13, fontWeight: 700, fontFamily: "'Nunito', sans-serif", cursor: 'pointer', transition: 'background 150ms ease' },
  };

  const UploadIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#536890" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
    </svg>
  );
  const CheckIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3DA87A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
  const LinkIcon2 = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#536890" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </svg>
  );

  return (
    <div style={modalStyles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={modalStyles.modal}>
        <div style={modalStyles.header}>
          <div>
            <div style={modalStyles.title}>Upload content</div>
            <div style={modalStyles.subtitle}>Add a video file or paste a link to share with students</div>
          </div>
          <button style={modalStyles.closeBtn} onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7385" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div style={modalStyles.tabs}>
          <button style={{ ...modalStyles.tab, ...(tab === 'file' ? modalStyles.tabActive : {}) }} onClick={() => setTab('file')}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Upload file
          </button>
          <button style={{ ...modalStyles.tab, ...(tab === 'link' ? modalStyles.tabActive : {}) }} onClick={() => setTab('link')}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
            </svg>
            Add link
          </button>
        </div>

        <div style={modalStyles.body}>
          {tab === 'file' ? (
            <div
              style={{ ...modalStyles.dropzone, ...(dragging ? modalStyles.dropzoneDragging : {}), ...(file ? modalStyles.dropzoneHasFile : {}) }}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById('fileInput').click()}
            >
              <input id="fileInput" type="file" accept="video/*" style={{ display: 'none' }} onChange={handleFileInput} />
              {file ? <CheckIcon /> : <UploadIcon />}
              <div style={modalStyles.dropTitle}>{file ? file.name : 'Drag & drop your video here'}</div>
              <div style={modalStyles.dropSub}>{file ? 'Click to replace' : 'or click to browse — MP4, MOV, AVI supported'}</div>
            </div>
          ) : (
            <div style={modalStyles.field}>
              <label style={modalStyles.label}>Video or content URL</label>
              <input
                style={{ ...modalStyles.input, ...(linkValid === true ? modalStyles.inputSuccess : {}) }}
                type="url"
                placeholder="https://youtube.com/watch?v=..."
                value={link}
                onChange={(e) => handleLinkChange(e.target.value)}
              />
              {linkValid === true && <div style={{ ...modalStyles.helper, color: '#3DA87A' }}>✓ Link looks good — students will see this video on Modulern</div>}
              {linkValid === false && <div style={{ ...modalStyles.helper, color: '#C94040' }}>Please enter a valid URL</div>}
            </div>
          )}

          <div style={{ marginTop: 20 }}>
            <div style={modalStyles.field}>
              <label style={modalStyles.label}>Lesson title <span style={{ color: '#C94040' }}>*</span></label>
              <input style={modalStyles.input} type="text" placeholder="e.g. Introduction to Algebra" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ ...modalStyles.field, flex: 1 }}>
                <label style={modalStyles.label}>Category</label>
                <select style={modalStyles.input} value={category} onChange={(e) => setCategory(e.target.value)}>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div style={modalStyles.field}>
              <label style={modalStyles.label}>Description</label>
              <textarea style={{ ...modalStyles.input, resize: 'vertical', minHeight: 72 }} placeholder="Briefly describe what students will learn…" value={desc} onChange={(e) => setDesc(e.target.value)} />
            </div>
          </div>
        </div>

        <div style={modalStyles.footer}>
          <button style={modalStyles.cancelBtn} onClick={onClose}>Cancel</button>
          <button style={{ ...modalStyles.submitBtn, opacity: !title ? .5 : 1 }} onClick={handleSubmit} disabled={!title}>
            Publish lesson
          </button>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { UploadModal });
