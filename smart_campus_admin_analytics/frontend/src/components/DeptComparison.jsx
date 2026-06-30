import React, { useState, useEffect } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { Calendar, Briefcase, GraduationCap, Award } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function DeptComparison() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeMetric, setActiveMetric] = useState('placement'); // placement, attendance, gpa, certs

  useEffect(() => {
    const fetchComparisonData = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/analytics/dept-comparison');
        if (res.ok) {
          const result = await res.json();
          setData(result);
        }
      } catch (err) {
        console.error('Error fetching comparison stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchComparisonData();
  }, []);

  if (loading || !data) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-secondary)' }}>
        Loading department comparison dashboard...
      </div>
    );
  }

  // 1. Chart Configuration
  const departments = (data.comparison || []).map(item => item.department);
  
  let chartLabel = '';
  let chartColor = '';
  let chartValues = [];
  let yMax = 100;

  if (activeMetric === 'placement') {
    chartLabel = 'Placement Rate (%)';
    chartColor = 'rgba(99, 102, 241, 0.8)';
    chartValues = (data.comparison || []).map(item => item.placement_rate || 0);
    yMax = 100;
  } else if (activeMetric === 'attendance') {
    chartLabel = 'Attendance Rate (%)';
    chartColor = 'rgba(16, 185, 129, 0.8)';
    chartValues = (data.comparison || []).map(item => item.attendance_rate || 0);
    yMax = 100;
  } else if (activeMetric === 'gpa') {
    chartLabel = 'Average GPA';
    chartColor = 'rgba(245, 158, 11, 0.8)';
    chartValues = (data.comparison || []).map(item => item.avg_gpa || 0);
    yMax = 10.0;
  } else if (activeMetric === 'certs') {
    chartLabel = 'Average Certifications per Student';
    chartColor = 'rgba(236, 72, 153, 0.8)';
    chartValues = (data.comparison || []).map(item => item.avg_certifications || 0);
    yMax = 5;
  }

  const comparisonData = {
    labels: departments,
    datasets: [{
      label: chartLabel,
      data: chartValues,
      backgroundColor: chartColor,
      borderColor: chartColor.replace('0.8', '1'),
      borderWidth: 1,
      borderRadius: 6
    }]
  };

  const comparisonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } },
      y: { min: 0, max: yMax, grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } }
    }
  };

  return (
    <div className="fade-in">
      {/* Metric Selector Buttons */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <button 
          onClick={() => setActiveMetric('placement')}
          className={`btn ${activeMetric === 'placement' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Briefcase size={16} />
          <span>Placement Rates</span>
        </button>

        <button 
          onClick={() => setActiveMetric('attendance')}
          className={`btn ${activeMetric === 'attendance' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Calendar size={16} />
          <span>Attendance Rates</span>
        </button>

        <button 
          onClick={() => setActiveMetric('gpa')}
          className={`btn ${activeMetric === 'gpa' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <GraduationCap size={16} />
          <span>Average GPA Performance</span>
        </button>

        <button 
          onClick={() => setActiveMetric('certs')}
          className={`btn ${activeMetric === 'certs' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Award size={16} />
          <span>Certifications Spread</span>
        </button>
      </div>

      {/* Comparison Chart */}
      <div className="glass-panel chart-panel" style={{ marginBottom: '28px' }}>
        <div className="chart-header">
          <h3 className="chart-title">Department Comparison: {chartLabel}</h3>
        </div>
        <div className="chart-container" style={{ height: '320px' }}>
          <Bar data={comparisonData} options={comparisonOptions} />
        </div>
      </div>

      {/* Comparison Grid Table */}
      <div className="glass-panel table-panel">
        <h3 className="chart-title" style={{ marginBottom: '16px' }}>Comparative Performance Matrix</h3>
        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Total Students</th>
                <th>Attendance Rate</th>
                <th>Placement Rate</th>
                <th>Average GPA</th>
                <th>Certifications (Avg)</th>
              </tr>
            </thead>
            <tbody>
              {(data.comparison || []).map((dept, index) => (
                <tr key={index}>
                  <td><strong>{dept.department}</strong></td>
                  <td>{dept.total_students}</td>
                  <td style={{ color: 'var(--success)' }}>{dept.attendance_rate}%</td>
                  <td style={{ color: 'var(--primary)' }}>{dept.placement_rate}%</td>
                  <td style={{ color: 'var(--warning)' }}>{dept.avg_gpa} / 10.0</td>
                  <td style={{ color: 'var(--info)' }}>{dept.avg_certifications} certs</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DeptComparison;
