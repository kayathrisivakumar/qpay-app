
import CircularProgress from './CircularProgress';

const PaymentSection = ({ 
  title, 
  description, 
  image, 
  button,
  showProgress = false, 
  percentage = 0, 
  listItems = [],
  onButtonClick
}) => {
  return (
    <div className="qp_payment_section">
      <div className="qp_payment_completion">
        <p className="qp_payment_title qp_text_gray qp_text_sm_upper">{title}</p>
        <div className='qp_payment_details'>
          {showProgress ? (
            <div className="qp_payment_progress">
              <CircularProgress percentage={percentage} />
            </div>
          ) : (
            <img src={image} alt={title} className="qp_qr_image" />
          )}
          <div className='qp_pament_list'>
            <p className="qp_payment_description qp_text_lg">{description}</p>
            <ul className="qp_payment_subtitle qp_text_gray qp_text_lg">
              {listItems.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <button className="qp_green_button" onClick={onButtonClick}>{button}</button>
    </div>
  );
};

export default PaymentSection;