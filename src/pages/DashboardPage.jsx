import React from 'react';
import './DashboardPage.css';

function DashboardPage() {
  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header-bar">
        <h1 className="dashboard-title">Dashboard</h1>
        <div className="user-account">
          <img src="/rcclogo.png" alt="RCC Logo" className="account-logo" />
          <span className="account-name">OSA</span>
          <span className="dropdown-icon">▾</span>
        </div>
      </div>

      {/* Content */}
      <div className="dashboard-content">
        {/* Active Sanction Chart */}
        <div className="card">
          <h3>Active Sanction</h3>
          <div className="chart-section">
            <img src="/piechart.png" alt="Sanction Chart" className="chart-img" />
            <ul className="legend">
              <li><span className="dot verbal"></span> Verbal Warning</li>
              <li><span className="dot written"></span> Written Warning</li>
              <li><span className="dot suspension"></span> Suspension</li>
            </ul>
          </div>
        </div>

        {/* Table of Violations */}
        <div className="card">
          <h3>Total of Student & Violations</h3>
          <div className="table-scroll-container">
            <table>
              <thead>
                <tr>
                  <th>Grade Level & Departments</th>
                  <th>Violations</th>
                </tr>
              </thead>
            </table>
            <div className="table-body-scroll">
              <table>
                <tbody>
                  <tr><td>BSIT</td><td>45</td></tr>
                  <tr><td>BEED</td><td>15</td></tr>
                  <tr><td>BSHM</td><td>20</td></tr>
                  <tr><td>BSCE</td><td>46</td></tr>
                  <tr><td>Grade 12</td><td>67</td></tr>
                  <tr><td>Grade 8</td><td>29</td></tr>
                  <tr><td>Grade 9</td><td>29</td></tr> {/* Extra row triggers scroll */}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Violation Trends Line Chart */}
        <div className="card">
          <h3>Student Violation Data</h3>
          <p style={{ fontSize: 14, color: "#555" }}>Total Violation Trends</p>
          <img src="/month.png" alt="Violation Trends" className="line-chart-img" />
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
