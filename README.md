# Assignment 3 – Advanced Portfolio

## 🎯 Objective
An advanced, feature-rich version of my personal portfolio, built with React. This project demonstrates:
- **API Integration**: Fetches real-time data from GitHub (repositories) and Quotable (daily inspiration).
- **Complex Logic**: Advanced project filtering, sorting, and form validation (including spam protection).
- **State Management**: Global theme management and a "Viewer Mode" (Visitor vs Recruiter) that adapts the UI content.
- **Performance**: Optimized with code splitting (Lazy load) and efficient CSS.

## 🚀 How to Run Locally

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   npm run preview
   ```

## 🤖 AI Tools Used
I leveraged AI assistance to accelerate development:
- **Architecture**: Planning component structure and state flow.
- **Logic**: Suggestions for regex validation and data fetching patterns.
- **Efficiency**: Generating boilerplate documentation and reports.

See the full report in [docs/ai-usage-report.md](docs/ai-usage-report.md).

## 📂 Project Structure
```
assignment-3/
├── src/
│   ├── components/   # React components (Projects, GitHubRepos, etc.)
│   ├── data/         # Static data (personal.json)
│   ├── styles/       # CSS modules and globals
│   ├── App.jsx       # Main application & State Provider
│   └── main.jsx      # Entry point
├── docs/             # Documentation & Reports
└── public/           # Static assets
```

## ✨ New Features in Assignment 3
- **GitHub Projects**: Automatically pulls my latest 6 updated repos.
- **Viewer Modes**: Toggle between "Visitor" (Clean UI) and "Recruiter" (Technical details).
- **Smart Contact Form**: Includes "Honeypot" spam protection and simulate server delays.
