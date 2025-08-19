import { IoChevronForward } from "react-icons/io5";
import qrPlaceholder from '../assets/img/qr_small.png';
import StatusDropdown from './StatusDropdown';

const QRList = ({ items, isRequest }) => {
  return (
    <div className="qp_manage_qr_list">
      {items.map((item, index) => (
        <div key={index} className="qp_manage_qr_item">
          <div className="qp_manage_qr_item_left">
            <img 
              src={item.qrCode || qrPlaceholder} 
              alt={`QR Code for ${item.name}`} 
              className="qp_manage_qr_thumbnail" 
              onError={(e) => {
                e.target.src = qrPlaceholder;
                e.target.onerror = null;
              }}
            />
            <div className="qp_manage_qr_details">
              <p className="qp_manage_qr_id qp_text_lg">{item.id}</p>
              <p className="qp_manage_qr_name qp_text_md">{item.name}-{item.merchantId}</p>
              
              {isRequest ? (
                <>
                  <p className="qp_manage_qr_date qp_text_md qp_text_gray">Requested on {item.requestedDate}</p>
                </>
              ) : (
                <>
                  <p className="qp_manage_qr_terminal qp_text_md qp_text_gray">{item.terminalId}</p>
                </>
              )}
            </div>
          </div>
          
          {isRequest ? (
            <StatusDropdown currentStatus={item.status.toLowerCase()} />
          ) : (
            <IoChevronForward className="qp_chevron_icon" />
          )}
        </div>
      ))} 
    </div>
  );
};

export default QRList;