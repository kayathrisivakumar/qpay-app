import React from 'react';
import { IoIosArrowForward } from "react-icons/io";

const ServiceCard = ({ icon, title, description }) => {
  return (
    <div className="qp_service_card">
      <div className="qp_service_icon">
        {icon}
      </div>
      <div className="qp_service_content">
        <h3 className="qp_service_title qp_text_xl qp_text_green">{title}</h3>
        <p className="qp_service_description qp_text_lg qp_text_gray">{description}</p>
      </div>
      <IoIosArrowForward className="qp_arrow_icon" />
    </div>
  );
};

export default ServiceCard;