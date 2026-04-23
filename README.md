<div align="center">

# 🌍 React World On The Gooo

### Global Country Explorer & Travel Tracker

**A modern web application for exploring countries around the world and tracking your travel aspirations.**

![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat&logo=eslint&logoColor=white)

</div>

---

## Overview

**React World On The Gooo** is an interactive geography application that lets you explore all countries in the world. Track which countries you've visited, view comprehensive country data, and visualize your travel progress. Perfect for travel enthusiasts, geography lovers, and anyone curious about the world!

---

## ✨ Key Features

- 🌐 **Global Country Database** — Browse and explore detailed information about all countries fetched from the Programming Hero API
- ✈️ **Visited Countries Tracking** — Mark countries as visited and keep track of your travel progress
- 🚩 **Country Flags** — View beautiful flag representations for each country
- 📱 **Responsive Design** — Optimized flexbox layout that works seamlessly on all devices
- ⚡ **Fast Loading** — Suspense-based data fetching with smooth loading indicators

---

## Tech Stack

| Category | Technology |
|---|---|
| **Frontend Framework** | React 19.2.4 |
| **Build Tool** | Vite 8.0.1 |
| **Styling** | CSS3 |
| **Code Quality** | ESLint 9.39.4 |
| **API** | Programming Hero Open API |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/react-world-on-the-gooo.git

# 2. Navigate into the project
cd react-world-on-the-gooo

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open your browser and navigate to `http://localhost:5173` to explore the world!

### Building for Production

```bash
npm run build
```

Generates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

---

## 📁 Project Structure

```
src/
├── App.jsx              # Main app component with data fetching
├── App.css              # Global app styles
├── main.jsx             # React entry point
├── index.css            # Global styles
├── Components/
│   ├── Country/
│   │   └── Country.jsx  # Country list and visited country management
│   ├── Flags/
│   │   └── Flags.jsx    # Flag display component
│   └── SingleCountry/
│       ├── SingleCountry.jsx  # Individual country details
│       └── SingleCountry.css  # Country component styles
└── assets/              # Static assets
```

---

## 🌐 API Reference

This project uses the [Programming Hero Open API](https://openapi.programming-hero.com/api/all) to fetch real-time country data including:
- Country names and codes
- Regional information
- Borders and geographical data

---

## 🤝 Contributing

Contributions are welcome! Here's how to get involved:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/your-feature-name`
3. **Commit** your changes: `git commit -m 'Add some feature'`
4. **Push** to your branch: `git push origin feature/your-feature-name`
5. **Open** a Pull Request

> For major changes, please open an issue first to discuss your proposal.

---

## 📄 License

MIT

---

<div align="center">

Built with ❤️ · Happy exploring! 🌎

</div>
