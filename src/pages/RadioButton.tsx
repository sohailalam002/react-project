import React from "react";

function Student() {
  return (
    <div className="container mt-4">

      <h1 className="text-center text-primary mb-4">
        Student Management
      </h1>

      {/* Form Row 1 */}
      <div className="row mb-3">
        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="First Name" />
        </div>

        <div className="col-md-4">
          <input type="email" className="form-control" placeholder="Email" />
        </div>

        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="Mobile" />
        </div>
      </div>

      {/* Form Row 2 */}
      <div className="row mb-3">
        <div className="col-md-4">
          <select className="form-select">
            <option>Select Country</option>
          </select>
        </div>

        <div className="col-md-4">
          <select className="form-select">
            <option>Select State</option>
          </select>
        </div>

        <div className="col-md-4">
          <select className="form-select">
            <option>Select District</option>
          </select>
        </div>
      </div>

      {/* Gender */}
      <div className="mb-3">
        <label className="form-label">Gender</label><br />
        <input type="radio" name="gender" /> Male
        <input type="radio" name="gender" className="ms-3" /> Female
        <input type="radio" name="gender" className="ms-3" /> Other
      </div>

      <button className="btn btn-primary mb-4">
        Save Student
      </button>

      {/* Table */}
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Country</th>
            <th>State</th>
            <th>District</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Anil</td>
            <td>anil@test.com</td>
            <td>9876543210</td>
            <td>India</td>
            <td>Maharashtra</td>
            <td>Pune</td>
            <td>Male</td>
            <td>
              <button className="btn btn-warning btn-sm me-2">Edit</button>
              <button className="btn btn-danger btn-sm">Delete</button>
            </td>
          </tr>

          <tr>
            <td>Sita</td>
            <td>sita@test.com</td>
            <td>9876501234</td>
            <td>USA</td>
            <td>California</td>
            <td>Los Angeles</td>
            <td>Female</td>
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

export default Student;