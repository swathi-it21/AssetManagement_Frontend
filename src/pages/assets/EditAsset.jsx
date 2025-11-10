import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditAsset() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [assetName, setAssetName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Available");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [categories, setCategories] = useState([]);
  const [employees, setEmployees] = useState([]);
  const token = localStorage.getItem("token");

  //  Fetch asset details, categories, and employees
  useEffect(() => {
    fetchLookups();
    fetchAsset();
  }, []);

  //  Fetch categories and employees (lookups)
  const fetchLookups = async () => {
    try {
      const [catRes, empRes] = await Promise.all([
        axios.get("http://localhost:8080/api/categories", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("http://localhost:8080/api/employees", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setCategories(catRes.data);
      setEmployees(empRes.data);
    } catch (err) {
      console.error("Error fetching lookups:", err);
    }
  };

  //  Fetch asset details for editing
  const fetchAsset = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/assets/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const asset = res.data;
      setAssetName(asset.assetName);
      setDescription(asset.description);
      setStatus(asset.status);
      setPurchaseDate(asset.purchaseDate);
      setCategoryId(asset.category?.id || "");
      setEmployeeId(asset.assignedTo?.id || "");
    } catch (err) {
      console.error("Error fetching asset:", err);
    }
  };

  //  Handle save changes
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        assetName,
        description,
        status,
        purchaseDate,
        category: { id: categoryId },
        assignedTo: employeeId ? { id: employeeId } : null,
      };

      await axios.put(`http://localhost:8080/api/assets/${id}`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert(" Asset updated successfully!");
      navigate("/assets");
    } catch (err) {
      console.error("Error updating asset:", err);
      alert(" Failed to update asset. Please check console.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
           Edit Asset
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Asset Name */}
          <div>
            <label className="block font-semibold mb-1">Asset Name</label>
            <input
              type="text"
              value={assetName}
              onChange={(e) => setAssetName(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
              rows="3"
              required
            ></textarea>
          </div>

          {/* Purchase Date */}
          <div>
            <label className="block font-semibold mb-1">Purchase Date</label>
            <input
              type="date"
              value={purchaseDate}
              onChange={(e) => setPurchaseDate(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
              required
            />
          </div>

          {/* Status */}
          <div>
            <label className="block font-semibold mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
            >
              <option value="Available">Available</option>
              <option value="Assigned">Assigned</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block font-semibold mb-1">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Employee */}
          <div>
            <label className="block font-semibold mb-1">Assign to Employee</label>
            <select
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
            >
              <option value="">Not Assigned</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.email})
                </option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition"
          >
            Save Changes
          </button>

          <button
            type="button"
            onClick={() => navigate("/assets")}
            className="w-full bg-gray-400 text-white font-semibold py-2 rounded-md hover:bg-gray-500 transition mt-2"
          >
            Back to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditAsset;
