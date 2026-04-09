# Component Architecture & Data Flow

## 📊 Component Hierarchy

```
TaskCrudApp (Root - State Management)
│
├── navbar
│   ├── navbar-brand
│   └── navbar-nav
│       ├── nav-link (Tasks)
│       └── nav-link (Dashboard)
│
├── sidebar
│   ├── sidebar-section (Navigation)
│   │   └── sidebar-item (Active: My Tasks / Dashboard)
│   ├── sidebar-section (Quick Actions)
│   │   └── button (New Task)
│   └── sidebar-section (Statistics)
│       ├── stat-box (Total Tasks)
│       └── stat-box (Completed)
│
└── main-content
    ├── page-header
    │   ├── page-title
    │   └── page-description
    │
    ├── Tasks Route
    │   ├── button (New Task)
    │   └── TasksView
    │       ├── filters
    │       │   ├── filter-btn (All)
    │       │   ├── filter-btn (Pending)
    │       │   ├── filter-btn (In Progress)
    │       │   └── filter-btn (Completed)
    │       └── tasks-grid
    │           └── TaskCard (repeating)
    │               ├── task-content
    │               │   ├── task-title
    │               │   ├── task-description
    │               │   └── task-meta
    │               │       └── task-badge (Priority)
    │               └── task-actions
    │                   ├── btn (Complete)
    │                   ├── btn (Edit)
    │                   └── btn (Delete)
    │
    └── Dashboard Route
        └── StatsView
            ├── StatCard (Total)
            ├── StatCard (Completed)
            ├── StatCard (In Progress)
            ├── StatCard (Pending)
            └── StatCard (High Priority)

Modal Layer (Overlay)
└── TaskFormModal
    ├── modal-header
    │   ├── modal-title
    │   └── close-btn
    ├── form-group (Title)
    ├── form-group (Description)
    ├── form-group (Priority)
    ├── form-group (Status)
    └── modal-footer
        ├── btn (Cancel)
        └── btn (Create/Update)
```

---

## 🔄 Data Flow Diagram

### State Architecture
```
TaskCrudApp
├── tasks: Task[]
│   └── Used by: TasksView, StatsView, TaskCard
├── currentPage: 'tasks' | 'stats'
│   └── Used by: Page routing logic
├── isModalOpen: boolean
│   └── Used by: Modal visibility
├── editingTask: Task | null
│   └── Used by: TaskFormModal (pre-fill)
└── filter: 'all' | 'pending' | 'in-progress' | 'completed'
    └── Used by: TasksView (filtered display)
```

### Event Flow
```
User Action
    ↓
Event Handler (useCallback)
    ↓
setTasks / setState
    ↓
React Re-render
    ↓
Component Updates
    ↓
Browser Displays
```

---

## 📤 Props Flow

### TaskCrudApp → TasksView
```javascript
<TasksView
  tasks={tasks}
  onEdit={handleEditTask}
  onDelete={handleDeleteTask}
  onToggleComplete={handleToggleComplete}
  filter={filter}
  onFilterChange={setFilter}
/>
```

### TasksView → TaskCard
```javascript
<TaskCard
  key={task.id}
  task={task}
  onEdit={onEdit}
  onDelete={onDelete}
  onToggleComplete={onToggleComplete}
/>
```

### TaskCrudApp → TaskFormModal
```javascript
<TaskFormModal
  task={editingTask}              // null or Task object
  onSave={handleSaveTask}
  onClose={() => {
    setIsModalOpen(false);
    setEditingTask(null);
  }}
/>
```

---

## 🔄 State Update Patterns

### Create Task Flow
```
1. User clicks "New Task"
   ↓
2. handleAddTask() called
   ├── setEditingTask(null)
   └── setIsModalOpen(true)
   ↓
3. TaskFormModal renders
   ↓
4. User fills form and submits
   ↓
5. handleSaveTask(formData) called
   ├── Creates new task with ID
   └── setTasks(prev => [newTask, ...prev])
   ↓
6. State updated, component re-renders
   ↓
7. New task appears in TasksView
   ↓
8. Modal closes automatically
```

### Update Task Flow
```
1. User clicks Edit icon
   ↓
2. handleEditTask(task) called
   ├── setEditingTask(task)
   └── setIsModalOpen(true)
   ↓
3. TaskFormModal renders with task data
   ↓
4. User modifies and submits
   ↓
5. handleSaveTask(formData) called
   └── setTasks(prev =>
       prev.map(t => 
         t.id === editingTask.id 
           ? { ...formData, id: t.id } 
           : t
       )
     )
   ↓
6. Task updated in list
   ↓
7. Modal closes
```

### Delete Task Flow
```
1. User clicks Delete icon
   ↓
2. Confirmation dialog shown
   ↓
3. User confirms
   ↓
4. handleDeleteTask(id) called
   └── setTasks(prev => 
       prev.filter(t => t.id !== id)
     )
   ↓
5. Task removed from state
   ↓
6. Component re-renders without task
```

### Toggle Complete Flow
```
1. User clicks Check icon
   ↓
2. handleToggleComplete(id) called
   └── setTasks(prev =>
       prev.map(t =>
         t.id === id
           ? { 
               ...t, 
               status: t.status === 'completed' 
                 ? 'pending' 
                 : 'completed'
             }
           : t
       )
     )
   ↓
3. Task status changed
   ↓
4. TaskCard re-renders with new status
```

---

## 🎯 Component Responsibilities

### TaskCrudApp
**Responsibility:** Central state management and orchestration

**State Managed:**
- tasks (array of all tasks)
- currentPage (which view to show)
- isModalOpen (modal visibility)
- editingTask (task being edited)
- filter (current filter selection)

**Actions Provided:**
- handleAddTask() - Open modal for new task
- handleEditTask() - Open modal with task data
- handleSaveTask() - Save/update task
- handleDeleteTask() - Delete task with confirmation
- handleToggleComplete() - Toggle task status

---

### TaskFormModal
**Responsibility:** Form input and validation

**Props:**
- task: Task | null - Task to edit or null for new
- onSave: (formData) => void - Called on submit
- onClose: () => void - Close modal

**Local State:**
- formData - Form field values

**Actions:**
- handleChange() - Update form fields
- handleSubmit() - Validate and submit

**Features:**
- Controlled form inputs
- Modal overlay with click handler
- Form validation (required title)
- Clear/reset on close

---

### TaskCard
**Responsibility:** Display single task and provide actions

**Props:**
- task: Task - Task to display
- onEdit: (task) => void - Edit handler
- onDelete: (id) => void - Delete handler
- onToggleComplete: (id) => void - Status toggle

**Features:**
- Priority badge coloring
- Status indicator
- Action buttons
- Description display
- Metadata display

---

### TasksView
**Responsibility:** Display task list with filtering

**Props:**
- tasks: Task[] - All tasks
- onEdit: (task) => void
- onDelete: (id) => void
- onToggleComplete: (id) => void
- filter: string - Active filter
- onFilterChange: (filter) => void

**Features:**
- Filter buttons with counts
- Filtered task display
- Empty state handling
- Responsive grid layout
- Animation on render

---

### StatsView
**Responsibility:** Display task statistics

**Features:**
- Total task count
- Count by status (completed, pending, in-progress)
- Count by priority
- Visual stat cards
- Responsive layout

---

## 🔗 Hook Dependencies

### useState
```javascript
// Main state
const [tasks, setTasks] = useState([...]);
const [currentPage, setCurrentPage] = useState('tasks');
const [isModalOpen, setIsModalOpen] = useState(false);
const [editingTask, setEditingTask] = useState(null);
const [filter, setFilter] = useState('all');

// Form state (inside TaskFormModal)
const [formData, setFormData] = useState(task || {...});
```

### useCallback
```javascript
// No dependencies - function created once
const handleAddTask = useCallback(() => {...}, []);
const handleEditTask = useCallback((task) => {...}, []);
const handleDeleteTask = useCallback((id) => {...}, []);
const handleToggleComplete = useCallback((id) => {...}, []);

// With dependencies - recreate when editingTask changes
const handleSaveTask = useCallback((taskData) => {...}, [editingTask, tasks]);
```

### useMemo
```javascript
// Recalculate only when tasks or filter changes
const filteredTasks = useMemo(() => {
  return tasks.filter(task => {...});
}, [tasks, filter]);

// Recalculate only when tasks change
const stats = useMemo(() => {
  return { total: ..., completed: ... };
}, [tasks]);
```

---

## 🎨 CSS Class Hierarchy

### Containers
```
.app-container (CSS Grid main layout)
├── .navbar
├── .sidebar
└── .main-content
    └── .page-header
        ├── .page-title
        └── .page-description
```

### Components
```
.filters
├── .filter-btn (repeating)

.tasks-grid
├── .card.task-card (repeating)
│   ├── .task-content
│   │   ├── .task-title
│   │   ├── .task-description
│   │   └── .task-meta
│   │       └── .task-badge
│   └── .task-actions
│       ├── .btn.btn-icon.btn-success
│       ├── .btn.btn-icon.btn-secondary
│       └── .btn.btn-icon.btn-danger

.modal-overlay
└── .modal
    ├── .modal-header
    ├── form fields
    └── .modal-footer
```

---

## 📱 Responsive Breakpoints

### Mobile (< 768px)
- Sidebar hidden
- Single column layout
- Reduced padding
- Full-width task cards

### Desktop (>= 768px)
- Sidebar visible
- Two-column layout with sidebar
- Standard padding
- Responsive grid cards

---

## ⚡ Performance Optimizations

### Memoization
```javascript
// Functions - prevent unnecessary re-renders of child components
useCallback(() => {...}, [dependencies])

// Values - prevent unnecessary recalculations
useMemo(() => {...}, [dependencies])
```

### List Rendering
```javascript
// Use key prop with unique IDs
{tasks.map(task => <TaskCard key={task.id} task={task} />)}
```

### State Structure
```javascript
// Immutable updates prevent mutation bugs
setTasks(prev => [...prev, newTask])  // Spread creates new array
setTasks(prev => prev.map(...))       // Map creates new array
setTasks(prev => prev.filter(...))    // Filter creates new array
```

---

## 🔄 Re-render Optimization

### What Triggers Re-render?
1. State change in component
2. Props change from parent
3. Parent re-renders

### What Prevents Unnecessary Re-renders?
1. **useCallback** - Stable callback references
2. **useMemo** - Stable computed values
3. **Proper key prop** - List rendering optimization
4. **Component memoization** - React.memo (not used here, but available)

---

## 📝 Component Communication

### Parent → Child (Props)
```javascript
<TaskCard task={task} onEdit={handleEdit} />
```

### Child → Parent (Callbacks)
```javascript
<button onClick={() => onEdit(task)}>Edit</button>
```

### Sibling Communication (Shared Parent)
```
TaskCrudApp
├── TaskFormModal (can update tasks)
└── TasksView (displays tasks)

Communication through TaskCrudApp state
```

---

## 🎯 Key Design Principles

1. **Single Responsibility** - Each component has one job
2. **Props Down, Events Up** - Data flows down, callbacks flow up
3. **Immutability** - Never mutate state directly
4. **Reusability** - Components accept flexible props
5. **Composition** - Build complex UIs from simple components
6. **Performance** - Memoize where appropriate

---

## 🔧 Extension Points

### Easy to Add
- New filter options
- New task fields
- Different styling
- Additional actions on cards
- New dashboard metrics

### Medium Difficulty
- Sorting options
- Search functionality
- Task categories/tags
- Different view layouts
- Undo/redo functionality

### Requires Refactoring
- Switching to Context API
- Adding Redux for state management
- Real-time sync with backend
- Multi-user collaboration
- Database integration

---

This architecture is clean, maintainable, and serves as an excellent learning resource for React component design and state management patterns!
