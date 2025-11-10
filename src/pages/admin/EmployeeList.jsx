import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  //  Fetch all employees
  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8080/api/employees", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees(res.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
      alert("Failed to load employee list.");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  //  Filter employees by name or email
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name?.toLowerCase().includes(search.toLowerCase()) ||
      emp.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-green-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-800 mb-6 text-center">
        Employee List
      </h1>

      {/*  Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[300px] p-2 border border-green-300 rounded-lg shadow-sm focus:ring focus:ring-green-200 outline-none"
        />
      </div>

      {/*  Employee Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-green-200 rounded-lg shadow-lg">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="py-3 px-6 text-left">ID</th>
              <th className="py-3 px-6 text-left">Name</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-left">Phone</th>
              <th className="py-3 px-6 text-left">Role</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp) => (
                <tr
                  key={emp.id}
                  className="border-b hover:bg-green-50 transition"
                >
                  <td className="py-3 px-6">{emp.id}</td>
                  <td className="py-3 px-6">{emp.name}</td>
                  <td className="py-3 px-6">{emp.email}</td>
                  <td className="py-3 px-6">{emp.phone}</td>
                  <td className="py-3 px-6">{emp.role}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-4 text-gray-600 italic"
                >
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeList;
