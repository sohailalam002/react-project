function Home() {
  return (
    <div className="container mt-4">

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm rounded">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold" href="#">MyCompany</a>

          <div className="collapse navbar-collapse justify-content-end">
            <ul className="navbar-nav mb-2 mb-lg-0 align-items-center gap-3">
              <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Services</a>
              </li>
              <li className="nav-item">
                <button className="btn btn-outline-primary">Login</button>
              </li>
              <li className="nav-item">
                <button className="btn btn-outline-danger">
                  <i className="bi bi-google"></i>
                </button>
              </li>
              <li className="nav-item">
                <button className="btn btn-outline-primary">
                  <i className="bi bi-facebook"></i>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Banner Image */}
      <div className="mt-4">
        <img
          src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564"
          className="img-fluid rounded"
          alt="banner"
          style={{ height: "350px", width: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Welcome Section */}
      <div className="text-center mt-5">
        <h1 className="fw-bold">Welcome to MyCompany</h1>
        <p className="text-muted mt-3">
          We provide the best services to grow your business.
        </p>
      </div>

    </div>
  );
}

export default Home;
