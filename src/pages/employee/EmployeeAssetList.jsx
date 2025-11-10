import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EmployeeAssetList() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  //  Fetch assets when page loads
  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/assets", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAssets(res.data);
    } catch (err) {
      console.error("Error fetching assets:", err);
    } finally {
      setLoading(false);
    }
  };

  //  Employee requests an asset
  const handleRequest = async (assetId) => {
    try {
      const employeeId = localStorage.getItem("employeeId");
      console.log("DEBUG -> Employee ID from localStorage:", employeeId);
      console.log("DEBUG -> Asset ID clicked:", assetId);

      //  If employee ID missing, force re-login
      if (!employeeId) {
        alert("⚠ Employee ID not found. Please log in again.");
        navigate("/login");
        return;
      }

      //  Ask for reason
      const reason = prompt("Enter reason for requesting this asset:");
      console.log("DEBUG -> reason entered:", reason);

      if (!reason || reason.trim() === "") {
        alert("Request cancelled. Reason is required.");
        return;
      }

      //  Build JSON payload
      const payload = {
        employeeId: Number(employeeId),
        assetId: Number(assetId),
        reason: reason.trim(),
      };
      console.log("DEBUG -> Sending payload:", payload);

      //  Send POST to backend
      const res = await axios.post(
        "http://localhost:8080/api/asset-requests",
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log("DEBUG -> Backend response:", res.status, res.data);
      alert(" Asset request sent successfully!");
      fetchAssets();
    } catch (err) {
      //  Improved error log
      console.error("Error sending asset request:", err);
      if (err.response) {
        console.error("Response status:", err.response.status);
        console.error("Response data:", err.response.data);
        alert(
          ` Failed to send request.\nStatus: ${err.response.status}\nDetails: ${JSON.stringify(
            err.response.data
          )}`
        );
      } else {
        alert(" Failed to send request. Check console for details.");
      }
    }
  };

  //  Show loading message
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-700">
        Loading assets...
      </div>
    );
  }

  //  Render table
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
         Available Assets
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-6">
        {assets.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No assets found.</p>
        ) : (
          <table className="min-w-full border border-gray-300">
            <thead>
              <tr className="bg-blue-100 text-left">
                <th className="border p-3">ID</th>
                <th className="border p-3">Asset Name</th>
                <th className="border p-3">Description</th>
                <th className="border p-3">Status</th>
                <th className="border p-3">Category</th>
                <th className="border p-3">Purchase Date</th>
                <th className="border p-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {assets.map((a) => (
                <tr key={a.id} className="hover:bg-blue-50">
                  <td className="border p-3">{a.id}</td>
                  <td className="border p-3 font-semibold">{a.assetName}</td>
                  <td className="border p-3">{a.description}</td>
                  <td className="border p-3">{a.status}</td>
                  <td className="border p-3">{a.category?.name}</td>
                  <td className="border p-3">{a.purchaseDate}</td>
                  <td className="border p-3 text-center">
                    {a.status === "Available" ? (
                      <button
                        onClick={() => handleRequest(a.id)}
                        className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition"
                      >
                        Request
                      </button>
                    ) : (
                      <span className="text-gray-500">Not Available</span>
                    )}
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

export default EmployeeAssetList;
