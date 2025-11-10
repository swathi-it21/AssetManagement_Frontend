import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeAuditVerify() {
  const [audits, setAudits] = useState([]);

  //  Fetch all audit requests for this employee
  const fetchEmployeeAudits = async () => {
    try {
      const token = localStorage.getItem("token");
      const employeeId = localStorage.getItem("employeeId");

      const res = await axios.get(
        `http://localhost:8080/api/audit-requests/employee/${employeeId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setAudits(res.data);
    } catch (err) {
      console.error("Error fetching audits:", err);
      alert(" Failed to load audit requests. Please check console.");
    }
  };

  //  Verify audit
  const handleVerify = async (id) => {
    const confirmAction = window.confirm("Are you sure to verify this audit?");
    if (!confirmAction) return;

    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8080/api/audit-requests/${id}/verify`,
        null,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(" Audit verified successfully!");
      fetchEmployeeAudits();
    } catch (err) {
      console.error("Error verifying audit:", err);
      alert(" Could not verify audit.");
    }
  };

  //  Reject audit
  const handleReject = async (id) => {
    const confirmAction = window.confirm("Reject this audit request?");
    if (!confirmAction) return;

    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8080/api/audit-requests/${id}/reject`,
        null,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(" Audit rejected!");
      fetchEmployeeAudits();
    } catch (err) {
      console.error("Error rejecting audit:", err);
      alert(" Could not reject audit.");
    }
  };

  useEffect(() => {
    fetchEmployeeAudits();
  }, []);

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-700 mb-8 text-center">
         My Audit Verification
      </h1>

      {audits.length === 0 ? (
        <p className="text-center text-gray-600">
          No audit requests assigned to you.
        </p>
      ) : (
        <table className="min-w-full bg-white shadow-lg rounded-lg overflow-hidden">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="py-3 px-6 text-left">ID</th>
              <th className="py-3 px-6 text-left">Asset Name</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {audits.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-100">
                <td className="py-3 px-6">{item.id}</td>
                <td className="py-3 px-6">{item.asset?.assetName}</td>
                <td className="py-3 px-6">{item.status}</td>
                <td className="py-3 px-6 text-center">
                  {item.status === "PENDING" ? (
                    <>
                      <button
                        onClick={() => handleVerify(item.id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded mr-2"
                      >
                        Verify
                      </button>
                      <button
                        onClick={() => handleReject(item.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span className="text-gray-500 italic">{item.status}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeAuditVerify;
