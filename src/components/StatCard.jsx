import React from 'react';

const StatCard = ({ title, description }) => {
  return (
    <div className="qp_stat_card qp_bg_white">
      <p className="qp_stat_title">{title}</p>
      <p className="qp_stat_description qp_text_lg qp_text_gray">{description}</p>
    </div>
  );
};

export default StatCard;