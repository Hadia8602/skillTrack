# 📚 SkillTrack - Personal Learning Tracker

A full-stack MERN application for tracking your learning sessions, built with React, Redux Toolkit, Express, and MongoDB. This app helps you log, track, and analyze your learning journey with a beautiful and intuitive interface.

![SkillTrack Banner](https://via.placeholder.com/1200x400/FFE4EC/E91E63?text=SkillTrack+-+Track+Your+Learning+Journey)

---

## ✨ Features

### 🔐 Authentication
- Single user login for personalized experience
- Persistent login state using localStorage
- Secure and simple authentication flow

### 📝 Session Management
- **Create** new learning sessions with title, topic, hours, and notes
- **Read** all your sessions in a clean card-based layout
- **Update** existing sessions with inline editing
- **Delete** sessions with confirmation dialog

### 📊 Progress Dashboard
- View total sessions count
- Track total learning hours
- Monitor completed sessions
- See average hours per session
- Discover your most studied topic

### 🎨 User Experience
- Beautiful Pink + Yellow color theme
- Responsive design for all devices
- Loading states with animated spinner
- Error handling with user-friendly messages
- Smooth animations and transitions

### 🛡️ Security & Performance
- Protected routes (redirect to login if not authenticated)
- Efficient caching (fetch only on first load)
- Redux state management for predictable data flow

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI Library |
| Redux Toolkit | 1.9.x | State Management |
| React Router DOM | 6.x | Routing |
| Axios | 1.6.x | HTTP Client |
| Vite | 5.x | Build Tool |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 18.x | Runtime Environment |
| Express.js | 4.x | Web Framework |
| MongoDB | Latest | Database |
| Mongoose | 7.x | ODM for MongoDB |

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **MongoDB** (Community Server or Atlas account)
- **npm** (comes with Node.js)
- **Git** (for version control)

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/skilltrack.git
cd skilltrack
install backend dependecies
cd server
npm install
Install Frontend Dependencies
cd ../client
npm install
Run the Application
Terminal 1 - Backend Server:
bash
cd server
npm run dev
Terminal 2 - Frontend Client:
bash
cd client
npm run dev