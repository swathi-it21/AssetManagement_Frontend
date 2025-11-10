import React, { useEffect, useState } from "react";
import axios from "axios";

const ReturnRequestList = () => {
  const [returns, setReturns] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  //  Fetch return requests from backend
  const fetchReturnRequests = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Unauthorized: Please log in again.");
        setLoading(false);
        return;
      }

      const res = await axios.get(
        "http://localhost:8080/api/management/returns",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setReturns(res.data);
      setError("");
    } catch (err) {
      console.error(" Error fetching return requests:", err);
      if (err.response?.status === 403) {
        setError("Access Denied: Only Admins can view return requests.");
      } else if (err.response?.status === 400) {
        setError("Bad Request: Please verify your backend API or token.");
      } else {
        setError("Failed to load return requests. Try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReturnRequests();
  }, []);

  return (
    <div className="p-8 bg-green-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-800 mb-6 text-center">
        Return Requests
      </h1>

      {/*  Error Message */}
      {error && (
        <div className="text-red-600 bg-red-100 border border-red-300 p-4 rounded mb-6 text-center">
          {error}
        </div>
      )}

      {/*  Loading Spinner */}
      {loading && (
        <div className="text-center text-green-700 font-semibold">
          Loading return requests...
        </div>
      )}

      {/*  Table */}
      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-green-200 rounded-lg shadow-md">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="py-3 px-6 text-left">Return ID</th>
                <th className="py-3 px-6 text-left">Asset Name</th>
                <th className="py-3 px-6 text-left">Employee Name</th>
                <th className="py-3 px-6 text-left">Return Date</th>
                <th className="py-3 px-6 text-left">Condition</th>
              </tr>
            </thead>
            <tbody>
              {returns.length > 0 ? (
                returns.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b hover:bg-green-50 transition"
                  >
                    <td className="py-3 px-6">{item.id}</td>
                    <td className="py-3 px-6">{item.asset?.assetName || "—"}</td>
                    <td className="py-3 px-6">
                      {item.employee?.name || "—"}
                    </td>
                    <td className="py-3 px-6">
                      {item.returnDate || "—"}
                    </td>
                    <td className="py-3 px-6">{item.conditionNote || "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-4 text-gray-500 italic"
                  >
                    No return requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ReturnRequestList;
