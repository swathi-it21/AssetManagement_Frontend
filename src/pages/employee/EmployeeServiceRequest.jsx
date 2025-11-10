import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeServiceRequest() {
  const [requests, setRequests] = useState([]);
  const [assets, setAssets] = useState([]);
  const [selectedAssetId, setSelectedAssetId] = useState("");
  const [issueType, setIssueType] = useState("");
  const [description, setDescription] = useState("");

  //  Fetch all assets assigned to this employee
  const fetchEmployeeAssets = async () => {
    try {
      const token = localStorage.getItem("token");
      const employeeId = localStorage.getItem("employeeId");

      const res = await axios.get(
        `http://localhost:8080/api/assets/employee/${employeeId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setAssets(res.data);
    } catch (err) {
      console.error("Error fetching employee assets:", err);
    }
  };

  //  Fetch all service requests for this employee
  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");
      const employeeId = localStorage.getItem("employeeId");

      const res = await axios.get(
        `http://localhost:8080/api/requests/employee/${employeeId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setRequests(res.data);
    } catch (err) {
      console.error("Error fetching service requests:", err);
      alert(" Failed to load service requests. Check console for details.");
    }
  };

  //  Submit a new service request
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAssetId || !issueType || !description) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const employeeId = localStorage.getItem("employeeId");

      const requestBody = {
        issueType,
        description,
      };

      await axios.post(
        `http://localhost:8080/api/requests/employee/${employeeId}/asset/${selectedAssetId}`,
        requestBody,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(" Service request created successfully!");
      setSelectedAssetId("");
      setIssueType("");
      setDescription("");
      fetchRequests();
    } catch (err) {
      console.error("Error creating service request:", err);
      alert(" Failed to create service request.");
    }
  };

  useEffect(() => {
    fetchEmployeeAssets();
    fetchRequests();
  }, []);

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-700 mb-8 text-center">
         Service Requests
      </h1>

      {/*  Raise Service Request Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto bg-white p-6 shadow-md rounded-lg mb-10"
      >
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Raise a Service Request
        </h2>

        {/* Asset Dropdown */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Asset:</label>
          <select
            value={selectedAssetId}
            onChange={(e) => setSelectedAssetId(e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Select Asset</option>
            {assets.map((asset) => (
              <option key={asset.id} value={asset.id}>
                {asset.assetName}
              </option>
            ))}
          </select>
        </div>

        {/* Issue Type */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Issue Type:</label>
          <select
            value={issueType}
            onChange={(e) => setIssueType(e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Select Type</option>
            <option value="Hardware">Hardware</option>
            <option value="Software">Software</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the issue..."
            className="w-full border rounded px-3 py-2 h-24"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md"
        >
          Submit Request
        </button>
      </form>

      {/*  My Service Requests Table */}
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
          My Service Requests
        </h2>

        {requests.length === 0 ? (
          <p className="text-center text-gray-500">
            No service requests found.
          </p>
        ) : (
          <table className="min-w-full border rounded-lg overflow-hidden">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Asset Name</th>
                <th className="py-3 px-4 text-left">Issue Type</th>
                <th className="py-3 px-4 text-left">Description</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Created Date</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id} className="border-b hover:bg-gray-100">
                  <td className="py-2 px-4">{req.id}</td>
                  <td className="py-2 px-4">{req.asset?.assetName}</td>
                  <td className="py-2 px-4">{req.issueType}</td>
                  <td className="py-2 px-4">{req.description}</td>
                  <td
                    className={`py-2 px-4 font-semibold ${
                      req.status === "RESOLVED"
                        ? "text-green-600"
                        : req.status === "IN_PROGRESS"
                        ? "text-yellow-600"
                        : "text-gray-600"
                    }`}
                  >
                    {req.status}
                  </td>
                  <td className="py-2 px-4">{req.createdDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default EmployeeServiceRequest;
