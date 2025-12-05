# Technical Documentation

## Overview
This project is an advanced React application for Assignment 3. It builds upon the previous portfolio assignment by introducing complex logic, API integrations, and global state management.

## Structure
```
assignment-3/
  index.html
  package.json
  vite.config.js
  src/
    main.jsx
    App.jsx         <-- (ViewerContext Provider)
    components/
      GitHubRepos.jsx  <-- (New: API Integration)
      Projects.jsx     <-- (Updated: Filtering & Viewer Mode logic)
      ContactForm.jsx  <-- (Updated: Validation & HoneyPot)
      ...
    data/
    styles/
  docs/
    ai-usage-report.md
    technical-documentation.md
  README.md
```

## Architecture & Features

### 1. State Management
- **ViewerContext**: A global context that manages the "Viewer Mode" (Visitor vs Recruiter). This avoids prop-drilling and allows multiple components (Header, Projects, Contact) to react to the selected mode.
- **Persisted State**: `localStorage` is used to remember the active tab and user preferences (Theme, Name).

### 2. API Integration
- **GitHub API**: The `GitHubRepos` component fetches public repositories asynchronously.
- **Handling**: Implements `async/await` with `try/catch` blocks. Handles specific HTTP errors (403 Rate Limit, 404) to prevent app crashes.

### 3. Logic & Security
- **Filtering**: `useMemo` is heavily used in `Projects.jsx` to efficiently filter and sort the project list without unnecessary re-renders.
- **Form Security**: The Contact Form implements a "Honeypot" strategy (hidden field) to identify and ignore bot submissions, alongside standard regex validation.

### 4. Performance
- **Lazy Loading**: The Projects component is lazy-loaded (`React.lazy`) to reduce the initial bundle size.
- **Memoization**: Expensive calculations (filtering projects) are memoized.

## Testing
- Components were tested manually for responsiveness.
- API fallbacks were verified by simulating network failures.

