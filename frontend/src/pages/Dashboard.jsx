import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { FolderGit2, CheckCircle2, Clock } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await axios.get('/api/projects');
        setProjects(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching projects', error);
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title text-gradient">Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
            Welcome back, {user.name}! Here is your overview.
          </p>
        </div>
        <Link to="/projects" className="btn btn-primary">
          View All Projects
        </Link>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: '2rem' }}>
        <div className="card stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Total Projects</span>
            <FolderGit2 size={24} color="var(--primary-color)" />
          </div>
          <span className="stat-value">{projects.length}</span>
        </div>
        <div className="card stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Tasks Done</span>
            <CheckCircle2 size={24} color="var(--success)" />
          </div>
          <span className="stat-value">--</span>
        </div>
        <div className="card stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Pending Tasks</span>
            <Clock size={24} color="var(--warning)" />
          </div>
          <span className="stat-value">--</span>
        </div>
      </div>

      <h2 style={{ marginBottom: '1.5rem' }}>Your Projects</h2>
      <div className="grid grid-cols-3">
        {projects.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No projects found. {user.role === 'Admin' ? 'Create one!' : 'Wait to be assigned to one.'}</p>
        ) : (
          projects.map(project => (
            <Link to={`/projects/${project._id}`} key={project._id}>
              <div className="card">
                <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{project.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>
                  {project.description || 'No description provided'}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <span>Admin: {project.admin.name}</span>
                  <span>Members: {project.members.length}</span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
