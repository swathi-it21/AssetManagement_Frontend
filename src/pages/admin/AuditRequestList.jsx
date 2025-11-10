// src/pages/admin/AuditRequestList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

function AuditRequestList() {
  const [audits, setAudits] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [assets, setAssets] = useState([]);
  const [form, setForm] = useState({ employeeId: "", assetId: "" });

  //  Fetch all audit requests
  const fetchAudits = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8080/api/audit-requests", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAudits(res.data);
    } catch (err) {
      console.error("Error fetching audits:", err);
      alert(" Failed to load audit requests");
    }
  };

  //  Fetch employees and assets for dropdowns
  const fetchEmployeesAndAssets = async () => {
    try {
      const token = localStorage.getItem("token");
      const empRes = await axios.get("http://localhost:8080/api/employees", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const assetRes = await axios.get("http://localhost:8080/api/assets", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees(empRes.data);
      setAssets(assetRes.data);
    } catch (err) {
      console.error("Error loading dropdown data:", err);
    }
  };

  //  Create new audit request
  const handleCreateAudit = async () => {
    if (!form.employeeId || !form.assetId) {
      alert(" Please select both employee and asset.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `http://localhost:8080/api/audit-requests?employeeId=${form.employeeId}&assetId=${form.assetId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(" Audit request created successfully!");
      setForm({ employeeId: "", assetId: "" });
      fetchAudits();
    } catch (err) {
      console.error("Error creating audit:", err);
      alert(" Failed to create audit request");
    }
  };

  useEffect(() => {
    fetchAudits();
    fetchEmployeesAndAssets();
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
         Audit Requests (Admin)
      </h1>

      {/* Form to Create Audit Request */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Create Audit Request</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <select
            className="border rounded px-3 py-2"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
          >
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name}
              </option>
            ))}
          </select>

          <select
            className="border rounded px-3 py-2"
            value={form.assetId}
            onChange={(e) => setForm({ ...form, assetId: e.target.value })}
          >
            <option value="">Select Asset</option>
            {assets
              .filter((a) => a.status === "Assigned") // Only show assigned assets
              .map((asset) => (
                <option key={asset.id} value={asset.id}>
                  {asset.assetName}
                </option>
              ))}
          </select>

          <button
            onClick={handleCreateAudit}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Create Audit
          </button>
        </div>
      </div>

      {/* Display Table */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">All Audit Requests</h2>
        {audits.length === 0 ? (
          <p className="text-gray-500 text-center">No audit requests found.</p>
        ) : (
          <table className="min-w-full border border-gray-200">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Employee</th>
                <th className="px-4 py-2 text-left">Asset</th>
                <th className="px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {audits.map((audit) => (
                <tr key={audit.id} className="border-b hover:bg-gray-100">
                  <td className="px-4 py-2">{audit.id}</td>
                  <td className="px-4 py-2">{audit.employee?.name}</td>
                  <td className="px-4 py-2">{audit.asset?.assetName}</td>
                  <td className="px-4 py-2">{audit.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AuditRequestList;
