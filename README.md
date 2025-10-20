# 🚀 Space Scutum TODO Manager

Professional TODO application with advanced features including API integration, pagination, CRUD operations, and state management through Local Storage.

## 📋 Project Overview

This project was developed as a test assignment for a React Developer position at Space Scutum. The application demonstrates modern React development practices, clean code architecture, and user-friendly interface design.

## ✨ Key Features

### Core Functionality
- ✅ **CRUD Operations**: Create, Read, Update, and Delete tasks
- ✅ **API Integration**: Fetches initial data from JSONPlaceholder API
- ✅ **Pagination**: Navigate through tasks with customizable items per page (10 items)
- ✅ **State Persistence**: Automatic saving to Local Storage
- ✅ **Real-time Statistics**: Track total, active, and completed tasks

### User Experience
- 🎨 **Modern Design**: Clean, gradient-based UI with smooth animations
- 📱 **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- ⚡ **Performance**: Efficient state management and optimized rendering
- 🔄 **Data Refresh**: Reload tasks from API with a single click
- 🗑️ **Bulk Actions**: Clear all tasks at once

### Technical Highlights
- 🏗️ **Component Architecture**: Modular, reusable React components
- 💾 **Local Storage**: Persistent state across browser sessions
- 🌐 **API Communication**: Axios-based HTTP requests
- 🎯 **Error Handling**: Graceful error management and user feedback
- 📦 **Clean Code**: Well-documented, maintainable codebase

## 🛠️ Technology Stack

- **React** 18.x - UI library
- **Axios** - HTTP client for API requests
- **Lucide React** - Modern icon system
- **CSS3** - Custom styling with gradients and animations
- **JSONPlaceholder** - Mock REST API for testing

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

# 🚀 Installation and Setup
Prerequisites

Node.js: v14.0.0 or higher (tested on v22.20)
npm: v6.0.0 or higher
Git: For version control

Step 1: Clone the Repository
bashgit clone <your-repository-url>
cd space-scutum-todo-challenge
Step 2: Install Dependencies
bashnpm install
This will install all required packages including:

react
react-dom
axios
lucide-react
other dependencies from package.json

Step 3: Start Development Server
bashnpm start
The application will automatically open in your default browser at http://localhost:3000
Step 4: Build for Production (Optional)
bashnpm run build
Creates an optimized production build in the build/ folder.
💡 How to Use
Adding a Task

Type your task in the input field
Click "Add Task" button or press Enter
Task appears at the top of the list

Editing a Task

Click the pencil icon (✏️) on any task
Modify the text in the edit field
Click the checkmark (✓) to save or X to cancel

Completing a Task

Click the checkbox next to the task
Task will be marked with strikethrough
Statistics update automatically

Deleting a Task

Click the trash icon (🗑️) on the task
Confirm deletion in the popup
Task is removed from the list

Navigation

Use pagination controls at the bottom to navigate between pages
Jump to first/last page with double chevron buttons
See current page and total pages in the info section

Additional Actions

Refresh: Reload all tasks from the API (loses local changes)
Clear All: Delete all tasks from the list (with confirmation)

🔧 Configuration
Pagination Settings
To change items per page, modify the constant in src/App.js:
javascriptconst ITEMS_PER_PAGE = 10; // Change this value
API Endpoint
To use a different API, update src/services/api.js:
javascriptconst API_BASE_URL = 'https://your-api-endpoint.com';
Local Storage Key
To change the storage key, edit src/utils/localStorage.js:
javascriptconst STORAGE_KEY = 'your_custom_key';
```

## 🎨 Design Philosophy

The application follows modern web design principles:

- **Gradient Background**: Purple-blue gradient for visual appeal
- **Card-based Layout**: Clean white container with shadow depth
- **Color Coding**: Intuitive color scheme (green for complete, red for delete, yellow for edit)
- **Smooth Transitions**: All interactions have smooth animations
- **Accessibility**: Proper ARIA labels and keyboard navigation support

## 📱 Responsive Design

The application is fully responsive and tested on:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktops (1024px and up)
- 🖥️ Large screens (1440px and up)

## 🐛 Known Limitations

- JSONPlaceholder API is a mock API, so actual POST/PUT/DELETE requests don't persist on the server
- Local changes are saved only in browser's Local Storage
- Clearing browser data will reset all tasks to API defaults

## 🧪 Testing

### Manual Testing Checklist
- [ ] Add a new task
- [ ] Edit an existing task
- [ ] Delete a task
- [ ] Toggle task completion status
- [ ] Navigate between pages
- [ ] Refresh data from API
- [ ] Clear all tasks
- [ ] Check Local Storage persistence (reload page)
- [ ] Test responsive design on different screen sizes

## 📚 API Documentation

### Endpoints Used

- `GET /todos` - Fetch all tasks
- `POST /todos` - Create a new task
- `PUT /todos/:id` - Update a task
- `DELETE /todos/:id` - Delete a task

All endpoints return JSON data following JSONPlaceholder schema.

## 🤝 Contributing

This is a test assignment project. For any questions or suggestions, please contact the project maintainer.

## 📄 License

This project is created for educational and demonstration purposes as part of a technical assessment for Space Scutum.

## 👤 Author

Created as a test assignment for React Developer position at Space Scutum

## 📞 Support

For technical questions or issues:
1. Check the installation steps above
2. Ensure all dependencies are installed correctly
3. Verify Node.js version compatibility
4. Check browser console for error messages

---

**Development Date**: October 2025  
**React Version**: 18.x  
**Node.js Version**: 22.20 (recommended)
```
