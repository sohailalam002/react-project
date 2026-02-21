import React from "react";

function EmployeeManagement() {
  return (
    <div className="container mt-5">
      
      <h1 className="text-center text-primary mb-4">
        Employee Management
      </h1>

      {/* Form Section */}
      <div className="row g-3">
        
        {/* Row 1 */}
        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="Name" />
        </div>

        <div className="col-md-4">
          <input type="email" className="form-control" placeholder="Email" />
        </div>

        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="Mobile" />
        </div>

        {/* Row 2 */}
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

      {/* Gender & Languages */}
      <div className="row mt-4">

        <div className="col-md-6">
          <h5>Gender</h5>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="gender" />
            <label className="form-check-label">Male</label>
          </div>

          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="gender" />
            <label className="form-check-label">Female</label>
          </div>

          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="gender" />
            <label className="form-check-label">Other</label>
          </div>
        </div>

        <div className="col-md-6">
          <h5>Languages</h5>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="checkbox" />
            <label className="form-check-label">English</label>
          </div>

          <div className="form-check form-check-inline">
            <input className="form-check-input" type="checkbox" />
            <label className="form-check-label">Hindi</label>
          </div>

          <div className="form-check form-check-inline">
            <input className="form-check-input" type="checkbox" />
            <label className="form-check-label">Marathi</label>
          </div>
        </div>

      </div>

      {/* Button */}
      <div className="mt-4">
        <button className="btn btn-primary px-4">
          Add Employee
        </button>
      </div>

      {/* Table */}
      <div className="mt-4">
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Country</th>
              <th>State</th>
              <th>District</th>
              <th>Gender</th>
              <th>Languages</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Static empty row */}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default EmployeeManagement;