const ServiceAction = ({ icon, title }) => {
  return (
    <div className="qp_action_item">
      <div className="qp_action_icon">
        {icon}
      </div>
      <p className="qp_action_title">{title}</p>
    </div>
  );
};

export default ServiceAction;