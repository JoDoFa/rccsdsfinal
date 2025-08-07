import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Download,
  Plus,
  Upload,
  FileDown,
  Settings,
  Eye,
  ListFilter,
} from "lucide-react";
import "./StudentIncidentPage.css";

const initialStudents = [
  { id: "01", name: "John Doe", department: "BSIT", year: "III" },
  { id: "02", name: "Jane Smith", department: "BSBA", year: "II" },
  { id: "03", name: "Carlos Reyes", department: "BSED", year: "IV" },
  { id: "04", name: "Maria Santos", department: "BSCRIM", year: "I" },
  { id: "05", name: "Leo Garcia", department: "BSHM", year: "III" },
];

const StudentIncidentPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [students] = useState(initialStudents);
  const navigate = useNavigate();

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.id} ${student.department} ${student.year}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const handleSearchChange = (e) => setSearchTerm(e.target.value);

  return (
    <div className="student-container">
      {/* Header */}
      <header className="student-header">
        <h1 className="page-title">Student Management</h1>
        <div className="osa-account">OSA ⌄</div>
      </header>

      {/* Top Controls */}
      <div className="top-controls">
        <input
          type="text"
          placeholder="Search..."
          className="search-input"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <button className="btn brown">
          <Plus size={16} /> Add
        </button>
        <button className="btn brown">
          <Upload size={16} /> Bulk Upload
        </button>
        <button className="btn brown">
          <FileDown size={16} /> Export
        </button>
        <button className="btn brown icon-only" aria-label="Filter">
          <ListFilter size={16} />
        </button>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>ID</th>
              <th>Department</th>
              <th>Year</th>
              <th>Action</th>
              <th>Incident</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.id}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td>
                    <button className="btn small brown">
                      <Eye size={14} /> View
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn small brown"
                      onClick={() => navigate("/incident")}
                    >
                      <Settings size={14} /> Configure
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "#888" }}>
                  No matching students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Download Template */}
      <div className="download-template">
        <button className="btn outline">
          <Download size={16} /> Download Template
        </button>
      </div>
    </div>
  );
};

export default StudentIncidentPage;
