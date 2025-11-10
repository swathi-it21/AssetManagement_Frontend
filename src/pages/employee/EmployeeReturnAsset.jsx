// src/pages/employee/EmployeeReturnAsset.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EmployeeReturnAsset() {
  const [assignedAssets, setAssignedAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const employeeId = localStorage.getItem("employeeId");
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignedAssets();
  }, []);

  // ✅ Fetch assets assigned to this employee
  const fetchAssignedAssets = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/assets/employee/${employeeId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAssignedAssets(res.data);
    } catch (err) {
      console.error("Error fetching assigned assets:", err);
      alert("Failed to load assigned assets.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle Return Request (Corrected)
  const handleReturn = async (assetId) => {
    if (!window.confirm("Are you sure you want to return this asset?")) return;

    try {
      const conditionNote = prompt("Enter condition note (e.g. Good / Damaged):", "Good") || "Good";

      const res = await axios.post(
        "http://localhost:8080/api/management/return",
        null, // no JSON body
        {
          params: {
            assetId: assetId,
            employeeId: employeeId,
            conditionNote: conditionNote,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ " + res.data);
      fetchAssignedAssets(); // refresh assigned list
    } catch (err) {
      console.error("Error returning asset:", err);
      alert("❌ Failed to return asset: " + (err.response?.data || err.message));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-700">
        Loading assigned assets...
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Return Assigned Assets
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-6">
        {assignedAssets.length === 0 ? (
          <p className="text-center text-gray-500 py-4">
            No assigned assets found.
          </p>
        ) : (
          <table className="min-w-full border border-gray-300">
            <thead>
              <tr className="bg-blue-100 text-left">
                <th className="border p-3">ID</th>
                <th className="border p-3">Asset Name</th>
                <th className="border p-3">Category</th>
                <th className="border p-3">Status</th>
                <th className="border p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {assignedAssets.map((a) => (
                <tr key={a.id} className="hover:bg-blue-50">
                  <td className="border p-3">{a.id}</td>
                  <td className="border p-3 font-semibold">{a.assetName}</td>
                  <td className="border p-3">{a.category?.name}</td>
                  <td className="border p-3">{a.status}</td>
                  <td className="border p-3 text-center">
                    <button
                      onClick={() => handleReturn(a.id)}
                      className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
                    >
                      Return
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="flex justify-center mt-8">
          <button
            onClick={() => navigate("/employee-dashboard")}
            className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeReturnAsset;
