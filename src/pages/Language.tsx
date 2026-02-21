import React from "react";

const Language = () => {
  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">Manage Languages</h2>

      {/* Input Section */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Enter Language Name"
        />
      </div>

      <div className="mb-4">
        <button className="btn btn-primary me-2">
          Add Language
        </button>
        <button className="btn btn-secondary">
          Reset
        </button>
      </div>

      {/* Table Section */}
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th style={{ width: "200px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>English</td>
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
            <td>Hindi</td>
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
            <td>Spanish</td>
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

export default Language;