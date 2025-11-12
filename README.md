# School ERP Dashboard

A production-ready, AI-integrated School ERP Dashboard built with React, Vite, and Tailwind CSS.

## 🎯 Project Overview

This is a single-page application (SPA) that provides a comprehensive dashboard for school management. It features:

- **Responsive Design**: Desktop (3-column), Tablet (2-column), Mobile (1-column with drawer)
- **Real-time Metrics**: Student enrollment, attendance tracking, assignments, and performance analytics
- **Activity Feed**: Time-stamped activity items with filtering and load-more functionality
- **AI Chatbot**: Mock and Live mode chatbot with localStorage persistence
- **Accessibility**: Full ARIA support, keyboard navigation, proper contrast ratios
- **Micro-animations**: Smooth transitions, hover effects, and animated loading states

**Deadline**: EOD 12 Nov 2025

## 📋 Tech Stack

- **Frontend**: React 18.3.1
- **Bundler**: Vite 5.0.8
- **Styling**: Tailwind CSS 4.0.0
- **Charts**: Recharts 2.10.3
- **Icons**: Lucide React 0.408.0
- **State**: React hooks + localStorage

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm 7+

### Installation & Development

\`\`\`bash
# Clone the repository
git clone <repository-url>
cd school-erp-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

The app will open at `http://localhost:5173`

### Build for Production

\`\`\`bash
npm run build
npm run preview
\`\`\`

## 📁 Project Structure

\`\`\`
src/
├── components/
│   ├── Sidebar.jsx          # Navigation sidebar with mobile drawer
│   ├── Topbar.jsx           # Top navigation bar with search/notifications
│   ├── DashboardGrid.jsx    # Main dashboard layout with metrics & charts
│   ├── WidgetCard.jsx       # Reusable widget component
│   ├── ActivityFeed.jsx     # Activity feed with filters & load more
│   ├── Chatbot.jsx          # AI chatbot UI (mock/live mode)
│   └── ChatMessage.jsx      # Individual chat message component
├── data/
│   ├── mockMetrics.js       # Mock metrics & chart data
│   ├── mockActivity.js      # Mock activity feed items
│   └── mockChat.js          # Mock chat responses
├── hooks/
│   ├── useChat.js           # Chat state management with localStorage
│   └── useWindowSize.js     # Responsive window size tracking
├── styles/
│   └── globals.css          # Tailwind & global styles
├── App.jsx                  # Root component
└── main.jsx                 # Entry point

public/
└── vite.svg                 # Logo

tailwind.config.js           # Tailwind configuration
postcss.config.js            # PostCSS configuration
vite.config.js               # Vite configuration
index.html                   # HTML entry point
package.json                 # Dependencies & scripts
.env.example                 # Environment variables template
COMMITS.txt                  # Git commit history
README.md                    # This file
\`\`\`

## 🎨 Design System

- **Primary Color**: Purple (#7c3aed)
- **Background**: Light gray (#f3f4f6)
- **Text**: Dark gray (#1f2937)
- **Accents**: Indigo (#6366f1)
- **Soft shadows** and **rounded cards** for modern appearance

## ✨ Features Implemented

### ✅ Completed
- [x] Responsive layout (Desktop, Tablet, Mobile)
- [x] Dashboard with 4+ metric widgets
- [x] Weekly attendance & enrollment charts (Recharts)
- [x] Collapsible sidebar with mobile drawer
- [x] Top navigation bar with search/notifications
- [x] Activity feed with filtering (All/Mentions/Alerts)
- [x] Load more functionality for activity items
- [x] AI Chatbot UI with message history
- [x] localStorage persistence for chat history
- [x] Mock chatbot with typing delay simulation
- [x] Accessibility features (ARIA, keyboard navigation)
- [x] Micro-animations (fade, slide, pulse)
- [x] Hover effects and transitions
- [x] Mock data in /src/data/
- [x] .env.example file

### ⏳ Remaining / Next Steps

1. **Live AI Integration** (Optional)
   - Add real OpenAI/LLM integration
   - File: `src/api/chatbot.js`
   - Add to `.env.example`: `VITE_OPENAI_ENDPOINT`, `VITE_OPENAI_KEY`
   - Update Chatbot.jsx to detect env vars and switch to live mode

2. **Database/Backend Integration** (Future Phase)
   - Connect to real school database
   - Replace mock data with API calls
   - Files: `src/api/` directory
   - Add authentication & user roles

3. **Advanced Features**
   - Dark mode toggle with localStorage persistence
   - Export reports as PDF
   - Email notifications
   - Student/Teacher performance analytics
   - Advanced search with filters
   - File: `src/components/DarkModeToggle.jsx`

4. **Testing**
   - Add Jest & React Testing Library
   - Create test files in `tests/`
   - Run: `npm test`

5. **Performance Optimization**
   - Code splitting with React.lazy()
   - Image optimization
   - Bundle size analysis

## 🔧 Environment Variables

Create a `.env.local` file (not committed) with:

\`\`\`
# Mock mode (default)
VITE_CHAT_MODE=mock

# Live mode (optional - requires real API key)
VITE_OPENAI_ENDPOINT=https://api.openai.com/v1/chat/completions
VITE_OPENAI_KEY=your_api_key_here
\`\`\`

See `.env.example` for the template.

## 🌐 Deployment to Vercel

### Option 1: GitHub Integration (Recommended)

1. Push your repo to GitHub
2. Go to [Vercel Dashboard](https://vercel.com)
3. Click "New Project" → Import from GitHub
4. Select your repository
5. Vercel auto-detects Vite → click Deploy
6. Add environment variables in Vercel Project Settings
7. Deploy is live!

### Option 2: Vercel CLI

\`\`\`bash
npm install -g vercel
vercel
# Follow prompts to connect & deploy
\`\`\`

### Option 3: Manual Build & Deploy

\`\`\`bash
npm run build
# Deploy the /dist folder to any static hosting
\`\`\`

## 📊 Taking Screenshots

### In Development
\`\`\`bash
npm run dev
\`\`\`
Then open `http://localhost:5173` and use your browser's screenshot tool (Cmd/Ctrl + Shift + S)

### After Deployment
- Visit your Vercel URL and screenshot each page
- Test responsive views: F12 → Device Toolbar → Responsive

## 🧪 Testing

\`\`\`bash
# Run linter
npm run lint

# (Optional) Run tests when configured
npm test
\`\`\`

## ♿ Accessibility Features

- ✅ ARIA labels on buttons & interactive elements
- ✅ Keyboard navigation (Tab, Enter, Escape)
- ✅ Color contrast ratios meet WCAG AA
- ✅ Semantic HTML (header, main, nav)
- ✅ Alt text for icons & images
- ✅ Focus indicators on keyboard navigation
- ✅ Screen reader friendly chat messages

## 🐛 Known Limitations & Assumptions

1. **Mock Data Only**: All data is hardcoded. Production requires backend integration.
2. **No Authentication**: This is a UI dashboard. Real implementation needs auth layer.
3. **No Real AI**: Chatbot simulates responses. Live mode requires API integration.
4. **Single User**: Not multi-tenant. Production needs user management.
5. **No State Persistence Beyond Chat**: Refresh loses UI state (except chat history).
6. **Responsive Breakpoints**:
   - Mobile: < 768px (md breakpoint)
   - Tablet: 768px - 1024px
   - Desktop: > 1024px

## 📝 Git Commit History

See `COMMITS.txt` for the full commit sequence used to build this project.

## 📄 License

Open source. Feel free to modify and deploy.

## 🤝 Support

For issues or questions:
1. Check the README and component documentation
2. Review mock data in `/src/data/`
3. Inspect browser console for errors
4. Review component props in JSX files

---

**Built with ❤️ for modern school management**
# code-assignments
