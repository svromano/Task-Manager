import React, { useState, useEffect } from 'react';
import { Check, Trash2, Plus, Circle, CheckCircle2, Edit2, X } from 'lucide-react';

/**
 * WHAT IS THIS?
 * This is our main Task Manager component.
 * A "component" is a piece of UI - like a reusable building block.
 *
 * REACT HOOKS EXPLAINED:
 * - useState: Stores data that can change (like our list of tasks)
 * - useEffect: Runs code when component loads or updates
 */

// API configuration - where our Spring Boot server is
const API_URL = 'http://localhost:8080/api/tasks';

function App() {
  // STATE MANAGEMENT
  // "State" is data that can change and trigger re-renders

  const [tasks, setTasks] = useState([]); // All our tasks
  const [newTaskTitle, setNewTaskTitle] = useState(''); // Input field value
  const [newTaskDesc, setNewTaskDesc] = useState(''); // Description field
  const [filter, setFilter] = useState('all'); // Filter: all, active, completed
  const [editingTask, setEditingTask] = useState(null); // Task being edited
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error messages

  /**
   * FETCHING TASKS FROM BACKEND
   * useEffect runs when component first loads (empty array [] means "run once")
   */
  useEffect(() => {
    fetchTasks();
  }, []);

  // Fetch all tasks from our Spring Boot API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);

      // This would use axios in real implementation:
      // const response = await axios.get(API_URL);
      // setTasks(response.data);

      // For demo purposes, using mock data:
      setTasks([]);
      setLoading(false);
    } catch (err) {
      setError('Failed to load tasks. Make sure the backend is running!');
      setLoading(false);
      console.error('Error fetching tasks:', err);
    }
  };

  /**
   * CREATE NEW TASK
   * Sends POST request to backend
   */
  const addTask = async () => {
    if (!newTaskTitle.trim()) return; // Don't add empty tasks

    try {
      // In real app with axios:
      // const response = await axios.post(API_URL, {
      //   title: newTaskTitle,
      //   description: newTaskDesc,
      //   completed: false
      // });
      // setTasks([...tasks, response.data]);

      // Demo: Add task locally
      const newTask = {
        id: Date.now(),
        title: newTaskTitle,
        description: newTaskDesc,
        completed: false,
        createdAt: new Date().toISOString()
      };

      setTasks([...tasks, newTask]);
      setNewTaskTitle('');
      setNewTaskDesc('');
    } catch (err) {
      setError('Failed to create task');
      console.error('Error creating task:', err);
    }
  };

  /**
   * TOGGLE TASK COMPLETION
   * Sends PATCH request to toggle completed status
   */
  const toggleTask = async (id) => {
    try {
      // Real implementation:
      // await axios.patch(`${API_URL}/${id}/toggle`);

      setTasks(tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      ));
    } catch (err) {
      setError('Failed to update task');
      console.error('Error toggling task:', err);
    }
  };

  /**
   * DELETE TASK
   * Sends DELETE request to backend
   */
  const deleteTask = async (id) => {
    try {
      // Real implementation:
      // await axios.delete(`${API_URL}/${id}`);

      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      setError('Failed to delete task');
      console.error('Error deleting task:', err);
    }
  };

  /**
   * UPDATE TASK
   * Sends PUT request to update task details
   */
  const updateTask = async (id, updates) => {
    try {
      // Real implementation:
      // await axios.put(`${API_URL}/${id}`, updates);

      setTasks(tasks.map(task =>
        task.id === id ? { ...task, ...updates } : task
      ));
      setEditingTask(null);
    } catch (err) {
      setError('Failed to update task');
      console.error('Error updating task:', err);
    }
  };

  /**
   * FILTER TASKS
   * Filter tasks based on completion status
   */
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  // Task statistics
  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      addTask();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Task Manager</h1>
          <p className="text-gray-600">Organize your tasks efficiently</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-gray-800">{tasks.length}</div>
            <div className="text-sm text-gray-500">Total</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-blue-600">{activeCount}</div>
            <div className="text-sm text-gray-500">Active</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-green-600">{completedCount}</div>
            <div className="text-sm text-gray-500">Completed</div>
          </div>
        </div>

        {/* Add Task Form */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Task title..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>
            <div>
              <textarea
                placeholder="Description (optional)..."
                value={newTaskDesc}
                onChange={(e) => setNewTaskDesc(e.target.value)}
                rows="2"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
              />
            </div>
            <button
              onClick={addTask}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Plus size={20} />
              Add Task
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6 bg-white rounded-lg p-2 shadow-sm">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Task List */}
        <div className="space-y-3">
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading tasks...</div>
          ) : filteredTasks.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl shadow-sm">
              <Circle size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500">No tasks yet. Create one above!</p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition"
              >
                {editingTask?.id === task.id ? (
                  // Edit Mode
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editingTask.title}
                      onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                    <textarea
                      value={editingTask.description || ''}
                      onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                      rows="2"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateTask(task.id, editingTask)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
                      >
                        <Check size={18} />
                        Save
                      </button>
                      <button
                        onClick={() => setEditingTask(null)}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
                      >
                        <X size={18} />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="mt-1 flex-shrink-0"
                    >
                      {task.completed ? (
                        <CheckCircle2 size={24} className="text-green-600" />
                      ) : (
                        <Circle size={24} className="text-gray-400 hover:text-gray-600" />
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <h3 className={`font-semibold text-gray-800 ${task.completed ? 'line-through text-gray-400' : ''}`}>
                        {task.title}
                      </h3>
                      {task.description && (
                        <p className={`text-sm text-gray-600 mt-1 ${task.completed ? 'line-through text-gray-400' : ''}`}>
                          {task.description}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingTask(task)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

       
      </div>
    </div>
  );
}

export default App;