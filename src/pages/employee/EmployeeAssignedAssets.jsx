import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EmployeeAssignedAssets() {
  const [assignedAssets, setAssignedAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const employeeId = localStorage.getItem("employeeId");
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignedAssets();
  }, []);

  //  Fetch assigned assets of logged-in employee
  const fetchAssignedAssets = async () => {
    try {
      if (!employeeId) {
        alert("Employee ID not found. Please login again.");
        navigate("/login");
        return;
      }

      const res = await axios.get(
        `http://localhost:8080/api/employees/${employeeId}/assets`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setAssignedAssets(res.data);
    } catch (err) {
      console.error("Error fetching assigned assets:", err);
      alert(" Failed to load assigned assets.");
    } finally {
      setLoading(false);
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
         My Assigned Assets
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-6">
        {assignedAssets.length === 0 ? (
          <p className="text-center text-gray-500 py-4">
            You don’t have any assigned assets currently.
          </p>
        ) : (
          <table className="min-w-full border border-gray-300">
            <thead>
              <tr className="bg-blue-100 text-left">
                <th className="border p-3">ID</th>
                <th className="border p-3">Asset Name</th>
                <th className="border p-3">Description</th>
                <th className="border p-3">Category</th>
                <th className="border p-3">Purchase Date</th>
                <th className="border p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {assignedAssets.map((a) => (
                <tr key={a.id} className="hover:bg-blue-50">
                  <td className="border p-3">{a.id}</td>
                  <td className="border p-3 font-semibold">{a.assetName}</td>
                  <td className="border p-3">{a.description}</td>
                  <td className="border p-3">{a.category?.name}</td>
                  <td className="border p-3">{a.purchaseDate}</td>
                  <td className="border p-3">{a.status}</td>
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

export default EmployeeAssignedAssets;
