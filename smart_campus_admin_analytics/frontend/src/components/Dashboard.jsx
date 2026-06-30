import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Percent, 
  DollarSign, 
  TrendingUp, 
  Bell, 
  ArrowRight,
  ShieldCheck,
  Download
} from 'lucide-react';

function Dashboard({ user, notifications, setActiveTab }) {
  const [summaryStats, setSummaryStats] = useState({
    totalStudents: 40,
    placementRate: '52.50%',
    avgPackage: '11.45 LPA',
    attendanceRate: '82.35%'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setLoading(true);
        // Load placement analytics
        const placementRes = await fetch('/api/analytics/placement');
        const attendanceRes = await fetch('/api/analytics/attendance');
        
        if (placementRes.ok && attendanceRes.ok) {
          const placementData = await placementRes.json();
          const attendanceData = await attendanceRes.json();
          
          const total = placementData.summary.total_students || 0;
          const placed = placementData.summary.total_placed || 0;
          const rate = total > 0 ? ((placed / total) * 100).toFixed(1) : 0;
          
          setSummaryStats({
            totalStudents: total,
            placementRate: `${rate}%`,
            avgPackage: `${placementData.summary.overall_avg_package || 0} LPA`,
            attendanceRate: `${attendanceData.overallRate?.attendance_percentage || 0}%`
          });
        }
      } catch (err) {
        console.error('Error fetching dashboard summary statistics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  return (
    <div className="fade-in">
      {/* Welcome Banner */}
      <div className="glass-panel" style={{
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.1) 100%)',
        marginBottom: '32px',
        padding: '30px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '6px' }}>
              Welcome back, <span className="gradient-text">{user.username}</span>!
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', maxWidth: '600px' }}>
              You are signed in as an <strong style={{ color: 'var(--primary)' }}>{user.role}</strong>. 
              Review placement statistics, track campus-wide attendance compliance, broadcast system notifications, and compile PDF reports.
            </p>
          </div>
          <div className="user-avatar" style={{ width: '60px', height: '60px', fontSize: '1.5rem' }}>
            {user.username[0].toUpperCase()}
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="stats-grid">
        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--primary)' }}>
          <div className="stat-header">
            <span className="stat-label">Total Student Cohort</span>
            <Users size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <div className="stat-value">{loading ? '...' : summaryStats.totalStudents}</div>
          <p className="stat-desc">Enrolled in current academic year</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--success)' }}>
          <div className="stat-header">
            <span className="stat-label">Placement Rate</span>
            <Percent size={20} style={{ color: 'var(--success)' }} />
          </div>
          <div className="stat-value">{loading ? '...' : summaryStats.placementRate}</div>
          <p className="stat-desc">Ratio of students recruited</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--info)' }}>
          <div className="stat-header">
            <span className="stat-label">Average Package</span>
            <DollarSign size={20} style={{ color: 'var(--info)' }} />
          </div>
          <div className="stat-value">{loading ? '...' : summaryStats.avgPackage}</div>
          <p className="stat-desc">Of placed students (in LPA)</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--warning)' }}>
          <div className="stat-header">
            <span className="stat-label">Campus Attendance</span>
            <TrendingUp size={20} style={{ color: 'var(--warning)' }} />
          </div>
          <div className="stat-value">{loading ? '...' : summaryStats.attendanceRate}</div>
          <p className="stat-desc">Average daily attendance rate</p>
        </div>
      </div>

      {/* Split dashboard section */}
      <div className="grid-2col" style={{ alignItems: 'start' }}>
        {/* Left: Quick Actions / Guidelines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-panel">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={18} style={{ color: 'var(--primary)' }} />
              <span>Available Operations</span>
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button 
                onClick={() => setActiveTab('placement')} 
                className="btn btn-secondary" 
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span>View Placement Statistics</span>
                <ArrowRight size={16} />
              </button>
              
              <button 
                onClick={() => setActiveTab('attendance')} 
                className="btn btn-secondary" 
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span>Check Attendance Compliance</span>
                <ArrowRight size={16} />
              </button>

              <button 
                onClick={() => setActiveTab('performance')} 
                className="btn btn-secondary" 
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span>Analyze Student Performance</span>
                <ArrowRight size={16} />
              </button>

              <button 
                onClick={() => setActiveTab('reports')} 
                className="btn btn-primary" 
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span>Generate PDF Reports</span>
                <Download size={16} />
              </button>
            </div>
          </div>

          <div className="glass-panel" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Role Permissions Notice</h4>
            <p>
              Permissions are configured granularly. Admins can update roles, modify checklist permissions, and broadcast global system notifications. Teachers can broadcast alerts to students. Recruiters and students have read-only dash views.
            </p>
          </div>
        </div>

        {/* Right: Broadcast Notices */}
        <div className="glass-panel">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bell size={18} style={{ color: 'var(--secondary)' }} />
            <span>Campus Notification Broadcasts</span>
          </h3>

          <div className="notification-feed">
            {notifications.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '24px 0' }}>
                No active notifications found.
              </p>
            ) : (
              notifications.map((noti) => (
                <div key={noti.id} className={`notification-item target-${noti.target_role}`}>
                  <div className="noti-content">
                    <div className="noti-header">
                      <span className="noti-title">{noti.title}</span>
                      <span className="noti-time">{new Date(noti.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="noti-msg">{noti.message}</p>
                    <span 
                      className={`badge ${
                        noti.target_role === 'All' ? 'badge-info' : 
                        noti.target_role === 'Admin' ? 'badge-danger' : 
                        noti.target_role === 'Teacher' ? 'badge-warning' : 'badge-success'
                      }`}
                      style={{ marginTop: '8px', fontSize: '0.68rem', padding: '2px 8px' }}
                    >
                      Target: {noti.target_role}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
