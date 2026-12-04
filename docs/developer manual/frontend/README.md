# Frontend Overview

Kith&Kin's frontend is a mobile-first React 19 + Vite + Tailwind CSS v4 single-page app (`src/`).

Both **Simple** and **Full** screen modes share a single unified layout—a vertical snap feed showing one post at a time—adjusting only the available actions based on the signed-in member's `screen_mode` (`simple` vs. `full`) and `role` (`member` vs. `admin`). During Phase 1, all data and async workflows run in memory before connecting Supabase.

---

## Folder & File Guide (`src/`)

### Entry, Shell & Styling
- `main.jsx` — Mounts the React app.
- `index.css` — Color tokens (`#FFFFFF`, `#F5F5F7`, `#000000`, `#0071E3`, `#5A122C`), focus outlines, and Simple-mode text size classes (`.simple-text-normal` and `.simple-text-bigger`).
- `App.jsx` — Main shell: renders `AuthView` when signed out, or the active view plus the fixed bottom navigation bar (`Feed`, `Profile`, and `Admin` for admins) and the post composer modal.

### State & Mock Data (`src/state/`, `src/data/`)
- `state/AppContext.jsx` — Central React context holding the current user, posts, reactions, notes/comments, and invites, with simulated async actions and `last_seen_at` updates when leaving the feed.
- `data/mockData.js` — Seed family profiles, posts, media, reactions, notes, and invite codes used for Phase 1 UI review.

### Views (`src/views/`)
- `FeedView.jsx` — Vertical snap-scroll feed (`1 post at a time`), `X New` unread filter, and `New Post` button (hidden for `simple` mode users).
- `AuthView.jsx` — Sign-in with email + 6-digit PIN keypad, and sign-up with a single-use invitation code.
- `CreatePostModal.jsx` — New post modal (1–6 items, at most one 15s video, required caption up to 300 characters, upload progress bar, and retry flow).
- `ProfileView.jsx` — Edit own nickname/photo, toggle **Bigger text**, view home-screen install steps, and see the family circle list.
- `AdminView.jsx` — Create 7-day invite codes, switch a member's `simple`/`full` mode, reset PINs, remove members, and export family media.

### Components (`src/components/`)
- `PostCard.jsx` — Single post card: author header, `New` / `Hidden` badges, author/admin edit-hide-delete actions, media, caption, and the 2-column `React` + `Notes` bar.
- `MediaCarousel.jsx` — Photo and video viewer with explicit tap controls and inline video playback.
- `ReactionBar.jsx` — `React` button with a floating 6-emoji picker (`Love`, `Haha`, `Wow`, `Like`, `Dislike`, `What?`).
- `CommentsPanel.jsx` — Slide-up modal for reading, writing, and deleting short notes (up to 300 characters).
- `Avatar.jsx` — Member avatar image with initials fallback.
- `InstallPrompt.jsx` — Card guiding iPhone/Safari users through **Add to Home Screen**.
- `DevRoleBar.jsx` — Temporary Phase 1 preview bar to switch instantly between Simple Mode, Full Mode, Admin, and Login screens.

### Validation & Tests (`src/utils/`)
- `validators.js` — Pure helpers for 6-digit PINs, invite expiration, caption/note limits, media rules, and `isPostNew`.
- `validators.test.js` — Node test suite (`npm test`) covering `validators.js`.
