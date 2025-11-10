import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AssetRequestList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  //  Fetch all asset requests for admin
  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    setRequests([]);
    try {
      const res = await axios.get("http://localhost:8080/api/asset-requests", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRequests(res.data);
    } catch (err) {
      console.error("Error fetching asset requests:", err);
      alert("Failed to fetch asset requests.");
    } finally {
      setLoading(false);
    }
  };

  //  Approve request
  const handleApprove = async (requestId, assetId) => {
    setProcessingId(requestId);
    try {
      const res = await axios.put(
        `http://localhost:8080/api/asset-requests/${requestId}/approve?assetId=${assetId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Request approved successfully!");

      //  Update UI immediately with new data from backend
      setRequests((prev) =>
        prev.map((r) =>
          r.id === requestId ? { ...r, ...res.data } : r
        )
      );
    } catch (err) {
      console.error("Approve error:", err);
      alert("Failed to approve request. Please check console.");
    } finally {
      setProcessingId(null);
    }
  };

  //  Reject request
  const handleReject = async (requestId) => {
    const comment = prompt("Enter reason for rejection:");
    if (!comment || comment.trim() === "") {
      alert("Rejection cancelled. Comment is required.");
      return;
    }

    setProcessingId(requestId);
    try {
      const res = await axios.put(
        `http://localhost:8080/api/asset-requests/${requestId}/reject`,
        { comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Request rejected successfully!");

      //  Update UI immediately with new data from backend
      setRequests((prev) =>
        prev.map((r) =>
          r.id === requestId ? { ...r, ...res.data } : r
        )
      );
    } catch (err) {
      console.error("Reject error:", err);
      alert("Failed to reject request. Please check console.");
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-700">
        Loading asset requests...
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">
        Asset Requests
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-6">
        {requests.length === 0 ? (
          <p className="text-center text-gray-500 py-4">
            No asset requests found.
          </p>
        ) : (
          <table className="min-w-full border border-gray-300">
            <thead>
              <tr className="bg-indigo-100 text-left">
                <th className="border p-3">ID</th>
                <th className="border p-3">Employee</th>
                <th className="border p-3">Asset</th>
                <th className="border p-3">Category</th>
                <th className="border p-3">Reason</th>
                <th className="border p-3">Status</th>
                <th className="border p-3">Admin Comment</th>
                <th className="border p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id} className="hover:bg-indigo-50">
                  <td className="border p-3">{r.id}</td>
                  <td className="border p-3">{r.employee?.name || "—"}</td>
                  <td className="border p-3">{r.asset?.assetName || "—"}</td>
                  <td className="border p-3">{r.asset?.category?.name || "—"}</td>
                  <td className="border p-3">{r.reason}</td>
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

                  {/*  Show backend's actual comment */}
                  <td className="border p-3">
                    {r.adminComment ? r.adminComment : "—"}
                  </td>

                  <td className="border p-3 text-center">
                    {r.status === "PENDING" ? (
                      <>
                        <button
                          onClick={() =>
                            handleApprove(r.id, r.asset?.id || null)
                          }
                          disabled={processingId === r.id}
                          className={`${
                            processingId === r.id
                              ? "bg-green-400"
                              : "bg-green-600 hover:bg-green-700"
                          } text-white px-3 py-1 rounded transition mr-2`}
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(r.id)}
                          disabled={processingId === r.id}
                          className={`${
                            processingId === r.id
                              ? "bg-red-400"
                              : "bg-red-600 hover:bg-red-700"
                          } text-white px-3 py-1 rounded transition`}
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span
                        className={`font-semibold ${
                          r.status === "APPROVED"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {r.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="flex justify-center mt-8">
          <button
            onClick={() => navigate("/admin-dashboard")}
            className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default AssetRequestList;
