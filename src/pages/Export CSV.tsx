import React from "react";

function StudentManagement() {
  return (
    <div className="container mt-4">

      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <h1 className="text-primary">
          Student Management
        </h1>

        <div>
          <button className="btn btn-outline-primary me-2">
            <i className="bi bi-person-plus me-1"></i>
            Add Student
          </button>

          <button className="btn btn-outline-success">
            <i className="bi bi-download me-1"></i>
            Export
          </button>
        </div>

      </div>

      {/* Search + Records Section */}
      <div className="d-flex justify-content-between align-items-center mb-3">

        {/* Search */}
        <div className="d-flex">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Search by name or email"
            style={{ width: "250px" }}
          />
          <button className="btn btn-outline-primary">
            Search
          </button>
        </div>

        {/* Records Per Page */}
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
            <td>John A. Doe</td>
            <td>john.doe@example.com</td>
            <td>USA</td>
            <td>California</td>
            <td>Los Angeles</td>
            <td>Male</td>
            <td>
              <button className="btn btn-warning btn-sm me-2">
                Edit
              </button>
              <button className="btn btn-danger btn-sm">
                Delete
              </button>
            </td>
          </tr>

          <tr>
            <td>Jane Smith</td>
            <td>jane.smith@example.com</td>
            <td>India</td>
            <td>Maharashtra</td>
            <td>Mumbai</td>
            <td>Female</td>
            <td>
              <button className="btn btn-warning btn-sm me-2">
                Edit
              </button>
              <button className="btn btn-danger btn-sm">
                Delete
              </button>
            </td>
          </tr>

        </tbody>
      </table>

    </div>
  );
}

export default StudentManagement;