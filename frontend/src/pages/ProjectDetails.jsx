import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Users } from 'lucide-react';

const ProjectDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  
  // Task form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  
  // Member form state
  const [selectedUser, setSelectedUser] = useState('');

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get(`/api/tasks/${id}`);
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks', error);
    }
  };

  const fetchUsers = async () => {
    if (user.role === 'Admin') {
      try {
        const { data } = await axios.get('/api/users');
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users', error);
      }
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, [id]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/tasks', { title, description, projectId: id, assignedTo });
      setIsTaskModalOpen(false);
      setTitle('');
      setDescription('');
      setAssignedTo('');
      fetchTasks();
    } catch (error) {
      console.error('Error creating task', error);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/projects/${id}/members`, { userId: selectedUser });
      setIsMemberModalOpen(false);
      alert('Member added successfully!');
    } catch (error) {
      console.error('Error adding member', error);
    }
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      await axios.put(`/api/tasks/${taskId}/status`, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error('Error updating task status', error);
      alert('You are not authorized to update this task.');
    }
  };

  const renderTaskColumn = (status) => {
    const columnTasks = tasks.filter(task => task.status === status);
    
    return (
      <div className="board-column">
        <div className="column-title">
          {status} 
          <span style={{ fontSize: '0.8rem', background: 'var(--bg-color)', padding: '2px 8px', borderRadius: '12px' }}>
            {columnTasks.length}
          </span>
        </div>
        
        {columnTasks.map(task => (
          <div key={task._id} className="task-card animate-fade-in">
            <h4 className="task-title">{task.title}</h4>
            {task.description && (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                {task.description}
              </p>
            )}
            
            <select 
              value={task.status}
              onChange={(e) => updateTaskStatus(task._id, e.target.value)}
              style={{ width: '100%', padding: '4px', marginTop: '8px', background: 'var(--surface-color)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }}
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
            
            <div className="task-meta">
              <span>{task.assignedTo ? task.assignedTo.name : 'Unassigned'}</span>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title text-gradient">Task Board</h1>
        
        {user.role === 'Admin' && (
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-secondary" onClick={() => setIsMemberModalOpen(true)}>
              <Users size={18} /> Add Member
            </button>
            <button className="btn btn-primary" onClick={() => setIsTaskModalOpen(true)}>
              <Plus size={18} /> New Task
            </button>
          </div>
        )}
      </div>

      <div className="board-container">
        {renderTaskColumn('To Do')}
        {renderTaskColumn('In Progress')}
        {renderTaskColumn('Done')}
      </div>

      {/* Task Modal */}
      {isTaskModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <h2 style={{ marginBottom: '1.5rem' }}>Create New Task</h2>
            <form onSubmit={handleCreateTask}>
              <input
                type="text"
                className="input-field"
                placeholder="Task Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <textarea
                className="input-field"
                placeholder="Description"
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <select 
                className="input-field"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
              >
                <option value="">Unassigned</option>
                {users.map(u => (
                  <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
                ))}
              </select>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsTaskModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Member Modal */}
      {isMemberModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <h2 style={{ marginBottom: '1.5rem' }}>Add Member to Project</h2>
            <form onSubmit={handleAddMember}>
              <select 
                className="input-field"
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                required
              >
                <option value="">Select User</option>
                {users.map(u => (
                  <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
                ))}
              </select>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsMemberModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;
