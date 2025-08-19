const ErrorMessage = ({ error, onRetry }) => (
  <div className="qp_error_container">
    <p className="qp_error_text">Something went wrong: {error}</p>
    {onRetry && (
      <button className="qp_error_retry_btn" onClick={onRetry}>
        Retry
      </button>
    )}
  </div>
);

export default ErrorMessage;