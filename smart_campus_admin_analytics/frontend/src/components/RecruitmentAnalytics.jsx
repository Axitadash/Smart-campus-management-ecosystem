import React, { useState, useEffect } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  PointElement,
  LineElement,
  ArcElement,
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { Users, Briefcase, Award, TrendingUp } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function RecruitmentAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecruitmentData = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/analytics/recruitment');
        if (res.ok) {
          const result = await res.json();
          setData(result);
        }
      } catch (err) {
        console.error('Error fetching recruitment stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecruitmentData();
  }, []);

  if (loading || !data) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-secondary)' }}>
        Loading recruitment analytics engine...
      </div>
    );
  }

  // 1. Line Chart: Monthly Recruiter Activity
  const months = (data.monthlyActivity || []).map(item => item.month);
  const visits = (data.monthlyActivity || []).map(item => item.visits);
  const hires = (data.monthlyActivity || []).map(item => item.hires);

  const activityData = {
    labels: months,
    datasets: [
      {
        label: 'Recruiter Visits',
        data: visits,
        borderColor: 'rgba(59, 130, 246, 1)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.3,
        pointBackgroundColor: 'rgba(59, 130, 246, 1)'
      },
      {
        label: 'Offers Issued',
        data: hires,
        borderColor: 'rgba(16, 185, 129, 1)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.3,
        pointBackgroundColor: 'rgba(16, 185, 129, 1)'
      }
    ]
  };

  const activityOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#94a3b8', font: { family: 'Outfit', size: 10 } } }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } }
    }
  };

  // 2. Horizontal Bar: Hiring Leaderboard
  const leaderLabels = (data.leaderboard || []).map(item => item.company_name);
  const leaderCounts = (data.leaderboard || []).map(item => item.hired_count);

  const leaderboardData = {
    labels: leaderLabels,
    datasets: [{
      label: 'Students Placed',
      data: leaderCounts,
      backgroundColor: 'rgba(139, 92, 246, 0.8)',
      hoverBackgroundColor: 'rgba(139, 92, 246, 1)',
      borderRadius: 4
    }]
  };

  const leaderboardOptions = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } },
      y: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } }
    }
  };

  // 3. Doughnut: Industry-wise Recruitment
  const industryLabels = (data.industryDistribution || []).map(item => item.industry);
  const industryCounts = (data.industryDistribution || []).map(item => item.count);

  const industryData = {
    labels: industryLabels,
    datasets: [{
      data: industryCounts,
      backgroundColor: [
        'rgba(99, 102, 241, 0.85)',
        'rgba(236, 72, 153, 0.85)',
        'rgba(16, 185, 129, 0.85)',
        'rgba(245, 158, 11, 0.85)'
      ],
      borderColor: 'rgba(17, 24, 39, 0.9)',
      borderWidth: 2
    }]
  };

  const industryOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#94a3b8', font: { family: 'Outfit', size: 10 } }
      }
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
            <span className="stat-label">Active Recruiters</span>
            <Users size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <div className="stat-value">{data.summary?.activeRecruiters || 0}</div>
          <p className="stat-desc">Companies actively hiring</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--success)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Job Openings</span>
            <Briefcase size={20} style={{ color: 'var(--success)' }} />
          </div>
          <div className="stat-value">{data.summary?.jobOpenings || 0}</div>
          <p className="stat-desc">Total job roles listed</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--warning)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Hiring Count</span>
            <Award size={20} style={{ color: 'var(--warning)' }} />
          </div>
          <div className="stat-value">{data.summary?.placedCount || 0}</div>
          <p className="stat-desc">Candidates placed in current drive</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--info)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Recruitment Success Rate</span>
            <TrendingUp size={20} style={{ color: 'var(--info)' }} />
          </div>
          <div className="stat-value">{data.summary?.recruitmentSuccessRate || 0}%</div>
          <p className="stat-desc">Overall placement campaign success</p>
        </div>
      </div>

      {/* Recruitment activity trend line chart */}
      <div className="glass-panel chart-panel" style={{ marginBottom: '24px' }}>
        <div className="chart-header">
          <h3 className="chart-title">Monthly Recruiter Activity & Offers</h3>
        </div>
        <div className="chart-container" style={{ height: '300px' }}>
          <Line data={activityData} options={activityOptions} />
        </div>
      </div>

      {/* Comparisons Row */}
      <div className="charts-grid" style={{ marginBottom: '20px' }}>
        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">Hiring Leaderboard</h3>
          </div>
          <div className="chart-container" style={{ height: '280px' }}>
            <Bar data={leaderboardData} options={leaderboardOptions} />
          </div>
        </div>

        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">Industry-wise Recruitment</h3>
          </div>
          <div className="chart-container" style={{ height: '280px' }}>
            <Doughnut data={industryData} options={industryOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecruitmentAnalytics;
