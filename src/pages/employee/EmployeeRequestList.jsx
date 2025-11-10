import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EmployeeRequestList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    fetchRequests();
  }, []);

  //  Fetch requests dynamically for the logged-in employee
  const fetchRequests = async () => {
    try {
      const employeeId = localStorage.getItem("employeeId"); // get stored employee ID

      if (!employeeId) {
        alert("Employee ID not found. Please log in again.");
        navigate("/login");
        return;
      }

      const res = await axios.get(
        `http://localhost:8080/api/asset-requests/employee/${employeeId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setRequests(res.data);
    } catch (err) {
      console.error("Error fetching employee requests:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-700">
        Loading your requests...
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">
         My Asset Requests
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-6">
        {requests.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No requests found.</p>
        ) : (
          <table className="min-w-full border border-gray-300">
            <thead>
              <tr className="bg-indigo-100 text-left">
                <th className="border p-3">ID</th>
                <th className="border p-3">Asset Name</th>
                <th className="border p-3">Status</th>
                <th className="border p-3">Admin Comment</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id} className="hover:bg-indigo-50">
                  <td className="border p-3">{r.id}</td>
                  <td className="border p-3">{r.asset?.assetName || "-"}</td>
                  <td
                    className={`border p-3 font-semibold ${
                      r.status === "APPROVED"
                        ? "text-green-600"
                        : r.status === "REJECTED"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {r.status}
                  </td>
                  <td className="border p-3">{r.adminComment || "-"}</td>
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

export default EmployeeRequestList;
