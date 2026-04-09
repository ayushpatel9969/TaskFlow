# React CRUD Task Manager Application

A production-grade, component-based React task management application demonstrating modern React patterns, hooks, state management, and routing.

## 🎯 Overview

This is a fully functional **CRUD (Create, Read, Update, Delete) application** built with React that showcases:

- ✅ **Component-Based Architecture** - Reusable, modular components
- ✅ **React Hooks** - useState, useCallback, useMemo for state and performance
- ✅ **State Management** - Efficient state updates and data flow
- ✅ **Form Handling** - Modal-based form with validation
- ✅ **Routing & Navigation** - Multi-page navigation (Tasks/Dashboard)
- ✅ **Filtering & Sorting** - Dynamic task filtering by status
- ✅ **Responsive Design** - Mobile-friendly interface
- ✅ **Professional Styling** - CSS-in-JS with CSS variables and animations

---

## 📁 Component Structure

### **Core Components**

#### 1. **TaskCrudApp** (Main Component)
The root component managing application state and page navigation.

**Key Features:**
- State management for tasks array
- Page routing (tasks/stats views)
- Modal state management
- Task CRUD operations

**Key Hooks:**
- `useState` - Tasks, current page, modal state
- `useCallback` - Memoized handlers for performance

---

#### 2. **TaskFormModal** (Form Component)
Modal dialog for creating and editing tasks.

**Props:**
```javascript
{
  task: null | Task,           // null for create, task object for edit
  onSave: (formData) => void,  // Called on form submission
  onClose: () => void          // Close modal handler
}
```

**Features:**
- Controlled form inputs
- Title, description, priority, status fields
- Form validation
- Smooth animations

---

#### 3. **TaskCard** (Display Component)
Individual task card with actions and metadata.

**Props:**
```javascript
{
  task: Task,                        // Task object to display
  onEdit: (task) => void,           // Edit handler
  onDelete: (id) => void,           // Delete handler
  onToggleComplete: (id) => void    // Mark complete handler
}
```

**Features:**
- Priority badges with color coding
- Status indicators
- Action buttons (complete, edit, delete)
- Description display

---

#### 4. **TasksView** (List Component)
Displays filtered list of tasks with filter controls.

**Props:**
```javascript
{
  tasks: Task[],
  onEdit: (task) => void,
  onDelete: (id) => void,
  onToggleComplete: (id) => void,
  filter: string,
  onFilterChange: (filter) => string
}
```

**Features:**
- Filter buttons (All, Pending, In Progress, Completed)
- Task count display
- Empty state messaging
- Responsive grid layout

---

#### 5. **StatsView** (Dashboard Component)
Statistics dashboard showing task overview.

**Features:**
- Total task count
- Completion statistics
- Priority breakdown
- Visual stat cards

---

## 🔄 Data Flow & State Management

### **Task Data Structure**
```javascript
{
  id: number,                    // Unique identifier
  title: string,                 // Task title (required)
  description: string,           // Optional description
  priority: 'low' | 'medium' | 'high',
  status: 'pending' | 'in-progress' | 'completed'
}
```

### **State Hierarchy**
```
TaskCrudApp (root)
├── tasks: Task[]              // Main task list
├── currentPage: string        // 'tasks' or 'stats'
├── isModalOpen: boolean       // Modal visibility
├── editingTask: Task | null   // Current task being edited
└── filter: string             // Active filter
```

### **State Update Flow**
```
User Action
    ↓
Event Handler (useCallback)
    ↓
State Update (setTasks)
    ↓
Component Re-render
    ↓
UI Update
```

---

## 🪝 React Hooks Usage

### **useState**
```javascript
const [tasks, setTasks] = useState([...]);
const [currentPage, setCurrentPage] = useState('tasks');
const [isModalOpen, setIsModalOpen] = useState(false);
```
- Manages component state
- Triggers re-renders on state change

### **useCallback**
```javascript
const handleAddTask = useCallback(() => {
  setEditingTask(null);
  setIsModalOpen(true);
}, []);
```
- Memoizes callbacks to prevent unnecessary re-renders
- Maintains referential equality for child components
- Dependencies array specifies when to recreate

### **useMemo**
```javascript
const filteredTasks = useMemo(() => {
  return tasks.filter(task => {
    if (filter === 'completed') return task.status === 'completed';
    // ...
  });
}, [tasks, filter]);
```
- Memoizes expensive computations
- Only recalculates when dependencies change

---

## 🛣️ Routing Implementation

The application uses a simple client-side routing pattern:

```javascript
// Navigation
const [currentPage, setCurrentPage] = useState('tasks');

// Route rendering
{currentPage === 'tasks' ? <TasksView /> : <StatsView />}

// Navigation handlers
<button onClick={() => setCurrentPage('tasks')}>Tasks</button>
<button onClick={() => setCurrentPage('stats')}>Dashboard</button>
```

**Routes:**
- `/tasks` - Main task list view
- `/stats` - Dashboard with statistics

---

## 🎨 Styling Architecture

### **CSS Variables (Theme)**
```css
:root {
  --primary: #0f172a;
  --accent: #3b82f6;
  --success: #10b981;
  --danger: #ef4444;
  /* ... */
}
```

### **CSS Layout**
- **Grid-based**: Main layout uses CSS Grid
- **Flexbox**: Component internals use flexbox
- **Responsive**: Mobile-first with breakpoints

### **Animation Classes**
- `fadeIn` - Overlay animations
- `fadeInDown` - Page header entrance
- `slideUp` - Modal entrance
- `slideInLeft` - Task card stagger

---

## 📊 CRUD Operations

### **CREATE**
```javascript
const handleAddTask = () => {
  setEditingTask(null);      // Clear edit mode
  setIsModalOpen(true);      // Open form
};

const handleSaveTask = (taskData) => {
  const newTask = {
    ...taskData,
    id: Math.max(...tasks.map(t => t.id)) + 1
  };
  setTasks(prev => [newTask, ...prev]);
};
```

### **READ**
```javascript
// Display tasks
<TaskCard key={task.id} task={task} {...props} />

// Filter tasks
const filteredTasks = tasks.filter(task => 
  filter === 'all' || task.status === filter
);
```

### **UPDATE**
```javascript
const handleSaveTask = (taskData) => {
  setTasks(prev =>
    prev.map(t => 
      t.id === editingTask.id ? { ...taskData, id: t.id } : t
    )
  );
};
```

### **DELETE**
```javascript
const handleDeleteTask = (id) => {
  if (window.confirm('Are you sure?')) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }
};
```

---

## 🚀 Getting Started

### **Installation**
1. Save the `TaskCrudApp.jsx` file to your project
2. Ensure you have `lucide-react` icons installed:
```bash
npm install lucide-react
```

### **Usage in Your App**
```javascript
import TaskCrudApp from './TaskCrudApp';

export default function App() {
  return <TaskCrudApp />;
}
```

### **Customization**

**Change Theme Colors:**
```javascript
:root {
  --primary: #your-color;
  --accent: #your-color;
  // ...
}
```

**Add More Fields to Task:**
1. Update Task interface/type
2. Add form fields in `TaskFormModal`
3. Update `handleSaveTask` logic

**Connect to Backend API:**
```javascript
// Replace setTasks with API calls
const handleSaveTask = async (taskData) => {
  const response = await fetch('/api/tasks', {
    method: 'POST',
    body: JSON.stringify(taskData)
  });
  // Update state with response
};
```

---

## 🎓 Learning Outcomes

This application teaches:

1. **Component Design**
   - Separation of concerns
   - Reusable component patterns
   - Props drilling and composition

2. **State Management**
   - useState for component state
   - useCallback for performance
   - useMemo for expensive computations
   - Lifting state up

3. **Forms**
   - Controlled components
   - Form validation
   - Modal patterns

4. **Performance**
   - Memoization strategies
   - Callback memoization
   - Efficient re-renders

5. **Routing**
   - Client-side routing
   - Navigation state management
   - Route rendering

6. **Styling**
   - CSS-in-JS patterns
   - CSS variables
   - Responsive design
   - Animation principles

---

## 📝 Key Features

### Task Management
- ✅ Create new tasks
- ✅ Edit existing tasks
- ✅ Delete tasks
- ✅ Mark tasks as complete
- ✅ Set priority levels (Low/Medium/High)
- ✅ Track status (Pending/In Progress/Completed)

### Filtering & Sorting
- Filter by status
- View statistics
- Count tasks by status

### User Interface
- Modal form for task entry
- Responsive card layout
- Smooth animations
- Color-coded badges
- Empty states
- Sidebar navigation

---

## 🐛 Best Practices Demonstrated

1. **Functional Components** - All components are functional with hooks
2. **Composition** - Small, focused components
3. **Performance** - useCallback and useMemo for optimization
4. **Accessibility** - ARIA labels and semantic HTML
5. **Error Handling** - Confirmation dialogs for destructive actions
6. **Code Organization** - Clear component hierarchy
7. **Styling** - CSS variables and consistent theming
8. **State Lifting** - Parent manages shared state

---

## 🔧 Troubleshooting

**Icons Not Showing:**
- Ensure `lucide-react` is installed
- Check import statement

**Styles Not Applied:**
- Verify `<style>` tag is in render
- Check CSS variables support in browser

**Modal Won't Close:**
- Verify `onClose` handler is properly connected
- Check overlay click handler

---

## 📚 Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [React Patterns](https://reactpatterns.com/)
- [CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [Lucide React Icons](https://lucide.dev/)

---

## 📄 License

This application is provided as-is for educational and development purposes.

---

**Built with React • Styled with CSS • Powered by Hooks**
