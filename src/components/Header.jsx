import "../assets/css/header.css";
import qpayLogo from "../assets/img/qpay_logo.svg";
import qpayUser from "../assets/img/user.png";
import { FaChevronDown } from "react-icons/fa6";
import { useSidebar } from "../context/SidebarContext";

function Header() {
  const { setIsSidebarOpen } = useSidebar();
  return (
    <header>
      <div className="qp_header_container">
        <button className="qp_menu_btn" onClick={() => setIsSidebarOpen(true)}>
          &#9776;
        </button>

        <div className="qp_header_content">
          <div className="qp_logo">
            <img src={qpayLogo} alt="Logo" className="qp_logo_img" />
          </div>

          <div className="qp_profile">
            <div className="qp_user">
              <img src={qpayUser} alt="User image" className="qp_user_image" />
              <p className="qp_username">
                {" "}
                <span className="qp_text_sm">Hello, </span>{" "}
                <span className="qa_text_lg">Thomas</span>
              </p>
            </div>
            <FaChevronDown />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
