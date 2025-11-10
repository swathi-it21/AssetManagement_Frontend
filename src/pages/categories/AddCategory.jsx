import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddCategory() {
  const [name, setName] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:8080/api/categories",
        { name },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(" Category added successfully!");
      navigate("/categories");
    } catch (err) {
      console.error("Error adding category:", err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
           Add Category
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold mb-1">Category Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
              placeholder="Enter category name"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Add Category
          </button>
          <button
            type="button"
            onClick={() => navigate("/categories")}
            className="w-full bg-gray-400 text-white py-2 rounded-md hover:bg-gray-500 transition"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddCategory;
