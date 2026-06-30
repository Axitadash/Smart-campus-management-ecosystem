import React, { useState, useEffect } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { CalendarCheck, AlertTriangle, CheckCircle, TrendingDown } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function AttendanceAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendanceData = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/analytics/attendance');
        if (res.ok) {
          const result = await res.json();
          setData(result);
        }
      } catch (err) {
        console.error('Error fetching attendance stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendanceData();
  }, []);

  if (loading || !data) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-secondary)' }}>
        Loading attendance statistics engine...
      </div>
    );
  }

  // 1. Line Chart Configuration: Daily Trends
  const trendLabels = data.dailyTrend.map(item => {
    // Format date string "YYYY-MM-DD" to "DD MMM"
    const date = new Date(item.date);
    return date.toLocaleDateString('en-US', { day: '2-digit', month: 'short' });
  });
  const trendRates = data.dailyTrend.map(item => item.attendance_rate);

  const lineData = {
    labels: trendLabels,
    datasets: [{
      label: 'Campus Attendance Rate (%)',
      data: trendRates,
      borderColor: 'rgba(168, 85, 247, 0.85)', // Secondary color purple
      backgroundColor: 'rgba(168, 85, 247, 0.1)',
      fill: true,
      tension: 0.3,
      pointBackgroundColor: 'var(--secondary)',
      pointBorderColor: 'rgba(17,24,39,0.9)',
      pointBorderWidth: 1.5,
      pointRadius: 3,
      pointHoverRadius: 5
    }]
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1'
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8', font: { family: 'Inter', size: 9 }, maxTicksLimit: 10 }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8', font: { family: 'Inter', size: 9 } },
        min: 50,
        max: 100
      }
    }
  };

  // 2. Bar Chart Configuration: Department Comparison
  const deptLabels = data.departmentAttendance.map(item => item.department);
  const deptRates = data.departmentAttendance.map(item => item.attendance_rate);

  const barData = {
    labels: deptLabels,
    datasets: [{
      label: 'Attendance Rate (%)',
      data: deptRates,
      backgroundColor: 'rgba(6, 182, 212, 0.85)', // info cyan
      hoverBackgroundColor: 'rgba(6, 182, 212, 1)',
      borderColor: 'var(--info)',
      borderWidth: 1,
      borderRadius: 6
    }]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1'
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } },
        min: 50,
        max: 100
      }
    }
  };

  // Calculate lowest attendance department
  let lowestDept = { department: 'N/A', rate: 100 };
  if (data.departmentAttendance.length > 0) {
    lowestDept = data.departmentAttendance.reduce((acc, current) => 
      parseFloat(current.attendance_rate) < parseFloat(acc.attendance_rate) ? current : acc
    );
  }

  return (
    <div className="fade-in">
      {/* KPI Stats cards */}
      <div className="stats-grid">
        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--primary)' }}>
          <div className="stat-header">
            <span className="stat-label">Overall Attendance</span>
            <CalendarCheck size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <div className="stat-value">{data.overallRate?.attendance_percentage || 0}%</div>
          <p className="stat-desc">Of all classes recorded</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--danger)' }}>
          <div className="stat-header">
            <span className="stat-label">Critical Alerts</span>
            <AlertTriangle size={20} style={{ color: 'var(--danger)' }} />
          </div>
          <div className="stat-value">{data.lowAttendanceRoster.length}</div>
          <p className="stat-desc">Students with attendance &lt; 75%</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--warning)' }}>
          <div className="stat-header">
            <span className="stat-label">Weakest Dept</span>
            <TrendingDown size={20} style={{ color: 'var(--warning)' }} />
          </div>
          <div className="stat-value" style={{ fontSize: '1.6rem', padding: '4px 0' }}>
            {lowestDept.department}
          </div>
          <p className="stat-desc">Attendance: {lowestDept.attendance_rate || 0}%</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">Daily Campus Attendance Trend (Last 30 School Days)</h3>
          </div>
          <div className="chart-container">
            <Line data={lineData} options={lineOptions} />
          </div>
        </div>

        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">Department-wise Attendance Comparison</h3>
          </div>
          <div className="chart-container">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Table Section: Defaulters / Warning Roster */}
      <div className="glass-panel table-panel">
        <div className="chart-header" style={{ marginBottom: '8px' }}>
          <h3 className="chart-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--danger)' }}>
            <AlertTriangle size={18} />
            <span>Low Attendance Warning Roster (&lt; 75% Compliance)</span>
          </h3>
          <span className="badge badge-danger">Actions Required</span>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          These students have crossed below the mandatory attendance requirement threshold (75%). They will be barred from examinations and placement portals if they do not reconcile records.
        </p>

        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Roll Number</th>
                <th>Name</th>
                <th>Department</th>
                <th>Attended / Conducted</th>
                <th>Compliance Status</th>
              </tr>
            </thead>
            <tbody>
              {data.lowAttendanceRoster.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '24px 0', color: 'var(--success)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <CheckCircle size={18} />
                      <span>All students are currently compliant with &gt; 75% attendance!</span>
                    </div>
                  </td>
                </tr>
              ) : (
                data.lowAttendanceRoster.map((student) => (
                  <tr key={student.id}>
                    <td>{student.roll_number}</td>
                    <td><strong>{student.name}</strong></td>
                    <td>{student.department}</td>
                    <td>{student.attended_classes} / {student.total_classes}</td>
                    <td>
                      <span className={`badge ${parseFloat(student.attendance_rate) < 70 ? 'badge-danger' : 'badge-warning'}`}>
                        {student.attendance_rate}% (Deficit)
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AttendanceAnalytics;
