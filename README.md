# 🚀 Space Scutum TODO Manager

Professional TODO application with advanced features including API integration, pagination, CRUD operations, and state management through Local Storage.

---

## 📋 Project Overview

This project was developed as a **test assignment for a React Developer position at Space Scutum**.  
The application demonstrates **modern React development practices**, **clean code architecture**, and a **user-friendly interface**.

---

## ✨ Key Features

### 🧩 Core Functionality
- ✅ **CRUD Operations** — Create, Read, Update, and Delete tasks  
- ✅ **API Integration** — Fetches initial data from JSONPlaceholder API  
- ✅ **Pagination** — Navigate through tasks with 10 items per page  
- ✅ **State Persistence** — Saves tasks automatically to Local Storage  
- ✅ **Real-time Statistics** — Displays total, active, and completed tasks  

### 🎨 User Experience
- 🧭 **Modern Design** — Gradient-based UI with subtle animations  
- 📱 **Responsive Layout** — Works perfectly on mobile and desktop  
- ⚡ **Optimized Performance** — Lightweight rendering and state updates  
- 🔄 **Data Refresh** — Reload tasks from the API with one click  
- 🗑️ **Bulk Actions** — Remove all tasks at once  

### 💡 Technical Highlights
- 🧱 **Component Architecture** — Modular and reusable React components  
- 💾 **Local Storage** — Data persistence between sessions  
- 🌐 **Axios API Layer** — Clean HTTP client integration  
- 🧯 **Error Handling** — Graceful error feedback to user  
- 🧹 **Clean Code** — Well-documented, readable codebase  

---

## 🛠️ Technology Stack

| Technology | Purpose |
|-------------|----------|
| **React 18.x** | UI library |
| **Axios** | API communication |
| **Lucide React** | Icon set |
| **CSS3** | Custom animations and styling |
| **JSONPlaceholder** | Mock REST API |

---

## 📦 Project Structure

```
space-scutum-todo-challenge/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── TodoList.jsx        # Container for task list
│   │   ├── TodoItem.jsx        # Individual task component
│   │   ├── TodoForm.jsx        # Form for adding tasks
│   │   └── Pagination.jsx      # Pagination controls
│   ├── services/
│   │   └── api.js              # API integration layer
│   ├── utils/
│   │   └── localStorage.js     # Local Storage utilities
│   ├── styles/
│   │   └── App.css             # Main stylesheet
│   ├── App.js                  # Root component
│   ├── index.js                # Application entry point
│   └── index.css               # Global styles
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Installation and Setup

### 🧾 Prerequisites
- **Node.js** ≥ 14.0.0 (tested on v22.20)
- **npm** ≥ 6.0.0
- **Git**

### 1️⃣ Clone the Repository
```bash
git clone <your-repository-url>
cd space-scutum-todo-challenge
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Start Development Server
```bash
npm start
```
Your app will open automatically at [http://localhost:3000](http://localhost:3000)

### 4️⃣ Build for Production (Optional)
```bash
npm run build
```
An optimized build will be created in the `build/` folder.

---

## 💡 How to Use

### ➕ Adding a Task
- Type your task in the input field  
- Press **Enter** or click **Add Task**  
- Task appears at the top of the list

### ✏️ Editing a Task
- Click the pencil icon (✏️)  
- Edit text and click ✓ to save or ✕ to cancel

### ✅ Completing a Task
- Click the checkbox to toggle status  
- Completed tasks are strikethrough

### 🗑️ Deleting a Task
- Click the trash icon  
- Confirm to remove the task

### 📄 Navigation
- Use pagination controls below the task list  
- Navigate pages or jump to first/last page

### 🔁 Additional Actions
- **Refresh:** Reload data from API (resets local changes)  
- **Clear All:** Remove all tasks (confirmation required)

---

## ⚙️ Configuration

### Pagination Settings
```javascript
const ITEMS_PER_PAGE = 10; // in src/App.js
```

### API Endpoint
```javascript
const API_BASE_URL = 'https://your-api-endpoint.com'; // in src/services/api.js
```

### Local Storage Key
```javascript
const STORAGE_KEY = 'your_custom_key'; // in src/utils/localStorage.js
```

---

## 🎨 Design Philosophy

- **Gradient Background** — Elegant purple-blue gradient  
- **Card Layout** — Clean white container with shadows  
- **Color Coding** — Green for done, red for delete, yellow for edit  
- **Smooth Transitions** — Animated UI interactions  
- **Accessibility** — Keyboard-friendly navigation  

---

## 📱 Responsive Design

Tested on:  
- 📱 Mobile (≥320px)  
- 💻 Tablets (≥768px)  
- 🖥️ Desktop (≥1024px)  
- 🖥️ Ultra-wide (≥1440px)

---

## 🐛 Known Limitations
- JSONPlaceholder doesn’t persist POST/PUT/DELETE requests  
- Tasks saved only in browser Local Storage  
- Clearing browser cache resets all data  

---

## 🧪 Testing Checklist
- [ ] Add new task  
- [ ] Edit existing task  
- [ ] Delete task  
- [ ] Toggle completion  
- [ ] Navigate pages  
- [ ] Refresh API data  
- [ ] Clear all  
- [ ] Check Local Storage persistence  
- [ ] Test responsive design

---

## 📚 API Documentation

| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | `/todos` | Fetch all tasks |
| POST | `/todos` | Create a new task |
| PUT | `/todos/:id` | Update a task |
| DELETE | `/todos/:id` | Delete a task |

---

## 🤝 Contributing

This project was built as a **technical assessment** for **Space Scutum**.  
Contributions and feedback are always welcome.

---

## 📄 License

Created for **educational and demonstration** purposes only.

---

## 👤 Author

Developed as a test assignment for the **React Developer** position at **Space Scutum**.

---

## 📞 Support

If you experience issues:
1. Check installation steps  
2. Verify dependency versions  
3. Ensure Node.js ≥ 14  
4. Check browser console for errors  

---

**🗓️ Development Date:** October 2025  
**⚛️ React Version:** 18.x  
**🟢 Node.js Version:** 22.20 (recommended)
