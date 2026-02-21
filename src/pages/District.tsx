import React from "react";

const ManageDistrict = () => {
  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">Manage Districts</h2>

      {/* Form Section */}
      <div className="mb-3">
        <select className="form-control">
          <option>Select Country</option>
          <option>India</option>
          <option>USA</option>
        </select>
      </div>

      <div className="mb-3">
        <select className="form-control">
          <option>Select State</option>
          <option>Maharashtra</option>
          <option>Gujarat</option>
          <option>California</option>
        </select>
      </div>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Enter District Name"
        />
      </div>

      <button className="btn btn-primary mb-4">
        Add District
      </button>

      {/* Table Section */}
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Id</th>
            <th>Country</th>
            <th>State</th>
            <th>District</th>
            <th style={{ width: "200px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>India</td>
            <td>Maharashtra</td>
            <td>Pune</td>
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
            <td>2</td>
            <td>India</td>
            <td>Gujarat</td>
            <td>Ahmedabad</td>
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
            <td>3</td>
            <td>USA</td>
            <td>California</td>
            <td>San Francisco</td>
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

export default ManageDistrict;