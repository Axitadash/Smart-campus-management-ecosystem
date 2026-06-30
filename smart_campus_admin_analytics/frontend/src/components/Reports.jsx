import React, { useState } from 'react';
import { 
  FileDown, 
  FileSpreadsheet, 
  FileText, 
  Files,
  BookOpen,
  Info,
  Terminal,
  Server
} from 'lucide-react';

function Reports() {
  const [reportType, setReportType] = useState('comprehensive');
  const [downloading, setDownloading] = useState(false);

  const handleDownloadReport = () => {
    setDownloading(true);
    // Directly trigger file download by navigating to the API endpoint
    window.location.href = `/api/reports/generate?type=${reportType}`;
    
    // Reset state after a short delay
    setTimeout(() => {
      setDownloading(false);
    }, 2000);
  };

  return (
    <div className="fade-in">
      <div className="grid-2col" style={{ alignItems: 'start', marginBottom: '32px' }}>
        
        {/* PDF Reports Compiler Panel */}
        <div className="glass-panel">
          <h3 className="chart-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <FileDown size={18} style={{ color: 'var(--primary)' }} />
            <span>Generate Official PDF Documents</span>
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Select a template segment to generate a professionally structured PDF report containing campus-wide statistics.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '28px' }}>
            <div 
              className={`report-type-card ${reportType === 'comprehensive' ? 'active' : ''}`}
              onClick={() => setReportType('comprehensive')}
            >
              <div className="report-card-icon"><Files size={22} /></div>
              <span className="report-card-title">Comprehensive Report</span>
              <p className="report-card-desc">Placement, Attendance, and Performance aggregated</p>
            </div>

            <div 
              className={`report-type-card ${reportType === 'placement' ? 'active' : ''}`}
              onClick={() => setReportType('placement')}
            >
              <div className="report-card-icon"><FileSpreadsheet size={22} /></div>
              <span className="report-card-title">Placement Statistics</span>
              <p className="report-card-desc">Salary package statistics, recruiters list, placement rates</p>
            </div>

            <div 
              className={`report-type-card ${reportType === 'attendance' ? 'active' : ''}`}
              onClick={() => setReportType('attendance')}
            >
              <div className="report-card-icon"><FileText size={22} /></div>
              <span className="report-card-title">Attendance Compliance</span>
              <p className="report-card-desc">Monthly compliance trends and low-attendance alerts roster</p>
            </div>

            <div 
              className={`report-type-card ${reportType === 'performance' ? 'active' : ''}`}
              onClick={() => setReportType('performance')}
            >
              <div className="report-card-icon"><FileText size={22} /></div>
              <span className="report-card-title">Performance Analysis</span>
              <p className="report-card-desc">GPA spread profiles and academic performers listing</p>
            </div>
          </div>

          <div 
            className="glass-panel" 
            style={{ 
              background: 'rgba(255, 255, 255, 0.015)', 
              marginBottom: '24px', 
              fontSize: '0.8rem', 
              display: 'flex', 
              gap: '12px', 
              alignItems: 'center' 
            }}
          >
            <Info size={28} style={{ color: 'var(--info)', flexShrink: 0 }} />
            <p style={{ color: 'var(--text-secondary)' }}>
              PDF reports are compiled on the server side using the <strong>PDFKit</strong> engine. All layouts dynamically fetch real-time student datasets, format layout grids, and calculate summary values automatically.
            </p>
          </div>

          <button 
            onClick={handleDownloadReport} 
            className="btn btn-primary" 
            style={{ width: '100%', justifyContent: 'center', height: '48px', fontSize: '0.95rem' }}
            disabled={downloading}
          >
            <FileDown size={18} />
            <span>{downloading ? 'Compiling PDF...' : 'Download Report File'}</span>
          </button>
        </div>

        {/* System Documentation (Intern 5 Requirement) */}
        <div className="glass-panel" style={{ display: 'flex', flexTheme: 'column', flexDirection: 'column', gap: '20px' }}>
          <h3 className="chart-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={18} style={{ color: 'var(--secondary)' }} />
            <span>System Architecture & Docs</span>
          </h3>

          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Server size={14} style={{ color: 'var(--primary)' }} />
              <span>Express Backend API Routes</span>
            </h4>
            <div style={{ background: 'rgba(0, 0, 0, 0.2)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--panel-border)', display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'monospace', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
              <div><span style={{ color: '#a855f7' }}>GET</span> /api/analytics/placement - Placement metrics</div>
              <div><span style={{ color: '#a855f7' }}>GET</span> /api/analytics/attendance - Attendance metrics</div>
              <div><span style={{ color: '#a855f7' }}>GET</span> /api/analytics/performance - GPA metrics</div>
              <div><span style={{ color: '#10b981' }}>POST</span> /api/admin/notifications - Broadcast a notice</div>
              <div><span style={{ color: '#3b82f6' }}>PUT</span> /api/admin/users/:id/role - Update user security role</div>
              <div><span style={{ color: '#a855f7' }}>GET</span> /api/reports/generate - Server-side PDF generation</div>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Terminal size={14} style={{ color: 'var(--primary)' }} />
              <span>Database Seed Specifications</span>
            </h4>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              The schema utilizes 5 primary tables: <strong>roles</strong>, <strong>users</strong>, <strong>students</strong>, <strong>attendance</strong>, and <strong>notifications</strong>. The default seeding script populates 40 students with simulated GPAs, recruitment offers (Google, Microsoft, Wipro), and programmatically generates <strong>1,200 attendance records</strong> spanning 30 school days.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '4px' }}>Setup Instructions</h4>
            <ol style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', paddingLeft: '16px', lineHeight: 1.6 }}>
              <li>Configure MySQL root password inside <code style={{ color: 'var(--primary)' }}>backend/.env</code>.</li>
              <li>Execute <code style={{ color: 'var(--primary)' }}>npm run seed</code> inside backend folder to reset database.</li>
              <li>Start Express backend with <code style={{ color: 'var(--primary)' }}>npm run dev</code> (port 5000).</li>
              <li>Start Vite React app with <code style={{ color: 'var(--primary)' }}>npm run dev</code> (port 3000).</li>
            </ol>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Reports;
