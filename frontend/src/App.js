import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle, Brain, AlertCircle, Trash2, Calendar, AlignLeft, Star } from 'lucide-react';

const API_URL = "http://127.0.0.1:8000/tasks/";

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 850);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 850);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    due_date: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
    base_priority: 3
  });

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      
      const sorted = response.data.sort((a, b) => {
        if (a.is_completed !== b.is_completed) {
          return a.is_completed ? 1 : -1; 
        }
        
        return b.ai_priority_score - a.ai_priority_score;
      });

      setTasks(sorted);
    } catch (err) { 
      console.error("Failed to fetch tasks", err); 
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return;
    try {
      await axios.post(API_URL, {
        ...formData,
        due_date: new Date(formData.due_date).toISOString()
      });
      setFormData({ 
        title: "", description: "", 
        due_date: new Date(Date.now() + 86400000).toISOString().slice(0, 16), 
        base_priority: 3 
      });
      fetchTasks();
    } catch (err) { alert("Failed to add task"); }
  };

  const deleteTask = async (id) => {
    if (window.confirm("Are you sure to delete this task?")) {
      try { await axios.delete(`${API_URL}${id}`); fetchTasks(); } 
      catch (err) { console.error("Failed to delete task", err); }
    }
  };

  const toggleComplete = async (task) => {
    try {
      await axios.patch(`${API_URL}${task.id}`, { is_completed: !task.is_completed });
      fetchTasks();
    } catch (err) { console.error("Failed to update task", err); }
  };

  return (
  <div style={{ 
    display: 'flex', 
    flexDirection: isMobile ? 'column' : 'row',
    height: isMobile ? 'auto' : '100vh',        
    maxWidth: '1400px', 
    margin: '0 auto', 
    padding: isMobile ? '20px' : '40px 20px', 
    gap: '30px', 
    fontFamily: 'sans-serif',
    boxSizing: 'border-box',
    backgroundColor: '#f8fafc'
  }}>
    
    <div style={{ 
      flex: isMobile ? 'none' : '0 0 350px',
      display: 'flex', 
      flexDirection: 'column', 
      gap: '20px' 
    }}>
      <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#1e293b', fontSize: '1.5rem' }}>
        <Brain color="#6366f1" size={32} /> AI Task Manager
      </h1>

      <form onSubmit={handleSubmit} style={{ 
        backgroundColor: 'white', 
        padding: '25px', 
        borderRadius: '20px', 
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
        border: '1px solid #f1f5f9',
        position: isMobile ? 'static' : 'sticky',
        top: '40px'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <h2 style={{ fontSize: '1.1rem', margin: '0' }}>Add Task</h2>
          <input 
            type="text" placeholder="Title" required
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            style={{ padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}
          />
          <textarea 
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            style={{ padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0', minHeight: '80px', resize: 'none' }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <input type="datetime-local" value={formData.due_date} onChange={(e) => setFormData({...formData, due_date: e.target.value})} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.8rem' }} />
            <input type="number" min="1" max="5" value={formData.base_priority} onChange={(e) => setFormData({...formData, base_priority: parseInt(e.target.value)})} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
          </div>
          <button type="submit" style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#6366f1', color: 'white', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
            Add to Queue
          </button>
        </div>
      </form>
    </div>

    <div style={{ 
      flex: 1,                  
      overflowY: isMobile ? 'visible' : 'auto',
      display: 'flex', 
      flexDirection: 'column', 
      gap: '15px',
      paddingBottom: '40px'
    }}>
      <div style={{ position: 'sticky', top: 0, backgroundColor: '#f8fafc', padding: '10px 0', zIndex: 10, borderBottom: '1px solid #e2e8f0' }}>
        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Smart Schedule ({tasks.length})</h2>
      </div>

      {tasks.map(task => (
        <div key={task.id} style={{ 
          padding: '20px', 
          borderRadius: '16px', 
          backgroundColor: 'white', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          borderLeft: `6px solid ${task.is_completed ? '#cbd5e1' : (task.ai_priority_score > 0.7 ? '#f43f5e' : '#6366f1')}`,
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          
          opacity: task.is_completed ? 0.6 : 1,
          filter: task.is_completed ? 'grayscale(50%)' : 'none',
          transition: 'all 0.3s ease',
          marginBottom: '12px'
        }}>
          <div style={{ flex: 1, paddingRight: '15px' }}>
            <h3 style={{ 
              margin: '0', 
              fontSize: '1.1rem', 
              textDecoration: task.is_completed ? 'line-through' : 'none',
              color: task.is_completed ? '#94a3b8' : '#1e293b' 
            }}>
              {task.title}
            </h3>
            {task.description && (
              <p style={{ 
                fontSize: '0.85rem', 
                color: task.is_completed ? '#cbd5e1' : '#64748b', 
                margin: '5px 0' 
              }}>
                {task.description}
              </p>
            )}
            
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginTop: '8px' }}>
              {/* Due Date */}
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#94a3b8', fontSize: '0.8rem' }}>
                <Calendar size={14} /> 
                {task.due_date ? new Date(task.due_date).toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' }) : 'No deadline'}
              </span>

              {/* AI Score */}
              <span style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '5px', 
                fontSize: '0.8rem', 
                fontWeight: 'bold', 
                color: task.is_completed ? '#cbd5e1' : '#6366f1' 
              }}>
                🔥 AI: {(task.ai_priority_score * 100).toFixed(0)}%
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <CheckCircle 
              color={task.is_completed ? "#10b981" : "#d1d5db"} 
              onClick={() => toggleComplete(task)} 
              style={{ cursor: 'pointer', transition: 'color 0.2s' }} 
            />
            <Trash2 
              color="#f43f5e" 
              size={20} 
              onClick={() => deleteTask(task.id)} 
              style={{ cursor: 'pointer' }} 
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);
}

export default App;