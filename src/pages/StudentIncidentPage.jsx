import React from 'react';
import { Download, Plus, Upload, FileDown, Settings, Eye } from 'lucide-react';
import './StudentIncidentPage.css';


const StudentIncidentPage = () => {
  return (
    <div className="flex h-screen bg-[#f4f0ea] font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#4e2e1c] text-white flex flex-col">
        <div className="text-lg font-bold p-6 border-b border-[#674534]">
        </div>
        <nav className="flex-1">
          {[
          ].map((item, index) => (
            <div
              key={index}
              className={`p-4 hover:bg-[#6b4b3a] cursor-pointer ${
                item === 'Student/Incident Management' ? 'bg-[#6b4b3a]' : ''
              }`}
            >
              {item}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-[#3c2f2f]">Student Management</h1>
          <div className="text-[#3c2f2f] font-semibold">OSA ⌄</div>
        </header>

        {/* Search and Buttons */}
        <div className="flex items-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Search..."
            className="border border-gray-300 rounded px-3 py-2 w-64"
          />
          <button className="bg-[#7c522b] text-white px-4 py-2 rounded flex items-center gap-2">
            <Plus size={16} /> Add
          </button>
          <button className="bg-[#7c522b] text-white px-4 py-2 rounded flex items-center gap-2">
            <Upload size={16} /> Bulk Upload
          </button>
          <button className="bg-[#7c522b] text-white px-4 py-2 rounded flex items-center gap-2">
            <FileDown size={16} /> Export
          </button>
        </div>

        {/* Table */}
        <div className="border rounded bg-white">
          <table className="w-full text-left table-fixed">
            <thead className="bg-[#f3e8dd]">
              <tr>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">ID</th>
                <th className="p-3 border">Department</th>
                <th className="p-3 border">Year</th>
                <th className="p-3 border">Action</th>
                <th className="p-3 border">Incident</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 border">John Doe</td>
                <td className="p-3 border">01</td>
                <td className="p-3 border">BSIT</td>
                <td className="p-3 border">III</td>
                <td className="p-3 border">
                  <button className="bg-[#7c522b] text-white px-3 py-1 rounded flex items-center gap-1">
                    <Eye size={14} /> View
                  </button>
                </td>
                <td className="p-3 border">
                  <button className="bg-[#7c522b] text-white px-3 py-1 rounded flex items-center gap-1">
                    <Settings size={14} /> Configure
                  </button>
                </td>
              </tr>
              {[...Array(4)].map((_, i) => (
                <tr key={i}>
                  <td className="p-3 border">&nbsp;</td>
                  <td className="p-3 border">&nbsp;</td>
                  <td className="p-3 border">&nbsp;</td>
                  <td className="p-3 border">&nbsp;</td>
                  <td className="p-3 border">&nbsp;</td>
                  <td className="p-3 border">&nbsp;</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Download Template */}
        <div className="mt-4 text-right">
          <button className="flex items-center gap-2 text-[#4e2e1c] border border-[#4e2e1c] px-4 py-2 rounded">
            <Download size={16} /> Download Template
          </button>
        </div>
      </main>
    </div>
  );
};

export default StudentIncidentPage;
