export function Loader() {
  return (
    <div className="loader-wrap">
      <div className="loader-dots">
        <span /><span /><span />
      </div>
      <p className="loader-text">Searching Bangalore pincodes…</p>
    </div>
  );
}

export function ErrorBanner({ message }) {
  return (
    <div className="error-banner">
      <span className="error-icon">⚠️</span>
      <p>{message}</p>
    </div>
  );
}

export function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-icon">🗺️</div>
      <h3>Explore Bangalore Pincodes</h3>
      <p>Search by a 6-digit pincode or an area/locality name to get postal details instantly.</p>
      <div className="empty-examples">
        <span>Try: 560034</span>
        <span>Try: Whitefield</span>
        <span>Try: Koramangala</span>
      </div>
    </div>
  );
}
