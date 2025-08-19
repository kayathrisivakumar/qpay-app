import { NavLink } from "react-router-dom";
import { useState } from "react";
import "../assets/css/sidebar.css";
import qpayBharat from "../assets/img/Bharat connect logo.png";
import { BsClockHistory } from "react-icons/bs";
import { FaRegUserCircle } from "react-icons/fa";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useSidebar } from "../context/SidebarContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SideNav() {
  const baseClass = "qp_nav_link qp_text_sm";
  const activeClass = "qp_nav_active_link";

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const { isSidebarOpen, setIsSidebarOpen } = useSidebar();

  const navigate = useNavigate();

  const handleNavClick = (path) => {
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
    navigate(path);
  };

  return (
    <>
      <div className={`qp_sidebar ${isSidebarOpen ? "open" : ""}`}>
        <button
          className="qp_close_btn"
          onClick={() => setIsSidebarOpen(false)}
        >
          &times;
        </button>
        <nav className="qp_nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? `${baseClass} ${activeClass}` : baseClass
            }
            onClick={() => handleNavClick("/")}
          >
            <span className="icon-home"></span>
            Home
          </NavLink>

          <NavLink
            to="/qr"
            className={({ isActive }) =>
              isActive ? `${baseClass} ${activeClass}` : baseClass
            }
            onClick={() => handleNavClick("/qr")}
          >
            <span className="icon-customer-service-help"></span>
            QR
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              isActive ? `${baseClass} ${activeClass}` : baseClass
            }
            onClick={() => handleNavClick("/history")}
          >
            <div
              className="qp_nav_dropdown"
              onClick={() => setIsHistoryOpen(!isHistoryOpen)}
            >
              <button className="qp_dropdown_btn">
                <BsClockHistory />
                History
                {isHistoryOpen ? (
                  <FaChevronUp className="qp_chevron" />
                ) : (
                  <FaChevronDown className="qp_chevron" />
                )}
              </button>

              <div
                className={`qp_dropdown_content ${isHistoryOpen ? "show" : ""}`}
              >
                <a href="/transaction-history" className="qp_nav_link">
                  <BsClockHistory />
                  Transaction History
                </a>
                <a href="/settlement-history" className="qp_nav_link">
                  <BsClockHistory />
                  Settlement History
                </a>
              </div>
            </div>
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive ? `${baseClass} ${activeClass}` : baseClass
            }
            onClick={() => handleNavClick("/profile")}
          >
            <FaRegUserCircle />
            Profile
          </NavLink>
        </nav>
        <div className="qp_sidebar_footer">
          <div className="qp_footer_logo">
            <img
              src={qpayBharat}
              alt="Bharat Connect Logo"
              className="qp_footer_logo_img"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default SideNav;
