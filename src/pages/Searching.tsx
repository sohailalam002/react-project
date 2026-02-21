import React from "react";

function StudentList() {
  return (
    <div className="container mt-4">

      <h1 className="text-center text-primary mb-4">
        Student Management
      </h1>

      {/* Add Button */}
      <div className="mb-3">
        <button className="btn btn-success">
          + Add Student
        </button>
      </div>

      {/* Search Bar */}
      <div className="row mb-3">
        <div className="col-md-10">
          <input
            type="text"
            className="form-control"
            placeholder="Search..."
          />
        </div>

        <div className="col-md-2">
          <button className="btn btn-primary w-100">
            Search
          </button>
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
            <td>Aarav</td>
            <td>aarav@mail.com</td>
            <td>India</td>
            <td>Maharashtra</td>
            <td>Pune</td>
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
            <td>Sophia</td>
            <td>sophia@mail.com</td>
            <td>USA</td>
            <td>California</td>
            <td>Los Angeles</td>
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

export default StudentList;