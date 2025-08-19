import React from 'react';
import { FaChevronRight } from "react-icons/fa6";


const TransactionSection = ({ title, transactions, actionButton, onButtonClick }) => {
  return (
    <div className="qp_user_transaction_section">
      <div className="qp_transaction_header">
        <h2 className="qp_transaction_title qp_text_sm_upper">{title}</h2>
        <span className="qp_amount_total qp_text_lg">₹1,23,816.19</span>
        <FaChevronRight className='qp_right_arrow' />
      </div>

      <div className="qp_transaction_list">
        {transactions.map((transaction, index) => (
          <div key={index} className="qp_transaction_item">
            <div className="qp_transaction_info">
              <p className="qp_user_name qp_text_lg">{transaction.name}</p>
              <p className="qp_transaction_time qp_text_gray">{transaction.date}, {transaction.time}</p>
            </div>
            <div className="qp_transaction_amount">
              <span className="qp_amount qp_text_lg">+ ₹{transaction.amount}</span>
            </div>
          </div>
        ))}
      </div>

      <button className="qp_green_button" onClick={onButtonClick}>{actionButton}</button>
    </div>
  );
};

export default TransactionSection;