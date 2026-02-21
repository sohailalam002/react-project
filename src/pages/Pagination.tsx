import React from "react";

function StudentManagement() {
  return (
    <div className="container mt-4">

      {/* Heading */}
      <h1 className="text-center text-primary mb-4">
        Student Management
      </h1>

      {/* Top Section */}
      <div className="d-flex justify-content-between align-items-center mb-3">

        {/* Left Side */}
        <div>
          <button className="btn btn-success mb-3">
            + Add Student
          </button>

          <div className="d-flex">
            <input
              type="text"
              className="form-control me-2"
              placeholder="Search by name or email"
              style={{ width: "250px" }}
            />
            <button className="btn btn-primary">
              Search
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="d-flex align-items-center">
          <label className="me-2 fw-bold">
            Records per page:
          </label>
          <select className="form-select" style={{ width: "80px" }}>
            <option>5</option>
            <option>10</option>
            <option>15</option>
          </select>
        </div>

      </div>

      {/* Table */}
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Country</th>
            <th>State</th>
            <th>District</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>John Doe</td>
            <td>john@example.com</td>
            <td>USA</td>
            <td>California</td>
            <td>District A</td>
            <td>Male</td>
            <td>
              <button className="btn btn-warning btn-sm me-2">Edit</button>
              <button className="btn btn-danger btn-sm">Delete</button>
            </td>
          </tr>

          <tr>
            <td>Jane Smith</td>
            <td>jane@example.com</td>
            <td>USA</td>
            <td>Texas</td>
            <td>District B</td>
            <td>Female</td>
            <td>
              <button className="btn btn-warning btn-sm me-2">Edit</button>
              <button className="btn btn-danger btn-sm">Delete</button>
            </td>
          </tr>

          <tr>
            <td>Mike Ross</td>
            <td>mike@example.com</td>
            <td>Canada</td>
            <td>Ontario</td>
            <td>District C</td>
            <td>Male</td>
            <td>
              <button className="btn btn-warning btn-sm me-2">Edit</button>
              <button className="btn btn-danger btn-sm">Delete</button>
            </td>
          </tr>

          <tr>
            <td>Rachel Zane</td>
            <td>rachel@example.com</td>
            <td>Canada</td>
            <td>Ontario</td>
            <td>District B</td>
            <td>Female</td>
            <td>
              <button className="btn btn-warning btn-sm me-2">Edit</button>
              <button className="btn btn-danger btn-sm">Delete</button>
            </td>
          </tr>

          <tr>
            <td>Harvey Specter</td>
            <td>harvey@example.com</td>
            <td>UK</td>
            <td>London</td>
            <td>District A</td>
            <td>Male</td>
            <td>
              <button className="btn btn-warning btn-sm me-2">Edit</button>
              <button className="btn btn-danger btn-sm">Delete</button>
            </td>
          </tr>

        </tbody>
      </table>

    </div>
  );
}

export default StudentManagement;