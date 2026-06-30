import React, { useState, useEffect } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  ArcElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { FileText, Percent, ShieldCheck, AlertTriangle } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function ResumeAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResumeData = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/analytics/resume');
        if (res.ok) {
          const result = await res.json();
          setData(result);
        }
      } catch (err) {
        console.error('Error fetching resume stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchResumeData();
  }, []);

  if (loading || !data) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-secondary)' }}>
        Loading resume analytics engine...
      </div>
    );
  }

  // 1. Doughnut Chart: Quality Distribution
  const qualityLabels = (data.qualityDistribution || []).map(item => item.quality_range);
  const qualityCounts = (data.qualityDistribution || []).map(item => item.count);

  const qualityData = {
    labels: qualityLabels,
    datasets: [{
      data: qualityCounts,
      backgroundColor: [
        'rgba(239, 68, 68, 0.85)', // Needs Review
        'rgba(245, 158, 11, 0.85)', // Fair
        'rgba(59, 130, 246, 0.85)', // Good
        'rgba(16, 185, 129, 0.85)'  // Excellent
      ],
      borderColor: 'rgba(17, 24, 39, 0.9)',
      borderWidth: 2
    }]
  };

  const qualityOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: { color: '#94a3b8', font: { family: 'Outfit', size: 11 } }
      }
    }
  };

  // 2. Bar Chart: ATS Score Comparison per Department
  const deptLabels = (data.departmentAts || []).map(item => item.department);
  const deptAts = (data.departmentAts || []).map(item => item.avg_ats_score);

  const atsData = {
    labels: deptLabels,
    datasets: [{
      label: 'Average ATS Score',
      data: deptAts,
      backgroundColor: 'rgba(99, 102, 241, 0.85)',
      hoverBackgroundColor: 'rgba(99, 102, 241, 1)',
      borderColor: 'var(--primary)',
      borderWidth: 1,
      borderRadius: 6
    }]
  };

  const atsOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } },
      y: { min: 0, max: 100, grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } }
    }
  };

  return (
    <div className="fade-in">
      {/* KPI Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--primary)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Resumes Uploaded</span>
            <FileText size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <div className="stat-value">{data.summary?.resumes_uploaded || 0}</div>
          <p className="stat-desc">Total resumes in database</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--success)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Avg Completion</span>
            <Percent size={20} style={{ color: 'var(--success)' }} />
          </div>
          <div className="stat-value">{data.summary?.avg_completion || 0}%</div>
          <p className="stat-desc">Overall details profile completeness</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--warning)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Average ATS Score</span>
            <ShieldCheck size={20} style={{ color: 'var(--warning)' }} />
          </div>
          <div className="stat-value">{data.summary?.avg_ats_score || 0}</div>
          <p className="stat-desc">Calculated score based on keywords</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--danger)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Resumes Pending</span>
            <AlertTriangle size={20} style={{ color: 'var(--danger)' }} />
          </div>
          <div className="stat-value">{(data.summary?.total_students || 0) - (data.summary?.resumes_uploaded || 0)}</div>
          <p className="stat-desc">Students without uploaded resumes</p>
        </div>
      </div>

      {/* Resume Charts Layout */}
      <div className="charts-grid" style={{ marginBottom: '24px' }}>
        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">Resume Quality Distribution</h3>
          </div>
          <div className="chart-container" style={{ height: '280px' }}>
            <Doughnut data={qualityData} options={qualityOptions} />
          </div>
        </div>

        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">ATS Score Comparison by Dept</h3>
          </div>
          <div className="chart-container" style={{ height: '280px' }}>
            <Bar data={atsData} options={atsOptions} />
          </div>
        </div>
      </div>

      {/* Table: Common Missing Sections */}
      <div className="glass-panel table-panel" style={{ marginBottom: '24px' }}>
        <h3 className="chart-title" style={{ marginBottom: '16px' }}>Common Missing Sections Tally</h3>
        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Resume Section</th>
                <th>Count of Missing Profiles</th>
                <th>Action Needed</th>
              </tr>
            </thead>
            <tbody>
              {(data.commonMissing || []).map((item, index) => (
                <tr key={index}>
                  <td><strong>{item.section}</strong></td>
                  <td style={{ color: 'var(--danger)' }}>{item.count} students</td>
                  <td>
                    <span className="badge badge-warning">
                      Alert student to update
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ResumeAnalytics;
