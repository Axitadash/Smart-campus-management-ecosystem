import express from 'express';
import PDFDocument from 'pdfkit';
import pool from '../db.js';

const router = express.Router();

// Helper to draw a formatted table in pdfkit
function drawTable(doc, startX, startY, headers, rows, columnWidths) {
  let currentY = startY;
  const rowHeight = 22;
  const padding = 6;

  // Draw Header Row
  doc.fillColor('#3a3f58'); // slate primary
  doc.rect(startX, currentY, columnWidths.reduce((a, b) => a + b, 0), rowHeight).fill();
  
  doc.fillColor('#ffffff');
  doc.font('Helvetica-Bold').fontSize(8.5);
  
  let currentX = startX;
  headers.forEach((header, index) => {
    doc.text(header, currentX + padding, currentY + padding, {
      width: columnWidths[index] - (padding * 2),
      align: 'left'
    });
    currentX += columnWidths[index];
  });

  currentY += rowHeight;

  // Draw Data Rows
  doc.font('Helvetica').fontSize(8.5);
  rows.forEach((row, rowIndex) => {
    // Alternating background colors
    if (rowIndex % 2 === 1) {
      doc.fillColor('#f5f6fa');
      doc.rect(startX, currentY, columnWidths.reduce((a, b) => a + b, 0), rowHeight).fill();
    }
    
    doc.fillColor('#2d3436');
    currentX = startX;
    row.forEach((cell, cellIndex) => {
      doc.text(String(cell !== null && cell !== undefined ? cell : '-'), currentX + padding, currentY + padding, {
        width: columnWidths[cellIndex] - (padding * 2),
        align: 'left'
      });
      currentX += columnWidths[cellIndex];
    });

    // Draw bottom border for the row
    doc.strokeColor('#e2e8f0').lineWidth(0.5);
    doc.moveTo(startX, currentY + rowHeight).lineTo(startX + columnWidths.reduce((a, b) => a + b, 0), currentY + rowHeight).stroke();

    currentY += rowHeight;

    // Page break handling
    if (currentY > 700) {
      doc.addPage();
      currentY = 50; // Reset Y position for new page
    }
  });

  return currentY;
}

// Helper to draw the header band on each page
function drawHeaderFooter(doc, title) {
  // Title Header
  doc.fillColor('#1e2229');
  doc.rect(0, 0, doc.page.width, 60).fill();
  
  doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(14);
  doc.text('SMART CAMPUS MANAGEMENT ECOSYSTEM', 30, 16);
  
  doc.fillColor('#a4b0be').font('Helvetica').fontSize(10);
  doc.text(title.toUpperCase(), 30, 36);

  doc.fillColor('#747d8c').fontSize(8);
  doc.text(`Generated on: ${new Date().toLocaleString()}`, doc.page.width - 230, 26, { align: 'right', width: 200 });

  // Draw footer text
  doc.strokeColor('#e2e8f0').lineWidth(1);
  doc.moveTo(30, doc.page.height - 40).lineTo(doc.page.width - 30, doc.page.height - 40).stroke();
  
  doc.fillColor('#747d8c').font('Helvetica').fontSize(8);
  doc.text('Page Content © Smart Campus Admin & Reports Module', 30, doc.page.height - 32);
  doc.text('Confidential - Internal Use Only', doc.page.width - 230, doc.page.height - 32, { align: 'right', width: 200 });
}

// Generate PDF Report
router.get('/generate', async (req, res) => {
  const { type = 'comprehensive' } = req.query;

  try {
    const doc = new PDFDocument({ margin: 30, size: 'A4' });

    // Set headers to trigger file download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=SmartCampus_Report_${type}_${Date.now()}.pdf`);

    doc.pipe(res);

    // Cover Page
    drawHeaderFooter(doc, `${type} reports and statistics`);

    let y = 100;
    doc.fillColor('#1e2229').font('Helvetica-Bold').fontSize(22);
    doc.text('SMART CAMPUS ANALYTICS REPORT', 30, y);
    
    y += 30;
    doc.font('Helvetica-Bold').fontSize(12).fillColor('#6c5ce7');
    doc.text(`Report Focus: ${type.toUpperCase()}`, 30, y);
    
    y += 20;
    doc.strokeColor('#6c5ce7').lineWidth(2);
    doc.moveTo(30, y).lineTo(300, y).stroke();
    
    y += 25;
    doc.fillColor('#2d3436').font('Helvetica').fontSize(10);
    doc.text('This document contains official statistical data regarding placements, academic performance, and student attendance metrics. This report is generated dynamically from live data repositories.', 30, y, { width: 500 });

    y += 50;

    // Function to include placement data
    const includePlacementSection = async () => {
      const [summary] = await pool.query(`
        SELECT COUNT(*) as total, 
               SUM(CASE WHEN placement_status = 'Placed' THEN 1 ELSE 0 END) as placed,
               ROUND(AVG(CASE WHEN placement_status = 'Placed' THEN salary_package ELSE NULL END), 2) as avg_pkg,
               MAX(salary_package) as max_pkg
        FROM students
      `);

      const [deptStats] = await pool.query(`
        SELECT department, COUNT(*) as total,
               SUM(CASE WHEN placement_status = 'Placed' THEN 1 ELSE 0 END) as placed,
               ROUND((SUM(CASE WHEN placement_status = 'Placed' THEN 1 ELSE 0 END)*100.0)/COUNT(*), 1) as rate,
               ROUND(AVG(CASE WHEN placement_status = 'Placed' THEN salary_package ELSE NULL END), 1) as avg_pkg
        FROM students GROUP BY department
      `);

      doc.fillColor('#3a3f58').font('Helvetica-Bold').fontSize(13);
      doc.text('1. PLACEMENT METRICS & STATISTICS', 30, y);
      y += 18;

      // Summary details
      doc.font('Helvetica').fontSize(9.5).fillColor('#2d3436');
      doc.text(`Total Student Cohort: ${summary[0].total}`, 40, y);
      doc.text(`Total Placed Students: ${summary[0].placed} (Placement Rate: ${((summary[0].placed/summary[0].total)*100).toFixed(1)}%)`, 40, y + 15);
      doc.text(`Average Salary Package: ${summary[0].avg_pkg || 0} LPA`, 300, y);
      doc.text(`Highest Salary Package: ${summary[0].max_pkg || 0} LPA`, 300, y + 15);
      y += 40;

      // Draw Department table
      doc.font('Helvetica-Bold').fontSize(10).fillColor('#3a3f58');
      doc.text('Department-wise Placement Performance:', 30, y);
      y += 15;

      const headers = ['Department', 'Enrollment', 'Placed', 'Placement Rate', 'Avg Package (LPA)'];
      const rows = deptStats.map(d => [d.department, d.total, d.placed, `${d.rate}%`, `${d.avg_pkg || '-'} LPA`]);
      y = drawTable(doc, 30, y, headers, rows, [140, 90, 80, 100, 110]);
      y += 30;
    };

    // Function to include attendance data
    const includeAttendanceSection = async () => {
      const [overall] = await pool.query(`
        SELECT COUNT(*) as total,
               SUM(CASE WHEN status = 'Present' THEN 1 ELSE 0 END) as present,
               ROUND((SUM(CASE WHEN status = 'Present' THEN 1 ELSE 0 END)*100.0)/COUNT(*), 2) as rate
        FROM attendance
      `);

      const [deptAtt] = await pool.query(`
        SELECT s.department, COUNT(a.id) as total,
               SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END) as present,
               ROUND((SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END)*100.0)/COUNT(a.id), 2) as rate
        FROM attendance a JOIN students s ON a.student_id = s.id
        GROUP BY s.department
      `);

      const [lowRoster] = await pool.query(`
        SELECT s.roll_number, s.name, s.department,
               ROUND((SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END)*100.0)/COUNT(a.id), 2) as rate
        FROM students s JOIN attendance a ON s.id = a.student_id
        GROUP BY s.id, s.roll_number, s.name, s.department
        HAVING rate < 75.00
        ORDER BY rate ASC LIMIT 5
      `);

      // Page break check if near bottom
      if (y > 550) {
        doc.addPage();
        drawHeaderFooter(doc, `${type} reports and statistics`);
        y = 90;
      }

      doc.fillColor('#3a3f58').font('Helvetica-Bold').fontSize(13);
      doc.text('2. ATTENDANCE METRICS & ROSTER', 30, y);
      y += 18;

      doc.font('Helvetica').fontSize(9.5).fillColor('#2d3436');
      doc.text(`Overall Campus Attendance Rate: ${overall[0].rate}%`, 40, y);
      y += 25;

      doc.font('Helvetica-Bold').fontSize(10).fillColor('#3a3f58');
      doc.text('Department-wise Attendance Averages:', 30, y);
      y += 15;

      const headers = ['Department', 'Total Class Records', 'Present Marks', 'Attendance Average'];
      const rows = deptAtt.map(d => [d.department, d.total, d.present, `${d.rate}%`]);
      y = drawTable(doc, 30, y, headers, rows, [160, 120, 110, 130]);
      y += 30;

      if (y > 500) {
        doc.addPage();
        drawHeaderFooter(doc, `${type} reports and statistics`);
        y = 90;
      }

      doc.font('Helvetica-Bold').fontSize(10).fillColor('#e74c3c');
      doc.text('Low Attendance Alerts (Attendance < 75%):', 30, y);
      y += 15;

      const lowHeaders = ['Roll Number', 'Student Name', 'Department', 'Attendance Percentage'];
      const lowRows = lowRoster.map(s => [s.roll_number, s.name, s.department, `${s.rate}%`]);
      y = drawTable(doc, 30, y, lowHeaders, lowRows, [110, 160, 130, 120]);
      y += 30;
    };

    // Function to include performance data
    const includePerformanceSection = async () => {
      const [summary] = await pool.query(`
        SELECT ROUND(AVG(gpa), 2) as avg_gpa, MAX(gpa) as max_gpa FROM students
      `);

      const [topStudents] = await pool.query(`
        SELECT roll_number, name, department, gpa FROM students ORDER BY gpa DESC LIMIT 5
      `);

      if (y > 550) {
        doc.addPage();
        drawHeaderFooter(doc, `${type} reports and statistics`);
        y = 90;
      }

      doc.fillColor('#3a3f58').font('Helvetica-Bold').fontSize(13);
      doc.text('3. ACADEMIC PERFORMANCE SUMMARY', 30, y);
      y += 18;

      doc.font('Helvetica').fontSize(9.5).fillColor('#2d3436');
      doc.text(`Overall GPA average of students: ${summary[0].avg_gpa}`, 40, y);
      doc.text(`Highest GPA achieved: ${summary[0].max_gpa}`, 300, y);
      y += 25;

      doc.font('Helvetica-Bold').fontSize(10).fillColor('#3a3f58');
      doc.text('Top Performers Roster (GPA ranking):', 30, y);
      y += 15;

      const headers = ['Roll Number', 'Student Name', 'Department', 'GPA Score'];
      const rows = topStudents.map(s => [s.roll_number, s.name, s.department, s.gpa]);
      y = drawTable(doc, 30, y, headers, rows, [110, 160, 150, 100]);
      y += 30;
    };

    // Control inclusion based on report type
    if (type === 'placement') {
      await includePlacementSection();
    } else if (type === 'attendance') {
      await includeAttendanceSection();
    } else if (type === 'performance') {
      await includePerformanceSection();
    } else { // comprehensive
      await includePlacementSection();
      await includeAttendanceSection();
      await includePerformanceSection();
    }

    // Finalize PDF
    doc.end();
    console.log(`PDF report generated successfully of type: ${type}`);
  } catch (error) {
    console.error('Error generating PDF report:', error);
    res.status(500).json({ error: 'Server error generating PDF report' });
  }
});

export default router;
