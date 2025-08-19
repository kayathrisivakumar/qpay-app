import { useState } from "react";
import "../assets/css/settleModal.css";
import { CiBank } from "react-icons/ci";

function SettlementModal({ open, setOpen }) {
  if (!open) return null;

  return (
    <div className="qp_settlement_modal_overlay">
      <div className="qp_settlement_modal_box">
        <div className="qp_settlement_modal_header">
          <h2 className="qp_settlement_modal_title">Manage QR/POS</h2>
          <button
            onClick={() => setOpen(false)}
            className="qp_settlement_modal_close"
          >
            ✕
          </button>
        </div>
        <div className="qp_settlement_modal_body">
          <div className="qp_settlement_modal_row">
            <p className="qp_settlement_modal_label">
              <div className="qp_bank_settlement">
              <span><CiBank /></span>
              Today's Total Collection
              </div>
            </p>
            <p className="qp_settlement_modal_value">₹1,023</p>
          </div>

          <div className="qp_settlement_modal_row qp_settled">
            <div className="qp_bank_settlement">
            <span><CiBank /></span>
            <p>Already Settled</p>
            </div>
            <p>₹100</p>
          </div>

          <div className="qp_settlement_modal_section">
            <h3 className="qp_settlement_modal_section_title qp_text_sm_upper qp_text_gray">
              SETTLEMENT CALCULATION
            </h3>
            <div className="qp_settlement_modal_section_content">
              <div className="qp_settlement_modal_row">
                <p className="qp_text_lg qp_text_gray">Amount yet to be settled</p>
                <p className="qp_text_lg">IBRAHIM MOHAMMEDALI</p>
              </div>
              <div className="qp_settlement_modal_row">
                <p className="qp_text_lg qp_text_gray">Past pending amount</p>
                <p className="qp_text_lg">092141241127</p>
              </div>
              <div className="qp_settlement_modal_row">
                <p className="qp_text_lg qp_text_gray">Charges</p>
                <p className="qp_text_lg">07, Aug 2024</p>
              </div>
            </div>
          </div>

          <div className="qp_settlement_modal_row qp_border_top">
            <div className="qp_bank_settlement">
            <span><CiBank /></span>
            <p>Today's Total Collection</p>
             </div>
            <p className="qp_text_lg qp_text_bold">₹1,023</p>
            
            </div>  
         

          <div className="qp_settlement_modal_info">
            <div className="qp_settlement_dialog">
            <p className="qp_text_lg">
              Tap <span className="qp_text_bold">"Settle Now"</span> to
              instantly get settlements in your bank account.
            </p>
           
            <p className="qp_settlement_modal_info_note qp_text_lg">Settle Now is Chargeable</p>
             </div>
            <button className="qp_settlement_modal_settle_btn qp_green_button">
              Settle Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettlementModal;