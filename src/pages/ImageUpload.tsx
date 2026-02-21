import React from "react";

const Customer = () => {
  return (
    <div className="container mt-5">

      <h1 className="text-center text-primary mb-4">
        Customer Management
      </h1>

      {/* Form Row */}
      <div className="row mb-3">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Name"
          />
        </div>

        <div className="col-md-4">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
          />
        </div>

        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Mobile"
          />
        </div>
      </div>

      {/* File Upload */}
      <div className="mb-3">
        <input
          type="file"
          className="form-control"
        />
      </div>

      {/* Button */}
      <button className="btn btn-primary mb-4">
        Add Customer
      </button>

      {/* Table */}
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>John Doe</td>
            <td>john@example.com</td>
            <td>9876543210</td>
            <td>No Image</td>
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
            <td>jane@example.com</td>
            <td>9876501234</td>
            <td>No Image</td>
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
};

export default Customer;