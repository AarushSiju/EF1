import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

export function Navbar() {
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);

  const toggleSidebar = () => {
    setIsSideBarOpen((isOpen) => !isOpen);
  };

  const toggleCategory = (category) => {
    setOpenCategory((currentCategory) =>
      currentCategory === category ? null : category,
    );
  };

  const closeMenus = () => {
    setIsSideBarOpen(false);
    setOpenCategory(null);
  };

  return (
    <>
      <nav className="zephyr-navbar">
        <div className="nav-left">
          <button
            className="nav-button"
            onClick={toggleSidebar}
            aria-label="Open menu"
            type="button"
          >
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
          </button>

          <Link className="nav-logo" to="/" onClick={closeMenus}>
            <span className="logo-mark">Z</span>
            <span>Zephyr</span>
          </Link>
        </div>

        <div className="nav-right">
          <div className="zephyr-nav-links">
            <NavLink className="zephyr-link" to="/" end onClick={closeMenus}>
              Home
            </NavLink>
            <NavLink className="zephyr-link" to="/shoes" onClick={closeMenus}>
              Shoes
            </NavLink>
            <NavLink className="zephyr-link" to="/tshirts" onClick={closeMenus}>
              T-Shirts
            </NavLink>
            <NavLink className="zephyr-link" to="/jeans" onClick={closeMenus}>
              Jeans
            </NavLink>
          </div>

          <div className="zephyr-profile" aria-label="User profile">
            <span className="profile-icon">A</span>
          </div>
        </div>

        <aside className={`zephyr-sidebar ${isSideBarOpen ? "open" : ""}`}>
          <div className="sidebar-header">
            <span className="sidebar-title">MENU</span>
            <button className="close-btn" onClick={closeMenus} type="button">
              X
            </button>
          </div>

          <div className="sidebar-categories">
            <button
              className="side-link side-link-category"
              onClick={() => toggleCategory("footwear")}
              type="button"
            >
              Footwear {openCategory === "footwear" ? "v" : ">"}
            </button>

            {openCategory === "footwear" && (
              <div className="side-submenu">
                <NavLink className="side-link-sub" to="/sandals" onClick={closeMenus}>
                  Sandals
                </NavLink>
                <NavLink className="side-link-sub" to="/shoes" onClick={closeMenus}>
                  Shoes
                </NavLink>
                <NavLink className="side-link-sub" to="/floaters" onClick={closeMenus}>
                  Floaters
                </NavLink>
              </div>
            )}

            <button
              className="side-link side-link-category"
              onClick={() => toggleCategory("clothing")}
              type="button"
            >
              Clothing {openCategory === "clothing" ? "v" : ">"}
            </button>

            {openCategory === "clothing" && (
              <div className="side-submenu">
                <NavLink className="side-link-sub" to="/tshirts" onClick={closeMenus}>
                  T-Shirts
                </NavLink>
                <NavLink className="side-link-sub" to="/shirts" onClick={closeMenus}>
                  Shirts
                </NavLink>
                <NavLink className="side-link-sub" to="/jeans" onClick={closeMenus}>
                  Jeans
                </NavLink>
              </div>
            )}
          </div>
        </aside>

        {isSideBarOpen && <div className="zephyr-overlay" onClick={closeMenus}></div>}
      </nav>
    </>
  );
}
