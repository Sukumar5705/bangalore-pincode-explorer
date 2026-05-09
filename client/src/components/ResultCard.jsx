export default function ResultCard({ result }) {
  if (!result) return null;

  if (result.type === "pincode") {
    const d = result.payload;
    return (
      <div className="result-section animate-in">
        <div className="result-header">
          <span className="result-label">Pincode Result</span>
          <span className="pincode-badge">{d.pincode}</span>
        </div>
        <div className="result-card">
          <div className="detail-grid">
            <DetailRow icon="🏘️" label="Area" value={d.area} highlight />
            <DetailRow icon="📌" label="Locality" value={d.locality} />
            <DetailRow icon="🏙️" label="District" value={d.district} />
            <DetailRow icon="🗺️" label="State" value={d.state} />
            <DetailRow icon="🏢" label="Branch Type" value={d.branchType} />
            <DetailRow
              icon="🚚"
              label="Delivery Status"
              value={d.deliveryStatus}
              badge
              badgeType={d.deliveryStatus === "Delivery" ? "success" : "warn"}
            />
          </div>
        </div>
      </div>
    );
  }

  if (result.type === "area") {
    return (
      <div className="result-section animate-in">
        <div className="result-header">
          <span className="result-label">Area Results</span>
          <span className="count-badge">{result.count} found</span>
        </div>
        <div className="area-grid">
          {result.payload.map((item, i) => (
            <div className="area-card" key={i} style={{ animationDelay: `${i * 40}ms` }}>
              <div className="area-card-pin">{item.pincode}</div>
              <div className="area-card-name">{item.area}</div>
              <div className="area-card-locality">{item.locality}</div>
              <div className="area-card-meta">
                <span>{item.district}</span>
                <span className={`area-status ${item.deliveryStatus === "Delivery" ? "ok" : "no"}`}>
                  {item.deliveryStatus}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

function DetailRow({ icon, label, value, highlight, badge, badgeType }) {
  return (
    <div className={`detail-row ${highlight ? "highlight" : ""}`}>
      <span className="detail-icon">{icon}</span>
      <span className="detail-label">{label}</span>
      {badge ? (
        <span className={`status-badge ${badgeType}`}>{value}</span>
      ) : (
        <span className="detail-value">{value}</span>
      )}
    </div>
  );
}
