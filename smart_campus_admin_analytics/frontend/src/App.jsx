import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  CalendarCheck, 
  GraduationCap, 
  ShieldAlert, 
  FileDown, 
  LogOut, 
  UserCheck, 
  BellRing
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import PlacementAnalytics from './components/PlacementAnalytics';
import AttendanceAnalytics from './components/AttendanceAnalytics';
import PerformanceAnalytics from './components/PerformanceAnalytics';
import AdminPanel from './components/AdminPanel';
import Reports from './components/Reports';
import SkillAnalytics from './components/SkillAnalytics';
import ResumeAnalytics from './components/ResumeAnalytics';
import RecruitmentAnalytics from './components/RecruitmentAnalytics';
import DeptComparison from './components/DeptComparison';

function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loginCreds, setLoginCreds] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [notifications, setNotifications] = useState([]);

  // Fetch notifications globally for badge alerts
  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/admin/notifications');
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
      }
    } catch (err) {
      console.error('Error fetching notifications:', err);
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
    }

    // Sync theme on initial render
    const theme = localStorage.getItem('theme');
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }

    // Listen to live theme updates from local storage (synced across frames)
    const handleStorageChange = (e) => {
      if (e.key === 'theme') {
        if (e.newValue === 'light') {
          document.body.classList.add('light-mode');
        } else {
          document.body.classList.remove('light-mode');
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    if (user) {
      fetchNotifications();
      // Poll notifications every 30 seconds
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginCreds)
      });
      const data = await response.json();
      if (!response.ok) {
        setLoginError(data.error || 'Login failed. Please verify credentials.');
      } else {
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        setActiveTab('dashboard');
      }
    } catch (err) {
      console.error(err);
      setLoginError('Could not connect to authentication server.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setLoginCreds({ username: '', password: '' });
    setActiveTab('dashboard');
  };

  const triggerDemoLogin = async (username, password) => {
    setLoginError('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      if (response.ok) {
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        setActiveTab('dashboard');
      } else {
        setLoginError(data.error || 'Demo login failed.');
      }
    } catch (err) {
      setLoginError('Could not connect to server.');
    }
  };

  // Helper check for role permission access
  const hasAccess = (permissionName) => {
    if (!user) return false;
    if (user.role === 'Admin') return true;
    const perms = user.permissions || {};
    return perms[permissionName] && perms[permissionName].length > 0;
  };

  if (!user) {
    return (
      <div className="login-overlay">
        <div className="glass-panel login-card fade-in">
          <div className="login-logo">🎓</div>
          <h1 className="login-title gradient-text">Smart Campus Portal</h1>
          <p className="login-subtitle">Admin & Analytics System</p>
          
          {loginError && <div className="login-error">{loginError}</div>}
          
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label">Username</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter username"
                value={loginCreds.username}
                onChange={(e) => setLoginCreds({ ...loginCreds, username: e.target.value })}
                required
              />
            </div>
            
            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="Enter password"
                value={loginCreds.password}
                onChange={(e) => setLoginCreds({ ...loginCreds, password: e.target.value })}
                required
              />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>
              Authenticate
            </button>
          </form>

          <div className="demo-logins-bar">
            <p className="demo-title">Quick Demo Sign-ins</p>
            <div className="demo-buttons">
              <button onClick={() => triggerDemoLogin('admin', 'admin123')} className="demo-btn">
                Admin
              </button>
              <button onClick={() => triggerDemoLogin('teacher', 'teacher123')} className="demo-btn">
                Teacher (Staff)
              </button>
              <button onClick={() => triggerDemoLogin('recruiter', 'recruiter123')} className="demo-btn">
                Recruiter
              </button>
              <button onClick={() => triggerDemoLogin('student', 'student123')} className="demo-btn">
                Student
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} notifications={notifications} setActiveTab={setActiveTab} />;
      case 'placement':
        return <PlacementAnalytics />;
      case 'skills':
        return <SkillAnalytics />;
      case 'resume':
        return <ResumeAnalytics />;
      case 'recruitment':
        return <RecruitmentAnalytics />;
      case 'comparison':
        return <DeptComparison />;
      case 'attendance':
        return <AttendanceAnalytics />;
      case 'performance':
        return <PerformanceAnalytics />;
      case 'admin':
        return <AdminPanel user={user} onNotificationAdded={fetchNotifications} />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard user={user} notifications={notifications} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Layout */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span style={{ fontSize: '1.5rem' }}>🎓</span>
          <span>Smart Campus</span>
        </div>

        <nav className="nav-links">
          <div 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </div>

          {hasAccess('dashboard') && (
            <>
              <div 
                className={`nav-item ${activeTab === 'placement' ? 'active' : ''}`}
                onClick={() => setActiveTab('placement')}
              >
                <Briefcase size={18} />
                <span>Placement Stats</span>
              </div>

              <div 
                className={`nav-item ${activeTab === 'attendance' ? 'active' : ''}`}
                onClick={() => setActiveTab('attendance')}
              >
                <CalendarCheck size={18} />
                <span>Attendance Charts</span>
              </div>

              <div 
                className={`nav-item ${activeTab === 'performance' ? 'active' : ''}`}
                onClick={() => setActiveTab('performance')}
              >
                <GraduationCap size={18} />
                <span>Performance Analysis</span>
              </div>
            </>
          )}

          {hasAccess('reports') && (
            <div 
              className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`}
              onClick={() => setActiveTab('reports')}
            >
              <FileDown size={18} />
              <span>Report Engine</span>
            </div>
          )}

          {hasAccess('users') && (
            <div 
              className={`nav-item ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => setActiveTab('admin')}
            >
              <ShieldAlert size={18} />
              <span>Admin Console</span>
            </div>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile-badge">
            <div className="user-avatar">
              {user.username[0].toUpperCase()}
            </div>
            <div className="user-info">
              <span className="user-name">{user.username}</span>
              <span className="user-role">{user.role || 'User'}</span>
            </div>
          </div>

          <button onClick={handleLogout} className="btn btn-secondary btn-icon" style={{ justifyContent: 'center', width: '100%', gap: '10px' }}>
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Panel Area */}
      <main className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }} className="fade-in">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Dashboard
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>
              Smart Campus Management System & System Aggregations
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setActiveTab('dashboard')}>
              <BellRing size={20} style={{ color: 'var(--text-secondary)' }} />
              {notifications.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: 'var(--danger)',
                  color: 'white',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifycontent: 'center',
                  justifyContent: 'center'
                }}>
                  {notifications.length}
                </span>
              )}
            </div>
          </div>
        </header>
        
        {/* Active Tab rendering */}
        <div className="fade-in">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
