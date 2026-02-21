import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Language", icon: "bi-grid" },
    { name: "Country", icon: "bi-grid-3x3-gap" },
    { name: "State", icon: "bi-box-arrow-in-down" },
    { name: "District", icon: "bi-diagram-3" },
    { name: "Image Upload", icon: "bi-image" },
    { name: "Radio Button", icon: "bi-record-circle" },
    { name: "Searching", icon: "bi-search" },
    { name: "Pagination", icon: "bi-list" },
    { name: "Export CSV", icon: "bi-download" },
    { name: "Checkbox", icon: "bi-check-square" },
    { name: "Multi Select Dropdown", icon: "bi-ui-checks" },
    { name: "Authentication", icon: "bi-shield-lock" },
  ];

  return (
    <div
      className="text-white p-4"
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #0f2027, #203a43, #2c5364)",
      }}
    >
      <ul className="nav flex-column">

        {menuItems.map((item, index) => (
          <li className="nav-item mb-3" key={index}>
            <NavLink
              to={`/${item.name.toLowerCase().replace(/\s/g, "")}`}
              className={({ isActive }) =>
                isActive
                  ? "nav-link bg-warning text-dark rounded px-3 py-2 d-flex align-items-center"
                  : "nav-link text-white px-3 py-2 d-flex align-items-center"
              }
              style={{ transition: "0.3s" }}
            >
              <i className={`bi ${item.icon} me-3`}></i>
              {item.name}
            </NavLink>
          </li>
        ))}

      </ul>
    </div>
  );
}

export default Sidebar;
