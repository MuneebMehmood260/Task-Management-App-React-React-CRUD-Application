import React, { useState, useEffect } from 'react'
import axios from 'axios'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import './App.css'

// Simulated API endpoint (using localStorage for persistence)
const API_URL = 'https://jsonplaceholder.typicode.com/posts'

function App() {
  const [tasks, setTasks] = useState([])
  const [editingTask, setEditingTask] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Load tasks from localStorage on initial render
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks')
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    } else {
      // If no saved tasks, initialize with sample tasks
      const sampleTasks = [
        {
          id: 1,
          title: 'Learn React',
          description: 'Study React functional components and hooks',
          completed: false,
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          title: 'Build a Task App',
          description: 'Create a task management application with CRUD operations',
          completed: true,
          createdAt: new Date().toISOString()
        }
      ]
      setTasks(sampleTasks)
      localStorage.setItem('tasks', JSON.stringify(sampleTasks))
    }
  }, [])

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // CREATE - Add a new task
  const addTask = async (taskData) => {
    setLoading(true)
    setError(null)
    try {
      // Using axios to simulate API call
      // In a real app, this would be: await axios.post(API_URL, taskData)
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300))
      
      const newTask = {
        ...taskData,
        id: Date.now()
      }
      setTasks([...tasks, newTask])
    } catch (err) {
      setError('Failed to add task. Please try again.')
      console.error('Error adding task:', err)
    } finally {
      setLoading(false)
    }
  }

  // UPDATE - Edit an existing task
  const editTask = async (taskData) => {
    setLoading(true)
    setError(null)
    try {
      // Using axios to simulate API call
      // In a real app, this would be: await axios.put(`${API_URL}/${taskData.id}`, taskData)
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300))
      
      setTasks(tasks.map(task => 
        task.id === taskData.id ? taskData : task
      ))
      setEditingTask(null)
    } catch (err) {
      setError('Failed to update task. Please try again.')
      console.error('Error updating task:', err)
    } finally {
      setLoading(false)
    }
  }

  // DELETE - Remove a task
  const deleteTask = async (taskId) => {
    setLoading(true)
    setError(null)
    try {
      // Using axios to simulate API call
      // In a real app, this would be: await axios.delete(`${API_URL}/${taskId}`)
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300))
      
      setTasks(tasks.filter(task => task.id !== taskId))
    } catch (err) {
      setError('Failed to delete task. Please try again.')
      console.error('Error deleting task:', err)
    } finally {
      setLoading(false)
    }
  }

  // UPDATE - Toggle task completion status
  const toggleComplete = async (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ))
  }

  // Handle form submission
  const handleSubmit = (taskData) => {
    if (editingTask) {
      editTask(taskData)
    } else {
      addTask(taskData)
    }
  }

  // Handle edit button click
  const handleEdit = (task) => {
    setEditingTask(task)
  }

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingTask(null)
  }

  // Handle delete button click
  const handleDelete = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(taskId)
    }
  }

  // Get completed and pending task counts
  const completedCount = tasks.filter(task => task.completed).length
  const pendingCount = tasks.length - completedCount

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Management App</h1>
        <p className="task-stats">
          <span className="completed-count">Completed: {completedCount}</span>
          <span className="pending-count">Pending: {pendingCount}</span>
        </p>
      </header>

      <main className="app-main">
        {error && <div className="error-message">{error}</div>}
        
        <section className="task-form-section">
          <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>
          <TaskForm
            onSubmit={handleSubmit}
            editingTask={editingTask}
            onCancel={handleCancelEdit}
          />
        </section>

        <section className="task-list-section">
          <h2>My Tasks</h2>
          <TaskList
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleComplete={toggleComplete}
          />
        </section>
      </main>

      {loading && <div className="loading-overlay">Loading...</div>}
    </div>
  )
}

export default App

