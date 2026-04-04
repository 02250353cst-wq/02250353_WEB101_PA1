# Facebook Clone — WEB101 Practical Assignment 1
## Assignment Repository link https://github.com/02250353cst-wq/02250353_WEB101_PA1.git

the recreation of Facebook's News Feed page built with **React (Vite)** and **Tailwind CSS**. No external component libraries — all UI is composed from custom reusable React components styled entirely with Tailwind utility classes.

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## Functionality

| Feature | Description |
|---|---|
| **News Feed** | Scrollable list of posts with user avatars, timestamps, images, and reaction counts |
| **Create Post** | Click the composer to open a modal — type a post and submit it to the top of the feed |
| **Like / React** | Click Like to toggle, hover the Like button to open the emoji reaction picker (👍❤️😂😮😢😡) |
| **Comment** | Toggle the comment input per post |
| **Delete Post** | Use the ⋯ menu on any post to delete it from the feed |
| **Stories Row** | Horizontally scrollable story cards with a "Create Story" entry |
| **Friend Requests** | Accept or Delete incoming friend requests in the right sidebar |
| **Contact Search** | Filter the contacts list in real time |
| **Notifications** | Dropdown with unread badge count and mark-all-read button |
| **User Menu** | Account dropdown from the top-right avatar |
| **Responsive Layout** | 3-col desktop → 1-col mobile with bottom tab bar |

---

##  Component Architecture

```
src/
├── data/
│   └── mockData.js          # Centralised mock data source (replaces Facebook Graph API)
│
├── components/
│   ├── Icons.jsx             # All inline SVG icon components
│   ├── Navbar.jsx            # Fixed top bar — logo, search, nav tabs, dropdowns
│   ├── LeftSidebar.jsx       # Left nav — shortcuts, page links, footer
│   ├── RightSidebar.jsx      # Right panel — friend requests, contacts
│   │   ├── FriendRequestCard # Reusable friend request card (accept/delete)
│   │   └── ContactItem       # Reusable contact row with online dot
│   ├── Feed.jsx              # Center feed orchestrator
│   ├── StoryCard.jsx         # Reusable story thumbnail (normal + create variant)
│   ├── CreatePost.jsx        # Post composer box + modal
│   │   └── PostModal         # Full create-post modal (internal)
│   ├── PostCard.jsx          # Reusable post card (like, react, comment, share, delete)
│   │   └── CommentInput      # Inline comment input (internal)
│   └── MobileBottomNav.jsx   # Bottom tab bar for mobile screens
│
├── App.jsx                   # Root layout — composes all sections
├── main.jsx                  # React DOM entry point
└── index.css                 # Tailwind directives only (@tailwind base/components/utilities)
```

### Component Hierarchy Diagram

```
App
├── Navbar
│   ├── SearchBar
│   ├── CenterTabs (HomeIcon, FriendsIcon, WatchIcon, MarketIcon, GroupsIcon, GamingIcon)
│   ├── NotificationDropdown
│   └── AccountDropdown
├── LeftSidebar
│   └── NavLink (×8, reused)
├── Feed
│   ├── StoryCard (×n, reused) — "Create" variant + friend stories
│   ├── CreatePost
│   │   └── PostModal (conditional)
│   └── PostCard (×n, reused)
│       └── CommentInput (conditional)
├── RightSidebar
│   ├── FriendRequestCard (×n, reused)
│   └── ContactItem (×n, reused)
└── MobileBottomNav
```

---

##  Tech Stack

| Tool | Purpose |
|---|---|
| [React 18](https://react.dev) | Component-based UI |
| [Vite](https://vite.dev) | Build tool & dev server |
| [Tailwind CSS v3](https://tailwindcss.com) | Utility-first styling — **zero separate CSS files** |
| Inline SVGs | Custom icons without external dependencies |
| `picsum.photos` + `pravatar.cc` | Placeholder images & avatars |

---

## Design Decisions

- **Tailwind-only styling** — All styles are Tailwind utility classes applied directly in JSX. The only CSS file (`index.css`) contains the three Tailwind directives and a minor scrollbar reset.
- **Single Responsibility** — Each component does one thing: `StoryCard` renders one story, `PostCard` renders one post, `ContactItem` renders one contact row.
- **Collocated state** — Like/comment/reaction state lives inside `PostCard` so each card manages itself independently.
- **Lifted state** — Feed-level state (add post, delete post) is lifted to `Feed.jsx`; tab state is lifted to `App.jsx`.
- **Mock data separation** — All data is in `src/data/mockData.js`, making it trivially swappable for a real API.

---

##  Responsive Breakpoints

| Screen | Layout |
|---|---|
| Mobile (`< lg`) | Single column feed, bottom tab navigation, sidebars hidden |
| Tablet (`lg`) | Feed + left sidebar visible, right sidebar hidden |
| Desktop (`xl`) | Full 3-column layout — left sidebar, feed, right sidebar |
External CSS frameworks used: Tailwind CSS only.  

- For this particular project first i set the vite as my development environment using following codes.
node -v
npm create vite@latest facebook-clone
cd facebook-clone
npm install 
and run it on browser localhost:5173

- in vite i used index.html as the root of my project. it acts as the root for my application.
- for my pictures in the facebook ui and mock data i went to pravatar website and from there i got respective avatars and pictures from it and their link was pasted as it is in the mockData.js file.
- for my icons i used the centralised inline svg icon components and i also reflected the respective paths in my Icons.jsx file.



