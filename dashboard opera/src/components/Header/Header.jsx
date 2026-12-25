import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "@iconify-icon/react";
import { BsPersonCircle } from "react-icons/bs";

const Header = ({ handleTogglle, c_user, dhandleLogout }) => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => {
    // Get the theme from localStorage if available, else default to "light"
    return localStorage.getItem("theme") || "light";
  });

  // Function to toggle theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme); // Save the theme to localStorage
  };

  // Effect to update HTML 'data-bs-theme' attribute when theme changes
  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme); // Set 'data-bs-theme' on <html> element
  }, [theme]);

  return (
    <header className="topbar">
      <div className="container-fluid">
        <div className="navbar-header">
          <div className="d-flex align-items-center">
            {/* <!-- Menu Toggle Button --> */}
            <div className="topbar-item">
              <button
                type="button"
                className="button-toggle-menu me-2"
                onClick={handleTogglle}
              >
                <iconify-icon
                  icon="solar:hamburger-menu-broken"
                  className="fs-24 align-middle"
                ></iconify-icon>
              </button>
            </div>

            {/* <!-- Menu Toggle Button --> */}
            <div className="topbar-item">
              <h4 className="fw-bold topbar-button pe-none text-uppercase mb-0">
                Welcome Opera Publication !
              </h4>
            </div>
          </div>

          <div className="d-flex align-items-center gap-1">
            {/* <!-- Theme Color (Light/Dark) --> */}
            {/* <div className="topbar-item">
              <button
                type="button"
                className="topbar-button"
                id="light-dark-mode"
                onClick={toggleTheme}
              >
                <iconify-icon
                  icon={
                    theme === "light"
                      ? "solar:moon-bold-duotone"
                      : "solar:sun-bold-duotone"
                  }
                  className="fs-24 align-middle"
                ></iconify-icon>
              </button>
            </div> */}

            <div className="topbar-item">
              <button
                type="button"
                className="topbar-button"
                id="light-dark-mode"
                onClick={toggleTheme}
              >
                <iconify-icon
                  icon={
                    theme === "light"
                      ? "solar:moon-bold-duotone"
                      : "solar:sun-bold-duotone"
                  }
                  className="fs-24 align-middle"
                ></iconify-icon>
              </button>
            </div>

            {/* <!-- User --> */}
            <div className="dropdown topbar-item">
              <Link
                type="button"
                className="topbar-button"
                id="page-header-user-dropdown"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                {/* <span className="d-flex align-items-center">
                  <img
                    className="rounded-circle"
                    width="32"
                    src="/assets/images/users/avatar-1.jpg"
                    src={`${process.env.REACT_APP_BASE_URL_2}${c_user.image}`}
                    alt="avatar-3"
                  />
                </span> */}

                {c_user?.image ? (
                  <span className="d-flex align-items-center">
                    <img
                      className="rounded-circle"
                      width="32"
                      height="32"
                      // src={`${process.env.REACT_APP_BASE_URL_2}${c_user.image}`}
                      src={
                        c_user.image &&
                        `${process.env.REACT_APP_BASE_URL}${c_user.image.replace(
                          "server/",
                          "",
                        )}`
                      }
                      alt={c_user?.name || "User"}
                    />
                    &nbsp;
                    <h6 className="dropdown-header">
                      {c_user?.name || "User"} <br />
                      Admin/Staff
                    </h6>
                  </span>
                ) : (
                  <BsPersonCircle className="icon" />
                )}
              </Link>
              <div className="dropdown-menu dropdown-menu-end">
                <h6 className="dropdown-header">
                  {/* Welcome {c_user && c_user.name}! */}
                  Welcome {c_user?.name || "User"}!
                </h6>

                <Link className="dropdown-item" to="/profile">
                  <i className="bx bx-user-circle text-muted fs-18 align-middle me-1"></i>
                  <span className="align-middle">Profile</span>
                </Link>
                <Link className="dropdown-item" to="/apps-chat">
                  <i className="bx bx-message-dots text-muted fs-18 align-middle me-1"></i>
                  <span className="align-middle">Messages</span>
                </Link>

                <Link className="dropdown-item" to="/pricing">
                  <i className="bx bx-wallet text-muted fs-18 align-middle me-1"></i>
                  <span className="align-middle">Pricing</span>
                </Link>
                <Link className="dropdown-item" to="/faqs">
                  <i className="bx bx-help-circle text-muted fs-18 align-middle me-1"></i>
                  <span className="align-middle">Help</span>
                </Link>
                <Link className="dropdown-item" to="auth-lock-screen">
                  <i className="bx bx-lock text-muted fs-18 align-middle me-1"></i>
                  <span className="align-middle">Lock screen</span>
                </Link>

                <div className="dropdown-divider my-1"></div>

                <Link
                  className="dropdown-item text-danger"
                  onClick={() => {
                    dhandleLogout();
                    localStorage.removeItem(
                      "operaPublicationSuperuserandstaffAccessToken",
                    );
                    localStorage.removeItem(
                      "operaPublicationSuperuserandstaffRefreshToken",
                    );
                    navigate("/");
                    window.location.reload(false);
                  }}
                >
                  <i className="bx bx-log-out fs-18 align-middle me-1"></i>
                  <span className="align-middle">Logout</span>
                </Link>
              </div>
            </div>

            {/* <!-- App Search--> */}
            {/* <form className="app-search d-none d-md-block ms-2">
              <div className="position-relative">
                <input
                  type="search"
                  className="form-control"
                  placeholder="Search..."
               
                />
                <iconify-icon
                  icon="solar:magnifer-linear"
                  className="search-widget-icon"
                ></iconify-icon>
              </div>
            </form> */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
