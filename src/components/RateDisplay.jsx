/* Displays the computed rate, last update time, or any error messages */
function RateDisplay({ rateText, lastUpdated, error, isLoading }) {
  return (
    <div className='mt-2'>
      {/* Loading indicator */}
      {isLoading && (
        <div className='d-flex align-items-center text-muted small'>
          <div className='spinner-border spinner-border-sm me-2' />
          Fetching latest rate...
        </div>
      )}

      {/* Error message */}
      {!isLoading && error && (
        <div className='alert alert-danger py-2 mb-0 small'>{error}</div>
      )}

      {/* Rate output */}
      {!isLoading && !error && rateText && (
        <div className='d-flex flex-column flex-sm-row justify-content-between text-primary small fw-semibold'>
          <span>{rateText}</span>
          {lastUpdated && <span className='text-muted small'>{lastUpdated}</span>}
        </div>
      )}
    </div>
  );
}

export default RateDisplay;
