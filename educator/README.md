# Educator Upload Portal — UI Kit

## Overview
Interactive click-through prototype of the Modulern educator dashboard.
Covers the core flows an educator would use:
1. **Dashboard** — overview of published content, stats
2. **Upload Content** — upload a video file or add a link
3. **Edit Profile** — simple profile form

## Design Notes
- Sidebar: dark navy (#152340), fixed 240px wide
- Content area: light gray (#F5F6F8) background
- Cards: white, 10px radius, subtle shadow
- Primary font: Nunito (display/headings), DM Sans (body)
- Icons: Lucide (stroke, 2px, rounded)

## Components
- `Sidebar.jsx` — Left nav with active state management
- `Dashboard.jsx` — Stats + content list
- `UploadModal.jsx` — Upload modal (file drop + link tab)
- `index.html` — Full interactive prototype
