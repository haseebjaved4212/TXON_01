![Haseeb Javed Developer Portfolio Banner](./Haseeb%20Javed%20Developer%20Portfolio%20Banner.png)

# Haseeb Javed - Developer Portfolio (TXON Internship Task 01)

A personal software engineering portfolio for **Haseeb Javed** (Full-Stack & AI Automation Engineer), built with semantic HTML5, CSS3 Flexbox, vanilla JavaScript, and an Express.js backend message handler.

## Overview

- **Identity**: Haseeb Javed (`HJ`) — Full-Stack & AI Automation Engineer
- **Design System**: Editorial dark engineering theme (`#0B1020`, `#111827`, `#172033`, `#60A5FA`, `#34D399`) with `Space Grotesk`, `Inter`, and `JetBrains Mono`
- **Sections**:
  - **Header & Hero**: Sticky responsive navigation, monogram badge, positioning statement, CTAs, and engineering overview panel
  - **About Me**: Engineering background across full-stack platforms, autonomous AI agents, RAG systems, and native/cross-platform mobile development
  - **Technical Stack**: Four distinct groups (`Backend & AI`, `Frontend`, `Mobile`, `Engineering Tools`)
  - **Selected Projects**: `HireCraft`, `NodeCraft`, `CoolBraze-Ai`, and `AniTrack` with verified GitHub repository links
  - **Contact Me**: Validated contact form connected to Express `POST /send-message` with loading, success, and error states
  - **Footer**: Verified social profiles (`GitHub`, `LinkedIn`, `X`, `Instagram`)

## Project Structure

- `index.html` — Semantic HTML5 structure and sections
- `style.css` — Flexbox layout, editorial dark palette, responsive breakpoints, and `prefers-reduced-motion` support
- `script.js` — Mobile navigation toggle, scroll reveal observer, and `fetch('/send-message')` form handler
- `server.js` — Express static file server and `POST /send-message` endpoint
- `haseeb_javed_favicon.png` — Personal `HJ` monogram favicon
- `Haseeb Javed Developer Portfolio Banner.png` — Repository banner image
- `package.json` — Dependencies and npm scripts
- `README.md` — Project documentation and setup instructions

## Setup & Usage

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the Express server**:
   ```bash
   node server.js
   ```
   *(Or `npm start`)*

3. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000).

## API Endpoint

- `POST /send-message`
  - **Request JSON**: `{ "name": "...", "email": "...", "message": "..." }`
  - **Missing/blank fields (`400`)**: `{ "success": false, "message": "Please fill in all fields." }`
  - **Valid submission (`200`)**: Logs the message to the server console and returns `{ "success": true, "message": "Message Received!" }`
