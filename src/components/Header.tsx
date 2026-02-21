import { Link } from "react-router-dom";

function Header() {
  return (
    <div
      className="text-white p-3 d-flex align-items-center justify-content-between"
      style={{
        background: "linear-gradient(to right, #1e66d0, #2f80ed)",
      }}
    >
      {/* Left Side */}
      <h4 className="mb-0 fw-bold">Shiwansh Solutions</h4>

      {/* Center Search */}
      <div>
        <input
          type="text"
          className="form-control"
          placeholder="Search"
          style={{ width: "300px" }}
        />
      </div>

      {/* Right Side */}
      <div className="d-flex align-items-center gap-3">

        <span className="fw-semibold">
          Helpline:
          <i className="bi bi-telephone-fill ms-2 me-1"></i>
          95340 98040
        </span>

        <button className="btn btn-outline-light">
          Job Oriented Program
        </button>

        <button className="btn btn-outline-light">
          <i className="bi bi-person-fill"></i>
        </button>

        <button className="btn btn-outline-light">
          <i className="bi bi-box-arrow-in-right"></i>
        </button>

      </div>
    </div>
  );
}

export default Header;
