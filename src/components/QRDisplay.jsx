import { useState } from 'react';
import { FaRegCopy } from 'react-icons/fa';
import qrPlaceholder from '../assets/img/qr_large.png';
import  qpayLogo from '../assets/img/qpay_logo.svg';
import { IoDownloadOutline, IoShareSocialOutline } from "react-icons/io5";

const QRDisplay = ({ qrCode, upiId, merchantName }) => {
  const [imgError, setImgError] = useState(false);

  const handleImageError = () => {
    setImgError(true);
  };

  return (
    
    <div className="qp_manage_qr_display">
       <div className="qp_logo">
          <img src={qpayLogo} alt="Logo" className="qp_logo_img" />
        </div>
      <img 
        src={imgError ? qrPlaceholder : qrCode} 
        alt={`QR Code for ${merchantName}`}
        className="qp_manage_qr_image"
        onError={handleImageError}
      />
      
      <div className="qp_manage_qr_info">
        <div className="qp_upi_id qp_text_lg">
          <span>UPI ID: {upiId}</span>
          <button 
            className="qp_copy_btn"
            onClick={() => navigator.clipboard.writeText(upiId)}
          >
            <FaRegCopy />
          </button>
        </div>
        <p className="qp_merchant_name qp_text_md qp_text_gray">{merchantName}</p>
      </div>

      <div className="qp_manage_qr_actions">
        <button className="qp_action_btn qp_manage_download_btn qp_text_lg">
          <IoDownloadOutline className="qp_download_icon" />
          Download
        </button>
        <button className="qp_action_btn qp_share_btn qp_text_lg">
          <IoShareSocialOutline className="qp_share_icon" />
          Share
        </button>
      </div>
    </div>
  );
};

export default QRDisplay;