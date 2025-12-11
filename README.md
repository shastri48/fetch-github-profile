# GitHub Profile Clone

A pixel-perfect GitHub profile page clone built with React, featuring real-time data integration from GitHub API and interactive data visualizations using ECharts.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Project Setup](#project-setup)
- [API Integration](#api-integration)
- [Libraries & Packages](#libraries--packages)
- [Charting Library](#charting-library)
- [Project Structure](#project-structure)
- [Features](#features)
- [Future Enhancements](#future-enhancements)

---

## 🎯 Project Overview

This project is a comprehensive GitHub profile page clone that replicates the design and functionality of GitHub's user profile interface. It includes:

- **User Profile Sidebar** - Avatar, bio, followers, location, social links
- **Popular Repositories** - Top 6 starred repositories with language, stars, and forks
- **Contribution Graph** - Interactive heatmap showing yearly contributions
- **Activity Overview** - Contributed repositories and code review statistics
- **Contribution Activity** - Timeline of pull requests, commits, and issues
- **Responsive Design** - Fully responsive with horizontal scroll on mobile devices

---

## 🚀 Project Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone git@github.com:shastri48/fetch-github-profile.git
   cd project-uptime-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Available Scripts

- **`npm start`** - Runs the app in development mode
- **`npm run build`** - Builds the app for production
- **`npm run eject`** - Ejects from Create React App (one-way operation)

---

## 🌐 API Integration

### GitHub REST API

The application fetches real-time data from GitHub's public API:

#### **User Profile Data**
```javascript
GET https://api.github.com/users/shreeramk
```

**Response includes:**
- Avatar URL
- Name, username, bio
- Followers, following count
- Location, website, Twitter
- Public repositories count

#### **User Repositories**
```javascript
GET https://api.github.com/users/shreeramk/repos?sort=stars&per_page=6
```

**Response includes:**
- Repository name, description
- Stars, forks count
- Primary language
- Visibility (public/private)
- Fork information

### Data Transformation

API responses are transformed to match the application's data structure:

```javascript
// User Profile Transformation
{
  name: response.name,
  username: response.login,
  avatar: response.avatar_url,
  bio: response.bio,
  followers: response.followers,
  following: response.following,
  location: response.location,
  website: response.blog,
  twitter: response.twitter_username
}

// Repository Transformation
{
  id: repo.id,
  name: repo.name,
  description: repo.description,
  language: repo.language,
  stars: repo.stargazers_count,
  forks: repo.forks_count,
  visibility: repo.private ? 'Private' : 'Public',
  url: repo.html_url
}
```

### Error Handling

- Graceful fallback to mock data on API failure
- Try-catch blocks for network errors
- Console error logging for debugging

---

## 📦 Libraries & Packages

### Core Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| **react** | ^18.3.1 | UI library for building components |
| **react-dom** | ^18.3.1 | React rendering for web |
| **react-router-dom** | ^7.1.1 | Client-side routing |
| **echarts** | ^5.5.1 | Professional charting library |
| **echarts-for-react** | ^3.0.2 | React wrapper for ECharts |

### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| **react-scripts** | 5.0.1 | Create React App scripts |
| **web-vitals** | ^2.1.4 | Performance metrics |

### Why These Libraries?

- **React** - Component-based architecture, virtual DOM, large ecosystem
- **React Router** - Declarative routing, nested routes, navigation
- **ECharts** - Rich visualizations, high performance, responsive charts
- **CSS Modules** - Scoped styling, no naming conflicts, maintainable CSS

---

## 📊 Charting Library

### ECharts

**Apache ECharts** is used for the contribution heatmap visualization.

#### Why ECharts?

✅ **Rich Visualizations** - Supports 20+ chart types  
✅ **High Performance** - Canvas rendering, handles large datasets  
✅ **Responsive** - Auto-resize and mobile-friendly  
✅ **Interactive** - Tooltips, zoom, animations  
✅ **Customizable** - Full control over styling and behavior  

#### Implementation

**Contribution Heatmap Configuration:**

```javascript
const option = {
  tooltip: {
    position: 'top',
    formatter: (params) => {
      const count = params.value[2];
      const date = new Date(day.date).toLocaleDateString();
      return `<strong>${count} contributions</strong><br/>${date}`;
    }
  },
  visualMap: {
    min: 0,
    max: 10,
    inRange: {
      color: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39']
    }
  },
  series: [{
    type: 'heatmap',
    data: chartData,
    itemStyle: {
      borderColor: '#ffffff',
      borderWidth: 2,
      borderRadius: 2
    }
  }]
};
```

**Features:**
- GitHub-style color scheme (5 levels)
- Interactive tooltips with date and count
- Square cells (11px × 11px)
- Smooth animations
- Responsive design with horizontal scroll

---

## 📁 Project Structure

```
project-uptime-ai/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── assets/              # Images, icons, fonts
│   ├── components/          # Reusable UI components
│   │   └── Profile/
│   │       ├── ActivityOverview/
│   │       ├── ActivitySection/
│   │       ├── ContributionGraph/
│   │       ├── PopularRepos/
│   │       └── ProfileSidebar/
│   ├── features/            # Feature-based modules
│   │   └── profile/
│   │       ├── pages/
│   │       └── data/
│   ├── hooks/               # Custom React hooks
│   │   └── useProfileData.js
│   ├── services/            # API services
│   │   └── profileService.js
│   ├── styles/              # Global styles
│   ├── utils/               # Helper functions
│   ├── routes/              # Route definitions
│   ├── App.js               # Root component
│   └── index.js             # Entry point
├── package.json
└── README.md
```

### Architecture Principles

- **Component-Based** - Reusable, single-purpose components
- **Feature Folders** - Grouped by feature, not file type
- **Separation of Concerns** - UI, logic, and data separated
- **CSS Modules** - Scoped styling per component
- **Custom Hooks** - Reusable stateful logic
- **Service Layer** - API calls abstracted from components

---

## ✨ Features

### 1. User Profile Sidebar
- Real-time GitHub user data
- Avatar, name, username, bio
- Followers/following count
- Location, website, social links
- Organizations and achievements

### 2. Popular Repositories
- Top 6 repositories sorted by stars
- Repository name, description
- Language with color indicator
- Stars and forks count
- Fork source information
- Clickable repository links

### 3. Contribution Graph (ECharts)
- Interactive heatmap visualization
- 52 weeks × 7 days grid
- GitHub color scheme (5 levels)
- Hover tooltips with date and count
- Month labels (Nov - Oct)
- Day labels (Mon, Wed, Fri)
- Year selector dropdown
- Responsive with horizontal scroll

### 4. Activity Overview
- Contributed repositories list
- Code review statistics graph
- Organization badges
- Responsive layout

### 5. Contribution Activity
- Month-based activity grouping
- Pull requests, commits, issues
- Repository links with badges
- Collapsible activity sections
- Status indicators (merged, open)
- "Show more activity" button

### 6. Responsive Design
- Desktop (> 1024px) - Full width
- Tablet (768px - 1024px) - Horizontal scroll
- Mobile (< 768px) - Touch-friendly scroll
- All sections maintain minimum width
- Smooth iOS momentum scrolling

---

## 🚀 Future Enhancements

### 1. **Real-Time Contribution Data**
- Fetch actual contribution data from GitHub API
- Display real commit, PR, and issue counts
- Update contribution graph with live data

### 2. **Year Selector Functionality**
- Implement year dropdown onChange handler
- Fetch and display contributions for selected year
- Animate transition between years

### 3. **Repository Filtering**
- Filter by language, stars, forks
- Search repositories by name
- Sort by different criteria

### 4. **Activity Timeline**
- Infinite scroll for activity feed
- Load more activities on demand
- Filter by activity type (PRs, commits, issues)

### 5. **Dark Mode Support**
- Toggle between light and dark themes
- Persist theme preference
- Smooth theme transitions

### 6. **Performance Optimizations**
- Implement virtual scrolling for long lists
- Lazy load images and components
- Cache API responses
- Optimize bundle size

### 7. **Additional Features**
- **Pinned Repositories** - Display user's pinned repos
- **Contribution Calendar** - Detailed daily breakdown
- **Language Statistics** - Pie chart of languages used
- **Streak Counter** - Current and longest contribution streaks
- **Export Data** - Download contribution data as CSV/JSON
- **Share Profile** - Generate shareable profile cards

### 9. **Advanced Visualizations**
- **Commit Timeline** - Hourly heatmap of commits
- **Repository Network** - Graph of forked repos
- **Collaboration Graph** - Contributors network
- **Language Trends** - Language usage over time

### 10. **User Customization**
- Customizable profile themes
- Rearrangeable sections
- Hide/show specific sections
- Custom contribution colors

---

## 📝 License

This project is created for educational purposes.

## 👤 Author

**Shreeram Kushwaha**
- GitHub: [@shreeramk](https://github.com/shreeramk)
- Website: [shreeramk.com](http://shreeramk.com)

---

## 🙏 Acknowledgments

- GitHub for the design inspiration
- Apache ECharts for the charting library
- Create React App for the project setup
- GitHub REST API for the data source

---

**Built with ❤️ using React and ECharts**
