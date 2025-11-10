import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminServiceRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  //  Fetch all service requests
  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8080/api/requests", {
        headers: { Authorization: `Bearer ${token}` },
      });
      // sort latest first
      const sorted = response.data.sort(
        (a, b) => new Date(b.createdDate) - new Date(a.createdDate)
      );
      setRequests(sorted);
    } catch (error) {
      console.error("Error fetching service requests:", error);
    }
  };

  //  Update status (PENDING → IN_PROGRESS → RESOLVED)
  const updateStatus = async (id, currentStatus) => {
    let nextStatus;

    if (currentStatus === "PENDING") nextStatus = "IN_PROGRESS";
    else if (currentStatus === "IN_PROGRESS") nextStatus = "RESOLVED";
    else return;

    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8080/api/requests/${id}/status/${nextStatus}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchRequests(); // Refresh after update
    } catch (error) {
      console.error("Error updating request status:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-4xl font-extrabold text-blue-400 mb-10 text-center">
         Service Request Management
      </h1>

      <div className="overflow-x-auto bg-gray-800 rounded-lg shadow-lg p-5">
        <table className="min-w-full border border-gray-700 text-center">
          <thead className="bg-gray-700 text-blue-300">
            <tr>
              <th className="p-3 border border-gray-600">ID</th>
              <th className="p-3 border border-gray-600">Employee</th>
              <th className="p-3 border border-gray-600">Asset</th>
              <th className="p-3 border border-gray-600">Issue Type</th>
              <th className="p-3 border border-gray-600">Description</th>
              <th className="p-3 border border-gray-600">Status</th>
              <th className="p-3 border border-gray-600">Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id} className="border-t border-gray-700">
                <td className="p-3">{req.id}</td>

                {/*  fixed field names */}
                <td className="p-3">{req.employee?.name || "—"}</td>
                <td className="p-3">{req.asset?.assetName || "—"}</td>

                <td className="p-3">{req.issueType}</td>
                <td className="p-3">{req.description}</td>

                {/* Colored status badges */}
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      req.status === "PENDING"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : req.status === "IN_PROGRESS"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-green-500/20 text-green-400"
                    }`}
                  >
                    {req.status}
                  </span>
                </td>

                <td className="p-3">
                  {req.status === "PENDING" && (
                    <button
                      onClick={() => updateStatus(req.id, req.status)}
                      className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
                    >
                      Start
                    </button>
                  )}
                  {req.status === "IN_PROGRESS" && (
                    <button
                      onClick={() => updateStatus(req.id, req.status)}
                      className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
                    >
                      Done
                    </button>
                  )}
                  {req.status === "RESOLVED" && <span> Done</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminServiceRequests;
