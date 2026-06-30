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
import { DollarSign, TrendingUp, TrendingDown, Percent } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function PlacementAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlacementData = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/analytics/placement');
        if (res.ok) {
          const result = await res.json();
          setData(result);
        }
      } catch (err) {
        console.error('Error fetching placement stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlacementData();
  }, []);

  if (loading || !data) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-secondary)' }}>
        Loading placement statistics engine...
      </div>
    );
  }

  // 1. Chart: Package Range Distribution
  const rangeLabels = (data.salaryDistribution || []).map(item => item.salary_range);
  const rangeCounts = (data.salaryDistribution || []).map(item => item.count);

  const rangeData = {
    labels: rangeLabels,
    datasets: [{
      label: 'Number of Students',
      data: rangeCounts,
      backgroundColor: 'rgba(99, 102, 241, 0.85)',
      hoverBackgroundColor: 'rgba(99, 102, 241, 1)',
      borderColor: 'var(--primary)',
      borderWidth: 1,
      borderRadius: 6
    }]
  };

  const rangeOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#1e293b', titleColor: '#f8fafc', bodyColor: '#cbd5e1' }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 }, stepSize: 1 } }
    }
  };

  // 2. Chart: Company-wise Package Comparison
  const companyLabels = (data.companyPkgComparison || []).map(item => item.company_name);
  const companyAvg = (data.companyPkgComparison || []).map(item => item.avg_package || 0);
  const companyMax = (data.companyPkgComparison || []).map(item => item.max_package || 0);

  const companyData = {
    labels: companyLabels,
    datasets: [
      {
        label: 'Average Package (LPA)',
        data: companyAvg,
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderRadius: 4
      },
      {
        label: 'Highest Package (LPA)',
        data: companyMax,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 4
      }
    ]
  };

  const companyOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#94a3b8', font: { family: 'Outfit', size: 10 } } },
      tooltip: { backgroundColor: '#1e293b', titleColor: '#f8fafc', bodyColor: '#cbd5e1' }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } }
    }
  };

  // 3. Chart: Department-wise Package Comparison
  const deptLabels = (data.deptPkgComparison || []).map(item => item.department);
  const deptAvg = (data.deptPkgComparison || []).map(item => item.avg_package || 0);
  const deptMax = (data.deptPkgComparison || []).map(item => item.max_package || 0);

  const deptData = {
    labels: deptLabels,
    datasets: [
      {
        label: 'Average Package (LPA)',
        data: deptAvg,
        backgroundColor: 'rgba(139, 92, 246, 0.8)',
        borderRadius: 4
      },
      {
        label: 'Highest Package (LPA)',
        data: deptMax,
        backgroundColor: 'rgba(236, 72, 153, 0.8)',
        borderRadius: 4
      }
    ]
  };

  const deptOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#94a3b8', font: { family: 'Outfit', size: 10 } } },
      tooltip: { backgroundColor: '#1e293b', titleColor: '#f8fafc', bodyColor: '#cbd5e1' }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } }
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
            <span className="stat-label">Average Package</span>
            <DollarSign size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <div className="stat-value">{data.summary?.overall_avg_package || 0} <span style={{ fontSize: '1rem' }}>LPA</span></div>
          <p className="stat-desc">Overall average salary offer</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--warning)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Median Package</span>
            <Percent size={20} style={{ color: 'var(--warning)' }} />
          </div>
          <div className="stat-value">{data.summary?.median_package || 0} <span style={{ fontSize: '1rem' }}>LPA</span></div>
          <p className="stat-desc">Middle point salary offer</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--success)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Highest Package</span>
            <TrendingUp size={20} style={{ color: 'var(--success)' }} />
          </div>
          <div className="stat-value">{data.summary?.highest_package || 0} <span style={{ fontSize: '1rem' }}>LPA</span></div>
          <p className="stat-desc">Maximum salary offer package</p>
        </div>

        <div className="glass-panel stat-card" style={{ '--card-accent': 'var(--danger)', padding: '16px' }}>
          <div className="stat-header" style={{ marginBottom: '8px' }}>
            <span className="stat-label">Lowest Package</span>
            <TrendingDown size={20} style={{ color: 'var(--danger)' }} />
          </div>
          <div className="stat-value">{data.summary?.lowest_package || 0} <span style={{ fontSize: '1rem' }}>LPA</span></div>
          <p className="stat-desc">Minimum salary offer package</p>
        </div>
      </div>

      {/* Package Range Distribution Chart */}
      <div className="glass-panel chart-panel" style={{ marginBottom: '24px' }}>
        <div className="chart-header">
          <h3 className="chart-title">Package Range Distribution</h3>
        </div>
        <div className="chart-container" style={{ height: '300px' }}>
          <Bar data={rangeData} options={rangeOptions} />
        </div>
      </div>

      {/* Comparisons Row */}
      <div className="charts-grid" style={{ marginBottom: '20px' }}>
        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">Company-wise Package Comparison</h3>
          </div>
          <div className="chart-container" style={{ height: '280px' }}>
            <Bar data={companyData} options={companyOptions} />
          </div>
        </div>

        <div className="glass-panel chart-panel">
          <div className="chart-header">
            <h3 className="chart-title">Department-wise Package Comparison</h3>
          </div>
          <div className="chart-container" style={{ height: '280px' }}>
            <Bar data={deptData} options={deptOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlacementAnalytics;
