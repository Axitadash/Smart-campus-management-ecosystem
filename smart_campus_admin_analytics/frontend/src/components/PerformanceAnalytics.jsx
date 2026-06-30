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
import { Bar, Scatter } from 'react-chartjs-2';
import { GraduationCap, Award, Percent, BookOpen } from 'lucide-react';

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

function PerformanceAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPerformanceData = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/analytics/performance');
        if (res.ok) {
          const result = await res.json();
          setData(result);
        }
      } catch (err) {
        console.error('Error fetching performance stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPerformanceData();
  }, []);

  if (loading || !data) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-secondary)' }}>
        Loading student performance analysis...
      </div>
    );
  }

  // Calculate stats
  const totalStudents = data.correlationData.length;
  const avgGpa = (data.correlationData.reduce((acc, c) => acc + parseFloat(c.gpa), 0) / totalStudents).toFixed(2);
  const highestGpa = Math.max(...data.correlationData.map(c => parseFloat(c.gpa))).toFixed(2);

  // 1. Bar Chart: GPA Range Distributions
  const distLabels = data.gpaDistribution.map(item => item.gpa_range);
  const distCounts = data.gpaDistribution.map(item => item.count);

  const barData = {
    labels: distLabels,
    datasets: [{
      label: 'Number of Students',
      data: distCounts,
      backgroundColor: 'rgba(168, 85, 247, 0.8)',
      borderColor: 'var(--secondary)',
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
        ticks: { color: '#94a3b8', font: { family: 'Inter', size: 9 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } }
      }
    }
  };

  // 2. Scatter Chart: GPA vs Attendance Correlation
  const scatterPoints = data.correlationData.map(student => ({
    x: parseFloat(student.attendance_rate),
    y: parseFloat(student.gpa)
  }));

  const scatterData = {
    datasets: [{
      label: 'Students (GPA vs Attendance)',
      data: scatterPoints,
      backgroundColor: 'rgba(99, 102, 241, 0.75)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      pointRadius: 6,
      pointHoverRadius: 8,
    }]
  };

  const scatterOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        callbacks: {
          label: (context) => {
            const student = data.correlationData[context.dataIndex];
            return `${student.name}: GPA ${student.gpa}, Attendance ${student.attendance_rate}%`;
          }
        }
      }
    },
    scales: {
      x: {
        title: { display: true, text: 'Attendance Rate (%)', color: '#94a3b8', font: { family: 'Outfit', size: 10 } },
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } },
        min: 50,
        max: 100
      },
      y: {
        title: { display: true, text: 'GPA Score', color: '#94a3b8', font: { family: 'Outfit', size: 10 } },
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } },
        min: 5,
        max: 10
      }
    }
  };

  return (
    <div className="fade-in">
      {/* Top statistic rows */}
      <div className="stats-grid">
        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--primary)' }}>
          <div className="stat-header">
            <span className="stat-label">Average GPA</span>
            <GraduationCap size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <div className="stat-value">{avgGpa}</div>
          <p className="stat-desc">Campus-wide cumulative average GPA</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--success)' }}>
          <div className="stat-header">
            <span className="stat-label">Highest GPA</span>
            <Award size={20} style={{ color: 'var(--success)' }} />
          </div>
          <div className="stat-value">{highestGpa}</div>
          <p className="stat-desc">Top academic tier achieved</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--info)' }}>
          <div className="stat-header">
            <span className="stat-label">Academic Departments</span>
            <BookOpen size={20} style={{ color: 'var(--info)' }} />
          </div>
          <div className="stat-value">{data.departmentGpa.length}</div>
          <p className="stat-desc">Participating faculty departments</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">GPA Distribution Profile</h3>
          </div>
          <div className="chart-container">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>

        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">Performance Correlation (GPA vs Attendance)</h3>
          </div>
          <div className="chart-container">
            <Scatter data={scatterData} options={scatterOptions} />
          </div>
        </div>
      </div>

      <div className="grid-2col" style={{ alignItems: 'start' }}>
        {/* Table: Top Performers */}
        <div className="glass-panel table-panel">
          <h3 className="chart-title" style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={18} style={{ color: 'var(--success)' }} />
            <span>Top Performing Students Cohort</span>
          </h3>
          <div className="table-wrapper">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>GPA</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.topPerformers.map((student, index) => (
                  <tr key={index}>
                    <td>{student.roll_number}</td>
                    <td><strong>{student.name}</strong></td>
                    <td>{student.department}</td>
                    <td style={{ color: 'var(--success)', fontWeight: 700 }}>{student.gpa}</td>
                    <td>
                      <span className={`badge ${
                        student.placement_status === 'Placed' ? 'badge-success' : 
                        student.placement_status === 'In-Progress' ? 'badge-warning' : 'badge-danger'
                      }`}>
                        {student.placement_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dept GPA Summary Cards */}
        <div className="glass-panel">
          <h3 className="chart-title" style={{ marginBottom: '16px' }}>Department Academic Summaries</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {data.departmentGpa.map((dept, index) => (
              <div key={index} className="roster-card">
                <div className="roster-info">
                  <span className="roster-name">{dept.department}</span>
                  <span className="roster-sub">Average Cumulative GPA</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="roster-metric" style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>
                    {dept.avg_gpa}
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    Peak GPA: {dept.max_gpa}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerformanceAnalytics;
