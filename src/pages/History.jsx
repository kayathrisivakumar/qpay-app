import { useContext, useState } from "react";
import { TransactionContext } from "../context/TransactionContext";
import "../assets/css/history.css";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { IoSearchOutline } from "react-icons/io5";
import { IoFilterOutline } from "react-icons/io5";
import { IoTimeOutline } from "react-icons/io5";
import { BiTimer } from "react-icons/bi";

import ErrorMessage from "../components/ErrorMessage";
import SettlementModal from "../components/SettlementModal";
import Loader from "../components/Loader";

function History() {
  const { transactions, loading, error, page, setPage, totalPages } =
    useContext(TransactionContext);

  const [selectedTx, setSelectedTx] = useState(null);
  const [settlementOpen, setSettlementOpen] = useState(false);

  const itemsPerPage = 8;

  if (loading) return <Loader />;
  if (error)
    return (
      <ErrorMessage error={error} onRetry={() => window.location.reload()} />
    );

  const rowsToRender = transactions.slice(0, itemsPerPage);

  while (rowsToRender.length < itemsPerPage) {
    rowsToRender.push(null);
  }

  const onPageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setPage(newPage);
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (page + 1 <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (page + 1 >= totalPages - 2) {
        pages.push(
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(1, "...", page + 1, page + 2, "...", totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="qp_history_container">
      <div className="qp_history_header">
        <div className="qp_header_left">
          <h2 className="qp_history_title">Settlement History</h2>
          <button className="qp_download_btn">Download statement</button>
        </div>

        <div className="qp_search_wrapper">
          <div className="qp_search_container">
            <input
              type="text"
              placeholder="Search"
              className="qp_search_input qp_text_gray"
            />
            <IoSearchOutline className="qp_search_icon qp_text_gray" />
          </div>
          <button className="qp_filter_btn">
            <IoFilterOutline />
          </button>
        </div>
      </div>

      <div className="qp_settlement_info">
        <div className="qp_info_content">
          <IoTimeOutline className="qp_time_icon" />
          <p className="qp_text_gray">
            Today's total collection will be auto-settled by{" "}
            <span className="qp_time">08:00AM, 23rd Oct'22</span> Tomorrow.
          </p>
        </div>
        <button
          className="qp_green_button qp_settle_btn"
          onClick={() => setSettlementOpen(true)}
        >
          <BiTimer />
          Settle Now!
        </button>
      </div>

      {/* Settlement Modal */}
      <SettlementModal open={settlementOpen} setOpen={setSettlementOpen} />

      <div className="qp_transcation_table">
        <table className="min-w-full border">
          <thead className="qp_text_gray qp_text_sm">
            <tr>
              <th className="p-3 text-left border-b">User ID</th>
              <th className="p-3 text-left border-b">Date & Time</th>
              <th className="p-3 text-left border-b">Transaction ID</th>
              <th className="p-3 text-left border-b">Amount</th>

              <th className="p-3 text-left border-b">Status</th>
              <th className="p-3 text-left border-b">Details</th>
            </tr>
          </thead>
          <tbody>
            {rowsToRender.map((tx, idx) =>
              tx ? (
                <tr key={tx.transaction_id} className="qp_text_lg">
                  <td className="p-3 border-b">{tx.user_id}</td>
                  <td className="p-3 border-b">
                    {new Date(tx.created_date).toLocaleString()}
                  </td>
                  <td className="p-3 border-b">{tx.transaction_id}</td>
                  <td className="p-3 border-b">₹{tx.amount}</td>

                  <td
                    className={`p-3 border-b font-semibold ${
                      tx.status === "PENDING"
                        ? "text-yellow-600"
                        : tx.status === "SUCCESS"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    <span>{tx.status}</span>
                  </td>
                  <td className="p-3 border-b">
                    <button
                      className="px-3 py-1 bg-blue-500 text-white"
                      onClick={() => setSelectedTx(tx)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ) : (
                <tr key={`empty-${idx}`} className="h-12">
                  <td colSpan={7}></td>
                </tr>
              )
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-center space-x-2 mt-4">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 0}
            className="p-2 rounded-full bg-gray-200 disabled:opacity-50"
          >
            <IoIosArrowBack />
          </button>

          {getPageNumbers().map((num, idx) =>
            num === "..." ? (
              <span key={idx} className="px-3">
                ...
              </span>
            ) : (
              <button
                key={idx}
                onClick={() => onPageChange(num - 1)}
                className={`w-10 h-10 rounded-full flex items-center justify-center qp_text_lg ${
                  page === num - 1
                    ? "qp_bg_green text-white"
                    : "qp_text_gray qp_border_gray"
                }`}
              >
                {num}
              </button>
            )
          )}

          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages - 1}
            className="p-2 rounded-full qp_text_gray qp_border_gray disabled:opacity-50"
          >
            <IoIosArrowForward />
          </button>
        </div>

        {/* Modal */}
        {selectedTx && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-11/12 md:w-1/2 max-h-[80vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">Transaction Details</h2>
              <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
                {JSON.stringify(selectedTx, null, 2)}
              </pre>
              <div className="mt-4 text-right">
                <button
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                  onClick={() => setSelectedTx(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default History;
