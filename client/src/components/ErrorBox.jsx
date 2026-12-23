export default function ErrorBox({ message, onRetry }) {
  return (
    <div className="state-box error-box" role="alert">
      <p className="error-title">Something went wrong</p>
      <p className="error-desc">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
