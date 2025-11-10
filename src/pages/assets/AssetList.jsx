import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function AssetList() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssets();
  }, []);

  //  Fetch all assets
  const fetchAssets = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/assets", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAssets(res.data);
    } catch (err) {
      console.error("Error fetching assets:", err);
      setError("Failed to fetch assets. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  //  Delete asset with professional alert messages
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this asset?")) return;

    try {
      await axios.delete(`http://localhost:8080/api/assets/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setAssets(assets.filter((a) => a.id !== id));
      alert(" Asset deleted successfully!");
    } catch (err) {
      console.error("Error deleting asset:", err);

      let message = " Something went wrong while deleting the asset.";

      if (err.response) {
        switch (err.response.status) {
          case 400:
            message = " This asset is currently assigned and cannot be deleted.";
            break;
          case 404:
            message = " The asset was not found.";
            break;
          default:
            message = " Unable to delete the asset right now . Please try again later .";
        }
      } else {
        message = " Network error. Please check your internet connection.";
      }

      alert(message);
    }
  };

  //  Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  //  Loading & error states
  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-8 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-blue-700 flex items-center gap-2">
          Manage Assets
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-md transition"
        >
          Logout
        </button>
      </div>

      {/* Add Asset Button */}
      <div className="mb-6">
        <Link
          to="/add-asset"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm"
        >
          Add New Asset
        </Link>
      </div>

      {/* Assets Table */}
      <div className="bg-white shadow-lg rounded-lg p-6 overflow-x-auto flex-grow">
        {assets.length === 0 ? (
          <p className="text-gray-500 text-center py-6">No assets available.</p>
        ) : (
          <table className="w-full border border-gray-200">
            <thead className="bg-blue-100 text-blue-900">
              <tr>
                <th className="p-2 border">Asset Name</th>
                <th className="p-2 border">Description</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Category</th>
                <th className="p-2 border">Assigned To</th>
                <th className="p-2 border">Purchase Date</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((a) => (
                <tr
                  key={a.id}
                  className="text-center hover:bg-blue-50 transition text-gray-700"
                >
                  <td className="border p-2 font-semibold">{a.assetName}</td>
                  <td className="border p-2">{a.description}</td>
                  <td className="border p-2">{a.status}</td>
                  <td className="border p-2">{a.category?.name || "—"}</td>
                  <td className="border p-2">
                    {a.assignedTo ? a.assignedTo.name : "Not Assigned"}
                  </td>
                  <td className="border p-2">{a.purchaseDate || "—"}</td>
                  <td className="border p-2 flex justify-center gap-2">
                    <Link
                      to={`/edit-asset/${a.id}`}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(a.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Back Button */}
      <div className="mt-6 text-center">
        <Link
          to="/admin-dashboard"
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md text-sm"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default AssetList;
