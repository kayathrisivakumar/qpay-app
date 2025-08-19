import { useState } from 'react';
import QRDisplay from '../components/QRDisplay';
import QRList from '../components/QRList';
import '../assets/css/qr.css';

function QR() {
  const [activeTab, setActiveTab] = useState('active');

  const qrData = {
    mainQR: {
      qrCode: "large-qr-image.png",
      upiId: "9876543210@qpay",
      merchantName: "Ibrahim Mohammedali",
    },
    activeQRs: [
      {
        id: "Q20194657",
        terminalId: "Terminal 1",
        merchantId: "MS190304115533164B980231",
        name: "All Marketing Sales"
      },
       {
        id: "Q20194657",
        terminalId: "Terminal 1",
        merchantId: "MS190304115533164B980231",
        name: "All Marketing Sales"
      },
       {
        id: "Q20194657",
        terminalId: "Terminal 1",
        merchantId: "MS190304115533164B980231",
        name: "All Marketing Sales"
      }
    ],
    requestQRs: [
      {
        id: "R20194658",
        terminalId: "New Terminal",
        merchantId: "MS190304115533164B980231",
        name: "All Marketing Sales",
        requestedDate: "26.04.202",
        status: "Accepted"
      },
       {
        id: "R20194658",
        terminalId: "New Terminal",
        merchantId: "MS190304115533164B980231",
        name: "All Marketing Sales",
        requestedDate: "26.04.202",
        status: "Accepted"
      }
    ]
  };

  const getActiveList = () => {
    return activeTab === 'active' ? qrData.activeQRs : qrData.requestQRs;
  };

  return (
    <div className="qp_manage_qr_container">
      <h2 className="qp_page_title">Manage QR/POS</h2>

      <div className="qp_manage_qr_content">
        <div className="qp_manage_qr_left qp_border_gray qp_border_radius_16">
          <QRDisplay {...qrData.mainQR} />
        </div>

        <div className="qp_manage_qr_right qp_border_gray qp_border_radius_16">
          <div className="qp_tabs">
            <button 
              className={`qp_tab_btn qp_text_green ${activeTab === 'active' ? 'active' : ''}`}
              onClick={() => setActiveTab('active')}
            >
              Active QR Codes
            </button>
            <button 
              className={`qp_tab_btn qp_text_green ${activeTab === 'requests' ? 'active' : ''}`}
              onClick={() => setActiveTab('requests')}
            >
              QR Code Requests
            </button>
          </div>

          <QRList 
            items={getActiveList()} 
            isRequest={activeTab === 'requests'}
          />

          <button className="qp_green_button qp_request_btn">
            Request more QR Codes
          </button>
        </div>
      </div>
    </div>
  );
}

export default QR;