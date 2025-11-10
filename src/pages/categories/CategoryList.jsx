import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CategoryList() {
  const [categories, setCategories] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  //  Fetch all categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/categories", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
      alert("Error fetching categories. Please try again.");
    }
  };

  //  Handle delete category
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      await axios.delete(`http://localhost:8080/api/categories/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(categories.filter((c) => c.id !== id));
      alert("Category deleted successfully!");
    } catch (err) {
      console.error("Error deleting category:", err);
      if (err.response && err.response.data) {
        alert(err.response.data);
      } else {
        alert("Error deleting category. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center p-8">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">
          Manage Categories
        </h1>

        <div className="flex justify-between mb-4">
          <button
            onClick={() => navigate("/add-category")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Add Category
          </button>
          <button
            onClick={() => navigate("/admin-dashboard")}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
          >
            Back to Dashboard
          </button>
        </div>

        {categories.length === 0 ? (
          <p className="text-gray-500 text-center">No categories available.</p>
        ) : (
          <table className="w-full border border-gray-200">
            <thead className="bg-blue-100 text-blue-900">
              <tr>
                <th className="border p-2">ID</th>
                <th className="border p-2">Category Name</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr
                  key={cat.id}
                  className="text-center hover:bg-blue-50 transition"
                >
                  <td className="border p-2">{cat.id}</td>
                  <td className="border p-2">{cat.name}</td>
                  <td className="border p-2 flex justify-center gap-3">
                    <button
                      onClick={() => navigate(`/edit-category/${cat.id}`)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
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
    </div>
  );
}

export default CategoryList;
