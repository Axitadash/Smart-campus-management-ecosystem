import React, { useState, useEffect } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  RadialLinearScale,
  PointElement,
  LineElement,
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Bar, Radar } from 'react-chartjs-2';
import { Code, MessageSquare, Award, Brain } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function SkillAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkillData = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/analytics/skills');
        if (res.ok) {
          const result = await res.json();
          setData(result);
        }
      } catch (err) {
        console.error('Error fetching skill stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSkillData();
  }, []);

  if (loading || !data) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-secondary)' }}>
        Loading skill statistics engine...
      </div>
    );
  }

  // 1. Radar Chart: Skill Profile Overall
  const radarData = {
    labels: ['Programming', 'Communication', 'Aptitude', 'Certifications (Scaled)'],
    datasets: [{
      label: 'Campus Avg Score (out of 100)',
      data: [
        data.summary?.avg_programming || 0,
        data.summary?.avg_communication || 0,
        data.summary?.avg_aptitude || 0,
        (data.summary?.avg_certifications || 0) * 25 // Normalized from 0-4 to 0-100
      ],
      backgroundColor: 'rgba(99, 102, 241, 0.2)',
      borderColor: 'var(--primary)',
      borderWidth: 2,
      pointBackgroundColor: 'var(--primary)',
      pointBorderColor: '#fff'
    }]
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        pointLabels: { color: '#94a3b8', font: { family: 'Outfit', size: 10 } },
        ticks: { color: '#94a3b8', backdropColor: 'transparent', font: { size: 9 } },
        min: 0,
        max: 100
      }
    },
    plugins: {
      legend: { display: false }
    }
  };

  // 2. Bar Chart: Department skill comparison
  const deptLabels = (data.deptSkills || []).map(item => item.department);
  const deptProg = (data.deptSkills || []).map(item => item.avg_programming);
  const deptComm = (data.deptSkills || []).map(item => item.avg_communication);
  const deptApt = (data.deptSkills || []).map(item => item.avg_aptitude);

  const comparisonData = {
    labels: deptLabels,
    datasets: [
      {
        label: 'Programming',
        data: deptProg,
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
        borderRadius: 4
      },
      {
        label: 'Communication',
        data: deptComm,
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderRadius: 4
      },
      {
        label: 'Aptitude',
        data: deptApt,
        backgroundColor: 'rgba(245, 158, 11, 0.8)',
        borderRadius: 4
      }
    ]
  };

  const comparisonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#94a3b8', font: { family: 'Outfit', size: 10 } } }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } },
      y: { min: 0, max: 100, grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } }
    }
  };

  // 3. Horizontal Bar Chart: Top skills in demand
  const demandLabels = (data.skillsInDemand || []).map(item => item.name);
  const demandCounts = (data.skillsInDemand || []).map(item => item.count);

  const demandData = {
    labels: demandLabels,
    datasets: [{
      label: 'Recruiter Demand Score',
      data: demandCounts,
      backgroundColor: 'rgba(236, 72, 153, 0.8)',
      hoverBackgroundColor: 'rgba(236, 72, 153, 1)',
      borderRadius: 4
    }]
  };

  const demandOptions = {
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
            <span className="stat-label">Coding Skills Avg</span>
            <Code size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <div className="stat-value">{data.summary?.avg_programming || 0}%</div>
          <p className="stat-desc">Data structure & programming score</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--success)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Communication Skills Avg</span>
            <MessageSquare size={20} style={{ color: 'var(--success)' }} />
          </div>
          <div className="stat-value">{data.summary?.avg_communication || 0}%</div>
          <p className="stat-desc">Verbal & soft-skill indicator</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--warning)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Aptitude Avg</span>
            <Brain size={20} style={{ color: 'var(--warning)' }} />
          </div>
          <div className="stat-value">{data.summary?.avg_aptitude || 0}%</div>
          <p className="stat-desc">Quantitative & logical ability</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--info)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Certificates Completed</span>
            <Award size={20} style={{ color: 'var(--info)' }} />
          </div>
          <div className="stat-value">{data.summary?.total_certifications || 0}</div>
          <p className="stat-desc">Total verified external credentials</p>
        </div>
      </div>

      {/* Skills Charts Layout */}
      <div className="charts-grid" style={{ marginBottom: '24px' }}>
        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">Skills Radar Profile</h3>
          </div>
          <div className="chart-container" style={{ height: '300px' }}>
            <Radar data={radarData} options={radarOptions} />
          </div>
        </div>

        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">Top Skills in Demand</h3>
          </div>
          <div className="chart-container" style={{ height: '300px' }}>
            <Bar data={demandData} options={demandOptions} />
          </div>
        </div>
      </div>

      <div className="glass-panel chart-panel" style={{ marginBottom: '24px' }}>
        <div className="chart-header">
          <h3 className="chart-title">Department Skill Comparison</h3>
        </div>
        <div className="chart-container" style={{ height: '320px' }}>
          <Bar data={comparisonData} options={comparisonOptions} />
        </div>
      </div>
    </div>
  );
}

export default SkillAnalytics;
