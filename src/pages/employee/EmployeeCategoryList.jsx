// src/pages/employee/EmployeeCategoryList.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EmployeeCategoryList() {
  const [categories, setCategories] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/categories", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
         Available Categories
      </h1>

      <div className="overflow-x-auto bg-white shadow-md rounded-lg p-6">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-green-100 text-left">
              <th className="border p-3">ID</th>
              <th className="border p-3">Name</th>
              <th className="border p-3">Description</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="hover:bg-green-50">
                <td className="border p-3">{cat.id}</td>
                <td className="border p-3 font-semibold">{cat.name}</td>
                <td className="border p-3">{cat.description}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          onClick={() => navigate("/employee-dashboard")}
          className="mt-6 bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 transition"
        >
          ⬅ Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default EmployeeCategoryList;
