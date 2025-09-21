'use client';

import { useState } from 'react';

interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Complete Personal Life OS setup', completed: true, priority: 'high', createdAt: new Date('2024-01-01') },
    { id: 2, title: 'Learn React fundamentals', completed: false, priority: 'high', createdAt: new Date('2024-01-02') },
    { id: 3, title: 'Set up database integration', completed: false, priority: 'medium', createdAt: new Date('2024-01-03') },
    { id: 4, title: 'Build mobile responsive design', completed: false, priority: 'medium', createdAt: new Date('2024-01-04') },
    { id: 5, title: 'Add AI integration', completed: false, priority: 'low', createdAt: new Date('2024-01-05') }
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const addTask = () => {
    if (newTaskTitle.trim()) {
      const newTask: Task = {
        id: Date.now(),
        title: newTaskTitle.trim(),
        completed: false,
        priority: newTaskPriority,
        createdAt: new Date()
      };
      setTasks([...tasks, newTask]);
      setNewTaskTitle('');
    }
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-500/10';
      case 'medium': return 'border-l-yellow-500 bg-yellow-500/10';
      case 'low': return 'border-l-green-500 bg-green-500/10';
      default: return 'border-l-gray-500 bg-gray-500/10';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/20 text-red-300 border-red-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-300 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const activeTasks = tasks.filter(task => !task.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-blue-900 text-white p-8">
      {/* Background Stars */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: 0.3
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div className="mb-4 md:mb-0">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Task Manager
            </h1>
            <p className="text-gray-400 mt-2 text-lg">
              {completedTasks}/{totalTasks} tasks completed ({totalTasks > 0 ? Math.round((completedTasks/totalTasks)*100) : 0}%)
            </p>
            <p className="text-cyan-300 text-sm">
              {activeTasks} active task{activeTasks !== 1 ? 's' : ''} remaining
            </p>
          </div>
          <a 
            href="/"
            className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl border border-white/20 
                       transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/25
                       flex items-center gap-2 w-fit"
          >
            <span>←</span> Back to Dashboard
          </a>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 bg-white/10 rounded-full h-4 overflow-hidden backdrop-blur-sm border border-white/20">
          <div 
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 transition-all duration-700 ease-out
                       shadow-lg shadow-cyan-500/25"
            style={{ width: `${totalTasks > 0 ? (completedTasks/totalTasks)*100 : 0}%` }}
          />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="text-3xl font-bold text-cyan-400">{totalTasks}</div>
            <div className="text-gray-400">Total Tasks</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="text-3xl font-bold text-green-400">{completedTasks}</div>
            <div className="text-gray-400">Completed</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="text-3xl font-bold text-yellow-400">{activeTasks}</div>
            <div className="text-gray-400">Active</div>
          </div>
        </div>

        {/* Add New Task */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-cyan-400">Add New Task</h2>
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              placeholder="What needs to be done?"
              className="flex-1 p-4 bg-white/10 border border-white/20 rounded-xl 
                         text-white placeholder-white/50 focus:outline-none focus:border-cyan-400
                         focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
            />
            <select
              value={newTaskPriority}
              onChange={(e) => setNewTaskPriority(e.target.value as 'low' | 'medium' | 'high')}
              className="p-4 bg-white/10 border border-white/20 rounded-xl text-white 
                         focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
                         transition-all duration-300"
            >
              <option value="low" className="bg-slate-800">🟢 Low Priority</option>
              <option value="medium" className="bg-slate-800">🟡 Medium Priority</option>
              <option value="high" className="bg-slate-800">🔴 High Priority</option>
            </select>
            <button
              onClick={addTask}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl 
                         hover:from-cyan-600 hover:to-purple-600 transition-all duration-300
                         font-semibold hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/25
                         flex items-center gap-2"
            >
              <span>+</span> Add Task
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          {(['all', 'active', 'completed'] as const).map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-6 py-3 rounded-xl transition-all duration-300 font-medium
                         ${filter === filterType 
                           ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25' 
                           : 'bg-white/10 text-gray-300 hover:bg-white/20'
                         }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
              <span className="ml-2 text-sm">
                ({filterType === 'all' ? totalTasks : 
                  filterType === 'active' ? activeTasks : completedTasks})
              </span>
            </button>
          ))}
          
          {completedTasks > 0 && (
            <button
              onClick={clearCompleted}
              className="px-6 py-3 bg-red-500/20 text-red-300 rounded-xl hover:bg-red-500/30
                         transition-all duration-300 font-medium border border-red-500/30"
            >
              Clear Completed
            </button>
          )}
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`bg-white/5 backdrop-blur-xl border-l-4 border border-white/10 rounded-2xl p-6 
                          transition-all duration-300 hover:bg-white/10 hover:shadow-lg hover:shadow-cyan-500/10
                          ${getPriorityColor(task.priority)} 
                          ${task.completed ? 'opacity-75 scale-[0.98]' : 'hover:-translate-y-1'}`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center
                               transition-all duration-300 hover:scale-110 flex-shrink-0 ${
                                 task.completed 
                                   ? 'bg-green-500 border-green-500 shadow-lg shadow-green-500/25' 
                                   : 'border-white/30 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/25'
                               }`}
                  >
                    {task.completed && <span className="text-white text-sm font-bold">✓</span>}
                  </button>
                  
                  <div className="flex-1">
                    <h3 className={`text-lg font-medium mb-2 ${task.completed ? 'line-through text-gray-400' : 'text-white'}`}>
                      {task.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 items-center">
                      <span className={`text-xs px-3 py-1 rounded-full border ${getPriorityBadgeColor(task.priority)}`}>
                        {task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢'} 
                        {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                      </span>
                      <span className="text-xs text-gray-500">
                        Created {task.createdAt.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-gray-400 hover:text-red-400 hover:scale-110 transition-all duration-300
                             w-10 h-10 flex items-center justify-center rounded-full hover:bg-red-500/20
                             flex-shrink-0"
                >
                  <span className="text-lg">🗑️</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">
              {filter === 'completed' ? '🎉' : filter === 'active' ? '✅' : '📝'}
            </div>
            <h3 className="text-2xl text-gray-300 mb-2">
              {filter === 'completed' ? 'No completed tasks yet' : 
               filter === 'active' ? 'No active tasks!' : 'No tasks yet'}
            </h3>
            <p className="text-gray-500">
              {filter === 'completed' ? 'Complete some tasks to see them here' : 
               filter === 'active' ? 'Great job! All tasks are completed' : 'Add your first task to get started!'}
            </p>
          </div>
        )}

        {/* Footer Stats */}
        {totalTasks > 0 && (
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-6 bg-white/5 backdrop-blur-xl border border-white/10 
                            rounded-2xl px-8 py-4">
              <div className="text-sm">
                <span className="text-gray-400">Productivity: </span>
                <span className="text-cyan-400 font-semibold">
                  {Math.round((completedTasks/totalTasks)*100)}%
                </span>
              </div>
              <div className="w-px h-6 bg-white/20"></div>
              <div className="text-sm">
                <span className="text-gray-400">Tasks this session: </span>
                <span className="text-purple-400 font-semibold">{totalTasks}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}