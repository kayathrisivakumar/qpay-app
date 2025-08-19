import { useState } from "react";
import { IoChevronDown, IoChevronUp } from "react-icons/io5";
import { BsCheckCircleFill } from "react-icons/bs";
import { IoIosRadioButtonOff } from "react-icons/io";

const StatusDropdown = ({ currentStatus }) => {
  const [isOpen, setIsOpen] = useState(false);

  const statuses = [
    { id: "accepted", label: "QR Request Accepted" },
    { id: "production", label: "Awaiting Production" },
    { id: "dispatch", label: "Awaiting Dispatch" },
    { id: "delivery", label: "Awaiting Delivery" },
  ];

  const dropdownOptions = statuses.filter(
    (status) => status.id !== currentStatus
  );

  return (
    <div className="qp_status_dropdown">
      <button className="qp_status_btn" onClick={() => setIsOpen(!isOpen)}>
        <BsCheckCircleFill className="qp_status_icon" />
        <span className="qp_text_md">
          {statuses.find((s) => s.id === currentStatus)?.label}
        </span>
        {isOpen ? <IoChevronUp /> : <IoChevronDown />}
      </button>

      {isOpen && (
        <div className="qp_status_options">
          {dropdownOptions.map((status) => (
            <div key={status.id} className="qp_status_option">
              <IoIosRadioButtonOff className="qp_status_icon" />
              <span className="qp_text_md qp_text_gray">{status.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StatusDropdown;
