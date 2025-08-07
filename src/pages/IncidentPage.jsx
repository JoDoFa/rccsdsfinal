// src/pages/IncidentPage.jsx
import React, { useState } from "react";
import "./IncidentPage.css";

const IncidentPage = () => {
  const [formData, setFormData] = useState({
    name: "John Doe",
    id: "01",
    year: "III",
    violationType: "",
    numberOfOffense: "1st",
    violation: "No Uniform",
    department: "BSIT",
    sanction: "Written Warning",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    alert("Incident Added");
  };

  return (
    <div className="incident-container">
      <div className="incident-header">
        <h2>Student Management ▸ <strong>Incident Management</strong></h2>
        <div className="osa-account">OSA ⌄</div>
      </div>

      <div className="form-card">
        <div className="form-row">
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Name of Student" />
          <input name="year" value={formData.year} onChange={handleChange} placeholder="Year" />
          <input name="id" value={formData.id} onChange={handleChange} placeholder="Student ID" />
          <select name="violationType" value={formData.violationType} onChange={handleChange}>
            <option value="">Select Violation</option>
            <option>Minor</option>
            <option>Major</option>
          </select>
          <input name="numberOfOffense" value={formData.numberOfOffense} onChange={handleChange} placeholder="Number of Offense" />
          <input name="violation" value={formData.violation} onChange={handleChange} placeholder="Violation" />
          <input name="department" value={formData.department} onChange={handleChange} placeholder="Department" />
          <select name="sanction" value={formData.sanction} onChange={handleChange}>
            <option>Written Warning</option>
            <option>Suspension</option>
          </select>
          <button className="btn add" onClick={handleSubmit}>Add</button>
        </div>
      </div>

      <div className="table-toolbar">
        <input className="search-bar" placeholder="Search..." />
        <div className="right-buttons">
          <button className="btn small">📁 Bulk Upload</button>
          <button className="btn small">📤 Export</button>
        </div>
      </div>

      <div className="incident-table">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Dept.</th><th>Year</th><th>Violation</th><th>NoF</th><th>ToV</th><th>Sanction</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>01</td><td>John Doe</td><td>BSIT</td><td>III</td><td>No Uniform</td><td>1st</td><td>Major</td><td>Written Warning</td>
              <td><button className="btn icon-only">✏️</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="download-template">
        <button className="btn outline">📥 Download Template</button>
      </div>
    </div>
  );
};

export default IncidentPage;
