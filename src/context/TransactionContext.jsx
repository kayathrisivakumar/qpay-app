import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const TransactionContext = createContext();

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const itemsPerPage = 10;

  const fetchTransactions = async (pageNumber = 0) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        "http://localhost:5000/api/transactions",
        {
          params: { page: pageNumber, itemsPerPage },
        }
      );

      setTransactions(response.data.data || []);

      setTotalPages(response.data.totalPages || 1);
    } catch (err) {
      console.error("React API error:", err.response?.data || err.message);
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions(page);
  }, [page]);

  return (
    <TransactionContext.Provider
      value={{ transactions, loading, error, page, setPage, totalPages }}
    >
      {children}
    </TransactionContext.Provider>
  );
}
