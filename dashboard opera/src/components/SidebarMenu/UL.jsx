import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { Link, useLocation } from "react-router-dom";

const UL = ({ handleTogglle }) => {
  const location = useLocation(); // Get current URL path
  const [activeMenu, setActiveMenu] = useState("");
  const [activeSubMenu, setActiveSubMenu] = useState("");

  // Ref for the active element
  const activeItemRef = useRef(null);

  // Scroll to active item when route changes
  useEffect(() => {
    setTimeout(() => {
      if (activeItemRef.current) {
        activeItemRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }, 50); // delay to allow sidebar/menu to open
  }, [location.pathname]);

  // Sync active menu and submenu with the current URL
  // useEffect(() => {
  //   const path = location.pathname;
  //   // Define menu mappings based on paths
  //   const menuMappings = {
  //     "/": "dashboard",

  //     // Slider
  //     "/slider": "home",
  //     "/create-slider": "home",
  //     "/update-slider": "home",

  //     //  Banner
  //     "/banner": "home",
  //     "/create-banner": "home",
  //     "/update-banner": "home",

  //     // Feature
  //     "/feature": "home",
  //     "/create-feature": "home",
  //     "/update-feature": "home",

  //     // Products
  //     "/book-list": "books",
  //     "/add-book": "books",
  //     "/book-update": "books",
  //     "/category": "books",

  //     // Authors
  //     "/authors": "authors",
  //     "/add-author": "authors",
  //     "/author-update": "authors",

  //     // Blogs
  //     "/blogs": "blogs",
  //     "/create-blog": "blogs",
  //     "/blog-update": "blogs",

  //     // Opera
  //     "/opera": "opera",
  //     "/count-opera": "opera",
  //     "/writer-chirkut": "opera",
  //     "/add-writer-chirkut": "opera",
  //     "/writer-chirkut-update": "opera",
  //     "/opera-clients": "opera",

  //     // Contact
  //     "/contact": "contact",

  //     // Settings
  //     "/settings": "settings",

  //     // User
  //     "/user": "user",
  //     "/create-user": "user",
  //     "/user-update": "user",
  //     "/profile": "profile",
  //     "/change-password": "change-password",

  //     // Authentication
  //     "/sign-in": "authentication",
  //     "/register": "authentication",
  //     "/reset-password": "authentication",
  //     "/forgot-password": "authentication",

  //     // General Settings
  //     "/company-info": "settings",
  //     "/utilities": "settings",
  //   };

  //   // Define submenu mappings based on paths
  //   const subMenuMappings = {
  //     "/": "",
  //     // Home
  //     "/slider": "slider",
  //     "/create-slider": "slider",
  //     "/update-slider": "slider",

  //     // Banner
  //     "/banner": "banner",
  //     "/create-banner": "banner",
  //     "/update-banner": "banner",

  //     // Feature
  //     "/feature": "feature",
  //     "/create-feature": "feature",
  //     "/update-feature": "feature",

  //     // Products
  //     "/book-list": "book-list",
  //     "/add-book": "add-book",
  //     "/book-update": "book-update",
  //     "/category": "category",

  //     // Authors
  //     "/authors": "authors",
  //     "/add-author": "add-author",
  //     "/author-update": "author-update",

  //     // Blogs
  //     "/blogs": "blogs",
  //     "/create-blog": "create-blogs",
  //     "/blog-update": "blog-update",

  //     // Opera
  //     "/opera": "opera",
  //     "/count-opera": "count-opera",
  //     "/writer-chirkut": "writer-chirkut",
  //     "/add-writer-chirkut": "add-writer-chirkut",
  //     "/writer-chirkut-update": "writer-chirkut-update",
  //     "/opera-clients": "opera-clients",

  //     // Contact
  //     "/contact": "contact",

  //     // Settings
  //     "/settings": "settings",

  //     // User
  //     "/user": "user",
  //     "/create-user": "create-user",
  //     "/user-update": "user-update",
  //     "/profile": "profile",
  //     "/change-password": "change-password",

  //     // Authentication
  //     "/sign-in": "sign-in",
  //     "/register": "register",
  //     "/reset-password": "password",
  //     "/forgot-password": "forgot-password",

  //     //General Settings
  //     "/company-info": "company-info",
  //     "/utilities": "utilities",
  //   };

  //   // Update active menu and active submenu based on the URL path
  //   // Slider routes
  //   // if (
  //   //   path === "/slider" ||
  //   //   path.startsWith("/create-slider") ||
  //   //   path.startsWith("/update-slider")
  //   // ) {
  //   //   setActiveMenu("home");
  //   //   setActiveSubMenu("slider");
  //   // }
  //   if (
  //     path.startsWith("/create-slider") ||
  //     path.startsWith("/update-slider")
  //   ) {
  //     setActiveMenu("home");
  //     setActiveSubMenu("slider");
  //   }

  //   // Banner routes
  //   else if (
  //     path === "/banner" ||
  //     path.startsWith("/create-banner") ||
  //     path.startsWith("/update-banner")
  //   ) {
  //     setActiveMenu("home");
  //     setActiveSubMenu("banner");
  //   }

  //   // Feature routes
  //   else if (
  //     path === "/feature" ||
  //     path.startsWith("/create-feature") ||
  //     path.startsWith("/update-feature")
  //   ) {
  //     setActiveMenu("home");
  //     setActiveSubMenu("feature");
  //   }
  //   if (path.startsWith("/book-update")) {
  //     setActiveMenu("books");
  //     setActiveSubMenu("book-list");
  //   } else if (path.startsWith("/author-update")) {
  //     setActiveMenu("authors");
  //     setActiveSubMenu("author-update");
  //   } else if (path.startsWith("/add-writer-chirkut")) {
  //     setActiveMenu("opera");
  //     setActiveSubMenu("writer-chirkut");
  //   } else if (path.startsWith("/writer-chirkut-update")) {
  //     setActiveMenu("opera");
  //     setActiveSubMenu("writer-chirkut");
  //   } else if (path.startsWith("/blog-update")) {
  //     setActiveMenu("blogs");
  //     setActiveSubMenu("blog-update");
  //   } else if (path.startsWith("/user-update")) {
  //     setActiveMenu("all-user");
  //     setActiveSubMenu("user-update");
  //   } else {
  //     setActiveMenu(menuMappings[path] || "");
  //     setActiveSubMenu(subMenuMappings[path] || "");
  //   }
  // }, [location.pathname]);

  useEffect(() => {
    const path = location.pathname;

    // Dashboard
    if (path === "/") {
      setActiveMenu("dashboard");
      setActiveSubMenu("");
    }

    // Home - Slider
    else if (
      path === "/slider" ||
      path === "/create-slider" ||
      path.startsWith("/update-slider/")
    ) {
      setActiveMenu("home");
      setActiveSubMenu("slider");
    }

    // Home - Banner
    else if (
      path === "/banner" ||
      path === "/create-banner" ||
      path.startsWith("/update-banner/")
    ) {
      setActiveMenu("home");
      setActiveSubMenu("banner");
    }

    // Home - Feature
    else if (
      path === "/feature" ||
      path === "/create-feature" ||
      path.startsWith("/update-feature/")
    ) {
      setActiveMenu("home");
      setActiveSubMenu("feature");
    }

    // Books
    else if (
      path === "/books" ||
      path === "/add-book" ||
      path.startsWith("/update-book")
    ) {
      setActiveMenu("books");
      setActiveSubMenu("books");
    } else if (path === "/category") {
      setActiveMenu("books");
      setActiveSubMenu("category");
    }

    // Authors
    else if (
      path === "/authors" ||
      path === "/add-author" ||
      path.startsWith("/author-update/")
    ) {
      setActiveMenu("authors");
      setActiveSubMenu("");
    }

    // Blogs
    else if (
      path === "/blogs" ||
      path === "/create-blog" ||
      path.startsWith("/blog-update/")
    ) {
      setActiveMenu("blogs");
      setActiveSubMenu("");
    }

    // Opera
    else if (
      path === "/opera" ||
      path === "/count-opera" ||
      path === "/writer-chirkut" ||
      path === "/add-writer-chirkut" ||
      path.startsWith("/writer-chirkut-update") ||
      path === "/opera-clients"
    ) {
      setActiveMenu("opera");

      if (path === "/count-opera") {
        setActiveSubMenu("count-opera");
      } else if (
        path === "/add-writer-chirkut" ||
        path.startsWith("/writer-chirkut-update")
      ) {
        setActiveSubMenu("writer-chirkut");
      } else if (path === "/opera-clients") {
        setActiveSubMenu("opera-clients");
      } else {
        setActiveSubMenu("opera");
      }
    }

    // Contact
    else if (path === "/contact") {
      setActiveMenu("contact");
      setActiveSubMenu("");
    }

    // Settings
    else if (
      path === "/settings" ||
      path === "/company-info" ||
      path === "/utilities"
    ) {
      setActiveMenu("settings");
      setActiveSubMenu("");
    }

    // Users
    else if (
      path === "/user" ||
      path === "/create-user" ||
      path.startsWith("/user-update")
    ) {
      setActiveMenu("user");
      setActiveSubMenu("");
    }

    // Profile
    else if (path === "/profile") {
      setActiveMenu("profile");
      setActiveSubMenu("");
    }

    // Change Password
    else if (path === "/change-password") {
      setActiveMenu("change-password");
      setActiveSubMenu("");
    }

    // Authentication
    else if (
      path === "/sign-in" ||
      path === "/register" ||
      path === "/reset-password" ||
      path === "/forgot-password"
    ) {
      setActiveMenu("authentication");

      if (path === "/reset-password") {
        setActiveSubMenu("reset-password");
      } else if (path === "/forgot-password") {
        setActiveSubMenu("forgot-password");
      } else if (path === "/register") {
        setActiveSubMenu("register");
      } else {
        setActiveSubMenu("sign-in");
      }
    }

    // Default
    else {
      setActiveMenu("");
      setActiveSubMenu("");
    }
  }, [location.pathname]);

  // Handle submenu toggle (open/close)
  const handleSubMenuToggle = (menu) => {
    setActiveMenu((prevMenu) => (prevMenu === menu ? "" : menu));
  };

  return (
    <Wrapper>
      <ul className="navbar-nav" id="navbar-nav">
        <li className="nav-item">
          <Link
            className={`nav-link ${activeMenu === "dashboard" ? "active" : ""}`}
            to="/"
            ref={location.pathname === "/" ? activeItemRef : null}
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:widget-5-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text" style={{ fontSize: "18px" }}>
              {" "}
              ড্যাশবোর্ড{" "}
            </span>
          </Link>
        </li>

        {/* Home Menu */}
        <li className="nav-item">
          <Link
            className={`nav-link menu-arrow ${
              activeMenu === "home" ? "active" : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleSubMenuToggle("home");
            }}
            to="#sidebarHome"
            role="button"
            aria-expanded={activeMenu === "home"}
            aria-controls="sidebarHome"
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:home-2-bold-duotone"></iconify-icon>
            </span>

            <span className="nav-text" style={{ fontSize: "18px" }}>
              হোম
            </span>
          </Link>

          <div
            className={`collapse ${activeMenu === "home" ? "show" : ""}`}
            id="sidebarHome"
          >
            <ul className="nav sub-navbar-nav">
              {/* Hero Slider List */}

              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link ${
                    activeSubMenu === "slider" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/slider"
                  ref={activeSubMenu === "slider" ? activeItemRef : null}
                >
                  স্লাইডার 
                </Link>
              </li>

              {/* Add Slider */}
              {/* <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link ${
                    activeSubMenu === "create-slider" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/create-slider"
                  ref={activeSubMenu === "create-slider" ? activeItemRef : null}
                >
                  অ্যাড স্লাইডার
                </Link>
              </li> */}
              {/* Banner */}
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link ${
                    activeSubMenu === "banner" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/banner"
                  ref={activeSubMenu === "banner" ? activeItemRef : null}
                >
                  ব্যানার
                </Link>
              </li>

              {/* Features */}
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link ${
                    activeSubMenu === "feature" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/feature"
                  ref={activeSubMenu === "feature" ? activeItemRef : null}
                >
                  ফিচারস
                </Link>
              </li>
            </ul>
          </div>
        </li>

        <li className="nav-item">
          <Link
            className={`nav-link menu-arrow ${
              activeMenu === "books" ? "active" : ""
            }`}
            onClick={() => handleSubMenuToggle("books")}
            to="#sidebarBooks"
            data-bs-toggle="collapse"
            role="button"
            aria-expanded="false"
            aria-controls="sidebarBooks"
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:book-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text" style={{ fontSize: "18px" }}>
              {" "}
              বই{" "}
            </span>
          </Link>

          <div
            className={`collapse ${activeMenu === "books" ? "show" : ""}`}
            id="sidebarBooks"
          >
            <ul className="nav sub-navbar-nav">
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "books" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/books"
                  ref={activeSubMenu === "books" ? activeItemRef : null}
                  // style={{ fontSize: "12px" }}
                >
                  বই লিস্ট
                </Link>
              </li>

              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "add-book" ? "active" : ""
                  }`}
                  to="/add-book"
                  onClick={handleTogglle}
                  // style={{ fontSize: "12px" }}
                >
                  অ্যাড বই
                </Link>
              </li>

              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "category" ? "active" : ""
                  }`}
                  to="/category"
                  onClick={handleTogglle}
                  // style={{ fontSize: "12px" }}
                >
                  ক্যাটাগরি
                </Link>
              </li>
            </ul>
          </div>
        </li>

        <li className="nav-item">
          <Link
            className={`nav-link ${activeMenu === "authors" ? "active" : ""}`}
            to="/authors"
            onClick={handleTogglle}
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:users-group-rounded-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text" style={{ fontSize: "18px" }}>
              {" "}
              লেখকগণ{" "}
            </span>
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className={`nav-link ${activeMenu === "blogs" ? "active" : ""}`}
            to="/blogs"
            onClick={handleTogglle}
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:notes-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text" style={{ fontSize: "18px" }}>
              {" "}
              ব্লগ
            </span>
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className={`nav-link menu-arrow ${
              activeMenu === "opera" ? "active" : ""
            }`}
            onClick={() => handleSubMenuToggle("opera")}
            to="#sidebarOpera"
            data-bs-toggle="collapse"
            role="button"
            aria-expanded="false"
            aria-controls="sidebarOpera"
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:buildings-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text" style={{ fontSize: "18px" }}>
              {" "}
              অপেরা
            </span>
          </Link>

          <div
            className={`collapse ${activeMenu === "opera" ? "show" : ""}`}
            id="sidebarOpera"
          >
            <ul className="nav sub-navbar-nav">
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "opera" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/opera"
                  ref={activeSubMenu === "opera" ? activeItemRef : null}
                  // style={{ fontSize: "12px" }}
                >
                  অপেরা সেকশন
                </Link>
              </li>
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "count-opera" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/count-opera"
                  ref={activeSubMenu === "count-opera" ? activeItemRef : null}
                  // style={{ fontSize: "12px" }}
                >
                  কাউন্ট অপেরা
                </Link>
              </li>
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "writer-chirkut" ? "active" : ""
                  }`}
                  to="/writer-chirkut"
                  onClick={handleTogglle}
                  // style={{ fontSize: "12px" }}
                >
                  লেখকের চিরকুট
                </Link>
              </li>
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "opera-clients" ? "active" : ""
                  }`}
                  to="/opera-clients"
                  onClick={handleTogglle}
                  // style={{ fontSize: "12px" }}
                >
                  অপেরা ক্লায়েন্ট
                </Link>
              </li>
            </ul>
          </div>
        </li>

        <li className="nav-item">
          <Link
            className={`nav-link ${activeMenu === "contact" ? "active" : ""}`}
            to="/contact"
            onClick={handleTogglle}
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:phone-linear"></iconify-icon>
            </span>
            <span className="nav-text" style={{ fontSize: "18px" }}>
              {" "}
              যোগাযোগ{" "}
            </span>
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className={`nav-link ${activeMenu === "settings" ? "active" : ""}`}
            to="/settings"
            onClick={handleTogglle}
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:settings-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text" style={{ fontSize: "18px" }}>
              {" "}
              সেটিংস{" "}
            </span>
          </Link>
        </li>

        <li className="menu-title mt-2">Authentications</li>
        {/* <li className="nav-item">
          <Link
            className={`nav-link ${activeMenu === "user" ? "active" : ""}`}
            to="/user"
            onClick={handleTogglle}
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:user-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text" style={{ fontSize: "18px" }}>
              {" "}
              ইউজার{" "}
            </span>
          </Link>
        </li> */}
        <li className="nav-item">
          <Link
            className={`nav-link ${activeMenu === "profile" ? "active" : ""}`}
            to="/profile"
            onClick={handleTogglle}
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:user-circle-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text" style={{ fontSize: "18px" }}>
              {" "}
              প্রোফাইল{" "}
            </span>
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className={`nav-link ${activeMenu === "change-password" ? "active" : ""}`}
            to="/change-password"
            onClick={handleTogglle}
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:lock-password-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text" style={{ fontSize: "18px" }}>
              {" "}
              পাসওয়ার্ড পরিবর্তন{" "}
            </span>
          </Link>
        </li>

        {/* <li className="menu-title mt-2">Settings</li> */}
        {/* <li className="nav-item">
          <Link
            className={`nav-link menu-arrow ${
              activeMenu === "app-settings" ? "active" : ""
            }`}
            onClick={() => handleSubMenuToggle("app-settings")}
            to="#sidebarAppSettings"
            data-bs-toggle="collapse"
            role="button"
            aria-expanded="false"
            aria-controls="sidebarAppSettings"
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:chat-square-like-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text">App Settings</span>
          </Link>
          <div
            className={`collapse ${activeMenu === "app-settings" ? "show" : ""}`}
            id="sidebarAppSettings"
          >
            <ul className="nav sub-navbar-nav">
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "company-info" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/company-info"
                >
                  Company Info
                </Link>
              </li>
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "utilities" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/utilities"
                >
                  Utilities
                </Link>
              </li>
            </ul>
          </div>
        </li> */}

        {/* ===== Sign In, Sign Up ===== */}
        {/* <li className="nav-item">
          <Link
            className={`nav-link menu-arrow ${
              activeMenu === "authentication" ? "active" : ""
            }`}
            onClick={() => handleSubMenuToggle("authentication")}
            to="#sidebarAuthentication"
            data-bs-toggle="collapse"
            role="button"
            aria-expanded="false"
            aria-controls="sidebarAuthentication"
          >
            <span className="nav-icon">
              <iconify-icon icon="solar:lock-keyhole-bold-duotone"></iconify-icon>
            </span>
            <span className="nav-text"> Authentication </span>
          </Link>
          <div
            className={`collapse ${
              activeMenu === "authentication" ? "show" : ""
            }`}
            id="sidebarAuthentication"
          >
            <ul className="nav sub-navbar-nav">
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "sign-in" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/sign-in"
                  ref={activeSubMenu === "sign-in" ? activeItemRef : null}
                >
                  Sign In
                </Link>
              </li>
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "register" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/register"
                >
                  Sign Up
                </Link>
              </li>
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "reset-password" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/reset-password"
                >
                  Reset Password
                </Link>
              </li>
              <li className="sub-nav-item">
                <Link
                  className={`sub-nav-link  ${
                    activeSubMenu === "forgot-password" ? "active" : ""
                  }`}
                  onClick={handleTogglle}
                  to="/forgot-password"
                >
                  Lock Screen
                </Link>
              </li>
            </ul>
          </div>
        </li> */}
      </ul>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  /* .sub-navbar-nav .sub-nav-link {
    font-size: 12px !important;
  } */
`;

export default UL;
